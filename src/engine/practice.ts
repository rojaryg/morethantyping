/** Menyusun teks latihan dari tombol yang sering salah (FR-5.3). */

const WORDS_TARGET = 14;
const HOME_LETTERS = ['f', 'j'];

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function count(word: string, key: string): number {
  return word.split(key).length - 1;
}

/** Mengulang daftar kata sampai jumlahnya cukup. */
function pad(words: string[], min: number): string[] {
  if (words.length === 0) return words;
  const out = words.slice();
  for (let i = 0; out.length < min; i++) out.push(words[i % words.length]);
  return out;
}

/**
 * Teks latihan untuk satu tombol, hanya memakai tombol di `allowed` (yang sudah dipelajari).
 * `pool` adalah kata dasar yang boleh dipakai. Mengembalikan null jika tombolnya belum dipelajari
 * atau tidak ada bahan yang cocok.
 */
export function buildPractice(
  key: string,
  allowed: ReadonlySet<string>,
  pool: readonly string[],
  rng: () => number = Math.random,
): string | null {
  if (!allowed.has(key)) return null;
  const usable = pool.filter((w) => [...w].every((c) => allowed.has(c)));

  if (/^[a-z]$/.test(key)) {
    const withKey = usable.filter((w) => w.includes(key));
    // Kata dengan tombol itu paling banyak didahulukan; urutan acak di antara yang sama.
    const best = shuffle(withKey, rng)
      .sort((a, b) => count(b, key) - count(a, key))
      .slice(0, 10);
    let words = best;
    if (words.length < 6) {
      // Bahan kurang: pola dari tombol itu dan baris tengah yang pasti sudah dikenal.
      const homes = HOME_LETTERS.filter((h) => allowed.has(h) && h !== key);
      const patterns = [key.repeat(3)];
      for (const h of homes) patterns.push(`${key}${h}${key}`, `${h}${key}${h}`, `${key}${h}`, `${h}${key}`);
      words = [...words, ...patterns];
    }
    return shuffle(pad(words, 8), rng).slice(0, WORDS_TARGET).join(' ');
  }

  if (key === ' ') {
    const short = usable.filter((w) => w.length <= 3);
    if (short.length === 0) return null;
    return shuffle(pad(short, 16), rng).slice(0, 16).join(' ');
  }

  if (key === '\n') {
    const short = usable.filter((w) => w.length <= 4);
    if (short.length < 3) return null;
    const lines: string[] = [];
    for (let i = 0; i < 4; i++) lines.push(shuffle(short, rng).slice(0, 3).join(' '));
    return lines.join('\n');
  }

  if (key === '.' || key === ',' || key === ';') {
    if (usable.length === 0) return null;
    const words = shuffle(pad(usable, 12), rng).slice(0, 12);
    const every = key === '.' ? 3 : 2;
    return words.map((w, i) => ((i + 1) % every === 0 || i === words.length - 1 ? w + key : w)).join(' ');
  }

  return null;
}
