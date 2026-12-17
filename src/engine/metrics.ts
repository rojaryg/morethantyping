import type { Result, TypingState } from './types';

/** Karakter per kata standar untuk WPM. */
const CHARS_PER_WORD = 5;

/** Karakter dihitung per 5, lalu per menit. */
export function perMinute(chars: number, elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  return chars / CHARS_PER_WORD / (elapsedMs / 60000);
}

export function accuracyPercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return (correct / total) * 100;
}

/**
 * Konsistensi 0 sampai 100 dari raw WPM tiap detik penuh.
 * Rumus Monkeytype: 100 * (1 - tanh(cv + cv^3/3 + cv^5/5)), cv = simpangan baku / rata-rata.
 * Kurang dari 2 detik penuh: tidak cukup data, hasilnya null.
 */
export function consistency(stamps: number[], elapsedMs: number): number | null {
  const seconds = Math.floor(elapsedMs / 1000);
  if (seconds < 2) return null;
  const counts = new Array<number>(seconds).fill(0);
  for (const t of stamps) {
    const i = Math.floor(t / 1000);
    if (i >= 0 && i < seconds) counts[i]++;
  }
  // karakter per detik -> WPM: x 60 / 5
  const samples = counts.map((c) => c * (60 / CHARS_PER_WORD));
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  if (mean === 0) return 0;
  const variance = samples.reduce((a, b) => a + (b - mean) ** 2, 0) / samples.length;
  const cv = Math.sqrt(variance) / mean;
  const value = 100 * (1 - Math.tanh(cv + cv ** 3 / 3 + cv ** 5 / 5));
  return Math.max(0, Math.min(100, value));
}

/**
 * Karakter yang dihitung untuk WPM: kata yang benar utuh, plus spasi setelahnya
 * jika spasi itu sudah ditekan.
 */
export function correctChars(s: TypingState): number {
  if (s.mode === 'lesson') return s.cursor;
  let total = 0;
  for (let i = 0; i < s.words.length && i <= s.current; i++) {
    if (s.typed[i] !== s.words[i]) continue;
    total += s.words[i].length;
    if (i < s.current) total += 1;
  }
  return total;
}

/** Hasil sesi. Sebelum selesai, `now` dipakai sebagai waktu akhir sementara. */
export function computeResult(s: TypingState, now: number = s.finishedAt ?? 0): Result {
  const end = s.finishedAt ?? now;
  const elapsedMs = s.startedAt === null ? 0 : Math.max(0, end - s.startedAt);
  const chars = correctChars(s);
  return {
    wpm: perMinute(chars, elapsedMs),
    rawWpm: perMinute(s.presses, elapsedMs),
    accuracy: accuracyPercent(s.correctPresses, s.presses),
    consistency: consistency(s.stamps, elapsedMs),
    elapsedMs,
    correctChars: chars,
    presses: s.presses,
    correctPresses: s.correctPresses,
    wrongKeys: Object.entries(s.wrongKeys)
      .map(([key, count]) => ({ key, count }))
      .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key)),
  };
}
