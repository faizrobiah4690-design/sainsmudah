import { ArrowRight, BookOpen, CheckCircle2, Shield, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { computeChapterMastery } from '../../lib/mastery';
import { computeChapterStars, type RoadToAProgressSummary } from '../../lib/tuition';
import type { Chapter, ChapterProgress } from '../../types/science';

const GRADE_MILESTONES = [
  { grade: 'F', pct: 0 },
  { grade: 'E', pct: 20 },
  { grade: 'D', pct: 35 },
  { grade: 'C', pct: 50 },
  { grade: 'B', pct: 66 },
  { grade: 'A', pct: 82 },
];

interface RoadToAMapProps {
  chapters: Chapter[];
  chapterProgressMap: Record<string, ChapterProgress>;
  summary: RoadToAProgressSummary;
  formTitle: string;
}

export function RoadToAMap({
  chapters,
  chapterProgressMap,
  summary,
  formTitle,
}: RoadToAMapProps) {
  const recommendedId = summary.recommendedChapter?.id ?? null;

  return (
    <section
      id="peta-laluan-a"
      className="scroll-mt-24 space-y-6 rounded-3xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-mint)',
        borderColor: 'var(--border-strong)',
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Peta Tuisyen: {formTitle}</span>
          </span>
          <h2 className="mt-1 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Laluan Skor A (F ke A)
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Semua bab boleh dibuka bila-bila masa. Tekan nod yang bercahaya untuk kelas hari ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span
            className="tabular-nums inline-flex items-center gap-1 rounded-full border px-3 py-1"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-gold)',
            }}
          >
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            {summary.totalStars} / {summary.maxStars}
          </span>
          <span
            className="tabular-nums inline-flex items-center gap-1 rounded-full border px-3 py-1"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--theme-f2)',
            }}
          >
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            {summary.bossesDefeated} Boss
          </span>
        </div>
      </div>

      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span style={{ color: 'var(--ink-primary)' }}>
            Anggaran Semasa:{' '}
            <span style={{ color: 'var(--accent-primary)' }}>
              Gred {summary.projectedGrade.grade} ({summary.readinessPercent}%)
            </span>
          </span>
          <span style={{ color: 'var(--ink-secondary)' }}>
            {summary.nextGradeLabel
              ? `+${summary.percentToNextGrade}% lagi untuk lompat ke Gred ${summary.nextGradeLabel}`
              : 'Tahniah! Sudah capai zon Skor A (>=82%)'}
          </span>
        </div>

        <div
          className="relative mt-3 h-3 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-muted)' }}
        >
          <div
            className="h-full rounded-full transition-transform"
            style={{
              width: `${Math.max(2, summary.readinessPercent)}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>

        <div className="mt-2 grid grid-cols-6 gap-1 text-center text-[11px] font-extrabold">
          {GRADE_MILESTONES.map((m) => {
            const reached = summary.readinessPercent >= m.pct;
            return (
              <div
                key={m.grade}
                style={{
                  color: reached ? 'var(--accent-primary)' : 'var(--ink-muted)',
                }}
              >
                <div>{m.grade}</div>
                <div className="tabular-nums text-[10px] font-semibold">{m.pct}%</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative mx-auto max-w-2xl space-y-4">
        <div
          className="pointer-events-none absolute top-4 bottom-4 left-7 w-1 rounded-full sm:left-1/2 sm:-translate-x-1/2"
          style={{ backgroundColor: 'var(--border-strong)' }}
          aria-hidden="true"
        />

        {chapters.map((chapter, idx) => {
          const entry = chapterProgressMap[chapter.id];
          const mastery = computeChapterMastery(entry, chapter);
          const stars = computeChapterStars(entry, chapter);
          const isBossDone = Boolean(entry?.bossCompleted);
          const isRecommended = chapter.id === recommendedId;
          const isMastered = mastery >= 82;
          const sideAlign = idx % 2 === 0 ? 'sm:mr-auto sm:pr-8' : 'sm:ml-auto sm:pl-8';
          const formColor =
            chapter.form === 1
              ? 'var(--theme-f1)'
              : chapter.form === 2
                ? 'var(--theme-f2)'
                : 'var(--theme-f3)';

          return (
            <div key={chapter.id} className="relative flex items-start sm:items-center">
              <div
                className="relative z-10 mt-3 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-4 font-extrabold sm:absolute sm:top-1/2 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 sm:-translate-y-1/2"
                style={{
                  backgroundColor: isMastered
                    ? 'var(--accent-primary)'
                    : isRecommended
                      ? 'var(--bg-surface)'
                      : 'var(--bg-surface)',
                  borderColor: isRecommended
                    ? 'var(--accent-primary)'
                    : isMastered
                      ? 'var(--accent-primary-vivid)'
                      : 'var(--border-strong)',
                  color: isMastered ? 'var(--ink-on-accent)' : formColor,
                  boxShadow: isRecommended ? '0 0 0 6px var(--accent-primary-soft)' : 'var(--shadow-sm)',
                }}
              >
                {isMastered ? (
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <>
                    <span className="text-[10px] leading-none opacity-80">T{chapter.form}</span>
                    <span className="tabular-nums text-base leading-tight">{chapter.number}</span>
                  </>
                )}
              </div>

              <div
                className={`ml-3 min-w-0 flex-1 sm:ml-0 sm:w-[46%] sm:flex-none ${sideAlign}`}
              >
                <div
                  className="rounded-2xl border p-4 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isRecommended
                      ? 'var(--accent-primary)'
                      : isMastered
                        ? 'var(--success)'
                        : 'var(--border-subtle)',
                    boxShadow: isRecommended ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-0.5" aria-label={`${stars} daripada 3 bintang`}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className="h-3.5 w-3.5"
                          style={{
                            color: n <= stars ? 'var(--accent-gold)' : 'var(--border-subtle)',
                            fill: n <= stars ? 'var(--accent-gold)' : 'transparent',
                          }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isBossDone && (
                        <span
                          className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                          style={{
                            backgroundColor: 'var(--accent-gold-soft)',
                            color: 'var(--accent-gold)',
                          }}
                        >
                          <Shield className="h-3 w-3" aria-hidden="true" />
                          Boss
                        </span>
                      )}
                      {isRecommended && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                          style={{
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--ink-on-accent)',
                          }}
                        >
                          Kelas Hari Ini
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-1.5 text-sm font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                    Bab {chapter.number}: {chapter.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${mastery}%`,
                          backgroundColor: isMastered ? 'var(--success)' : formColor,
                        }}
                      />
                    </div>
                    <span className="tabular-nums text-[11px] font-extrabold" style={{ color: 'var(--ink-secondary)' }}>
                      {mastery}%
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <Link
                      to={`/tuisyen/${chapter.id}`}
                      className={
                        isRecommended
                          ? 'pill-cta min-h-[38px] flex-1 justify-center px-3 py-1.5 text-xs'
                          : 'inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-extrabold transition-colors'
                      }
                      style={
                        isRecommended
                          ? undefined
                          : {
                              backgroundColor: 'var(--bg-mint)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--accent-primary)',
                            }
                      }
                    >
                      <span>{isRecommended ? 'Mula Kelas' : 'Masuk Tuisyen'}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>

                    <Link
                      to={`/bab/${chapter.id}`}
                      title={`Nota Rujukan Bab ${chapter.number}`}
                      aria-label={`Buka nota rujukan Bab ${chapter.number}: ${chapter.title}`}
                      className="flex min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-full border transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
