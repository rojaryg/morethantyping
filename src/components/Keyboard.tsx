import { FINGER_LEGEND, ROWS, SPACE_ROW_OFFSET, shiftCodeFor, type Location } from '../keyboard/usLayout';

const HOME_KEYS = new Set(['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon']);
const MARKED_KEYS = new Set(['KeyF', 'KeyJ']);

interface Props {
  /** Tombol yang harus ditekan berikutnya. */
  next?: Location | null;
  /** Nama tombol berikutnya untuk pembaca layar. */
  nextLabel?: string;
  /** Beri penanda tebal pada baris tengah (untuk layar pengenalan). */
  showHome?: boolean;
  legend?: boolean;
}

/** Keyboard QWERTY US berwarna sesuai jari. Hanya gambar, tidak bisa diklik. */
export function Keyboard({ next, nextLabel, showHome = false, legend = true }: Props) {
  const lit = new Set<string>();
  if (next) {
    lit.add(next.code);
    if (next.shift) lit.add(shiftCodeFor(next.code));
  }
  const label = 'Keyboard berwarna sesuai jari' + (next && nextLabel ? `. Tombol berikutnya: ${nextLabel}` : '');

  return (
    <div className="kb-wrap">
      <div className="kb" role="img" aria-label={label}>
        {ROWS.map((row, i) => (
          <div className="kb-row" key={i}>
            {i === ROWS.length - 1 && <div style={{ width: `calc(var(--kb-u) * ${SPACE_ROW_OFFSET})` }} />}
            {row.map((k) => (
              <div
                key={k.code}
                className="key"
                data-finger={k.finger}
                data-next={lit.has(k.code) || undefined}
                data-home={(showHome && HOME_KEYS.has(k.code)) || undefined}
                style={{ width: `calc(var(--kb-u) * ${k.width} - var(--kb-gap))` }}
              >
                <span>{k.label}</span>
                {MARKED_KEYS.has(k.code) && <span className="mark" />}
              </div>
            ))}
          </div>
        ))}
      </div>
      {legend && (
        <ul className="legend t-ls">
          {FINGER_LEGEND.map((f) => (
            <li key={f.id}>
              <span className="swatch" data-finger={f.id} aria-hidden="true" />
              {f.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
