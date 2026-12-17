#!/usr/bin/env python3
"""Gabungkan halaman HTML + CSS + JS + font + ikon menjadi satu file yang jalan tanpa internet.

Pakai:  python3 build_single_html.py sumber.html -o hasil.html
Di sumber.html cukup tulis nama file asset, misalnya <link rel="stylesheet" href="m3e.css">
dan <script src="m3e.js"></script>. File dicari di folder sumber.html dulu, lalu di assets/ skill.

Hanya ikon yang dipakai (ditulis #i-nama) yang ikut. Kalau nama ikon disusun oleh JavaScript,
tambahkan --icons nama1,nama2 atau --all-icons.
"""
import argparse
import base64
import json
import mimetypes
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
ALWAYS = {"light_mode", "dark_mode", "add", "close"}


def is_local(url):
    return not re.match(r"^(?:[a-z][a-z0-9+.\-]*:|//|#)", url, re.I)


def find(name, folder):
    clean = name.split("?")[0].split("#")[0]
    for candidate in (folder / clean, ASSETS / clean, ASSETS / Path(clean).name):
        if candidate.is_file():
            return candidate
    sys.exit(f"File tidak ditemukan: {name} (dicari di {folder} dan {ASSETS})")


def data_uri(path):
    mime = "font/woff2" if path.suffix == ".woff2" else mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


def inline_css(path):
    css = path.read_text(encoding="utf-8")

    def swap(m):
        url = m.group(2)
        return f"url({data_uri(find(url, path.parent))})" if is_local(url) else m.group(0)

    css = re.sub(r"url\((['\"]?)([^)'\"]+)\1\)", swap, css)
    if "font-family:'Figtree'" in css:
        license_text = (ASSETS / "fonts" / "OFL.txt").read_text(encoding="utf-8").replace("*/", "* /")
        css = "/*\nFONT FIGTREE\n" + license_text + "\n*/\n" + css
    return css.replace("</style", "<\\/style")


def attr(tag, name):
    m = re.search(r"\s" + name + r"\s*=\s*(\"([^\"]*)\"|'([^']*)'|([^\s>]+))", tag, re.I)
    return next((g for g in m.groups()[1:] if g is not None), None) if m else None


def icon_script(path, names, extra_dir):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"window\.M3E_ICONS = (\{.*?\});\n", text, re.S)
    if not m:
        sys.exit("icons.js tidak dikenali")
    icons = json.loads(m.group(1))
    if names is None:
        chosen = icons
    else:
        chosen, missing = {}, []
        for n in sorted(names):
            if n in icons:
                chosen[n] = icons[n]
                continue
            extra = Path(extra_dir) / f"{n}.svg" if extra_dir else None
            d = re.findall(r'<path d="([MmLlHhVvCcSsQqTtAaZz0-9 .,\-]+)"', extra.read_text()) if extra and extra.is_file() else []
            if d:
                chosen[n] = " ".join(d)
            else:
                missing.append(n)
        if missing:
            sys.exit("Ikon tidak ada di icons.js: " + ", ".join(missing) +
                     "\nPakai nama lain (daftar: python3 build_single_html.py --list-icons), atau unduh paket npm "
                     "@material-symbols/svg-400 lalu beri --icons-dir <paket>/rounded")
    return text[:m.start(1)] + json.dumps(chosen, separators=(",", ":")) + text[m.end(1):]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source", nargs="?", help="file HTML sumber")
    ap.add_argument("-o", "--output", help="file HTML hasil")
    ap.add_argument("--icons", default="", help="ikon tambahan, pisahkan dengan koma")
    ap.add_argument("--all-icons", action="store_true", help="sertakan semua ikon")
    ap.add_argument("--icons-dir", help="folder SVG untuk ikon yang tidak ada di icons.js")
    ap.add_argument("--list-icons", action="store_true", help="tampilkan nama ikon yang tersedia")
    a = ap.parse_args()

    if a.list_icons:
        text = (ASSETS / "icons.js").read_text(encoding="utf-8")
        print(" ".join(json.loads(re.search(r"window\.M3E_ICONS = (\{.*?\});\n", text, re.S).group(1))))
        return
    if not a.source or not a.output:
        ap.error("butuh file sumber dan -o file hasil")
    src = Path(a.source).resolve()
    out = Path(a.output).resolve()
    if src == out:
        sys.exit("File hasil harus berbeda dari file sumber")
    page = src.read_text(encoding="utf-8")
    folder = src.parent

    scripts, deferred, icon_slots = [], [], []

    def do_link(m):
        tag = m.group(0)
        href = attr(tag, "href")
        if (attr(tag, "rel") or "").lower() != "stylesheet" or not href or not is_local(href):
            return tag
        return f"<style>\n{inline_css(find(href, folder))}\n</style>"

    def do_script(m):
        tag, url = m.group(1), attr(m.group(1), "src")
        if not url or not is_local(url):
            return m.group(0)
        path = find(url, folder)
        kind = ' type="module"' if (attr(tag, "type") or "") == "module" else ""
        if path.name == "icons.js":
            icon_slots.append(path)
            return f"<!--M3E-ICONS-->"
        code = path.read_text(encoding="utf-8")
        if path.name not in ("m3e.js", "shapes.js", "theme.js"):
            scripts.append(code)
        block = f"<script{kind}>\n{code.replace('</script', '<' + chr(92) + '/script')}\n</script>"
        if re.search(r"\sdefer\b", tag, re.I) and not kind:
            deferred.append(block)
            return ""
        return block

    page = re.sub(r"<link\b[^>]*>", do_link, page, flags=re.I)
    page = re.sub(r"(<script\b[^>]*>)\s*</script>", do_script, page, flags=re.I)

    def do_img(m):
        url = m.group(2)
        return m.group(1) + (data_uri(find(url, folder)) if is_local(url) else url) + m.group(3)

    page = re.sub(r"(<img\b[^>]*?\ssrc=\")([^\"]+)(\")", do_img, page, flags=re.I)

    if "data-m3e-theme" in page and "localStorage.getItem('m3e-theme')" not in page:
        page = re.sub(r"(<head\b[^>]*>)", lambda m: m.group(1) + "\n<script>\n" +
                      (ASSETS / "theme.js").read_text(encoding="utf-8") + "</script>", page, count=1, flags=re.I)

    if deferred:
        i = page.lower().rfind("</body>")
        i = len(page) if i < 0 else i
        page = page[:i] + "\n".join(deferred) + "\n" + page[i:]

    if icon_slots:
        # cari nama ikon di HTML sumber dan di JavaScript milik proyek (bukan di pustaka)
        haystack = src.read_text(encoding="utf-8") + "\n".join(scripts)
        names = set(ALWAYS)
        names |= set(re.findall(r"#i-([a-z0-9_]+(?:-fill)?)", haystack))
        names |= set(re.findall(r"data-icon(?:-on|-off)?=[\"']([a-z0-9_]+(?:-fill)?)", haystack))
        names |= {n.strip() for n in a.icons.split(",") if n.strip()}
        if re.search(r"#i-(?:[\"'`]\s*\+|\$\{)", haystack) and not a.all_icons:
            print("PERINGATAN: ada nama ikon yang disusun oleh kode. Tambahkan --icons ... atau --all-icons.", file=sys.stderr)
        code = icon_script(icon_slots[0], None if a.all_icons else names, a.icons_dir)
        page = page.replace("<!--M3E-ICONS-->", f"<script>\n{code}\n</script>", 1).replace("<!--M3E-ICONS-->", "")

    external = sorted(set(re.findall(r"(?:<(?:script|img|source|iframe)\b[^>]*?\ssrc|<link\b[^>]*?\shref)=[\"'](https?://[^\"']+)", page, re.I)))
    if external:
        print("PERINGATAN: masih memuat dari internet:", *external, sep="\n  ", file=sys.stderr)

    out.write_text(page, encoding="utf-8")
    print(f"OK: {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
