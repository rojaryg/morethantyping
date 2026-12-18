import type { Result } from '../engine/types';
import { isPassed, roundAccuracy, starsFor } from '../engine/scoring';

export const STORAGE_KEY = 'morethantyping:progress';
/** Riwayat sesi yang disimpan paling banyak segini (yang paling baru). */
export const MAX_SESSIONS = 1000;

export type ThemeSetting = 'system' | 'light' | 'dark';

export interface Settings {
  theme: ThemeSetting;
  sound: boolean;
  fontSize: number;
  showKeyboard: boolean;
}

export interface LessonProgress {
  passed: boolean;
  stars: number;
  bestWpm: number;
}

export interface SessionRecord {
  /** Tanggal lokal, YYYY-MM-DD. */
  date: string;
  lessonId: string;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  consistency: number | null;
  wrongKeys: Record<string, number>;
  /** Hanya untuk Tes cepat: mode dan batasnya (detik atau jumlah kata). */
  mode?: QuickMode;
  limit?: number;
}

export type QuickMode = 'time' | 'words';

export interface Progress {
  version: 1;
  /** Penjelasan posisi jari sudah pernah dilihat. */
  introSeen: boolean;
  settings: Settings;
  lessons: Record<string, LessonProgress>;
  sessions: SessionRecord[];
}

export function defaultProgress(): Progress {
  return {
    version: 1,
    introSeen: false,
    settings: { theme: 'system', sound: false, fontSize: 32, showKeyboard: true },
    lessons: {},
    sessions: [],
  };
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Membaca teks tersimpan. Bagian yang rusak diganti bawaan; versi tak dikenal memakai bawaan penuh. */
export function parseProgress(raw: string | null): Progress {
  const base = defaultProgress();
  if (!raw) return base;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return base;
  }
  if (!isObject(data) || data.version !== 1) return base;

  if (typeof data.introSeen === 'boolean') base.introSeen = data.introSeen;

  if (isObject(data.settings)) {
    const s = data.settings;
    if (s.theme === 'system' || s.theme === 'light' || s.theme === 'dark') base.settings.theme = s.theme;
    if (typeof s.sound === 'boolean') base.settings.sound = s.sound;
    if (isNum(s.fontSize) && s.fontSize >= 16 && s.fontSize <= 64) base.settings.fontSize = s.fontSize;
    if (typeof s.showKeyboard === 'boolean') base.settings.showKeyboard = s.showKeyboard;
  }

  if (isObject(data.lessons)) {
    for (const [id, v] of Object.entries(data.lessons)) {
      if (!isObject(v)) continue;
      base.lessons[id] = {
        passed: v.passed === true,
        stars: isNum(v.stars) ? v.stars : 0,
        bestWpm: isNum(v.bestWpm) ? v.bestWpm : 0,
      };
    }
  }

  if (Array.isArray(data.sessions)) {
    for (const v of data.sessions) {
      if (!isObject(v)) continue;
      if (typeof v.date !== 'string' || typeof v.lessonId !== 'string') continue;
      if (!isNum(v.wpm) || !isNum(v.rawWpm) || !isNum(v.accuracy)) continue;
      const wrongKeys: Record<string, number> = {};
      if (isObject(v.wrongKeys)) {
        for (const [k, n] of Object.entries(v.wrongKeys)) if (isNum(n)) wrongKeys[k] = n;
      }
      const extra: Pick<SessionRecord, 'mode' | 'limit'> = {};
      if ((v.mode === 'time' || v.mode === 'words') && isNum(v.limit)) {
        extra.mode = v.mode;
        extra.limit = v.limit;
      }
      base.sessions.push({
        ...extra,
        date: v.date,
        lessonId: v.lessonId,
        wpm: v.wpm,
        rawWpm: v.rawWpm,
        accuracy: v.accuracy,
        consistency: isNum(v.consistency) ? v.consistency : null,
        wrongKeys,
      });
    }
    base.sessions = base.sessions.slice(-MAX_SESSIONS);
  }
  return base;
}

export function loadProgress(storage: Pick<Storage, 'getItem'> = localStorage): Progress {
  try {
    return parseProgress(storage.getItem(STORAGE_KEY));
  } catch {
    return defaultProgress();
  }
}

/** Mengembalikan false jika penyimpanan penuh atau ditolak browser. */
export function saveProgress(p: Progress, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export function localDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Mencatat hasil satu sesi pelajaran: riwayat, status lulus, bintang, dan WPM terbaik. */
export function recordLesson(p: Progress, lessonId: string, result: Result, date: Date): Progress {
  const accuracy = roundAccuracy(result.accuracy);
  const wpm = Math.round(result.wpm);
  const passed = isPassed(accuracy);
  const prev = p.lessons[lessonId] ?? { passed: false, stars: 0, bestWpm: 0 };
  const lesson: LessonProgress = {
    passed: prev.passed || passed,
    stars: Math.max(prev.stars, starsFor(accuracy)),
    bestWpm: passed ? Math.max(prev.bestWpm, wpm) : prev.bestWpm,
  };
  const wrongKeys: Record<string, number> = {};
  for (const k of result.wrongKeys) wrongKeys[k.key] = k.count;
  const session: SessionRecord = {
    date: localDate(date),
    lessonId,
    wpm,
    rawWpm: Math.round(result.rawWpm),
    accuracy,
    consistency: result.consistency === null ? null : Math.round(result.consistency),
    wrongKeys,
  };
  return {
    ...p,
    lessons: { ...p.lessons, [lessonId]: lesson },
    sessions: [...p.sessions, session].slice(-MAX_SESSIONS),
  };
}

/** Id sesi untuk latihan tombol bermasalah. Tidak mengubah status pelajaran. */
export const PRACTICE_ID = 'latihan-tombol';

export function recordPractice(p: Progress, result: Result, date: Date): Progress {
  const wrongKeys: Record<string, number> = {};
  for (const k of result.wrongKeys) wrongKeys[k.key] = k.count;
  const session: SessionRecord = {
    date: localDate(date),
    lessonId: PRACTICE_ID,
    wpm: Math.round(result.wpm),
    rawWpm: Math.round(result.rawWpm),
    accuracy: roundAccuracy(result.accuracy),
    consistency: result.consistency === null ? null : Math.round(result.consistency),
    wrongKeys,
  };
  return { ...p, sessions: [...p.sessions, session].slice(-MAX_SESSIONS) };
}

/** Id sesi untuk Tes cepat. Tidak mengubah status pelajaran. */
export const QUICK_ID = 'tes-cepat';

export function recordQuick(p: Progress, result: Result, mode: QuickMode, limit: number, date: Date): Progress {
  const wrongKeys: Record<string, number> = {};
  for (const k of result.wrongKeys) wrongKeys[k.key] = k.count;
  const session: SessionRecord = {
    date: localDate(date),
    lessonId: QUICK_ID,
    wpm: Math.round(result.wpm),
    rawWpm: Math.round(result.rawWpm),
    accuracy: roundAccuracy(result.accuracy),
    consistency: result.consistency === null ? null : Math.round(result.consistency),
    wrongKeys,
    mode,
    limit,
  };
  return { ...p, sessions: [...p.sessions, session].slice(-MAX_SESSIONS) };
}
