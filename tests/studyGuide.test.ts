import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters, form1Chapters, form2Chapters, getChapterById } from '../src/data';
import { FEATURED_HOME_BROLL_IDS, getChapterMedia } from '../src/data/chapterMedia';
import { FEATURED_HOME_BROLL } from '../src/data/featuredHomeBroll';
import { GAMES_CATALOG } from '../src/games/data/gamesCatalog';
import { GAMES_COUNT, GAMES_SUMMARY } from '../src/games/data/gamesSummary';
import {
  buildSearchIndex,
  getQuickStartChecklist,
  getSmartNextAction,
  searchAppContent,
} from '../src/lib/studyGuide';
import { createDefaultPreferences, createDefaultProgress } from '../src/lib/storage';
import type { Chapter, ChapterProgress, UserProgress } from '../src/types/science';

function makeCompletedChapterProgress(chapter: Chapter, lastVisited = '2026-03-01T10:00:00.000Z'): ChapterProgress {
  const quizAnswers: Record<string, { correct: boolean; attempts: number }> = {};
  for (const q of chapter.questions) {
    quizAnswers[q.id] = { correct: true, attempts: 1 };
  }
  return {
    lessonsRead: chapter.lessons.map((l) => l.id),
    quizAnswers,
    labCompleted: Boolean(chapter.labId),
    mastery: 100,
    lastVisited,
  };
}

describe('studyGuide helpers', () => {
  describe('getSmartNextAction', () => {
    it('mengembalikan cadangan start bagi pelajar baharu dan menghormati penapis tingkatan', () => {
      const progress = createDefaultProgress();
      const prefsAll = { ...createDefaultPreferences(), selectedForm: 'all' as const };
      const actionAll = getSmartNextAction(progress, prefsAll, allChapters);

      expect(actionAll.kind).toBe('start');
      expect(actionAll.badge).toBe('Cadangan Mula');
      expect(actionAll.ctaLabel).toBe('Buka Bab Pertama');
      expect(actionAll.chapterId).toBe(allChapters[0].id);
      expect(actionAll.to).toBe(`/bab/${allChapters[0].id}`);

      const prefsF2 = { ...prefsAll, selectedForm: 2 as const };
      const actionF2 = getSmartNextAction(progress, prefsF2, allChapters);

      expect(actionF2.kind).toBe('start');
      expect(actionF2.chapterId).toBe(form2Chapters[0].id);
      expect(actionF2.title).toContain(`T2 Bab ${form2Chapters[0].number}`);
    });

    it('mengutamakan bab resume yang paling baru dilawati dengan penguasaan di bawah 82%', () => {
      const first = form1Chapters[0];
      const second = form1Chapters[1];
      const progress: UserProgress = {
        ...createDefaultProgress(),
        chapters: {
          [first.id]: {
            lessonsRead: [first.lessons[0].id],
            quizAnswers: {},
            labCompleted: false,
            mastery: 10,
            lastVisited: '2026-03-01T08:00:00.000Z',
          },
          [second.id]: {
            lessonsRead: [second.lessons[0].id],
            quizAnswers: {},
            labCompleted: false,
            mastery: 15,
            lastVisited: '2026-03-05T12:00:00.000Z',
          },
        },
        diagnosticWeakIds: [first.id],
      };

      const prefs = { ...createDefaultPreferences(), selectedForm: 1 as const };
      const action = getSmartNextAction(progress, prefs, allChapters);

      expect(action.kind).toBe('resume');
      expect(action.badge).toBe('Sambung Belajar');
      expect(action.ctaLabel).toBe('Sambung Bab Ini');
      expect(action.chapterId).toBe(second.id);
      expect(action.to).toBe(`/bab/${second.id}`);
      expect(typeof action.progressPercent).toBe('number');
      expect(action.progressPercent!).toBeLessThan(82);
    });

    it('memecahkan seri lastVisited dengan memilih penguasaan lebih tinggi dalam resume', () => {
      const first = form1Chapters[0];
      const second = form1Chapters[1];
      const sameTime = '2026-03-10T09:00:00.000Z';
      const progress: UserProgress = {
        ...createDefaultProgress(),
        chapters: {
          [first.id]: {
            lessonsRead: [first.lessons[0].id],
            quizAnswers: {},
            labCompleted: false,
            mastery: 0,
            lastVisited: sameTime,
          },
          [second.id]: {
            lessonsRead: second.lessons.map((l) => l.id),
            quizAnswers: {},
            labCompleted: false,
            mastery: 0,
            lastVisited: sameTime,
          },
        },
      };

      const prefs = { ...createDefaultPreferences(), selectedForm: 1 as const };
      const action = getSmartNextAction(progress, prefs, allChapters);

      expect(action.kind).toBe('resume');
      expect(action.chapterId).toBe(second.id);
    });

    it('mengembalikan rescue apabila bab diagnostik lemah belum dimulakan dan tiada bab resume', () => {
      const target = form2Chapters[2];
      const progress: UserProgress = {
        ...createDefaultProgress(),
        diagnosticWeakIds: [form1Chapters[0].id, target.id],
        diagnosticCompleted: true,
      };

      const prefs = { ...createDefaultPreferences(), selectedForm: 2 as const };
      const action = getSmartNextAction(progress, prefs, allChapters);

      expect(action.kind).toBe('rescue');
      expect(action.badge).toBe('Keutamaan Ulang Kaji');
      expect(action.ctaLabel).toBe('Ulang Kaji Bab Ini');
      expect(action.chapterId).toBe(target.id);
      expect(action.progressPercent).toBe(0);
    });

    it('mengembalikan uasa apabila purata penguasaan >= 75% dan belum ada gred A UASA', () => {
      const chaptersMap: Record<string, ChapterProgress> = {};
      for (const ch of form1Chapters) {
        chaptersMap[ch.id] = makeCompletedChapterProgress(ch);
      }

      const progress: UserProgress = {
        ...createDefaultProgress(),
        chapters: chaptersMap,
        uasaHistory: [
          {
            id: 'u1',
            date: '2026-03-02',
            formFilter: 1,
            score: 70,
            maxScore: 100,
            percent: 70,
            grade: 'B',
            weakChapterIds: [],
          },
        ],
      };

      const prefs = { ...createDefaultPreferences(), selectedForm: 1 as const };
      const action = getSmartNextAction(progress, prefs, allChapters);

      expect(action.kind).toBe('uasa');
      expect(action.badge).toBe('Sedia Uji Diri');
      expect(action.ctaLabel).toBe('Mula Latihan UASA');
      expect(action.to).toBe('/uasa');

      const withGradeA: UserProgress = {
        ...progress,
        uasaHistory: [
          ...progress.uasaHistory,
          {
            id: 'u2',
            date: '2026-03-03',
            formFilter: 1,
            score: 90,
            maxScore: 100,
            percent: 90,
            grade: 'A',
            weakChapterIds: [],
          },
        ],
      };
      const afterGradeA = getSmartNextAction(withGradeA, prefs, allChapters);
      expect(afterGradeA.kind).toBe('start');
    });
  });

  describe('getQuickStartChecklist', () => {
    it('mengembalikan 0/4 selesai bagi keadaan awal tanpa tingkatan dipilih', () => {
      const progress = createDefaultProgress();
      const prefs = { ...createDefaultPreferences(), selectedForm: 'all' as const };
      const steps = getQuickStartChecklist(progress, prefs, allChapters);

      expect(steps).toHaveLength(4);
      expect(steps.filter((s) => s.completed)).toHaveLength(0);
      expect(steps[0].statusText).toBe('Pilih T1, T2 atau T3');
      expect(steps[0].to).toBe('/#pilih-tingkatan');
    });

    it('mengembalikan 1/4 apabila tingkatan telah dipilih', () => {
      const progress = createDefaultProgress();
      const prefs = { ...createDefaultPreferences(), selectedForm: 3 as const };
      const steps = getQuickStartChecklist(progress, prefs, allChapters);

      expect(steps.filter((s) => s.completed)).toHaveLength(1);
      expect(steps[0].completed).toBe(true);
      expect(steps[0].statusText).toBe('Tingkatan 3 aktif');
      expect(steps[1].completed).toBe(false);
      expect(steps[2].completed).toBe(false);
      expect(steps[3].completed).toBe(false);
    });

    it('mengembalikan 4/4 apabila semua langkah telah disempurnakan dengan data sebenar', () => {
      const first = form1Chapters[0];
      const progress: UserProgress = {
        ...createDefaultProgress(),
        diagnosticCompleted: true,
        chapters: {
          [first.id]: {
            lessonsRead: [first.lessons[0].id],
            quizAnswers: {
              [first.questions[0].id]: { correct: true, attempts: 1 },
            },
            labCompleted: false,
            mastery: 40,
            lastVisited: '2026-03-04T10:00:00.000Z',
          },
        },
      };
      const prefs = { ...createDefaultPreferences(), selectedForm: 1 as const };
      const steps = getQuickStartChecklist(progress, prefs, allChapters);

      expect(steps.every((s) => s.completed)).toBe(true);
      expect(steps[2].to).toBe(`/bab/${first.id}`);
    });
  });

  describe('buildSearchIndex & searchAppContent', () => {
    const sampleLabs = [
      {
        id: 'density-lab',
        title: 'Makmal Ketumpatan Maya',
        subtitle: 'Uji objek terapung dan tenggelam',
        form: 1 as const,
      },
      {
        id: 'ph-lab',
        title: 'Makmal Asid & Alkali (pH)',
        subtitle: 'Uji penunjuk semesta',
        form: 2 as const,
      },
    ];

    const sampleGames = [
      {
        id: 'celestial-blaster',
        title: 'Penembak Cakerawala',
        genre: 'Aksi Angkasa',
        tagline: 'Kuiz asteroid dan orbit',
        form: 2 as const,
      },
      {
        id: 'imun-kubu',
        title: 'Kubu Imun',
        genre: 'Pertahanan Strategi',
        tagline: 'Lawan patogen dengan antibodi',
        form: 2 as const,
      },
    ];

    const index = buildSearchIndex(allChapters, sampleLabs, sampleGames);

    it('mengembalikan 6 cadangan permulaan apabila carian kosong', () => {
      const results = searchAppContent('   ', index);
      expect(results.map((r) => r.title)).toEqual([
        'Panduan Mula Pantas',
        'Ujian Diagnostik',
        'Kurikulum Sains',
        'Makmal Maya',
        'Simulator UASA',
        'Kalkulator Formula',
      ]);
    });

    it('mencari bab mengikut kata kunci BM, BI dan format T2 bab 6 secara tidak peka huruf', () => {
      const byBm = searchAppContent('ketumpatan', index);
      expect(
        byBm.some(
          (item) =>
            item.category === 'bab' &&
            item.title.toLowerCase().includes('penyiasatan saintifik'),
        ),
      ).toBe(true);

      const byEn = searchAppContent('DENSITY', index);
      expect(byEn.some((item) => item.to === '/makmal?lab=density-lab')).toBe(true);

      const byFormChapter = searchAppContent('T2 bab 6', index);
      expect(byFormChapter.length).toBeGreaterThan(0);
      expect(byFormChapter[0].category).toBe('bab');
      expect(byFormChapter[0].title).toContain('T2 Bab 6:');
    });

    it('mencari makmal, permainan dan halaman teras dengan tepat', () => {
      const labResults = searchAppContent('asid alkali', index);
      expect(labResults.some((item) => item.to === '/makmal?lab=ph-lab')).toBe(true);

      const gameResults = searchAppContent('kubu imun', index);
      expect(gameResults[0].to).toBe('/permainan/imun-kubu');

      const guideResults = searchAppContent('panduan', index);
      expect(guideResults.some((item) => item.to === '/info#mula')).toBe(true);

      const uasaResults = searchAppContent('uasa', index);
      expect(uasaResults.some((item) => item.to === '/uasa')).toBe(true);
    });

    it('mengembalikan tatasusunan kosong jika tiada padanan dan mematuhi had limit', () => {
      expect(searchAppContent('xyztiadapadanan123', index)).toEqual([]);
      expect(searchAppContent('sains', index, 3).length).toBeLessThanOrEqual(3);
    });
  });

  describe('lightweight bundle parity & LabFrame layout regression', () => {
    it('GAMES_SUMMARY sepadan 100% dengan GAMES_CATALOG', () => {
      expect(GAMES_COUNT).toBe(GAMES_CATALOG.length);
      expect(GAMES_SUMMARY).toHaveLength(GAMES_CATALOG.length);
      GAMES_CATALOG.forEach((game, idx) => {
        expect(GAMES_SUMMARY[idx]).toEqual({
          id: game.id,
          title: game.title,
          genre: game.genre,
          tagline: game.tagline,
        });
      });
    });

    it('FEATURED_HOME_BROLL sepadan 100% dengan FEATURED_HOME_BROLL_IDS dan chapterMedia', () => {
      expect(FEATURED_HOME_BROLL).toHaveLength(FEATURED_HOME_BROLL_IDS.length);
      FEATURED_HOME_BROLL_IDS.forEach((chapterId, idx) => {
        const chapter = getChapterById(chapterId);
        const media = getChapterMedia(chapterId);
        expect(chapter).toBeDefined();
        expect(media?.broll).toBeDefined();
        expect(FEATURED_HOME_BROLL[idx]).toEqual({
          chapterId,
          form: chapter!.form,
          chapterNumber: chapter!.number,
          videoUrl: media!.broll!.videoUrl,
          posterUrl: media!.broll!.posterUrl,
          title: media!.broll!.title,
          learningTakeaway: media!.broll!.learningTakeaway,
          license: media!.broll!.license,
          sourceUrl: media!.broll!.sourceUrl,
        });
      });
    });

    it('LabFrame menggunakan header dua baris (flex-col) dan fail baharu bebas anti-slop', () => {
      const root = process.cwd();
      const labFrameSrc = readFileSync(join(root, 'src/components/labs/LabFrame.tsx'), 'utf8');
      expect(labFrameSrc).toContain('flex flex-col gap-3 p-4 sm:p-5');
      expect(labFrameSrc).not.toContain('lg:flex-row lg:items-center lg:justify-between');

      const newFiles = [
        'src/components/learning/SainsBotAvatar.tsx',
        'src/components/learning/SainsBotLauncher.tsx',
        'src/components/learning/BrollVideoPlayer.tsx',
        'src/games/data/gamesSummary.ts',
        'src/data/featuredHomeBroll.ts',
        'src/components/labs/LabFrame.tsx',
        'src/pages/LabsHubPage.tsx',
      ];
      const hexPattern = /#[0-9a-fA-F]{3,8}\b/;
      for (const rel of newFiles) {
        const src = readFileSync(join(root, rel), 'utf8');
        expect(src, `${rel} contains em-dash`).not.toContain('\u2014');
        expect(src, `${rel} contains transition-all`).not.toMatch(/transition-all|transition:\s*all/);
        if (rel.endsWith('.tsx')) {
          expect(src, `${rel} contains raw hex`).not.toMatch(hexPattern);
        }
      }
    });
  });
});
