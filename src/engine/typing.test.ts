import { describe, expect, it } from 'vitest';
import { applyAction, createLesson, createTest, tick } from './typing';
import { computeResult } from './metrics';
import { buildView } from './layout';
import type { TypingState } from './types';

/** Mengetik deret karakter dengan jarak waktu tetap (ms). */
function type(s: TypingState, text: string, t0 = 1000, gap = 200): TypingState {
  let t = t0;
  for (const ch of text) {
    s = applyAction(s, ch === '\b' ? { type: 'backspace' } : { type: 'char', char: ch }, t);
    t += gap;
  }
  return s;
}

describe('pelajaran', () => {
  it('kursor tidak maju sebelum tombol benar ditekan (FR-1.2)', () => {
    let s = createLesson('fj jf');
    s = type(s, 'x');
    expect(s.cursor).toBe(0);
    expect(s.flagged).toBe(true);
    s = type(s, 'jj');
    expect(s.cursor).toBe(0);
    s = type(s, 'f');
    expect(s.cursor).toBe(1);
    expect(s.flagged).toBe(false);
  });

  it('menandai karakter salah di kursor dan mencatat tombol yang seharusnya (FR-1.1)', () => {
    let s = createLesson('fj');
    s = type(s, 'k');
    const [f] = buildView(s);
    expect(f.chars[0]).toMatchObject({ ch: 'f', status: 'wrong', caret: true });
    expect(s.wrongKeys).toEqual({ f: 1 });
    s = type(s, 'f');
    expect(buildView(s)[0].chars[0].status).toBe('correct');
  });

  it('spasi juga bisa salah dan dicatat sebagai spasi', () => {
    let s = createLesson('f j');
    s = type(s, 'ff');
    expect(s.cursor).toBe(1);
    expect(s.flagged).toBe(true);
    expect(s.wrongKeys).toEqual({ ' ': 1 });
  });

  it('selesai saat karakter terakhir benar, lalu mengabaikan ketikan lagi', () => {
    let s = createLesson('fj');
    s = type(s, 'fj');
    expect(s.status).toBe('finished');
    const after = type(s, 'f', 5000);
    expect(after).toBe(s);
  });

  it('Backspace diabaikan dalam pelajaran', () => {
    let s = createLesson('fj');
    s = type(s, 'f\b');
    expect(s.cursor).toBe(1);
  });

  it('waktu mulai dihitung dari karakter pertama (FR-6.3)', () => {
    let s = createLesson('fj');
    expect(s.startedAt).toBeNull();
    s = applyAction(s, { type: 'char', char: 'f' }, 5000);
    expect(s.startedAt).toBe(5000);
  });

  it('menghitung hasil seperti hitungan manual', () => {
    // Teks 10 karakter. Ketikan: 'k' salah dua kali (seharusnya spasi), jadi 12 tekanan, 10 benar.
    let s = createLesson('fff jjj fj');
    s = type(s, 'fffk jjjk fj', 0, 500);
    const r = computeResult(s);
    expect(r.presses).toBe(12);
    expect(r.correctPresses).toBe(10);
    expect(r.accuracy).toBeCloseTo((10 / 12) * 100, 5);
    expect(r.elapsedMs).toBe(5500);
    // wpm = 10 / 5 / (5.5 / 60)
    expect(r.wpm).toBeCloseTo(10 / 5 / (5.5 / 60), 5);
    // raw wpm = 12 / 5 / (5.5 / 60)
    expect(r.rawWpm).toBeCloseTo(12 / 5 / (5.5 / 60), 5);
    expect(r.wrongKeys).toEqual([{ key: ' ', count: 2 }]);
  });
});

describe('tes', () => {
  const words = ['the', 'cat', 'sat'];

  it('menandai benar, salah, dan huruf berlebih langsung (FR-1.1)', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'thx');
    const [w] = buildView(s);
    expect(w.chars.map((c) => c.status)).toEqual(['correct', 'correct', 'wrong', 'pending']);
    s = type(s, 'ee');
    expect(buildView(s)[0].chars.map((c) => c.status)).toEqual(['correct', 'correct', 'wrong', 'extra', 'extra', 'pending']);
  });

  it('Backspace menghapus karakter dan bisa kembali ke kata salah sebelumnya (FR-1.3)', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'thx cat');
    s = type(s, '\b\b\b\b'); // hapus 'cat', lalu spasi lewat kembali ke 'thx'
    expect(s.current).toBe(0);
    expect(s.typed[0]).toBe('thx');
    s = type(s, '\be');
    expect(s.typed[0]).toBe('the');
  });

  it('tidak kembali ke kata sebelumnya yang sudah benar', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'the \b');
    expect(s.current).toBe(1);
  });

  it('spasi saat kata kosong diabaikan dan tidak memulai waktu', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, ' ');
    expect(s.status).toBe('idle');
    expect(s.presses).toBe(0);
  });

  it('selesai tanpa spasi saat kata terakhir tepat', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'the cat sat');
    expect(s.status).toBe('finished');
    const r = computeResult(s);
    expect(r.correctChars).toBe(11);
    expect(r.accuracy).toBe(100);
  });

  it('kata salah tidak dihitung WPM tetapi dihitung raw WPM', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'thx cat sat', 0, 1000);
    const r = computeResult(s);
    // 'cat' (3) + spasi (1) + 'sat' (3) = 7
    expect(r.correctChars).toBe(7);
    expect(r.presses).toBe(11);
    expect(r.correctPresses).toBe(9); // 'thx' dan spasi setelahnya salah (2 salah)
    expect(r.elapsedMs).toBe(10000);
    expect(r.wpm).toBeCloseTo(7 / 5 / (10 / 60), 5);
    expect(r.rawWpm).toBeCloseTo(11 / 5 / (10 / 60), 5);
  });

  it('kesalahan yang sudah dihapus tetap dihitung di akurasi', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'tx\bhe');
    expect(s.presses).toBe(4);
    expect(s.correctPresses).toBe(3);
    expect(s.wrongKeys).toEqual({ h: 1 });
  });

  it('spasi sebelum kata selesai dihitung salah dan mencatat huruf yang terlewat', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'th ');
    expect(s.current).toBe(1);
    expect(s.presses).toBe(3);
    expect(s.correctPresses).toBe(2);
    expect(s.wrongKeys).toEqual({ e: 1 });
    expect(buildView(s)[0].chars.map((c) => c.status)).toEqual(['correct', 'correct', 'missed', 'pending']);
  });

  it('huruf berlebih dihitung salah tanpa mencatat tombol tertentu', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'thex');
    expect(s.presses).toBe(4);
    expect(s.correctPresses).toBe(3);
    expect(s.wrongKeys).toEqual({});
  });

  it('huruf berlebih dibatasi', () => {
    let s = createTest(['a'], { kind: 'words' });
    s = type(s, 'b'.repeat(30));
    expect(s.typed[0].length).toBe(11);
  });

  it('Ctrl+Backspace menghapus seluruh ketikan kata', () => {
    let s = createTest(words, { kind: 'words' });
    s = type(s, 'th');
    s = applyAction(s, { type: 'backspace', word: true }, 5000);
    expect(s.typed[0]).toBe('');
  });
});

describe('tes berwaktu', () => {
  it('berhenti saat waktu habis dan mengabaikan ketikan setelahnya', () => {
    let s = createTest(['aa', 'bb', 'cc'], { kind: 'time', seconds: 2 });
    s = type(s, 'aa b', 1000, 100);
    expect(s.status).toBe('running');
    expect(tick(s, 2500)).toBe(s);
    const done = tick(s, 3000);
    expect(done.status).toBe('finished');
    expect(done.finishedAt).toBe(3000);
    expect(applyAction(done, { type: 'char', char: 'b' }, 3100)).toBe(done);
  });

  it('ketikan yang datang setelah batas waktu menyelesaikan tes tanpa dihitung', () => {
    let s = createTest(['aa', 'bb'], { kind: 'time', seconds: 1 });
    s = applyAction(s, { type: 'char', char: 'a' }, 0);
    s = applyAction(s, { type: 'char', char: 'a' }, 1500);
    expect(s.status).toBe('finished');
    expect(s.presses).toBe(1);
    expect(computeResult(s).elapsedMs).toBe(1000);
  });
});

describe('Enter dalam pelajaran', () => {
  it('Enter adalah karakter baris baru yang harus ditekan, digambar sebagai panah dengan baris baru', () => {
    let s = createLesson('za\nzo');
    s = type(s, 'za');
    expect(s.cursor).toBe(2);
    s = type(s, 'x');
    expect(s.flagged).toBe(true);
    const view = buildView(s);
    expect(view.map((w) => w.chars.map((c) => c.ch).join(''))).toEqual(['za\u21B5', 'zo']);
    expect(view[0].breakAfter).toBe(true);
    expect(view[0].chars[2].status).toBe('wrong');
    s = type(s, '\nzo');
    expect(s.status).toBe('finished');
  });

  it('Enter diabaikan di tes', () => {
    let s = createTest(['ab'], { kind: 'words' });
    s = type(s, '\n');
    expect(s.status).toBe('idle');
    expect(s.presses).toBe(0);
  });
});
