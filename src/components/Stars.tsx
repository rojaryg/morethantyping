interface Props {
  value: number;
  /** Ukuran ikon: bawaan 24px. */
  className?: string;
}

/** Tiga bintang, `value` yang terisi. Teks alternatifnya menyebut jumlahnya. */
export function Stars({ value, className = '' }: Props) {
  return (
    <span className="stars" role="img" aria-label={`${value} dari 3 bintang`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} className={`ic ${className}`} aria-hidden="true">
          <use href={n <= value ? '#i-star-fill' : '#i-star'} />
        </svg>
      ))}
    </span>
  );
}

/** Kalimat di bawah bintang: bintang yang didapat dan syarat bintang berikutnya. */
export function starsNote(stars: number): string {
  if (stars >= 3) return '3 dari 3 bintang. Bintang penuh.';
  if (stars === 2) return '2 dari 3 bintang. Capai akurasi 98% untuk 3 bintang.';
  if (stars === 1) return '1 dari 3 bintang. Capai akurasi 95% untuk 2 bintang.';
  return '';
}
