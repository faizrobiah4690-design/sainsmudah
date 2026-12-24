import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import {
  ALL_BM_YOUTUBE_VIDEOS,
  ALL_EN_YOUTUBE_VIDEOS,
  ALL_YOUTUBE_VIDEOS,
  getChapterVideos,
  getLessonVideo,
  getLessonVideosPair,
  getVideosByForm,
} from '../src/data/youtubeVideos';
import {
  YOUTUBE_BM_COUNT,
  YOUTUBE_EN_COUNT,
  YOUTUBE_VIDEO_COUNT,
} from '../src/data/youtubeStats';

const ROOT = resolve(process.cwd());

function readProjectFile(relPath: string): string {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

describe('Curated Dual-Language (BM + EN) YouTube Videos Verification Suite', () => {
  it('covers all 32 chapters with 4 BM + 4 EN videos each (256 total)', () => {
    expect(allChapters).toHaveLength(32);
    expect(ALL_BM_YOUTUBE_VIDEOS).toHaveLength(128);
    expect(ALL_EN_YOUTUBE_VIDEOS).toHaveLength(128);
    expect(ALL_YOUTUBE_VIDEOS).toHaveLength(256);
    expect(YOUTUBE_BM_COUNT).toBe(ALL_BM_YOUTUBE_VIDEOS.length);
    expect(YOUTUBE_EN_COUNT).toBe(ALL_EN_YOUTUBE_VIDEOS.length);
    expect(YOUTUBE_VIDEO_COUNT).toBe(ALL_YOUTUBE_VIDEOS.length);

    for (const ch of allChapters) {
      const bmVideos = getChapterVideos(ch.id, 'bm');
      const enVideos = getChapterVideos(ch.id, 'en');
      const allChVideos = getChapterVideos(ch.id);

      expect(bmVideos, `Chapter ${ch.id} should have exactly 4 BM videos`).toHaveLength(4);
      expect(enVideos, `Chapter ${ch.id} should have exactly 4 EN videos`).toHaveLength(4);
      expect(allChVideos, `Chapter ${ch.id} should have 8 total videos (4 BM + 4 EN)`).toHaveLength(8);
    }
  });

  it('provides BOTH a BM and EN video for every single one of the 96 lessons', () => {
    let lessonCount = 0;
    for (const ch of allChapters) {
      for (const lesson of ch.lessons) {
        lessonCount += 1;
        const pair = getLessonVideosPair(ch.id, lesson.id);
        expect(pair.bm, `Missing BM video for ${ch.id} / ${lesson.id}`).toBeDefined();
        expect(pair.en, `Missing EN video for ${ch.id} / ${lesson.id}`).toBeDefined();
        expect(pair.bm?.language).toBe('bm');
        expect(pair.en?.language).toBe('en');
        expect(pair.bm?.videoId).not.toBe(pair.en?.videoId);

        const defaultVideo = getLessonVideo(ch.id, lesson.id);
        expect(defaultVideo?.language, 'Default lesson video should prioritize BM for weak students').toBe('bm');
      }
    }
    expect(lessonCount).toBe(96);
  });

  it('uses strictly unique, valid 11-character YouTube videoIds across all 256 videos', () => {
    const idRegex = /^[A-Za-z0-9_-]{11}$/;
    const seen = new Set<string>();
    const duplicates: string[] = [];

    for (const video of ALL_YOUTUBE_VIDEOS) {
      expect(video.videoId, `Invalid videoId format on ${video.id}`).toMatch(idRegex);
      if (seen.has(video.videoId)) {
        duplicates.push(`${video.id}:${video.videoId}`);
      }
      seen.add(video.videoId);
    }

    expect(duplicates).toEqual([]);
    expect(seen.size).toBe(ALL_YOUTUBE_VIDEOS.length);
  });

  it('validates chapter/lesson references, non-empty metadata, and duration bounds', () => {
    const chapterMap = new Map(allChapters.map((ch) => [ch.id, ch]));

    for (const video of ALL_YOUTUBE_VIDEOS) {
      const chapter = chapterMap.get(video.chapterId);
      expect(chapter, `Unknown chapterId ${video.chapterId} on ${video.id}`).toBeDefined();
      expect(video.form, `Mismatched form on ${video.id}`).toBe(chapter?.form);
      expect(video.chapterNumber, `Mismatched chapterNumber on ${video.id}`).toBe(
        chapter?.number,
      );

      if (video.lessonId) {
        const hasLesson = chapter?.lessons.some((l) => l.id === video.lessonId) ?? false;
        expect(
          hasLesson,
          `Unknown lessonId ${video.lessonId} in ${video.chapterId} on ${video.id}`,
        ).toBe(true);
      }

      expect(video.title.trim().length, `Empty title on ${video.id}`).toBeGreaterThan(0);
      expect(video.channel.trim().length, `Empty channel on ${video.id}`).toBeGreaterThan(0);
      expect(video.duration.trim().length, `Empty duration on ${video.id}`).toBeGreaterThan(0);
      expect(video.focusTip.trim().length, `Empty focusTip on ${video.id}`).toBeGreaterThan(0);
      expect(
        video.durationSec,
        `durationSec out of bounds [60, 2400] on ${video.id}: ${video.durationSec}`,
      ).toBeGreaterThanOrEqual(60);
      expect(
        video.durationSec,
        `durationSec out of bounds [60, 2400] on ${video.id}: ${video.durationSec}`,
      ).toBeLessThanOrEqual(2400);
    }
  });

  it('getVideosByForm filters accurately by form and language', () => {
    const all = getVideosByForm('all');
    const f1 = getVideosByForm(1);
    const f2 = getVideosByForm(2);
    const f3 = getVideosByForm(3);
    const bmOnly = getVideosByForm('all', 'bm');
    const enOnly = getVideosByForm('all', 'en');

    expect(all).toHaveLength(256);
    expect(f1.length + f2.length + f3.length).toBe(256);
    expect(bmOnly).toHaveLength(128);
    expect(enOnly).toHaveLength(128);
    expect(bmOnly.every((v) => v.language === 'bm')).toBe(true);
    expect(enOnly.every((v) => v.language === 'en')).toBe(true);
  });

  it('passes static compliance audit across all video data and learning UI files', () => {
    const dataFiles = readdirSync(join(ROOT, 'src/data'))
      .filter((name) => /^youtubeVideos.*\.ts$/.test(name))
      .sort()
      .map((name) => `src/data/${name}`);

    expect(dataFiles.length).toBeGreaterThanOrEqual(7);

    const uiFiles = [
      'src/components/learning/YouTubeVideoPlayer.tsx',
      'src/components/learning/ChapterVideoPlaylist.tsx',
      'src/components/learning/ChapterInfographicSummary.tsx',
      'src/components/learning/SubtopicInfographicCard.tsx',
      'src/components/learning/ConceptVisualizer.tsx',
      'src/components/learning/DeepNotesPanel.tsx',
      'src/pages/VideosHubPage.tsx',
      'src/pages/ChapterPage.tsx',
      'src/pages/InfoParentsPage.tsx',
    ];

    const auditedFiles = [...dataFiles, ...uiFiles];
    const hexPattern = /#[0-9a-fA-F]{3,8}\b/;
    const stdEmbedPattern = /(?:https?:)?\/\/(?:www\.)?youtube\.com\/embed\//i;

    for (const relPath of auditedFiles) {
      const src = readProjectFile(relPath);
      expect(src, `${relPath} contains em-dash`).not.toContain('\u2014');
      expect(src, `${relPath} contains transition-all`).not.toMatch(/transition-all|transition:\s*all/);
      expect(src, `${relPath} must never use standard youtube.com/embed/`).not.toMatch(
        stdEmbedPattern,
      );
      if (relPath.endsWith('.tsx')) {
        expect(src, `${relPath} contains raw hex color`).not.toMatch(hexPattern);
      }
    }

    const badEnChannels = ALL_EN_YOUTUBE_VIDEOS.filter((v) =>
      /\b(cikgu|pdpr|anyflip|tuisyen|etuisyen|akademi\s*youtuber)\b/i.test(v.channel),
    );
    expect(
      badEnChannels.map((v) => `${v.id}:${v.channel}`),
      'English visual slots should remain international concept explainers',
    ).toEqual([]);

    const playerSrc = readProjectFile('src/components/learning/YouTubeVideoPlayer.tsx');
    expect(playerSrc).toContain('youtube-nocookie.com/embed/');
    expect(playerSrc).toContain('cc_load_policy=');
  });
});
