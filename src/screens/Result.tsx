import { useEffect, useRef } from 'react';
import { ResultPanel } from '../components/ResultPanel';
import { Stars, starsNote } from '../components/Stars';
import type { Result } from '../engine/types';

interface Props {
  title: string;
  subtitle: string;
  result: Result;
  /** Bintang sesi ini. Kosong jika layar ini tidak memakai bintang (latihan tombol). */
  stars?: number;
  accuracyNote?: string;
  /** Bisa lanjut (lulus). Jika tidak, tombol utama mengulang. */
  canContinue: boolean;
  continueLabel: string;
  onContinue: () => void;
  onRetry: () => void;
}

/** Enter di layar hasil yang datang terlalu cepat setelah ketikan terakhir dianggap kebetulan. */
const SETTLE_MS = 400;

/** Layar Hasil. Enter melanjutkan, Tab mengulang (FR-7.6). */
export function ResultScreen({ title, subtitle, result, stars, accuracyNote, canContinue, continueLabel, onContinue, onRetry }: Props) {
  const shownAt = useRef(performance.now());
  const settled = () => performance.now() - shownAt.current >= SETTLE_MS;

  // Lulus: Enter lanjut. Belum lulus: Enter mengulang.
  const primary = () => {
    if (!settled()) return;
    if (canContinue) onContinue();
    else onRetry();
  };
  const retry = () => {
    if (settled()) onRetry();
  };

  const latest = useRef({ primary, retry });
  latest.current = { primary, retry };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        latest.current.retry();
      } else if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        latest.current.primary();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="page wide">
      <div className="col result-head">
        <h1 className="t-hm emph">{title}</h1>
        {stars !== undefined && stars > 0 ? (
          <div className="row stars-row">
            <Stars value={stars} className="ic28" />
            <span className="t-bm muted">{starsNote(stars)}</span>
          </div>
        ) : (
          <p className="t-bm muted">{subtitle}</p>
        )}
      </div>
      <ResultPanel result={result} accuracyNote={accuracyNote} />
      <div className="row result-actions">
        {canContinue ? (
          <>
            <button type="button" className="btn sl filled" autoFocus onClick={primary}>
              {continueLabel}
              <svg className="ic ic20" aria-hidden="true"><use href="#i-arrow_forward" /></svg>
            </button>
            <button type="button" className="btn sl tonal" onClick={retry}>
              <svg className="ic ic20" aria-hidden="true"><use href="#i-replay" /></svg>
              Ulangi
            </button>
          </>
        ) : (
          <button type="button" className="btn sl filled" autoFocus onClick={primary}>
            <svg className="ic ic20" aria-hidden="true"><use href="#i-replay" /></svg>
            Ulangi
          </button>
        )}
        <span className="t-bs muted">
          {canContinue ? 'Tekan Enter untuk lanjut, Tab untuk mengulang.' : 'Tekan Enter atau Tab untuk mengulang.'}
        </span>
      </div>
    </main>
  );
}
