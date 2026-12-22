import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Heart,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_CONFIGS,
  type GameDifficulty,
  type GameLevelSpec,
  type GameMetadata,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';
import { isSoundMuted, toggleSoundMuted } from '../core/sound';
import { ReadAloudButton } from '../../components/learning/ReadAloudButton';

export interface GameShellProps {
  game: GameMetadata;
  level: GameLevelSpec;
  difficulty: GameDifficulty;
  dlpMode?: boolean;
  relaxMode?: boolean;
  onToggleRelaxMode?: () => void;
  score: number;
  lives: number;
  maxLives?: number;
  combo?: number;
  paused: boolean;
  onTogglePause: () => void;
  onRestart: () => void;
  onExit: () => void;
  onChangeDifficulty: (d: GameDifficulty) => void;
  onNextLevel?: () => void;
  activeGate: ScienceGateQuestion | null;
  onAnswerGate: (correct: boolean) => void;
  result: GameRunResult | null;
  extraHud?: ReactNode;
  controlsBar?: ReactNode;
  children: ReactNode;
}

const DIFFICULTIES: GameDifficulty[] = ['mudah', 'sederhana', 'sukar'];

function getRewardPreview(difficulty: GameDifficulty, won: boolean): { xp: number; coins: number } {
  if (!won) return { xp: 5, coins: 2 };
  if (difficulty === 'sukar') return { xp: 55, coins: 30 };
  if (difficulty === 'sederhana') return { xp: 35, coins: 18 };
  return { xp: 20, coins: 10 };
}

export function GameShell({
  game,
  level,
  difficulty,
  dlpMode = false,
  relaxMode = false,
  onToggleRelaxMode,
  score,
  lives,
  maxLives,
  combo = 0,
  paused,
  onTogglePause,
  onRestart,
  onExit,
  onChangeDifficulty,
  onNextLevel,
  activeGate,
  onAnswerGate,
  result,
  extraHud,
  controlsBar,
  children,
}: GameShellProps) {
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showDiffPicker, setShowDiffPicker] = useState(false);

  const diffConfig = DIFFICULTY_CONFIGS[difficulty];
  const resolvedMaxLives = maxLives ?? diffConfig.lives;
  const primaryChapterId = level.chapterIds[0] ?? 'f1-1';
  const reward = result ? getRewardPreview(result.difficulty, result.won) : null;

  useEffect(() => {
    setSelectedOption(null);
  }, [activeGate?.id]);

  useEffect(() => {
    if (!result) {
      setShowDiffPicker(false);
    }
  }, [result]);

  const handleToggleMute = () => {
    const next = toggleSoundMuted();
    setMuted(next);
  };

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if (e.code === 'KeyP') {
        if (!activeGate && !result) {
          e.preventDefault();
          onTogglePause();
        }
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        setMuted(toggleSoundMuted());
      } else if (e.code === 'KeyR') {
        if (!activeGate) {
          e.preventDefault();
          onRestart();
        }
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [activeGate, onRestart, onTogglePause, result]);

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null || !activeGate) return;
    setSelectedOption(index);
  };

  const handleContinueGate = () => {
    if (!activeGate || selectedOption === null) return;
    const isCorrect = selectedOption === activeGate.correctIndex;
    setSelectedOption(null);
    onAnswerGate(isCorrect);
  };

  const isAnswerCorrect =
    activeGate !== null &&
    selectedOption !== null &&
    selectedOption === activeGate.correctIndex;

  return (
    <section
      aria-label={`${game.title} Tahap ${level.levelNumber}`}
      className="w-full min-w-0 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--game-panel-border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Top HUD Strip */}
      <div
        className="flex flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between"
        style={{
          backgroundColor: 'var(--game-panel)',
          borderBottom: '1px solid var(--game-panel-border)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            aria-label="Keluar ke pilih tahap"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Keluar</span>
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className="text-sm sm:text-base font-extrabold leading-tight truncate"
                style={{ color: 'var(--ink-primary)' }}
              >
                {game.title}
              </h2>
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold tabular-nums"
                style={{
                  backgroundColor: game.softVar,
                  color: game.accentVar,
                }}
              >
                Tahap {level.levelNumber}/11
              </span>
            </div>
            <p className="text-xs truncate" style={{ color: 'var(--ink-muted)' }}>
              {level.title}
              {dlpMode ? ` | ${game.titleEn}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Difficulty Pills */}
          <div
            role="group"
            aria-label="Pilih tahap kesukaran"
            className="inline-flex items-center rounded-lg p-0.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {DIFFICULTIES.map((diffKey) => {
              const active = difficulty === diffKey;
              return (
                <button
                  key={diffKey}
                  type="button"
                  onClick={() => onChangeDifficulty(diffKey)}
                  className="rounded-md px-2 py-1 text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {DIFFICULTY_CONFIGS[diffKey].label}
                </button>
              );
            })}
          </div>

          {/* Live Stats */}
          <div
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-extrabold tabular-nums"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
            }}
          >
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{score}</span>
          </div>

          <div
            aria-label={`Nyawa ${lives} daripada ${resolvedMaxLives}`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--danger-soft)',
              color: 'var(--danger)',
            }}
          >
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {Math.max(0, lives)}/{resolvedMaxLives}
            </span>
          </div>

          {combo > 1 && (
            <div
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-extrabold tabular-nums"
              style={{
                backgroundColor: 'var(--theme-f3-soft)',
                color: 'var(--theme-f3)',
              }}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>x{combo}</span>
            </div>
          )}

          {onToggleRelaxMode && (
            <button
              type="button"
              onClick={onToggleRelaxMode}
              aria-pressed={relaxMode}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: relaxMode ? 'var(--theme-f2-soft)' : 'var(--bg-surface)',
                color: relaxMode ? 'var(--theme-f2)' : 'var(--ink-secondary)',
                border: `1px solid ${relaxMode ? 'var(--theme-f2)' : 'var(--border-subtle)'}`,
              }}
            >
              <span>Mod Santai 0.75x</span>
            </button>
          )}

          {extraHud}

          {/* Control Buttons */}
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              title={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: muted ? 'var(--ink-muted)' : 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {muted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onTogglePause}
              disabled={Boolean(activeGate || result)}
              aria-label={paused ? 'Sambung permainan (P)' : 'Jeda permainan (P)'}
              title={paused ? 'Sambung (P)' : 'Jeda (P)'}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: paused ? 'var(--accent-primary)' : 'var(--bg-surface)',
                color: paused ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onRestart}
              aria-label="Mula semula tahap (R)"
              title="Mula semula (R)"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mission Brief & Formula Hint Strip */}
      <div
        className="flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs min-w-0">
          <div className="flex items-start gap-1.5 min-w-0">
            <Sparkles
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span style={{ color: 'var(--ink-secondary)' }}>
              <strong style={{ color: 'var(--ink-primary)' }}>Misi Sains:</strong>{' '}
              {level.scienceBrief}
            </span>
          </div>

          {diffConfig.hintVisible ? (
            <div className="flex items-start gap-1.5 min-w-0">
              <HelpCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--theme-f2)' }}
                aria-hidden="true"
              />
              <span style={{ color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--theme-f2)' }}>Petunjuk Formula:</strong>{' '}
                {level.formulaHint}
              </span>
            </div>
          ) : (
            <span
              className="inline-flex items-center rounded-full px-2 py-0.5 font-semibold"
              style={{
                backgroundColor: 'var(--danger-soft)',
                color: 'var(--danger)',
              }}
            >
              Mod Sukar: Petunjuk disembunyikan
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          <div
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Clock className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>{game.timingLabel}</span>
          </div>
          <div
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span>Latihan Sambil Bermain (Pilihan · Penguasaan Sebenar Di Bab &amp; UASA)</span>
          </div>
          <div
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Cpu className="h-3 w-3" aria-hidden="true" />
            <span>Jimat RAM: 1 Kanvas · DPR &lt;= 1.5x</span>
          </div>
        </div>
      </div>

      {/* Canvas Stage & Overlays */}
      <div
        className="relative w-full overflow-hidden"
        style={{ backgroundColor: 'var(--game-space)' }}
      >
        <div className="mx-auto w-full max-w-[960px]">{children}</div>

        {/* Paused Overlay */}
        {paused && !activeGate && !result && (
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 text-center"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 78%, transparent)',
            }}
          >
            <div
              className="max-w-xs rounded-2xl p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <h3
                className="text-lg font-extrabold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Permainan Dijeda
              </h3>
              <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                Tekan Sambung apabila bersedia untuk meneruskan misi KSSM ini.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={onTogglePause}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--ink-on-accent)',
                  }}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Sambung</span>
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Ulang</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Inline Science Gate Quiz Overlay */}
        {activeGate && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pintu Kuiz Sains"
            className="absolute inset-0 z-30 flex items-center justify-center overflow-y-auto p-3 sm:p-5"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--game-space) 82%, transparent)',
            }}
          >
            <div
              className="w-full max-w-lg rounded-2xl p-4 sm:p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '2px solid var(--accent-primary)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pintu Sains KSSM</span>
                </span>
                <div className="flex items-center gap-2">
                  <ReadAloudButton text={activeGate.prompt} compact />
                  <span
                    className="text-xs font-semibold uppercase"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {activeGate.chapterId}
                  </span>
                </div>
              </div>

              <h3
                className="mt-3 text-sm sm:text-base font-bold leading-snug"
                style={{ color: 'var(--ink-primary)' }}
              >
                {activeGate.prompt}
              </h3>
              {dlpMode && activeGate.promptEn && (
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {activeGate.promptEn}
                </p>
              )}

              <div className="mt-3 grid gap-2">
                {activeGate.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isRight = idx === activeGate.correctIndex;
                  let bg = 'var(--bg-elevated)';
                  let borderColor = 'var(--border-subtle)';
                  let textColor = 'var(--ink-primary)';

                  if (selectedOption !== null) {
                    if (isRight) {
                      bg = 'var(--success-soft)';
                      borderColor = 'var(--success)';
                      textColor = 'var(--success)';
                    } else if (isPicked && !isRight) {
                      bg = 'var(--danger-soft)';
                      borderColor = 'var(--danger)';
                      textColor = 'var(--danger)';
                    }
                  }

                  return (
                    <button
                      key={`${activeGate.id}-opt-${idx}`}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default"
                      style={{
                        backgroundColor: bg,
                        border: `1.5px solid ${borderColor}`,
                        color: textColor,
                      }}
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: textColor,
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="min-w-0 flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div
                  className="mt-3 rounded-xl p-3 text-xs leading-relaxed"
                  style={{
                    backgroundColor: isAnswerCorrect
                      ? 'var(--success-soft)'
                      : 'var(--danger-soft)',
                    border: `1px solid ${isAnswerCorrect ? 'var(--success)' : 'var(--danger)'}`,
                    color: 'var(--ink-primary)',
                  }}
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    {isAnswerCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-4 w-4"
                          style={{ color: 'var(--success)' }}
                          aria-hidden="true"
                        />
                        <span style={{ color: 'var(--success)' }}>Tepat! Bonus Skor & Kombo!</span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-4 w-4"
                          style={{ color: 'var(--danger)' }}
                          aria-hidden="true"
                        />
                        <span style={{ color: 'var(--danger)' }}>
                          Kurang tepat. Jom ingat fakta ini:
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1">{activeGate.explanation}</p>
                  <button
                    type="button"
                    onClick={handleContinueGate}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--ink-on-accent)',
                    }}
                  >
                    <span>Teruskan Permainan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* End-of-Level Modal */}
        {result && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={result.won ? 'Tahap Selesai' : 'Cuba Lagi'}
            className="absolute inset-0 z-40 flex items-center justify-center overflow-y-auto p-3 sm:p-5"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--game-space) 84%, transparent)',
            }}
          >
            <div
              className="w-full max-w-md rounded-2xl p-5 text-center"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: `2px solid ${result.won ? 'var(--success)' : 'var(--accent-gold)'}`,
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div className="flex justify-center gap-2">
                {[1, 2, 3].map((idx) => {
                  const filled = result.won && idx <= result.stars;
                  return (
                    <Star
                      key={idx}
                      className="h-8 w-8 transition-transform"
                      style={{
                        color: filled ? 'var(--accent-gold)' : 'var(--ink-muted)',
                        fill: filled ? 'var(--accent-gold)' : 'transparent',
                      }}
                      aria-hidden="true"
                    />
                  );
                })}
              </div>

              <h3
                className="mt-2 text-xl font-extrabold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {result.won ? 'Tahniah! Misi Berjaya!' : 'Cuba Lagi!'}
              </h3>
              <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                {game.title} | Tahap {result.levelNumber}: {level.title}
              </p>

              {/* Score & Reward Pills */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div
                  className="rounded-xl p-2"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Skor
                  </div>
                  <div
                    className="text-base font-extrabold tabular-nums"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {result.score}
                  </div>
                </div>
                <div
                  className="rounded-xl p-2"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    XP Diperoleh
                  </div>
                  <div
                    className="text-base font-extrabold tabular-nums"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    +{reward?.xp ?? 5}
                  </div>
                </div>
                <div
                  className="rounded-xl p-2"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-gold)' }}>
                    Syiling
                  </div>
                  <div
                    className="text-base font-extrabold tabular-nums"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    +{reward?.coins ?? 2}
                  </div>
                </div>
              </div>

              {result.totalQuestions > 0 && (
                <p className="mt-2 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  Kuiz Sains Tepat: {result.correctAnswers}/{result.totalQuestions}
                </p>
              )}

              {/* Fakta Sains Dikumpul */}
              <div
                className="mt-3 rounded-xl p-3 text-left text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <div
                  className="flex items-center gap-1.5 font-bold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fakta Sains Dikumpul</span>
                </div>
                <p className="mt-1">{level.scienceTakeaway}</p>
              </div>

              {/* Tukar Mod inline picker */}
              {showDiffPicker && (
                <div className="mt-3 flex justify-center gap-1.5">
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setShowDiffPicker(false);
                        onChangeDifficulty(d);
                      }}
                      className="rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                      style={{
                        backgroundColor:
                          result.difficulty === d
                            ? 'var(--accent-primary)'
                            : 'var(--bg-muted)',
                        color:
                          result.difficulty === d
                            ? 'var(--ink-on-accent)'
                            : 'var(--ink-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {DIFFICULTY_CONFIGS[d].label}
                    </button>
                  ))}
                </div>
              )}

              {/* Modal Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {result.won && onNextLevel && (
                  <button
                    type="button"
                    onClick={onNextLevel}
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--ink-on-accent)',
                    }}
                  >
                    <span>Level Seterusnya</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: result.won ? 'var(--bg-muted)' : 'var(--accent-primary)',
                    color: result.won ? 'var(--ink-primary)' : 'var(--ink-on-accent)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Main Semula</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowDiffPicker((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span>Tukar Mod</span>
                </button>

                <Link
                  to={`/bab/${primaryChapterId}`}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--accent-bot-soft)',
                    color: 'var(--accent-bot-ink)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ulang Kaji Bab Ini</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls Hint & Optional Touch Controls Footer */}
      <div
        className="flex flex-col gap-2 px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        style={{
          backgroundColor: 'var(--game-panel)',
          borderTop: '1px solid var(--game-panel-border)',
        }}
      >
        <div className="space-y-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
          <p>
            <strong style={{ color: 'var(--ink-secondary)' }}>Kawalan:</strong>{' '}
            {game.controlsHint}
          </p>
          <p className="text-[11px]">
            Pintasan: <kbd className="rounded border px-1 py-0.5 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>P</kbd> Jeda ·{' '}
            <kbd className="rounded border px-1 py-0.5 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>M</kbd> Bunyi ·{' '}
            <kbd className="rounded border px-1 py-0.5 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>R</kbd> Mula Semula
          </p>
        </div>
        {controlsBar && <div className="flex flex-wrap items-center gap-2">{controlsBar}</div>}
      </div>
    </section>
  );
}
