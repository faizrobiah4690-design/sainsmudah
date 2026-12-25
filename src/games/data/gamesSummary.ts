import type { GameId } from '../../types/science';

export interface GameSummaryItem {
  id: GameId;
  title: string;
  genre: string;
  tagline: string;
}

export const GAMES_SUMMARY: readonly GameSummaryItem[] = [
  {
    id: 'super-mario-sains',
    title: 'Kembara Saintis: Lompat KSSM',
    genre: 'Platformer 2D',
    tagline: 'Lompat, kumpul syiling, pijak Pepijat Asid & Kumbang Virus serta buka pintu kuiz Sains KSSM dari Tingkatan 1 hingga 3!',
  },
  {
    id: 'celestial-blaster',
    title: 'Galaksi Kosmik',
    genre: 'Space Shooter + Bos',
    tagline: 'Pertahankan armadamu! Tembak asteroid mitos, kumpul sasaran klasifikasi & kalahkan Bos Galaksi.',
  },
  {
    id: 'imun-kubu',
    title: 'Kubu Imun',
    genre: 'Tower Defense Biologi',
    tagline: 'Bina menara antibodi, fagosit & vaksin di sepanjang salur darah untuk memusnahkan gelombang patogen!',
  },
  {
    id: 'prisma-lazer',
    title: 'Prisma Kuantum',
    genre: 'Teka-Teki Laser & Litar',
    tagline: 'Putar cermin, prisma & komponen litar untuk memancarkan laser terus ke pengesan tenaga!',
  },
  {
    id: 'alkimia-reaksi',
    title: 'Makmal Alkimia',
    genre: 'Arked Reaksi Kimia',
    tagline: 'Gerakkan bikar untuk menangkap ion, bahan pH & tindak balas tepat sambil mengelak bahan berbahaya!',
  },
  {
    id: 'cyber-tuas',
    title: 'Pelari Kuantum',
    genre: 'Pelari Anti-Graviti Fizik',
    tagline: 'Terbalikkan graviti antara siling & lantai untuk melepasi halangan fizik dengan momentum tinggi!',
  },
  {
    id: 'orbit-slingshot',
    title: 'Pengembara Orbit',
    genre: 'Lastik Graviti Angkasa',
    tagline: 'Tarik & lastik prob angkasa merentas medan graviti planet untuk mencapai stesen orbit!',
  },
];

export const GAMES_COUNT = GAMES_SUMMARY.length;
