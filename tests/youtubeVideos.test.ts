import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import {
  ALL_YOUTUBE_VIDEOS,
  getChapterVideos,
  getLessonVideo,
  getVideosByForm,
} from '../src/data/youtubeVideos';

const ROOT = resolve(process.cwd());

function readProjectFile(relPath: string): string {
  return readFileSync(join(ROOT, relPath), 'utf8');
}

describe('Curated YouTube Videos Verification Suite', () => {
  it('covers all 32 chapters with 4 videos each (128 total)', () => {
    expect(allChapters).toHaveLength(32);
    expect(ALL_YOUTUBE_VIDEOS).toHaveLength(128);

    for (const ch of allChapters) {
      const chVideos = getChapterVideos(ch.id);
      expect(
        chVideos.length,
        `Chapter ${ch.id} should have at least 3 videos (expected 4)`,
      ).toBeGreaterThanOrEqual(3);
      expect(chVideos, `Chapter ${ch.id} should have exactly 4 videos`).toHaveLength(4);
    }
  });

  it('provides a defined video for every one of the 96 lessons', () => {
    let lessonCount = 0;
    for (const ch of allChapters) {
      for (const lesson of ch.lessons) {
        lessonCount += 1;
        const video = getLessonVideo(ch.id, lesson.id);
        expect(video, `Missing video for ${ch.id} / ${lesson.id}`).toBeDefined();
        expect(video?.chapterId).toBe(ch.id);
        expect(video?.lessonId).toBe(lesson.id);
      }
    }
    expect(lessonCount).toBe(96);
  });

  it('uses strictly unique, valid 11-character YouTube videoIds', () => {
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
        `durationSec out of bounds [60, 2100] on ${video.id}: ${video.durationSec}`,
      ).toBeGreaterThanOrEqual(60);
      expect(
        video.durationSec,
        `durationSec out of bounds [60, 2100] on ${video.id}: ${video.durationSec}`,
      ).toBeLessThanOrEqual(2100);
    }
  });

  it('getVideosByForm filters accurately and sums to ALL_YOUTUBE_VIDEOS.length', () => {
    const all = getVideosByForm('all');
    const f1 = getVideosByForm(1);
    const f2 = getVideosByForm(2);
    const f3 = getVideosByForm(3);

    expect(all).toHaveLength(ALL_YOUTUBE_VIDEOS.length);
    expect(f1.every((v) => v.form === 1)).toBe(true);
    expect(f2.every((v) => v.form === 2)).toBe(true);
    expect(f3.every((v) => v.form === 3)).toBe(true);
    expect(f1.length + f2.length + f3.length).toBe(ALL_YOUTUBE_VIDEOS.length);
  });

  it('passes static compliance audit across video data and UI files', () => {
    const dataFiles = readdirSync(join(ROOT, 'src/data'))
      .filter((name) => /^youtubeVideos.*\.ts$/.test(name))
      .sort()
      .map((name) => `src/data/${name}`);

    expect(dataFiles.length).toBeGreaterThanOrEqual(4);

    const uiFiles = [
      'src/components/learning/YouTubeVideoPlayer.tsx',
      'src/components/learning/ChapterVideoPlaylist.tsx',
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

    const badChannels = ALL_YOUTUBE_VIDEOS.filter((v) =>
      /\b(cikgu|pdpr|anyflip|tuisyen|etuisyen|akademi\s*youtuber)\b/i.test(v.channel),
    );
    expect(
      badChannels.map((v) => `${v.id}:${v.channel}`),
      'Low-production local teacher channels should be replaced by international concept explainers',
    ).toEqual([]);

    const playerSrc = readProjectFile('src/components/learning/YouTubeVideoPlayer.tsx');
    expect(playerSrc).toContain('youtube-nocookie.com/embed/');
    expect(playerSrc).toContain('cc_load_policy=');
  });
});
