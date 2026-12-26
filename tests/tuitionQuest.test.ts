import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters, form1Chapters } from '../src/data';
import { computeChapterMastery } from '../src/lib/mastery';
import {
  awardXpAndStreak,
  createDefaultPreferences,
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
} from '../src/lib/storage';
import {
  buildParentWhatsappReport,
  buildScaffoldedPromptData,
  computeChapterStars,
  computeRoadToAProgress,
  getRankProgressPercent,
  getScientistRank,
  purchaseShopItem,
  SCIENTIST_RANKS,
} from '../src/lib/tuition';
import type { ChapterProgress } from '../src/types/science';

const ROOT = resolve(process.cwd());

describe('Tuition-Game Upgrade (Laluan Skor A)', () => {
  it('computeChapterMastery menambah +15 bonus untuk bossCompleted (terhad 100) tanpa merosakkan keserasian lama', () => {
    const ch = allChapters[0];
    const base: ChapterProgress = {
      lessonsRead: [ch.lessons[0].id],
      quizAnswers: {},
      labCompleted: false,
      mastery: 0,
      lastVisited: '2026-12-26',
    };
    const withoutBoss = computeChapterMastery(base, ch);
    const withBoss = computeChapterMastery({ ...base, bossCompleted: true }, ch);
    expect(withBoss).toBe(Math.min(100, withoutBoss + 15));

    const completeNoBoss: ChapterProgress = {
      lessonsRead: ch.lessons.map((l) => l.id),
      quizAnswers: Object.fromEntries(ch.questions.map((q) => [q.id, { correct: true, attempts: 1 }])),
      labCompleted: Boolean(ch.labId),
      mastery: 100,
      lastVisited: '2026-12-26',
    };
    expect(computeChapterMastery(completeNoBoss, ch)).toBe(100);
    expect(computeChapterMastery({ ...completeNoBoss, bossCompleted: true }, ch)).toBe(100);
  });

  it('computeChapterStars mengira 0 hingga 3 bintang berdasarkan penguasaan & boss', () => {
    const ch = form1Chapters[0];
    expect(computeChapterStars(undefined, ch)).toBe(0);

    const started: ChapterProgress = {
      lessonsRead: [ch.lessons[0].id],
      quizAnswers: {},
      labCompleted: false,
      mastery: 10,
      lastVisited: '2026-12-26',
    };
    expect(computeChapterStars(started, ch)).toBe(1);

    const partialWithBoss: ChapterProgress = {
      lessonsRead: ch.lessons.map((l) => l.id),
      quizAnswers: {},
      labCompleted: Boolean(ch.labId),
      mastery: 55,
      lastVisited: '2026-12-26',
      bossCompleted: true,
    };
    expect(computeChapterStars(partialWithBoss, ch)).toBe(2);

    const masteredWithBoss: ChapterProgress = {
      lessonsRead: ch.lessons.map((l) => l.id),
      quizAnswers: Object.fromEntries(ch.questions.map((q) => [q.id, { correct: true, attempts: 1 }])),
      labCompleted: Boolean(ch.labId),
      mastery: 100,
      lastVisited: '2026-12-26',
      bossCompleted: true,
    };
    expect(computeChapterStars(masteredWithBoss, ch)).toBe(3);
  });

  it('getScientistRank merangkumi semua 6 tangga pangkat dari 0 hingga 2200+ XP', () => {
    expect(SCIENTIST_RANKS).toHaveLength(6);
    expect(getScientistRank(0).title).toBe('Pelatih Makmal');
    expect(getScientistRank(150).title).toBe('Perantis Sains');
    expect(getScientistRank(400).title).toBe('Saintis Muda');
    expect(getScientistRank(800).title).toBe('Penyelidik KSSM');
    expect(getScientistRank(1400).title).toBe('Pakar Eksperimen');
    expect(getScientistRank(2200).title).toBe('Profesor Skor A');
    expect(getRankProgressPercent(2500)).toBe(100);
    expect(getRankProgressPercent(75)).toBe(50);
  });

  it('purchaseShopItem menolak baki tidak cukup, menindan bekalan, dan menghalang avatar berganda', () => {
    const poor = createDefaultProgress();
    const failRes = purchaseShopItem(poor, 'streak-freeze');
    expect(failRes.ok).toBe(false);
    expect(failRes.progress.streakFreezes).toBe(0);

    const rich = { ...poor, coins: 200 };
    const buyFreeze = purchaseShopItem(rich, 'streak-freeze');
    expect(buyFreeze.ok).toBe(true);
    expect(buyFreeze.progress.coins).toBe(140);
    expect(buyFreeze.progress.streakFreezes).toBe(1);

    const buyHints = purchaseShopItem(buyFreeze.progress, 'hint-pack');
    expect(buyHints.ok).toBe(true);
    expect(buyHints.progress.coins).toBe(100);
    expect(buyHints.progress.hintTokens).toBe(5);

    const buyAvatar = purchaseShopItem(buyHints.progress, 'avatar-microscope');
    expect(buyAvatar.ok).toBe(true);
    expect(buyAvatar.progress.ownedAvatars).toContain('microscope');
    expect(buyAvatar.progress.equippedAvatar).toBe('microscope');

    const dupAvatar = purchaseShopItem(buyAvatar.progress, 'avatar-microscope');
    expect(dupAvatar.ok).toBe(false);
  });

  it('awardXpAndStreak menggunakan Pelindung Streak apabila terlepas 1 hari (diff === 2)', () => {
    const protectedState = {
      ...createDefaultProgress(),
      streakDays: 5,
      streakFreezes: 1,
      lastActiveDate: '2026-12-20',
    };
    const nextDay2 = awardXpAndStreak(protectedState, 10, new Date('2026-12-22T10:00:00'));
    expect(nextDay2.streakDays).toBe(6);
    expect(nextDay2.streakFreezes).toBe(0);

    const unprotectedState = {
      ...createDefaultProgress(),
      streakDays: 5,
      streakFreezes: 0,
      lastActiveDate: '2026-12-20',
    };
    const resetRes = awardXpAndStreak(unprotectedState, 10, new Date('2026-12-22T10:00:00'));
    expect(resetRes.streakDays).toBe(1);
    expect(resetRes.streakFreezes).toBe(0);
  });

  it('buildScaffoldedPromptData menghasilkan rangka ayat dan cip kata kunci untuk semua 32 bab', () => {
    let structuredCount = 0;
    for (const ch of allChapters) {
      for (const q of ch.questions) {
        const isStructured =
          !(Array.isArray(q.options) && typeof q.correctIndex === 'number') &&
          !(Array.isArray(q.matchingPairs) && q.matchingPairs.length > 0);
        if (!isStructured) continue;
        structuredCount += 1;
        const scaffold = buildScaffoldedPromptData(q);
        expect(scaffold.sentenceFrame.length).toBeGreaterThan(10);
        expect(scaffold.keywordChips.length).toBeGreaterThanOrEqual(2);
      }
    }
    expect(structuredCount).toBeGreaterThanOrEqual(32);
  });

  it('computeRoadToAProgress & buildParentWhatsappReport jujur tanpa tuntutan rasmi KPM', () => {
    const progress = {
      ...createDefaultProgress(),
      studentName: 'Siti',
      xp: 420,
      streakDays: 4,
    };
    const prefs = createDefaultPreferences();
    const road = computeRoadToAProgress(form1Chapters, progress, prefs);
    expect(road.recommendedChapter).not.toBeNull();
    expect(road.maxStars).toBe(form1Chapters.length * 3);

    const text = buildParentWhatsappReport(progress, prefs, form1Chapters);
    expect(text).toContain('Siti');
    expect(text).toContain('Saintis Muda');
    expect(text).toContain('bukan gred rasmi');
    expect(text).not.toContain('Kad Laporan Rasmi UASA');
    expect(text).not.toContain('Simulator UASA Rasmi');
  });

  it('exportProgressJson / importProgressJson pusingan penuh medan baharu & serasi JSON lama', () => {
    const p = {
      ...createDefaultProgress(),
      onboardingCompleted: true,
      dailyMinutesGoal: 20 as const,
      streakFreezes: 2,
      hintTokens: 7,
      ownedAvatars: ['atom', 'rocket'] as const,
      equippedAvatar: 'rocket' as const,
      chapters: {
        'f1-1': {
          lessonsRead: ['f1-1-l1'],
          quizAnswers: {},
          labCompleted: false,
          mastery: 30,
          lastVisited: '2026-12-26',
          bossCompleted: true,
          bossBestStars: 3,
        },
      },
    };

    const exported = exportProgressJson({
      ...p,
      ownedAvatars: [...p.ownedAvatars],
    });
    const imported = importProgressJson(exported);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.progress.onboardingCompleted).toBe(true);
      expect(imported.progress.dailyMinutesGoal).toBe(20);
      expect(imported.progress.streakFreezes).toBe(2);
      expect(imported.progress.hintTokens).toBe(7);
      expect(imported.progress.ownedAvatars).toEqual(['atom', 'rocket']);
      expect(imported.progress.equippedAvatar).toBe('rocket');
      expect(imported.progress.chapters['f1-1'].bossCompleted).toBe(true);
      expect(imported.progress.chapters['f1-1'].bossBestStars).toBe(3);
    }
  });

  it('semua fail baharu & diubah mematuhi peraturan anti-slop DESIGN.md', () => {
    const files = [
      'src/lib/tuition.ts',
      'src/components/learning/ScientistAvatarIcon.tsx',
      'src/components/learning/ScaffoldedAnswerBuilder.tsx',
      'src/components/learning/CikguWelcomeModal.tsx',
      'src/components/learning/ParentReportCardModal.tsx',
      'src/components/learning/RoadToAMap.tsx',
      'src/pages/TuitionSessionPage.tsx',
      'src/pages/ShopRanksPage.tsx',
      'src/pages/HomePage.tsx',
      'src/components/layout/Navbar.tsx',
      'src/components/layout/MobileBottomNav.tsx',
      'src/components/layout/MobileMenuDrawer.tsx',
      'src/App.tsx',
    ];
    const hexPattern = /#[0-9a-fA-F]{3,8}\b/;
    const forbidden = [
      'Simulator UASA Rasmi',
      'Kad Laporan Rasmi UASA',
      'Strategi Skor A Rasmi UASA',
      'Privasi terjamin',
    ];

    for (const rel of files) {
      const src = readFileSync(join(ROOT, rel), 'utf8');
      expect(src, `${rel} contains em-dash`).not.toContain('\u2014');
      expect(src, `${rel} contains transition-all`).not.toMatch(/transition-all|transition:\s*all/);
      if (rel.endsWith('.tsx')) {
        expect(src, `${rel} contains raw hex color`).not.toMatch(hexPattern);
      }
      for (const phrase of forbidden) {
        expect(src, `${rel} contains forbidden phrase "${phrase}"`).not.toContain(phrase);
      }
    }
  });
});
