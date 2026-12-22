import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import { allDeepNotes, getDeepNotesByChapterId } from '../src/data/deepNotes';

describe('Nota Lengkap Tanpa Buku Rujukan & Slot Interaktif (32 Bab)', () => {
  it('setiap daripada 32 bab KSSM mempunyai entri deepNotes yang lengkap', () => {
    expect(Object.keys(allDeepNotes)).toHaveLength(32);

    for (const ch of allChapters) {
      const notes = getDeepNotesByChapterId(ch.id);
      expect(notes, `Nota mendalam tiada untuk bab ${ch.id}`).toBeDefined();
      expect(notes!.chapterId).toBe(ch.id);
    }
  });

  it('setiap bab mempunyai >= 2 seksyen nota mendalam, jadual perbandingan >= 3 baris, eksperimen wajib, contoh kerja, dan FAQ', () => {
    for (const ch of allChapters) {
      const notes = allDeepNotes[ch.id]!;
      expect(notes.detailedSections.length, `${ch.id} detailedSections`).toBeGreaterThanOrEqual(2);
      for (const sec of notes.detailedSections) {
        expect(sec.explanation.trim().length, `${ch.id} explanation`).toBeGreaterThan(20);
        expect(sec.keyPoints.length, `${ch.id} keyPoints`).toBeGreaterThanOrEqual(3);
        expect(sec.realLifeExample.trim().length, `${ch.id} realLifeExample`).toBeGreaterThan(10);
      }

      expect(notes.comparisonTable.headers.length, `${ch.id} table headers`).toBeGreaterThanOrEqual(2);
      expect(notes.comparisonTable.rows.length, `${ch.id} table rows`).toBeGreaterThanOrEqual(3);
      for (const row of notes.comparisonTable.rows) {
        expect(row.length, `${ch.id} row col mismatch`).toBe(notes.comparisonTable.headers.length);
      }

      expect(notes.keyExperiment.aim.trim().length, `${ch.id} exp aim`).toBeGreaterThan(5);
      expect(notes.keyExperiment.pm.trim().length, `${ch.id} exp pm`).toBeGreaterThan(2);
      expect(notes.keyExperiment.pb.trim().length, `${ch.id} exp pb`).toBeGreaterThan(2);
      expect(notes.keyExperiment.pd.trim().length, `${ch.id} exp pd`).toBeGreaterThan(2);
      expect(notes.keyExperiment.conclusion.trim().length, `${ch.id} exp conclusion`).toBeGreaterThan(5);

      expect(notes.workedExample.steps.length, `${ch.id} workedExample steps`).toBeGreaterThanOrEqual(2);
      expect(notes.workedExample.finalAnswer.trim().length, `${ch.id} finalAnswer`).toBeGreaterThan(2);
      expect(notes.quickFaq.length, `${ch.id} quickFaq`).toBeGreaterThanOrEqual(2);
    }
  });

  it('setiap bab mempunyai 3 slot interaktif sah: Susun & Kelaskan, Bina Ayat UASA, dan Mitos atau Fakta', () => {
    for (const ch of allChapters) {
      const notes = allDeepNotes[ch.id]!;

      // Classify
      expect(notes.classify.buckets.length, `${ch.id} classify buckets`).toBeGreaterThanOrEqual(2);
      expect(notes.classify.items.length, `${ch.id} classify items`).toBeGreaterThanOrEqual(4);
      const bucketIds = new Set(notes.classify.buckets.map((b) => b.id));
      for (const item of notes.classify.items) {
        expect(bucketIds.has(item.bucketId), `${ch.id} item ${item.id} invalid bucketId`).toBe(true);
      }

      // Cloze
      expect(notes.cloze.sentenceParts.length, `${ch.id} cloze parts mismatch`).toBe(
        notes.cloze.blanks.length + 1,
      );
      const bankSet = new Set(notes.cloze.wordBank);
      for (const blank of notes.cloze.blanks) {
        expect(
          bankSet.has(blank.answer),
          `${ch.id} cloze answer "${blank.answer}" tiada dalam wordBank`,
        ).toBe(true);
      }

      // Myths
      expect(notes.myths.length, `${ch.id} myths`).toBeGreaterThanOrEqual(3);
      const hasTrue = notes.myths.some((m) => m.isTrue);
      const hasFalse = notes.myths.some((m) => !m.isTrue);
      expect(hasTrue && hasFalse, `${ch.id} myths mesti ada campuran Fakta & Mitos`).toBe(true);
    }
  });
});
