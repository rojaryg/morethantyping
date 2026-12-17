import { describe, expect, it } from 'vitest';
import { accuracyPercent, consistency, perMinute } from './metrics';

describe('rumus', () => {
  it('WPM = karakter / 5 per menit', () => {
    expect(perMinute(50, 60000)).toBe(10);
    expect(perMinute(25, 30000)).toBe(10);
    expect(perMinute(10, 0)).toBe(0);
  });

  it('akurasi = tekanan benar / semua tekanan', () => {
    expect(accuracyPercent(95, 100)).toBe(95);
    expect(accuracyPercent(0, 0)).toBe(0);
  });

  it('konsistensi 100 untuk ritme rata dan lebih rendah untuk ritme naik turun', () => {
    // 3 karakter tiap detik selama 5 detik
    const even = Array.from({ length: 15 }, (_, i) => 100 + Math.floor(i / 3) * 1000 + (i % 3) * 300);
    expect(consistency(even, 5000)).toBeCloseTo(100, 5);
    // 10 karakter di detik pertama, lalu 1 tiap detik
    const uneven = [
      ...Array.from({ length: 10 }, (_, i) => i * 90),
      1500, 2500, 3500, 4500,
    ];
    const value = consistency(uneven, 5000)!;
    expect(value).toBeGreaterThan(0);
    expect(value).toBeLessThan(50);
  });

  it('konsistensi kosong jika kurang dari 2 detik', () => {
    expect(consistency([0, 100, 200], 1999)).toBeNull();
  });
});
