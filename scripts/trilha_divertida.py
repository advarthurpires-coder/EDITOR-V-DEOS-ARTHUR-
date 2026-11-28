#!/usr/bin/env python3
"""Trilha divertida/cômica sintetizada (original, sem direitos de terceiros) para vídeos de humor.

"Oom-pah" saltitante em dó maior (C–Am–F–G): baixo staccato tipo tuba nos tempos 1 e 3, acorde em
pizzicato nos tempos 2 e 4, melodia de marimba em colcheias, bloquinho de madeira e chocalho leve.
Feita para ficar BAIXA sob uma voz (use ducking na mixagem). Saída WAV 48 kHz estéreo.

Uso:  python3 scripts/trilha_divertida.py saida.wav --duracao 20 --bpm 112
"""
import argparse
import os
import wave

import numpy as np

SR = 48000


def hz(n):  # semitons a partir de A4
    return 440.0 * 2 ** (n / 12)


# dó maior: C4=-9, D4=-7, E4=-5, F4=-4, G4=-2, A4=0, B4=2, C5=3
ACORDES = [
    {"raiz": -33, "quinta": -26, "notas": [-9, -5, -2]},  # C
    {"raiz": -36, "quinta": -29, "notas": [-12, -9, -5]},  # Am
    {"raiz": -40, "quinta": -33, "notas": [-16, -12, -9]},  # F
    {"raiz": -38, "quinta": -31, "notas": [-14, -10, -7]},  # G
]
# motivo de 2 compassos (8 colcheias cada), None = pausa; repete variando a última nota
MOTIVO = [
    [3, None, 0, 3, 7, None, 5, 3],
    [0, None, -2, 0, 3, 5, 3, None],
    [-4, None, 0, -4, 3, None, 0, -4],
    [-2, None, 2, 5, 7, 5, 2, None],
]


def env(n, ataque, decai):
    t = np.arange(n) / SR
    return np.minimum(1, t / ataque) * np.exp(-t * decai)


def marimba(f, dur=0.35):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.28 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 18)) * env(n, 0.002, 9)


def pizz(freqs, dur=0.22):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) for f in freqs)
    return x / len(freqs) * env(n, 0.003, 16)


def tuba(f, dur=0.24):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(6 * np.pi * f * t) + 0.25 * np.sin(10 * np.pi * f * t)
    return np.tanh(1.6 * x) * env(n, 0.01, 7)


def bloco(agudo=True):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    f = 1250 if agudo else 900
    return np.sin(2 * np.pi * f * t) * env(n, 0.0008, 70)


def chocalho(seed):
    n = int(0.05 * SR)
    r = np.random.default_rng(seed).standard_normal(n)
    r = np.diff(r, prepend=0)  # passa-alta simples
    return r * env(n, 0.004, 90) * 0.5


def somar(buf, som, t, ganho, pan=0.0):
    i = int(t * SR)
    if i >= len(buf):
        return
    fim = min(len(buf), i + len(som))
    s = som[: fim - i] * ganho
    buf[i:fim, 0] += s * (1 - max(0, pan))
    buf[i:fim, 1] += s * (1 + min(0, pan))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("saida")
    ap.add_argument("--duracao", type=float, default=20)
    ap.add_argument("--bpm", type=float, default=112)
    ap.add_argument("--fade", type=float, default=1.2, help="fade-out final (s)")
    a = ap.parse_args()

    n = int(a.duracao * SR)
    buf = np.zeros((n, 2), dtype=np.float32)
    tempo = 60 / a.bpm
    compasso = 4 * tempo
    k = 0
    t0 = 0.0
    while t0 < a.duracao:
        ac = ACORDES[k % 4]
        for b in range(4):
            tb = t0 + b * tempo
            if b in (0, 2):
                somar(buf, tuba(hz(ac["raiz"] if b == 0 else ac["quinta"])), tb, 0.55)
            else:
                somar(buf, pizz([hz(x) for x in ac["notas"]]), tb, 0.38, pan=0.15)
                somar(buf, bloco(b == 1), tb + tempo / 2, 0.16, pan=-0.3)
            for c in range(4):
                somar(buf, chocalho(k * 16 + b * 4 + c), tb + c * tempo / 4, 0.05 if c % 2 else 0.08, pan=0.4)
        mot = MOTIVO[k % 4]
        for i, nt in enumerate(mot):
            if nt is not None:
                somar(buf, marimba(hz(nt + 12)), t0 + i * tempo / 2, 0.32, pan=-0.15)
        t0 += compasso
        k += 1

    tt = np.arange(n) / SR
    buf *= np.clip((a.duracao - tt) / a.fade, 0, 1)[:, None] * np.clip(tt / 0.05, 0, 1)[:, None]
    buf /= max(1e-6, np.max(np.abs(buf))) / 0.89
    pcm = (np.clip(buf, -1, 1) * 32767).astype(np.int16)
    os.makedirs(os.path.dirname(os.path.abspath(a.saida)), exist_ok=True)
    with wave.open(a.saida, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"trilha divertida: {a.saida} ({a.duracao:.1f} s, {a.bpm:g} BPM)")


if __name__ == "__main__":
    main()
