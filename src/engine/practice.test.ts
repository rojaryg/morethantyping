import { describe, expect, it } from 'vitest';
import { buildPractice } from './practice';
import { drillWords } from '../data/curriculum';
import { WORDS } from '../data/words';

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const POOL = [...new Set([...drillWords(), ...WORDS.filter((w) => /^[a-z]+$/.test(w))])];
const keys = (s: string) => new Set(s.split('').concat(' '));
const setOf = (s: string) => new Set(s.split(''));

describe('buildPractice (FR-5.3)', () => {
  const allowed = new Set([...'fjurkdeicgn', ' ']);

  it('hanya memakai tombol yang sudah dipelajari dan memuat tombol bermasalah', () => {
    for (const key of ['g', 'u', 'k', 'n']) {
      const text = buildPractice(key, allowed, POOL, seeded(1))!;
      expect(text, key).toBeTruthy();
      for (const ch of text) expect(allowed.has(ch), `${key}: ${JSON.stringify(ch)}`).toBe(true);
      expect(text.includes(key)).toBe(true);
      expect(text.split(' ').length).toBeGreaterThanOrEqual(8);
    }
  });

  it('mendahulukan kata yang memuat tombol itu paling banyak', () => {
    const text = buildPractice('g', allowed, ['gg', 'ggg', 'fg', 'fj', 'gj', 'jg', 'fgf', 'gfg'], seeded(2))!;
    expect(text.split(' ').every((w) => w.includes('g'))).toBe(true);
  });

  it('memakai pola dari baris tengah jika kata kurang', () => {
    const only = new Set([...'fj', ' ']);
    const text = buildPractice('f', only, POOL, seeded(3))!;
    for (const ch of text) expect(only.has(ch)).toBe(true);
    expect(text.length).toBeGreaterThanOrEqual(30);
  });

  it('tombol yang belum dipelajari tidak dibuatkan latihan', () => {
    expect(buildPractice('z', allowed, POOL)).toBeNull();
    expect(buildPractice('1', allowed, POOL)).toBeNull();
  });

  it('tanda baca disisipkan di antara kata', () => {
    const al = new Set([...'fjurkdeicgntslobahvm.,', ' ']);
    const comma = buildPractice(',', al, POOL, seeded(4))!;
    expect(comma.split(',').length).toBeGreaterThan(3);
    for (const ch of comma) expect(al.has(ch)).toBe(true);
    const dot = buildPractice('.', al, POOL, seeded(5))!;
    expect(dot.endsWith('.')).toBe(true);
    expect(dot.includes(' .')).toBe(false);
  });

  it('spasi: kata pendek yang banyak, Enter: beberapa baris', () => {
    const al = new Set([...'fjurkdeicgntslobahvmwxqypz', ' ', '\n']);
    const space = buildPractice(' ', al, POOL, seeded(6))!;
    expect(space.split(' ').every((w) => w.length <= 3)).toBe(true);
    const enter = buildPractice('\n', al, POOL, seeded(7))!;
    expect(enter.split('\n')).toHaveLength(4);
    for (const ch of enter) expect(al.has(ch)).toBe(true);
  });

  it('hasil tetap sama untuk rng yang sama', () => {
    expect(buildPractice('g', allowed, POOL, seeded(9))).toBe(buildPractice('g', allowed, POOL, seeded(9)));
    expect(keys('ab').has('a')).toBe(true);
    expect(setOf('ab').size).toBe(2);
  });
});

describe('buildPractice untuk kapital, angka, dan simbol (tahap 2)', () => {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const stage2 = new Set([...letters, ...letters.toUpperCase(), ' ', '.', ',', ';', "'", '?', '!', '-', '"', ':', '(', ')', '/', '[', ']', ...'1234567890', ...'@#$%&*+=_']);

  it('setiap tombol tahap 2 menghasilkan teks yang memuat tombol itu dan hanya tombol yang sudah dipelajari', () => {
    for (const key of stage2) {
      if (key === ' ') continue;
      const text = buildPractice(key, stage2, POOL, seeded(11));
      expect(text, JSON.stringify(key)).toBeTruthy();
      expect(text!.includes(key), JSON.stringify(key)).toBe(true);
      for (const ch of text!) expect(stage2.has(ch), `${key}: ${JSON.stringify(ch)}`).toBe(true);
    }
  });

  it('kapital: kata berawalan kapital itu', () => {
    const text = buildPractice('K', stage2, POOL, seeded(12))!;
    expect(text.split(' ').every((w) => w.includes('K'))).toBe(true);
  });

  it('simbol berpasangan tidak dipakai sebelum dipelajari', () => {
    const al = new Set([...letters, ' ', ...'123']);
    expect(buildPractice('(', al, POOL)).toBeNull();
    expect(buildPractice('$', al, POOL, seeded(1))).toBeNull();
  });

  it('simbol yang butuh angka tidak dibuat tanpa angka', () => {
    const al = new Set([...letters, ' ', '%']);
    expect(buildPractice('%', al, POOL, seeded(1))).toBeNull();
  });
});

