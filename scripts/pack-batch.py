#!/usr/bin/env python3
"""Kemas satu batch Blokville jadi folder job siap dispatch ke GitHub Actions.

Dijalankan di VM Muse (bukan di runner). Membaca frag-*.json batch yang sama
seperti produce.py, lalu memakai fungsi story_json()/scene_js() dari produce.py
apa adanya, sehingga hasil render di GitHub identik dengan render lokal
(termasuk subtitle_id dan aturan scene medium/wide).

Contoh:
    python3 scripts/pack-batch.py --batch batch-03
    python3 scripts/pack-batch.py --batch batch-03 --slots 1,2,3 --out /tmp/uji

Hasil:
    jobs/<batch>/manifest.json
    jobs/<batch>/slot-01/story.json
    jobs/<batch>/slot-01/scenes/<slug>.js
    jobs/<batch>/slot-01/meta.json
    ... dst
"""
import argparse, importlib.util, json, os, sys
from pathlib import Path

HOME = Path.home()
PROD = HOME / "workspace/roblox-production"
FARM = Path(__file__).resolve().parent.parent

# Keputusan pengguna 2026-12-19: narasi kecepatan NORMAL (1.0, tanpa atempo),
# durasi boleh 60-90 dtk. Berlaku semua tema; render-one.sh juga SPEED=1.0.
VOICE_SPEED = {"family": "1.0", "town": "1.0", "horror": "1.0", "school": "1.0", "chant": "1.0"}


def load_produce(batch):
    os.environ["BATCH"] = batch  # produce.py membaca env ini saat import
    spec = importlib.util.spec_from_file_location("produce", PROD / "produce.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True, help="mis. batch-03 (folder di ~/workspace/roblox-production/)")
    ap.add_argument("--slots", default="all", help="all atau daftar slot, mis. 1,3,5")
    ap.add_argument("--out", default=str(FARM / "jobs"), help="folder jobs tujuan")
    args = ap.parse_args()

    produce = load_produce(args.batch)
    videos = produce.load_scripts()
    if not videos:
        sys.exit(f"Tidak ada frag-*.json di {PROD / args.batch} — naskah batch belum ditulis?")
    wanted = None if args.slots == "all" else {int(s) for s in args.slots.split(",") if s.strip()}

    out_batch = Path(args.out) / args.batch
    entries = []
    for v in sorted(videos, key=lambda x: x["slot"]):
        if wanted and v["slot"] not in wanted:
            continue
        name = f"{v['slot']:02d}-{v['slug']}"
        job = out_batch / f"slot-{v['slot']:02d}"
        (job / "scenes").mkdir(parents=True, exist_ok=True)
        (job / "story.json").write_text(json.dumps(produce.story_json(v), indent=1, ensure_ascii=False))
        (job / "scenes" / f"{v['slug']}.js").write_text(produce.scene_js(v))
        meta = {
            "slot": v["slot"], "slug": v["slug"], "name": name, "title": v["title"],
            "theme": v["theme"], "voice_speed": VOICE_SPEED[v["theme"]],
            "words": produce.words(v), "est_dur_s": produce.est_dur(v),
        }
        (job / "meta.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False))
        entries.append(meta)
        print(f"slot {v['slot']:02d} {name} ({v['theme']}, {meta['words']} kata, ±{meta['est_dur_s']} dtk)")

    if not entries:
        sys.exit("Tidak ada slot yang cocok.")
    out_batch.mkdir(parents=True, exist_ok=True)
    (out_batch / "manifest.json").write_text(json.dumps({"batch": args.batch, "videos": entries}, indent=1, ensure_ascii=False))
    print(f"\n{len(entries)} job dikemas ke {out_batch}")
    print("Langkah berikut: commit + push folder jobs ini, lalu jalankan workflow render.yml")


if __name__ == "__main__":
    main()
