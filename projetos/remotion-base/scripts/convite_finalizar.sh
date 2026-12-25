#!/usr/bin/env bash
# Render 4K em trechos retomáveis + versões WhatsApp/Stories. Uso: convite_finalizar.sh <pasta_trechos> <pasta_saida>
set -euo pipefail; cd "$(dirname "$0")/.."; T=$1; O=$2; mkdir -p "$T" "$O"
# sem esta variável o Remotion tenta baixar o Chrome de remotion.media (bloqueado)
export REMOTION_BROWSER_EXECUTABLE=${REMOTION_BROWSER_EXECUTABLE:-$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell | head -1)}
node scripts/convite_render.mjs "$T"
for i in $(seq 0 8); do echo "file '$T/t$i.mp4'"; done > "$T/l.txt"
A=public/convite/trilha.wav; AAC="-c:a aac -b:a 256k -movflags +faststart -t 45"
ffmpeg -v error -y -f concat -safe 0 -i "$T/l.txt" -i $A -map 0:v -map 1:a -c:v copy $AAC "$O/convite-4K.mp4"
HD="scale=1080:1920:flags=lanczos,format=yuv420p"; TAG="-color_primaries bt709 -color_trc bt709 -colorspace bt709"
ffmpeg -v error -y -i "$O/convite-4K.mp4" -vf $HD -c:v libx264 -preset slow -profile:v high -level 4.2 -b:v 11M -maxrate 14M -bufsize 22M $TAG $AAC "$O/convite-instagram-stories.mp4" &
ffmpeg -v error -y -i "$O/convite-4K.mp4" -vf $HD -c:v libx264 -preset slow -profile:v high -level 4.0 -b:v 2450k -maxrate 4200k -bufsize 6M $TAG $AAC -b:a 160k "$O/convite-whatsapp.mp4" & wait
ls -la "$O"
