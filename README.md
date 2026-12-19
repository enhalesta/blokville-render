# Render Farm GitHub Actions — Blokville Stories

Render 10 video satu batch secara **paralel di 10 runner GitHub Actions**
(satu job per video), menggantikan render serial di VM Muse.
Repo publiknya: https://github.com/enhalesta/blokville-render
Aset biner engine (tekstur/font/audio) di-commit sebagai `.b64` karena
jalur push Muse hanya menerima snapshot teks UTF-8; workflow
memulihkannya di runner lewat `scripts/decode-assets.sh`. Staging push
dibangun dengan `scripts/encode-assets.py <dest-dir>`.

## Desain: kenapa per video, bukan per potongan frame

Satu video ±50 detik × 24 fps = **±1.200 frame**. Di VM Muse (1,5 CPU
bersama, tanpa GPU, SwiftShader) benchmark awal ±2,0 dtk/frame di 720×1280,
dan praktiknya 20 video (batch-01+02) selesai semalaman — kasar ±30–50 menit
per video termasuk voice, stills, dan restart.

Dua pilihan paralel:

| | Per video (dipilih) | Per potongan frame |
|---|---|---|
| Unit kerja | 10 video = 10 job | 1 video dipecah mis. 5 chunk × 10 dtk |
| Ubah engine? | **Tidak sama sekali** | Harus patch `render.mjs` (sekarang hanya ada `--until`, tidak ada `--from`), lalu gabung pieces + event SFX + soundtrack manual |
| Overhead setup | 1× per video (npm + Chromium, ter-cache) | 5× per video, plus job penggabung |
| Hasil batch 10 video | 10 runner bersamaan, wall-time ≈ 1 video | Sama, tapi jauh lebih rumit dan rawan beda hasil |

Batch kita memang selalu 10 video yang saling bebas (story + scene + voice
sendiri-sendiri), jadi matrix per video sudah memberi paralelisme penuh
tanpa menyentuh pipeline lama. Pecah frame baru masuk akal kalau suatu hari
satu video tunggal harus jadi dalam hitungan menit.

## Isi paket

```
.github/workflows/render.yml   workflow: prepare (matrix) -> render x10 -> collect (zip)
scripts/pack-batch.py          di VM: frag batch -> jobs/<batch>/slot-XX/{story.json,scenes/,meta.json}
scripts/matrix.py              manifest -> matrix Actions
scripts/render-one.sh          di runner: voice + render satu video
scripts/sync-engine.sh         di VM: salin ~/roblox-shorts -> engine/ (tanpa node_modules/cache)
jobs/                          hasil pack-batch.py, ikut di-commit
engine/                        hasil sync-engine.sh, ikut di-commit (±10 MB)
```

`pack-batch.py` memakai fungsi `story_json()`/`scene_js()` dari
`produce.py` apa adanya, jadi story/scene yang dirender di GitHub identik
dengan render lokal (subtitle Indonesia, aturan shot medium/wide, maks
2 aktor). Terverifikasi: hasil pack batch-02 identik byte-per-byte dengan
arsip batch-02 yang sudah terender.

## Cara pakai

1. **Buat repo** di GitHub (publik atau privat, lihat batasan di bawah),
   lalu hubungkan akun GitHub ke Muse supaya Darmi bisa push, atau push
   manual dari komputer.
2. Di VM Muse, siapkan isi repo:
   ```bash
   cd ~/workspace/roblox-production/github-render-farm
   bash scripts/sync-engine.sh          # engine/ dari ~/roblox-shorts (semua patch ikut)
   python3 scripts/pack-batch.py --batch batch-03
   ```
3. Commit + push folder ini sebagai isi repo.
4. Jalankan render: tab **Actions → Render Blokville → Run workflow**,
   isi batch `batch-03`, atau dari CLI:
   ```bash
   gh workflow run render.yml -f batch=batch-03
   gh run watch
   ```
5. Unduh hasil: artifact `batch-03-videos` (zip 10 MP4) dari halaman run,
   atau per video dari artifact `video-01-<slug>` dst.
   ```bash
   gh run download <run-id> -n batch-03-videos
   ```

Opsi workflow: `slots` (mis. `1,3,5` untuk render ulang sebagian),
`res` 720/1080, `voice` runner/prepacked.

## Suara (TTS) dan secret

- Default `voice=runner`: TTS gratis Aria (`msedge-tts`) dibuat di runner,
  butuh internet, **tanpa API key**. **Kecepatan narasi NORMAL** (keputusan pengguna 2026-12-19, mulai pengulangan batch-03/04): `SPEED=1.0` di `render-one.sh`, tanpa percepatan rate TTS dan tanpa atempo, jeda antarbaris 0,15 dtk, durasi video boleh 60–90 detik. Timing caption kata Inggris + subtitle Indonesia dibuat `voice.mjs` dari audio normal itu, jadi tetap sinkron; timing scene mengikuti durasi suara. `pack-batch.py` mencatat `voice_speed: 1.0` semua tema di meta/manifest. Pipeline lokal lama (`produce.py`) tidak diubah.
  Risiko: layanan Edge TTS kadang membatasi IP datacenter; script mengulang
  3×. Kalau tetap gagal, pakai mode berikutnya.
- `voice=prepacked`: audio dibuat dulu di VM Muse, lalu
  `voice.mp3`+`timing.json`+`mouth.json` ditaruh di
  `jobs/<batch>/slot-XX/voice/` dan ikut ter-push (±1–2 MB per video).
- Provider berbayar (Fish/ElevenLabs) belum dipakai. Bila nanti dipakai,
  kuncinya **wajib** lewat GitHub Secrets
  (`Settings → Secrets and variables → Actions`, nama
  `FISH_AUDIO_API_KEY`/`ELEVENLABS_API_KEY` sudah dirujuk workflow).
  Jangan pernah hardcode kunci di repo — apalagi repo publik.

## Estimasi waktu (jujur: estimasi, belum terukur di runner)

Runner standar Linux: repo **publik** 4 vCPU/16 GB, repo **privat**
2 vCPU/8 GB; dua-duanya tanpa GPU, jadi tetap SwiftShader + LITE 0,45
seperti di VM (`FK_GL=software` diset workflow supaya tidak buang waktu
mencoba backend GPU).

| | Per video | Batch 10 video (wall-time) |
|---|---|---|
| VM Muse serial (terukur kasar) | ±30–50 mnt | ±5–8 jam |
| GitHub publik (estimasi) | ±15–30 mnt | **±20–35 mnt** |
| GitHub privat (estimasi) | ±25–45 mnt | ±30–50 mnt |

Artinya speedup wall-time batch diperkirakan **±10–20×**. Angka runner
baru bisa dipastikan setelah run pertama; render.mjs mencetak ESTIMATE
dan laju frame di log tiap job, dari situ kita kalibrasi.

## Batasan dan biaya

- **Repo publik**: runner standar gratis tanpa batas menit. Tapi semua
  naskah, scene, dan engine terlihat publik. Perhatian: memakai Actions
  murni sebagai render farm gratis berisiko dianggap penyalahgunaan
  (bukan CI) dan bisa kena penindakan GitHub — ini risiko nyata untuk
  pemakaian harian skala besar.
- **Repo privat** (akun Free): kuota ±2.000 menit Linux/bulan dan artifact
  storage 500 MB. Satu batch ≈ 10 job × ±25 mnt = **±250 menit**, jadi
  kuota gratis cukup ±8 batch/bulan — tidak cukup untuk 1 batch/hari
  (butuh ±7.500 menit/bulan; sisanya berbayar ±$0,006/menit ≈ $33/bulan,
  atau naik plan). Artifact zip ±150 MB per batch, retensi diset 7 hari
  supaya tidak menumpuk melewati 500 MB.
- **Cache**: `node_modules` lewat cache npm setup-node, Chromium Puppeteer
  (±170 MB) lewat actions/cache dengan kunci hash `package-lock.json`.
  Cache repo dibatasi 10 GB, lebih dari cukup. Run pertama tetap unduh
  penuh (±2–4 mnt per job, paralel jadi tidak menambah wall-time banyak).
- Satu job dibatasi timeout 90 menit di workflow (batas GitHub 6 jam).
  Job yang gagal tidak membatalkan job lain (`fail-fast: false`); render
  ulang cukup slot yang gagal lewat input `slots`.
- Hasil render tidak otomatis masuk `~/workspace/roblox-production/` atau
  terupload ke YouTube: zip artifact diunduh dulu, lalu alur upload yang
  sudah ada jalan seperti biasa.

## Yang masih butuh pengguna

1. Akun GitHub terhubung (atau repo dibuat manual) + keputusan
   **publik vs privat** dengan konsekuensi di atas.
2. Push pertama isi paket ini + `engine/` + `jobs/<batch>`.
3. Run pertama untuk mengukur waktu nyata per video di runner, lalu
   keputusan lanjut harian di GitHub atau tetap VM untuk sebagian.
