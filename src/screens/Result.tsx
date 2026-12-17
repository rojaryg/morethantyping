import { useEffect, useRef } from 'react';
import { ResultPanel } from '../components/ResultPanel';
import { lessonNumber, type Lesson } from '../data/curriculum';
import { PASS_ACCURACY } from '../engine/scoring';
import { formatAccuracy } from '../format';
import type { Result } from '../engine/types';

interface Props {
  lesson: Lesson;
  result: Result;
  passed: boolean;
  hasNext: boolean;
  onNext: () => void;
  onRetry: () => void;
}

/** Enter di layar hasil yang datang terlalu cepat setelah ketikan terakhir dianggap kebetulan. */
const SETTLE_MS = 400;

/** Layar Hasil. Enter melanjutkan, Tab mengulang (FR-7.6). */
export function ResultScreen({ lesson, result, passed, hasNext, onNext, onRetry }: Props) {
  const shownAt = useRef(performance.now());
  const canContinue = passed;

  function settled(): boolean {
    return performance.now() - shownAt.current >= SETTLE_MS;
  }
  // Pelajaran lulus: Enter lanjut. Belum lulus: Enter mengulang.
  const primary = () => {
    if (!settled()) return;
    if (canContinue) onNext();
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

  const n = lessonNumber(lesson);
  return (
    <main className="page wide">
      <div className="col result-head">
        <h1 className="t-hm emph">{passed ? `Pelajaran ${n} lulus` : `Pelajaran ${n} belum lulus`}</h1>
        <p className="t-bm muted">
          {passed
            ? lesson.title
            : `Akurasimu ${formatAccuracy(result.accuracy)}%. Capai minimal ${PASS_ACCURACY}% untuk lulus, kecepatan tidak dihitung.`}
        </p>
      </div>
      <ResultPanel result={result} accuracyNote={`Syarat lulus ${PASS_ACCURACY}%`} />
      <div className="row result-actions">
        {passed ? (
          <>
            <button type="button" className="btn sl filled" autoFocus onClick={primary}>
              {hasNext ? 'Lanjut' : 'Ke Beranda'}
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
          {passed ? 'Tekan Enter untuk lanjut, Tab untuk mengulang.' : 'Tekan Enter atau Tab untuk mengulang.'}
        </span>
      </div>
    </main>
  );
}
