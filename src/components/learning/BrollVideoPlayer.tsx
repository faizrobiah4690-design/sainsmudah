import { ExternalLink, Film, Play, Square } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface BrollVideoPlayerProps {
  videoUrl: string;
  posterUrl: string;
  title: string;
  sourceUrl: string;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
  accentColor?: string;
}

export function BrollVideoPlayer({
  videoUrl,
  posterUrl,
  title,
  sourceUrl,
  isPlaying,
  onPlay,
  onStop,
  accentColor = 'var(--accent-primary)',
}: BrollVideoPlayerProps) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setPosterFailed(false);
    setVideoError(false);
  }, [videoUrl, posterUrl]);

  useEffect(() => {
    if (!isPlaying) {
      setVideoError(false);
    }
  }, [isPlaying]);

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: 'var(--bg-muted)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {!isPlaying ? (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Tonton klip video: ${title}`}
          className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left focus-visible:outline-2"
        >
          {!posterFailed ? (
            <img
              src={posterUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setPosterFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Film className="h-10 w-10" style={{ color: accentColor }} aria-hidden="true" />
            </div>
          )}

          <div
            className="absolute inset-0 bg-black/35 transition-opacity group-hover:bg-black/45"
            aria-hidden="true"
          />

          <span
            className="relative z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition-transform group-hover:scale-105 sm:text-sm"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Tonton Klip</span>
          </span>
        </button>
      ) : videoError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center">
          <Film className="h-8 w-8" style={{ color: accentColor }} aria-hidden="true" />
          <p className="text-xs font-bold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
            Video B-roll tidak dapat dimuatkan di pelayar ini.
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent-primary)',
              }}
            >
              <span>Tonton di Arkib Awam</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onStop}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <span>Tutup</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full">
          <video
            key={videoUrl}
            src={videoUrl}
            poster={posterUrl}
            controls
            autoPlay
            muted
            playsInline
            loop
            preload="none"
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover"
          >
            Pelayar anda tidak menyokong pemain video HTML5.
          </video>

          <button
            type="button"
            onClick={onStop}
            aria-label={`Hentikan klip video: ${title}`}
            className="absolute top-2.5 right-2.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Square className="h-3 w-3 fill-current" aria-hidden="true" />
            <span>Henti</span>
          </button>
        </div>
      )}
    </div>
  );
}
