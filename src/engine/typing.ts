import type { Limit, TypingAction, TypingState } from './types';

/** Ketikan melebihi panjang kata paling banyak segini (huruf berlebih ditandai salah). */
const MAX_EXTRA = 10;

function base(): Omit<TypingState, 'mode' | 'limit' | 'text' | 'words' | 'typed'> {
  return {
    status: 'idle',
    startedAt: null,
    finishedAt: null,
    cursor: 0,
    flagged: false,
    current: 0,
    presses: 0,
    correctPresses: 0,
    stamps: [],
    wrongKeys: {},
  };
}

export function createLesson(text: string): TypingState {
  if (text.length === 0) throw new Error('Teks pelajaran kosong');
  return { ...base(), mode: 'lesson', limit: { kind: 'words' }, text, words: [], typed: [] };
}

export function createTest(words: string[], limit: Limit): TypingState {
  if (words.length === 0) throw new Error('Daftar kata kosong');
  if (words.some((w) => w.length === 0 || w.includes(' '))) {
    throw new Error('Tiap kata harus berisi huruf dan tanpa spasi');
  }
  return {
    ...base(),
    mode: 'test',
    limit,
    text: words.join(' '),
    words,
    typed: words.map(() => ''),
  };
}

/** Huruf dicatat huruf kecil (tombolnya sama), karakter lain apa adanya. */
function keyName(char: string): string {
  return char.toLowerCase();
}

function timeUp(s: TypingState, now: number): boolean {
  return (
    s.status === 'running' &&
    s.limit.kind === 'time' &&
    s.startedAt !== null &&
    now - s.startedAt >= s.limit.seconds * 1000
  );
}

/** Dipanggil berkala saat tes berwaktu berjalan. Mengembalikan state yang sama jika tidak ada perubahan. */
export function tick(s: TypingState, now: number): TypingState {
  if (!timeUp(s, now) || s.limit.kind !== 'time' || s.startedAt === null) return s;
  return { ...s, status: 'finished', finishedAt: s.startedAt + s.limit.seconds * 1000 };
}

export function applyAction(prev: TypingState, action: TypingAction, now: number): TypingState {
  let s = tick(prev, now);
  if (s.status === 'finished') return s;
  if (action.type === 'backspace') return s.mode === 'test' ? backspace(s, action.word === true) : s;
  if (action.char.length !== 1) return s;
  // Enter tidak dipakai di tes (teksnya satu baris).
  if (s.mode === 'test' && action.char === '\n') return s;
  // Spasi saat ketikan kata kosong diabaikan di tes dan tidak memulai waktu.
  if (s.mode === 'test' && action.char === ' ' && s.typed[s.current] === '') return s;

  if (s.status === 'idle') s = { ...s, status: 'running', startedAt: now };
  const elapsed = now - (s.startedAt ?? now);
  return s.mode === 'lesson' ? pressLesson(s, action.char, elapsed, now) : pressTest(s, action.char, elapsed, now);
}

function record(s: TypingState, elapsed: number, correct: boolean, expected?: string): TypingState {
  const wrongKeys =
    !correct && expected !== undefined
      ? { ...s.wrongKeys, [keyName(expected)]: (s.wrongKeys[keyName(expected)] ?? 0) + 1 }
      : s.wrongKeys;
  return {
    ...s,
    presses: s.presses + 1,
    correctPresses: s.correctPresses + (correct ? 1 : 0),
    stamps: [...s.stamps, elapsed],
    wrongKeys,
  };
}

function pressLesson(s: TypingState, char: string, elapsed: number, now: number): TypingState {
  const expected = s.text[s.cursor];
  if (char !== expected) {
    return { ...record(s, elapsed, false, expected), flagged: true };
  }
  const cursor = s.cursor + 1;
  const done = cursor >= s.text.length;
  return {
    ...record(s, elapsed, true),
    cursor,
    flagged: false,
    status: done ? 'finished' : 'running',
    finishedAt: done ? now : null,
  };
}

function pressTest(s: TypingState, char: string, elapsed: number, now: number): TypingState {
  const i = s.current;
  const target = s.words[i];
  const input = s.typed[i];
  const isLast = i === s.words.length - 1;

  if (char === ' ') {
    // Pindah ke kata berikutnya. Benar hanya jika kata sudah tepat.
    // Jika huruf terlewat, huruf pertama yang terlewat dicatat sebagai tombol yang salah.
    const ok = input === target;
    const next = record(s, elapsed, ok, input.length < target.length ? target[input.length] : undefined);
    if (isLast) return { ...next, status: 'finished', finishedAt: now };
    return { ...next, current: i + 1 };
  }

  if (input.length >= target.length + MAX_EXTRA) return s;
  const pos = input.length;
  const ok = pos < target.length && target[pos] === char;
  const typed = s.typed.slice();
  typed[i] = input + char;
  let next: TypingState = {
    ...record(s, elapsed, ok, pos < target.length ? target[pos] : undefined),
    typed,
  };
  // Kata terakhir selesai begitu ketikannya tepat, tanpa perlu spasi.
  if (isLast && typed[i] === target) {
    next = { ...next, status: 'finished', finishedAt: now };
  }
  return next;
}

function backspace(s: TypingState, wholeWord: boolean): TypingState {
  const i = s.current;
  if (s.typed[i].length > 0) {
    const typed = s.typed.slice();
    typed[i] = wholeWord ? '' : typed[i].slice(0, -1);
    return { ...s, typed };
  }
  // Kembali ke kata sebelumnya hanya jika kata itu salah.
  if (i > 0 && s.typed[i - 1] !== s.words[i - 1]) return { ...s, current: i - 1 };
  return s;
}
