import {
  BookOpen,
  Captions,
  ExternalLink,
  Lightbulb,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getChapterById } from '../../data';
import { balanceMcqQuestions } from '../../lib/answerShuffle';
import type { CuratedYouTubeVideo } from '../../data/youtubeVideos';

function VideoQuickCheck({ video }: { video: CuratedYouTubeVideo }) {
  const { progress, recordVideoQuickCheck } = useApp();
  const [picked, setPicked] = useState<number | null>(null);
  const [retry, setRetry] = useState(false);
  const question = useMemo(() => {
    const chapter = getChapterById(video.chapterId);
    const tier1 = chapter?.questions.find((q) => q.tier === 1 && q.options && q.correctIndex !== undefined);
    if (!tier1?.options || tier1.correctIndex === undefined) return null;
    const balanced = balanceMcqQuestions(
      [{ id: tier1.id, options: tier1.options, correctIndex: tier1.correctIndex }],
      `video-${video.id}`,
    )[0];
    return { ...tier1, options: balanced.options, correctIndex: balanced.correctIndex };
  }, [video.chapterId, video.id]);

  if (!question?.options) return null;
  const alreadyDone = Boolean(progress.videoQuickChecks?.[video.id]);
  const done = alreadyDone || picked === question.correctIndex;

  const choose = (idx: number) => {
    if (done) return;
    if (idx === question.correctIndex) {
      setPicked(idx);
      recordVideoQuickCheck(video.id, true);
    } else if (!retry) {
      setRetry(true);
      setPicked(null);
    } else {
      setPicked(idx);
    }
  };

  return (
    <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}>
      <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
        Semakan Pantas Video {done ? ': Siap, bintang penguasaan diberi' : ': jawab untuk kira kemajuan'}
      </p>
      <p className="mt-1 text-sm font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>{question.prompt}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {question.options.map((opt, idx) => {
          const isRight = done && idx === question.correctIndex;
          return (
            <button
              key={opt}
              type="button"
              disabled={done}
              onClick={() => choose(idx)}
              className="min-h-[48px] rounded-xl border p-3 text-left text-sm font-bold transition-colors"
              style={{
                backgroundColor: isRight ? 'var(--success-soft)' : 'var(--bg-surface)',
                borderColor: isRight ? 'var(--success)' : 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {retry && !done && picked === null && (
        <p aria-live="polite" className="mt-2 text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
          Belum tepat. Petunjuk: {question.hint} Cuba sekali lagi, jawapan belum didedah.
        </p>
      )}
      {picked !== null && !done && (
        <p aria-live="polite" className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {question.explanation} Tonton semula bahagian berkaitan dan cuba lagi esok.
        </p>
      )}
      {done && (
        <p aria-live="polite" className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {question.explanation}
        </p>
      )}
    </div>
  );
}

export interface YouTubeVideoPlayerProps {
  video: CuratedYouTubeVideo;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
  compact?: boolean;
  chapterLinkTo?: string;
  headerBadge?: string;
}

export function YouTubeVideoPlayer({
  video,
  isPlaying,
  onPlay,
  onStop,
  compact = false,
  chapterLinkTo,
  headerBadge,
}: YouTubeVideoPlayerProps) {
  const [ccEnabled, setCcEnabled] = useState(true);

  useEffect(() => {
    setCcEnabled(true);
  }, [video.videoId]);

  const thumbnailUrl = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&modestbranding=1&autoplay=1&cc_load_policy=${ccEnabled ? '1' : '0'}${video.language === 'en' ? '&cc_lang_pref=en' : '&hl=ms'}`;
  const isEnglish = video.language === 'en';

  return (
    <div
      className="min-w-0 overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        className="relative aspect-video w-full overflow-hidden"
        style={{ backgroundColor: 'rgba(10, 15, 24, 0.94)' }}
      >
        {isPlaying ? (
          <iframe
            key={`${video.videoId}-${ccEnabled ? 'cc1' : 'cc0'}`}
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            className="h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Mainkan video: ${video.title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2"
          >
            <img
              src={thumbnailUrl}
              alt={video.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(10, 15, 24, 0.9) 0%, rgba(10, 15, 24, 0.42) 52%, rgba(10, 15, 24, 0.16) 100%)',
              }}
            />

            <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                style={{
                  backgroundColor: isEnglish
                    ? 'rgba(30, 64, 175, 0.92)'
                    : 'rgba(5, 150, 105, 0.95)',
                  color: 'rgba(255, 255, 255, 0.98)',
                }}
              >
                {headerBadge ?? (isEnglish ? 'Bahasa Inggeris · Animasi Visual' : 'Bahasa Malaysia · KSSM')}
              </span>

              {video.hasCaptions && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.82)',
                    color: 'rgba(255, 255, 255, 0.96)',
                  }}
                >
                  <Captions className="h-3 w-3" aria-hidden="true" />
                  <span>CC Sari Kata</span>
                </span>
              )}
            </div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span
                className={`flex items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-200 group-hover:scale-105 ${
                  compact
                    ? 'h-12 w-12 min-h-[48px] min-w-[48px]'
                    : 'h-16 w-16 min-h-[48px] min-w-[48px]'
                }`}
                style={{
                  backgroundColor: 'rgba(5, 150, 105, 0.94)',
                  borderColor: 'rgba(255, 255, 255, 0.95)',
                  color: 'rgba(255, 255, 255, 1)',
                }}
              >
                <Play
                  className={compact ? 'ml-0.5 h-5 w-5 fill-current' : 'ml-0.5 h-7 w-7 fill-current'}
                  aria-hidden="true"
                />
              </span>
            </div>

            <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex items-end justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p
                  className="line-clamp-1 text-xs font-extrabold sm:text-sm"
                  style={{ color: 'rgba(255, 255, 255, 0.98)' }}
                >
                  {compact ? 'Klik untuk mainkan video' : video.channel}
                </p>
                {!compact && (
                  <p
                    className="inline-flex items-center gap-1 text-[11px] font-semibold"
                    style={{ color: 'rgba(226, 232, 240, 0.92)' }}
                  >
                    <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Mod jimat RAM (youtube-nocookie)</span>
                  </p>
                )}
              </div>

              <span
                className="tabular-nums shrink-0 rounded-md px-2 py-0.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'rgba(10, 15, 24, 0.88)',
                  color: 'rgba(255, 255, 255, 0.98)',
                }}
              >
                {video.duration}
              </span>
            </div>
          </button>
        )}
      </div>

      {isPlaying && (
        <div
          className="space-y-2 border-b px-3 py-2.5 sm:px-4"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={ccEnabled}
              onClick={() => setCcEnabled((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
              style={{
                backgroundColor: ccEnabled ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                borderColor: ccEnabled ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: ccEnabled ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              }}
            >
              <Captions className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sari Kata CC: {ccEnabled ? 'Aktif' : 'Padam'}</span>
            </button>

            <button
              type="button"
              onClick={onStop}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tutup Pemain (Jimat RAM)</span>
            </button>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Buka di YouTube</span>
            </a>

            {chapterLinkTo && (
              <Link
                to={chapterLinkTo}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Buka Bab &amp; Latihan</span>
              </Link>
            )}
          </div>

          {isEnglish ? (
            <p
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold leading-relaxed"
              style={{
                backgroundColor: 'var(--theme-f2-soft)',
                borderColor: 'var(--theme-f2)',
                color: 'var(--ink-primary)',
              }}
            >
              Animasi visual Bahasa Inggeris untuk faham gambaran besar konsep. Aktifkan Sari Kata (CC) &gt; Tetapan &gt; Subtitles &gt; Auto-translate &gt; Malay, atau tonton video Bahasa Malaysia di sebelah!
            </p>
          ) : (
            <p
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold leading-relaxed"
              style={{
                backgroundColor: 'var(--success-soft)',
                borderColor: 'var(--success)',
                color: 'var(--ink-primary)',
              }}
            >
              Penerangan Bahasa Malaysia (mesra pelajar): paus video bila perlu untuk salin kata kunci penting dan bandingkan dengan infografik di bawah.
            </p>
          )}
        </div>
      )}

      <div className={compact ? 'space-y-2 p-3' : 'space-y-2.5 p-4'}>
        <div className="min-w-0 space-y-1">
          <h3
            className={compact ? 'text-sm font-extrabold leading-snug' : 'text-base font-extrabold leading-snug'}
            style={{ color: 'var(--ink-primary)' }}
          >
            {video.title}
          </h3>
          <div
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>{video.channel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{video.duration}</span>
            {video.viewsLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{video.viewsLabel}</span>
              </>
            )}
          </div>
        </div>

        <div
          className="flex items-start gap-2 rounded-xl p-2.5 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            color: 'var(--ink-primary)',
          }}
        >
          <Lightbulb
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
            style={{ color: 'var(--accent-gold)' }}
            aria-hidden="true"
          />
          <p>
            <strong style={{ color: 'var(--accent-gold)' }}>Fokus Tontonan: </strong>
            {video.focusTip}
          </p>
        </div>

        <VideoQuickCheck video={video} />

        {!isPlaying && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={onPlay}
              aria-label={`Mainkan video: ${video.title}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Mainkan Video</span>
            </button>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Buka di YouTube</span>
            </a>

            {chapterLinkTo && (
              <Link
                to={chapterLinkTo}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary)',
                }}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Buka Bab &amp; Latihan</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
