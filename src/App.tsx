import { useEffect, useReducer, useRef, useState } from 'react';
import { TypingArea } from './components/TypingArea';
import { ResultPanel } from './components/ResultPanel';
import { applyAction, createLesson, createTest, tick } from './engine/typing';
import { computeResult } from './engine/metrics';
import type { TypingAction, TypingState } from './engine/types';
import { randomWords } from './data/words';
import lesson from './data/lessons/t1-01.json';
import type { Lesson } from './data/types';

/*
 * Layar uji mesin ketik (tahap 1). Hanya untuk memeriksa mesin: pilihan di bawah akan diganti
 * layar Latihan (tahap 2) dan Tes cepat (tahap 4).
 */
type Preset = 'lesson' | 'words' | 'time';

const PRESETS: { id: Preset; label: string }[] = [
  { id: 'lesson', label: 'Pelajaran contoh' },
  { id: 'words', label: 'Tes 25 kata' },
  { id: 'time', label: 'Tes 30 detik' },
];

const TIME_SECONDS = 30;

function makeState(p: Preset): TypingState {
  if (p === 'lesson') return createLesson((lesson as Lesson).drills.join(' '));
  if (p === 'words') return createTest(randomWords(25), { kind: 'words' });
  return createTest(randomWords(TIME_SECONDS * 5), { kind: 'time', seconds: TIME_SECONDS });
}

type Act =
  | { t: 'action'; action: TypingAction; now: number }
  | { t: 'tick'; now: number }
  | { t: 'new'; state: TypingState };

function reducer(s: TypingState, a: Act): TypingState {
  if (a.t === 'action') return applyAction(s, a.action, a.now);
  if (a.t === 'tick') return tick(s, a.now);
  return a.state;
}

/** Jam yang berdetak selama tes berwaktu berjalan. */
function useNow(active: boolean): number {
  const [now, setNow] = useState(() => performance.now());
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(performance.now()), 200);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

function progressText(s: TypingState, now: number): string {
  if (s.mode === 'lesson') return `Karakter ${s.cursor} dari ${s.text.length}`;
  if (s.limit.kind === 'time') {
    const used = s.startedAt === null ? 0 : (now - s.startedAt) / 1000;
    return `${Math.max(0, Math.ceil(s.limit.seconds - used))} detik tersisa`;
  }
  return `Kata ${Math.min(s.current + 1, s.words.length)} dari ${s.words.length}`;
}

export default function App() {
  const [preset, setPreset] = useState<Preset>('lesson');
  const [state, dispatch] = useReducer(reducer, 'lesson' as Preset, makeState);
  const [run, setRun] = useState(0);
  const areaRef = useRef<HTMLDivElement>(null);

  const timed = state.status === 'running' && state.limit.kind === 'time';
  const now = useNow(timed);
  useEffect(() => {
    if (timed) dispatch({ t: 'tick', now });
  }, [timed, now]);

  // Fokuskan area ketik saat dibuka dan setiap kali latihan dimulai ulang.
  useEffect(() => {
    areaRef.current?.focus();
  }, [run]);

  function start(p: Preset) {
    setPreset(p);
    setRun((n) => n + 1);
    dispatch({ t: 'new', state: makeState(p) });
  }

  const finished = state.status === 'finished';

  return (
    <div className="app">
      <header className="appbar">
        <div className="bar">
          <div className="ttl t-tl emph">morethantyping</div>
          <button type="button" className="ib sl" data-m3e-theme aria-label="Ganti tema">
            <svg className="ic" aria-hidden="true"><use href="#i-dark_mode" /></svg>
          </button>
        </div>
      </header>

      <main className="page wide">
        <section className="col lab">
          <div className="row between">
            <div className="conn" role="group" aria-label="Contoh latihan">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="sl"
                  aria-pressed={preset === p.id}
                  onClick={() => start(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn sl tonal" onClick={() => start(preset)}>
              <svg className="ic ic20" aria-hidden="true"><use href="#i-replay" /></svg>
              Ulangi
            </button>
          </div>

          {finished ? (
            <ResultPanel result={computeResult(state)} />
          ) : (
            <>
              <div className="t-ll muted tnum" aria-live="off">{progressText(state, now)}</div>
              <TypingArea
                state={state}
                areaRef={areaRef}
                onAction={(action, t) => dispatch({ t: 'action', action, now: t })}
              />
            </>
          )}
        </section>
      </main>
    </div>
  );
}
