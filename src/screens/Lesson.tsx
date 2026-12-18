import { useEffect, useReducer, useRef, useState } from 'react';
import { TypingArea } from '../components/TypingArea';
import { Keyboard } from '../components/Keyboard';
import { FingerGuide } from '../components/FingerGuide';
import { applyAction, createLesson } from '../engine/typing';
import { computeResult } from '../engine/metrics';
import type { Result, TypingAction, TypingState } from '../engine/types';
import { charLabel, fingerName, locate, shiftCodeFor } from '../keyboard/usLayout';

interface Props {
  /** Judul di app bar, misalnya "Pelajaran 4: C, G, N". */
  title: string;
  /** Teks yang diketik. "\n" berarti Enter. */
  text: string;
  /** Suara ketik menyala. */
  sound: boolean;
  /** Keyboard di layar ditampilkan (FR-7.5). */
  showKeyboard: boolean;
  onBack: () => void;
  onFinish: (result: Result) => void;
}

type Act = { t: 'action'; action: TypingAction; now: number } | { t: 'restart'; text: string };

function reducer(s: TypingState, a: Act): TypingState {
  return a.t === 'action' ? applyAction(s, a.action, a.now) : createLesson(a.text);
}

/** Kalimat petunjuk untuk karakter berikutnya, misalnya "Tekan G dengan telunjuk kiri". */
function hintFor(char: string, retry: boolean): string {
  const loc = locate(char);
  const prefix = retry ? 'Coba lagi: tekan' : 'Tekan';
  if (!loc) return `${prefix} ${charLabel(char)}`;
  const base = `${prefix} ${charLabel(char)} dengan ${fingerName(loc.code).toLowerCase()}`;
  if (!loc.shift) return base;
  const shift = shiftCodeFor(loc.code) === 'ShiftLeft' ? 'kiri' : 'kanan';
  return `${base} sambil menahan Shift ${shift}`;
}

/** Layar Latihan: teks, petunjuk jari, dan keyboard berwarna. */
export function LessonScreen({ title, text, sound, showKeyboard, onBack, onFinish }: Props) {
  const [state, dispatch] = useReducer(reducer, text, createLesson);
  const areaRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDialogElement>(null);
  const [run, setRun] = useState(0);
  const reported = useRef(false);

  // Fokuskan area ketik saat dibuka dan setiap kali latihan diulang.
  useEffect(() => {
    areaRef.current?.focus();
  }, [run]);

  useEffect(() => {
    if (state.status === 'finished' && !reported.current) {
      reported.current = true;
      onFinish(computeResult(state));
    }
  }, [state, onFinish]);

  function restart() {
    reported.current = false;
    dispatch({ t: 'restart', text });
    setRun((n) => n + 1);
  }

  const expected = state.status === 'finished' ? undefined : state.text[state.cursor];
  const next = expected === undefined ? null : (locate(expected) ?? null);
  const progress = state.cursor / state.text.length;

  return (
    <div className="lesson-screen">
      <header className="appbar">
        <div className="bar">
          <button type="button" className="ib sl" aria-label="Kembali ke Beranda" onClick={onBack}>
            <svg className="ic" aria-hidden="true"><use href="#i-arrow_back" /></svg>
          </button>
          <div className="ttl t-tl">{title}</div>
          <button type="button" className="ib sl" aria-label="Panduan posisi jari" onClick={() => helpRef.current?.showModal()}>
            <svg className="ic" aria-hidden="true"><use href="#i-help" /></svg>
          </button>
        </div>
      </header>

      <main className="lesson-main">
        <svg
          className="prog lesson-prog"
          data-v={progress}
          aria-label={`Progres pelajaran, ${state.cursor} dari ${state.text.length} karakter`}
        />
        <TypingArea
          state={state}
          areaRef={areaRef}
          onRestart={restart}
          sound={sound}
          onAction={(action, now) => dispatch({ t: 'action', action, now })}
        />
        {expected !== undefined && (
          <div role="status" className="pill hint t-tm">
            <svg className="ic ic20" aria-hidden="true"><use href="#i-info" /></svg>
            {hintFor(expected, state.flagged)}
          </div>
        )}
        {showKeyboard && <Keyboard next={next} nextLabel={expected === undefined ? undefined : charLabel(expected)} />}
        <p className="t-ls muted shortcut-hint">
          Tab mengulang pelajaran dari awal. Esc melepas fokus dari area ketik.
        </p>
      </main>

      <dialog
        ref={helpRef}
        className="dialog guide-dialog"
        aria-labelledby="guide-title"
        onClose={() => areaRef.current?.focus()}
      >
        <h2 className="t-hs" id="guide-title">Posisi jari</h2>
        <FingerGuide />
        <div className="actions">
          <button type="button" className="btn sl textbtn" onClick={() => helpRef.current?.close()}>Tutup</button>
        </div>
      </dialog>
    </div>
  );
}
