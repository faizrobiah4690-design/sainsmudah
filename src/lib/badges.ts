import { computeChapterMastery, computeFormAverage, hasChapterAttempt } from './mastery';
import type { BadgeDefinition, Chapter, EarnedBadge, UserProgress } from '../types/science';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-lesson',
    title: 'Langkah Pertama',
    titleEn: 'First Step',
    description: 'Baca sekurang-kurangnya 1 langkah nota konsep.',
    category: 'asas',
  },
  {
    id: 'first-lab',
    title: 'Saintis Muda',
    titleEn: 'Junior Scientist',
    description: 'Selesaikan 1 makmal maya atau aktiviti visual.',
    category: 'makmal',
  },
  {
    id: 'lab-master',
    title: 'Pakar Makmal',
    titleEn: 'Lab Master',
    description: 'Selesaikan 5 makmal maya merentas bab KSSM.',
    category: 'makmal',
  },
  {
    id: 'quiz-hunter',
    title: 'Pemburu Fakta',
    titleEn: 'Fact Hunter',
    description: 'Jawab 10 soalan latihan bab dengan betul.',
    category: 'asas',
  },
  {
    id: 'battle-winner',
    title: 'Juara Lawan Bot',
    titleEn: 'Bot Battle Champion',
    description: 'Menang sekurang-kurangnya 1 perlawanan Kuiz Lawan SainsBot.',
    category: 'cabaran',
  },
  {
    id: 'speed-runner',
    title: 'Kilat Pantas',
    titleEn: 'Speed Runner',
    description: 'Capai skor 5 atau lebih dalam Kuiz Kilat 60 Saat.',
    category: 'cabaran',
  },
  {
    id: 'streak-3',
    title: 'Konsisten 3 Hari',
    titleEn: '3-Day Streak',
    description: 'Kekalkan rekod belajar selama 3 hari berturut-turut.',
    category: 'asas',
  },
  {
    id: 'diagnostic-done',
    title: 'Pejuang Diagnostik',
    titleEn: 'Diagnostic Explorer',
    description: 'Lengkapkan Ujian Diagnostik Kendiri untuk kenal pasti bab perlu diulang kaji.',
    category: 'uasa',
  },
  {
    id: 'flashcard-pro',
    title: 'Kad Imbas Pro',
    titleEn: 'Flashcard Pro',
    description: 'Nilai 10 kad imbas mnemonik untuk ingatan jangka panjang.',
    category: 'asas',
  },
  {
    id: 'uasa-starter',
    title: 'Sedia UASA',
    titleEn: 'UASA Starter',
    description: 'Selesaikan sekurang-kurangnya 1 simulasi kertas UASA.',
    category: 'uasa',
  },
  {
    id: 'uasa-grade-a',
    title: 'Skor A UASA!',
    titleEn: 'UASA Grade A!',
    description: 'Capai 82% atau lebih (Gred A Cemerlang) dalam Simulator UASA.',
    category: 'uasa',
  },
  {
    id: 'form-master',
    title: 'Master Tingkatan',
    titleEn: 'Form Master',
    description: 'Capai purata penguasaan >= 82% bagi mana-mana Tingkatan 1, 2 atau 3.',
    category: 'uasa',
  },
];

export function evaluateBadges(progress: UserProgress, chapters: Chapter[]): EarnedBadge[] {
  let totalLessonsRead = 0;
  let completedLabsCount = 0;
  let totalCorrectQuizzes = 0;

  for (const ch of chapters) {
    const entry = progress.chapters[ch.id];
    if (!entry) continue;
    totalLessonsRead += entry.lessonsRead.length;
    if (entry.labCompleted) completedLabsCount += 1;
    totalCorrectQuizzes += Object.values(entry.quizAnswers).filter((q) => q.correct).length;
  }

  const flashcardCount = Object.keys(progress.flashcardRatings).length;
  const bestUasaPercent = progress.uasaHistory.reduce(
    (best, item) => Math.max(best, item.percent),
    0,
  );
  const f1Avg = computeFormAverage(
    chapters.filter((c) => c.form === 1),
    progress.chapters,
  );
  const f2Avg = computeFormAverage(
    chapters.filter((c) => c.form === 2),
    progress.chapters,
  );
  const f3Avg = computeFormAverage(
    chapters.filter((c) => c.form === 3),
    progress.chapters,
  );
  const bestFormAvg = Math.max(f1Avg, f2Avg, f3Avg);

  return BADGE_DEFINITIONS.map((def) => {
    switch (def.id) {
      case 'first-lesson':
        return {
          ...def,
          earned: totalLessonsRead >= 1,
          progressText: `${Math.min(1, totalLessonsRead)}/1 nota`,
        };
      case 'first-lab':
        return {
          ...def,
          earned: completedLabsCount >= 1,
          progressText: `${Math.min(1, completedLabsCount)}/1 makmal`,
        };
      case 'lab-master':
        return {
          ...def,
          earned: completedLabsCount >= 5,
          progressText: `${Math.min(5, completedLabsCount)}/5 makmal`,
        };
      case 'quiz-hunter':
        return {
          ...def,
          earned: totalCorrectQuizzes >= 10,
          progressText: `${Math.min(10, totalCorrectQuizzes)}/10 betul`,
        };
      case 'battle-winner':
        return {
          ...def,
          earned: progress.battlesWon >= 1,
          progressText: `${Math.min(1, progress.battlesWon)}/1 menang`,
        };
      case 'speed-runner':
        return {
          ...def,
          earned: progress.bestSpeedRunScore >= 5,
          progressText: `Terbaik ${progress.bestSpeedRunScore}/5`,
        };
      case 'streak-3':
        return {
          ...def,
          earned: progress.streakDays >= 3,
          progressText: `${Math.min(3, progress.streakDays)}/3 hari`,
        };
      case 'diagnostic-done':
        return {
          ...def,
          earned: progress.diagnosticCompleted,
          progressText: progress.diagnosticCompleted ? 'Siap' : 'Belum mula',
        };
      case 'flashcard-pro':
        return {
          ...def,
          earned: flashcardCount >= 10,
          progressText: `${Math.min(10, flashcardCount)}/10 kad`,
        };
      case 'uasa-starter':
        return {
          ...def,
          earned: progress.uasaHistory.length >= 1,
          progressText: `${Math.min(1, progress.uasaHistory.length)}/1 kertas`,
        };
      case 'uasa-grade-a':
        return {
          ...def,
          earned: bestUasaPercent >= 82,
          progressText: `Terbaik ${bestUasaPercent}% / 82%`,
        };
      case 'form-master':
        return {
          ...def,
          earned: bestFormAvg >= 82,
          progressText: `Terbaik ${bestFormAvg}% / 82%`,
        };
      default:
        return { ...def, earned: false, progressText: '0/1' };
    }
  });
}

export interface ChapterMasteryItem {
  chapter: Chapter;
  mastery: number;
}

export interface ReportCardSummary {
  strongChapters: ChapterMasteryItem[];
  weakChapters: ChapterMasteryItem[];
  attemptedChaptersCount: number;
  unattemptedChaptersCount: number;
  totalCorrectQuizzes: number;
  totalLessonsRead: number;
  completedLabsCount: number;
  bestUasaGrade: string;
  earnedBadgesCount: number;
}

export function getReportCardSummary(
  progress: UserProgress,
  chapters: Chapter[],
): ReportCardSummary {
  const flaggedWeakIds = new Set<string>(progress.diagnosticWeakIds);
  for (const attempt of progress.uasaHistory) {
    for (const id of attempt.weakChapterIds) {
      flaggedWeakIds.add(id);
    }
  }

  const items: ChapterMasteryItem[] = chapters.map((chapter) => ({
    chapter,
    mastery: computeChapterMastery(progress.chapters[chapter.id], chapter),
  }));

  const attemptedChaptersCount = chapters.reduce(
    (count, chapter) => (hasChapterAttempt(progress.chapters[chapter.id]) ? count + 1 : count),
    0,
  );
  const unattemptedChaptersCount = Math.max(0, chapters.length - attemptedChaptersCount);

  const strongChapters = items
    .filter((item) => item.mastery >= 70)
    .sort((a, b) => b.mastery - a.mastery)
    .slice(0, 6);

  const weakChapters = items
    .filter((item) => {
      const flagged = flaggedWeakIds.has(item.chapter.id);
      const attempted = hasChapterAttempt(progress.chapters[item.chapter.id]);
      return flagged || (attempted && item.mastery < 60);
    })
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 6);

  let totalLessonsRead = 0;
  let completedLabsCount = 0;
  let totalCorrectQuizzes = 0;
  for (const ch of chapters) {
    const entry = progress.chapters[ch.id];
    if (!entry) continue;
    totalLessonsRead += entry.lessonsRead.length;
    if (entry.labCompleted) completedLabsCount += 1;
    totalCorrectQuizzes += Object.values(entry.quizAnswers).filter((q) => q.correct).length;
  }

  const gradeRank: Record<string, number> = { A: 6, B: 5, C: 4, D: 3, E: 2, F: 1 };
  let bestUasaGrade = '-';
  let bestRank = 0;
  for (const attempt of progress.uasaHistory) {
    const r = gradeRank[attempt.grade] ?? 0;
    if (r > bestRank) {
      bestRank = r;
      bestUasaGrade = attempt.grade;
    }
  }

  const earnedBadgesCount = evaluateBadges(progress, chapters).filter((b) => b.earned).length;

  return {
    strongChapters,
    weakChapters,
    attemptedChaptersCount,
    unattemptedChaptersCount,
    totalCorrectQuizzes,
    totalLessonsRead,
    completedLabsCount,
    bestUasaGrade,
    earnedBadgesCount,
  };
}
