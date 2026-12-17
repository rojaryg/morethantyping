import { LineChart } from '../components/LineChart';
import { formatAccuracy, formatWpm } from '../format';
import { charLabel, fingerName, keyByCode, locate } from '../keyboard/usLayout';
import type { Progress } from '../store/progress';
import { CHART_SESSIONS, RECENT_SESSIONS, learnedKeys, problemKeys, recentSessions } from '../store/stats';

interface Props {
  progress: Progress;
  onStartFirst: () => void;
  onPractice: (key: string) => void;
}

/** Tombol yang bisa dibuatkan latihan: huruf, titik, koma, titik koma, spasi, dan Enter. */
const PRACTICABLE = /^[a-z .,;\n]$/;

function niceMax(v: number): number {
  const step = v <= 40 ? 10 : v <= 100 ? 20 : 50;
  return Math.max(step * 2, Math.ceil(v / step) * step);
}

/** Layar Progres: grafik WPM dan akurasi, serta tombol yang paling sering salah (FR-5.2, FR-5.3). */
export function ProgressScreen({ progress, onStartFirst, onPractice }: Props) {
  const sessions = recentSessions(progress);
  if (sessions.length === 0) {
    return (
      <main className="page">
        <h1 className="t-hm emph">Progres</h1>
        <div className="empty">
          <div className="art">
            <svg data-shape="SoftBurst"></svg>
            <svg className="ic" aria-hidden="true"><use href="#i-bar_chart" /></svg>
          </div>
          <h2 className="t-hs emph">Belum ada progres</h2>
          <p className="t-bm muted">Selesaikan satu pelajaran, lalu kecepatan, akurasi, dan tombol yang sering salah muncul di sini.</p>
          <button type="button" className="btn sl filled" autoFocus onClick={onStartFirst}>Mulai pelajaran pertama</button>
        </div>
      </main>
    );
  }

  const dates = sessions.map((s) => s.date);
  const wpm = sessions.map((s) => s.wpm);
  const acc = sessions.map((s) => s.accuracy);
  const last = sessions[sessions.length - 1];
  const wpmMax = niceMax(Math.max(...wpm));
  const accLo = Math.floor(Math.min(...acc, 90) / 10) * 10;
  const learned = learnedKeys(progress);
  const problems = problemKeys(progress.sessions);
  const used = Math.min(progress.sessions.length, RECENT_SESSIONS);

  return (
    <main className="page wide">
      <h1 className="t-hm emph">Progres</h1>
      <div className="panes">
        <div className="col">
          <section className="card fill-c col" aria-labelledby="chart-wpm">
            <div className="row between">
              <h2 className="t-tm emph" id="chart-wpm">Kecepatan</h2>
              <span className="t-bm muted">Terakhir {formatWpm(last.wpm)} WPM, terbaik {formatWpm(Math.max(...wpm))}</span>
            </div>
            <LineChart
              values={wpm}
              dates={dates}
              domain={[0, wpmMax]}
              ticks={[0, wpmMax / 2, wpmMax]}
              format={formatWpm}
              unit="WPM"
              color="var(--md-color-primary)"
              label={`Grafik kecepatan ${sessions.length} sesi terakhir. Terakhir ${formatWpm(last.wpm)} WPM.`}
            />
          </section>
          <section className="card fill-c col" aria-labelledby="chart-acc">
            <div className="row between">
              <h2 className="t-tm emph" id="chart-acc">Akurasi</h2>
              <span className="t-bm muted">Terakhir {formatAccuracy(last.accuracy)}%</span>
            </div>
            <LineChart
              values={acc}
              dates={dates}
              domain={[accLo, 100]}
              ticks={accLo === 90 ? [90, 95, 100] : [accLo, (accLo + 100) / 2, 100]}
              format={(v) => `${formatAccuracy(v).replace(',0', '')}%`}
              unit=""
              color="var(--md-color-tertiary)"
              threshold={{ value: 90, label: 'Syarat lulus 90%' }}
              label={`Grafik akurasi ${sessions.length} sesi terakhir. Terakhir ${formatAccuracy(last.accuracy)} persen.`}
            />
          </section>
          <p className="t-bs muted chart-note">
            Grafik menampilkan sampai {CHART_SESSIONS} sesi terakhir, dari yang terlama di kiri. Garis putus-putus di grafik
            akurasi menandai syarat lulus 90%.
          </p>
        </div>

        <section className="card out-c col" aria-labelledby="problem-keys">
          <h2 className="t-tm emph" id="problem-keys">Tombol yang sering salah</h2>
          <p className="t-bm muted">Dihitung dari {used} sesi terakhir.</p>
          {problems.length === 0 ? (
            <p className="t-bm">Tidak ada tombol yang salah di sesi terakhir.</p>
          ) : (
            <div className="list">
              {problems.map((k) => {
                const loc = locate(k.key);
                const finger = loc ? keyByCode(loc.code)?.finger : undefined;
                const name = charLabel(k.key);
                return (
                  <div className="li two" key={k.key}>
                    <span className="keycap" data-finger={finger} aria-hidden="true">{name}</span>
                    <span className="tx">
                      <span>{loc ? fingerName(loc.code) : `Tombol ${name}`}</span>
                      <small>{k.count} kali salah</small>
                    </span>
                    {PRACTICABLE.test(k.key) && learned.has(k.key) && (
                      <button
                        type="button"
                        className="btn sl tonal"
                        aria-label={`Latih tombol ${name}`}
                        onClick={() => onPractice(k.key)}
                      >
                        Latih tombol ini
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
