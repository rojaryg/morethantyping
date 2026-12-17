import { describe, expect, it } from 'vitest';
import { formatAccuracy, formatConsistency, formatDate, formatDateShort, formatWpm } from './format';

describe('format (PRD bagian 8)', () => {
  it('WPM bulat, akurasi satu desimal dengan koma', () => {
    expect(formatWpm(17.6)).toBe('18');
    expect(formatAccuracy(95.8)).toBe('95,8');
    expect(formatAccuracy(100)).toBe('100,0');
    expect(formatConsistency(null)).toBe('-');
    expect(formatConsistency(73.6)).toBe('74');
  });

  it('tanggal seperti 17 Des 2026', () => {
    expect(formatDate('2026-12-17')).toBe('17 Des 2026');
    expect(formatDate('2026-01-05')).toBe('5 Jan 2026');
    expect(formatDateShort('2026-12-17')).toBe('17 Des');
    expect(formatDate('bukan tanggal')).toBe('bukan tanggal');
  });
});
