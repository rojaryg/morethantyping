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
- `src/engine/`: mesin ketik murni (tanpa React): `typing.ts` (aksi), `metrics.ts` (WPM, akurasi, konsistensi), `keyboard.ts` (acara keyboard ke aksi), `layout.ts` (tampilan per karakter).
- `src/components/`: `TypingArea` (area ketik), `ResultPanel` (hasil).
- `src/App.tsx`: layar uji tahap 1. Akan diganti layar Beranda, Latihan, dan Tes cepat di tahap berikutnya.
- `src/data/`: materi dalam JSON dan daftar kata.

## Status tahapan
- Tahap 1 (mesin ketik): selesai, menunggu dicek.
