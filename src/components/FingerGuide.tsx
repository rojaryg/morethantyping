import { Keyboard } from './Keyboard';

/** Penjelasan home row dan posisi tangan (FR-3.1). Dipakai di layar pengenalan dan dialog bantuan. */
export function FingerGuide() {
  return (
    <div className="guide">
      <div className="guide-text col">
        <p className="t-bl">
          Taruh jari kiri di <b>A S D F</b> dan jari kanan di <b>J K L ;</b>. Baris tengah ini disebut home row.
          Kedua jempol berada di spasi.
        </p>
        <p className="t-bl">
          Telunjukmu ada di <b>F</b> dan <b>J</b>. Dua tombol itu punya garis kecil, jadi jarimu bisa menemukannya
          tanpa melihat.
        </p>
        <p className="t-bl">
          Tiap jari menjaga tombol di kolomnya sendiri. Warna di keyboard menunjukkan jari mana yang menekan tombol
          itu. Setelah menekan, kembalikan jari ke home row.
        </p>
      </div>
      <Keyboard showHome />
    </div>
  );
}
