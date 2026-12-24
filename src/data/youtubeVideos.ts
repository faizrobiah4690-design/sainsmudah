import type { FormLevel } from '../types/science';
import { youtubeVideosBmF1 } from './youtubeVideosBmF1';
import { youtubeVideosBmF2 } from './youtubeVideosBmF2';
import { youtubeVideosBmF3 } from './youtubeVideosBmF3';
import { youtubeVideosF1 } from './youtubeVideosF1';
import { youtubeVideosF2 } from './youtubeVideosF2';
import { youtubeVideosF3 } from './youtubeVideosF3';

export type VideoLanguage = 'bm' | 'en';
export type VideoCategory = 'subtopik-kssm' | 'rumusan-bab' | 'visual-animasi';

export interface CuratedYouTubeVideo {
  id: string;
  chapterId: string;
  lessonId?: string;
  form: FormLevel;
  chapterNumber: number;
  videoId: string;
  title: string;
  channel: string;
  duration: string;
  durationSec: number;
  language: VideoLanguage;
  category: VideoCategory;
  focusTip: string;
  viewsLabel?: string;
  hasCaptions?: boolean;
}

export interface VideoSlotPair {
  slotKey: string;
  lessonId?: string;
  bm?: CuratedYouTubeVideo;
  en?: CuratedYouTubeVideo;
}

export { youtubeVideosF1 } from './youtubeVideosF1';
export { youtubeVideosF2 } from './youtubeVideosF2';
export { youtubeVideosF3 } from './youtubeVideosF3';
export { youtubeVideosBmF1 } from './youtubeVideosBmF1';
export { youtubeVideosBmF2 } from './youtubeVideosBmF2';
export { youtubeVideosBmF3 } from './youtubeVideosBmF3';

export const ALL_BM_YOUTUBE_VIDEOS: CuratedYouTubeVideo[] = [
  ...youtubeVideosBmF1,
  ...youtubeVideosBmF2,
  ...youtubeVideosBmF3,
];

export const ALL_EN_YOUTUBE_VIDEOS: CuratedYouTubeVideo[] = [
  ...youtubeVideosF1,
  ...youtubeVideosF2,
  ...youtubeVideosF3,
];

export const ALL_YOUTUBE_VIDEOS: CuratedYouTubeVideo[] = [
  ...ALL_BM_YOUTUBE_VIDEOS,
  ...ALL_EN_YOUTUBE_VIDEOS,
];

export function getChapterVideos(
  chapterId: string,
  language?: VideoLanguage,
): CuratedYouTubeVideo[] {
  return ALL_YOUTUBE_VIDEOS.filter(
    (v) => v.chapterId === chapterId && (!language || v.language === language),
  );
}

export function getLessonVideosPair(
  chapterId: string,
  lessonId: string,
): { bm?: CuratedYouTubeVideo; en?: CuratedYouTubeVideo } {
  const matches = ALL_YOUTUBE_VIDEOS.filter(
    (v) => v.chapterId === chapterId && v.lessonId === lessonId,
  );
  return {
    bm: matches.find((v) => v.language === 'bm'),
    en: matches.find((v) => v.language === 'en'),
  };
}

export function getChapterVideoSlots(
  chapterId: string,
  lessonIds: string[],
): VideoSlotPair[] {
  const chapterVideos = getChapterVideos(chapterId);
  const slots: VideoSlotPair[] = lessonIds.map((lessonId) => ({
    slotKey: lessonId,
    lessonId,
    bm: chapterVideos.find((v) => v.lessonId === lessonId && v.language === 'bm'),
    en: chapterVideos.find((v) => v.lessonId === lessonId && v.language === 'en'),
  }));

  const summaryBm = chapterVideos.find((v) => !v.lessonId && v.language === 'bm');
  const summaryEn = chapterVideos.find((v) => !v.lessonId && v.language === 'en');
  if (summaryBm || summaryEn) {
    slots.push({
      slotKey: `${chapterId}-summary`,
      bm: summaryBm,
      en: summaryEn,
    });
  }

  return slots;
}

export function getLessonVideo(
  chapterId: string,
  lessonId: string,
): CuratedYouTubeVideo | undefined {
  const pair = getLessonVideosPair(chapterId, lessonId);
  return pair.bm ?? pair.en;
}

export function getVideosByForm(
  form: FormLevel | 'all',
  language?: VideoLanguage,
): CuratedYouTubeVideo[] {
  return ALL_YOUTUBE_VIDEOS.filter(
    (v) => (form === 'all' || v.form === form) && (!language || v.language === language),
  );
}
