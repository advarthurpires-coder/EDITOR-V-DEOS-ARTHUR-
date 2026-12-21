#!/usr/bin/env python3
"""Normaliza brutos de celular para a montagem de aftermovie (Remotion).

- Saída: 1080x1920, 30 fps CFR, H.264 CRF 16, yuv420p BT.709 + WAV 48 kHz estéreo separado.
- iPhone HDR (HLG/PQ, 10 bits) -> tonemapping para SDR (zscale + hable), senão fica lavado/escuro nas redes.
- Rotação: o FFmpeg aplica a matriz de rotação automaticamente.
- Faixa de áudio: escolhe a primeira faixa AAC/decodificável (iPhone grava faixa espacial 'apac' que o FFmpeg não lê).
- Horizontal: recorte 9:16 com posição ajustável (--x 0..1) ou --modo fundo (vídeo inteiro sobre fundo desfocado).

Uso: python3 normalizar.py <entrada> <saida.mp4> [--x 0.5] [--modo corte|fundo] [--inicio s] [--fim s]
"""
import argparse, json, subprocess, sys

TM = ("zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,"
      "tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p")

def probe(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f],
                       capture_output=True, text=True, check=True)
    return json.loads(r.stdout)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada"); ap.add_argument("saida")
    ap.add_argument("--x", type=float, default=0.5, help="posição horizontal do recorte 9:16 (0=esq, 1=dir)")
    ap.add_argument("--modo", choices=["corte", "fundo"], default="corte")
    ap.add_argument("--inicio", type=float); ap.add_argument("--fim", type=float)
    a = ap.parse_args()
    d = probe(a.entrada)
    v = next(s for s in d["streams"] if s["codec_type"] == "video")
    aud = [s for s in d["streams"] if s["codec_type"] == "audio" and s.get("codec_name") not in (None, "unknown")]
    rot = 0
    for sd in v.get("side_data_list", []):
        if "rotation" in sd: rot = int(sd["rotation"])
    w, h = v["width"], v["height"]
    if abs(rot) == 90: w, h = h, w
    hdr = v.get("color_transfer") in ("arib-std-b67", "smpte2084")
    f = [TM] if hdr else []
    if h >= w:  # vertical
        f += ["scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos", "crop=1080:1920"]
        if h < 1600: f.append("unsharp=5:5:0.45")
        vf = ",".join(f + ["fps=30", "setsar=1", "format=yuv420p"])
        filt = ["-vf", vf]
    elif a.modo == "corte":
        cw = f"ih*9/16"
        f += [f"crop={cw}:ih:(iw-{cw})*{a.x}:0", "scale=1080:1920:flags=lanczos", "unsharp=5:5:0.6"]
        filt = ["-vf", ",".join(f + ["fps=30", "setsar=1", "format=yuv420p"])]
    else:
        base = ",".join(f) + "," if f else ""
        fc = (f"[0:v]{base}split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
              f"gblur=sigma=40,eq=brightness=-0.08[bg];[b]scale=1080:-2:flags=lanczos[fg];"
              f"[bg][fg]overlay=0:(H-h)/2,fps=30,setsar=1,format=yuv420p[v]")
        filt = ["-filter_complex", fc, "-map", "[v]"]
    cmd = ["ffmpeg", "-v", "error", "-y"]
    if a.inicio is not None: cmd += ["-ss", str(a.inicio)]
    if a.fim is not None: cmd += ["-to", str(a.fim)]
    cmd += ["-i", a.entrada] + filt
    if "-map" not in filt: cmd += ["-map", "0:v:0"]
    cmd += ["-an", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-colorspace", "bt709",
            "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", a.saida]
    subprocess.run(cmd, check=True)
    if aud:
        idx = d["streams"].index(aud[0])
        wcmd = ["ffmpeg", "-v", "error", "-y"]
        if a.inicio is not None: wcmd += ["-ss", str(a.inicio)]
        if a.fim is not None: wcmd += ["-to", str(a.fim)]
        wcmd += ["-i", a.entrada, "-map", f"0:{idx}", "-ac", "2", "-ar", "48000", a.saida.rsplit(".", 1)[0] + ".wav"]
        subprocess.run(wcmd, check=True)
    print(f"ok {a.saida} ({'HDR->SDR ' if hdr else ''}{w}x{h} rot={rot})")

if __name__ == "__main__":
    main()
