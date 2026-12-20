#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site/assets
if ! command -v ffmpeg >/dev/null; then sudo apt-get update && sudo apt-get install -y ffmpeg; fi
ffmpeg -hide_banner -loglevel error -y -i download.mp4 -t 6.5 -an -vf "fps=30,split=2[bg][fg];[bg]scale=1280:720:force_original_aspect_ratio=increase:force_divisible_by=2,crop=1280:720,boxblur=30:2,eq=brightness=-0.08[back];[fg]scale=1280:720:force_original_aspect_ratio=decrease:force_divisible_by=2[front];[back][front]overlay=(W-w)/2:(H-h)/2,setsar=1" -c:v libx264 -preset fast -crf 26 -maxrate 1400k -bufsize 2800k -pix_fmt yuv420p -movflags +faststart _site/assets/intro-running.mp4
test -s _site/assets/intro-running.mp4
ffmpeg -hide_banner -loglevel error -y -i _site/assets/intro-running.mp4 -vf "fps=12,scale=640:360,setsar=1" -c:v libwebp_anim -quality 55 -loop 0 -an _site/assets/intro-running-fallback.webp
test -s _site/assets/intro-running-fallback.webp
