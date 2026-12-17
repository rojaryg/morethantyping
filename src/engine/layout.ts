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
  /** Huruf kata, lalu huruf berlebih, lalu spasi penutup (kecuali kata terakhir). */
  chars: CharView[];
  active: boolean;
}

/** Mengubah state mesin menjadi tampilan per kata untuk digambar. */
export function buildView(s: TypingState): WordView[] {
  return s.mode === 'lesson' ? lessonView(s) : testView(s);
}

function lessonView(s: TypingState): WordView[] {
  const done = s.status === 'finished';
  const words = s.text.split(' ');
  let offset = 0;
  return words.map((word, wi) => {
    const tokens = wi < words.length - 1 ? word + ' ' : word;
    const chars: CharView[] = [];
    let active = false;
    for (let j = 0; j < tokens.length; j++) {
      const g = offset + j;
      const isCursor = g === s.cursor && !done;
      if (isCursor) active = true;
      let status: CharStatus = 'pending';
      if (g < s.cursor) status = 'correct';
      else if (isCursor && s.flagged) status = 'wrong';
      chars.push({ ch: tokens[j], status, caret: isCursor });
    }
    offset += tokens.length;
    return { chars, active };
  });
}

function testView(s: TypingState): WordView[] {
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
