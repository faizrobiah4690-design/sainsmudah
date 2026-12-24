import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Chapter } from '../../types/science';
import { ReadAloudButton } from './ReadAloudButton';

interface ChapterInfographicSummaryProps {
  chapter: Chapter;
  lessonsReadSet: Set<string>;
  onJumpToLesson: (lessonId: string) => void;
}

export function ChapterInfographicSummary({
  chapter,
  lessonsReadSet,
  onJumpToLesson,
}: ChapterInfographicSummaryProps) {
  const formAccent =
    chapter.form === 1
      ? 'var(--theme-f1)'
      : chapter.form === 2
        ? 'var(--theme-f2)'
        : 'var(--theme-f3)';
  const formSoft =
    chapter.form === 1
      ? 'var(--theme-f1-soft)'
      : chapter.form === 2
        ? 'var(--theme-f2-soft)'
        : 'var(--theme-f3-soft)';

  const topMnemonic = chapter.mnemonics[0];
  const topTrap = chapter.examTraps[0];
  const summarySpeech = [
    `Infografik ringkas Bab ${chapter.number}: ${chapter.title}.`,
    `Idea utama: ${chapter.bigIdea}.`,
    `Analogi mudah: ${chapter.analogyHook}.`,
    topMnemonic ? `Kod ingatan: ${topMnemonic.title}, ${topMnemonic.formula}, bermaksud ${topMnemonic.meaning}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      aria-label={`Infografik Ringkas Bab ${chapter.number}`}
      className="space-y-4 rounded-3xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-mint)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase"
            style={{
              backgroundColor: formSoft,
              color: formAccent,
            }}
          >
            <Brain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Infografik Nota Kilat (Tanpa Video Pun Boleh Faham)</span>
          </div>
          <h2 className="mt-2 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
            Peta Minda 30 Saat: Bab {chapter.number}
          </h2>
          <p className="mt-0.5 text-xs font-medium sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Ikut 3 langkah mudah di bawah untuk kuasai asas bab ini sebelum menonton video atau menjawab kuiz.
          </p>
        </div>
        <ReadAloudButton text={summarySpeech} label="Dengar Ringkasan" />
      </div>

      {/* Interactive 3-Step Visual Roadmap */}
      <div className="grid gap-3 md:grid-cols-3">
        {chapter.lessons.map((lesson, idx) => {
          const isRead = lessonsReadSet.has(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onJumpToLesson(lesson.id)}
              className="group relative flex flex-col items-start justify-between rounded-2xl border p-3.5 text-left transition-colors cursor-pointer"
              style={{
                backgroundColor: isRead ? 'var(--success-soft)' : 'var(--bg-surface)',
                borderColor: isRead ? 'var(--success)' : 'var(--border-subtle)',
              }}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className="tabular-nums inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold"
                  style={{
                    backgroundColor: isRead ? 'var(--success)' : formAccent,
                    color: 'var(--ink-on-accent)',
                  }}
                >
                  {idx + 1}
                </span>
                {isRead ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold" style={{ color: 'var(--success)' }}>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Siap</span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-bold transition-transform group-hover:translate-x-0.5"
                    style={{ color: formAccent }}
                  >
                    <span>Buka</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 text-sm font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                {lesson.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {lesson.analogy}
              </p>
            </button>
          );
        })}
      </div>

      {/* Bottom 2 Visual Memory Strips: Mnemonic Code + Exam Trap Compare */}
      {(topMnemonic || topTrap) && (
        <div className="grid gap-3 lg:grid-cols-2">
          {topMnemonic && (
            <div
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-gold)' }}>
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kod Ingatan Cepat: {topMnemonic.title}</span>
              </div>
              <div
                className="mt-2 inline-flex rounded-xl px-3 py-1.5 text-sm font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  color: 'var(--accent-gold)',
                }}
              >
                {topMnemonic.formula}
              </div>
              <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {topMnemonic.meaning}
              </p>
            </div>
          )}

          {topTrap && (
            <div
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--danger)' }}>
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Awas Perangkap UASA!</span>
              </div>
              <div className="mt-2 space-y-2 text-xs sm:text-sm">
                <div
                  className="flex items-start gap-2 rounded-xl px-3 py-2"
                  style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--ink-primary)' }}
                >
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                  <span>
                    <strong style={{ color: 'var(--danger)' }}>Elak: </strong>
                    {topTrap.trap}
                  </span>
                </div>
                <div
                  className="flex items-start gap-2 rounded-xl px-3 py-2"
                  style={{ backgroundColor: 'var(--success-soft)', color: 'var(--ink-primary)' }}
                >
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                  <span>
                    <strong style={{ color: 'var(--success)' }}>Betul: </strong>
                    {topTrap.fix}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
