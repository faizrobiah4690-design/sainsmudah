import { ExternalLink, Film, Image as ImageIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getChapterMedia } from '../../data/chapterMedia';
import type { FormLevel } from '../../types/science';

interface ChapterMediaGalleryProps {
  chapterId: string;
  chapterTitle: string;
  form: FormLevel;
  dlpMode: boolean;
}

type MediaMode = 'photo' | 'video';

export function ChapterMediaGallery({
  chapterId,
  chapterTitle,
  form,
  dlpMode,
}: ChapterMediaGalleryProps) {
  const media = getChapterMedia(chapterId);
  const [mode, setMode] = useState<MediaMode>('photo');
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setMode('photo');
    setImgError(false);
    setVideoError(false);
  }, [chapterId]);

  if (!media) return null;

  const hasBroll = Boolean(media.broll);
  const formColor =
    form === 1
      ? 'var(--theme-f1)'
      : form === 2
        ? 'var(--theme-f2)'
        : 'var(--theme-f3)';

  return (
    <section
      aria-label={`Visual Dunia Sebenar untuk ${chapterTitle}`}
      className="rounded-2xl border p-4 sm:p-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Visual Dunia Sebenar &amp; Fenomena Sains
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {hasBroll
              ? 'Bandingkan foto konsep sebenar dan tonton video B-roll bebas royalti untuk ingatan lebih kuat.'
              : 'Gambar sebenar membantu anda membayangkan konsep sains di luar buku teks.'}
          </p>
        </div>

        {hasBroll && (
          <div
            role="tablist"
            aria-label="Pilih jenis visual"
            className="inline-flex rounded-xl border p-1"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'photo'}
              onClick={() => setMode('photo')}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: mode === 'photo' ? 'var(--accent-primary)' : 'transparent',
                color: mode === 'photo' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
              }}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Foto Sebenar</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'video'}
              onClick={() => setMode('video')}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors"
              style={{
                backgroundColor: mode === 'video' ? 'var(--accent-primary)' : 'transparent',
                color: mode === 'video' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
              }}
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Video B-Roll</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-4">
        {mode === 'photo' || !media.broll ? (
          <div className="space-y-3">
            <div
              className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {!imgError ? (
                <img
                  src={media.imageUrl}
                  alt={media.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <ImageIcon className="h-8 w-8" style={{ color: formColor }} aria-hidden="true" />
                  <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {media.imageAlt}
                  </p>
                  <a
                    href={media.imageSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Buka sumber asal imej</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div
              className="rounded-xl border p-3.5 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-extrabold uppercase" style={{ color: formColor }}>
                Apa yang anda lihat?
              </div>
              <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {media.imageCaption}
              </p>
              {dlpMode && (
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {media.imageCaptionEn}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                <span>
                  Sumber bebas royalti: {media.imageCredit} ({media.imageLicense})
                </span>
                <a
                  href={media.imageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <span>Pautan Sumber</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div
              className="relative aspect-video w-full overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {!videoError ? (
                <video
                  key={media.broll.videoUrl}
                  src={media.broll.videoUrl}
                  poster={media.broll.posterUrl}
                  controls
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-cover"
                >
                  Pelayar anda tidak menyokong pemain video HTML5.
                </video>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <Film className="h-8 w-8" style={{ color: formColor }} aria-hidden="true" />
                  <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    Video B-roll tidak dapat dimuatkan di pelayar ini.
                  </p>
                  <a
                    href={media.broll.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Tonton di Arkib Rasmi</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div
              className="rounded-xl border p-3.5 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Kaitan Konsep Sains: {media.broll.title}
              </div>
              {dlpMode && (
                <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {media.broll.titleEn}
                </p>
              )}
              <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {media.broll.learningTakeaway}
              </p>
              {dlpMode && (
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {media.broll.learningTakeawayEn}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                <span>
                  Sumber bebas royalti: {media.broll.credit} ({media.broll.license})
                </span>
                <a
                  href={media.broll.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <span>Pautan Arkib</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
