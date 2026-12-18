import { useEffect, useReducer, useRef, useState } from 'react';
import { TypingArea } from '../components/TypingArea';
import { randomWords } from '../data/words';
import { computeResult } from '../engine/metrics';
import { applyAction, createTest, tick } from '../engine/typing';
import type { Result, TypingAction, TypingState } from '../engine/types';
import type { QuickMode } from '../store/progress';
import { useTypingFade } from '../useTypingFade';

export interface QuickConfig {
  mode: QuickMode;
  /** Detik (mode waktu) atau jumlah kata (mode kata). */
  limit: number;
}

export const TIME_OPTIONS = [15, 30, 60, 120] as const;
export const WORD_OPTIONS = [10, 25, 50, 100] as const;
export const DEFAULT_QUICK: QuickConfig = { mode: 'time', limit: 30 };

/** Tes berwaktu memakai daftar kata yang panjang supaya tidak habis sebelum waktunya. */
export function wordCountFor(config: QuickConfig): number {
  return config.mode === 'time' ? config.limit * 4 : config.limit;
}

interface Props {
  config: QuickConfig;
  onConfig: (config: QuickConfig) => void;
  /** Kata yang dipakai ulang (Tab di layar hasil). Kosong: kata baru. */
  words?: string[];
  sound: boolean;
  onFinish: (result: Result, words: string[]) => void;
}

type Act = { t: 'action'; action: TypingAction; now: number } | { t: 'tick'; now: number } | { t: 'reset'; state: TypingState };

function reducer(s: TypingState, a: Act): TypingState {
  if (a.t === 'reset') return a.state;
  return a.t === 'tick' ? tick(s, a.now) : applyAction(s, a.action, a.now);
}

function newTest(words: string[], config: QuickConfig): TypingState {
  return createTest(words, config.mode === 'time' ? { kind: 'time', seconds: config.limit } : { kind: 'words' });
}

/** Tes cepat: waktu atau jumlah kata, tanpa keyboard di layar (FR-6.1 sampai FR-6.3). */
export function QuickScreen({ config, onConfig, words: initialWords, sound, onFinish }: Props) {
  const [words, setWords] = useState<string[]>(() => initialWords ?? randomWords(wordCountFor(config)));
  const [state, dispatch] = useReducer(reducer, undefined, () => newTest(words, config));
  const [now, setNow] = useState(() => performance.now());
  const areaRef = useRef<HTMLDivElement>(null);
  const reported = useRef(false);

  useTypingFade();

  useEffect(() => {
    areaRef.current?.focus();
  }, [words, config]);

  // Jam: memperbarui sisa waktu dan mengakhiri tes saat waktu habis, walau tidak ada ketikan.
  const timed = state.limit.kind === 'time';
  const running = state.status === 'running';
  useEffect(() => {
    if (!timed || !running) return;
    const id = window.setInterval(() => {
      const t = performance.now();
      setNow(t);
      dispatch({ t: 'tick', now: t });
    }, 100);
    return () => window.clearInterval(id);
  }, [timed, running]);

  useEffect(() => {
    if (state.status === 'finished' && !reported.current) {
      reported.current = true;
      onFinish(computeResult(state), words);
    }
  }, [state, words, onFinish]);

  function begin(nextWords: string[], nextConfig: QuickConfig) {
    reported.current = false;
    setWords(nextWords);
    dispatch({ t: 'reset', state: newTest(nextWords, nextConfig) });
  }

  // Tab: ulangi dengan kata yang sama.
  const restart = () => begin(words, config);

  function change(next: QuickConfig) {
    if (next.mode === config.mode && next.limit === config.limit) return;
    onConfig(next);
    begin(randomWords(wordCountFor(next)), next);
  }

  const groupValues = config.mode === 'time' ? TIME_OPTIONS : WORD_OPTIONS;

  let progressText: string;
  if (state.limit.kind === 'time') {
    const left = state.startedAt === null ? state.limit.seconds : Math.max(0, state.limit.seconds - (now - state.startedAt) / 1000);
    const secs = Math.ceil(left);
    progressText = `${secs} detik tersisa`;
  } else {
    progressText = `Kata ${Math.min(state.current + 1, words.length)} dari ${words.length}`;
  }

  return (
    <main className="page wide quick">
      <h1 className="t-hm emph">Tes cepat</h1>
      <div className="quick-controls row" aria-label="Pengaturan tes">
        <div className="conn" role="group" aria-label="Mode tes">
          <button type="button" className="sl" aria-pressed={config.mode === 'time'} onClick={() => change({ mode: 'time', limit: 30 })}>
            Waktu
          </button>
          <button type="button" className="sl" aria-pressed={config.mode === 'words'} onClick={() => change({ mode: 'words', limit: 25 })}>
            Kata
          </button>
        </div>
        <div className="conn" role="group" aria-label={config.mode === 'time' ? 'Durasi' : 'Jumlah kata'}>
          {groupValues.map((v) => (
            <button
              key={v}
              type="button"
              className="sl"
              aria-pressed={config.limit === v}
              onClick={() => change({ mode: config.mode, limit: v })}
            >
              {config.mode === 'time' ? `${v} detik` : `${v} kata`}
            </button>
          ))}
        </div>
      </div>
      <div className="quick-progress t-tl emph" role="timer" aria-live="off">{progressText}</div>
      <TypingArea
        state={state}
        areaRef={areaRef}
        sound={sound}
        onRestart={restart}
        onAction={(action, t) => dispatch({ t: 'action', action, now: t })}
      />
      <p className="t-ls muted shortcut-hint quick-controls">
        Waktu mulai dihitung saat kamu menekan tombol pertama. Backspace menghapus. Tab mengulang dengan kata yang sama.
      </p>
    </main>
  );
}
