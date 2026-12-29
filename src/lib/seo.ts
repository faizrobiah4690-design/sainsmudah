export const SITE_URL = 'https://sainsmudah.pages.dev';
export const SITE_NAME = 'SainsMudah';
export interface RouteSeo { path: string; title: string; description: string; }
export const FAQ_ITEMS = [
  {
    "q": "Adakah SainsMudah benar-benar 100% percuma?",
    "a": "Ya. Tiada yuran langganan, tiada iklan mengganggu, dan tiada akaun diperlukan. Semua nota, makmal maya, permainan dan simulator UASA boleh digunakan terus."
  },
  {
    "q": "SainsMudah untuk tingkatan berapa?",
    "a": "SainsMudah ialah aplikasi Sains KSSM untuk Tingkatan 1, 2 dan 3, dengan 32 bab, makmal maya, permainan, diagnostik dan latihan format UASA."
  },
  {
    "q": "Pelajar lemah patut mula di mana?",
    "a": "Pilih tingkatan sendiri dahulu, buat diagnostik, kemudian belajar bab yang lemah pada tahap asas dengan nota, visual, makmal dan kuiz berperingkat sebelum cuba simulasi UASA penuh."
  },
  {
    "q": "Di manakah data kemajuan anak saya disimpan?",
    "a": "Semua data disimpan secara tempatan dalam storan pelayar (localStorage) pada peranti ini sahaja. Tiada pelayan pusat yang mengumpul nama atau rekod anak anda."
  },
  {
    "q": "Adakah markah Bahagian B/C dan anggaran PBD ini rasmi?",
    "a": "Tidak. Semakan jawapan berstruktur menggunakan padanan kata kunci automatik sebagai anggaran latihan sahaja. Tahap Penguasaan PBD (TP1 hingga TP6) rasmi tetap ditentukan oleh guru sekolah."
  },
  {
    "q": "Adakah mod dwibahasa DLP menukar keseluruhan aplikasi ke Bahasa Inggeris?",
    "a": "Tidak. Antara muka kekal dalam Bahasa Melayu supaya mudah difahami pelajar. Toggle DLP: BM+EN hanya memaparkan istilah dan soalan rujukan Bahasa Inggeris secara berdampingan."
  }
] as const;
export const ROUTE_SEO: RouteSeo[] = [
  {
    "path": "/",
    "title": "SainsMudah: Sains KSSM Tingkatan 1, 2 & 3 Percuma",
    "description": "Aplikasi Sains KSSM percuma untuk Tingkatan 1–3: 32 bab, 128 video BM dan 128 video EN, 16 makmal maya, 7 permainan (77 tahap), diagnostik dan latihan UASA. Tanpa akaun."
  },
  {
    "path": "/kurikulum",
    "title": "Kurikulum Sains KSSM Tingkatan 1–3 | SainsMudah",
    "description": "32 bab Sains KSSM Tingkatan 1, 2 dan 3 dengan nota bergambar, video BM dan EN, kuiz berperingkat dan laluan belajar untuk pelajar lemah."
  },
  {
    "path": "/misi-penyelamat",
    "title": "Misi Penyelamat 3 Minit & Foundation Lab Sains | SainsMudah",
    "description": "Misi game 3 minit untuk pelajar lemah Sains KSSM: istilah bergambar, pemboleh ubah KPS, baca graf, unit dan bina ayat jawapan. Tiada pemasa, petunjuk dan cubaan kedua."
  },
  {
    "path": "/diagnostik",
    "title": "Diagnostik Sains KSSM | SainsMudah",
    "description": "Kesan bab Sains KSSM yang lemah mengikut tingkatan, kemudian mula pada tahap asas sebelum naik ke soalan KBAT dan UASA."
  },
  {
    "path": "/makmal",
    "title": "16 Makmal Maya Sains KSSM | SainsMudah",
    "description": "16 makmal maya interaktif Sains KSSM dalam pelayar untuk faham konsep melalui simulasi, pemerhatian dan pemboleh ubah."
  },
  {
    "path": "/permainan",
    "title": "Permainan Sains KSSM | SainsMudah",
    "description": "7 permainan sains dengan 77 tahap untuk latihan Sains KSSM Tingkatan 1–3 secara menyeronokkan, selepas belajar konsep asas."
  },
  {
    "path": "/video",
    "title": "Video Sains KSSM BM & EN | SainsMudah",
    "description": "Perpustakaan video Sains KSSM: 128 video Bahasa Melayu dan 128 video Bahasa Inggeris mengikut bab Tingkatan 1–3."
  },
  {
    "path": "/uasa",
    "title": "Latihan & Simulator UASA Sains | SainsMudah",
    "description": "Latihan format UASA Sains KSSM Bahagian A, B dan C dengan penerangan. Anggaran latihan sahaja, bukan markah rasmi KPM."
  },
  {
    "path": "/cabaran",
    "title": "Cabaran Sains KSSM | SainsMudah",
    "description": "Cabaran kuiz Sains KSSM untuk uji kefahaman dan ingatan selepas belajar, dengan tahap yang sesuai untuk pelajar."
  },
  {
    "path": "/alatan",
    "title": "Alatan Sains KSSM: Formula, KPS & Kad Imbas | SainsMudah",
    "description": "Kalkulator formula, jurulatih pemboleh ubah KPS (PM, PB, PD) dan kad imbas mnemonik untuk Sains KSSM Tingkatan 1–3."
  },
  {
    "path": "/info",
    "title": "Panduan Ibu Bapa & Soalan Lazim | SainsMudah",
    "description": "Panduan ibu bapa SainsMudah: percuma tanpa akaun, data kemajuan disimpan dalam peranti, profil adik-beradik dan had anggaran PBD/UASA."
  },
  {
    "path": "/bab/f1-1",
    "title": "Pengenalan kepada Penyiasatan Saintifik — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Pengenalan kepada Penyiasatan Saintifik Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-2",
    "title": "Sel sebagai Unit Asas Hidupan — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Sel sebagai Unit Asas Hidupan Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-3",
    "title": "Koordinasi dan Gerak Balas — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Koordinasi dan Gerak Balas Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-4",
    "title": "Pembiakan — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Pembiakan Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-5",
    "title": "Jirim — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Jirim Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-6",
    "title": "Jadual Berkala — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Jadual Berkala Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-7",
    "title": "Udara — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Udara Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-8",
    "title": "Cahaya dan Optik — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Cahaya dan Optik Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f1-9",
    "title": "Bumi — Sains Tingkatan 1 KSSM | SainsMudah",
    "description": "Belajar bab Bumi Sains KSSM Tingkatan 1 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-1",
    "title": "Biodiversiti — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Biodiversiti Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-2",
    "title": "Ekosistem — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Ekosistem Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-3",
    "title": "Nutrisi — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Nutrisi Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-4",
    "title": "Kesihatan Manusia — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Kesihatan Manusia Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-5",
    "title": "Air dan Larutan — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Air dan Larutan Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-6",
    "title": "Asid dan Alkali — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Asid dan Alkali Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-7",
    "title": "Keelektrikan dan Kemagnetan — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Keelektrikan dan Kemagnetan Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-8",
    "title": "Daya dan Gerakan — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Daya dan Gerakan Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-9",
    "title": "Haba — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Haba Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-10",
    "title": "Gelombang Bunyi — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Gelombang Bunyi Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-11",
    "title": "Bintang dan Galaksi dalam Alam Semesta — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Bintang dan Galaksi dalam Alam Semesta Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-12",
    "title": "Sistem Suria — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Sistem Suria Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f2-13",
    "title": "Meteoroid, Asteroid, Komet — Sains Tingkatan 2 KSSM | SainsMudah",
    "description": "Belajar bab Meteoroid, Asteroid, Komet Sains KSSM Tingkatan 2 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-1",
    "title": "Rangsangan dan Gerak Balas — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Rangsangan dan Gerak Balas Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-2",
    "title": "Respirasi — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Respirasi Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-3",
    "title": "Pengangkutan — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Pengangkutan Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-4",
    "title": "Kereaktifan Logam — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Kereaktifan Logam Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-5",
    "title": "Termokimia — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Termokimia Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-6",
    "title": "Elektrik dan Kemagnetan — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Elektrik dan Kemagnetan Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-7",
    "title": "Tenaga dan Kuasa — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Tenaga dan Kuasa Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-8",
    "title": "Keradioaktifan — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Keradioaktifan Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-9",
    "title": "Cuaca Angkasa Lepas — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Cuaca Angkasa Lepas Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  },
  {
    "path": "/bab/f3-10",
    "title": "Penerokaan Angkasa Lepas — Sains Tingkatan 3 KSSM | SainsMudah",
    "description": "Belajar bab Penerokaan Angkasa Lepas Sains KSSM Tingkatan 3 dengan nota bergambar, video BM dan EN, visual konsep dan kuiz berperingkat percuma."
  }
];
const NOINDEX = new Set(['/kemajuan', '/kedai']);
export function seoForPath(pathname: string): RouteSeo & { canonical: string; indexable: boolean } {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const found = ROUTE_SEO.find((r) => r.path === clean) ?? ROUTE_SEO[0];
  return { ...found, canonical: SITE_URL + (found.path === '/' ? '/' : found.path), indexable: !NOINDEX.has(clean) };
}
export function buildJsonLd(pathname: string) {
  const seo = seoForPath(pathname);
  const graph: Record<string, unknown>[] = [
    { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL + '/', name: SITE_NAME, inLanguage: 'ms-MY', description: ROUTE_SEO[0].description },
    { '@type': 'WebApplication', '@id': SITE_URL + '/#app', name: SITE_NAME, url: SITE_URL + '/', applicationCategory: 'EducationalApplication', operatingSystem: 'Web', inLanguage: ['ms-MY', 'en'], isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'MYR' }, audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Pelajar Sains KSSM Tingkatan 1, 2 dan 3' }, description: ROUTE_SEO[0].description },
    { '@type': 'WebPage', '@id': seo.canonical + '#webpage', url: seo.canonical, name: seo.title, description: seo.description, inLanguage: 'ms-MY', isPartOf: { '@id': SITE_URL + '/#website' } },
  ];
  if (seo.path === '/' || seo.path === '/info') {
    graph.push({ '@type': 'FAQPage', '@id': seo.canonical + '#faq', mainEntity: FAQ_ITEMS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) { el = document.createElement('meta'); const m = selector.match(/\[(\w+)="([^"]+)"\]/); if (m) el.setAttribute(m[1], m[2]); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}
export function applySeo(pathname: string) {
  const seo = seoForPath(pathname);
  document.title = seo.title;
  document.documentElement.lang = 'ms';
  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[name="robots"]', 'content', seo.indexable ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,follow');
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[property="og:url"]', 'content', seo.canonical);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = seo.canonical;
  let script = document.getElementById('sainsmudah-jsonld') as HTMLScriptElement | null;
  if (!script) { script = document.createElement('script'); script.id = 'sainsmudah-jsonld'; script.type = 'application/ld+json'; document.head.appendChild(script); }
  script.textContent = JSON.stringify(buildJsonLd(pathname));
}
