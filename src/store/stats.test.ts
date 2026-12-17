import { describe, expect, it } from 'vitest';
import { defaultProgress, recordLesson, type SessionRecord } from './progress';
import { learnedKeys, problemKeys } from './stats';
import type { Result } from '../engine/types';

const session = (wrongKeys: Record<string, number>): SessionRecord => ({
  date: '2026-12-17', lessonId: 't1-01', wpm: 10, rawWpm: 10, accuracy: 90, consistency: null, wrongKeys,
});

describe('problemKeys (FR-5.2)', () => {
  it('menjumlahkan kesalahan dan mengurutkan dari yang terbanyak', () => {
    const list = problemKeys([session({ g: 2, c: 1 }), session({ g: 1, n: 3 }), session({})]);
    expect(list).toEqual([{ key: 'g', count: 3 }, { key: 'n', count: 3 }, { key: 'c', count: 1 }].sort((a, b) => b.count - a.count || a.key.localeCompare(b.key)));
  });

  it('hanya menghitung sesi terakhir dan membatasi jumlah', () => {
    const old = Array.from({ length: 5 }, () => session({ x: 9 }));
    const fresh = Array.from({ length: 20 }, () => session({ a: 1 }));
    expect(problemKeys([...old, ...fresh])).toEqual([{ key: 'a', count: 20 }]);
    const many = session(Object.fromEntries('abcdefgh'.split('').map((c, i) => [c, i + 1])));
    expect(problemKeys([many], 3).map((k) => k.key)).toEqual(['h', 'g', 'f']);
  });

  it('kosong tanpa sesi', () => {
    expect(problemKeys([])).toEqual([]);
  });
});

describe('learnedKeys', () => {
  const ok: Result = { wpm: 20, rawWpm: 20, accuracy: 100, consistency: null, elapsedMs: 1, correctChars: 1, presses: 1, correctPresses: 1, wrongKeys: [] };

  it('awal: tombol pelajaran pertama', () => {
    expect([...learnedKeys(defaultProgress())].sort()).toEqual([' ', 'f', 'j']);
  });

  it('menyertakan pelajaran yang lulus dan yang sedang dikerjakan', () => {
    const p = recordLesson(defaultProgress(), 't1-01', ok, new Date());
    const keys = learnedKeys(p);
    for (const k of 'fjurk ') expect(keys.has(k)).toBe(true);
    expect(keys.has('d')).toBe(false);
  });
});
