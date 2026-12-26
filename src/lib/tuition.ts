import {
  computeChapterMastery,
  computeFormAverage,
  getUasaGrade,
  hasChapterAttempt,
  type UasaGradeResult,
} from './mastery';
import { getSmartNextAction } from './studyGuide';
import type {
  AppPreferences,
  Chapter,
  ChapterProgress,
  DailyPaceMinutes,
  QuizQuestion,
  ScientistAvatarId,
  ScientistRank,
  ShopItemId,
  UserProgress,
} from '../types/science';

export const SCIENTIST_RANKS: ScientistRank[] = [
  {
    id: 'pelatih-makmal',
    title: 'Pelatih Makmal',
    minXp: 0,
    nextMinXp: 150,
    badgeTone: 'primary',
  },
  {
    id: 'perantis-sains',
    title: 'Perantis Sains',
    minXp: 150,
    nextMinXp: 400,
    badgeTone: 'primary',
  },
  {
    id: 'saintis-muda',
    title: 'Saintis Muda',
    minXp: 400,
    nextMinXp: 800,
    badgeTone: 'f2',
  },
  {
    id: 'penyelidik-kssm',
    title: 'Penyelidik KSSM',
    minXp: 800,
    nextMinXp: 1400,
    badgeTone: 'f2',
  },
  {
    id: 'pakar-eksperimen',
    title: 'Pakar Eksperimen',
    minXp: 1400,
    nextMinXp: 2200,
    badgeTone: 'f3',
  },
  {
    id: 'profesor-skor-a',
    title: 'Profesor Skor A',
    minXp: 2200,
    nextMinXp: null,
    badgeTone: 'gold',
  },
];

export interface AvatarDefinition {
  id: ScientistAvatarId;
  name: string;
  subtitle: string;
  cost: number;
  tone: 'primary' | 'f2' | 'f3' | 'gold';
}

export const SCIENTIST_AVATARS: AvatarDefinition[] = [
  {
    id: 'atom',
    name: 'Atom Zamrud',
    subtitle: 'Avatar permulaan percuma untuk semua saintis.',
    cost: 0,
    tone: 'primary',
  },
  {
    id: 'microscope',
    name: 'Mikroskop Sel',
    subtitle: 'Lambang pemerhati teliti dalam makmal biologi.',
    cost: 50,
    tone: 'primary',
  },
  {
    id: 'flask',
    name: 'Kelalang Alkimia',
    subtitle: 'Simbol pakar tindak balas kimia dan asid-alkali.',
    cost: 75,
    tone: 'f2',
  },
  {
    id: 'rocket',
    name: 'Roket Orbit',
    subtitle: 'Peneroka angkasa lepas dan daya graviti.',
    cost: 100,
    tone: 'f3',
  },
  {
    id: 'dna',
    name: 'Heliks DNA',
    subtitle: 'Ikon penguasa genetik dan sains hayat.',
    cost: 120,
    tone: 'f2',
  },
  {
    id: 'crown',
    name: 'Mahkota Skor A',
    subtitle: 'Pengiktirafan untuk pemburu kecemerlangan UASA.',
    cost: 150,
    tone: 'gold',
  },
];

export interface ShopItemDefinition {
  id: ShopItemId;
  title: string;
  description: string;
  cost: number;
  kind: 'consumable' | 'avatar';
  avatarId?: ScientistAvatarId;
}

export const SHOP_ITEMS: ShopItemDefinition[] = [
  {
    id: 'streak-freeze',
    title: 'Pelindung Streak',
    description: 'Melindungi rekod hari belajar berturut-turut anda jika terlepas 1 hari.',
    cost: 60,
    kind: 'consumable',
  },
  {
    id: 'hint-pack',
    title: 'Pek 3 Token Petunjuk',
    description: 'Guna untuk buka kata kunci dalam Mod Bantu atau buang 1 pilihan salah dalam Boss Kuiz.',
    cost: 40,
    kind: 'consumable',
  },
  {
    id: 'avatar-microscope',
    title: 'Avatar Mikroskop Sel',
    description: 'Buka avatar Mikroskop Sel untuk dipaparkan di Peta Laluan A & Laporan.',
    cost: 50,
    kind: 'avatar',
    avatarId: 'microscope',
  },
  {
    id: 'avatar-flask',
    title: 'Avatar Kelalang Alkimia',
    description: 'Buka avatar Kelalang Alkimia untuk profil saintis anda.',
    cost: 75,
    kind: 'avatar',
    avatarId: 'flask',
  },
  {
    id: 'avatar-rocket',
    title: 'Avatar Roket Orbit',
    description: 'Buka avatar Roket Orbit untuk pencinta fizik & angkasa.',
    cost: 100,
    kind: 'avatar',
    avatarId: 'rocket',
  },
  {
    id: 'avatar-dna',
    title: 'Avatar Heliks DNA',
    description: 'Buka avatar Heliks DNA untuk profil saintis elit.',
    cost: 120,
    kind: 'avatar',
    avatarId: 'dna',
  },
  {
    id: 'avatar-crown',
    title: 'Avatar Mahkota Skor A',
    description: 'Avatar emas paling eksklusif untuk dibeli dengan syiling latihan percuma.',
    cost: 150,
    kind: 'avatar',
    avatarId: 'crown',
  },
];

export const DAILY_PACE_OPTIONS: Array<{
  minutes: DailyPaceMinutes;
  targetActivities: number;
  label: string;
  desc: string;
}> = [
  {
    minutes: 10,
    targetActivities: 3,
    label: 'Santai (10 minit/hari)',
    desc: 'Sesuai untuk bina tabiat ringan tanpa tekanan (3 aktiviti sehari).',
  },
  {
    minutes: 15,
    targetActivities: 5,
    label: 'Seimbang (15 minit/hari)',
    desc: 'Cadangan Cikgu untuk lonjak gred secara konsisten (5 aktiviti sehari).',
  },
  {
    minutes: 20,
    targetActivities: 8,
    label: 'Pecutan A (20 minit/hari)',
    desc: 'Untuk pelajar yang sedang bersiap menghadapi ujian tidak lama lagi (8 aktiviti sehari).',
  },
];

export function getDailyTargetForPace(minutes: DailyPaceMinutes): number {
  const match = DAILY_PACE_OPTIONS.find((item) => item.minutes === minutes);
  return match ? match.targetActivities : 5;
}

export function getScientistRank(xp: number): ScientistRank {
  const safeXp = Number.isFinite(xp) ? Math.max(0, Math.floor(xp)) : 0;
  let current = SCIENTIST_RANKS[0];
  for (const rank of SCIENTIST_RANKS) {
    if (safeXp >= rank.minXp) {
      current = rank;
    }
  }
  return current;
}

export function getRankProgressPercent(xp: number): number {
  const safeXp = Number.isFinite(xp) ? Math.max(0, Math.floor(xp)) : 0;
  const rank = getScientistRank(safeXp);
  if (rank.nextMinXp === null) return 100;
  const span = Math.max(1, rank.nextMinXp - rank.minXp);
  return Math.max(0, Math.min(100, Math.round(((safeXp - rank.minXp) / span) * 100)));
}

export interface PurchaseResult {
  ok: boolean;
  progress: UserProgress;
  message: string;
}

export function purchaseShopItem(progress: UserProgress, itemId: ShopItemId): PurchaseResult {
  const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
  if (!item) {
    return { ok: false, progress, message: 'Item kedai tidak dijumpai.' };
  }

  if (item.kind === 'avatar' && item.avatarId) {
    if (progress.ownedAvatars.includes(item.avatarId)) {
      return {
        ok: false,
        progress,
        message: 'Avatar ini sudah ada dalam koleksi anda.',
      };
    }
  }

  if (progress.coins < item.cost) {
    const needed = item.cost - progress.coins;
    return {
      ok: false,
      progress,
      message: `Syiling belum cukup. Anda perlukan ${needed} syiling lagi.`,
    };
  }

  const nextCoins = progress.coins - item.cost;

  if (item.id === 'streak-freeze') {
    return {
      ok: true,
      progress: {
        ...progress,
        coins: nextCoins,
        streakFreezes: (progress.streakFreezes ?? 0) + 1,
      },
      message: 'Berjaya beli 1 Pelindung Streak! Streak anda lebih selamat.',
    };
  }

  if (item.id === 'hint-pack') {
    return {
      ok: true,
      progress: {
        ...progress,
        coins: nextCoins,
        hintTokens: (progress.hintTokens ?? 0) + 3,
      },
      message: 'Berjaya tambah 3 Token Petunjuk!',
    };
  }

  if (item.kind === 'avatar' && item.avatarId) {
    return {
      ok: true,
      progress: {
        ...progress,
        coins: nextCoins,
        ownedAvatars: [...progress.ownedAvatars, item.avatarId],
        equippedAvatar: item.avatarId,
      },
      message: `Tahniah! ${item.title} dibuka dan terus dipakai.`,
    };
  }

  return { ok: false, progress, message: 'Pembelian tidak dapat diproses.' };
}

export function computeChapterStars(
  entry: ChapterProgress | undefined,
  chapter: Chapter,
): 0 | 1 | 2 | 3 {
  if (!entry) return 0;
  const mastery = computeChapterMastery(entry, chapter);
  const bossDone = Boolean(entry.bossCompleted);

  if (mastery >= 82 && bossDone) return 3;
  if (mastery >= 66 || (mastery >= 50 && bossDone)) return 2;
  if (mastery >= 25 || hasChapterAttempt(entry)) return 1;
  return 0;
}

export interface RoadToAProgressSummary {
  readinessPercent: number;
  projectedGrade: UasaGradeResult;
  nextGradeTargetPercent: number | null;
  nextGradeLabel: string | null;
  percentToNextGrade: number;
  totalStars: number;
  maxStars: number;
  bossesDefeated: number;
  masteredChapters: number;
  recommendedChapter: Chapter | null;
}

const GRADE_THRESHOLDS: Array<{ grade: UasaGradeResult['grade']; min: number }> = [
  { grade: 'E', min: 20 },
  { grade: 'D', min: 35 },
  { grade: 'C', min: 50 },
  { grade: 'B', min: 66 },
  { grade: 'A', min: 82 },
];

export function computeRoadToAProgress(
  chapters: Chapter[],
  progress: UserProgress,
  prefs?: AppPreferences,
): RoadToAProgressSummary {
  const readinessPercent = computeFormAverage(chapters, progress.chapters);
  const projectedGrade = getUasaGrade(readinessPercent);

  const nextThreshold = GRADE_THRESHOLDS.find((t) => t.min > readinessPercent) ?? null;

  let totalStars = 0;
  let bossesDefeated = 0;
  let masteredChapters = 0;

  for (const ch of chapters) {
    const entry = progress.chapters[ch.id];
    totalStars += computeChapterStars(entry, ch);
    if (entry?.bossCompleted) bossesDefeated += 1;
    if (computeChapterMastery(entry, ch) >= 82) masteredChapters += 1;
  }

  let recommendedChapter: Chapter | null = null;
  if (prefs && chapters.length > 0) {
    const smart = getSmartNextAction(progress, prefs, chapters);
    if (smart.chapterId) {
      recommendedChapter = chapters.find((ch) => ch.id === smart.chapterId) ?? null;
    }
  }
  if (!recommendedChapter && chapters.length > 0) {
    recommendedChapter =
      chapters.find((ch) => computeChapterMastery(progress.chapters[ch.id], ch) < 82) ??
      chapters[0];
  }

  return {
    readinessPercent,
    projectedGrade,
    nextGradeTargetPercent: nextThreshold ? nextThreshold.min : null,
    nextGradeLabel: nextThreshold ? nextThreshold.grade : null,
    percentToNextGrade: nextThreshold ? Math.max(0, nextThreshold.min - readinessPercent) : 0,
    totalStars,
    maxStars: chapters.length * 3,
    bossesDefeated,
    masteredChapters,
    recommendedChapter,
  };
}

export interface ScaffoldedPromptData {
  sentenceFrame: string;
  keywordChips: string[];
  canonicalKeywords: string[];
  hasKpsContext: boolean;
}

const DEFAULT_CONNECTOR_CHIPS = ['kerana', 'menyebabkan'];

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Membina rangka ayat berpandu dan cip kata kunci pemeriksa bagi soalan struktur Bahagian B/C.
 */
export function buildScaffoldedPromptData(question: QuizQuestion): ScaffoldedPromptData {
  const rawKeywords = question.keywords ?? [];
  const canonicalKeywords = rawKeywords
    .map((kw) => kw.split('/')[0].trim())
    .filter((kw) => kw.length > 0);

  const chipSet: string[] = [];
  for (const kw of canonicalKeywords) {
    if (!chipSet.some((existing) => existing.toLowerCase() === kw.toLowerCase())) {
      chipSet.push(kw);
    }
  }
  for (const connector of DEFAULT_CONNECTOR_CHIPS) {
    if (!chipSet.some((existing) => existing.toLowerCase() === connector.toLowerCase())) {
      chipSet.push(connector);
    }
  }

  let sentenceFrame = 'Fakta: [ ... ] kerana [ ... ] dan kesannya [ ... ].';
  const modelAnswer = question.modelAnswer?.trim() ?? '';

  if (modelAnswer.length >= 20) {
    let templated = modelAnswer;
    const sortedForReplace = canonicalKeywords
      .slice()
      .sort((a, b) => b.length - a.length);

    let replacedCount = 0;
    for (const kw of sortedForReplace) {
      const regex = new RegExp(escapeRegExp(kw), 'i');
      if (regex.test(templated)) {
        templated = templated.replace(regex, '[ ... ]');
        replacedCount += 1;
      }
    }

    sentenceFrame =
      replacedCount > 0
        ? templated
        : `Cadangan rangka: ${modelAnswer.slice(0, Math.min(48, Math.floor(modelAnswer.length * 0.45)))}... [ lengkapkan dengan kata kunci ].`;
  }

  const combinedText = `${question.prompt} ${modelAnswer}`.toLowerCase();
  const hasKpsContext =
    /\b(pm|pb|pd|pemboleh ubah|dimanipulasikan|bergerak balas|dimalarkan|hipotesis|inferens|pemerhatian)\b/.test(
      combinedText,
    );

  return {
    sentenceFrame,
    keywordChips: chipSet,
    canonicalKeywords,
    hasKpsContext,
  };
}

export function buildParentWhatsappReport(
  progress: UserProgress,
  prefs: AppPreferences,
  scopedChapters: Chapter[],
): string {
  const rank = getScientistRank(progress.xp);
  const road = computeRoadToAProgress(scopedChapters, progress, prefs);
  const formLabel =
    prefs.selectedForm === 'all'
      ? 'Semua Tingkatan (T1-T3)'
      : `Tingkatan ${prefs.selectedForm}`;

  const weakChapters = scopedChapters
    .filter((ch) => {
      const entry = progress.chapters[ch.id];
      const mastery = computeChapterMastery(entry, ch);
      const flagged = progress.diagnosticWeakIds.includes(ch.id);
      return flagged || (hasChapterAttempt(entry) && mastery < 60);
    })
    .slice(0, 3)
    .map((ch) => `T${ch.form} Bab ${ch.number}: ${ch.title}`);

  const lines = [
    `Laporan Tuisyen SainsMudah (${progress.studentName})`,
    `Pangkat Saintis: ${rank.title} (${progress.xp} XP)`,
    `Tingkatan Aktif: ${formLabel}`,
    `Anggaran Gred Latihan: ${road.projectedGrade.grade} (${road.readinessPercent}%) - ${road.projectedGrade.label}`,
    `Bab Dikuasai (>=82%): ${road.masteredChapters} / ${scopedChapters.length}`,
    `Boss Bab Ditumpaskan: ${road.bossesDefeated} / ${scopedChapters.length}`,
    `Bintang Peta: ${road.totalStars} / ${road.maxStars}`,
    `Streak Harian: ${progress.streakDays} hari`,
  ];

  if (weakChapters.length > 0) {
    lines.push(`Fokus Ulang Kaji: ${weakChapters.join(', ')}`);
  }

  lines.push(
    'Nota: Ini anggaran kendiri latihan aplikasi SainsMudah, bukan gred rasmi sekolah atau KPM.',
  );

  return lines.join('\n');
}
