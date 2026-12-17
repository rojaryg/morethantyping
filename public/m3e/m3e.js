/*
  Perilaku komponen Material 3 Expressive. Cukup muat sekali (setelah shapes.js dan icons.js).
  Semua diatur lewat atribut, dan tetap jalan untuk elemen yang dibuat belakangan oleh kode.

  data-m3e-theme            tombol ganti terang/gelap (pilihan disimpan di localStorage)
  data-group="aria-..."     pilih satu di antara tombol anak: aria-current | aria-pressed | aria-selected
  aria-controls="id"        (pada tombol di dalam data-group) tampilkan panel itu, sembunyikan saudaranya
  data-toggle               tombol nyala/mati (aria-pressed); data-icon-off / data-icon-on untuk ganti ikon
  data-menu="id"            buka/tutup menu
  data-fabmenu              tombol utama FAB menu
  data-open="id"            buka <dialog>;  data-close  menutup dialog tempatnya berada
  data-static               (pada <dialog>) jangan tutup saat latar diketuk
  svg[data-shape="Nama"]    diisi bentuk MaterialShapes
  input[data-indeterminate] kotak centang "sebagian"

  Acara (bisa didengarkan dengan addEventListener):
  m3e:select {value, button} · m3e:toggle {pressed} · m3e:theme {dark}
  JavaScript: M3E.snackbar(teks, labelAksi, fungsi) · M3E.setTheme('light'|'dark'|'system')
              M3E.morph(svg, 'NamaBentuk') · M3E.refresh()
*/
(function () {
'use strict';
if (window.M3E) return;

var root = document.documentElement;
var reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
var darkMQ = matchMedia('(prefers-color-scheme: dark)');
var reduced = function () { return reduceMQ.matches; };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var closest = function (e, s) { return e.target && e.target.closest ? e.target.closest(s) : null; };
var emit = function (el, name, detail) { el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail })); };
var SH = function () { return window.M3E_SHAPES || {}; };

function setIcon(el, name) {
  var use = el.querySelector('use');
  if (!use) return;
  var href = use.getAttribute('href') || '';
  use.setAttribute('href', href.replace(/#.*$/, '') + '#i-' + name);
}

/* ---------- Tema ---------- */
function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : darkMQ.matches; }
function paintTheme() {
  var dark = isDark();
  $$('[data-m3e-theme]').forEach(function (b) {
    setIcon(b, dark ? 'light_mode' : 'dark_mode');
    b.setAttribute('aria-label', dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
  });
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--md-color-surface').trim());
}
function setTheme(mode) {
  if (mode === 'system') delete root.dataset.theme; else root.dataset.theme = mode;
  try {
    if (mode === 'system') localStorage.removeItem('m3e-theme'); else localStorage.setItem('m3e-theme', mode);
  } catch (e) {}
  paintTheme();
  emit(document, 'm3e:theme', { dark: isDark() });
}
darkMQ.addEventListener('change', paintTheme);

/* ---------- Pilih satu (nav, tabs, connected group) ---------- */
function select(button) {
  var group = button.parentElement, attr = group.getAttribute('data-group');
  var items = Array.prototype.filter.call(group.children, function (c) { return c.matches('button, a'); });
  var was = attr === 'aria-current' ? button.getAttribute(attr) === 'page' : button.getAttribute(attr) === 'true';
  items.forEach(function (b) {
    var on = b === button;
    if (attr === 'aria-current') { if (on) b.setAttribute(attr, 'page'); else b.removeAttribute(attr); }
    else b.setAttribute(attr, String(on));
  });
  items.forEach(function (b) {
    var panel = b !== button && document.getElementById(b.getAttribute('aria-controls'));
    if (panel) { panel.hidden = true; panel.classList.remove('m3e-enter'); }
  });
  var target = document.getElementById(button.getAttribute('aria-controls'));
  if (target) {
    target.hidden = false;
    if (!was) { target.classList.remove('m3e-enter'); void target.offsetWidth; target.classList.add('m3e-enter'); }
  }
  if (!was) emit(button, 'm3e:select', { value: button.dataset.value || button.textContent.trim(), button: button });
}

/* ---------- Menu dan FAB menu ---------- */
function closeMenu(trigger, refocus) {
  var menu = document.getElementById(trigger.getAttribute('data-menu'));
  if (menu) menu.hidden = true;
  trigger.setAttribute('aria-expanded', 'false');
  if (refocus) trigger.focus();
}
function setFab(toggle, open) {
  var menu = toggle.closest('.fabmenu');
  if (!menu) return;
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  setIcon(toggle, open ? 'close' : (toggle.dataset.icon || 'add'));
}
function openTriggers() { return $$('[data-menu][aria-expanded="true"]'); }
function openFabs() { return $$('[data-fabmenu][aria-expanded="true"]'); }

/* ---------- Klik ---------- */
var downOutside = false;
function outside(dialog, e) {
  var r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}
document.addEventListener('pointerdown', function (e) {
  downOutside = !!(e.target.tagName === 'DIALOG' && outside(e.target, e));
});

document.addEventListener('click', function (e) {
  var t;
  // ketuk latar dialog
  if (e.target.tagName === 'DIALOG' && downOutside && outside(e.target, e) && !e.target.hasAttribute('data-static')) {
    e.target.close(); return;
  }
  // tutup menu yang terbuka kalau klik di luar atau memilih item
  openTriggers().forEach(function (trigger) {
    var menu = document.getElementById(trigger.getAttribute('data-menu'));
    if (!menu || trigger.contains(e.target)) return;
    var item = menu.contains(e.target) && closest(e, 'button, a');
    if (!menu.contains(e.target) || (item && item.getAttribute('role') !== 'menuitemcheckbox')) closeMenu(trigger);
  });
  openFabs().forEach(function (toggle) {
    var menu = toggle.closest('.fabmenu');
    if (toggle.contains(e.target)) return;
    if (!menu.contains(e.target) || closest(e, '.item')) setFab(toggle, false);
  });

  if ((t = closest(e, '[data-menu]'))) {
    var menu = document.getElementById(t.getAttribute('data-menu'));
    if (menu) {
      menu.hidden = !menu.hidden;
      t.setAttribute('aria-expanded', String(!menu.hidden));
    }
  }
  if ((t = closest(e, '[data-fabmenu]'))) setFab(t, !t.closest('.fabmenu').classList.contains('open'));
  if (closest(e, '[data-m3e-theme]')) setTheme(isDark() ? 'light' : 'dark');
  if ((t = closest(e, '[data-toggle]')) && !t.disabled) {
    var on = t.getAttribute('aria-pressed') !== 'true';
    t.setAttribute('aria-pressed', String(on));
    var icon = on ? t.dataset.iconOn : t.dataset.iconOff;
    if (icon) setIcon(t, icon);
    emit(t, 'm3e:toggle', { pressed: on });
  }
  if ((t = closest(e, '[data-group] > button, [data-group] > a')) && !t.disabled) select(t);
  if ((t = closest(e, '[data-open]'))) {
    var d = document.getElementById(t.getAttribute('data-open'));
    if (d && !d.open) d.showModal();
  }
  if ((t = closest(e, '[data-close]'))) {
    var dlg = t.closest('dialog');
    if (dlg) dlg.close();
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  openTriggers().forEach(function (t) { closeMenu(t, true); });
  openFabs().forEach(function (t) { setFab(t, false); t.focus(); });
});

/* ---------- Standard button group: yang ditekan melebar 15% ---------- */
var pressed = null;
function resetGroup(group) { $$(':scope > button', group).forEach(function (b) { b.style.width = ''; }); }
function press(button) {
  var group = button.parentElement;
  var items = $$(':scope > button', group);
  var i = items.indexOf(button);
  resetGroup(group);
  var w = items.map(function (x) { return x.offsetWidth; });
  items.forEach(function (x, j) { x.style.width = w[j] + 'px'; });
  void group.offsetWidth;
  var grow = w[i] * 0.15;
  var near = [i - 1, i + 1].filter(function (j) { return items[j]; });
  if (!near.length) return;
  button.style.width = (w[i] + grow) + 'px';
  near.forEach(function (j) { items[j].style.width = (w[j] - grow / near.length) + 'px'; });
  pressed = group;
}
function release() {
  if (!pressed) return;
  var group = pressed; pressed = null;
  setTimeout(function () { if (pressed !== group) resetGroup(group); }, 180);
}
document.addEventListener('pointerdown', function (e) { var b = closest(e, '.grp > button'); if (b) press(b); });
document.addEventListener('keydown', function (e) {
  var b = closest(e, '.grp > button');
  if (b && !e.repeat && (e.key === ' ' || e.key === 'Enter')) press(b);
});
['pointerup', 'pointercancel', 'keyup'].forEach(function (n) { document.addEventListener(n, release); });

/* ---------- Slider ---------- */
function paintSlider(input) {
  var min = Number(input.min || 0), max = Number(input.max || 100);
  var pct = max > min ? (Number(input.value) - min) / (max - min) * 100 : 0;
  input.parentElement.style.setProperty('--v', pct + '%');
  if (input.id) $$('output[for="' + input.id + '"]').forEach(function (o) { o.textContent = input.value; });
}
document.addEventListener('input', function (e) { if (e.target.matches('.slider input')) paintSlider(e.target); });
document.addEventListener('reset', function () { setTimeout(refresh); });

/* ---------- Bentuk ---------- */
function fillShapes() {
  $$('svg[data-shape]').forEach(function (svg) {
    var name = svg.getAttribute('data-shape');
    if (svg.getAttribute('data-shape-done') === name) return;
    var shape = SH()[name];
    if (!shape) return;
    var path = svg.querySelector('path');
    if (!path) { path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); svg.appendChild(path); }
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', shape.d);
    svg.setAttribute('data-shape-done', name);
    svg._m3eRadii = shape.r;
  });
}
function radialPath(r) {
  var n = r.length, d = '';
  for (var i = 0; i < n; i++) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / n;
    d += (i ? 'L' : 'M') + (50 + r[i] * Math.cos(a)).toFixed(2) + ' ' + (50 + r[i] * Math.sin(a)).toFixed(2);
  }
  return d + 'Z';
}
function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
function spring(damping, stiffness, onValue, onDone) {
  var x = 0, v = 0, last = performance.now(), raf = 0, c = 2 * damping * Math.sqrt(stiffness);
  function step(now) {
    var dt = Math.max(0, Math.min((now - last) / 1000, 0.048)); last = now;
    while (dt > 0) {
      var h = Math.min(dt, 0.002);
      v += (stiffness * (1 - x) - c * v) * h;
      x += v * h; dt -= h;
    }
    if (Math.abs(1 - x) < 0.001 && Math.abs(v) < 0.02) { onValue(1); if (onDone) onDone(); return; }
    onValue(x);
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  return function () { cancelAnimationFrame(raf); };
}
function morph(svg, name) {
  var to = SH()[name];
  if (!svg || !to) return;
  fillShapes();
  var path = svg.querySelector('path'), from = (svg._m3eRadii || to.r).slice();
  if (svg._m3eStop) svg._m3eStop();
  var done = function () { svg._m3eRadii = to.r; path.setAttribute('d', to.d); };
  svg.setAttribute('data-shape', name);
  svg.setAttribute('data-shape-done', name);
  if (reduced()) { done(); return; }
  svg._m3eStop = spring(0.6, 200, function (t) {
    svg._m3eRadii = mix(from, to.r, t);
    path.setAttribute('d', radialPath(svg._m3eRadii));
  }, done);
}

/* ---------- Loading indicator: 7 bentuk, 650ms, putaran 4666ms ---------- */
var SEQ = ['SoftBurst', 'Cookie9Sided', 'Pentagon', 'Pill', 'Sunny', 'Cookie4Sided', 'Oval'];
var NS = 'http://www.w3.org/2000/svg';
var loaders = document.getElementsByClassName('loading-ind');
var linears = document.getElementsByClassName('prog');
var circles = document.getElementsByClassName('circ');
function springAt(t, z, k) {
  var w = Math.sqrt(k), wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
}
function node(parent, tag, cls) {
  var found = parent.querySelector(cls ? tag + '.' + cls.split(' ')[0] : tag);
  if (found) return found;
  var el = document.createElementNS(NS, tag);
  if (cls) el.setAttribute('class', cls);
  parent.appendChild(el);
  return el;
}
function loaderPath(el) {
  var svg = el.querySelector('svg');
  if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('aria-hidden', 'true'); el.appendChild(svg); }
  return node(svg, 'path');
}
function wave(x0, x1, y, amp, len, phase) {
  if (x1 <= x0) return '';
  var d = '';
  for (var x = x0; ; x += 2) {
    var xx = Math.min(x, x1);
    d += (d ? 'L' : 'M') + xx.toFixed(1) + ' ' + (y + amp * Math.sin((xx / len) * 2 * Math.PI - phase)).toFixed(2);
    if (xx >= x1) break;
  }
  return d;
}
function set(el, name, value) { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); }
function still(el, now) { return (reduced() || el.closest('[inert]')) ? 0 : now; }
function aria(svg, indet) {
  set(svg, 'role', 'progressbar');
  if (!svg.hasAttribute('aria-label') && !svg.hasAttribute('aria-labelledby')) svg.setAttribute('aria-label', 'Progres');
  if (!indet) { set(svg, 'aria-valuemin', 0); set(svg, 'aria-valuemax', 100); set(svg, 'aria-valuenow', Math.round(Number(svg.dataset.v || 0) * 100)); }
}
function drawLinear(svg, time) {
  var W = svg.getBoundingClientRect().width ? svg.clientWidth || svg.getBoundingClientRect().width : 0;
  if (!W) return;
  var now = still(svg, time);
  var wavy = svg.dataset.wavy !== '0', indet = svg.dataset.indet === '1';
  var amp = wavy ? 3 : 0, len = indet ? 20 : 40, phase = (now / 1000) * 2 * Math.PI;
  var tk2 = node(svg, 'path', 'tk2 tk'), tk = node(svg, 'path', 'rest tk'), a = node(svg, 'path', 'a');
  set(svg, 'viewBox', '0 0 ' + W + ' 12');
  set(svg, 'height', 12);
  aria(svg, indet);
  if (indet) {
    var u = now ? (now % 1800) / 1800 : 0.45;
    var head = -0.35 * W + u * 1.7 * W, x0 = Math.max(2, head), x1 = Math.min(W - 2, head + 0.4 * W);
    a.setAttribute('d', wave(x0, x1, 6, amp, len, phase));
    tk.setAttribute('d', x1 + 8 < W - 2 ? 'M' + (Math.max(x1, 0) + 8) + ' 6H' + (W - 2) : '');
    tk2.setAttribute('d', x0 - 8 > 2 ? 'M2 6H' + Math.min(x0 - 8, W - 2) : '');
  } else {
    var v = Math.max(0, Math.min(1, Number(svg.dataset.v || 0)));
    var end = 2 + (W - 4) * v;
    tk2.setAttribute('d', '');
    a.setAttribute('d', v > 0 ? wave(2, end, 6, amp, len, phase) : '');
    var from = v > 0 ? end + 8 : 2;
    tk.setAttribute('d', from < W - 2 ? 'M' + from + ' 6H' + (W - 2) : '');
    var dot = node(svg, 'circle', 'stop');
    set(dot, 'cx', W - 2); set(dot, 'cy', 6); set(dot, 'r', 2);
  }
}
function drawCircle(svg, time) {
  var now = still(svg, time);
  var S = Number(svg.dataset.size || 40), amp = Number(svg.dataset.amp || 1.6);
  var v = Math.max(0, Math.min(1, Number(svg.dataset.v || 0)));
  var R = (S - 4) / 2 - amp, c = S / 2;
  var waves = Math.max(3, Math.round(2 * Math.PI * R / 15)), phase = (now / 1000) * 2 * Math.PI;
  var pt = function (t, r) { return (c + r * Math.cos(t - Math.PI / 2)).toFixed(2) + ' ' + (c + r * Math.sin(t - Math.PI / 2)).toFixed(2); };
  set(svg, 'width', S); set(svg, 'height', S);
  aria(svg, false);
  var tk = node(svg, 'path', 'tk'), a = node(svg, 'path', 'a');
  var end = v * 2 * Math.PI, gap = 8 / R, d = '', k = '', i, t;
  if (v > 0) for (i = 0; i <= 120; i++) { t = end * i / 120; d += (i ? 'L' : 'M') + pt(t, R + amp * Math.sin(t * waves - phase)); }
  a.setAttribute('d', d);
  var from = v > 0 ? end + gap : 0, to = v > 0 ? 2 * Math.PI - gap : 2 * Math.PI;
  if (to > from) for (i = 0; i <= 60; i++) k += (i ? 'L' : 'M') + pt(from + (to - from) * i / 60, R);
  tk.setAttribute('d', k);
}
function drawLoader(el, now) {
  if (!el.getClientRects().length) return;
  var path = loaderPath(el);
  if (!el.hasAttribute('role')) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Memuat'); }
  var shapes = SH();
  if (!shapes.SoftBurst) return;
  if (!still(el, now)) { set(path, 'd', shapes.SoftBurst.d); path.removeAttribute('transform'); return; }
  var n = Math.floor(now / 650), t = (now % 650) / 1000;
  path.setAttribute('d', radialPath(mix(shapes[SEQ[n % 7]].r, shapes[SEQ[(n + 1) % 7]].r, springAt(t, 0.6, 200))));
  path.setAttribute('transform', 'rotate(' + ((now % 4666) / 4666 * 360).toFixed(1) + ' 50 50)');
}
function frame(now) {
  var i;
  for (i = 0; i < loaders.length; i++) drawLoader(loaders[i], now);
  for (i = 0; i < linears.length; i++) drawLinear(linears[i], now);
  for (i = 0; i < circles.length; i++) drawCircle(circles[i], now);
  // hemat baterai: pelankan kalau tidak ada yang perlu digambar
  if (loaders.length || linears.length || circles.length) requestAnimationFrame(frame);
  else setTimeout(function () { requestAnimationFrame(frame); }, 300);
}

/* ---------- Snackbar ---------- */
var host = null, timer = 0;
function makeHost() {
  if (host) return host;
  host = document.createElement('div');
  host.className = 'snackbar-host';
  host.setAttribute('role', 'status');
  host.setAttribute('aria-live', 'polite');
  document.body.appendChild(host);
  return host;
}
function snackbar(text, actionLabel, onAction, ms) {
  makeHost();
  clearTimeout(timer);
  host.textContent = '';
  var bar = document.createElement('div');
  bar.className = 'snackbar';
  var span = document.createElement('span');
  span.textContent = text;
  bar.appendChild(span);
  var close = function () { clearTimeout(timer); bar.remove(); };
  var wait = ms || (actionLabel ? 10000 : 4000);
  var start = function () { clearTimeout(timer); timer = setTimeout(close, wait); };
  if (actionLabel) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn sl textbtn';
    b.textContent = actionLabel;
    b.addEventListener('click', function () { close(); if (onAction) onAction(); });
    bar.appendChild(b);
  }
  bar.addEventListener('pointerenter', function () { clearTimeout(timer); });
  bar.addEventListener('pointerleave', start);
  bar.addEventListener('focusin', function () { clearTimeout(timer); });
  bar.addEventListener('focusout', start);
  host.appendChild(bar);
  start();
  return close;
}

/* ---------- Mulai ---------- */
function refresh() {
  fillShapes();
  $$('.slider input').forEach(paintSlider);
  $$('input[data-indeterminate]').forEach(function (c) { c.indeterminate = true; c.removeAttribute('data-indeterminate'); });
  paintTheme();
}
function start() {
  makeHost();
  refresh();
  var queued = false;
  new MutationObserver(function (list) {
    var added = list.some(function (m) {
      return Array.prototype.some.call(m.addedNodes, function (n) {
        return n.nodeType === 1 && (n.matches('svg[data-shape], .slider, input[data-indeterminate], [data-m3e-theme]') ||
          n.querySelector('svg[data-shape], .slider, input[data-indeterminate], [data-m3e-theme]'));
      });
    });
    if (added && !queued) { queued = true; requestAnimationFrame(function () { queued = false; refresh(); }); }
  }).observe(document.body, { childList: true, subtree: true });
  requestAnimationFrame(frame);
}

window.M3E = { isDark: isDark, setTheme: setTheme, snackbar: snackbar, morph: morph, refresh: refresh };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
