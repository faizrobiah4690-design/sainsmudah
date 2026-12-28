import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Coins,
  Gamepad2,
  Heart,
  RotateCcw,
  Swords,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SainsBotAvatar } from '../components/learning/SainsBotAvatar';
import { useApp } from '../context/AppContext';
import { allChapters } from '../data';
import { concreteFormOrFallback } from '../lib/adaptiveLearning';
import { balanceMcqQuestions, createSessionSeed } from '../lib/answerShuffle';
import { playGameFeel } from '../lib/gameFeel';
import type { FormLevel, QuizQuestion } from '../types/science';

type ChallengeMode = 'speed' | 'battle';
type BotDifficulty = {
  id: 'asas' | 'kepujian' | 'skora';
  label: string;
  accuracy: number;
  desc: string;
};

const BOT_TIERS: BotDifficulty[] = [
  { id: 'asas', label: 'Bot Asas (60%)', accuracy: 0.6, desc: 'Sesuai untuk pelajar yang baru membina keyakinan.' },
  { id: 'kepujian', label: 'Bot Kepujian (75%)', accuracy: 0.75, desc: 'Cabaran sederhana setaraf Gred B.' },
  { id: 'skora', label: 'Bot Skor A (85%)', accuracy: 0.85, desc: 'Lawan kelajuan & ketepatan gred A!' },
];

interface PoolQuestion {
  chapterId: string;
  chapterTitle: string;
  form: FormLevel;
  question: QuizQuestion;
}

function shufflePool(items: PoolQuestion[]): PoolQuestion[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function ChallengePage() {
  const { progress, prefs, recordChallengeResult, setSelectedForm } = useApp();
  const [formFilter, setFormFilter] = useState<FormLevel | 'all'>(() => concreteFormOrFallback(prefs.selectedForm));
  const [calmMode, setCalmMode] = useState(false);
  const [mode, setMode] = useState<ChallengeMode>('speed');
  const [botTier, setBotTier] = useState<BotDifficulty>(BOT_TIERS[0]);

  useEffect(() => {
    setFormFilter(concreteFormOrFallback(prefs.selectedForm));
  }, [prefs.selectedForm]);

  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup');
  const [deck, setDeck] = useState<PoolQuestion[]>([]);
  const [idx, setIdx] = useState(0);

  // Speed Run state
  const [timeLeft, setTimeLeft] = useState(60);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);

  // Shared & Battle state
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [botLastCorrect, setBotLastCorrect] = useState<boolean | null>(null);
  const [missedItems, setMissedItems] = useState<PoolQuestion[]>([]);
  const [resultSaved, setResultSaved] = useState(false);

  const mcqPool = useMemo<PoolQuestion[]>(() => {
    const items: PoolQuestion[] = [];
    for (const ch of allChapters) {
      if (formFilter !== 'all' && ch.form !== formFilter) continue;
      for (const q of ch.questions) {
        if (q.options && q.options.length >= 2 && typeof q.correctIndex === 'number') {
          items.push({
            chapterId: ch.id,
            chapterTitle: `T${ch.form} Bab ${ch.number}: ${ch.title}`,
            form: ch.form,
            question: q,
          });
        }
      }
    }
    return items;
  }, [formFilter]);

  const finishGame = (finalPlayerScore: number, finalBotScore: number, activeMode: ChallengeMode) => {
    playGameFeel('complete');
    setPhase('summary');
    if (!resultSaved) {
      const wonBattle = activeMode === 'battle' && finalPlayerScore > finalBotScore;
      recordChallengeResult(activeMode, finalPlayerScore, wonBattle);
      setResultSaved(true);
    }
  };

  useEffect(() => {
    if (phase !== 'playing' || mode !== 'speed' || calmMode) return;
    if (timeLeft <= 0) {
      finishGame(playerScore, botScore, 'speed');
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, timeLeft, calmMode]);

  const startChallenge = (chosenMode: ChallengeMode) => {
    const shuffled = shufflePool(mcqPool);
    const picked = chosenMode === 'battle' ? shuffled.slice(0, 10) : shuffled.slice(0, 30);
    const balancedQuestions = balanceMcqQuestions(
      picked.map((item) => item.question),
      createSessionSeed(`challenge-${chosenMode}`),
    );
    const selectedDeck = picked.map((item, index) => ({
      ...item,
      question: balancedQuestions[index],
    }));
    setMode(chosenMode);
    setDeck(selectedDeck);
    setIdx(0);
    setTimeLeft(60);
    setLives(3);
    setCombo(0);
    setPlayerScore(0);
    setBotScore(0);
    setAnsweredCount(0);
    setSelectedOption(null);
    setBotLastCorrect(null);
    setMissedItems([]);
    setResultSaved(false);
    setPhase('playing');
  };

  const currentItem = deck[idx];

  const handleSelectAnswer = (optionIndex: number) => {
    if (!currentItem || selectedOption !== null) return;
    const isCorrect = optionIndex === currentItem.question.correctIndex;
    setSelectedOption(optionIndex);
    setAnsweredCount((c) => c + 1);

    let nextPlayerScore = playerScore;
    let nextLives = lives;
    let nextBotScore = botScore;

    if (isCorrect) {
      playGameFeel(combo >= 2 ? 'combo' : 'correct', combo + 1);
      nextPlayerScore = playerScore + 1;
      setPlayerScore(nextPlayerScore);
      setCombo((c) => c + 1);
    } else {
      playGameFeel('retry');
      setCombo(0);
      setMissedItems((prev) => [...prev, currentItem]);
      if (mode === 'speed' && !calmMode) {
        nextLives = lives - 1;
        setLives(nextLives);
      }
    }

    if (mode === 'battle') {
      const botCorrect = Math.random() < botTier.accuracy;
      setBotLastCorrect(botCorrect);
      if (botCorrect) {
        nextBotScore = botScore + 1;
        setBotScore(nextBotScore);
      }
    }

    if (mode === 'speed' && !calmMode && nextLives <= 0) {
      window.setTimeout(() => {
        finishGame(nextPlayerScore, nextBotScore, 'speed');
      }, 650);
    }
  };

  const handleNextQuestion = () => {
    if (idx + 1 >= deck.length) {
      finishGame(playerScore, botScore, mode);
      return;
    }
    setIdx((i) => i + 1);
    setSelectedOption(null);
    setBotLastCorrect(null);
  };

  const battleTargetCount = mode === 'battle' ? deck.length || 10 : answeredCount;
  const playerWon = mode === 'battle' && playerScore > botScore;
  const isDraw = mode === 'battle' && playerScore === botScore;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
            Cabaran Pilihan (Latihan Sambil Bermain)
          </div>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            Arena Cabaran: Kuiz Kilat &amp; Lawan SainsBot
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Kelajuan menguji ketangkasan ingatan, bukan penguasaan mendalam sains. Pelajar digalakkan menguasai nota bab dahulu sebelum mencuba mod bermasa.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span
            className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Zap className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            Rekod Kilat: {progress.bestSpeedRunScore}
          </span>
          <span
            className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Trophy className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            Menang Bot: {progress.battlesWon}
          </span>
        </div>
      </div>

      {phase === 'setup' && (
        <div className="space-y-6">
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <Gamepad2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                  Arked 7 Permainan Sains (77 Level Terbuka)
                </h2>
                <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  Cuba Kembara Saintis, Alkimia Reaksi, Pelari Kuantum, Pengembara Orbit dan banyak lagi!
                </p>
              </div>
            </div>
            <Link to="/permainan" className="pill-cta shrink-0 px-4 py-2 text-xs">
              <span>Buka Arked</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div
            className="rounded-2xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Pilih Tingkatan Soalan:
              </span>
              <div className="flex flex-wrap gap-2">
                {(['all', 1, 2, 3] as const).map((level) => {
                  const active = formFilter === level;
                  return (
                    <button
                      key={String(level)}
                      type="button"
                      onClick={() => {
                        setFormFilter(level);
                        setSelectedForm(level);
                      }}
                      className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {level === 'all' ? 'Semua Tingkatan' : `Tingkatan ${level}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article
              className="flex flex-col justify-between rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Timer className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      borderColor: 'var(--accent-gold)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Timer className="h-3 w-3" aria-hidden="true" />
                    <span>Bermasa 60s · Mod Tenang Tersedia</span>
                  </span>
                </div>
                <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {calmMode ? 'Kuiz Latihan (Mod Tenang)' : 'Kuiz Kilat 60 Saat'}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {calmMode
                    ? 'Jawab soalan objektif tanpa had masa dan tanpa penalti nyawa supaya belajar kekal tenang.'
                    : 'Jawab seberapa banyak soalan objektif sebelum masa 60 saat tamat. Anda dibekalkan 3 nyawa untuk berlatih pantas.'}
                </p>
                <label
                  className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: calmMode ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                    borderColor: calmMode ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={calmMode}
                    onChange={(e) => setCalmMode(e.target.checked)}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>Mod Tenang (Tanpa Pemasa &amp; Tanpa Had Nyawa)</span>
                </label>
                <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {mcqPool.length} soalan tersedia dalam pilihan ini
                </div>
              </div>

              <button
                type="button"
                onClick={() => startChallenge('speed')}
                className="pill-cta mt-6 min-h-[44px] w-full px-5 py-3 text-sm"
              >
                <span>{calmMode ? 'Mula Mod Tenang' : 'Mula Kuiz Kilat'}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </article>

            <article
              className="flex flex-col justify-between rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: 'var(--accent-bot-soft)',
                      color: 'var(--accent-bot)',
                    }}
                  >
                    <Swords className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: 'var(--success-soft)',
                        borderColor: 'var(--success)',
                        color: 'var(--success)',
                      }}
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Tiada Pemasa · 10 Pusingan</span>
                    </span>
                    <SainsBotAvatar size={42} />
                  </div>
                </div>
                <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Lawan SainsBot (10 Pusingan)
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Berentap satu lawan satu menentang SainsBot. Kumpul skor lebih tinggi daripada bot untuk menang trofi dan bonus syiling!
                </p>

                <div className="space-y-1.5 pt-1">
                  {BOT_TIERS.map((tier) => {
                    const selected = botTier.id === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setBotTier(tier)}
                        className="flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors"
                        style={{
                          backgroundColor: selected ? 'var(--bg-mint)' : 'var(--bg-canvas)',
                          borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <span className="font-bold">{tier.label}</span>
                        <span style={{ color: 'var(--ink-muted)' }}>{tier.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => startChallenge('battle')}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-bot-deep)',
                  color: 'var(--footer-ink)',
                }}
              >
                <Bot className="h-4 w-4" aria-hidden="true" />
                <span>Cabaran Lawan SainsBot</span>
              </button>
            </article>
          </div>
        </div>
      )}

      {phase === 'playing' && currentItem && (
        <div className="space-y-5">
          {mode === 'speed' ? (
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-mint)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-4">
                {calmMode ? (
                  <span className="text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                    Mod Tenang · Soalan {idx + 1} / {deck.length}
                  </span>
                ) : (
                  <>
                    <span className="tabular-nums flex items-center gap-1.5 text-base font-extrabold" style={{ color: timeLeft <= 10 ? 'var(--danger)' : 'var(--ink-primary)' }}>
                      <Timer className="h-5 w-5" aria-hidden="true" />
                      {timeLeft}s
                    </span>
                    <span className="flex items-center gap-1" aria-label={`Baki nyawa: ${lives}`}>
                      {[1, 2, 3].map((heartNum) => (
                        <Heart
                          key={heartNum}
                          className="h-4 w-4"
                          style={{
                            color: heartNum <= lives ? 'var(--danger)' : 'var(--border-strong)',
                            fill: heartNum <= lives ? 'var(--danger)' : 'none',
                          }}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3 text-sm font-extrabold">
                {combo >= 2 && (
                  <span
                    className="tabular-nums rounded-full px-2.5 py-0.5 text-xs"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    Kombo x{combo}
                  </span>
                )}
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  Skor: {playerScore}
                </span>
              </div>
            </div>
          ) : (
            <div
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-mint)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
                <span style={{ color: 'var(--ink-muted)' }}>
                  Pusingan {idx + 1} / {battleTargetCount}
                </span>
                <span style={{ color: 'var(--accent-bot)' }}>{botTier.label}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span style={{ color: 'var(--ink-primary)' }}>{progress.studentName}</span>
                    <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                      {playerScore} mata
                    </span>
                  </div>
                  <div role="progressbar" aria-label="Mata pelajar" aria-valuemin={0} aria-valuemax={battleTargetCount} aria-valuenow={playerScore} className="sains-progress-track mt-1.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }}>
                    <div
                      className="sains-progress-fill h-full rounded-full"
                      style={{
                        width: `${(playerScore / battleTargetCount) * 100}%`,
                        backgroundColor: 'var(--accent-primary)',
                      }}
                    />
                  </div>
                </div>

                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span style={{ color: 'var(--ink-primary)' }}>SainsBot</span>
                    <span className="tabular-nums" style={{ color: 'var(--accent-bot)' }}>
                      {botScore} mata
                    </span>
                  </div>
                  <div role="progressbar" aria-label="Mata SainsBot" aria-valuemin={0} aria-valuemax={battleTargetCount} aria-valuenow={botScore} className="sains-progress-track mt-1.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }}>
                    <div
                      className="sains-progress-fill h-full rounded-full"
                      style={{
                        width: `${(botScore / battleTargetCount) * 100}%`,
                        backgroundColor: 'var(--accent-bot)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className="rounded-3xl border p-5 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div className="text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              {currentItem.chapterTitle}
            </div>
            <h2 className="mt-2 text-lg font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
              {currentItem.question.prompt}
            </h2>
            {prefs.dlpMode && currentItem.question.promptEn && (
              <p className="mt-1 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                {currentItem.question.promptEn}
              </p>
            )}

            <div className="mt-5 grid gap-2.5">
              {currentItem.question.options?.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrect = optIdx === currentItem.question.correctIndex;
                let bg = 'var(--bg-canvas)';
                let border = 'var(--border-subtle)';
                let text = 'var(--ink-primary)';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    bg = 'var(--success-soft)';
                    border = 'var(--success)';
                  } else if (isSelected) {
                    bg = 'var(--danger-soft)';
                    border = 'var(--danger)';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectAnswer(optIdx)}
                    className={`sains-touch-option flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${selectedOption !== null && isCorrect ? 'sains-option-pop' : ''}`}
                    style={{ backgroundColor: bg, borderColor: border, color: text }}
                  >
                    <span>
                      <strong className="mr-2">{String.fromCharCode(65 + optIdx)}.</strong>
                      {opt}
                    </span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="mt-5 space-y-3">
                <div
                  aria-live="polite"
                  className="sains-feedback-rise rounded-2xl border p-3.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--ink-primary)' }}>Penjelasan: </strong>
                  {currentItem.question.explanation}
                  {mode === 'battle' && botLastCorrect !== null && (
                    <div className="mt-1.5 font-bold" style={{ color: 'var(--accent-bot)' }}>
                      SainsBot menjawab {botLastCorrect ? 'betul (+1 mata)' : 'salah (+0 mata)'} pada pusingan ini.
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => finishGame(playerScore, botScore, mode)}
                    className="text-xs font-bold underline"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Tamatkan Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="pill-cta px-5 py-2.5 text-sm"
                  >
                    <span>{idx + 1 >= deck.length ? 'Lihat Keputusan' : 'Soalan Seterusnya'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div
          className="space-y-6 rounded-3xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                {mode === 'battle' ? 'Keputusan Lawan SainsBot' : 'Keputusan Kuiz Kilat 60 Saat'}
              </div>
              <h2 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {mode === 'battle'
                  ? playerWon
                    ? 'Tahniah! Anda Menewaskan SainsBot!'
                    : isDraw
                      ? 'Keputusan Seri! Hampir Menang.'
                      : 'SainsBot Menang Kali Ini, Cuba Lagi!'
                  : `Hebat! Anda Menjawab ${playerScore} Soalan Betul!`}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  color: 'var(--accent-gold)',
                }}
              >
                <Coins className="h-4 w-4" aria-hidden="true" />
                +{mode === 'battle' ? (playerWon ? 25 : 8) : Math.max(5, playerScore * 3)} Syiling
              </span>
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                +{mode === 'battle' ? (playerWon ? 40 : 15) : Math.max(10, playerScore * 5)} XP
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>Skor Anda</div>
              <div className="tabular-nums mt-1 text-2xl font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                {playerScore}
              </div>
            </div>
            <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                {mode === 'battle' ? 'Skor SainsBot' : 'Jumlah Dijawab'}
              </div>
              <div className="tabular-nums mt-1 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {mode === 'battle' ? botScore : answeredCount}
              </div>
            </div>
            <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>Ketepatan</div>
              <div className="tabular-nums mt-1 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {answeredCount > 0 ? Math.round((playerScore / answeredCount) * 100) : 0}%
              </div>
            </div>
          </div>

          {missedItems.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Soalan Perlu Ulang Kaji ({missedItems.length})
              </h3>
              <div className="space-y-2">
                {missedItems.map((m, i) => (
                  <div
                    key={`${m.question.id}-${i}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {m.question.prompt}
                      </div>
                      <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                        {m.question.explanation}
                      </div>
                    </div>
                    <Link
                      to={`/bab/${m.chapterId}`}
                      className="shrink-0 rounded-full px-3 py-1.5 font-bold"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      Ulang Kaji Bab
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => startChallenge(mode)}
              className="pill-cta px-5 py-2.5 text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Main Semula</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="rounded-full border px-5 py-2.5 text-sm font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              Tukar Mod Cabaran
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
