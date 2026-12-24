import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Target,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormLevel, MicroLessonStep } from '../../types/science';
import { ReadAloudButton } from './ReadAloudButton';

interface SubtopicInfographicCardProps {
  lesson: MicroLessonStep;
  stepNumber: number;
  form: FormLevel;
  dlpMode: boolean;
}

function splitLeadPoint(point: string): { lead: string | null; rest: string } {
  const colonIdx = point.indexOf(':');
  if (colonIdx > 2 && colonIdx <= 42) {
    return {
      lead: point.slice(0, colonIdx).trim(),
      rest: point.slice(colonIdx + 1).trim(),
    };
  }
  return { lead: null, rest: point };
}

export function SubtopicInfographicCard({
  lesson,
  stepNumber,
  form,
  dlpMode,
}: SubtopicInfographicCardProps) {
  const [understoodTerms, setUnderstoodTerms] = useState<Set<number>>(() => new Set());
  const [revealedCheck, setRevealedCheck] = useState(false);

  useEffect(() => {
    setUnderstoodTerms(new Set());
    setRevealedCheck(false);
  }, [lesson.id]);

  const formAccent =
    form === 1
      ? 'var(--theme-f1)'
      : form === 2
        ? 'var(--theme-f2)'
        : 'var(--theme-f3)';
  const formSoft =
    form === 1
      ? 'var(--theme-f1-soft)'
      : form === 2
        ? 'var(--theme-f2-soft)'
        : 'var(--theme-f3-soft)';

  const toggleTerm = (idx: number) => {
    setUnderstoodTerms((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const recallTerm = lesson.keyTerms[0];
  const fullReadText = `${lesson.title}. Bayangkan macam ini: ${lesson.analogy}. Poin penting: ${lesson.points.join('. ')}. Tip peperiksaan: ${lesson.examTip}`;

  return (
    <div className="space-y-4">
      {/* A. Visual Analogy Card + Read Aloud */}
      <div
        className="flex flex-col gap-3 rounded-2xl border-l-4 p-4 sm:flex-row sm:items-start sm:justify-between"
        style={{
          backgroundColor: 'var(--accent-gold-soft)',
          borderColor: 'var(--accent-gold)',
        }}
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-gold)' }}>
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bayangkan Macam Ini (Analogi Mudah)</span>
          </div>
          <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            {lesson.analogy}
          </p>
        </div>
        <div className="shrink-0">
          <ReadAloudButton text={fullReadText} label="Baca Langkah" compact />
        </div>
      </div>

      {/* B. Connected Visual Step Flow (Fahami Dalam 30 Saat) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: formAccent }}>
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Aliran Visual Langkah {stepNumber}: Fahami Dalam 30 Saat</span>
          </h4>
          <span className="tabular-nums text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
            {lesson.points.length} poin kunci
          </span>
        </div>

        <div className="space-y-2">
          {lesson.points.map((pt, ptIdx) => {
            const { lead, rest } = splitLeadPoint(pt);
            const isLast = ptIdx === lesson.points.length - 1;
            return (
              <div key={ptIdx} className="relative flex items-start gap-3">
                {/* Vertical connector line */}
                {!isLast && (
                  <span
                    className="pointer-events-none absolute top-7 bottom-[-12px] left-[13px] w-0.5"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                    aria-hidden="true"
                  />
                )}
                <span
                  className="tabular-nums relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: formAccent,
                    color: formAccent,
                  }}
                >
                  {ptIdx + 1}
                </span>
                <div
                  className="min-w-0 flex-1 rounded-2xl border px-3.5 py-2.5 text-sm leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {lead ? (
                    <>
                      <strong className="font-extrabold" style={{ color: formAccent }}>
                        {lead}:{' '}
                      </strong>
                      <span>{rest}</span>
                    </>
                  ) : (
                    <span>{rest}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* C. Interactive Term Flash Cards (BM <-> EN) */}
      {lesson.keyTerms.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-primary)' }}>
              Kad Istilah Penting (Ketik Bila Dah Faham)
            </h4>
            <span
              className="tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
              style={{
                backgroundColor:
                  understoodTerms.size === lesson.keyTerms.length
                    ? 'var(--success-soft)'
                    : formSoft,
                color:
                  understoodTerms.size === lesson.keyTerms.length
                    ? 'var(--success)'
                    : formAccent,
              }}
            >
              {understoodTerms.size}/{lesson.keyTerms.length} faham
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {lesson.keyTerms.map((term, tIdx) => {
              const checked = understoodTerms.has(tIdx);
              return (
                <button
                  key={`${lesson.id}-term-${tIdx}`}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleTerm(tIdx)}
                  className="flex flex-col items-start rounded-2xl border p-3 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: checked ? 'var(--success-soft)' : 'var(--bg-canvas)',
                    borderColor: checked ? 'var(--success)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <span className="text-sm font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                      {term.bm}
                    </span>
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: checked ? 'var(--success)' : 'var(--border-strong)' }}
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className="mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold italic"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: dlpMode ? 'var(--theme-f2)' : 'var(--ink-muted)',
                    }}
                  >
                    EN: {term.en}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {term.meaning}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* D. 1-Minute Recall Micro-Check */}
      {recallTerm && (
        <div
          className="rounded-2xl border p-3.5 sm:p-4"
          style={{
            backgroundColor: 'var(--accent-bot-soft)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-bot)' }}>
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Semakan Kilat 1-Minit (Uji Ingatan)</span>
            </div>
            <button
              type="button"
              onClick={() => setRevealedCheck((v) => !v)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--accent-bot)',
                color: 'var(--ink-on-accent)',
              }}
            >
              {revealedCheck ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sembunyi</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tunjuk Jawapan</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
            Dalam ayat sendiri, apakah maksud &ldquo;{recallTerm.bm}&rdquo; ({recallTerm.en})?
          </p>
          {revealedCheck && (
            <div
              className="mt-2 rounded-xl border px-3 py-2 text-xs leading-relaxed sm:text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--success)',
                color: 'var(--ink-primary)',
              }}
            >
              <strong style={{ color: 'var(--success)' }}>Jawapan Ringkas: </strong>
              {recallTerm.meaning}
            </div>
          )}
        </div>
      )}

      {/* E. Golden Exam Tip Box */}
      <div
        className="flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm"
        style={{
          backgroundColor: 'var(--accent-primary-soft)',
          borderColor: 'var(--accent-primary)',
          color: 'var(--ink-primary)',
        }}
      >
        <Target
          className="mt-0.5 h-4 w-4 shrink-0"
          style={{ color: 'var(--accent-primary)' }}
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <strong style={{ color: 'var(--accent-primary)' }}>Kata Kunci Emas UASA: </strong>
          {lesson.examTip}
        </p>
      </div>
    </div>
  );
}
