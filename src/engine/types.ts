/** Pelajaran: kursor berhenti sampai tombol benar. Tes: ketik bebas, Backspace berfungsi. */
export type Mode = 'lesson' | 'test';

/** Batas tes: sampai semua kata selesai, atau sampai waktu habis. */
export type Limit = { kind: 'words' } | { kind: 'time'; seconds: number };

export type Status = 'idle' | 'running' | 'finished';

/** Aksi pengguna yang sudah disaring dari acara keyboard (lihat keyboard.ts). */
export type TypingAction =
  | { type: 'char'; char: string }
  | { type: 'backspace'; word?: boolean };

export interface TypingState {
  mode: Mode;
  status: Status;
  limit: Limit;
  /** Waktu (ms, jam dari pemanggil) saat karakter pertama diketik. */
  startedAt: number | null;
  finishedAt: number | null;

  /** Pelajaran: teks target utuh, kata dipisah satu spasi. */
  text: string;
  /** Pelajaran: indeks karakter yang sedang ditunggu. */
  cursor: number;
  /** Pelajaran: karakter di kursor sedang ditandai salah. */
  flagged: boolean;

  /** Tes: kata target. */
  words: string[];
  /** Tes: ketikan per kata, termasuk kata yang sedang diketik. */
  typed: string[];
  /** Tes: indeks kata yang sedang diketik. */
  current: number;

  /** Jumlah tekanan karakter (benar dan salah, tanpa Backspace). */
  presses: number;
  correctPresses: number;
  /** Waktu (ms sejak mulai) tiap tekanan karakter, untuk konsistensi. */
  stamps: number[];
  /** Tombol yang seharusnya ditekan tetapi salah, dengan jumlahnya. */
  wrongKeys: Record<string, number>;
}

export interface Result {
  /** Karakter pada kata yang benar (termasuk spasi) / 5, per menit. */
  wpm: number;
  /** Semua tekanan karakter, benar atau salah, / 5, per menit. */
  rawWpm: number;
  /** Persentase tekanan tombol yang benar, 0 sampai 100. */
  accuracy: number;
  /** Kestabilan raw WPM, 0 sampai 100. Kosong jika waktu kurang dari 2 detik. */
  consistency: number | null;
  elapsedMs: number;
  correctChars: number;
  presses: number;
  correctPresses: number;
  /** Diurutkan dari yang paling sering salah. */
  wrongKeys: { key: string; count: number }[];
}
