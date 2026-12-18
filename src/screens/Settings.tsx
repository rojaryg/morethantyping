import { useRef } from 'react';
import type { Settings, ThemeSetting } from '../store/progress';

interface Props {
  settings: Settings;
  onTheme: (theme: ThemeSetting) => void;
  onSetting: (patch: Partial<Settings>) => void;
  onReset: () => void;
}

const THEMES: { id: ThemeSetting; label: string }[] = [
  { id: 'system', label: 'Ikuti sistem' },
  { id: 'light', label: 'Terang' },
  { id: 'dark', label: 'Gelap' },
];

export const FONT_MIN = 20;
export const FONT_MAX = 48;

function Toggle({ id, title, desc, checked, onChange }: { id: string; title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="li two">
      <span className="tx">
        <span id={`${id}-t`}>{title}</span>
        <small id={`${id}-d`}>{desc}</small>
      </span>
      <span className="switch">
        <input
          type="checkbox"
          role="switch"
          id={id}
          aria-labelledby={`${id}-t`}
          aria-describedby={`${id}-d`}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="track"></span>
        <span className="thumb"><svg className="ic" aria-hidden="true"><use href="#i-check" /></svg></span>
      </span>
    </div>
  );
}

/** Pengaturan: tema (FR-7.1), suara, ukuran huruf, keyboard (FR-7.3 sampai 7.5), dan hapus progres (FR-5.4). */
export function SettingsScreen({ settings, onTheme, onSetting, onReset }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <main className="page">
      <h1 className="t-hm emph">Pengaturan</h1>
      <section className="card fill-c col" aria-labelledby="set-theme">
        <h2 className="t-tm emph" id="set-theme">Tema</h2>
        <div className="conn" role="group" aria-labelledby="set-theme">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className="sl"
              aria-pressed={settings.theme === t.id}
              onClick={() => onTheme(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>
      <section className="card fill-c col" aria-labelledby="set-typing">
        <h2 className="t-tm emph" id="set-typing">Mengetik</h2>
        <div className="list">
          <Toggle
            id="set-sound"
            title="Suara ketik"
            desc="Bunyi pendek tiap tombol, lebih rendah saat salah."
            checked={settings.sound}
            onChange={(sound) => onSetting({ sound })}
          />
          <Toggle
            id="set-keyboard"
            title="Tampilkan keyboard di layar"
            desc="Keyboard berwarna di layar pelajaran. Tes cepat tidak memakainya."
            checked={settings.showKeyboard}
            onChange={(showKeyboard) => onSetting({ showKeyboard })}
          />
        </div>
        <div className="col font-setting">
          <div className="row between">
            <label className="t-bl" htmlFor="set-size">Ukuran huruf teks latihan</label>
            <span className="t-bm muted">{settings.fontSize} piksel</span>
          </div>
          <div className="slider">
            <div className="act"></div>
            <div className="inact"></div>
            <input
              type="range"
              id="set-size"
              min={FONT_MIN}
              max={FONT_MAX}
              step={2}
              value={settings.fontSize}
              onChange={(e) => onSetting({ fontSize: Number(e.target.value) })}
            />
            <div className="hnd"></div>
          </div>
          <p className="size-preview" aria-hidden="true">the quick brown fox</p>
        </div>
      </section>
      <section className="card out-c col">
        <h2 className="t-tm emph">Penyimpanan</h2>
        <p className="t-bm muted">
          Progres dan pengaturan disimpan di browser ini saja, tanpa akun dan tanpa server. Jika data browser
          dibersihkan, progres ikut hilang.
        </p>
        <div className="row">
          <button type="button" className="btn sl outlined" onClick={() => dialogRef.current?.showModal()}>
            <svg className="ic ic20" aria-hidden="true"><use href="#i-delete" /></svg>
            Hapus progres
          </button>
        </div>
      </section>
      <dialog ref={dialogRef} className="dialog" aria-labelledby="reset-title">
        <h2 className="t-hs" id="reset-title">Hapus semua progres?</h2>
        <p className="t-bm muted">
          Status pelajaran, riwayat sesi, dan pengaturan dihapus dari browser ini. Tindakan ini tidak bisa dibatalkan.
        </p>
        <div className="actions">
          <button type="button" className="btn sl textbtn" autoFocus onClick={() => dialogRef.current?.close()}>Batal</button>
          <button
            type="button"
            className="btn sl textbtn"
            onClick={() => {
              dialogRef.current?.close();
              onReset();
            }}
          >
            Hapus semua
          </button>
        </div>
      </dialog>
    </main>
  );
}
