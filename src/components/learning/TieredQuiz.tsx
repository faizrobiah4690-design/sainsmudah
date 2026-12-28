import { CheckCircle2, Eye, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { quizNextStep, recommendedQuizTier } from '../../lib/adaptiveLearning';
import { balanceMcqQuestions, createSessionSeed, seededRandom } from '../../lib/answerShuffle';
import { playGameFeel } from '../../lib/gameFeel';
import { scoreStructuredAnswer } from '../../lib/mastery';
import type { QuizQuestion, QuizTier } from '../../types/science';
import { ReadAloudButton } from './ReadAloudButton';
import { ScaffoldedAnswerBuilder } from './ScaffoldedAnswerBuilder';

interface TieredQuizProps {
  questions: QuizQuestion[];
  quizAnswers: Record<string, { correct: boolean; attempts: number }>;
  dlpMode: boolean;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
}

const TIER_FILTERS: Array<{ value: 'all' | QuizTier; label: string }> = [
  { value: 'all', label: 'Semua Soalan' },
  { value: 1, label: 'Tahap 1: Asas (Bhg A)' },
  { value: 2, label: 'Tahap 2: KPS (Bhg B)' },
  { value: 3, label: 'Tahap 3: KBAT (Bhg C)' },
];

function deterministicShuffle(items: string[], seedStr: string): string[] {
  const arr = [...items];
  const random = seededRandom(seedStr);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function TieredQuiz({
  questions,
  quizAnswers,
  dlpMode,
  onRecordAnswer,
}: TieredQuizProps) {
  const [sessionSeed] = useState(() => createSessionSeed('tiered-quiz'));
  const sessionQuestions = useMemo(
    () => balanceMcqQuestions(questions, sessionSeed),
    [questions, sessionSeed],
  );
  const recommendedTier = recommendedQuizTier(questions, quizAnswers);
  const [tierFilter, setTierFilter] = useState<'all' | QuizTier>(() =>
    questions.some((question) => question.tier === recommendedTier) ? recommendedTier : 'all',
  );

  const filteredQuestions = useMemo(() => {
    if (tierFilter === 'all') return sessionQuestions;
    return sessionQuestions.filter((q) => q.tier === tierFilter);
  }, [sessionQuestions, tierFilter]);

  const correctCount = useMemo(
    () => questions.filter((q) => quizAnswers[q.id]?.correct).length,
    [questions, quizAnswers],
  );

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap gap-1.5">
          {TIER_FILTERS.map((f) => {
            const active = tierFilter === f.value;
            return (
              <button
                key={String(f.value)}
                type="button"
                onClick={() => setTierFilter(f.value)}
                className="min-h-[44px] rounded-lg border px-3 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <p className="max-w-md text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Mula pada Tahap {recommendedTier} berdasarkan bukti jawapan semasa. Kuasai asas dahulu,
          kemudian naik tahap apabila anda yakin.
        </p>
        <div className="tabular-nums text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
          Skor Bab: <span style={{ color: 'var(--success)' }}>{correctCount}</span> / {questions.length} betul
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div
          className="rounded-2xl border p-6 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          Tiada soalan dalam kategori ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((question, idx) => (
            <QuestionCard
              key={question.id}
              index={idx + 1}
              question={question}
              savedResult={quizAnswers[question.id]}
              dlpMode={dlpMode}
              sessionSeed={sessionSeed}
              onRecordAnswer={onRecordAnswer}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface QuestionCardProps {
  index: number;
  question: QuizQuestion;
  savedResult?: { correct: boolean; attempts: number };
  dlpMode: boolean;
  sessionSeed: string;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
}

function QuestionCard({
  index,
  question,
  savedResult,
  dlpMode,
  sessionSeed,
  onRecordAnswer,
}: QuestionCardProps) {
  const { progress, consumeHintToken } = useApp();
  const [showHint, setShowHint] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [mcqWrongPicks, setMcqWrongPicks] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [structuredText, setStructuredText] = useState('');
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [pairMap, setPairMap] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [nonMcqAttempts, setNonMcqAttempts] = useState(0);
  const [retryMessage, setRetryMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const shuffledRights = useMemo(() => {
    if (!question.matchingPairs) return [];
    return deterministicShuffle(
      question.matchingPairs.map((p) => p.right),
      `${sessionSeed}:${question.id}:matching`,
    );
  }, [question.matchingPairs, question.id, sessionSeed]);

  const structuredEval = useMemo(() => {
    if (!question.keywords || !submitted) return null;
    return scoreStructuredAnswer(structuredText, question.keywords);
  }, [question.keywords, structuredText, submitted]);

  const tierLabel =
    question.tier === 1
      ? 'Tahap 1: Asas'
      : question.tier === 2
        ? 'Tahap 2: KPS'
        : 'Tahap 3: KBAT';

  const handleMcqSubmit = (optIdx: number) => {
    if (submitted) return;
    if (mcqWrongPicks.includes(optIdx)) return;

    setSelectedOption(optIdx);
    const correct = optIdx === question.correctIndex;

    if (correct) {
      setIsCorrect(true);
      setRevealed(true);
      setSubmitted(true);
      playGameFeel('correct');
      onRecordAnswer(question.id, true);
      return;
    }

    playGameFeel('retry');
    const nextWrong = [...mcqWrongPicks, optIdx];
    setMcqWrongPicks(nextWrong);
    setShowHint(true);

    const maxWrongBeforeAutoReveal = Math.max(3, (question.options?.length ?? 4) - 1);
    if (nextWrong.length >= maxWrongBeforeAutoReveal) {
      setIsCorrect(false);
      setRevealed(true);
      setSubmitted(true);
      onRecordAnswer(question.id, false);
    }
  };

  const handleRevealMcqAnswer = () => {
    if (submitted) return;
    setIsCorrect(false);
    setRevealed(true);
    setSubmitted(true);
    onRecordAnswer(question.id, false);
  };

  const handleMatchRightClick = (rightText: string) => {
    if (submitted || !activeLeft) return;
    setPairMap((prev) => ({
      ...prev,
      [activeLeft]: rightText,
    }));
    setActiveLeft(null);
  };

  const handleMatchSubmit = () => {
    if (!question.matchingPairs || submitted) return;
    const allMatched = question.matchingPairs.every(
      (pair) => pairMap[pair.left] === pair.right,
    );
    if (!allMatched && nonMcqAttempts === 0) {
      playGameFeel('retry');
      setNonMcqAttempts(1);
      setShowHint(true);
      setRetryMessage('Padanan belum tepat. Baca petunjuk dan betulkan padanan untuk cubaan kedua.');
      return;
    }
    setRetryMessage('');
    playGameFeel(allMatched ? 'correct' : 'retry');
    setIsCorrect(allMatched);
    setSubmitted(true);
    onRecordAnswer(question.id, allMatched);
  };

  const handleStructuredSubmit = () => {
    if (submitted) return;
    const res = scoreStructuredAnswer(structuredText, question.keywords ?? []);
    const pass = res.scoreRatio >= 0.5;
    if (!pass && nonMcqAttempts === 0) {
      playGameFeel('retry');
      setNonMcqAttempts(1);
      setShowHint(true);
      setRetryMessage(
        'Jawapan belum cukup lengkap. Baca petunjuk, tambah kata kunci sains yang penting, dan cuba sekali lagi.',
      );
      return;
    }
    setRetryMessage('');
    playGameFeel(pass ? 'correct' : 'retry');
    setIsCorrect(pass);
    setSubmitted(true);
    onRecordAnswer(question.id, pass);
  };

  const handleReset = () => {
    setSelectedOption(null);
    setMcqWrongPicks([]);
    setRevealed(false);
    setStructuredText('');
    setActiveLeft(null);
    setPairMap({});
    setSubmitted(false);
    setIsCorrect(null);
    setNonMcqAttempts(0);
    setRetryMessage('');
    setShowHint(false);
  };

  const isMcq = Array.isArray(question.options) && typeof question.correctIndex === 'number';
  const isMatching =
    Array.isArray(question.matchingPairs) && question.matchingPairs.length > 0;
  const isStructured = !isMcq && !isMatching;

  return (
    <article
      className="rounded-2xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-md px-2.5 py-0.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            S{index} · Bahagian {question.uasaSection}
          </span>
          <span
            className="rounded-md px-2.5 py-0.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-secondary)',
            }}
          >
            {tierLabel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {savedResult?.correct && (
            <span
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--success-soft)',
                color: 'var(--success)',
              }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Dikuasai
            </span>
          )}
          <button
            type="button"
            onClick={() => {
                  if (!showHint) playGameFeel('hint');
                  setShowHint((v) => !v);
                }}
            className="flex min-h-[44px] items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: showHint ? 'var(--accent-gold-soft)' : 'var(--bg-surface)',
              borderColor: showHint ? 'var(--accent-gold)' : 'var(--border-subtle)',
              color: showHint ? 'var(--accent-gold)' : 'var(--ink-secondary)',
            }}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showHint ? 'Tutup Petunjuk' : 'Tunjuk Petunjuk'}</span>
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <p className="text-base font-semibold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
          {question.prompt}
        </p>
        <ReadAloudButton text={question.prompt} compact />
      </div>
      {dlpMode && question.promptEn && (
        <p className="mt-1 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
          {question.promptEn}
        </p>
      )}

      {showHint && (
        <div
          aria-live="polite"
          className="sains-feedback-rise mt-3 rounded-xl border p-3 text-sm"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            borderColor: 'var(--accent-gold)',
            color: 'var(--ink-primary)',
          }}
        >
          <strong>Petunjuk: </strong>
          {question.hint}
        </div>
      )}

      {isMcq && question.options && (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            {question.options.map((opt, optIdx) => {
              const isPicked = selectedOption === optIdx;
              const isWrongPicked = mcqWrongPicks.includes(optIdx);
              const isAnswer = optIdx === question.correctIndex;
              let bg = 'var(--bg-canvas)';
              let border = 'var(--border-subtle)';
              let ink = 'var(--ink-primary)';

              if (revealed || submitted) {
                if (isAnswer) {
                  bg = 'var(--success-soft)';
                  border = 'var(--success)';
                } else if (isWrongPicked || (isPicked && !isAnswer)) {
                  bg = 'var(--danger-soft)';
                  border = 'var(--danger)';
                }
              } else if (isWrongPicked) {
                bg = 'var(--danger-soft)';
                border = 'var(--danger)';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={submitted || isWrongPicked}
                  onClick={() => handleMcqSubmit(optIdx)}
                  className={`sains-touch-option flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${(revealed || submitted) && isAnswer ? 'sains-option-pop' : ''}`}
                  style={{ backgroundColor: bg, borderColor: border, color: ink }}
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="min-w-0 flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          {!submitted && mcqWrongPicks.length === 1 && (
            <div
              aria-live="polite"
              className="rounded-xl border p-3 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>Cubaan 1 belum tepat. Baca petunjuk di atas dan buat cubaan kedua anda!</span>
            </div>
          )}

          {!submitted && mcqWrongPicks.length >= 2 && (
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>Cubaan kedua masih belum tepat. Anda boleh cuba sekali lagi atau klik Tunjuk Jawapan.</span>
              <button
                type="button"
                onClick={handleRevealMcqAnswer}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tunjuk Jawapan</span>
              </button>
            </div>
          )}
        </div>
      )}

      {isMatching && question.matchingPairs && (
        <div className="mt-4 space-y-3">
          <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Cara jawab: Klik satu item di lajur kiri, kemudian klik padanannya di lajur kanan.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              {question.matchingPairs.map((pair) => {
                const chosen = pairMap[pair.left];
                const isSelected = activeLeft === pair.left;
                const pairCorrect = submitted && chosen === pair.right;
                const pairWrong = submitted && chosen !== pair.right;

                let border = isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)';
                let bg = isSelected ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)';
                if (pairCorrect) {
                  border = 'var(--success)';
                  bg = 'var(--success-soft)';
                } else if (pairWrong) {
                  border = 'var(--danger)';
                  bg = 'var(--danger-soft)';
                }

                return (
                  <button
                    key={pair.left}
                    type="button"
                    disabled={submitted}
                    onClick={() => setActiveLeft(pair.left)}
                    className="min-h-[52px] w-full rounded-xl border p-3 text-left text-sm transition-colors"
                    style={{ backgroundColor: bg, borderColor: border, color: 'var(--ink-primary)' }}
                  >
                    <div className="font-bold">{pair.left}</div>
                    <div className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {chosen ? `Dipilih: ${chosen}` : 'Belum dipadankan'}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              {shuffledRights.map((rightText) => (
                <button
                  key={rightText}
                  type="button"
                  disabled={submitted || !activeLeft}
                  onClick={() => handleMatchRightClick(rightText)}
                  className="min-h-[52px] w-full rounded-xl border p-3 text-left text-sm font-medium transition-colors disabled:opacity-70"
                  style={{
                    backgroundColor: activeLeft ? 'var(--bg-surface)' : 'var(--bg-muted)',
                    borderColor: activeLeft ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {rightText}
                </button>
              ))}
            </div>
          </div>

          {!submitted && (
            <button
              type="button"
              disabled={Object.keys(pairMap).length < question.matchingPairs.length}
              onClick={handleMatchSubmit}
              className="min-h-[48px] rounded-xl px-4 py-2 text-sm font-bold transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              Semak Padanan
            </button>
          )}
        </div>
      )}

      {isStructured && (
        <ScaffoldedAnswerBuilder
          question={question}
          value={structuredText}
          onChange={setStructuredText}
          disabled={submitted}
          submitted={submitted}
          defaultGuided
          hintTokens={progress.hintTokens ?? 0}
          onUseHintToken={consumeHintToken}
          onSubmit={handleStructuredSubmit}
        />
      )}

      {retryMessage && !submitted && (
        <div
          aria-live="polite"
          className="mt-4 rounded-xl border p-4 text-sm font-semibold"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            borderColor: 'var(--accent-gold)',
            color: 'var(--ink-primary)',
          }}
        >
          <p>{retryMessage}</p>
          <p className="mt-1">{quizNextStep(false, 1)}</p>
        </div>
      )}

      {submitted && (
        <div
          aria-live="polite"
          className="mt-4 rounded-xl border p-4 text-sm"
          style={{
            backgroundColor: isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
            borderColor: isCorrect ? 'var(--success)' : 'var(--danger)',
            color: 'var(--ink-primary)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-extrabold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} aria-hidden="true" />
                  <span>Tepat! (+20 XP jika kali pertama betul)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                  <span>Belum tepat. Baca penjelasan di bawah dan cuba lagi.</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="flex min-h-[44px] items-center gap-1 rounded-lg border px-3 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cuba Semula</span>
            </button>
          </div>

          {structuredEval && (
            <div className="mt-3 space-y-2 rounded-lg p-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div
                className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--ink-primary)',
                }}
              >
                Semakan Kata Kunci Automatik (Anggaran Latihan). Bandingkan dengan contoh jawapan
                penuh atau rujuk guru untuk markah rasmi UASA.
              </div>
              <div className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Padanan Kata Kunci: {Math.round(structuredEval.scoreRatio * 100)}% (
                {structuredEval.matched.length} / {structuredEval.matched.length + structuredEval.missed.length})
              </div>
              {structuredEval.matched.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {structuredEval.matched.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md px-2 py-0.5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--success-soft)',
                        color: 'var(--success)',
                      }}
                    >
                      Hit: {kw}
                    </span>
                  ))}
                </div>
              )}
              {structuredEval.missed.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {structuredEval.missed.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md px-2 py-0.5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-gold-soft)',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      Perlu ada: {kw}
                    </span>
                  ))}
                </div>
              )}
              {question.modelAnswer && (
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  <strong style={{ color: 'var(--ink-primary)' }}>Contoh Jawapan Penuh: </strong>
                  {question.modelAnswer}
                </p>
              )}
            </div>
          )}

          {isMatching && question.matchingPairs && !isCorrect && (
            <div className="mt-3 rounded-lg p-3 text-xs" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <strong>Padanan Betul:</strong>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                {question.matchingPairs.map((pair) => (
                  <li key={pair.left}>
                    {pair.left} = {pair.right}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-3 flex items-start gap-2 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span>{question.explanation}</span>
          </p>
          <p className="mt-3 font-semibold">
            {quizNextStep(Boolean(isCorrect), isCorrect ? 1 : 2)}
          </p>
        </div>
      )}
    </article>
  );
}
