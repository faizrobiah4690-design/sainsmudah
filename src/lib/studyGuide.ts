import {
  computeChapterMastery,
  computeFormAverage,
  hasChapterAttempt,
} from './mastery';
import type {
  AppPreferences,
  Chapter,
  FormLevel,
  UserProgress,
} from '../types/science';

export interface SmartNextAction {
  kind: 'resume' | 'rescue' | 'start' | 'uasa';
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  to: string;
  chapterId?: string;
  progressPercent?: number;
}

export interface QuickStartStep {
  id: 'choose-form' | 'pick-focus' | 'learn-visual' | 'track-progress';
  stepNumber: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  durationLabel: string;
  ctaLabel: string;
  to: string;
  completed: boolean;
  statusText: string;
}

export type QuickSearchCategory = 'bab' | 'makmal' | 'permainan' | 'halaman';

export interface QuickSearchItem {
  id: string;
  category: QuickSearchCategory;
  title: string;
  subtitle: string;
  to: string;
  keywords: string;
  form?: FormLevel;
}

const STARTER_PAGE_ITEMS: QuickSearchItem[] = [
  {
    id: 'halaman-panduan-mula',
    category: 'halaman',
    title: 'Panduan Mula Pantas',
    subtitle: 'Langkah demi langkah untuk mula belajar di SainsMudah',
    to: '/info#mula',
    keywords: 'panduan mula pantas cara guna orientasi langkah pertama bantuan',
  },
  {
    id: 'halaman-kurikulum',
    category: 'halaman',
    title: 'Kurikulum Sains',
    subtitle: 'Semua bab Tingkatan 1, 2 dan 3 dengan nota bergambar',
    to: '/kurikulum',
    keywords: 'kurikulum bab silibus kssm tingkatan 1 2 3 nota senarai',
  },
  {
    id: 'halaman-diagnostik',
    category: 'halaman',
    title: 'Ujian Diagnostik',
    subtitle: 'Kesan bab yang perlu ulang kaji sebelum mula belajar',
    to: '/diagnostik',
    keywords: 'diagnostik ujian kendiri kesan lemah fokus ulang kaji',
  },
  {
    id: 'halaman-video',
    category: 'halaman',
    title: 'Video Dwi-Bahasa',
    subtitle: 'Koleksi video penerangan Sains KSSM dalam BM dan BI',
    to: '/video',
    keywords: 'video youtube dwi-bahasa dlp penerangan tonton',
  },
  {
    id: 'halaman-makmal',
    category: 'halaman',
    title: 'Makmal Maya',
    subtitle: 'Simulasi eksperimen Sains interaktif terus di pelayar',
    to: '/makmal',
    keywords: 'makmal maya eksperimen simulasi amali virtual lab',
  },
  {
    id: 'halaman-permainan',
    category: 'halaman',
    title: 'Arked Permainan',
    subtitle: 'Belajar konsep Sains melalui cabaran permainan interaktif',
    to: '/permainan',
    keywords: 'permainan game arked kembara saintis main belajar',
  },
  {
    id: 'halaman-cabaran',
    category: 'halaman',
    title: 'Cabaran Kuiz Kilat',
    subtitle: 'Latihan pantas dan perlawanan kuiz untuk asah ingatan',
    to: '/cabaran',
    keywords: 'cabaran kuiz kilat laju sainsbot latihan pantas',
  },
  {
    id: 'halaman-uasa',
    category: 'halaman',
    title: 'Simulator UASA',
    subtitle: 'Latihan format Bahagian A, B dan C mengikut gred semasa',
    to: '/uasa',
    keywords: 'uasa simulator peperiksaan latihan bahagian a b c markah gred',
  },
  {
    id: 'halaman-formula',
    category: 'halaman',
    title: 'Kalkulator Formula',
    subtitle: 'Kira ketumpatan, daya, tekanan, haba dan elektrik dengan langkah',
    to: '/alatan?tab=formula',
    keywords: 'kalkulator formula kiraan matematik sains ketumpatan daya laju alatan',
  },
  {
    id: 'halaman-kps',
    category: 'halaman',
    title: 'Jurulatih KPS',
    subtitle: 'Latihan mengenal pasti PM, PB dan PD dalam eksperimen',
    to: '/alatan?tab=kps',
    keywords: 'kps jurulatih pemboleh ubah pm pb pd eksperimen hipotesis alatan',
  },
  {
    id: 'halaman-kad',
    category: 'halaman',
    title: 'Kad Imbas Mnemonik',
    subtitle: 'Ulang kaji istilah dan formula penting dengan teknik ingat cepat',
    to: '/alatan?tab=kad',
    keywords: 'kad imbas flashcard mnemonik istilah hafal ulang kaji alatan',
  },
  {
    id: 'halaman-kemajuan',
    category: 'halaman',
    title: 'Kad Laporan & Profil',
    subtitle: 'Pantau penguasaan bab, anggaran PBD dan sandaran JSON',
    to: '/kemajuan',
    keywords: 'kemajuan kad laporan profil pbd prestasi sandaran json eksport',
  },
  {
    id: 'halaman-panduan-ibu-bapa',
    category: 'halaman',
    title: 'Panduan Ibu Bapa & Privasi',
    subtitle: 'Cara menyokong pembelajaran anak dan maklumat storan tempatan',
    to: '/info#panduan',
    keywords: 'panduan ibu bapa privasi faq info storan tempatan bantuan',
  },
];

const RECOMMENDED_DEFAULT_IDS = [
  'halaman-panduan-mula',
  'halaman-diagnostik',
  'halaman-kurikulum',
  'halaman-makmal',
  'halaman-uasa',
  'halaman-formula',
];

function getScopedChapters(chapters: Chapter[], selectedForm: FormLevel | 'all'): Chapter[] {
  if (selectedForm === 'all') return chapters;
  const filtered = chapters.filter((ch) => ch.form === selectedForm);
  return filtered.length > 0 ? filtered : chapters;
}

/**
 * Menentukan satu tindakan belajar seterusnya yang paling relevan berdasarkan rekod sebenar pelajar.
 */
export function getSmartNextAction(
  progress: UserProgress,
  prefs: AppPreferences,
  chapters: Chapter[],
): SmartNextAction {
  const scoped = getScopedChapters(chapters, prefs.selectedForm);

  if (scoped.length === 0) {
    return {
      kind: 'start',
      badge: 'Cadangan Mula',
      title: 'Teroka Kurikulum Sains',
      subtitle: 'Mulakan langkah pertama dengan nota bergambar, analogi mudah dan latihan bertahap.',
      ctaLabel: 'Buka Kurikulum',
      to: '/kurikulum',
    };
  }

  const resumeCandidates = scoped
    .map((chapter) => {
      const entry = progress.chapters[chapter.id];
      return {
        chapter,
        entry,
        mastery: computeChapterMastery(entry, chapter),
      };
    })
    .filter(({ entry, mastery }) => hasChapterAttempt(entry) && mastery < 82)
    .sort((a, b) => {
      const dateA = a.entry?.lastVisited ?? '';
      const dateB = b.entry?.lastVisited ?? '';
      if (dateB !== dateA) {
        return dateB > dateA ? 1 : -1;
      }
      return b.mastery - a.mastery;
    });

  if (resumeCandidates.length > 0) {
    const top = resumeCandidates[0];
    return {
      kind: 'resume',
      badge: 'Sambung Belajar',
      title: `T${top.chapter.form} Bab ${top.chapter.number}: ${top.chapter.title}`,
      subtitle: `Penguasaan semasa ${top.mastery}%. Teruskan baca nota, makmal atau kuiz bab ini.`,
      ctaLabel: 'Sambung Bab Ini',
      to: `/bab/${top.chapter.id}`,
      chapterId: top.chapter.id,
      progressPercent: top.mastery,
    };
  }

  const weakSet = new Set(progress.diagnosticWeakIds);
  const rescueChapter = scoped.find(
    (chapter) =>
      weakSet.has(chapter.id) &&
      computeChapterMastery(progress.chapters[chapter.id], chapter) < 82,
  );

  if (rescueChapter) {
    const mastery = computeChapterMastery(progress.chapters[rescueChapter.id], rescueChapter);
    return {
      kind: 'rescue',
      badge: 'Keutamaan Ulang Kaji',
      title: `T${rescueChapter.form} Bab ${rescueChapter.number}: ${rescueChapter.title}`,
      subtitle: 'Ditanda perlu ulang kaji daripada diagnostik. Mula dengan nota visual ringkas.',
      ctaLabel: 'Ulang Kaji Bab Ini',
      to: `/bab/${rescueChapter.id}`,
      chapterId: rescueChapter.id,
      progressPercent: mastery,
    };
  }

  const avgMastery = computeFormAverage(scoped, progress.chapters);
  const hasUasaGradeA = progress.uasaHistory.some((attempt) => attempt.grade === 'A');

  if (avgMastery >= 75 && !hasUasaGradeA) {
    return {
      kind: 'uasa',
      badge: 'Sedia Uji Diri',
      title: 'Cuba Simulator Latihan UASA',
      subtitle: 'Penguasaan bab anda sudah tinggi. Uji diri dengan format Bahagian A, B dan C.',
      ctaLabel: 'Mula Latihan UASA',
      to: '/uasa',
    };
  }

  const firstUntouched = scoped.find((chapter) => !hasChapterAttempt(progress.chapters[chapter.id]));
  const startChapter = firstUntouched ?? scoped[0] ?? chapters[0];
  const startMastery = computeChapterMastery(progress.chapters[startChapter.id], startChapter);

  return {
    kind: 'start',
    badge: 'Cadangan Mula',
    title: `T${startChapter.form} Bab ${startChapter.number}: ${startChapter.title}`,
    subtitle: 'Mulakan langkah pertama dengan nota bergambar, analogi mudah dan latihan bertahap.',
    ctaLabel: 'Buka Bab Pertama',
    to: `/bab/${startChapter.id}`,
    chapterId: startChapter.id,
    progressPercent: startMastery,
  };
}

/**
 * Membina senarai semak mula pantas 4 langkah berdasarkan status kemajuan sebenar sahaja.
 */
export function getQuickStartChecklist(
  progress: UserProgress,
  prefs: AppPreferences,
  chapters: Chapter[],
): QuickStartStep[] {
  const chapterEntries = Object.values(progress.chapters);
  const openedChapterCount = Object.keys(progress.chapters).length;
  const visualChaptersCount = chapterEntries.filter(
    (entry) => entry.lessonsRead.length > 0 || entry.labCompleted,
  ).length;
  const answeredQuizCount = chapterEntries.reduce(
    (sum, entry) => sum + Object.keys(entry.quizAnswers).length,
    0,
  );
  const uasaCount = progress.uasaHistory.length;

  const step1Done = prefs.selectedForm !== 'all';
  const step2Done = progress.diagnosticCompleted || openedChapterCount > 0;
  const step3Done = visualChaptersCount > 0;
  const step4Done = answeredQuizCount > 0 || uasaCount > 0;

  let step2Status = 'Belum bermula';
  if (progress.diagnosticCompleted) {
    step2Status = 'Diagnostik selesai';
  } else if (openedChapterCount > 0) {
    step2Status = `${openedChapterCount} bab telah dibuka`;
  }

  const step3Status = step3Done
    ? `${visualChaptersCount} bab telah dipelajari`
    : 'Belum ada nota atau makmal selesai';

  let step4Status = 'Belum ada kuiz atau UASA direkod';
  if (uasaCount > 0) {
    step4Status = `${uasaCount} percubaan UASA direkod`;
  } else if (answeredQuizCount > 0) {
    step4Status = `${answeredQuizCount} soalan kuiz dijawab`;
  }

  const nextAction = getSmartNextAction(progress, prefs, chapters);

  return [
    {
      id: 'choose-form',
      stepNumber: 1,
      title: 'Pilih Tingkatan Anda',
      description: 'Tapis bab, video dan latihan mengikut Tingkatan 1, 2 atau 3 supaya fokus belajar lebih tersusun.',
      durationLabel: '10 saat',
      ctaLabel: 'Pilih Tingkatan',
      to: '/#pilih-tingkatan',
      completed: step1Done,
      statusText: step1Done ? `Tingkatan ${prefs.selectedForm} aktif` : 'Pilih T1, T2 atau T3',
    },
    {
      id: 'pick-focus',
      stepNumber: 2,
      title: 'Kenal Pasti Bab Keutamaan',
      description: 'Ambil ujian diagnostik ringkas untuk kesan bab yang perlu perhatian atau buka bab pilihan anda.',
      durationLabel: '3 - 5 minit',
      ctaLabel: 'Ambil Diagnostik',
      to: '/diagnostik',
      completed: step2Done,
      statusText: step2Status,
    },
    {
      id: 'learn-visual',
      stepNumber: 3,
      title: 'Belajar Melalui Nota & Makmal',
      description: 'Baca satu nota mikro bergambar atau lengkapkan satu makmal maya untuk faham konsep dengan jelas.',
      durationLabel: '5 minit',
      ctaLabel: 'Buka Bab & Makmal',
      to: nextAction.to,
      completed: step3Done,
      statusText: step3Status,
    },
    {
      id: 'track-progress',
      stepNumber: 4,
      title: 'Uji Diri & Jejak Kemajuan',
      description: 'Jawab kuiz bab atau cuba Simulator Latihan UASA untuk mendapatkan rekod penguasaan sebenar.',
      durationLabel: '5 minit',
      ctaLabel: 'Cuba Latihan UASA',
      to: '/uasa',
      completed: step4Done,
      statusText: step4Status,
    },
  ];
}

/**
 * Membina indeks carian pantas untuk halaman teras, bab, makmal maya dan permainan Sains.
 */
export function buildSearchIndex(
  chapters: Chapter[],
  labs: Array<{ id: string; title: string; subtitle?: string; form: FormLevel }>,
  games: Array<{ id: string; title: string; genre: string; tagline?: string; form?: FormLevel }>,
): QuickSearchItem[] {
  const chapterItems: QuickSearchItem[] = chapters.map((ch) => ({
    id: `bab-${ch.id}`,
    category: 'bab',
    title: `T${ch.form} Bab ${ch.number}: ${ch.title}`,
    subtitle: `${ch.titleEn} - ${ch.theme}`,
    to: `/bab/${ch.id}`,
    form: ch.form,
    keywords: [
      `bab ${ch.number}`,
      `t${ch.form}`,
      `tingkatan ${ch.form}`,
      `t${ch.form} bab ${ch.number}`,
      `tingkatan ${ch.form} bab ${ch.number}`,
      ch.title,
      ch.titleEn,
      ch.theme,
      ch.bigIdea,
      ...ch.lessons.map((lesson) => lesson.title),
    ].join(' '),
  }));

  const labItems: QuickSearchItem[] = labs.map((lab) => ({
    id: `makmal-${lab.id}`,
    category: 'makmal',
    title: lab.title,
    subtitle: lab.subtitle
      ? `Makmal T${lab.form} - ${lab.subtitle}`
      : `Makmal Maya Tingkatan ${lab.form}`,
    to: `/makmal?lab=${lab.id}`,
    form: lab.form,
    keywords: [
      'makmal',
      'lab',
      'eksperimen',
      'simulasi',
      `t${lab.form}`,
      `tingkatan ${lab.form}`,
      lab.id,
      lab.title,
      lab.subtitle ?? '',
    ].join(' '),
  }));

  const gameItems: QuickSearchItem[] = games.map((game) => ({
    id: `permainan-${game.id}`,
    category: 'permainan',
    title: game.title,
    subtitle: game.tagline ? `${game.genre} - ${game.tagline}` : game.genre,
    to: `/permainan/${game.id}`,
    form: game.form,
    keywords: [
      'permainan',
      'game',
      'arked',
      'kuiz',
      game.genre,
      game.id,
      game.title,
      game.tagline ?? '',
      game.form ? `t${game.form} tingkatan ${game.form}` : '',
    ].join(' '),
  }));

  return [...STARTER_PAGE_ITEMS, ...chapterItems, ...labItems, ...gameItems];
}

/**
 * Mencari item dalam indeks carian dengan susunan keutamaan berdasarkan tajuk.
 */
export function searchAppContent(
  query: string,
  index: QuickSearchItem[],
  limit = 12,
): QuickSearchItem[] {
  const safeLimit = Math.max(0, limit);
  if (safeLimit === 0) return [];

  const normalizedQuery = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalizedQuery) {
    const byId = new Map(index.map((item) => [item.id, item]));
    const defaults = RECOMMENDED_DEFAULT_IDS.map((id) => byId.get(id)).filter(
      (item): item is QuickSearchItem => Boolean(item),
    );
    const results = defaults.length > 0 ? defaults : index.slice(0, 6);
    return results.slice(0, safeLimit);
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);

  const ranked = index
    .map((item, position) => {
      const titleLower = item.title.toLowerCase();
      const haystack = `${titleLower} ${item.subtitle.toLowerCase()} ${item.keywords.toLowerCase()}`;
      const allTokensMatch = tokens.every((token) => haystack.includes(token));
      if (!allTokensMatch) return null;

      let rank = 3;
      if (titleLower === normalizedQuery) {
        rank = 0;
      } else if (titleLower.startsWith(normalizedQuery)) {
        rank = 1;
      } else if (titleLower.includes(normalizedQuery)) {
        rank = 2;
      }

      return { item, rank, position };
    })
    .filter((entry): entry is { item: QuickSearchItem; rank: number; position: number } =>
      Boolean(entry),
    )
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      return a.position - b.position;
    });

  return ranked.slice(0, safeLimit).map((entry) => entry.item);
}
