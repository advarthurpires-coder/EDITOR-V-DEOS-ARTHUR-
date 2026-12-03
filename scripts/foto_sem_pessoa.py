#!/usr/bin/env python3
"""Gera a "chapa" de uma foto SEM a pessoa (inpainting LaMa), para servir de base a um gerador de imagem.

Fluxo de privacidade do estúdio (fundo generativo sem expor a pessoa):
  1. python3 scripts/foto_sem_pessoa.py foto.jpg chapa.jpg [--mascara mask.png]
  2. enviar SÓ a chapa ao gerador (ex.: pedir tráfego em longa exposição, mesma câmera e enquadramento)
  3. python3 scripts/foto_fundo.py foto.jpg chapa_gerada.jpg saida.png --ref-sem-pessoa --sombra 0.8 --horizonte Y0 Y1
     (a pessoa e os prédios voltam da foto original; só a rua vem da imagem gerada)

O preenchimento é feito a meia resolução: buraco grande fica mais coerente e o detalhe ali não importa,
porque a pessoa original volta por cima na composição.

Dependências (não fazem parte do setup padrão):
  pip install opencv-python-headless torch "rembg[cpu]"
  modelo: tools/modelos/big-lama.pt (release do repositório enesmsahin/simple-lama-inpainting no GitHub)
"""
import argparse
import os
import sys
import warnings

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("foto")
    ap.add_argument("saida")
    ap.add_argument("--mascara", help="máscara da pessoa (branco = pessoa); se omitida, segmenta com rembg")
    ap.add_argument("--modelo-seg", default="birefnet-portrait")
    ap.add_argument("--lama", default=os.path.join(RAIZ, "tools", "modelos", "big-lama.pt"))
    ap.add_argument("--dilatar", type=int, default=31, help="px de folga em volta da silhueta")
    ap.add_argument("--escala", type=float, default=0.5, help="resolução relativa do preenchimento")
    ap.add_argument("--qualidade", type=int, default=95)
    a = ap.parse_args()

    try:
        import cv2
        import numpy as np
        import torch
    except ImportError as e:
        sys.exit(f"dependência ausente ({e.name}): pip install opencv-python-headless torch")
    if not os.path.exists(a.lama):
        sys.exit(f"modelo LaMa não encontrado em {a.lama} (baixar big-lama.pt; ver docstring)")
    warnings.filterwarnings("ignore")

    o = cv2.imread(a.foto)
    if o is None:
        sys.exit(f"não consegui abrir {a.foto}")
    h, w = o.shape[:2]
    if a.mascara:
        m = cv2.imread(a.mascara, 0)
    else:
        from rembg import new_session, remove
        m = np.array(remove(cv2.cvtColor(o, cv2.COLOR_BGR2RGB), session=new_session(a.modelo_seg), only_mask=True))
    if m is None or m.shape != (h, w):
        sys.exit("máscara inválida ou de tamanho diferente da foto")

    furo = cv2.dilate((m > 10).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (a.dilatar, a.dilatar)))
    if not furo.any():
        sys.exit("nenhuma pessoa encontrada na máscara")
    ys, xs = np.nonzero(furo)
    pad = 260
    x0 = max((xs.min() - pad) // 8 * 8, 0)
    y0 = max((ys.min() - pad) // 8 * 8, 0)
    x1 = min(x0 + ((xs.max() + pad - x0) // 8 + 1) * 8, w // 8 * 8)
    y1 = min(y0 + ((ys.max() + pad - y0) // 8 + 1) * 8, h // 8 * 8)

    modelo = torch.jit.load(a.lama, map_location="cpu").eval()
    img = cv2.cvtColor(o[y0:y1, x0:x1], cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    mk = furo[y0:y1, x0:x1].astype(np.float32)
    hs, ws = int(img.shape[0] * a.escala) // 8 * 8, int(img.shape[1] * a.escala) // 8 * 8
    im_s = cv2.resize(img, (ws, hs), interpolation=cv2.INTER_AREA)
    mk_s = (cv2.resize(mk, (ws, hs)) > 0.1).astype(np.float32)
    with torch.no_grad():
        r = modelo(torch.from_numpy(im_s).permute(2, 0, 1)[None], torch.from_numpy(mk_s)[None, None])
    r = r[0].permute(1, 2, 0).numpy().clip(0, 1)
    r = cv2.resize(r, (img.shape[1], img.shape[0]), interpolation=cv2.INTER_CUBIC)
    al = cv2.GaussianBlur(mk, (0, 0), 3)[..., None]
    res = img * (1 - al) + r * al

    out = o.copy()
    out[y0:y1, x0:x1] = cv2.cvtColor((res * 255).clip(0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR)
    par = [cv2.IMWRITE_JPEG_QUALITY, a.qualidade] if a.saida.lower().endswith((".jpg", ".jpeg")) else []
    cv2.imwrite(a.saida, out, par)
    print(f"ok: {a.saida} ({w}x{h})")


if __name__ == "__main__":
    main()
