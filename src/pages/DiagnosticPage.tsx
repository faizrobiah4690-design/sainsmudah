import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ReadAloudButton } from '../components/learning/ReadAloudButton';
import { useApp } from '../context/AppContext';
import { allChapters, getChapterById } from '../data';
import { DIAGNOSTIC_QUESTIONS } from '../data/formulas';
import { concreteFormOrFallback } from '../lib/adaptiveLearning';
import { balanceMcqQuestions, createSessionSeed } from '../lib/answerShuffle';
import { playGameFeel } from '../lib/gameFeel';
import { buildFormScopedRescuePlan, computeChapterMastery } from '../lib/mastery';
import { matchBuiltDiagnosticAnswer } from '../lib/rescueMission';
import type { FormLevel } from '../types/science';

const UNKNOWN_SENTINEL = -1;

export function DiagnosticPage() {
  const { prefs, progress, saveDiagnosticResult, setSelectedForm } = useApp();
  const [selectedForm, setLocalForm] = useState<FormLevel | 'all'>(() => concreteFormOrFallback(prefs.selectedForm));
  const [stage, setStage] = useState<'setup' | 'quiz' | 'result'>('setup');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [builtText, setBuiltText] = useState('');
  const [retryIds, setRetryIds] = useState<Record<string, boolean>>({});
  const [firstTryMissedIds, setFirstTryMissedIds] = useState<Record<string, boolean>>({});
  const [sessionSeed, setSessionSeed] = useState(() => createSessionSeed('diagnostic'));

  useEffect(() => {
    if (stage === 'setup') {
      setLocalForm(concreteFormOrFallback(prefs.selectedForm));
    }
  }, [prefs.selectedForm, stage]);

  const scopedQuestions = useMemo(() => {
    const scoped =
      selectedForm === 'all'
        ? DIAGNOSTIC_QUESTIONS
        : DIAGNOSTIC_QUESTIONS.filter((q) => q.form === selectedForm);
    return balanceMcqQuestions(scoped, `${sessionSeed}:${selectedForm}`);
  }, [selectedForm, sessionSeed]);

  const total = scopedQuestions.length;
  const activeQuestion = scopedQuestions[currentIndex];

  const handleChooseForm = (form: FormLevel | 'all') => {
    setLocalForm(form);
    setSelectedForm(form);
  };

  const handleStart = () => {
    setSessionSeed(createSessionSeed('diagnostic'));
    setCurrentIndex(0);
    setAnswers({});
    setBuiltText('');
    setRetryIds({});
    setFirstTryMissedIds({});
    setStage('quiz');
  };

  const handleSelectOption = (optIdx: number) => {
    if (!activeQuestion) return;
    if (answers[activeQuestion.id] !== undefined) return;
    const isRight = optIdx === activeQuestion.correctIndex;
    // First wrong attempt (not "belum tahu"): hint + second attempt before reveal.
    // Chapter still enters rescue plan because first-try evidence was missed.
    if (!isRight && optIdx !== UNKNOWN_SENTINEL && !retryIds[activeQuestion.id]) {
      playGameFeel('retry');
      setRetryIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
      setFirstTryMissedIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
      setBuiltText('');
      return;
    }
    playGameFeel(isRight ? 'correct' : 'retry');
    setAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: optIdx,
    }));
  };

  const handleSubmitBuilt = () => {
    if (!activeQuestion || !builtText.trim()) return;
    const matched = matchBuiltDiagnosticAnswer(activeQuestion.options, builtText);
    // Typed answer outside options is recorded as a misconception signal (-2),
    // not a guess. It still gets hint + second attempt first.
    handleSelectOption(matched >= 0 ? matched : -2);
  };

  const handleNext = () => {
    setBuiltText('');
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      return;
    }

    const missedIds = Array.from(
      new Set(
        scopedQuestions
          .filter((q) => answers[q.id] !== q.correctIndex || firstTryMissedIds[q.id])
          .map((q) => q.chapterId),
      ),
    );

    playGameFeel('complete');
    saveDiagnosticResult(missedIds);
    setStage('result');
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setStage('setup');
  };

  const summary = useMemo(() => {
    const correctCount = scopedQuestions.filter(
      (q) => answers[q.id] === q.correctIndex,
    ).length;
    const unknownCount = scopedQuestions.filter(
      (q) => answers[q.id] === UNKNOWN_SENTINEL,
    ).length;
    const missedChapterIds = Array.from(
      new Set(
        scopedQuestions
          .filter((q) => answers[q.id] !== q.correctIndex || firstTryMissedIds[q.id])
          .map((q) => q.chapterId),
      ),
    );

    const rescue = buildFormScopedRescuePlan(
      allChapters,
      selectedForm,
      missedChapterIds,
      progress.chapters,
    );

    return {
      correctCount,
      unknownCount,
      missedChapterIds,
      rescue,
    };
  }, [answers, firstTryMissedIds, progress.chapters, scopedQuestions, selectedForm]);

  if (stage === 'setup') {
    const formOptions: Array<{ value: FormLevel | 'all'; label: string; count: number }> = [
      {
        value: 1,
        label: 'Tingkatan 1',
        count: DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 1).length,
      },
      {
        value: 2,
        label: 'Tingkatan 2',
        count: DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 2).length,
      },
      {
        value: 3,
        label: 'Tingkatan 3',
        count: DIAGNOSTIC_QUESTIONS.filter((q) => q.form === 3).length,
      },
      {
        value: 'all',
        label: 'Semua (T1 - T3)',
        count: DIAGNOSTIC_QUESTIONS.length,
      },
    ];

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div
          className="space-y-5 rounded-3xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="space-y-2">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold uppercase"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
              }}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ujian Diagnostik Kendiri</span>
            </div>
            <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Kenal Pasti Bab Ulang Kaji Dengan Tenang
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Ujian Diagnostik Kendiri · Tanpa Had Masa · Ada pilihan &quot;Saya belum tahu&quot;.
              Tiada penalti dan tiada markah gagal. Bab yang belum pernah dipelajari akan diasingkan
              daripada bab yang perlu diulang kaji.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
              Pilih Tingkatan Soalan:
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {formOptions.map((opt) => {
                const active = selectedForm === opt.value;
                return (
                  <button
                    key={String(opt.value)}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleChooseForm(opt.value)}
                    className="flex min-h-[52px] items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span className="text-sm font-extrabold">{opt.label}</span>
                    <span
                      className="tabular-nums rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                        color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {opt.count} soalan
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-2xl border p-4 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <strong style={{ color: 'var(--ink-primary)' }}>Tip Ibu Bapa &amp; Pelajar: </strong>
            Jangan meneka jika tidak pasti. Klik &quot;Saya belum tahu&quot; supaya sistem dapat
            membina pelan ulang kaji yang paling tepat dan jujur untuk anda.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Link
              to="/info"
              className="text-xs font-bold underline"
              style={{ color: 'var(--accent-primary)' }}
            >
              Baca Panduan Ibu Bapa
            </Link>
            <button
              type="button"
              disabled={total === 0}
              onClick={handleStart}
              className="pill-cta min-h-[44px] px-6 py-3 text-sm disabled:opacity-50"
            >
              <span>Mula Diagnostik ({total} Soalan)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result') {
    const percent = Math.round((summary.correctCount / Math.max(1, total)) * 100);
    const scopeLabel =
      selectedForm === 'all' ? 'Semua Tingkatan (T1 - T3)' : `Tingkatan ${selectedForm}`;

    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div
          className="rounded-3xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Keputusan Diagnostik Kendiri · {scopeLabel}
              </div>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                Pelan Ulang Kaji Peribadi Anda
              </h1>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Rekod diagnostik disimpan (+40 XP). Bab yang belum dimulakan tidak dilabel lemah.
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
                Tepat: {percent}%
                {summary.unknownCount > 0 ? ` · Belum tahu: ${summary.unknownCount}` : ''}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-extrabold" style={{ color: 'var(--danger)' }}>
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>
                Bab Yang Perlu Diulang Kaji ({summary.rescue.priorityChapters.length})
              </span>
            </h2>
            {summary.rescue.priorityChapters.length === 0 ? (
              <div
                className="rounded-2xl border p-4 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--success-soft)',
                  borderColor: 'var(--success)',
                  color: 'var(--success)',
                }}
              >
                Hebat! Tiada bab yang dikenal pasti bermasalah daripada diagnostik ini. Teruskan meneroka bab belum dimulakan di bawah.
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {summary.rescue.priorityChapters.map((ch) => {
                  const m = computeChapterMastery(progress.chapters[ch.id], ch);
                  const explicitlyMissed = summary.missedChapterIds.includes(ch.id);
                  return (
                    <Link
                      key={ch.id}
                      to={`/bab/${ch.id}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border p-4 transition-colors"
                      style={{
                        backgroundColor: 'var(--danger-soft)',
                        borderColor: 'var(--danger)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--danger)' }}>
                          T{ch.form} · Bab {ch.number}
                          {explicitlyMissed ? ' · Perlu Ulang' : ''}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-bold">
                          {ch.title}
                        </div>
                      </div>
                      <span className="tabular-nums flex shrink-0 items-center gap-1 text-xs font-extrabold" style={{ color: 'var(--danger)' }}>
                        {m}%
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                <BookOpen className="h-4 w-4" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                <span>
                  Bab Belum Dimulakan ({summary.rescue.untouchedChapters.length})
                </span>
              </h2>
              <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Belum dicuba lagi (bukan lemah)
              </span>
            </div>

            {summary.rescue.untouchedChapters.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Semua bab dalam skop ini sudah pernah dimulakan.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {summary.rescue.untouchedChapters.slice(0, 6).map((ch) => (
                  <Link
                    key={ch.id}
                    to={`/bab/${ch.id}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                        T{ch.form} · Bab {ch.number} · Belum Dimulakan
                      </div>
                      <div className="truncate text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {ch.title}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold"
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
              className="pill-cta min-h-[44px] px-5 py-2.5 text-sm"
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
  const isUnknown = pickedOption === UNKNOWN_SENTINEL;
  const isCorrect = pickedOption === activeQuestion.correctIndex;
  const progressPercent = Math.round(((currentIndex + 1) / Math.max(1, total)) * 100);
  const missedChapter = getChapterById(activeQuestion.chapterId);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
          <Compass className="h-4 w-4" aria-hidden="true" />
          <span>Ujian Diagnostik Kendiri · Tanpa Had Masa</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
          Jawab Dengan Tenang Mengikut Tahap Anda
        </h1>
      </div>

      <div
        className="rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex items-center justify-between text-xs font-bold">
          <span style={{ color: 'var(--accent-primary)' }}>
            Tingkatan {activeQuestion.form}
            {missedChapter ? ` · Bab ${missedChapter.number}` : ''}
          </span>
          <span className="tabular-nums" style={{ color: 'var(--ink-muted)' }}>
            Soalan {currentIndex + 1} / {total}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Kemajuan diagnostik"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={currentIndex + 1}
          className="sains-progress-track mt-2 h-2.5 w-full rounded-full"
          style={{ backgroundColor: 'var(--bg-muted)' }}
        >
          <div
            className="sains-progress-fill h-full rounded-full"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            {activeQuestion.prompt}
          </h2>
          <ReadAloudButton text={activeQuestion.prompt} compact />
        </div>
        {prefs.dlpMode && (
          <p className="mt-1 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
            {activeQuestion.promptEn}
          </p>
        )}

        {!hasAnswered && retryIds[activeQuestion.id] && (
          <div aria-live="polite" className="mt-4 rounded-2xl border p-4 text-sm" style={{ backgroundColor: 'var(--accent-gold-soft)', borderColor: 'var(--accent-gold)', color: 'var(--ink-primary)' }}>
            <strong>Belum tepat. Cuba sekali lagi.</strong> Fikir semula konsep bab ini dan bina jawapan kamu sendiri. Jawapan belum didedah.
          </div>
        )}

        {!hasAnswered && (
          <div className="mt-5 rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}>
            <label htmlFor="diagnostic-built" className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Bina jawapan kamu dahulu
            </label>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>Taip jawapan dengan perkataan kamu. Pilihan di bawah hanya sokongan jika kamu tersekat.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                id="diagnostic-built"
                value={builtText}
                onChange={(e) => setBuiltText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSubmitBuilt(); }}
                placeholder="Contoh: fotosintesis"
                className="min-h-[52px] min-w-0 flex-1 rounded-2xl border px-4 text-base font-bold"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
              />
              <button type="button" onClick={handleSubmitBuilt} disabled={!builtText.trim()} className="pill-cta min-h-[52px] px-6 py-3 text-sm disabled:opacity-50">
                Semak Jawapan Saya
              </button>
            </div>
          </div>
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
                className={`sains-touch-option flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${hasAnswered && isRight ? 'sains-option-pop' : ''}`}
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

          {!hasAnswered && (
            <button
              type="button"
              onClick={() => handleSelectOption(UNKNOWN_SENTINEL)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-secondary)',
              }}
            >
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Saya belum tahu (Masukkan ke pelan ulang kaji)</span>
            </button>
          )}
        </div>

        {hasAnswered && (
          <div
            aria-live="polite"
            className="sains-feedback-rise mt-5 rounded-2xl border p-4 text-sm"
            style={{
              backgroundColor: isCorrect
                ? 'var(--success-soft)'
                : isUnknown
                  ? 'var(--accent-gold-soft)'
                  : 'var(--danger-soft)',
              borderColor: isCorrect
                ? 'var(--success)'
                : isUnknown
                  ? 'var(--accent-gold)'
                  : 'var(--danger)',
              color: 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center gap-2 font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} aria-hidden="true" />
                  <span>Tepat!</span>
                </>
              ) : isUnknown ? (
                <>
                  <HelpCircle className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                  <span>Tiada masalah. Bab ini dimasukkan ke pelan ulang kaji anda.</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                  <span>Belum tepat. Topik ini akan dimasukkan ke pelan ulang kaji anda.</span>
                </>
              )}
            </div>
            <p className="mt-2 leading-relaxed">{activeQuestion.explanation}</p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="pill-cta min-h-[44px] px-5 py-2 text-sm"
              >
                <span>{currentIndex < total - 1 ? 'Soalan Seterusnya' : 'Lihat Pelan Ulang Kaji'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
