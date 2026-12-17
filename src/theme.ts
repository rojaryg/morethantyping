import type { ThemeSetting } from './store/progress';

/** Memasang tema lewat design system. M3E juga menyimpannya sendiri agar tidak berkedip saat dimuat. */
export function applyTheme(theme: ThemeSetting): void {
  window.M3E?.setTheme(theme);
}
