/** Suara ketik sintetis (FR-7.3). Tanpa berkas audio; AudioContext dibuat saat pertama dipakai. */

let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  return ctx;
}

/** Bunyi pendek. Benar: nada tinggi dan ringan. Salah: nada rendah yang lebih berat. */
export function playKey(correct: boolean): void {
  const c = context();
  if (!c) return;
  if (c.state === 'suspended') void c.resume();
  const now = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = correct ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(correct ? 880 : 180, now);
  osc.frequency.exponentialRampToValueAtTime(correct ? 520 : 110, now + 0.05);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(correct ? 0.08 : 0.14, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (correct ? 0.06 : 0.12));
  osc.connect(gain).connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.14);
}
