import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import { evaluateBadges, getReportCardSummary } from '../src/lib/badges';
import { askSainsBot } from '../src/lib/sainsBot';
import {
  awardXpAndStreak,
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
} from '../src/lib/storage';

describe('Pandai-Grade SainsMudah 2.0 Upgrades', () => {
  it('evaluateBadges membuka lencana berdasarkan kemajuan sebenar (nota, makmal, kuiz, bot, UASA A)', () => {
    const base = createDefaultProgress();
    const initial = evaluateBadges(base, allChapters);
    expect(initial).toHaveLength(12);
    expect(initial.every((b) => !b.earned)).toBe(true);

    const upgraded = {
      ...base,
      streakDays: 3,
      battlesWon: 1,
      bestSpeedRunScore: 6,
      diagnosticCompleted: true,
      chapters: {
        'f1-1': {
          lessonsRead: ['l1'],
          quizAnswers: Object.fromEntries(
            Array.from({ length: 10 }, (_, i) => [`q-${i}`, { correct: true, attempts: 1 }]),
          ),
          labCompleted: true,
          mastery: 90,
          lastVisited: '2026-12-16',
        },
      },
      uasaHistory: [
        {
          id: 'u1',
          date: '2026-12-16',
          formFilter: 1 as const,
          score: 85,
          maxScore: 100,
          percent: 85,
          grade: 'A' as const,
          weakChapterIds: [],
        },
      ],
    };

    const earnedIds = new Set(
      evaluateBadges(upgraded, allChapters)
        .filter((b) => b.earned)
        .map((b) => b.id),
    );

    expect(earnedIds.has('first-lesson')).toBe(true);
    expect(earnedIds.has('first-lab')).toBe(true);
    expect(earnedIds.has('quiz-hunter')).toBe(true);
    expect(earnedIds.has('battle-winner')).toBe(true);
    expect(earnedIds.has('speed-runner')).toBe(true);
    expect(earnedIds.has('streak-3')).toBe(true);
    expect(earnedIds.has('diagnostic-done')).toBe(true);
    expect(earnedIds.has('uasa-starter')).toBe(true);
    expect(earnedIds.has('uasa-grade-a')).toBe(true);
  });

  it('getReportCardSummary mengasingkan bab kuat dan bab lemah serta gred terbaik', () => {
    const progress = createDefaultProgress();
    const ch1 = allChapters[0];
    const ch2 = allChapters[1];

    progress.chapters[ch1.id] = {
      lessonsRead: ch1.lessons.map((l) => l.id),
      quizAnswers: Object.fromEntries(ch1.questions.map((q) => [q.id, { correct: true, attempts: 1 }])),
      labCompleted: true,
      mastery: 100,
      lastVisited: '2026-12-16',
    };
    progress.uasaHistory.push({
      id: 'u1',
      date: '2026-12-16',
      formFilter: 'all',
      score: 84,
      maxScore: 100,
      percent: 84,
      grade: 'A',
      weakChapterIds: [ch2.id],
    });

    const summary = getReportCardSummary(progress, allChapters);
    expect(summary.strongChapters.some((item) => item.chapter.id === ch1.id)).toBe(true);
    expect(summary.weakChapters.some((item) => item.chapter.id === ch2.id)).toBe(true);
    expect(summary.bestUasaGrade).toBe('A');
  });

  it('askSainsBot memulangkan jawapan tepat untuk formula, pemboleh ubah KPS, UASA dan bab KSSM', () => {
    const resFormula = askSainsBot('ketumpatan', allChapters);
    expect(resFormula.formula).toContain('ρ = m / V');
    expect(resFormula.relatedChapterId).toBe('f1-1');

    const resKps = askSainsBot('beza PM, PB dan PD', allChapters);
    expect(resKps.headline).toContain('PM, PB');
    expect(resKps.examTip).toContain('Hipotesis');

    const resUasa = askSainsBot('tips skor a uasa', allChapters);
    expect(resUasa.summary).toContain('82');

    const resAcid = askSainsBot('asid dan alkali', allChapters);
    expect(resAcid.relatedChapterId).toBe('f2-6');
    expect(resAcid.relatedLabId).toBe('ph-lab');

    // Semua cadangan pantas SainsBot wajib memberi jawapan sebenar
    const chips = [
      'Beza PM, PB & PD',
      'Formula ketumpatan',
      'Litar bersiri vs selari',
      'Asid vs alkali',
      'Endotermik vs eksotermik',
      'Tips Skor A UASA',
      'Formula penting T1-T3',
    ];
    for (const chip of chips) {
      const res = askSainsBot(chip, allChapters);
      expect(res.headline, `Chip "${chip}" gagal memadankan jawapan`).not.toContain(
        'tidak menemui padanan',
      );
    }
  });

  it('storage menyokong medan gamifikasi baharu dan keserasian JSON v1 lama', () => {
    const base = createDefaultProgress();
    const updated = awardXpAndStreak(base, 25, new Date('2026-12-16T10:00:00'), 15, true);
    expect(updated.xp).toBe(25);
    expect(updated.coins).toBe(15);
    expect(updated.dailyCompletedToday).toBe(1);

    updated.studentName = 'Aiman';
    updated.battlesWon = 2;
    updated.bestSpeedRunScore = 9;

    const exported = exportProgressJson(updated);
    const imported = importProgressJson(exported);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.progress.studentName).toBe('Aiman');
      expect(imported.progress.coins).toBe(15);
      expect(imported.progress.battlesWon).toBe(2);
      expect(imported.progress.bestSpeedRunScore).toBe(9);
    }

    // Uji JSON format v1 lama tanpa medan baharu
    const legacyJson = JSON.stringify({
      xp: 120,
      streakDays: 2,
      lastActiveDate: '2026-12-15',
      chapters: {},
      uasaHistory: [],
      flashcardRatings: {},
      diagnosticWeakIds: [],
      diagnosticCompleted: false,
    });
    const legacyImported = importProgressJson(legacyJson);
    expect(legacyImported.ok).toBe(true);
    if (legacyImported.ok) {
      expect(legacyImported.progress.studentName).toBe('Pelajar Hebat');
      expect(legacyImported.progress.coins).toBe(0);
      expect(legacyImported.progress.dailyGoalTarget).toBe(5);
    }
  });
});
