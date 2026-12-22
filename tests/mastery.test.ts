import { describe, expect, it } from 'vitest';
import {
  buildRescuePlan,
  computeChapterMastery,
  getUasaGrade,
  scoreStructuredAnswer,
} from '../src/lib/mastery';
import {
  createDefaultPreferences,
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
} from '../src/lib/storage';
import { allChapters, getChapterById } from '../src/data';
import type { ChapterProgress } from '../src/types/science';

describe('UASA Grading, Mastery, Rescue Plan & Storage', () => {
  it('getUasaGrade memetakan sempadan gred rasmi UASA KPM dengan tepat', () => {
    expect(getUasaGrade(82)).toMatchObject({ grade: 'A', isSkorA: true });
    expect(getUasaGrade(100)).toMatchObject({ grade: 'A', isSkorA: true });
    expect(getUasaGrade(81)).toMatchObject({ grade: 'B', isSkorA: false });
    expect(getUasaGrade(66)).toMatchObject({ grade: 'B', isSkorA: false });
    expect(getUasaGrade(65)).toMatchObject({ grade: 'C', isSkorA: false });
    expect(getUasaGrade(50)).toMatchObject({ grade: 'C', isSkorA: false });
    expect(getUasaGrade(49)).toMatchObject({ grade: 'D', isSkorA: false });
    expect(getUasaGrade(35)).toMatchObject({ grade: 'D', isSkorA: false });
    expect(getUasaGrade(34)).toMatchObject({ grade: 'E', isSkorA: false });
    expect(getUasaGrade(20)).toMatchObject({ grade: 'E', isSkorA: false });
    expect(getUasaGrade(19)).toMatchObject({ grade: 'F', isSkorA: false });
    expect(getUasaGrade(0)).toMatchObject({ grade: 'F', isSkorA: false });
  });

  it('computeChapterMastery mengembalikan 0 jika tiada kemajuan, meningkat secara progresif, dan mencapai 100 apabila lengkap', () => {
    const chapterWithLab = allChapters.find((c) => Boolean(c.labId))!;
    expect(chapterWithLab).toBeDefined();

    expect(computeChapterMastery(undefined, chapterWithLab)).toBe(0);

    const partialLessons: ChapterProgress = {
      lessonsRead: [chapterWithLab.lessons[0].id],
      quizAnswers: {},
      labCompleted: false,
      mastery: 0,
      lastVisited: '2026-01-01',
    };
    const m1 = computeChapterMastery(partialLessons, chapterWithLab);
    expect(m1).toBeGreaterThan(0);
    expect(m1).toBeLessThan(100);

    const withLab: ChapterProgress = {
      ...partialLessons,
      labCompleted: true,
    };
    const m2 = computeChapterMastery(withLab, chapterWithLab);
    expect(m2).toBeGreaterThan(m1);

    const withQuiz: ChapterProgress = {
      ...withLab,
      quizAnswers: {
        [chapterWithLab.questions[0].id]: { correct: true, attempts: 1 },
      },
    };
    const m3 = computeChapterMastery(withQuiz, chapterWithLab);
    expect(m3).toBeGreaterThan(m2);
    expect(m3).toBeLessThan(100);

    const fullQuiz: Record<string, { correct: boolean; attempts: number }> = {};
    for (const q of chapterWithLab.questions) {
      fullQuiz[q.id] = { correct: true, attempts: 1 };
    }
    const complete: ChapterProgress = {
      lessonsRead: chapterWithLab.lessons.map((l) => l.id),
      quizAnswers: fullQuiz,
      labCompleted: true,
      mastery: 100,
      lastVisited: '2026-01-01',
    };
    expect(computeChapterMastery(complete, chapterWithLab)).toBe(100);

    const chapterWithoutLab = allChapters.find((c) => !c.labId)!;
    expect(chapterWithoutLab).toBeDefined();
    const noLabQuiz: Record<string, { correct: boolean; attempts: number }> = {};
    for (const q of chapterWithoutLab.questions) {
      noLabQuiz[q.id] = { correct: true, attempts: 1 };
    }
    expect(
      computeChapterMastery(
        {
          lessonsRead: chapterWithoutLab.lessons.map((l) => l.id),
          quizAnswers: noLabQuiz,
          labCompleted: false,
          mastery: 100,
          lastVisited: '2026-01-01',
        },
        chapterWithoutLab,
      ),
    ).toBe(100);
  });

  it('buildRescuePlan mengutamakan bab dengan soalan salah serta penguasaan rendah dan mengira targetGapToA', () => {
    const chA = getChapterById('f1-1')!;
    const chB = getChapterById('f1-2')!;
    const chC = getChapterById('f1-3')!;

    const makeFullProgress = (ch: typeof chA): ChapterProgress => ({
      lessonsRead: ch.lessons.map((l) => l.id),
      quizAnswers: Object.fromEntries(ch.questions.map((q) => [q.id, { correct: true, attempts: 1 }])),
      labCompleted: true,
      mastery: 100,
      lastVisited: '2026-01-01',
    });

    const progressMap: Record<string, ChapterProgress> = {
      [chA.id]: makeFullProgress(chA),
      [chB.id]: {
        lessonsRead: [],
        quizAnswers: {},
        labCompleted: false,
        mastery: 0,
        lastVisited: '2026-01-01',
      },
      [chC.id]: {
        lessonsRead: [chC.lessons[0].id],
        quizAnswers: {},
        labCompleted: false,
        mastery: 20,
        lastVisited: '2026-01-01',
      },
    };

    const wrongIds = [chC.questions[0].id, chC.questions[1].id];
    const plan = buildRescuePlan([chA, chB, chC], wrongIds, progressMap);

    expect(plan.priorityChapters[0].id).toBe(chC.id);
    expect(plan.priorityChapters[1].id).toBe(chB.id);
    expect(plan.readinessPercent).toBeGreaterThan(0);
    expect(plan.readinessPercent).toBeLessThan(82);
    expect(plan.targetGapToA).toBe(82 - plan.readinessPercent);

    const allMasteredPlan = buildRescuePlan(
      [chA],
      [],
      { [chA.id]: makeFullProgress(chA) },
    );
    expect(allMasteredPlan.readinessPercent).toBe(100);
    expect(allMasteredPlan.targetGapToA).toBe(0);
  });

  it('scoreStructuredAnswer memadankan kata kunci varian "/" tanpa mengira huruf besar/kecil dan mengendalikan input kosong dengan selamat', () => {
    const keywords = ['oksigen / O2', 'karbon dioksida / CO2', 'klorofil'];

    const res1 = scoreStructuredAnswer('Tumbuhan menyerap O2 dan mempunyai KLOROFIL.', keywords);
    expect(res1.matched).toEqual(['oksigen / O2', 'klorofil']);
    expect(res1.missed).toEqual(['karbon dioksida / CO2']);
    expect(res1.scoreRatio).toBeCloseTo(2 / 3);

    const resEmpty = scoreStructuredAnswer('   ', keywords);
    expect(resEmpty.matched).toEqual([]);
    expect(resEmpty.missed).toEqual(keywords);
    expect(resEmpty.scoreRatio).toBe(0);

    const resNoKeywords = scoreStructuredAnswer('', []);
    expect(resNoKeywords.scoreRatio).toBe(0);
  });

  it('exportProgressJson dan importProgressJson menyokong pusingan penuh serta menolak JSON rosak dengan selamat', () => {
    const progress = createDefaultProgress();
    progress.xp = 240;
    progress.streakDays = 5;
    progress.lastActiveDate = '2026-05-01';
    progress.diagnosticCompleted = true;
    progress.diagnosticWeakIds = ['f2-6', 'f3-5'];
    progress.flashcardRatings = { 'fc-1': 'easy', 'fc-2': 'hard' };
    progress.chapters['f1-1'] = {
      lessonsRead: ['f1-1-l1'],
      quizAnswers: { 'f1-1-q1': { correct: true, attempts: 1 } },
      labCompleted: true,
      mastery: 65,
      lastVisited: '2026-05-01',
    };

    const prefs = { ...createDefaultPreferences(), dlpMode: true, theme: 'dark' as const };
    const exported = exportProgressJson(progress, prefs);
    const imported = importProgressJson(exported);

    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.progress).toEqual(progress);
      expect(imported.prefs).toEqual(prefs);
    }

    const malformed = importProgressJson('{ bukan json sah');
    expect(malformed.ok).toBe(false);

    const notObject = importProgressJson('[1, 2, 3]');
    expect(notObject.ok).toBe(false);

    const wrongPrimitive = importProgressJson('12345');
    expect(wrongPrimitive.ok).toBe(false);
  });
});
