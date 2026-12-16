// The modules an outlet can switch on or off, as the app lists them. A business type's page recommends six
// (ModuleTiles.astro) and offers the rest (AddonRow.astro); every one opens in ModuleSheet.astro, with the steps and
// pictures from guides.ts. All of them are part of every account (see /harga). What they say was checked against the
// app's own screens and wording.
import { icons } from './features';
import { guides, type Step } from './guides';
import type { Shot } from './features';

interface Entry {
  name: string;
  icon: string;
  /** Under its picture among the recommended ones. */
  text: string;
  /** The same on one line, about 36 characters, under its picture among the add-ons. */
  short: string;
  /** Heading of the list of steps, when it is not about the owner. */
  can?: string;
  /** Where the site tells more about it, once there is such a page. */
  href?: string;
}

export interface Module extends Entry {
  shot: Shot;
  steps: Step[];
}

const modules = {
  pos: {
    name: 'POS kasir', icon: icons.register, href: '/fitur/pos', can: 'Yang bisa dilakukan kasir',
    text: 'Layar kasir di tablet atau laptop, dari buka register sampai tutup kas.',
    short: 'Layar kasir dari buka sampai tutup.',
  },
  stok: {
    name: 'Manajemen stok', icon: icons.stock, href: '/fitur/inventaris',
    text: 'Setiap penjualan memotong bahan sesuai resepnya, jadi HPP dan sisa stok selalu terbaru.',
    short: 'Stok terpotong di setiap penjualan.',
  },
  'add-on': {
    name: 'Add-on produk', icon: icons.orders,
    text: 'Tambahan berbayar yang dibuat sekali, lalu dipasang ke produk mana pun.',
    short: 'Tambahan berbayar di tiap produk.',
  },
  promo: {
    name: 'Promo & diskon', icon: icons.promo, href: '/fitur/promo',
    text: 'Diskon per produk atau per nota, dengan jadwal, kuota, dan kode promo.',
    short: 'Diskon dengan jadwal dan kuota.',
  },
  bundling: {
    name: 'Bundling', icon: icons.gift,
    text: 'Beberapa menu dengan satu harga, dan labanya terlihat sebelum paketnya dijual.',
    short: 'Beberapa produk dengan satu harga.',
  },
  laporan: {
    name: 'Laporan & analitik', icon: icons.reports, href: '/fitur/pos#laporan-kasir',
    text: 'Penjualan, jam tersibuk, dan produk terlaris, tanpa rekap di akhir hari.',
    short: 'Penjualan, tren, dan yang terlaris.',
  },
  website: {
    name: 'Design Studio', icon: icons.studio, href: '/fitur/design-studio',
    text: 'Website dengan nama brand Anda. Foto, teks, dan halamannya diubah tanpa developer.',
    short: 'Website brand Anda, tanpa developer.',
  },
  hrm: {
    name: 'HRM lengkap', icon: icons.users, href: '/fitur/hrm',
    text: 'Roster, cuti, lembur, dan slip gaji dari satu data karyawan yang sama.',
    short: 'Roster, cuti, lembur, sampai slip gaji.',
  },
  'pesan-online': {
    name: 'Pesan QR & online', icon: icons.qr, href: '/fitur/design-studio#pesan-online',
    text: 'Tamu memindai QR, memilih menu, lalu membayar dari ponselnya sendiri.',
    short: 'Tamu pesan dan bayar dari ponselnya.',
  },
  absensi: {
    name: 'Absensi', icon: icons.attendance, href: '/fitur/kehadiran',
    text: 'Staf absen dari ponsel di area outlet, dengan lokasi dan selfie sebagai buktinya.',
    short: 'Absen dengan lokasi dan selfie.',
  },
  'layar-dapur': {
    name: 'Layar dapur', icon: icons.kitchen, href: '/fitur/pelayan-dapur#layar-dapur', can: 'Yang bisa dilakukan dapur',
    text: 'Tiket masuk ke stasiun yang memasak, lengkap dengan catatan dan hitungan waktunya.',
    short: 'Tiket per stasiun, baru sampai siap.',
  },
  meja: {
    name: 'Manajemen meja', icon: icons.tables, href: '/fitur/pesanan#denah-meja',
    text: 'Denah sesuai ruangan Anda, lengkap dengan reservasi dan daftar tunggu.',
    short: 'Denah, daftar tunggu, dan reservasi.',
  },
  pelanggan: {
    name: 'Pelanggan', icon: icons.article, href: '/fitur/pos#pelanggan',
    text: 'Profil, label, catatan staf, dan riwayat pesanan setiap pelanggan.',
    short: 'Profil, label, dan riwayat belanja tamu.',
  },
  produksi: {
    name: 'Produksi', icon: icons.recipe, href: '/fitur/inventaris#produksi',
    text: 'Catat yang dibuat sendiri: bahannya terpotong, hasilnya langsung masuk stok.',
    short: 'Barang setengah jadi buatan sendiri.',
  },
  pembelian: {
    name: 'Pembelian', icon: icons.truck, href: '/fitur/inventaris#pesanan-pembelian',
    text: 'Saran belanja per supplier, penerimaan barang, sampai tagihan yang belum lunas.',
    short: 'Pemasok, pesanan, dan utangnya.',
  },
  pelayan: {
    name: 'Aplikasi pelayan', icon: icons.waiter, href: '/fitur/pelayan-dapur#pelayan', can: 'Yang bisa dilakukan pelayan',
    text: 'Pelayan mencatat pesanan di samping meja dan tahu mana yang siap diantar.',
    short: 'Ambil dan antar pesanan dari ponsel.',
  },
} satisfies Record<string, Entry>;

export type ModuleSlug = keyof typeof modules;

/** A module as one business type's page shows it. */
export const moduleFor = (slug: ModuleSlug, type: string): Module => ({
  ...modules[slug],
  shot: guides[slug].shot,
  steps: guides[slug].steps.filter((s) => !s.only || s.only.includes(type)),
});
