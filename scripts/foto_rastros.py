#!/usr/bin/env python3
"""Rastros de luz (long exposure) PROCEDURAIS no fundo de uma foto noturna de rua,
sem IA generativa e sem tocar na pessoa (pixels originais por cima de tudo).

Como funciona
  - Os rastros são retas que passam pelo ponto de fuga da via (perspectiva real):
    cada veículo tem pista (0 = meio-fio distante, 1 = meio-fio próximo), altura da
    lanterna e cor; a espessura afina em direção ao ponto de fuga.
  - Cada rastro ganha núcleo quente, halo, bloom e REFLEXO no asfalto molhado
    (espelhado em relação ao chão da pista, borrado e modulado pela textura).
  - Oclusão: pessoa (segmentação), polígonos sólidos (postes) e "grades"
    (pixels escuros dentro de um polígono = barras do gradil em primeiro plano).
  - `seed` diferente => tráfego diferente (para fotos postadas em sequência).

Uso
  python3 scripts/foto_rastros.py foto.jpg saida.png --config cena.json \
      [--fundo chapa_sem_veiculos.png] [--grade biblioteca/grades/long-exposure-noturno.json]

Config (JSON, coordenadas em px da foto):
  {"vp": [x, y],                      ponto de fuga da via
   "pistas": [y_longe, y_perto],      y do chão dos dois meios-fios em x = 0
   "faixa_u": [0.05, 0.6],            trecho da via usado pelos veículos
   "estrada": [[[x,y],...], ...],     polígonos do asfalto (recebem reflexo)
   "oclusores": [[[x,y],...], ...],   primeiro plano sólido (poste, placa)
   "grades": [[[x,y],...], ...],      regiões onde pixel escuro = gradil na frente
   "seed": 11, "n": 12,
   "mix": {"farol": 4, "lanterna": 4, "moto": 1, "pisca": 1, "onibus": 1, "led": 1},
   "veiculos": [{"tipo": "lanterna", "u": 0.4, "x0": 0, "x1": 1, "brilho": 1.0}]  (opcional, fixa manualmente)
  }
Dependências: pip install opencv-python-headless "rembg[cpu]"
"""
import argparse
import json
import os
import sys

import numpy as np

# cor (RGB LINEAR 0-1), altura da lanterna (m), distância entre as duas lanternas (m), brilho, diâmetro (m)
TIPOS = {
    "farol":    dict(cor=(1.00, 0.48, 0.10), h=(0.55, 0.80), par=1.45, brilho=1.5, d=0.030),
    "lanterna": dict(cor=(1.00, 0.035, 0.010), h=(0.75, 1.00), par=1.40, brilho=1.5, d=0.028),
    "moto":     dict(cor=(1.00, 0.60, 0.22), h=(0.85, 1.05), par=0.0,  brilho=1.5, d=0.026),
    "pisca":    dict(cor=(1.00, 0.28, 0.010), h=(0.70, 0.90), par=0.0,  brilho=1.5, d=0.024),
    "led":      dict(cor=(0.30, 0.62, 1.00), h=(0.60, 0.80), par=1.50, brilho=1.5, d=0.026),
    "onibus":   dict(cor=(1.00, 0.05, 0.02), h=(1.00, 1.15), par=2.10, brilho=1.5, d=0.034),
}
LARGURA_VIA_M = 17.0
ALTURA_CAMERA_M = 1.5


def smooth(x, a, b):
    t = np.clip((x - a) / max(b - a, 1e-6), 0, 1)
    return t * t * (3 - 2 * t)


def ruido1d(rng, n, escala):
    """Ruído suave 0-1 ao longo de x."""
    pts = rng.random(int(n / escala) + 4)
    xs = np.linspace(0, len(pts) - 1, n)
    i = np.floor(xs).astype(int).clip(0, len(pts) - 2)
    f = xs - i
    f = f * f * (3 - 2 * f)
    return pts[i] * (1 - f) + pts[i + 1] * f


def sortear_veiculos(cfg, rng):
    if cfg.get("veiculos"):
        base = list(cfg["veiculos"])
    else:
        base = []
    mix = cfg.get("mix", {"farol": 4, "lanterna": 4, "moto": 1, "pisca": 1, "onibus": 1, "led": 1})
    nomes = list(mix)
    pesos = np.array([mix[k] for k in nomes], float)
    u0, u1 = cfg.get("faixa_u", [0.05, 0.6])
    falta = max(cfg.get("n", 12) - len(base), 0)
    ordem = rng.permutation(falta)
    for i in range(falta):
        tipo = nomes[rng.choice(len(nomes), p=pesos / pesos.sum())]
        # pistas estratificadas: os rastros não se amontoam numa faixa só
        u = u0 + (ordem[i] + rng.uniform(0.15, 0.85)) / falta * (u1 - u0)
        v = dict(tipo=tipo, u=float(u), brilho=float(rng.uniform(0.7, 1.1)))
        if rng.random() < 0.25:  # veículo que entrou/saiu/parou durante a exposição
            a = float(rng.uniform(-0.1, 0.5))
            v["x0"], v["x1"] = a, a + float(rng.uniform(0.45, 0.9))
        base.append(v)
    return base


def render(cfg, h, w, rng):
    """Devolve (nucleo+halo, bloom, reflexo) em RGB float, antes da oclusão."""
    vx, vy = cfg["vp"]
    yl, yp = cfg["pistas"]
    luz = np.zeros((h, w, 3), np.float32)
    bloom = np.zeros((h, w, 3), np.float32)
    refl = np.zeros((h, w, 3), np.float32)
    x = np.arange(w, dtype=np.float32)
    s = (vx - x) / vx                       # escala de perspectiva (1 em x=0)
    s = np.maximum(s, 0.02) if vx > 0 else s
    Y = np.arange(h, dtype=np.float32)[:, None]

    def traco(dst, yc, sig, inten, cor, perfil):
        lo = int(max(np.floor((yc - 6 * sig).min()) - 2, 0))
        hi = int(min(np.ceil((yc + 6 * sig).max()) + 3, h))
        if hi <= lo:
            return
        d = Y[lo:hi] - yc[None, :]
        if perfil == "exp":
            p = np.exp(-np.abs(d) / sig[None, :])
        else:
            p = np.exp(-0.5 * (d / sig[None, :]) ** 2)
        dst[lo:hi] += (p * inten[None, :])[..., None] * np.asarray(cor, np.float32)

    for v in sortear_veiculos(cfg, rng):
        t = TIPOS[v["tipo"]]
        yg0 = yl + v["u"] * (yp - yl)
        px_m = (yg0 - vy) / ALTURA_CAMERA_M                # px por metro em x=0
        dyg = t["par"] / LARGURA_VIA_M * (yp - yl)          # 2ª lanterna = outra posição lateral
        hl0 = v.get("h", rng.uniform(*t["h"]))
        lamp = [(yg0, hl0, t["cor"], 1.0)]
        if t["par"] > 0:
            lamp.append((yg0 + dyg, hl0, t["cor"], rng.uniform(0.8, 1.0)))
        if v["tipo"] == "onibus":                           # luzes de teto e faixa lateral
            lamp.append((yg0 + dyg * 0.5, 3.05, (1.0, 0.62, 0.15), 0.22))
            lamp.append((yg0 + dyg, 2.2, (0.55, 0.85, 1.0), 0.16))
        env = np.ones(w, np.float32)
        if "x0" in v:
            a, b = v["x0"] * w, v["x1"] * w
            env = (smooth(x, a, a + 0.10 * w) * (1 - smooth(x, b - 0.10 * w, b))).astype(np.float32)
        osc = (0.78 + 0.22 * ruido1d(rng, w, 90)).astype(np.float32)
        if v["tipo"] == "pisca":
            fase = np.cumsum(1.0 / np.maximum(110 * s, 12))
            osc = osc * (0.08 + 0.92 * smooth(np.sin(2 * np.pi * fase + rng.uniform(0, 6)), -0.15, 0.15))
        ond = (rng.uniform(0.3, 1.0) * np.sin(2 * np.pi * x / rng.uniform(260, 520) + rng.uniform(0, 6))
               + 2.0 * (ruido1d(rng, w, 200) - 0.5)).astype(np.float32)
        for yg, hl, cor, k in lamp:
            fator = 1 - hl / ALTURA_CAMERA_M
            yl0 = vy + (yg - vy) * fator
            yc = vy + (yl0 - vy) * s + ond * s * 1.6
            # espessura cresce menos que a perspectiva nas pistas próximas (rastro elegante, não uma faixa)
            sig_real = 0.5 * t["d"] * 150.0 * (px_m / 150.0) ** 0.6 * s
            sig = np.maximum(sig_real, 0.75)
            # lanterna menor que 1 px (longe) não pode ficar mais forte do que é
            inten = t["brilho"] * v.get("brilho", 1.0) * k * env * osc * np.clip(sig_real / sig, 0.15, 1)
            quente = tuple(c * 0.5 + 0.5 for c in cor)      # miolo estourado; a cor fica na borda
            traco(luz, yc, sig, inten * 1.0, cor, "gauss")
            traco(luz, yc, 0.42 * sig + 0.25, inten * 1.5, quente, "gauss")
            traco(luz, yc, 2.2 * sig + 0.8, inten * 0.05, cor, "gauss")
            traco(bloom, yc, 4 * sig + 5, inten * 0.004, cor, "exp")
            # reflexo: espelho em relação ao chão da pista
            yr = vy + ((2 * yg - yl0) - vy) * s + ond * s * 2.5
            traco(refl, yr, 3 * sig + 2, inten * 0.035, cor, "gauss")
    return luz, bloom, refl


def poligonos(lista, h, w):
    import cv2

    m = np.zeros((h, w), np.uint8)
    for p in lista or []:
        cv2.fillPoly(m, [np.array(p, np.int32)], 255, cv2.LINE_AA)
    return m.astype(np.float32) / 255.0


def aplicar_grade(img, caminho, forca):
    import cv2

    luts = np.array(json.load(open(caminho))["lab"], np.float32)
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    x = np.arange(256, dtype=np.float32)
    for c in range(3):
        lut = x + forca * (luts[c] - x)
        lab[..., c] = np.clip(lut[lab[..., c]], 0, 255).astype(np.uint8)
    return cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("imagem")
    ap.add_argument("saida")
    ap.add_argument("--config", required=True)
    ap.add_argument("--fundo", help="chapa de fundo já sem veículos (mesmo enquadramento); padrão: a própria foto")
    ap.add_argument("--grade", help="JSON de curvas Lab (ver biblioteca/grades/); aplicado só ao fundo")
    ap.add_argument("--grade-forca", type=float, default=0.9)
    ap.add_argument("--intensidade", type=float, default=1.0, help="brilho geral dos rastros")
    ap.add_argument("--reflexo", type=float, default=1.0, help="força do reflexo no asfalto")
    ap.add_argument("--asfalto", type=float, default=0.0,
                    help="0-1: escurece e dessatura o asfalto (aspecto molhado; realça os rastros)")
    ap.add_argument("--seed", type=int, default=None, help="sobrepõe o seed do config")
    ap.add_argument("--mascara", help="PNG da máscara da pessoa (gera e salva se não existir)")
    ap.add_argument("--modelo", default="birefnet-portrait")
    ap.add_argument("--qualidade", type=int, default=97)
    a = ap.parse_args()
    try:
        import cv2
    except ImportError:
        sys.exit('Faltam dependências: pip install opencv-python-headless "rembg[cpu]"')

    cfg = json.load(open(a.config))
    orig = cv2.imread(a.imagem)
    if orig is None:
        sys.exit("não consegui abrir a imagem")
    h, w = orig.shape[:2]
    chapa = cv2.imread(a.fundo) if a.fundo else orig.copy()

    if a.mascara and os.path.exists(a.mascara):
        mo = cv2.imread(a.mascara, 0)
    else:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        from foto_fundo import segmentar
        mo = segmentar(orig, a.modelo)
        if a.mascara:
            cv2.imwrite(a.mascara, mo)
    alfa = cv2.GaussianBlur(mo, (0, 0), 0.8).astype(np.float32)[..., None] / 255.0

    fundo = aplicar_grade(chapa, a.grade, a.grade_forca) if a.grade else chapa
    fundo = fundo.astype(np.float32) / 255.0

    estrada = cv2.GaussianBlur(poligonos(cfg.get("estrada"), h, w), (0, 0), 2.0)
    trocado = np.zeros((h, w), np.float32)
    if a.asfalto > 0:
        # só o que é asfalto iluminado de azul dentro dos polígonos (faixas, meio-fio e sombras ficam)
        cb = cv2.medianBlur(chapa, 3).astype(np.float32) / 255.0   # mediana: preserva frestas estreitas
        azul = smooth(cb[..., 0] - cb[..., 2], 0.10, 0.30)
        cinza = fundo.mean(axis=2, keepdims=True)
        molhado = (cinza + (fundo - cinza) * (1 - 0.65 * a.asfalto)) * (1 - 0.62 * a.asfalto)
        e = (estrada * azul)[..., None]
        fundo = fundo * (1 - e) + molhado * e
        trocado = np.clip(cv2.GaussianBlur(cv2.dilate(e[..., 0], np.ones((15, 15), np.uint8)), (0, 0), 3), 0, 1)

    # primeiro plano que tapa os rastros
    lum = chapa.max(axis=2).astype(np.float32)
    barras = poligonos(cfg.get("grades"), h, w) * (1 - smooth(lum, 45, 95))
    frente = np.maximum(poligonos(cfg.get("oclusores"), h, w), barras)
    frente = np.maximum(cv2.GaussianBlur(frente, (0, 0), 0.7), alfa[..., 0])[..., None]

    seed = a.seed if a.seed is not None else cfg.get("seed", 1)
    luz, bloom, refl = render(cfg, h, w, np.random.default_rng(seed))

    # reflexo: só no asfalto, borrado na vertical e quebrado pela textura do piso
    g = cv2.cvtColor(chapa, cv2.COLOR_BGR2GRAY).astype(np.float32)
    tex = g - cv2.GaussianBlur(g, (0, 0), 2.5)
    tex = np.clip(0.75 + tex / (4 * tex.std() + 1e-6), 0.25, 1.6)[..., None]
    refl = cv2.GaussianBlur(refl, (0, 0), sigmaX=3, sigmaY=9) + 0.25 * cv2.GaussianBlur(refl, (0, 0), sigmaX=10, sigmaY=30)
    refl = refl * estrada[..., None] * tex * (1 - frente) * 0.55 * a.reflexo

    rgb = (luz * (1 - frente) + bloom * (1 - 0.8 * frente) + refl) * a.intensidade
    rgb = 1 - np.exp(-rgb)                                   # núcleo satura sem estourar duro
    rgb = rgb[..., ::-1]                                     # RGB -> BGR
    # soma de luz em espaço linear (como no sensor): cores vivas, sem aspecto leitoso
    lin = np.power(np.clip(fundo, 0, 1), 2.2)
    comp = np.power(1 - (1 - lin) * (1 - rgb), 1 / 2.2)

    # onde o asfalto atrás da pessoa escureceu, a borda do recorte ainda traz o azul antigo:
    # contrai 2 px e usa a cor do interior da roupa nessa faixa (rosto/cabelo não entram)
    ke = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1, 2 * n + 1))
    if a.asfalto > 0:
        # frestas de asfalto azul que a segmentação fechou (ex.: entre a mão e o corpo) voltam a ser fundo
        ob = orig.astype(np.float32) / 255.0
        fresta = smooth(ob[..., 0] - ob[..., 2], 0.45, 0.60) * (trocado > 0.5)
        mo = (mo.astype(np.float32) * (1 - fresta)).astype(np.uint8)
        alfa = cv2.GaussianBlur(mo, (0, 0), 0.8).astype(np.float32)[..., None] / 255.0
    alfa_c = cv2.GaussianBlur(cv2.erode(mo, ke(2)), (0, 0), 0.9).astype(np.float32) / 255.0
    alfa = (alfa[..., 0] * (1 - trocado) + alfa_c * trocado)[..., None]
    miolo = cv2.erode((mo > 128).astype(np.uint8), ke(5)).astype(np.float32)
    num = cv2.GaussianBlur(orig.astype(np.float32) * miolo[..., None], (0, 0), 3)
    den = cv2.GaussianBlur(miolo, (0, 0), 3)[..., None]
    ext = np.where(den > 1e-3, num / np.maximum(den, 1e-3), orig)
    faixa = ((1 - miolo) * smooth(den[..., 0], 0.02, 0.25) * trocado)[..., None]
    pessoa = (orig.astype(np.float32) * (1 - faixa) + ext * faixa) / 255.0
    final = pessoa * alfa + comp * (1 - alfa)
    final = np.clip(final * 255.0 + 0.5, 0, 255).astype(np.uint8)
    par = [cv2.IMWRITE_JPEG_QUALITY, a.qualidade] if a.saida.lower().endswith((".jpg", ".jpeg")) else []
    cv2.imwrite(a.saida, final, par)
    print(f"ok: {a.saida} ({w}x{h}) seed={seed}")


if __name__ == "__main__":
    main()
