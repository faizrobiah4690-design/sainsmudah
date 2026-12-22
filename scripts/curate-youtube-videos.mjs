#!/usr/bin/env node
/**
 * Live YouTube curation & triple-verification script for SainsMudah KSSM (F1-F3).
 * Zero npm dependencies (uses Node.js built-in fetch, fs, path).
 *
 * Usage:
 *   node scripts/curate-youtube-videos.mjs
 *   node scripts/curate-youtube-videos.mjs --refresh=f1-1-l1,f2-3-bonus
 *
 * Outputs:
 *   src/data/youtubeVideosF1.ts
 *   src/data/youtubeVideosF2.ts
 *   src/data/youtubeVideosF3.ts
 *   src/data/youtubeVideos.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');

const SOURCE_FILES = [
  'form1Part1.ts',
  'form1Part2.ts',
  'form2Part1.ts',
  'form2Part2.ts',
  'form3Part1.ts',
  'form3Part2.ts',
];

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const ACCEPT_LANGUAGE = 'ms-MY,ms;q=0.9,en;q=0.8';
const FETCH_TIMEOUT_MS = 12000;
const CONCURRENCY = 2;

const TRUSTED_BM_CHANNELS_TOP = [
  'etuisyen',
  'cikgu teo',
  'cikgu rosmaini',
  'didiktv',
  'cikgu hailmi',
  'cikgu izza',
  'cikgu taufik',
  'cikgu romie',
  'cikgu ayu',
  'cikgu hasyim',
  'cikgu kssm',
  'mcplus',
  'ptti',
  'sains kssm',
  'pandai',
  'eduwebtv',
  'mardhiah',
  'akademi youtuber',
  'cikgu zul',
  'cikgu fizah',
  'cikgu farhana',
  'cikgu hana',
  'cikgu shida',
  'cikgu amirah',
  'cikgu nur',
  'anyflip',
  'sains cikgu',
];

const TRUSTED_EN_CHANNELS = [
  'fuseschool',
  'amoeba sisters',
  'cognito',
  'kurzgesagt',
  'ted-ed',
  'ted ed',
  'crashcourse',
  'crash course',
  'peekaboo kidz',
  'dr. binocs',
  'bozeman',
  'scishow',
  'physics girl',
  'veritasium',
  'freesciencelessons',
  'free science lessons',
  'nilered',
  "it's okay to be smart",
  'be smart',
  'national geographic',
  'nasa',
  "don't memorise",
  'infinity learn',
  'professor dave',
  'organic chemistry tutor',
  'khan academy',
  'bbc earth',
  'bbc teach',
  'smile and learn',
  'happy learning',
  'science abc',
  'bright side',
  'minuteearth',
  'minutephysics',
  'asapscience',
  'stated clearly',
  'teacher pet',
  'kayscience',
  'gcse',
];

const KNOWN_CAPTIONED_CHANNELS = [
  'fuseschool',
  'amoeba sisters',
  'cognito',
  'kurzgesagt',
  'ted-ed',
  'ted ed',
  'crashcourse',
  'crash course',
  'freesciencelessons',
  'free science lessons',
  'peekaboo kidz',
  'scishow',
  'nasa',
  'national geographic',
  'etuisyen',
  'didiktv',
  'khan academy',
  'veritasium',
  'be smart',
  "it's okay to be smart",
  'smile and learn',
  'bbc earth',
  'bbc teach',
];

const STOPWORDS = new Set([
  'dan',
  'vs',
  'dengan',
  'kepada',
  'dalam',
  'di',
  'yang',
  'untuk',
  'dari',
  'daripada',
  'atau',
  'ini',
  'itu',
  'pada',
  'ke',
  'sebagai',
  'secara',
  'antara',
  'serta',
  'lebih',
  'lain',
  'bagi',
  'the',
  'of',
  'and',
  'in',
  'to',
  'a',
  'an',
  'for',
  'on',
  'with',
  'by',
  'as',
  'is',
  'are',
  'its',
  'how',
  'why',
  'what',
  'between',
  'other',
  'about',
  'into',
  'from',
  'over',
  'after',
]);

const REJECT_TITLE_PATTERNS = [
  /\b(official\s*mv|music\s*video|lyrics?|karaoke|lirik|lagu\s+raya)\b/i,
  /\b(minecraft|roblox|fortnite|gameplay|walkthrough|let's\s+play|valorant|pubg|mobile\s+legends)\b/i,
  /\b(prank|unboxing|reaction|full\s+movie|trailer|teaser|asmr|tiktok\s+compilation|mukbang|vlog)\b/i,
  /\b(podcast|q\s*&\s*a\s+live|livestream|live\s+stream|siaran\s+langsung)\b/i,
  /\b(sejarah\s+tingkatan|geografi\s+tingkatan|matematik\s+tingkatan|bahasa\s+melayu\s+tingkatan|akaun\s+tingkatan|ekonomi\s+tingkatan|perniagaan\s+tingkatan|pendidikan\s+islam|rbt\s+tingkatan|reka\s+bentuk\s+dan\s+teknologi)\b/i,
  /\b(fizik\s+spm|kimia\s+spm|biologi\s+spm)\b/i,
];

const UNPLAYABLE_EMBED_REGEX =
  /Video unavailable|Playback on other websites has been disabled|UNPLAYABLE|LOGIN_REQUIRED|AGE_CHECK_REQUIRED/i;

const BM_MARKERS_REGEX =
  /\b(sains|tingkatan|ting\.?|bab|cikgu|kssm|dskp|tuisyen|etuisyen|didiktv|pembelajaran|ulangkaji|ulang\s*kaji|rumusan|nota|pdpr|pt3|uasa|kbat|eksperimen|penyiasatan|ketumpatan|pengukuran|pembiakan|jirim|zarah|resapan|jadual\s*berkala|sebatian|campuran|pengasingan|udara|pembakaran|pencemaran|cahaya|pantulan|pembiasan|penyerakan|bumi|batuan|geobencana|biodiversiti|vertebrata|dikotomi|ekosistem|nutrisi|pencernaan|penyakit|keimunan|barisan\s*pertahanan|larutan|ampaian|keterlarutan|pembersihan\s*air|asid|alkali|peneutralan|elektrostatik|litar|bersiri|selari|elektromagnet|daya|tuas|tekanan|haba|bunyi|bintang|galaksi|sistem\s*suria|komet|asteroid|meteoroid|rangsangan|gerak\s*balas|saraf|deria|tropisme|nastik|respirasi|pernafasan|alveolus|jantung|darah|transpirasi|xilem|floem|kereaktifan|logam|relau\s*bagas|termokimia|eksotermik|endotermik|pendawaian|fius|keradioaktifan|separuh\s*hayat|sinaran|mengion|matahari|suria|magnetosfera|penerokaan|angkasa|penderiaan\s*jauh)\b/i;

// Focused BM search terms for compound/long lessons so YouTube returns bullseye KSSM matches
const LESSON_QUERY_OVERRIDES = {
  'f1-1-l1': { bm: 'makmal sains simbol amaran unit SI kuantiti fizik', en: 'science lab hazard symbols SI units base quantities' },
  'f1-1-l2': { bm: 'alat pengukur kejituan kepersisan kepekaan ralat', en: 'measuring instruments precision accuracy sensitivity parallax error' },
  'f1-1-l3': { bm: 'ketumpatan langkah penyiasatan saintifik', en: 'density scientific method steps' },
  'f1-2-l1': { bm: 'sel haiwan sel tumbuhan struktur fungsi', en: 'animal cell vs plant cell organelles' },
  'f1-2-l2': { bm: 'organisma unisel multisel organisasi sel', en: 'unicellular multicellular cell organisation' },
  'f1-2-l3': { bm: 'respirasi sel dan fotosintesis', en: 'cellular respiration and photosynthesis' },
  'f1-3-l1': { bm: 'homeostasis kawal atur suhu badan', en: 'homeostasis body temperature regulation' },
  'f1-3-l2': { bm: 'homeostasis kawal atur kandungan air tumbuhan', en: 'homeostasis water regulation plants transpiration stomata' },
  'f1-3-l3': { bm: 'kepentingan homeostasis kepada manusia dan tumbuhan', en: 'importance of homeostasis living organisms explained' },
  'f1-4-l1': { bm: 'pembiakan seks dan aseks', en: 'sexual vs asexual reproduction' },
  'f1-4-l2': { bm: 'sistem pembiakan manusia kitar haid kehamilan', en: 'human reproductive system menstrual cycle pregnancy' },
  'f1-4-l3': { bm: 'pembiakan tumbuhan berbunga percambahan biji benih', en: 'flowering plant reproduction pollination seed germination' },
  'f1-5-l1': { bm: 'sifat fizik sifat kimia jirim', en: 'physical and chemical properties of matter' },
  'f1-5-l2': { bm: 'teori kinetik jirim resapan', en: 'kinetic theory of matter diffusion states' },
  'f1-5-l3': { bm: 'perubahan keadaan jirim', en: 'changes of state of matter heating curve' },
  'f1-6-l1': { bm: 'struktur atom logam bukan logam', en: 'atomic structure metals and non-metals periodic table' },
  'f1-6-l2': { bm: 'perbezaan unsur sebatian campuran', en: 'difference between elements compounds mixtures' },
  'f1-6-l3': { bm: 'kaedah pengasingan campuran', en: 'separating mixtures filtration distillation chromatography' },
  'f1-7-l1': { bm: 'komposisi udara kitar oksigen kitar karbon', en: 'composition of air carbon oxygen cycle' },
  'f1-7-l2': { bm: 'pembakaran alat pemadam api', en: 'combustion fire triangle fire extinguisher' },
  'f1-7-l3': { bm: 'pencemaran udara', en: 'air pollution causes effects control' },
  'f1-8-l1': { bm: 'cermin satah pantulan cahaya', en: 'plane mirror reflection of light laws' },
  'f1-8-l2': { bm: 'pembiasan cahaya penyebaran cahaya prisma', en: 'refraction of light dispersion prism spectrum' },
  'f1-8-l3': { bm: 'penyerakan cahaya penambahan penolakan warna', en: 'scattering of light colour addition subtraction' },
  'f1-9-l1': { bm: 'sistem bumi struktur lapisan bumi atmosfera', en: 'earth layers atmosphere structure biosphere hydrosphere' },
  'f1-9-l2': { bm: 'jenis batuan proses eksogen endogen', en: 'rock cycle igneous sedimentary metamorphic exogenic endogenic' },
  'f1-9-l3': { bm: 'geobencana usia bumi sumber bumi', en: 'geohazards fossil geologic time scale earth resources' },

  'f2-1-l1': { bm: 'biodiversiti pemeliharaan pemuliharaan', en: 'biodiversity conservation endangered species' },
  'f2-1-l2': { bm: 'pengelasan haiwan vertebrata invertebrata', en: 'animal classification vertebrates invertebrates' },
  'f2-1-l3': { bm: 'pengelasan tumbuhan kunci dikotomi', en: 'plant classification dichotomous key' },
  'f2-2-l1': { bm: 'pengeluar pengguna pengurai aliran tenaga rantai makanan', en: 'food chain web producers consumers decomposers energy flow' },
  'f2-2-l2': { bm: 'kitar nutrien saling bersandaran ekosistem', en: 'nutrient cycle water cycle carbon cycle ecosystem' },
  'f2-2-l3': { bm: 'interaksi antara organisma kawalan biologi', en: 'symbiosis mutualism parasitism biological control ecosystem' },
  'f2-3-l1': { bm: 'kelas makanan ujian makanan', en: 'classes of food nutrients food tests starch protein' },
  'f2-3-l2': { bm: 'gizi seimbang nilai kalori makanan', en: 'balanced diet calorific value nutrition' },
  'f2-3-l3': { bm: 'sistem pencernaan enzim penyerapan vilus', en: 'human digestive system enzymes villi absorption' },
  'f2-4-l1': { bm: 'penyakit berjangkit tidak berjangkit', en: 'infectious and non-infectious diseases pathogens' },
  'f2-4-l2': { bm: 'pertahanan badan tiga barisan', en: 'three lines of immune defence system' },
  'f2-4-l3': { bm: 'keimunan aktif keimunan pasif vaksin', en: 'active and passive immunity vaccines antibodies' },
  'f2-5-l1': { bm: 'sifat fizik air elektrolisis penyejatan', en: 'properties of water electrolysis evaporation' },
  'f2-5-l2': { bm: 'larutan ampaian keterlarutan', en: 'solutions suspensions solubility saturated' },
  'f2-5-l3': { bm: 'pembersihan air pembekalan rawatan air', en: 'water purification water treatment filtration chlorination' },
  'f2-6-l1': { bm: 'sifat asid dan alkali peranan air', en: 'properties of acids and alkalis' },
  'f2-6-l2': { bm: 'penunjuk asid alkali kertas litmus penunjuk semesta pH', en: 'pH scale universal indicator acids alkalis litmus' },
  'f2-6-l3': { bm: 'peneutralan asid alkali', en: 'neutralisation reaction titration applications' },
  'f2-7-l1': { bm: 'elektrostatik arus voltan hukum ohm', en: 'electrostatics electric current voltage ohms law' },
  'f2-7-l2': { bm: 'litar bersiri dan litar selari', en: 'series and parallel circuits electricity' },
  'f2-7-l3': { bm: 'kemagnetan medan magnet elektromagnet', en: 'magnetic field electromagnet right hand rule' },
  'f2-8-l1': { bm: 'daya pengukuran daya apungan', en: 'types of forces buoyant force spring balance' },
  'f2-8-l2': { bm: 'tuas momen daya', en: 'levers classes moment of force torque' },
  'f2-8-l3': { bm: 'tekanan pepejal cecair tekanan atmosfera', en: 'pressure liquids atmospheric pressure hydraulics' },
  'f2-9-l1': { bm: 'haba dan suhu pengaliran haba konduksi perolakan sinaran', en: 'heat vs temperature conduction convection radiation' },
  'f2-9-l2': { bm: 'keseimbangan terma pengembangan pengecutan haba', en: 'thermal equilibrium thermal expansion contraction' },
  'f2-9-l3': { bm: 'penyerapan pembebasan haba bangunan hijau', en: 'heat absorption radiation green building' },
  'f2-10-l1': { bm: 'ciri gelombang bunyi pantulan bunyi gema', en: 'sound waves reflection echo medium' },
  'f2-10-l2': { bm: 'kenyaringan amplitud kelangsingan frekuensi bunyi', en: 'sound loudness amplitude pitch frequency' },
  'f2-10-l3': { bm: 'had pendengaran ultrabunyi kesan doppler', en: 'hearing range ultrasound sonar doppler effect' },
  'f2-11-l1': { bm: 'galaksi bima sakti jenis galaksi', en: 'types of galaxies milky way spiral elliptical' },
  'f2-11-l2': { bm: 'kelahiran dan kematian bintang', en: 'life cycle of stars nebula supernova black hole' },
  'f2-11-l3': { bm: 'pengelasan bintang ciri bintang warna suhu kecerahan', en: 'classification of stars colour temperature brightness' },
  'f2-12-l1': { bm: 'urutan planet sistem suria unit astronomi tahun cahaya', en: 'solar system planets order astronomical unit light year' },
  'f2-12-l2': { bm: 'ciri planet arah putaran planet', en: 'planets characteristics rotation retrograde venus uranus' },
  'f2-12-l3': { bm: 'jejak ekologi bumi planet paling sesuai hidupan', en: 'why earth is suitable for life ecological footprint goldilocks' },
  'f2-13-l1': { bm: 'meteoroid asteroid komet ciri orbit', en: 'meteoroid asteroid comet differences orbits' },
  'f2-13-l2': { bm: 'perbezaan meteoroid meteor meteorit', en: 'difference between meteoroid meteor and meteorite' },
  'f2-13-l3': { bm: 'perlanggaran asteroid pemantauan angkasa', en: 'asteroid impact planetary defense near earth objects' },

  'f3-1-l1': { bm: 'sistem saraf manusia tindakan terkawal luar kawal', en: 'human nervous system voluntary involuntary reflex' },
  'f3-1-l2': { bm: 'organ deria mata telinga kecacatan penglihatan', en: 'human eye ear sensory organs vision defects myopia' },
  'f3-1-l3': { bm: 'gerak balas tumbuhan tropisme nastik', en: 'plant responses tropism phototropism nastic' },
  'f3-2-l1': { bm: 'mekanisme pernafasan menarik menghembus nafas', en: 'mechanism of breathing inhalation exhalation diaphragm' },
  'f3-2-l2': { bm: 'pertukaran gas alveolus bahan merbahaya rokok', en: 'gas exchange alveoli smoking harmful substances' },
  'f3-2-l3': { bm: 'sistem respirasi haiwan tumbuhan stoma', en: 'respiratory system fish insects amphibians stomata' },
  'f3-3-l1': { bm: 'struktur jantung salur darah arteri vena kapilari', en: 'human heart structure arteries veins capillaries' },
  'f3-3-l2': { bm: 'komponen darah kumpulan darah ABO pendermaan', en: 'blood components ABO blood groups transfusion' },
  'f3-3-l3': { bm: 'transpirasi xilem floem pengangkutan tumbuhan', en: 'transpiration xylem phloem plant transport' },
  'f3-4-l1': { bm: 'kepelbagaian mineral tindak balas logam oksigen', en: 'minerals metals reacting with oxygen reactivity' },
  'f3-4-l2': { bm: 'siri kereaktifan logam karbon hidrogen', en: 'reactivity series of metals carbon hydrogen' },
  'f3-4-l3': { bm: 'pengekstrakan logam relau bagas perlombongan', en: 'extraction of iron blast furnace mining' },
  'f3-5-l1': { bm: 'tindak balas eksotermik dan endotermik', en: 'exothermic and endothermic reactions' },
  'f3-5-l2': { bm: 'gambar rajah aras tenaga eksotermik endotermik', en: 'energy level diagram exothermic endothermic' },
  'f3-5-l3': { bm: 'aplikasi eksotermik endotermik pek panas pek sejuk', en: 'instant hot pack cold pack exothermic endothermic' },
  'f3-6-l1': { bm: 'penjanaan tenaga elektrik arus terus arus ulang alik', en: 'electricity generation alternating current direct current AC DC' },
  'f3-6-l2': { bm: 'transformer injak naik injak turun grid nasional', en: 'step up step down transformer national grid' },
  'f3-6-l3': { bm: 'pendawaian elektrik fius kos penggunaan elektrik', en: 'home electrical wiring fuse plug cost kWh' },
  'f3-7-l1': { bm: 'kerja tenaga dan kuasa pengiraan', en: 'work and power physics formula calculation' },
  'f3-7-l2': { bm: 'tenaga keupayaan graviti kenyal kinetik', en: 'gravitational potential elastic kinetic energy' },
  'f3-7-l3': { bm: 'prinsip keabadian tenaga', en: 'conservation of energy physics explained' },
  'f3-8-l1': { bm: 'keradioaktifan sejarah pereputan separuh hayat', en: 'radioactivity radioactive decay half life' },
  'f3-8-l2': { bm: 'sinaran mengion alfa beta gama', en: 'alpha beta gamma ionising radiation properties' },
  'f3-8-l3': { bm: 'kegunaan sinaran radioaktif langkah keselamatan', en: 'uses of radioisotopes radiation safety' },
  'f3-9-l1': { bm: 'struktur matahari fenomena permukaan matahari', en: 'structure of the sun sunspots solar atmosphere' },
  'f3-9-l2': { bm: 'nyalaan suria lentingan jisim korona angin suria', en: 'solar flare coronal mass ejection solar wind' },
  'f3-9-l3': { bm: 'magnetosfera bumi ribut geomagnet cuaca angkasa', en: 'earth magnetosphere geomagnetic storm aurora' },
  'f3-10-l1': { bm: 'sejarah model sistem suria geosentrik heliosentrik', en: 'geocentric vs heliocentric solar system models kepler' },
  'f3-10-l2': { bm: 'teknologi penerokaan angkasa roket satelit kuar', en: 'space exploration rockets satellites space probes' },
  'f3-10-l3': { bm: 'aplikasi penderiaan jauh remote sensing', en: 'remote sensing technology satellites applications' },
};

const BONUS_QUERY_OVERRIDES = {
  'f1-1': 'scientific method measurement density animation TED-Ed OR Kurzgesagt OR FuseSchool OR Cognito',
  'f1-2': 'animal and plant cells explained animation Amoeba Sisters OR Kurzgesagt OR FuseSchool OR TED-Ed',
  'f1-3': 'homeostasis feedback mechanism animation Amoeba Sisters OR FuseSchool OR TED-Ed OR Cognito',
  'f1-4': 'plant reproduction pollination germination animation Amoeba Sisters OR FuseSchool OR TED-Ed',
  'f1-5': 'states of matter kinetic theory animation FuseSchool OR Cognito OR TED-Ed OR Kurzgesagt',
  'f1-6': 'elements compounds mixtures periodic table animation FuseSchool OR Cognito OR TED-Ed',
  'f1-7': 'carbon cycle atmosphere combustion animation TED-Ed OR FuseSchool OR Kurzgesagt OR Cognito',
  'f1-8': 'reflection refraction light prism dispersion GCSE physics FuseSchool OR Cognito OR TED-Ed',
  'f1-9': 'layers of the earth rock cycle animation TED-Ed OR Kurzgesagt OR Peekaboo Kidz OR FuseSchool',

  'f2-1': 'biodiversity classification vertebrates animation Amoeba Sisters OR TED-Ed OR Kurzgesagt',
  'f2-2': 'ecosystem food web energy pyramid animation Amoeba Sisters OR FuseSchool OR TED-Ed',
  'f2-3': 'how your digestive system works animation TED-Ed OR Amoeba Sisters OR FuseSchool',
  'f2-4': 'how the immune system works animation Kurzgesagt OR Amoeba Sisters OR TED-Ed',
  'f2-5': 'water purification solubility solutions animation FuseSchool OR Cognito OR TED-Ed',
  'f2-6': 'acids alkalis pH scale neutralisation animation FuseSchool OR Cognito OR TED-Ed',
  'f2-7': 'series parallel circuits electromagnetism animation FuseSchool OR Cognito OR TED-Ed',
  'f2-8': 'levers atmospheric pressure buoyancy animation TED-Ed OR FuseSchool OR Cognito',
  'f2-9': 'conduction convection radiation heat transfer animation FuseSchool OR Cognito OR TED-Ed',
  'f2-10': 'how sound waves work frequency amplitude animation TED-Ed OR FuseSchool OR Cognito',
  'f2-11': 'life cycle of stars galaxies supernova animation Kurzgesagt OR TED-Ed OR CrashCourse',
  'f2-12': 'solar system planets scale distance animation Kurzgesagt OR TED-Ed OR National Geographic',
  'f2-13': 'asteroids comets meteors explained animation Kurzgesagt OR TED-Ed OR National Geographic',

  'f3-1': 'nervous system reflex arc human eye animation Amoeba Sisters OR TED-Ed OR FuseSchool',
  'f3-2': 'respiratory system breathing alveoli gas exchange animation TED-Ed OR Amoeba Sisters OR FuseSchool',
  'f3-3': 'how the heart pumps blood circulation animation TED-Ed OR Amoeba Sisters OR FuseSchool',
  'f3-4': 'reactivity series metals extraction blast furnace animation FuseSchool OR Cognito',
  'f3-5': 'exothermic and endothermic reactions animation FuseSchool OR Cognito OR TED-Ed',
  'f3-6': 'how transformers work AC DC national grid animation FuseSchool OR Cognito OR Veritasium',
  'f3-7': 'conservation of energy kinetic potential work power animation Cognito OR FuseSchool OR TED-Ed',
  'f3-8': 'alpha beta gamma radioactivity half life animation Kurzgesagt OR Cognito OR FuseSchool',
  'f3-9': 'solar flares CME earth magnetosphere aurora animation Kurzgesagt OR NASA OR TED-Ed',
  'f3-10': 'space exploration telescopes probes rockets animation Kurzgesagt OR NASA OR TED-Ed',
};

function cleanText(raw = '') {
  return String(raw)
    .replace(/[\u2014\u2013\u2212]/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeWords(text) {
  return cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

function parseDurationSec(durText) {
  if (!durText) return 0;
  const parts = String(durText)
    .trim()
    .split(':')
    .map((n) => parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

function formatDuration(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function parseViewsCount(viewsText) {
  if (!viewsText) return 0;
  const lower = String(viewsText).toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ');
  const m = lower.match(/([\d.]+)\s*(k|rb|ribu|m|jt|juta|b)?/);
  if (!m) return 0;
  const num = parseFloat(m[1]);
  if (Number.isNaN(num)) return 0;
  const unit = m[2] || '';
  if (unit === 'k' || unit === 'rb' || unit === 'ribu') return Math.round(num * 1_000);
  if (unit === 'm' || unit === 'jt' || unit === 'juta') return Math.round(num * 1_000_000);
  if (unit === 'b') return Math.round(num * 1_000_000_000);
  return Math.round(num);
}

function formatViewsLabel(views) {
  if (!views || views < 100) return undefined;
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, '')}M tontonan`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(views >= 10_000 ? 0 : 1).replace(/\.0$/, '')}K tontonan`;
  return `${views} tontonan`;
}

function extractChapters() {
  const chapters = [];
  for (const file of SOURCE_FILES) {
    const filePath = path.join(DATA_DIR, file);
    const txt = fs.readFileSync(filePath, 'utf8');
    const chMatches = [
      ...txt.matchAll(
        /^  \{\s*\r?\n\s*id:\s*'([^']+)',\s*\r?\n\s*form:\s*(\d),\s*\r?\n\s*number:\s*(\d+),\s*\r?\n\s*title:\s*'((?:\\'|[^'])*)',\s*\r?\n\s*titleEn:\s*'((?:\\'|[^'])*)',/gm,
      ),
    ];
    for (let i = 0; i < chMatches.length; i++) {
      const m = chMatches[i];
      const start = m.index;
      const end = i + 1 < chMatches.length ? chMatches[i + 1].index : txt.length;
      const block = txt.slice(start, end);
      const lMatches = [
        ...block.matchAll(
          /id:\s*'(f\d+-\d+-l\d+)',\s*\r?\n\s*title:\s*'((?:\\'|[^'])*)',\s*\r?\n\s*titleEn:\s*'((?:\\'|[^'])*)',/g,
        ),
      ];
      chapters.push({
        id: m[1],
        form: Number(m[2]),
        number: Number(m[3]),
        title: cleanText(m[4].replace(/\\'/g, "'")),
        titleEn: cleanText(m[5].replace(/\\'/g, "'")),
        lessons: lMatches.map((lm) => ({
          id: lm[1],
          title: cleanText(lm[2].replace(/\\'/g, "'")),
          titleEn: cleanText(lm[3].replace(/\\'/g, "'")),
        })),
      });
    }
  }
  return chapters;
}

function buildFocusTip({ isBonus, chapter, lesson, language }) {
  if (isBonus) {
    if (language === 'en') {
      return `Tonton animasi visual ini untuk membina gambaran besar ${chapter.title} (aktifkan sari kata BM/EN jika perlu).`;
    }
    return `Gunakan video rumusan ini untuk mengaitkan semua subtopik utama dalam Bab ${chapter.number}: ${chapter.title}.`;
  }

  const t = `${lesson.title} ${lesson.titleEn}`.toLowerCase();
  const cleanTitle = cleanText(lesson.title);

  if (/\b(vs|perbezaan|differences)\b/.test(t)) {
    return `Catat jadual perbandingan ciri utama dan perbezaan yang sering disoal UASA bagi ${cleanTitle}.`;
  }
  if (/\b(pengiraan|formula|hukum ohm|momen daya|kalori|kos tnb|separuh hayat|kerja|kuasa)\b/.test(t)) {
    return `Ikuti langkah pengiraan, unit SI dan gantian rumus satu demi satu bagi ${cleanTitle}.`;
  }
  if (/\b(kitar|proses|mekanisme|perubahan|transformasi|aliran|pengekstrakan|percambahan)\b/.test(t)) {
    return `Lakar carta alir ringkas supaya mudah mengingati urutan proses dalam ${cleanTitle}.`;
  }
  if (/\b(pengelasan|jenis|struktur|komponen|organ|barisan|kelas makanan|lapisan)\b/.test(t)) {
    return `Fokus pada label rajah, fungsi setiap bahagian dan contoh pengelasan bagi ${cleanTitle}.`;
  }
  if (/\b(keselamatan|pemadam|pencemaran|geobencana|pemuliharaan|penyakit|rawatan|aplikasi)\b/.test(t)) {
    return `Beri perhatian kepada punca, kesan dan aplikasi harian yang kerap keluar dalam soalan KBAT bagi ${cleanTitle}.`;
  }
  if (language === 'en') {
    return `Sesuai untuk pelajar DLP: perhatikan istilah sains dwibahasa dan konsep visual bagi ${cleanTitle}.`;
  }
  return `Perhatikan definisi utama, contoh harian dan kata kunci UASA bagi ${cleanTitle}.`;
}

function detectLanguage(title, channel) {
  const ch = channel.toLowerCase();
  const ti = title.toLowerCase();
  if (/\[\s*dlp\s*\]|\bscience\s+f[1-3]\b|\bchapter\s+\d/i.test(ti) && !/\b(bab|tingkatan|dan|dalam|sifat|pengelasan|perbezaan)\b/i.test(ti)) {
    return 'en';
  }
  if (BM_MARKERS_REGEX.test(ti)) return 'bm';
  if (TRUSTED_BM_CHANNELS_TOP.some((c) => ch.includes(c)) || /\bcikgu\b|\btuisyen\b/.test(ch)) {
    if (!/\b(explained|gcse|animation|how does|what is)\b/.test(ti)) return 'bm';
  }
  if (TRUSTED_EN_CHANNELS.some((c) => ch.includes(c))) return 'en';
  if (/\b(dan|yang|dalam|untuk|kepada|dengan|sebagai|ialah|boleh|apakah|bagaimana|cara)\b/.test(ti)) {
    return 'bm';
  }
  return 'en';
}

function scoreCandidate(cand, task) {
  const { chapter, lesson, isBonus } = task;
  const titleClean = cleanText(cand.title);
  const channelClean = cleanText(cand.channel);
  const titleLower = titleClean.toLowerCase();
  const channelLower = channelClean.toLowerCase();

  if (!/^[A-Za-z0-9_-]{11}$/.test(cand.videoId)) return -999;
  if (!cand.durationSec || cand.durationSec < 60 || cand.durationSec > 2100) return -999;
  if (REJECT_TITLE_PATTERNS.some((re) => re.test(titleLower))) return -999;

  // Reject wrong subject without science marker
  if (
    /\b(matematik|mathematics|sejarah|geografi|ekonomi|akaun|perniagaan|bahasa melayu|english grammar|muzik|seni)\b/.test(
      titleLower,
    ) &&
    !/\b(sains|science)\b/.test(titleLower)
  ) {
    return -999;
  }

  let score = 0;

  // Detect explicit Form / Tingkatan mentions in title
  const formMatches = [
    ...titleLower.matchAll(/\b(?:tingkatan|ting\.?|form)\s*([1-5])\b/g),
    ...titleLower.matchAll(/\b([tf])([1-5])\b/g),
  ];
  let hasExactForm = false;
  let hasWrongForm = false;
  for (const fm of formMatches) {
    const num = Number(fm[fm.length - 1]);
    if (num === chapter.form) hasExactForm = true;
    else if (num >= 1 && num <= 5) {
      // Avoid penalizing harmless 'T4' if it is e.g. 'f1' not in form context; check prefix
      const raw = fm[0];
      if (/^(?:tingkatan|ting|form|f|t)/i.test(raw)) {
        if (/^[tf][1-5]$/i.test(raw) && !/\b(sains|science|kssm|bab|chapter|dlp)\b/.test(titleLower)) {
          continue;
        }
        hasWrongForm = true;
      }
    }
  }
  if (hasExactForm) score += 24;
  if (hasWrongForm && !hasExactForm) score -= 75;

  // Explicit Chapter / Bab match
  const babMatches = [...titleLower.matchAll(/\b(?:bab|chapter)\s*(\d{1,2})\b/g)];
  let hasExactBab = false;
  let hasWrongBab = false;
  for (const bm of babMatches) {
    const bnum = Number(bm[1]);
    if (bnum === chapter.number) hasExactBab = true;
    else hasWrongBab = true;
  }
  if (hasExactBab) score += hasExactForm ? 26 : 14;
  if (hasWrongBab && !hasExactBab) score -= 65;

  // Subtopic / Chapter keyword relevance
  const targetBm = isBonus
    ? chapter.title
    : `${lesson.title} ${(LESSON_QUERY_OVERRIDES[lesson.id]?.bm || '')}`;
  const targetEn = isBonus
    ? `${chapter.titleEn} ${(BONUS_QUERY_OVERRIDES[chapter.id] || '').replace(/\b(animation|OR|Kurzgesagt|TED-Ed|FuseSchool|Cognito|Amoeba|Sisters|CrashCourse|Peekaboo|Kidz|NASA|National|Geographic|Veritasium)\b/gi, '')}`
    : `${lesson.titleEn} ${(LESSON_QUERY_OVERRIDES[lesson.id]?.en || '')}`;

  const bmWords = [...new Set(normalizeWords(targetBm))];
  const enWords = [...new Set(normalizeWords(targetEn))];
  const chWords = [...new Set(normalizeWords(`${chapter.title} ${chapter.titleEn}`))];

  let topicHits = 0;
  for (const w of bmWords) {
    if (w.length < 3) continue;
    if (titleLower.includes(w)) topicHits++;
  }
  for (const w of enWords) {
    if (w.length < 3) continue;
    if (titleLower.includes(w)) topicHits++;
  }
  let chHits = 0;
  for (const w of chWords) {
    if (w.length < 3) continue;
    if (titleLower.includes(w)) chHits++;
  }

  // Must have at least minimal relevance!
  if (isBonus) {
    if (topicHits === 0 && chHits === 0 && !(hasExactForm && hasExactBab)) return -999;
  } else {
    if (topicHits === 0 && !(hasExactForm && hasExactBab)) return -999;
  }

  score += Math.min(48, topicHits * 10);
  score += Math.min(18, chHits * 4);

  // Special short important acronyms
  for (const acr of ['ph', 'si', 'ac', 'dc', 'abo', 'cme', 'au', 'tnb']) {
    const targetText = `${bmWords.join(' ')} ${enWords.join(' ')}`;
    if (new RegExp(`\\b${acr}\\b`).test(targetText) && new RegExp(`\\b${acr}\\b`).test(titleLower)) {
      score += 12;
    }
  }

  // KSSM / DLP / Sains keyword bonus
  if (/\bkssm\b/.test(titleLower)) score += 9;
  if (/\bdlp\b/.test(titleLower)) score += 5;
  if (/\b(sains|science)\b/.test(titleLower)) score += 5;

  // Avoid quiz/exercise-only/answer-key videos when teaching videos exist
  if (/\b(soalan|jawapan|latihan|buku aktiviti|buku kerja|quiz|exam paper|past year|perbincangan soalan|kerja rumah|modul)\b/.test(titleLower)) {
    score -= 22;
  }
  if (/\b(pt3\s*20\d\d|uasa\s*20\d\d\s*set|kertas\s+soalan)\b/.test(titleLower)) {
    score -= 18;
  }

  // Trusted channels
  const isTrustedBmTop = TRUSTED_BM_CHANNELS_TOP.some((c) => channelLower.includes(c));
  const isTrustedEn = TRUSTED_EN_CHANNELS.some((c) => channelLower.includes(c));
  const isCikgu = /\b(cikgu|tuisyen|sains|akademi|edu)\b/.test(channelLower);

  if (isBonus) {
    if (isTrustedEn) score += 38;
    else if (isTrustedBmTop) score += 20;
    else if (isCikgu) score += 8;
    const lang = detectLanguage(titleClean, channelClean);
    if (lang === 'en') score += 12;
    if (cand.hasCaptions) score += 14;
    if (/\b(animasi|animation|animated|explained|visual|how)\b/.test(titleLower)) score += 10;
    if (cand.durationSec >= 120 && cand.durationSec <= 900) score += 14;
    else if (cand.durationSec > 1200) score -= 8;
  } else {
    if (isTrustedBmTop) score += 24;
    else if (isTrustedEn) score += 26;
    else if (isCikgu) score += 10;
    if (cand.hasCaptions) score += 10;
    // Encourage visual EN channels to shine when BM hits aren't exact top educators
    if (/\b(animasi|animation|animated|explained|visual)\b/.test(titleLower)) score += 6;
    // Slight preference for BM KSSM exact matches when available
    if (hasExactForm && hasExactBab) score += 10;
    if (cand.durationSec >= 120 && cand.durationSec <= 1320) score += 12;
    else if (cand.durationSec > 1500) score -= 6;
    else if (cand.durationSec < 90) score -= 8;
  }

  // Log-scaled view count bonus
  if (cand.views > 0) {
    score += Math.min(14, Math.log10(Math.max(1, cand.views)) * 2.2);
  }

  return score;
}

async function fetchWithRetry(url, options = {}, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if ((res.status >= 500 || res.status === 429) && attempt < retries) {
        try {
          await res.body?.cancel();
        } catch {}
        await sleep(700 + attempt * 900);
        continue;
      }
      return res;
    } catch (err) {
      if (attempt < retries) {
        await sleep(600 + attempt * 700);
        continue;
      }
      throw err;
    }
  }
  throw new Error('fetchWithRetry exhausted');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

let consecutiveSearchBlocks = 0;
let consecutiveSearchErrors = 0;
const searchCache = new Map();
const cookieJar = new Map();

function storeCookies(res) {
  const list =
    typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie()
      : [];
  for (const raw of list) {
    const pair = String(raw).split(';')[0];
    const eq = pair.indexOf('=');
    if (eq > 0) {
      const name = pair.slice(0, eq).trim();
      const val = pair.slice(eq + 1).trim();
      if (val) cookieJar.set(name, val);
    }
  }
}

function getCookieHeader() {
  if (cookieJar.size === 0) return undefined;
  return [...cookieJar.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
}

async function searchYouTube(query) {
  const key = query.trim().toLowerCase();
  if (searchCache.has(key)) return searchCache.get(key);

  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  let res = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    // Polite pacing between uncached YouTube searches
    await sleep(attempt === 0 ? 450 + Math.floor(Math.random() * 250) : 5000 + attempt * 2000);
    const cookie = getCookieHeader();
    try {
      res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': ACCEPT_LANGUAGE,
          ...(cookie ? { Cookie: cookie } : {}),
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      storeCookies(res);
      if (res.status === 429 || res.status >= 500) {
        try {
          await res.body?.cancel();
        } catch {}
        res = null;
        if (attempt === 0) continue;
      }
      break;
    } catch (err) {
      const causeMsg = err?.cause?.message || err?.message || String(err);
      if (attempt === 0 && /redirect|timeout|fetch failed|reset|ECONN/i.test(causeMsg)) {
        console.warn(`  [search retry] "${query.slice(0, 55)}" -> ${causeMsg} (cooling down)`);
        continue;
      }
      consecutiveSearchErrors++;
      console.warn(`  [search warn] "${query.slice(0, 55)}" -> ${causeMsg}`);
      if (consecutiveSearchErrors >= 8) {
        throw new Error(`Too many consecutive search failures (${consecutiveSearchErrors}). Stopping without fabricating IDs.`);
      }
      return [];
    }
  }

  if (!res) {
    consecutiveSearchBlocks++;
    if (consecutiveSearchBlocks >= 4) {
      throw new Error('YouTube repeatedly rate-limited search requests. Stopping without fabricating IDs.');
    }
    return [];
  }

  if (res.status === 429 || res.status === 403) {
    consecutiveSearchBlocks++;
    try {
      await res.body?.cancel();
    } catch {}
    if (consecutiveSearchBlocks >= 4) {
      throw new Error(`YouTube blocked search requests (HTTP ${res.status}). Stopping without fabricating IDs.`);
    }
    await sleep(3000);
    return [];
  }

  if (!res.ok) {
    try {
      await res.body?.cancel();
    } catch {}
    return [];
  }

  const html = await res.text();
  if (/sorry\/index|Our systems have detected unusual traffic/i.test(html)) {
    consecutiveSearchBlocks++;
    if (consecutiveSearchBlocks >= 3) {
      throw new Error('YouTube returned unusual-traffic/CAPTCHA page. Stopping without fabricating IDs.');
    }
    return [];
  }

  const match = html.match(/var ytInitialData = (\{.+?\});<\/script>/s);
  if (!match) return [];

  consecutiveSearchBlocks = 0;
  consecutiveSearchErrors = 0;
  let data;
  try {
    data = JSON.parse(match[1]);
  } catch {
    return [];
  }

  const contents =
    data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];
  const results = [];
  const seen = new Set();

  for (const sec of contents) {
    for (const item of sec?.itemSectionRenderer?.contents || []) {
      const vr = item.videoRenderer;
      if (!vr || !vr.videoId || seen.has(vr.videoId)) continue;
      // Skip live / upcoming videos (no lengthText)
      const durText = vr.lengthText?.simpleText || '';
      const durationSec = parseDurationSec(durText);
      if (!durationSec) continue;

      const title = cleanText(vr.title?.runs?.map((r) => r.text).join('') || '');
      const channel = cleanText(
        vr.ownerText?.runs?.[0]?.text || vr.longBylineText?.runs?.[0]?.text || '',
      );
      const viewsRaw = vr.viewCountText?.simpleText || vr.shortViewCountText?.simpleText || '';
      const views = parseViewsCount(viewsRaw);

      const badges = Array.isArray(vr.badges) ? vr.badges : [];
      const badgeHasCC = badges.some((b) => {
        const lbl =
          b?.metadataBadgeRenderer?.label ||
          b?.metadataBadgeRenderer?.tooltip ||
          b?.metadataBadgeRenderer?.style ||
          '';
        return /\b(cc|subtitles?|closed captions?|sari kata)\b/i.test(String(lbl));
      });
      const chLower = channel.toLowerCase();
      const hasCaptions =
        badgeHasCC || KNOWN_CAPTIONED_CHANNELS.some((kc) => chLower.includes(kc));

      seen.add(vr.videoId);
      results.push({
        videoId: vr.videoId,
        title,
        channel,
        duration: formatDuration(durationSec),
        durationSec,
        views,
        viewsLabel: formatViewsLabel(views),
        hasCaptions,
      });
    }
  }

  searchCache.set(key, results);
  return results;
}

const verifyCache = new Map();

async function tripleVerify(videoId) {
  if (verifyCache.has(videoId)) return verifyCache.get(videoId);

  try {
    const [oeRes, emRes, thRes] = await Promise.all([
      fetchWithRetry(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`,
        { headers: { 'User-Agent': USER_AGENT } },
        1,
      ),
      fetchWithRetry(
        `https://www.youtube-nocookie.com/embed/${videoId}`,
        { headers: { 'User-Agent': USER_AGENT, 'Accept-Language': ACCEPT_LANGUAGE } },
        1,
      ),
      fetchWithRetry(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`, { method: 'GET' }, 1),
    ]);

    const oeOk = oeRes.status === 200;
    try {
      await oeRes.body?.cancel();
    } catch {}

    const thOk = thRes.status === 200;
    try {
      await thRes.body?.cancel();
    } catch {}

    let emOk = false;
    if (emRes.status === 200) {
      const emBody = await emRes.text();
      emOk = !UNPLAYABLE_EMBED_REGEX.test(emBody);
    } else {
      try {
        await emRes.body?.cancel();
      } catch {}
    }

    const ok = oeOk && emOk && thOk;
    verifyCache.set(videoId, ok);
    return ok;
  } catch {
    verifyCache.set(videoId, false);
    return false;
  }
}

function buildQueries(task) {
  const { chapter, lesson, isBonus } = task;
  if (isBonus) {
    const bonusEn =
      BONUS_QUERY_OVERRIDES[chapter.id] ||
      `${chapter.titleEn} animation Kurzgesagt OR TED-Ed OR FuseSchool OR Cognito OR Amoeba Sisters`;
    return [
      bonusEn,
      `${chapter.titleEn} science explained animation`,
      `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${chapter.title} rumusan lengkap`,
    ];
  }

  const ov = LESSON_QUERY_OVERRIDES[lesson.id];
  const bmCore = ov?.bm || lesson.title.replace(/[()&->/:]/g, ' ');
  const enCore = ov?.en || lesson.titleEn.replace(/[()&->/:]/g, ' ');
  return [
    `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${bmCore} KSSM`,
    `Sains Tingkatan ${chapter.form} ${bmCore}`,
    `${enCore} science FuseSchool OR Cognito OR Amoeba Sisters OR TED-Ed`,
    `${enCore} explained`,
  ];
}

function loadExistingVideosById() {
  const existing = new Map();
  for (const fn of ['youtubeVideosF1.ts', 'youtubeVideosF2.ts', 'youtubeVideosF3.ts']) {
    const fp = path.join(DATA_DIR, fn);
    if (!fs.existsSync(fp)) continue;
    const raw = fs.readFileSync(fp, 'utf8');
    const m = raw.match(/=\s*(\[[\s\S]*\]);\s*$/);
    if (!m) continue;
    try {
      // Safe local parse of our own generated TS data array literal
      const arr = Function(`"use strict"; return (${m[1]});`)();
      if (Array.isArray(arr)) {
        for (const v of arr) {
          if (v && v.id && v.videoId) existing.set(v.id, v);
        }
      }
    } catch {
      // ignore if file malformed
    }
  }
  return existing;
}

function escapeTsString(str) {
  return JSON.stringify(cleanText(str));
}

function renderFormFile(form, items) {
  const varName = `youtubeVideosF${form}`;
  const lines = [
    `import type { CuratedYouTubeVideo } from './youtubeVideos';`,
    ``,
    `// Dijana secara langsung & disahkan 3x oleh scripts/curate-youtube-videos.mjs`,
    `export const ${varName}: CuratedYouTubeVideo[] = [`,
  ];

  for (const v of items) {
    const parts = [
      `  {`,
      `    id: ${escapeTsString(v.id)},`,
      `    chapterId: ${escapeTsString(v.chapterId)},`,
    ];
    if (v.lessonId) parts.push(`    lessonId: ${escapeTsString(v.lessonId)},`);
    parts.push(
      `    form: ${v.form},`,
      `    chapterNumber: ${v.chapterNumber},`,
      `    videoId: ${escapeTsString(v.videoId)},`,
      `    title: ${escapeTsString(v.title)},`,
      `    channel: ${escapeTsString(v.channel)},`,
      `    duration: ${escapeTsString(v.duration)},`,
      `    durationSec: ${v.durationSec},`,
      `    language: ${escapeTsString(v.language)},`,
      `    category: ${escapeTsString(v.category)},`,
      `    focusTip: ${escapeTsString(v.focusTip)},`,
    );
    if (v.viewsLabel) parts.push(`    viewsLabel: ${escapeTsString(v.viewsLabel)},`);
    if (v.hasCaptions) parts.push(`    hasCaptions: true,`);
    parts.push(`  },`);
    lines.push(...parts);
  }

  lines.push(`];`, ``);
  return lines.join('\n');
}

function renderIndexFile() {
  return `import type { FormLevel } from '../types/science';
import { youtubeVideosF1 } from './youtubeVideosF1';
import { youtubeVideosF2 } from './youtubeVideosF2';
import { youtubeVideosF3 } from './youtubeVideosF3';

export type VideoLanguage = 'bm' | 'en';
export type VideoCategory = 'subtopik-kssm' | 'rumusan-bab' | 'visual-animasi';

export interface CuratedYouTubeVideo {
  id: string;
  chapterId: string;
  lessonId?: string;
  form: FormLevel;
  chapterNumber: number;
  videoId: string;
  title: string;
  channel: string;
  duration: string;
  durationSec: number;
  language: VideoLanguage;
  category: VideoCategory;
  focusTip: string;
  viewsLabel?: string;
  hasCaptions?: boolean;
}

export { youtubeVideosF1 } from './youtubeVideosF1';
export { youtubeVideosF2 } from './youtubeVideosF2';
export { youtubeVideosF3 } from './youtubeVideosF3';

export const ALL_YOUTUBE_VIDEOS: CuratedYouTubeVideo[] = [
  ...youtubeVideosF1,
  ...youtubeVideosF2,
  ...youtubeVideosF3,
];

export function getChapterVideos(chapterId: string): CuratedYouTubeVideo[] {
  return ALL_YOUTUBE_VIDEOS.filter((v) => v.chapterId === chapterId);
}

export function getLessonVideo(
  chapterId: string,
  lessonId: string,
): CuratedYouTubeVideo | undefined {
  return ALL_YOUTUBE_VIDEOS.find((v) => v.chapterId === chapterId && v.lessonId === lessonId);
}

export function getVideosByForm(form: FormLevel | 'all'): CuratedYouTubeVideo[] {
  if (form === 'all') return ALL_YOUTUBE_VIDEOS;
  return ALL_YOUTUBE_VIDEOS.filter((v) => v.form === form);
}
`;
}

function parseRefreshArg() {
  const arg = process.argv.find((a) => a.startsWith('--refresh='));
  if (!arg) return null;
  const ids = arg
    .slice('--refresh='.length)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return new Set(ids);
}

async function runPool(items, worker, concurrency = CONCURRENCY) {
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const i = idx++;
      await worker(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => next()));
}

async function curateTask(task, usedVideoIds) {
  const queries = buildQueries(task);
  const candidateMap = new Map();

  for (let qi = 0; qi < queries.length; qi++) {
    const q = queries[qi];
    const results = await searchYouTube(q);
    for (const r of results) {
      if (usedVideoIds.has(r.videoId)) continue;
      if (!candidateMap.has(r.videoId)) {
        const s = scoreCandidate(r, task);
        if (s > -500) candidateMap.set(r.videoId, { ...r, score: s, queryIndex: qi });
      }
    }

    const ranked = [...candidateMap.values()].sort((a, b) => b.score - a.score);
    // Stop querying early only if we already have an elite exact match;
    // otherwise also compare against acclaimed captioned EN visual channels!
    const threshold = task.isBonus ? 105 : 125;
    if (ranked.length >= 2 && ranked[0].score >= threshold) {
      break;
    }
    if (qi === 2 && ranked.length >= 3 && ranked[0].score >= 70) {
      break;
    }
  }

  const ranked = [...candidateMap.values()].sort((a, b) => b.score - a.score);
  let failedVerifies = 0;

  for (const cand of ranked.slice(0, 12)) {
    if (usedVideoIds.has(cand.videoId)) continue;
    const ok = await tripleVerify(cand.videoId);
    if (!ok) {
      failedVerifies++;
      continue;
    }
    // Re-check uniqueness right before claiming (concurrency safety)
    if (usedVideoIds.has(cand.videoId)) continue;
    usedVideoIds.add(cand.videoId);

    const language = detectLanguage(cand.title, cand.channel);
    const category = task.isBonus
      ? language === 'en'
        ? 'visual-animasi'
        : 'rumusan-bab'
      : 'subtopik-kssm';

    const record = {
      id: task.id,
      chapterId: task.chapter.id,
      ...(task.isBonus ? {} : { lessonId: task.lesson.id }),
      form: task.chapter.form,
      chapterNumber: task.chapter.number,
      videoId: cand.videoId,
      title: cleanText(cand.title),
      channel: cleanText(cand.channel),
      duration: cand.duration,
      durationSec: cand.durationSec,
      language,
      category,
      focusTip: cleanText(
        buildFocusTip({
          isBonus: task.isBonus,
          chapter: task.chapter,
          lesson: task.lesson,
          language,
        }),
      ),
      ...(cand.viewsLabel ? { viewsLabel: cand.viewsLabel } : {}),
      ...(cand.hasCaptions ? { hasCaptions: true } : {}),
    };

    return { record, score: Math.round(cand.score), failedVerifies };
  }

  return { record: null, score: 0, failedVerifies };
}

function writeOutputs(tasks, resultsById) {
  const ordered = tasks.map((t) => resultsById.get(t.id)).filter(Boolean);
  const f1 = ordered.filter((v) => v.form === 1);
  const f2 = ordered.filter((v) => v.form === 2);
  const f3 = ordered.filter((v) => v.form === 3);

  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosF1.ts'), renderFormFile(1, f1), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosF2.ts'), renderFormFile(2, f2), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosF3.ts'), renderFormFile(3, f3), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideos.ts'), renderIndexFile(), 'utf8');
  return { ordered, f1, f2, f3 };
}

async function main() {
  const chapters = extractChapters();
  const totalLessons = chapters.reduce((acc, c) => acc + c.lessons.length, 0);
  console.log(`Extracted ${chapters.length} chapters and ${totalLessons} lessons.`);
  if (chapters.length !== 32 || totalLessons !== 96) {
    throw new Error(`Expected 32 chapters & 96 lessons, got ${chapters.length} & ${totalLessons}`);
  }

  const refreshSet = parseRefreshArg();
  const resumeMode = process.argv.includes('--resume');
  const existingMap = refreshSet || resumeMode ? loadExistingVideosById() : new Map();

  const tasks = [];
  for (const ch of chapters) {
    for (const lesson of ch.lessons) {
      tasks.push({ id: lesson.id, chapter: ch, lesson, isBonus: false });
    }
    tasks.push({ id: `${ch.id}-bonus`, chapter: ch, lesson: null, isBonus: true });
  }

  const usedVideoIds = new Set();
  const resultsById = new Map();
  let totalFailedVerify = 0;

  if (refreshSet) {
    for (const [id, item] of existingMap.entries()) {
      if (!refreshSet.has(id)) {
        usedVideoIds.add(item.videoId);
        resultsById.set(id, item);
      }
    }
    console.log(`Refresh mode: keeping ${resultsById.size} existing videos, re-curating ${refreshSet.size}.`);
  } else if (resumeMode) {
    for (const [id, item] of existingMap.entries()) {
      usedVideoIds.add(item.videoId);
      resultsById.set(id, item);
    }
    console.log(`Resume mode: keeping ${resultsById.size} existing videos.`);
  }

  const pendingTasks = tasks.filter((t) => !resultsById.has(t.id));
  let completedCount = 0;

  await runPool(
    pendingTasks,
    async (task, i) => {
      const { record, score, failedVerifies } = await curateTask(task, usedVideoIds);
      totalFailedVerify += failedVerifies;
      completedCount++;
      if (record) {
        resultsById.set(task.id, record);
        console.log(
          `[${i + 1}/${pendingTasks.length}] OK ${record.id} (${record.language.toUpperCase()}${record.hasCaptions ? '+CC' : ''}, ${record.duration}, score=${score}) ${record.videoId} | ${record.channel} | ${record.title}`,
        );
      } else {
        console.warn(`[${i + 1}/${pendingTasks.length}] MISS ${task.id}`);
      }
      if (completedCount % 16 === 0) {
        writeOutputs(tasks, resultsById);
      }
    },
    CONCURRENCY,
  );

  // Order outputs deterministically matching curriculum order
  const { ordered, f1, f2, f3 } = writeOutputs(tasks, resultsById);

  // Audit metrics
  const seenIds = new Set();
  let duplicates = 0;
  for (const v of ordered) {
    if (seenIds.has(v.videoId)) duplicates++;
    seenIds.add(v.videoId);
  }
  const missingLessons = chapters
    .flatMap((c) => c.lessons.map((l) => l.id))
    .filter((id) => !resultsById.has(id));
  const missingBonuses = chapters
    .map((c) => `${c.id}-bonus`)
    .filter((id) => !resultsById.has(id));

  const bmCount = ordered.filter((v) => v.language === 'bm').length;
  const enCount = ordered.filter((v) => v.language === 'en').length;
  const ccCount = ordered.filter((v) => v.hasCaptions).length;
  const bonusVisual = ordered.filter((v) => !v.lessonId && v.category === 'visual-animasi').length;
  const bonusRumusan = ordered.filter((v) => !v.lessonId && v.category === 'rumusan-bab').length;

  let emDashCount = 0;
  for (const fn of [
    'youtubeVideos.ts',
    'youtubeVideosF1.ts',
    'youtubeVideosF2.ts',
    'youtubeVideosF3.ts',
  ]) {
    const content = fs.readFileSync(path.join(DATA_DIR, fn), 'utf8');
    const hits = content.match(/[\u2014\u2013]/g);
    if (hits) emDashCount += hits.length;
  }

  console.log('\n================ CURATION SUMMARY ================');
  console.log(`TOTAL_VIDEOS=${ordered.length}`);
  console.log(`F1=${f1.length}  F2=${f2.length}  F3=${f3.length}`);
  console.log(`BM=${bmCount}  EN=${enCount}  WITH_CAPTIONS=${ccCount}`);
  console.log(`BONUS_VISUAL=${bonusVisual}  BONUS_RUMUSAN=${bonusRumusan}`);
  console.log(`MISSING_LESSONS=${missingLessons.length}${missingLessons.length ? ' -> ' + missingLessons.join(',') : ''}`);
  console.log(`MISSING_BONUSES=${missingBonuses.length}${missingBonuses.length ? ' -> ' + missingBonuses.join(',') : ''}`);
  console.log(`DUPLICATES=${duplicates}`);
  console.log(`REJECTED_BY_VERIFY=${totalFailedVerify}`);
  console.log(`EM_DASH=${emDashCount}`);
  console.log('==================================================\n');

  if (missingLessons.length > 0 || duplicates > 0 || emDashCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
