import type { Result } from '../engine/types';
import { formatAccuracy, formatConsistency, formatWpm } from '../format';

function keyLabel(key: string): string {
  return key === ' ' ? 'Spasi' : key.toUpperCase();
}

/** Hasil sesi: WPM, raw WPM, akurasi, konsistensi, dan tombol yang salah (FR-4.1). */
export function ResultPanel({ result }: { result: Result }) {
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
          <div className="t-bs muted">{result.correctPresses} dari {result.presses} tekanan benar</div>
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
        <div className="list">
          {result.wrongKeys.map((k) => (
            <div className="li" key={k.key}>
              <span className="keycap" aria-hidden="true">{keyLabel(k.key)}</span>
              <span className="tx"><span>Tombol {keyLabel(k.key)}</span></span>
              <span className="tr">{k.count} kali salah</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
