import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getChapterById } from '../data';
import { computeChapterMastery } from '../lib/mastery';
import {
  applyThemeToDocument,
  awardXpAndStreak,
  exportProgressJson,
  importProgressJson,
  loadPreferences,
  loadProgress,
  resetAllProgress,
  savePreferences,
  saveProgress,
  type ImportProgressResult,
} from '../lib/storage';
import type {
  AppPreferences,
  ChapterProgress,
  FlashcardConfidence,
  GameDifficulty,
  GameId,
  GameLevelProgress,
  UasaAttempt,
  UserProgress,
} from '../types/science';

interface AppContextValue {
  progress: UserProgress;
  prefs: AppPreferences;
  isBotOpen: boolean;
  botInitialQuery: string;
  openBot: (initialQuery?: string) => void;
  closeBot: () => void;
  toggleTheme: () => void;
  toggleDlpMode: () => void;
  setStudentName: (name: string) => void;
  setDailyGoalTarget: (target: number) => void;
  markLessonRead: (chapterId: string, lessonId: string) => void;
  recordQuizAnswer: (chapterId: string, questionId: string, correct: boolean) => void;
  markLabCompleted: (chapterId: string) => void;
  saveDiagnosticResult: (weakChapterIds: string[]) => void;
  saveUasaAttempt: (attempt: UasaAttempt) => void;
  rateFlashcard: (cardId: string, confidence: FlashcardConfidence) => void;
  recordChallengeResult: (mode: 'speed' | 'battle', score: number, wonBattle: boolean) => void;
  recordGameResult: (
    gameId: GameId,
    levelNumber: number,
    difficulty: GameDifficulty,
    score: number,
    stars: number,
    won: boolean,
  ) => void;
  exportBackup: () => string;
  importBackup: (json: string) => ImportProgressResult;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createEmptyChapterProgress(): ChapterProgress {
  return {
    lessonsRead: [],
    quizAnswers: {},
    labCompleted: false,
    mastery: 0,
    lastVisited: getTodayIsoDate(),
  };
}

function withRecomputedMastery(
  chapterId: string,
  entry: ChapterProgress,
): ChapterProgress {
  const chapter = getChapterById(chapterId);
  const mastery = chapter ? computeChapterMastery(entry, chapter) : entry.mastery;
  return {
    ...entry,
    mastery,
    lastVisited: getTodayIsoDate(),
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadPreferences());
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [botInitialQuery, setBotInitialQuery] = useState('');

  useEffect(() => {
    applyThemeToDocument(prefs.theme);
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const openBot = useCallback((initialQuery?: string) => {
    setBotInitialQuery(initialQuery ?? '');
    setIsBotOpen(true);
  }, []);

  const closeBot = useCallback(() => {
    setIsBotOpen(false);
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const toggleDlpMode = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      dlpMode: !prev.dlpMode,
    }));
  }, []);

  const setStudentName = useCallback((name: string) => {
    const clean = name.trim().slice(0, 32) || 'Pelajar Hebat';
    setProgress((prev) => ({
      ...prev,
      studentName: clean,
    }));
  }, []);

  const setDailyGoalTarget = useCallback((target: number) => {
    const safe = Math.max(1, Math.min(20, Math.round(target)));
    setProgress((prev) => ({
      ...prev,
      dailyGoalTarget: safe,
    }));
  }, []);

  const markLessonRead = useCallback((chapterId: string, lessonId: string) => {
    setProgress((prev) => {
      const current = prev.chapters[chapterId] ?? createEmptyChapterProgress();
      const alreadyRead = current.lessonsRead.includes(lessonId);
      const nextLessonsRead = alreadyRead
        ? current.lessonsRead
        : [...current.lessonsRead, lessonId];

      const updatedChapter = withRecomputedMastery(chapterId, {
        ...current,
        lessonsRead: nextLessonsRead,
      });

      const nextBase: UserProgress = {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: updatedChapter,
        },
      };

      return alreadyRead ? nextBase : awardXpAndStreak(nextBase, 10, new Date(), 5, true);
    });
  }, []);

  const recordQuizAnswer = useCallback(
    (chapterId: string, questionId: string, correct: boolean) => {
      setProgress((prev) => {
        const current = prev.chapters[chapterId] ?? createEmptyChapterProgress();
        const existingAnswer = current.quizAnswers[questionId];
        const wasCorrectBefore = Boolean(existingAnswer?.correct);
        const newlyCorrect = correct && !wasCorrectBefore;

        const updatedChapter = withRecomputedMastery(chapterId, {
          ...current,
          quizAnswers: {
            ...current.quizAnswers,
            [questionId]: {
              correct: wasCorrectBefore || correct,
              attempts: (existingAnswer?.attempts ?? 0) + 1,
            },
          },
        });

        const nextBase: UserProgress = {
          ...prev,
          chapters: {
            ...prev.chapters,
            [chapterId]: updatedChapter,
          },
        };

        return newlyCorrect ? awardXpAndStreak(nextBase, 20, new Date(), 10, true) : nextBase;
      });
    },
    [],
  );

  const markLabCompleted = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const current = prev.chapters[chapterId] ?? createEmptyChapterProgress();
      const alreadyCompleted = current.labCompleted;

      const updatedChapter = withRecomputedMastery(chapterId, {
        ...current,
        labCompleted: true,
      });

      const nextBase: UserProgress = {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: updatedChapter,
        },
      };

      return alreadyCompleted ? nextBase : awardXpAndStreak(nextBase, 30, new Date(), 15, true);
    });
  }, []);

  const saveDiagnosticResult = useCallback((weakChapterIds: string[]) => {
    setProgress((prev) => {
      const uniqueWeak = Array.from(new Set(weakChapterIds));
      const nextBase: UserProgress = {
        ...prev,
        diagnosticWeakIds: uniqueWeak,
        diagnosticCompleted: true,
      };
      return awardXpAndStreak(nextBase, 40, new Date(), 20, true);
    });
  }, []);

  const saveUasaAttempt = useCallback((attempt: UasaAttempt) => {
    setProgress((prev) => {
      const nextBase: UserProgress = {
        ...prev,
        uasaHistory: [attempt, ...prev.uasaHistory].slice(0, 30),
      };
      return awardXpAndStreak(nextBase, 50, new Date(), 30, true);
    });
  }, []);

  const rateFlashcard = useCallback(
    (cardId: string, confidence: FlashcardConfidence) => {
      setProgress((prev) => {
        const nextBase: UserProgress = {
          ...prev,
          flashcardRatings: {
            ...prev.flashcardRatings,
            [cardId]: confidence,
          },
        };
        return awardXpAndStreak(nextBase, 5, new Date(), 2, true);
      });
    },
    [],
  );

  const recordChallengeResult = useCallback(
    (mode: 'speed' | 'battle', score: number, wonBattle: boolean) => {
      setProgress((prev) => {
        const xpReward = mode === 'battle' ? (wonBattle ? 40 : 15) : Math.max(10, score * 5);
        const coinReward = mode === 'battle' ? (wonBattle ? 25 : 8) : Math.max(5, score * 3);
        const nextBase: UserProgress = {
          ...prev,
          battlesWon: wonBattle ? prev.battlesWon + 1 : prev.battlesWon,
          bestSpeedRunScore:
            mode === 'speed' ? Math.max(prev.bestSpeedRunScore, score) : prev.bestSpeedRunScore,
        };
        return awardXpAndStreak(nextBase, xpReward, new Date(), coinReward, true);
      });
    },
    [],
  );

  const recordGameResult = useCallback(
    (
      gameId: GameId,
      levelNumber: number,
      difficulty: GameDifficulty,
      score: number,
      stars: number,
      won: boolean,
    ) => {
      setProgress((prev) => {
        const key = `${gameId}:${levelNumber}`;
        const existing: GameLevelProgress = prev.gameProgress[key] ?? {
          bestScore: 0,
          bestStars: 0,
          completedDifficulties: [],
          attempts: 0,
          lastPlayed: '',
        };
        const safeScore = Math.max(0, Math.round(score));
        const safeStars = Math.max(0, Math.min(3, Math.round(stars)));
        const nextDifficulties =
          won && !existing.completedDifficulties.includes(difficulty)
            ? [...existing.completedDifficulties, difficulty]
            : existing.completedDifficulties;

        const updatedEntry: GameLevelProgress = {
          bestScore: Math.max(existing.bestScore, safeScore),
          bestStars: won ? Math.max(existing.bestStars, safeStars) : existing.bestStars,
          completedDifficulties: nextDifficulties,
          attempts: existing.attempts + 1,
          lastPlayed: getTodayIsoDate(),
        };

        const xpReward = won
          ? difficulty === 'sukar'
            ? 55
            : difficulty === 'sederhana'
              ? 35
              : 20
          : 5;
        const coinReward = won
          ? difficulty === 'sukar'
            ? 30
            : difficulty === 'sederhana'
              ? 18
              : 10
          : 2;

        const nextBase: UserProgress = {
          ...prev,
          gameProgress: {
            ...prev.gameProgress,
            [key]: updatedEntry,
          },
        };

        return awardXpAndStreak(nextBase, xpReward, new Date(), coinReward, won);
      });
    },
    [],
  );

  const exportBackup = useCallback(() => {
    return exportProgressJson(progress, prefs);
  }, [progress, prefs]);

  const importBackup = useCallback((json: string): ImportProgressResult => {
    const result = importProgressJson(json);
    if (!result.ok) {
      return result;
    }

    const recomputedChapters: Record<string, ChapterProgress> = {};
    for (const [chapterId, entry] of Object.entries(result.progress.chapters)) {
      const chapter = getChapterById(chapterId);
      recomputedChapters[chapterId] = {
        ...entry,
        mastery: chapter ? computeChapterMastery(entry, chapter) : entry.mastery,
      };
    }

    const nextProgress: UserProgress = {
      ...result.progress,
      chapters: recomputedChapters,
    };

    setProgress(nextProgress);
    saveProgress(nextProgress);

    if (result.prefs) {
      setPrefs(result.prefs);
      savePreferences(result.prefs);
    }

    return { ok: true, progress: nextProgress, prefs: result.prefs };
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = resetAllProgress();
    setProgress(fresh);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      progress,
      prefs,
      isBotOpen,
      botInitialQuery,
      openBot,
      closeBot,
      toggleTheme,
      toggleDlpMode,
      setStudentName,
      setDailyGoalTarget,
      markLessonRead,
      recordQuizAnswer,
      markLabCompleted,
      saveDiagnosticResult,
      saveUasaAttempt,
      rateFlashcard,
      recordChallengeResult,
      recordGameResult,
      exportBackup,
      importBackup,
      resetProgress,
    }),
    [
      progress,
      prefs,
      isBotOpen,
      botInitialQuery,
      openBot,
      closeBot,
      toggleTheme,
      toggleDlpMode,
      setStudentName,
      setDailyGoalTarget,
      markLessonRead,
      recordQuizAnswer,
      markLabCompleted,
      saveDiagnosticResult,
      saveUasaAttempt,
      rateFlashcard,
      recordChallengeResult,
      recordGameResult,
      exportBackup,
      importBackup,
      resetProgress,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp mesti digunakan di dalam AppProvider.');
  }
  return ctx;
}
