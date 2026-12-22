import type { Chapter, ChapterProgress } from '../types/science';

export interface UasaGradeResult {
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  isSkorA: boolean;
}

/**
 * Mengembalikan gred rasmi UASA KPM berdasarkan peratus markah (0-100).
 */
export function getUasaGrade(percent: number): UasaGradeResult {
  const safePercent = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;

  if (safePercent >= 82) {
    return { grade: 'A', label: 'Cemerlang', isSkorA: true };
  }
  if (safePercent >= 66) {
    return { grade: 'B', label: 'Kepujian', isSkorA: false };
  }
  if (safePercent >= 50) {
    return { grade: 'C', label: 'Baik', isSkorA: false };
  }
  if (safePercent >= 35) {
    return { grade: 'D', label: 'Memuaskan', isSkorA: false };
  }
  if (safePercent >= 20) {
    return { grade: 'E', label: 'Mencapai Tahap Minimum', isSkorA: false };
  }
  return { grade: 'F', label: 'Belum Mencapai Tahap Minimum', isSkorA: false };
}

/**
 * Mengira penguasaan bab (0-100) berdasarkan pelajaran dibaca, makmal maya, dan ketepatan kuiz.
 */
export function computeChapterMastery(
  progress: ChapterProgress | undefined,
  chapter: Chapter,
): number {
  if (!progress) return 0;

  const lessonIds = new Set(chapter.lessons.map((l) => l.id));
  const uniqueLessonsRead = new Set(
    progress.lessonsRead.filter((id) => lessonIds.has(id)),
  ).size;
  const lessonRatio =
    chapter.lessons.length > 0 ? Math.min(1, uniqueLessonsRead / chapter.lessons.length) : 1;

  const totalQuestions = chapter.questions.length;
  const correctQuestions = chapter.questions.reduce((acc, q) => {
    return progress.quizAnswers[q.id]?.correct ? acc + 1 : acc;
  }, 0);
  const quizRatio = totalQuestions > 0 ? Math.min(1, correctQuestions / totalQuestions) : 1;

  let weighted = 0;
  if (chapter.labId) {
    const labRatio = progress.labCompleted ? 1 : 0;
    weighted = lessonRatio * 0.35 + labRatio * 0.2 + quizRatio * 0.45;
  } else {
    weighted = lessonRatio * 0.4 + quizRatio * 0.6;
  }

  return Math.max(0, Math.min(100, Math.round(weighted * 100)));
}

/**
 * Mengira purata penguasaan (0-100) bagi senarai bab yang diberi.
 */
export function computeFormAverage(
  chapters: Chapter[],
  progressMap: Record<string, ChapterProgress>,
): number {
  if (chapters.length === 0) return 0;
  const total = chapters.reduce(
    (sum, chapter) => sum + computeChapterMastery(progressMap[chapter.id], chapter),
    0,
  );
  return Math.round(total / chapters.length);
}

export interface RescuePlanResult {
  priorityChapters: Chapter[];
  readinessPercent: number;
  targetGapToA: number;
}

/**
 * Membina pelan pemulihan pintar berdasarkan soalan salah dan bab berpenguasaan rendah.
 */
export function buildRescuePlan(
  chapters: Chapter[],
  wrongQuestionIds: string[],
  progressMap: Record<string, ChapterProgress>,
): RescuePlanResult {
  const wrongSet = new Set(wrongQuestionIds);
  const readinessPercent = computeFormAverage(chapters, progressMap);
  const targetGapToA = Math.max(0, 82 - readinessPercent);

  const scored = chapters.map((chapter) => {
    const wrongCount = chapter.questions.filter((q) => wrongSet.has(q.id)).length;
    const mastery = computeChapterMastery(progressMap[chapter.id], chapter);
    const urgency = wrongCount * 35 + (100 - mastery);
    return { chapter, wrongCount, mastery, urgency };
  });

  const candidates = scored.filter(
    (item) => item.wrongCount > 0 || item.mastery < 82,
  );

  const sorted = (candidates.length > 0 ? candidates : scored)
    .slice()
    .sort((a, b) => {
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      if (a.mastery !== b.mastery) return a.mastery - b.mastery;
      return b.urgency - a.urgency;
    })
    .slice(0, 6)
    .map((item) => item.chapter);

  return {
    priorityChapters: sorted,
    readinessPercent,
    targetGapToA,
  };
}

function normalizeAnswerText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s/.-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface StructuredScoreResult {
  matched: string[];
  missed: string[];
  scoreRatio: number;
}

/**
 * Menilai jawapan berstruktur Bahagian B/C berdasarkan padanan kata kunci skema jawapan.
 */
export function scoreStructuredAnswer(
  userText: string,
  keywords: string[],
): StructuredScoreResult {
  const normalizedUser = normalizeAnswerText(userText);

  if (keywords.length === 0) {
    return {
      matched: [],
      missed: [],
      scoreRatio: normalizedUser.length > 0 ? 1 : 0,
    };
  }

  const matched: string[] = [];
  const missed: string[] = [];

  for (const keyword of keywords) {
    const variants = keyword
      .split('/')
      .map((part) => normalizeAnswerText(part))
      .filter(Boolean);

    const isMatched =
      variants.length > 0 && variants.some((variant) => normalizedUser.includes(variant));

    if (isMatched) {
      matched.push(keyword);
    } else {
      missed.push(keyword);
    }
  }

  return {
    matched,
    missed,
    scoreRatio: matched.length / keywords.length,
  };
}
