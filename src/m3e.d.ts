/** Skrip design system (public/m3e/m3e.js) memasang objek global M3E. */
interface M3EGlobal {
  setTheme(mode: 'light' | 'dark' | 'system'): void;
  snackbar(message: string, action?: string, onAction?: () => void): void;
  refresh(): void;
}
interface Window {
  M3E?: M3EGlobal;
}
