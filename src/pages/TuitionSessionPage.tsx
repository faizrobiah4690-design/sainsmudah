import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Coins,
  FlaskConical,
  Gamepad2,
  Heart,
  Lightbulb,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { InteractiveSlotsStudio } from '../components/learning/InteractiveSlotsStudio';
import { ReadAloudButton } from '../components/learning/ReadAloudButton';
import { ScaffoldedAnswerBuilder } from '../components/learning/ScaffoldedAnswerBuilder';
import { useApp } from '../context/AppContext';
import { allChapters, getChapterById } from '../data';
import { getRecommendedGamesForChapter } from '../games/data/gamesCatalog';
import { balanceMcqQuestions, createSessionSeed, seededRandom } from '../lib/answerShuffle';
import { playGameFeel } from '../lib/gameFeel';
import { computeChapterMastery, scoreStructuredAnswer } from '../lib/mastery';
import type { Chapter, ChapterDeepNotes, QuizQuestion } from '../types/science';

type TuitionBeat = 'faham' | 'cuba' | 'latih' | 'boss';

const BEATS: Array<{ id: TuitionBeat; label: string; step: number }> = [
  { id: 'faham', label: 'Faham', step: 1 },
  { id: 'cuba', label: 'Cuba', step: 2 },
  { id: 'latih', label: 'Latih', step: 3 },
  { id: 'boss', label: 'Boss', step: 4 },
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

function buildBossQuestions(chapter: Chapter): QuizQuestion[] {
  const mcqs = chapter.questions.filter(
    (q) => Array.isArray(q.options) && typeof q.correctIndex === 'number',
  );
  const structured = chapter.questions.filter(
    (q) =>
      !(Array.isArray(q.options) && typeof q.correctIndex === 'number') &&
      !(Array.isArray(q.matchingPairs) && q.matchingPairs.length > 0),
  );
  const pool = [...mcqs, ...structured];
  if (pool.length === 0) return chapter.questions.slice(0, 4);
  return pool.slice(0, 4);
}

export function TuitionSessionPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const {
    prefs,
    progress,
    openBot,
    markLessonRead,
    markLabCompleted,
    recordQuizAnswer,
    markBossCompleted,
    consumeHintToken,
  } = useApp();

  const chapter = chapterId ? getChapterById(chapterId) : undefined;
  const [beat, setBeat] = useState<TuitionBeat>('faham');
  const [cardIndex, setCardIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [deepNotes, setDeepNotes] = useState<ChapterDeepNotes | undefined>(undefined);

  // Beat 3 (Latih) per-question state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [pairMap, setPairMap] = useState<Record<string, string>>({});
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [structuredText, setStructuredText] = useState('');
  const [qSubmitted, setQSubmitted] = useState(false);
  const [qCorrect, setQCorrect] = useState<boolean | null>(null);

  // Beat 4 (Boss Quiz) state
  const [bossActive, setBossActive] = useState(false);
  const [bossRelaxMode, setBossRelaxMode] = useState(false);
  const [bossIdx, setBossIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [playerHearts, setPlayerHearts] = useState(3);
  const [timeLeft, setTimeLeft] = useState(90);
  const [bossCombo, setBossCombo] = useState(0);
  const [bossEliminated, setBossEliminated] = useState<number[]>([]);
  const [bossAnswerText, setBossAnswerText] = useState('');
  const [bossFeedback, setBossFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [bossOutcome, setBossOutcome] = useState<'won' | 'lost' | null>(null);
  const [bossEarnedStars, setBossEarnedStars] = useState(0);

  const recommendedGames = useMemo(
    () => (chapter ? getRecommendedGamesForChapter(chapter.id) : []),
    [chapter],
  );

  const nextChapter = useMemo(() => {
    if (!chapter) return undefined;
    const idx = allChapters.findIndex((c) => c.id === chapter.id);
    return idx >= 0 && idx < allChapters.length - 1 ? allChapters[idx + 1] : undefined;
  }, [chapter]);

  const [sessionSeed, setSessionSeed] = useState(() => createSessionSeed('tuition'));
  const sessionQuestions = useMemo(
    () => (chapter ? balanceMcqQuestions(chapter.questions, `${sessionSeed}:${chapter.id}:latih`) : []),
    [chapter, sessionSeed],
  );
  const bossQuestions = useMemo(
    () =>
      chapter
        ? balanceMcqQuestions(buildBossQuestions(chapter), `${sessionSeed}:${chapter.id}:boss`)
        : [],
    [chapter, sessionSeed],
  );

  useEffect(() => {
    setBeat('faham');
    setCardIndex(0);
    setQuestionIndex(0);
    setBossActive(false);
    setBossOutcome(null);
    setDeepNotes(undefined);
    if (!chapter) return undefined;
    let cancelled = false;
    void import('../data/deepNotes').then((mod) => {
      if (!cancelled) {
        setDeepNotes(mod.getDeepNotesByChapterId(chapter.id));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [chapter]);

  useEffect(() => {
    setSelectedOption(null);
    setWrongPicks([]);
    setPairMap({});
    setActiveLeft(null);
    setStructuredText('');
    setQSubmitted(false);
    setQCorrect(null);
  }, [questionIndex, beat]);

  useEffect(() => {
    if (!bossActive || bossOutcome || bossRelaxMode) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setBossOutcome('lost');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [bossActive, bossOutcome, bossRelaxMode]);

  const currentQuestion = sessionQuestions[questionIndex];
  const shuffledRights = useMemo(() => {
    if (!currentQuestion?.matchingPairs) return [];
    return deterministicShuffle(
      currentQuestion.matchingPairs.map((p) => p.right),
      `${sessionSeed}:${currentQuestion.id}:matching`,
    );
  }, [currentQuestion, sessionSeed]);

  if (!chapter) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Kelas tuisyen bab tidak dijumpai
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Pilih bab daripada Peta Laluan A untuk memulakan sesi tuisyen 4-langkah.
        </p>
        <Link to="/" className="pill-cta mt-5 min-h-[44px] px-5 py-2.5 text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Laluan A</span>
        </Link>
      </div>
    );
  }

  const chapterProgress = progress.chapters[chapter.id];
  const mastery = computeChapterMastery(chapterProgress, chapter);
  const labDone = Boolean(chapterProgress?.labCompleted);
  const bossDone = Boolean(chapterProgress?.bossCompleted);
  const totalUnderstandCards = 1 + chapter.lessons.length;

  const formColor =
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

  const handleUnderstandNext = () => {
    if (cardIndex > 0) {
      const lesson = chapter.lessons[cardIndex - 1];
      if (lesson) {
        markLessonRead(chapter.id, lesson.id);
      }
    }
    if (cardIndex + 1 < totalUnderstandCards) {
      setCardIndex(cardIndex + 1);
    } else {
      setBeat('cuba');
    }
  };

  const handleMcqPick = (optIdx: number) => {
    if (!currentQuestion || qSubmitted || wrongPicks.includes(optIdx)) return;
    setSelectedOption(optIdx);
    if (optIdx === currentQuestion.correctIndex) {
      playGameFeel('correct');
      setQCorrect(true);
      setQSubmitted(true);
      recordQuizAnswer(chapter.id, currentQuestion.id, true);
      return;
    }
    playGameFeel('retry');
    const nextWrong = [...wrongPicks, optIdx];
    setWrongPicks(nextWrong);
    if (nextWrong.length >= 2) {
      setQCorrect(false);
      setQSubmitted(true);
      recordQuizAnswer(chapter.id, currentQuestion.id, false);
    }
  };

  const handleMatchSubmit = () => {
    if (!currentQuestion?.matchingPairs) return;
    const allCorrect = currentQuestion.matchingPairs.every(
      (pair) => pairMap[pair.left] === pair.right,
    );
    playGameFeel(allCorrect ? 'correct' : 'retry');
    setQCorrect(allCorrect);
    setQSubmitted(true);
    recordQuizAnswer(chapter.id, currentQuestion.id, allCorrect);
  };

  const handleStructuredSubmit = () => {
    if (!currentQuestion) return;
    const evalRes = scoreStructuredAnswer(structuredText, currentQuestion.keywords ?? []);
    const pass = evalRes.scoreRatio >= 0.5;
    playGameFeel(pass ? 'correct' : 'retry');
    setQCorrect(pass);
    setQSubmitted(true);
    recordQuizAnswer(chapter.id, currentQuestion.id, pass);
  };

  const startBossQuiz = () => {
    setSessionSeed(createSessionSeed('tuition-boss'));
    playGameFeel('hint');
    setBossActive(true);
    setBossIdx(0);
    setBossHp(100);
    setPlayerHearts(3);
    setTimeLeft(90);
    setBossCombo(0);
    setBossEliminated([]);
    setBossAnswerText('');
    setBossFeedback(null);
    setBossOutcome(null);
    setBossEarnedStars(0);
  };

  const advanceBossTurn = (ok: boolean, nextHp: number, nextHearts: number, explanation: string) => {
    setBossFeedback({ ok, text: explanation });
    const nextCombo = ok ? bossCombo + 1 : 0;
    setBossCombo(nextCombo);
    setBossHp(nextHp);
    setPlayerHearts(nextHearts);

    window.setTimeout(() => {
      setBossFeedback(null);
      setBossEliminated([]);
      setBossAnswerText('');

      if (nextHp <= 0) {
        const stars = nextHearts >= 3 ? 3 : nextHearts === 2 ? 2 : 1;
        setBossEarnedStars(stars);
        setBossOutcome('won');
        markBossCompleted(chapter.id, stars);
        return;
      }
      if (nextHearts <= 0) {
        setBossOutcome('lost');
        return;
      }
      if (bossIdx + 1 >= bossQuestions.length) {
        if (nextHp <= 50) {
          const stars = nextHearts >= 2 ? 2 : 1;
          setBossEarnedStars(stars);
          setBossOutcome('won');
          markBossCompleted(chapter.id, stars);
        } else {
          setBossOutcome('lost');
        }
        return;
      }
      setBossIdx((prev) => prev + 1);
    }, 900);
  };

  const currentBossQ = bossQuestions[bossIdx];

  const handleBossMcqAnswer = (optIdx: number) => {
    if (!currentBossQ || bossFeedback || bossOutcome) return;
    const damage = Math.ceil(100 / Math.max(1, bossQuestions.length));
    const ok = optIdx === currentBossQ.correctIndex;
    playGameFeel(ok ? (bossCombo >= 1 ? 'combo' : 'correct') : 'retry', bossCombo + 1);
    const nextHp = ok ? Math.max(0, bossHp - damage) : bossHp;
    const nextHearts = ok ? playerHearts : Math.max(0, playerHearts - 1);
    recordQuizAnswer(chapter.id, currentBossQ.id, ok);
    advanceBossTurn(ok, nextHp, nextHearts, currentBossQ.explanation);
  };

  const handleBossStructuredAnswer = () => {
    if (!currentBossQ || bossFeedback || bossOutcome) return;
    const damage = Math.ceil(100 / Math.max(1, bossQuestions.length));
    const evalRes = scoreStructuredAnswer(bossAnswerText, currentBossQ.keywords ?? []);
    const ok = evalRes.scoreRatio >= 0.5;
    playGameFeel(ok ? 'correct' : 'retry');
    const nextHp = ok ? Math.max(0, bossHp - damage) : bossHp;
    const nextHearts = ok ? playerHearts : Math.max(0, playerHearts - 1);
    recordQuizAnswer(chapter.id, currentBossQ.id, ok);
    advanceBossTurn(ok, nextHp, nextHearts, currentBossQ.explanation);
  };

  const handleBossEliminateOption = () => {
    if (!currentBossQ?.options || typeof currentBossQ.correctIndex !== 'number') return;
    const candidates = currentBossQ.options
      .map((_, i) => i)
      .filter((i) => i !== currentBossQ.correctIndex && !bossEliminated.includes(i));
    if (candidates.length === 0) return;
    if (!consumeHintToken()) return;
    playGameFeel('hint');
    setBossEliminated((prev) => [...prev, candidates[0]]);
  };

  const activeTrap = chapter.examTraps[0];

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Laluan A</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/bab/${chapter.id}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Nota Rujukan</span>
          </Link>
          <button
            type="button"
            onClick={() => openBot(chapter.title)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--accent-bot-soft)',
              borderColor: 'var(--accent-bot)',
              color: 'var(--accent-bot)',
            }}
          >
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tanya Cikgu</span>
          </button>
        </div>
      </div>

      <header
        className="rounded-3xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                style={{ backgroundColor: formSoft, color: formColor }}
              >
                T{chapter.form} · Bab {chapter.number}
              </span>
              {bossDone && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  Boss Ditumpaskan
                </span>
              )}
            </div>
            <h1 className="mt-1.5 text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
              Kelas Tuisyen: {chapter.title}
            </h1>
          </div>

          <div
            className="rounded-2xl border px-3.5 py-2 text-center"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              Penguasaan
            </div>
            <div className="tabular-nums text-lg font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              {mastery}%
            </div>
          </div>
        </div>

        <nav aria-label="Langkah sesi tuisyen" className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
          {BEATS.map((item) => {
            const active = beat === item.id;
            const completed =
              (item.id === 'faham' && (chapterProgress?.lessonsRead.length ?? 0) > 0) ||
              (item.id === 'cuba' && labDone) ||
              (item.id === 'latih' && Object.keys(chapterProgress?.quizAnswers ?? {}).length > 0) ||
              (item.id === 'boss' && bossDone);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'step' : undefined}
                onClick={() => setBeat(item.id)}
                className="flex min-h-[44px] flex-col items-center justify-center rounded-2xl border px-2 py-2 text-center text-xs font-extrabold transition-colors sm:flex-row sm:gap-1.5"
                style={{
                  backgroundColor: active
                    ? 'var(--accent-primary)'
                    : completed
                      ? 'var(--success-soft)'
                      : 'var(--bg-canvas)',
                  borderColor: active
                    ? 'var(--accent-primary)'
                    : completed
                      ? 'var(--success)'
                      : 'var(--border-subtle)',
                  color: active
                    ? 'var(--ink-on-accent)'
                    : completed
                      ? 'var(--success)'
                      : 'var(--ink-secondary)',
                }}
              >
                <span className="tabular-nums">{item.step}.</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {beat === 'faham' && (
        <section
          className="space-y-4 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="tabular-nums rounded-full px-3 py-1 text-xs font-extrabold"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              Kad {cardIndex + 1} / {totalUnderstandCards}
            </span>
            <button
              type="button"
              onClick={() => setBeat('cuba')}
              className="text-xs font-bold underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              Langkau ke Langkah 2 (Cuba)
            </button>
          </div>

          {cardIndex === 0 ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                    Idea Utama 60 Saat
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {chapter.title}
                  </h2>
                  {prefs.dlpMode && (
                    <p className="text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {chapter.titleEn}
                    </p>
                  )}
                </div>
                <ReadAloudButton text={`${chapter.title}. ${chapter.bigIdea}`} compact />
              </div>

              <div
                className="rounded-2xl border-l-4 p-4 text-sm leading-relaxed font-semibold"
                style={{
                  backgroundColor: 'var(--bg-mint)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--ink-primary)',
                }}
              >
                {chapter.bigIdea}
              </div>

              <div
                className="rounded-2xl border-l-4 p-4 text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--ink-primary)',
                }}
              >
                <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-gold)' }}>
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>Analogi Cikgu Sains</span>
                </div>
                {chapter.analogyHook}
              </div>
            </div>
          ) : (
            (() => {
              const lesson = chapter.lessons[cardIndex - 1];
              if (!lesson) return null;
              return (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                        Konsep {cardIndex} daripada {chapter.lessons.length}
                      </span>
                      <h2 className="mt-1 text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
                        {lesson.title}
                      </h2>
                      {prefs.dlpMode && (
                        <p className="text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                          {lesson.titleEn}
                        </p>
                      )}
                    </div>
                    <ReadAloudButton
                      text={`${lesson.title}. ${lesson.analogy}. ${lesson.points.join('. ')}`}
                      compact
                    />
                  </div>

                  <div
                    className="rounded-2xl border p-4 text-sm leading-relaxed"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      borderColor: 'var(--accent-gold)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <strong>Bayangkan ini: </strong>
                    {lesson.analogy}
                  </div>

                  <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                    {lesson.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {lesson.keyTerms.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {lesson.keyTerms.slice(0, 4).map((term) => (
                        <span
                          key={term.bm}
                          className="rounded-xl border px-3 py-1.5 text-xs"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          <strong>{term.bm}</strong>
                          {prefs.dlpMode ? ` (${term.en})` : ''}: {term.meaning}
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    className="rounded-2xl border p-3.5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <strong>Tip Peperiksaan: </strong>
                    {lesson.examTip}
                  </div>
                </div>
              );
            })()
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => setCardIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={handleUnderstandNext}
              className="pill-cta min-h-[44px] px-5 py-2.5 text-xs sm:text-sm"
            >
              <span>
                {cardIndex + 1 < totalUnderstandCards
                  ? 'Faham! Teruskan'
                  : 'Faham! Masuk Langkah Cuba'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {beat === 'cuba' && (
        <div className="space-y-4">
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <FlaskConical className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <div>
                <h2 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Langkah 2: Cuba Secara Interaktif
                </h2>
                <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  Lengkapkan satu aktiviti atau makmal mini untuk kukuhkan ingatan sebelum kuiz.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBeat('latih')}
              className="pill-cta min-h-[42px] px-4 py-2 text-xs"
            >
              <span>Terus ke Latihan</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <InteractiveSlotsStudio
            chapter={chapter}
            deepNotes={deepNotes}
            labDone={labDone}
            dlpMode={prefs.dlpMode}
            onComplete={() => markLabCompleted(chapter.id)}
          />
        </div>
      )}

      {beat === 'latih' && currentQuestion && (
        <section
          className="space-y-4 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="tabular-nums rounded-full px-3 py-1 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                Soalan {questionIndex + 1} / {chapter.questions.length}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--ink-secondary)',
                }}
              >
                Bahagian {currentQuestion.uasaSection}
              </span>
            </div>
            <ReadAloudButton text={currentQuestion.prompt} compact />
          </div>

          <p className="text-base font-bold leading-relaxed sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
            {currentQuestion.prompt}
          </p>
          {prefs.dlpMode && currentQuestion.promptEn && (
            <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
              {currentQuestion.promptEn}
            </p>
          )}

          {Array.isArray(currentQuestion.options) &&
            typeof currentQuestion.correctIndex === 'number' && (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {currentQuestion.options.map((opt, i) => {
                  const isWrong = wrongPicks.includes(i);
                  const isAnswer = i === currentQuestion.correctIndex;
                  const isPicked = selectedOption === i;
                  let bg = 'var(--bg-canvas)';
                  let border = 'var(--border-subtle)';
                  if (qSubmitted) {
                    if (isAnswer) {
                      bg = 'var(--success-soft)';
                      border = 'var(--success)';
                    } else if (isWrong || isPicked) {
                      bg = 'var(--danger-soft)';
                      border = 'var(--danger)';
                    }
                  } else if (isWrong) {
                    bg = 'var(--danger-soft)';
                    border = 'var(--danger)';
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={qSubmitted || isWrong}
                      onClick={() => handleMcqPick(i)}
                      className={`sains-touch-option flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-sm font-semibold transition-colors ${qSubmitted && isAnswer ? 'sains-option-pop' : ''}`}
                      style={{ backgroundColor: bg, borderColor: border, color: 'var(--ink-primary)' }}
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="min-w-0 flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

          {!qSubmitted &&
            Array.isArray(currentQuestion.options) &&
            wrongPicks.length === 1 && (
              <div
                className="rounded-xl border p-3 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--ink-primary)',
                }}
              >
                <strong>Petunjuk Cikgu: </strong>
                {currentQuestion.hint}
              </div>
            )}

          {Array.isArray(currentQuestion.matchingPairs) &&
            currentQuestion.matchingPairs.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Klik satu item di sebelah kiri, kemudian klik padanannya di sebelah kanan.
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="space-y-2">
                    {currentQuestion.matchingPairs.map((pair) => (
                      <button
                        key={pair.left}
                        type="button"
                        disabled={qSubmitted}
                        onClick={() => setActiveLeft(pair.left)}
                        className="w-full rounded-xl border p-3 text-left text-xs font-bold transition-colors"
                        style={{
                          backgroundColor:
                            activeLeft === pair.left ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                          borderColor:
                            activeLeft === pair.left ? 'var(--accent-primary)' : 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <div>{pair.left}</div>
                        <div className="mt-0.5 font-normal" style={{ color: 'var(--ink-secondary)' }}>
                          {pairMap[pair.left] ? `Dipilih: ${pairMap[pair.left]}` : 'Belum dipadankan'}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {shuffledRights.map((rightText) => (
                      <button
                        key={rightText}
                        type="button"
                        disabled={qSubmitted || !activeLeft}
                        onClick={() => {
                          if (!activeLeft) return;
                          setPairMap((prev) => ({ ...prev, [activeLeft]: rightText }));
                          setActiveLeft(null);
                        }}
                        className="w-full rounded-xl border p-3 text-left text-xs font-semibold transition-colors disabled:opacity-60"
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
                {!qSubmitted && (
                  <button
                    type="button"
                    disabled={Object.keys(pairMap).length < currentQuestion.matchingPairs.length}
                    onClick={handleMatchSubmit}
                    className="pill-cta min-h-[42px] px-4 py-2 text-xs disabled:opacity-50"
                  >
                    Semak Padanan
                  </button>
                )}
              </div>
            )}

          {!(Array.isArray(currentQuestion.options) && typeof currentQuestion.correctIndex === 'number') &&
            !(Array.isArray(currentQuestion.matchingPairs) && currentQuestion.matchingPairs.length > 0) && (
              <ScaffoldedAnswerBuilder
                question={currentQuestion}
                value={structuredText}
                onChange={setStructuredText}
                disabled={qSubmitted}
                submitted={qSubmitted}
                defaultGuided
                hintTokens={progress.hintTokens ?? 0}
                onUseHintToken={consumeHintToken}
                onSubmit={handleStructuredSubmit}
              />
            )}

          {qSubmitted && (
            <div
              className="sains-feedback-rise space-y-2.5 rounded-2xl border p-4 text-sm"
              style={{
                backgroundColor: qCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
                borderColor: qCorrect ? 'var(--success)' : 'var(--danger)',
                color: 'var(--ink-primary)',
              }}
            >
              <div className="flex items-center gap-2 font-extrabold">
                {qCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} aria-hidden="true" />
                    <span>Mantap! Jawapan tepat.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                    <span>Tak mengapa, jom belajar daripada penerangan ini.</span>
                  </>
                )}
              </div>
              <p className="text-xs leading-relaxed">{currentQuestion.explanation}</p>
              {currentQuestion.modelAnswer && (
                <p className="rounded-xl p-2.5 text-xs" style={{ backgroundColor: 'var(--bg-surface)' }}>
                  <strong>Contoh Jawapan Penuh: </strong>
                  {currentQuestion.modelAnswer}
                </p>
              )}
              {!qCorrect && activeTrap && (
                <div
                  className="flex items-start gap-2 rounded-xl border p-2.5 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                  <span>
                    <strong>Perangkap Bab: </strong>
                    {activeTrap.trap} -&gt; <strong>Pembetulan:</strong> {activeTrap.fix}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              disabled={questionIndex === 0}
              onClick={() => setQuestionIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Soalan Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (questionIndex + 1 < chapter.questions.length) {
                  setQuestionIndex((prev) => prev + 1);
                } else {
                  setBeat('boss');
                }
              }}
              className="pill-cta min-h-[42px] px-5 py-2 text-xs sm:text-sm"
            >
              <span>
                {questionIndex + 1 < chapter.questions.length
                  ? 'Soalan Seterusnya'
                  : 'Sedia Lawan Boss!'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {beat === 'boss' && (
        <section
          className="space-y-5 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {!bossActive && !bossOutcome && (
            <div className="space-y-5">
              <div className="text-center">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Langkah 4: Peringkat Boss Bab</span>
                </span>
                <h2 className="mt-2.5 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Tumpaskan Boss untuk +15% Penguasaan &amp; Perisai!
                </h2>
                <p className="mx-auto mt-1 max-w-xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Pilih salah satu cabaran di bawah. Menang mana-mana satu akan membuka Perisai Boss
                  bab ini di Peta Laluan A.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div
                  className="flex flex-col justify-between rounded-2xl border p-5"
                  style={{
                    backgroundColor: 'var(--bg-mint)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <div>
                    <div
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--ink-on-accent)',
                      }}
                    >
                      <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      Boss Kuiz UASA Bermasa
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {bossQuestions.length} soalan pantas bab ini dengan bar nyawa Boss, 3 hati,
                      dan pilihan Mod Santai tanpa pemasa.
                    </p>

                    <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                      <input
                        type="checkbox"
                        checked={bossRelaxMode}
                        onChange={(e) => setBossRelaxMode(e.target.checked)}
                        className="h-4 w-4 accent-emerald-600"
                      />
                      <span>Aktifkan Mod Santai (tiada pemasa)</span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={startBossQuiz}
                    className="pill-cta mt-4 min-h-[44px] w-full px-4 py-2.5 text-sm"
                  >
                    <Swords className="h-4 w-4" aria-hidden="true" />
                    <span>Mula Boss Kuiz</span>
                  </button>
                </div>

                <div
                  className="flex flex-col justify-between rounded-2xl border p-5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div>
                    <div
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: 'var(--theme-f3-soft)',
                        color: 'var(--theme-f3)',
                      }}
                    >
                      <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      Boss Permainan Arked
                    </h3>
                    {recommendedGames.length > 0 ? (
                      <div className="mt-2 space-y-2">
                        {recommendedGames.slice(0, 2).map((rec) => (
                          <Link
                            key={`${rec.game.id}-${rec.level.levelNumber}`}
                            to={`/permainan/${rec.game.id}?level=${rec.level.levelNumber}`}
                            className="flex items-center justify-between gap-2 rounded-xl border p-3 text-xs font-bold transition-colors"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--ink-primary)',
                            }}
                          >
                            <span className="min-w-0 truncate">
                              {rec.game.title} (Tahap {rec.level.levelNumber})
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        Guna Boss Kuiz UASA untuk bab ini, atau teroka arked Sains di menu Teroka.
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Menang tahap permainan arked ini automatik memberi Perisai Boss &amp; +15%
                    penguasaan bab!
                  </p>
                </div>
              </div>
            </div>
          )}

          {bossActive && !bossOutcome && currentBossQ && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div
                  className="rounded-2xl border p-3 sm:col-span-2"
                  style={{
                    backgroundColor: 'var(--danger-soft)',
                    borderColor: 'var(--danger)',
                  }}
                >
                  <div className="flex items-center justify-between text-xs font-extrabold" style={{ color: 'var(--danger)' }}>
                    <span>Nyawa Boss Bab {chapter.number}</span>
                    <span className="tabular-nums">{bossHp}%</span>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <div
                      className="h-full rounded-full transition-transform"
                      style={{
                        width: `${bossHp}%`,
                        backgroundColor: 'var(--danger)',
                      }}
                    />
                  </div>
                </div>

                <div
                  className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-1" aria-label={`Nyawa pelajar ${playerHearts} daripada 3`}>
                    {[0, 1, 2].map((i) => (
                      <Heart
                        key={i}
                        className="h-4 w-4"
                        style={{
                          color: i < playerHearts ? 'var(--danger)' : 'var(--border-subtle)',
                          fill: i < playerHearts ? 'var(--danger)' : 'transparent',
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <div className="tabular-nums flex items-center gap-1 text-xs font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{bossRelaxMode ? 'Santai' : `${timeLeft}s`}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span style={{ color: 'var(--ink-secondary)' }}>
                  Serangan {bossIdx + 1} / {bossQuestions.length} · Kombo x{bossCombo}
                </span>
                {Array.isArray(currentBossQ.options) && (
                  <button
                    type="button"
                    disabled={(progress.hintTokens ?? 0) <= 0 || Boolean(bossFeedback)}
                    onClick={handleBossEliminateOption}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-extrabold disabled:opacity-50"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      borderColor: 'var(--accent-gold)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Coins className="h-3 w-3" aria-hidden="true" />
                    <span className="tabular-nums">
                      Buang 1 Pilihan (Token: {progress.hintTokens ?? 0})
                    </span>
                  </button>
                )}
              </div>

              <p className="text-base font-extrabold leading-relaxed sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
                {currentBossQ.prompt}
              </p>

              {Array.isArray(currentBossQ.options) && typeof currentBossQ.correctIndex === 'number' ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentBossQ.options.map((opt, idx) => {
                    const eliminated = bossEliminated.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={eliminated || Boolean(bossFeedback)}
                        onClick={() => handleBossMcqAnswer(idx)}
                        className="sains-touch-option flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-sm font-semibold transition-colors disabled:opacity-35"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-extrabold"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="min-w-0 flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <ScaffoldedAnswerBuilder
                  question={currentBossQ}
                  value={bossAnswerText}
                  onChange={setBossAnswerText}
                  disabled={Boolean(bossFeedback)}
                  submitted={Boolean(bossFeedback)}
                  defaultGuided
                  hintTokens={progress.hintTokens ?? 0}
                  onUseHintToken={consumeHintToken}
                  onSubmit={handleBossStructuredAnswer}
                />
              )}

              {bossFeedback && (
                <div
                  className="sains-feedback-rise rounded-2xl border p-3.5 text-xs font-bold"
                  style={{
                    backgroundColor: bossFeedback.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
                    borderColor: bossFeedback.ok ? 'var(--success)' : 'var(--danger)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {bossFeedback.ok ? 'Serangan Tepat! Boss cedera!' : 'Tersasar! Anda hilang 1 hati.'}{' '}
                  {bossFeedback.text}
                </div>
              )}
            </div>
          )}

          {bossOutcome && (
            <div className="space-y-4 py-4 text-center">
              <div
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl"
                style={{
                  backgroundColor:
                    bossOutcome === 'won' ? 'var(--accent-gold-soft)' : 'var(--danger-soft)',
                  color: bossOutcome === 'won' ? 'var(--accent-gold)' : 'var(--danger)',
                }}
              >
                {bossOutcome === 'won' ? (
                  <Trophy className="h-8 w-8" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-8 w-8" aria-hidden="true" />
                )}
              </div>

              <h3 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {bossOutcome === 'won'
                  ? 'Tahniah! Boss Bab Berjaya Ditumpaskan!'
                  : 'Hampir Berjaya! Cuba Sekali Lagi'}
              </h3>

              {bossOutcome === 'won' ? (
                <>
                  <div className="flex justify-center gap-1.5" aria-label={`${bossEarnedStars} bintang`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className="h-7 w-7"
                        style={{
                          color: n <= bossEarnedStars ? 'var(--accent-gold)' : 'var(--border-subtle)',
                          fill: n <= bossEarnedStars ? 'var(--accent-gold)' : 'transparent',
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    Perisai Boss dibuka, +15% bonus penguasaan bab, dan ganjaran XP + syiling
                    dimasukkan ke dompet anda!
                  </p>
                </>
              ) : (
                <p className="mx-auto max-w-md text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  Ulang kaji semula kad Faham atau aktifkan Mod Santai (tiada pemasa) untuk tewaskan
                  Boss dengan tenang.
                </p>
              )}

              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={startBossQuiz}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Main Boss Semula</span>
                </button>
                <Link to="/" className="pill-cta min-h-[44px] px-5 py-2 text-xs sm:text-sm">
                  <span>Kembali ke Peta Laluan A</span>
                </Link>
                {bossOutcome === 'won' && nextChapter && (
                  <Link
                    to={`/tuisyen/${nextChapter.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      borderColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <span>Bab Seterusnya</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
