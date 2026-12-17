import { Fragment, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type DragEvent, type KeyboardEvent, type RefObject } from 'react';
import { buildView, type CharView } from '../engine/layout';
import { toAction } from '../engine/keyboard';
import type { TypingAction, TypingState } from '../engine/types';

interface Props {
  state: TypingState;
  onAction: (action: TypingAction, now: number) => void;
  areaRef: RefObject<HTMLDivElement | null>;
  /** Tab di area ketik mengulang latihan (FR-7.6). Tanpa ini, Tab berpindah fokus seperti biasa. */
  onRestart?: () => void;
}

const noPaste = (e: ClipboardEvent | DragEvent) => e.preventDefault();

function charClass(c: CharView): string {
  return `ch ch-${c.status}${c.caret ? ' caret' : ''}`;
}

/** Area teks latihan. Menangkap keyboard saat difokus; tempel dan seret teks dimatikan. */
export function TypingArea({ state, onAction, areaRef, onRestart }: Props) {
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
    // Esc melepas fokus dari area ketik (FR-7.6). Tab mengulang latihan.
    if (e.key === 'Escape') {
      e.preventDefault();
      areaRef.current?.blur();
      return;
    }
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && onRestart) {
      e.preventDefault();
      onRestart();
      return;
    }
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
              <Fragment key={i}>
                <span className="word" data-active={w.active || undefined}>
                  {w.chars.map((c, j) => (
                    <span key={j} className={charClass(c)}>{c.ch}</span>
                  ))}
                </span>
                {w.breakAfter && <br />}
              </Fragment>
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
