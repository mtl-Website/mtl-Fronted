#!/usr/bin/env bash
set -euo pipefail
mkdir -p _site/assets
if ! command -v rsvg-convert >/dev/null; then sudo apt-get update && sudo apt-get install -y librsvg2-bin; fi
rsvg-convert -w 32 -h 32 src/hand-icon.svg -o _site/favicon-32.png
rsvg-convert -w 180 -h 180 src/hand-icon.svg -o _site/apple-touch-icon.png
ffmpeg -hide_banner -loglevel error -y -i _site/favicon-32.png -c:v bmp -pix_fmt bgra _site/favicon.ico
test -s _site/favicon.ico
cp src/hand-icon.svg _site/favicon.svg
cp _site/favicon-32.png _site/favicon-v4.png
rsvg-convert -w 64 -h 64 src/hand-icon.svg -o _site/favicon-ios-v7.png
cp _site/apple-touch-icon.png _site/apple-touch-icon-v7.png
