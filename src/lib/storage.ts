import type {
  AppPreferences,
  ChapterProgress,
  FlashcardConfidence,
  GameDifficulty,
  GameLevelProgress,
  UasaAttempt,
  UserProgress,
} from '../types/science';

export const PROGRESS_STORAGE_KEY = 'sainsmudah_progress_v1';
export const PREFS_STORAGE_KEY = 'sainsmudah_prefs_v1';

export function createDefaultProgress(): UserProgress {
  return {
    studentName: 'Pelajar Hebat',
    xp: 0,
    coins: 0,
    streakDays: 0,
    lastActiveDate: '',
    dailyGoalTarget: 5,
    dailyCompletedToday: 0,
    dailyDate: '',
    battlesWon: 0,
    bestSpeedRunScore: 0,
    chapters: {},
    uasaHistory: [],
    flashcardRatings: {},
    diagnosticWeakIds: [],
    diagnosticCompleted: false,
    gameProgress: {},
  };
}

export function createDefaultPreferences(): AppPreferences {
  return {
    dlpMode: false,
    theme: 'light',
  };
}

function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function daysBetweenDateStrings(prev: string, current: string): number | null {
  const prevMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(prev);
  const currMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(current);
  if (!prevMatch || !currMatch) return null;

  const prevUtc = Date.UTC(
    Number(prevMatch[1]),
    Number(prevMatch[2]) - 1,
    Number(prevMatch[3]),
  );
  const currUtc = Date.UTC(
    Number(currMatch[1]),
    Number(currMatch[2]) - 1,
    Number(currMatch[3]),
  );
  return Math.round((currUtc - prevUtc) / 86_400_000);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeChapterProgress(raw: unknown): Record<string, ChapterProgress> {
  if (!isPlainObject(raw)) return {};
  const result: Record<string, ChapterProgress> = {};

  for (const [chapterId, entry] of Object.entries(raw)) {
    if (!isPlainObject(entry)) continue;
    const lessonsRead = Array.isArray(entry.lessonsRead)
      ? entry.lessonsRead.filter((item): item is string => typeof item === 'string')
      : [];

    const quizAnswers: Record<string, { correct: boolean; attempts: number }> = {};
    if (isPlainObject(entry.quizAnswers)) {
      for (const [qId, qVal] of Object.entries(entry.quizAnswers)) {
        if (!isPlainObject(qVal)) continue;
        quizAnswers[qId] = {
          correct: Boolean(qVal.correct),
          attempts:
            typeof qVal.attempts === 'number' && Number.isFinite(qVal.attempts)
              ? Math.max(0, Math.floor(qVal.attempts))
              : 1,
        };
      }
    }

    result[chapterId] = {
      lessonsRead,
      quizAnswers,
      labCompleted: Boolean(entry.labCompleted),
      mastery:
        typeof entry.mastery === 'number' && Number.isFinite(entry.mastery)
          ? Math.max(0, Math.min(100, Math.round(entry.mastery)))
          : 0,
      lastVisited: typeof entry.lastVisited === 'string' ? entry.lastVisited : '',
    };
  }

  return result;
}

function sanitizeUasaHistory(raw: unknown): UasaAttempt[] {
  if (!Array.isArray(raw)) return [];
  const validGrades = new Set(['A', 'B', 'C', 'D', 'E', 'F']);
  const attempts: UasaAttempt[] = [];

  for (const item of raw) {
    if (!isPlainObject(item)) continue;
    if (typeof item.id !== 'string' || typeof item.date !== 'string') continue;

    const formFilter =
      item.formFilter === 1 || item.formFilter === 2 || item.formFilter === 3
        ? item.formFilter
        : 'all';
    const grade =
      typeof item.grade === 'string' && validGrades.has(item.grade)
        ? (item.grade as UasaAttempt['grade'])
        : 'F';

    attempts.push({
      id: item.id,
      date: item.date,
      formFilter,
      score: typeof item.score === 'number' && Number.isFinite(item.score) ? item.score : 0,
      maxScore:
        typeof item.maxScore === 'number' && Number.isFinite(item.maxScore) ? item.maxScore : 0,
      percent:
        typeof item.percent === 'number' && Number.isFinite(item.percent)
          ? Math.max(0, Math.min(100, item.percent))
          : 0,
      grade,
      weakChapterIds: Array.isArray(item.weakChapterIds)
        ? item.weakChapterIds.filter((id): id is string => typeof id === 'string')
        : [],
    });
  }

  return attempts;
}

function sanitizeFlashcardRatings(raw: unknown): Record<string, FlashcardConfidence> {
  if (!isPlainObject(raw)) return {};
  const result: Record<string, FlashcardConfidence> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (val === 'hard' || val === 'good' || val === 'easy') {
      result[key] = val;
    }
  }
  return result;
}

const VALID_GAME_DIFFICULTIES = new Set<GameDifficulty>(['mudah', 'sederhana', 'sukar']);

function sanitizeGameProgress(raw: unknown): Record<string, GameLevelProgress> {
  if (!isPlainObject(raw)) return {};
  const result: Record<string, GameLevelProgress> = {};

  for (const [key, entry] of Object.entries(raw)) {
    if (!isPlainObject(entry)) continue;
    const completedSet = new Set<GameDifficulty>();
    if (Array.isArray(entry.completedDifficulties)) {
      for (const item of entry.completedDifficulties) {
        if (typeof item === 'string' && VALID_GAME_DIFFICULTIES.has(item as GameDifficulty)) {
          completedSet.add(item as GameDifficulty);
        }
      }
    }

    result[key] = {
      bestScore:
        typeof entry.bestScore === 'number' && Number.isFinite(entry.bestScore)
          ? Math.max(0, Math.floor(entry.bestScore))
          : 0,
      bestStars:
        typeof entry.bestStars === 'number' && Number.isFinite(entry.bestStars)
          ? Math.max(0, Math.min(3, Math.floor(entry.bestStars)))
          : 0,
      completedDifficulties: Array.from(completedSet),
      attempts:
        typeof entry.attempts === 'number' && Number.isFinite(entry.attempts)
          ? Math.max(0, Math.floor(entry.attempts))
          : 0,
      lastPlayed: typeof entry.lastPlayed === 'string' ? entry.lastPlayed : '',
    };
  }

  return result;
}

function sanitizeProgress(raw: unknown): UserProgress | null {
  if (!isPlainObject(raw)) return null;
  const studentName =
    typeof raw.studentName === 'string' && raw.studentName.trim().length > 0
      ? raw.studentName.trim().slice(0, 32)
      : 'Pelajar Hebat';
  const dailyGoalTarget =
    typeof raw.dailyGoalTarget === 'number' && Number.isFinite(raw.dailyGoalTarget)
      ? Math.max(1, Math.min(20, Math.floor(raw.dailyGoalTarget)))
      : 5;

  return {
    studentName,
    xp:
      typeof raw.xp === 'number' && Number.isFinite(raw.xp)
        ? Math.max(0, Math.floor(raw.xp))
        : 0,
    coins:
      typeof raw.coins === 'number' && Number.isFinite(raw.coins)
        ? Math.max(0, Math.floor(raw.coins))
        : 0,
    streakDays:
      typeof raw.streakDays === 'number' && Number.isFinite(raw.streakDays)
        ? Math.max(0, Math.floor(raw.streakDays))
        : 0,
    lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : '',
    dailyGoalTarget,
    dailyCompletedToday:
      typeof raw.dailyCompletedToday === 'number' && Number.isFinite(raw.dailyCompletedToday)
        ? Math.max(0, Math.floor(raw.dailyCompletedToday))
        : 0,
    dailyDate: typeof raw.dailyDate === 'string' ? raw.dailyDate : '',
    battlesWon:
      typeof raw.battlesWon === 'number' && Number.isFinite(raw.battlesWon)
        ? Math.max(0, Math.floor(raw.battlesWon))
        : 0,
    bestSpeedRunScore:
      typeof raw.bestSpeedRunScore === 'number' && Number.isFinite(raw.bestSpeedRunScore)
        ? Math.max(0, Math.floor(raw.bestSpeedRunScore))
        : 0,
    chapters: sanitizeChapterProgress(raw.chapters),
    uasaHistory: sanitizeUasaHistory(raw.uasaHistory),
    flashcardRatings: sanitizeFlashcardRatings(raw.flashcardRatings),
    diagnosticWeakIds: Array.isArray(raw.diagnosticWeakIds)
      ? raw.diagnosticWeakIds.filter((id): id is string => typeof id === 'string')
      : [],
    diagnosticCompleted: Boolean(raw.diagnosticCompleted),
    gameProgress: sanitizeGameProgress(raw.gameProgress),
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeProgress(parsed) ?? createDefaultProgress();
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Abaikan jika storan disekat oleh tetapan pelayar
  }
}

export function loadPreferences(): AppPreferences {
  try {
    const raw =
      window.localStorage.getItem(PREFS_STORAGE_KEY) ??
      window.localStorage.getItem('sainsmudah_prefs');
    if (!raw) return createDefaultPreferences();
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainObject(parsed)) return createDefaultPreferences();
    return {
      dlpMode: Boolean(parsed.dlpMode),
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return createDefaultPreferences();
  }
}

export function applyThemeToDocument(theme: 'light' | 'dark'): void {
  if (typeof document === 'undefined') return;
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

export function savePreferences(prefs: AppPreferences): void {
  applyThemeToDocument(prefs.theme);
  try {
    const serialized = JSON.stringify(prefs);
    window.localStorage.setItem(PREFS_STORAGE_KEY, serialized);
    window.localStorage.setItem('sainsmudah_prefs', serialized);
  } catch {
    // Abaikan jika storan disekat oleh tetapan pelayar
  }
}

/**
 * Menambah XP, syiling, sasaran harian dan mengemas kini rekod hari berturut-turut (streak).
 */
export function awardXpAndStreak(
  progress: UserProgress,
  xpDelta: number,
  now: Date = new Date(),
  coinDelta = 0,
  incrementDaily = false,
): UserProgress {
  const today = getLocalDateString(now);
  const diff = progress.lastActiveDate
    ? daysBetweenDateStrings(progress.lastActiveDate, today)
    : null;

  let nextStreak = progress.streakDays;
  if (diff === null) {
    nextStreak = 1;
  } else if (diff === 1) {
    nextStreak = Math.max(1, progress.streakDays + 1);
  } else if (diff > 1) {
    nextStreak = 1;
  } else if (diff === 0 && nextStreak === 0) {
    nextStreak = 1;
  }

  const sameDailyDate = progress.dailyDate === today;
  const baseDailyCount = sameDailyDate ? progress.dailyCompletedToday : 0;
  const nextDailyCount = incrementDaily ? baseDailyCount + 1 : baseDailyCount;

  return {
    ...progress,
    xp: Math.max(0, progress.xp + Math.round(xpDelta)),
    coins: Math.max(0, progress.coins + Math.round(coinDelta)),
    streakDays: nextStreak,
    lastActiveDate: today,
    dailyDate: today,
    dailyCompletedToday: nextDailyCount,
  };
}

export function exportProgressJson(
  progress: UserProgress,
  prefs?: AppPreferences,
): string {
  return JSON.stringify(
    {
      app: 'SainsMudah',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
      prefs: prefs ?? createDefaultPreferences(),
    },
    null,
    2,
  );
}

export type ImportProgressResult =
  | { ok: true; progress: UserProgress; prefs?: AppPreferences }
  | { ok: false; error: string };

export function importProgressJson(rawJson: string): ImportProgressResult {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) {
      return { ok: false, error: 'Format fail JSON tidak sah.' };
    }

    const candidateProgress = 'progress' in parsed ? parsed.progress : parsed;
    const sanitized = sanitizeProgress(candidateProgress);
    if (!sanitized) {
      return { ok: false, error: 'Data kemajuan SainsMudah tidak dijumpai dalam fail.' };
    }

    let importedPrefs: AppPreferences | undefined;
    if ('prefs' in parsed && isPlainObject(parsed.prefs)) {
      importedPrefs = {
        dlpMode: Boolean(parsed.prefs.dlpMode),
        theme: parsed.prefs.theme === 'dark' ? 'dark' : 'light',
      };
    }

    return { ok: true, progress: sanitized, prefs: importedPrefs };
  } catch {
    return { ok: false, error: 'Gagal membaca teks JSON. Pastikan tiada aksara rosak.' };
  }
}

export function resetAllProgress(): UserProgress {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
}
