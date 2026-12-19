#!/usr/bin/env python3
"""Ubah manifest.json batch menjadi matrix GitHub Actions (satu job per video).

Dipakai job 'prepare' di workflow. Output satu baris: matrix=<json>
"""
import argparse, json, sys
from pathlib import Path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--manifest", required=True)
    ap.add_argument("--slots", default="all")
    args = ap.parse_args()

    p = Path(args.manifest)
    if not p.exists():
        sys.exit(f"manifest tidak ditemukan: {p} (jalankan scripts/pack-batch.py lalu push dulu)")
    videos = json.loads(p.read_text())["videos"]
    if args.slots != "all":
        wanted = {int(s) for s in args.slots.split(",") if s.strip()}
        videos = [v for v in videos if v["slot"] in wanted]
    if not videos:
        sys.exit("tidak ada video yang cocok dengan pilihan slot")
    include = [
        {"slot": v["slot"], "slug": v["slug"], "name": v["name"], "theme": v["theme"]}
        for v in sorted(videos, key=lambda x: x["slot"])
    ]
    print("matrix=" + json.dumps({"include": include}))


if __name__ == "__main__":
    main()
