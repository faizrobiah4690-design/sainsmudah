import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import {
  CHAPTER_MEDIA,
  FEATURED_HOME_BROLL_IDS,
  getChapterMedia,
} from '../src/data/chapterMedia';

describe('Royalty-Free Chapter Media & B-Roll Integrity', () => {
  it('menyediakan gambar bebas royalti yang sah bagi kesemua 32 bab KSSM', () => {
    expect(allChapters).toHaveLength(32);

    for (const chapter of allChapters) {
      const media = getChapterMedia(chapter.id);
      expect(media, `Tiada media untuk ${chapter.id}`).toBeDefined();
      expect(media!.imageUrl.startsWith('https://'), `${chapter.id} imageUrl mesti HTTPS`).toBe(true);
      expect(media!.imageCaption.trim().length, `${chapter.id} imageCaption kosong`).toBeGreaterThan(20);
      expect(media!.imageCaptionEn.trim().length, `${chapter.id} imageCaptionEn kosong`).toBeGreaterThan(20);
      expect(media!.imageCredit.trim().length, `${chapter.id} imageCredit kosong`).toBeGreaterThan(0);
      expect(media!.imageLicense).toMatch(/public domain|cc0|cc by/i);
      expect(media!.imageLicense).not.toMatch(/\b(nc|nd|non-free|copyrighted)\b/i);
    }
  });

  it('menyertakan sekurang-kurangnya 12 klip video B-roll bebas royalti merentas Tingkatan 1, 2 dan 3', () => {
    const withBroll = Object.values(CHAPTER_MEDIA).filter((m) => Boolean(m.broll));
    expect(withBroll.length).toBeGreaterThanOrEqual(12);

    const formsCovered = new Set(withBroll.map((m) => m.chapterId.slice(0, 2)));
    expect(formsCovered.has('f1')).toBe(true);
    expect(formsCovered.has('f2')).toBe(true);
    expect(formsCovered.has('f3')).toBe(true);

    for (const item of withBroll) {
      const b = item.broll!;
      expect(b.videoUrl.startsWith('https://')).toBe(true);
      expect(b.videoUrl).toMatch(/\.(mp4|webm)$/i);
      expect(b.posterUrl.startsWith('https://')).toBe(true);
      expect(b.learningTakeaway.trim().length).toBeGreaterThan(15);
      expect(b.license).toMatch(/public domain|cc0|cc by/i);
    }
  });

  it('mempunyai 3 kad B-roll pilihan di halaman utama yang sah', () => {
    expect(FEATURED_HOME_BROLL_IDS).toHaveLength(3);
    for (const id of FEATURED_HOME_BROLL_IDS) {
      const media = getChapterMedia(id);
      expect(media?.broll, `FEATURED_HOME_BROLL_IDS ${id} mesti mempunyai broll`).toBeDefined();
    }
  });

  it('mematuhi peraturan anti-slop tanpa em-dash pada data dan komponen media', () => {
    const files = [
      path.join(process.cwd(), 'src', 'data', 'chapterMedia.ts'),
      path.join(process.cwd(), 'src', 'components', 'learning', 'ChapterMediaGallery.tsx'),
    ];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      expect(text.includes('\u2014'), `Em-dash dijumpai dalam ${file}`).toBe(false);
    }
  });
});
