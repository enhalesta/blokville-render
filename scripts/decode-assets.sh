#!/usr/bin/env bash
# Aset biner engine (tekstur, font, audio) di-commit sebagai .b64 karena
# jalur push Muse hanya menerima file teks UTF-8. Di runner, kembalikan
# ke bentuk aslinya sebelum render.
set -euo pipefail
count=0
while IFS= read -r -d '' f; do
  base64 -d "$f" > "${f%.b64}"
  rm "$f"
  count=$((count + 1))
done < <(find engine -name '*.b64' -print0)
echo "decode-assets: $count file biner dipulihkan"
