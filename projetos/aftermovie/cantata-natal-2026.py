#!/usr/bin/env python3
"""Montagem do Reel "Cantata de Natal 2026" (aftermovie, 9:16) — gera props.json para a composição Remotion `Aftermovie`.

Estrutura (ficha de referência aftermovie-cantata-natal.md):
  gancho-rajada P&B (~0,24 s/plano) → flash → título sobre o cenário (neve) → Mov. 1 coral/louvor
  → flash → Mov. 2 adoração/plateia (+ frase cinética da letra) → flash → Mov. 3 encerramento → cartão final.
Trilha: áudio ao vivo da própria cantata (3 trechos longos, crossfade de 0,4 s escondido pelos flashes).

Uso:  python3 cantata-natal-2026.py  [--saida props.json]
      (os clipes normalizados ficam em projetos/remotion-base/public/brutos/cantata/ — ver normalizar.py)
"""
import argparse, json, subprocess
from pathlib import Path

PUB = Path(__file__).resolve().parents[1] / "remotion-base" / "public"
DIR = "brutos/cantata"

def yavg(clip, de, dur):
    """Luma média (0-255) do trecho — usada para equilibrar exposição entre tomadas."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(de), "-t", str(dur), "-i", str(PUB / DIR / f"{clip}.mp4"),
                        "-vf", "fps=4,signalstats,metadata=print:file=-", "-an", "-f", "null", "-"],
                       capture_output=True, text=True)
    v = [float(l.split("=")[1]) for l in r.stdout.splitlines() if "YAVG" in l]
    return sum(v) / len(v) if v else 80

# (clipe, início no clipe, duração, opções)
GANCHO = [("IMG_1669", .3), ("IMG_1688", .8), ("IMG_1670", .5), ("IMG_1689", .8), ("IMG_1667", .5),
          ("IMG_1684", 5.0), ("IMG_1682", 2.0), ("IMG_1668", 3.0), ("IMG_1691", 1.8), ("IMG_1679", 1.0)]
ABERTURA = [("IMG_1671", 0.0, 4.0, {"zoom": "in"})]
MOV1 = [
    ("IMG_1672", 1.0, 1.8, {}), ("IMG_1675", 0.0, 1.8, {}), ("IMG_1665", 10.0, 2.0, {"zoom": "in"}),
    ("IMG_1667", 0.0, 2.9, {}), ("IMG_1668", 1.5, 2.2, {}), ("IMG_1660", 2.9, 1.0, {}),
    ("IMG_1669", 0.0, 3.0, {"zoom": "in", "leak": True}), ("IMG_1670", 0.2, 2.4, {}), ("IMG_1670", 2.8, 1.8, {}),
    ("IMG_1669", 3.2, 1.6, {}), ("IMG_1674", 2.0, 2.0, {}), ("IMG_1670", 12.0, 2.2, {"leak": True}),
    ("IMG_1668", 4.0, 1.9, {}), ("IMG_1685", 0.0, 2.2, {"zoom": "out", "espelhar": "v"}), ("IMG_1685", 6.0, 2.6, {}),
]
MOV2 = [
    ("IMG_1684", 0.0, 3.0, {}), ("IMG_1679", 0.5, 2.2, {}), ("IMG_1680", 0.0, 2.0, {}), ("IMG_1688", 1.5, 2.2, {"leak": True}),
    ("IMG_1682", 1.0, 2.4, {}), ("IMG_1687", 2.5, 2.0, {}), ("IMG_1681", 1.0, 1.8, {}), ("IMG_1686", 0.5, 2.0, {}),
    ("IMG_1678", 0.0, 1.6, {}), ("IMG_1689", 0.0, 3.0, {"frase": ["Não há nada", "melhor", "que meu", "Deus"]}),
]
MOV3 = [
    ("IMG_1692", 2.0, 2.6, {}), ("IMG_1676", 2.0, 2.4, {"leak": True}), ("IMG_1691", 1.2, 2.0, {"zoom": "in"}),
    ("IMG_1671", 5.0, 2.0, {"zoom": "out"}),
]

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--saida", default=str(PUB.parent / "props-cantata.json"))
    a = ap.parse_args()
    cenas, flashes, leaks, frases, marcos = [], [], [], [], {}
    t = 0.0
    def add(clip, de, dur, o):
        nonlocal t
        y = yavg(clip, de, dur)
        exp = max(0.92, min(1.45, (78 / max(y, 1)) ** 0.5))  # aproxima a luma média de ~78 sem estourar
        c = {"src": f"{DIR}/{clip}.mp4", "de": de, "dur": dur, "exposicao": round(exp, 3)}
        for k in ("pb", "zoom", "espelhar"):
            if k in o: c[k] = o[k]
        cenas.append(c)
        if o.get("leak"): leaks.append(round(t, 3))
        if "frase" in o: frases.append({"palavras": o["frase"], "em": round(t + 0.3, 3), "porPalavra": 0.55, "segura": 0.5})
        t = round(t + dur, 3)
    for clip, de in GANCHO: add(clip, de, 0.24, {"pb": True})
    marcos["titulo"] = t; flashes.append(t); leaks.append(t)
    for c in ABERTURA: add(*c)
    marcos["mov1"] = t
    for c in MOV1: add(*c)
    marcos["mov2"] = t; flashes.append(t)
    for c in MOV2: add(*c)
    marcos["mov3"] = t; flashes.append(t)
    for c in MOV3: add(*c)
    marcos["final"] = t; flashes.append(t)
    final_dur = 3.6
    x = 0.4  # crossfade entre trechos da trilha (centrado no flash)
    faixas = [
        {"src": f"{DIR}/IMG_1665.wav", "de": 0.0, "em": 0.0, "dur": marcos["mov2"] + x / 2, "fadeIn": 0.15, "fadeOut": x},
        {"src": f"{DIR}/IMG_1664.wav", "de": 3.0, "em": marcos["mov2"] - x / 2, "dur": marcos["mov3"] - marcos["mov2"] + x, "fadeIn": x, "fadeOut": x},
        {"src": f"{DIR}/IMG_1666.wav", "de": 0.0, "em": marcos["mov3"] - x / 2, "dur": min(12.1, t + final_dur - marcos["mov3"] + x / 2), "fadeIn": x, "fadeOut": 1.6},
    ]
    props = {
        "cenas": cenas, "faixas": faixas, "flashes": flashes, "leaks": leaks,
        "neve": [[marcos["titulo"], marcos["mov1"] + 0.3]],
        "titulo": {"linha1": "Cantata", "linha2": "de Natal", "data": "20 · 12 · 2026", "em": marcos["titulo"] + 0.15, "dur": marcos["mov1"] - marcos["titulo"] - 0.1},
        "frases": frases,
        "final": {"linha1": "Feliz", "linha2": "Natal", "rodape": "Cantata de Natal · 2026", "dur": final_dur,
                  "fundo": {"src": f"{DIR}/IMG_1671.mp4", "de": 0.5, "dur": final_dur}},
        "grade": {"contraste": 1.08, "saturacao": 1.14, "brilho": 1.0},
    }
    Path(a.saida).write_text(json.dumps(props, ensure_ascii=False, indent=1))
    total = t + final_dur
    print(f"{len(cenas)} cenas · duração {total:.1f} s · marcos {marcos} · faixas até {max(f['em'] + f['dur'] for f in faixas):.1f} s")
    for f in faixas:
        print(f"  trilha {f['src']} {f['de']}s → em {f['em']:.2f}s por {f['dur']:.2f}s")

if __name__ == "__main__":
    main()
