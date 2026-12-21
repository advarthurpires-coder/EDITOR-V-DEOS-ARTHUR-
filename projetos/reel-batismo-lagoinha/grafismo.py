#!/usr/bin/env python3
"""Gera os overlays PNG (1080x1920) do Reel do batismo.

- moldura.png : borda preta com cantos internos arredondados (efeito "janela de filme")
- texto.png   : antítese em duas colunas (2Co 5:17, ARC) + assinatura discreta no canto superior direito

Uso: python3 grafismo.py [pasta_saida]
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
AQUI = Path(__file__).resolve().parent
FONTE = AQUI / "fontes" / "ArchivoNarrow.ttf"  # grotesca estreita, peso 700 (Google Fonts, OFL)

BORDA = 22      # px de preto em volta
RAIO = 46       # raio dos cantos internos

ESQ = ["AS COISAS VELHAS", "JÁ PASSARAM"]
DIR = ["EIS QUE TUDO", "SE FEZ NOVO"]
ASSINATURA = "LAGOINHA PATROCÍNIO"
TAM = 60            # corpo do texto principal
ENTRELINHA = 0.86   # entrelinha justa, como na referência
TRACKING = -1.5     # px entre letras (aperta o desenho)
Y_TEXTO = 905       # topo do bloco (≈ meio da tela, fora das áreas de interface do Instagram)
MARGEM = 64


def desenhar_linha(d, x, y, texto, fonte, tracking, alinhar="esq"):
    larguras = [d.textlength(c, font=fonte) for c in texto]
    total = sum(larguras) + tracking * (len(texto) - 1)
    if alinhar == "dir":
        x = x - total
    for c, lw in zip(texto, larguras):
        d.text((x, y), c, font=fonte, fill=(255, 255, 255, 255))
        x += lw + tracking
    return total


def moldura(saida: Path):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    mascara = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mascara).rounded_rectangle(
        (BORDA, BORDA, W - BORDA - 1, H - BORDA - 1), radius=RAIO, fill=255)
    alpha = Image.eval(mascara, lambda v: 255 - v)
    im.putalpha(alpha)
    im.save(saida / "moldura.png")


def texto(saida: Path):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(str(FONTE), TAM)
    passo = TAM * ENTRELINHA
    for i, linha in enumerate(ESQ):
        desenhar_linha(d, MARGEM, Y_TEXTO + i * passo, linha, f, TRACKING, "esq")
    for i, linha in enumerate(DIR):
        desenhar_linha(d, W - MARGEM, Y_TEXTO + i * passo, linha, f, TRACKING, "dir")
    fs = ImageFont.truetype(str(FONTE), 24)
    desenhar_linha(d, W - MARGEM, 455, ASSINATURA, fs, 2.0, "dir")
    # sombra muito suave para legibilidade sobre áreas claras (sem "caixa")
    sombra = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sombra.putalpha(im.getchannel("A").point(lambda v: int(v * 0.35)))
    from PIL import ImageFilter
    sombra = sombra.filter(ImageFilter.GaussianBlur(6))
    final = Image.alpha_composite(sombra, im)
    final.save(saida / "texto.png")


if __name__ == "__main__":
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "out"
    out.mkdir(parents=True, exist_ok=True)
    moldura(out)
    texto(out)
    print("ok:", out / "moldura.png", out / "texto.png")
