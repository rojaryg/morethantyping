---
name: Material 3 Expressive Design System
diperbarui: 2026-12-04
basis_kode: androidx/androidx @ 1c6f8fbb385393c10174a014b563b85a62f92725
platform: Android (Jetpack Compose) dan web (CSS buatan sendiri)
font: Figtree
---

# Material 3 Expressive: Design System

Satu file acuan untuk mendesain dan membangun tampilan bergaya Material 3 Expressive (M3E).

**Cara membaca label**

| Label | Artinya |
| --- | --- |
| **[Resmi]** | Diambil dari kode AndroidX atau halaman Google (lihat bagian 17) |
| **[Hitungan]** | Aku hitung sendiri dari angka resmi |
| **[Saran]** | Rekomendasiku atau pengetahuan umum Material, belum dicek ulang di halaman resmi |
| **[Pilihan]** | Keputusan pemilik design system ini |

Satuan: `dp` = ukuran layar Android, `sp` = ukuran huruf Android. Di web anggap 1dp = 1px dan 16sp = 1rem **[Saran]**.

## Daftar isi

1. Ringkasan cepat
2. Riset dan prinsip UX
3. Tujuh taktik ekspresif
4. Warna
5. Tipografi
6. Bentuk (shape)
7. Spasi, layout, dan adaptif
8. Elevasi, state, dan interaksi
9. Gerak (motion)
10. Transisi antar layar
11. Animasi di komponen
12. Komponen
13. Ikon dan tulisan di UI
14. Aksesibilitas
15. Implementasi
16. Do, Don't, dan checklist
17. Sumber dan batasan

---

## 1. Ringkasan cepat

- M3E adalah pengembangan Material 3, **bukan "Material 4"**. M3 biasa tidak dihentikan. **[Resmi]**
- Diumumkan Mei 2025. Di I/O 2026 ditambah sistem layout ekspresif, sistem spasi skala 8dp, serta panduan jam dan XR. **[Resmi]**
- Compose Material 3 **1.5.0 stabil** pada 18 November 2026, termasuk warna, bentuk, dan gerak ekspresif. **[Resmi]**
- Lima "bahan" utama: **warna** yang lebih berani, **huruf** yang ditekankan, **bentuk** yang beragam dan bisa berubah, **gerak** berbasis pegas, dan **komponen** yang lebih fleksibel. **[Resmi]**
- Untuk web: **belum ada pustaka resmi** M3E. Material Web (pustaka web Google) sedang mode pemeliharaan. **[Resmi]**

**Aturan satu kalimat [Saran]:** buat satu hal paling penting di tiap layar terlihat jelas lewat ukuran, warna, bentuk, dan gerak, lalu biarkan sisanya tenang.

---

## 2. Riset dan prinsip UX

### 2.1 Temuan riset Google [Resmi]

| Temuan | Angka |
| --- | --- |
| Skala riset | 46 studi, lebih dari 18.000 peserta |
| Menemukan elemen penting | Sampai 4x lebih cepat |
| Preferensi | Disukai semua usia, paling kuat usia 18–24 (sampai 87%) |
| Usia 45+ | Menemukan elemen penting hampir secepat yang lebih muda |
| Kesan | Lebih energik, kreatif, playful, ramah |

Ini riset Google tentang desainnya sendiri, dan detail metodenya tidak diterbitkan lengkap. Jangan anggap "4x" berlaku di semua layar.

### 2.2 Batasannya [Resmi]

- Merusak pola yang sudah dikenal menurunkan usability. Contoh: daftar lagu diganti sampul album acak tanpa label.
- Menghapus label teks pada tombol aksi membuat pemakaian lebih sulit.
- Konteks serius (misalnya perbankan) mungkin lebih butuh pola yang mapan.
- Sebagian pengguna lebih suka tampilan yang kalem.

### 2.3 Prinsip kerja [Saran]

1. **Fungsi dulu.** Tentukan tugas utama pengguna sebelum memilih gaya.
2. **Satu fokus per layar.** Hanya satu aksi yang paling menonjol.
3. **Ekspresi punya alasan.** Tiap bentuk, warna, atau gerak harus membantu hierarki, umpan balik, atau identitas.
4. **Familiar tetap menang.** Posisi navigasi dan arti ikon jangan diubah demi gaya.
5. **Beri jalan untuk yang ingin tenang.** Hormati pengaturan kurangi gerak, ukuran huruf, dan mode gelap.

---

## 3. Tujuh taktik ekspresif [Resmi]

| # | Taktik | Lakukan | Hati-hati |
| --- | --- | --- | --- |
| 1 | Pakai bentuk yang beragam | Campur sudut bulat dan kotak; satu elemen boleh "keluar" dari gaya sekitarnya untuk menarik mata | Bentuk kecil bisa membuat aksi penting terasa tidak penting |
| 2 | Warna kaya dan bernuansa | Bedakan primary, secondary, tertiary untuk prioritas | Tanpa kontras, elemen menyatu |
| 3 | Arahkan perhatian dengan huruf | Pakai gaya *emphasized* untuk judul dan aksi | Jangan semua ditebalkan **[Saran]** |
| 4 | Wadahi konten untuk penekanan | Kelompokkan; yang terpenting dapat ruang lega dan surface paling terang | Informasi tanpa kelompok terasa campur aduk |
| 5 | Gerak yang luwes dan alami | Shape morph, efek surface, pegas ekspresif | Gerak berlebihan melelahkan **[Saran]** |
| 6 | Manfaatkan fleksibilitas komponen | Komponen menyesuaikan konteks, termasuk layar besar dan lipat | Jangan memaksa layout HP di tablet **[Saran]** |
| 7 | Gabungkan jadi *hero moment* | Momen singkat dan mengesankan pada interaksi kunci | **Maksimal satu atau dua** per produk |

**Menentukan hero moment [Resmi]:** apakah interaksinya bermakna secara emosional, dan apakah itu interaksi kunci produk? Kalau dua-duanya ya, itu kandidat.

---

## 4. Warna

### 4.1 Cara berpikir [Saran]

Jangan menulis hex langsung di komponen. Pakai **peran warna** (role), supaya mode gelap dan tema lain otomatis benar.

| Kelompok | Dipakai untuk |
| --- | --- |
| `primary` | Aksi utama, keadaan aktif |
| `secondary` | Aksi pendukung, chip, indikator navigasi |
| `tertiary` | Aksen pembeda, sorotan khusus |
| `error` | Kesalahan dan aksi berbahaya |
| `*Container` | Isian yang lebih lembut dari peran dasarnya |
| `on*` | Teks dan ikon **di atas** warna pasangannya |
| `surface*` | Latar dan wadah; makin "High" makin menonjol |
| `outline` / `outlineVariant` | Garis batas penting / garis hiasan |
| `*Fixed` | Warna yang sama di mode terang dan gelap |

**Aturan pasangan:** `primary` selalu dengan `onPrimary`, `primaryContainer` dengan `onPrimaryContainer`, dan seterusnya.

### 4.2 Skema dasar (seed #6750A4) [Resmi]

| Role | Terang | Gelap |
| --- | --- | --- |
| `primary` | #6750A4 | #D0BCFF |
| `onPrimary` | #FFFFFF | #381E72 |
| `primaryContainer` | #EADDFF | #4F378B |
| `onPrimaryContainer` | #21005D | #EADDFF |
| `inversePrimary` | #D0BCFF | #6750A4 |
| `secondary` | #625B71 | #CCC2DC |
| `onSecondary` | #FFFFFF | #332D41 |
| `secondaryContainer` | #E8DEF8 | #4A4458 |
| `onSecondaryContainer` | #1D192B | #E8DEF8 |
| `tertiary` | #7D5260 | #EFB8C8 |
| `onTertiary` | #FFFFFF | #492532 |
| `tertiaryContainer` | #FFD8E4 | #633B48 |
| `onTertiaryContainer` | #31111D | #FFD8E4 |
| `error` | #B3261E | #F2B8B5 |
| `onError` | #FFFFFF | #601410 |
| `errorContainer` | #F9DEDC | #8C1D18 |
| `onErrorContainer` | #410E0B | #F9DEDC |
| `background` | #FEF7FF | #141218 |
| `onBackground` | #1D1B20 | #E6E0E9 |
| `surface` | #FEF7FF | #141218 |
| `onSurface` | #1D1B20 | #E6E0E9 |
| `surfaceVariant` | #E7E0EC | #49454F |
| `onSurfaceVariant` | #49454F | #CAC4D0 |
| `surfaceDim` | #DED8E1 | #141218 |
| `surfaceBright` | #FEF7FF | #3B383E |
| `surfaceContainerLowest` | #FFFFFF | #0F0D13 |
| `surfaceContainerLow` | #F7F2FA | #1D1B20 |
| `surfaceContainer` | #F3EDF7 | #211F26 |
| `surfaceContainerHigh` | #ECE6F0 | #2B2930 |
| `surfaceContainerHighest` | #E6E0E9 | #36343B |
| `inverseSurface` | #322F35 | #E6E0E9 |
| `inverseOnSurface` | #F5EFF7 | #322F35 |
| `outline` | #79747E | #938F99 |
| `outlineVariant` | #CAC4D0 | #49454F |
| `scrim` | #000000 | #000000 |

### 4.3 Varian ekspresif mode terang [Resmi]

`expressiveLightColorScheme()` sama dengan skema terang di atas, kecuali empat warna teks container yang dibuat lebih berwarna:

| Role | Terang biasa | Terang ekspresif |
| --- | --- | --- |
| `onPrimaryContainer` | #21005D | #4F378B |
| `onSecondaryContainer` | #1D192B | #4A4458 |
| `onTertiaryContainer` | #31111D | #633B48 |
| `onErrorContainer` | #410E0B | #8C1D18 |

Di kode yang aku baca belum ada fungsi versi gelapnya. Pakai `darkColorScheme()` untuk mode gelap.

### 4.4 Fixed roles [Resmi]

| Role | Nilai |
| --- | --- |
| `primaryFixed` | #EADDFF |
| `primaryFixedDim` | #D0BCFF |
| `onPrimaryFixed` | #21005D |
| `onPrimaryFixedVariant` | #4F378B |
| `secondaryFixed` | #E8DEF8 |
| `secondaryFixedDim` | #CCC2DC |
| `onSecondaryFixed` | #1D192B |
| `onSecondaryFixedVariant` | #4A4458 |
| `tertiaryFixed` | #FFD8E4 |
| `tertiaryFixedDim` | #EFB8C8 |
| `onTertiaryFixed` | #31111D |
| `onTertiaryFixedVariant` | #633B48 |

### 4.5 Kontras skema dasar [Hitungan]

Batas **[Resmi]**: teks minimal 4,5:1, elemen non-teks minimal 3:1.

| Pasangan | Batas | Terang | Gelap | Terang ekspresif |
| --- | --- | --- | --- | --- |
| `onPrimary` di `primary` | 4,5:1 | 6,4:1 lolos | 7,7:1 lolos | 6,4:1 lolos |
| `onPrimaryContainer` di `primaryContainer` | 4,5:1 | 13,3:1 lolos | 7,2:1 lolos | 7,2:1 lolos |
| `onSecondary` di `secondary` | 4,5:1 | 6,4:1 lolos | 7,7:1 lolos | 6,4:1 lolos |
| `onSecondaryContainer` di `secondaryContainer` | 4,5:1 | 13,2:1 lolos | 7,1:1 lolos | 7,1:1 lolos |
| `onTertiary` di `tertiary` | 4,5:1 | 6,4:1 lolos | 7,7:1 lolos | 6,4:1 lolos |
| `onTertiaryContainer` di `tertiaryContainer` | 4,5:1 | 13,1:1 lolos | 7,1:1 lolos | 7,1:1 lolos |
| `onError` di `error` | 4,5:1 | 6,5:1 lolos | 7,6:1 lolos | 6,5:1 lolos |
| `onErrorContainer` di `errorContainer` | 4,5:1 | 12,7:1 lolos | 7,1:1 lolos | 7,1:1 lolos |
| `onSurface` di `surface` | 4,5:1 | 16,2:1 lolos | 14,3:1 lolos | 16,2:1 lolos |
| `onSurfaceVariant` di `surface` | 4,5:1 | 8,8:1 lolos | 10,9:1 lolos | 8,8:1 lolos |
| `onSurfaceVariant` di `surfaceContainerHighest` | 4,5:1 | 7,2:1 lolos | 7,1:1 lolos | 7,2:1 lolos |
| `primary` di `surface` | 4,5:1 | 6,1:1 lolos | 10,9:1 lolos | 6,1:1 lolos |
| `outline` di `surface` | 3:1 | 4,3:1 lolos | 5,8:1 lolos | 4,3:1 lolos |
| `outlineVariant` di `surface` | 3:1 | 1,6:1 tidak | 1,9:1 tidak | 1,6:1 tidak |

`outlineVariant` memang rendah kontrasnya: pakai hanya untuk garis hiasan, jangan sebagai satu-satunya batas kontrol.

### 4.6 Dynamic color dan warna merek [Saran]

- Android 12+ bisa membentuk skema dari wallpaper (`dynamicLightColorScheme` / `dynamicDarkColorScheme`).
- Untuk warna merek sendiri, buat skema dari satu seed color lewat Material Theme Builder, jangan memilih tiap peran dengan tangan.
- Cek ulang kontras setiap ganti seed.
- Jangan mengandalkan warna saja untuk menyampaikan status; tambah ikon atau teks.

---

## 5. Tipografi

Huruf design system ini: **Figtree** untuk semua gaya; cadangan: sans-serif sistem. **[Pilihan]**

Huruf acuan bawaan Google adalah Roboto Flex **[Resmi]**. Ukuran, tinggi baris, tracking, dan bobot di bawah tetap memakai angka resminya. Angka tracking dibuat untuk Roboto, jadi cek lagi tampilannya dengan Figtree **[Saran]**.

Figtree adalah huruf variabel dengan satu sumbu, yaitu bobot 300 sampai 900, berlisensi bebas (OFL). Karena hanya ada sumbu bobot, penekanan dilakukan lewat bobot, ukuran, dan warna.

### 5.1 Skala [Resmi]

Setiap gaya punya versi **emphasized** (ukuran sama, lebih tebal). Bobot: 400 Regular, 500 Medium, 700 Bold.

| Gaya | Ukuran (sp) | Tinggi baris | Tracking | Bobot | Bobot emphasized |
| --- | --- | --- | --- | --- | --- |
| Display Large | 57 | 64 | -0.25 | 400 | 500 |
| Display Medium | 45 | 52 | 0 | 400 | 500 |
| Display Small | 36 | 44 | 0 | 400 | 500 |
| Headline Large | 32 | 40 | 0 | 400 | 500 |
| Headline Medium | 28 | 36 | 0 | 400 | 500 |
| Headline Small | 24 | 32 | 0 | 400 | 500 |
| Title Large | 22 | 28 | 0 | 400 | 500 |
| Title Medium | 16 | 24 | 0.15 | 500 | 700 |
| Title Small | 14 | 20 | 0.1 | 500 | 700 |
| Body Large | 16 | 24 | 0.5 | 400 | 500 |
| Body Medium | 14 | 20 | 0.25 | 400 | 500 |
| Body Small | 12 | 16 | 0.4 | 400 | 500 |
| Label Large | 14 | 20 | 0.1 | 500 | 700 |
| Label Medium | 12 | 16 | 0.5 | 500 | 700 |
| Label Small | 11 | 16 | 0.5 | 500 | 700 |

### 5.2 Pemakaian [Saran]

| Peran | Untuk |
| --- | --- |
| Display | Angka atau kata besar, hero moment |
| Headline | Judul layar dan bagian utama |
| Title | Judul kartu, app bar, subbagian |
| Body | Paragraf dan isi |
| Label | Teks tombol, chip, tab, keterangan kecil |

- *Emphasized* hanya untuk yang perlu ditonjolkan: judul, aksi utama, item belum dibaca, nilai terpilih.
- Teks isi jangan lebih kecil dari 12sp **[Resmi]**.
- Panjang baris nyaman sekitar 45–75 karakter.
- Angka yang sering berubah (timer, statistik) pakai `font-variant-numeric: tabular-nums` (Figtree mendukungnya).

---

## 6. Bentuk (shape)

### 6.1 Skala sudut [Resmi]

| Token | Radius (dp) |
| --- | --- |
| `CornerNone` | 0 |
| `CornerExtraSmall` | 4 |
| `CornerSmall` | 8 |
| `CornerMedium` | 12 |
| `CornerLarge` | 16 |
| `CornerLargeIncreased` | 20 |
| `CornerExtraLarge` | 28 |
| `CornerExtraLargeIncreased` | 32 |
| `CornerExtraExtraLarge` | 48 |
| `CornerFull` | bulat penuh |

Ada juga varian yang hanya membulatkan satu sisi (Top, Start, End), misalnya untuk bottom sheet.

### 6.2 Sudut bawaan per komponen [Resmi]

| Komponen | Sudut |
| --- | --- |
| Snackbar, plain tooltip | 4 |
| Chip | 8 |
| Card | 12 |
| FAB / FAB Medium / FAB Large | 16 / 20 / 28 |
| Dialog, bottom sheet (atas), date picker | 28 |
| Tombol *round*, search bar, floating toolbar | Full |

### 6.3 Pustaka 35 bentuk (`MaterialShapes`) [Resmi]

Circle, Square, Slanted, Arch, Fan, Arrow, SemiCircle, Oval, Pill, Triangle, Diamond, ClamShell, Pentagon, Gem, Sunny, VerySunny, Cookie4Sided, Cookie6Sided, Cookie7Sided, Cookie9Sided, Cookie12Sided, Ghostish, Clover4Leaf, Clover8Leaf, Burst, SoftBurst, Boom, SoftBoom, Flower, Puffy, PuffyDiamond, PixelCircle, PixelTriangle, Bun, Heart

Untuk hiasan, potongan gambar, avatar, dan indikator.

### 6.4 Shape morph [Resmi]

Bentuk bisa berubah mulus ke bentuk lain. Contoh nyata: tombol mengencangkan sudut saat ditekan, tombol toggle berganti bulat/kotak saat dipilih, loading indicator berganti tujuh bentuk.

**[Saran]** Pakai morph sebagai umpan balik atau penanda status. Bentuk abstrak jangan dipakai sebagai wadah teks panjang.

---

## 7. Spasi, layout, dan adaptif

### 7.1 Token spasi [Resmi]

| Token | 0 | 25 | 50 | 75 | 100 | 125 | 150 | 175 | 200 | 250 | 300 | 400 | 450 | 500 | 600 | 700 | 800 | 900 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dp | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 20 | 24 | 32 | 36 | 40 | 48 | 56 | 64 | 72 |

Nama lengkap: `Space0`, `Space25`, `Space50`, dan seterusnya.

**[Saran]** Pakai kelipatan 8 untuk jarak utama; 4 untuk jarak di dalam komponen. Padding tepi layar HP 16, antar kelompok 24.

### 7.2 Window size class [Resmi]

Ditentukan oleh lebar jendela aplikasi, bukan jenis perangkat.

| Kelas | Lebar | Navigasi [Saran] | Susunan [Saran] |
| --- | --- | --- | --- |
| Compact | < 600dp | Navigation bar di bawah | 1 panel |
| Medium | 600–839dp | Navigation rail | 1 atau 2 panel |
| Expanded | 840–1199dp | Rail, bisa diperlebar | 2 panel |
| Large | 1200–1599dp | Rail lebar | 2–3 panel |
| Extra-large | ≥ 1600dp | Rail lebar | 2–3 panel, lebar konten dibatasi |

Tinggi juga diklasifikasikan: compact < 480dp, medium 480–899dp, expanded ≥ 900dp. **[Resmi]**

### 7.3 Pola layout umum [Saran]

- **List-detail:** daftar di kiri, isi di kanan (pesan, catatan).
- **Supporting pane:** konten utama plus panel pendukung.
- **Feed:** grid kartu yang jumlah kolomnya mengikuti lebar.
- Mulai dari compact (mobile first), lalu **ubah susunan**, bukan sekadar meregangkan.
- Siapkan dukungan kanan-ke-kiri (RTL) bila aplikasinya multibahasa.

---

## 8. Elevasi, state, dan interaksi

### 8.1 Elevasi [Resmi]

| Level | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| dp | 0 | 1 | 3 | 6 | 8 | 12 |

**[Saran]** Bedakan lapisan terutama dengan warna `surfaceContainer*`; bayangan hanya untuk yang benar-benar melayang.

### 8.2 State layer [Resmi]

Lapisan warna `on*` di atas komponen:

| State | Hover | Focus | Pressed | Dragged | Disabled |
| --- | --- | --- | --- | --- | --- |
| Opacity | 8% | 10% | 10% | 16% | 38% |

Scrim (peredup di belakang modal): 32%.

### 8.3 Target sentuh dan fokus

- Minimal **48 x 48dp**, walaupun gambar komponennya lebih kecil. **[Resmi]**
- Fokus keyboard harus terlihat. Versi baru `material3-ripple` menyediakan cincin fokus ke dalam (*inset focus ring*). **[Resmi]**
- Setiap komponen interaktif punya state: enabled, hover, focus, pressed, disabled; plus selected, loading, atau error bila relevan. **[Saran]**

---

## 9. Gerak (motion)

### 9.1 Pegas, bukan durasi [Resmi]

M3E memakai **spring** (animasi seperti pegas). Dua angkanya:

- **Damping:** seberapa mantul. 1,0 = tidak mantul sama sekali.
- **Stiffness:** seberapa cepat. Makin besar makin cepat.

Dua jenis:

- **Spatial:** untuk posisi, ukuran, bentuk. Boleh sedikit melewati target.
- **Effects:** untuk warna dan transparansi. Tidak mantul.

Tiga kecepatan: **fast** (komponen kecil), **default** (sebagian layar), **slow** (satu layar penuh).

### 9.2 Token pegas [Resmi]

Dua skema: **Expressive** (bawaan M3E, lebih hidup) dan **Standard** (lebih kalem, untuk alat kerja yang serius).

| Token | Expressive (damping / stiffness) | Standard (damping / stiffness) |
| --- | --- | --- |
| `fastSpatial` | 0.6 / 800 | 0.9 / 1400 |
| `defaultSpatial` | 0.8 / 380 | 0.9 / 700 |
| `slowSpatial` | 0.8 / 200 | 0.9 / 300 |
| `fastEffects` | 1.0 / 3800 | 1.0 / 3800 |
| `defaultEffects` | 1.0 / 1600 | 1.0 / 1600 |
| `slowEffects` | 1.0 / 800 | 1.0 / 800 |

### 9.3 Memilih pegas [Saran]

| Yang berubah | Contoh | Token |
| --- | --- | --- |
| Bentuk/ukuran komponen kecil | Tombol ditekan, switch, menu | `fastSpatial` |
| Warna komponen kecil | Ganti warna terpilih | `fastEffects` / `defaultEffects` |
| Bagian layar | Sheet, kartu membesar, item navigasi | `defaultSpatial` + `defaultEffects` |
| Satu layar penuh | Transisi halaman besar | `slowSpatial` + `slowEffects` |

### 9.4 Dipakai komponen resmi [Resmi]

| Komponen | Pegas |
| --- | --- |
| Button group | fastSpatial |
| Toggle button | fastSpatial + defaultEffects |
| Button, split button | defaultEffects |
| Switch | fastSpatial |
| Navigation bar | defaultEffects (warna) + fastSpatial |
| Navigation item | defaultSpatial + defaultEffects |
| Menu | fastSpatial (skala, morph) + fastEffects (alpha, warna) |
| FAB | fastSpatial (ukuran) + fastEffects (opacity); extended FAB juga memakai default |
| FAB menu | fastSpatial (lebar), fastEffects (alpha), slowEffects (stagger) |
| Modal bottom sheet | defaultEffects |
| Floating toolbar | fastSpatial + defaultEffects |
| Snackbar | fastEffects (fade) + fastSpatial (skala) |
| Search bar | Campuran fast, default, dan slow per bagian |

### 9.5 Versi CSS dari pegas [Hitungan]

CSS tidak punya spring, jadi kurvanya didekati dengan `linear()`. Durasi = waktu sampai gerak praktis diam (selisih < 0,2%). Ini turunanku, **bukan token resmi**.

| Kurva | Durasi | Lewat target |
| --- | --- | --- |
| `fastSpatial` (expressive) | 350ms | 9,5% |
| `defaultSpatial` (expressive) | 420ms | 1,5% |
| `slowSpatial` (expressive) | 570ms | 1,5% |
| `fastEffects` (kedua skema) | 140ms | 0,0% |
| `defaultEffects` (kedua skema) | 220ms | 0,0% |
| `slowEffects` (kedua skema) | 300ms | 0,0% |
| `fastSpatial` (standard) | 160ms | < 0,2% |
| `defaultSpatial` (standard) | 220ms | < 0,2% |
| `slowSpatial` (standard) | 340ms | < 0,2% |

Kodenya ada di bagian 15.2.

### 9.6 Easing dan durasi (sistem lama, masih berguna) [Resmi]

Untuk animasi berbasis waktu, misalnya di web atau transisi yang tidak memakai pegas.

| Easing | Nilai |
| --- | --- |
| Emphasized | `cubic-bezier(0.2, 0, 0, 1)` |
| EmphasizedAccelerate | `cubic-bezier(0.3, 0, 0.8, 0.15)` |
| EmphasizedDecelerate | `cubic-bezier(0.05, 0.7, 0.1, 1)` |
| Legacy | `cubic-bezier(0.4, 0, 0.2, 1)` |
| LegacyAccelerate | `cubic-bezier(0.4, 0, 1, 1)` |
| LegacyDecelerate | `cubic-bezier(0, 0, 0.2, 1)` |
| Linear | `cubic-bezier(0, 0, 1, 1)` |
| Standard | `cubic-bezier(0.2, 0, 0, 1)` |
| StandardAccelerate | `cubic-bezier(0.3, 0, 1, 1)` |
| StandardDecelerate | `cubic-bezier(0, 0, 0, 1)` |

Di token ini *Emphasized* dan *Standard* nilainya sama.

Durasi (ms): Short 50, 100, 150, 200 · Medium 250, 300, 350, 400 · Long 450, 500, 550, 600 · Extra long 700, 800, 900, 1000.

**[Saran]** Masuk pakai *decelerate*, keluar pakai *accelerate*, pindah di dalam layar pakai *emphasized* atau *standard*. Keluar sedikit lebih cepat daripada masuk.

### 9.7 Aturan koreografi [Saran]

- Gerak harus menjawab: datang dari mana, pergi ke mana, apa yang berubah.
- Satu gerak utama dalam satu waktu; yang lain mengikuti halus.
- Stagger (muncul bergantian) hanya untuk sedikit item.
- Animasi harus bisa dipotong: sentuhan baru langsung direspons.
- Animasikan `transform` dan `opacity` agar lancar.

---

## 10. Transisi antar layar

### 10.1 Memilih pola [Resmi untuk nama pola]

| Pola | Hubungan antar layar | Contoh |
| --- | --- | --- |
| Container transform | Satu elemen membesar jadi layar | Kartu ke detail, FAB ke form |
| Shared axis X | Urutan atau maju-mundur | Onboarding, masuk ke subhalaman |
| Shared axis Y | Urutan vertikal | Stepper |
| Shared axis Z | Naik-turun hierarki | Ikon cari ke layar pencarian |
| Fade through | Tidak berhubungan erat | Pindah tab di navigation bar |
| Fade | Muncul atau hilang di layar yang sama | Dialog, menu, snackbar |

### 10.2 Angka resmi di Compose [Resmi]

**Shared axis horizontal (maju)**
- Layar baru masuk dari kanan sejauh 20% lebar; layar lama geser ke kiri 20%.
- Fade 90ms, tunda 50ms, linear. Geserannya memakai pegas bawaan Compose.
- Mundur: arahnya dibalik.

**Predictive back (gestur kembali yang bisa diintip)**
- Layar saat ini mengecil dari 100% sampai 85% mengikuti jari.
- Layar tujuan 5% lebih kecil dari itu, bergeser -20%, diberi scrim 20% (terang) atau 80% (gelap).
- Jarak aman dari tepi layar 8dp.

**Fade through**
- Keluar: fade 90ms, skala ke 105%.
- Masuk: tunda 90ms, fade 210ms, skala dari 80% ke 100%.

Di Compose: `HorizontalSharedAxisNavigationTransitions` dan `FadeThroughNavigationTransitions`.

### 10.3 Di web [Saran]

- Pakai View Transitions API bila tersedia, dengan cadangan tanpa animasi.
- Container transform: beri `view-transition-name` yang sama pada elemen asal dan tujuan.
- Tombol back browser harus tetap bekerja normal.

---

## 11. Animasi di komponen

| Momen | Yang terjadi | Sumber |
| --- | --- | --- |
| Tombol ditekan | Sudut mengencang (misalnya bulat ke 8dp pada ukuran S) | [Resmi] |
| Toggle dipilih | Bentuk berganti bulat/kotak | [Resmi] |
| Standard button group | Item yang ditekan melebar 15%, tetangganya mengalah | [Resmi] |
| Switch | Thumb 16 (mati), 24 (nyala), 28 (ditekan) | [Resmi] |
| Slider | Handle menyempit dari 4 ke 2dp saat ditekan | [Resmi] |
| Loading indicator | Morph tiap 650ms, rotasi penuh 4666ms | [Resmi] |
| Wavy progress | Garis progres bergelombang | [Resmi] |
| FAB menu | Item muncul bertahap, FAB jadi tombol tutup | [Resmi] |
| Hero moment | Misalnya perayaan singkat saat target tercapai | [Saran] |

---

## 12. Komponen

Angka ukuran = **[Resmi]**. Kolom "kapan dipakai" = **[Saran]**. Satuan dp.

### 12.1 Daftar yang baru atau diperbarui [Resmi]

Baru: button groups, FAB menu, loading indicator, split button, toolbars.
Diperbarui: app bars, common buttons, extended FAB, FAB, icon buttons, navigation bar, navigation rail, progress indicators, sliders. Menu didesain ulang pada akhir 2025, dan I/O 2026 membawa lists serta menu ekspresif ke Android.

### 12.2 Tombol (common buttons)

Gaya: **filled** (paling penting), **tonal**, **elevated**, **outlined**, **text** (paling halus). Satu tombol filled utama per layar.

| Ukuran | Tinggi | Ikon | Padding samping | Jarak ikon | Gaya huruf | Sudut kotak | Sudut ditekan | Garis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| XS | 32 | 20 | 12 | 4 | Label Large | 12 | 8 | 1 |
| S (bawaan) | 40 | 20 | 16 | 8 | Label Large | 12 | 8 | 1 |
| M | 56 | 24 | 24 | 8 | Title Medium | 16 | 12 | 1 |
| L | 96 | 32 | 48 | 12 | Headline Small | 28 | 16 | 2 |
| XL | 136 | 40 | 64 | 16 | Headline Large | 28 | 16 | 3 |

Bentuk: *round* (Full) atau *square*. M3E menambah toggle button yang bentuknya berubah saat terpilih.

### 12.3 Icon button

| Ukuran | Tinggi | Ikon | Padding samping: default / narrow / wide |
| --- | --- | --- | --- |
| XS | 32 | 20 | 6 / 4 / 10 |
| S | 40 | 24 | 8 / 4 / 14 |
| M | 56 | 24 | 16 / 12 / 24 |
| L | 96 | 32 | 32 / 16 / 48 |
| XL | 136 | 40 | 48 / 32 / 72 |

Wajib punya label aksesibilitas.

### 12.4 Button group dan split button

| Komponen | Spesifikasi (ukuran S) | Kapan dipakai |
| --- | --- | --- |
| Standard button group | Tinggi 40, jarak 12, item ditekan melebar 15% | Beberapa aksi berdekatan |
| Connected button group | Jarak 2, sudut dalam 8 (ditekan 4), terpilih 50%, sudut luar Full | Pilih tampilan atau filter; pengganti segmented button |
| Split button | Tinggi 40, jarak 2, sudut dalam 4 (hover/ditekan 12) | Satu aksi utama + menu pilihan terkait |

### 12.5 FAB

| Jenis | Ukuran | Sudut | Ikon |
| --- | --- | --- | --- |
| FAB | 56 | 16 | 24 |
| Small | 40 | 12 | 24 |
| Medium | 80 | 20 | 28 |
| Large | 96 | 28 | 36 |

| Extended FAB | Tinggi | Sudut | Huruf | Jarak ikon | Ikon | Padding |
| --- | --- | --- | --- | --- | --- | --- |
| Small | 56 | 16 | Label Large | 8 | 24 | 16 |
| Medium | 80 | 20 | Title Large | 12 | 28 | 26 |
| Large | 96 | 28 | Headline Small | 16 | 36 | 28 |

**FAB menu:** tombol tutup 56 (Full, ikon 20, elevasi 6); item tinggi 56, Title Medium, ikon 24, jarak ikon 8, padding 24, antar item 4, jarak ke tombol tutup 8.

Pakai FAB hanya untuk satu aksi terpenting di layar. FAB Small sebaiknya dihindari di desain ekspresif baru **[Saran]**.

### 12.6 Toolbar dan app bar

| Komponen | Spesifikasi |
| --- | --- |
| Floating toolbar | Tinggi 64, Full, jarak 4, padding 8, margin luar 16 (toolbar horizontal) atau 24 (toolbar vertikal), elevasi 6 |
| Docked toolbar | Tinggi 64, kotak, padding 16, jarak 4–32 |
| App bar small | 64, judul Title Large |
| App bar medium flexible | 112 (136 dengan subjudul), Headline Medium |
| App bar large flexible | 120 (152 dengan subjudul), Display Small |

Toolbar berisi aksi untuk konten layar ini; navigation bar berisi tujuan. Jangan ditukar.

### 12.7 Navigasi

| Komponen | Spesifikasi | Kapan dipakai |
| --- | --- | --- |
| Navigation bar | Tinggi 64 (versi tinggi 80), ikon 24; item vertikal: indikator 56x32, Label Medium, jarak 4; item horizontal: indikator tinggi 40, padding 16 | 3–5 tujuan utama di HP |
| Navigation rail | Tertutup 96 (sempit 80); terbuka 220–360; versi modal sudut 16 | Layar medium ke atas |
| Navigation drawer | Lebar 360, indikator 336x56 | Desain lama; utamakan rail terbuka **[Saran]** |
| Tabs | Tinggi 48 (64 dengan ikon + teks), indikator 3 (primary) atau 2 (secondary), ikon 24 | Berpindah di konten setingkat |
| Search bar | Tinggi 56, Full, elevasi 6 | Pencarian sebagai aksi utama |

### 12.8 Pilihan dan input

| Komponen | Spesifikasi | Kapan dipakai |
| --- | --- | --- |
| Switch | Track 52x32, garis 2, ikon 16 | Nyala/mati yang langsung berlaku |
| Checkbox | 18, sudut 2, garis 2 | Pilih banyak |
| Radio button | Ikon 20, area state 40 | Pilih satu |
| Chip (assist, filter, input, suggestion) | Tinggi 32, sudut 8, ikon 18 | Aksi atau filter ringkas |
| Slider | Track 16, handle 4x44, jarak handle 6, titik stop 4 | Nilai dalam rentang |
| Date picker (modal) | 360x568, sudut 28, sel tanggal 40 | Memilih tanggal |
| Time picker | Dial 256, pegangan 48, sudut wadah 28 | Memilih jam |
| Text field filled | Sudut atas 4, garis bawah 1 (fokus 2) | Form umum |
| Text field outlined | Sudut 4, garis 1 (fokus 3) | Form yang butuh batas jelas |

Isi text field memakai Body Large, teks bantuan Body Small, ikon 24. Selalu beri label; placeholder bukan pengganti label.

### 12.9 Menu

Menu bersegmen (gaya baru): wadah sudut 16, grup sudut 8, padding 4, item tinggi 44 sudut 4 (pertama/terakhir/terpilih 12), jarak antar grup 2, elevasi 3, Body Large, ikon 20.

### 12.10 Wadah dan konten

| Komponen | Spesifikasi | Kapan dipakai |
| --- | --- | --- |
| Card filled | Sudut 12, elevasi 0 (hover 1, diseret 6) | Pengelompokan standar |
| Card elevated | Sudut 12, elevasi 1 (hover 3, diseret 8) | Perlu terpisah dari latar |
| Card outlined | Sudut 12, elevasi 0, garis 1 | Pemisahan halus |
| List ekspresif | Item sudut 4 (hover 12, ditekan/terpilih 16), jarak segmen 2, tinggi 56/72/88, padding 16, avatar 40, ikon 20 | Daftar item |
| Divider | Tebal 1 | Pemisah, gunakan hemat |
| Dialog | Sudut 28, Headline Small + Body Medium, elevasi 6 | Keputusan yang wajib dijawab |
| Bottom sheet | Sudut atas 28, handle 32x4, elevasi 1 | Aksi atau detail tambahan |
| Carousel | Item kecil 40–56 | Konten visual yang digeser |

### 12.11 Umpan balik

| Komponen | Spesifikasi | Kapan dipakai |
| --- | --- | --- |
| Loading indicator | Wadah 48, bentuk 38; morph: SoftBurst, Cookie9Sided, Pentagon, Pill, Sunny, Cookie4Sided, Oval | Tunggu singkat |
| Linear progress | Tebal 4, amplitudo gelombang 3, panjang gelombang 40 (tak tentu 20), jarak 4 | Proses panjang atau terukur |
| Circular progress | Ukuran 40 (besar 48), tebal 4, amplitudo 1,6, panjang gelombang 15 | Ruang sempit |
| Snackbar | Tinggi 48 (dua baris 68), sudut 4, elevasi 6 | Info singkat, boleh dengan satu aksi |
| Badge | 6 (titik) atau 16 (angka) | Penanda baru |
| Plain tooltip | Sudut 4, Body Small, min 40x24, maks 320x56, padding 8x4 | Menjelaskan ikon |

**[Saran]** Tunggu sangat singkat tidak perlu indikator; lebih dari sekitar 5 detik pakai progress yang menunjukkan kemajuan.

---

## 13. Ikon dan tulisan di UI [Saran]

**Ikon**
- Pakai Material Symbols; pilih satu gaya (Rounded cocok dengan nuansa ekspresif).
- Gunakan sumbu variabel: `FILL` 1 untuk terpilih, 0 untuk tidak.
- Ukuran umum 20 atau 24.
- Ikon yang artinya tidak universal harus disertai label.

**Tulisan**
- Huruf kapital hanya di awal kalimat.
- Tombol dimulai kata kerja: "Simpan", "Tambah catatan".
- Pesan error menyebut apa yang salah dan cara memperbaikinya.
- Layar kosong menjelaskan langkah pertama.

---

## 14. Aksesibilitas

| Aspek | Syarat | Label |
| --- | --- | --- |
| Kontras teks | Minimal 4,5:1 | [Resmi] |
| Kontras non-teks | Minimal 3:1 | [Resmi] |
| Target sentuh | Minimal 48x48dp | [Resmi] |
| Teks isi | Tidak di bawah 12sp | [Resmi] |
| Label aksi | Jangan dihapus demi gaya | [Resmi] |
| Ukuran huruf sistem | Pakai sp/rem; uji sampai 200% | [Saran] |
| Warna | Bukan satu-satunya penanda status | [Saran] |
| Kurangi gerak | Ganti geser/mantul dengan fade; hentikan animasi berulang yang tak perlu | [Saran] |
| Keyboard | Semua aksi terjangkau, urutan logis, fokus terlihat | [Saran] |
| Pembaca layar | Nama, peran, dan status tiap kontrol terbaca | [Saran] |
| Gestur | Setiap gestur punya alternatif tombol | [Saran] |

---

## 15. Implementasi

### 15.1 Android (Jetpack Compose)

Syarat **[Resmi]**: BOM `2026.11.01`, Kotlin 2.2+, `compileSdk` 37.1.

```kotlin
dependencies {
    implementation(platform("androidx.compose:compose-bom:2026.11.01"))
    implementation("androidx.compose.material3:material3")
}
```

```kotlin
@Composable
fun AppTheme(
    dark: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    MaterialExpressiveTheme(
        colorScheme = if (dark) darkColorScheme() else expressiveLightColorScheme(),
        motionScheme = MotionScheme.expressive(),
        typography = Typography(fontFamily = Figtree),
        content = content,
    )
}
```

Font Figtree (taruh filenya di `res/font`):

```kotlin
val Figtree = FontFamily(
    Font(R.font.figtree_regular, FontWeight.Normal),
    Font(R.font.figtree_medium, FontWeight.Medium),
    Font(R.font.figtree_semibold, FontWeight.SemiBold),
    Font(R.font.figtree_bold, FontWeight.Bold),
)
```

Mengambil pegas dari tema:

```kotlin
val scale by animateFloatAsState(
    targetValue = if (selected) 1.1f else 1f,
    animationSpec = MaterialTheme.motionScheme.fastSpatialSpec(),
    label = "scale",
)
```

Sebagian API ekspresif masih eksperimental. Contohnya `LoadingIndicator` di kode yang aku baca masih butuh `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`. Contoh kode di atas belum aku jalankan.

### 15.2 Web (CSS)

Tidak ada pustaka resmi, jadi tokennya ditulis sendiri. Muat Figtree dulu, misalnya dari Google Fonts atau paket `@fontsource-variable/figtree`. Nilai warna, bentuk, huruf **[Resmi]**; kurva pegas **[Hitungan]**; contoh komponen **[Saran]**.

```css
/* ===== Warna (terang ekspresif) ===== */
:root {
  color-scheme: light;
  --md-color-primary: #6750A4;
  --md-color-on-primary: #FFFFFF;
  --md-color-primary-container: #EADDFF;
  --md-color-on-primary-container: #4F378B;
  --md-color-inverse-primary: #D0BCFF;
  --md-color-secondary: #625B71;
  --md-color-on-secondary: #FFFFFF;
  --md-color-secondary-container: #E8DEF8;
  --md-color-on-secondary-container: #4A4458;
  --md-color-tertiary: #7D5260;
  --md-color-on-tertiary: #FFFFFF;
  --md-color-tertiary-container: #FFD8E4;
  --md-color-on-tertiary-container: #633B48;
  --md-color-error: #B3261E;
  --md-color-on-error: #FFFFFF;
  --md-color-error-container: #F9DEDC;
  --md-color-on-error-container: #8C1D18;
  --md-color-background: #FEF7FF;
  --md-color-on-background: #1D1B20;
  --md-color-surface: #FEF7FF;
  --md-color-on-surface: #1D1B20;
  --md-color-surface-variant: #E7E0EC;
  --md-color-on-surface-variant: #49454F;
  --md-color-surface-dim: #DED8E1;
  --md-color-surface-bright: #FEF7FF;
  --md-color-surface-container-lowest: #FFFFFF;
  --md-color-surface-container-low: #F7F2FA;
  --md-color-surface-container: #F3EDF7;
  --md-color-surface-container-high: #ECE6F0;
  --md-color-surface-container-highest: #E6E0E9;
  --md-color-inverse-surface: #322F35;
  --md-color-inverse-on-surface: #F5EFF7;
  --md-color-outline: #79747E;
  --md-color-outline-variant: #CAC4D0;
  --md-color-scrim: #000000;
}
/* Gelap: ikut sistem, kecuali pengguna memilih terang */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --md-color-primary: #D0BCFF;
    --md-color-on-primary: #381E72;
    --md-color-primary-container: #4F378B;
    --md-color-on-primary-container: #EADDFF;
    --md-color-inverse-primary: #6750A4;
    --md-color-secondary: #CCC2DC;
    --md-color-on-secondary: #332D41;
    --md-color-secondary-container: #4A4458;
    --md-color-on-secondary-container: #E8DEF8;
    --md-color-tertiary: #EFB8C8;
    --md-color-on-tertiary: #492532;
    --md-color-tertiary-container: #633B48;
    --md-color-on-tertiary-container: #FFD8E4;
    --md-color-error: #F2B8B5;
    --md-color-on-error: #601410;
    --md-color-error-container: #8C1D18;
    --md-color-on-error-container: #F9DEDC;
    --md-color-background: #141218;
    --md-color-on-background: #E6E0E9;
    --md-color-surface: #141218;
    --md-color-on-surface: #E6E0E9;
    --md-color-surface-variant: #49454F;
    --md-color-on-surface-variant: #CAC4D0;
    --md-color-surface-dim: #141218;
    --md-color-surface-bright: #3B383E;
    --md-color-surface-container-lowest: #0F0D13;
    --md-color-surface-container-low: #1D1B20;
    --md-color-surface-container: #211F26;
    --md-color-surface-container-high: #2B2930;
    --md-color-surface-container-highest: #36343B;
    --md-color-inverse-surface: #E6E0E9;
    --md-color-inverse-on-surface: #322F35;
    --md-color-outline: #938F99;
    --md-color-outline-variant: #49454F;
    --md-color-scrim: #000000;
  }
}
/* Gelap: dipilih manual */
:root[data-theme="dark"] {
  color-scheme: dark;
  --md-color-primary: #D0BCFF;
  --md-color-on-primary: #381E72;
  --md-color-primary-container: #4F378B;
  --md-color-on-primary-container: #EADDFF;
  --md-color-inverse-primary: #6750A4;
  --md-color-secondary: #CCC2DC;
  --md-color-on-secondary: #332D41;
  --md-color-secondary-container: #4A4458;
  --md-color-on-secondary-container: #E8DEF8;
  --md-color-tertiary: #EFB8C8;
  --md-color-on-tertiary: #492532;
  --md-color-tertiary-container: #633B48;
  --md-color-on-tertiary-container: #FFD8E4;
  --md-color-error: #F2B8B5;
  --md-color-on-error: #601410;
  --md-color-error-container: #8C1D18;
  --md-color-on-error-container: #F9DEDC;
  --md-color-background: #141218;
  --md-color-on-background: #E6E0E9;
  --md-color-surface: #141218;
  --md-color-on-surface: #E6E0E9;
  --md-color-surface-variant: #49454F;
  --md-color-on-surface-variant: #CAC4D0;
  --md-color-surface-dim: #141218;
  --md-color-surface-bright: #3B383E;
  --md-color-surface-container-lowest: #0F0D13;
  --md-color-surface-container-low: #1D1B20;
  --md-color-surface-container: #211F26;
  --md-color-surface-container-high: #2B2930;
  --md-color-surface-container-highest: #36343B;
  --md-color-inverse-surface: #E6E0E9;
  --md-color-inverse-on-surface: #322F35;
  --md-color-outline: #938F99;
  --md-color-outline-variant: #49454F;
  --md-color-scrim: #000000;
}

/* ===== Huruf, bentuk, spasi ===== */
:root {
  --md-font: "Figtree", "Figtree Variable", system-ui, sans-serif;
  --md-type-display-large: 400 3.5625rem/4rem var(--md-font);
  --md-type-display-large-tracking: -0.25px;
  --md-type-display-medium: 400 2.8125rem/3.25rem var(--md-font);
  --md-type-display-medium-tracking: 0px;
  --md-type-display-small: 400 2.25rem/2.75rem var(--md-font);
  --md-type-display-small-tracking: 0px;
  --md-type-headline-large: 400 2rem/2.5rem var(--md-font);
  --md-type-headline-large-tracking: 0px;
  --md-type-headline-medium: 400 1.75rem/2.25rem var(--md-font);
  --md-type-headline-medium-tracking: 0px;
  --md-type-headline-small: 400 1.5rem/2rem var(--md-font);
  --md-type-headline-small-tracking: 0px;
  --md-type-title-large: 400 1.375rem/1.75rem var(--md-font);
  --md-type-title-large-tracking: 0px;
  --md-type-title-medium: 500 1rem/1.5rem var(--md-font);
  --md-type-title-medium-tracking: 0.15px;
  --md-type-title-small: 500 0.875rem/1.25rem var(--md-font);
  --md-type-title-small-tracking: 0.1px;
  --md-type-body-large: 400 1rem/1.5rem var(--md-font);
  --md-type-body-large-tracking: 0.5px;
  --md-type-body-medium: 400 0.875rem/1.25rem var(--md-font);
  --md-type-body-medium-tracking: 0.25px;
  --md-type-body-small: 400 0.75rem/1rem var(--md-font);
  --md-type-body-small-tracking: 0.4px;
  --md-type-label-large: 500 0.875rem/1.25rem var(--md-font);
  --md-type-label-large-tracking: 0.1px;
  --md-type-label-medium: 500 0.75rem/1rem var(--md-font);
  --md-type-label-medium-tracking: 0.5px;
  --md-type-label-small: 500 0.6875rem/1rem var(--md-font);
  --md-type-label-small-tracking: 0.5px;

  --md-shape-none: 0;
  --md-shape-xs: 4px;
  --md-shape-sm: 8px;
  --md-shape-md: 12px;
  --md-shape-lg: 16px;
  --md-shape-lg-inc: 20px;
  --md-shape-xl: 28px;
  --md-shape-xl-inc: 32px;
  --md-shape-xxl: 48px;
  --md-shape-full: 9999px;

  --md-space-0: 0;
  --md-space-25: 2px;
  --md-space-50: 4px;
  --md-space-75: 6px;
  --md-space-100: 8px;
  --md-space-125: 10px;
  --md-space-150: 12px;
  --md-space-175: 14px;
  --md-space-200: 16px;
  --md-space-250: 20px;
  --md-space-300: 24px;
  --md-space-400: 32px;
  --md-space-450: 36px;
  --md-space-500: 40px;
  --md-space-600: 48px;
  --md-space-700: 56px;
  --md-space-800: 64px;
  --md-space-900: 72px;
}

/* ===== Gerak ===== */
:root {
  --md-spring-fast-spatial-duration: 350ms;
  --md-spring-fast-spatial: linear(0, 0.0338, 0.1199, 0.2381, 0.3719, 0.5083, 0.6378, 0.7541, 0.8534, 0.9342, 0.9965, 1.0416, 1.0713, 1.0881, 1.0945, 1.0931, 1.0861, 1.0756, 1.0632, 1.0502, 1.0377, 1.0263, 1.0164, 1.0082, 1.0018, 0.9971, 0.9939, 0.992, 0.9911, 0.9911, 0.9916, 0.9925, 0.9937, 0.9949, 0.9961, 0.9972, 1);
  --md-spring-default-spatial-duration: 420ms;
  --md-spring-default-spatial: linear(0, 0.0322, 0.111, 0.2153, 0.3297, 0.4439, 0.551, 0.6471, 0.7304, 0.8004, 0.8576, 0.9031, 0.9383, 0.9648, 0.984, 0.9974, 1.0062, 1.0115, 1.0142, 1.0151, 1.0148, 1.0137, 1.0122, 1.0105, 1.0087, 1.0071, 1.0056, 1.0043, 1.0032, 1.0023, 1);
  --md-spring-slow-spatial-duration: 570ms;
  --md-spring-slow-spatial: linear(0, 0.0313, 0.1081, 0.2101, 0.3226, 0.4352, 0.5415, 0.6373, 0.7209, 0.7915, 0.8496, 0.8962, 0.9325, 0.9601, 0.9804, 0.9947, 1.0043, 1.0104, 1.0137, 1.015, 1.015, 1.0142, 1.0128, 1.0111, 1.0094, 1.0077, 1.0062, 1.0048, 1.0037, 1.0027, 1);
  --md-spring-fast-effects-duration: 140ms;
  --md-spring-fast-effects: linear(0, 0.0342, 0.1139, 0.214, 0.3195, 0.4213, 0.5148, 0.5977, 0.6695, 0.7305, 0.7817, 0.8241, 0.859, 0.8874, 0.9104, 0.929, 0.9438, 0.9557, 0.9652, 0.9727, 0.9786, 0.9833, 0.9869, 0.9898, 0.9921, 0.9938, 0.9952, 0.9963, 0.9971, 0.9978, 1);
  --md-spring-default-effects-duration: 220ms;
  --md-spring-default-effects: linear(0, 0.0315, 0.1057, 0.2002, 0.301, 0.3995, 0.4911, 0.5733, 0.6454, 0.7075, 0.7603, 0.8046, 0.8414, 0.8718, 0.8968, 0.9172, 0.9337, 0.9471, 0.9579, 0.9665, 0.9734, 0.979, 0.9834, 0.9869, 0.9897, 0.9919, 0.9936, 0.995, 0.9961, 0.9969, 0.9976, 0.9981, 1);
  --md-spring-slow-effects-duration: 300ms;
  --md-spring-slow-effects: linear(0, 0.0332, 0.1107, 0.2087, 0.3124, 0.4131, 0.5058, 0.5885, 0.6605, 0.7219, 0.7737, 0.8169, 0.8525, 0.8817, 0.9054, 0.9247, 0.9402, 0.9526, 0.9625, 0.9705, 0.9767, 0.9817, 0.9857, 0.9888, 0.9912, 0.9931, 0.9947, 0.9958, 0.9968, 0.9975, 1);
  --md-spring-fast-spatial-standard-duration: 160ms;
  --md-spring-fast-spatial-standard: linear(0, 0.0315, 0.1071, 0.2054, 0.3119, 0.4171, 0.5156, 0.6041, 0.6813, 0.7472, 0.8023, 0.8475, 0.8841, 0.9133, 0.9362, 0.954, 0.9675, 0.9777, 0.9853, 0.9907, 0.9946, 0.9973, 1);
  --md-spring-default-spatial-standard-duration: 220ms;
  --md-spring-default-spatial-standard: linear(0, 0.0299, 0.1021, 0.1967, 0.3, 0.4029, 0.4998, 0.5877, 0.6652, 0.7318, 0.788, 0.8347, 0.8728, 0.9036, 0.928, 0.9472, 0.962, 0.9733, 0.9818, 0.9881, 0.9927, 0.9959, 1);
  --md-spring-slow-spatial-standard-duration: 340ms;
  --md-spring-slow-spatial-standard: linear(0, 0.0305, 0.1042, 0.2003, 0.3049, 0.4088, 0.5063, 0.5945, 0.6719, 0.7382, 0.794, 0.8401, 0.8776, 0.9077, 0.9315, 0.9501, 0.9643, 0.9752, 0.9833, 0.9892, 0.9935, 0.9965, 1);
}

/* ===== Contoh: tombol S dengan state layer dan shape morph ===== */
.md-button {
  position: relative;
  min-height: 40px;
  padding: 0 var(--md-space-200);
  border: 0;
  border-radius: 20px;
  background: var(--md-color-primary);
  color: var(--md-color-on-primary);
  font: 500 .875rem/1.25rem var(--md-font);
  letter-spacing: var(--md-type-label-large-tracking);
  cursor: pointer;
  transition:
    border-radius var(--md-spring-fast-spatial-duration) var(--md-spring-fast-spatial),
    background-color var(--md-spring-default-effects-duration) var(--md-spring-default-effects);
}
.md-button::after {            /* perluas target sentuh jadi 48px */
  content: "";
  position: absolute;
  inset: -4px 0;
}
.md-button:hover {
  background: color-mix(in srgb, var(--md-color-on-primary) 8%, var(--md-color-primary));
}
.md-button:active {
  border-radius: var(--md-shape-sm);
  background: color-mix(in srgb, var(--md-color-on-primary) 10%, var(--md-color-primary));
}
.md-button:focus-visible {
  outline: 3px solid var(--md-color-secondary);
  outline-offset: 2px;
}

/* ===== Kurangi gerak: bentuk langsung berubah, warna tetap halus ===== */
@media (prefers-reduced-motion: reduce) {
  :root {
    --md-spring-fast-spatial-duration: 1ms;
    --md-spring-default-spatial-duration: 1ms;
    --md-spring-slow-spatial-duration: 1ms;
    --md-spring-fast-spatial-standard-duration: 1ms;
    --md-spring-default-spatial-standard-duration: 1ms;
    --md-spring-slow-spatial-standard-duration: 1ms;
  }
}
```

Dukungan `linear()` ada di browser modern; sediakan cadangan `ease-out` untuk yang lama **[Saran]**.

---

## 16. Do, Don't, dan checklist [Saran]

| Do | Don't |
| --- | --- |
| Satu aksi utama yang jelas | Semua dibuat besar dan berwarna |
| Pakai token peran warna | Menulis hex langsung di komponen |
| Spatial untuk gerak, effects untuk warna | Warna dibuat memantul |
| Hero moment 1–2 saja | Perayaan di setiap ketukan |
| Pola yang sudah dikenal | Navigasi aneh demi tampil beda |
| Label tetap ada | Ikon tanpa penjelasan |
| Uji terang, gelap, huruf besar, kurangi gerak | Hanya menguji satu kondisi |

**Checklist sebelum rilis**

- [ ] Tugas utama tiap layar bisa ditemukan sekali lihat
- [ ] Mode terang dan gelap lengkap
- [ ] Semua pasangan teks lolos 4,5:1
- [ ] Target sentuh minimal 48dp
- [ ] Semua state komponen dirancang, termasuk kosong, memuat, dan error
- [ ] Kurangi gerak sudah ditangani
- [ ] Layout diuji di compact dan minimal satu ukuran lebih besar
- [ ] Gestur back bekerja
- [ ] Tidak lebih dari dua hero moment
- [ ] Diuji dengan orang sungguhan, termasuk yang tidak suka tampilan ramai

---

## 17. Sumber dan batasan

**Sumber**
- Kode AndroidX, commit `1c6f8fbb385393c10174a014b563b85a62f92725`, folder `compose/material3` (token warna, huruf, bentuk, gerak, komponen, transisi): https://github.com/androidx/androidx
- Start building with Material 3 Expressive: https://m3.material.io/blog/building-with-m3-expressive
- Riset desain ekspresif: https://design.google/library/expressive-material-design-google-research
- Compose Material 3 1.5.0 stabil: https://m3.material.io/blog/compose-material-3-is-stable
- Jetpack Compose November '26: https://developer.android.com/blog/posts/jetpack-compose-november-2026-release
- What's new at Google I/O 2026: https://m3.material.io/blog/whats-new-at-io26
- Window size classes: https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes
- Aksesibilitas: https://developer.android.com/design/ui/mobile/guides/foundations/accessibility
- Pegas (spatial dan effects): https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- Pola transisi: https://material.io/design/motion/the-motion-system.html
- Menu ekspresif: https://9to5google.com/2025/11/22/material-3-expressive-menus/
- Material Design for Web: https://m3.material.io/develop/web
- Font Figtree (paket Fontsource): https://github.com/fontsource/font-files

**Batasan**
- Halaman panduan rinci per komponen di m3.material.io tidak aku baca satu per satu. Saran pemakaian berlabel **[Saran]** perlu dicek di sana bila dipakai untuk keputusan penting.
- Halaman I/O 2026 dan 1.5.0 hanya terbaca dari cuplikan pencarian.
- Angka berasal dari cabang pengembangan AndroidX pada tanggal di atas, bisa sedikit berbeda dari rilis 1.5.0 dan bisa berubah.
- Contoh CSS sudah dicek di Chromium tanpa layar (terang, gelap, ditekan, kurangi gerak). Browser lain, perangkat asli, dan kode Compose belum diuji.
