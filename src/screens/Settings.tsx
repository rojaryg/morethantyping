import type { Settings, ThemeSetting } from '../store/progress';

interface Props {
  settings: Settings;
  onTheme: (theme: ThemeSetting) => void;
}

const THEMES: { id: ThemeSetting; label: string }[] = [
  { id: 'system', label: 'Ikuti sistem' },
  { id: 'light', label: 'Terang' },
  { id: 'dark', label: 'Gelap' },
];

/** Pengaturan. Tahap ini baru berisi tema (FR-7.1). */
export function SettingsScreen({ settings, onTheme }: Props) {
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
      </section>
    </main>
  );
}
