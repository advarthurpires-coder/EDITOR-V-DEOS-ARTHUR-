#!/usr/bin/env python3
"""Trilha original de "plantão/notícia" com suspense, sintetizada (sem direitos de terceiros).

Camadas: pad grave em ré menor, tique-taque de relógio em cada tempo, pulso de baixo em colcheias,
arpejo em semicolcheias (tensão), impactos/whooshes do `estudio.py sfx` nas trocas de cena,
riser antes do fecho e acorde-sino na assinatura. Saída WAV 48 kHz estéreo (normalizar no export).

Uso:
  python3 scripts/trilha_noticia.py saida.wav --duracao 16 --bpm 120 \
      --cenas 0,3,7,11 --selo 1.5 --riser 10 --final 13.5 --pulso 3 --arpejo 7
Os tempos (s) devem coincidir com as trocas de cena da composição (PlantaoNoticia: 0, 3, 7, 11, 13,5).
"""
import argparse
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

SR = 48000
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def nota(n):  # n semitons a partir de A4
    return 440.0 * 2 ** (n / 12)


# ré menor: D2=-31, F2=-28, A2=-24, Bb1=-35, A1=-36, D3=-19
def ler_wav(caminho):
    with wave.open(caminho) as w:
        dados = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        canais = w.getnchannels()
        sr = w.getframerate()
    dados = dados.reshape(-1, canais)
    if canais == 1:
        dados = np.repeat(dados, 2, axis=1)
    if sr != SR:
        raise SystemExit(f"{caminho}: taxa {sr} != {SR}")
    return dados


def gerar_sfx(pasta):
    os.makedirs(pasta, exist_ok=True)
    subprocess.run([sys.executable, os.path.join(RAIZ, "scripts", "estudio.py"), "sfx", "todos", pasta],
                   check=True, stdout=subprocess.DEVNULL)
    return {n[:-4]: ler_wav(os.path.join(pasta, n)) for n in os.listdir(pasta) if n.endswith(".wav")}


def somar(buf, som, t, ganho):
    i = int(t * SR)
    if i >= len(buf):
        return
    fim = min(len(buf), i + len(som))
    buf[i:fim] += som[: fim - i] * ganho


def passa_baixa(x, corte):
    a = np.exp(-2 * np.pi * corte / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):  # pad é curto (16 s) — laço simples é suficiente
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def pad(dur, freqs, tf):
    t = np.arange(int(dur * SR)) / SR
    x = np.zeros_like(t)
    for k, f in enumerate(freqs):
        for d in (-0.15, 0.15):
            fase = 2 * np.pi * (f + d) * t
            x += (np.sin(fase) + 0.35 * np.sin(2 * fase) + 0.15 * np.sin(3 * fase)) / (1 + k * 0.4)
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t) ** 2  # respiração lenta
    env = np.minimum(1, t / tf)
    return x * env


def pluck(f, dur=0.35, brilho=1.0):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 14) * np.minimum(1, t / 0.003)
    return (np.sin(2 * np.pi * f * t) + 0.5 * brilho * np.sin(4 * np.pi * f * t) + 0.2 * brilho * np.sin(6 * np.pi * f * t)) * env


def baixo(f, dur=0.22):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 11) * np.minimum(1, t / 0.004)
    return np.tanh(2.2 * np.sin(2 * np.pi * f * t)) * env


def tique(agudo=True):
    t = np.arange(int(0.035 * SR)) / SR
    f = 3300 if agudo else 2500
    ruido = np.random.default_rng(3 if agudo else 4).standard_normal(len(t)) * 0.25
    return (np.sin(2 * np.pi * f * t) + ruido) * np.exp(-t * 160)


def sino(freqs, dur=2.6):
    t = np.arange(int(dur * SR)) / SR
    x = np.zeros_like(t)
    for f in freqs:
        for mult, g, dec in ((1, 1, 2.2), (2.76, 0.35, 4.5), (5.4, 0.15, 7)):
            x += g * np.sin(2 * np.pi * f * mult * t) * np.exp(-t * dec)
    return x * np.minimum(1, t / 0.004)


def estereo(x, pan=0.0):
    return np.stack([x * (1 - max(0, pan)), x * (1 + min(0, pan))], axis=1)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("saida")
    ap.add_argument("--duracao", type=float, default=16)
    ap.add_argument("--bpm", type=float, default=120)
    ap.add_argument("--cenas", default="0,3,7,11", help="tempos (s) das trocas de cena com impacto")
    ap.add_argument("--selo", type=float, default=1.5, help="tempo do impacto do selo (ou -1)")
    ap.add_argument("--riser", type=float, default=10, help="início do riser (ou -1)")
    ap.add_argument("--final", type=float, default=13.5, help="tempo da assinatura/logo")
    ap.add_argument("--pulso", type=float, default=3, help="início do pulso de baixo")
    ap.add_argument("--arpejo", type=float, default=7, help="início do arpejo")
    a = ap.parse_args()

    n = int(a.duracao * SR)
    musica = np.zeros((n, 2), dtype=np.float32)
    efeitos = np.zeros((n, 2), dtype=np.float32)
    tempo = 60 / a.bpm
    cenas = [float(x) for x in a.cenas.split(",") if x.strip()]

    # 1) pad grave (ré menor) até o final + cauda
    p = passa_baixa(pad(a.duracao, [nota(-31), nota(-24), nota(-28) * 2, nota(-19)], 1.2), 900)
    p = p / np.max(np.abs(p))
    fade_fim = np.clip((a.duracao - np.arange(n) / SR) / 1.2, 0, 1)
    musica += estereo(p * 0.22 * fade_fim)

    # 2) tique-taque em cada tempo até a assinatura
    k = 0
    t = 0.0
    while t < a.final - 0.01:
        somar(musica, estereo(tique(k % 2 == 0), 0.25 if k % 2 == 0 else -0.25), t, 0.16)
        t += tempo
        k += 1

    # 3) pulso de baixo em colcheias, progressão D–D–Bb–A por compasso
    raizes = [nota(-43), nota(-43), nota(-47), nota(-48)]
    t = a.pulso
    i = 0
    while t < a.final - 0.01:
        compasso = int((t - a.pulso) / (4 * tempo)) % 4
        acento = 1.0 if i % 2 == 0 else 0.6
        somar(musica, estereo(baixo(raizes[compasso] * 2)), t, 0.30 * acento)
        t += tempo / 2
        i += 1

    # 4) arpejo em semicolcheias (tensão crescente)
    acordes = [[-19, -16, -12, -7], [-19, -16, -12, -7], [-23, -19, -16, -11], [-24, -20, -17, -12]]
    t = a.arpejo
    i = 0
    while t < a.final - 0.3:
        compasso = int((t - a.arpejo) / (4 * tempo)) % 4
        f = nota(acordes[compasso][i % 4] + 12)
        cresc = 0.5 + 0.5 * min(1, (t - a.arpejo) / max(0.1, a.final - a.arpejo))
        somar(musica, estereo(pluck(f, brilho=cresc), 0.35 if i % 2 else -0.35), t, 0.075 * cresc)
        t += tempo / 4
        i += 1

    # 5) efeitos do estúdio nas trocas de cena
    with tempfile.TemporaryDirectory() as tmp:
        sfx = gerar_sfx(tmp)
    for c in cenas:
        somar(efeitos, sfx["impacto"], c, 0.55)
        if c >= 0.4:
            somar(efeitos, sfx["whoosh"], c - 0.32, 0.45)
    if a.selo >= 0:
        somar(efeitos, sfx["sub-boom"], a.selo, 0.6)
        somar(efeitos, sfx["pop"], a.selo, 0.35)
    if a.riser >= 0:
        r = sfx["riser"][: int((cenas[-1] - a.riser) * SR)] if cenas and cenas[-1] > a.riser else sfx["riser"]
        somar(efeitos, r * np.linspace(0, 1, len(r))[:, None], a.riser, 0.35)
    somar(efeitos, sfx["sub-boom"], a.final, 0.55)
    somar(efeitos, sfx["whoosh"], a.final - 0.3, 0.4)
    somar(musica, estereo(sino([nota(-7), nota(-4), nota(0), nota(5)])), a.final, 0.09)

    mix = musica + efeitos
    mix /= max(1e-6, np.max(np.abs(mix))) / 0.89
    pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
    os.makedirs(os.path.dirname(os.path.abspath(a.saida)), exist_ok=True)
    with wave.open(a.saida, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"trilha: {a.saida} ({a.duracao:.1f} s, {a.bpm:g} BPM)")


if __name__ == "__main__":
    main()
