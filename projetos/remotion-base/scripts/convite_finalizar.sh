#!/usr/bin/env bash
# Render 4K em trechos retomáveis + versões WhatsApp/Stories. Uso: convite_finalizar.sh <pasta_trechos> <pasta_saida>
set -euo pipefail; cd "$(dirname "$0")/.."; T=$1; O=$2; mkdir -p "$T" "$O"
[ -d "$T/bundle" ] || npx remotion bundle src/index.ts --out-dir "$T/bundle" >/dev/null
for i in $(seq 0 8); do a=$((i*150)); b=$((a+149)); f="$T/t$i.mp4"; [ -f "$f" ] && continue
  npx remotion render "$T/bundle" ConviteCasamento "$T/p$i.mp4" --props=public/convite/props.json --frames=$a-$b --scale=2 --muted --crf=14 --x264-preset=fast --jpeg-quality=95 --color-space=bt709 --concurrency=4 --timeout=120000 --log=error
  mv "$T/p$i.mp4" "$f"; echo "trecho $i ok"; done
for i in $(seq 0 8); do echo "file '$T/t$i.mp4'"; done > "$T/l.txt"
A=public/convite/trilha.wav; AAC="-c:a aac -b:a 256k -movflags +faststart -t 45"
ffmpeg -v error -y -f concat -safe 0 -i "$T/l.txt" -i $A -map 0:v -map 1:a -c:v copy $AAC "$O/convite-4K.mp4"
HD="scale=1080:1920:flags=lanczos,format=yuv420p"; TAG="-color_primaries bt709 -color_trc bt709 -colorspace bt709"
ffmpeg -v error -y -i "$O/convite-4K.mp4" -vf $HD -c:v libx264 -preset slow -profile:v high -level 4.2 -b:v 11M -maxrate 14M -bufsize 22M $TAG $AAC "$O/convite-instagram-stories.mp4" &
ffmpeg -v error -y -i "$O/convite-4K.mp4" -vf $HD -c:v libx264 -preset slow -profile:v high -level 4.0 -b:v 2450k -maxrate 4200k -bufsize 6M $TAG $AAC -b:a 160k "$O/convite-whatsapp.mp4" & wait
ls -la "$O"
