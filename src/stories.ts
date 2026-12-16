// The feature pages that tell their features as a scrolling story, by group: /fitur/<group>. Under the photo header come
// the pieces below, in this order (src/pages/fitur/[slug].astro). Every `id` is a feature's slug: the menu links to it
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
  /** Smaller things side by side: each a piece of its screen, a name and one line. */
  | { kind: 'row'; title: string; items: { id?: string; name: string; text: string; shot: Shot; at: Spot; small?: Spot }[] }
  /** The feature's own photo scene, as it was. */
  | { kind: 'scene'; id: string };

export const stories: Record<string, Piece[]> = {
  pos: [
    {
      kind: 'opening', id: 'kasir', shot: shots.posLaptop, phone: shots.posMobile,
      title: 'Dari menu sampai bayar, satu layar.',
      text: 'Kasir berjalan di laptop, tablet, atau ponsel, dengan menu dan harga yang sama.',
    },
    // A cashier's shift in three parts: whose it is, what they do, and what the owner reads afterwards. The session that is
    // opened up is Bagas Nugroho's of 14 December, 15:10, with the shortage of Rp 25.000.
    {
      kind: 'story', title: 'Satu shift, dari laci sampai laporan.',
      steps: [
        {
          id: 'sesi-kasir', shot: shots.posOpenRegister, as: 'tablet',
          title: 'Setiap sesi ada nama dan jamnya.',
          text: 'Kasir memilih stasiunnya dan menghitung uang di laci sebelum mulai berjualan.',
          points: [
            {
              text: 'Hitung kas awal dulu',
              pros: ['Selisih dihitung dari angka yang pasti', 'Kas awal yang janggal ditanyakan lagi'],
              at: [24.2, 23.4, 34.5, 22.6], small: [24.2, 35, 19, 7.8],
            },
            {
              text: 'Satu stasiun, satu kasir',
              pros: ['Jelas siapa yang memegang laci', 'Laci yang sedang dipakai tidak bisa dipilih'],
              at: [60.7, 26.4, 16.1, 13],
            },
            {
              text: 'Siapa membuka, jam berapa',
              shot: shots.posSession,
              pros: ['Tidak ada sesi tanpa nama', 'Bisa diminta memakai PIN kasir'],
              at: [71, 1.8, 17.2, 5.4],
            },
            {
              text: 'Pagi dan sore tidak tercampur',
              shot: shots.posSessions,
              pros: ['Setiap kasir punya sesinya sendiri', 'Mudah dicari per kasir atau tanggal'],
              at: [19.2, 37.8, 75, 26.4], small: [32, 43.2, 24.5, 15.8],
            },
          ],
        },
        {
          id: 'melayani', shot: shots.posLaptop,
          title: 'Melayani tamu tanpa pindah layar.',
          text: 'Pilihan menu, dapur, dan antrean diurus dari layar kasir yang sama.',
          points: [
            {
              text: 'Pilih ukuran dan add-on',
              shot: shots.posItemOptions,
              pros: ['Harga tambahan terhitung sendiri', 'Pilihan wajib tidak bisa terlewat', 'Catatan khusus ikut ke dapur'],
              at: [37.2, 31.8, 25.6, 35],
            },
            {
              text: 'Tandai menu yang habis',
              shot: shots.posSoldOut,
              pros: ['Menu habis tidak terlanjur terjual', 'Besok tersedia lagi dengan sendirinya'],
              at: [37.7, 25.2, 24.4, 28.7],
            },
            {
              text: 'Kirim ke dapur',
              shot: shots.posSendKitchen,
              pros: ['Dapur mulai, tamu bayar nanti', 'Atau bayar dan kirim sekaligus'],
              at: [57.2, 91.7, 42.3, 7.2], small: [86, 93.5, 12.9, 4.6],
            },
            {
              text: 'Tahan pesanan bawa pulang',
              shot: shots.posHoldConfirm,
              pros: ['Tamu berikutnya langsung dilayani', 'Stoknya sudah disisihkan'],
              at: [38.4, 41.5, 23.2, 17.1],
            },
            {
              text: 'Lanjutkan saat tamunya siap',
              shot: shots.posHeldOrders,
              pros: ['Nama dan totalnya masih lengkap', 'Tidak perlu mengetik ulang pesanan'],
              at: [75.3, 24.9, 23.4, 18.9],
            },
          ],
        },
        {
          id: 'kas', shot: shots.posLaptop, as: 'tablet',
          title: 'Meja dan uang, sama rapinya.',
          text: 'Kasir membuka meja, menerima pembayaran, dan mencatat setiap uang yang keluar dari laci.',
          points: [
            {
              text: 'Buka meja untuk tamu',
              shot: shots.posOpenTable,
              pros: ['Jumlah tamu dan pelayannya tercatat', 'Tamu bisa memesan lewat QR meja'],
              at: [39.6, 35.4, 20.8, 31],
            },
            {
              text: 'Terima tunai, QRIS, EDC, transfer',
              shot: shots.posPaymentMethods,
              pros: ['Kasir cukup memilih dari daftar', 'Uangnya terpisah per metode di laporan'],
              at: [40.6, 38.5, 18.8, 22],
            },
            {
              text: 'Metodenya Anda yang atur',
              shot: shots.posPaymentOptions,
              pros: ['QRIS dan rekening milik Anda sendiri', 'Nama metodenya sesuai yang Anda pakai'],
              at: [38, 43.6, 59.6, 26.4], small: [38, 48.2, 22, 20.2],
            },
            {
              text: 'Kembalian terhitung sendiri',
              shot: shots.posPaymentCash,
              pros: ['Tidak salah hitung saat antrean panjang', 'Uang diterima tercatat di pesanannya'],
              at: [51.6, 32.2, 17.6, 31],
            },
            {
              text: 'Catat kas masuk dan keluar',
              shot: shots.posCashNew,
              pros: ['Alasannya ditulis, mengurangi celah kecurangan', 'Membantu rekap pembukuan', 'Catatan tersimpan tidak bisa diubah'],
              at: [75.2, 13.2, 23.6, 45.4],
            },
          ],
        },
        {
          id: 'laporan-kasir', shot: shots.reportCashier,
          title: 'Laporannya sudah jadi saat ditutup.',
          text: 'Kasir menghitung laci, lalu manajer dan pemilik tahu sesi mana yang perlu diperiksa.',
          points: [
            {
              text: 'Kasir menghitung tanpa contekan',
              shot: shots.posCloseCount,
              pros: ['Kas seharusnya tidak terlihat oleh kasir', 'Hasil hitungan jadi lebih jujur'],
              at: [35.8, 28.2, 28.4, 38],
            },
            {
              text: 'Manajer langsung melihat selisih',
              shot: shots.posCloseDone,
              pros: ['Ketahuan hari itu, bukan akhir bulan', 'Laporan tutup kasir bisa dicetak'],
              at: [35.8, 41.8, 28.4, 19.8],
            },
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
              pros: ['Selisihnya bisa ditelusuri ke satu sesi', 'Bisa diekspor ke Excel untuk pembukuan'],
              at: [71.4, 31.5, 26.7, 9.1], small: [71.1, 31.4, 27.3, 9.3],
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
  // Table T5 on 16 December: Rp 431.970, paid in three parts of Rp 150.150, 55.440 and 226.380.
  'bill-pembayaran': [
    {
      kind: 'story', title: 'Meja T5, dari duduk sampai lunas.',
      steps: [
        {
          id: 'open-bill', shot: shots.billTable,
          title: 'Pesan dulu, bayar belakangan.',
          text: 'Lima tamu duduk sejak pukul 11:56 dan memesan dua kali. Belum ada yang dibayar.',
          points: [
            {
              text: 'Siapa duduk, siapa melayani',
              pros: ['Tamu tidak perlu ditanya ulang', 'Lama duduknya terlihat terus'],
              at: [65.5, 1.6, 34, 14.8], small: [65.8, 1.8, 22, 8.4],
            },
            {
              text: 'Tambah pesanan kapan saja',
              shot: shots.billAddOrder,
              pros: ['Masuk ke tagihan meja yang sama', 'Dapur langsung menerima susulannya'],
              at: [57.2, 11.4, 42.3, 27], small: [57.2, 11.4, 22, 26.6],
            },
            {
              text: 'Buka isi setiap pesanan',
              shot: shots.billOrderOpen,
              pros: ['Tahu mana yang masih di dapur', 'Salah pesan bisa diperbaiki di tempat'],
              at: [66, 22.8, 33, 27.2], small: [67.8, 31.4, 20, 18.2],
            },
            {
              text: 'Sisa tagihan selalu terlihat',
              pros: ['Langsung bisa dijawab saat tamu bertanya', 'Tidak ada pesanan yang terlewat ditagih'],
              at: [66, 10.6, 33, 5.4], small: [84.1, 10.9, 14.8, 5],
            },
            {
              text: 'Lunasi semua sekaligus',
              shot: shots.billSettleWhole,
              pros: ['Dua pesanan, satu kali bayar', 'Tagihan bisa dicetak dulu untuk diperiksa'],
              at: [30.9, 20.6, 38.2, 50], small: [51.6, 38.5, 17.6, 31],
            },
          ],
        },
        {
          id: 'split-payment', shot: shots.billPerOrder, as: 'tablet',
          title: 'Bayar bergantian, caranya bebas.',
          text: 'Satu pesanan dibayar dengan QRIS, pesanan lainnya dengan uang tunai.',
          points: [
            {
              text: 'Pilih pesanan yang dibayar',
              pros: ['Tidak perlu menghitung di kertas', 'Yang belum dipilih tetap di tagihan'],
              at: [31, 59.6, 20.1, 16.8],
            },
            {
              text: 'Pilih metode untuk pesanan itu',
              pros: ['Tamu membayar dengan cara masing-masing', 'Laporannya tetap terpisah per metode'],
              at: [51.6, 33.4, 17.6, 23.6],
            },
            {
              text: 'Struk untuk setiap pembayaran',
              shot: shots.billPartialReceipt,
              pros: ['Setiap tamu pulang dengan buktinya', 'Bisa dicetak atau dikirim ke email'],
              at: [30.9, 42.4, 38.2, 36.6], small: [47.5, 56.8, 21.6, 22.2],
            },
          ],
        },
        {
          id: 'split-bill', shot: shots.billPerItem,
          title: 'Atau dibagi per item.',
          text: 'Satu tamu hanya membayar burgernya. Sisanya dibayar tamu yang lain.',
          points: [
            {
              text: 'Atur jumlah setiap item',
              pros: ['Satu dari tiga es kopi pun bisa', 'Pajak dan biaya layanan ikut terbagi'],
              at: [31, 37.8, 20.1, 42.8], small: [31, 41.3, 20.1, 25.1],
            },
            {
              text: 'Yang sudah lunas ditandai',
              shot: shots.billItemPaid,
              pros: ['Tidak ada item yang tertagih dua kali', 'Bisa dilanjutkan tanpa mengulang dari awal'],
              at: [31, 44.8, 20.1, 20.6],
            },
            {
              text: 'Sisanya terhitung sendiri',
              shot: shots.billItemPaid,
              pros: ['Kasir tinggal menagih angka ini', 'Tidak perlu kalkulator lagi'],
              at: [31, 29.8, 20.1, 6.7],
            },
            {
              text: 'Tagihan lunas',
              shot: shots.billSettled,
              pros: ['Kembaliannya tercatat di struk', 'Tiga pembayaran, satu meja yang beres'],
              at: [30.9, 28.2, 38.2, 41.4], small: [47.5, 55.6, 21.6, 14],
            },
            {
              text: 'Tutup mejanya',
              shot: shots.billCloseTable,
              pros: ['QR meja berhenti menerima pesanan', 'Meja kosong lagi untuk tamu berikutnya'],
              at: [38.3, 40.8, 23.4, 18.5], small: [38.5, 41.3, 23, 17.5],
            },
          ],
        },
      ],
    },
  ],
  // The receipt, the rating and the owner's page are one order: #025, Adinda Larasati, table T8, 16 December, 12:13.
  pesanan: [
    {
      kind: 'opening', id: 'daftar-pesanan', shot: shots.ordersList, phone: shots.orderingMobile,
      title: 'Semua pesanan, satu daftar.',
      text: 'Dari QR meja, pelayan, atau kasir, semuanya masuk ke sini lengkap dengan statusnya.',
    },
    {
      kind: 'story', title: 'Satu pesanan, dari QR sampai struk.',
      steps: [
        {
          id: 'pembayaran-digital', shot: shots.orderingMobile,
          title: 'Tamu pesan dan bayar sendiri.',
          text: 'Pindai QR di meja, pilih menu, lalu bayar. Tanpa memasang aplikasi.',
          points: [
            {
              text: 'Menu selalu yang terbaru',
              pros: ['Harganya sama dengan di kasir', 'Menu yang habis tidak bisa dipesan'],
              at: [2.5, 25, 95, 24.4],
            },
            {
              text: 'Ukuran, topping, dan catatan',
              shot: shots.orderItemOptions,
              pros: ['Tidak ada salah dengar di meja', 'Catatan tamu langsung sampai ke dapur'],
              at: [3.5, 18.4, 93, 53.4],
            },
            {
              text: 'Saran sebelum membayar',
              shot: shots.orderCheckout,
              pros: ['Tamu ditawari menu lain dengan sopan', 'Pesanan bertambah tanpa tenaga pelayan'],
              at: [2, 59, 96, 33],
            },
            {
              text: 'Total tanpa kejutan',
              shot: shots.orderCheckoutTotal,
              pros: ['Pajak dan biaya layanan terlihat dulu', 'Promonya sudah terpotong'],
              at: [2, 57.8, 96, 27],
            },
            {
              text: 'QRIS, e-wallet, virtual account',
              shot: shots.paymentsDigital,
              pros: ['Pesanan lunas dengan sendirinya', 'Kasir tidak perlu mengecek mutasi'],
              at: [3, 29.4, 94, 60.8],
            },
          ],
        },
        {
          id: 'struk-digital', shot: shots.orderStatus,
          title: 'Kabarnya ada di ponsel tamu.',
          text: 'Setelah membayar, tamu mengikuti pesanannya, mengunduh struk, dan memberi nilai.',
          points: [
            {
              text: 'Status sampai pesanan disajikan',
              pros: ['Tamu tahu pesanannya sudah dikerjakan', 'Pelayan tidak terus ditanya'],
              at: [2, 28.4, 96, 39],
            },
            {
              text: 'Struk tanpa kertas',
              shot: shots.eReceipt,
              pros: ['Bisa diunduh kapan saja', 'Rinciannya lengkap sampai pajaknya'],
              at: [2, 57.8, 96, 37.6],
            },
            {
              text: 'Bintang dan komentar',
              shot: shots.orderRating,
              pros: ['Keluhan sampai ke Anda lebih dulu', 'Penilaiannya menempel di pesanan itu'],
              at: [2, 40.4, 96, 34.4],
            },
          ],
        },
        {
          id: 'detail-pesanan', shot: shots.ordersDetail,
          title: 'Pemilik melihat untungnya.',
          text: 'Pesanan yang sama, kini dengan biaya bahan, nilai tamu, dan jejak waktunya.',
          points: [
            {
              text: 'Laba dari setiap pesanan',
              pros: ['Biaya bahannya dihitung dari resep', 'Terlihat pesanan mana yang benar-benar untung'],
              at: [16.6, 16, 81.8, 8.2], small: [57.6, 16, 27.2, 8.2],
            },
            {
              text: 'Nilai dari tamunya',
              pros: ['Jelas menu mana yang dipuji', 'Keluhan bisa ditelusuri sampai ke item'],
              at: [71.6, 50.2, 26.8, 12.4],
            },
            {
              text: 'Setiap langkah ada jamnya',
              pros: ['Terlihat berapa lama dapur menyiapkannya', 'Keluhan terlambat bisa diperiksa'],
              at: [71.6, 64.4, 26.8, 35.2],
            },
          ],
        },
      ],
    },
    { kind: 'scene', id: 'denah-meja' },
    {
      kind: 'story', title: 'Satu meja, dari reservasi sampai duduk.', flip: true,
      steps: [
        {
          id: 'reservasi', shot: shots.reservationCalendar,
          title: 'Mejanya siap sebelum tamunya datang.',
          text: 'Cindy ingin meja untuk Jumat malam. Kasir mencatatnya tanpa buku reservasi.',
          points: [
            {
              text: 'Pilih jam yang kosong',
              shot: shots.reservationNew,
              pros: ['Jam yang penuh sudah abu-abu', 'Dapur tidak kebanjiran di satu jam'],
              at: [66.6, 29.8, 30.4, 18.2],
            },
            {
              text: 'Catat permintaan khusus',
              shot: shots.reservationNewTable,
              pros: ['Kursi bayinya tidak terlupa', 'Nama dan nomornya dari data pelanggan'],
              at: [66.4, 33.4, 30.8, 20.4],
            },
            {
              text: 'Meja dipilih sendiri',
              shot: shots.reservationNewTable,
              pros: ['Yang paling pas dengan jumlah tamunya', 'Bisa juga Anda tentukan sendiri'],
              at: [66.4, 69, 30.8, 20.8],
            },
            {
              text: 'Semua reservasi hari itu',
              pros: ['Tim tahu siapa datang, jam berapa', 'Hari yang ramai terlihat di kalender'],
              at: [71.8, 12.8, 26.5, 20],
            },
          ],
        },
        {
          id: 'mendudukkan-tamu', shot: shots.tablesPanel, as: 'tablet',
          title: 'Tamu datang, mejanya jelas.',
          text: 'Yang belum punya reservasi pun cepat mendapat tempat, walau sedang ramai.',
          points: [
            {
              text: 'Dudukkan dari daftar tunggu',
              shot: shots.waitlistSeat,
              pros: ['Qash menandai meja yang paling cocok', 'Reservasi berikutnya di meja itu ikut terlihat'],
              at: [36.2, 31.2, 27, 37.4],
            },
            {
              text: 'Semua meja di satu denah',
              pros: ['Warnanya menunjukkan meja yang kosong', 'Lama duduknya terlihat di setiap meja'],
              at: [15.8, 20, 67, 51.2], small: [18.4, 39, 26, 12.6],
            },
            {
              text: 'Buka satu meja',
              pros: ['Tamu, pelayan, dan tagihan sekaligus', 'Pindahkan tamu tanpa mengulang pesanan'],
              at: [83.6, 7.4, 16.2, 46.6],
            },
            {
              text: 'QR untuk rombongan itu',
              shot: shots.tableQr,
              pros: ['Pesanannya masuk ke meja yang benar', 'QR berhenti berlaku setelah meja ditutup'],
              at: [40.2, 25.4, 19.6, 49.2],
            },
            {
              text: 'Gabung meja, satu tagihan',
              shot: shots.tablesMerge,
              pros: ['Teman menyusul, tagihannya tetap satu', 'Tidak perlu memindahkan pesanan satu-satu'],
              at: [37.5, 44, 25, 12],
            },
          ],
        },
      ],
    },
  ],

  // One order there and back: #038 for table T5, 16 December, 12:50. Putri takes it, Andi cooks it, Putri serves it.
  'pelayan-dapur': [
    {
      kind: 'opening', id: 'pelayan', shot: shots.kdsBoard, phone: shots.waiterTakeOrder,
      title: 'Dicatat di meja, langsung ke dapur.',
      text: 'Pelayan memakai browser di ponselnya, dapur melihat pesanannya di layar. Tanpa kertas.',
    },
    {
      kind: 'story', title: 'Satu pesanan, pergi dan kembali.',
      steps: [
        {
          id: 'ambil-pesanan', shot: shots.waiterPickTable,
          title: 'Putri mencatat di samping meja.',
          text: 'Tamu meja T5 ingin menambah makanan. Putri tidak perlu berjalan ke kasir.',
          points: [
            {
              text: 'Pilih mejanya',
              pros: ['Tambahannya masuk ke tagihan meja itu', 'Meja yang sedang dibersihkan terlihat pudar'],
              at: [16, 1.6, 76.5, 24.2],
            },
            {
              text: 'Pilih rasa dan tambahannya',
              shot: shots.waiterItemOptions,
              pros: ['Yang wajib tidak bisa terlewat', 'Harganya langsung ikut terhitung'],
              at: [8.6, 15.8, 82.8, 40.4],
            },
            {
              text: 'Catatan untuk dapur',
              shot: shots.waiterItemOptions,
              pros: ['Catatan umum tinggal diketuk', 'Koki membacanya di tiket'],
              at: [8.6, 57.8, 82.8, 13.4],
            },
            {
              text: 'Satu item dibungkus',
              shot: shots.waiterCart,
              pros: ['Bungkus dan makan di tempat, satu pesanan', 'Dapur melihat tanda bungkusnya'],
              at: [2.6, 59.8, 94.8, 12],
            },
            {
              text: 'Kirim pesanannya',
              shot: shots.waiterCart,
              pros: ['Sampai di dapur saat itu juga', 'Tamu membayar di kasir setelah makan'],
              at: [2.6, 85, 94.8, 13.8],
            },
          ],
        },
        {
          id: 'memasak', shot: shots.kdsItemDone, as: 'tablet',
          title: 'Andi memasak tanpa menebak.',
          text: 'Pesanan Putri muncul sebagai tiket #038, lengkap dengan catatannya.',
          points: [
            {
              text: 'Tiket dengan waktu tunggunya',
              pros: ['Catatan tamu menonjol di bawah menunya', 'Tiket yang terlalu lama berubah merah'],
              at: [34.5, 57.2, 31, 33.4], small: [35, 57.6, 30.2, 20],
            },
            {
              text: 'Tandai siap per item',
              pros: ['Yang matang dulu, diantar dulu', 'Pelayan langsung tahu apa yang siap'],
              at: [35.2, 77.8, 29.8, 6.2], small: [35.2, 73.4, 29.8, 10.6],
            },
            {
              text: 'Hitung semua menu sekaligus',
              shot: shots.kdsPrepQueue,
              pros: ['Lima croissant dipanggang bersamaan', 'Tidak perlu menjumlah dari tiap tiket'],
              at: [1, 24, 65.4, 12.4], small: [1.4, 24.2, 24.6, 12],
            },
            {
              text: 'Tandai menu yang habis',
              shot: shots.kdsSoldOut,
              pros: ['Kasir dan pelayan langsung berhenti menawarkan', 'Tamu QR pun tidak bisa memesannya'],
              at: [37.7, 31.8, 24.4, 27.6],
            },
          ],
        },
        {
          id: 'pesanan-aktif', shot: shots.waiterCalls,
          title: 'Putri mengantar yang sudah siap.',
          text: 'Papan di ponselnya menunjukkan panggilan, meja, dan makanan yang menunggu diantar.',
          points: [
            {
              text: 'Meja yang memanggil',
              pros: ['Lama menunggunya ikut terlihat', 'Tidak ada tangan terangkat yang terlewat'],
              at: [2.6, 15.4, 94.8, 15.2],
            },
            {
              text: 'Meja yang dilayani Putri',
              pros: ['Setiap pelayan fokus ke mejanya', 'Jumlah item siap terlihat per meja'],
              at: [2.2, 32, 86, 19.2],
            },
            {
              text: 'Sajikan item yang siap',
              shot: shots.waiterServe,
              pros: ['Sisanya tetap di papan', 'Makanan tidak dingin menunggu yang lain'],
              at: [4, 24.3, 92, 51.4],
            },
            {
              text: 'Salah ketuk, batalkan',
              shot: shots.waiterUndo,
              pros: ['Itemnya kembali ke daftar siap', 'Dapur tidak perlu diberi tahu lagi'],
              at: [2.4, 84, 95.2, 6.8], small: [2.4, 84.5, 95.2, 6.1],
            },
          ],
        },
      ],
    },
    { kind: 'scene', id: 'layar-dapur' },
  ],

  // One ingredient, the egg: what it costs in a portion, what is sold, what is counted, and how it is bought again.
  inventaris: [
    {
      kind: 'opening', id: 'analitik-stok', shot: shots.invAnalytics, phone: shots.invHomeMobile,
      title: 'Nilai stok Anda, hari ini.',
      text: 'Yang dibeli, yang terpakai, dan yang terbuang, dalam rupiah. Pekerjaan gudangnya ada di ponsel.',
    },
    {
      kind: 'story', title: 'Satu telur, dari resep sampai opname.',
      steps: [
        {
          id: 'stok-produk-bahan', shot: shots.invRecipeProfit,
          title: 'Setiap porsi tahu modalnya.',
          text: 'Bahan dicatat sekali dengan satuan belinya. Resep menghitung biaya sampai per butir telur.',
          points: [
            {
              text: 'Beli per sak, pakai gram',
              shot: shots.invMaterialNew,
              pros: ['Biaya per gramnya terhitung sendiri', 'Tidak salah hitung dari sak ke gram'],
              at: [16.9, 57.8, 53.8, 32], small: [72.6, 25.4, 24.9, 10.8],
            },
            {
              text: 'Resep menjumlahkan HPP',
              pros: ['Terlihat bahan mana yang paling mahal', 'Harga bahan berubah, HPP ikut berubah'],
              at: [35.8, 32.1, 27.6, 32.9],
            },
            {
              text: 'Untung dari setiap porsi',
              pros: ['Menu yang untungnya tipis cepat ketahuan', 'Harga jual tidak lagi dikira-kira'],
              at: [35.8, 66.6, 27.6, 8.6],
            },
          ],
        },
        {
          id: 'pergerakan-stok', shot: shots.invSaleMovement,
          title: 'Terjual satu, telurnya berkurang.',
          text: 'Setiap penjualan memotong bahan sesuai resepnya. Kasir tidak perlu mencatat apa pun.',
          points: [
            {
              text: 'Terpotong sampai setengah butir',
              pros: ['Stok di layar mendekati isi kulkas', 'Tidak perlu menghitung ulang tiap malam'],
              at: [30, 41.6, 28.6, 35], small: [36.6, 42, 21.6, 26.4],
            },
            {
              text: 'Terlacak sampai ke pesanannya',
              pros: ['Pemakaian yang janggal bisa ditelusuri', 'Nama kasirnya ikut tersimpan'],
              at: [70.6, 46.8, 15.2, 29.6],
            },
            {
              text: 'Ke mana stok pergi',
              shot: shots.stockMovement,
              pros: ['Terbuang dan terjual tidak tercampur', 'Kerugiannya terlihat dalam rupiah'],
              at: [71.8, 36.4, 26.4, 20],
            },
          ],
        },
        {
          id: 'stock-opname', shot: shots.stockOpname,
          title: 'Dihitung di rak, selisihnya ketahuan.',
          text: 'Ketik jumlah yang ada, dan Qash membandingkannya dengan stok di sistem.',
          points: [
            {
              text: 'Ketik jumlah sebenarnya',
              pros: ['Tidak perlu mengubah kilo ke gram', 'Nilai selisihnya langsung muncul'],
              at: [63.4, 29.8, 34.6, 13.4], small: [70.6, 30, 24.4, 7],
            },
            {
              text: 'Setiap selisih ada alasannya',
              shot: shots.invCountPost,
              pros: ['Tanpa alasan, opname tidak bisa diposting', 'Stok sistem dan hitungan berdampingan'],
              at: [33.3, 42.4, 32.7, 25.2],
            },
            {
              text: 'Lihat totalnya, baru posting',
              shot: shots.invCountPost,
              pros: ['Yang kurang tidak tertutup yang lebih', 'Koreksi tidak terjadi tanpa sengaja'],
              at: [33.3, 32.2, 32.7, 8.6],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'peringatan-stok', shot: shots.invAlertDetail,
      title: 'Telurnya cukup dua hari lagi.',
      at: [34.6, 24.8, 30.1, 50.6],
    },
    {
      kind: 'story', title: 'Dibeli lagi tanpa kira-kira.', flip: true,
      steps: [
        {
          id: 'pesanan-pembelian', shot: shots.purchasing,
          title: 'Daftar belanjanya sudah tersusun.',
          text: 'Qash menyarankan apa yang perlu dibeli, berapa banyak, dan dari supplier mana.',
          points: [
            {
              text: 'Yang paling cepat habis',
              pros: ['Dihitung dari pemakaian setiap hari', 'Tidak membeli bahan yang masih banyak'],
              at: [36, 25.4, 38.4, 32], small: [60.2, 25.6, 13.6, 22],
            },
            {
              text: 'Centang, lalu buat PO',
              pros: ['Setiap supplier mendapat PO sendiri', 'Yang belum perlu tinggal dilewati'],
              at: [16.9, 21, 24, 37.2], small: [16.9, 21, 17.4, 27.4],
            },
            {
              text: 'Barang dan harganya terisi',
              shot: shots.purchasingPoForm,
              pros: ['Harganya dari pembelian terakhir', 'Dua tray dihitung sebagai 60 butir'],
              at: [18, 61.2, 51.6, 25.6], small: [71.9, 16.2, 26.3, 29.4],
            },
          ],
        },
        {
          id: 'pemasok', shot: shots.purchasingPayables,
          title: 'Hutang supplier tidak terlupa.',
          text: 'Setiap PO yang belum lunas terkumpul per supplier, lengkap dengan jatuh temponya.',
          points: [
            {
              text: 'Sisa tagihan per supplier',
              pros: ['Tahu uang yang perlu disiapkan', 'Yang terlambat terpisah menurut umurnya'],
              at: [16.9, 42.4, 81.3, 22.4], small: [58, 45.8, 16.4, 18.8],
            },
            {
              text: 'Bayar sebagian dulu',
              shot: shots.purchasingPayBill,
              pros: ['Sisanya tetap tercatat', 'Nomor transfernya tersimpan di faktur'],
              at: [49.7, 26, 17.4, 31.6], small: [49.7, 26, 17.4, 23.5],
            },
            {
              text: 'Riwayat setiap pembayaran',
              shot: shots.purchasingPayBill,
              pros: ['Ada buktinya saat supplier menagih lagi', 'Salah catat masih bisa dibatalkan'],
              at: [32.2, 67.2, 35, 5.6], small: [32.2, 67.2, 17.4, 5.6],
            },
          ],
        },
        {
          id: 'produksi', shot: shots.productionRequested,
          title: 'Sambal buatan sendiri ikut terhitung.',
          text: 'Cabai, bawang, dan minyak berkurang. Sambal bawangnya bertambah, lengkap dengan biayanya.',
          points: [
            {
              text: 'Apa yang perlu dibuat',
              pros: ['Permintaan outlet lain sudah masuk hitungan', 'Dapur tidak membuat terlalu banyak'],
              at: [16.9, 16.4, 81.3, 30.4], small: [17.2, 22.4, 20.4, 22.6],
            },
            {
              text: 'Bahannya terisi dari resep',
              shot: shots.productionRecord,
              pros: ['Stok yang kurang terlihat sebelum memasak', 'Bisa diubah bila takarannya berbeda'],
              at: [34.2, 33.1, 46.7, 25.6], small: [34.6, 39.2, 14, 18.4],
            },
            {
              text: 'Catat hasil sebenarnya',
              shot: shots.productionRecord,
              pros: ['Penyusutan saat dimasak ikut terhitung', 'Hasil di bawah rencana langsung terlihat'],
              at: [34.2, 60, 46.7, 17.6], small: [34.6, 65, 25, 11.8],
            },
            {
              text: 'Biaya per gram sambalnya',
              shot: shots.productionRecord,
              pros: ['Masuk ke HPP menu yang memakainya', 'Dihitung dari hasil, bukan rencana'],
              at: [34.4, 87.8, 24, 5.8], small: [34.4, 87.8, 21.8, 5.8],
            },
          ],
        },
        {
          id: 'transfer-outlet', shot: shots.invTransferNew,
          title: 'Dikirim gudang, dicek di outlet.',
          text: 'Outlet meminta, Gudang Pusat mengirim. Stok bertambah setelah barangnya benar-benar diterima.',
          points: [
            {
              text: 'Lihat stok Gudang Pusat',
              shot: shots.invTransferPick,
              pros: ['Meminta yang memang ada', 'Tidak perlu menelepon lebih dulu'],
              at: [27.4, 33.4, 44.4, 45], small: [36.4, 46.4, 27.6, 32.2],
            },
            {
              text: 'Ikuti status kirimannya',
              pros: ['Diminta, dikirim, atau sudah diterima', 'Barang di jalan tidak hilang jejak'],
              at: [16.9, 39.6, 53.4, 37], small: [40.6, 39.8, 18.4, 36.6],
            },
            {
              text: 'Diterima 294 dari 300',
              shot: shots.invTransfer,
              pros: ['Yang rusak dicatat terpisah', 'Alasannya wajib diisi'],
              at: [35.8, 11.8, 27.7, 26],
            },
          ],
        },
      ],
    },
    {
      kind: 'row', title: 'Di gudang, cukup dari ponsel.',
      items: [
        {
          name: 'Terima barang', shot: shots.purchasingReceiveMobile, at: [5, 58.9, 90, 27.2],
          text: 'Datang lebih dari pesanan? Tagihkan, atau catat sebagai bonus.',
        },
        {
          name: 'Catat buang', shot: shots.invWasteMobile, at: [8.4, 71.6, 91.6, 27.7],
          text: 'Alasannya dipilih dari daftar, jadi laporannya mudah dibaca.',
        },
        {
          name: 'Hitung opname', shot: shots.invCountMobile, at: [5, 42.2, 90, 27.2],
          text: 'Hitung sambil berdiri di depan rak, satu barang demi satu.',
        },
      ],
    },
  ],

  // Dimas plans a happy hour, Sari applies what runs at the till, and Dimas reads what the voucher RIMBUN20 brought in.
  promo: [
    {
      kind: 'opening', id: 'promo-dasar', shot: shots.promoSummary, phone: shots.orderVoucher,
      title: 'Promo mana yang benar-benar laku?',
      text: 'Setiap promo mencatat pemakaian, biaya, dan penjualannya, dari kasir sampai ponsel tamu.',
    },
    {
      kind: 'story', title: 'Satu promo, dihitung sebelum dijalankan.',
      steps: [
        {
          id: 'promo-produk', shot: shots.promoTypes,
          title: 'Dimas tahu untung ruginya dulu.',
          text: 'Ia ingin mengisi jam sepi dengan Happy Hour, tanpa menjual di bawah modal.',
          points: [
            {
              text: 'Pilih jenis promonya',
              pros: ['Per menu, per nota, atau dengan kode', 'Berlaku di kasir dan di tablet pelayan'],
              at: [16.9, 20, 81.3, 26.4], small: [17.4, 27.2, 27, 17.4],
            },
            {
              text: 'Diskon 55%? Ayam geprek rugi',
              shot: shots.promoCost,
              pros: ['Ketahuan sebelum promonya berjalan', 'Untung setiap menu dihitung dari HPP'],
              at: [35.6, 30.4, 28, 33.2],
            },
            {
              text: 'Perkiraan biayanya terlihat',
              shot: shots.promoCost,
              pros: ['Dihitung dari penjualan 30 hari terakhir', 'Anggaran promonya bisa ditentukan dulu'],
              at: [35.6, 66.6, 28, 6.4],
            },
            {
              text: 'Hanya di jam sepi',
              shot: shots.promoSchedule,
              pros: ['Harga normal kembali sendiri pukul 17.00', 'Akhir pekan tidak ikut terpotong'],
              at: [17.4, 41.6, 52.8, 20.8], small: [17.4, 41.6, 26.6, 20.8],
            },
            {
              text: 'Batasi jumlah pemakaiannya',
              shot: shots.promoSchedule,
              pros: ['Biaya promo tidak melewati rencana', 'Berhenti sendiri setelah 200 kali'],
              at: [16.9, 65.4, 53.8, 14.4], small: [43.4, 71.2, 26.8, 8.2],
            },
          ],
        },
        {
          id: 'kode-promo', shot: shots.promoTill, as: 'tablet',
          title: 'Sari tidak perlu menghafal promo.',
          text: 'Semua promo untuk pesanan ini tampil di kasir, termasuk yang belum bisa dipakai.',
          points: [
            {
              text: 'Semua kode, siap dipilih',
              pros: ['Potongannya terlihat sebelum dipilih', 'Sisa kuota dan masa berlakunya jelas'],
              at: [35.9, 48.8, 28.2, 28.4],
            },
            {
              text: 'Belum berlaku, ini alasannya',
              shot: shots.promoWhyNot,
              pros: ['Tamu tahu kurang berapa lagi', 'Kesempatan menawarkan satu menu tambahan'],
              at: [35.9, 36.2, 28.2, 8],
            },
            {
              text: 'Diskon kustom minta persetujuan',
              shot: shots.promoCustomPin,
              pros: ['Tidak ada potongan diam-diam', 'Manajer menyetujui dengan PIN-nya'],
              at: [39.9, 35.2, 20.2, 29.6],
            },
          ],
        },
        {
          id: 'hasil-promo', shot: shots.promoCode,
          title: 'Lalu hasilnya dibaca.',
          text: 'Voucher RIMBUN20 sudah dipakai 27 kali. Dimas tahu pasti apa yang dibawanya.',
          points: [
            {
              text: 'Biaya dan penjualannya berdampingan',
              pros: ['Promo yang tidak menutup biaya ketahuan', 'Keputusan berikutnya punya dasar angka'],
              at: [17.6, 46.6, 52.4, 9.2], small: [30.8, 46.6, 25.9, 9.2],
            },
            {
              text: 'Setiap pemakaian tercatat',
              pros: ['Ada waktu, pesanan, dan nama tamunya', 'Kode yang tersebar terlalu luas terlihat'],
              at: [17.8, 70.8, 52, 29], small: [18.6, 71, 20.4, 22],
            },
            {
              text: 'Jeda kapan saja',
              shot: shots.promoPause,
              pros: ['Kasir, pelayan, dan Qash Order berhenti bersamaan', 'Catatannya tetap tersimpan'],
              at: [37.8, 41.4, 23.6, 17.4],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'promo-total', shot: shots.appliedChip,
      title: 'Belanja 150 ribu, diskonnya otomatis.',
      at: [0, 4, 100, 96],
    },
  ],

  // Bagas clocks in for the shift Siang of 16 December; Ratna sets the rules and sees the result.
  kehadiran: [
    {
      kind: 'opening', id: 'rekap-kehadiran', shot: shots.attendanceSummary, phone: shots.attendanceClock,
      title: 'Kehadiran sebulan, satu layar.',
      text: 'Siapa hadir, terlambat, atau cuti. Semuanya dari absen di ponsel karyawan sendiri.',
    },
    {
      kind: 'story', title: 'Bagas absen, Ratna langsung tahu.',
      steps: [
        {
          id: 'absensi', shot: shots.attendanceClock,
          title: 'Absen dari ponsel Bagas sendiri.',
          text: 'Shift siang mulai pukul 14.00. Tanpa mesin absen, cukup ponsel di sakunya.',
          points: [
            {
              text: 'Masih terlalu jauh',
              shot: shots.attendanceOutside,
              pros: ['Tidak bisa absen dari rumah', 'Jaraknya dihitung sampai ke meter'],
              at: [5.4, 60.2, 89, 10.6],
            },
            {
              text: 'Foto saat itu juga',
              shot: shots.attendanceSelfie,
              pros: ['Titip absen ke teman mudah ketahuan', 'Fotonya tersimpan bersama jam masuknya'],
              at: [8.6, 29.6, 82.6, 50.8],
            },
            {
              text: 'Tiga pemeriksaan, satu ketukan',
              shot: shots.attendanceConfirm,
              pros: ['Selfie, lokasi, dan jam kerja sekaligus', 'Foto yang kurang jelas bisa diulang'],
              at: [8.6, 76.8, 82.6, 17.4],
            },
            {
              text: 'Jam kerjanya mulai dihitung',
              shot: shots.attendanceWorking,
              pros: ['Tidak ada lembar absen akhir bulan', 'Bagas melihat durasinya sendiri'],
              at: [6.6, 51.2, 86.8, 17.2],
            },
            {
              text: 'Terlambat? Tulis alasannya',
              shot: shots.attendanceLate,
              pros: ['Alasannya langsung sampai ke HR', 'Tidak tercecer di chat grup'],
              at: [9, 45.4, 82.4, 16.6],
            },
          ],
        },
        {
          id: 'shift', shot: shots.attendanceShift,
          title: 'Aturannya Anda tentukan sekali.',
          text: 'Setiap shift punya batas waktunya. Setiap outlet punya cara absen dan lokasinya.',
          points: [
            {
              text: 'Batas terlambat per shift',
              pros: ['Lewat sepuluh menit, langsung ditandai', 'Absen dibuka paling awal 30 menit sebelumnya'],
              at: [62.8, 12.8, 35.4, 26], small: [63, 13.2, 17.6, 25.2],
            },
            {
              text: 'Pilih cara memeriksanya',
              shot: shots.attendanceSettings,
              pros: ['Seketat atau selonggar kebutuhan outlet', 'Bisa berbeda di cabang lain'],
              at: [71.8, 15.6, 26.6, 29],
            },
            {
              text: 'Tandai titiknya di peta',
              shot: shots.attendanceMap,
              pros: ['Alamatnya terisi dari pin', 'Radiusnya bisa diperlebar atau dipersempit'],
              at: [33.2, 34.2, 32.8, 26.8],
            },
          ],
        },
        {
          id: 'detail-kehadiran', shot: shots.attendanceDayList,
          title: 'Ratna melihat hari itu.',
          text: 'Absen Bagas pukul 13.52 sudah ada di daftar, bersama tujuh rekannya.',
          points: [
            {
              text: 'Yang terlambat ditandai sendiri',
              pros: ['Tidak perlu mencocokkan jam satu per satu', 'Cara absen setiap orang ikut terlihat'],
              at: [48, 37.2, 50.2, 46.8], small: [83.4, 37.4, 11.6, 21.4],
            },
            {
              text: 'Lupa absen? Ajukan koreksi',
              shot: shots.attendanceCorrections,
              pros: ['Jam lama dan jam baru berdampingan', 'Alasannya dibaca sebelum disetujui'],
              at: [35.6, 35.6, 28.2, 15.8], small: [39.2, 36.4, 24.2, 14.8],
            },
            {
              text: 'Setujui beberapa sekaligus',
              shot: shots.attendanceCorrections,
              pros: ['Tiga pengajuan beres dalam sekali buka', 'Rekap bulanannya ikut diperbarui'],
              at: [35.6, 24.6, 28.2, 9.6],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'bukti-absen', shot: shots.attendanceDetail,
      title: 'Wajah, tempat, dan jam. Tercatat.',
      at: [0, 14, 100, 64],
    },
  ],

  // Ratna plans 14 to 20 December, Bagas asks for leave and a swap, Dimas checks the pay of November.
  hrm: [
    {
      kind: 'opening', id: 'roster', shot: shots.roster, phone: shots.hrmSchedule,
      title: 'Seminggu kerja di satu papan.',
      text: 'Siapa bekerja kapan, per posisi atau departemen, dan hari mana yang masih kurang orang.',
    },
    {
      kind: 'story', title: 'Dari jadwal sampai gaji.',
      steps: [
        {
          id: 'susun-roster', shot: shots.hrmAssign,
          title: 'Sabtu masih kurang satu orang.',
          text: 'Ratna menyusun minggu depannya sambil melihat kebutuhan setiap hari.',
          points: [
            {
              text: 'Kekurangan terlihat per posisi',
              shot: shots.hrmCoverage,
              pros: ['Ketahuan sebelum hari ramainya datang', 'Kebutuhan akhir pekan boleh berbeda'],
              at: [71, 9.2, 27.2, 32.2], small: [71, 15.7, 27.2, 25.6],
            },
            {
              text: 'Tetapkan shift dan catatannya',
              pros: ['Yang sedang cuti tidak bisa dijadwalkan', 'Pesan untuk hari itu ikut tersimpan'],
              at: [71, 10.2, 27.4, 19.4],
            },
            {
              text: 'Periksa dulu, baru terbitkan',
              shot: shots.hrmPublish,
              pros: ['Draf belum terlihat oleh karyawan', 'Hanya yang jadwalnya berubah yang dikabari'],
              at: [37.9, 32.1, 23.5, 35.8], small: [39, 42.3, 21.2, 17.8],
            },
          ],
        },
        {
          id: 'cuti', shot: shots.hrmLeave,
          title: 'Bagas mengajukan cuti dari ponsel.',
          text: 'Adiknya wisuda di Bandung. Tidak ada formulir kertas yang perlu dicari.',
          points: [
            {
              text: 'Lihat jadwalnya sendiri',
              shot: shots.hrmSchedule,
              pros: ['Tidak perlu bertanya di grup', 'Hari liburnya langsung terlihat'],
              at: [16.5, 20.2, 75.4, 29],
            },
            {
              text: 'Sisa jatah langsung dihitung',
              pros: ['Cuti melebihi jatah tidak bisa dikirim', 'Hari libur tidak ikut memotong jatah'],
              at: [14.2, 19.6, 82, 31],
            },
            {
              text: 'Siapa yang menggantikan',
              pros: ['Pekerjaannya tidak ditinggal kosong', 'Manajer membacanya sebelum memutuskan'],
              at: [14.2, 68.6, 82, 14.4],
            },
          ],
        },
        {
          id: 'tukar-shift', shot: shots.hrmSwap,
          title: 'Tukar shift tanpa grup chat.',
          text: 'Jumat malam ada acara keluarga. Bagas meminta shift pagi milik Sari.',
          points: [
            {
              text: 'Pilih shift dan rekannya',
              pros: ['Harinya jelas bagi keduanya', 'Bisa juga diserahkan tanpa menukar'],
              at: [12, 14, 84, 36],
            },
            {
              text: 'Sertakan alasannya',
              pros: ['Rekannya tahu kenapa diminta', 'Manajer membaca kalimat yang sama'],
              at: [12, 50.4, 84, 17.2],
            },
            {
              text: 'Sari menerima atau menolak',
              shot: shots.hrmSwapAnswer,
              pros: ['Tidak ada yang dipaksa bertukar', 'Setelah diterima, baru naik ke manajer'],
              at: [16.4, 23.5, 75.6, 18.4],
            },
          ],
        },
        {
          id: 'persetujuan', shot: shots.hrmApprovals,
          title: 'Semua pengajuan dalam satu daftar.',
          text: 'Cuti, lembur, koreksi absen, dan tukar shift menunggu Ratna di satu tempat.',
          points: [
            {
              text: 'Putuskan langsung dari daftar',
              pros: ['Yang paling lama menunggu di atas', 'Tidak ada pengajuan yang terselip di chat'],
              at: [61.6, 12.6, 37.6, 37.4], small: [61.9, 25.3, 19.4, 12],
            },
            {
              text: 'Keduanya sudah sepakat',
              shot: shots.hrmSwaps,
              pros: ['Ratna tinggal memeriksa harinya', 'Setelah disetujui, roster berubah sendiri'],
              at: [17, 26.9, 23, 29], small: [17, 46.5, 23, 9.2],
            },
          ],
        },
        {
          id: 'payroll', shot: shots.hrmPayrollRun,
          title: 'Gajinya sudah membaca kehadiran.',
          text: 'Dimas memeriksa gaji November. Hadir, telat, cuti, dan lembur sudah masuk.',
          points: [
            {
              text: 'Kehadiran di balik gajinya',
              shot: shots.hrmPayslip,
              pros: ['Pertanyaan karyawan terjawab di tempat', 'Tidak menyalin angka dari lembar absen'],
              at: [63.9, 18.8, 34, 20.4], small: [64, 21.6, 17, 14.9],
            },
            {
              text: 'Setiap potongan ada rumusnya',
              shot: shots.hrmPayslip,
              pros: ['Iuran BPJS dihitung dari persentasenya', 'Uang makan mengikuti hari hadir'],
              at: [63.9, 40.4, 34, 39.6], small: [64, 63.1, 17, 16.7],
            },
            {
              text: 'File transfer untuk bank',
              pros: ['Nomor rekening tidak diketik satu per satu', 'Uangnya tetap Anda yang mengirim'],
              at: [76, 29.8, 22.4, 7.6],
            },
          ],
        },
      ],
    },
    {
      kind: 'row', title: 'Sekali lihat, tanpa bertanya.',
      items: [
        {
          id: 'dasbor-hrm', name: 'Dasbor HRM', shot: shots.hrmDashboard, at: [16.8, 15.1, 19.8, 14.1],
          text: 'Siapa yang bertugas, terlambat, atau cuti hari ini, tanpa menelepon outlet.',
        },
        {
          id: 'karyawan-departemen', name: 'Karyawan & departemen', shot: shots.hrmProfile, at: [35.2, 38.6, 20, 16.2],
          text: 'Departemen, posisi, dan masa kerja. Nomor rekeningnya tersembunyi sampai dibuka.',
        },
        {
          name: 'Slip gaji di ponsel', shot: shots.hrmPayslipMobile, at: [14.4, 19, 83, 15.6],
          text: 'Karyawan melihat gajinya sudah dibayar, lalu mengunduh slipnya sendiri.',
        },
      ],
    },
  ],

  // One void of 16 December (order #032, table T7): what Sari may do, who approves it, and what Dimas reads afterwards.
  keamanan: [
    {
      kind: 'story', title: 'Satu void, dari izin sampai jejak.',
      steps: [
        {
          id: 'hak-akses', shot: shots.secRole,
          title: 'Kasir hanya membuka yang perlu.',
          text: 'Dimas menentukan apa yang boleh dilihat dan dilakukan setiap peran.',
          points: [
            {
              text: 'Mulai dari template',
              shot: shots.secRoleNew,
              pros: ['Peran umum tidak disusun dari nol', 'Isinya bebas Anda ubah setelahnya'],
              at: [35.7, 41.2, 27.9, 38.6], small: [35.7, 41.2, 27.9, 20.5],
            },
            {
              text: 'Nyalakan halaman dan tindakannya',
              pros: ['Halaman yang mati hilang dari menu', 'Membuka dan mengubah diatur terpisah'],
              at: [17.2, 64.8, 41, 19.8], small: [17.2, 65, 19.2, 10.2],
            },
            {
              text: 'Izin sensitif diberi tanda',
              pros: ['Void dan refund tidak terberi tanpa sadar', 'Jumlahnya terlihat di ringkasan peran'],
              at: [82, 72.3, 15.8, 9.4],
            },
            {
              text: 'Periksa sebelum disimpan',
              shot: shots.secRoleChanges,
              pros: ['Yang diberikan dan dicabut berdampingan', 'Tahu berapa orang yang terkena'],
              at: [17, 82.3, 53, 9.6], small: [17.2, 83, 19, 9],
            },
            {
              text: 'Pilih tindakan yang butuh PIN',
              shot: shots.secPinRules,
              pros: ['Void, refund, diskon, sampai penyesuaian stok', 'Aturannya mati sampai Anda menyalakannya'],
              at: [38.2, 59.2, 59.4, 28.9], small: [38.6, 59.3, 19.4, 28.4],
            },
          ],
        },
        {
          id: 'pin', shot: shots.secVoid, as: 'tablet',
          title: 'Void tidak bisa sendirian.',
          text: 'Pesanan meja T7 tercatat dobel. Sari butuh persetujuan untuk membatalkannya.',
          points: [
            {
              text: 'Alasannya wajib diisi',
              pros: ['Pola pembatalan bisa dibicarakan dengan data', 'Yang belum dibuat, stoknya kembali'],
              at: [37.4, 59, 25.2, 11.8],
            },
            {
              text: 'Pilih siapa yang menyetujui',
              shot: shots.secApprover,
              pros: ['Hanya yang berwenang yang muncul', 'Yang belum punya PIN ikut terlihat'],
              at: [40.1, 32, 19.9, 36], small: [40.9, 39.8, 18.2, 20.6],
            },
            {
              text: 'Ratna mengetik PIN-nya',
              shot: shots.secPinPad,
              pros: ['Tidak perlu masuk dengan akun lain', 'Kasir tidak perlu tahu angkanya'],
              at: [40.1, 23.8, 19.9, 52.4], small: [40.9, 30.6, 18.2, 11],
            },
            {
              text: 'PIN salah, void berhenti',
              shot: shots.secPinWrong,
              pros: ['Pesanannya tetap utuh', 'Terlalu sering salah, PIN terkunci sementara'],
              at: [40.6, 65.3, 19, 9.5],
            },
          ],
        },
        {
          id: 'log-pin', shot: shots.secPinLog,
          title: 'Setiap PIN meninggalkan jejak.',
          text: 'Dimas membuka aktivitas PIN Ratna kapan saja, dari laptopnya.',
          points: [
            {
              text: 'Siapa, untuk apa, kapan',
              pros: ['Nomor pesanannya ikut tersimpan', 'Peminta dan penyetuju sama-sama tercatat'],
              at: [35.7, 18.1, 27.9, 13.5],
            },
            {
              text: 'Yang gagal ikut tercatat',
              pros: ['Percobaan menebak PIN ketahuan', 'Ada nama orang yang mencobanya'],
              at: [35.7, 39.4, 27.9, 7.6],
            },
            {
              text: 'Catatannya tidak bisa dihapus',
              pros: ['Berlaku juga bagi pemilik PIN-nya', 'Bisa dipegang saat ada yang membantah'],
              at: [35.6, 80.8, 28, 10.6], small: [35.6, 88.1, 14.6, 3.8],
            },
          ],
        },
      ],
    },
  ],
  // Wednesday 16 December at Rimbun Margonda, in the order it happens; the day is opened on the next morning, the 17th.
  'back-office': [
    {
      kind: 'opening', id: 'dasbor', shot: shots.boDashboard,
      title: 'Outlet Anda, dalam satu layar.',
      text: 'Penjualan, pesanan aktif, meja, dan dapur hari ini, tanpa menelepon siapa pun.',
    },
    {
      kind: 'story', title: 'Satu hari kerja, lalu besok lagi.',
      steps: [
        {
          id: 'hari-kerja', shot: shots.boDayLive,
          title: 'Siang hari, labanya sudah terbaca.',
          text: 'Ratna membuka hari pukul 07.31. Lima jam kemudian, angkanya sudah bercerita.',
          points: [
            {
              text: 'Untung, bukan hanya omzet',
              pros: ['HPP setiap menu sudah dikurangkan', 'Margin terlihat sebelum hari berakhir'],
              at: [57.7, 38.3, 40.6, 9.6], small: [78.2, 38.3, 20.1, 9.6],
            },
            {
              text: 'Uang masuk per metode',
              shot: shots.boDashboard,
              pros: ['Tunai dan QRIS tidak tercampur', 'Porsi setiap metode langsung terlihat'],
              at: [71.4, 31.6, 26.3, 33.4], small: [82, 44.6, 15.4, 12.6],
            },
            {
              text: 'Menu yang paling laku',
              pros: ['Persiapan sore mengikuti yang ramai', 'Nilai rupiahnya ikut terbaca'],
              at: [71.7, 64.8, 26.4, 15.8],
            },
          ],
        },
        {
          id: 'tutup-hari', shot: shots.boDayCheck,
          title: 'Tutup hari, tidak ada yang tertinggal.',
          text: 'Pukul 22.20 Ratna menutup hari. Qash memeriksa dapur, meja, dan kasir dulu.',
          points: [
            {
              text: 'Meja belum bayar ketahuan',
              pros: ['Tagihan T7 diselesaikan malam itu juga', 'Kasir yang lupa tutup ikut terlihat'],
              at: [75.6, 10.6, 22.3, 14.2],
            },
            {
              text: 'Selisih kas langsung terhitung',
              shot: shots.boDayReview,
              pros: ['Isi laci berdampingan dengan catatannya', 'Dibicarakan selagi semua masih ingat'],
              at: [75.6, 18.2, 22.3, 9.8],
            },
            {
              text: 'Sekali tutup, angkanya terkunci',
              shot: shots.boDayReview,
              pros: ['Rekapnya tidak berubah diam-diam', 'Meja yang sudah lunas ikut ditutup'],
              at: [75.6, 28.6, 22.3, 16.6],
            },
          ],
        },
        {
          id: 'rekap-harian', shot: shots.boDayRecap,
          title: 'Dimas membaca rekapnya dari rumah.',
          text: 'Hari Rabu sudah ditutup, lengkap dengan jam dan nama orangnya.',
          points: [
            {
              text: 'Penjualan, diskon, dan laba',
              pros: ['Diskon dan refund tidak tersembunyi', 'Bentuknya sama setiap hari'],
              at: [57.7, 38.6, 40.6, 18.2], small: [78.2, 38.6, 20.1, 18.2],
            },
            {
              text: 'Yang batal ikut tertulis',
              pros: ['Dua pesanan batal tidak menghilang', 'Jumlahnya bisa dibandingkan antarhari'],
              at: [71.7, 58.6, 26.4, 6.6], small: [72, 59, 14, 5.8],
            },
            {
              text: 'Unduh atau cetak',
              pros: ['PDF-nya siap dikirim ke pembukuan', 'Arsip kertas tetap bisa disimpan'],
              at: [80.4, 9.8, 18, 4.8],
            },
          ],
        },
        {
          id: 'buka-hari', shot: shots.boDayOpen,
          title: 'Besok pagi, siap atau belum?',
          text: 'Kamis pukul 06.48, sebelum pintu dibuka, Ratna melihat keadaan outletnya.',
          points: [
            {
              text: 'Kemarin sudah beres',
              pros: ['Penjualan dua hari tidak tercampur', 'Pendapatannya langsung terbaca'],
              at: [35.7, 31.6, 27.9, 8.2],
            },
            {
              text: 'Tim dan stok diperiksa',
              pros: ['Yang belum datang segera dihubungi', 'Bahan habis diketahui sebelum pesanan pertama'],
              at: [35.7, 40.6, 27.9, 25.6], small: [35.9, 40.9, 18, 25],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'dasbor-pemilik', shot: shots.boOwner,
      title: 'Rabu ini, dibanding Rabu lalu.',
      at: [64.7, 33.1, 33.4, 31], small: [17, 15.5, 19.8, 16.3],
    },
    {
      kind: 'story', title: 'Dari satu outlet ke semuanya.', flip: true,
      steps: [
        {
          id: 'laporan', shot: shots.boExport,
          title: 'Laporannya siap untuk pembukuan.',
          text: 'Dimas memilih bulan ini, lalu mengirim angkanya ke bagian keuangan.',
          points: [
            {
              text: 'Pilih rentang waktunya',
              pros: ['Naik atau turun langsung terbaca', 'Dibandingkan dengan tanggal yang sama'],
              at: [16.6, 16.2, 41, 16.6], small: [16.8, 23, 20, 9.6],
            },
            {
              text: 'Ekspor sesuai kebutuhan',
              pros: ['Excel untuk dihitung, PDF untuk dibagikan', 'Baris pesanan mentah bisa disertakan'],
              at: [76.2, 13.8, 15.3, 21.4],
            },
          ],
        },
        {
          id: 'multi-outlet', shot: shots.boOutlets,
          title: 'Pindah outlet tanpa ganti akun.',
          text: 'Dua kedai dan satu gudang berjalan di bawah satu bisnis.',
          points: [
            {
              text: 'Satu kartu per outlet',
              pros: ['Penjualan dan meja aktifnya terlihat', 'Tahu berapa orang di sana'],
              at: [16.9, 19.1, 54, 26.8], small: [16.9, 19.1, 26.7, 26.8],
            },
            {
              text: 'Ganti dari atas layar',
              shot: shots.boSwitch,
              pros: ['Seluruh angkanya ikut berganti', 'Halaman yang dibuka tetap sama'],
              at: [16.4, 0.7, 15.5, 24.4], small: [16.6, 0.9, 14.9, 24],
            },
            {
              text: 'Semua berdampingan',
              shot: shots.boOwner,
              pros: ['Outlet yang belum buka terlihat', 'Porsi penjualannya bisa dibandingkan'],
              at: [17, 33.1, 47, 31], small: [18.4, 40.3, 14.6, 18],
            },
          ],
        },
        {
          id: 'manajemen-karyawan', shot: shots.boUsers,
          title: 'Orang baru, akses yang pas.',
          text: 'Yusuf masuk sebagai manajer. Dimas membuatkan akunnya sebelum hari pertama.',
          points: [
            {
              text: 'Tentukan perannya',
              shot: shots.boUserAdd,
              pros: ['Menunya mengikuti peran itu', 'Peran baru bisa langsung dibuat'],
              at: [20.6, 12, 27.6, 8.6],
            },
            {
              text: 'Pilih outlet yang dibuka',
              shot: shots.boUserAdd,
              pros: ['Data cabang lain tetap tertutup', 'Bantuan ke cabang lain tetap bisa'],
              at: [20.6, 42.6, 54.6, 16.8], small: [57, 45.2, 18, 8.8],
            },
            {
              text: 'Undang lewat email',
              shot: shots.boUserAdd,
              pros: ['Kata sandinya dibuat sendiri', 'Tautan berlaku tiga hari'],
              at: [20.8, 72.9, 27.4, 10.2],
            },
            {
              text: 'Matikan saat berhenti',
              pros: ['Aksesnya tertutup dengan satu sakelar', 'Riwayat kerjanya tetap ada'],
              at: [62.2, 33.6, 35.6, 28.3], small: [62.2, 33.6, 27.6, 16.9],
            },
          ],
        },
      ],
    },
  ],

  // The website of Kedai Rimbun, from its style to the first order.
  'design-studio': [
    {
      kind: 'opening', id: 'design-studio', shot: shots.studioPublished, phone: shots.websiteHome,
      title: 'Ubah website, langsung di halamannya.',
      text: 'Klik tulisannya, ganti fotonya, lalu terbitkan. Laptop dan ponsel ikut berubah.',
    },
    {
      kind: 'story', title: 'Dari memilih gaya sampai pesanan pertama.',
      steps: [
        {
          id: 'gaya-dan-susunan', shot: shots.studioEditor,
          title: 'Dimas mulai dari gayanya.',
          text: 'Kedai Rimbun sudah punya logo dan menu. Tinggal websitenya.',
          points: [
            {
              text: 'Pilih gaya siap pakai',
              shot: shots.studioPresets,
              pros: ['Font, warna, dan tombol langsung serasi', 'Berganti gaya tanpa menyusun ulang'],
              at: [1.4, 6.4, 18, 27.4],
            },
            {
              text: 'Sesuaikan dengan merek Anda',
              shot: shots.studioPresets,
              pros: ['Tampilannya tetap terasa milik Anda', 'Cukup beberapa klik, tanpa desainer'],
              at: [1.4, 34.6, 18, 34],
            },
            {
              text: 'Atur urutan bagiannya',
              shot: shots.studioSections,
              pros: ['Seret saja untuk memindahkannya', 'Yang belum siap bisa disembunyikan dulu'],
              at: [1.4, 2.4, 18.4, 36.8], small: [1.4, 10.8, 18, 28.2],
            },
          ],
        },
        {
          id: 'ubah-isi', shot: shots.studioText,
          title: 'Lalu isinya, langsung di tempatnya.',
          text: 'Tidak ada formulir panjang. Yang Anda klik, itulah yang berubah.',
          points: [
            {
              text: 'Ketik di atas halamannya',
              pros: ['Hasilnya terlihat selagi mengetik', 'Salah ubah bisa dikembalikan'],
              at: [15.2, 22.6, 30.2, 18], small: [15.4, 22.8, 29.6, 9.8],
            },
            {
              text: 'Ganti fotonya',
              shot: shots.studioPhoto,
              pros: ['Kedai Anda sendiri, bukan foto contoh', 'Ukuran yang pas sudah disarankan'],
              at: [38.2, 34.7, 23.6, 30.5], small: [38.5, 35.2, 23, 29.5],
            },
            {
              text: 'Arahkan tombol ke pemesanan',
              shot: shots.studioButton,
              pros: ['Pengunjung tinggal sekali ketuk untuk memesan', 'Tautan lain juga bisa dipasang'],
              at: [38.2, 34.9, 23.6, 30.1], small: [38.5, 35.4, 23, 29.2],
            },
            {
              text: 'Periksa versi ponselnya',
              shot: shots.studioPhone,
              pros: ['Susunannya sudah mengikuti layar kecil', 'Tidak perlu membuat halaman kedua'],
              at: [34.6, 7.2, 20.8, 90.8], small: [34.8, 7.5, 20.4, 37.6],
            },
          ],
        },
        {
          id: 'terbitkan', shot: shots.studioPublished,
          title: 'Satu tombol, lalu tayang.',
          text: 'Selama diedit, pengunjung masih melihat halaman yang lama.',
          points: [
            {
              text: 'Terbitkan saat sudah siap',
              pros: ['Halaman setengah jadi tidak terlihat tamu', 'Waktunya Anda yang menentukan'],
              at: [86.4, 92.4, 13, 7], small: [86.6, 93, 12.6, 6],
            },
            {
              text: 'Bagikan tautan atau QR',
              shot: shots.studioQr,
              pros: ['Siap dipasang di Instagram atau brosur', 'Bisa dicoba dulu di ponsel sendiri'],
              at: [40.1, 33.4, 19.9, 33.2],
            },
          ],
        },
        {
          id: 'pesan-online', shot: shots.websiteHome,
          title: 'Tamu membuka, lalu memesan.',
          text: 'Dari tombol di website, tamu sampai ke menu yang sama dengan kasir.',
          points: [
            {
              text: 'Cukup ketuk Pesan Sekarang',
              pros: ['Tanpa memasang aplikasi', 'Tanpa membuat akun'],
              at: [3, 46, 94, 8.4], small: [3, 46, 52, 8.4],
            },
            {
              text: 'Menu dan harganya mengikuti kasir',
              shot: shots.orderingMobile,
              pros: ['Cukup diubah di satu tempat', 'Promo yang berjalan ikut tampil'],
              at: [2.5, 25, 95, 24.4],
            },
            {
              text: 'Keranjang sampai pembayaran',
              shot: shots.orderingMobile,
              pros: ['Pesanannya masuk ke daftar yang sama', 'Dibayar dari ponsel itu juga'],
              at: [2.6, 90.4, 94.8, 9],
            },
          ],
        },
      ],
    },
    {
      kind: 'close-up', id: 'tautan-pesanan', shot: shots.orderingDesktop,
      title: 'Satu tautan untuk semua tempat.',
      at: [16.6, 78, 81.8, 22], small: [17, 78.4, 23.3, 21.5],
    },
  ],
};
