import { useEffect } from 'react';

/** Setelah berhenti mengetik selama ini (ms), menu samping muncul lagi. */
export const FADE_IDLE_MS = 1200;

/**
 * Menandai `document.body.dataset.typing` selama pengguna mengetik, agar menu samping memudar (FR-7.2).
 * Hilang lagi saat mouse digerakkan atau tidak ada ketikan selama FADE_IDLE_MS.
 * `enabled` false mematikannya (misalnya di layar hasil).
 */
export function useTypingFade(enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    const body = document.body;
    let timer = 0;
    const clear = () => {
      window.clearTimeout(timer);
      delete body.dataset.typing;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || e.key === 'Escape' || e.key.length > 1 && e.key !== 'Backspace') return;
      body.dataset.typing = 'true';
      window.clearTimeout(timer);
      timer = window.setTimeout(clear, FADE_IDLE_MS);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('mousemove', clear);
    window.addEventListener('pointerdown', clear);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('mousemove', clear);
      window.removeEventListener('pointerdown', clear);
      clear();
    };
  }, [enabled]);
}
