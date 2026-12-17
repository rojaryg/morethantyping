import raw from './curriculum.json';

export interface Lesson {
  id: string;
  stage: 1 | 2 | 3;
  title: string;
  /** Tombol baru di pelajaran ini. "\n" berarti Enter. */
  newKeys: string[];
  drills: string[];
  /** Pemisah antar latihan. Bawaannya spasi; "\n" membuat tiap latihan berakhir dengan Enter. */
  joiner?: string;
}

export interface Stage {
  id: 1 | 2 | 3;
  title: string;
  /** Jumlah pelajaran yang direncanakan bila materinya belum ditulis. */
  planned?: number;
}

export const stages = raw.stages as Stage[];
export const lessons = raw.lessons as Lesson[];

export function lessonText(lesson: Lesson): string {
  return lesson.drills.join(lesson.joiner ?? ' ');
}

export function stageLessons(stage: number): Lesson[] {
  return lessons.filter((l) => l.stage === stage);
}

export function findLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

/** Nomor urut pelajaran di dalam tahapnya, mulai dari 1. */
export function lessonNumber(lesson: Lesson): number {
  return stageLessons(lesson.stage).findIndex((l) => l.id === lesson.id) + 1;
}

export function nextLesson(id: string): Lesson | undefined {
  const i = lessons.findIndex((l) => l.id === id);
  return i >= 0 ? lessons[i + 1] : undefined;
}

/** Kata dasar (tanpa tanda baca) dari semua latihan pelajaran, untuk menyusun latihan tombol bermasalah. */
export function drillWords(): string[] {
  const words = new Set<string>();
  for (const l of lessons) {
    for (const d of l.drills) {
      for (const raw of d.split(/\s+/)) {
        const w = raw.replace(/[.,;]+$/, '');
        if (/^[a-z]+$/.test(w)) words.add(w);
      }
    }
  }
  return [...words];
}
