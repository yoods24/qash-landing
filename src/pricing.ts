// What Qash costs and the request a visitor sends us: the cards, the form's summary, and the WhatsApp message on /harga
// all read from here. No Astro imports, so `node src/pricing.test.ts` can check it.
export type Billing = 'bulanan' | 'tahunan' | 'transaksi';

export const billings: { value: Billing; name: string; tag?: string }[] = [
  { value: 'bulanan', name: 'Bulanan' },
  { value: 'tahunan', name: 'Tahunan', tag: '2 bulan gratis' },
  { value: 'transaksi', name: 'Per transaksi' },
];

/** How long a monthly subscription can run, in months; the first is the minimum. */
export const terms = [3, 6, 9];

/** Every outlet above two, per month. The yearly plan counts twelve of them: the free months are for the first two. */
export const EXTRA = 150_000;

const base = {
  month: [250_000, 300_000],
  firstYear: [2_500_000, 3_000_000],
  nextYears: [3_000_000, 3_500_000],
};
const cost = ([one, two]: number[], outlets: number, months: number) => (outlets === 1 ? one : two) + Math.max(0, outlets - 2) * EXTRA * months;

export const perMonth = (outlets: number) => cost(base.month, outlets, 1);
export const firstYear = (outlets: number) => cost(base.firstYear, outlets, 12);
export const nextYears = (outlets: number) => cost(base.nextYears, outlets, 12);

export const rp = (n: number) => `Rp${n.toLocaleString('id-ID')}`;

export interface Plan {
  billing: Billing;
  outlets: number;
  /** Months; only a monthly subscription has one. */
  term: number;
}

type Row = [label: string, value: string];

/** A plan in words: its lines, what it comes to, and what to know about later. */
export function quote({ billing, outlets, term }: Plan): { rows: Row[]; total: Row; note: string } {
  const count: Row = ['Jumlah outlet', String(outlets)];
  if (billing === 'transaksi')
    return {
      rows: [['Paket', 'Per transaksi'], count, ['Biaya', 'Rp1.000 per transaksi']],
      total: ['Biaya untuk usaha', rp(0)],
      note: 'Rp1.000 dibayar pelanggan lewat struk.',
    };
  if (billing === 'tahunan')
    return {
      rows: [['Paket', 'Tahunan'], count, ['Bonus', `2 bulan gratis${outlets > 2 ? ' untuk 2 outlet pertama' : ''}`]],
      total: ['Total tahun pertama', rp(firstYear(outlets))],
      note: `Mulai tahun kedua ${rp(nextYears(outlets))} per tahun.`,
    };
  return {
    rows: [['Paket', `Bulanan, ${term} bulan`], count, ['Harga', `${rp(perMonth(outlets))} per bulan`]],
    total: [`Total ${term} bulan`, rp(perMonth(outlets) * term)],
    note: '',
  };
}

export interface Order extends Plan {
  name: string;
  business: string;
  type: string;
  /** Transactions per day; only asked on the per-transaction plan, else empty. */
  volume: string;
  features: string[];
}

/** The WhatsApp message. Asterisks are WhatsApp's bold. */
export function message(o: Order): string {
  const { rows, total, note } = quote(o);
  const list = (all: Row[]) => all.map(([label, value]) => `${label}: ${value}`);
  return [
    o.billing === 'transaksi' ? 'Halo Qash, saya ingin memakai Qash dengan paket per transaksi.' : 'Halo Qash, saya ingin berlangganan.',
    '',
    '*Paket*',
    ...list(rows),
    `*${total[0]}: ${total[1]}*`,
    ...(note ? [note] : []),
    '',
    '*Data usaha*',
    ...list([['Nama', o.name], ['Nama usaha', o.business], ['Jenis usaha', o.type]]),
    ...(o.volume ? list([['Perkiraan transaksi', o.volume]]) : []),
    ...(o.features.length ? ['', '*Fitur tambahan*', ...o.features.map((f) => `- ${f}`)] : []),
    '',
    'Mohon dikonfirmasi. Terima kasih.',
  ].join('\n');
}
