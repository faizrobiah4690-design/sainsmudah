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
import type { FoundationSkillId } from '../lib/rescueMission';
import {
  applyFontScaleToDocument,
  applyThemeToDocument,
  awardXpAndStreak,
  clearParentPin,
  createProfile,
  deleteProfile,
  exportProgressJson,
  hasParentPin,
  importProgressJson,
  loadPreferences,
  loadProfilesStore,
  loadProgress,
  resetAllProgress,
  savePreferences,
  saveProfilesStore,
  saveProgress,
  setParentPin,
  syncActiveProfile,
  verifyParentPin,
  type ImportProgressResult,
  type ProfilesStore,
} from '../lib/storage';
import {
  getDailyTargetForPace,
  purchaseShopItem,
} from '../lib/tuition';
import type {
  AppPreferences,
  ChapterProgress,
  DailyPaceMinutes,
  FlashcardConfidence,
  FontScale,
  FormLevel,
  GameDifficulty,
  GameId,
  GameLevelProgress,
  ScientistAvatarId,
  ShopItemId,
  StudentProfile,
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
  setSelectedForm: (form: FormLevel | 'all') => void;
  setFontSize: (fontSize: FontScale) => void;
  profiles: StudentProfile[];
  activeProfileId: string;
  switchProfile: (profileId: string) => void;
  addProfile: (name: string, form: FormLevel | 'all') => { ok: boolean; error?: string };
  removeProfile: (profileId: string) => { ok: boolean; error?: string };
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
    linkedChapterIds?: string[],
  ) => void;
  completeOnboarding: (opts: {
    studentName?: string;
    form: FormLevel;
    dailyMinutes: DailyPaceMinutes;
  }) => void;
  markBossCompleted: (chapterId: string, stars: number) => void;
  buyShopItem: (itemId: ShopItemId) => { ok: boolean; message: string };
  equipAvatar: (avatarId: ScientistAvatarId) => void;
  consumeHintToken: () => boolean;
  recordFoundationResult: (skill: FoundationSkillId, correctFirstTry: boolean, corrected: boolean) => void;
  recordRescueMissionComplete: () => void;
  recordVideoQuickCheck: (videoId: string, correct: boolean) => void;
  exportBackup: () => string;
  importBackup: (json: string) => ImportProgressResult;
  resetProgress: () => void;
  parentPinEnabled: boolean;
  enableParentPin: (pin: string) => boolean;
  disableParentPin: (currentPin: string) => boolean;
  checkParentPin: (pin: string) => boolean;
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
  const [profilesStore, setProfilesStore] = useState<ProfilesStore>(() => loadProfilesStore());
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [botInitialQuery, setBotInitialQuery] = useState('');
  const [parentPinEnabled, setParentPinEnabled] = useState<boolean>(() => hasParentPin());

  useEffect(() => {
    applyThemeToDocument(prefs.theme);
    applyFontScaleToDocument(prefs.fontSize);
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    setProfilesStore((prev) => {
      const next = syncActiveProfile(prev, progress, prefs.selectedForm);
      saveProfilesStore(next);
      return next;
    });
  }, [progress, prefs.selectedForm]);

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

  const setSelectedForm = useCallback((form: FormLevel | 'all') => {
    setPrefs((prev) => ({
      ...prev,
      selectedForm: form,
    }));
  }, []);

  const setFontSize = useCallback((fontSize: FontScale) => {
    setPrefs((prev) => ({
      ...prev,
      fontSize,
    }));
  }, []);

  const switchProfile = useCallback(
    (profileId: string) => {
      const flushed = syncActiveProfile(profilesStore, progress, prefs.selectedForm);
      if (profileId === flushed.activeProfileId) return;
      const target = flushed.profiles.find((p) => p.id === profileId);
      if (!target) return;
      const nextStore: ProfilesStore = {
        ...flushed,
        activeProfileId: target.id,
      };
      setProfilesStore(nextStore);
      saveProfilesStore(nextStore);
      setProgress(target.progress);
      saveProgress(target.progress);
      setPrefs((prev) => ({
        ...prev,
        selectedForm: target.form,
      }));
    },
    [profilesStore, progress, prefs.selectedForm],
  );

  const addProfile = useCallback(
    (name: string, form: FormLevel | 'all'): { ok: boolean; error?: string } => {
      const flushed = syncActiveProfile(profilesStore, progress, prefs.selectedForm);
      const result = createProfile(flushed, name, form);
      if (!result.created) {
        return { ok: false, error: result.error };
      }
      const created = result.created;
      const nextStore: ProfilesStore = {
        ...result.store,
        activeProfileId: created.id,
      };
      setProfilesStore(nextStore);
      saveProfilesStore(nextStore);
      setProgress(created.progress);
      saveProgress(created.progress);
      setPrefs((prev) => ({
        ...prev,
        selectedForm: created.form,
      }));
      return { ok: true };
    },
    [profilesStore, progress, prefs.selectedForm],
  );

  const removeProfile = useCallback(
    (profileId: string): { ok: boolean; error?: string } => {
      const flushed = syncActiveProfile(profilesStore, progress, prefs.selectedForm);
      const wasActive = flushed.activeProfileId === profileId;
      const result = deleteProfile(flushed, profileId);
      if (result.error) {
        return { ok: false, error: result.error };
      }
      setProfilesStore(result.store);
      saveProfilesStore(result.store);
      if (wasActive) {
        const nextActive = result.store.profiles.find(
          (p) => p.id === result.store.activeProfileId,
        );
        if (nextActive) {
          setProgress(nextActive.progress);
          saveProgress(nextActive.progress);
          setPrefs((prev) => ({
            ...prev,
            selectedForm: nextActive.form,
          }));
        }
      }
      return { ok: true };
    },
    [profilesStore, progress, prefs.selectedForm],
  );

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
        const isFirstRating = !Object.prototype.hasOwnProperty.call(prev.flashcardRatings, cardId);
        const nextBase: UserProgress = {
          ...prev,
          flashcardRatings: {
            ...prev.flashcardRatings,
            [cardId]: confidence,
          },
        };
        return isFirstRating ? awardXpAndStreak(nextBase, 5, new Date(), 2, true) : nextBase;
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
      linkedChapterIds?: string[],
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

        let nextChapters = prev.chapters;
        if (won && Array.isArray(linkedChapterIds) && linkedChapterIds.length > 0) {
          nextChapters = { ...prev.chapters };
          for (const chapterId of linkedChapterIds) {
            if (!getChapterById(chapterId)) continue;
            const currentChapter = nextChapters[chapterId] ?? createEmptyChapterProgress();
            const bestBossStars = Math.max(currentChapter.bossBestStars ?? 0, safeStars);
            nextChapters[chapterId] = withRecomputedMastery(chapterId, {
              ...currentChapter,
              bossCompleted: true,
              bossBestStars: bestBossStars,
            });
          }
        }

        const nextBase: UserProgress = {
          ...prev,
          chapters: nextChapters,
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

  const completeOnboarding = useCallback(
    (opts: { studentName?: string; form: FormLevel; dailyMinutes: DailyPaceMinutes }) => {
      const targetActivities = getDailyTargetForPace(opts.dailyMinutes);
      setPrefs((prev) => ({
        ...prev,
        selectedForm: opts.form,
      }));
      setProgress((prev) => {
        const cleanName =
          typeof opts.studentName === 'string' && opts.studentName.trim().length > 0
            ? opts.studentName.trim().slice(0, 32)
            : prev.studentName;
        return {
          ...prev,
          studentName: cleanName,
          onboardingCompleted: true,
          dailyMinutesGoal: opts.dailyMinutes,
          dailyGoalTarget: targetActivities,
        };
      });
    },
    [],
  );

  const markBossCompleted = useCallback((chapterId: string, stars: number) => {
    const safeStars = Math.max(1, Math.min(3, Math.round(stars)));
    setProgress((prev) => {
      const current = prev.chapters[chapterId] ?? createEmptyChapterProgress();
      const firstClear = !current.bossCompleted;
      const updatedChapter = withRecomputedMastery(chapterId, {
        ...current,
        bossCompleted: true,
        bossBestStars: Math.max(current.bossBestStars ?? 0, safeStars),
      });
      const nextBase: UserProgress = {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: updatedChapter,
        },
      };
      return firstClear
        ? awardXpAndStreak(nextBase, 50, new Date(), 25, true)
        : awardXpAndStreak(nextBase, 15, new Date(), 8, true);
    });
  }, []);

  const buyShopItem = useCallback(
    (itemId: ShopItemId): { ok: boolean; message: string } => {
      const result = purchaseShopItem(progress, itemId);
      if (result.ok) {
        setProgress(result.progress);
      }
      return { ok: result.ok, message: result.message };
    },
    [progress],
  );

  const equipAvatar = useCallback((avatarId: ScientistAvatarId) => {
    setProgress((prev) => {
      if (!prev.ownedAvatars.includes(avatarId)) return prev;
      return {
        ...prev,
        equippedAvatar: avatarId,
      };
    });
  }, []);

  const consumeHintToken = useCallback((): boolean => {
    if ((progress.hintTokens ?? 0) <= 0) return false;
    setProgress((prev) => ({
      ...prev,
      hintTokens: Math.max(0, (prev.hintTokens ?? 0) - 1),
    }));
    return true;
  }, [progress.hintTokens]);

  const recordFoundationResult = useCallback(
    (skill: FoundationSkillId, correctFirstTry: boolean, corrected: boolean) => {
      setProgress((prev) => {
        const current = prev.foundationSkills?.[skill] ?? { attempts: 0, correct: 0, corrections: 0 };
        const nextBase: UserProgress = {
          ...prev,
          foundationSkills: {
            ...prev.foundationSkills,
            [skill]: {
              attempts: current.attempts + 1,
              correct: current.correct + (correctFirstTry || corrected ? 1 : 0),
              corrections: current.corrections + (corrected ? 1 : 0),
            },
          },
          masteryStars: (prev.masteryStars ?? 0) + (correctFirstTry ? 1 : 0),
          effortStars: (prev.effortStars ?? 0) + (corrected ? 1 : 0),
        };
        return awardXpAndStreak(nextBase, correctFirstTry ? 15 : 10, new Date(), 5, true);
      });
    },
    [],
  );

  const recordRescueMissionComplete = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      rescueMissionsCompleted: (prev.rescueMissionsCompleted ?? 0) + 1,
    }));
  }, []);

  const recordVideoQuickCheck = useCallback((videoId: string, correct: boolean) => {
    if (!correct) return;
    setProgress((prev) => {
      if (prev.videoQuickChecks?.[videoId]) return prev;
      const nextBase: UserProgress = {
        ...prev,
        videoQuickChecks: { ...prev.videoQuickChecks, [videoId]: true },
        masteryStars: (prev.masteryStars ?? 0) + 1,
      };
      return awardXpAndStreak(nextBase, 10, new Date(), 5, true);
    });
  }, []);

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
    setProfilesStore((prev) => {
      const next = syncActiveProfile(prev, fresh, prefs.selectedForm);
      saveProfilesStore(next);
      return next;
    });
  }, [prefs.selectedForm]);

  const enableParentPin = useCallback((pin: string): boolean => {
    const ok = setParentPin(pin);
    if (ok) {
      setParentPinEnabled(true);
    }
    return ok;
  }, []);

  const disableParentPin = useCallback((currentPin: string): boolean => {
    if (!verifyParentPin(currentPin)) return false;
    clearParentPin();
    setParentPinEnabled(false);
    return true;
  }, []);

  const checkParentPin = useCallback((pin: string): boolean => {
    return verifyParentPin(pin);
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
      setSelectedForm,
      setFontSize,
      profiles: profilesStore.profiles,
      activeProfileId: profilesStore.activeProfileId,
      switchProfile,
      addProfile,
      removeProfile,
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
      completeOnboarding,
      markBossCompleted,
      buyShopItem,
      equipAvatar,
      consumeHintToken,
      recordFoundationResult,
      recordRescueMissionComplete,
      recordVideoQuickCheck,
      exportBackup,
      importBackup,
      resetProgress,
      parentPinEnabled,
      enableParentPin,
      disableParentPin,
      checkParentPin,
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
      setSelectedForm,
      setFontSize,
      profilesStore.profiles,
      profilesStore.activeProfileId,
      switchProfile,
      addProfile,
      removeProfile,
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
      completeOnboarding,
      markBossCompleted,
      buyShopItem,
      equipAvatar,
      consumeHintToken,
      recordFoundationResult,
      recordRescueMissionComplete,
      recordVideoQuickCheck,
      exportBackup,
      importBackup,
      resetProgress,
      parentPinEnabled,
      enableParentPin,
      disableParentPin,
      checkParentPin,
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
