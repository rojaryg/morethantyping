import { lessons, type Lesson } from '../data/curriculum';
import type { Progress } from './progress';

export type LessonStatus = 'passed' | 'current' | 'locked';

/** Pelajaran terbuka jika itu yang pertama atau pelajaran sebelumnya sudah lulus (FR-2.4). */
export function isUnlocked(p: Progress, id: string): boolean {
  const i = lessons.findIndex((l) => l.id === id);
  if (i < 0) return false;
  return i === 0 || p.lessons[lessons[i - 1].id]?.passed === true;
}

/** Pelajaran pertama yang belum lulus, atau undefined jika semua yang tersedia sudah lulus. */
export function currentLesson(p: Progress): Lesson | undefined {
  return lessons.find((l) => !p.lessons[l.id]?.passed);
}

export function statusOf(p: Progress, id: string): LessonStatus {
  if (p.lessons[id]?.passed) return 'passed';
  return currentLesson(p)?.id === id ? 'current' : 'locked';
}
