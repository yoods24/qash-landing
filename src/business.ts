// The business types with a page of their own, one entry each, under its slug. src/pages/jenis-usaha/[type].astro builds the pages;
// src/nav.ts takes names, icons, and links from here. What the copy says was checked against the app's code.
import { icons, photos, type VibePhoto } from './features';
import type { ModuleSlug } from './modules';

import bakeryHero from './assets/business/bakery-hero.jpg';
import quickServiceHero from './assets/business/quick-service-hero.jpg';
import restoranHero from './assets/business/restoran-hero.jpg';
import foodCourtHero from './assets/business/food-court-hero.jpg';
import kiosHero from './assets/business/kios-hero.jpg';
import barLoungeHero from './assets/business/bar-lounge-hero.jpg';
import merchandiseHero from './assets/business/merchandise-hero.jpg';
import jaringanCabangHero from './assets/business/jaringan-cabang-hero.jpg';
import gudangPusatHero from './assets/business/gudang-pusat-hero.jpg';

interface Section {
  title: string;
  text: string;
}

export interface Business {
  name: string;
  icon: string;
  /** Page title and description for search engines. */
  seo: { title: string; description: string };
  photo: VibePhoto;
  /** Which side of the header the copy stands on: the calm side of the photo. */
  side: 'left' | 'right';
  h1: string;
  lead: string;
  /** How the visitor introduces the business on WhatsApp: "Halo Qash, <intro> dan ingin lihat demo." */
  intro: string;
  /** The part of the photo behind the six modules, when people stand in the rest of it: how far to move in, from where. */
  close?: { zoom: number; from: string };
  /** The six modules we recommend, and the ones to add later, the first of them switched on. No module twice. */
  main: Section & { show: ModuleSlug[]; /** What a module means here, where its own text does not fit. */ say?: Partial<Record<ModuleSlug, string>> };
  more: Section & { show: ModuleSlug[] };
}

// Photos that more than one type shares. `position`: the first number frames the phone crop, the second the wide header.
const restaurant: VibePhoto = {
  src: restoranHero,
  alt: 'Kasir Qash dan hidangan ikan di counter restoran, dengan meja makan yang sudah ditata di belakangnya',
  position: '60% 70%',
};
const shop: VibePhoto = {
  src: merchandiseHero,
  alt: 'Pengunjung memilih biji kopi kemasan di rak dan pembeli di kasir Qash, di toko yang juga menjual kaos dan topi',
  position: '80% 45%',
};

export const businesses = {
  'coffee-shop': {
    name: 'Coffee Shop', icon: icons.coffee,
    seo: {
      title: 'Sistem operasional untuk Coffee Shop — Qash',
      description: 'Kasir, stok dan resep, add-on, promo, bundling, dan laporan dalam satu sistem untuk coffee shop. Gratis untuk pemilik usaha: Rp1.000 per transaksi.',
    },
    photo: photos.coffeeShop, side: 'right',
    h1: 'Antrean panjang, kopi tetap jalan.',
    lead: 'Pesanan dari kasir dan QR masuk ke bar yang sama. Nomornya dipanggil saat siap, dan stok biji ikut terpotong.',
    intro: 'saya punya coffee shop',
    main: {
      title: 'Satu pesanan kopi, enam\u00a0modul yang bekerja.',
      text: 'Ini yang kami sarankan menyala sejak hari pertama. Buka satu untuk melihat cara kerjanya. Sepuluh modul lainnya ada di bawah, semuanya sudah termasuk.',
      show: ['pos', 'add-on', 'bundling', 'promo', 'stok', 'laporan'],
    },
    more: {
      title: 'Tambahkan saat Anda butuh.',
      text: 'Semuanya sudah ada di akun Anda dan siap dipakai. Nyalakan yang perlu sekarang, sisanya kapan saja. Biayanya tetap Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'pesan-online', 'absensi', 'layar-dapur', 'meja', 'pelanggan', 'produksi', 'pembelian', 'pelayan'],
    },
  },
  bakery: {
    name: 'Bakery & pastry', icon: icons.bread,
    seo: {
      title: 'Sistem operasional untuk Bakery & pastry — Qash',
      description: 'Daftar produksi harian, stok tepung sampai roti jadi, paket, dan kasir dalam satu sistem untuk bakery dan pastry. Rp1.000 per transaksi, semua modul termasuk.',
    },
    photo: {
      src: bakeryHero,
      alt: 'Barista menyerahkan es kopi dan croissant kepada pelanggan di depan etalase bakery, di samping kasir Qash',
      position: '72% 40%',
    },
    side: 'left',
    h1: 'Berapa loyang croissant pagi ini?',
    lead: 'Qash menghitungnya dari target harian dan stok yang tersisa. Setelah dipanggang, bahannya terpotong dan rotinya masuk stok kasir.',
    intro: 'saya punya bakery',
    close: { zoom: 2.3, from: '100% 100%' },
    main: {
      title: 'Dari adonan pertama sampai etalase kosong.',
      text: 'Enam modul untuk memanggang secukupnya, menjualnya di kasir, dan tahu roti mana yang paling menguntungkan.',
      show: ['produksi', 'stok', 'pos', 'bundling', 'pesan-online', 'laporan'],
    },
    more: {
      title: 'Kalau bakery Anda juga punya meja.',
      text: 'Tambahkan layar untuk bar kopi, denah meja, atau belanja bahan per pemasok. Semuanya sudah ada di akun Anda, dengan biaya yang sama: Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'pembelian', 'add-on', 'pelanggan', 'promo', 'absensi', 'layar-dapur', 'meja', 'pelayan'],
    },
  },
  'quick-service': {
    name: 'Quick service', icon: icons.burger,
    seo: {
      title: 'Sistem operasional untuk Quick service — Qash',
      description: 'Kasir cepat, layar dapur, add-on, dan paket untuk restoran quick service: bayar di depan, dapur langsung mulai. Rp1.000 per transaksi tanpa biaya bulanan.',
    },
    photo: {
      src: quickServiceHero,
      alt: 'Barista menyerahkan es kopi kepada pelanggan di atas counter, di samping kasir Qash',
      position: '80% 50%',
    },
    side: 'left',
    h1: 'Dapur mulai menggoreng begitu struknya keluar.',
    lead: 'Pesanan yang dibayar langsung jadi tiket di layar dapur, lengkap dengan ukuran, topping, dan catatannya. Kasir sudah melayani tamu berikutnya.',
    intro: 'saya punya restoran quick service',
    close: { zoom: 2, from: '100% 100%' },
    main: {
      title: 'Untuk jam makan siang yang padat.',
      text: 'Enam modul yang memendekkan jarak antara kasir dan dapur. Buka satu untuk melihat cara kerjanya.',
      show: ['pos', 'layar-dapur', 'add-on', 'bundling', 'pesan-online', 'laporan'],
    },
    more: {
      title: 'Sisanya menyusul setelah dapur lancar.',
      text: 'Stok per resep, jadwal shift, atau website sendiri: nyalakan kapan saja dari akun yang sama. Tidak ada paket lain yang harus dibeli, tetap Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'stok', 'promo', 'absensi', 'pembelian'],
    },
  },
  restoran: {
    name: 'Restoran & rumah makan', icon: icons.restaurant,
    seo: {
      title: 'Sistem operasional untuk Restoran & rumah makan — Qash',
      description: 'Denah meja, aplikasi pelayan, layar dapur, kasir, dan stok bahan dalam satu sistem untuk restoran dan rumah makan. Rp1.000 per transaksi, tanpa biaya bulanan.',
    },
    photo: restaurant, side: 'left',
    h1: 'Meja tujuh tambah nasi.',
    lead: 'Pelayan mencatatnya di ponsel, di samping meja. Tiketnya masuk ke stasiun yang memasak, dan tagihan mejanya ikut bertambah.',
    intro: 'saya punya restoran',
    main: {
      title: 'Meja, pelayan, dan dapur di satu alur.',
      text: 'Enam modul yang saling terhubung, dari tamu duduk sampai tagihannya lunas. Pilih satu untuk melihat isinya.',
      show: ['meja', 'pelayan', 'layar-dapur', 'pos', 'stok', 'laporan'],
    },
    more: {
      title: 'Saat restorannya makin ramai.',
      text: 'Belanja per pemasok, bumbu dasar yang dimasak sekali banyak, sampai slip gaji. Modulnya sudah menunggu di akun Anda dan tidak menambah biaya per transaksi.',
      show: ['website', 'hrm', 'pembelian', 'produksi', 'pesan-online', 'bundling', 'promo', 'absensi', 'pelanggan', 'add-on'],
    },
  },
  'fine-dining': {
    name: 'Fine dining', icon: icons.waiter,
    seo: {
      title: 'Sistem operasional untuk Fine dining — Qash',
      description: 'Reservasi, catatan tamu, pesanan di samping meja, dan tagihan yang bisa dibagi per item, dalam satu sistem untuk fine dining. Rp1.000 per transaksi.',
    },
    photo: restaurant, side: 'right',
    h1: 'Tamu tidak perlu mengulang soal alerginya.',
    lead: 'Catatannya tersimpan di profil, di samping riwayat pesanannya. Saat ia memesan tempat lagi, mejanya sudah ditahan atas namanya.',
    intro: 'saya punya restoran fine dining',
    close: { zoom: 1.5, from: '100% 60%' },
    main: {
      title: 'Pelayanan yang ingat siapa tamunya.',
      text: 'Enam modul dari reservasi sampai tagihan penutup. Buka satu untuk melihat apa yang dikerjakan staf Anda di sana.',
      show: ['meja', 'pelanggan', 'pelayan', 'layar-dapur', 'pos', 'laporan'],
    },
    more: {
      title: 'Di balik dapurnya.',
      text: 'Kaldu dan saus buatan sendiri, bahan dari banyak pemasok, dan set menu dengan pilihan tamu. Nyalakan saat siap, biayanya tetap Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'stok', 'produksi', 'pembelian', 'bundling'],
    },
  },
  'food-court': {
    name: 'Food court', icon: icons.tray,
    seo: {
      title: 'Sistem operasional untuk Food court — Qash',
      description: 'Pesan dan bayar lewat QR, layar dapur, add-on, dan kasir untuk kios di food court. Tamu memantau pesanannya dari ponsel. Rp1.000 per transaksi.',
    },
    photo: {
      src: foodCourtHero,
      alt: 'Tamu menunjukkan kode QR di ponselnya ke pemindai kasir Qash, dengan deretan kios dan meja food court di belakangnya',
      position: '60% 60%',
    },
    side: 'left',
    h1: 'Tamu duduk dulu sampai pesanannya siap.',
    lead: 'Mereka memindai QR kios Anda, membayar dari ponsel, lalu memantau statusnya dari kursi. Pesanan di kasir masuk ke dapur yang sama.',
    intro: 'saya punya kios di food court',
    close: { zoom: 1.5, from: '0% 100%' },
    main: {
      title: 'Satu kios, dua pintu masuk pesanan.',
      text: 'Lewat kasir atau lewat QR, dapurnya tetap satu. Ini enam modul yang menjalankannya.',
      show: ['pos', 'pesan-online', 'layar-dapur', 'add-on', 'promo', 'laporan'],
    },
    more: {
      title: 'Untuk kios yang ingin lebih rapi.',
      text: 'Kendalikan bahan, jual paket hemat, atau buat jadwal jaga. Semua modul ini termasuk dalam Rp1.000 per transaksi yang sama.',
      show: ['website', 'hrm', 'stok', 'bundling', 'absensi', 'pembelian'],
    },
  },
  kios: {
    name: 'Kios & booth', icon: icons.foodcourt,
    seo: {
      title: 'Sistem operasional untuk Kios & booth — Qash',
      description: 'Kasir ringkas di ponsel atau tablet, stok, absensi dengan lokasi, dan selisih kas per sesi untuk kios dan booth. Rp1.000 per transaksi.',
    },
    photo: {
      src: kiosHero,
      alt: 'Penjaga booth menyerahkan es kopi kepada pelanggan, di samping kasir Qash',
      position: '80% 60%',
    },
    side: 'left',
    h1: 'Hitung laci, tutup kios, pulang.',
    lead: 'Penjaga memasukkan isi lacinya, Qash membandingkannya dengan kas yang seharusnya. Anda melihat selisihnya tanpa harus ke sana.',
    intro: 'saya punya kios',
    close: { zoom: 1.9, from: '0% 60%' },
    main: {
      title: 'Cukup untuk kios yang dijaga satu orang.',
      text: 'Enam modul, dari absen buka kios sampai tutup kas. Pilih satu untuk melihat detailnya.',
      show: ['pos', 'stok', 'absensi', 'add-on', 'promo', 'laporan'],
    },
    more: {
      title: 'Buka booth kedua? Tinggal nyalakan.',
      text: 'Akunnya tidak perlu diganti saat usaha Anda bertambah. Modul lainnya sudah tersedia, dan biayanya tetap dihitung per transaksi: Rp1.000.',
      show: ['website', 'hrm', 'bundling', 'pesan-online', 'pembelian', 'pelanggan'],
    },
  },
  'bar-lounge': {
    name: 'Bar & lounge', icon: icons.bar,
    seo: {
      title: 'Sistem operasional untuk Bar & lounge — Qash',
      description: 'Tagihan meja yang tetap terbuka, tiket per stasiun bar, promo berjadwal, dan hari bisnis yang melewati tengah malam untuk bar dan lounge. Rp1.000 per transaksi.',
    },
    photo: {
      src: barLoungeHero,
      alt: 'Bartender menyerahkan koktail kepada tamu di bar, di samping kasir dan kode QR Qash',
      position: '75% 10%',
    },
    side: 'left',
    h1: 'Jam satu malam masih dihitung hari yang sama.',
    lead: 'Penjualan lewat tengah malam masuk ke hari bisnis yang belum ditutup. Tagihan meja tetap terbuka sampai tamu minta bayar.',
    intro: 'saya punya bar',
    close: { zoom: 2, from: '100% 75%' },
    main: {
      title: 'Dari happy hour sampai lampu dinyalakan.',
      text: 'Enam modul untuk malam yang panjang: meja yang terus memesan, bar yang terus meracik, dan botol yang harus terhitung.',
      show: ['pos', 'meja', 'layar-dapur', 'stok', 'promo', 'laporan'],
    },
    more: {
      title: 'Tambahan untuk malam yang lebih sibuk.',
      text: 'Pelayan yang mencatat dari ponsel, sirup racikan sendiri, atau roster shift malam. Semuanya ada di akun Anda tanpa mengubah tarif Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'pelayan', 'pesan-online', 'pembelian', 'produksi', 'bundling', 'pelanggan', 'add-on', 'absensi'],
    },
  },
  'oleh-oleh': {
    name: 'Toko oleh-oleh', icon: icons.gift,
    seo: {
      title: 'Sistem operasional untuk Toko oleh-oleh — Qash',
      description: 'Scan barcode di kasir, stok per kemasan, peringatan stok menipis, dan pembelian ke pemasok untuk toko oleh-oleh. Rp1.000 per transaksi.',
    },
    photo: shop, side: 'left',
    h1: 'Satu bus turun dan semuanya mau bakpia.',
    lead: 'Scan kemasannya, terima bayarannya, lanjut ke tamu berikutnya. Stok berkurang per kotak, dan yang menipis masuk daftar peringatan.',
    intro: 'saya punya toko oleh-oleh',
    close: { zoom: 2.5, from: '0% 65%' },
    main: {
      title: 'Rak penuh, kasir tidak tersendat.',
      text: 'Enam modul untuk toko yang menjual barang jadi: tanpa dapur, tanpa meja, dengan stok yang dihitung per kemasan.',
      show: ['pos', 'stok', 'pembelian', 'bundling', 'promo', 'laporan'],
      say: {
        stok: 'Stok berkurang per kemasan yang terjual, dan yang menipis masuk daftar peringatan.',
        bundling: 'Beberapa barang dengan satu harga, dan labanya terlihat sebelum paketnya dijual.',
      },
    },
    more: {
      title: 'Kalau sebagian barangnya buatan sendiri.',
      text: 'Catat produksinya, kenali pembeli yang kembali, atau terima pesanan dari tautan. Ini sudah termasuk di akun Anda, tanpa biaya di luar Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'produksi', 'pelanggan', 'absensi', 'pesan-online'],
    },
  },
  roastery: {
    name: 'Roastery & biji kopi', icon: icons.bean,
    seo: {
      title: 'Sistem operasional untuk Roastery & biji kopi — Qash',
      description: 'Stok green bean, hasil dan susut sangrai, biaya per kilo, dan kasir untuk biji kopi kemasan, dalam satu sistem untuk roastery. Rp1.000 per transaksi.',
    },
    photo: shop, side: 'right',
    h1: 'Biji hijau masuk, biji sangrai keluar, susutnya tercatat.',
    lead: 'Setiap sangrai memotong stok green bean dan menambah stok biji matang, dengan biaya dari hasil yang sebenarnya.',
    intro: 'saya punya roastery',
    close: { zoom: 2.5, from: '0% 0%' },
    main: {
      title: 'Dari karung sampai kemasan di rak.',
      text: 'Enam modul yang mengikuti bijinya: dibeli, disangrai, dikemas, lalu dijual di kasir yang sama dengan minuman.',
      show: ['produksi', 'stok', 'pembelian', 'pos', 'pelanggan', 'laporan'],
    },
    more: {
      title: 'Untuk menjual lebih banyak biji.',
      text: 'Paket cicip, promo untuk pelanggan tertentu, dan website dengan nama brand Anda. Nyalakan mana saja, hitungannya tetap Rp1.000 per transaksi.',
      show: ['website', 'hrm', 'bundling', 'promo', 'pesan-online', 'absensi'],
    },
  },
  merchandise: {
    name: 'Merchandise', icon: icons.retail,
    seo: {
      title: 'Sistem operasional untuk Merchandise — Qash',
      description: 'Stok per ukuran, barcode per varian, bundling, promo, dan website brand untuk toko merchandise. Semua modul termasuk, Rp1.000 per transaksi.',
    },
    photo: shop, side: 'left',
    h1: 'Selalu ukuran L yang habis duluan.',
    lead: 'Setiap ukuran punya stok, barcode, dan batas minimumnya sendiri. Anda diperingatkan selagi masih sempat memesan lagi.',
    intro: 'saya punya toko merchandise',
    close: { zoom: 1.7, from: '100% 100%' },
    main: {
      title: 'Kaos, tumbler, dan tote bag di satu kasir.',
      text: 'Enam modul untuk menjual barang brand Anda, di toko sendiri atau di sudut kafe. Pilih satu untuk melihat isinya.',
      show: ['pos', 'stok', 'website', 'bundling', 'promo', 'laporan'],
      say: {
        stok: 'Setiap ukuran punya stok, barcode, dan batas minimumnya sendiri.',
        bundling: 'Beberapa barang dengan satu harga, dan labanya terlihat sebelum paketnya dijual.',
      },
    },
    more: {
      title: 'Begitu koleksinya bertambah.',
      text: 'Pesan ulang ke pemasok, tawarkan bungkus kado, atau atur jadwal jaga toko. Modulnya tidak dijual terpisah: tarifnya satu, Rp1.000 per transaksi.',
      show: ['hrm', 'absensi', 'pembelian', 'pelanggan', 'add-on', 'pesan-online'],
    },
  },
  'jaringan-cabang': {
    name: 'Jaringan cabang', icon: icons.outlets,
    seo: {
      title: 'Sistem operasional untuk Jaringan cabang — Qash',
      description: 'Penjualan semua cabang di satu dashboard, transfer stok antar outlet, akses staf per cabang, dan promo per outlet untuk jaringan F&B. Rp1.000 per transaksi.',
    },
    photo: {
      src: jaringanCabangHero,
      alt: 'Tangan menyentuh layar kasir Qash di counter, dengan area makan outlet di belakangnya',
      position: '35% 65%',
    },
    side: 'right',
    h1: 'Semua cabang melapor sebelum Anda bertanya.',
    lead: 'Lihat penjualan hari ini per outlet, mana yang sudah buka, dan mana yang lupa tutup hari kemarin, dari satu dashboard.',
    intro: 'saya punya jaringan cabang',
    main: {
      title: 'Satu akun untuk semua outlet.',
      text: 'Menu, stok, dan denah boleh berbeda di tiap cabang. Enam modul ini yang membuat Anda tetap melihat semuanya.',
      show: ['laporan', 'stok', 'pos', 'hrm', 'absensi', 'promo'],
    },
    more: {
      title: 'Tiap cabang menyalakan yang ia perlukan.',
      text: 'Cabang mal tanpa pelayan, cabang ruko dengan denah meja: modulnya diatur per outlet. Yang dihitung hanya transaksinya, Rp1.000 di cabang mana pun.',
      show: ['website', 'layar-dapur', 'pembelian', 'produksi', 'pesan-online', 'pelanggan', 'bundling', 'add-on', 'meja', 'pelayan'],
    },
  },
  'gudang-pusat': {
    name: 'Gudang pusat', icon: icons.warehouse,
    seo: {
      title: 'Sistem operasional untuk Gudang pusat — Qash',
      description: 'Permintaan cabang, kirim dan terima stok dengan selisih yang tercatat, pembelian, dan produksi pusat untuk gudang F&B. Rp1.000 per transaksi di outlet penjualan.',
    },
    photo: {
      src: gudangPusatHero,
      alt: 'Staf mencatat stok di tablet Qash sementara dua rekannya memuat krat ke truk di gudang',
      position: '100% 38%',
    },
    side: 'left',
    h1: 'Yang berangkat dari gudang dihitung lagi di cabang.',
    lead: 'Stoknya berstatus dalam perjalanan sampai diterima. Barang yang rusak atau kurang dicatat bersama alasannya.',
    intro: 'saya punya gudang pusat untuk beberapa cabang',
    close: { zoom: 2.3, from: '0% 100%' },
    main: {
      title: 'Beli sekali, olah, lalu kirim ke cabang.',
      text: 'Gudang di Qash adalah outlet tanpa kasir dan tanpa dapur layanan. Ini enam modul yang bekerja di dalamnya.',
      show: ['stok', 'pembelian', 'produksi', 'laporan', 'hrm', 'absensi'],
      say: {
        stok: 'Stok gudang dan kiriman ke cabang dalam satu catatan, lengkap dengan selisihnya.',
        laporan: 'Nilai stok, umurnya, dan barang yang hampir kedaluwarsa, tanpa rekap manual.',
      },
    },
    more: {
      title: 'Untuk cabang yang Anda kirimi.',
      text: 'Gudangnya tidak berjualan, cabangnya iya. Modul berikut menyala di outlet penjualan, dan hanya transaksi di sana yang dihitung: Rp1.000 per transaksi.',
      show: ['pos', 'website', 'layar-dapur', 'add-on', 'promo', 'pesan-online'],
    },
  },
} satisfies Record<string, Business>;

export type BusinessSlug = keyof typeof businesses;
export const businessHref = (slug: BusinessSlug) => `/jenis-usaha/${slug}`;
