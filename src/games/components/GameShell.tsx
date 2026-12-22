import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Grid2x2,
  Heart,
  HelpCircle,
  Maximize2,
  Minimize2,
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
  onSelectLevel?: (levelNumber: number) => void;
  levelProgress?: Record<string, { bestStars: number; completedDifficulties: GameDifficulty[] }>;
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
  onSelectLevel,
  levelProgress,
  activeGate,
  onAnswerGate,
  result,
  extraHud,
  controlsBar,
  children,
}: GameShellProps) {
  const shellRef = useRef<HTMLElement | null>(null);
  const [muted, setMuted] = useState<boolean>(() => isSoundMuted());
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showDiffPicker, setShowDiffPicker] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showStartOverlay, setShowStartOverlay] = useState(true);
  const [showLevelPicker, setShowLevelPicker] = useState(false);
  const hasAutoDismissedForSession = useRef(false);

  const diffConfig = DIFFICULTY_CONFIGS[difficulty];
  const resolvedMaxLives = maxLives ?? diffConfig.lives;
  const primaryChapterId = level.chapterIds[0] ?? 'f1-1';
  const reward = result ? getRewardPreview(result.difficulty, result.won) : null;
  const isOverlayOpen = showStartOverlay || showLevelPicker;

  useEffect(() => {
    setSelectedOption(null);
  }, [activeGate?.id]);

  useEffect(() => {
    if (!result) {
      setShowDiffPicker(false);
    }
  }, [result]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Show the quick start card only on fresh game entry, not on restart/next level.
  useEffect(() => {
    if (!hasAutoDismissedForSession.current) {
      setShowStartOverlay(true);
    }
  }, [game.id]);

  // Dismiss start overlay with Enter/Space for snappy arcade feel.
  useEffect(() => {
    if (!showStartOverlay || activeGate || result) return;
    const onKeyStart = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
        e.preventDefault();
        hasAutoDismissedForSession.current = true;
        setShowStartOverlay(false);
        setShowLevelPicker(false);
        if (paused) onTogglePause();
      }
    };
    window.addEventListener('keydown', onKeyStart);
    return () => window.removeEventListener('keydown', onKeyStart);
  }, [activeGate, onTogglePause, paused, result, showStartOverlay]);

  const handleToggleFullscreen = async () => {
    const el = shellRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Abaikan jika pelayar tidak menyokong mod skrin penuh
    }
  };

  const handleToggleMute = () => {
    const next = toggleSoundMuted();
    setMuted(next);
  };

  const handleStartPlay = () => {
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    if (paused) onTogglePause();
  };

  const handlePickLevel = (lvNum: number) => {
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    if (onSelectLevel) {
      onSelectLevel(lvNum);
    }
  };

  const handleRestartDirect = () => {
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    onRestart();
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
        if (!activeGate && !result && !isOverlayOpen) {
          e.preventDefault();
          onTogglePause();
        }
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        setMuted(toggleSoundMuted());
      } else if (e.code === 'KeyR') {
        if (!activeGate) {
          e.preventDefault();
          handleRestartDirect();
        }
      } else if (e.code === 'Escape' && showLevelPicker) {
        setShowLevelPicker(false);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGate, isOverlayOpen, onTogglePause, result, showLevelPicker]);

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
      ref={shellRef}
      aria-label={`${game.title} Tahap ${level.levelNumber}`}
      className="w-full min-w-0 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--game-panel-border)',
        borderRadius: isFullscreen ? '0px' : '1.25rem',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Sleek KiraCerdas-inspired Single-Row Arcade Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4"
        style={{
          backgroundColor: 'var(--game-panel)',
          borderBottom: '1px solid var(--game-panel-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onExit}
            aria-label="Keluar ke arked permainan"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Arked</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <h2
                className="truncate text-sm font-extrabold leading-tight sm:text-[15px]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {game.title}
              </h2>
              <span
                className="hidden shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-extrabold tabular-nums sm:inline-flex"
                style={{
                  backgroundColor: game.softVar,
                  color: game.accentVar,
                }}
              >
                T{level.form} · {level.levelNumber}/11
              </span>
            </div>
            <p className="truncate text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {level.title}
              {dlpMode ? ` | ${game.titleEn}` : ''}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Compact Difficulty Segmented Pill */}
          <div
            role="group"
            aria-label="Pilih tahap kesukaran"
            className="inline-flex items-center rounded-full p-0.5"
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
                  className="rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer"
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

          <div
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold tabular-nums"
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
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-extrabold tabular-nums"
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
              className="inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-extrabold tabular-nums"
              style={{
                backgroundColor: 'var(--theme-f3-soft)',
                color: 'var(--theme-f3)',
              }}
            >
              <Flame className="h-3 w-3" aria-hidden="true" />
              <span>x{combo}</span>
            </div>
          )}

          {onToggleRelaxMode && (
            <button
              type="button"
              onClick={onToggleRelaxMode}
              aria-pressed={relaxMode}
              title="Mod Santai: perlahankan kelajuan permainan kepada 0.75x"
              className="inline-flex min-h-[34px] items-center rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors cursor-pointer"
              style={{
                backgroundColor: relaxMode ? 'var(--theme-f2-soft)' : 'var(--bg-surface)',
                color: relaxMode ? 'var(--theme-f2)' : 'var(--ink-secondary)',
                border: `1px solid ${relaxMode ? 'var(--theme-f2)' : 'var(--border-subtle)'}`,
              }}
            >
              <span>{relaxMode ? 'Santai 0.75x' : '0.75x'}</span>
            </button>
          )}

          {extraHud}

          <div className="inline-flex items-center gap-1">
            {onSelectLevel && (
              <button
                type="button"
                onClick={() => {
                  setShowStartOverlay(false);
                  setShowLevelPicker((v) => !v);
                }}
                aria-label="Pilih tahap 1 hingga 11"
                title="Pilih Tahap (1-11)"
                className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: showLevelPicker ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  color: showLevelPicker ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              title={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: muted ? 'var(--ink-muted)' : 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onTogglePause}
              disabled={Boolean(activeGate || result || isOverlayOpen)}
              aria-label={paused ? 'Sambung permainan (P)' : 'Jeda permainan (P)'}
              title={paused ? 'Sambung (P)' : 'Jeda (P)'}
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full transition-colors cursor-pointer disabled:opacity-45"
              style={{
                backgroundColor: paused ? 'var(--accent-primary)' : 'var(--bg-surface)',
                color: paused ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestartDirect}
              aria-label="Mula semula tahap (R)"
              title="Mula semula (R)"
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => void handleToggleFullscreen()}
              aria-label={isFullscreen ? 'Keluar skrin penuh' : 'Skrin penuh'}
              title={isFullscreen ? 'Keluar Skrin Penuh' : 'Skrin Penuh'}
              className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Centered Bezel Stage */}
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden p-2 sm:p-3 ${
          isFullscreen ? 'min-h-[calc(100vh-120px)]' : ''
        }`}
        style={{ backgroundColor: 'var(--game-space)' }}
      >
        <div
          className="relative mx-auto w-full max-w-[900px] overflow-hidden rounded-2xl border-2"
          style={{
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {children}

          {/* KiraCerdas-Inspired Start / Quick Level Selector Overlay */}
          {(showStartOverlay || showLevelPicker) && !activeGate && !result && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Menu Mula ${game.title}`}
              className="absolute inset-0 z-30 flex items-center justify-center overflow-y-auto p-3 sm:p-5"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--game-space) 82%, transparent)',
              }}
            >
              <div
                className="w-full max-w-2xl rounded-2xl border-2 p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-primary)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <div
                  className="rounded-xl px-4 py-2.5 text-center"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--ink-on-accent)',
                  }}
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-90">
                    {game.genre} · {game.timingLabel}
                  </div>
                  <h3 className="text-lg font-extrabold leading-tight sm:text-xl">
                    {game.title}
                  </h3>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div
                    className="rounded-xl border p-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--bg-mint)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <strong style={{ color: 'var(--ink-primary)' }}>
                      Misi Tahap {level.levelNumber}:{' '}
                    </strong>
                    {level.scienceBrief}
                  </div>
                  <div
                    className="rounded-xl border p-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor: diffConfig.hintVisible
                        ? 'var(--theme-f2-soft)'
                        : 'var(--danger-soft)',
                      borderColor: 'var(--border-subtle)',
                      color: diffConfig.hintVisible ? 'var(--ink-secondary)' : 'var(--danger)',
                    }}
                  >
                    {diffConfig.hintVisible ? (
                      <>
                        <strong style={{ color: 'var(--theme-f2)' }}>Formula: </strong>
                        {level.formulaHint}
                      </>
                    ) : (
                      <strong>Mod Sukar: Petunjuk disembunyikan!</strong>
                    )}
                  </div>
                </div>

                {onSelectLevel && (
                  <div className="mt-3">
                    <div
                      className="mb-1.5 flex items-center justify-between text-[11px] font-extrabold uppercase"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <span>Pilih Tahap (1-11 · Semua Terbuka)</span>
                      <span>Mod: {diffConfig.label}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                      {game.levels.map((lv) => {
                        const isCur = lv.levelNumber === level.levelNumber;
                        const entry = levelProgress?.[`${game.id}:${lv.levelNumber}`];
                        const stars = entry?.bestStars ?? 0;
                        return (
                          <button
                            key={lv.levelNumber}
                            type="button"
                            onClick={() => handlePickLevel(lv.levelNumber)}
                            className="flex flex-col items-start rounded-xl border px-2 py-1.5 text-left transition-colors cursor-pointer"
                            style={{
                              backgroundColor: isCur
                                ? 'var(--accent-primary-soft)'
                                : 'var(--bg-canvas)',
                              borderColor: isCur ? 'var(--accent-primary)' : 'var(--border-subtle)',
                              borderWidth: isCur ? '2px' : '1px',
                            }}
                          >
                            <div className="flex w-full items-center justify-between text-[10px] font-extrabold">
                              <span
                                style={{
                                  color: isCur ? 'var(--accent-primary)' : 'var(--ink-primary)',
                                }}
                              >
                                T{lv.form}-{lv.levelNumber}
                              </span>
                              <span
                                className="inline-flex items-center gap-0.5 tabular-nums"
                                style={{ color: 'var(--accent-gold)' }}
                              >
                                {stars > 0 && (
                                  <>
                                    <Star
                                      className="h-2.5 w-2.5"
                                      style={{ fill: 'var(--accent-gold)' }}
                                      aria-hidden="true"
                                    />
                                    {stars}
                                  </>
                                )}
                              </span>
                            </div>
                            <span
                              className="mt-0.5 w-full truncate text-[10px] font-semibold"
                              style={{ color: 'var(--ink-secondary)' }}
                            >
                              {lv.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleStartPlay}
                    className="pill-cta min-h-[46px] px-7 py-2.5 text-sm font-extrabold cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>
                      {showLevelPicker
                        ? `Sambung Tahap ${level.levelNumber}`
                        : `MULA MAIN TAHAP ${level.levelNumber}!`}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Paused Overlay */}
          {paused && !activeGate && !result && !isOverlayOpen && (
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer"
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
                    onClick={handleRestartDirect}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer"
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
                          <span style={{ color: 'var(--success)' }}>Tepat! Bonus Skor &amp; Kombo!</span>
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
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors cursor-pointer"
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
                        className="rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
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

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {result.won && onNextLevel && (
                    <button
                      type="button"
                      onClick={() => {
                        hasAutoDismissedForSession.current = true;
                        onNextLevel();
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer"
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
                    onClick={handleRestartDirect}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer"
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition-colors cursor-pointer"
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: 'var(--accent-bot-soft)',
                      color: 'var(--accent-bot-ink)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ulang Kaji Bab</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact Single-Strip Controls & Mission Footer */}
      <div
        className="flex flex-col gap-2 px-3 py-2 sm:px-4"
        style={{
          backgroundColor: 'var(--game-panel)',
          borderTop: '1px solid var(--game-panel-border)',
        }}
      >
        {controlsBar && <div className="flex flex-wrap items-center justify-between gap-2">{controlsBar}</div>}

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            <span className="truncate">
              <strong style={{ color: 'var(--ink-primary)' }}>Misi:</strong>{' '}
              {level.scienceBrief}
            </span>
            {diffConfig.hintVisible ? (
              <span className="inline-flex items-center gap-1" style={{ color: 'var(--theme-f2)' }}>
                <HelpCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                <strong>{level.formulaHint}</strong>
              </span>
            ) : (
              <span style={{ color: 'var(--danger)' }}>Mod Sukar: Tanpa Petunjuk</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>{game.timingLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3 w-3" aria-hidden="true" />
              <span>1 Kanvas · DPR &lt;= 1.5x</span>
            </span>
            <span>
              <kbd className="rounded border px-1 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>P</kbd> Jeda ·{' '}
              <kbd className="rounded border px-1 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>M</kbd> Bunyi ·{' '}
              <kbd className="rounded border px-1 font-bold" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}>R</kbd> Ulang
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
