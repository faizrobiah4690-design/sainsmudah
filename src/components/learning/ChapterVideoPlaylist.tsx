import { Captions, PlayCircle, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getChapterVideos, type CuratedYouTubeVideo } from '../../data/youtubeVideos';
import type { FormLevel } from '../../types/science';
import { YouTubeVideoPlayer } from './YouTubeVideoPlayer';

export interface ChapterVideoPlaylistProps {
  chapterId: string;
  chapterTitle: string;
  lessons: Array<{ id: string; title: string }>;
  form: FormLevel;
  activeVideoKey: string | null;
  onSelectPlay: (key: string) => void;
  onStopPlay: () => void;
}

function getSlotLabel(
  video: CuratedYouTubeVideo,
  lessons: Array<{ id: string; title: string }>,
): string {
  if (video.lessonId) {
    const idx = lessons.findIndex((l) => l.id === video.lessonId);
    if (idx >= 0) return `Langkah ${idx + 1}`;
  }
  if (video.category === 'visual-animasi') return 'Visual Animasi';
  return 'Rumusan Bab';
}

export function ChapterVideoPlaylist({
  chapterId,
  chapterTitle,
  lessons,
  form,
  activeVideoKey,
  onSelectPlay,
  onStopPlay,
}: ChapterVideoPlaylistProps) {
  const videos = useMemo(() => getChapterVideos(chapterId), [chapterId]);
  const [selectedId, setSelectedId] = useState<string>(videos[0]?.id ?? '');

  useEffect(() => {
    setSelectedId(videos[0]?.id ?? '');
  }, [chapterId, videos]);

  if (videos.length === 0) return null;

  const selected = videos.find((v) => v.id === selectedId) ?? videos[0];
  const playerKey = `playlist-${selected.id}`;
  const isSelectedPlaying = activeVideoKey === playerKey;

  const handleChooseVideo = (videoId: string) => {
    if (videoId === selected.id) return;
    onStopPlay();
    setSelectedId(videoId);
  };

  return (
    <section
      className="space-y-4 rounded-2xl border p-4 sm:p-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <PlayCircle
              className="h-5 w-5 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <h2
              className="text-lg font-extrabold sm:text-xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Video Visual Konsep &amp; Teori Sains (Antarabangsa · CC)
            </h2>
          </div>
          <p className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            Tingkatan {form} · {chapterTitle} ({videos.length} video animasi &amp; visual berkualiti tinggi untuk faham konsep; rujuk nota KSSM untuk kata kunci peperiksaan)
          </p>
        </div>

        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent-forest)',
          }}
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Jimat RAM · youtube-nocookie · 1 Pemain Aktif</span>
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
        <YouTubeVideoPlayer
          video={selected}
          isPlaying={isSelectedPlaying}
          onPlay={() => onSelectPlay(playerKey)}
          onStop={onStopPlay}
        />

        <div className="flex min-w-0 flex-col gap-2">
          <div
            className="flex items-center justify-between px-1 text-xs font-extrabold uppercase"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>Senarai Main Bab</span>
            <span className="tabular-nums">{videos.length} Klip</span>
          </div>

          <div className="space-y-2">
            {videos.map((video) => {
              const isSelected = video.id === selected.id;
              const isItemPlaying = activeVideoKey === `playlist-${video.id}`;
              const slotLabel = getSlotLabel(video, lessons);
              const isEnglish = video.language === 'en';

              return (
                <button
                  key={video.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleChooseVideo(video.id)}
                  className="flex w-full min-h-[76px] items-start gap-2.5 rounded-xl border p-2 text-left transition-colors"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <span
                      className="tabular-nums absolute right-1 bottom-1 rounded px-1 py-0.5 text-[10px] font-extrabold"
                      style={{
                        backgroundColor: 'rgba(10, 15, 24, 0.88)',
                        color: 'rgba(255, 255, 255, 0.98)',
                      }}
                    >
                      {video.duration}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1">
                      <span
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-extrabold"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-muted)',
                          color: isSelected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                        }}
                      >
                        {slotLabel}
                      </span>
                      <span
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: isEnglish ? 'var(--theme-f2-soft)' : 'var(--success-soft)',
                          color: isEnglish ? 'var(--theme-f2)' : 'var(--success)',
                        }}
                      >
                        {isEnglish ? 'EN' : 'BM'}
                      </span>
                      {video.hasCaptions && (
                        <span
                          className="inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 text-[10px] font-bold"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <Captions className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>CC</span>
                        </span>
                      )}
                      {isItemPlaying && (
                        <span
                          className="text-[10px] font-extrabold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          Sedang Dimainkan
                        </span>
                      )}
                    </div>

                    <p
                      className="line-clamp-2 text-xs font-extrabold leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {video.title}
                    </p>
                    <p
                      className="truncate text-[11px] font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {video.channel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
