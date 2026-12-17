import { useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type DragEvent, type KeyboardEvent, type RefObject } from 'react';
import { buildView, type CharView } from '../engine/layout';
import { toAction } from '../engine/keyboard';
import type { TypingAction, TypingState } from '../engine/types';

interface Props {
  state: TypingState;
  onAction: (action: TypingAction, now: number) => void;
  areaRef: RefObject<HTMLDivElement | null>;
}

const noPaste = (e: ClipboardEvent | DragEvent) => e.preventDefault();

function charClass(c: CharView): string {
  return `ch ch-${c.status}${c.caret ? ' caret' : ''}`;
}

/** Area teks latihan. Menangkap keyboard saat difokus; tempel dan seret teks dimatikan. */
export function TypingArea({ state, onAction, areaRef }: Props) {
  const [caps, setCaps] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);
  const view = useMemo(() => buildView(state), [state]);

  // Gulirkan teks supaya baris aktif ada di baris kedua dari tiga baris yang terlihat.
  useLayoutEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    const lineHeight = parseFloat(getComputedStyle(flow).lineHeight);
    const active = flow.querySelector<HTMLElement>('[data-active]');
    const line = active ? Math.round(active.offsetTop / lineHeight) : 0;
    flow.style.transform = `translateY(${-Math.max(0, line - 1) * lineHeight}px)`;
  }, [view]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    setCaps(e.getModifierState('CapsLock'));
    const action = toAction({
      key: e.key,
      ctrlKey: e.ctrlKey,
      metaKey: e.metaKey,
      altKey: e.altKey,
      repeat: e.repeat,
      isComposing: e.nativeEvent.isComposing,
    });
    if (!action) return;
    // Cegah spasi menggulir halaman dan karakter memicu pencarian cepat browser.
    e.preventDefault();
    onAction(action, e.timeStamp);
  }

  return (
    <div className="typing-wrap">
      <div
        ref={areaRef}
        className="typing"
        tabIndex={0}
        role="application"
        aria-label="Area mengetik. Tekan tombol di keyboard untuk mulai."
        onKeyDown={onKeyDown}
        onKeyUp={(e) => setCaps(e.getModifierState('CapsLock'))}
        onBlur={() => setCaps(false)}
        onPaste={noPaste}
        onCut={noPaste}
        onDrop={noPaste}
        onDragOver={noPaste}
      >
        <div className="typing-viewport" aria-hidden="true">
          <div className="typing-flow" ref={flowRef}>
            {view.map((w, i) => (
              <span key={i} className="word" data-active={w.active || undefined}>
                {w.chars.map((c, j) => (
                  <span key={j} className={charClass(c)}>{c.ch}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className="typing-hint t-tm">Klik di sini untuk mulai mengetik</div>
      </div>
      <div className="typing-notice">
        {caps && (
          <div role="status" className="pill warn t-tm">
            <svg className="ic ic20" aria-hidden="true"><use href="#i-warning" /></svg>
            Caps Lock aktif. Matikan agar huruf terbaca benar.
          </div>
        )}
      </div>
    </div>
  );
}
