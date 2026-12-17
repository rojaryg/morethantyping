import { describe, expect, it } from 'vitest';
import { toAction, type KeyLike } from './keyboard';

const k = (key: string, extra: Partial<KeyLike> = {}): KeyLike => ({
  key, ctrlKey: false, metaKey: false, altKey: false, repeat: false, ...extra,
});

describe('toAction', () => {
  it('membaca karakter, huruf besar, simbol, dan spasi', () => {
    expect(toAction(k('a'))).toEqual({ type: 'char', char: 'a' });
    expect(toAction(k('A'))).toEqual({ type: 'char', char: 'A' });
    expect(toAction(k('?'))).toEqual({ type: 'char', char: '?' });
    expect(toAction(k(' '))).toEqual({ type: 'char', char: ' ' });
  });

  it('mengabaikan tempel dan pintasan lain (FR-1.5)', () => {
    expect(toAction(k('v', { ctrlKey: true }))).toBeNull();
    expect(toAction(k('v', { metaKey: true }))).toBeNull();
    expect(toAction(k('Insert'))).toBeNull();
  });

  it('Enter menjadi karakter baris baru', () => {
    expect(toAction(k('Enter'))).toEqual({ type: 'char', char: '\n' });
    expect(toAction(k('Enter', { repeat: true }))).toBeNull();
  });

  it('mengabaikan tombol non-karakter dan tombol yang ditahan', () => {
    for (const key of ['Shift', 'CapsLock', 'Tab', 'Escape', 'ArrowLeft', 'Dead', 'Process']) {
      expect(toAction(k(key))).toBeNull();
    }
    expect(toAction(k('a', { repeat: true }))).toBeNull();
    expect(toAction(k('a', { isComposing: true }))).toBeNull();
  });

  it('Backspace boleh ditahan; Ctrl atau Alt menghapus satu kata', () => {
    expect(toAction(k('Backspace', { repeat: true }))).toEqual({ type: 'backspace', word: false });
    expect(toAction(k('Backspace', { ctrlKey: true }))).toEqual({ type: 'backspace', word: true });
  });
});
