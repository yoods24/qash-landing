// The modules an outlet can switch on or off, as the app lists them. A business type's page picks six for
// FeatureShowcase.astro and offers the rest in AddonPicker.astro; every one opens in ModuleSheet.astro. All of them are
// part of every account (see /harga). What they say was checked against the app's own screens and wording.
import type { Shot } from './features';
import { icons, shots } from './features';

/** One thing you can do with a module. */
export interface Detail {
  title: string;
  text: string;
  /** Where the picture shows it: left, top, width, and height in percent. The picture moves there and marks it. */
  at?: [left: number, top: number, width: number, height: number];
  /** Its own picture; without one the module's stays. */
  shot?: Shot;
  /** The business types (slugs in business.ts) whose page lists it; without this, every page does. */
  only?: string[];
}

export interface Module {
  name: string;
  icon: string;
  text: string;
  /** What its card in the showcase says. */
  points: [string, string, string];
  shot: Shot;
  /** The part of the picture its card shows: left, top, and width in percent. Without it, all of it. */
  card?: [left: number, top: number, width: number];
  /** Heading of the list, when it is not about the owner. */
  can?: string;
  details: Detail[];
  /** Where the site tells more about it, once there is such a page. */
  href?: string;
}

export const modules = {
  pos: {
    name: 'POS kasir', icon: icons.register, href: '/fitur/pos',
    text: 'Layar kasir di tablet atau laptop, dari buka register sampai tutup kas.',
    points: ['Catat pesanan, add-on, dan catatan khusus dalam beberapa ketukan.', 'Terima tunai, QRIS, kartu, dan transfer dari satu layar.', 'Setiap sesi kasir punya kas dan selisihnya sendiri.'],
    can: 'Yang bisa dilakukan kasir',
    shot: shots.posRegister, card: [0, 0, 52],
    details: [
      { title: 'Pilih kasir per sesi', text: 'Pilih stasiun kasir, isi kas awal, lalu masukkan PIN. Penjualan dan selisihnya tercatat per kasir.', at: [1.3, 32.6, 3.7, 8] },
      { title: 'Catat uang masuk dan keluar laci', text: 'Uang kecil, setoran, atau belanja dadakan dicatat dari tab Kas dengan keterangannya, jadi isi laci selalu bisa dijelaskan.', at: [1.3, 43.3, 3.7, 8] },
      { title: 'Tandai menu habis', text: 'Menu yang habis hari ini ditandai dari kasir atau layar dapur, dan langsung berhenti dijual, juga di pesanan QR.', at: [50.1, 9.2, 2.7, 4.8] },
      { title: 'Buka data pelanggan', text: 'Cari nama tamu saat pesanan dicatat, atau tambahkan yang baru. Langganan terlihat dari labelnya.', at: [58.4, 9.9, 40.8, 5.6] },
      { title: 'Tahan pesanan', text: 'Tamu masih memilih? Tahan pesanannya, layani yang berikutnya, lalu lanjutkan dari daftar pesanan.', at: [62.1, 87.9, 3.1, 5.6] },
      { title: 'Scan barcode', text: 'Scan kode di kemasan dan barangnya langsung masuk keranjang, sampai ke ukuran atau variannya.', only: ['oleh-oleh', 'roastery', 'merchandise'] },
      { title: 'Bagi tagihan meja', text: 'Satu meja bisa dibayar sekaligus, per pesanan, atau per item yang dipilih tamu.', only: ['restoran', 'fine-dining', 'bar-lounge'] },
      { title: 'Tutup register', text: 'Hitung uang di laci, lalu Qash membandingkannya dengan kas yang seharusnya ada dan mencatat selisihnya.', at: [54.6, 1.8, 9.7, 4.4] },
    ],
  },
  stok: {
    name: 'Manajemen stok', icon: icons.stock, href: '/fitur/inventaris',
    text: 'Setiap penjualan memotong bahan sesuai resepnya, jadi HPP dan sisa stok selalu terbaru.',
    points: ['Resep memotong bahan dan menghitung HPP per porsi.', 'Opname, barang terbuang, dan setiap pergerakan tercatat.', 'Peringatan saat stok rendah atau hampir kedaluwarsa.'],
    shot: shots.invAnalytics, card: [13.4, 10.4, 52],
    details: [
      { title: 'Kirim stok antar outlet', text: 'Cabang meminta, atau gudang mengirim lebih dulu. Penerima menghitung yang tiba, dan barang rusak atau kurang dicatat dengan alasannya.', only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Hitung stok per varian', text: 'Setiap ukuran atau berat punya stok, harga pokok, dan batas pesan ulangnya sendiri.', only: ['oleh-oleh', 'roastery', 'merchandise'] },
      { title: 'Pantau nilai stok', text: 'Nilai stok saat ini, lalu pembelian dan biaya bahan terbuang untuk periode yang Anda pilih.', at: [14.5, 31.7, 33.2, 8.2] },
      { title: 'Susun resep dan HPP', text: 'Tulis takaran per porsi sekali. Qash menghitung HPP-nya dari harga rata-rata bahan, dan berapa porsi yang masih bisa dibuat.', shot: shots.recipeCard },
      { title: 'Hitung stok fisik', text: 'Mulai opname per kategori atau semua barang. Selisihnya terlihat dulu, baru Anda posting koreksinya.', shot: shots.stockOpname, at: [33.6, 30.6, 34, 18.4] },
      { title: 'Catat barang terbuang', text: 'Tumpah, rusak, atau kedaluwarsa dicatat dengan alasannya, dan biayanya masuk ke laporan.', shot: shots.stockMovement, at: [2.4, 81.2, 52.4, 6] },
      { title: 'Terima peringatan', text: 'Tentukan batas minimum per bahan. Yang menipis, minus, atau hampir kedaluwarsa masuk ke daftar peringatan.', shot: shots.lowStock },
      { title: 'Telusuri pergerakan', text: 'Penjualan, penerimaan, dan penyesuaian masuk ke satu kartu stok per barang, lengkap dengan tanggal dan saldonya.', shot: shots.stockMovement, at: [1.8, 42.3, 63, 52.5] },
    ],
  },
  'add-on': {
    name: 'Add-on produk', icon: icons.orders,
    text: 'Tambahan berbayar yang dibuat sekali, lalu dipasang ke produk mana pun.',
    points: ['Satu grup add-on untuk banyak produk sekaligus.', 'Wajib dipilih atau opsional, dengan harga sendiri.', 'Tampil sama di kasir, aplikasi pelayan, dan QR.'],
    shot: shots.addOn,
    details: [
      { title: 'Tambahkan dari kasir', text: 'Kasir memilih add-on saat pesanan dicatat. Namanya tampil di bawah menunya, dan harganya langsung masuk ke total.', shot: shots.posRegister, at: [62.4, 33.2, 15.4, 3.6] },
      { title: 'Kelompokkan per grup', text: 'Buat grup seperti topping atau ukuran, lalu pasang ke semua produk yang memakainya.' },
      { title: 'Wajib atau opsional', text: 'Wajibkan tamu memilih sebelum lanjut, atau biarkan sebagai tawaran.' },
      { title: 'Potong stok bahannya', text: 'Add-on yang memakai bahan ikut mengurangi stok, dan tidak bisa dipilih saat bahannya habis.' },
      { title: 'Atur urutannya', text: 'Urutan yang Anda susun dipakai di kasir, aplikasi pelayan, dan pesanan QR.' },
      { title: 'Lihat yang paling laku', text: 'Laporan Kinerja Produk punya tab Add-on, lengkap dengan jumlah terjual dan pendapatannya.' },
    ],
  },
  promo: {
    name: 'Promo & diskon', icon: icons.promo, href: '/fitur/promo',
    text: 'Diskon per produk atau per nota, dengan jadwal, kuota, dan kode promo.',
    points: ['Per produk, per total belanja, atau lewat kode promo.', 'Menyala dan berhenti sendiri sesuai hari dan jamnya.', 'Biaya diskon dan penjualan yang dibawanya terhitung.'],
    shot: shots.promoSummary, card: [0, 0, 56],
    details: [
      { title: 'Diskon per produk', text: 'Persen atau potongan rupiah untuk satu menu, satu kategori, atau semua produk.', at: [0.9, 45.2, 21.8, 6.4] },
      { title: 'Diskon per total belanja', text: 'Berlaku untuk seluruh nota begitu belanja mencapai batas minimum yang Anda tetapkan.', at: [0.9, 76.7, 21.8, 6.6] },
      { title: 'Buat kode promo', text: 'Untuk semua orang, pelanggan tertentu, atau karyawan, dengan kuota. Kode untuk pesanan online juga bisa dibatasi per pelanggan.', at: [0.9, 59.4, 21.8, 9.6] },
      { title: 'Atur jadwalnya', text: 'Pilih tanggal, hari, dan jamnya. Promo menyala dan berhenti sendiri, jadi kasir tidak perlu mengingatnya.', at: [30.4, 39.4, 19.8, 50] },
      { title: 'Pilih outletnya', text: 'Promo per total belanja bisa berlaku di semua outlet, atau hanya di cabang yang Anda pilih.', only: ['jaringan-cabang'] },
      { title: 'Ukur hasilnya', text: 'Lihat berapa kali promo dipakai, berapa biaya diskonnya, dan penjualan yang dibawanya.', at: [66.5, 12, 32.6, 16.2] },
    ],
  },
  bundling: {
    name: 'Bundling', icon: icons.gift,
    text: 'Beberapa menu dengan satu harga, dan labanya terlihat sebelum paketnya dijual.',
    points: ['Isi tetap, atau tamu memilih sendiri menunya.', 'Harga paket, potongan, atau beli 1 gratis 1.', 'Laba dan margin terlihat sebelum paket dijual.'],
    shot: shots.bundling,
    details: [
      { title: 'Jual dari layar kasir', text: 'Paket punya kategorinya sendiri di layar kasir, di samping minuman dan makanan.', shot: shots.posRegister, at: [12.9, 8.9, 7, 5.3] },
      { title: 'Susun isinya', text: 'Campur menu tetap dengan pilihan tamu, misalnya satu dari lima minuman.' },
      { title: 'Pilih aturan harganya', text: 'Harga paket, potongan persen, potongan rupiah, atau menu termurah gratis.' },
      { title: 'Lihat labanya lebih dulu', text: 'HPP, laba, dan margin dihitung saat paket disusun, sebelum dijual.' },
      { title: 'Batasi waktu dan jumlah', text: 'Jual di hari dan jam tertentu saja, dan berhenti saat jumlahnya habis.' },
      { title: 'Pakai ide dari penjualan', text: 'Qash membaca menu yang sering dibeli bersama, lalu menyarankan paket dan harganya.' },
    ],
  },
  laporan: {
    name: 'Laporan & analitik', icon: icons.reports, href: '/fitur/pos#laporan-kasir',
    text: 'Penjualan, jam tersibuk, dan produk terlaris, tanpa rekap di akhir hari.',
    points: ['Penjualan bersih, jam tersibuk, dan produk terlaris.', 'Markup per menu dan selisih kas per kasir.', 'Bandingkan periode atau outlet, lalu ekspor.'],
    shot: shots.reportSales, card: [49.9, 18, 50],
    details: [
      { title: 'Lihat semua cabang sekaligus', text: 'Dashboard pemilik menampilkan penjualan hari ini per outlet, mana yang sedang buka, dan peringkatnya.', only: ['jaringan-cabang'] },
      { title: 'Pantau penjualan', text: 'Penjualan bersih, jumlah pesanan, dan nilai rata-ratanya untuk hari ini, bulan ini, atau periode lain.', at: [50.1, 21.6, 49.2, 20.9] },
      { title: 'Baca trennya', text: 'Lihat hari yang naik dan turun sepanjang periode, lalu jam tersibuknya untuk mengatur stok dan shift.', at: [54.5, 56.5, 22, 29] },
      { title: 'Bedakan laris dan untung', text: 'Menu yang paling laku belum tentu yang paling untung. Urutkan tabel produk menurut penjualan bersih atau laba kotor.', shot: shots.productPerformance, at: [66.8, 57.2, 31.6, 42] },
      { title: 'Jaga untung tiap menu', text: 'Markup keseluruhan dan per menu dihitung dari HPP. Menu yang HPP-nya perlu dicek atau dijual di bawah HPP ditandai.', shot: shots.productPerformance, at: [79.4, 23.7, 18.9, 13] },
      { title: 'Periksa kas per sesi', text: 'Kas awal, penjualan tunai, kas yang seharusnya ada, dan selisihnya tercatat per sesi kasir.', shot: shots.posSession },
      { title: 'Ekspor dan bandingkan', text: 'Sandingkan dua periode atau dua outlet, lalu unduh laporannya sebagai CSV atau PDF.', at: [84.2, 3.2, 15, 4.3] },
    ],
  },
  website: {
    name: 'Design Studio', icon: icons.studio, href: '/fitur/design-studio', shot: shots.studioEditor, card: [0, 0, 84],
    text: 'Website brand Anda sendiri, lengkap dengan halaman acara dan karier. Pilih preset, ganti foto dan teksnya, tanpa developer.',
    points: ['Ganti foto dan teks langsung di halamannya.', 'Halaman menu, acara, dan karier punya tempatnya sendiri.', 'Pratinjau laptop dan ponsel sambil mengedit.'],
    details: [
      { title: 'Ganti foto dan teks', text: 'Klik bagian yang ingin diubah, lalu tulis langsung di halamannya. Hasilnya terlihat saat itu juga.', at: [13.6, 71, 32, 13.4] },
      { title: 'Susun bagian halaman', text: 'Header, hero, menu, galeri, kontak, dan footer tampil sebagai daftar yang bisa Anda atur.', at: [84.7, 13.2, 14.4, 64.5] },
      { title: 'Pilih tampilannya', text: 'Preset mengganti font, warna, dan bentuk tombol di seluruh website sekaligus.', shot: shots.studioTheme },
      { title: 'Cek di laptop dan ponsel', text: 'Pindah antara pratinjau laptop dan ponsel sambil mengedit, atau buka di ponsel Anda sendiri.', at: [75.8, 0.9, 11.4, 4.6] },
      { title: 'Tambah halaman', text: 'Beranda, menu, acara, dan karier punya halamannya sendiri. Halaman karier mengarahkan pelamar ke situs lowongan yang Anda pasang.', at: [0.8, 7.6, 13.4, 4.6] },
    ],
  },
  hrm: {
    name: 'HRM lengkap', icon: icons.users, href: '/fitur/hrm', shot: shots.roster, card: [0, 0, 60],
    text: 'Data karyawan, roster, tukar shift, cuti, dan lembur, sampai slip gaji PDF dalam satu alur.',
    points: ['Roster mingguan per posisi, lengkap dengan cakupannya.', 'Cuti dan tukar shift diajukan staf dari ponselnya.', 'Payroll dan slip gaji PDF dari absensi yang sama.'],
    details: [
      { title: 'Susun roster mingguan', text: 'Tempatkan shift per orang, dikelompokkan menurut posisi atau departemen.', at: [15.7, 34.3, 11.7, 9.6] },
      { title: 'Cek cakupan per hari', text: 'Kebutuhan orang per posisi dibandingkan dengan yang sudah dijadwalkan, sebelum roster diterbitkan.', at: [19.2, 25, 17, 5] },
      { title: 'Salin dan terbitkan', text: 'Mulai dari roster minggu lalu, ubah seperlunya, lalu terbitkan untuk seluruh tim.', at: [72.5, 0.8, 10.8, 5.2] },
      { title: 'Simpan data karyawan', text: 'Posisi, departemen, pendidikan, dan pengalaman tersimpan di profil masing-masing.', at: [0.9, 35.6, 8.6, 6.6] },
      { title: 'Atur akses per outlet', text: 'Setiap orang punya outlet utama. Beri akses ke outlet lain bila ia juga bekerja di sana.', only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Setujui cuti dan tukar shift', text: 'Staf mengajukan dari ponselnya. Tukar shift diterima rekannya dulu. Setelah Anda setujui, roster dan saldo cutinya ikut berubah.' },
      { title: 'Hitung gaji', text: 'Payroll membaca absensi, cuti, lembur, dan kasbon, lalu mengeluarkan slip gaji PDF per karyawan.' },
    ],
  },
  'pesan-online': {
    name: 'Pesan QR & online', icon: icons.qr, href: '/fitur/design-studio#pesan-online', shot: shots.orderingDesktop,
    text: 'Tamu memesan dan membayar dari ponselnya.',
    points: ['Tanpa memasang aplikasi dan tanpa membuat akun.', 'QR permanen di meja, atau QR sesi untuk setiap tamu.', 'Bayar dari ponsel, atau di kasir dengan QR sesi.'],
    details: [
      { title: 'Pesan dari QR atau tautan', text: 'Tamu memindai QR di meja atau membuka tautan Anda, tanpa memasang aplikasi dan tanpa membuat akun.' },
      { title: 'Pilih jenis QR-nya', text: 'QR statis tercetak permanen di meja. QR sesi dicetak per rombongan dan berhenti berlaku begitu mejanya ditutup.' },
      { title: 'Bayar online atau di kasir', text: 'Dengan QR sesi, tamu bisa membayar di kasir. QR statis dan bawa pulang dibayar online dari ponsel.' },
      { title: 'Pantau status pesanan', text: 'Tamu melihat sendiri kapan pesanannya disiapkan dan kapan siap.' },
      { title: 'Bagikan tautan dan poster', text: 'Unduh QR atau cetak posternya untuk dipasang di outlet.' },
    ],
  },
  absensi: {
    name: 'Absensi', icon: icons.attendance, href: '/fitur/kehadiran', shot: shots.attendanceSummary, card: [13, 4, 60],
    text: 'Absen dari ponsel dengan lokasi dan selfie.',
    points: ['Absen dalam radius outlet, dengan selfie, atau keduanya.', 'Rekap sebulan per karyawan dalam satu tabel.', 'Koreksi diajukan staf dan disetujui manajer.'],
    details: [
      { title: 'Absen dengan lokasi dan selfie', text: 'Absen hanya diterima dalam radius outlet, dengan selfie, atau keduanya, sesuai aturan tiap outlet.', shot: shots.attendanceDetail },
      { title: 'Lihat rekap sebulan', text: 'Hadir, setengah hari, cuti, libur, dan absen tampil per karyawan dalam satu tabel.', at: [68.8, 25.8, 21.4, 44.6] },
      { title: 'Saring per orang atau outlet', text: 'Cari satu karyawan, pindah bulan, atau pilih outletnya.', at: [63.6, 18.7, 35, 5] },
      { title: 'Koreksi absen', text: 'Staf yang lupa absen mengajukan koreksi, dan manajer yang menyetujuinya.', at: [1.6, 70.1, 10.7, 3.6] },
      { title: 'Atur shift dan toleransi', text: 'Tentukan jam shift dan toleransi terlambat. Absensi memakainya untuk menghitung terlambat dan lembur.', at: [1.6, 73.6, 10.7, 3.6] },
    ],
  },
  'layar-dapur': {
    name: 'Layar dapur', icon: icons.kitchen, href: '/fitur/pelayan-dapur#layar-dapur', shot: shots.kdsBoard, card: [0, 8, 62],
    text: 'Tiket per stasiun, dari baru sampai siap.',
    points: ['Pesanan kasir, pelayan, dan QR masuk ke satu papan.', 'Setiap tiket punya hitungan waktunya sendiri.', 'Bar dan dapur melihat tiketnya masing-masing.'],
    can: 'Yang bisa dilakukan dapur',
    details: [
      { title: 'Terima tiket baru', text: 'Pesanan dari kasir, pelayan, dan QR masuk ke kolom Baru, lengkap dengan add-on dan catatannya.', at: [0.9, 26, 32.5, 48.2] },
      { title: 'Tandai siap', text: 'Centang per item atau satu tiket sekaligus. Pelayan langsung melihatnya di papan mereka.', at: [38, 54.6, 26.7, 5.8] },
      { title: 'Pantau waktunya', text: 'Setiap tiket punya hitungan waktu, dan yang terlambat ditandai.', at: [48.2, 10.2, 18.1, 6.2] },
      { title: 'Lihat antrean persiapan', text: 'Semua item yang harus dibuat terkumpul di satu baris, tanpa membuka tiket satu per satu.', at: [0.9, 19.7, 64.5, 5] },
      { title: 'Tarik kembali tiket', text: 'Terlanjur ditandai siap? Kembalikan ke kolom Disiapkan.', at: [78, 48, 10, 4.6] },
      { title: 'Bagi per stasiun', text: 'Bar, dapur, atau stasiun lain hanya melihat tiketnya sendiri, dengan bunyi saat pesanan baru masuk.', at: [1.8, 10.5, 9.3, 5.2] },
    ],
  },
  meja: {
    name: 'Manajemen meja', icon: icons.tables, href: '/fitur/pesanan#denah-meja', shot: shots.floorPlan, card: [0, 0, 60],
    text: 'Denah, daftar tunggu, dan reservasi.',
    points: ['Denah per lantai, digambar sesuai ruangan Anda.', 'Warna meja mengikuti pesanan yang berjalan.', 'Reservasi dan daftar tunggu di tempat yang sama.'],
    details: [
      { title: 'Gambar denahnya', text: 'Tambahkan meja kotak, meja bundar, atau objek lain, lalu geser sampai sesuai ruangan Anda.', at: [0.4, 18.2, 19.8, 4.8] },
      { title: 'Atur kursi dan bentuk', text: 'Setiap meja punya nama, jumlah kursi, bentuk, dan arahnya sendiri.', at: [83.3, 0.8, 16.4, 59.5] },
      { title: 'Pisahkan per lantai', text: 'Lantai dasar, teras, atau lantai dua punya denahnya masing-masing.', at: [0.2, 12, 14.5, 5] },
      { title: 'Lihat meja yang terisi', text: 'Warna meja mengikuti pesanan yang berjalan, jadi staf tahu meja mana yang kosong.', at: [37.6, 24.6, 7.8, 16.6] },
      { title: 'Terima reservasi', text: 'Catat pemesanan ke kalender dan tahan mejanya, lalu tandai sudah datang saat tamu tiba.', shot: shots.reservationCalendar, at: [68.7, 19.6, 29.2, 21.4] },
      { title: 'Kelola daftar tunggu', text: 'Tamu tanpa reservasi masuk antrean sesuai urutan datang. Saat mejanya siap, staf mengabarinya lewat WhatsApp.' },
    ],
  },
  pelanggan: {
    name: 'Pelanggan', icon: icons.article, href: '/fitur/pos#pelanggan', shot: shots.customers,
    text: 'Profil, label, dan riwayat belanja tamu.',
    points: ['Profil dan riwayat pesanan setiap tamu.', 'Label dan catatan staf untuk shift berikutnya.', 'Promo khusus untuk pelanggan tertentu.'],
    details: [
      { title: 'Cari dari layar kasir', text: 'Kasir mencari nama tamu saat pesanan dicatat, atau menambahkan yang baru di tempat.', shot: shots.posRegister, at: [58.4, 9.9, 40.8, 5.6] },
      { title: 'Buka riwayat pesanan', text: 'Setiap pelanggan punya profil dengan semua pesanannya.' },
      { title: 'Tulis catatan staf', text: 'Alergi, preferensi, atau apa pun yang perlu diketahui shift berikutnya.' },
      { title: 'Beri label', text: 'VIP, langganan, atau label buatan Anda, terlihat di samping nama tamu. Maksimal tiga per orang.' },
      { title: 'Lihat segmennya', text: 'Pelanggan baru, yang kembali, dan yang langganan dikelompokkan dari pesanannya.' },
      { title: 'Tujukan promo', text: 'Buat promo yang hanya berlaku untuk pelanggan tertentu.' },
    ],
  },
  produksi: {
    name: 'Produksi', icon: icons.recipe, href: '/fitur/inventaris#produksi', shot: shots.production,
    text: 'Barang setengah jadi dan buatan sendiri.',
    points: ['Bahan mentah terpotong, hasilnya langsung masuk stok.', 'Biaya per satuan dihitung dari harga bahan.', 'Daftar yang perlu dibuat hari ini, dari stok yang kurang.'],
    details: [
      { title: 'Tulis resep produksi', text: 'Bahan untuk satu resep dan jumlah hasilnya, misalnya cold brew, saus, atau adonan.' },
      { title: 'Catat sekali produksi', text: 'Bahan mentahnya terpotong, dan hasilnya masuk stok saat itu juga.' },
      { title: 'Ketahui biayanya', text: 'Biaya per satuan hasil dihitung dari harga bahan di outlet Anda.' },
      { title: 'Bandingkan hasil dan rencana', text: 'Catat berapa yang benar-benar jadi. Persentasenya terhadap rencana terlihat, dan biaya per satuannya mengikuti hasil itu.', only: ['bakery', 'roastery', 'gudang-pusat'] },
      { title: 'Penuhi permintaan cabang', text: 'Barang yang diminta outlet lain ikut masuk ke daftar yang perlu dibuat, di samping target harian.', only: ['jaringan-cabang', 'gudang-pusat'] },
      { title: 'Lihat yang perlu dibuat', text: 'Qash menyusun daftar yang perlu dibuat hari ini dari stok yang kurang.' },
      { title: 'Pakai di resep lain', text: 'Barang setengah jadi dipakai di resep produk seperti bahan biasa.' },
    ],
  },
  pembelian: {
    name: 'Pembelian', icon: icons.truck, href: '/fitur/inventaris#pesanan-pembelian', shot: shots.purchasing,
    text: 'Pemasok, pesanan pembelian, dan utangnya.',
    points: ['Saran belanja dari batas minimum, per pemasok.', 'Terima penuh atau sebagian, stok langsung bertambah.', 'Jatuh tempo dan sisa tagihan tercatat per pesanan.'],
    details: [
      { title: 'Mulai dari saran belanja', text: 'Bahan yang perlu dibeli disusun dari batas minimumnya, dikelompokkan per pemasok.' },
      { title: 'Buat pesanan pembelian', text: 'Barang dari pemasok itu disarankan dengan harga dan jumlah terakhirnya.' },
      { title: 'Terima barang', text: 'Terima penuh atau sebagian, dengan atau tanpa pesanan pembelian, dan stok langsung bertambah.' },
      { title: 'Bayar tagihan pemasok', text: 'Total tagihan, jatuh tempo, dan sisanya tercatat per pesanan.' },
      { title: 'Retur barang', text: 'Stok keluar dengan harga belinya, dan tagihannya ikut berkurang.' },
    ],
  },
  pelayan: {
    name: 'Aplikasi pelayan', icon: icons.waiter, href: '/fitur/pelayan-dapur#pelayan', shot: shots.waiterOrders, card: [0, 2, 62],
    text: 'Ambil dan antar pesanan dari ponsel.',
    points: ['Pesanan dicatat di samping meja, langsung ke dapur.', 'Yang siap diantar terpisah dari yang masih disiapkan.', 'Panggilan tamu dan meja Anda tampil di atas papan.'],
    can: 'Yang bisa dilakukan pelayan',
    details: [
      { title: 'Catat di samping meja', text: 'Pilih meja, susun pesanan dari ponsel, lalu kirim ke dapur. Berjalan di browser, tanpa instal.', shot: shots.waiterTakeOrder },
      { title: 'Antar yang sudah siap', text: 'Antar per item, atau semua item yang siap dengan satu tombol.', at: [1.6, 69.6, 63.6, 4.2] },
      { title: 'Lihat semua pesanan', text: 'Yang siap diantar, sedang disiapkan, dan masih menunggu terpisah di satu papan.', at: [0.6, 12.8, 49.4, 11.6] },
      { title: 'Saring yang perlu perhatian', text: 'Saring per jenis pesanan atau stasiun, atau tampilkan hanya yang butuh perhatian.', at: [65.7, 26.3, 28, 5.2] },
      { title: 'Pantau meja Anda', text: 'Meja yang ditugaskan ke Anda dan panggilan tamu tampil di atas papan. Ketuk mejanya untuk menambah pesanan.' },
    ],
  },
} satisfies Record<string, Module>;

export type ModuleSlug = keyof typeof modules;

/** A module as one business type's page shows it. */
export const moduleFor = (slug: ModuleSlug, type: string): Module => {
  const m: Module = modules[slug];
  return { ...m, details: m.details.filter((d) => !d.only || d.only.includes(type)) };
};
