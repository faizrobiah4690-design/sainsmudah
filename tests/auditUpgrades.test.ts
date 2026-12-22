import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import { DIAGNOSTIC_QUESTIONS } from '../src/data/formulas';
import { GAMES_CATALOG } from '../src/games/data/gamesCatalog';
import { isSafeAiEndpoint } from '../src/lib/aiClient';
import { getReportCardSummary } from '../src/lib/badges';
import {
  buildFormScopedRescuePlan,
  estimatePbdLevel,
  getChapterMasteryStatus,
  hasChapterAttempt,
} from '../src/lib/mastery';
import {
  clearParentPin,
  createDefaultPreferences,
  createDefaultProgress,
  createProfile,
  deleteProfile,
  exportProgressJson,
  hasParentPin,
  importProgressJson,
  MAX_PROFILES,
  PARENT_PIN_STORAGE_KEY,
  setParentPin,
  syncActiveProfile,
  verifyParentPin,
  type ProfilesStore,
} from '../src/lib/storage';
import type { Chapter, ChapterProgress } from '../src/types/science';

const ROOT = resolve(process.cwd());

function readProjectFile(relPath: string): string {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

function collectSourceFiles(dirRel: string, extensions: string[]): string[] {
  const results: string[] = [];
  const walk = (absDir: string) => {
    for (const entry of readdirSync(absDir)) {
      const fullPath = join(absDir, entry);
      const st = statSync(fullPath);
      if (st.isDirectory()) {
        walk(fullPath);
      } else if (extensions.some((ext) => entry.endsWith(ext))) {
        results.push(fullPath);
      }
    }
  };
  walk(join(ROOT, dirRel));
  return results;
}

function makeMasteredProgress(chapter: Chapter): ChapterProgress {
  return {
    lessonsRead: chapter.lessons.map((l) => l.id),
    quizAnswers: Object.fromEntries(
      chapter.questions.map((q) => [q.id, { correct: true, attempts: 1 }]),
    ),
    labCompleted: Boolean(chapter.labId),
    mastery: 100,
    lastVisited: '2026-12-22',
  };
}

describe('Audit Upgrades Verification Suite', () => {
  describe('1. Preference persistence & legacy v1 compatibility', () => {
    it('createDefaultPreferences initializes selectedForm to 1 and fontSize to normal', () => {
      const defaults = createDefaultPreferences();
      expect(defaults).toEqual({
        dlpMode: false,
        theme: 'light',
        selectedForm: 1,
        fontSize: 'normal',
      });
    });

    it('exportProgressJson and importProgressJson round-trip selectedForm and fontSize', () => {
      const progress = createDefaultProgress();
      const prefs = {
        dlpMode: true,
        theme: 'dark' as const,
        selectedForm: 2 as const,
        fontSize: 'xlarge' as const,
      };
      const exported = exportProgressJson(progress, prefs);
      const imported = importProgressJson(exported);
      expect(imported.ok).toBe(true);
      if (!imported.ok) return;
      expect(imported.prefs).toEqual(prefs);
    });

    it('importProgressJson sanitizes invalid selectedForm and fontSize values', () => {
      const raw = JSON.stringify({
        app: 'SainsMudah',
        version: 1,
        progress: createDefaultProgress(),
        prefs: {
          dlpMode: 1,
          theme: 'neon',
          selectedForm: 99,
          fontSize: 'gigantic',
        },
      });
      const imported = importProgressJson(raw);
      expect(imported.ok).toBe(true);
      if (!imported.ok) return;
      expect(imported.prefs).toEqual({
        dlpMode: true,
        theme: 'light',
        selectedForm: 1,
        fontSize: 'normal',
      });
    });

    it('importProgressJson remains 100% backward compatible with legacy v1 JSON lacking selectedForm/fontSize', () => {
      const legacyJson = JSON.stringify({
        app: 'SainsMudah',
        version: 1,
        exportedAt: '2026-01-01T00:00:00.000Z',
        progress: {
          studentName: 'Aina',
          xp: 120,
          coins: 30,
          streakDays: 2,
          lastActiveDate: '2026-01-01',
          dailyGoalTarget: 5,
          dailyCompletedToday: 2,
          dailyDate: '2026-01-01',
          battlesWon: 1,
          bestSpeedRunScore: 4,
          chapters: {},
          uasaHistory: [],
          flashcardRatings: {},
          diagnosticWeakIds: [],
          diagnosticCompleted: false,
        },
        prefs: {
          dlpMode: false,
          theme: 'dark',
        },
      });

      const imported = importProgressJson(legacyJson);
      expect(imported.ok).toBe(true);
      if (!imported.ok) return;
      expect(imported.progress.studentName).toBe('Aina');
      expect(imported.progress.xp).toBe(120);
      expect(imported.progress.gameProgress).toEqual({});
      expect(imported.prefs).toEqual({
        dlpMode: false,
        theme: 'dark',
        selectedForm: 1,
        fontSize: 'normal',
      });
    });
  });

  describe('2. Multi-profile CRUD and sibling isolation', () => {
    it('enforces MAX_PROFILES = 5, refuses deleting last profile, and isolates sibling progress', () => {
      expect(MAX_PROFILES).toBe(5);

      const initialStore: ProfilesStore = {
        activeProfileId: 'default',
        profiles: [
          {
            id: 'default',
            name: 'Along',
            form: 3,
            progress: { ...createDefaultProgress(), studentName: 'Along', xp: 250 },
            updatedAt: '2026-12-22T00:00:00.000Z',
          },
        ],
      };

      // Refuse deleting the last remaining profile
      const deleteOnly = deleteProfile(initialStore, 'default');
      expect(deleteOnly.error).toBeTruthy();
      expect(deleteOnly.store.profiles).toHaveLength(1);

      // Create up to MAX_PROFILES
      let store = initialStore;
      const names = ['Angah', 'Alang', 'Uda', 'Busu'];
      for (let i = 0; i < names.length; i += 1) {
        const res = createProfile(store, names[i], ((i % 3) + 1) as 1 | 2 | 3);
        expect(res.error).toBeUndefined();
        expect(res.created).not.toBeNull();
        store = res.store;
      }
      expect(store.profiles).toHaveLength(MAX_PROFILES);

      // Refuse 6th profile
      const overflow = createProfile(store, 'Extra', 1);
      expect(overflow.created).toBeNull();
      expect(overflow.error).toBeTruthy();
      expect(overflow.store.profiles).toHaveLength(MAX_PROFILES);

      // Sync active profile updates only the active sibling
      const siblingId = store.profiles[1].id;
      const syncedProgress = {
        ...createDefaultProgress(),
        studentName: 'Along Kemaskini',
        xp: 900,
        chapters: { 'f3-1': makeMasteredProgress(allChapters.find((c) => c.id === 'f3-1')!) },
      };
      const synced = syncActiveProfile(store, syncedProgress, 3);
      const updatedActive = synced.profiles.find((p) => p.id === 'default');
      const untouchedSibling = synced.profiles.find((p) => p.id === siblingId);
      expect(updatedActive?.progress.xp).toBe(900);
      expect(updatedActive?.progress.chapters['f3-1']).toBeDefined();
      expect(untouchedSibling?.progress.xp).toBe(0);
      expect(untouchedSibling?.progress.chapters).toEqual({});

      // Deleting active profile shifts activeProfileId to a remaining sibling
      const afterDeleteActive = deleteProfile(synced, 'default');
      expect(afterDeleteActive.error).toBeUndefined();
      expect(afterDeleteActive.store.profiles).toHaveLength(MAX_PROFILES - 1);
      expect(afterDeleteActive.store.activeProfileId).not.toBe('default');
      expect(
        afterDeleteActive.store.profiles.some(
          (p) => p.id === afterDeleteActive.store.activeProfileId,
        ),
      ).toBe(true);
    });
  });

  describe('3. Honest mastery status, PBD TP1-TP6, form-scoped rescue plan, and report card', () => {
    it('classifies belum-mula, sedang-belajar, perlu-ulang-kaji, and dikuasai accurately', () => {
      const chapter = allChapters[0];
      expect(hasChapterAttempt(undefined)).toBe(false);
      expect(getChapterMasteryStatus(undefined, chapter)).toBe('belum-mula');

      // Flagged weak even if unattempted -> perlu-ulang-kaji
      expect(getChapterMasteryStatus(undefined, chapter, new Set([chapter.id]))).toBe(
        'perlu-ulang-kaji',
      );

      // Reading lessons without failing quiz -> sedang-belajar
      const readingOnly: ChapterProgress = {
        lessonsRead: [chapter.lessons[0].id],
        quizAnswers: {},
        labCompleted: false,
        mastery: 10,
        lastVisited: '2026-12-22',
      };
      expect(hasChapterAttempt(readingOnly)).toBe(true);
      expect(getChapterMasteryStatus(readingOnly, chapter)).toBe('sedang-belajar');

      // Quiz attempted with low mastery (< 60) -> perlu-ulang-kaji
      const quizWeak: ChapterProgress = {
        lessonsRead: [],
        quizAnswers: { [chapter.questions[0].id]: { correct: false, attempts: 2 } },
        labCompleted: false,
        mastery: 0,
        lastVisited: '2026-12-22',
      };
      expect(getChapterMasteryStatus(quizWeak, chapter)).toBe('perlu-ulang-kaji');

      // Mastered (>= 82) -> dikuasai
      expect(getChapterMasteryStatus(makeMasteredProgress(chapter), chapter)).toBe('dikuasai');
    });

    it('estimatePbdLevel covers TP1 to TP6 boundaries accurately', () => {
      expect(estimatePbdLevel(0, 0, 0).level).toBe(1);
      expect(estimatePbdLevel(19, 1, 0).level).toBe(1);
      expect(estimatePbdLevel(20, 1, 0).level).toBe(2);
      expect(estimatePbdLevel(35, 2, 0).level).toBe(2);
      expect(estimatePbdLevel(36, 2, 0).level).toBe(3);
      expect(estimatePbdLevel(51, 2, 0).level).toBe(3);
      expect(estimatePbdLevel(52, 3, 0).level).toBe(4);
      expect(estimatePbdLevel(67, 3, 0).level).toBe(4);
      expect(estimatePbdLevel(68, 4, 0).level).toBe(5);
      expect(estimatePbdLevel(81, 4, 0).level).toBe(5);
      expect(estimatePbdLevel(82, 5, 0).level).toBe(6);

      // Weighted scoreBasis when UASA percent > 0 (0.55 * avg + 0.45 * uasa)
      expect(estimatePbdLevel(80, 4, 85).level).toBe(6); // Math.round(44 + 38.25) = 82
      expect(estimatePbdLevel(60, 4, 60).level).toBe(4); // 60
    });

    it('buildFormScopedRescuePlan scopes to selected form and separates untouched vs weak', () => {
      const f1Chapters = allChapters.filter((c) => c.form === 1);
      const f1Weak = f1Chapters[0];
      const f1Mastered = f1Chapters[1];
      const f2Flagged = allChapters.find((c) => c.form === 2)!;

      const progressMap: Record<string, ChapterProgress> = {
        [f1Weak.id]: {
          lessonsRead: [],
          quizAnswers: { [f1Weak.questions[0].id]: { correct: false, attempts: 1 } },
          labCompleted: false,
          mastery: 0,
          lastVisited: '2026-12-22',
        },
        [f1Mastered.id]: makeMasteredProgress(f1Mastered),
      };

      const plan = buildFormScopedRescuePlan(allChapters, 1, [f2Flagged.id], progressMap);
      expect(plan.priorityChapters.every((c) => c.form === 1)).toBe(true);
      expect(plan.untouchedChapters.every((c) => c.form === 1)).toBe(true);
      expect(plan.priorityChapters.map((c) => c.id)).toContain(f1Weak.id);
      expect(plan.priorityChapters.map((c) => c.id)).not.toContain(f2Flagged.id);
      expect(plan.priorityChapters.map((c) => c.id)).not.toContain(f1Mastered.id);
      expect(plan.untouchedChapters.length).toBe(f1Chapters.length - 2);
      expect(plan.untouchedChapters.map((c) => c.id)).not.toContain(f1Weak.id);
      expect(plan.untouchedChapters.map((c) => c.id)).not.toContain(f1Mastered.id);
    });

    it('getReportCardSummary excludes unattempted non-flagged chapters from weakChapters and counts unattemptedChaptersCount', () => {
      const fresh = createDefaultProgress();
      const emptySummary = getReportCardSummary(fresh, allChapters);
      expect(emptySummary.weakChapters).toHaveLength(0);
      expect(emptySummary.attemptedChaptersCount).toBe(0);
      expect(emptySummary.unattemptedChaptersCount).toBe(allChapters.length);

      const flagged = allChapters[2];
      const attemptedWeak = allChapters[0];
      const attemptedProgress = {
        ...fresh,
        diagnosticWeakIds: [flagged.id],
        chapters: {
          [attemptedWeak.id]: {
            lessonsRead: [],
            quizAnswers: { [attemptedWeak.questions[0].id]: { correct: false, attempts: 1 } },
            labCompleted: false,
            mastery: 0,
            lastVisited: '2026-12-22',
          },
        },
      };

      const summary = getReportCardSummary(attemptedProgress, allChapters);
      const weakIds = summary.weakChapters.map((item) => item.chapter.id);
      expect(weakIds).toContain(flagged.id);
      expect(weakIds).toContain(attemptedWeak.id);
      expect(summary.weakChapters).toHaveLength(2);
      expect(summary.attemptedChaptersCount).toBe(1);
      expect(summary.unattemptedChaptersCount).toBe(allChapters.length - 1);
    });
  });

  describe('4. DIAGNOSTIC_QUESTIONS completeness & integrity', () => {
    it('has 24 valid questions (8 per form) including all original 12 IDs', () => {
      expect(DIAGNOSTIC_QUESTIONS).toHaveLength(24);
      expect(DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 1)).toHaveLength(8);
      expect(DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 2)).toHaveLength(8);
      expect(DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 3)).toHaveLength(8);

      const ids = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.id));
      expect(ids.size).toBe(24);
      for (const form of [1, 2, 3] as const) {
        for (let idx = 1; idx <= 4; idx += 1) {
          expect(ids.has(`diag-f${form}-${idx}`)).toBe(true);
        }
      }

      const chapterIds = new Set(allChapters.map((c) => c.id));
      for (const q of DIAGNOSTIC_QUESTIONS) {
        expect(chapterIds.has(q.chapterId)).toBe(true);
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.options.every((opt) => opt.trim().length > 0)).toBe(true);
      }
    });
  });

  describe('5. Security hardening', () => {
    it('isSafeAiEndpoint allows safe targets and blocks SSRF/unsafe schemes/credentials', () => {
      expect(isSafeAiEndpoint('', 'offline')).toBe(true);
      expect(isSafeAiEndpoint('/api/sainsbot', 'proxy')).toBe(true);
      expect(isSafeAiEndpoint('https://api.z.ai/api/paas/v4/chat/completions', 'zai-global')).toBe(
        true,
      );
      expect(isSafeAiEndpoint('https://openrouter.ai/api/v1/chat/completions', 'openrouter')).toBe(
        true,
      );

      const blockedUrls = [
        'http://api.z.ai/v1',
        'javascript:alert(1)',
        'file:///etc/passwd',
        'https://localhost/v1',
        'https://127.0.0.1/v1',
        'https://169.254.169.254/latest/meta-data/',
        'https://10.0.0.1/v1',
        'https://192.168.1.1/v1',
        'https://user:pass@api.z.ai/v1',
        '//evil.com/api/sainsbot',
      ];

      for (const url of blockedUrls) {
        expect(isSafeAiEndpoint(url, 'custom'), `custom should block ${url}`).toBe(false);
        expect(isSafeAiEndpoint(url, 'proxy'), `proxy should block ${url}`).toBe(false);
      }
    });

    it('importProgressJson is immune to prototype pollution keys', () => {
      const payload =
        '{"app":"SainsMudah","version":1,"progress":{"studentName":"Test","xp":10,"coins":0,"streakDays":0,"lastActiveDate":"","dailyGoalTarget":5,"dailyCompletedToday":0,"dailyDate":"","battlesWon":0,"bestSpeedRunScore":0,"chapters":{"__proto__":{"polluted":true,"mastery":99},"constructor":{"mastery":99},"prototype":{"mastery":99},"f1-1":{"lessonsRead":[],"quizAnswers":{"__proto__":{"correct":true,"attempts":1}},"labCompleted":false,"mastery":20,"lastVisited":""}},"uasaHistory":[],"flashcardRatings":{"__proto__":"easy","constructor":"good","prototype":"hard","card-1":"good"},"diagnosticWeakIds":[],"diagnosticCompleted":false,"gameProgress":{"__proto__":{"bestScore":999},"constructor":{"bestScore":999},"prototype":{"bestScore":999},"orbit-1":{"bestScore":50,"bestStars":2,"completedDifficulties":["mudah"],"attempts":1,"lastPlayed":""}}}}';

      const imported = importProgressJson(payload);
      expect(imported.ok).toBe(true);
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      if (!imported.ok) return;

      for (const unsafe of ['__proto__', 'constructor', 'prototype']) {
        expect(Object.prototype.hasOwnProperty.call(imported.progress.chapters, unsafe)).toBe(
          false,
        );
        expect(
          Object.prototype.hasOwnProperty.call(
            imported.progress.chapters['f1-1'].quizAnswers,
            unsafe,
          ),
        ).toBe(false);
        expect(
          Object.prototype.hasOwnProperty.call(imported.progress.flashcardRatings, unsafe),
        ).toBe(false);
        expect(
          Object.prototype.hasOwnProperty.call(imported.progress.gameProgress, unsafe),
        ).toBe(false);
      }

      expect(imported.progress.flashcardRatings['card-1']).toBe('good');
      expect(imported.progress.gameProgress['orbit-1']?.bestScore).toBe(50);
    });

    it('proxy handlers strip caller system role, prepend server prompt, avoid forwarding body.model, and set security headers', () => {
      for (const relPath of ['api/sainsbot.ts', 'functions/api/sainsbot.ts']) {
        const src = readProjectFile(relPath);
        expect(src, `${relPath} must allow only user/assistant caller roles`).toMatch(
          /msg\.role\s*!==\s*['"]user['"]\s*&&\s*msg\.role\s*!==\s*['"]assistant['"]/,
        );
        expect(src, `${relPath} must prepend server-owned system prompt`).toMatch(
          /\[\s*\{\s*role:\s*['"]system['"],\s*content:\s*TUTOR_SYSTEM_PROMPT\s*\}\s*,\s*\.\.\.safeCallerMessages\s*\]/,
        );
        expect(src, `${relPath} must not blindly forward body.model`).not.toMatch(/body\.model\b/);
        expect(src, `${relPath} must set X-Content-Type-Options`).toContain(
          'X-Content-Type-Options',
        );
        expect(src, `${relPath} must set nosniff`).toContain('nosniff');
        expect(src, `${relPath} must set Cache-Control`).toContain('Cache-Control');
        expect(src, `${relPath} must set no-store`).toContain('no-store');
      }
    });

    it('static secret scan finds zero hardcoded API tokens across src/, api/, and functions/', () => {
      const files = [
        ...collectSourceFiles('src', ['.ts', '.tsx', '.js', '.jsx', '.css']),
        ...collectSourceFiles('api', ['.ts', '.js']),
        ...collectSourceFiles('functions', ['.ts', '.js']),
      ];

      const secretPatterns = [
        /\bsk-[A-Za-z0-9_-]{16,}/,
        /\bghp_[A-Za-z0-9]{20,}/,
        /\bAIza[A-Za-z0-9_-]{20,}/,
        /Bearer\s+[A-Za-z0-9]{20,}/,
      ];

      const hits: string[] = [];
      for (const file of files) {
        const content = readFileSync(file, 'utf8');
        for (const pattern of secretPatterns) {
          if (pattern.test(content)) {
            hits.push(`${file} matched ${pattern.source}`);
          }
        }
      }

      expect(hits).toEqual([]);
    });
  });

  describe('6. Trademark & DESIGN.md compliance across updated files', () => {
    const UPDATED_FILES = [
      'src/games/data/gamesCatalog.ts',
      'src/pages/GamesHubPage.tsx',
      'src/pages/InfoParentsPage.tsx',
      'src/pages/HomePage.tsx',
      'src/pages/ChallengePage.tsx',
      'src/pages/DiagnosticPage.tsx',
      'src/pages/CurriculumPage.tsx',
      'src/pages/ChapterPage.tsx',
      'src/pages/ProgressPage.tsx',
      'src/pages/UasaSimulatorPage.tsx',
      'src/components/labs/CellExplorerLab.tsx',
      'src/components/labs/LabFrame.tsx',
      'src/components/learning/ChapterMediaGallery.tsx',
      'src/components/learning/TieredQuiz.tsx',
      'src/components/learning/InteractiveSlotsStudio.tsx',
      'src/components/learning/SainsBotDrawer.tsx',
      'src/components/learning/ReadAloudButton.tsx',
      'src/components/layout/Navbar.tsx',
      'src/components/layout/Footer.tsx',
      'src/games/components/GameShell.tsx',
      'src/games/engines/SuperMarioSainsGame.tsx',
    ];

    it('has zero em-dash, zero raw hex in .tsx, zero transition-all, and zero shadowBlur in src/games/', () => {
      const hexPattern = /#[0-9a-fA-F]{3,8}\b/;
      for (const relPath of UPDATED_FILES) {
        const src = readProjectFile(relPath);
        expect(src, `${relPath} contains em-dash`).not.toContain('\u2014');
        expect(src, `${relPath} contains transition-all`).not.toMatch(/transition-all|transition:\s*all/);
        if (relPath.endsWith('.tsx')) {
          expect(src, `${relPath} contains raw hex color`).not.toMatch(hexPattern);
        }
      }

      const gameFiles = collectSourceFiles('src/games', ['.ts', '.tsx']);
      for (const file of gameFiles) {
        const src = readFileSync(file, 'utf8');
        expect(src, `${file} contains shadowBlur`).not.toContain('shadowBlur');
      }
    });

    it('contains zero visible Nintendo/Mario/Bros trademark strings outside route id and SuperMarioSainsGame symbol', () => {
      const trademarkPattern = /Super Mario|\bMario\b|\bGoomba\b|\bKoopa\b|\bBowser\b|\bBros\b/i;
      for (const relPath of UPDATED_FILES) {
        const scrubbed = readProjectFile(relPath)
          .replaceAll('super-mario-sains', '')
          .replaceAll('SuperMarioSainsGame', '');
        expect(scrubbed, `${relPath} contains trademark string`).not.toMatch(trademarkPattern);
      }
    });

    it('TieredQuiz requires 2nd attempt before showing Tunjuk Jawapan and UASA page carries KPM disclaimer', () => {
      const quizSrc = readProjectFile('src/components/learning/TieredQuiz.tsx');
      expect(quizSrc).toMatch(/mcqWrongPicks\.length\s*>=\s*2/);
      expect(quizSrc).toContain('Cubaan 1 belum tepat');

      const uasaSrc = readProjectFile('src/pages/UasaSimulatorPage.tsx');
      expect(uasaSrc).toContain('bukan peperiksaan rasmi');
      expect(uasaSrc).toContain('KPM');
    });

    it('verifies InteractiveSlotsStudio bypass removal and SainsBotDrawer 18+ consent gate + endpoint check', () => {
      const slotsSrc = readProjectFile('src/components/learning/InteractiveSlotsStudio.tsx');
      expect(slotsSrc).not.toContain('Tandakan Slot Selesai');

      const botSrc = readProjectFile('src/components/learning/SainsBotDrawer.tsx');
      expect(botSrc).toContain('isSafeAiEndpoint');
      expect(botSrc).toMatch(/18\+/);
      expect(botSrc).toMatch(/ibu bapa|penjaga/i);
    });
  });

  describe('7. Parent PIN, honest UASA/AI copy, game timing labels, and flashcard XP guard', () => {
    it('Parent PIN helpers reject non-4-digit pins, store hash only, verify, and clear cleanly', () => {
      const store = new Map<string, string>();
      const mockLocalStorage = {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      };

      const prevWindow = (globalThis as Record<string, unknown>).window;
      (globalThis as Record<string, unknown>).window = { localStorage: mockLocalStorage };

      try {
        expect(hasParentPin()).toBe(false);
        expect(verifyParentPin('0000')).toBe(true);

        // Reject invalid PIN formats
        for (const bad of ['', '12', '123', '12345', 'abcd', '12a4']) {
          expect(setParentPin(bad), `should reject ${JSON.stringify(bad)}`).toBe(false);
        }
        expect(hasParentPin()).toBe(false);

        // Store valid 4-digit PIN as hash (never plaintext)
        expect(setParentPin('4829')).toBe(true);
        expect(hasParentPin()).toBe(true);
        const stored = store.get(PARENT_PIN_STORAGE_KEY);
        expect(stored).toBeDefined();
        expect(stored).not.toBe('4829');
        expect(stored).not.toContain('4829');

        // Verify right vs wrong PIN
        expect(verifyParentPin('4829')).toBe(true);
        expect(verifyParentPin('4828')).toBe(false);
        expect(verifyParentPin('0000')).toBe(false);
        expect(verifyParentPin('abcd')).toBe(false);

        // Clear cleanly
        clearParentPin();
        expect(hasParentPin()).toBe(false);
        expect(store.has(PARENT_PIN_STORAGE_KEY)).toBe(false);
        expect(verifyParentPin('9999')).toBe(true);
      } finally {
        if (prevWindow === undefined) {
          delete (globalThis as Record<string, unknown>).window;
        } else {
          (globalThis as Record<string, unknown>).window = prevWindow;
        }
      }
    });

    it('contains zero unverified official UASA claims or Privasi terjamin wording', () => {
      const targetFiles = [
        'src/pages/HomePage.tsx',
        'src/pages/UasaSimulatorPage.tsx',
        'src/lib/sainsBot.ts',
        'src/components/learning/SainsBotDrawer.tsx',
      ];
      const forbidden = [
        'Simulator UASA Rasmi',
        'Kad Laporan Rasmi UASA',
        'Strategi Skor A Rasmi UASA',
        'Privasi terjamin',
      ];

      for (const relPath of targetFiles) {
        const src = readProjectFile(relPath);
        for (const phrase of forbidden) {
          expect(src, `${relPath} must not contain "${phrase}"`).not.toContain(phrase);
        }
      }
    });

    it('SainsBotDrawer warns that AI can err and gates external AI behind Parent PIN', () => {
      const botSrc = readProjectFile('src/components/learning/SainsBotDrawer.tsx');
      expect(botSrc).toContain('Jawapan AI boleh silap');
      expect(botSrc).toMatch(/entry\.mode\s*===\s*['"]ai['"]/);
      expect(botSrc).toContain('parentPinEnabled');
      expect(botSrc).toContain('checkParentPin');
      expect(botSrc).toContain('isAiSettingsLocked');
    });

    it('all 7 games in GAMES_CATALOG define a non-empty timingLabel', () => {
      expect(GAMES_CATALOG).toHaveLength(7);
      for (const game of GAMES_CATALOG) {
        expect(
          typeof game.timingLabel === 'string' && game.timingLabel.trim().length > 0,
          `Game ${game.id} must have a non-empty timingLabel`,
        ).toBe(true);
      }
    });

    it('AppContext rateFlashcard guards XP awards to first rating only', () => {
      const ctxSrc = readProjectFile('src/context/AppContext.tsx');
      expect(ctxSrc).toMatch(
        /isFirstRating\s*=\s*!Object\.prototype\.hasOwnProperty\.call\(\s*prev\.flashcardRatings,\s*cardId\s*\)/,
      );
      expect(ctxSrc).toMatch(/isFirstRating\s*\?\s*awardXpAndStreak\(/);
    });

    it('index.html exposes complete 1200x630 Open Graph and Twitter Card link preview metadata backed by public/og-preview.png', () => {
      const html = readProjectFile('index.html');
      expect(html).not.toContain('\u2014');
      expect(html).toContain('property="og:image" content="https://sainsmudah.pages.dev/og-preview.png"');
      expect(html).toContain('property="og:image:width" content="1200"');
      expect(html).toContain('property="og:image:height" content="630"');
      expect(html).toContain('name="twitter:card" content="summary_large_image"');
      expect(html).toContain('name="twitter:image" content="https://sainsmudah.pages.dev/og-preview.png"');

      const buf = readFileSync(join(ROOT, 'public', 'og-preview.png'));
      // Valid PNG signature: 89 50 4E 47 0D 0A 1A 0A
      expect(buf.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
      const width = buf.readUInt32BE(16);
      const height = buf.readUInt32BE(20);
      expect(width).toBe(1200);
      expect(height).toBe(630);
      expect(buf.length).toBeLessThan(350_000);
    });
  });
});
