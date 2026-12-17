/** Keyboard laptop QWERTY US tanpa numpad, beserta jari yang menekan tiap tombol. */

export type FingerId = 'pinky' | 'ring' | 'middle' | 'indexL' | 'indexR' | 'thumb';
export type Hand = 'kiri' | 'kanan' | null;

export interface KeyDef {
  /** Nilai event.code, dipakai untuk menyorot posisi tombol. */
  code: string;
  label: string;
  /** Karakter tanpa Shift dan dengan Shift. */
  base?: string;
  shift?: string;
  /** Lebar dalam satuan tombol (1 = tombol huruf). */
  width: number;
  finger: FingerId;
  hand: Hand;
}

const FINGERS: Record<string, [FingerId, Hand]> = {};
function assign(finger: FingerId, hand: Hand, codes: string): void {
  for (const code of codes.split(' ')) FINGERS[code] = [finger, hand];
}
assign('pinky', 'kiri', 'Backquote Digit1 KeyQ KeyA KeyZ Tab CapsLock ShiftLeft');
assign('ring', 'kiri', 'Digit2 KeyW KeyS KeyX');
assign('middle', 'kiri', 'Digit3 KeyE KeyD KeyC');
assign('indexL', 'kiri', 'Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB');
assign('indexR', 'kanan', 'Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM');
assign('middle', 'kanan', 'Digit8 KeyI KeyK Comma');
assign('ring', 'kanan', 'Digit9 KeyO KeyL Period');
assign('pinky', 'kanan', 'Digit0 Minus Equal KeyP BracketLeft BracketRight Backslash Semicolon Quote Slash Enter Backspace ShiftRight');
assign('thumb', null, 'Space');

function key(code: string, label: string, width: number, base?: string, shift?: string): KeyDef {
  const [finger, hand] = FINGERS[code];
  return { code, label, base, shift, width, finger, hand };
}

function letters(chars: string): KeyDef[] {
  return chars.split('').map((c) => key(`Key${c.toUpperCase()}`, c.toUpperCase(), 1, c, c.toUpperCase()));
}

function pairs(spec: [string, string, string][]): KeyDef[] {
  return spec.map(([code, base, shift]) => key(code, base, 1, base, shift));
}

export const ROWS: KeyDef[][] = [
  [
    ...pairs([
      ['Backquote', '`', '~'], ['Digit1', '1', '!'], ['Digit2', '2', '@'], ['Digit3', '3', '#'],
      ['Digit4', '4', '$'], ['Digit5', '5', '%'], ['Digit6', '6', '^'], ['Digit7', '7', '&'],
      ['Digit8', '8', '*'], ['Digit9', '9', '('], ['Digit0', '0', ')'], ['Minus', '-', '_'], ['Equal', '=', '+'],
    ]),
    key('Backspace', 'Backspace', 2),
  ],
  [
    key('Tab', 'Tab', 1.5),
    ...letters('qwertyuiop'),
    ...pairs([['BracketLeft', '[', '{'], ['BracketRight', ']', '}']]),
    ...pairs([['Backslash', '\\', '|']]).map((k) => ({ ...k, width: 1.5 })),
  ],
  [
    key('CapsLock', 'Caps Lock', 1.75),
    ...letters('asdfghjkl'),
    ...pairs([['Semicolon', ';', ':'], ['Quote', "'", '"']]),
    key('Enter', 'Enter', 2.25),
  ],
  [
    key('ShiftLeft', 'Shift', 2.25),
    ...letters('zxcvbnm'),
    ...pairs([['Comma', ',', '<'], ['Period', '.', '>'], ['Slash', '/', '?']]),
    key('ShiftRight', 'Shift', 2.75),
  ],
  [key('Space', 'Spasi', 6.25)],
];

/** Lebar kosong di kiri baris spasi (satuan tombol), supaya spasi ada di tengah bawah. */
export const SPACE_ROW_OFFSET = 3.75;

const BY_CODE = new Map<string, KeyDef>(ROWS.flat().map((k) => [k.code, k]));

export function keyByCode(code: string): KeyDef | undefined {
  return BY_CODE.get(code);
}

export interface Location {
  code: string;
  /** Perlu menahan Shift. */
  shift: boolean;
}

const BY_CHAR = new Map<string, Location>();
for (const k of ROWS.flat()) {
  if (k.base) BY_CHAR.set(k.base, { code: k.code, shift: false });
  if (k.shift) BY_CHAR.set(k.shift, { code: k.code, shift: true });
}
BY_CHAR.set(' ', { code: 'Space', shift: false });
BY_CHAR.set('\n', { code: 'Enter', shift: false });

/** Posisi tombol untuk sebuah karakter, atau undefined jika tidak ada di keyboard US. */
export function locate(char: string): Location | undefined {
  return BY_CHAR.get(char);
}

/** Shift yang dipakai untuk tombol ini: di tangan yang berlawanan dengan jari yang menekan. */
export function shiftCodeFor(code: string): string {
  return keyByCode(code)?.hand === 'kiri' ? 'ShiftRight' : 'ShiftLeft';
}

const FINGER_NAMES: Record<FingerId, string> = {
  pinky: 'Kelingking',
  ring: 'Jari manis',
  middle: 'Jari tengah',
  indexL: 'Telunjuk',
  indexR: 'Telunjuk',
  thumb: 'Jempol',
};

/** Contoh: "Telunjuk kiri". Jempol tanpa sisi. */
export function fingerName(code: string): string {
  const k = keyByCode(code);
  if (!k) return '';
  return k.hand ? `${FINGER_NAMES[k.finger]} ${k.hand}` : FINGER_NAMES[k.finger];
}

/** Nama tombol untuk dibaca pengguna: spasi, Enter, huruf kapital, atau simbolnya. */
export function charLabel(char: string): string {
  if (char === ' ') return 'spasi';
  if (char === '\n') return 'Enter';
  return char.toUpperCase();
}

export const FINGER_LEGEND: { id: FingerId; label: string }[] = [
  { id: 'pinky', label: 'Kelingking' },
  { id: 'ring', label: 'Jari manis' },
  { id: 'middle', label: 'Jari tengah' },
  { id: 'indexL', label: 'Telunjuk kiri' },
  { id: 'indexR', label: 'Telunjuk kanan' },
  { id: 'thumb', label: 'Jempol' },
];
