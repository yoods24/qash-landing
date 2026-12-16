import type { ImageMetadata } from "astro";

import posLaptop from "./assets/features/pos/laptop.png";
import posMobile from "./assets/features/pos/mobile.png";
import posSession from "./assets/features/pos/session.png";
import reportCashier from "./assets/features/reports/cashier.png";
import billTable from "./assets/features/bill/table.png";
import billPerOrder from "./assets/features/bill/per-order.png";
import waiterTakeOrder from "./assets/features/waiter/take-order-mobile.png";
import kdsBoard from "./assets/features/kds/board.png";
import kdsScene from "./assets/features/kds/board-display.png";
import waiterScene from "./assets/features/waiter/take-order-image.png";
import tablesScene from "./assets/features/tables/floor-plan-image.png";
import studioScene from "./assets/features/design-studio/design-studio-image.png";
import floorPlan from "./assets/features/tables/floor-plan.png";
import reservationCalendar from "./assets/features/reservations/calendar.png";
import orderingDesktop from "./assets/features/ordering/desktop.png";
import orderingMobile from "./assets/features/ordering/mobile.png";
import studioEditor from "./assets/features/design-studio/editor.png";
import promoSummary from "./assets/features/promo/summary.png";
import reportInventory from "./assets/features/reports/inventory.png";
import attendanceSummary from "./assets/features/attendance/summary.png";
import attendanceDetail from "./assets/features/attendance/detail.png";
import rosterWeek from "./assets/features/hrm/roster.png";
import ordersList from "./assets/features/orders/list.png";
import eReceipt from "./assets/features/orders/e-receipt.png";
import reservationScene from "./assets/features/reservations/calendar-scene.png";
import invAnalytics from "./assets/features/inventory/analytics.png";
import invAnalyticsScene from "./assets/features/inventory/analytics-scene.png";
import stockMovement from "./assets/features/inventory/stock-movement.png";
import stockOpname from "./assets/features/inventory/stock-opname.png";
import posScene from "./assets/features/pos/pos-scene.png";
import promoScene from "./assets/features/promo/summary-scene.png";
import appliedChip from "./assets/features/promo/applied-chip.png";
import attendanceScene from "./assets/features/attendance/summary-scene.png";
import customersMain from "./assets/features/customers/main.png";
import purchasingMain from "./assets/features/purchasing/main.png";
import paymentsDigital from "./assets/features/payments/digital.png";
import driveThru from "./assets/brand/images/drive-thru-handoff.png";
import coffeeShopHero from "./assets/business/coffee-shop-hero.jpg";
import qashBook from "./assets/brand/images/qash-book.jpg";
import phoneFabric from "./assets/brand/images/phone-on-fabric.jpg";
import barEvening from "./assets/brand/images/bar-evening.jpg";
import appScreens from "./assets/brand/images/app-screens-grid.jpg";
import coffeeOrder from "./assets/brand/images/coffee-order-phone.jpg";

/** An imported image's plain metadata. Reading width or height off the import itself tells Astro the original file is
 *  used as is and keeps it in the build; the clone carries the same numbers without the bookkeeping. */
export const plain = (img: ImageMetadata): ImageMetadata =>
  (img as ImageMetadata & { clone?: ImageMetadata }).clone ?? img;

export type ShotKind = "laptop" | "tablet" | "phone" | "card";
export interface Shot {
  src: ImageMetadata;
  kind: ShotKind;
  alt: string;
  /** Cut on its own edges, so ModuleSheet.astro neither trims it nor minds marking a spot on it. */
  clean?: boolean;
}

/** Pixels of the file for every pixel of the app: the cut-out cards and the desktop captures of 16 December are twice as
 *  sharp as the older ones, and a phone is 390 wide. */
export const density = ({ src, kind }: Shot): number =>
  kind === "phone"
    ? plain(src).width / 390
    : kind === "card" || plain(src).width > 1920
      ? 2
      : 1;

/** A part of a screenshot, in percent of it: left, top, width, height. */
export type Spot = [number, number, number, number];

/** A spot the page moves in on, on a screen of its own when the device has to change screens for it. */
export interface View {
  at: Spot;
  shot?: Shot;
}

// The captures of 16 December, named by their path: "pos/open-register".
const captures = import.meta.glob<{ default: ImageMetadata }>(
  "./assets/features/**/*.webp",
  { eager: true },
);
const file = (src: ImageMetadata | string): ImageMetadata =>
  typeof src === "string"
    ? captures[`./assets/features/${src}.webp`].default
    : src;

const laptop = (src: ImageMetadata | string, alt: string): Shot => ({
  src: file(src),
  kind: "laptop",
  alt,
});
const phone = (src: ImageMetadata | string, alt: string): Shot => ({
  src: file(src),
  kind: "phone",
  alt,
});
const card = (src: ImageMetadata, alt: string): Shot => ({
  src,
  kind: "card",
  alt,
});

// Every screenshot, named once, so pages can compose them without re-importing.
export const shots = {
  posLaptop: laptop(
    posLaptop,
    "Layar kasir Qash: menu di kiri, dan di kanan pesanan meja T3 berisi tiga item dengan total Rp 111.400",
  ),
  posMobile: phone(
    posMobile,
    "Layar kasir Qash di ponsel: daftar menu dan tombol Lihat Keranjang dengan total Rp 111.400",
  ),
  posSession: laptop(
    posSession,
    "Detail satu sesi register: kas awal, penjualan tunai, kas yang seharusnya di laci, dan selisih minus Rp 25.000",
  ),
  posOpenRegister: laptop(
    "pos/open-register",
    "Buka register Anda: stasiun Kasir Depan dipilih, Kasir Teras sedang dipakai Ratna Wulandari, dan uang di laci Rp 300.000",
  ),
  posSessions: laptop(
    "pos/sessions-list",
    "Daftar Sesi Register bulan ini: sesi Sari dan Bagas bergantian, dan satu sesi tanggal 14 dengan selisih minus Rp 25.000",
  ),
  posItemOptions: laptop(
    "pos/item-options",
    "Jendela pilihan Es Kopi Susu Aren: ukuran wajib dipilih, topping opsional dengan harganya, dan catatan gula sedikit",
  ),
  posSoldOut: laptop(
    "pos/sold-out",
    "Jendela Habis hari ini: Burger Sapi Keju dan Croissant Almond ditandai habis oleh Sari pukul 12:48",
  ),
  posSendKitchen: laptop(
    "pos/send-kitchen",
    "Layar kasir setelah tombol topi koki ditekan, dengan pesan Pesanan dikirim ke dapur",
  ),
  posHoldConfirm: laptop(
    "pos/hold-confirm",
    "Pertanyaan Tahan pesanan ini, untuk pesanan bawa pulang Wahyu Santoso senilai Rp 93.500",
  ),
  posHeldOrders: laptop(
    "pos/held-orders",
    "Tab Ditahan: pesanan Wahyu Santoso dan Cindy Pramesti, masing-masing dengan tombol Lanjutkan",
  ),
  posOpenTable: laptop(
    "pos/open-table",
    "Jendela Buka Meja T6: empat tamu, pelayan Putri Maharani, dan tombol untuk mencetak atau menampilkan QR",
  ),
  posCashNew: laptop(
    "pos/cash-new",
    "Pergerakan kas baru: kas keluar, jenis Setoran Kas, Rp 150.000, dengan catatan setoran malam ke brankas",
  ),
  posPaymentMethods: laptop(
    "pos/payment-methods",
    "Jendela Opsi Pembayaran di kasir: Tunai, QRIS Kedai Rimbun, EDC BCA, dan Transfer BCA",
  ),
  posPaymentOptions: laptop(
    "pos/payment-options",
    "Pengaturan Opsi Pembayaran: daftar metode pembayaran Anda dan tombol Tambah metode pembayaran",
  ),
  posPaymentCash: laptop(
    "pos/payment-cash",
    "Pembayaran tunai: total Rp 138.600, diterima Rp 150.000, dan kembalian Rp 11.400",
  ),
  posCloseCount: laptop(
    "pos/close-count",
    "Tutup Register dilihat kasir: kas dihitung di laci Rp 283.400 dan ringkasan sesi, tanpa kas yang seharusnya",
  ),
  posCloseDone: laptop(
    "pos/close-done",
    "Register ditutup, dilihat manajer: kas dihitung Rp 354.200 dan selisih minus Rp 25.000",
  ),
  reportCashier: laptop(
    reportCashier,
    "Laporan Kasir & Register: tiap sesi dengan kasir dan jamnya, dan satu sesi ditandai karena selisih minus Rp 25.000",
  ),
  billTable: laptop(
    billTable,
    "Lembar meja T5 di layar kasir: dibuka 11:56 oleh Putri Maharani, 5 tamu, dengan dua pesanan dan sisa tagihannya",
  ),
  billPerOrder: laptop(
    billPerOrder,
    "Jendela Lunasi Tagihan Meja T5: satu pesanan dipilih, dengan metode pembayaran QRIS",
  ),
  billAddOrder: laptop(
    "bill/add-order",
    "Layar kasir dengan pesanan tambahan untuk meja T5: Es Kopi Susu Aren dan Croissant Almond",
  ),
  billOrderOpen: laptop(
    "bill/order-open",
    "Lembar meja T5 dengan satu pesanan dibuka: empat item masih di dapur, dan tombol Kelola item, Ubah di POS, dan Cetak",
  ),
  billSettleWhole: laptop(
    "bill/settle-whole",
    "Lunasi Tagihan Meja T5 sekaligus: dua pesanan, total Rp 431.970, diterima Rp 450.000, kembalian Rp 18.030",
  ),
  billPerItem: laptop(
    "bill/per-item",
    "Lunasi Tagihan Meja T5 per item: 6 dari 11 item dipilih, dengan jumlah yang bisa diatur di tiap baris",
  ),
  billPartialReceipt: laptop(
    "bill/partial-receipt",
    "Struk Pelunasan Sebagian meja T5: dua Pain au Chocolat dan dua Es Latte, Rp 150.150, dengan tombol Kembali ke Tagihan",
  ),
  billItemPaid: laptop(
    "bill/item-paid",
    "Tagihan meja T5 per item: Burger Sapi Keju sudah lunas, enam item lainnya tersisa Rp 226.380",
  ),
  billSettled: laptop(
    "bill/settled",
    "Tagihan Lunas meja T5: tiga menu terakhir, total Rp 226.380, diterima Rp 230.000, kembalian Rp 3.620",
  ),
  billCloseTable: laptop(
    "bill/close-table",
    "Pertanyaan Tutup sesi dan meja T5, dengan tombol Biarkan terbuka dan Tutup sesi & meja",
  ),
  waiterTakeOrder: phone(
    waiterTakeOrder,
    "Aplikasi pelayan di ponsel: menu untuk meja T4, dengan 3 item senilai Rp 138.600 di keranjang",
  ),
  orderItemOptions: phone(
    "orders/item-options",
    "Pilihan Es Kopi Susu Aren di ponsel tamu: ukuran wajib, pilihan susu dan topping opsional, dan catatan gula sedikit saja",
  ),
  orderCheckout: phone(
    "orders/checkout",
    "Checkout di ponsel tamu: dua item, lalu saran Lengkapi pesananmu, dan tombol Pesan sekarang",
  ),
  orderCheckoutTotal: phone(
    "orders/checkout-total",
    "Rincian pembayaran di ponsel tamu: subtotal, diskon, biaya layanan, PB1, dan total Rp 66.355",
  ),
  orderStatus: phone(
    "orders/status",
    "Status pesanan #030 di ponsel tamu: diterima 12:34, sedang disiapkan sejak 12:36, lalu siap dan disajikan",
  ),
  orderRating: phone(
    "orders/rating",
    "Tamu menilai pesanannya dengan lima bintang dan komentar Nasi gorengnya enak, pesanan cepat datang",
  ),
  ordersDetail: laptop(
    "orders/detail",
    "Detail pesanan Adinda Larasati: total Rp 154.770, HPP bahan Rp 41.354, laba kotor, nilai dari tamu, dan riwayatnya",
  ),
  reservationNew: laptop(
    "reservations/new",
    "Reservasi baru untuk 4 tamu tanggal 18 Desember: jam 19:00 dipilih, jam 18:30 dan 19:30 abu-abu",
  ),
  reservationNewTable: laptop(
    "reservations/new-table",
    "Reservasi Cindy Pramesti: minta satu kursi bayi, dan penempatan meja otomatis",
  ),
  waitlistSeat: laptop(
    "reservations/waitlist-seat",
    "Dudukkan Lestari Handayani: meja O2 paling cocok, lalu T9 dan T6 sebagai pilihan lain",
  ),
  tablesPanel: laptop(
    "tables/live-panel",
    "Denah meja langsung: warna tiap meja, dan panel meja T5 dengan tamu, pelayan, dan tagihan sejauh ini",
  ),
  tableQr: laptop(
    "tables/table-qr",
    "Jendela Scan untuk Pesan meja T5 dengan kode QR yang membuka menu meja itu",
  ),
  tablesMerge: laptop(
    "tables/merge",
    "Jendela Gabung meja ke tagihan T5, dengan meja T3 sudah dipilih",
  ),
  waiterPickTable: phone(
    "waiter/pick-table",
    "Pilih meja di ponsel pelayan: T5 dan T7 belum bayar, T6 sedang dibersihkan, T8 terisi",
  ),
  waiterItemOptions: phone(
    "waiter/item-options",
    "Pilihan ayam geprek di ponsel pelayan: pedas, telur mata sapi, dan catatan Extra pedas",
  ),
  waiterCart: phone(
    "waiter/cart",
    "Keranjang pelayan untuk meja T5: tiga item, croissant dibungkus, dan tombol Kirim Pesanan Rp 139.150",
  ),
  waiterCalls: phone(
    "waiter/calls",
    "Papan pelayan: meja T7 memanggil sejak dua menit, dan dua meja yang dilayani Putri",
  ),
  waiterServe: phone(
    "waiter/serve",
    "Jendela Sajikan Item Siap untuk pesanan #038: croissant siap, dua item masih disiapkan",
  ),
  waiterUndo: phone(
    "waiter/undo",
    "Pesan 1 item disajikan di ponsel pelayan, dengan tombol Batalkan",
  ),
  kdsItemDone: laptop(
    "kds/item-done",
    "Layar dapur: tiket #038 meja T5 dengan catatan Extra pedas, dan croissant yang sudah ditandai siap",
  ),
  kdsPrepQueue: laptop(
    "kds/prep-queue",
    "Total per menu yang belum dibuat: lima Croissant Mentega, tiga Muffin Cokelat, dan seterusnya",
  ),
  kdsSoldOut: laptop(
    "kds/sold-out",
    "Jendela Habis hari ini di layar dapur: Croissant Almond ditandai habis oleh Andi pukul 12:52",
  ),
  kdsBoard: laptop(
    kdsBoard,
    "Layar dapur: tiket di kolom Baru, Disiapkan, dan Siap, lengkap dengan catatan dan waktu tunggunya",
  ),
  floorPlan: laptop(
    floorPlan,
    "Editor denah meja: lantai dasar dengan sepuluh meja, dan panel untuk mengubah bentuk serta jumlah kursi meja T5",
  ),
  reservationCalendar: laptop(
    reservationCalendar,
    "Kalender reservasi bulan Desember, dengan dua reservasi di hari yang dipilih",
  ),
  orderingDesktop: laptop(
    orderingDesktop,
    "Halaman Qash Order: outlet sedang buka, pesanan online hari ini, dan QR tiap meja",
  ),
  orderingMobile: phone(
    orderingMobile,
    "Menu pemesanan di ponsel tamu: kopi dan makanan dengan harga promo, 2 item di keranjang, dan tombol Checkout",
  ),
  studioEditor: laptop(
    studioEditor,
    "Design Studio: halaman beranda sebuah kafe sedang diedit, dengan daftar bagian di kanan dan tombol Terbitkan perubahan",
  ),
  promoSummary: laptop(
    promoSummary,
    "Ringkasan promo: enam promo berjalan, berapa kali dipakai, biaya diskon, dan pendapatan terkait",
  ),
  reportInventory: laptop(
    reportInventory,
    "Laporan inventori: nilai stok, stok mati, item yang segera kedaluwarsa, dan cukup untuk berapa hari",
  ),
  attendanceSummary: laptop(
    attendanceSummary,
    "Rekap kehadiran bulan November: satu baris per karyawan, satu kolom per hari, dan total hadirnya",
  ),
  attendanceDetail: card(
    attendanceDetail,
    "Detail kehadiran satu hari: jam masuk dan keluar dengan selfie, lokasi di peta, dan waktu kerja",
  ),
  roster: laptop(
    rosterWeek,
    "Jadwal shift satu minggu per posisi, dengan cakupan orang tiap harinya",
  ),
  hrmAssign: laptop(
    "hrm/roster-assign",
    "Tetapkan shift untuk Budi Hartono, Sabtu 19 Desember: shift Pagi 07:00 sampai 15:00, dengan catatan",
  ),
  hrmCoverage: laptop(
    "hrm/roster-coverage",
    "Cakupan staf hari Sabtu: butuh 1 staf lagi, dengan jumlah yang dibutuhkan dan yang terjadwal per posisi",
  ),
  hrmPublish: laptop(
    "hrm/roster-publish",
    "Terbitkan minggu ini: lima draf shift untuk tiga orang, dan staf diberi tahu",
  ),
  hrmSchedule: phone(
    "hrm/schedule-mobile",
    "Jadwal Saya di ponsel Bagas: shift Siang minggu 14 sampai 20 Desember, dengan tombol Tukar",
  ),
  hrmLeave: phone(
    "hrm/leave-mobile",
    "Ajukan cuti di ponsel: cuti tahunan 23 sampai 24 Desember, dua hari kerja, sisa saldo 10, alasan dan catatan serah terima",
  ),
  hrmSwap: phone(
    "hrm/swap-mobile",
    "Ajukan tukar shift: shift Siang hari Jumat ditukar dengan shift Pagi milik Sari Anggraini",
  ),
  hrmSwapAnswer: phone(
    "hrm/swap-answer-mobile",
    "Tukar Shift Saya di ponsel Sari: permintaan Bagas dengan tombol Terima dan Tolak",
  ),
  hrmApprovals: laptop(
    "hrm/approvals",
    "Menunggu keputusan: sepuluh pengajuan cuti, tukar shift, lembur, dan koreksi, masing-masing dengan tombol Tolak dan Setujui",
  ),
  hrmSwaps: laptop(
    "hrm/shift-swaps",
    "Persetujuan Tukar Shift: tiga permintaan yang sudah diterima rekannya dan menunggu persetujuan",
  ),
  hrmPayrollRun: laptop(
    "hrm/payroll-run",
    "Payroll November 2026: 13 karyawan dengan hari hadir, telat, lembur, bruto, potongan, dan neto",
  ),
  hrmPayslip: laptop(
    "hrm/payslip-check",
    "Rincian gaji Bagas bulan November: hari hadir dan telat, gaji pokok, uang makan dan transport, dan potongan BPJS",
  ),
  hrmDashboard: laptop(
    "hrm/dashboard",
    "Dashboard HR: tujuh dari delapan orang bertugas, satu datang terlambat, dan sembilan pengajuan menunggu keputusan",
  ),
  hrmProfile: laptop(
    "hrm/employee-profile",
    "Profil Bagas Nugroho: posisi, departemen, masa kerja, dan detail bank yang disembunyikan",
  ),
  hrmPayslipMobile: phone(
    "hrm/payslip-mobile",
    "Slip Gaji Saya di ponsel Bagas: dibayar pada 3 Desember 2026, dengan tombol unduh",
  ),
  secRole: laptop(
    "security/role",
    "Peran Kasir: halaman dan tindakan yang dinyalakan satu per satu, dengan 12 halaman, 10 tindakan, dan 1 hak akses sensitif",
  ),
  secRoleNew: laptop(
    "security/role-new",
    "Peran baru dari template Kasir, Pelayan, Dapur, HRD, Sales, atau Manajer Outlet",
  ),
  secRoleChanges: laptop(
    "security/role-changes",
    "Dua perubahan belum disimpan pada peran Kasir: satu diberikan, satu dicabut, berlaku untuk tiga orang",
  ),
  secVoid: laptop(
    "security/void-reason",
    "Void pesanan #032 di kasir: efek ke stok tiap item dan alasan Pesanan dobel",
  ),
  secApprover: laptop(
    "security/approver",
    "Siapa yang menyetujui: Ratna Wulandari, Dimas Prakoso, dan Fajar Ramadhan yang belum punya PIN",
  ),
  secPinPad: laptop(
    "security/pin-pad",
    "PIN Ratna Wulandari sedang diketik, empat dari enam angka",
  ),
  secPinWrong: laptop(
    "security/pin-wrong",
    "PIN salah, sisa 9 percobaan",
  ),
  secPinRules: laptop(
    "security/pin-approvers",
    "Pengaturan Keamanan: tindakan yang butuh PIN, dan siapa yang boleh menyetujui void pesanan",
  ),
  secPinLog: laptop(
    "security/pin-log",
    "Aktivitas PIN Ratna: siapa memakainya, untuk apa, kapan, dan percobaan yang gagal",
  ),
  boDashboard: laptop(
    "backoffice/dashboard-outlet",
    "Dashboard Backoffice Rimbun Margonda: penjualan bersih, pesanan aktif, komposisi pembayaran, utilisasi meja, dan status dapur",
  ),
  boOwner: laptop(
    "backoffice/dashboard-owner",
    "Dashboard Pemilik: penjualan hari ini per jam dibanding Rabu lalu, dan keadaan tiga outlet",
  ),
  boDayOpen: laptop(
    "backoffice/day-open",
    "Buka Hari Kerja Kamis 17 Desember: hari sebelumnya ditutup rapi, kehadiran karyawan, dan kesiapan stok",
  ),
  boDayLive: laptop(
    "backoffice/day-live",
    "Hari Kerja Rabu 16 Desember sedang terbuka: total, laba kotor, pembayaran, dan produk terlaris",
  ),
  boDayCheck: laptop(
    "backoffice/day-close-check",
    "Tutup hari, langkah Cek: dapur dan kasir beres, meja T7 belum bayar",
  ),
  boDayReview: laptop(
    "backoffice/day-close-review",
    "Tutup hari, langkah Tinjau: 47 pesanan, selisih kas 25 ribu, dan apa yang akan terjadi",
  ),
  boDayRecap: laptop(
    "backoffice/day-recap",
    "Rekap hari Rabu 16 Desember yang sudah ditutup, dengan tombol cetak dan unduh PDF",
  ),
  boExport: laptop(
    "backoffice/report-export",
    "Laporan Penjualan bulan ini dengan menu ekspor: Excel, Snapshot PDF, dan CSV",
  ),
  boOutlets: laptop(
    "backoffice/outlets-list",
    "Daftar outlet: Rimbun Margonda, Gudang Pusat, dan Rimbun Tebet, dengan penjualan hari ini",
  ),
  boSwitch: laptop(
    "backoffice/switch-outlet",
    "Ganti outlet dari bilah atas: Rimbun Margonda, Gudang Pusat, atau Rimbun Tebet",
  ),
  boUsers: laptop(
    "backoffice/staff-users",
    "Daftar pengguna dengan peran, shift, akses outlet, dan sakelar statusnya",
  ),
  boUserAdd: laptop(
    "backoffice/user-add",
    "Tambah pengguna: peran Manajer Outlet, akses ke outlet pilihan, dan undangan lewat email",
  ),
  studioPresets: laptop(
    "design-studio/presets",
    "Tema di Design Studio: lima gaya siap pakai, lalu logo, font, warna, dan bentuk tombol",
  ),
  studioText: laptop(
    "design-studio/text",
    "Judul halaman sedang diketik langsung di atas website Kedai Rimbun: Ngopi pagi, rasa rumah.",
  ),
  studioPhoto: laptop(
    "design-studio/photo",
    "Ganti gambar banner utama, dengan ukuran yang disarankan",
  ),
  studioSections: laptop(
    "design-studio/sections",
    "Bagian beranda yang bisa diurutkan, dengan Bagian Tentang disembunyikan",
  ),
  studioButton: laptop(
    "design-studio/button",
    "Ubah tombol: teks Pesan Sekarang, dan link yang boleh dikosongkan untuk memakai halaman pemesanan",
  ),
  studioPublished: laptop(
    "design-studio/published",
    "Website Kedai Rimbun sudah tayang, dengan pesan Perubahan diterbitkan",
  ),
  studioPhone: laptop(
    "design-studio/phone",
    "Pratinjau website Kedai Rimbun dalam ukuran ponsel",
  ),
  studioQr: laptop(
    "design-studio/qr",
    "Buka di ponsel Anda: QR dan tautan website Kedai Rimbun",
  ),
  websiteHome: phone(
    "design-studio/website-home-mobile",
    "Website Kedai Rimbun di ponsel: Ngopi pagi, rasa rumah, dan tombol Pesan Sekarang",
  ),
  ordersList: laptop(
    ordersList,
    "Daftar pesanan hari ini dari kasir, pelayan, dan Qash Order, dengan status penyajian dan pembayarannya",
  ),
  eReceipt: phone(
    eReceipt,
    "Detail pesanan di ponsel tamu: rincian item, dibayar dengan QRIS, total Rp 154.770, dan tombol Unduh struk",
  ),
  invAnalytics: laptop(
    invAnalytics,
    "Ringkasan inventori: nilai stok, pembelian, dan biaya buang, dengan bahan yang paling banyak terbuang dan dipakai",
  ),
  stockMovement: laptop(
    stockMovement,
    "Kartu stok satu bahan: setiap pemakaian, penerimaan, dan barang terbuang dengan saldo dan alasannya",
  ),
  stockOpname: laptop(
    stockOpname,
    "Lembar opname: stok sistem, stok yang dihitung, dan selisih beras kurang 400 gram dengan alasannya",
  ),
  appliedChip: card(
    appliedChip,
    "Promo otomatis di kasir: Belanja 150 Ribu Hemat 10% sudah diterapkan, potongan Rp 17.445",
  ),
  customers: laptop(
    customersMain,
    "Halaman satu pelanggan: label, catatan staf, total belanja, 30 kunjungan, dan menu favoritnya",
  ),
  purchasing: laptop(
    purchasingMain,
    "Saran belanja per supplier: stok, pemakaian harian, dan jumlah yang disarankan, dengan tombol Buat PO",
  ),
  invMaterialNew: laptop(
    "inventory/material-new",
    "Bahan baru Tepung Terigu: dibeli per sak isi 25.000 g seharga Rp 285.000, dan biaya per gramnya Rp 11,4",
  ),
  invRecipeProfit: laptop(
    "inventory/recipe-profit",
    "Ringkasan produk Ayam Geprek: biaya tiap bahan, total HPP Rp 17.003, dan untung kotor Rp 16.997 per item",
  ),
  invSaleMovement: laptop(
    "inventory/sale-movement",
    "Pergerakan stok Telur Ayam: setiap penjualan mengurangi stok, dengan nomor pesanan dan nama kasirnya",
  ),
  invCountPost: laptop(
    "inventory/count-post",
    "Sebelum opname diposting: kurang Rp 8.325, lebih Rp 1.800, bersih minus Rp 6.525, dan daftar empat barang yang berselisih",
  ),
  invAlertDetail: laptop(
    "inventory/alert-detail",
    "Peringatan Telur Ayam: stok 32,5 dari batas 40, cukup dua hari lagi, dengan saran pesan 2 tray",
  ),
  invTransfer: laptop(
    "inventory/transfer",
    "Terima kiriman dari Gudang Pusat: dari 300 gelas plastik, 294 diterima baik dan 6 rusak, dengan alasannya",
  ),
  invTransferNew: laptop(
    "inventory/transfer-new",
    "Transfer baru: minta biji kopi, beras, dan almond dari Gudang Pusat, dan daftar transfer dengan statusnya",
  ),
  invTransferPick: laptop(
    "inventory/transfer-new-pick",
    "Memilih barang untuk diminta: stok Gudang Pusat terlihat di setiap baris, tiga barang dicentang",
  ),
  invHomeMobile: phone(
    "inventory/home-mobile",
    "Ringkasan Stok di ponsel: Terima barang, Catat buang, Mulai opname, Buat pesanan, dan peringatan stok",
  ),
  invWasteMobile: phone(
    "inventory/waste-mobile",
    "Alasan buang di ponsel: basi, kedaluwarsa, rusak, kehilangan, terbuang saat persiapan, komplain pelanggan",
  ),
  invCountMobile: phone(
    "inventory/count-mobile",
    "Opname beras di ponsel: 22 kg dihitung, selisih kurang 150 g atau Rp 2.400, dengan alasannya",
  ),
  purchasingPoForm: laptop(
    "purchasing/po-form",
    "Pesanan pembelian ke Pasar Segar Kramat Jati: enam barang dengan jumlah dan harganya, total Rp 561.000",
  ),
  purchasingPayables: laptop(
    "purchasing/payables",
    "Hutang supplier: tiap PO dengan jatuh tempo, tagihan, yang sudah dibayar, dan sisanya, dikelompokkan per supplier",
  ),
  purchasingPayBill: laptop(
    "purchasing/pay-bill",
    "Bayar faktur Susu Segar Lembang: total Rp 378.000, sudah dibayar Rp 189.000, sisa Rp 189.000",
  ),
  purchasingReceiveMobile: phone(
    "purchasing/receive-mobile",
    "Terima selada di ponsel: datang 2,5 kg dari pesanan 2 kg, kelebihannya ditagihkan atau dicatat bonus",
  ),
  productionRequested: laptop(
    "production/main-requested",
    "Perlu dibuat hari ini: empat bahan setengah jadi dengan stok siap, target, permintaan outlet, dan jumlah yang dibuat",
  ),
  productionRecord: laptop(
    "production/record",
    "Catat produksi Sambal Bawang: bahan dari resep, hasil sebenarnya 1.425 g atau 95% dari rencana, dan biaya per gramnya",
  ),
  promoTypes: laptop(
    "promo/types",
    "Promosi baru: diskon nota persentase atau nominal, diskon menu, kode promo, dan diskon custom, di toko dan di Qash Order",
  ),
  promoCost: laptop(
    "promo/cost-preview",
    "Perkiraan biaya promo 55%: harga normal, harga promo, HPP, dan untung tiap menu; ayam geprek rugi Rp 1.703 per porsi",
  ),
  promoSchedule: laptop(
    "promo/schedule",
    "Jadwal Happy Hour Sore: Senin sampai Jumat, pukul 14.00 sampai 17.00, dengan kuota 200 kali pakai",
  ),
  promoTill: laptop(
    "promo/till",
    "Jendela Promosi di kasir: satu promo otomatis sudah diterapkan, dan dua kode promo dengan potongan dan sisa kuotanya",
  ),
  promoWhyNot: laptop(
    "promo/why-not",
    "Promo yang belum berlaku di kasir: minimal belanja Rp 150.000, pesanan ini kurang Rp 66.600 lagi",
  ),
  promoCustomPin: laptop(
    "promo/custom-pin",
    "Jendela Siapa yang menyetujui, untuk diskon kustom: Ratna Wulandari atau Dimas Prakoso",
  ),
  promoCode: laptop(
    "promo/code",
    "Voucher Teman Rimbun, kode RIMBUN20: dipakai 27 kali, biaya diskon Rp 540.000, penjualan dengan promo Rp 4.285.000",
  ),
  promoPause: laptop(
    "promo/pause",
    "Pertanyaan Jeda promo: kasir, pelayan, dan Qash Order berhenti memakainya sampai diaktifkan lagi",
  ),
  orderVoucher: phone(
    "orders/voucher",
    "Voucher dan kupon di ponsel tamu: satu bisa dipakai, satu lagi butuh belanja minimal Rp 100.000",
  ),
  attendanceClock: phone(
    "attendance/clock-mobile",
    "Halaman absen Bagas Nugroho pukul 13:50: tombol Absen Masuk, di dalam area absensi, shift Siang 14:00 sampai 22:00",
  ),
  attendanceSelfie: phone(
    "attendance/selfie-mobile",
    "Absen masuk dengan kamera: lokasi terverifikasi, dan wajah Bagas di dalam bingkai",
  ),
  attendanceConfirm: phone(
    "attendance/confirm-mobile",
    "Foto sudah diambil: tanda centang untuk Selfie, Lokasi, dan Dalam jam kerja, lalu tombol Konfirmasi Absen Masuk",
  ),
  attendanceWorking: phone(
    "attendance/working-mobile",
    "Sedang bekerja: jam masuk 13:52, durasi kerja 1 jam 32 menit, tombol Absen Keluar dan Istirahat",
  ),
  attendanceOutside: phone(
    "attendance/outside-mobile",
    "Di luar area absensi, 363 meter dari outlet: belum bisa absen masuk",
  ),
  attendanceLate: phone(
    "attendance/late-mobile",
    "Pemberitahuan Keterlambatan: waktu 14:38 untuk shift 14:00, dengan alasan ban motor bocor",
  ),
  attendanceShift: laptop(
    "attendance/shift",
    "Kebijakan shift: terlambat setelah 10 menit, absen masuk paling awal 30 menit, rekam lokasi dan ambil selfie menyala",
  ),
  attendanceSettings: laptop(
    "attendance/settings",
    "Pengaturan Kehadiran: hanya geolokasi, hanya selfie, selfie dan geo, atau tanpa verifikasi, dengan radius 150 meter",
  ),
  attendanceMap: laptop(
    "attendance/settings-map",
    "Atur lokasi absensi di peta: pin di Jl. Margonda Raya, dengan alamat dan koordinatnya",
  ),
  attendanceDayList: laptop(
    "attendance/day-list",
    "Kehadiran harian: delapan orang dengan jam masuk, metode Selfie dan Geo, dan tanda siapa yang terlambat",
  ),
  attendanceCorrections: laptop(
    "attendance/corrections",
    "Koreksi kehadiran: tiga pengajuan dengan jam lama, jam baru, dan alasannya, masing-masing bisa ditolak atau disetujui",
  ),
  paymentsDigital: phone(
    paymentsDigital,
    "Pilihan pembayaran di ponsel tamu: QRIS, e-wallet, dan virtual account",
  ),
};

const svg = (paths: string): string =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const icons = {
  register: svg(
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 9h18M8 21h8M12 17v4"/>',
  ),
  waiter: svg(
    '<path d="M4 15h16a8 8 0 0 0-16 0Z"/><path d="M2 19h20M12 7V5"/>',
  ),
  kitchen: svg(
    '<path d="M12 3c1 3 4 4 4 8a4 4 0 0 1-8 0c0-1 .3-2 1-3 0 2 1 3 2 3 0-3 1-6 1-8Z"/><path d="M5 21h14"/>',
  ),
  tables: svg(
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><circle cx="17.5" cy="6.5" r="3.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  ),
  calendar: svg(
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>',
  ),
  qr: svg(
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v7h-4M14 21h1"/>',
  ),
  studio: svg(
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 20V9"/>',
  ),
  stock: svg(
    '<path d="M3 8 12 3l9 5-9 5-9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  ),
  recipe: svg(
    '<path d="M9 3h6v5l4 8a2 2 0 0 1-1.8 3H6.8A2 2 0 0 1 5 16l4-8V3Z"/><path d="M7 14h10"/>',
  ),
  promo: svg(
    '<path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9Z"/><circle cx="8" cy="8" r="1.4"/>',
  ),
  reports: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  attendance: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  roster: svg(
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M14 14h3M7 18h3"/>',
  ),
  payroll: svg(
    '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  ),
  coffee: svg(
    '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M7 4v2M11 3v3"/>',
  ),
  bakery: svg(
    '<path d="M4 12a8 8 0 0 1 16 0v1H4v-1Z"/><path d="M3 13h18v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2ZM9 8l1 2M14 7l-1 3"/>',
  ),
  restaurant: svg(
    '<path d="M6 3v18M4 3v5a2 2 0 0 0 4 0V3M17 3c-2 0-3 3-3 6 0 2 1 3 3 3v9"/>',
  ),
  bar: svg('<path d="M5 3h14l-7 9-7-9Z"/><path d="M12 12v8M8 21h8"/>'),
  foodcourt: svg(
    '<path d="M3 10 5 4h14l2 6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9M10 21v-5h4v5"/>',
  ),
  retail: svg(
    '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  ),
  outlets: svg(
    '<rect x="3" y="9" width="8" height="12" rx="1"/><rect x="13" y="4" width="8" height="17" rx="1"/><path d="M6 13h2M6 17h2M16 8h2M16 12h2M16 16h2"/>',
  ),
  bread: svg(
    '<path d="M7 20a1 1 0 0 1-1-1v-8.2A3.6 3.6 0 0 1 7.6 4h8.8a3.6 3.6 0 0 1 1.6 6.8V19a1 1 0 0 1-1 1H7Z"/><path d="M10 12.5v3M14 12.5v3"/>',
  ),
  burger: svg(
    '<path d="M4 10.5C4 7 7.5 5 12 5s8 2 8 5.5H4Z"/><path d="M3 14h4l2 1.5 3-1.5 3 1.5 2-1.5h4M4 17.5h16v.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-.5Z"/>',
  ),
  tray: svg(
    '<path d="M2.5 17.5h19M5 20.5h14"/><path d="M5 8h5l-.7 9.5H5.7L5 8ZM7.5 8l.8-4"/><path d="M12.5 12.5h7a3.5 3.5 0 0 1-3.5 3.5 3.5 3.5 0 0 1-3.5-3.5Z"/>',
  ),
  gift: svg(
    '<rect x="4" y="11" width="16" height="10" rx="1"/><path d="M3 7.5h18V11H3zM12 7.5V21"/><path d="M12 7.5C9 7.5 7 6.5 7 4.8 7 3.7 7.8 3 8.8 3 10.5 3 12 5 12 7.5c0-2.5 1.5-4.5 3.200-4.5 1 0 1.8.7 1.8 1.8 0 1.7-2 2.7-5 2.7Z"/>',
  ),
  bean: svg(
    '<path d="M18.5 5.5c3 3 2 8.5-1.5 12s-9 4.5-11.5 1.5S3.5 10.5 7 7s8.5-4.5 11.5-1.5Z"/><path d="M18 6c-1 4-4 4-6 6s-2 5-6 6.5"/>',
  ),
  warehouse: svg(
    '<path d="M3 21V9.5L12 4l9 5.5V21H3Z"/><path d="M7.5 21v-8h9v8M7.5 17h9"/>',
  ),
  article: svg(
    '<path d="M19 10V6l-4-3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4"/><path d="M9 9h4M9 13h3M14 20.5l.7-2.7 5-5 2 2-5 5-2.7.7Z"/>',
  ),
  compare: svg(
    '<rect x="3" y="6" width="7.5" height="15" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="18" rx="1.5"/><path d="M6 10.5h1.5M6 14h1.5M16.5 7.5H18M16.5 11H18M16.5 14.5H18"/>',
  ),
  help: svg(
    '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7l-4.5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="M10 9.3a2 2 0 1 1 2.8 1.8c-.6.3-.8.6-.8 1.200M12 14.3h.01"/>',
  ),
  orders: svg(
    '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  ),
  lock: svg(
    '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>',
  ),
  bill: svg(
    '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21V3Z"/><path d="M9 8h6M9 12h6"/>',
  ),
  users: svg(
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-5-6.7"/>',
  ),
  dashboard: svg(
    '<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>',
  ),
  bell: svg(
    '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  ),
  transfer: svg('<path d="M4 7h13l-3-3M20 17H7l3 3"/>'),
  truck: svg(
    '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  ),
  split: svg('<path d="M12 3v18M4 8h5M4 12h5M4 16h5M15 8h5M15 12h5M15 16h5"/>'),
  whatsapp:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9-1.6-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.5-.3Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
};

/** A photograph of the feature in use with its copy, and the real app screen's place in it (percent of the photo), so
 *  the page can lift `shot` out of the photo into the full-screen view. Which component tells the scene is chosen by
 *  the feature's slug in src/components/scenes.ts. */
export interface Scene {
  tagline: string; // its headline
  body: string;
  highlights: string[];
  shot: Shot;
  src: ImageMetadata;
  alt: string;
  screen: { left: number; top: number; width: number; height: number };
  /** A second device in the same photo (the POS photo has a tablet and a phone): its screenshot and where it sits. */
  extra?: {
    shot: Shot;
    screen: { left: number; top: number; width: number; height: number };
  };
}

export interface Feature {
  slug: string;
  name: string;
  icon: string;
  short: string; // one line for menus and cards
  scene?: Scene;
}

export interface Suite {
  slug: string;
  name: string;
  icon: string;
  short: string;
  tagline: string;
  body: string;
  features: Feature[];
}

// Shared by Manajemen pesanan and Point of Sales; one object so the copy stays in step.
const reservasi: Feature = {
  slug: "reservasi",
  name: "Manajemen reservasi",
  icon: icons.calendar,
  short: "Kalender pemesanan dan penahanan meja.",
  scene: {
    tagline: "Terima pesanan tempat sebelum tamunya datang.",
    body: "Catat reservasi dari telepon atau WhatsApp ke kalender, tahan mejanya untuk jam itu, lalu tandai sudah datang saat tamu tiba.",
    highlights: [
      "Tampilan kalender dan daftar per hari",
      "Meja tertahan otomatis di jam reservasi",
      "Status dikonfirmasi, sudah datang, dan batal",
    ],
    shot: shots.reservationCalendar,
    src: reservationScene,
    alt: "Staf restoran di pass dapur membuka kalender reservasi Qash di laptop",
    screen: { left: 42.6, top: 41.1, width: 38.9, height: 42.2 },
  },
};

// The eleven parts of Qash. One page each at /fitur/<slug>, told by src/stories.ts; every feature's slug is an id on it.
// A feature with `scene` also has a photo scene (src/components/scenes.ts), which can open its group's page (suiteHeroes).
export const suites: Suite[] = [
  {
    slug: "pesanan",
    name: "Manajemen pesanan",
    icon: icons.orders,
    short:
      "QR meja, daftar pesanan, pembayaran digital, reservasi, struk digital.",
    tagline: "Setiap pesanan masuk ke satu daftar yang sama.",
    body: "Dari QR meja, kasir, pelayan, atau reservasi, semua pesanan masuk ke satu daftar, dibayar dengan cara apa pun, dan struknya sampai ke ponsel tamu.",
    features: [
      {
        slug: "daftar-pesanan",
        name: "Manajemen pesanan",
        icon: icons.orders,
        short: "Semua pesanan aktif, dari mana pun asalnya.",
      },
      {
        slug: "pembayaran-digital",
        name: "Integrasi pembayaran digital",
        icon: icons.payroll,
        short: "QRIS dan pembayaran online masuk otomatis.",
      },
      {
        slug: "denah-meja",
        name: "QR menu statis & sesi",
        icon: icons.qr,
        short: "QR statis di meja atau QR sesi per rombongan.",
        scene: {
          tagline: "QR menu statis atau sesi terbuka, Anda yang pilih.",
          body: "Susun lantai dan meja sesuai ruangan, lalu pasang QR di tiap meja. QR statis tercetak permanen dan selalu membuka menu meja itu; QR sesi dicetak kasir per rombongan dan berhenti berlaku begitu mejanya ditutup. Status meja mengikuti pesanan yang berjalan.",
          highlights: [
            "Beberapa lantai per outlet",
            "QR statis permanen atau QR sesi per rombongan",
            "Laporan pemakaian meja",
          ],
          shot: shots.floorPlan,
          src: tablesScene,
          alt: "Manajer restoran di pass dapur menyusun denah lantai dasar di editor denah meja Qash dari laptop",
          screen: { left: 44.4, top: 36.4, width: 42.3, height: 40.9 },
        },
      },
      reservasi,
      {
        slug: "struk-digital",
        name: "Struk digital",
        icon: icons.bill,
        short: "Struk ke ponsel tamu, bukan hanya kertas.",
      },
    ],
  },
  {
    slug: "inventaris",
    name: "Inventaris",
    icon: icons.stock,
    short: "Stok, opname, transfer, produksi, pemasok, dan pembelian.",
    tagline: "Tahu apa yang menipis sebelum benar-benar habis.",
    body: "Setiap penjualan memotong bahan sesuai resep. Stok per outlet, pergerakannya, opname, transfer, produksi, dan pembelian dari pemasok saling terhubung, dan peringatannya datang setiap pagi.",
    features: [
      {
        slug: "analitik-stok",
        name: "Ringkasan stok",
        icon: icons.reports,
        short: "Nilai stok, stok mati, dan selisih pemakaian.",
        scene: {
          tagline: "Angka stok yang menunjukkan bahan yang bocor.",
          body: "Laporan inventaris menampilkan nilai stok, stok mati, item kedaluwarsa, dan selisih antara pemakaian menurut resep dan hasil opname. Laporan Kinerja Produk menunjukkan produk mana yang laris dan mana yang menguntungkan.",
          highlights: [
            "Nilai stok per outlet",
            "Selisih pemakaian versus resep",
            "HPP, laba kotor, dan markup per produk",
          ],
          shot: shots.invAnalytics,
          src: invAnalyticsScene,
          alt: "Laptop di meja kafe menampilkan analitik inventaris Qash, di samping secangkir kopi",
          screen: { left: 14, top: 33, width: 41.8, height: 39.5 },
        },
      },
      {
        slug: "pergerakan-stok",
        name: "Pergerakan stok",
        icon: icons.transfer,
        short: "Masuk, keluar, waste, dan penyesuaian, semua tercatat.",
      },
      {
        slug: "stok-produk-bahan",
        name: "Stok produk & bahan",
        icon: icons.recipe,
        short: "Bahan baku dan produk jadi per outlet, dengan resepnya.",
      },
      {
        slug: "stock-opname",
        name: "Stock opname",
        icon: icons.stock,
        short: "Hitung fisik, sistem menyesuaikan.",
      },
      {
        slug: "transfer-outlet",
        name: "Transfer antar outlet",
        icon: icons.outlets,
        short: "Kirim stok ke cabang lain dengan bukti.",
      },
      {
        slug: "produksi",
        name: "Stok produksi",
        icon: icons.bakery,
        short: "Barang setengah jadi dan buatan sendiri.",
      },
      {
        slug: "peringatan-stok",
        name: "Peringatan otomatis",
        icon: icons.bell,
        short: "Stok menipis, minus, dan kedaluwarsa, setiap pagi.",
      },
      {
        slug: "pemasok",
        name: "Penyuplai",
        icon: icons.truck,
        short: "Data pemasok dan pembayarannya.",
      },
      {
        slug: "pesanan-pembelian",
        name: "PO & saran pembelian",
        icon: icons.orders,
        short: "Pesanan pembelian dari saran sistem.",
      },
    ],
  },
  {
    slug: "promo",
    name: "Promo",
    icon: icons.promo,
    short: "Diskon dasar, per total, per produk, dan kode promo.",
    tagline: "Promo yang bisa diukur, bukan ditebak.",
    body: "Diskon menu, diskon nota, dan kode promo, masing-masing dengan periodenya sendiri. Ringkasan promo menunjukkan berapa kali dipakai, berapa biayanya, dan pendapatan yang dibawanya.",
    features: [
      {
        slug: "promo-dasar",
        name: "Promo dasar",
        icon: icons.promo,
        short: "Diskon persen atau nominal untuk semua transaksi.",
        scene: {
          tagline: "Diskon yang berlaku otomatis di kasir.",
          body: "Potongan persen atau nominal dengan periode, hari, dan jam berlaku. Kasir tidak perlu mengingat, promonya terpasang sendiri.",
          highlights: [
            "Periode, hari, dan jam berlaku",
            "Per outlet atau semua outlet",
            "Happy hour per hari dan jam",
          ],
          shot: shots.promoSummary,
          src: promoScene,
          alt: "Laptop di meja kerja menampilkan ringkasan promo Qash, di samping buku dan kopi",
          screen: { left: 24.2, top: 21, width: 47.8, height: 47 },
        },
      },
      {
        slug: "promo-total",
        name: "Promo per total pembelian",
        icon: icons.promo,
        short: "Diskon saat belanja mencapai nominal tertentu.",
      },
      {
        slug: "promo-produk",
        name: "Promo per produk",
        icon: icons.promo,
        short: "Diskon untuk produk atau kategori tertentu.",
      },
      {
        slug: "kode-promo",
        name: "Kode promo",
        icon: icons.promo,
        short: "Kode yang ditukar saat membayar.",
      },
    ],
  },
  {
    slug: "pelayan-dapur",
    name: "Pelayan & dapur",
    icon: icons.waiter,
    short: "Ambil pesanan di meja, pantau yang aktif, siapkan di dapur.",
    tagline: "Kasir, pelayan, dan dapur bergerak bersama.",
    body: "Pelayan mencatat di samping meja, dapur melihatnya seketika, dan yang siap diantar terlihat di papan pelayan. Tidak ada yang perlu berteriak ke belakang.",
    features: [
      {
        slug: "pelayan",
        name: "Pelayan ambil pesanan",
        icon: icons.waiter,
        short: "Ambil pesanan di samping meja dari ponsel.",
        scene: {
          tagline: "Catat di samping meja, antar begitu siap.",
          body: "Pelayan memilih meja, menyusun pesanan dari ponselnya, dan mengirimnya ke dapur. Berjalan di browser ponsel, tanpa instal.",
          highlights: [
            "Berjalan di browser ponsel, tanpa instal",
            "Catatan per item untuk dapur",
            "Meja berubah status begitu pesanan terkirim",
          ],
          shot: shots.waiterTakeOrder,
          src: waiterScene,
          alt: "Pelayan berdiri di pass dapur, mencatat pesanan meja T4 di aplikasi pelayan Qash dari ponselnya",
          screen: { left: 48, top: 34.4, width: 17.6, height: 38.9 },
        },
      },
      {
        slug: "pesanan-aktif",
        name: "Pesanan aktif",
        icon: icons.orders,
        short: "Siap diantar, sedang disiapkan, menunggu.",
      },
      {
        slug: "layar-dapur",
        name: "Halaman persiapan dapur",
        icon: icons.kitchen,
        short: "Tiket per stasiun, tanpa kertas yang hilang.",
        scene: {
          tagline: "Tiket dapur yang tidak pernah hilang.",
          body: "Setiap pesanan tampil di stasiunnya: bar, dapur, atau stasiun lain yang Anda tentukan. Mulai siapkan, tandai siap, atau tarik kembali. Antrean menu yang harus dibuat terlihat di baris atas.",
          highlights: [
            "Stasiun terpisah per kelompok produk",
            "Hitungan waktu per tiket dan penanda terlambat",
            "Bunyi saat pesanan baru masuk",
          ],
          shot: shots.kdsBoard,
          src: kdsScene,
          alt: "Dapur restoran di jam sibuk: koki menata piring, tablet layar dapur Qash berdiri di meja pass",
          screen: { left: 45.9, top: 38.9, width: 38.7, height: 39.1 },
        },
      },
    ],
  },
  {
    slug: "kehadiran",
    name: "Kehadiran karyawan",
    icon: icons.attendance,
    short: "Rekap kehadiran, absensi dengan bukti, dan shift.",
    tagline: "Absen dari ponsel, dengan bukti.",
    body: "Staf absen dari ponselnya dengan lokasi atau selfie, shiftnya jelas, dan rekap bulanannya siap dipakai payroll.",
    features: [
      {
        slug: "rekap-kehadiran",
        name: "Ringkasan & detail kehadiran",
        icon: icons.reports,
        short: "Rekap bulanan per karyawan sampai detail per hari.",
        scene: {
          tagline: "Siapa terlambat, siapa lembur, terlihat per hari.",
          body: "Rekap bulanan per karyawan: hadir, terlambat, izin, dan jam kerja. Buka satu hari untuk melihat jam masuk, jam pulang, lokasi, dan istirahatnya.",
          highlights: [
            "Rekap bulanan per karyawan",
            "Detail jam masuk, pulang, dan istirahat",
            "Koreksi absen dengan persetujuan",
          ],
          shot: shots.attendanceSummary,
          src: attendanceScene,
          alt: "Laptop di meja kerja kafe menampilkan rekap kehadiran Qash, dengan logo Qash di dinding",
          screen: { left: 19.5, top: 23.5, width: 55, height: 49 },
        },
      },
      {
        slug: "absensi",
        name: "Absensi geotagging & selfie",
        icon: icons.attendance,
        short: "Wajibkan lokasi atau selfie saat absen.",
      },
      {
        slug: "shift",
        name: "Shift karyawan",
        icon: icons.roster,
        short: "Jam kerja per shift dan penempatannya.",
      },
    ],
  },
  {
    slug: "hrm",
    name: "HRM",
    icon: icons.users,
    short: "Roster, cuti, tukar shift, data karyawan, dan payroll.",
    tagline: "Dari roster sampai slip gaji, satu alur.",
    body: "Semua yang ada di Kehadiran karyawan, ditambah roster mingguan, tukar shift, cuti dan libur, data karyawan per departemen, dan komponen payroll yang membaca semuanya.",
    features: [
      {
        slug: "roster",
        name: "Shift roster",
        icon: icons.roster,
        short: "Siapa kerja kapan, jelas seminggu ke depan.",
      },
      {
        slug: "dasbor-hrm",
        name: "Dasbor HRM",
        icon: icons.dashboard,
        short: "Kehadiran, cuti, dan pengajuan hari ini dalam satu layar.",
      },
      {
        slug: "karyawan-departemen",
        name: "Daftar karyawan & departemen",
        icon: icons.users,
        short: "Profil, posisi, departemen, dan riwayat kerja.",
      },
      {
        slug: "tukar-shift",
        name: "Penggantian shift",
        icon: icons.transfer,
        short: "Staf mengajukan, rekannya menerima, manajer menyetujui.",
      },
      {
        slug: "cuti",
        name: "Manajemen cuti & libur",
        icon: icons.calendar,
        short: "Jenis cuti, jatah, hari libur, dan pengajuannya.",
      },
      {
        slug: "payroll",
        name: "Komponen payroll",
        icon: icons.payroll,
        short: "Tunjangan, potongan, kasbon, dan slip gaji PDF.",
      },
    ],
  },
  {
    slug: "keamanan",
    name: "PIN & keamanan",
    icon: icons.lock,
    short: "Hak akses per peran, PIN, dan log-nya.",
    tagline: "Setiap tindakan sensitif punya PIN dan jejaknya.",
    body: "Peran dan izin per karyawan, PIN untuk void, refund, dan diskon manual, serta log yang mencatat siapa memasukkan PIN untuk apa.",
    features: [
      {
        slug: "hak-akses",
        name: "Hak akses karyawan",
        icon: icons.users,
        short: "Peran per karyawan, dengan akses outlet yang Anda pilih.",
      },
      {
        slug: "pin",
        name: "Pengaturan PIN",
        icon: icons.lock,
        short: "PIN manajer untuk void, refund, dan diskon.",
      },
      {
        slug: "log-pin",
        name: "Log PIN",
        icon: icons.reports,
        short: "Siapa memasukkan PIN, untuk apa, kapan.",
      },
    ],
  },
  {
    slug: "pos",
    name: "Point of Sales",
    icon: icons.register,
    short: "Kasir, laporan penjualan, kas, reservasi, pelanggan, dan sesi.",
    tagline: "Layar kasir yang tetap cepat saat antrean panjang.",
    body: "Kasir digital di tablet atau PC, laporan penjualan per kasir, pergerakan kas laci, data pelanggan, dan lembar sesi yang menghitung selisih saat tutup.",
    features: [
      {
        slug: "kasir",
        name: "POS digital",
        icon: icons.register,
        short: "Layar kasir untuk jam sibuk, di tablet atau PC.",
        scene: {
          tagline: "Menu, keranjang, dan pembayaran dalam satu layar.",
          body: "Buka register, pilih makan di tempat atau bawa pulang, lalu terima tunai, kartu, QRIS, transfer bank, atau EDC. Layar pelanggan menampilkan pesanan, total, dan QR pembayarannya.",
          highlights: [
            "Struk dan tiket dapur ke printer thermal lewat aplikasi Qash Printer",
            "Layar pelanggan, dan nomor antrean di struk",
            "Pajak, PB1, dan biaya layanan dihitung otomatis",
          ],
          shot: shots.posLaptop,
          src: posScene,
          alt: "Barista menunjukkan kasir Qash di tablet kepada tamu, rekannya memegang aplikasi pelayan di ponsel",
          screen: { left: 25.8, top: 59.5, width: 26.5, height: 28 },
          extra: {
            shot: shots.waiterTakeOrder,
            screen: { left: 86.8, top: 39, width: 6.3, height: 17 },
          },
        },
      },
      {
        slug: "laporan-kasir",
        name: "Laporan penjualan kasir",
        icon: icons.reports,
        short: "Penjualan per kasir, per register, per shift.",
      },
      {
        slug: "kas",
        name: "Pergerakan kas",
        icon: icons.payroll,
        short: "Kas masuk dan keluar dari laci, dengan alasan.",
      },
      reservasi,
      {
        slug: "pelanggan",
        name: "Data pelanggan",
        icon: icons.users,
        short: "Nama, kontak, dan riwayat pesanan pelanggan.",
      },
      {
        slug: "sesi-kasir",
        name: "Detail sesi kasir",
        icon: icons.register,
        short: "Kas awal, penjualan, kas seharusnya, dan selisih.",
      },
    ],
  },
  {
    slug: "back-office",
    name: "Back office",
    icon: icons.dashboard,
    short: "Dashboard, multi-outlet, dan manajemen karyawan.",
    tagline: "Angka yang pemilik butuhkan, tanpa membuka Excel.",
    body: "Dashboard untuk operasional harian dan untuk pemilik, beberapa outlet dalam satu akun, dan pengelolaan karyawan per outlet.",
    features: [
      {
        slug: "dasbor",
        name: "Dashboard back office",
        icon: icons.dashboard,
        short: "Penjualan, pesanan, dan stok hari ini.",
      },
      {
        slug: "dasbor-pemilik",
        name: "Dashboard pemilik bisnis",
        icon: icons.reports,
        short: "Semua outlet, tren, dan margin dalam satu tampilan.",
      },
      {
        slug: "multi-outlet",
        name: "Manajemen multi-outlet",
        icon: icons.outlets,
        short: "Beberapa cabang, satu akun, pengaturan per outlet.",
      },
      {
        slug: "manajemen-karyawan",
        name: "Manajemen karyawan",
        icon: icons.users,
        short: "Akun, peran, dan outlet tiap karyawan.",
      },
    ],
  },
  {
    slug: "bill-pembayaran",
    name: "Bill & pembayaran",
    icon: icons.bill,
    short: "Open bill, split bill, dan split payment.",
    tagline: "Tagihan yang mengikuti cara tamu makan.",
    body: "Buka tagihan dan tambahkan pesanan sepanjang tamu duduk, lalu lunasi sekaligus, per pesanan, atau per item.",
    features: [
      {
        slug: "open-bill",
        name: "Open bill / close bill",
        icon: icons.bill,
        short: "Tagihan terbuka selama tamu masih duduk.",
      },
      {
        slug: "split-bill",
        name: "Split bill",
        icon: icons.split,
        short: "Bagi tagihan per pesanan atau per item.",
      },
      {
        slug: "split-payment",
        name: "Split payment",
        icon: icons.payroll,
        short: "Satu meja, metode bayar bisa berbeda per pesanan.",
      },
    ],
  },
  {
    slug: "design-studio",
    name: "Design Studio",
    icon: icons.studio,
    short: "Website brand dan halaman pesan online, tanpa developer.",
    tagline: "Website brand Anda, jadi tanpa developer.",
    body: "Susun landing page brand Anda dari editor dengan pratinjau langsung, dan halaman pesan online memakai menu yang sama dengan kasir.",
    features: [
      {
        slug: "design-studio",
        name: "Landing page",
        icon: icons.studio,
        short: "Website brand Anda, tanpa developer.",
        scene: {
          tagline: "Pilih tampilan, atur bagian, terbitkan.",
          body: "Pilih tampilan, lalu atur header, hero, menu, galeri, kontak, dan footer dengan pratinjau langsung untuk laptop dan ponsel. Halaman acara dan karier ikut tersedia.",
          highlights: [
            "Preset tampilan: font, warna, dan tombol dalam satu klik",
            "Pratinjau ponsel saat mengedit",
            "Halaman karier dengan link ke situs lowongan",
          ],
          shot: shots.studioEditor,
          src: studioScene,
          alt: "Pemilik kafe mengedit hero website brandnya di Design Studio Qash dari laptop, di meja kafenya sendiri",
          screen: { left: 38.3, top: 30.3, width: 45, height: 43.1 },
        },
      },
      {
        slug: "pesan-online",
        name: "Pesan online",
        icon: icons.qr,
        short: "Menu, keranjang, dan status pesanan di ponsel tamu.",
      },
    ],
  },
];

/** Groups whose page opens on a photo scene: the feature named here lends its photo and vignette to the hero, which
 *  carries the group's own copy (src/pages/fitur/[slug].astro). The others open on the cream hero with their screens. */
export const suiteHeroes: Record<string, string> = {
  pesanan: "reservasi",
  inventaris: "analitik-stok",
  promo: "promo-dasar",
  "pelayan-dapur": "pelayan",
  kehadiran: "rekap-kehadiran",
  pos: "kasir",
  "design-studio": "design-studio",
};

export interface BusinessType {
  slug: string;
  name: string;
  icon: string;
  short: string;
  /** Its own page, once it has one; until then links go to its section of /jenis-usaha. */
  page?: string;
}

/** Where a business type lives: its own page, or its section of the overview. */
export const typeHref = (b: BusinessType) => b.page ?? `/jenis-usaha#${b.slug}`;

export const businessTypes: BusinessType[] = [
  {
    slug: "coffee-shop",
    name: "Coffee Shop",
    icon: icons.coffee,
    short: "Pesan di kasir, ambil di counter.",
    page: "/jenis-usaha/coffee-shop",
  },
  {
    slug: "kafe-bakery",
    name: "Kafe & bakery",
    icon: icons.bakery,
    short: "Meja, QR, dan produksi harian.",
    page: "/jenis-usaha/bakery",
  },
  {
    slug: "restoran",
    name: "Restoran & rumah makan",
    icon: icons.restaurant,
    short: "Pelayan, meja, dapur, reservasi.",
    page: "/jenis-usaha/restoran",
  },
  {
    slug: "bar-lounge",
    name: "Bar & lounge",
    icon: icons.bar,
    short: "Stasiun bar dan jam lewat tengah malam.",
    page: "/jenis-usaha/bar-lounge",
  },
  {
    slug: "food-court",
    name: "Food court & kios",
    icon: icons.foodcourt,
    short: "Antrean cepat, nomor di struk.",
  },
  {
    slug: "ritel",
    name: "Toko & ritel di kafe",
    icon: icons.retail,
    short: "Merchandise di kasir yang sama.",
  },
  {
    slug: "multi-outlet",
    name: "Jaringan multi-outlet",
    icon: icons.outlets,
    short: "Beberapa cabang, satu dashboard.",
  },
];

export interface VibePhoto {
  src: ImageMetadata;
  alt: string;
  /** object-position that keeps the subject in frame. The bar-evening file itself is cropped below the guests' faces. */
  position: string;
}

// Brand photography from the Qash brand guidelines (F3 Visual Amplification), one meaning each.
export const photos = {
  driveThru: {
    src: driveThru,
    alt: "Tas kertas oranye bertuliskan Qash diserahkan ke jendela mobil oranye",
    position: "58% 34%",
  },
  book: {
    src: qashBook,
    alt: "Buku oranye bersampul logo Qash di atas meja kecil berkeramik",
    position: "50% 58%",
  },
  phoneFabric: {
    src: phoneFabric,
    alt: "Ponsel dengan layar pembuka Qash di atas kain kanvas hijau",
    position: "50% 50%",
  },
  bar: {
    src: barEvening,
    alt: "Gelas koktail, sampanye, dan wiski di meja kayu sebuah bar di malam hari",
    position: "50% 45%",
  },
  appScreens: { src: appScreens, alt: "", position: "50% 50%" },
  coffeeShop: {
    src: coffeeShopHero,
    alt: "Pelanggan memindai QR Qash di counter coffee shop sementara barista menyiapkan kopi",
    position: "20% 38%",
  },
  coffee: {
    src: coffeeOrder,
    alt: "Tangan memegang dua kopi bawa pulang dan ponsel dengan aplikasi Qash",
    position: "50% 55%",
  },
} satisfies Record<string, VibePhoto>;

// The brand photo behind a group page's hero when the group has no scene photo (suiteHeroes), and behind each
// business type that has one.
export const suitePhotos: Record<string, VibePhoto> = {
  hrm: photos.phoneFabric,
  keamanan: photos.phoneFabric,
  "back-office": photos.book,
  "bill-pembayaran": photos.driveThru,
};
export const typePhotos: Record<string, VibePhoto> = {
  "coffee-shop": photos.coffeeShop,
  restoran: photos.driveThru,
  "bar-lounge": photos.bar,
};
