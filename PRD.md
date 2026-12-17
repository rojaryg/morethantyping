# morethantyping: PRD

## 1. Info produk

| Hal | Isi |
| --- | --- |
| Nama | morethantyping |
| Jenis | Aplikasi latihan mengetik 10 jari |
| Platform | Web untuk browser laptop dengan keyboard QWERTY US tanpa numpad |
| Status | Draft |
| Terakhir diubah | 17 Desember 2026 |
| Brief terkait | [Project brief: aplikasi latihan mengetik 10 jari](https://claude.ai/artifact/GTVHE9Y6bEe9FvQnbJzT5N) |

## 2. Masalah

Pemula sering mengetik dengan beberapa jari saja dan terus melihat keyboard. Mereka tidak tahu jari mana yang seharusnya menekan tombol mana.

Tes kecepatan seperti Monkeytype mengukur hasil, tetapi tidak mengajarkan teknik dari awal. morethantyping menggabungkan materi bertahap dengan tampilan latihan yang tenang.

## 3. Pengguna sasaran

- **Siapa:** pemula yang memakai laptop dan ingin mengetik tanpa melihat tangan.
- **Kapan memakai:** sesi latihan pendek di rumah, kampus, atau kantor.
- **Kebutuhan:** tahu posisi jari, naik tingkat pelan-pelan, langsung tahu saat salah, dan melihat kemajuannya.

## 4. Tujuan dan batasan

| Tujuan versi pertama | Bukan tujuan versi pertama |
| --- | --- |
| Mengajarkan 10 jari dari F dan J sampai seluruh huruf, angka, dan tanda baca | Akun, login, dan sinkron antar perangkat |
| Memandu jari lewat keyboard berwarna di layar | Leaderboard dan mode balapan |
| Menyediakan tes cepat berbasis waktu atau jumlah kata | Numpad dan layout lain (Dvorak, Colemak) |
| Menampilkan hasil, progres, dan tombol yang sering salah | Game mengetik |
| Mode terang dan gelap | Latihan di HP atau tablet |

## 5. User stories

| ID | Sebagai ... saya ingin ... agar ... |
| --- | --- |
| US-1 | Sebagai pemula, saya ingin tahu posisi awal dan jari untuk tiap tombol agar tidak asal mengetik. |
| US-2 | Sebagai pemula, saya ingin belajar tombol sedikit demi sedikit agar tidak kewalahan. |
| US-3 | Sebagai pengguna, saya ingin langsung tahu saat salah tekan agar bisa memperbaikinya. |
| US-4 | Sebagai pengguna, saya ingin melihat kecepatan dan akurasi setelah latihan agar tahu hasil saya. |
| US-5 | Sebagai pengguna, saya ingin melihat progres dan melatih tombol yang sering salah agar cepat membaik. |
| US-6 | Sebagai pengguna yang sudah lancar, saya ingin tes cepat agar bisa mengukur kecepatan. |
| US-7 | Sebagai pengguna, saya ingin mengatur tema, suara, ukuran huruf, dan keyboard agar nyaman berlatih. |
| US-8 | Sebagai pengguna, saya ingin progres tersimpan agar bisa melanjutkan lain waktu. |

## 6. Kebutuhan fungsional

### Mesin ketik

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-1.1 | Tiap karakter yang diketik langsung ditandai benar atau salah, dengan warna dan garis bawah pada yang salah. | Must | US-3 |
| FR-1.2 | Dalam pelajaran, kursor tidak maju sampai tombol yang benar ditekan. | Must | US-3 |
| FR-1.3 | Dalam tes cepat, pengguna bisa terus mengetik dan menghapus dengan Backspace. | Must | US-6 |
| FR-1.4 | Peringatan muncul saat Caps Lock aktif. | Must | US-3 |
| FR-1.5 | Tempel teks (paste) di area ketik tidak memasukkan karakter apa pun. | Must | US-4 |

### Pelajaran dan kurikulum

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-2.1 | Tahap 1 berisi 14 pelajaran, dari F dan J sampai ujian semua huruf, sesuai daftar di bagian 9. | Must | US-2 |
| FR-2.2 | Tahap 2 berisi Shift dan kapital, tanda baca dasar, tanda baca lanjutan, angka, dan simbol. | Must | US-2 |
| FR-2.3 | Tahap 3 berisi kata umum, kalimat, paragraf, latihan kecepatan, dan ujian akhir. | Must | US-2 |
| FR-2.4 | Pelajaran berikutnya terbuka setelah pelajaran sebelumnya lulus. | Must | US-2 |
| FR-2.5 | Pelajaran yang sudah lulus bisa diulang kapan saja. | Must | US-2 |

### Panduan jari dan keyboard

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-3.1 | Sebelum pelajaran pertama, layar menjelaskan home row (baris tengah) dan posisi kedua tangan. | Must | US-1 |
| FR-3.2 | Keyboard di layar mewarnai tombol sesuai jari dan menyorot tombol berikutnya. | Must | US-1 |
| FR-3.3 | Nama jari untuk tombol berikutnya ditulis sebagai teks, misalnya “Telunjuk kiri”. | Must | US-1 |
| FR-3.4 | Untuk huruf kapital dan simbol, Shift di tangan yang berlawanan ikut disorot. | Must | US-1 |

### Hasil dan penilaian

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-4.1 | Hasil menampilkan WPM, raw WPM, akurasi, konsistensi, dan tombol yang salah. | Must | US-4 |
| FR-4.2 | Pelajaran dinyatakan lulus jika akurasi minimal 90%. Kecepatan tidak mengunci. | Must | US-4 |
| FR-4.3 | Bintang diberikan: 1 untuk lulus, 2 untuk akurasi 95%, 3 untuk akurasi 98%. | Should | US-4 |

### Progres

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-5.1 | Status pelajaran, hasil tiap sesi, dan pengaturan tetap ada setelah halaman dimuat ulang. | Must | US-8 |
| FR-5.2 | Layar progres menampilkan grafik WPM dan akurasi serta daftar tombol yang paling sering salah. | Must | US-5 |
| FR-5.3 | Pengguna bisa memulai latihan yang teksnya disusun dari tombol bermasalah. | Should | US-5 |
| FR-5.4 | Pengguna bisa menghapus semua progres setelah konfirmasi. | Should | US-8 |

### Tes cepat

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-6.1 | Pengguna bisa memilih durasi 15, 30, 60, atau 120 detik. | Must | US-6 |
| FR-6.2 | Pengguna bisa memilih jumlah 10, 25, 50, atau 100 kata. | Must | US-6 |
| FR-6.3 | Waktu mulai dihitung saat karakter pertama diketik. | Must | US-6 |

### Tampilan dan pengaturan

| ID | Kebutuhan | Prioritas (Must / Should / Could) | User story |
| --- | --- | --- | --- |
| FR-7.1 | Mode terang dan gelap mengikuti sistem, bisa diganti, dan pilihannya tersimpan. | Must | US-7 |
| FR-7.2 | Menu samping memudar saat pengguna mengetik dan muncul lagi saat berhenti atau mouse digerakkan. | Should | US-7 |
| FR-7.3 | Pengguna bisa menyalakan atau mematikan suara ketik. | Should | US-7 |
| FR-7.4 | Pengguna bisa mengubah ukuran huruf teks latihan. | Should | US-7 |
| FR-7.5 | Pengguna bisa menampilkan atau menyembunyikan keyboard di layar. | Should | US-7 |
| FR-7.6 | Enter melanjutkan dari layar hasil, Tab mengulang latihan, dan Esc melepas fokus dari area ketik. | Must | US-7 |

## 7. Layar dan navigasi

Tampilan memakai design system Material 3 Expressive: huruf Figtree, warna dasar ungu (seed #6750A4), token warna dan bentuk, serta komponen bawaannya. Ketenangan ala Monkeytype dijaga di layar latihan: isinya sedikit dan menu memudar. Teks yang diketik tetap monospace (lebar huruf sama). Di layar 600px ke atas, navigasi utama berupa rail (menu di sisi kiri) berisi Beranda, Tes cepat, Progres, dan Pengaturan.

Acuan tampilan: [mockup Beranda, Latihan, dan Hasil dalam mode terang dan gelap](https://claude.ai/artifact/L72CjTJnbiHSDyUZ9oQVEb). Angka dan teks latihan di mockup hanya contoh.

| Layar | Isinya | Cara menuju ke sana |
| --- | --- | --- |
| Beranda | Hero card pelajaran saat ini dengan tombol “Lanjutkan pelajaran” (satu-satunya tombol filled). Daftar 3 tahap berupa list dengan status terkunci, lulus, dan bintang. Pelajaran lulus bisa diulang. Tombol tonal “Mulai tes cepat”. | Layar awal, atau rail |
| Pengenalan posisi jari | Peta keyboard berwarna, penjelasan home row, tombol “Mulai latihan”. | Otomatis sebelum pelajaran pertama, atau tombol bantuan di layar latihan |
| Latihan | App bar dengan tombol kembali dan nama pelajaran, progress bar, teks di tengah dengan tanda benar atau salah, nama jari, keyboard berwarna di bawah, peringatan Caps Lock. Tempel teks dimatikan. Rail disembunyikan. | Dari Beranda atau Hasil |
| Hasil | Hero card WPM, kartu akurasi dan konsistensi, bintang, tombol salah. Tombol filled “Lanjut”, tombol tonal “Ulangi”. | Otomatis setelah latihan atau tes |
| Tes cepat | Connected button group (pilih satu) untuk mode dan durasi atau jumlah kata, lalu teks. Backspace berfungsi, waktu mulai saat ketikan pertama. Tanpa keyboard. | Rail |
| Progres | Kartu grafik WPM dan akurasi, list tombol bermasalah, tombol “Latih tombol ini”. Keadaan kosong mengajak memulai pelajaran pertama. | Rail |
| Pengaturan | Pilihan tema, switch suara dan keyboard, slider ukuran huruf, tombol “Hapus progres” dengan dialog konfirmasi. | Rail |
| Layar terlalu kecil | Pesan bahwa latihan memerlukan laptop dengan keyboard fisik. | Otomatis jika lebar di bawah 1024px |

## 8. Kebutuhan non-fungsional

| Aspek | Syarat |
| --- | --- |
| Ukuran layar | Utama 1280px ke atas, tetap utuh sampai 1024px tanpa geser ke samping. Di bawah itu tampil pesan layar terlalu kecil. |
| Kemudahan sentuh atau klik | Target klik minimal 48px, fokus keyboard terlihat, ikon tanpa teks punya label, warna bukan satu-satunya penanda. |
| Kecepatan | Tanda benar atau salah muncul dalam 50 ms setelah tombol ditekan. Halaman siap dipakai dalam 2 detik di koneksi rumah biasa. |
| Keamanan data | Data hanya disimpan di browser pengguna. Tidak ada login, server, atau pelacak. |
| Format tanggal, angka, mata uang | Tanggal seperti 17 Des 2026, desimal memakai koma, WPM dibulatkan ke bilangan bulat, akurasi satu desimal. Mata uang tidak berlaku. |

## 9. Teknis dan data

| Alat | Alasan |
| --- | --- |
| React, TypeScript, Vite | Tampilan berbasis komponen, kesalahan tipe ketahuan lebih awal, hasilnya web statis |
| CSS dan aset Material Expressive (`m3e.css`, `theme.js`, `m3e.js`, ikon, Figtree) | Tampilan konsisten tanpa membuat komponen sendiri. Pemakaian di React belum dites |
| localStorage (penyimpanan di dalam browser) | Progres tersimpan tanpa server |
| File JSON untuk materi | Pelajaran bisa ditambah tanpa mengubah kode |
| `event.key` dan `event.code` | `key` membaca karakter yang diketik, `code` membaca posisi tombol untuk sorotan |

Contoh struktur data:

```json
{
  "lesson": {
    "id": "t1-01",
    "stage": 1,
    "title": "F, J, spasi",
    "newKeys": ["f", "j", " "],
    "drills": ["fff jjj fjf jfj", "fj jf ffj jjf"]
  },
  "progress": {
    "version": 1,
    "settings": { "theme": "system", "sound": false, "fontSize": 28, "showKeyboard": true },
    "lessons": { "t1-01": { "passed": true, "stars": 2, "bestWpm": 14 } },
    "sessions": [
      { "date": "2026-12-17", "lessonId": "t1-01", "wpm": 14, "rawWpm": 16, "accuracy": 95.5, "consistency": 71, "wrongKeys": { "j": 2 } }
    ]
  }
}
```

Rumus: WPM = karakter pada kata yang benar (termasuk spasi) dibagi 5, per menit. Raw WPM juga menghitung kata yang salah. Akurasi = persentase tekanan tombol yang benar. Konsistensi = kestabilan raw WPM, skala 0 sampai 100.

### Peta jari dan warna

| Jari | Tombol | Warna terang | Warna gelap |
| --- | --- | --- | --- |
| Kelingking | \` 1 Q A Z, 0 - = P \[ \] \\ ; ' /, Tab, Caps Lock, Shift, Enter, Backspace | #D3E3FD | #173A66 |
| Jari manis | 2 W S X, 9 O L . | #FFDCC2 | #66380F |
| Jari tengah | 3 E D C, 8 I K , | #C4EED0 | #145236 |
| Telunjuk kiri | 4 5 R T F G V B | #FFE08C | #5C4A00 |
| Telunjuk kanan | 6 7 Y U H J N M | #FFD8E4 | #6B2442 |
| Jempol | Spasi | #DDE4E3 | #394443 |

Tombol berikutnya memakai warna `primary` dengan garis luar. F dan J diberi tanda garis.

### Daftar pelajaran

| Tahap | Urutan pelajaran (tombol baru) |
| --- | --- |
| 1. Mengenal tombol | 1) F J spasi, 2) U R K, 3) D E I, 4) C G N, 5) ulangan 1, 6) T S L, 7) O B A, 8) V H M, 9) titik dan koma, 10) ulangan 2, 11) W X ;, 12) Q Y P, 13) Z Enter, 14) ujian tahap 1 |
| 2. Kapital, tanda baca, angka | 1) Shift dan kapital, 2) ‘ ? ! -, 3) “ : ( ) / \[ \], 4) angka 1 sampai 0, 5) @ # $ % & \* + = \_ |
| 3. Kelancaran | 1) kata yang sering dipakai, 2) kalimat pendek, 3) paragraf pendek, 4) latihan kecepatan, 5) ujian akhir |

Teks latihan tiap pelajaran ditulis sendiri dan hanya memakai tombol yang sudah dipelajari.

### Aturan tampilan

- Huruf antarmuka Figtree. Teks latihan Roboto Mono, 32px.
- Warna, bentuk, dan komponen memakai token `--md-*` dari `m3e.css` (skill Material Expressive).
- Acuan ukuran layar mockup 1280 x 800.

## 10. Tahapan

| Tahap | Hasil | ID kebutuhan |
| --- | --- | --- |
| 1. Mesin ketik | Teks, kursor, deteksi salah, dan hitungan hasil berjalan | FR-1.1 sampai FR-1.5, FR-4.1 |
| 2. Belajar dasar | Pelajaran tahap 1, panduan jari, progres tersimpan, tema | FR-2.1, FR-2.4, FR-2.5, FR-3.1 sampai FR-3.3, FR-4.2, FR-5.1, FR-7.1, FR-7.6 |
| 3. Hasil dan progres | Layar hasil, bintang, grafik, latihan tombol bermasalah | FR-4.3, FR-5.2 sampai FR-5.4 |
| 4. Lengkap | Tes cepat, materi tahap 2 dan 3, pengaturan lainnya | FR-2.2, FR-2.3, FR-3.4, FR-6.1 sampai FR-6.3, FR-7.2 sampai FR-7.5 |

## 11. Ukuran sukses

- [ ] Pemula bisa menjalani semua pelajaran dari pertama sampai ujian akhir.
- [ ] Status pelajaran dan pengaturan tetap ada setelah browser ditutup lalu dibuka lagi.
- [ ] WPM dan akurasi sama dengan hitungan manual pada teks uji.
- [ ] Semua layar terbaca di mode terang dan gelap, pada lebar 1024px dan 1440px.
- [ ] Satu sesi pelajaran bisa dijalankan dan dilanjutkan tanpa mouse.
- [ ] Tidak ada error di konsol browser selama satu sesi penuh.

## 12. Asumsi, risiko, dan pertanyaan

| Jenis (Asumsi / Risiko / Pertanyaan) | Isi | Tindakan |
| --- | --- | --- |
| Asumsi | Nama aplikasi adalah morethantyping. | Ganti jika ada nama lain. |
| Asumsi | Web saja, dipakai satu orang, tanpa login, data di localStorage. | Tinjau lagi jika perlu aplikasi desktop atau sinkron. |
| Asumsi | Teks latihan berbahasa Inggris, tampilan aplikasi berbahasa Indonesia. | Konfirmasi sebelum materi ditulis. |
| Asumsi | Teks latihan memakai monospace, pengecualian dari aturan Figtree di design system. | Bandingkan dengan Figtree saat membuat mockup. |
| Asumsi | Enam warna jari ditambahkan di luar token warna Material. | Cek kontras di mode terang dan gelap. |
| Asumsi | Hapus progres, pesan layar kecil, dan tombol Esc ditambahkan di PRD ini (tidak ada di brief). | Hapus jika tidak diperlukan. |
| Asumsi | Angka 50 ms dan 2 detik adalah target usulan. | Sesuaikan setelah prototipe diuji. |
| Risiko | Aplikasi tidak bisa memeriksa jari mana yang dipakai. | Panduan jari dan nama jari ditulis jelas di layar latihan. |
| Risiko | Komponen Material Expressive belum dites di React. | Uji di tahap 1. Jika bermasalah, pakai HTML dan JavaScript biasa. |
| Risiko | Data hilang jika penyimpanan browser dibersihkan. | Beri tahu pengguna di Pengaturan. |
| Pertanyaan | Perlu pilihan teks latihan bahasa Indonesia? | Putuskan sebelum tahap 4. |
