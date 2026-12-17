---
name: "material-expressive"
description: "Design system Material 3 Expressive milik user (huruf Figtree, mode terang dan gelap, komponen web siap pakai) untuk UI/UX web, app, atau proyek apa pun. Pakai HANYA kalau user memintanya saat membuat atau mengubah tampilan, misalnya menyebut material expressive, M3E, Material 3, pakai design system-ku, atau nama skill ini. Jangan dipakai otomatis untuk permintaan desain biasa."
---

# Material Expressive

Buat tampilan dan interaksi proyek mengikuti design system ini. Gayanya (warna, huruf, bentuk, gerak, komponen) selalu sama; susunan layar menyesuaikan kebutuhan proyek, jadi jangan memaksakan tata letak contoh ke semua proyek.

## Isi skill

| File | Kegunaan |
| --- | --- |
| `references/components.md` | Potongan kode tiap komponen. Baca sebelum menulis tampilan |
| `references/design-system.md` | Aturan dan angka lengkap. Ada daftar isi; baca bagian yang perlu |
| `assets/template.html` | Titik awal web atau app: app bar, isi, tombol utama, navigasi |
| `assets/` lainnya | `m3e.css`, `theme.js`, `m3e.js`, `shapes.js`, `icons.js`, `fonts/` |
| `scripts/build_single_html.py` | Menggabungkan semuanya menjadi satu file HTML |

Pakai komponen yang sudah ada. Jangan menulis ulang tombol, switch, atau dialog sendiri, karena itu yang membuat hasil antarproyek jadi beda-beda.

## Langkah

1. **Pahami proyeknya.** Kalau sudah ada project brief atau PRD, ikuti fitur, layar, platform, dan keputusannya. Skill ini hanya mengatur tampilan dan interaksi. Kalau permintaannya sudah jelas, langsung kerjakan.
2. **Pilih jalur** sesuai tabel di bawah.
3. **Rancang layar.** Mulai dari lebar HP, lalu susun ulang untuk layar lebar (jangan cuma direntangkan). Tentukan satu tugas utama tiap layar.
4. **Bangun** dengan komponen, token, dan tulisan sesuai aturan.
5. **Cek** sebelum diserahkan.

| Jenis proyek | Cara |
| --- | --- |
| Web atau app web baru | Mulai dari `assets/template.html`, ganti isinya, lalu pakai salah satu dari dua cara di bawah |
| Satu file HTML (dikirim, dibuka langsung, atau jadi artifact) | Tulis HTML sumber yang memanggil asset dengan namanya saja, lalu `python3 <folder skill>/scripts/build_single_html.py sumber.html -o hasil.html` |
| Web dengan beberapa file | Salin `m3e.css`, `theme.js`, `m3e.js`, `shapes.js`, `icons.js`, dan folder `fonts/` ke satu folder proyek (`fonts/` tetap di sebelah `m3e.css`), lalu sesuaikan alamatnya di `<link>` dan `<script>` |
| Web yang sudah punya CSS sendiri | Cek bentrok dulu: nama seperti `btn`, `card`, `row`, `col`, `grid`, `badge` juga dipakai Bootstrap dan sejenisnya. Kalau bentrok, pakai token saja atau tanya user |
| React, Vue, dan sejenisnya | Pakai `m3e.css`; atur `aria-pressed`, `aria-current`, `hidden` dari state, jadi jangan pasang `data-group`, `data-toggle`, `data-menu`. `m3e.js` tetap boleh untuk bentuk, loading, progress. Belum dites di framework |
| Mockup atau desain saja | Statis, satu artboard per layar, tanpa interaksi (lihat "Mockup statis" di `components.md`) |
| Android | Jetpack Compose sesuai `design-system.md` bagian 15.1, bukan CSS ini. Contoh kodenya belum dites |
| Desktop atau platform lain | Terjemahkan token (warna, huruf, bentuk, spasi, pegas) ke alat platform itu, dan beri tahu user bahwa ini adaptasi |

## Aturan yang selalu berlaku

- **Huruf Figtree** untuk semua teks.
- **Mode terang dan gelap** lengkap, ikut sistem, dan bisa diganti lewat tombol yang pilihannya tersimpan. Kalau user bilang tidak perlu mode gelap: pasang `<html data-theme="light">`, buang tombol tema dan `theme.js`.
- **Pakai token** (`var(--md-color-...)`, `--md-shape-...`, `--md-space-...`), bukan angka hex. Tiap warna dipasangkan dengan warna `on`-nya.
- **Satu aksi utama** per layar (tombol filled atau FAB). Momen heboh (hero) cukup satu atau dua per produk.
- **Gerak:** pegas "spatial" untuk posisi dan bentuk, "effects" untuk warna dan transparansi. Kurangi gerak sudah ditangani `m3e.css`; animasi buatanmu sendiri harus ikut.
- **Akses:** target sentuh 48px, ikon tanpa teks wajib `aria-label`, label field jangan diganti placeholder, warna bukan satu-satunya penanda.
- **Tulisan di layar:** kapital hanya di awal kalimat; tombol diawali kata kerja; error menyebut cara memperbaiki; layar kosong menjelaskan langkah pertama.

## Warna lain

Bawaannya ungu (seed #6750A4). Ganti hanya kalau user minta atau proyeknya sudah punya warna merek. Timpa token aksen (`primary`, `secondary`, `tertiary`, beserta `container` dan `on`-nya) di CSS proyek untuk ketiga blok: `:root`, `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }`, dan `:root[data-theme="dark"]`. Skill ini belum punya pembuat palet; kalau bisa diinstal, paket resmi `@material/material-color-utilities` dapat menghasilkan skema dari satu warna. Cek kontras teks minimal 4,5:1.

## Yang belum tersedia sebagai komponen

- Transisi container transform, shared axis, dan predictive back. Yang ada hanya fade through saat pindah tab. Kalau diperlukan, buat dengan View Transitions API mengikuti `design-system.md` bagian 10.
- Date picker dan time picker hanya tampilan. Untuk isian sungguhan pakai `input type="date"` atau `type="time"` di dalam `field`.
- Ini tiruan di web, bukan pustaka resmi Google. Sampaikan kalau user mengira sebaliknya.

## Cek sebelum diserahkan

Kalau ada browser (misalnya Playwright), buka hasilnya dan lihat tangkapan layarnya. Kalau tidak bisa dites, katakan terus terang.

- [ ] Lebar 390px dan lebar desktop, tanpa geser ke samping
- [ ] Terang dan gelap sama-sama terbaca
- [ ] Tidak ada error di konsol, ikon yang kosong, atau muatan dari internet yang tidak perlu
- [ ] Tiap tombol dan navigasi benar-benar bekerja (kecuali mockup)
- [ ] Keadaan kosong, memuat, dan error sudah ada
- [ ] Tugas utama tiap layar terlihat sekali lihat
