import { describe, expect, it } from 'vitest';
import { defaultProgress, loadProgress, localDate, MAX_SESSIONS, parseProgress, recordLesson, saveProgress, STORAGE_KEY } from './progress';
import { currentLesson, isUnlocked, statusOf } from './unlock';
import type { Result } from '../engine/types';

const result = (over: Partial<Result> = {}): Result => ({
  wpm: 14.4, rawWpm: 16.2, accuracy: 95.45, consistency: 71.3, elapsedMs: 60000,
  correctChars: 72, presses: 84, correctPresses: 80, wrongKeys: [{ key: 'j', count: 2 }], ...over,
});
const day = new Date(2026, 11, 17, 9, 30);

function memoryStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

describe('simpan dan muat', () => {
  it('bolak-balik tanpa kehilangan data (FR-5.1)', () => {
    const st = memoryStorage();
    let p = defaultProgress();
    p.settings.theme = 'dark';
    p.introSeen = true;
    p = recordLesson(p, 't1-01', result(), day);
    expect(saveProgress(p, st)).toBe(true);
    expect(loadProgress(st)).toEqual(p);
  });

  it('data kosong, rusak, atau versi lain memakai bawaan', () => {
    expect(parseProgress(null)).toEqual(defaultProgress());
    expect(parseProgress('{bukan json')).toEqual(defaultProgress());
    expect(parseProgress('[]')).toEqual(defaultProgress());
    expect(parseProgress(JSON.stringify({ version: 2, introSeen: true }))).toEqual(defaultProgress());
  });

  it('bagian yang rusak diganti bawaan, bagian yang benar dipertahankan', () => {
    const raw = JSON.stringify({
      version: 1,
      introSeen: true,
      settings: { theme: 'neon', sound: true, fontSize: 5, showKeyboard: 'ya' },
      lessons: { 't1-01': { passed: true, stars: 2, bestWpm: 14 }, rusak: 'x' },
      sessions: [{ date: '2026-12-17' }, { date: '2026-12-17', lessonId: 't1-01', wpm: 14, rawWpm: 16, accuracy: 95.5, consistency: 71, wrongKeys: { j: 2, k: 'x' } }],
    });
    const p = parseProgress(raw);
    expect(p.introSeen).toBe(true);
    expect(p.settings).toEqual({ theme: 'system', sound: true, fontSize: 32, showKeyboard: true });
    expect(Object.keys(p.lessons)).toEqual(['t1-01']);
    expect(p.sessions).toHaveLength(1);
    expect(p.sessions[0].wrongKeys).toEqual({ j: 2 });
  });

  it('penyimpanan yang menolak tidak membuat error', () => {
    const failing = { setItem: () => { throw new Error('penuh'); }, getItem: () => { throw new Error('ditolak'); } };
    expect(saveProgress(defaultProgress(), failing)).toBe(false);
    expect(loadProgress(failing)).toEqual(defaultProgress());
    expect(STORAGE_KEY).toBe('morethantyping:progress');
  });
});

describe('recordLesson', () => {
  it('menyimpan sesi dengan pembulatan sesuai PRD', () => {
    const p = recordLesson(defaultProgress(), 't1-01', result(), day);
    expect(p.sessions[0]).toEqual({
      date: '2026-12-17', lessonId: 't1-01', wpm: 14, rawWpm: 16, accuracy: 95.5, consistency: 71, wrongKeys: { j: 2 },
    });
    expect(p.lessons['t1-01']).toEqual({ passed: true, stars: 2, bestWpm: 14 });
  });

  it('lulus jika akurasi minimal 90% dan kecepatan tidak mengunci (FR-4.2)', () => {
    const slow = recordLesson(defaultProgress(), 't1-01', result({ wpm: 2, accuracy: 90 }), day);
    expect(slow.lessons['t1-01'].passed).toBe(true);
    const fail = recordLesson(defaultProgress(), 't1-01', result({ wpm: 80, accuracy: 89.94 }), day);
    expect(fail.lessons['t1-01']).toEqual({ passed: false, stars: 0, bestWpm: 0 });
  });

  it('status lulus dan nilai terbaik tidak turun saat mengulang', () => {
    let p = recordLesson(defaultProgress(), 't1-01', result({ wpm: 30, accuracy: 99 }), day);
    p = recordLesson(p, 't1-01', result({ wpm: 10, accuracy: 50 }), day);
    expect(p.lessons['t1-01']).toEqual({ passed: true, stars: 3, bestWpm: 30 });
    expect(p.sessions).toHaveLength(2);
  });

  it('membatasi riwayat', () => {
    let p = defaultProgress();
    for (let i = 0; i < MAX_SESSIONS + 5; i++) p = recordLesson(p, 't1-01', result(), day);
    expect(p.sessions).toHaveLength(MAX_SESSIONS);
  });

  it('tanggal memakai waktu lokal', () => {
    expect(localDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('membuka pelajaran (FR-2.4, FR-2.5)', () => {
  it('hanya pelajaran pertama yang terbuka di awal', () => {
    const p = defaultProgress();
    expect(isUnlocked(p, 't1-01')).toBe(true);
    expect(isUnlocked(p, 't1-02')).toBe(false);
    expect(currentLesson(p)?.id).toBe('t1-01');
    expect(statusOf(p, 't1-01')).toBe('current');
    expect(statusOf(p, 't1-02')).toBe('locked');
  });

  it('lulus membuka berikutnya, dan yang lulus bisa diulang', () => {
    const p = recordLesson(defaultProgress(), 't1-01', result(), day);
    expect(isUnlocked(p, 't1-02')).toBe(true);
    expect(isUnlocked(p, 't1-03')).toBe(false);
    expect(isUnlocked(p, 't1-01')).toBe(true);
    expect(statusOf(p, 't1-01')).toBe('passed');
    expect(currentLesson(p)?.id).toBe('t1-02');
  });

  it('id tak dikenal tidak terbuka', () => {
    expect(isUnlocked(defaultProgress(), 'x')).toBe(false);
  });
});

describe('latihan tombol', () => {
  it('menambah riwayat tanpa mengubah status pelajaran', async () => {
    const { recordPractice, PRACTICE_ID } = await import('./progress');
    const p = recordPractice(defaultProgress(), result(), day);
    expect(p.lessons).toEqual({});
    expect(p.sessions[0].lessonId).toBe(PRACTICE_ID);
    expect(p.sessions[0].accuracy).toBe(95.5);
  });
});

describe('tes cepat', () => {
  it('menambah riwayat dengan mode dan batas, tanpa mengubah pelajaran', async () => {
    const { recordQuick, QUICK_ID } = await import('./progress');
    const p = recordQuick(defaultProgress(), result(), 'time', 30, day);
    expect(p.lessons).toEqual({});
    expect(p.sessions[0]).toMatchObject({ lessonId: QUICK_ID, mode: 'time', limit: 30, wpm: 14 });
  });

  it('mode dan batas ikut tersimpan dan terbaca kembali, dan data rusak diabaikan', async () => {
    const { recordQuick } = await import('./progress');
    const p = recordQuick(defaultProgress(), result(), 'words', 25, day);
    const back = parseProgress(JSON.stringify(p));
    expect(back.sessions[0]).toMatchObject({ mode: 'words', limit: 25 });
    const bad = JSON.parse(JSON.stringify(p));
    bad.sessions[0].mode = 'lainnya';
    expect(parseProgress(JSON.stringify(bad)).sessions[0].mode).toBeUndefined();
  });
});
