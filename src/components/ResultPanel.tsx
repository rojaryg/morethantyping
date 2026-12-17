import type { Result } from '../engine/types';
import { formatAccuracy, formatConsistency, formatWpm } from '../format';
import { charLabel, fingerName, keyByCode, locate } from '../keyboard/usLayout';

interface Props {
  result: Result;
  /** Keterangan kecil di kartu akurasi, misalnya syarat lulus. */
  accuracyNote?: string;
}

/** Hasil sesi: WPM, raw WPM, akurasi, konsistensi, dan tombol yang salah (FR-4.1). */
export function ResultPanel({ result, accuracyNote }: Props) {
  return (
    <div className="col result">
      <div className="result-grid">
        <div className="hero-card">
          <svg data-shape="Cookie12Sided"></svg>
          <div className="t-tm">Kecepatan</div>
          <div className="num">{formatWpm(result.wpm)}</div>
          <div className="t-tl">WPM</div>
        </div>
        <div className="card fill-c">
          <div className="t-tm">Akurasi</div>
          <div className="t-dm emph tnum">{formatAccuracy(result.accuracy)}%</div>
          <div className="t-bs muted">
            {accuracyNote ?? `${result.correctPresses} dari ${result.presses} tekanan benar`}
          </div>
        </div>
        <div className="card fill-c">
          <div className="t-tm">Konsistensi</div>
          <div className="t-dm emph tnum">{formatConsistency(result.consistency)}</div>
          <div className="t-bs muted">
            {result.consistency === null ? 'Perlu minimal 2 detik. ' : 'Dari 100. '}
            Raw WPM {formatWpm(result.rawWpm)}
          </div>
        </div>
      </div>

      <h2 className="t-tm emph">Tombol yang salah</h2>
      {result.wrongKeys.length === 0 ? (
        <p className="t-bm muted">
          {result.correctPresses === result.presses
            ? 'Tidak ada tombol yang salah di sesi ini.'
            : 'Kesalahan di sesi ini berupa huruf berlebih, jadi tidak ada tombol tertentu yang dicatat.'}
        </p>
      ) : (
        <div className="list wrong-keys">
          {result.wrongKeys.map((k) => {
            const loc = locate(k.key);
            const finger = loc ? keyByCode(loc.code)?.finger : undefined;
            return (
              <div className="li" key={k.key}>
                <span className="keycap" data-finger={finger} aria-hidden="true">{charLabel(k.key)}</span>
                <span className="tx">
                  <span>{loc ? fingerName(loc.code) : `Tombol ${charLabel(k.key)}`}</span>
                  <small className="visually-hidden">Tombol {charLabel(k.key)}</small>
                </span>
                <span className="tr">{k.count} kali salah</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
