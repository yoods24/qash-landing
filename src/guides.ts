// The breakdown of every module: what to press, and where it is on the screen. The spots were measured on the pictures in
// src/assets/guides; the wording was checked against the app's own (lang/id).
// House style: a title starts with a verb and has four words at most, a text is one sentence of fifteen words at most.
import type { ImageMetadata } from 'astro';
import type { Shot } from './features';
import type { ModuleSlug } from './modules';

/** One thing you can do with a module. */
export interface Step {
  title: string;
  text: string;
  /** Where the picture shows it: left, top, width, and height in percent. The picture moves there and marks it. */
  at: [left: number, top: number, width: number, height: number];
  /** Its own picture; without one the module's stays. */
  shot?: Shot;
  /** The business types (slugs in business.ts) whose page lists it; without this, every page does. */
  only?: string[];
}

const files = import.meta.glob<ImageMetadata>('./assets/guides/*.webp', { eager: true, import: 'default' });
const shot = (file: string, alt: string, kind: Shot['kind'] = 'laptop'): Shot => {
  const src = files[`./assets/guides/${file}.webp`];
  if (!src) throw new Error(`No picture src/assets/guides/${file}.webp`);
  return { src, alt, kind, clean: true };
};

const pos = shot('pos-laptop', 'Layar kasir: menu di kiri, pesanan meja T3 dengan add-on dan promonya di kanan, total Rp111.400');
const posEmpty = shot('pos-register', 'Layar kasir dengan keranjang kosong dan tombol tahan pesanan di samping Bayar & Kirim');
const posSplit = shot('bill-per-item', 'Lunasi tagihan meja T5 per item: enam dari sebelas item dipilih, dibayar tunai Rp246.015');
const posCash = shot('pos-cash-movements', 'Pergerakan Kas: kas masuk, kas keluar, dan setoran, masing-masing dengan pencatat dan catatannya');
const posSession = shot('pos-session', 'Ringkasan sesi register: kas awal, penjualan tunai, kas yang seharusnya di laci, dan selisihnya');
const addOn = shot('add-on-main', 'Halaman add-on: grup wajib dan opsional, lalu daftar add-on dengan harga, bahan, dan stoknya');
const addOnGroup = shot('add-on-group', 'Jendela Ubah grup: grup Tingkat pedas yang wajib dipilih, dengan urutan add-on di dalamnya');
const bundling = shot('bundling-main', 'Ubah paket: isi Paket Sarapan Rimbun, aturan harga, jadwal jual, dan ringkasan labanya');
const bundlingIdeas = shot('bundling-ideas', 'Daftar paket, lalu ide paket dari menu yang sering dibeli bersama');
const promo = shot('promo-summary', 'Ringkasan Promo: tujuh promo dengan periode, jumlah dipakai, biaya diskon, dan pendapatan terkait');
const promoForm = shot('promo-form', 'Formulir promosi baru: diskon 20 persen untuk empat menu roti');
const promoCode = shot('promo-code', 'Promo dengan kode RIMBUN20: syaratnya, kinerjanya, tempat berlaku, dan jadwalnya');
const stock = shot('inventory-analytics', 'Angka stok bulan ini: nilai stok, pembelian, biaya buang, dan grafiknya per hari');
const recipe = shot('inventory-recipe-card', 'Kartu resep: takaran per porsi, stok, sisa porsi, dan biaya tiap bahan, dengan HPP Rp11.349 per porsi', 'card');
const opname = shot('inventory-stock-opname', 'Opname: stok sistem, stok aktual yang dihitung, dan selisihnya dalam gram dan rupiah');
const movement = shot('inventory-stock-movement', 'Kartu stok satu bahan: setiap penjualan, penerimaan, dan barang terbuang dengan saldonya');
const lowStock = shot('inventory-low-stock', 'Peringatan Stok: bahan yang minus, di bawah batas, atau hampir kedaluwarsa');
const transfer = shot('inventory-transfer', 'Menerima transfer dari Gudang Pusat: 294 gelas diterima baik, 6 rusak, dengan alasan selisihnya');
const sales = shot('reports-sales', 'Laporan Penjualan bulan ini: penjualan bersih, jumlah pesanan, dan tren hariannya');
const products = shot('reports-product-performance', 'Kinerja Produk: penjualan bersih, HPP, laba kotor, dan markup setiap menu');
const stockAge = shot('reports-inventory', 'Laporan Inventori: nilai stok, stok mati, dan cukup untuk berapa hari tiap barang');
const cashiers = shot('reports-cashier', 'Kasir & Register: kas yang seharusnya, yang dihitung, dan selisihnya per sesi');
const owner = shot('dashboard-owner', 'Dashboard Pemilik: penjualan hari ini dan tiga outlet, satu sedang buka dan dua tutup');
const studio = shot('design-studio-editor', 'Design Studio: mengedit beranda kedai langsung di halamannya');
const studioTheme = shot('design-studio-theme', 'Panel Tema: lima gaya siap pakai, logo, font, warna, dan bentuk tombol', 'phone');
const studioPhone = shot('design-studio-phone', 'Design Studio dengan pratinjau ponsel menyala');
const roster = shot('hrm-roster', 'Jadwal Shift seminggu: shift tiap karyawan dan cakupan orang per hari');
const employees = shot('hrm-employees', 'Daftar karyawan dengan outlet, departemen, posisi, tipe kerja, dan tanggal masuk');
const users = shot('staff-users', 'Daftar pengguna dengan peran, shift, outlet utama, dan akses outlet masing-masing');
const swaps = shot('hrm-shift-swaps', 'Persetujuan Tukar Shift: tiga pengajuan dengan tombol Setujui dan Tolak');
const payroll = shot('hrm-payroll-run', 'Payroll November yang sudah dibayar: bruto, potongan, neto, dan slip gaji tiap karyawan');
const qashOrder = shot('ordering-desktop', 'Qash Order: pesanan online hari ini, QR tiap meja, dan tautan untuk dibagikan');
const guestMenu = shot('ordering-mobile', 'Menu di ponsel tamu: dua item di keranjang dan tombol Checkout', 'phone');
const guestPay = shot('payments-digital', 'Metode pembayaran di ponsel tamu: QRIS, e-wallet, dan virtual account', 'phone');
const guestStatus = shot('order-status-mobile', 'Pesanan #030 di ponsel tamu: diterima 12.34, sedang disiapkan 12.36', 'phone');
const clockIn = shot('attendance-clock-mobile', 'Absensi di ponsel staf: tombol Absen Masuk dan keterangan di dalam area absensi', 'phone');
const clockDetail = shot('attendance-detail', 'Detail absen: jam masuk dan keluar dengan selfie, lokasi di peta, dan jam kerja', 'card');
const attendance = shot('attendance-summary', 'Rekap kehadiran November: hadir, telat, cuti, dan alpa setiap karyawan');
const shift = shot('attendance-shift', 'Ubah Shift, tab Kebijakan: batas terlambat, absen lebih awal, lokasi, dan selfie');
const kds = shot('kds-board', 'Layar dapur: tiket baru, sedang disiapkan, dan siap, masing-masing dengan hitungan waktunya');
const floor = shot('tables-floor-plan', 'Editor denah: meja persegi dan bundar, objek, dan panel untuk mengubah meja T5');
const live = shot('tables-live', 'Denah saat jam ramai: meja terisi dengan nama tamu, lama duduk, dan tagihannya');
const waitlist = shot('tables-waitlist', 'Daftar Tunggu: tiga rombongan, lama menunggu, dan pilihan memanggil lewat WhatsApp');
const reservations = shot('reservations-calendar', 'Kalender reservasi Desember dengan dua reservasi pada Jumat 18 Desember');
const customer = shot('customers-main', 'Profil pelanggan: label, catatan staf, menu favorit, dan semua pesanannya');
const production = shot('production-main', 'Produksi: yang perlu dibuat hari ini, lalu riwayat produksi dengan hasil dan biayanya');
const buying = shot('purchasing-main', 'Saran Belanja per supplier: sisa stok, cukup untuk berapa hari, dan jumlah yang disarankan');
const payables = shot('purchasing-payables', 'Hutang Supplier: tagihan, jatuh tempo, dan sisanya per pesanan pembelian');
const waiter = shot('waiter-orders', 'Papan pelayan: panggilan tamu, meja saya, pesanan siap disajikan, dan yang masih disiapkan');
const waiterPhone = shot('waiter-orders-mobile', 'Pesanan siap disajikan di ponsel pelayan', 'phone');
const waiterTake = shot('waiter-take-order-mobile', 'Mencatat pesanan meja T4 dari ponsel pelayan', 'phone');

export const guides: Record<ModuleSlug, { shot: Shot; steps: Step[] }> = {
  pos: {
    shot: pos,
    steps: [
      { title: 'Buka register', text: 'Pilih stasiun kasir, hitung uang di laci, lalu ketuk Buka register.', at: [63.1, 0.9, 8.8, 3.8] },
      { title: 'Catat pesanan', text: 'Ketuk menunya, lalu pilih ukuran, add-on, dan catatan khususnya saat itu juga.', at: [57.2, 19.8, 19, 29.6] },
      { title: 'Scan barcode', text: 'Scan kemasannya dengan scanner atau kamera, dan barangnya langsung masuk keranjang.', at: [47.5, 1, 2.8, 3.9], only: ['oleh-oleh', 'roastery', 'merchandise'] },
      { title: 'Cari pelanggan', text: 'Ketuk Cari untuk mencatat pesanan ke riwayat tamunya, atau tambahkan tamu baru.', at: [92.8, 7.2, 4.8, 3.8] },
      { title: 'Tandai menu habis', text: 'Ketuk Habis, matikan menunya, dan ia berhenti dijual juga di pesanan QR.', at: [45.5, 6.5, 4.6, 3.6] },
      { title: 'Tahan pesanan', text: 'Ketuk tombol jeda, layani tamu berikutnya, lalu lanjutkan dari tab Ditahan.', shot: posEmpty, at: [59.8, 91, 2.5, 4.4] },
      { title: 'Bagi tagihan meja', text: 'Pilih item yang dibayar satu tamu, dan sisanya tetap di tagihan meja.', shot: posSplit, at: [31.2, 37.7, 19.8, 43], only: ['restoran', 'fine-dining', 'bar-lounge'] },
      { title: 'Catat kas laci', text: 'Setiap uang kecil, belanja dadakan, dan setoran punya jenis, jumlah, dan catatannya.', shot: posCash, at: [42.6, 33, 16.6, 36.6] },
      { title: 'Tutup register', text: 'Hitung uang di laci, lalu Qash mencatat selisihnya dengan kas yang seharusnya.', shot: posSession, at: [71, 16, 27.2, 25.2] },
    ],
  },
  'add-on': {
    shot: addOn,
    steps: [
      { title: 'Buat grupnya', text: 'Klik Grup baru, misalnya Pilihan susu, lalu pasang ke produk yang memakainya.', at: [17, 17.6, 14, 26] },
      { title: 'Isi harga dan bahannya', text: 'Setiap add-on punya harga dan takaran bahan sendiri, misalnya 20 g whipped cream.', at: [34, 72.2, 28.5, 26.4] },
      { title: 'Wajibkan tamu memilih', text: 'Nyalakan untuk pilihan yang tidak boleh terlewat, seperti tingkat pedas.', shot: addOnGroup, at: [37.3, 42.5, 24.7, 4.8] },
      { title: 'Atur urutannya', text: 'Geser dengan panah, dan urutan ini yang tampil di kasir dan pesanan QR.', shot: addOnGroup, at: [37.3, 52.4, 24.7, 12] },
      { title: 'Pantau stoknya', text: 'Add-on yang terjual memotong bahannya, dan berhenti dijual begitu stoknya habis.', at: [70.2, 72.2, 6, 26.4] },
      { title: 'Pilih dari kasir', text: 'Kasir memilihnya saat pesanan dicatat, dan harganya langsung masuk ke total.', shot: pos, at: [57.2, 20, 19, 9.8] },
      { title: 'Lihat yang paling laku', text: 'Laporan Kinerja Produk punya tab Add-on dengan jumlah terjual dan pendapatannya.', shot: products, at: [34, 34.4, 4.6, 4.6] },
    ],
  },
  bundling: {
    shot: bundling,
    steps: [
      { title: 'Susun isinya', text: 'Gabungkan menu tetap dengan pilihan tamu, misalnya satu dari tiga kopi.', at: [17.8, 47.1, 19.6, 2] },
      { title: 'Pilih aturan harganya', text: 'Harga paket, potongan persen, potongan rupiah, atau menu termurah gratis.', at: [17.6, 54.7, 21.2, 4.6] },
      { title: 'Lihat labanya lebih dulu', text: 'HPP, laba, dan margin dihitung sambil paketnya disusun, sebelum ada yang terjual.', at: [80.4, 5.9, 17.9, 11.4] },
      { title: 'Batasi waktu jualnya', text: 'Pilih tanggal, hari, dan jamnya, misalnya hanya pukul 08.00 sampai 11.00.', at: [17.6, 65.2, 30.5, 12] },
      { title: 'Tawarkan sebagai upgrade', text: 'Saat keranjang berisi sebagian paketnya, Qash menyarankan untuk melengkapinya.', at: [18.2, 84.4, 22.5, 2.6] },
      { title: 'Jual dari layar kasir', text: 'Paket punya tabnya sendiri di layar kasir, di samping kopi dan makanan.', shot: pos, at: [9.4, 6.3, 4.7, 4] },
      { title: 'Pakai ide dari penjualan', text: 'Qash membaca menu yang sering dibeli bersama, lalu menyarankan pasangan dan harganya.', shot: bundlingIdeas, at: [17.4, 68.5, 18.6, 24.4] },
    ],
  },
  promo: {
    shot: promo,
    steps: [
      { title: 'Beri diskon per produk', text: 'Isi persen atau rupiahnya, lalu pilih produk, kategori, atau semuanya.', shot: promoForm, at: [17.4, 54.6, 26.4, 28.2] },
      { title: 'Beri diskon per nota', text: 'Berlaku untuk seluruh nota begitu belanja mencapai batas minimum Anda.', at: [17.6, 75.2, 25.6, 5.4] },
      { title: 'Buat kode promo', text: 'Beri kode, syarat, dan kuota, untuk semua orang, pelanggan tertentu, atau karyawan.', shot: promoCode, at: [17.4, 16.8, 30, 21.2] },
      { title: 'Atur jadwalnya', text: 'Pilih tanggal, hari, dan jamnya, lalu promo menyala dan berhenti sendiri.', shot: promoCode, at: [71.7, 39.3, 26.5, 18.8] },
      { title: 'Pilih outletnya', text: 'Voucher dan diskon nota berlaku di semua outlet, atau cabang yang Anda pilih.', shot: promoCode, at: [72, 20.6, 26, 4.4], only: ['jaringan-cabang'] },
      { title: 'Ukur hasilnya', text: 'Bandingkan total biaya diskon dengan pendapatan dari pesanan yang memakai promo.', at: [71.4, 15.4, 26.9, 11.8] },
    ],
  },
  stok: {
    shot: stock,
    steps: [
      { title: 'Kirim stok antar outlet', text: 'Penerima menghitung yang tiba, dan barang rusak dicatat bersama alasannya.', shot: transfer, at: [35.2, 12.2, 28.8, 25.4], only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Pantau nilai stok', text: 'Lihat nilai stok, pembelian, dan biaya bahan terbuang untuk periode yang Anda pilih.', at: [17, 12.9, 20.3, 8.2] },
      { title: 'Susun resep dan HPP', text: 'Tulis takarannya sekali, lalu Qash menghitung HPP dan sisa porsi yang bisa dibuat.', shot: recipe, at: [61.4, 16, 37.2, 77] },
      { title: 'Hitung stok fisik', text: 'Isi stok aktual, periksa selisihnya dalam rupiah, lalu klik Posting koreksi.', shot: opname, at: [62.4, 26.2, 35.8, 15] },
      { title: 'Catat barang terbuang', text: 'Tumpah, rusak, atau layu dicatat dengan alasannya, dan biayanya masuk ke laporan.', shot: movement, at: [29.2, 75.8, 26, 5.3] },
      { title: 'Terima peringatan', text: 'Bahan yang minus, menipis, atau hampir kedaluwarsa masuk ke daftar Peringatan.', shot: lowStock, at: [71, 46.8, 13.2, 36.4] },
      { title: 'Telusuri pergerakan', text: 'Penjualan, penerimaan, dan barang terbuang masuk satu kartu stok, lengkap dengan saldonya.', shot: movement, at: [28.8, 29.2, 20.9, 52] },
    ],
  },
  laporan: {
    shot: sales,
    steps: [
      { title: 'Lihat semua cabang', text: 'Dashboard Pemilik menunjukkan outlet yang buka dan penjualannya hari ini.', shot: owner, at: [18.2, 40, 30.4, 18.6], only: ['jaringan-cabang'] },
      { title: 'Baca umur stok', text: 'Lihat nilai tiap barang dan cukup untuk berapa hari, supaya tidak ada yang mengendap.', shot: stockAge, at: [52.2, 38.8, 18.6, 36.5], only: ['gudang-pusat'] },
      { title: 'Pantau penjualan', text: 'Penjualan bersih dan jumlah pesanan langsung dibandingkan dengan periode sebelumnya.', at: [57.8, 22.8, 19.9, 9.8] },
      { title: 'Baca trennya', text: 'Hari tersibuk ditandai, jadi stok dan shift bisa disiapkan lebih awal.', at: [67, 51, 19, 28] },
      { title: 'Bedakan laris dan untung', text: 'Bandingkan kolom Penjualan bersih dengan Laba kotor, karena yang laris belum tentu untung.', shot: products, at: [50.4, 41, 34.6, 37.1] },
      { title: 'Jaga untung tiap menu', text: 'Markup dihitung dari HPP tiap menu, dan yang janggal ditandai Cek HPP.', shot: products, at: [89.4, 78.2, 8, 17.2] },
      { title: 'Periksa kas per kasir', text: 'Kas yang seharusnya, yang dihitung, dan selisihnya tercatat per sesi.', shot: cashiers, at: [67, 42.6, 22.8, 37.5] },
      { title: 'Ekspor dan bandingkan', text: 'Klik Bandingkan untuk menyandingkan dua periode, atau Ekspor untuk mengunduhnya.', at: [85, 9.9, 13.4, 3.9] },
    ],
  },
  website: {
    shot: studio,
    steps: [
      { title: 'Ganti foto dan teks', text: 'Klik judul, kalimat, atau fotonya, lalu ubah langsung di halamannya.', at: [15.5, 23.4, 28.6, 23] },
      { title: 'Susun bagian halaman', text: 'Buka Bagian, lalu seret banner, menu, tentang, galeri, dan kontak sesuai urutan Anda.', at: [0.5, 6, 3.7, 6.5] },
      { title: 'Pilih tampilannya', text: 'Pilih satu gaya, dan font, warna, serta tombol di seluruh website ikut berganti.', shot: studioTheme, at: [6, 8.6, 88, 40] },
      { title: 'Tambah halaman', text: 'Buat halaman menu, acara, atau karier, lalu pindah lewat tab yang sama.', at: [23.5, 0.8, 14.9, 3.6] },
      { title: 'Cek di ponsel', text: 'Ketuk ikon ponsel, atau pindai QR-nya dengan ponsel Anda sendiri.', shot: studioPhone, at: [74.3, 0.8, 6.4, 3.8] },
      { title: 'Terbitkan perubahannya', text: 'Perubahan tersimpan sendiri, dan pengunjung melihatnya setelah Anda menerbitkannya.', at: [89.8, 0.8, 9.8, 3.6] },
    ],
  },
  hrm: {
    shot: roster,
    steps: [
      { title: 'Susun roster mingguan', text: 'Isi shift tiap orang satu per satu, atau sekaligus lewat Tetapkan Massal.', at: [50, 36.3, 19.2, 10] },
      { title: 'Cek cakupan per hari', text: 'Angkanya membandingkan orang yang dijadwalkan dengan targetnya, dan merah berarti kurang.', at: [69.3, 25, 19.2, 7.7] },
      { title: 'Salin dan terbitkan', text: 'Salin roster minggu lalu, ubah seperlunya, lalu terbitkan untuk seluruh tim.', at: [70.5, 10, 28, 9.8] },
      { title: 'Simpan data karyawan', text: 'Outlet, departemen, posisi, dan tanggal masuk setiap orang ada di satu daftar.', shot: employees, at: [19.2, 34, 35.4, 47.2] },
      { title: 'Atur akses per outlet', text: 'Setiap orang punya outlet utama, lalu beri akses ke outlet lain bila perlu.', shot: users, at: [44.6, 34.4, 17, 38.6], only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Setujui tukar shift', text: 'Staf mengajukan, rekannya menerima lebih dulu, lalu Anda menyetujui atau menolaknya.', shot: swaps, at: [78, 29.6, 20, 23.4] },
      { title: 'Hitung gaji', text: 'Empat langkah: hitung, periksa slip gaji, finalisasi, lalu bayar.', shot: payroll, at: [16.4, 15.2, 26, 4.2] },
      { title: 'Unduh file transfer bank', text: 'Satu file untuk internet banking, satu register untuk arsip Anda.', shot: payroll, at: [78.8, 31.2, 18.8, 4.8] },
    ],
  },
  'pesan-online': {
    shot: qashOrder,
    steps: [
      { title: 'Pesan dari ponsel', text: 'Tamu memindai QR, memilih menu, lalu mengetuk Checkout, tanpa memasang aplikasi.', shot: guestMenu, at: [3, 90.2, 94, 8.4] },
      { title: 'Bayar dari ponsel', text: 'QRIS, e-wallet, atau virtual account, dan di kasir untuk QR sesi.', shot: guestPay, at: [4, 22, 92, 14.4] },
      { title: 'Pantau status pesanan', text: 'Tamu melihat sendiri kapan pesanannya diterima, disiapkan, dan siap.', shot: guestStatus, at: [3.5, 40.4, 60, 24.8] },
      { title: 'Pilih jenis QR-nya', text: 'QR meja tetap di mejanya, sedangkan QR sesi dicetak untuk setiap rombongan.', at: [89.4, 31, 8.4, 39] },
      { title: 'Bagikan tautan dan poster', text: 'Salin tautannya untuk WhatsApp, unduh QR-nya, atau cetak posternya untuk outlet.', at: [17.6, 85.8, 30.6, 13.6] },
    ],
  },
  absensi: {
    shot: attendance,
    steps: [
      { title: 'Absen dari ponsel', text: 'Staf membuka Absensi di ponselnya, lalu mengetuk Absen Masuk.', shot: clockIn, at: [5.5, 32, 89, 8] },
      { title: 'Cek lokasinya', text: 'Absen diterima di dalam area outlet, dengan selfie bila Anda memintanya.', shot: clockIn, at: [5.5, 60.4, 89, 14.6] },
      { title: 'Lihat buktinya', text: 'Setiap absen menyimpan jam, selfie, dan titik lokasinya, masuk maupun keluar.', shot: clockDetail, at: [3.5, 15.5, 93, 31] },
      { title: 'Baca rekap sebulan', text: 'Hadir, telat, cuti, libur, dan alpa tampil dalam satu baris per karyawan.', at: [74.3, 26.9, 23.8, 38.8] },
      { title: 'Saring dan ekspor', text: 'Cari karyawan, pindah bulan, atau pilih outletnya, lalu unduh sebagai Excel.', at: [70.2, 19.8, 27.6, 4.6] },
      { title: 'Koreksi absen', text: 'Staf yang lupa absen mengajukan koreksi, dan Anda menyetujuinya dari sini.', at: [82.4, 6.8, 6, 5] },
      { title: 'Atur toleransi terlambat', text: 'Isi berapa menit setelah shift mulai staf dihitung terlambat.', shot: shift, at: [62.9, 13, 35.2, 25.8] },
    ],
  },
  'layar-dapur': {
    shot: kds,
    steps: [
      { title: 'Terima tiket baru', text: 'Pesanan kasir, pelayan, dan QR masuk lengkap dengan add-on dan catatannya.', at: [1.6, 34, 31, 26] },
      { title: 'Tandai siap', text: 'Ketuk Tandai Siap, dan pelayan langsung melihatnya di papan mereka.', at: [38, 53.8, 26.7, 5] },
      { title: 'Pantau waktunya', text: 'Setiap tiket punya hitungan waktu, dan yang terlambat berubah merah.', at: [34.6, 34, 30.8, 7.6] },
      { title: 'Lihat antrean persiapan', text: 'Jumlah tiap menu yang harus dibuat terkumpul di satu baris.', at: [1.1, 23.9, 33.2, 4.1] },
      { title: 'Tarik kembali tiket', text: 'Ketuk Tarik ke Persiapan bila tiketnya terlanjur ditandai siap.', at: [68.4, 48.6, 29.2, 5] },
      { title: 'Bagi per stasiun', text: 'Pilih stasiunnya, jadi bar dan dapur hanya melihat tiketnya masing-masing.', at: [77.6, 1, 6.2, 3.7] },
    ],
  },
  meja: {
    shot: floor,
    steps: [
      { title: 'Gambar denahnya', text: 'Tambah meja, bar, atau kasir, lalu seret sampai sesuai ruangan Anda.', at: [0.8, 15.8, 20, 4.4] },
      { title: 'Atur kursi dan bentuk', text: 'Klik mejanya, lalu isi label, bentuk, jumlah kursi, dan arahnya.', at: [83.4, 6.2, 16.3, 41.4] },
      { title: 'Pisahkan per lantai', text: 'Lantai dasar, teras, atau lantai dua punya denahnya masing-masing.', at: [0.8, 11, 20.8, 4] },
      { title: 'Lihat meja yang terisi', text: 'Meja terisi menampilkan nama tamu, lama duduk, dan tagihannya.', shot: live, at: [19.4, 43.6, 14.2, 14.8] },
      { title: 'Terima reservasi', text: 'Klik tanggalnya untuk melihat siapa yang datang, jam berapa, dan berapa orang.', shot: reservations, at: [71.8, 13, 26.5, 19] },
      { title: 'Kelola daftar tunggu', text: 'Saat mejanya siap, ketuk Panggil untuk mengabari tamunya lewat WhatsApp.', shot: waitlist, at: [50.9, 25, 19.9, 21.9] },
    ],
  },
  pelanggan: {
    shot: customer,
    steps: [
      { title: 'Cari dari layar kasir', text: 'Kasir mencari nama tamu saat pesanan dicatat, atau menambahkan yang baru.', shot: pos, at: [92.8, 7.2, 4.8, 3.8] },
      { title: 'Beri label', text: 'VIP, Alergi, atau label buatan Anda, maksimal tiga per orang.', at: [22.6, 15, 18, 2.2] },
      { title: 'Tulis catatan staf', text: 'Tempat duduk favorit atau alergi kacang, supaya shift berikutnya ikut tahu.', at: [18.2, 19.9, 26.2, 2.8] },
      { title: 'Kenali kebiasaannya', text: 'Menu favorit, hari datang, dan cara bayarnya tercatat dari setiap pesanan.', at: [17.4, 48.8, 26, 16.4] },
      { title: 'Buka riwayat pesanan', text: 'Semua pesanannya ada di profilnya, dari outlet mana pun.', at: [32.4, 69.4, 24.6, 23.7] },
      { title: 'Tujukan promo', text: 'Di promo, ganti Audiens menjadi pelanggan tertentu yang boleh memakainya.', shot: promoCode, at: [72, 24.4, 26, 4.4] },
    ],
  },
  produksi: {
    shot: production,
    steps: [
      { title: 'Lihat yang perlu dibuat', text: 'Qash membandingkan stok dengan target hari ini, lalu menghitung berapa kali resepnya.', at: [41.9, 22, 24.4, 23.4] },
      { title: 'Penuhi permintaan cabang', text: 'Barang yang diminta outlet lain ikut masuk ke daftar yang perlu dibuat.', at: [51.8, 22, 14, 23.4], only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Catat produksinya', text: 'Klik Buat, dan bahannya terpotong sementara hasilnya langsung masuk stok.', at: [92.6, 25.8, 5, 19] },
      { title: 'Bandingkan hasil dan rencana', text: 'Isi jumlah yang benar-benar jadi, dan persentasenya terhadap rencana langsung terlihat.', at: [43.4, 70.8, 19.6, 25.6], only: ['bakery', 'roastery', 'gudang-pusat'] },
      { title: 'Buka mode dapur', text: 'Antrean, bahan yang harus diambil, dan tanggal pakai tampil di satu layar besar.', at: [83.3, 10.1, 7, 4.2] },
      { title: 'Ketahui biayanya', text: 'Biaya per satuan dihitung dari harga bahan, misalnya sirup gula aren Rp24,5 per ml.', at: [65.4, 70.8, 6, 28] },
      { title: 'Pakai di resep lain', text: 'Barang setengah jadi masuk ke resep menu, seperti bumbu nasi goreng di sini.', shot: recipe, at: [1.4, 73.6, 50.6, 10.6] },
    ],
  },
  pembelian: {
    shot: buying,
    steps: [
      { title: 'Mulai dari saran belanja', text: 'Bahan dikelompokkan per supplier, dengan sisa stok dan cukup untuk berapa hari.', at: [38.6, 25, 27.4, 33] },
      { title: 'Buat pesanan pembelian', text: 'Centang yang ingin dibeli, lalu klik Buat PO untuk membuat drafnya.', at: [91.2, 92.9, 6.8, 4.9] },
      { title: 'Terima barang', text: 'Terima penuh atau sebagian, dengan atau tanpa PO, dan stoknya langsung bertambah.', at: [23.9, 14.4, 6, 4.2] },
      { title: 'Bayar tagihan supplier', text: 'Lihat jatuh tempo dan sisa tagihannya, lalu catat lewat Bayar faktur.', shot: payables, at: [90.7, 30, 6.7, 5] },
      { title: 'Retur barang', text: 'Catat retur di pesanannya, lalu stok dan tagihannya ikut berkurang.', shot: payables, at: [19.2, 69.2, 32, 5.6] },
    ],
  },
  pelayan: {
    shot: waiter,
    steps: [
      { title: 'Catat di samping meja', text: 'Pilih mejanya, ketuk menunya, lalu kirim ke dapur dari browser ponsel.', shot: waiterTake, at: [3.5, 84.2, 93, 6.4] },
      { title: 'Antar yang sudah siap', text: 'Ketuk Sajikan per item, atau semua item siap sekaligus.', shot: waiterPhone, at: [7, 45.2, 86, 5.4] },
      { title: 'Jawab panggilan tamu', text: 'Ketuk Tangani saat Anda menghampiri meja yang memanggil.', at: [16.8, 13.2, 27.4, 11.8] },
      { title: 'Pantau meja Anda', text: 'Lihat lama duduk dan item siap di meja yang Anda layani.', at: [16.8, 25.8, 27.4, 15.2] },
      { title: 'Lihat semua pesanan', text: 'Yang siap disajikan, disiapkan, dan masih menunggu dihitung terpisah.', at: [16.8, 42, 20, 7.6] },
      { title: 'Saring yang perlu perhatian', text: 'Saring per jenis atau stasiun, atau ketuk Perlu Perhatian.', at: [72, 51, 26.4, 4.2] },
    ],
  },
};
