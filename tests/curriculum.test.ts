import { describe, expect, it } from 'vitest';
import {
  allChapters,
  form1Chapters,
  form2Chapters,
  form3Chapters,
  getChapterById,
  getChaptersByForm,
} from '../src/data';
import { DIAGNOSTIC_QUESTIONS } from '../src/data/formulas';
import { LAB_METADATA } from '../src/components/labs/LabRegistry';
import type { LabId } from '../src/types/science';

describe('SainsMudah KSSM Curriculum Integrity', () => {
  it('mempunyai 9 bab Tingkatan 1, 13 bab Tingkatan 2, 10 bab Tingkatan 3 (jumlah 32 bab)', () => {
    expect(form1Chapters).toHaveLength(9);
    expect(form2Chapters).toHaveLength(13);
    expect(form3Chapters).toHaveLength(10);
    expect(allChapters).toHaveLength(32);

    expect(getChaptersByForm(1)).toHaveLength(9);
    expect(getChaptersByForm(2)).toHaveLength(13);
    expect(getChaptersByForm(3)).toHaveLength(10);
  });

  it('mempunyai ID bab unik mengikut urutan rasmi f1-1..f1-9, f2-1..f2-13, f3-1..f3-10', () => {
    const expectedIds = [
      ...Array.from({ length: 9 }, (_, i) => `f1-${i + 1}`),
      ...Array.from({ length: 13 }, (_, i) => `f2-${i + 1}`),
      ...Array.from({ length: 10 }, (_, i) => `f3-${i + 1}`),
    ];

    const actualIds = allChapters.map((c) => c.id);
    expect(actualIds).toEqual(expectedIds);
    expect(new Set(actualIds).size).toBe(32);
  });

  it('sepadan dengan tajuk rasmi KSSM merentas Tingkatan 1, 2 dan 3', () => {
    const expectedTitles: Record<string, string> = {
      'f1-1': 'Pengenalan kepada Penyiasatan Saintifik',
      'f1-2': 'Sel sebagai Unit Asas Hidupan',
      'f1-5': 'Jirim',
      'f1-8': 'Cahaya dan Optik',
      'f1-9': 'Bumi',
      'f2-1': 'Biodiversiti',
      'f2-3': 'Nutrisi',
      'f2-6': 'Asid dan Alkali',
      'f2-7': 'Keelektrikan dan Kemagnetan',
      'f2-8': 'Daya dan Gerakan',
      'f2-13': 'Meteoroid, Asteroid, Komet',
      'f3-1': 'Rangsangan dan Gerak Balas',
      'f3-2': 'Respirasi',
      'f3-3': 'Pengangkutan',
      'f3-5': 'Termokimia',
      'f3-6': 'Elektrik dan Kemagnetan',
      'f3-10': 'Penerokaan Angkasa Lepas',
    };

    for (const [id, title] of Object.entries(expectedTitles)) {
      const chapter = getChapterById(id);
      expect(chapter, `Bab ${id} mesti wujud`).toBeDefined();
      expect(chapter?.title).toBe(title);
    }
  });

  it('setiap bab mempunyai rajah visual (>=3 nod), pelajaran (>=2), perangkap peperiksaan (>=1), mnemonik (>=1), dan soalan (>=4)', () => {
    for (const chapter of allChapters) {
      expect(
        chapter.visualDiagram.nodes.length,
        `${chapter.id} visualDiagram.nodes`,
      ).toBeGreaterThanOrEqual(3);
      expect(chapter.lessons.length, `${chapter.id} lessons`).toBeGreaterThanOrEqual(2);
      expect(chapter.examTraps.length, `${chapter.id} examTraps`).toBeGreaterThanOrEqual(1);
      expect(chapter.mnemonics.length, `${chapter.id} mnemonics`).toBeGreaterThanOrEqual(1);
      expect(chapter.questions.length, `${chapter.id} questions`).toBeGreaterThanOrEqual(4);
    }
  });

  it('setiap soalan mempunyai hint, explanation dan struktur jawapan yang sah', () => {
    const seenQuestionIds = new Set<string>();

    for (const chapter of allChapters) {
      for (const q of chapter.questions) {
        expect(seenQuestionIds.has(q.id), `ID soalan berganda: ${q.id}`).toBe(false);
        seenQuestionIds.add(q.id);

        expect(q.prompt.trim().length, `${q.id} prompt kosong`).toBeGreaterThan(0);
        expect(q.hint.trim().length, `${q.id} hint kosong`).toBeGreaterThan(0);
        expect(q.explanation.trim().length, `${q.id} explanation kosong`).toBeGreaterThan(0);

        if (q.options !== undefined) {
          expect(q.options.length, `${q.id} options`).toBeGreaterThanOrEqual(2);
          expect(q.correctIndex, `${q.id} correctIndex tiada`).toBeDefined();
          expect(q.correctIndex!).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex!).toBeLessThan(q.options.length);
        } else if (q.matchingPairs !== undefined) {
          expect(q.matchingPairs.length, `${q.id} matchingPairs`).toBeGreaterThanOrEqual(2);
          for (const pair of q.matchingPairs) {
            expect(pair.left.trim().length, `${q.id} pair.left kosong`).toBeGreaterThan(0);
            expect(pair.right.trim().length, `${q.id} pair.right kosong`).toBeGreaterThan(0);
          }
        } else {
          expect(q.keywords, `${q.id} struktur tanpa keywords`).toBeDefined();
          expect(q.keywords!.length, `${q.id} keywords kosong`).toBeGreaterThanOrEqual(1);
          expect(q.modelAnswer?.trim().length ?? 0, `${q.id} modelAnswer kosong`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('semua chapter.labId wujud dalam LAB_METADATA dan semua 16 LabId dipetakan kepada sekurang-kurangnya satu bab', () => {
    const labKeys = Object.keys(LAB_METADATA) as LabId[];
    expect(labKeys).toHaveLength(16);

    const mappedLabs = new Set<LabId>();
    for (const chapter of allChapters) {
      if (chapter.labId) {
        expect(
          LAB_METADATA[chapter.labId],
          `${chapter.id} merujuk labId tidak sah: ${chapter.labId}`,
        ).toBeDefined();
        mappedLabs.add(chapter.labId);
      }
    }

    for (const labId of labKeys) {
      expect(mappedLabs.has(labId), `Makmal ${labId} tidak dipetakan ke mana-mana bab`).toBe(true);
    }
  });

  it('semua chapterId dalam DIAGNOSTIC_QUESTIONS merujuk bab yang wujud', () => {
    const chapterIds = new Set(allChapters.map((c) => c.id));
    expect(DIAGNOSTIC_QUESTIONS.length).toBeGreaterThanOrEqual(10);

    for (const dq of DIAGNOSTIC_QUESTIONS) {
      expect(
        chapterIds.has(dq.chapterId),
        `Diagnostik ${dq.id} merujuk chapterId tidak wujud: ${dq.chapterId}`,
      ).toBe(true);
      expect(dq.correctIndex).toBeGreaterThanOrEqual(0);
      expect(dq.correctIndex).toBeLessThan(dq.options.length);
      expect(dq.explanation.trim().length).toBeGreaterThan(0);
    }
  });
});
