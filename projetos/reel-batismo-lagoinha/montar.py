#!/usr/bin/env python3
"""Montagem do Reel do batismo (Lagoinha Patrocínio) — FFmpeg puro, reprodutível.

Etapas:  planos  -> renderiza cada plano (corte, velocidade, HDR->SDR, reenquadre, 24 fps)
         musica  -> edita a trilha nos compassos (Graves Into Gardens, 140 BPM) + áudio original
         final   -> concatena, aplica cor de filme + grão + vinheta + moldura + texto, vinheta de
                    encerramento e loudness -14 LUFS
Uso:  python3 montar.py [planos|musica|final|tudo|tempo] [--versao completa|rapida|curta] [--jobs 4]
"""
import argparse, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
BRUTOS = RAIZ / "midia/brutos/batismo-lagoinha"
TRAB = RAIZ / "midia/trabalho/batismo-lagoinha"
SAIDA = RAIZ / "midia/saida"
FPS = 24
W, H = 1080, 1920

# ---------------------------------------------------------------- música
MUSICA = BRUTOS / "musicas/graves-into-gardens.mp3"
BATIDA = 0.42860            # 140 BPM (constante — gravação ao vivo no click)
COMPASSO = 8 * BATIDA       # 3,4288 s (4/4 a 70 BPM)
ANACRUSE = 2.26             # primeiro tempo forte da música
def tf(k):                  # tempo do k-ésimo compasso na música
    return ANACRUSE + k * COMPASSO
# trechos da música (início, fim) em segundos da faixa original — saltos múltiplos de 8 compassos
TRECHOS = [(0.0, tf(12)), (tf(32), tf(40)), (tf(64), tf(88)), (tf(128), None)]
# tf(68)–tf(72) = "breakdown" da música  -> mergulho em câmera lenta; tf(72) = volta (emersão)

# ---------------------------------------------------------------- recortes
# (arquivo, entrada_s, duração_em_compassos, velocidade, zoom)   zoom = (z, fx, fy) ou None
Z6225 = (1.30, 0.60, 0.08)     # tira a água vazia de baixo, aproxima pastor + batizanda
Z6219 = (1.25, 0.50, 0.15)
PLANOS = [
    # ABERTURA — closes de emoção em câmera lenta (anacruse + 1 compasso no 1º plano)
    ("IMG_1729.mp4", 0.0, "A+1", 0.70, None),   # senhora orando na piscina
    ("IMG_1733.mp4", 0.5, 1, 0.70, None),       # a mesma senhora chorando
    ("IMG_1717.mov", 0.0, 1, 0.90, None),       # pastor ora ao ouvido do batizando
    ("IMG_6219.mp4", 12.5, 1, 0.70, Z6219),     # rapaz de mãos unidas
    ("IMG_1742.mov", 1.5, 1, 0.70, None),       # adoração, braços abertos
    ("IMG_1736.mp4", 1.8, 1, 0.70, None),       # batizanda sorri e chora
    # A CAMINHADA
    ("IMG_1727.mp4", 0.8, 1, 1.0, None),
    ("IMG_1708.mp4", 1.6, 1, 1.0, None),
    ("IMG_1694.mov", 0.8, 1, 1.0, None),
    ("IMG_1715.mov", 1.3, 1, 1.0, None),
    ("IMG_1698.mp4", 8.6, 1, 1.0, None),        # pastor ora sobre a jovem
    ("IMG_1728.mov", 0.3, 1, 1.0, None),
    # REFRÃO — os mergulhos (8 compassos)
    ("IMG_1698.mp4", 18.6, 1, 1.0, None),       # mergulho + subida
    ("IMG_1718.mp4", 1.5, 1, 1.0, None),        # mergulho do rapaz
    ("IMG_1716.mov", 0.0, 0.5, 1.0, None),
    ("IMG_1742.mov", 3.9, 0.5, 0.70, None),
    ("IMG_6219.mp4", 18.2, 1, 1.0, Z6219),      # mergulho
    ("IMG_6219.mp4", 21.8, 1, 1.0, Z6219),      # mãos no rosto
    ("IMG_1707.mp4", 13.0, 1, 1.0, None),       # pastor de mão erguida
    ("IMG_1730.mp4", 4.0, 0.5, 1.0, None),
    ("IMG_1706.mp4", 9.0, 0.5, 1.0, None),
    ("IMG_1736.mp4", 40.8, 1, 1.0, None),       # mergulho + subida
    # PREPARAÇÃO DO GRANDE MERGULHO (4 compassos)
    ("IMG_6225.mp4", 4.0, 1, 1.0, Z6225),
    ("IMG_1735.mp4", 0.3, 1, 1.0, None),        # pastor emocionado
    ("IMG_1714.mov", 0.0, 0.5, 0.904, None),
    ("IMG_1710.mp4", 3.0, 0.5, 1.0, None),
    ("IMG_6225.mp4", 44.0, 1, 1.0, Z6225),
    # BREAKDOWN — fala original + mergulho em câmera lenta; emersão na volta da música
    ("IMG_6225.mp4", 55.74, 2, 1.0, Z6225),     # som original (oração do pastor)
    ("IMG_6225.mp4", 62.6, 3, 0.50, Z6225),     # mergulho -> emersão no tempo forte
    ("IMG_6213.mov", 1.6, 1, 0.50, None),       # braços erguidos (clímax)
    ("IMG_1736.mp4", 44.3, 1, 1.0, None),
    ("IMG_1698.mp4", 23.6, 1, 1.0, None),
    # A ALEGRIA (12 compassos)
    ("IMG_1711.mp4", 13.0, 0.5, 1.0, None),
    ("IMG_1696.mp4", 1.0, 0.5, 1.0, None),
    ("IMG_1718.mp4", 6.0, 1, 1.0, None),
    ("IMG_6219.mp4", 28.5, 1, 1.0, None),
    ("IMG_1718.mp4", 14.5, 1, 1.0, None),       # abraço longo
    ("IMG_6225.mp4", 72.0, 1, 1.0, Z6225),      # mãos no rosto
    ("IMG_1736.mp4", 63.0, 1, 1.0, None),       # abraço chorando
    ("IMG_1710.mp4", 0.3, 0.5, 1.0, None),
    ("IMG_1711.mp4", 2.5, 0.5, 1.0, None),
    ("IMG_1697.mp4", 1.0, 0.5, 1.0, None),
    ("IMG_1716.mov", 1.8, 0.5, 1.0, None),
    ("IMG_1693.mp4", 2.0, 1, 1.0, None),
    ("IMG_1727.mp4", 6.6, 1, 1.0, None),
    ("IMG_1707.mp4", 0.0, 1, 1.0, None),
    ("IMG_1713.mov", 0.0, 1, 0.758, None),
    # RESPIRO — final da música (2 compassos) e escurecimento
    ("IMG_1743.mov", 0.0, 2, 0.45, None),
]
VINHETA = BRUTOS / "vinheta-encerramento.mov"

# ================================================================ VERSÕES
# RÁPIDA (~2:00): mesma narrativa, cortes de meio compasso, câmera lenta mais leve, trechos musicais menores
TRECHOS_RAPIDA = [(0.0, tf(8)), (tf(32), tf(40)), (tf(64), tf(80)), (tf(128), None)]
PLANOS_RAPIDA = [
    # ABERTURA (anacruse + 8 compassos)
    ("IMG_1729.mp4", 0.0, "A+0.5", 0.75, None),
    ("IMG_1733.mp4", 0.5, 0.5, 0.75, None),
    ("IMG_1717.mov", 0.0, 1, 0.90, None),
    ("IMG_6219.mp4", 12.5, 0.5, 0.80, Z6219),
    ("IMG_1742.mov", 1.5, 0.5, 0.80, None),
    ("IMG_1736.mp4", 1.8, 1, 0.80, None),
    ("IMG_1727.mp4", 0.8, 0.5, 1.0, None),
    ("IMG_1708.mp4", 1.6, 0.5, 1.0, None),
    ("IMG_1694.mov", 0.8, 1, 1.0, None),
    ("IMG_1715.mov", 1.3, 0.5, 1.0, None),
    ("IMG_1698.mp4", 8.6, 1, 1.0, None),
    ("IMG_1728.mov", 0.3, 0.5, 1.0, None),
    # REFRÃO — mergulhos (8 compassos)
    ("IMG_1698.mp4", 18.6, 1, 1.0, None),
    ("IMG_1718.mp4", 1.5, 1, 1.0, None),
    ("IMG_1716.mov", 0.0, 0.5, 1.0, None),
    ("IMG_1742.mov", 3.9, 0.5, 0.70, None),
    ("IMG_6219.mp4", 18.2, 1, 1.0, Z6219),
    ("IMG_6219.mp4", 21.8, 1, 1.0, Z6219),
    ("IMG_1707.mp4", 13.0, 1, 1.0, None),
    ("IMG_1730.mp4", 4.0, 0.5, 1.0, None),
    ("IMG_1706.mp4", 9.0, 0.5, 1.0, None),
    ("IMG_1736.mp4", 40.8, 1, 1.0, None),
    # PREPARAÇÃO (4 compassos)
    ("IMG_6225.mp4", 4.0, 0.5, 1.0, Z6225),
    ("IMG_1735.mp4", 0.3, 1, 1.0, None),
    ("IMG_1710.mp4", 3.0, 0.5, 1.0, None),
    ("IMG_1713.mov", 0.4, 0.5, 1.0, None),
    ("IMG_1743.mov", 0.3, 0.5, 1.0, None),
    ("IMG_6225.mp4", 44.0, 1, 1.0, Z6225),
    # BREAKDOWN + EMERSÃO (idêntico à completa: é o coração do vídeo)
    ("IMG_6225.mp4", 55.74, 2, 1.0, Z6225),
    ("IMG_6225.mp4", 62.6, 3, 0.50, Z6225),
    ("IMG_6213.mov", 1.6, 1, 0.50, None),
    # ALEGRIA (6 compassos, cortes rápidos)
    ("IMG_1736.mp4", 44.3, 1, 1.0, None),
    ("IMG_1698.mp4", 23.6, 1, 1.0, None),
    ("IMG_1711.mp4", 13.0, 0.5, 1.0, None),
    ("IMG_1696.mp4", 1.0, 0.5, 1.0, None),
    ("IMG_1710.mp4", 0.3, 0.5, 1.0, None),
    ("IMG_1697.mp4", 1.0, 0.5, 1.0, None),
    ("IMG_6225.mp4", 72.0, 0.5, 1.0, Z6225),
    ("IMG_1718.mp4", 14.5, 0.5, 1.0, None),
    ("IMG_1736.mp4", 63.0, 1, 1.0, None),
    # RESPIRO (1 compasso) -> vinheta
    ("IMG_1742.mov", 0.0, 1, 0.45, None),
]

# CURTA (≤ 90 s): gancho de emoção + mergulhos + breakdown/emersão + alegria; a vinheta entra no acorde final
TRECHOS_CURTA = [(0.0, tf(4)), (tf(60), tf(80)), (tf(128), None)]
PLANOS_CURTA = [
    # GANCHO — emoção em câmera lenta (anacruse + 4 compassos)
    ("IMG_1729.mp4", 0.0, "A+1", 0.70, None),
    ("IMG_1733.mp4", 0.5, 1, 0.70, None),
    ("IMG_6219.mp4", 12.5, 1, 0.70, Z6219),
    ("IMG_1736.mp4", 1.8, 1, 0.70, None),
    # MERGULHOS (8 compassos)
    ("IMG_1727.mp4", 0.8, 0.5, 1.0, None),
    ("IMG_1708.mp4", 1.6, 0.5, 1.0, None),
    ("IMG_1698.mp4", 18.6, 1, 1.0, None),
    ("IMG_1718.mp4", 1.5, 1, 1.0, None),
    ("IMG_1716.mov", 0.0, 0.5, 1.0, None),
    ("IMG_1742.mov", 1.5, 0.5, 0.70, None),
    ("IMG_6219.mp4", 18.2, 1, 1.0, Z6219),
    ("IMG_6219.mp4", 21.8, 1, 1.0, Z6219),
    ("IMG_1736.mp4", 40.8, 1, 1.0, None),
    ("IMG_6225.mp4", 44.0, 1, 1.0, Z6225),
    # BREAKDOWN + EMERSÃO
    ("IMG_6225.mp4", 55.74, 2, 1.0, Z6225),
    ("IMG_6225.mp4", 62.6, 3, 0.50, Z6225),
    ("IMG_6213.mov", 1.6, 1, 0.50, None),
    # ALEGRIA (6 compassos)
    ("IMG_1736.mp4", 44.3, 1, 1.0, None),
    ("IMG_1698.mp4", 23.6, 1, 1.0, None),
    ("IMG_1711.mp4", 13.0, 0.5, 1.0, None),
    ("IMG_1696.mp4", 1.0, 0.5, 1.0, None),
    ("IMG_6225.mp4", 72.0, 1, 1.0, Z6225),
    ("IMG_1718.mp4", 14.5, 1, 1.0, None),
    ("IMG_1736.mp4", 63.0, 1, 1.0, None),
]

VERSOES = {
    "completa": dict(trechos=TRECHOS, planos=PLANOS, nome="reel-batismo-lagoinha"),
    "rapida": dict(trechos=TRECHOS_RAPIDA, planos=PLANOS_RAPIDA, nome="reel-batismo-lagoinha-RAPIDA"),
    "curta": dict(trechos=TRECHOS_CURTA, planos=PLANOS_CURTA, nome="reel-batismo-lagoinha-90s"),
}
NOME_SAIDA = "reel-batismo-lagoinha"


def usar_versao(v):
    global TRECHOS, PLANOS, TRAB, NOME_SAIDA
    cfg = VERSOES[v]
    TRECHOS, PLANOS, NOME_SAIDA = cfg["trechos"], cfg["planos"], cfg["nome"]
    if v != "completa":
        TRAB = RAIZ / f"midia/trabalho/batismo-lagoinha-{v}"

# som original: (arquivo, entrada, saída_no_vídeo, duração, LUFS alvo, fade_in, fade_out)
SOM_ORIGINAL = [
    ("IMG_6225.mp4", 55.74, None, 2 * COMPASSO + 0.35, -19, 0.4, 0.8),   # alinhado ao plano do breakdown
    ("IMG_1736.mp4", 42.4, "volta", 4.8, -23, 0.15, 1.8),                 # gritos da igreja na emersão
]


def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"ERRO: {' '.join(map(str, cmd))}\n{r.stderr[-3000:]}")
    return r


def hdr(arq):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=color_transfer", "-of", "csv=p=0", str(arq)], capture_output=True, text=True)
    return "arib-std-b67" in r.stdout or "smpte2084" in r.stdout


def linha_do_tempo():
    """Calcula início/fim (s) de cada plano no vídeo final, no grid de compassos."""
    t, out = 0.0, []
    for p in PLANOS:
        dur = ANACRUSE + float(p[2][2:]) * COMPASSO if isinstance(p[2], str) else p[2] * COMPASSO
        out.append((t, t + dur))
        t += dur
    return out


def mapa_trechos():
    """Início de cada trecho da música no vídeo final."""
    t, m = 0.0, []
    for a, b in TRECHOS:
        b = b if b is not None else 452.5
        m.append((t, a, b))
        t += b - a
    return m


def render_plano(i, p, t0, t1):
    arq, ent, _, vel, zoom = p
    destino = TRAB / f"plano_{i:02d}.mp4"
    n = round(t1 * FPS) - round(t0 * FPS)
    src_dur = n / FPS * vel
    f = []
    if hdr(BRUTOS / arq):
        f.append("zscale=t=linear:npl=203:tin=arib-std-b67:min=bt2020nc:pin=bt2020:rin=tv,format=gbrpf32le,"
                 "zscale=p=bt709,tonemap=tonemap=mobius:param=0.4:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p")
    f.append(f"setpts=(PTS-STARTPTS)/{vel}")
    if zoom:
        z, fx, fy = zoom
        f.append(f"crop=trunc(iw/{z}/2)*2:trunc(ih/{z}/2)*2:(iw-iw/{z})*{fx}:(ih-ih/{z})*{fy}")
    if vel <= 0.55:   # câmera lenta forte: interpolação de movimento na resolução nativa
        f.append("scale=trunc(min(iw\\,720)/2)*2:-2,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1")
    elif vel < 1.0:   # câmera lenta leve: mistura de quadros (look cinematográfico)
        f.append("framerate=fps=24")
    else:
        f.append("fps=24")
    f.append(f"scale={W}:{H}:flags=lanczos,setsar=1,trim=end_frame={n},format=yuv420p")
    sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{ent:.3f}", "-t", f"{src_dur + 0.5:.3f}", "-i", str(BRUTOS / arq),
        "-an", "-vf", ",".join(f), "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-r", str(FPS),
        str(destino)])
    return destino, n


def etapa_planos(jobs):
    TRAB.mkdir(parents=True, exist_ok=True)
    tl = linha_do_tempo()
    fim_musica = sum((b if b else 452.5) - a for a, b in TRECHOS)
    print(f"{len(PLANOS)} planos · vídeo até {tl[-1][1]:.2f}s · música editada {fim_musica:.2f}s")
    with ThreadPoolExecutor(jobs) as ex:
        res = list(ex.map(lambda a: render_plano(*a), [(i, p, *tl[i]) for i, p in enumerate(PLANOS)]))
    with open(TRAB / "lista.txt", "w") as fh:
        for d, _ in res:
            fh.write(f"file '{d}'\n")
    sh(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(TRAB / "lista.txt"),
        "-c", "copy", str(TRAB / "montagem.mp4")])
    json.dump({"planos": [[p[0], p[1], round(a, 3), round(b, 3)] for p, (a, b) in zip(PLANOS, tl)]},
              open(TRAB / "linha_do_tempo.json", "w"), indent=1)
    print("montagem:", TRAB / "montagem.mp4")


def etapa_musica():
    TRAB.mkdir(parents=True, exist_ok=True)
    tl = linha_do_tempo()
    i_break = next(i for i, p in enumerate(PLANOS) if p[1] == 55.74)
    t_break = tl[i_break][0]                    # início do breakdown no vídeo
    t_volta = t_break + 4 * COMPASSO            # volta da música (emersão)
    xf = 0.35                                   # fusão entre trechos (≈ 1 batida, potência constante)
    ins, filtros, rot = [], [], []
    for k, (t_out, a, b) in enumerate(mapa_trechos()):
        a0 = max(0.0, a - xf / 2); b0 = b + xf / 2
        ins += ["-ss", f"{a0:.3f}", "-t", f"{b0 - a0:.3f}", "-i", str(MUSICA)]
        fi = 0 if k == 0 else xf
        fo = xf if k < len(TRECHOS) - 1 else 2.5
        dly = max(0.0, t_out - (a - a0))
        filtros.append(f"[{k}:a]afade=t=in:d={fi}:curve=qsin,afade=t=out:st={b0 - a0 - fo:.3f}:d={fo}:curve=qsin,"
                       f"adelay={int(dly * 1000)}:all=1[m{k}]")
        rot.append(f"[m{k}]")
    nm = len(TRECHOS)
    filtros.append(f"{''.join(rot)}amix=inputs={nm}:normalize=0,"
                   f"volume='1-0.62*clip((t-{t_break - 0.2:.2f})/0.5,0,1)*clip(({t_break + 2 * COMPASSO + 0.6:.2f}-t)/0.7,0,1)':eval=frame[mus]")
    # som original
    idx = nm
    mix = ["[mus]"]
    for arq, ent, quando, dur, lufs, fi, fo in SOM_ORIGINAL:
        t_out = t_break if quando is None else t_volta - 0.25
        mapa = ["-map", "0:a:1"] if arq.endswith(".mov") else []
        tmp = TRAB / f"som_{Path(arq).stem}_{int(ent)}.wav"
        sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{ent}", "-t", f"{dur}", "-i", str(BRUTOS / arq), *mapa,
            "-af", f"highpass=f=90,lowpass=f=9000,afftdn=nf=-30,loudnorm=I={lufs}:TP=-3:LRA=7,"
                   f"afade=t=in:d={fi},afade=t=out:st={dur - fo}:d={fo}", "-ar", "48000", "-ac", "2", str(tmp)])
        ins += ["-i", str(tmp)]
        filtros.append(f"[{idx}:a]adelay={int(t_out * 1000)}:all=1[o{idx}]")
        mix.append(f"[o{idx}]")
        idx += 1
    filtros.append(f"{''.join(mix)}amix=inputs={len(mix)}:normalize=0[a]")
    sh(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(filtros), "-map", "[a]",
        "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(TRAB / "trilha.wav")])
    print(f"trilha: {TRAB / 'trilha.wav'} · breakdown {t_break:.2f}s · volta {t_volta:.2f}s")


def etapa_final():
    SAIDA.mkdir(parents=True, exist_ok=True)
    sh([sys.executable, str(AQUI / "grafismo.py"), str(TRAB)])
    tl = linha_do_tempo()
    t_fim = tl[-1][1]                                  # fim das imagens (antes da vinheta)
    dv = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                   str(VINHETA)]).stdout)
    total = t_fim + dv
    cor = ("eq=contrast=0.93:saturation=0.70:gamma=0.98,"
           "curves=master='0/0.05 0.25/0.22 0.75/0.76 1/0.95',"
           "colorbalance=rs=-0.03:gs=0.005:bs=0.04:rh=0.04:gh=0.01:bh=-0.03,"
           "noise=c0s=8:c0f=t+u,vignette=angle=PI/5")
    fc = (f"[0:v]{cor},fade=t=in:st=0:d=0.6,fade=t=out:st={t_fim - 1.2:.3f}:d=1.2[v];"
          f"[3:v]format=rgba,fade=t=in:st=1.0:d=0.8:alpha=1,fade=t=out:st={t_fim - 1.4:.3f}:d=0.9:alpha=1[tx];"
          f"[v][tx]overlay=0:0:shortest=1[v2];[v2][2:v]overlay=0:0:shortest=1,format=yuv420p[img];"
          f"[4:v]fps={FPS},scale={W}:-2:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,format=yuv420p[vin];"
          f"[img][vin]concat=n=2:v=1:a=0[vout];"
          f"[4:a]aresample=48000,adelay={int(t_fim * 1000)}:all=1,volume=1.6[va];"
          f"[1:a]atrim=0:{total + 0.2:.3f},afade=t=out:st={total - 2.0:.3f}:d=2.0[ma];"
          f"[ma][va]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
    destino = SAIDA / f"{NOME_SAIDA}.mp4"
    sh(["ffmpeg", "-v", "error", "-y", "-i", str(TRAB / "montagem.mp4"), "-i", str(TRAB / "trilha.wav"),
        "-loop", "1", "-i", str(TRAB / "moldura.png"), "-loop", "1", "-i", str(TRAB / "texto.png"),
        "-i", str(VINHETA), "-filter_complex", fc, "-map", "[vout]", "-map", "[aout]",
        "-t", f"{total:.3f}", "-r", str(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "18",
        "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
        "-movflags", "+faststart", str(destino)])
    corrigir_loudness(destino)
    print(f"final: {destino} · duração {total:.2f}s")


def corrigir_loudness(arq, alvo=-14.0, teto=-1.5):
    """loudnorm em modo dinâmico erra o alvo em mixagens editadas: mede e aplica ganho linear (vídeo copiado)."""
    import re
    r = sh(["ffmpeg", "-i", str(arq), "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"]).stderr
    i = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]); pk = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
    ganho = min(alvo - i, teto - pk)
    if abs(ganho) < 0.2:
        return
    tmp = arq.with_suffix(".tmp.mp4")
    sh(["ffmpeg", "-v", "error", "-y", "-i", str(arq), "-c:v", "copy", "-af", f"volume={ganho:.2f}dB",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", str(tmp)])
    tmp.replace(arq)
    print(f"loudness: {i:.1f} LUFS / pico {pk:.1f} dBFS -> ganho {ganho:+.2f} dB")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("etapa", nargs="?", default="tudo", choices=["planos", "musica", "final", "tudo", "tempo"])
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--versao", default="completa", choices=list(VERSOES))
    a = ap.parse_args()
    usar_versao(a.versao)
    if a.etapa == "tempo":
        for p, (t0, t1) in zip(PLANOS, linha_do_tempo()):
            print(f"{t0:7.2f}–{t1:7.2f}  {p[0]} @{p[1]} x{p[3]}")
        print("trechos música:", [(round(t, 2), round(a_, 2), round(b, 2)) for t, a_, b in mapa_trechos()])
    if a.etapa in ("planos", "tudo"): etapa_planos(a.jobs)
    if a.etapa in ("musica", "tudo"): etapa_musica()
    if a.etapa in ("final", "tudo"): etapa_final()
