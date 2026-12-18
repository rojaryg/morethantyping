import { describe, expect, it } from 'vitest';
import { lessons, lessonText, stageLessons } from './curriculum';
import { locate } from '../keyboard/usLayout';


const STAGE1 = [
  'F, J, spasi', 'U, R, K', 'D, E, I', 'C, G, N', 'Ulangan 1', 'T, S, L', 'O, B, A', 'V, H, M',
  'Titik dan koma', 'Ulangan 2', 'W, X, ;', 'Q, Y, P', 'Z, Enter', 'Ujian tahap 1',
];
const STAGE2 = ['Shift dan kapital', "' ? ! -", '" : ( ) / [ ]', 'Angka 1 sampai 0', '@ # $ % & * + = _'];
const STAGE3 = ['Kata yang sering dipakai', 'Kalimat pendek', 'Paragraf pendek', 'Latihan kecepatan', 'Ujian akhir'];

describe('kurikulum (FR-2.1, FR-2.2, FR-2.3)', () => {
  it('urutannya sesuai PRD: 14 + 5 + 5 pelajaran', () => {
    expect(stageLessons(1).map((l) => l.title)).toEqual(STAGE1);
    expect(stageLessons(2).map((l) => l.title)).toEqual(STAGE2);
    expect(stageLessons(3).map((l) => l.title)).toEqual(STAGE3);
    expect(lessons.map((l) => l.stage)).toEqual([...lessons.map((l) => l.stage)].sort());
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
  });

  it('tiap pelajaran hanya memakai tombol yang sudah dipelajari', () => {
    const learned = new Set<string>();
    for (const l of lessons) {
      l.newKeys.forEach((k) => learned.add(k));
      for (const ch of lessonText(l)) {
        expect(learned.has(ch), `"${l.title}" memakai ${JSON.stringify(ch)} yang belum dipelajari`).toBe(true);
      }
    }
  });

  it('tiap pelajaran melatih semua tombol barunya', () => {
    for (const l of lessons) {
      const text = lessonText(l);
      for (const k of l.newKeys) expect(text.includes(k), `${l.title}: ${JSON.stringify(k)}`).toBe(true);
    }
  });

  it('tombol baru tidak diulang di pelajaran lain', () => {
    const seen = new Map<string, string>();
    for (const l of lessons) {
      for (const k of l.newKeys) {
        expect(seen.has(k), `${JSON.stringify(k)} di ${l.title} dan ${seen.get(k)}`).toBe(false);
        seen.set(k, l.title);
      }
    }
  });

  it('tahap 1 mengajarkan semua huruf kecil, tahap 2 kapital, angka, dan simbol', () => {
    const keys = (stage: number) => new Set(stageLessons(stage).flatMap((l) => l.newKeys));
    for (const c of 'abcdefghijklmnopqrstuvwxyz') expect(keys(1).has(c), c).toBe(true);
    for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') expect(keys(2).has(c), c).toBe(true);
    for (const c of '1234567890\'?!-":()/[]@#$%&*+=_') expect(keys(2).has(c), c).toBe(true);
  });

  it('ujian tahap 1 memuat semua huruf a sampai z', () => {
    const exam = lessonText(stageLessons(1)[13]);
    for (const c of 'abcdefghijklmnopqrstuvwxyz') expect(exam.includes(c), c).toBe(true);
  });

  it('ujian akhir memuat kapital, angka, dan tanda baca', () => {
    const exam = lessonText(stageLessons(3)[4]);
    expect(exam).toMatch(/[A-Z]/);
    expect(exam).toMatch(/[0-9]/);
    expect(exam).toMatch(/[.,;:!?'"()%&@-]/);
  });

  it('panjang teks wajar dan baris Enter muat di area ketik', () => {
    for (const l of lessons) {
      const text = lessonText(l);
      expect(text.length, l.title).toBeGreaterThanOrEqual(60);
      expect(text.length, l.title).toBeLessThanOrEqual(l.stage === 1 ? 220 : 400);
      expect(text.startsWith(' ') || text.endsWith(' ') || text.includes('  '), l.title).toBe(false);
      // Baris yang diakhiri Enter tidak boleh melewati lebar area ketik (sekitar 50 karakter).
      if (l.joiner === '\n') for (const line of text.split('\n')) expect(line.length, `${l.title}: ${line}`).toBeLessThanOrEqual(50);
    }
  });

  it('semua karakter ada di keyboard US', () => {
    for (const l of lessons) for (const ch of lessonText(l)) expect(locate(ch), JSON.stringify(ch)).toBeDefined();
  });
});
