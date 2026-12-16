// The feature pages that tell their features as a scrolling story, by group: /fitur/<group>. Under the photo header come
// the pieces below, in this order; a group that is not here yet still gets one block per feature
// (src/pages/fitur/[slug].astro). Every `id` is a feature's slug, because the menu and other pages link to it
// (a feature that is one point of a step gives the step its slug).
// Write to these sizes: title 6 words, text 16, point 5, and two or three pros of 8. Check every pro in the app's code.
import { shots, type Shot, type ShotKind, type Spot, type View } from './features';

export interface Step {
  id: string;
  shot: Shot;
  /** The device it stands in, when that is not the shot's own. */
  as?: ShotKind;
  title: string;
  text: string;
  /** The list beside the device. The open point moves the screen to its spot, on another screen of the same device when it
   *  has its own `shot`, and shows what the visitor gains by it (`pros`). `small`: the piece shown with it where the
   *  screen does not move (phones, reduced motion), when the spot is too wide to read there. */
  points?: (View & { text: string; pros: string[]; small?: Spot })[];
}

export type Piece =
  | { kind: 'opening'; id: string; title: string; text: string; shot: Shot; phone?: Shot }
  | { kind: 'story'; title: string; steps: Step[]; /** The device on the right. */ flip?: boolean }
  | { kind: 'close-up'; id: string; title: string; shot: Shot; at: Spot; small?: Spot }
  /** The feature's own photo scene, as it was. */
  | { kind: 'scene'; id: string };

export const stories: Record<string, Piece[]> = {
  pos: [
    {
      kind: 'opening', id: 'kasir', shot: shots.posLaptop, phone: shots.posMobile,
      title: 'Dari menu sampai bayar, satu layar.',
      text: 'Kasir berjalan di laptop, tablet, atau ponsel, dengan menu dan harga yang sama.',
    },
    // A cashier's shift in three parts: whose it is, what they do, and what the owner reads afterwards. The first and the
    // last are the same shift: Bagas Nugroho, 14 December, 15:10, with the shortage of Rp 25.000.
    {
      kind: 'story', title: 'Satu shift, dari laci sampai laporan.',
      steps: [
        {
          id: 'sesi-kasir', shot: shots.posSession, as: 'tablet',
          title: 'Setiap sesi ada nama dan jamnya.',
          text: 'Kasir membuka register di stasiunnya dan menghitung kas awal sebelum mulai berjualan.',
          points: [
            {
              text: 'Siapa membuka, jam berapa',
              pros: ['Jelas siapa yang memegang laci', 'Satu stasiun, satu kasir di satu waktu', 'Bisa diminta memakai PIN kasir'],
              at: [71, 1.8, 17.2, 5.4],
            },
            {
              text: 'Kas awal dicatat dulu',
              pros: ['Selisih dihitung dari angka yang pasti', 'Kas awal yang janggal ditanyakan lagi'],
              at: [71.4, 19.2, 26.7, 3.1], small: [71.1, 16.3, 27.3, 6.2],
            },
            {
              text: 'Pagi dan sore tidak tercampur',
              pros: ['Setiap kasir punya sesinya sendiri', 'Mudah dicari per kasir atau tanggal'],
              at: [18, 43.2, 50.5, 26.6], small: [32, 43.2, 36.4, 16],
            },
          ],
        },
        {
          id: 'kas', shot: shots.posLaptop,
          title: 'Semua tugas kasir di satu layar.',
          text: 'Dari memilih menu sampai menerima uang, tanpa pindah aplikasi.',
          points: [
            {
              text: 'Pilih menu dan add-on',
              pros: ['Harga tambahan terhitung sendiri', 'Pilihan wajib tidak bisa terlewat', 'Sisa porsi terlihat di setiap menu'],
              at: [57.2, 19.6, 42.2, 10.8], small: [57.2, 19.6, 22, 10.8],
            },
            {
              text: 'Kirim ke dapur',
              pros: ['Dapur mulai, tamu bayar nanti', 'Atau bayar dan kirim sekaligus'],
              at: [57.2, 90.8, 42.2, 5], small: [57.2, 90.8, 30, 5],
            },
            {
              text: 'Buka meja untuk tamu',
              shot: shots.billTable,
              pros: ['Jumlah tamu dan pelayannya tercatat', 'Pesanan tambahan masuk tagihan yang sama', 'Tamu bisa memesan lewat QR meja'],
              at: [65.6, 1.8, 33.6, 14.4], small: [65.6, 1.8, 22, 8.4],
            },
            {
              text: 'Kas masuk dan keluar',
              shot: shots.cashMovements,
              pros: ['Alasannya ditulis, mengurangi celah kecurangan', 'Membantu rekap pembukuan', 'Catatan tersimpan tidak bisa diubah'],
              at: [42.4, 33.4, 48.2, 25.6], small: [74.2, 33.4, 16.4, 25.6],
            },
            {
              text: 'Metode pembayaran Anda sendiri',
              shot: shots.billPerOrder,
              pros: ['QRIS, EDC, dan transfer milik Anda', 'QR atau nomor rekening tampil otomatis', 'Uangnya terpisah per metode di laporan'],
              at: [51.6, 33.4, 17.6, 23.6],
            },
          ],
        },
        {
          id: 'laporan-kasir', shot: shots.reportCashier,
          title: 'Laporannya sudah jadi saat ditutup.',
          text: 'Pemilik melihat sesi yang selisih, tahu kasirnya, lalu membuka hitungannya.',
          points: [
            {
              text: '31 sesi, satu lewat toleransi',
              pros: ['Cukup periksa sesi yang ditandai', 'Ditandai mulai selisih Rp 20.000'],
              at: [17.7, 24.5, 47.6, 7.6], small: [50.1, 25, 14.8, 6.6],
            },
            {
              text: 'Kasir dan jam shiftnya',
              pros: ['Tahu siapa yang perlu ditanya', 'Kasir yang sering kurang cepat terlihat'],
              at: [30.7, 59.3, 17.6, 4.2],
            },
            {
              text: 'Seharusnya 316.320, dihitung 291.320',
              shot: shots.posSession,
              pros: ['Kasir menghitung tanpa melihat angka sistem', 'Hasil hitungan jadi lebih jujur'],
              at: [71.4, 31.5, 26.7, 6], small: [71.1, 31.4, 27.3, 6.3],
            },
            {
              text: 'Selisih minus Rp 25.000',
              shot: shots.posSession,
              pros: ['Ketahuan hari itu, bukan akhir bulan', 'Bisa diekspor ke Excel untuk pembukuan'],
              at: [71.4, 37.5, 26.7, 3.1], small: [71.1, 37.2, 27.3, 4],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'pelanggan', shot: shots.customers,
      title: 'Alergi dan kebiasaan tamu, tercatat.',
      at: [17.4, 18.4, 47, 16.2], small: [22.1, 18.9, 22.4, 10.9],
    },
    { kind: 'scene', id: 'reservasi' },
  ],
};
