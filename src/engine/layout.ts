import type { TypingState } from './types';

/**
 * pending: belum diketik. correct: benar. wrong: salah.
 * extra: huruf berlebih di ujung kata. missed: huruf yang terlewat saat kata ditinggalkan.
 */
export type CharStatus = 'pending' | 'correct' | 'wrong' | 'extra' | 'missed';

export interface CharView {
  ch: string;
  status: CharStatus;
  /** Kursor berada tepat sebelum karakter ini. */
  caret: boolean;
}

export interface WordView {
  /** Huruf kata, lalu huruf berlebih, lalu spasi atau Enter penutup (kecuali kata terakhir). */
  chars: CharView[];
  active: boolean;
  /** Baris baru setelah kata ini (kata ditutup Enter). */
  breakAfter?: boolean;
  /** Ciri tampilan kata ini. Sama berarti gambarnya sama, jadi tidak perlu digambar ulang. */
  sig: string;
}

/** Mengubah state mesin menjadi tampilan per kata untuk digambar. */
export function buildView(s: TypingState): WordView[] {
  const words = s.mode === 'lesson' ? lessonView(s) : testView(s);
  return words.map((w) => ({
    ...w,
    sig: `${w.active ? 'a' : ''}${w.breakAfter ? 'b' : ''}|${w.chars.map((c) => `${c.ch}${c.status[0]}${c.caret ? '^' : ''}`).join('')}`,
  }));
}

function lessonView(s: TypingState): Omit<WordView, 'sig'>[] {
  const done = s.status === 'finished';
  const out: Omit<WordView, 'sig'>[] = [];
  let chars: CharView[] = [];
  let active = false;
  for (let g = 0; g < s.text.length; g++) {
    const raw = s.text[g];
    const isCursor = g === s.cursor && !done;
    if (isCursor) active = true;
    let status: CharStatus = 'pending';
    if (g < s.cursor) status = 'correct';
    else if (isCursor && s.flagged) status = 'wrong';
    // Enter digambar sebagai panah agar terlihat.
    chars.push({ ch: raw === '\n' ? '\u21B5' : raw, status, caret: isCursor });
    if (raw === ' ' || raw === '\n' || g === s.text.length - 1) {
      out.push({ chars, active, breakAfter: raw === '\n' });
      chars = [];
      active = false;
    }
  }
  return out;
}

function testView(s: TypingState): Omit<WordView, 'sig'>[] {
  const done = s.status === 'finished';
  return s.words.map((word, i) => {
    const input = s.typed[i];
    const left = i < s.current;
    const chars: CharView[] = [];
    for (let j = 0; j < word.length; j++) {
      let status: CharStatus = 'pending';
      if (j < input.length) status = input[j] === word[j] ? 'correct' : 'wrong';
      else if (left) status = 'missed';
      chars.push({ ch: word[j], status, caret: false });
    }
    for (let j = word.length; j < input.length; j++) {
      chars.push({ ch: input[j], status: 'extra', caret: false });
    }
    if (i < s.words.length - 1) chars.push({ ch: ' ', status: 'pending', caret: false });
    const active = i === s.current && !done;
    if (active && input.length < chars.length) chars[input.length].caret = true;
    return { chars, active };
  });
}
