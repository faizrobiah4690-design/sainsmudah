import {
  BookOpen,
  Captions,
  Play,
  PlayCircle,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { YouTubeVideoPlayer } from '../components/learning/YouTubeVideoPlayer';
import { useApp } from '../context/AppContext';
import { allChapters } from '../data';
import { ALL_YOUTUBE_VIDEOS, type CuratedYouTubeVideo, type VideoLanguage } from '../data/youtubeVideos';
import { YOUTUBE_BM_COUNT, YOUTUBE_EN_COUNT } from '../data/youtubeStats';
import type { FormLevel } from '../types/science';

type VideoFilter = 'all' | 'subtopik' | 'rumusan' | 'visual' | 'cc';
type LanguageFilter = 'all' | VideoLanguage;

const PAGE_SIZE = 18;

const FORM_CHOICES: Array<{ value: FormLevel | 'all'; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 1, label: 'Tingkatan 1' },
  { value: 2, label: 'Tingkatan 2' },
  { value: 3, label: 'Tingkatan 3' },
];

const LANGUAGE_CHOICES: Array<{ value: LanguageFilter; label: string }> = [
  { value: 'all', label: `Semua Bahasa (${ALL_YOUTUBE_VIDEOS.length})` },
  { value: 'bm', label: `Bahasa Malaysia (${YOUTUBE_BM_COUNT})` },
  { value: 'en', label: `Bahasa Inggeris (${YOUTUBE_EN_COUNT})` },
];

const FILTER_CHIPS: Array<{ value: VideoFilter; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'subtopik', label: 'Konsep Subtopik' },
  { value: 'rumusan', label: 'Rumusan Bab (BM)' },
  { value: 'visual', label: 'Visual Animasi (EN)' },
  { value: 'cc', label: 'Sari Kata CC' },
];

export function VideosHubPage() {
  const { prefs, setSelectedForm } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<VideoFilter>('all');
  const [langFilter, setLangFilter] = useState<LanguageFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const theaterRef = useRef<HTMLDivElement | null>(null);

  const chapterTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const ch of allChapters) {
      map.set(ch.id, ch.title);
    }
    return map;
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [prefs.selectedForm, searchQuery, filterMode, langFilter]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_YOUTUBE_VIDEOS.filter((video) => {
      if (prefs.selectedForm !== 'all' && video.form !== prefs.selectedForm) {
        return false;
      }
      if (langFilter !== 'all' && video.language !== langFilter) return false;
      if (filterMode === 'subtopik' && video.category !== 'subtopik-kssm') return false;
      if (filterMode === 'rumusan' && video.category !== 'rumusan-bab') return false;
      if (filterMode === 'visual' && video.category !== 'visual-animasi') return false;
      if (filterMode === 'cc' && !video.hasCaptions) return false;

      if (!q) return true;
      const chapterTitle = chapterTitleMap.get(video.chapterId) ?? '';
      return (
        video.title.toLowerCase().includes(q) ||
        chapterTitle.toLowerCase().includes(q) ||
        video.channel.toLowerCase().includes(q) ||
        video.focusTip.toLowerCase().includes(q)
      );
    });
  }, [prefs.selectedForm, langFilter, filterMode, searchQuery, chapterTitleMap]);

  const activeVideo: CuratedYouTubeVideo | undefined = useMemo(
    () => (activeVideoId ? ALL_YOUTUBE_VIDEOS.find((v) => v.id === activeVideoId) : undefined),
    [activeVideoId],
  );

  const displayedVideos = filteredVideos.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredVideos.length - displayedVideos.length);

  const handleOpenTheater = (videoId: string) => {
    setActiveVideoId(videoId);
    window.setTimeout(() => {
      theaterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterMode('all');
    setLangFilter('all');
    setSelectedForm('all');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <header
        className="rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 max-w-3xl space-y-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold uppercase"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-primary)',
              }}
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Perpustakaan Video Sains KSSM</span>
            </div>

            <h1
              className="text-2xl font-extrabold sm:text-3xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {ALL_YOUTUBE_VIDEOS.length} Video Sains Dwi-Bahasa (BM + EN)
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <strong>{YOUTUBE_BM_COUNT} video penerangan Bahasa Malaysia (KSSM)</strong> dipadankan sebelah-menyebelah bersama <strong>{YOUTUBE_EN_COUNT} video animasi visual Bahasa Inggeris</strong> untuk semua 32 bab dan 96 subtopik. Pelajar lemah boleh mula dengan penerangan Bahasa Malaysia terlebih dahulu!
            </p>
          </div>

          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-forest)',
            }}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>youtube-nocookie · 0 Penjejakan</span>
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {FORM_CHOICES.map((choice) => {
              const active = prefs.selectedForm === choice.value;
              return (
                <button
                  key={String(choice.value)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedForm(choice.value)}
                  className="min-h-[44px] rounded-xl border px-4 py-2 text-xs font-extrabold transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  }}
                >
                  {choice.label}
                </button>
              );
            })}
          </div>

          {prefs.selectedForm === 'all' && (
            <p
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--ink-primary)',
              }}
            >
              Tip: Pilih Tingkatan 1, 2, atau 3 untuk menapis video mengikut bab peperiksaan anda.
            </p>
          )}
        </div>
      </header>

      {activeVideo && (
        <section
          ref={theaterRef}
          aria-label="Pemain teater video aktif"
          className="scroll-mt-20 space-y-3 rounded-3xl border p-4 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--accent-primary)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <span
                className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                T{activeVideo.form} · Bab {activeVideo.chapterNumber}
              </span>
              <p className="mt-1 text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                {chapterTitleMap.get(activeVideo.chapterId) ?? 'Topik Sains KSSM'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideoId(null)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Tutup Pemain</span>
            </button>
          </div>

          <YouTubeVideoPlayer
            video={activeVideo}
            isPlaying
            onPlay={() => setActiveVideoId(activeVideo.id)}
            onStop={() => setActiveVideoId(null)}
            chapterLinkTo={`/bab/${activeVideo.chapterId}`}
          />
        </section>
      )}

      <section
        className="space-y-3 rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <label htmlFor="video-search" className="sr-only">
              Cari tajuk video, bab, saluran atau fokus tontonan
            </label>
            <input
              id="video-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tajuk video, bab, saluran, atau kata kunci..."
              className="min-h-[44px] w-full rounded-xl border py-2 pr-4 pl-10 text-sm font-medium"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <span
            className="tabular-nums shrink-0 text-xs font-bold"
            style={{ color: 'var(--ink-muted)' }}
          >
            Menunjukkan {displayedVideos.length} daripada {filteredVideos.length} video
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Tapis bahasa video">
          {LANGUAGE_CHOICES.map((opt) => {
            const active = langFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setLangFilter(opt.value)}
                className="min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active
                    ? opt.value === 'bm'
                      ? 'var(--success)'
                      : opt.value === 'en'
                        ? 'var(--theme-f2)'
                        : 'var(--accent-primary)'
                    : 'var(--bg-canvas)',
                  borderColor: active
                    ? opt.value === 'bm'
                      ? 'var(--success)'
                      : opt.value === 'en'
                        ? 'var(--theme-f2)'
                        : 'var(--accent-primary)'
                    : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_CHIPS.map((chip) => {
            const active = filterMode === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterMode(chip.value)}
                className="min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </section>

      {filteredVideos.length === 0 ? (
        <section
          className="rounded-2xl border p-8 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Tiada video sepadan dengan carian anda
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Cuba kata kunci lain atau set semula penapis tingkatan dan bahasa.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="pill-cta mt-4 min-h-[44px] px-5 py-2.5 text-xs"
          >
            Set Semula Penapis
          </button>
        </section>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayedVideos.map((video) => {
              const isEnglish = video.language === 'en';
              const isActive = activeVideoId === video.id;
              const formColor =
                video.form === 1
                  ? 'var(--theme-f1)'
                  : video.form === 2
                    ? 'var(--theme-f2)'
                    : 'var(--theme-f3)';
              const formSoft =
                video.form === 1
                  ? 'var(--theme-f1-soft)'
                  : video.form === 2
                    ? 'var(--theme-f2-soft)'
                    : 'var(--theme-f3-soft)';

              return (
                <article
                  key={video.id}
                  className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenTheater(video.id)}
                      aria-label={`Mainkan video: ${video.title}`}
                      className="group relative block aspect-video w-full overflow-hidden text-left"
                      style={{ backgroundColor: 'rgba(10, 15, 24, 0.92)' }}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt={video.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(10, 15, 24, 0.85) 0%, rgba(10, 15, 24, 0.22) 55%, rgba(10, 15, 24, 0.14) 100%)',
                        }}
                      />

                      <div className="pointer-events-none absolute top-2 left-2 flex flex-wrap items-center gap-1">
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                          style={{
                            backgroundColor: isEnglish
                              ? 'rgba(30, 64, 175, 0.9)'
                              : 'rgba(5, 150, 105, 0.92)',
                            color: 'rgba(255, 255, 255, 0.98)',
                          }}
                        >
                          {isEnglish ? 'Visual Konsep · EN' : 'BM KSSM'}
                        </span>
                        {video.hasCaptions && (
                          <span
                            className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                            style={{
                              backgroundColor: 'rgba(15, 23, 42, 0.82)',
                              color: 'rgba(255, 255, 255, 0.96)',
                            }}
                          >
                            <Captions className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>CC</span>
                          </span>
                        )}
                      </div>

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span
                          className="flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-full border-2 shadow-md transition-transform duration-200 group-hover:scale-105"
                          style={{
                            backgroundColor: 'rgba(5, 150, 105, 0.92)',
                            borderColor: 'rgba(255, 255, 255, 0.95)',
                            color: 'rgba(255, 255, 255, 1)',
                          }}
                        >
                          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                        </span>
                      </div>

                      <span
                        className="tabular-nums pointer-events-none absolute right-2 bottom-2 rounded px-1.5 py-0.5 text-[11px] font-extrabold"
                        style={{
                          backgroundColor: 'rgba(10, 15, 24, 0.88)',
                          color: 'rgba(255, 255, 255, 0.98)',
                        }}
                      >
                        {video.duration}
                      </span>
                    </button>

                    <div className="space-y-2 p-4 pb-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="rounded-md px-2 py-0.5 text-[11px] font-extrabold"
                          style={{ backgroundColor: formSoft, color: formColor }}
                        >
                          T{video.form} · Bab {video.chapterNumber}
                        </span>
                        {isActive && (
                          <span
                            className="text-[11px] font-extrabold"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            Aktif di Teater
                          </span>
                        )}
                      </div>

                      <h2
                        className="line-clamp-2 text-sm font-extrabold leading-snug"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {video.title}
                      </h2>

                      <p className="truncate text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        {video.channel}
                      </p>

                      <p
                        className="line-clamp-2 text-xs leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {video.focusTip}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-4 pt-2">
                    <button
                      type="button"
                      onClick={() => handleOpenTheater(video.id)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--ink-on-accent)',
                      }}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{isActive ? 'Tonton di Atas' : 'Main'}</span>
                    </button>

                    <Link
                      to={`/bab/${video.chapterId}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Buka Bab</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary)',
                }}
              >
                <span>
                  Papar Lagi (+{Math.min(PAGE_SIZE, remainingCount)} video)
                </span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
