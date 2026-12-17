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

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

/** "2026-12-17" menjadi "17 Des 2026". Teks yang bukan tanggal dikembalikan apa adanya. */
export function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const month = MONTHS[Number(m[2]) - 1];
  if (!month) return iso;
  return `${Number(m[3])} ${month} ${m[1]}`;
}

/** "2026-12-17" menjadi "17 Des" untuk sumbu grafik. */
export function formatDateShort(iso: string): string {
  const full = formatDate(iso);
  return full === iso ? iso : full.replace(/ \d{4}$/, '');
}
