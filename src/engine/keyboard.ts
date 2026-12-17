import type { TypingAction } from './types';

/** Bagian acara keyboard yang kita butuhkan (memudahkan pengujian). */
export interface KeyLike {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  repeat: boolean;
  isComposing?: boolean;
}

/**
 * Mengubah acara keydown menjadi aksi mengetik, atau null bila harus diabaikan.
 * Memakai `event.key` (karakter yang diketik), bukan posisi tombol.
 * Pintasan (Ctrl, Meta, Alt) diabaikan, termasuk Ctrl+V, supaya tempel tidak memasukkan apa pun.
 */
export function toAction(e: KeyLike): TypingAction | null {
  if (e.isComposing || e.key === 'Process' || e.key === 'Dead') return null;
  if (e.key === 'Backspace') {
    return { type: 'backspace', word: e.ctrlKey || e.altKey };
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return null;
  // Tombol yang ditahan tidak boleh menambah tekanan berulang.
  if (e.repeat) return null;
  // Enter menjadi karakter baris baru (dipakai pelajaran Z dan Enter).
  if (e.key === 'Enter') return { type: 'char', char: '\n' };
  if (e.key.length === 1) return { type: 'char', char: e.key };
  return null;
}
