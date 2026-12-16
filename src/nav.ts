// What the header's menus list. Rendered by MegaMenu.astro (desktop sheets), NavItem.astro (every entry) and the
// phone drawer in Layout.astro.
import type { ImageMetadata } from 'astro';
import { businesses, businessHref, type BusinessSlug } from './business';
import { icons, photos, suiteHeroes, suitePhotos, suites } from './features';
import { wa } from './site';

/** One entry: icon, name, one line. Without `href` it shows as "Segera" and cannot be clicked. */
export interface NavEntry {
  name: string;
  icon: string;
  short: string;
  href?: string;
}

/** A link with the sentence that introduces it, at the foot of a menu column. */
export interface NavFoot {
  note: string;
  label: string;
  href: string;
}

/** One tab of a mega menu and the panel it opens. */
export interface NavGroup {
  slug: string;
  name: string;
  short: string;
  entries: NavEntry[];
  foot: NavFoot;
  photo: { src: ImageMetadata; position: string };
}

const suitePhoto = (slug: string): NavGroup['photo'] => {
  const scene = suites.find((s) => s.slug === slug)?.features.find((f) => f.slug === suiteHeroes[slug])?.scene;
  // Crop on the device in the photo, not on the middle of the room.
  return scene
    ? { src: scene.src, position: `${scene.screen.left + scene.screen.width / 2}% 50%` }
    : suitePhotos[slug];
};

export const featureGroups: NavGroup[] = suites.map((s) => ({
  slug: s.slug,
  name: s.name,
  short: s.short,
  entries: s.features.map((f) => ({ name: f.name, icon: f.icon, short: f.short, href: `/fitur/${s.slug}#${f.slug}` })),
  foot: { note: s.tagline, label: `Lihat ${s.name}`, href: `/fitur/${s.slug}` },
  photo: suitePhoto(s.slug),
}));

export const featureFoot: NavFoot = {
  note: 'Semua fitur ada di setiap akun.',
  label: 'Lihat harganya',
  href: '/harga',
};

const askType: NavFoot = {
  note: 'Usaha Anda tidak persis seperti ini?',
  label: 'Ceritakan lewat WhatsApp',
  href: wa('Halo Qash, saya ingin tahu profil yang pas untuk usaha saya.'),
};

// Name, icon, and page of a type come from business.ts.
const type = (slug: BusinessSlug, short: string): NavEntry => ({ name: businesses[slug].name, icon: businesses[slug].icon, short, href: businessHref(slug) });

export const businessGroups: NavGroup[] = [
  {
    slug: 'fnb',
    name: 'F&B',
    short: 'Dari kios satu counter sampai restoran dengan reservasi.',
    entries: [
      type('coffee-shop', 'Pesan di counter atau dari QR meja.'),
      type('bakery', 'Produksi harian dan stok bahannya.'),
      type('quick-service', 'Pesan di kasir, ambil saat siap.'),
      type('restoran', 'Pelayan, denah meja, dan dapur.'),
      type('fine-dining', 'Reservasi dan open bill di meja.'),
      type('food-court', 'Antrean cepat, nomor di struk.'),
      type('kios', 'Satu counter, kasir yang ringkas.'),
      type('bar-lounge', 'Buka sampai lewat tengah malam.'),
    ],
    foot: askType,
    photo: photos.coffeeHandover,
  },
  {
    slug: 'ritel',
    name: 'Ritel',
    short: 'Barang jadi di kasir yang sama dengan menu.',
    entries: [
      type('oleh-oleh', 'Stok per unit, bawa pulang tanpa dapur.'),
      type('roastery', 'Biji kopi dijual di samping minuman.'),
      type('merchandise', 'Kategori sendiri di layar kasir.'),
    ],
    foot: askType,
    photo: photos.book,
  },
  {
    slug: 'multi-outlet',
    name: 'Multi-outlet',
    short: 'Profil, denah, dan stok berbeda di tiap cabang.',
    entries: [
      type('jaringan-cabang', 'Semua outlet dalam satu dashboard.'),
      type('gudang-pusat', 'Kirim stok ke cabang lewat transfer.'),
    ],
    foot: askType,
    photo: photos.driveThru,
  },
];

export const businessFoot: NavFoot = {
  note: 'Profil bisa beda tiap outlet.',
  label: 'Semua jenis usaha',
  href: '/jenis-usaha',
};

// The small dropdown. Blog and Perbandingan are a mockup: give them an href once the pages exist.
export const guides: NavEntry[] = [
  { name: 'Blog', icon: icons.article, short: 'Cerita dan panduan usaha F&B.' },
  { name: 'Perbandingan', icon: icons.compare, short: 'Qash dibandingkan aplikasi kasir lain.' },
  { name: 'FAQ', icon: icons.help, short: 'Jawaban untuk yang sering ditanyakan.', href: '/#faq' },
];
