#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site/assets
python3 -c "import PIL" || python3 -m pip install --break-system-packages Pillow
python3 scripts/render-flower.py
ffmpeg -hide_banner -loglevel error -y -framerate 24 -i /tmp/mtl-flower/%04d.png -an -c:v libx264 -pix_fmt yuv420p -crf 25 -movflags +faststart _site/assets/flower-bloom.mp4
ffmpeg -hide_banner -loglevel error -y -i _site/assets/flower-bloom.mp4 -vf "fps=16,scale=640:-2" -c:v libwebp_anim -quality 65 -loop 0 -an _site/assets/flower-bloom.webp
test -s _site/assets/flower-bloom.webp
