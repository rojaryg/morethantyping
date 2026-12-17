import { formatDate } from '../format';

interface Props {
  values: number[];
  /** Tanggal tiap titik (YYYY-MM-DD), sama panjang dengan values. */
  dates: string[];
  domain: [number, number];
  ticks: number[];
  /** Cara menulis angka sumbu dan keterangan titik. */
  format: (v: number) => string;
  /** Satuan untuk keterangan titik, misalnya "WPM". */
  unit: string;
  /** Warna garis, token CSS. */
  color: string;
  /** Garis batas putus-putus, misalnya syarat lulus. */
  threshold?: { value: number; label: string };
  label: string;
}

// Lebar viewBox dekat lebar kartu, jadi teks sumbu tampil sekitar 12px.
const W = 340;
const H = 200;
const PAD = { l: 40, r: 12, t: 12, b: 30 };

/** Grafik garis sederhana. Tiap titik punya keterangan teks, jadi nilainya tidak hanya berupa warna. */
export function LineChart({ values, dates, domain, ticks, format, unit, color, threshold, label }: Props) {
  const [lo, hi] = domain;
  const plotW = W - PAD.l - PAD.r;
  const plotH = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (values.length === 1 ? plotW / 2 : (i / (values.length - 1)) * plotW);
  const y = (v: number) => PAD.t + (1 - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * plotH;
  const line = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t}>
          <line className="grid" x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} />
          <text className="tick" x={PAD.l - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">{format(t)}</text>
        </g>
      ))}
      {threshold && (
        <line className="threshold" x1={PAD.l} x2={W - PAD.r} y1={y(threshold.value)} y2={y(threshold.value)}>
          <title>{threshold.label}</title>
        </line>
      )}
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {values.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="4" fill={color}>
          <title>{`${formatDate(dates[i])}: ${format(v)} ${unit}`}</title>
        </circle>
      ))}
      <text className="tick" x={x(0)} y={H - 8} textAnchor={values.length === 1 ? 'middle' : 'start'}>{formatDate(dates[0])}</text>
      {values.length > 1 && (
        <text className="tick" x={x(values.length - 1)} y={H - 8} textAnchor="end">{formatDate(dates[dates.length - 1])}</text>
      )}
    </svg>
  );
}
