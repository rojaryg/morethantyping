/** Format tampilan: desimal memakai koma, WPM bilangan bulat, akurasi satu desimal. */

export function formatWpm(value: number): string {
  return String(Math.round(value));
}

export function formatAccuracy(value: number): string {
  return value.toFixed(1).replace('.', ',');
}

export function formatConsistency(value: number | null): string {
  return value === null ? '-' : String(Math.round(value));
}
