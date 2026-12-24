#!/usr/bin/env node
/**
 * Live Bahasa Malaysia YouTube curation & triple-verification script for SainsMudah KSSM (F1-F3).
 * Zero npm dependencies (Node built-in fetch, fs, path, child_process).
 *
 * Outputs:
 *   src/data/youtubeVideosBmF1.ts (36 videos: 27 subtopik + 9 rumusan bab)
 *   src/data/youtubeVideosBmF2.ts (52 videos: 39 subtopik + 13 rumusan bab)
 *   src/data/youtubeVideosBmF3.ts (40 videos: 30 subtopik + 10 rumusan bab)
 *   Total: 128 verified BM videos (zero collision with existing 128 EN videoIds).
 */

import { execSync } from 'node:child_process';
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
const ACCEPT_LANGUAGE = 'ms-MY,ms;q=0.9,en;q=0.7';
const FETCH_TIMEOUT_MS = 12000;
const CONCURRENCY = 3;

const TRUSTED_BM_CHANNELS = [
  'cikgu teo',
  'etuisyen',
  'e-tuisyen',
  'cikgu rosmaini',
  'didiktv',
  'eduwebtv',
  'akademi youtuber',
  'ayu',
  'cikgu hailmi',
  'cikgu zazol',
  'cikgu azhar',
  'cikgu sains',
  'sains kssm',
  'cikgu fadzil',
  'cikgu syed',
  'cikgu amin',
  'cikgu suhaili',
  'cikgu nor',
  'cikgu siti',
  'cikgu aida',
  'cikgu alia',
  'cikgu fazli',
  'cikgu hanim',
  'cikgu zarina',
  'cikgu farah',
  'ptti',
  'mcplus',
  'cikgu shafiq',
  'cikgu nadia',
  'cikgu hana',
  'cikgu hafiz',
  'cikgu izwan',
  'cikgu azreen',
  'cikgu nurul',
  'pandai',
  'myguru',
  'cikgu romie',
  'teacher',
];

const REJECT_TITLE_PATTERNS = [
  /\b(official\s*mv|music\s*video|lyrics?|karaoke|lirik|lagu\s+raya)\b/i,
  /\b(minecraft|roblox|fortnite|gameplay|walkthrough|let's\s+play|valorant|pubg|mobile\s+legends)\b/i,
  /\b(prank|unboxing|reaction|full\s+movie|trailer|teaser|asmr|tiktok\s+compilation|mukbang|vlog)\b/i,
  /\b(podcast|livestream|live\s+stream|siaran\s+langsung)\b/i,
  /\b(sejarah\s+tingkatan|geografi\s+tingkatan|matematik\s+tingkatan|bahasa\s+melayu\s+tingkatan|akaun\s+tingkatan|ekonomi\s+tingkatan|perniagaan\s+tingkatan|pendidikan\s+islam|rbt\s+tingkatan|reka\s+bentuk\s+dan\s+teknologi|ask\s+tingkatan|psv\s+tingkatan|pjk\s+tingkatan)\b/i,
];

const UNPLAYABLE_EMBED_REGEX =
  /Video unavailable|Playback on other websites has been disabled|UNPLAYABLE|LOGIN_REQUIRED|AGE_CHECK_REQUIRED/i;

const BM_POSITIVE_REGEX =
  /\b(sains|tingkatan|ting\.?|bab|cikgu|kssm|dskp|tuisyen|etuisyen|didiktv|eduwebtv|akademi|nota|rumusan|ulangkaji|ulang\s*kaji|pdpr|pt3|uasa|kbat|eksperimen|ketumpatan|pengukuran|pembiakan|jirim|zarah|resapan|jadual\s*berkala|sebatian|campuran|pengasingan|udara|pembakaran|pencemaran|cahaya|pantulan|pembiasan|penyerakan|bumi|batuan|geobencana|biodiversiti|vertebrata|dikotomi|ekosistem|nutrisi|pencernaan|penyakit|keimunan|larutan|ampaian|keterlarutan|pembersihan\s*air|asid|alkali|peneutralan|elektrostatik|litar|bersiri|selari|elektromagnet|daya|tuas|tekanan|haba|bunyi|bintang|galaksi|sistem\s*suria|komet|asteroid|meteoroid|meteorit|rangsangan|gerak\s*balas|saraf|deria|tropisme|nastik|respirasi|pernafasan|alveolus|jantung|darah|transpirasi|xilem|floem|kereaktifan|logam|relau\s*bagas|termokimia|eksotermik|endotermik|pendawaian|fius|keradioaktifan|separuh\s*hayat|sinaran|matahari|suria|magnetosfera|penerokaan|angkasa|penderiaan\s*jauh|homeostasis|malaysia|tahun|dan|untuk|dengan|daripada|dalam|adalah|ialah|cara|jenis|ciri|fungsi|kesan|bahagian|soalan|latihan|pelajar)\b/i;

const ENGLISH_ONLY_REGEX =
  /\b(gcse|cbse|ncert|icse|neet|jee|middle school|crashcourse|amoeba sisters|fuseschool|cognito|kurzgesagt|ted-ed|khan academy|bozeman|freesciencelessons|explained in \d+ minutes|how it works|what is a)\b/i;

const LESSON_BM_QUERY_OVERRIDES = {
  'f1-3-l3': ['sains tingkatan 1 bab 3 kepentingan homeostasis cikgu teo', 'sains tingkatan 1 bab 3 homeostasis dalam haiwan dan tumbuhan kssm'],
  'f1-6-l2': ['sains tingkatan 1 bab 6 sebatian dan campuran cikgu teo', 'sains tingkatan 1 bab 6.2 campuran kssm'],
  'f2-12-l1': ['sains tingkatan 2 bab 12 sistem suria cikgu teo', 'sains tingkatan 2 bab 12 perbandingan jarak planet kssm'],
  'f2-13-l1': ['sains tingkatan 2 bab 13 meteoroid asteroid komet cikgu teo', 'sains tingkatan 2 bab 13.1 jasad lain dalam sistem suria kssm'],
  'f2-13-l2': ['sains tingkatan 2 bab 13 pergerakan meteoroid meteor meteorit', 'sains tingkatan 2 bab 13 meteoroid asteroid komet kssm'],
};

const STOPWORDS = new Set([
  'dan', 'vs', 'dengan', 'kepada', 'dalam', 'di', 'yang', 'untuk', 'dari',
  'daripada', 'atau', 'ini', 'itu', 'pada', 'ke', 'sebagai', 'secara',
  'antara', 'serta', 'lebih', 'lain', 'bagi', 'bab', 'sains', 'tingkatan',
  'kssm', 'unit', 'sistem', 'ciri', 'fungsi', 'proses', 'jenis',
]);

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
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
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
    const txt = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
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

function loadExistingEnVideoIds() {
  const ids = new Set();
  for (const fn of ['youtubeVideosF1.ts', 'youtubeVideosF2.ts', 'youtubeVideosF3.ts']) {
    const raw = fs.readFileSync(path.join(DATA_DIR, fn), 'utf8');
    for (const m of raw.matchAll(/videoId:\s*["']([A-Za-z0-9_-]{11})["']/g)) {
      ids.add(m[1]);
    }
  }
  return ids;
}

function loadGitBmSeeds() {
  const seeds = new Map();
  for (const f of [1, 2, 3]) {
    try {
      const raw = execSync(`git show 155e4cf:src/data/youtubeVideosF${f}.ts`, {
        cwd: ROOT,
        encoding: 'utf8',
      });
      const m = raw.match(/=\s*(\[[\s\S]*\]);\s*$/);
      if (!m) continue;
      const arr = Function(`"use strict"; return (${m[1]});`)();
      for (const v of arr) {
        if (v && v.lessonId && v.language === 'bm' && /^[A-Za-z0-9_-]{11}$/.test(v.videoId)) {
          seeds.set(v.lessonId, v);
        }
      }
    } catch {
      // Ignore if git commit unavailable
    }
  }
  return seeds;
}

function buildBmFocusTip({ isSummary, chapter, lesson }) {
  if (isSummary) {
    return `Penerangan Bahasa Malaysia untuk gambaran keseluruhan Bab ${chapter.number}: ${chapter.title}. Sesuai ditonton sebelum ulang kaji nota kilat & kuiz UASA.`;
  }
  const cleanTitle = cleanText(lesson.title);
  const t = cleanTitle.toLowerCase();
  if (/\b(vs|perbezaan)\b/.test(t)) {
    return `Penerangan BM: paus dan catat perbandingan ciri utama bagi ${cleanTitle}, kemudian bandingkan dengan kad istilah di bawah.`;
  }
  if (/\b(pengiraan|formula|hukum ohm|momen daya|kalori|kos tnb|separuh hayat|kerja|kuasa)\b/.test(t)) {
    return `Penerangan BM langkah demi langkah: ikut cara gantian rumus & unit bagi ${cleanTitle}. Paus video jika perlu menyalin langkah.`;
  }
  if (/\b(kitar|proses|mekanisme|perubahan|transformasi|aliran|pengekstrakan|percambahan)\b/.test(t)) {
    return `Penerangan BM: fokus pada urutan anak panah proses dalam ${cleanTitle}, kemudian semak semula pada infografik aliran di atas.`;
  }
  return `Penerangan Bahasa Malaysia mesra pelajar bagi ${cleanTitle}. Tonton perlahan-lahan dan padankan dengan kata kunci emas UASA dalam nota di bawah.`;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchWithRetry(url, options = {}, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if ((res.status >= 500 || res.status === 429) && attempt < retries) {
        try { await res.body?.cancel(); } catch {}
        await sleep(600 + attempt * 800);
        continue;
      }
      return res;
    } catch (err) {
      if (attempt < retries) {
        await sleep(500 + attempt * 700);
        continue;
      }
      throw err;
    }
  }
  throw new Error('fetchWithRetry exhausted');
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
    try { await oeRes.body?.cancel(); } catch {}
    const thOk = thRes.status === 200;
    try { await thRes.body?.cancel(); } catch {}

    let emOk = false;
    if (emRes.status === 200) {
      const emBody = await emRes.text();
      emOk = !UNPLAYABLE_EMBED_REGEX.test(emBody);
    } else {
      try { await emRes.body?.cancel(); } catch {}
    }

    const ok = oeOk && emOk && thOk;
    verifyCache.set(videoId, ok);
    return ok;
  } catch {
    verifyCache.set(videoId, false);
    return false;
  }
}

const searchCache = new Map();
const cookieJar = new Map();
let consecutiveBlocks = 0;

function storeCookies(res) {
  const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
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
    await sleep(attempt === 0 ? 350 + Math.floor(Math.random() * 250) : 3500);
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
        try { await res.body?.cancel(); } catch {}
        res = null;
        if (attempt === 0) continue;
      }
      break;
    } catch {
      res = null;
    }
  }

  if (!res || !res.ok) {
    consecutiveBlocks++;
    if (consecutiveBlocks >= 5) {
      throw new Error('YouTube rate-limited consecutive search requests. Stopping without fabricating IDs.');
    }
    return [];
  }

  const html = await res.text();
  if (/sorry\/index|Our systems have detected unusual traffic/i.test(html)) {
    consecutiveBlocks++;
    if (consecutiveBlocks >= 3) {
      throw new Error('YouTube returned unusual-traffic/CAPTCHA gate. Stopping without fabricating IDs.');
    }
    return [];
  }

  consecutiveBlocks = 0;
  const match = html.match(/var ytInitialData = (\{.+?\});<\/script>/s);
  if (!match) return [];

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
      const hasCaptions = badges.some((b) => {
        const lbl =
          b?.metadataBadgeRenderer?.label ||
          b?.metadataBadgeRenderer?.tooltip ||
          b?.metadataBadgeRenderer?.style ||
          '';
        return /\b(cc|subtitles?|closed captions?|sari kata)\b/i.test(String(lbl));
      });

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

function scoreBmCandidate(cand, task) {
  const { chapter, lesson, isSummary } = task;
  const titleClean = cleanText(cand.title);
  const channelClean = cleanText(cand.channel);
  const titleLower = titleClean.toLowerCase();
  const channelLower = channelClean.toLowerCase();

  if (!/^[A-Za-z0-9_-]{11}$/.test(cand.videoId)) return -999;
  if (!cand.durationSec || cand.durationSec < 90 || cand.durationSec > 2350) return -999;
  if (REJECT_TITLE_PATTERNS.some((re) => re.test(titleLower))) return -999;
  if (ENGLISH_ONLY_REGEX.test(titleLower) || ENGLISH_ONLY_REGEX.test(channelLower)) return -999;

  // Must carry BM / Malaysian KSSM marker in title or channel
  const isTrustedBm = TRUSTED_BM_CHANNELS.some((c) => channelLower.includes(c));
  const hasBmMarker = BM_POSITIVE_REGEX.test(`${titleLower} ${channelLower}`);
  if (!hasBmMarker && !isTrustedBm) return -999;

  let score = 0;
  if (isTrustedBm) score += 38;
  if (/\bsains\b/.test(titleLower)) score += 20;
  if (/\b(kssm|pt3|uasa|didiktv|etuisyen|cikgu)\b/.test(`${titleLower} ${channelLower}`)) score += 22;

  // Prefer matching Form (Tingkatan 1/2/3)
  const formRegex = new RegExp(`\\b(tingkatan\\s*${chapter.form}|ting\\.?\\s*${chapter.form}|t${chapter.form}|f${chapter.form})\\b`, 'i');
  const wrongFormRegex = new RegExp(`\\b(tingkatan\\s*[${[1, 2, 3].filter((x) => x !== chapter.form).join('')}]|t[${[1, 2, 3].filter((x) => x !== chapter.form).join('')}])\\b`, 'i');
  if (formRegex.test(titleLower)) score += 30;
  else if (wrongFormRegex.test(titleLower)) score -= 50;

  // Prefer matching Chapter number
  const babRegex = new RegExp(`\\bbab\\s*${chapter.number}(\\D|$)`, 'i');
  if (babRegex.test(titleLower)) score += 28;

  // Keyword hits from chapter / lesson title
  const targetText = isSummary ? chapter.title : `${lesson.title} ${chapter.title}`;
  const words = [...new Set(normalizeWords(targetText))];
  let hits = 0;
  for (const w of words) {
    if (titleLower.includes(w)) hits++;
  }
  score += Math.min(48, hits * 10);

  if (hits === 0 && !babRegex.test(titleLower)) {
    return -999;
  }

  // Prefer summary/overview cues for chapter rumusan slot
  if (isSummary) {
    if (/\b(rumusan|keseluruhan|ulang\s*kaji|ulangkaji|nota\s*ringkas|peta\s*minda|part\s*1|etuisyen|didiktv|tuisyen|penuh)\b/i.test(titleLower)) {
      score += 22;
    }
    if (cand.durationSec >= 240 && cand.durationSec <= 1800) score += 14;
  } else {
    if (cand.durationSec >= 180 && cand.durationSec <= 1500) score += 12;
  }

  // Prefer shorter watchable videos over >30m recordings
  if (cand.durationSec > 1800) score -= 12;
  if (cand.views > 0) {
    score += Math.min(18, Math.log10(Math.max(1, cand.views)) * 3.0);
  }
  if (cand.hasCaptions) score += 6;

  // Avoid quiz-only or answer-sheet-only videos
  if (/\b(jawapan\s+buku|soalan\s+ramalan|skema\s+jawapan|buku\s+teks\s+muka\s+surat)\b/i.test(titleLower)) {
    score -= 28;
  }

  return score;
}

function buildQueries(task) {
  const { chapter, lesson, isSummary } = task;
  if (isSummary) {
    return [
      `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${chapter.title} rumusan ulang kaji KSSM`,
      `[eTuisyen] Tingkatan ${chapter.form} Sains Bab ${chapter.number} ${chapter.title}`,
      `Sains Tingkatan ${chapter.form} Bab ${chapter.number} DidikTV KPM`,
      `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${chapter.title} cikgu`,
    ];
  }
  const overrides = LESSON_BM_QUERY_OVERRIDES[lesson.id];
  const base = overrides ? [...overrides] : [];
  base.push(
    `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${lesson.title} KSSM`,
    `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${chapter.title} cikgu teo`,
    `Sains Tingkatan ${chapter.form} Bab ${chapter.number} ${lesson.title} bahasa melayu`,
  );
  return base;
}

function escapeTsString(str) {
  return JSON.stringify(cleanText(str));
}

function renderFormFile(form, items) {
  const varName = `youtubeVideosBmF${form}`;
  const lines = [
    `import type { CuratedYouTubeVideo } from './youtubeVideos';`,
    ``,
    `// Video Bahasa Malaysia KSSM - disahkan hidup 3x oleh scripts/curate-bm-youtube-videos.mjs`,
    `export const ${varName}: CuratedYouTubeVideo[] = [`,
  ];
  for (const v of items) {
    lines.push(`  {`);
    lines.push(`    id: ${escapeTsString(v.id)},`);
    lines.push(`    chapterId: ${escapeTsString(v.chapterId)},`);
    if (v.lessonId) lines.push(`    lessonId: ${escapeTsString(v.lessonId)},`);
    lines.push(`    form: ${v.form},`);
    lines.push(`    chapterNumber: ${v.chapterNumber},`);
    lines.push(`    videoId: ${escapeTsString(v.videoId)},`);
    lines.push(`    title: ${escapeTsString(v.title)},`);
    lines.push(`    channel: ${escapeTsString(v.channel)},`);
    lines.push(`    duration: ${escapeTsString(v.duration)},`);
    lines.push(`    durationSec: ${v.durationSec},`);
    lines.push(`    language: "bm",`);
    lines.push(`    category: ${escapeTsString(v.category)},`);
    lines.push(`    focusTip: ${escapeTsString(v.focusTip)},`);
    if (v.viewsLabel) lines.push(`    viewsLabel: ${escapeTsString(v.viewsLabel)},`);
    if (v.hasCaptions) lines.push(`    hasCaptions: true,`);
    lines.push(`  },`);
  }
  lines.push(`];`, ``);
  return lines.join('\n');
}

function writeOutputs(tasks, resultsById) {
  const ordered = tasks.map((t) => resultsById.get(t.id)).filter(Boolean);
  const f1 = ordered.filter((v) => v.form === 1);
  const f2 = ordered.filter((v) => v.form === 2);
  const f3 = ordered.filter((v) => v.form === 3);
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosBmF1.ts'), renderFormFile(1, f1), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosBmF2.ts'), renderFormFile(2, f2), 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'youtubeVideosBmF3.ts'), renderFormFile(3, f3), 'utf8');
  return { ordered, f1, f2, f3 };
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

async function curateBmTask(task, usedVideoIds) {
  const queries = buildQueries(task);
  const candidateMap = new Map();

  for (let qi = 0; qi < queries.length; qi++) {
    const results = await searchYouTube(queries[qi]);
    for (const r of results) {
      if (usedVideoIds.has(r.videoId)) continue;
      if (!candidateMap.has(r.videoId)) {
        const s = scoreBmCandidate(r, task);
        if (s > -500) candidateMap.set(r.videoId, { ...r, score: s });
      }
    }
    const ranked = [...candidateMap.values()].sort((a, b) => b.score - a.score);
    if (ranked.length >= 2 && ranked[0].score >= 108) break;
    if (qi >= 2 && ranked.length >= 1 && ranked[0].score >= 65) break;
  }

  const ranked = [...candidateMap.values()].sort((a, b) => b.score - a.score);
  for (const cand of ranked.slice(0, 14)) {
    if (usedVideoIds.has(cand.videoId)) continue;
    const ok = await tripleVerify(cand.videoId);
    if (!ok) continue;
    if (usedVideoIds.has(cand.videoId)) continue;
    usedVideoIds.add(cand.videoId);

    const record = {
      id: task.id,
      chapterId: task.chapter.id,
      ...(task.isSummary ? {} : { lessonId: task.lesson.id }),
      form: task.chapter.form,
      chapterNumber: task.chapter.number,
      videoId: cand.videoId,
      title: cleanText(cand.title),
      channel: cleanText(cand.channel),
      duration: cand.duration,
      durationSec: cand.durationSec,
      language: 'bm',
      category: task.isSummary ? 'rumusan-bab' : 'subtopik-kssm',
      focusTip: cleanText(buildBmFocusTip(task)),
      ...(cand.viewsLabel ? { viewsLabel: cand.viewsLabel } : {}),
      ...(cand.hasCaptions ? { hasCaptions: true } : {}),
    };
    return { record, score: Math.round(cand.score) };
  }
  return { record: null, score: 0 };
}

async function main() {
  const chapters = extractChapters();
  const enVideoIds = loadExistingEnVideoIds();
  const gitSeeds = loadGitBmSeeds();
  console.log(`Loaded ${chapters.length} chapters, ${enVideoIds.size} forbidden EN videoIds, ${gitSeeds.size} BM lesson seeds from git 155e4cf.`);

  const tasks = [];
  for (const ch of chapters) {
    for (const lesson of ch.lessons) {
      tasks.push({ id: `${lesson.id}-bm`, key: lesson.id, chapter: ch, lesson, isSummary: false });
    }
    tasks.push({ id: `${ch.id}-bm-rumusan`, key: `${ch.id}-bm-rumusan`, chapter: ch, lesson: null, isSummary: true });
  }

  const usedVideoIds = new Set(enVideoIds);
  const resultsById = new Map();

  // Phase 1: Triple-verify git seeds in parallel pool
  const seedTasks = tasks.filter((t) => !t.isSummary && gitSeeds.has(t.lesson.id));
  let seedOk = 0;
  let seedFail = 0;
  await runPool(
    seedTasks,
    async (task) => {
      const seed = gitSeeds.get(task.lesson.id);
      if (usedVideoIds.has(seed.videoId)) {
        seedFail++;
        return;
      }
      if (seed.durationSec < 60 || seed.durationSec > 2400) {
        seedFail++;
        return;
      }
      const ok = await tripleVerify(seed.videoId);
      if (!ok || usedVideoIds.has(seed.videoId)) {
        seedFail++;
        return;
      }
      usedVideoIds.add(seed.videoId);
      resultsById.set(task.id, {
        id: task.id,
        chapterId: task.chapter.id,
        lessonId: task.lesson.id,
        form: task.chapter.form,
        chapterNumber: task.chapter.number,
        videoId: seed.videoId,
        title: cleanText(seed.title),
        channel: cleanText(seed.channel),
        duration: formatDuration(seed.durationSec),
        durationSec: seed.durationSec,
        language: 'bm',
        category: 'subtopik-kssm',
        focusTip: cleanText(buildBmFocusTip(task)),
        ...(seed.viewsLabel ? { viewsLabel: cleanText(seed.viewsLabel) } : {}),
        ...(seed.hasCaptions ? { hasCaptions: true } : {}),
      });
      seedOk++;
    },
    6,
  );
  console.log(`Phase 1 complete: ${seedOk} seeds triple-verified OK, ${seedFail} failed/collided.`);

  // Phase 2: Live-search YouTube for missing BM lessons + all 32 BM chapter summaries
  const pending = tasks.filter((t) => !resultsById.has(t.id));
  console.log(`Phase 2: Live-searching ${pending.length} BM slots...`);
  let done = 0;
  await runPool(
    pending,
    async (task, i) => {
      const { record, score } = await curateBmTask(task, usedVideoIds);
      done++;
      if (record) {
        resultsById.set(task.id, record);
        console.log(`[${i + 1}/${pending.length}] OK ${record.id} (${record.duration}, score=${score}) ${record.videoId} | ${record.channel} | ${record.title}`);
      } else {
        console.warn(`[${i + 1}/${pending.length}] MISS ${task.id}`);
      }
      if (done % 10 === 0) writeOutputs(tasks, resultsById);
    },
    2,
  );

  const { ordered, f1, f2, f3 } = writeOutputs(tasks, resultsById);
  const missingLessons = tasks.filter((t) => !t.isSummary && !resultsById.has(t.id)).map((t) => t.id);
  const missingChapters = tasks.filter((t) => t.isSummary && !resultsById.has(t.id)).map((t) => t.id);

  const bmIds = new Set();
  let dupes = 0;
  let enCollisions = 0;
  for (const v of ordered) {
    if (bmIds.has(v.videoId)) dupes++;
    if (enVideoIds.has(v.videoId)) enCollisions++;
    bmIds.add(v.videoId);
  }

  let emDashCount = 0;
  for (const fn of ['youtubeVideosBmF1.ts', 'youtubeVideosBmF2.ts', 'youtubeVideosBmF3.ts']) {
    const content = fs.readFileSync(path.join(DATA_DIR, fn), 'utf8');
    const hits = content.match(/[\u2014\u2013]/g);
    if (hits) emDashCount += hits.length;
  }

  console.log('\n================ BM CURATION SUMMARY ================');
  console.log(`TOTAL_BM=${ordered.length}`);
  console.log(`F1=${f1.length}  F2=${f2.length}  F3=${f3.length}`);
  console.log(`MISSING_LESSONS=${missingLessons.length}${missingLessons.length ? ' -> ' + missingLessons.join(',') : ''}`);
  console.log(`MISSING_CHAPTERS=${missingChapters.length}${missingChapters.length ? ' -> ' + missingChapters.join(',') : ''}`);
  console.log(`DUPLICATES=${dupes}  EN_COLLISIONS=${enCollisions}  EM_DASH=${emDashCount}`);
  console.log('=====================================================\n');

  if (missingLessons.length > 0 || missingChapters.length > 0 || dupes > 0 || enCollisions > 0 || emDashCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
