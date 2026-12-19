#!/usr/bin/env bash
# Render SATU video di runner GitHub Actions.
# Meniru urutan produce.py lokal: story+scene -> voice -> render.mjs video --res 720
set -euo pipefail

BATCH="" SLOT="" SLUG="" THEME="" RES=720 VOICE=runner
while [ $# -gt 0 ]; do
  case "$1" in
    --batch) BATCH="$2"; shift 2;;
    --slot)  SLOT="$2";  shift 2;;
    --slug)  SLUG="$2";  shift 2;;
    --theme) THEME="$2"; shift 2;;
    --res)   RES="$2";   shift 2;;
    --voice) VOICE="$2"; shift 2;;
    *) echo "argumen tidak dikenal: $1" >&2; exit 2;;
  esac
done

ROOT="$(pwd)"
JOB="$ROOT/jobs/$BATCH/$(printf 'slot-%02d' "$SLOT")"
NAME="$(printf '%02d' "$SLOT")-$SLUG"
[ -f "$JOB/story.json" ] || { echo "job tidak ditemukan: $JOB" >&2; exit 1; }

cd "$ROOT/engine"
# Bersihkan sisa job lain (runner memang fresh, ini hanya pengaman bila dijalankan lokal)
rm -rf out stills
mkdir -p scenes voice dist
cp "$JOB/story.json" story.json
cp "$JOB/scenes/$SLUG.js" "scenes/$SLUG.js"
echo '[]' > "$ROOT/history-ci.json"   # history tempat kosong: cek anti-ulang tidak menolak batch baru

# --- Suara ---
if [ "$VOICE" = "prepacked" ]; then
  # Audio dibuat di VM Muse lalu ikut di-push di jobs/<batch>/slot-XX/voice/
  for f in voice.mp3 timing.json mouth.json; do
    [ -f "$JOB/voice/$f" ] || { echo "voice prepacked kurang: $JOB/voice/$f" >&2; exit 1; }
    cp "$JOB/voice/$f" "voice/$f"
  done
  echo "voice: prepacked dari folder job"
else
  # TTS gratis Aria (msedge-tts) butuh internet, tanpa API key.
  # Keputusan pengguna 2026-12-19: kecepatan video DAN narasi NORMAL.
  # SPEED=1.0 = tanpa percepatan rate TTS dan tanpa atempo; durasi boleh 60-90 dtk.
  # Timing caption/subtitle dibuat voice.mjs dari audio normal ini, jadi tetap sinkron.
  SPEED=1.0
  rm -f voice/voice.mp3 voice/timing.json voice/mouth.json
  for try in 1 2 3; do
    if node voice.mjs make --provider free --pause 0.15 --speed "$SPEED"; then break; fi
    echo "voice gagal (percobaan $try/3), ulangi..."; sleep $((try * 10))
    [ "$try" = 3 ] && { echo "voice gagal 3x — coba mode prepacked" >&2; exit 1; }
  done
fi

# --- Render ---
# FK_GL=software diset di workflow: SwiftShader, LITE 0,45 otomatis seperti di VM.
if [ "$RES" = "720" ]; then
  node render.mjs video --res 720
else
  node render.mjs video
fi

[ -f out/video.mp4 ] || { echo "out/video.mp4 tidak dihasilkan" >&2; exit 1; }
mkdir -p "$ROOT/dist"
cp out/video.mp4 "$ROOT/dist/$NAME.mp4"
ls -lh "$ROOT/dist/$NAME.mp4"
if command -v ffprobe >/dev/null; then
  ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration \
    -of default=noprint_wrappers=1 "$ROOT/dist/$NAME.mp4" || true
fi
echo "SELESAI $NAME"
