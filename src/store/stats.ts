import { lessons } from '../data/curriculum';
import type { Progress, SessionRecord } from './progress';
import { currentLesson } from './unlock';

/** Jumlah sesi terakhir yang dipakai untuk menghitung tombol bermasalah. */
export const RECENT_SESSIONS = 20;
/** Jumlah sesi terakhir yang digambar di grafik. */
export const CHART_SESSIONS = 30;

export interface ProblemKey {
  key: string;
  count: number;
}

/** Tombol yang paling sering salah di sesi terakhir, urut dari yang terbanyak. */
export function problemKeys(sessions: SessionRecord[], limit = 5, recent = RECENT_SESSIONS): ProblemKey[] {
  const totals = new Map<string, number>();
  for (const s of sessions.slice(-recent)) {
    for (const [key, n] of Object.entries(s.wrongKeys)) totals.set(key, (totals.get(key) ?? 0) + n);
  }
  return [...totals]
    .map(([key, count]) => ({ key, count }))
    .filter((k) => k.count > 0)
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .slice(0, limit);
}

/** Tombol yang sudah dipelajari: milik pelajaran yang lulus dan pelajaran yang sedang dikerjakan. */
export function learnedKeys(p: Progress): Set<string> {
  const current = currentLesson(p);
  const keys = new Set<string>();
  for (const l of lessons) {
    l.newKeys.forEach((k) => keys.add(k));
    if (l.id === current?.id) break;
  }
  return keys;
}

export function recentSessions(p: Progress, n = CHART_SESSIONS): SessionRecord[] {
  return p.sessions.slice(-n);
}
