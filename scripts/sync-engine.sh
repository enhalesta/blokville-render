#!/usr/bin/env bash
# Salin workspace render lokal (~/roblox-shorts, termasuk semua patch kita:
# --no-sandbox, LITE 0,45, subtitle_id, proxy+atempo voice) menjadi engine/
# di repo render farm. Jalankan di VM Muse setiap engine berubah.
set -euo pipefail
SRC="${ROBLOX_WS:-$HOME/roblox-shorts}"
DST="$(cd "$(dirname "$0")/.." && pwd)/engine"
mkdir -p "$DST"
rsync -a --delete \
  --exclude node_modules --exclude out --exclude stills \
  --exclude 'voice/cache' --exclude 'voice/voice.mp3' \
  --exclude 'voice/timing.json' --exclude 'voice/mouth.json' \
  --exclude history.json --exclude 'scenes/*.js' \
  "$SRC/" "$DST/"
# Scene per video datang dari folder job, bukan dari engine.
# story.json contoh template tidak ikut supaya tidak tertukar dengan job.
rm -f "$DST/story.json"
echo "engine tersalin ke $DST ($(du -sh "$DST" | cut -f1))"
echo "Periksa tidak ada secret: grep -ri 'api_key\\|token' engine --include='*.json' | grep -v package"
