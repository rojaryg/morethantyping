import { describe, expect, it } from 'vitest';
import { charLabel, fingerName, keyByCode, locate, ROWS, shiftCodeFor } from './usLayout';

describe('peta jari (PRD bagian 9)', () => {
  it('menamai jari untuk tombol umum', () => {
    expect(fingerName('KeyG')).toBe('Telunjuk kiri');
    expect(fingerName('KeyJ')).toBe('Telunjuk kanan');
    expect(fingerName('KeyD')).toBe('Jari tengah kiri');
    expect(fingerName('KeyK')).toBe('Jari tengah kanan');
    expect(fingerName('KeyS')).toBe('Jari manis kiri');
    expect(fingerName('Period')).toBe('Jari manis kanan');
    expect(fingerName('KeyA')).toBe('Kelingking kiri');
    expect(fingerName('Semicolon')).toBe('Kelingking kanan');
    expect(fingerName('Space')).toBe('Jempol');
    expect(fingerName('Enter')).toBe('Kelingking kanan');
  });

  it('semua tombol punya jari', () => {
    for (const k of ROWS.flat()) expect(k.finger, k.code).toBeDefined();
  });

  it('tiap baris selebar 15 satuan (baris spasi dengan jarak kiri)', () => {
    for (const row of ROWS.slice(0, 4)) {
      expect(row.reduce((n, k) => n + k.width, 0)).toBeCloseTo(15, 5);
    }
  });

  it('home row: F dan J telunjuk, ASDF kiri, JKL; kanan', () => {
    for (const c of 'asdf') expect(keyByCode(`Key${c.toUpperCase()}`)?.hand).toBe('kiri');
    for (const c of 'jkl') expect(keyByCode(`Key${c.toUpperCase()}`)?.hand).toBe('kanan');
    expect(keyByCode('Semicolon')?.hand).toBe('kanan');
  });
});

describe('locate', () => {
  it('mencari tombol dan Shift untuk karakter', () => {
    expect(locate('g')).toEqual({ code: 'KeyG', shift: false });
    expect(locate('G')).toEqual({ code: 'KeyG', shift: true });
    expect(locate('!')).toEqual({ code: 'Digit1', shift: true });
    expect(locate(';')).toEqual({ code: 'Semicolon', shift: false });
    expect(locate(' ')).toEqual({ code: 'Space', shift: false });
    expect(locate('\n')).toEqual({ code: 'Enter', shift: false });
    expect(locate('é')).toBeUndefined();
  });

  it('Shift ada di tangan yang berlawanan (FR-3.4)', () => {
    expect(shiftCodeFor('KeyA')).toBe('ShiftRight');
    expect(shiftCodeFor('KeyJ')).toBe('ShiftLeft');
  });

  it('nama tombol untuk dibaca', () => {
    expect(charLabel(' ')).toBe('spasi');
    expect(charLabel('\n')).toBe('Enter');
    expect(charLabel('g')).toBe('G');
    expect(charLabel(';')).toBe(';');
  });
});
