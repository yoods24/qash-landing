// Run: node src/pricing.test.ts
import assert from 'node:assert/strict';
import { firstYear, message, nextYears, perMonth, quote, rp } from './pricing.ts';

assert.deepEqual([1, 2, 3, 5].map(perMonth), [250_000, 300_000, 450_000, 750_000]);
assert.deepEqual([1, 2, 3].map(firstYear), [2_500_000, 3_000_000, 4_800_000]); // the third: 150.000 x 12 on top
assert.deepEqual([1, 2, 3].map(nextYears), [3_000_000, 3_500_000, 5_300_000]);
assert.equal(rp(2_500_000), 'Rp2.500.000');
assert.deepEqual(quote({ billing: 'bulanan', outlets: 2, term: 6 }).total, ['Total 6 bulan', 'Rp1.800.000']);
assert.equal(quote({ billing: 'transaksi', outlets: 9, term: 3 }).total[1], 'Rp0');

const order = { billing: 'tahunan', outlets: 2, term: 3, name: 'Sari', business: 'Kopi & Roti', type: 'Coffee Shop', volume: '', features: ['HRM', 'Promo'] } as const;
assert.equal(message({ ...order, features: [...order.features] }), `Halo Qash, saya ingin berlangganan.

*Paket*
Paket: Tahunan
Jumlah outlet: 2
Bonus: 2 bulan gratis
*Total tahun pertama: Rp3.000.000*
Mulai tahun kedua Rp3.500.000 per tahun.

*Data usaha*
Nama: Sari
Nama usaha: Kopi & Roti
Jenis usaha: Coffee Shop

*Fitur tambahan*
- HRM
- Promo

Mohon dikonfirmasi. Terima kasih.`);
assert.ok(!message({ ...order, features: [] }).includes('Fitur tambahan'));
assert.match(message({ ...order, billing: 'transaksi', volume: '50-149 per hari', features: [] }), /Jenis usaha: Coffee Shop\nPerkiraan transaksi: 50-149 per hari\n/);
console.log('pricing ok');
