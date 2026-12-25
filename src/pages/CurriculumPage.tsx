import { ArrowRight, Film, FlaskConical, Image as ImageIcon, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../data';
import { getChapterMedia } from '../data/chapterMedia';
import { computeChapterMastery, getChapterMasteryStatus } from '../lib/mastery';
import { getSmartNextAction } from '../lib/studyGuide';
import type { ChapterMasteryStatus, FormLevel } from '../types/science';

function ChapterThumbnail({
  chapterId,
  color,
}: {
  chapterId: string;
  color: string;
}) {
  const media = getChapterMedia(chapterId);
  const [failed, setFailed] = useState(false);

  if (!media) return null;

  return (
    <div
      className="relative mb-3.5 aspect-[16/9] w-full overflow-hidden rounded-xl border"
      style={{
        backgroundColor: 'var(--bg-muted)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {!failed ? (
        <img
          src={media.imageUrl}
          alt={media.imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <ImageIcon className="h-7 w-7" style={{ color }} aria-hidden="true" />
        </div>
      )}
      {media.broll && (
        <span
          className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <Film className="h-3 w-3" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>Video B-Roll</span>
        </span>
      )}
    </div>
  );
}

function parseFormParam(raw: string | null): 'all' | FormLevel {
  if (raw === '1') return 1;
  if (raw === '2') return 2;
  if (raw === '3') return 3;
  return 'all';
}

function getStatusBadge(status: ChapterMasteryStatus): {
  label: string;
  bg: string;
  color: string;
} {
  switch (status) {
    case 'dikuasai':
      return {
        label: 'Dikuasai',
        bg: 'var(--success-soft)',
        color: 'var(--success)',
      };
    case 'perlu-ulang-kaji':
      return {
        label: 'Perlu Ulang Kaji',
        bg: 'var(--danger-soft)',
        color: 'var(--danger)',
      };
    case 'sedang-belajar':
      return {
        label: 'Sedang Belajar',
        bg: 'var(--accent-primary-soft)',
        color: 'var(--accent-primary)',
      };
    case 'belum-mula':
    default:
      return {
        label: 'Belum Dimulakan',
        bg: 'var(--bg-muted)',
        color: 'var(--ink-muted)',
      };
  }
}

function getFormStyle(form: FormLevel): { color: string; soft: string } {
  if (form === 1) return { color: 'var(--theme-f1)', soft: 'var(--theme-f1-soft)' };
  if (form === 2) return { color: 'var(--theme-f2)', soft: 'var(--theme-f2-soft)' };
  return { color: 'var(--theme-f3)', soft: 'var(--theme-f3-soft)' };
}

export function CurriculumPage() {
  const { prefs, progress, setSelectedForm } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawFormParam = searchParams.get('form');
  const formFilter: 'all' | FormLevel = rawFormParam
    ? parseFormParam(rawFormParam)
    : prefs.selectedForm;

  const [query, setQuery] = useState('');
  const [onlyLabs, setOnlyLabs] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);

  const handleFormTab = (val: 'all' | FormLevel) => {
    setSelectedForm(val);
    if (val === 'all') {
      searchParams.delete('form');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ form: String(val) }, { replace: true });
    }
  };

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const weakSet = new Set(progress.diagnosticWeakIds);

    return allChapters.filter((ch) => {
      if (formFilter !== 'all' && ch.form !== formFilter) return false;
      if (onlyLabs && !ch.labId) return false;

      const status = getChapterMasteryStatus(progress.chapters[ch.id], ch, weakSet);
      if (onlyReview && status !== 'perlu-ulang-kaji') return false;

      if (q) {
        const haystack = `${ch.title} ${ch.titleEn} ${ch.theme} ${ch.bigIdea} bab ${ch.number}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [formFilter, onlyLabs, onlyReview, progress.chapters, progress.diagnosticWeakIds, query]);

  const tabs: Array<{ value: 'all' | FormLevel; label: string }> = [
    { value: 'all', label: `Semua (${allChapters.length || 32})` },
    { value: 1, label: `Tingkatan 1 (${form1Chapters.length || 9})` },
    { value: 2, label: `Tingkatan 2 (${form2Chapters.length || 13})` },
    { value: 3, label: `Tingkatan 3 (${form3Chapters.length || 10})` },
  ];

  const smartAction = getSmartNextAction(progress, prefs, allChapters);

  const resetSearchAndFilters = () => {
    setQuery('');
    setOnlyLabs(false);
    setOnlyReview(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            Kurikulum Sains KSSM
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Pilih bab untuk belajar menggunakan rajah interaktif, analogi harian, makmal maya, dan latihan bertahap UASA.
          </p>
        </div>

        <Link
          to="/info#mula"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-xs font-bold transition-colors hover:underline sm:text-sm"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>Baru mula? Lihat Panduan Mula</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <div
        className="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-extrabold uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              Cadangan Seterusnya
            </span>
            <span
              className="rounded-md px-2 py-0.5 text-xs font-bold"
              style={{
                backgroundColor:
                  smartAction.kind === 'rescue'
                    ? 'var(--danger-soft)'
                    : 'var(--bg-surface)',
                color:
                  smartAction.kind === 'rescue'
                    ? 'var(--danger)'
                    : 'var(--accent-forest)',
              }}
            >
              {smartAction.badge}
            </span>
          </div>
          <p className="text-sm font-extrabold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
            {smartAction.title}
          </p>
          <p className="tabular-nums text-xs" style={{ color: 'var(--ink-secondary)' }}>
            {smartAction.subtitle}
          </p>
        </div>

        <Link
          to={smartAction.to}
          className="pill-cta min-h-[44px] w-full shrink-0 px-5 py-2.5 text-xs sm:w-auto"
        >
          <span>{smartAction.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <div
        className="space-y-4 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = formFilter === tab.value;
            return (
              <button
                key={String(tab.value)}
                type="button"
                onClick={() => handleFormTab(tab.value)}
                className="rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {formFilter === 'all' && (
          <p
            className="rounded-xl border px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            Tip: Pilih Tingkatan 1, 2, atau 3 supaya pilihan ini disimpan di semua bahagian aplikasi.
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tajuk bab, tema, atau istilah Inggeris..."
              aria-label="Cari bab sains"
              className="w-full rounded-xl border py-2 pr-3 pl-9 text-sm"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOnlyLabs((v) => !v)}
              aria-pressed={onlyLabs}
              className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: onlyLabs ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                borderColor: onlyLabs ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: onlyLabs ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              }}
            >
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ada Makmal Maya</span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyReview((v) => !v)}
              aria-pressed={onlyReview}
              className="rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: onlyReview ? 'var(--accent-gold-soft)' : 'var(--bg-surface)',
                borderColor: onlyReview ? 'var(--accent-gold)' : 'var(--border-subtle)',
                color: onlyReview ? 'var(--accent-gold)' : 'var(--ink-secondary)',
              }}
            >
              Perlu Ulang Kaji
            </button>
          </div>
        </div>
      </div>

      {filteredChapters.length === 0 ? (
        <div
          className="space-y-4 rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          <p>Tiada bab ditemui bagi carian atau penapis ini.</p>
          <button
            type="button"
            onClick={resetSearchAndFilters}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border px-5 py-2.5 text-xs font-extrabold transition-colors"
            style={{
              backgroundColor: 'var(--accent-primary)',
              borderColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
            }}
          >
            Kosongkan Carian &amp; Penapis
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredChapters.map((chapter) => {
            const weakSet = new Set(progress.diagnosticWeakIds);
            const mastery = computeChapterMastery(progress.chapters[chapter.id], chapter);
            const status = getChapterMasteryStatus(progress.chapters[chapter.id], chapter, weakSet);
            const badge = getStatusBadge(status);
            const style = getFormStyle(chapter.form);

            return (
              <Link
                key={chapter.id}
                to={`/bab/${chapter.id}`}
                className="flex min-w-0 flex-col justify-between rounded-2xl border p-5 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <ChapterThumbnail chapterId={chapter.id} color={style.color} />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-md px-2.5 py-0.5 text-xs font-extrabold"
                      style={{
                        backgroundColor: style.soft,
                        color: style.color,
                      }}
                    >
                      T{chapter.form} · Bab {chapter.number}
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {chapter.labId && (
                        <span
                          className="flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--accent-primary-soft)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <FlaskConical className="h-3 w-3" aria-hidden="true" />
                          Makmal
                        </span>
                      )}
                      <span
                        className="rounded-md px-2 py-0.5 text-xs font-bold"
                        style={{
                          backgroundColor: badge.bg,
                          color: badge.color,
                        }}
                      >
                        {badge.label}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {chapter.title}
                  </h2>
                  {prefs.dlpMode && (
                    <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {chapter.titleEn}
                    </p>
                  )}

                  <p className="mt-1 text-xs font-semibold" style={{ color: style.color }}>
                    {chapter.theme}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {chapter.bigIdea}
                  </p>
                </div>

                <div className="mt-4 pt-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span style={{ color: 'var(--ink-muted)' }}>Penguasaan</span>
                    <span className="tabular-nums" style={{ color: style.color }}>
                      {mastery}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-2 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: 'var(--bg-muted)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${mastery}%`,
                        backgroundColor: style.color,
                      }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
