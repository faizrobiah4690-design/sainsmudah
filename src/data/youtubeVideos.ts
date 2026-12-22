import type { FormLevel } from '../types/science';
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

export { youtubeVideosF1 } from './youtubeVideosF1';
export { youtubeVideosF2 } from './youtubeVideosF2';
export { youtubeVideosF3 } from './youtubeVideosF3';

export const ALL_YOUTUBE_VIDEOS: CuratedYouTubeVideo[] = [
  ...youtubeVideosF1,
  ...youtubeVideosF2,
  ...youtubeVideosF3,
];

export function getChapterVideos(chapterId: string): CuratedYouTubeVideo[] {
  return ALL_YOUTUBE_VIDEOS.filter((v) => v.chapterId === chapterId);
}

export function getLessonVideo(
  chapterId: string,
  lessonId: string,
): CuratedYouTubeVideo | undefined {
  return ALL_YOUTUBE_VIDEOS.find((v) => v.chapterId === chapterId && v.lessonId === lessonId);
}

export function getVideosByForm(form: FormLevel | 'all'): CuratedYouTubeVideo[] {
  if (form === 'all') return ALL_YOUTUBE_VIDEOS;
  return ALL_YOUTUBE_VIDEOS.filter((v) => v.form === form);
}
