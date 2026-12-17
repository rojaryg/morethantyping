# Komponen siap pakai

Salin potongan di bawah, ganti teks dan ikonnya. Semua `id` harus unik di satu halaman. Ukuran lengkap ada di `design-system.md` bagian 12.

Daftar isi: [Dasar](#dasar) · [Susunan](#susunan) · [Tombol](#tombol) · [FAB](#fab) · [Navigasi](#navigasi) · [Menu](#menu) · [Pilihan](#pilihan) · [Input](#input) · [Wadah](#wadah) · [Dialog dan sheet](#dialog-dan-sheet) · [Umpan balik](#umpan-balik) · [Bentuk dan hero](#bentuk-dan-hero) · [Mockup statis](#mockup-statis) · [JavaScript](#javascript)

## Dasar

Urutan muat sudah ada di `assets/template.html`: `theme.js` dan `m3e.css` di `<head>`; `shapes.js`, `icons.js`, `m3e.js` di akhir `<body>`, lalu kode proyek.

Huruf: `t-dl t-dm t-ds` (display), `t-hl t-hm t-hs` (headline), `t-tl t-tm t-ts` (title), `t-bl t-bm t-bs` (body), `t-ll t-lm t-ls` (label). Tambah `emph` untuk bobot tebal, `muted` untuk teks sekunder, `tnum` untuk angka yang sering berubah.

Ikon (`ic18 ic20 ic22 ic28 ic32 ic36 ic40` mengubah ukuran dari 24). Versi isi penuh berakhiran `-fill`. Lihat nama yang tersedia dengan `python3 scripts/build_single_html.py --list-icons`.

```html
<svg class="ic" aria-hidden="true"><use href="#i-home"/></svg>
<svg class="ic ic20" aria-hidden="true"><use href="#i-favorite-fill"/></svg>
<button type="button" class="ib sl" data-m3e-theme aria-label="Ganti tema"><svg class="ic" aria-hidden="true"><use href="#i-dark_mode"/></svg></button>
```

Class `sl` memberi lapisan hover/tekan. Pasang di semua yang bisa diklik.

## Susunan

`app` + `appnav` otomatis menjadi bar bawah di HP dan rail di layar 600px ke atas (contoh utuh di `assets/template.html`). `page` membatasi lebar isi (840px; `page wide` 1120px). `panes` menjadi dua kolom mulai 840px.

```html
<div class="panes">
  <div class="col"><h2 class="t-tm emph">Daftar</h2></div>
  <div class="col"><h2 class="t-tm emph">Detail</h2></div>
</div>
<div class="row between"><span class="t-tm">Kiri</span><button type="button" class="btn sl textbtn">Kanan</button></div>
<div class="grid">
  <div class="card fill-c">Satu</div>
  <div class="card fill-c">Dua</div>
</div>
```

Pembantu lain: `row col grid between center grow nowrap block` (lebar penuh), `e1`–`e5` (bayangan).

## Tombol

Gaya: `filled` (satu saja per layar), `tonal`, `elevated`, `outlined`, `textbtn`. Ukuran: `xs`, (tanpa class = S), `m`, `l`, `xl`. Bentuk kotak: `square`.

```html
<button type="button" class="btn sl filled">Simpan</button>
<button type="button" class="btn sl tonal"><svg class="ic ic20" aria-hidden="true"><use href="#i-edit"/></svg>Ubah</button>
<button type="button" class="btn sl outlined">Batal</button>
<button type="button" class="btn sl textbtn">Lewati</button>
<button type="button" class="btn sl filled m block">Simpan catatan</button>
<button type="button" class="btn sl elevated" disabled>Tidak aktif</button>
<button type="button" class="btn sl toggle" data-toggle aria-pressed="false">Ikuti</button>
```

Toggle punya varian `t-tonal`, `t-elev`, `t-out`.

Icon button: `ib` + `filled | tonal | outlined`, `square`. Ukuran dan lebar lewat `style="--h:56px;--w:56px"`. Wajib `aria-label`.

```html
<button type="button" class="ib sl tonal" aria-label="Bagikan"><svg class="ic" aria-hidden="true"><use href="#i-share"/></svg></button>
<button type="button" class="ib sl" data-toggle aria-pressed="false" data-icon-off="favorite" data-icon-on="favorite-fill" aria-label="Favorit"><svg class="ic" aria-hidden="true"><use href="#i-favorite"/></svg></button>
```

Button group standard (yang ditekan melebar) dan connected (pilih satu, pengganti segmented button; `block` = selebar wadah):

```html
<div class="grp">
  <button type="button" class="btn sl tonal" aria-label="Ulang"><svg class="ic ic20" aria-hidden="true"><use href="#i-replay"/></svg></button>
  <button type="button" class="btn sl filled"><svg class="ic ic20" aria-hidden="true"><use href="#i-play_arrow"/></svg>Putar</button>
</div>
<div class="conn" data-group="aria-pressed" role="group" aria-label="Rentang">
  <button type="button" class="sl" aria-pressed="true" data-value="hari">Hari</button>
  <button type="button" class="sl" aria-pressed="false" data-value="minggu">Minggu</button>
  <button type="button" class="sl" aria-pressed="false" data-value="bulan">Bulan</button>
</div>
```

Split button:

```html
<span class="menu-anchor">
  <span class="split">
    <button type="button" class="sl lead-b"><svg class="ic ic20" aria-hidden="true"><use href="#i-send"/></svg>Kirim</button>
    <button type="button" class="sl trail-b" data-menu="menu-kirim" aria-expanded="false" aria-label="Pilihan kirim"><svg class="ic ic22" aria-hidden="true"><use href="#i-keyboard_arrow_down"/></svg></button>
  </span>
  <div class="menu start" id="menu-kirim" hidden><div class="group"><button type="button" class="sl">Kirim nanti</button><button type="button" class="sl">Simpan draf</button></div></div>
</span>
```

## FAB

Hanya satu aksi terpenting per layar. `fab-fixed` menempelkannya di kanan bawah (otomatis di atas bar navigasi). Ukuran: `fab s | md | l`, `xfab md | l`.

```html
<button type="button" class="fab sl" aria-label="Tambah"><svg class="ic" aria-hidden="true"><use href="#i-add"/></svg></button>
<button type="button" class="xfab sl"><svg class="ic" aria-hidden="true"><use href="#i-edit"/></svg>Tulis</button>
```

FAB menu (2–3 item):

```html
<div class="fabmenu">
  <button type="button" class="item sl"><svg class="ic" aria-hidden="true"><use href="#i-photo_camera"/></svg>Foto</button>
  <button type="button" class="item sl"><svg class="ic" aria-hidden="true"><use href="#i-mail"/></svg>Pesan</button>
  <button type="button" class="toggle-fab sl" data-fabmenu aria-expanded="false" aria-label="Menu tambah"><svg class="ic ic20" aria-hidden="true"><use href="#i-add"/></svg></button>
</div>
```

## Navigasi

App bar: `appbar` (64). Judul besar: `appbar flex` dengan tinggi 112 (136 bersubjudul) memakai `t-hm`, atau 120 (152) memakai `t-ds`.

```html
<header class="appbar">
  <div class="bar">
    <button type="button" class="ib sl" aria-label="Kembali"><svg class="ic" aria-hidden="true"><use href="#i-arrow_back"/></svg></button>
    <div class="ttl t-tl">Catatan</div>
    <button type="button" class="ib sl" aria-label="Cari"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg></button>
  </div>
</header>
<header class="appbar flex" style="height:152px">
  <div class="bar"><div class="ttl"></div></div>
  <div class="big"><div class="t-ds emph">Catatan</div><div class="t-ll muted">12 tersimpan</div></div>
</header>
```

Tujuan utama (3–5) pakai `appnav` seperti di template. `aria-controls` menunjuk bagian yang ditampilkan. Badge ditaruh di dalam `.ind`:

```html
<span class="ind"><svg class="ic" aria-hidden="true"><use href="#i-mail"/></svg><span class="badge num" style="top:-2px;right:6px">3</span></span>
```

`navbar` (bar biasa, tidak menempel), `rail`, `rail exp` (label di samping, tombol `nav-h`), dan `drawer` (tombol `item`, angka dalam `<span class="n">`) juga memakai `data-group="aria-current"`:

```html
<div class="rail exp" data-group="aria-current">
  <button type="button" class="nav-h sl" aria-current="page"><svg class="ic" aria-hidden="true"><use href="#i-home"/></svg>Beranda</button>
  <button type="button" class="nav-h sl"><svg class="ic" aria-hidden="true"><use href="#i-settings"/></svg>Setelan</button>
</div>
```

Tabs (`primary` atau `secondary`; tambah `icons` bila berikon):

```html
<div class="tabs primary" data-group="aria-selected" role="tablist">
  <button type="button" class="sl" role="tab" aria-selected="true" aria-controls="tab-semua">Semua</button>
  <button type="button" class="sl" role="tab" aria-selected="false" aria-controls="tab-penting">Penting</button>
</div>
<div id="tab-semua" role="tabpanel">Isi semua</div>
<div id="tab-penting" role="tabpanel" hidden>Isi penting</div>
```

Search bar dan toolbar (`floating-tb`, `vibrant`, `vert`; `docked-tb`):

```html
<div class="searchbar"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg><input type="search" placeholder="Cari catatan" aria-label="Cari catatan"><span class="avatar s30">R</span></div>
<div class="floating-tb">
  <button type="button" class="ib sl" aria-label="Tebal"><svg class="ic" aria-hidden="true"><use href="#i-format_bold"/></svg></button>
  <button type="button" class="ib sl" aria-label="Miring"><svg class="ic" aria-hidden="true"><use href="#i-format_italic"/></svg></button>
</div>
```

## Menu

`menu-anchor` membungkus tombol dan menu. Menu rata kanan; `start` rata kiri; `up` membuka ke atas.

```html
<span class="menu-anchor">
  <button type="button" class="ib sl" data-menu="menu-lain" aria-expanded="false" aria-label="Lainnya"><svg class="ic" aria-hidden="true"><use href="#i-more_vert"/></svg></button>
  <div class="menu start" id="menu-lain" hidden>
    <div class="group"><button type="button" class="sl"><svg class="ic ic20" aria-hidden="true"><use href="#i-edit"/></svg>Ubah</button></div>
    <div class="group"><button type="button" class="sl"><svg class="ic ic20" aria-hidden="true"><use href="#i-delete"/></svg>Hapus</button></div>
  </div>
</span>
```

## Pilihan

Switch untuk yang langsung berlaku; checkbox untuk pilih banyak; radio untuk pilih satu.

```html
<span class="switch"><input type="checkbox" role="switch" aria-label="Pengingat" checked><span class="track"></span><span class="thumb"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg></span></span>
<label class="check"><input type="checkbox" checked>Setuju</label>
<label class="check"><input type="checkbox" data-indeterminate>Sebagian</label>
<label class="radio"><input type="radio" name="ulang" checked>Harian</label>
<label class="radio"><input type="radio" name="ulang">Mingguan</label>
```

Chip (assist, filter, input, suggestion):

```html
<button type="button" class="chip sl lead"><svg class="ic ic18 lead-ic" aria-hidden="true"><use href="#i-calendar_today"/></svg>Ke kalender</button>
<button type="button" class="chip sl" data-toggle aria-pressed="false"><svg class="ic ic18 tick" aria-hidden="true"><use href="#i-check"/></svg>Pagi</button>
<button type="button" class="chip sl trail" aria-label="Hapus Raka"><span class="avatar">R</span>Raka<svg class="ic ic18" aria-hidden="true"><use href="#i-close"/></svg></button>
<button type="button" class="chip sl">Terima kasih!</button>
```

Slider (`output for` menampilkan nilai otomatis). Setelah mengubah `value` lewat kode, panggil `M3E.refresh()`.

```html
<div class="slider"><div class="act"></div><div class="inact"></div><input type="range" id="volume" min="0" max="10" value="4" aria-label="Volume"><div class="hnd"></div></div>
<span class="t-bm muted">Nilai: <output for="volume">4</output></span>
```

## Input

Susun beberapa field di dalam `col` supaya ada jarak. `field filled-f` atau `field out-f`. `placeholder=" "` (satu spasi) wajib pada input teks supaya label bisa naik. Error: tambah `err` dan `aria-invalid="true"`, tulis cara memperbaikinya di `sup`.

```html
<div class="field out-f">
  <div class="box"><span class="wrap"><input id="judul" placeholder=" "><label for="judul">Judul</label></span></div>
  <div class="sup">Maksimal 40 huruf</div>
</div>
<div class="field filled-f err">
  <div class="box"><span class="wrap"><input id="email" type="email" placeholder=" " value="raka@" aria-invalid="true"><label for="email">Email</label></span><svg class="ic tail" aria-hidden="true"><use href="#i-error"/></svg></div>
  <div class="sup">Tulis alamat lengkap, contoh: nama@email.com</div>
</div>
```

Tanggal dan jam memakai pemilih bawaan perangkat. `select` dan `textarea` juga bisa:

```html
<div class="field out-f"><div class="box"><span class="wrap"><input id="tgl" type="date"><label for="tgl">Tanggal</label></span></div></div>
<div class="field out-f"><div class="box"><span class="wrap"><input id="jam" type="time" value="22:30"><label for="jam">Jam tidur</label></span></div></div>
<div class="field filled-f"><div class="box"><span class="wrap"><select id="jenis"><option>Kuliah</option><option>Pribadi</option></select><label for="jenis">Jenis</label></span><svg class="ic" aria-hidden="true"><use href="#i-keyboard_arrow_down"/></svg></div></div>
<div class="field out-f"><div class="box"><span class="wrap"><textarea id="isi" placeholder=" "></textarea><label for="isi">Catatan</label></span></div></div>
```

Field outlined di atas wadah berwarna selain `card`, `dialog`, atau `sheet`: set `style="--field-bg:var(--md-color-...)"` supaya latar label cocok.

Class `datepicker`, `cal`, `timepicker`, `dial` hanya gaya tampilan (untuk mockup); contoh susunannya ada di halaman design system, tanpa logika kalender.

## Wadah

Card: `fill-c`, `elev-c`, `out-c`. List: item `li`, `two` (72), `three` (88). Item yang bisa diklik pakai `<button class="li sl">`. Item list otomatis kontras dengan latar. Untuk layar bernada (latar `surfaceContainer`, isi `surface`), tambahkan `on-container` pada `app` atau bagian layar.

```html
<div class="card out-c">
  <h3 class="t-tm emph">Judul kartu</h3>
  <p class="t-bm muted">Penjelasan singkat.</p>
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn sl textbtn">Buka</button></div>
</div>
<div class="list">
  <button type="button" class="li sl two"><span class="avatar">A</span><span class="tx"><span>Baca bab 4</span><small>09.00</small></span><span class="tr">Hari ini</span></button>
  <div class="li two"><svg class="ic" aria-hidden="true"><use href="#i-notifications"/></svg><span class="tx"><span>Ingatkan saya</span><small>15 menit sebelumnya</small></span><span class="switch"><input type="checkbox" role="switch" aria-label="Ingatkan saya"><span class="track"></span><span class="thumb"></span></span></div>
</div>
<hr class="divider">
```

Carousel (tambah `scroll` supaya bisa digeser):

```html
<div class="carousel scroll"><div class="big">Pagi</div><div class="mid">Siang</div><div class="big">Malam</div></div>
```

## Dialog dan sheet

Pakai elemen `<dialog>`. `data-open="id"` membuka, `data-close` menutup. Ketuk latar menutup, kecuali ada `data-static`.

```html
<button type="button" class="btn sl tonal" data-open="dlg-hapus">Hapus</button>
<dialog class="dialog" id="dlg-hapus" aria-labelledby="dlg-hapus-judul">
  <h2 class="t-hs" id="dlg-hapus-judul">Hapus catatan?</h2>
  <p class="t-bm muted">Catatan ini hilang permanen.</p>
  <div class="actions"><button type="button" class="btn sl textbtn" data-close>Batal</button><button type="button" class="btn sl textbtn" data-close>Hapus</button></div>
</dialog>

<button type="button" class="btn sl outlined" data-open="sheet-bagikan">Bagikan</button>
<dialog class="sheet" id="sheet-bagikan" aria-label="Bagikan">
  <div class="handle"></div>
  <h2 class="t-tl">Bagikan</h2>
  <div class="list"><button type="button" class="li sl" data-close>Salin tautan</button></div>
</dialog>
```

## Umpan balik

Loading untuk tunggu singkat; progress (`data-v` 0 sampai 1) untuk proses terukur. `data-wavy="0"` rata, `data-indet="1"` tak tentu. Ubah nilainya lewat `elemen.dataset.v = 0.8`.

```html
<span class="loading-ind cont"></span>
<svg class="prog" data-v="0.6"></svg>
<svg class="prog" data-indet="1"></svg>
<svg class="prog" data-v="0.35" data-wavy="0"></svg>
<svg class="circ" data-size="48" data-v="0.65"></svg>
```

Snackbar lewat JavaScript: `M3E.snackbar('Catatan dihapus', 'Urungkan', kembalikan)`.

```html
<span class="badged"><svg class="ic" aria-hidden="true"><use href="#i-notifications"/></svg><span class="badge num">3</span></span>
<span class="tipwrap"><button type="button" class="ib sl tonal" aria-label="Favorit"><svg class="ic" aria-hidden="true"><use href="#i-favorite"/></svg></button><span class="tooltip" role="tooltip">Tambah ke favorit</span></span>
```

## Bentuk dan hero

35 bentuk lewat `data-shape`: Circle, Square, Slanted, Arch, Fan, Arrow, SemiCircle, Oval, Pill, Triangle, Diamond, ClamShell, Pentagon, Gem, Sunny, VerySunny, Cookie4Sided, Cookie6Sided, Cookie7Sided, Cookie9Sided, Cookie12Sided, Ghostish, Clover4Leaf, Clover8Leaf, Burst, SoftBurst, Boom, SoftBoom, Flower, Puffy, PuffyDiamond, PixelCircle, PixelTriangle, Bun, Heart. `M3E.morph(svg, 'Heart')` mengubah bentuk dengan pegas.

`hero-card` untuk satu momen utama (maksimal satu atau dua per produk):

```html
<div class="hero-card">
  <svg data-shape="Cookie12Sided"></svg>
  <div class="t-tm">Tidur semalam</div>
  <div class="num">7j 30m</div>
  <div class="t-bm">Sesuai target</div>
</div>
<svg data-shape="Flower" style="width:64px;height:64px;fill:var(--md-color-tertiary)"></svg>
```

Layar kosong:

```html
<div class="empty">
  <div class="art"><svg data-shape="SoftBurst"></svg><svg class="ic" aria-hidden="true"><use href="#i-inbox"/></svg></div>
  <h2 class="t-hs emph">Arsip masih kosong</h2>
  <p class="t-bm muted">Tugas yang selesai muncul di sini.</p>
  <button type="button" class="btn sl filled">Lihat tugas</button>
</div>
```

## Mockup statis

Satu layar = satu artboard, tanpa interaksi: tambahkan `inert` dan jangan pasang logika. HP: `phone` (344×740). Desktop: `desk` (1120×700). Dialog di mockup: `<div class="scrim">` berisi `<div class="dialog">`; sheet: `<div class="scrim bottom">` berisi `<div class="sheet">`.

```html
<div class="artboards">
  <div class="artboard">
    <div class="label">1 · Beranda</div>
    <div class="phone" inert>
      <div class="appbar"><div class="bar"><div class="ttl t-tl">Beranda</div></div></div>
      <div class="body"><div class="card fill-c">Isi layar</div></div>
      <button type="button" class="fab fab-pos" aria-label="Tambah"><svg class="ic" aria-hidden="true"><use href="#i-add"/></svg></button>
      <div class="navbar">
        <button type="button" class="nav-i" aria-current="page"><span class="ind"><svg class="ic"><use href="#i-home-fill"/></svg></span>Beranda</button>
        <button type="button" class="nav-i"><span class="ind"><svg class="ic"><use href="#i-person"/></svg></span>Profil</button>
      </div>
    </div>
  </div>
</div>
```

Di dalam artboard jangan pakai `app`, `appnav`, atau `fab-fixed` (itu menempel ke jendela); pakai `navbar` dan `fab-pos`.

## JavaScript

```js
M3E.snackbar('Disimpan');                        // hilang sendiri
M3E.snackbar('Dihapus', 'Urungkan', function () {});
M3E.setTheme('dark');                            // 'light' | 'dark' | 'system'
M3E.morph(document.querySelector('svg[data-shape]'), 'Heart');
M3E.refresh();                                   // setelah mengubah nilai slider dari kode
document.addEventListener('m3e:select', function (e) { console.log(e.detail.value); });
document.addEventListener('m3e:toggle', function (e) { console.log(e.detail.pressed); });
```

Elemen yang dibuat belakangan oleh kode tetap berfungsi tanpa panggilan tambahan.
