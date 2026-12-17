import { FingerGuide } from '../components/FingerGuide';

interface Props {
  onBack: () => void;
  onStart: () => void;
}

/** Pengenalan posisi jari. Muncul otomatis sebelum pelajaran pertama (FR-3.1). */
export function Intro({ onBack, onStart }: Props) {
  return (
    <>
      <header className="appbar">
        <div className="bar">
          <button type="button" className="ib sl" aria-label="Kembali ke Beranda" onClick={onBack}>
            <svg className="ic" aria-hidden="true"><use href="#i-arrow_back" /></svg>
          </button>
          <div className="ttl t-tl">Posisi jari</div>
        </div>
      </header>
      <main className="page wide intro">
        <h1 className="t-hm emph">Mulai dari home row</h1>
        <FingerGuide />
        <div className="row">
          <button type="button" className="btn sl filled" autoFocus onClick={onStart}>
            Mulai latihan
          </button>
        </div>
      </main>
    </>
  );
}
