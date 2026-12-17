/** Akurasi minimal (persen) agar pelajaran lulus. Kecepatan tidak mengunci. */
export const PASS_ACCURACY = 90;

/** Akurasi ditampilkan dengan satu desimal, jadi penilaian memakai angka yang sama. */
export function roundAccuracy(accuracy: number): number {
  return Math.round(accuracy * 10) / 10;
}

export function isPassed(accuracy: number): boolean {
  return roundAccuracy(accuracy) >= PASS_ACCURACY;
}

/** 0 jika belum lulus, 1 untuk lulus, 2 untuk akurasi 95%, 3 untuk akurasi 98%. */
export function starsFor(accuracy: number): 0 | 1 | 2 | 3 {
  const a = roundAccuracy(accuracy);
  if (a >= 98) return 3;
  if (a >= 95) return 2;
  return a >= PASS_ACCURACY ? 1 : 0;
}
