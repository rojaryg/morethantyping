import { useRef } from 'react';
import type { Settings, ThemeSetting } from '../store/progress';

interface Props {
  settings: Settings;
  onTheme: (theme: ThemeSetting) => void;
  onReset: () => void;
}

const THEMES: { id: ThemeSetting; label: string }[] = [
  { id: 'system', label: 'Ikuti sistem' },
  { id: 'light', label: 'Terang' },
  { id: 'dark', label: 'Gelap' },
];

/** Pengaturan: tema (FR-7.1) dan hapus progres (FR-5.4). */
export function SettingsScreen({ settings, onTheme, onReset }: Props) {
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
