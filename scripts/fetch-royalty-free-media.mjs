import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const UA = 'SainsMudahEdu/1.0 (https://sainsmudah.edu.my)';
const ALLOWED_LICENSE_RE = /public domain|pd|cc0|cc[- ]?by(-sa)?/i;
const BANNED_LICENSE_RE = /\b(nc|nd|non-free|fair use|copyrighted)\b/i;

const CHAPTER_WIKI_TOPICS = [
  { id: 'f1-1', wikiTitles: ['Graduated cylinder', 'Density'], fallbackQuery: 'measuring cylinder laboratory' },
  { id: 'f1-2', wikiTitles: ['Plant cell', 'Chloroplast'], fallbackQuery: 'Bryum capillare leaf cells' },
  { id: 'f1-3', wikiTitles: ['Stoma', 'Homeostasis'], fallbackQuery: 'stomata' },
  { id: 'f1-4', wikiTitles: ['Hibiscus rosa-sinensis', 'Pollination'], fallbackQuery: 'Hibiscus stamen pistil' },
  { id: 'f1-5', wikiTitles: ['State of matter', 'Melting'], fallbackQuery: 'ice water steam' },
  { id: 'f1-6', wikiTitles: ['Copper(II) sulfate', 'Periodic table'], fallbackQuery: 'copper sulfate crystal' },
  { id: 'f1-7', wikiTitles: ['Candle', 'Combustion'], fallbackQuery: 'candle flame' },
  { id: 'f1-8', wikiTitles: ['Prism', 'Dispersion (optics)'], fallbackQuery: 'prism rainbow light' },
  { id: 'f1-9', wikiTitles: ['Earth', 'Structure of Earth'], fallbackQuery: 'Earth Eastern Hemisphere' },
  { id: 'f2-1', wikiTitles: ['Coral reef', 'Biodiversity'], fallbackQuery: 'coral reef fish' },
  { id: 'f2-2', wikiTitles: ['Mangrove', 'Ecosystem'], fallbackQuery: 'mangrove forest' },
  { id: 'f2-3', wikiTitles: ['Healthy diet', 'Human nutrition'], fallbackQuery: 'healthy food fruits vegetables' },
  { id: 'f2-4', wikiTitles: ['White blood cell', 'Aedes aegypti'], fallbackQuery: 'blood cells SEM' },
  { id: 'f2-5', wikiTitles: ['Sand filter', 'Water purification'], fallbackQuery: 'water filtration' },
  { id: 'f2-6', wikiTitles: ['Litmus', 'PH indicator'], fallbackQuery: 'pH indicator cabbage' },
  { id: 'f2-7', wikiTitles: ['Electromagnet', 'Electrical network'], fallbackQuery: 'Electromagnet-with-9V-battery' },
  { id: 'f2-8', wikiTitles: ['Lever', 'Pulley'], fallbackQuery: 'pulley physics' },
  { id: 'f2-9', wikiTitles: ['Thermography', 'Heat transfer'], fallbackQuery: 'infrared thermal cup' },
  { id: 'f2-10', wikiTitles: ['Tuning fork', 'Sound wave'], fallbackQuery: 'tuning fork' },
  { id: 'f2-11', wikiTitles: ['Andromeda Galaxy', 'Spiral galaxy'], fallbackQuery: 'Andromeda Galaxy' },
  { id: 'f2-12', wikiTitles: ['Solar System', 'Saturn'], fallbackQuery: 'Moons of solar system' },
  { id: 'f2-13', wikiTitles: ['Comet', '4 Vesta'], fallbackQuery: 'Vesta nasa' },
  { id: 'f3-1', wikiTitles: ['Human eye', 'Venus flytrap'], fallbackQuery: 'Iris of the Human Eye' },
  { id: 'f3-2', wikiTitles: ['Pulmonary alveolus', 'Human lung'], fallbackQuery: 'Alveolus' },
  { id: 'f3-3', wikiTitles: ['Red blood cell', 'Heart'], fallbackQuery: 'Red blood cells' },
  { id: 'f3-4', wikiTitles: ['Magnesium', 'Blast furnace'], fallbackQuery: 'magnesium ribbon burning' },
  { id: 'f3-5', wikiTitles: ['Thermite', 'Exothermic reaction'], fallbackQuery: 'ThermiteReaction' },
  { id: 'f3-6', wikiTitles: ['Transformer', 'Electrical substation'], fallbackQuery: 'electrical transformer substation' },
  { id: 'f3-7', wikiTitles: ['Wind turbine', 'Roller coaster'], fallbackQuery: 'wind turbine roller coaster' },
  { id: 'f3-8', wikiTitles: ['Cloud chamber', 'Ionizing radiation'], fallbackQuery: 'Cloud chamber bionerd' },
  { id: 'f3-9', wikiTitles: ['Solar flare', 'Aurora'], fallbackQuery: 'solar flare SDO' },
  { id: 'f3-10', wikiTitles: ['International Space Station', 'Artemis 1'], fallbackQuery: 'ISS March 2009' },
];

const NASA_VIDEO_QUERIES = [
  { id: 'f1-5', queries: ['water sphere microgravity', 'ice water ISS'], title: 'Titisan Air dalam Mikrograviti (Jirim Cecair)', titleEn: 'Water Sphere in Microgravity' },
  { id: 'f1-7', queries: ['candle flame microgravity', 'fire microgravity ISS'], title: 'Pembakaran Api dalam Mikrograviti (Oksigen & Haba)', titleEn: 'Candle Flame Combustion in Microgravity' },
  { id: 'f1-8', queries: ['rainbow optics prism', 'prism light spectrum'], title: 'Spektrum & Pembiasan Cahaya', titleEn: 'Light Spectrum and Optics' },
  { id: 'f1-9', queries: ['Earth rotation ISS', 'Blue Marble Earth spin'], title: 'Putaran Bumi & Atmosfera dari Angkasa', titleEn: 'Earth Rotation from Space' },
  { id: 'f2-1', queries: ['coral reef ocean earth', 'ocean coral'], title: 'Biodiversiti Laut & Terumbu Karang dari Satelit', titleEn: 'Coral Reef Biodiversity from Space' },
  { id: 'f2-7', queries: ['lightning ISS', 'thunderstorm earth space'], title: 'Kilat & Nyahcas Elektrik di Atmosfera Bumi', titleEn: 'Lightning Electrical Discharge from Space' },
  { id: 'f2-8', queries: ['Newton laws microgravity ISS', 'physics microgravity ISS'], title: 'Daya dan Gerakan dalam Mikrograviti', titleEn: 'Force and Motion in Microgravity' },
  { id: 'f2-9', queries: ['infrared thermal earth NASA', 'heat infrared camera NASA'], title: 'Pengesanan Haba & Sinaran Inframerah', titleEn: 'Thermal Infrared Radiation' },
  { id: 'f2-11', queries: ['Hubble spiral galaxy', 'Andromeda galaxy zoom'], title: 'Perjalanan Merentas Galaksi Berpilin', titleEn: 'Flight Through a Spiral Galaxy' },
  { id: 'f2-12', queries: ['Saturn Cassini', 'Solar System planets'], title: 'Planet Zuhal & Gelangnya dalam Sistem Suria', titleEn: 'Saturn and Its Rings in Orbit' },
  { id: 'f2-13', queries: ['asteroid Bennu', 'comet tail NASA'], title: 'Putaran Asteroid di Sistem Suria', titleEn: 'Asteroid Rotation in the Solar System' },
  { id: 'f3-2', queries: ['astronaut exercise ISS', 'oxygen breathing spacewalk'], title: 'Respirasi & Senaman Angkasawan di Stesen Angkasa', titleEn: 'Astronaut Respiration and Exercise in Space' },
  { id: 'f3-7', queries: ['solar array ISS energy', 'kinetic energy launch'], title: 'Penukaran Tenaga Suria & Kinetik di Angkasa', titleEn: 'Solar and Kinetic Energy Conversion' },
  { id: 'f3-9', queries: ['Solar Flare SDO', 'aurora borealis ISS'], title: 'Nyala Suria & Cuaca Angkasa Lepas', titleEn: 'Solar Flare and Space Weather' },
  { id: 'f3-10', queries: ['Artemis launch', 'Space Shuttle launch'], title: 'Pelancaran Roket Penerokaan Angkasa Lepas', titleEn: 'Rocket Launch for Space Exploration' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function stripHtml(text = '') {
  return String(text).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function isCleanLicense(license) {
  if (!license) return false;
  return ALLOWED_LICENSE_RE.test(license) && !BANNED_LICENSE_RE.test(license);
}

async function checkUrlAlive(url) {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      headers: { 'User-Agent': UA },
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    return res.ok || res.status === 206;
  } catch {
    return false;
  }
}

async function getCommonsImageByFilename(fileTitle) {
  const normalized = fileTitle.startsWith('File:') ? fileTitle : `File:${fileTitle}`;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    normalized,
  )}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=800&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  const data = await res.json();
  const page = Object.values(data?.query?.pages ?? {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return null;
  const mime = info.mime || '';
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'].includes(mime)) return null;
  const license = stripHtml(info.extmetadata?.LicenseShortName?.value || '');
  if (!isCleanLicense(license)) return null;
  const thumb = info.thumburl || info.url;
  if (!thumb || !thumb.startsWith('https://')) return null;
  const alive = await checkUrlAlive(thumb);
  if (!alive) return null;
  const rawArtist = stripHtml(info.extmetadata?.Artist?.value || 'Wikimedia Commons');
  const credit = rawArtist.slice(0, 72) || 'Wikimedia Commons';
  return {
    imageUrl: thumb,
    imageCredit: credit,
    imageLicense: license,
    imageSourceUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(normalized.replace(/ /g, '_'))}`,
    title: normalized,
  };
}

async function searchPhotoViaWikipedia(wikiTitles, fallbackQuery) {
  for (const title of wikiTitles) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      title,
    )}&prop=pageimages&piprop=name|thumbnail&pithumbsize=800&redirects=1&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
    if (res.ok) {
      const data = await res.json();
      const page = Object.values(data?.query?.pages ?? {})[0];
      const pageImage = page?.pageimage;
      if (pageImage) {
        const meta = await getCommonsImageByFilename(pageImage);
        if (meta) return meta;
      }
    }
    await sleep(150);
  }

  // Fallback to Commons search
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    fallbackQuery,
  )}&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=800&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data?.query?.pages ?? {});
  for (const page of pages) {
    const info = page?.imageinfo?.[0];
    if (!info) continue;
    const mime = info.mime || '';
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'].includes(mime)) continue;
    const license = stripHtml(info.extmetadata?.LicenseShortName?.value || '');
    if (!isCleanLicense(license)) continue;
    const thumb = info.thumburl || info.url;
    if (!thumb || !thumb.startsWith('https://')) continue;
    const alive = await checkUrlAlive(thumb);
    if (!alive) continue;
    const rawArtist = stripHtml(info.extmetadata?.Artist?.value || 'Wikimedia Commons');
    const credit = rawArtist.slice(0, 72) || 'Wikimedia Commons';
    return {
      imageUrl: thumb,
      imageCredit: credit,
      imageLicense: license,
      imageSourceUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent((page.title || '').replace(/ /g, '_'))}`,
      title: page.title,
    };
  }
  return null;
}

async function searchNasaVideo(queries) {
  for (const query of queries) {
    const searchUrl = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=video&page_size=6`;
    const res = await fetch(searchUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) continue;
    const data = await res.json();
    const items = data?.collection?.items ?? [];
    for (const item of items) {
      const nasaId = item?.data?.[0]?.nasa_id;
      if (!nasaId) continue;
      const assetRes = await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(nasaId)}`, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(10000),
      });
      if (!assetRes.ok) continue;
      const assetData = await assetRes.json();
      const hrefs = (assetData?.collection?.items ?? []).map((x) => x.href).filter(Boolean);
      const rawMp4 =
        hrefs.find((h) => /~mobile\.mp4$/i.test(h)) ||
        hrefs.find((h) => /~small\.mp4$/i.test(h)) ||
        hrefs.find((h) => /~medium\.mp4$/i.test(h)) ||
        hrefs.find((h) => /\.mp4$/i.test(h));
      if (!rawMp4) continue;
      const videoUrl = rawMp4.replace(/^http:\/\//i, 'https://');
      const rawPoster = item?.links?.find((l) => l.rel === 'preview')?.href || '';
      const posterUrl = rawPoster.replace(/^http:\/\//i, 'https://');
      const alive = await checkUrlAlive(videoUrl);
      if (!alive) continue;
      return {
        videoUrl,
        posterUrl,
        credit: 'NASA (Domain Awam)',
        license: 'Public Domain (NASA)',
        sourceUrl: `https://images.nasa.gov/details/${encodeURIComponent(nasaId)}`,
      };
    }
  }
  return null;
}

async function main() {
  const photos = {};
  for (const item of CHAPTER_WIKI_TOPICS) {
    const found = await searchPhotoViaWikipedia(item.wikiTitles, item.fallbackQuery);
    photos[item.id] = found;
    console.log(`[PHOTO] ${item.id}: ${found ? `${found.title} (${found.imageLicense})` : 'MISSING'}`);
    await sleep(150);
  }

  const brolls = {};
  for (const item of NASA_VIDEO_QUERIES) {
    const found = await searchNasaVideo(item.queries);
    if (found) {
      brolls[item.id] = { ...found, title: item.title, titleEn: item.titleEn };
    }
    console.log(`[NASA B-ROLL] ${item.id}: ${found ? found.videoUrl : 'MISSING'}`);
  }

  const outPath = path.join(process.cwd(), 'scripts', 'media-manifest.json');
  await writeFile(outPath, JSON.stringify({ photos, brolls }, null, 2), 'utf8');
  console.log(`Saved manifest: ${Object.values(photos).filter(Boolean).length}/32 photos, ${Object.keys(brolls).length} b-rolls`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
