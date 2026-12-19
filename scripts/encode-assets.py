#!/usr/bin/env python3
"""Bangun staging repo dari paket render farm.

File teks disalin apa adanya; file biner (tekstur/font/audio engine)
di-encode base64 menjadi <path>.b64 karena jalur push Muse hanya
menerima snapshot UTF-8. Workflow memulihkannya lewat decode-assets.sh.

Pakai: python3 scripts/encode-assets.py <dest-dir>
"""
import base64
import os
import shutil
import sys

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {"node_modules", "__pycache__"}
SKIP_SUFFIXES = (".muse-github-snapshot-sync.json",)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    dest = os.path.abspath(sys.argv[1])
    if os.path.exists(dest):
        shutil.rmtree(dest)
    n_text = n_bin = 0
    for root, dirs, files in os.walk(SRC):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in files:
            if name.endswith(SKIP_SUFFIXES) or ".muse-github-snapshot-sync.json.tmp-" in name:
                continue
            path = os.path.join(root, name)
            rel = os.path.relpath(path, SRC)
            data = open(path, "rb").read()
            try:
                data.decode("utf-8")
                out = os.path.join(dest, rel)
                os.makedirs(os.path.dirname(out), exist_ok=True)
                open(out, "wb").write(data)
                n_text += 1
            except UnicodeDecodeError:
                out = os.path.join(dest, rel + ".b64")
                os.makedirs(os.path.dirname(out), exist_ok=True)
                open(out, "wb").write(base64.encodebytes(data))
                n_bin += 1
    print(f"staging {dest}: {n_text} file teks, {n_bin} file biner -> .b64")


if __name__ == "__main__":
    main()
