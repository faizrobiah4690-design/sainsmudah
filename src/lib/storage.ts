import type {
  AppPreferences,
  ChapterProgress,
  DailyPaceMinutes,
  FlashcardConfidence,
  FontScale,
  FormLevel,
  GameDifficulty,
  GameLevelProgress,
  ScientistAvatarId,
  StudentProfile,
  UasaAttempt,
  UserProgress,
} from '../types/science';

export const PROGRESS_STORAGE_KEY = 'sainsmudah_progress_v1';
export const PREFS_STORAGE_KEY = 'sainsmudah_prefs_v1';
export const PROFILES_STORAGE_KEY = 'sainsmudah_profiles_v1';
export const PARENT_PIN_STORAGE_KEY = 'sainsmudah_parent_pin_v1';
export const MAX_PROFILES = 5;

const PARENT_PIN_SALT = 'sainsmudah-pin-v1:';
const PARENT_PIN_REGEX = /^\d{4}$/;

function hashParentPin(pin: string): string {
  const input = `${PARENT_PIN_SALT}${pin}`;
  let h1 = 0x811c9dc5;
  let h2 = 0xdeadbeef ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 = Math.imul(h2 ^ ch, 0x85ebca6b);
  }
  h1 = (h1 ^ (h1 >>> 16)) >>> 0;
  h2 = (h2 ^ (h2 >>> 13)) >>> 0;
  return `v1:${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

export function hasParentPin(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(PARENT_PIN_STORAGE_KEY);
    return typeof raw === 'string' && raw.startsWith('v1:') && raw.length > 10;
  } catch {
    return false;
  }
}

export function setParentPin(pin: string): boolean {
  if (!PARENT_PIN_REGEX.test(pin)) return false;
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(PARENT_PIN_STORAGE_KEY, hashParentPin(pin));
    return true;
  } catch {
    return false;
  }
}

export function verifyParentPin(pin: string): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(PARENT_PIN_STORAGE_KEY);
    if (!stored) return true;
    if (!PARENT_PIN_REGEX.test(pin)) return false;
    return stored === hashParentPin(pin);
  } catch {
    return true;
  }
}

export function clearParentPin(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PARENT_PIN_STORAGE_KEY);
  } catch {
    // Abaikan jika storan disekat oleh tetapan pelayar
  }
}

export interface ProfilesStore {
  activeProfileId: string;
  profiles: StudentProfile[];
}

const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function isSafeKey(key: string): boolean {
  return key.length > 0 && !UNSAFE_OBJECT_KEYS.has(key);
}

function sanitizeFormLevel(value: unknown): FormLevel | 'all' {
  if (value === 'all') return 'all';
  return value === 1 || value === 2 || value === 3 ? value : 1;
}

function sanitizeFontScale(value: unknown): FontScale {
  return value === 'large' || value === 'xlarge' ? value : 'normal';
}

const VALID_AVATAR_IDS = new Set<ScientistAvatarId>([
  'atom',
  'microscope',
  'rocket',
  'flask',
  'dna',
  'crown',
]);

function sanitizeDailyPace(value: unknown): DailyPaceMinutes {
  if (value === 10 || value === 15 || value === 20) return value;
  return 15;
}

function sanitizeOwnedAvatars(raw: unknown): ScientistAvatarId[] {
  const list: ScientistAvatarId[] = ['atom'];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (
        typeof item === 'string' &&
        VALID_AVATAR_IDS.has(item as ScientistAvatarId) &&
        !list.includes(item as ScientistAvatarId)
      ) {
        list.push(item as ScientistAvatarId);
      }
    }
  }
  return list;
}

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
    onboardingCompleted: false,
    dailyMinutesGoal: 15,
    streakFreezes: 0,
    hintTokens: 2,
    ownedAvatars: ['atom'],
    equippedAvatar: 'atom',
    masteryStars: 0,
    effortStars: 0,
    daysPresent: 0,
    lastPresentDate: '',
    foundationSkills: {},
    videoQuickChecks: {},
    rescueMissionsCompleted: 0,
  };
}

export function createDefaultPreferences(): AppPreferences {
  return {
    dlpMode: false,
    theme: 'light',
    selectedForm: 1,
    fontSize: 'normal',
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
    if (!isSafeKey(chapterId) || !isPlainObject(entry)) continue;
    const lessonsRead = Array.isArray(entry.lessonsRead)
      ? entry.lessonsRead.filter((item): item is string => typeof item === 'string')
      : [];

    const quizAnswers: Record<string, { correct: boolean; attempts: number }> = {};
    if (isPlainObject(entry.quizAnswers)) {
      for (const [qId, qVal] of Object.entries(entry.quizAnswers)) {
        if (!isSafeKey(qId) || !isPlainObject(qVal)) continue;
        quizAnswers[qId] = {
          correct: Boolean(qVal.correct),
          attempts:
            typeof qVal.attempts === 'number' && Number.isFinite(qVal.attempts)
              ? Math.max(0, Math.floor(qVal.attempts))
              : 1,
        };
      }
    }

    const chapterRecord: ChapterProgress = {
      lessonsRead,
      quizAnswers,
      labCompleted: Boolean(entry.labCompleted),
      mastery:
        typeof entry.mastery === 'number' && Number.isFinite(entry.mastery)
          ? Math.max(0, Math.min(100, Math.round(entry.mastery)))
          : 0,
      lastVisited: typeof entry.lastVisited === 'string' ? entry.lastVisited : '',
    };

    if (typeof entry.bossCompleted === 'boolean') {
      chapterRecord.bossCompleted = entry.bossCompleted;
    }
    if (
      typeof entry.bossBestStars === 'number' &&
      Number.isFinite(entry.bossBestStars)
    ) {
      chapterRecord.bossBestStars = Math.max(
        0,
        Math.min(3, Math.floor(entry.bossBestStars)),
      );
    }

    result[chapterId] = chapterRecord;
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
    if (!isSafeKey(key)) continue;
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
    if (!isSafeKey(key) || !isPlainObject(entry)) continue;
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
    onboardingCompleted: Boolean(raw.onboardingCompleted),
    dailyMinutesGoal: sanitizeDailyPace(raw.dailyMinutesGoal),
    streakFreezes:
      typeof raw.streakFreezes === 'number' && Number.isFinite(raw.streakFreezes)
        ? Math.max(0, Math.floor(raw.streakFreezes))
        : 0,
    hintTokens:
      typeof raw.hintTokens === 'number' && Number.isFinite(raw.hintTokens)
        ? Math.max(0, Math.floor(raw.hintTokens))
        : 2,
    ownedAvatars: sanitizeOwnedAvatars(raw.ownedAvatars),
    equippedAvatar: (() => {
      const owned = sanitizeOwnedAvatars(raw.ownedAvatars);
      if (
        typeof raw.equippedAvatar === 'string' &&
        owned.includes(raw.equippedAvatar as ScientistAvatarId)
      ) {
        return raw.equippedAvatar as ScientistAvatarId;
      }
      return 'atom';
    })(),
    masteryStars: sanitizeCount(raw.masteryStars),
    effortStars: sanitizeCount(raw.effortStars),
    daysPresent: sanitizeCount(raw.daysPresent),
    lastPresentDate: typeof raw.lastPresentDate === 'string' ? raw.lastPresentDate : '',
    foundationSkills: sanitizeFoundationSkills(raw.foundationSkills),
    videoQuickChecks: sanitizeBooleanRecord(raw.videoQuickChecks),
    rescueMissionsCompleted: sanitizeCount(raw.rescueMissionsCompleted),
  };
}

function sanitizeCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.max(0, Math.floor(value))
    : 0;
}

function sanitizeBooleanRecord(raw: unknown): Record<string, boolean> {
  if (!isPlainObject(raw)) return {};
  const result: Record<string, boolean> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (isSafeKey(key) && value === true) result[key] = true;
  }
  return result;
}

const FOUNDATION_SKILL_IDS = ['istilah', 'kps', 'graf', 'unit', 'ayat'] as const;

function sanitizeFoundationSkills(raw: unknown): UserProgress['foundationSkills'] {
  if (!isPlainObject(raw)) return {};
  const result: NonNullable<UserProgress['foundationSkills']> = {};
  for (const id of FOUNDATION_SKILL_IDS) {
    const entry = raw[id];
    if (isPlainObject(entry)) {
      result[id] = {
        attempts: sanitizeCount(entry.attempts),
        correct: sanitizeCount(entry.correct),
        corrections: sanitizeCount(entry.corrections),
      };
    }
  }
  return result;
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
      selectedForm: sanitizeFormLevel(parsed.selectedForm),
      fontSize: sanitizeFontScale(parsed.fontSize),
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

export function applyFontScaleToDocument(fontSize: FontScale): void {
  if (typeof document === 'undefined') return;
  if (fontSize === 'normal') {
    document.documentElement.removeAttribute('data-font-scale');
  } else {
    document.documentElement.setAttribute('data-font-scale', fontSize);
  }
}

export function savePreferences(prefs: AppPreferences): void {
  applyThemeToDocument(prefs.theme);
  applyFontScaleToDocument(prefs.fontSize);
  try {
    const serialized = JSON.stringify(prefs);
    window.localStorage.setItem(PREFS_STORAGE_KEY, serialized);
    window.localStorage.setItem('sainsmudah_prefs', serialized);
  } catch {
    // Abaikan jika storan disekat oleh tetapan pelayar
  }
}

function seedDefaultProfilesStore(): ProfilesStore {
  const initialProgress = loadProgress();
  const initialPrefs = loadPreferences();
  const nowIso = new Date().toISOString();
  const defaultProfile: StudentProfile = {
    id: 'default',
    name: initialProgress.studentName || 'Pelajar Hebat',
    form: initialPrefs.selectedForm,
    progress: initialProgress,
    updatedAt: nowIso,
  };
  return {
    activeProfileId: 'default',
    profiles: [defaultProfile],
  };
}

function sanitizeProfilesStore(raw: unknown): ProfilesStore | null {
  if (!isPlainObject(raw) || !Array.isArray(raw.profiles)) return null;
  const seenIds = new Set<string>();
  const profiles: StudentProfile[] = [];

  for (const item of raw.profiles) {
    if (!isPlainObject(item)) continue;
    if (typeof item.id !== 'string' || !isSafeKey(item.id) || seenIds.has(item.id)) continue;
    const progress = sanitizeProgress(item.progress);
    if (!progress) continue;
    const cleanName =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim().slice(0, 32)
        : progress.studentName;
    seenIds.add(item.id);
    profiles.push({
      id: item.id,
      name: cleanName,
      form: sanitizeFormLevel(item.form),
      progress: {
        ...progress,
        studentName: cleanName,
      },
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
    });
    if (profiles.length >= MAX_PROFILES) break;
  }

  if (profiles.length === 0) return null;

  const requestedActiveId =
    typeof raw.activeProfileId === 'string' && isSafeKey(raw.activeProfileId)
      ? raw.activeProfileId
      : profiles[0].id;
  const activeExists = profiles.some((p) => p.id === requestedActiveId);

  return {
    activeProfileId: activeExists ? requestedActiveId : profiles[0].id,
    profiles,
  };
}

export function loadProfilesStore(): ProfilesStore {
  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) return seedDefaultProfilesStore();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeProfilesStore(parsed) ?? seedDefaultProfilesStore();
  } catch {
    return seedDefaultProfilesStore();
  }
}

export function saveProfilesStore(store: ProfilesStore): void {
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Abaikan jika storan disekat oleh tetapan pelayar
  }
}

export function createProfile(
  store: ProfilesStore,
  name: string,
  form: FormLevel | 'all',
): { store: ProfilesStore; created: StudentProfile | null; error?: string } {
  if (store.profiles.length >= MAX_PROFILES) {
    return {
      store,
      created: null,
      error: `Maksimum ${MAX_PROFILES} profil pelajar dibenarkan pada satu peranti.`,
    };
  }

  const cleanName = name.trim().slice(0, 32);
  if (cleanName.length === 0) {
    return {
      store,
      created: null,
      error: 'Sila masukkan nama profil pelajar.',
    };
  }

  const safeForm = sanitizeFormLevel(form);
  const id = `profile-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const freshProgress: UserProgress = {
    ...createDefaultProgress(),
    studentName: cleanName,
  };
  const created: StudentProfile = {
    id,
    name: cleanName,
    form: safeForm,
    progress: freshProgress,
    updatedAt: new Date().toISOString(),
  };

  return {
    store: {
      ...store,
      profiles: [...store.profiles, created],
    },
    created,
  };
}

export function deleteProfile(
  store: ProfilesStore,
  profileId: string,
): { store: ProfilesStore; error?: string } {
  if (!isSafeKey(profileId)) {
    return { store, error: 'ID profil tidak sah.' };
  }
  if (store.profiles.length <= 1) {
    return {
      store,
      error: 'Sekurang-kurangnya satu profil pelajar mesti dikekalkan.',
    };
  }
  const exists = store.profiles.some((p) => p.id === profileId);
  if (!exists) {
    return { store, error: 'Profil tidak dijumpai.' };
  }
  const remaining = store.profiles.filter((p) => p.id !== profileId);
  const nextActiveId =
    store.activeProfileId === profileId ? remaining[0].id : store.activeProfileId;

  return {
    store: {
      activeProfileId: nextActiveId,
      profiles: remaining,
    },
  };
}

export function syncActiveProfile(
  store: ProfilesStore,
  progress: UserProgress,
  form: FormLevel | 'all',
): ProfilesStore {
  const safeForm = sanitizeFormLevel(form);
  const cleanName = progress.studentName.trim().slice(0, 32) || 'Pelajar Hebat';
  const nowIso = new Date().toISOString();
  const hasActive = store.profiles.some((p) => p.id === store.activeProfileId);

  if (!hasActive) {
    if (store.profiles.length === 0) {
      return {
        activeProfileId: 'default',
        profiles: [
          {
            id: 'default',
            name: cleanName,
            form: safeForm,
            progress: { ...progress, studentName: cleanName },
            updatedAt: nowIso,
          },
        ],
      };
    }
    const fallbackId = store.profiles[0].id;
    return {
      activeProfileId: fallbackId,
      profiles: store.profiles.map((p) =>
        p.id === fallbackId
          ? {
              ...p,
              name: cleanName,
              form: safeForm,
              progress: { ...progress, studentName: cleanName },
              updatedAt: nowIso,
            }
          : p,
      ),
    };
  }

  return {
    ...store,
    profiles: store.profiles.map((p) =>
      p.id === store.activeProfileId
        ? {
            ...p,
            name: cleanName,
            form: safeForm,
            progress: { ...progress, studentName: cleanName },
            updatedAt: nowIso,
          }
        : p,
    ),
  };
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
  let nextStreakFreezes = Math.max(0, progress.streakFreezes ?? 0);
  if (diff === null) {
    nextStreak = 1;
  } else if (diff === 1) {
    nextStreak = Math.max(1, progress.streakDays + 1);
  } else if (diff === 2 && nextStreakFreezes > 0) {
    nextStreak = Math.max(1, progress.streakDays + 1);
    nextStreakFreezes -= 1;
  } else if (diff > 1) {
    nextStreak = 1;
  } else if (diff === 0 && nextStreak === 0) {
    nextStreak = 1;
  }

  const sameDailyDate = progress.dailyDate === today;
  const baseDailyCount = sameDailyDate ? progress.dailyCompletedToday : 0;
  const nextDailyCount = incrementDaily ? baseDailyCount + 1 : baseDailyCount;

  const isNewPresentDay = progress.lastPresentDate !== today;
  return {
    ...progress,
    xp: Math.max(0, progress.xp + Math.round(xpDelta)),
    coins: Math.max(0, progress.coins + Math.round(coinDelta)),
    streakDays: nextStreak,
    streakFreezes: nextStreakFreezes,
    lastActiveDate: today,
    dailyDate: today,
    dailyCompletedToday: nextDailyCount,
    daysPresent: (progress.daysPresent ?? 0) + (isNewPresentDay ? 1 : 0),
    lastPresentDate: today,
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
        selectedForm: sanitizeFormLevel(parsed.prefs.selectedForm),
        fontSize: sanitizeFontScale(parsed.prefs.fontSize),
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
