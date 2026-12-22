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

function KssmPlantCellSvg() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      role="img"
      aria-label="Rajah Sel Tumbuhan KSSM Tingkatan 1 dengan 7 struktur berlabel dalam Bahasa Melayu: Dinding Sel, Membran Sel, Sitoplasma, Nukleus, Vakuol, Mitokondria dan Kloroplas."
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <text
        x="320"
        y="28"
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        fill="var(--ink-primary)"
      >
        Sel Tumbuhan (KSSM Tingkatan 1: 7 Struktur Asas)
      </text>

      {/* Dinding Sel */}
      <rect
        x="150"
        y="52"
        width="340"
        height="268"
        rx="28"
        fill="var(--theme-f1)"
        fillOpacity="0.22"
        stroke="var(--theme-f1)"
        strokeWidth="5"
      />
      {/* Membran Sel */}
      <rect
        x="166"
        y="68"
        width="308"
        height="236"
        rx="20"
        fill="var(--theme-f1-soft)"
        stroke="var(--accent-primary)"
        strokeWidth="3"
        strokeDasharray="6 3"
      />
      {/* Sitoplasma */}
      <rect
        x="174"
        y="76"
        width="292"
        height="220"
        rx="14"
        fill="var(--bg-mint)"
      />

      {/* Vakuol */}
      <path
        d="M274,104 C342,92 414,106 420,168 C424,226 376,262 302,254 C252,248 242,202 252,150 C257,122 264,108 274,104 Z"
        fill="var(--theme-f2-soft)"
        stroke="var(--theme-f2)"
        strokeWidth="3"
      />
      <text x="336" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--theme-f2)">
        Vakuol
      </text>

      {/* Nukleus */}
      <circle
        cx="216"
        cy="158"
        r="34"
        fill="var(--accent-bot-soft)"
        stroke="var(--accent-bot)"
        strokeWidth="3.5"
      />
      <circle cx="216" cy="158" r="12" fill="var(--accent-bot)" />

      {/* Kloroplas */}
      <g transform="translate(422, 114) rotate(14)">
        <ellipse cx="0" cy="0" rx="22" ry="12" fill="var(--theme-f1)" stroke="var(--accent-forest)" strokeWidth="2" />
        <line x1="-12" y1="-3" x2="12" y2="-3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
        <line x1="-12" y1="3" x2="12" y2="3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
      </g>
      <g transform="translate(216, 258) rotate(-14)">
        <ellipse cx="0" cy="0" rx="22" ry="12" fill="var(--theme-f1)" stroke="var(--accent-forest)" strokeWidth="2" />
        <line x1="-12" y1="-3" x2="12" y2="-3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
        <line x1="-12" y1="3" x2="12" y2="3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
      </g>

      {/* Mitokondria */}
      <g transform="translate(362, 270) rotate(6)">
        <ellipse cx="0" cy="0" rx="22" ry="11" fill="var(--theme-f3)" stroke="var(--danger)" strokeWidth="2" />
        <path d="M-13,0 Q-8,-6 -3,0 T7,0 T13,0" fill="none" stroke="var(--bg-surface)" strokeWidth="2" />
      </g>
      <g transform="translate(432, 224) rotate(78)">
        <ellipse cx="0" cy="0" rx="18" ry="9" fill="var(--theme-f3)" stroke="var(--danger)" strokeWidth="2" />
        <path d="M-10,0 Q-5,-5 0,0 T10,0" fill="none" stroke="var(--bg-surface)" strokeWidth="1.6" />
      </g>

      {/* Leader lines left */}
      <line x1="122" y1="88" x2="152" y2="88" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="152" cy="88" r="3" fill="var(--theme-f1)" />
      <text x="116" y="92" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Dinding Sel</text>

      <line x1="122" y1="124" x2="167" y2="124" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="167" cy="124" r="3" fill="var(--accent-primary)" />
      <text x="116" y="128" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Membran Sel</text>

      <line x1="122" y1="162" x2="184" y2="162" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="184" cy="162" r="3" fill="var(--accent-bot)" />
      <text x="116" y="166" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Nukleus</text>

      <line x1="122" y1="210" x2="200" y2="210" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="200" cy="210" r="3" fill="var(--accent-primary)" />
      <text x="116" y="214" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Sitoplasma</text>

      <line x1="122" y1="258" x2="196" y2="258" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="196" cy="258" r="3" fill="var(--theme-f1)" />
      <text x="116" y="262" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Kloroplas</text>

      {/* Leader lines right */}
      <line x1="444" y1="114" x2="516" y2="114" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="444" cy="114" r="3" fill="var(--theme-f1)" />
      <text x="522" y="118" textAnchor="start" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Kloroplas</text>

      <line x1="416" y1="168" x2="516" y2="168" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="416" cy="168" r="3" fill="var(--theme-f2)" />
      <text x="522" y="172" textAnchor="start" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Vakuol</text>

      <line x1="384" y1="270" x2="516" y2="270" stroke="var(--ink-primary)" strokeWidth="1.8" />
      <circle cx="384" cy="270" r="3" fill="var(--theme-f3)" />
      <text x="522" y="274" textAnchor="start" fontSize="13" fontWeight="700" fill="var(--ink-primary)">Mitokondria</text>

      <text
        x="320"
        y="344"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        fill="var(--ink-secondary)"
      >
        Nota: Sel haiwan tidak mempunyai dinding sel, kloroplas atau vakuol besar.
      </text>
    </svg>
  );
}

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
  const [showOriginalPlantPhoto, setShowOriginalPlantPhoto] = useState(false);

  useEffect(() => {
    setMode('photo');
    setImgError(false);
    setVideoError(false);
    setShowOriginalPlantPhoto(false);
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
            {chapterId === 'f1-2' && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {showOriginalPlantPhoto
                    ? 'Memaparkan foto rujukan asal (Wikimedia, label EN)'
                    : 'Memaparkan rajah KSSM ringkas (7 organel berlabel BM)'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowOriginalPlantPhoto((v) => !v)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {showOriginalPlantPhoto
                      ? 'Kembali ke Rajah KSSM (BM)'
                      : 'Lihat Foto Rujukan Asal (EN)'}
                  </span>
                </button>
              </div>
            )}
            <div
              className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {chapterId === 'f1-2' && !showOriginalPlantPhoto ? (
                <KssmPlantCellSvg />
              ) : !imgError ? (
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
