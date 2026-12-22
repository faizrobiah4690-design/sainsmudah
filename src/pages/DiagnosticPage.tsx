import {
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allChapters, getChapterById } from '../data';
import { DIAGNOSTIC_QUESTIONS } from '../data/formulas';
import { buildRescuePlan, computeChapterMastery } from '../lib/mastery';

export function DiagnosticPage() {
  const { prefs, progress, saveDiagnosticResult } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const total = DIAGNOSTIC_QUESTIONS.length;
  const activeQuestion = DIAGNOSTIC_QUESTIONS[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    if (!activeQuestion) return;
    if (answers[activeQuestion.id] !== undefined) return;
    setAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: optIdx,
    }));
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      return;
    }

    const weakIds = DIAGNOSTIC_QUESTIONS.filter(
      (q) => answers[q.id] !== q.correctIndex,
    ).map((q) => q.chapterId);

    saveDiagnosticResult(weakIds);
    setFinished(true);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const summary = useMemo(() => {
    const correctCount = DIAGNOSTIC_QUESTIONS.filter(
      (q) => answers[q.id] === q.correctIndex,
    ).length;
    const wrongChapterIds = Array.from(
      new Set(
        DIAGNOSTIC_QUESTIONS.filter((q) => answers[q.id] !== q.correctIndex).map(
          (q) => q.chapterId,
        ),
      ),
    );

    const wrongQuestionIds = DIAGNOSTIC_QUESTIONS.filter(
      (q) => answers[q.id] !== q.correctIndex,
    ).map((q) => q.id);

    const rescue = buildRescuePlan(allChapters, wrongQuestionIds, progress.chapters);
    return {
      correctCount,
      wrongChapterIds,
      rescue,
    };
  }, [answers, progress.chapters]);

  if (finished) {
    const percent = Math.round((summary.correctCount / Math.max(1, total)) * 100);

    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Keputusan Diagnostik Pantas
              </div>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                Pelan Selamatkan Gred A Anda
              </h1>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Rekod diagnostik disimpan (+40 XP). Fokus pada bab keutamaan di bawah dahulu.
              </p>
            </div>

            <div
              className="rounded-2xl border px-5 py-3 text-center"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                borderColor: 'var(--accent-primary)',
              }}
            >
              <div className="tabular-nums text-3xl font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                {summary.correctCount} / {total}
              </div>
              <div className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                Ketepatan: {percent}%
              </div>
            </div>
          </div>

          {summary.wrongChapterIds.length > 0 && (
            <div className="mt-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold" style={{ color: 'var(--danger)' }}>
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Bab Yang Perlu Segera Diperkukuh</span>
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {summary.wrongChapterIds.map((chId) => {
                  const ch = getChapterById(chId);
                  return (
                    <Link
                      key={chId}
                      to={`/bab/${chId}`}
                      className="flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors"
                      style={{
                        backgroundColor: 'var(--danger-soft)',
                        borderColor: 'var(--danger)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--danger)' }}>
                          {ch ? `Tingkatan ${ch.form} · Bab ${ch.number}` : chId}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-bold">
                          {ch ? ch.title : 'Buka Bab Pemulihan'}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {summary.rescue.priorityChapters.length > 0 && (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Susunan Ulang Kaji Disyorkan
                </h2>
                <span className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                  Jurang ke Gred A (82%): {summary.rescue.targetGapToA}%
                </span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {summary.rescue.priorityChapters.map((ch) => {
                  const m = computeChapterMastery(progress.chapters[ch.id], ch);
                  return (
                    <Link
                      key={ch.id}
                      to={`/bab/${ch.id}`}
                      className="flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                          T{ch.form} · Bab {ch.number}
                        </div>
                        <div className="truncate text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                          {ch.title}
                        </div>
                      </div>
                      <span className="tabular-nums shrink-0 text-xs font-extrabold" style={{ color: 'var(--ink-secondary)' }}>
                        {m}%
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Ambil Semula Diagnostik</span>
            </button>

            <Link
              to="/kurikulum"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Terus ke Kurikulum</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!activeQuestion) return null;

  const pickedOption = answers[activeQuestion.id];
  const hasAnswered = pickedOption !== undefined;
  const isCorrect = pickedOption === activeQuestion.correctIndex;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Ujian Diagnostik 2 Minit</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
          Kesan Topik Lemah Anda Dengan Cepat
        </h1>
      </div>

      <div
        className="rounded-2xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex items-center justify-between text-xs font-bold">
          <span style={{ color: 'var(--accent-primary)' }}>
            Tingkatan {activeQuestion.form}
          </span>
          <span className="tabular-nums" style={{ color: 'var(--ink-muted)' }}>
            Soalan {currentIndex + 1} / {total}
          </span>
        </div>

        <div
          className="mt-2 h-2 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-muted)' }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>

        <h2 className="mt-5 text-lg font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
          {activeQuestion.prompt}
        </h2>
        {prefs.dlpMode && (
          <p className="mt-1 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
            {activeQuestion.promptEn}
          </p>
        )}

        <div className="mt-5 space-y-2.5">
          {activeQuestion.options.map((opt, idx) => {
            const isPicked = pickedOption === idx;
            const isRight = idx === activeQuestion.correctIndex;

            let bg = 'var(--bg-canvas)';
            let border = 'var(--border-subtle)';
            if (hasAnswered) {
              if (isRight) {
                bg = 'var(--success-soft)';
                border = 'var(--success)';
              } else if (isPicked && !isRight) {
                bg = 'var(--danger-soft)';
                border = 'var(--danger)';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className="flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors"
                style={{
                  backgroundColor: bg,
                  borderColor: border,
                  color: 'var(--ink-primary)',
                }}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div
            className="mt-5 rounded-xl border p-4 text-sm"
            style={{
              backgroundColor: isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
              borderColor: isCorrect ? 'var(--success)' : 'var(--danger)',
              color: 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center gap-2 font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} aria-hidden="true" />
                  <span>Tepat!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                  <span>Topik ini akan dimasukkan ke pelan ulang kaji anda.</span>
                </>
              )}
            </div>
            <p className="mt-2 leading-relaxed">{activeQuestion.explanation}</p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <span>{currentIndex < total - 1 ? 'Soalan Seterusnya' : 'Lihat Pelan Gred A'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
