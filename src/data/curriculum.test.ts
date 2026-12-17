import { describe, expect, it } from 'vitest';
import { lessons, lessonText, stageLessons } from './curriculum';
import { locate } from '../keyboard/usLayout';

const TITLES = [
  'F, J, spasi', 'U, R, K', 'D, E, I', 'C, G, N', 'Ulangan 1', 'T, S, L', 'O, B, A', 'V, H, M',
  'Titik dan koma', 'Ulangan 2', 'W, X, ;', 'Q, Y, P', 'Z, Enter', 'Ujian tahap 1',
];

describe('kurikulum tahap 1 (FR-2.1)', () => {
  const stage1 = stageLessons(1);

  it('berisi 14 pelajaran sesuai urutan di PRD', () => {
    expect(stage1.map((l) => l.title)).toEqual(TITLES);
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
  });

  it('tiap pelajaran hanya memakai tombol yang sudah dipelajari', () => {
    const learned = new Set<string>();
    for (const l of stage1) {
      l.newKeys.forEach((k) => learned.add(k));
      for (const ch of lessonText(l)) {
        expect(learned.has(ch), `pelajaran "${l.title}" memakai "${JSON.stringify(ch)}" yang belum dipelajari`).toBe(true);
      }
    }
  });

  it('tiap pelajaran melatih semua tombol barunya', () => {
    for (const l of stage1) {
      const text = lessonText(l);
      for (const k of l.newKeys) expect(text.includes(k), `${l.title}: ${JSON.stringify(k)}`).toBe(true);
    }
  });

  it('semua huruf a sampai z dipelajari dan diujikan di ujian tahap 1', () => {
    const exam = lessonText(stage1[13]);
    for (const c of 'abcdefghijklmnopqrstuvwxyz') expect(exam.includes(c), c).toBe(true);
  });

  it('panjang teks wajar dan baris Enter muat di area ketik', () => {
    for (const l of stage1) {
      const text = lessonText(l);
      expect(text.length).toBeGreaterThanOrEqual(60);
      expect(text.length).toBeLessThanOrEqual(220);
      expect(text.startsWith(' ') || text.endsWith(' ') || text.includes('  ')).toBe(false);
      // Baris yang diakhiri Enter tidak boleh melewati lebar area ketik (sekitar 50 karakter).
      if (l.joiner === '\n') for (const line of text.split('\n')) expect(line.length).toBeLessThanOrEqual(50);
    }
  });

  it('semua karakter ada di keyboard US', () => {
    for (const l of stage1) for (const ch of lessonText(l)) expect(locate(ch), JSON.stringify(ch)).toBeDefined();
  });
});
