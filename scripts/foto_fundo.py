#!/usr/bin/env python3
"""Transfere o EFEITO DE FUNDO de uma foto de referência para a foto original,
mantendo a pessoa com os pixels originais (nenhuma alteração de rosto/corpo).

Caso de uso: uma IA gerou uma versão "long exposure" (rastros de luz) da foto,
mas alterou o rosto e borrou letreiros. Este script usa:
  - pessoa            -> 100% da foto ORIGINAL (recorte por segmentação)
  - parte de cima     -> foto ORIGINAL, apenas com a cor casada com a referência
                         (letreiros e prédios continuam nítidos e corretos)
  - faixa da rua/chão -> foto de REFERÊNCIA alinhada (rastros de luz), com a
                         silhueta da referência apagada por inpainting

Dependências (não fazem parte do setup padrão):
  pip install opencv-python-headless "rembg[cpu]"
O modelo de segmentação (birefnet-portrait, ~970 MB) é baixado na 1ª execução.

Exemplo:
  python3 scripts/foto_fundo.py original.jpg referencia.jpg saida.png \
      --horizonte 1110 1230 --bokeh 1.2
"""
import argparse
import sys

import numpy as np


def _dep():
    try:
        import cv2  # noqa: F401
        from rembg import new_session, remove  # noqa: F401
    except ImportError:
        sys.exit('Faltam dependências: pip install opencv-python-headless "rembg[cpu]"')


def segmentar(img_bgr, modelo):
    import cv2
    from PIL import Image
    from rembg import new_session, remove

    sess = new_session(modelo)
    pil = Image.fromarray(cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB))
    return np.array(remove(pil, session=sess, only_mask=True))


def alinhar(ref, orig):
    """Homografia SIFT+RANSAC da referência para o enquadramento da original."""
    import cv2

    h, w = orig.shape[:2]
    ref = cv2.resize(ref, (w, h), interpolation=cv2.INTER_LANCZOS4)
    g1 = cv2.cvtColor(orig, cv2.COLOR_BGR2GRAY)
    g2 = cv2.cvtColor(ref, cv2.COLOR_BGR2GRAY)
    sift = cv2.SIFT_create(8000)
    k1, d1 = sift.detectAndCompute(g1, None)
    k2, d2 = sift.detectAndCompute(g2, None)
    pares = cv2.BFMatcher().knnMatch(d2, d1, k=2)
    bons = [a for a, b in pares if a.distance < 0.7 * b.distance]
    if len(bons) < 12:
        print("aviso: poucos pontos em comum; usando só o redimensionamento")
        return ref
    src = np.float32([k2[a.queryIdx].pt for a in bons])
    dst = np.float32([k1[a.trainIdx].pt for a in bons])
    hm, inl = cv2.findHomography(src, dst, cv2.RANSAC, 3.0)
    print(f"alinhamento: {int(inl.sum())}/{len(bons)} pontos")
    return cv2.warpPerspective(ref, hm, (w, h), flags=cv2.INTER_LANCZOS4,
                               borderMode=cv2.BORDER_REFLECT)


def casar_cor(orig, ref, valido, forca):
    """Casa o histograma (Lab) da original com o da referência na região válida."""
    import cv2

    lo = cv2.cvtColor(orig, cv2.COLOR_BGR2LAB)
    lr = cv2.cvtColor(ref, cv2.COLOR_BGR2LAB)
    out = lo.copy()
    x = np.arange(256, dtype=np.float32)
    for c in range(3):
        ho = np.bincount(lo[..., c][valido], minlength=256).astype(np.float64)
        hr = np.bincount(lr[..., c][valido], minlength=256).astype(np.float64)
        co, cr = np.cumsum(ho) / ho.sum(), np.cumsum(hr) / hr.sum()
        lut = np.interp(co, cr, x).astype(np.float32)
        lut = cv2.GaussianBlur(lut.reshape(1, -1), (0, 0), 6).ravel()  # curva suave
        lut = x + forca * (lut - x)
        out[..., c] = np.clip(lut[lo[..., c]], 0, 255).astype(np.uint8)
    return cv2.cvtColor(out, cv2.COLOR_LAB2BGR)


def desfoque_mascarado(img, fundo01, sigma):
    """Desfoque gaussiano que ignora a pessoa (evita halo da roupa no fundo)."""
    import cv2

    if sigma <= 0:
        return img
    f = fundo01[..., None].astype(np.float32)
    num = cv2.GaussianBlur(img.astype(np.float32) * f, (0, 0), sigma)
    den = cv2.GaussianBlur(f, (0, 0), sigma)
    den = den[..., None] if den.ndim == 2 else den
    return np.where(den > 1e-3, num / np.maximum(den, 1e-3), img).astype(np.float32)


def smooth(x, a, b):
    t = np.clip((x - a) / max(b - a, 1e-6), 0, 1)
    return t * t * (3 - 2 * t)


def ruido_hf(img, m):
    import cv2

    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    return float((g - cv2.GaussianBlur(g, (0, 0), 1.5))[m].std())


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("original")
    ap.add_argument("referencia")
    ap.add_argument("saida")
    ap.add_argument("--horizonte", nargs=2, type=float, metavar=("Y0", "Y1"), default=None,
                    help="faixa (px) da transição: acima de Y0 = original; abaixo de Y1 = referência "
                         "(padrão: 43%% e 48%% da altura)")
    ap.add_argument("--rastros-topo", type=float, default=None,
                    help="Y (px) a partir do qual rastros de luz da referência entram por clareamento acima do horizonte")
    ap.add_argument("--cor", type=float, default=0.9, help="força do casamento de cor do fundo original (0-1)")
    ap.add_argument("--bokeh", type=float, default=0.0, help="desfoque (sigma px) do fundo original; 0 = nítido")
    ap.add_argument("--nitidez", type=float, default=0.5, help="nitidez aplicada à região vinda da referência")
    ap.add_argument("--grao", type=float, default=1.0, help="quanto do grão da original repor na região da referência")
    ap.add_argument("--contracao", type=int, default=2, help="px de contração da borda do recorte onde o fundo é trocado")
    ap.add_argument("--descontaminar", type=float, default=1.0,
                    help="0-1: troca a cor da borda da roupa pela cor do interior (remove contorno do fundo antigo)")
    ap.add_argument("--franja", choices=["espelho", "inpaint"], default="espelho",
                    help="como preencher a sobra da silhueta da referência fora do recorte original")
    ap.add_argument("--sombra", type=float, default=0.0,
                    help="0-1: sombra de contato sob os pés (use quando o chão vem de uma referência sem a pessoa)")
    ap.add_argument("--ref-sem-pessoa", action="store_true",
                    help="a referência foi gerada a partir de uma chapa SEM a pessoa (nada a apagar nela)")
    ap.add_argument("--modelo", default="birefnet-portrait")
    ap.add_argument("--mascaras", default=None, help="prefixo para salvar/reaproveitar máscaras (.orig.png/.ref.png)")
    ap.add_argument("--qualidade", type=int, default=97, help="qualidade se a saída for JPEG")
    a = ap.parse_args()
    _dep()
    import os
    import cv2

    orig = cv2.imread(a.original)
    ref = cv2.imread(a.referencia)
    if orig is None or ref is None:
        sys.exit("não consegui abrir as imagens")
    h, w = orig.shape[:2]
    y0, y1 = a.horizonte or (0.43 * h, 0.48 * h)
    topo = a.rastros_topo if a.rastros_topo is not None else y0 - 0.08 * h

    ref = alinhar(ref, orig)

    def mascara(img, suf):
        p = f"{a.mascaras}.{suf}.png" if a.mascaras else None
        if p and os.path.exists(p):
            return cv2.imread(p, 0)
        m = segmentar(img, a.modelo)
        if p:
            cv2.imwrite(p, m)
        return m

    mo = mascara(orig, "orig")
    mr = np.zeros_like(mo) if a.ref_sem_pessoa else mascara(ref, "ref")

    k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1, 2 * n + 1))
    pessoa_larga = cv2.dilate(((mo > 20) | (mr > 20)).astype(np.uint8), k(8)).astype(bool)

    # 1) referência sem a silhueta dela. Só a franja fora do recorte original chega a aparecer.
    #    "espelho": cada pixel do buraco copia o pixel do fundo espelhado em relação à borda
    #    mais próxima -> a textura real (asfalto, rastros) continua para dentro, sem faixa lisa.
    #    "inpaint": Telea clássico (borra; deixa um contorno liso visível sobre asfalto).
    buraco = cv2.dilate((mr > 14).astype(np.uint8), k(1))
    if not buraco.any():
        ref_bg = ref.copy()
    elif a.franja == "inpaint":
        ref_bg = cv2.inpaint(ref, buraco, 6, cv2.INPAINT_TELEA)
    else:
        _, rot = cv2.distanceTransformWithLabels(buraco, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
        ys, xs = np.nonzero(buraco == 0)
        qy = np.zeros(rot.max() + 1, np.int32)
        qx = np.zeros(rot.max() + 1, np.int32)
        qy[rot[ys, xs]], qx[rot[ys, xs]] = ys, xs
        py, px = np.nonzero(buraco)
        ny, nx = qy[rot[py, px]], qx[rot[py, px]]          # pixel válido mais próximo
        ey, ex = np.clip(2 * ny - py, 0, h - 1), np.clip(2 * nx - px, 0, w - 1)  # espelhado
        ruim = buraco[ey, ex] > 0
        ey[ruim], ex[ruim] = ny[ruim], nx[ruim]
        ref_bg = ref.copy()
        ref_bg[py, px] = ref[ey, ex]
        # suaviza só o trecho preenchido (tira o serrilhado do espelhamento)
        mb = cv2.GaussianBlur(buraco.astype(np.float32), (0, 0), 0.8)[..., None]
        ref_bg = (ref_bg * (1 - mb) + cv2.GaussianBlur(ref_bg, (0, 0), 1.4) * mb).astype(np.uint8)

    # 2) fundo original com a cor da referência (prédios/letreiros permanecem reais)
    yy = np.arange(h, dtype=np.float32)[:, None] * np.ones((1, w), np.float32)
    valido = (~pessoa_larga) & (yy < y0)
    cima = casar_cor(orig, ref, valido, a.cor).astype(np.float32)
    fundo01 = 1.0 - cv2.dilate((mo > 20).astype(np.uint8), k(2)).astype(np.float32)
    cima = desfoque_mascarado(cima, fundo01, a.bokeh)

    # 3) região vinda da referência: nitidez leve + grão compatível com a original
    baixo = ref_bg.astype(np.float32)
    if a.nitidez > 0:
        baixo = baixo + a.nitidez * (baixo - cv2.GaussianBlur(baixo, (0, 0), 1.2))
    if a.grao > 0:
        zona = (~pessoa_larga) & (yy > y1)
        falta = max(ruido_hf(orig, zona) ** 2 - ruido_hf(ref, zona) ** 2, 0) ** 0.5
        rng = np.random.default_rng(7)
        g = rng.normal(0, 1, (h, w)).astype(np.float32)
        g = cv2.GaussianBlur(g, (0, 0), 0.7)
        g *= a.grao * falta * 0.6 / max(g.std(), 1e-6)
        baixo = baixo + g[..., None]
        print(f"grão reposto: sigma {a.grao * falta * 0.6:.2f}")

    # 4) rastros de luz que sobem acima do horizonte: entram só por clareamento
    dif = (ref_bg.astype(np.float32) - cima).max(axis=2)
    t = smooth(cv2.GaussianBlur(dif, (0, 0), 3), 18, 60) * smooth(yy, topo, topo + 0.03 * h)
    t = cv2.GaussianBlur(t, (0, 0), 2)[..., None]
    cima = cima * (1 - t) + np.maximum(cima, ref_bg.astype(np.float32)) * t

    # 5) transição vertical original -> referência
    wy = smooth(yy, y0, y1)[..., None]
    fundo = cima * (1 - wy) + baixo * wy

    # 6) pessoa: pixels originais, sem qualquer retoque no interior do recorte.
    #    Só onde o fundo foi trocado (wy>0) a borda é contraída e "descontaminada":
    #    a faixa de 2-3 px do contorno recebe a cor do interior da roupa, eliminando
    #    o contorno claro/azulado herdado do fundo antigo. Rosto e cabelo ficam na
    #    zona do fundo original e não são tocados.
    alfa_o = cv2.GaussianBlur(mo, (0, 0), 0.8).astype(np.float32) / 255.0
    alfa_c = cv2.GaussianBlur(cv2.erode(mo, k(max(a.contracao, 1))), (0, 0), 0.9).astype(np.float32) / 255.0
    alfa = (alfa_o * (1 - wy[..., 0]) + alfa_c * wy[..., 0])[..., None]
    miolo = cv2.erode((mo > 128).astype(np.uint8), k(a.contracao + 3)).astype(np.float32)
    num = cv2.GaussianBlur(orig.astype(np.float32) * miolo[..., None], (0, 0), 3)
    den = cv2.GaussianBlur(miolo, (0, 0), 3)[..., None]
    ext = np.where(den > 1e-3, num / np.maximum(den, 1e-3), orig)
    faixa = ((1 - miolo) * smooth(den[..., 0], 0.02, 0.25) * wy[..., 0])[..., None] * a.descontaminar
    pessoa = orig.astype(np.float32) * (1 - faixa) + ext * faixa
    if a.sombra > 0:
        # sombra de contato: só junto à base da silhueta (os 6% finais da altura da pessoa)
        ys = np.where((mo > 128).any(1))[0]
        y_pe = int(ys.max()); alt = y_pe - int(ys.min())
        base = np.zeros((h, w), np.float32)
        y0 = y_pe - int(alt * 0.06)
        base[y0:y_pe + 1] = (mo[y0:y_pe + 1] > 128)
        d = max(3, int(alt * 0.009))
        base = cv2.warpAffine(base, np.float32([[1, 0, 0], [0, 1, d]]), (w, h))
        sombra = np.maximum(cv2.GaussianBlur(base, (0, 0), d * 1.2) * 0.9, cv2.GaussianBlur(base, (0, 0), d * 4) * 0.5)
        fundo = fundo * (1 - np.clip(sombra, 0, 1)[..., None] * a.sombra)
    final = pessoa * alfa + fundo * (1 - alfa)
    final = np.clip(final, 0, 255).astype(np.uint8)

    par = [cv2.IMWRITE_JPEG_QUALITY, a.qualidade] if a.saida.lower().endswith((".jpg", ".jpeg")) else []
    cv2.imwrite(a.saida, final, par)
    print(f"ok: {a.saida} ({w}x{h})")


if __name__ == "__main__":
    main()
