# morethantyping

Aplikasi web latihan mengetik 10 jari untuk keyboard laptop QWERTY US.

## Yang harus dibaca
1. PRD.md: kebutuhan produk, sumber utama. Kalau file ini belum ada, minta pengguna mengunduhnya dari doc "morethantyping: PRD" (format Markdown) lalu menaruhnya di folder ini.
2. design-system/SKILL.md, lalu references/components.md: aturan tampilan Material 3 Expressive.
3. mockup/layar-1.png dan layar-2.png: acuan visual Beranda, Latihan, Hasil (terang dan gelap).

## Catatan
- mockup/sumber/*.dc.html adalah sumber mockup statis. Pakai untuk melihat ukuran dan warna, jangan disalin sebagai kode aplikasi. Alamat /_blob/ di dalamnya tidak berlaku di luar mockup; pakai file di design-system/assets.
- Pengecualian dari design system: teks latihan memakai Roboto Mono, dan ada enam warna jari (lihat PRD bagian 9).
- Angka di mockup hanya contoh.
- Kerjakan sesuai tahapan di PRD bagian 10, satu tahap dulu, lalu minta dicek.
- Jangan pakai em dash, pemisah titik tengah, atau teks kapital semua di tampilan.

## Perintah
- `npm run dev`: jalankan di browser. `npm test`: uji mesin ketik. `npm run build`: periksa tipe lalu bangun ke `dist/`.
- Aset design system dipakai dari `public/m3e/` (salinan `design-system/assets`). Kalau aset di `design-system/` berubah, salin ulang.
- Teks latihan memakai Roboto Mono dari paket `@fontsource/roboto-mono` (tanpa Google Fonts, sesuai aturan tanpa pelacak).

## Struktur
- `src/engine/`: mesin ketik murni (tanpa React): `typing.ts` (aksi), `metrics.ts` (WPM, akurasi, konsistensi), `keyboard.ts` (acara keyboard ke aksi), `layout.ts` (tampilan per karakter), `scoring.ts` (syarat lulus 90%, bintang), `practice.ts` (teks latihan dari tombol bermasalah: huruf, kapital, angka, simbol).
- `src/keyboard/usLayout.ts`: keyboard QWERTY US, peta jari, dan pencarian tombol untuk karakter.
- `src/store/`: `progress.ts` (bentuk data, simpan dan muat localStorage di kunci `morethantyping:progress`, catat hasil pelajaran, latihan tombol, dan Tes cepat), `unlock.ts` (pelajaran terbuka dan saat ini), `stats.ts` (tombol bermasalah dari 20 sesi terakhir, tombol yang sudah dipelajari).
- `src/data/`: `curriculum.json` (materi, tambah pelajaran cukup di sini), `curriculum.ts`, `words.ts`. Tes kurikulum memeriksa tiap pelajaran hanya memakai tombol yang sudah dipelajari.
- `src/components/`: `TypingArea`, `Keyboard`, `FingerGuide`, `ResultPanel`, `Stars`, `LineChart` (grafik SVG tanpa pustaka).
- `src/screens/`: `Home`, `Intro`, `Lesson` (juga dipakai latihan tombol), `Result`, `Progress`, `Settings`. Navigasi dikelola state `route` di `App.tsx` (tanpa router).
- `src/sound.ts` (suara ketik sintetis WebAudio), `src/useTypingFade.ts` (menu samping memudar saat mengetik lewat `body[data-typing]`).
- Tema dipasang lewat `M3E.setTheme` (`src/theme.ts`); pilihannya juga disimpan di `progress.settings.theme`.

## Status tahapan
- Tahap 1 (mesin ketik): selesai.
- Tahap 2 (belajar dasar): selesai.
- Tahap 3 (hasil dan progres): selesai. Sesi latihan tombol dicatat dengan `lessonId` `latihan-tombol` dan tidak mengubah status pelajaran.
- Tahap 4 (lengkap): selesai. Pemeriksaan akhir terhadap PRD bagian 8 dan 11 sudah dijalankan. Pelajaran tahap 2 dan 3 (total 24), Tes cepat (rail: Beranda, Tes cepat, Progres, Pengaturan; sesi dicatat `lessonId` `tes-cepat` dengan `mode` dan `limit`, tidak mengubah status pelajaran), suara ketik, ukuran huruf (`--typing-size`), tampil atau sembunyikan keyboard, menu samping memudar saat mengetik. Pilihan terakhir Tes cepat belum disimpan antar kunjungan.
