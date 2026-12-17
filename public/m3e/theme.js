/* Muat di <head> sebelum halaman tampil, supaya tema pilihan tidak "berkedip". */
try {
  var t = localStorage.getItem('m3e-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) {}
