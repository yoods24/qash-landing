// The words and icons in the drawings of ModuleArt.astro, per business type: the drawing is the same everywhere, what is
// on the menu is not. A type only lists what the modules on its page need; a word that is missing stops the build.
import type { BusinessSlug } from './business';

/** Line drawings of what is sold or stored, 24 x 24. */
export const goods = {
  mug: 'M5 8h11v6.500a4.500 4.500 0 0 1-4.500 4.500h-2A4.500 4.500 0 0 1 5 14.500ZM16 10h1.250a2.750 2.750 0 0 1 0 5.500H15.900M8.500 2.500v2M12.500 2.500v2',
  glass: 'M6 6h12l-1.500 15h-9ZM6.600 12h10.800M12 6l1.500-4H16',
  bread: 'M4 8.500A3.500 3.500 0 0 1 7.500 5h9a3.500 3.500 0 0 1 2 6.370V19h-13v-7.630A3.500 3.500 0 0 1 4 8.500Z',
  cake: 'M3 12 14 5c4 1.500 7 4 7 7v8H3ZM3 12h18M3 16h18',
  donut: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5',
  cookie: 'M12 4a8 8 0 1 0 8 8 3.200 3.200 0 0 1-3.800-3.400A3.800 3.800 0 0 1 12 4ZM8.500 10.500h.01M10.500 15.500h.01M15 14.500h.01',
  burger: 'M4 10.500C4 7 7.500 4.500 12 4.500s8 2.500 8 6ZM3.500 14h17M5 17.500h14a3 3 0 0 1-3 2.500H8a3 3 0 0 1-3-2.500Z',
  fries: 'M6 11h12l-1.500 10h-9ZM7.500 11V6H10v5M10 11V3h2.500v8M12.500 11V5H15v6M15 11V7h1.700v4',
  chicken: 'M10 14 6.800 17.200a1.900 1.900 0 1 0-2.200 1.600 1.900 1.900 0 1 0 2.400 1.400L10 17M9.600 14.400c-.8-3.400.2-7.200 3-9.400 2.600-2 6-1.600 7.600.6 1.700 2.400 1.300 5.900-1 8.200-2.400 2.300-5.700 3.300-9.200 3.200Z',
  bowl: 'M3 12h18a9 9 0 0 1-6 8.500v.500H9v-.500A9 9 0 0 1 3 12ZM6 12c0-3.200 2.500-5.500 6-5.500s6 2.300 6 5.500',
  fish: 'M3 12c3-5.500 9.500-6.500 14-1.500l4-3v9l-4-3C12.500 18.500 6 17.500 3 12ZM8 11h.01',
  cloche: 'M4 17a8 8 0 0 1 16 0ZM2.500 20h19M12 9V6.500',
  wine: 'M7.800 3h8.400c.6 5.200-1 8.500-4.200 8.500S7.200 8.200 7.800 3ZM12 11.500V20.500M8.500 20.500h7M7.700 7h8.600',
  martini: 'M4 4h16l-8 9ZM12 13v7.500M8 20.500h8M7.200 7.500h9.600',
  beer: 'M5 9h10v11H5ZM15 11.500h2a2 2 0 0 1 2 2V16a2 2 0 0 1-2 2h-2M5 9a2.600 2.600 0 0 1 1.800-4.600 3.600 3.600 0 0 1 6.400 0A2.600 2.600 0 0 1 15 9M8.500 12.500v4M11.500 12.500v4',
  bottle: 'M10 3h4v5c0 1.500 2.500 2.500 2.500 5v8h-9v-8c0-2.500 2.500-3.500 2.500-5ZM7.500 14h9',
  box: 'M3.500 8 12 4l8.500 4v9L12 21l-8.500-4ZM3.500 8l8.500 4 8.500-4M12 12v9',
  jar: 'M7 3.500h10v3H7ZM7.500 6.500c-1.500 1-2 2-2 3.500v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9c0-1.500-.5-2.500-2-3.500M5.500 12h13M5.500 17h13',
  pouch: 'M6 3.500h12V7l1 2v12H5V9l1-2ZM6 7h12M12 11.500c-1.700 0-2.700 1.500-2.700 3.200s1 3.200 2.700 3.200 2.700-1.500 2.700-3.200-1-3.200-2.700-3.200M12.600 11.700c-1.400 2 .8 3.600-.8 6',
  bean: 'M18 6c3 3 2 7.500-1 10.500S9.500 20.500 6.500 17.500s-2-7.500 1-10.500S15 3 18 6ZM17.800 6.200c-.8 4-4 3.800-5.800 5.800s-1.600 5-5.400 5.600',
  shirt: 'M8.500 4 3 7l2 4 2.500-1v10.500h9V10l2.500 1 2-4-5.500-3a3.500 3.500 0 0 1-7 0Z',
  tumbler: 'M7 7.500h10l-1.200 13.500H8.200ZM6 4h12v3.500H6ZM7.500 12.500h9',
  tote: 'M5 9h14l1 12H4ZM8.500 12.500V7.500a3.500 3.500 0 0 1 7 0v5',
  cap: 'M4 15.500a7.500 7.500 0 0 1 14.800-1.500l.2 1.500ZM19 15.500c1.600.2 2.500 1 2.500 2.500H4v-2.500M11.500 8v7.500',
  sack: 'M9 4h6l-1 3c3 1.500 5 5 5 9.500a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4C5 12 7 8.500 10 7ZM9.500 7h5',
  crate: 'M3.500 8h17l-1.500 12H5ZM4 12h16M4.500 16h15M9 8l.5 12M15 8l-.5 12',
};
export type Good = keyof typeof goods;

export interface Words {
  /** What the till, the website, and the bundle show: the first is the best known. */
  menu: [Good, Good, Good, Good];
  total: string;
  addOn: { to: string; options: [name: string, price: string][] };
  bundle: { of: [Good, Good]; name: string; price: string };
  promo: { percent: string; when: string; who: string };
  /** `full`: how far the bar reaches, in percent; under 25 it warns. */
  stock: { title: string; rows: [name: string, left: string, full: number][] };
  /** Five bars, each with an icon or a letter. */
  report: { title: string; bars: (Good | Uppercase<string>)[] };
  site: string;
  qr: string;
  clock: string;
  roster: string;
  guest: { count: string; did: string; tag: string };
  /** What the business makes itself, and in what. */
  made: { in: 'bottle' | 'tray' | 'bag'; name: string; amount: string };
  buy: { name: string; left: string };
}

const common = { qr: 'Meja 4', clock: '07.56', roster: '24 shift, 8 orang', guest: { count: '30×', did: 'berkunjung', tag: 'VIP' } };

const words: Record<BusinessSlug, Partial<Words>> = {
  'coffee-shop': {
    menu: ['mug', 'glass', 'bread', 'cake'], total: 'Rp68.000',
    addOn: { to: 'Es kopi susu', options: [['Extra shot', 'Rp7.000'], ['Susu oat', 'Rp8.000'], ['Krim', 'Rp5.000']] },
    bundle: { of: ['mug', 'bread'], name: 'Paket pagi', price: 'Rp42.000' },
    promo: { percent: '15%', when: '07.00–10.00', who: 'Senin sampai Jumat' },
    stock: { title: 'Stok bahan', rows: [['Biji kopi', '4,2 kg', 70.500], ['Susu', '1,5 liter', 17.200], ['Gula aren', '2,6 liter', 54.900]] },
    report: { title: 'Menu terlaris', bars: ['mug', 'glass', 'bread', 'cake', 'donut'] },
    site: 'Kedai Anda',
    made: { in: 'bottle', name: 'Gula aren', amount: '2.000 ml, hari ini' },
    buy: { name: 'Susu segar', left: '2 hari lagi' },
  },
  bakery: {
    menu: ['bread', 'cake', 'donut', 'mug'], total: 'Rp72.000',
    addOn: { to: 'Kue ulang tahun', options: [['Lilin', 'Rp5.000'], ['Tulisan', 'Rp10.000'], ['Kartu ucapan', 'Rp8.000']] },
    bundle: { of: ['bread', 'mug'], name: 'Paket sarapan', price: 'Rp38.000' },
    promo: { percent: '30%', when: '19.00–21.00', who: 'Roti hari ini' },
    stock: { title: 'Stok bahan', rows: [['Tepung', '12 kg', 72], ['Mentega', '1,5 kg', 16], ['Telur', '90 butir', 58]] },
    report: { title: 'Roti terlaris', bars: ['cookie', 'bread', 'cake', 'donut', 'mug'] },
    site: 'Toko Roti', qr: 'Bawa pulang', clock: '04.57',
    made: { in: 'tray', name: 'Croissant', amount: '48 pcs, hari ini' },
    buy: { name: 'Tepung terigu', left: '3 hari lagi' },
  },
  'quick-service': {
    menu: ['burger', 'fries', 'glass', 'chicken'], total: 'Rp85.000',
    addOn: { to: 'Burger sapi', options: [['Keju', 'Rp5.000'], ['Telur', 'Rp6.000'], ['Daging', 'Rp15.000']] },
    bundle: { of: ['burger', 'fries'], name: 'Paket hemat', price: 'Rp45.000' },
    promo: { percent: '20%', when: '14.00–17.00', who: 'Senin sampai Jumat' },
    stock: { title: 'Stok bahan', rows: [['Roti burger', '60 pcs', 66], ['Kentang', '2 kg', 15], ['Daging', '8 kg', 52]] },
    report: { title: 'Menu terlaris', bars: ['chicken', 'burger', 'fries', 'glass', 'donut'] },
    site: 'Resto Anda', qr: 'Bawa pulang',
    buy: { name: 'Kentang beku', left: '2 hari lagi' },
  },
  restoran: {
    menu: ['bowl', 'fish', 'chicken', 'glass'], total: 'Rp96.000',
    addOn: { to: 'Nasi goreng', options: [['Telur', 'Rp5.000'], ['Kerupuk', 'Rp3.000'], ['Sate ayam', 'Rp12.000']] },
    bundle: { of: ['bowl', 'glass'], name: 'Paket siang', price: 'Rp38.000' },
    promo: { percent: '10%', when: '14.00–17.00', who: 'Senin sampai Jumat' },
    stock: { title: 'Stok bahan', rows: [['Beras', '25 kg', 74], ['Ayam', '2 kg', 14], ['Minyak', '9 liter', 50]] },
    report: { title: 'Menu terlaris', bars: ['fish', 'bowl', 'chicken', 'glass', 'cake'] },
    site: 'Resto Anda',
    made: { in: 'bottle', name: 'Bumbu dasar', amount: '4 kg, hari ini' },
    buy: { name: 'Ayam potong', left: '1 hari lagi' },
  },
  'fine-dining': {
    menu: ['cloche', 'wine', 'fish', 'cake'], total: 'Rp1.240.000',
    bundle: { of: ['cloche', 'wine'], name: 'Set menu', price: 'Rp450.000' },
    stock: { title: 'Stok bahan', rows: [['Daging wagyu', '3,4 kg', 62], ['Salmon', '0,8 kg', 15], ['Mentega', '2,2 kg', 48]] },
    report: { title: 'Menu terlaris', bars: ['fish', 'cloche', 'wine', 'bowl', 'cake'] },
    site: 'Resto Anda',
    guest: { count: '12×', did: 'berkunjung', tag: 'Alergi' },
    made: { in: 'bottle', name: 'Kaldu sapi', amount: '6 liter, hari ini' },
    buy: { name: 'Salmon', left: '1 hari lagi' },
  },
  'food-court': {
    menu: ['bowl', 'glass', 'chicken', 'fries'], total: 'Rp54.000',
    addOn: { to: 'Mie ayam', options: [['Pangsit', 'Rp5.000'], ['Bakso', 'Rp6.000'], ['Ceker', 'Rp4.000']] },
    bundle: { of: ['bowl', 'glass'], name: 'Paket siang', price: 'Rp32.000' },
    promo: { percent: '15%', when: '15.00–17.00', who: 'Senin sampai Jumat' },
    stock: { title: 'Stok bahan', rows: [['Mie', '8 kg', 68], ['Ayam', '1,5 kg', 14], ['Sawi', '3 kg', 46]] },
    report: { title: 'Menu terlaris', bars: ['chicken', 'bowl', 'glass', 'fries', 'mug'] },
    site: 'Kios Anda',
    buy: { name: 'Mie basah', left: '1 hari lagi' },
  },
  kios: {
    menu: ['glass', 'donut', 'bread', 'mug'], total: 'Rp36.000',
    addOn: { to: 'Es teh susu', options: [['Boba', 'Rp4.000'], ['Jeli', 'Rp3.000'], ['Keju', 'Rp5.000']] },
    bundle: { of: ['glass', 'donut'], name: 'Paket sore', price: 'Rp25.000' },
    promo: { percent: '10%', when: '15.00–18.00', who: 'Setiap hari' },
    stock: { title: 'Stok bahan', rows: [['Teh', '2 kg', 64], ['Gelas', '40 pcs', 13], ['Gula', '5 kg', 56]] },
    report: { title: 'Menu terlaris', bars: ['donut', 'glass', 'bread', 'mug', 'cookie'] },
    site: 'Booth Anda', qr: 'Bawa pulang', clock: '08.55',
    buy: { name: 'Susu segar', left: '2 hari lagi' },
  },
  'bar-lounge': {
    menu: ['martini', 'beer', 'wine', 'fries'], total: 'Rp285.000',
    addOn: { to: 'Gin tonic', options: [['Double shot', 'Rp45.000'], ['Air tonik', 'Rp15.000'], ['Daun mint', 'Rp5.000']] },
    bundle: { of: ['beer', 'fries'], name: 'Paket malam', price: 'Rp95.000' },
    promo: { percent: '20%', when: '17.00–19.00', who: 'Senin sampai Kamis' },
    stock: { title: 'Stok bar', rows: [['Gin', '9 botol', 70], ['Air tonik', '6 kaleng', 12], ['Lemon', '2 kg', 48]] },
    report: { title: 'Minuman terlaris', bars: ['beer', 'martini', 'wine', 'glass', 'fries'] },
    site: 'Bar Anda', qr: 'Meja 9', clock: '16.56',
    made: { in: 'bottle', name: 'Sirup mint', amount: '2.000 ml, hari ini' },
    buy: { name: 'Air tonik', left: '2 hari lagi' },
  },
  'oleh-oleh': {
    menu: ['box', 'jar', 'pouch', 'bottle'], total: 'Rp165.000',
    bundle: { of: ['box', 'jar'], name: 'Paket oleh-oleh', price: 'Rp95.000' },
    promo: { percent: '10%', when: 'Min. Rp300.000', who: 'Semua barang' },
    stock: { title: 'Stok barang', rows: [['Bakpia', '120 kotak', 72], ['Keripik', '14 bungkus', 12], ['Sambal', '65 botol', 54]] },
    report: { title: 'Barang terlaris', bars: ['jar', 'box', 'pouch', 'bottle', 'cookie'] },
    site: 'Toko Anda', qr: 'Bawa pulang',
    guest: { count: '8×', did: 'berbelanja', tag: 'VIP' },
    made: { in: 'tray', name: 'Bakpia', amount: '200 pcs, hari ini' },
    buy: { name: 'Keripik singkong', left: '2 hari lagi' },
  },
  roastery: {
    menu: ['pouch', 'bean', 'mug', 'glass'], total: 'Rp240.000',
    bundle: { of: ['pouch', 'mug'], name: 'Paket cicip', price: 'Rp120.000' },
    promo: { percent: '10%', when: 'Biji 1 kg', who: 'Pelanggan tertentu' },
    stock: { title: 'Stok biji', rows: [['Gayo', '48 kg', 76], ['Toraja', '6 kg', 14], ['Kemasan 250 g', '180 pcs', 55]] },
    report: { title: 'Biji terlaris', bars: ['bean', 'pouch', 'mug', 'glass', 'tumbler'] },
    site: 'Brand Anda', qr: 'Bawa pulang',
    guest: { count: '14×', did: 'membeli biji', tag: 'Kafe' },
    made: { in: 'bag', name: 'Gayo', amount: '20 kg, hari ini' },
    buy: { name: 'Green bean Gayo', left: '5 hari lagi' },
  },
  merchandise: {
    menu: ['shirt', 'tumbler', 'tote', 'cap'], total: 'Rp245.000',
    addOn: { to: 'Kaos hitam', options: [['Kotak kado', 'Rp10.000'], ['Kartu ucapan', 'Rp5.000'], ['Tas kain', 'Rp15.000']] },
    bundle: { of: ['shirt', 'tote'], name: 'Paket koleksi', price: 'Rp185.000' },
    promo: { percent: '20%', when: 'Kode KAOS20', who: 'Semua kaos' },
    stock: { title: 'Kaos hitam', rows: [['Ukuran S', '24 pcs', 74], ['Ukuran M', '18 pcs', 56], ['Ukuran L', '3 pcs', 11]] },
    report: { title: 'Barang terlaris', bars: ['tote', 'shirt', 'tumbler', 'cap', 'mug'] },
    site: 'Brand Anda', qr: 'Bawa pulang', clock: '09.52',
    guest: { count: '6×', did: 'berbelanja', tag: 'VIP' },
    buy: { name: 'Kaos ukuran L', left: '2 hari lagi' },
  },
  'jaringan-cabang': {
    menu: ['bowl', 'glass', 'bread', 'mug'], total: 'Rp78.000',
    addOn: { to: 'Nasi ayam', options: [['Telur', 'Rp5.000'], ['Sambal', 'Rp3.000'], ['Kerupuk', 'Rp3.000']] },
    bundle: { of: ['bowl', 'glass'], name: 'Paket siang', price: 'Rp38.000' },
    promo: { percent: '15%', when: '11.00–14.00', who: 'Hanya di 3 outlet' },
    stock: { title: 'Stok ayam', rows: [['Outlet A', '12 kg', 72], ['Outlet B', '2 kg', 13], ['Outlet C', '9 kg', 56]] },
    report: { title: 'Penjualan per outlet', bars: ['A', 'B', 'C', 'D', 'E'] },
    site: 'Brand Anda', roster: '96 shift, 4 outlet',
    made: { in: 'bottle', name: 'Sambal', amount: '5 kg, hari ini' },
    buy: { name: 'Beras', left: '3 hari lagi' },
  },
  'gudang-pusat': {
    menu: ['bowl', 'glass', 'bread', 'mug'], total: 'Rp78.000',
    addOn: { to: 'Nasi ayam', options: [['Telur', 'Rp5.000'], ['Sambal', 'Rp3.000'], ['Kerupuk', 'Rp3.000']] },
    promo: { percent: '15%', when: '11.00–14.00', who: 'Di cabang Anda' },
    stock: { title: 'Stok gudang', rows: [['Beras', '400 kg', 76], ['Minyak', '36 liter', 15], ['Gelas', '5.000 pcs', 58]] },
    report: { title: 'Nilai stok', bars: ['box', 'sack', 'bottle', 'crate', 'jar'] },
    site: 'Brand Anda', clock: '06.54', roster: '30 shift, 10 orang',
    made: { in: 'bottle', name: 'Saus tomat', amount: '20 liter, hari ini' },
    buy: { name: 'Minyak goreng', left: '4 hari lagi' },
  },
};

/** The words of one type; asking for one it does not have is a mistake in the list above. */
export const wordsFor = (type: BusinessSlug) => <K extends keyof Words>(key: K): Words[K] => {
  const found = ({ ...common, ...words[type] } as Partial<Words>)[key];
  if (!found) throw new Error(`src/art.ts has no "${key}" for ${type}`);
  return found;
};
