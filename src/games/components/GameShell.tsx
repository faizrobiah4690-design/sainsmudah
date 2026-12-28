import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  Crown,
  Flame,
  Heart,
  HelpCircle,
  Map,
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
  Zap,
} from 'lucide-react';
import {
  DIFFICULTY_CONFIGS,
  type GameDifficulty,
  type GameLevelSpec,
  type GameMetadata,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';
import { isSoundMuted, toggleSoundMuted, unlockAudio } from '../core/sound';
import { playGameFeel } from '../../lib/gameFeel';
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
  onOverlayChange?: (open: boolean) => void;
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
  onOverlayChange,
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
    onOverlayChange?.(isOverlayOpen);
  }, [isOverlayOpen, onOverlayChange]);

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

  // Show quick Mission Launch Card only on fresh game entry, not on restart/next level.
  useEffect(() => {
    if (!hasAutoDismissedForSession.current) {
      setShowStartOverlay(true);
    }
  }, [game.id]);

  // Dismiss start overlay with Enter/Space for snappy under-3s arcade entry.
  useEffect(() => {
    if (!showStartOverlay || activeGate || result) return;
    const onKeyStart = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
        e.preventDefault();
        unlockAudio();
        hasAutoDismissedForSession.current = true;
        setShowStartOverlay(false);
        setShowLevelPicker(false);
        if (paused) onTogglePause();
      }
    };
    window.addEventListener('keydown', onKeyStart);
    return () => window.removeEventListener('keydown', onKeyStart);
  }, [activeGate, onTogglePause, paused, result, showStartOverlay]);

  // Science Gate keyboard controls: 1-4 picks option, Enter/Space continues.
  useEffect(() => {
    if (!activeGate) return;
    const onGateKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (selectedOption === null) {
        const num = Number(e.key);
        if (num >= 1 && num <= 4 && num - 1 < activeGate.options.length) {
          e.preventDefault();
          playGameFeel(num - 1 === activeGate.correctIndex ? 'correct' : 'retry');
          setSelectedOption(num - 1);
        }
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        const isCorrect = selectedOption === activeGate.correctIndex;
        setSelectedOption(null);
        onAnswerGate(isCorrect);
      }
    };
    window.addEventListener('keydown', onGateKey);
    return () => window.removeEventListener('keydown', onGateKey);
  }, [activeGate, onAnswerGate, selectedOption]);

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
    unlockAudio();
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    if (paused) onTogglePause();
  };

  const handlePickLevel = (lvNum: number) => {
    unlockAudio();
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    if (onSelectLevel) {
      onSelectLevel(lvNum);
    }
  };

  const handleRestartDirect = () => {
    unlockAudio();
    hasAutoDismissedForSession.current = true;
    setShowStartOverlay(false);
    setShowLevelPicker(false);
    onRestart();
  };

  const handleTryHardMode = () => {
    hasAutoDismissedForSession.current = true;
    setShowDiffPicker(false);
    onChangeDifficulty('sukar');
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
    playGameFeel(index === activeGate.correctIndex ? 'correct' : 'retry');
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
      className="sains-safe-bottom w-full min-w-0 space-y-2.5"
      style={{
        backgroundColor: isFullscreen ? 'var(--game-bezel-bg, var(--game-space))' : 'transparent',
        padding: isFullscreen ? '0.75rem' : undefined,
      }}
    >
      {/* Floating Capsule Arcade HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* Left Navigation & Title Capsule */}
        <div
          className="arcade-capsule flex min-w-0 items-center gap-2 rounded-full border px-2 py-1.5 sm:pr-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <button
            type="button"
            onClick={onExit}
            aria-label="Keluar ke arked permainan"
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-mint)',
              color: 'var(--accent-primary)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Arked</span>
          </button>

          <div className="min-w-0 pr-1">
            <div className="flex min-w-0 items-center gap-1.5">
              <h2
                className="truncate text-xs font-extrabold leading-tight sm:text-sm"
                style={{ color: 'var(--ink-primary)' }}
              >
                {game.title}
              </h2>
              <span
                className="hidden shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums sm:inline-flex"
                style={{
                  backgroundColor: game.softVar,
                  color: 'var(--ink-primary)',
                }}
              >
                T{level.form} · L{level.levelNumber}
              </span>
            </div>
            <p className="truncate text-[10px] font-semibold sm:text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              {level.title}
              {dlpMode ? ` | ${game.titleEn}` : ''}
            </p>
          </div>
        </div>

        {/* Center Score / Lives / Combo / Difficulty Capsules */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Compact Difficulty Segmented Capsule */}
          <div
            role="group"
            aria-label="Pilih tahap kesukaran"
            className="arcade-capsule inline-flex items-center rounded-full border p-0.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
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

          {/* Crisp Tabular Score, Lives & Combo Capsule */}
          <div
            className="arcade-capsule inline-flex items-center gap-1 rounded-full border p-1"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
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
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold tabular-nums"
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
                className="inline-flex items-center gap-0.5 rounded-full px-2.5 py-1 text-xs font-extrabold tabular-nums"
                style={{
                  backgroundColor: 'var(--theme-f3-soft)',
                  color: 'var(--theme-f3)',
                }}
              >
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span>x{combo}</span>
              </div>
            )}
          </div>

          {onToggleRelaxMode && (
            <button
              type="button"
              onClick={onToggleRelaxMode}
              aria-pressed={relaxMode}
              title="Mod Santai: perlahankan kelajuan permainan kepada 0.75x"
              className="inline-flex min-h-[36px] items-center rounded-full border px-3 py-1 text-[11px] font-extrabold transition-colors cursor-pointer"
              style={{
                backgroundColor: relaxMode ? 'var(--theme-f2-soft)' : 'var(--bg-surface)',
                color: relaxMode ? 'var(--theme-f2)' : 'var(--ink-secondary)',
                borderColor: relaxMode ? 'var(--theme-f2)' : 'var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <span>{relaxMode ? 'Santai 0.75x' : '0.75x'}</span>
            </button>
          )}

          {extraHud}

          {/* Uncluttered Utility Icon Capsule */}
          <div
            className="arcade-capsule inline-flex items-center gap-1 rounded-full border p-1"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {onSelectLevel && (
              <button
                type="button"
                onClick={() => {
                  setShowStartOverlay(false);
                  setShowLevelPicker((v) => !v);
                }}
                aria-label="Peta tahap 1 hingga 11"
                title="Peta Tahap (1-11)"
                className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: showLevelPicker ? 'var(--accent-primary)' : 'transparent',
                  color: showLevelPicker ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                }}
              >
                <Map className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              title={muted ? 'Aktifkan bunyi (M)' : 'Senyapkan bunyi (M)'}
              className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                color: muted ? 'var(--ink-muted)' : 'var(--ink-primary)',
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
              className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full transition-colors cursor-pointer disabled:opacity-45"
              style={{
                backgroundColor: paused ? 'var(--accent-primary)' : 'transparent',
                color: paused ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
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
              className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => void handleToggleFullscreen()}
              aria-label={isFullscreen ? 'Keluar skrin penuh' : 'Skrin penuh'}
              title={isFullscreen ? 'Keluar Skrin Penuh' : 'Skrin Penuh'}
              className="flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full transition-colors cursor-pointer"
              style={{
                color: 'var(--ink-primary)',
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

      {/* Organic Curved Cinema Bezel Stage */}
      <div
        className={`arcade-stage-frame relative flex w-full items-center justify-center overflow-hidden rounded-[26px] border-2 p-2 sm:p-3 ${
          isFullscreen ? 'min-h-[calc(100vh-140px)]' : ''
        }`}
        style={{
          backgroundColor: 'var(--game-bezel-bg, var(--game-space))',
          borderColor: 'var(--game-bezel-rim, var(--border-strong))',
          boxShadow: 'var(--shadow-md)',
          touchAction: 'none',
          overscrollBehavior: 'none',
        }}
      >
        <div
          className="relative mx-auto w-full max-w-[900px] overflow-hidden rounded-[18px]"
          style={{
            boxShadow: '0 0 0 1px color-mix(in srgb, var(--game-bezel-rim, var(--border-strong)) 60%, transparent)',
            touchAction: 'none',
            overscrollBehavior: 'none',
          }}
        >
          {children}

          {/* Snappy Organic Mission Launch Card / Horizontal Node Picker */}
          {(showStartOverlay || showLevelPicker) && !activeGate && !result && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Menu Mula ${game.title}`}
              className="absolute inset-0 z-30 flex flex-col items-center overflow-y-auto p-3 sm:p-5"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--game-space) 82%, transparent)',
                touchAction: 'auto',
              }}
            >
              <div
                className="my-auto w-full max-w-xl rounded-[26px] border-2 p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-primary)',
                  boxShadow: 'var(--shadow-md)',
                  animation: 'arcade-pop 260ms cubic-bezier(0.2, 0.9, 0.25, 1.15)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                        style={{
                          backgroundColor: 'var(--accent-primary)',
                          color: 'var(--ink-on-accent)',
                        }}
                      >
                        T{level.form} · Tahap {level.levelNumber}/11
                      </span>
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {game.genre}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-tight sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                      {level.title}
                    </h3>
                    <p className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {level.topic}
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold"
                    style={{
                      backgroundColor: 'var(--bg-mint)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{diffConfig.label}</span>
                  </span>
                </div>

                <div
                  className="mt-3 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-mint)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--ink-primary)' }}>Misi: </strong>
                  {level.scienceBrief}
                  <div className="mt-1.5 pt-1.5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    {diffConfig.hintVisible ? (
                      <span style={{ color: 'var(--theme-f2)' }}>
                        <strong>Formula: </strong>
                        {level.formulaHint}
                      </span>
                    ) : (
                      <strong style={{ color: 'var(--danger)' }}>
                        Mod Sukar: Petunjuk disembunyikan!
                      </strong>
                    )}
                  </div>
                </div>

                {/* Compact Horizontal Scrollable 1..11 Circular Node Strip */}
                {onSelectLevel && (
                  <div className="mt-3.5">
                    <div
                      className="mb-1.5 flex items-center justify-between text-[11px] font-extrabold"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <span>Pilih Tahap (1 - 11 Terbuka)</span>
                      <span>{game.timingLabel}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 pb-1 pt-1">
                      {game.levels.map((lv) => {
                        const isCur = lv.levelNumber === level.levelNumber;
                        const entry = levelProgress?.[`${game.id}:${lv.levelNumber}`];
                        const stars = entry?.bestStars ?? 0;
                        const isBoss = lv.levelNumber === 11;
                        return (
                          <button
                            key={lv.levelNumber}
                            type="button"
                            onClick={() => handlePickLevel(lv.levelNumber)}
                            aria-label={`Tahap ${lv.levelNumber}: ${lv.title}, ${stars} bintang`}
                            aria-pressed={isCur}
                            className="flex h-10 w-10 sm:h-[42px] sm:w-[42px] shrink-0 flex-col items-center justify-center rounded-full border-2 transition-transform transition-colors cursor-pointer"
                            style={{
                              backgroundColor: isCur
                                ? 'var(--accent-primary)'
                                : isBoss
                                  ? 'var(--accent-gold-soft)'
                                  : stars > 0
                                    ? 'var(--success-soft)'
                                    : 'var(--bg-canvas)',
                              borderColor: isCur
                                ? 'var(--ink-primary)'
                                : isBoss
                                  ? 'var(--accent-gold)'
                                  : stars > 0
                                    ? 'var(--success)'
                                    : 'var(--border-subtle)',
                              color: isCur
                                ? 'var(--ink-on-accent)'
                                : isBoss
                                  ? 'var(--accent-gold)'
                                  : 'var(--ink-primary)',
                            }}
                          >
                            <span className="flex items-center gap-0.5 tabular-nums text-xs font-extrabold leading-none">
                              {isBoss && <Crown className="h-2.5 w-2.5" aria-hidden="true" />}
                              {lv.levelNumber}
                            </span>
                            <span className="mt-0.5 flex items-center gap-px" aria-hidden="true">
                              {[1, 2, 3].map((s) => (
                                <span
                                  key={s}
                                  className="h-1 w-1 rounded-full"
                                  style={{
                                    backgroundColor:
                                      s <= stars
                                        ? isCur
                                          ? 'var(--ink-on-accent)'
                                          : 'var(--accent-gold)'
                                        : isCur
                                          ? 'color-mix(in srgb, var(--ink-on-accent) 35%, transparent)'
                                          : 'var(--border-strong)',
                                  }}
                                />
                              ))}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={handleStartPlay}
                    className="pill-cta min-h-[48px] w-full max-w-xs px-7 py-2.5 text-sm font-extrabold cursor-pointer"
                    style={{
                      boxShadow: '0 4px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
                    }}
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>
                      {showLevelPicker
                        ? `Sambung Tahap ${level.levelNumber}`
                        : `MULA MISI TAHAP ${level.levelNumber}`}
                    </span>
                  </button>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Tekan{' '}
                    <kbd
                      className="rounded border px-1.5 py-0.5 font-extrabold"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
                    >
                      Space
                    </kbd>{' '}
                    atau{' '}
                    <kbd
                      className="rounded border px-1.5 py-0.5 font-extrabold"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
                    >
                      Enter
                    </kbd>{' '}
                    untuk mula pantas
                  </span>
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
                touchAction: 'auto',
              }}
            >
              <div
                className="max-w-xs rounded-[26px] border-2 p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-md)',
                  animation: 'arcade-pop 220ms cubic-bezier(0.2, 0.9, 0.25, 1.1)',
                }}
              >
                <h3
                  className="text-lg font-extrabold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Permainan Dijeda
                </h3>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Tekan Sambung atau kekunci P apabila bersedia.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={onTogglePause}
                    className="pill-cta min-h-[42px] px-5 py-2 text-xs font-extrabold cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Sambung</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartDirect}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--ink-primary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Ulang</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Inline Science Gate Quiz Modal */}
          {activeGate && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Pintu Kuiz Sains"
              className="absolute inset-0 z-30 flex flex-col items-center overflow-y-auto p-3 sm:p-5"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--game-space) 82%, transparent)',
                touchAction: 'auto',
              }}
            >
              <div
                className="my-auto w-full max-w-lg rounded-[26px] border-2 p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--accent-primary)',
                  boxShadow: 'var(--shadow-md)',
                  animation: 'arcade-pop 240ms cubic-bezier(0.2, 0.9, 0.25, 1.1)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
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
                      className="text-xs font-bold uppercase"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {activeGate.chapterId}
                    </span>
                  </div>
                </div>

                <h3
                  className="mt-3 text-sm font-extrabold leading-snug sm:text-base"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {activeGate.prompt}
                </h3>
                {dlpMode && activeGate.promptEn && (
                  <p className="mt-1 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                    {activeGate.promptEn}
                  </p>
                )}

                <div className="mt-3.5 grid gap-2">
                  {activeGate.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRight = idx === activeGate.correctIndex;
                    let bg = 'var(--bg-canvas)';
                    let borderColor = 'var(--border-strong)';
                    let textColor = 'var(--ink-primary)';
                    let badgeBg = 'var(--bg-mint)';
                    let badgeColor = 'var(--accent-primary)';

                    if (selectedOption !== null) {
                      if (isRight) {
                        bg = 'var(--success-soft)';
                        borderColor = 'var(--success)';
                        textColor = 'var(--success)';
                        badgeBg = 'var(--success)';
                        badgeColor = 'var(--ink-on-accent)';
                      } else if (isPicked && !isRight) {
                        bg = 'var(--danger-soft)';
                        borderColor = 'var(--danger)';
                        textColor = 'var(--danger)';
                        badgeBg = 'var(--danger)';
                        badgeColor = 'var(--ink-on-accent)';
                      }
                    }

                    return (
                      <button
                        key={`${activeGate.id}-opt-${idx}`}
                        type="button"
                        disabled={selectedOption !== null}
                        onClick={() => handleSelectOption(idx)}
                        className={`sains-touch-option flex items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition-transform transition-colors cursor-pointer disabled:cursor-default sm:text-sm ${selectedOption !== null && isRight ? 'sains-option-pop' : ''}`}
                        style={{
                          backgroundColor: bg,
                          borderColor,
                          color: textColor,
                          boxShadow:
                            selectedOption === null ? '0 3px 0 var(--border-subtle)' : 'none',
                        }}
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                          style={{
                            backgroundColor: badgeBg,
                            color: badgeColor,
                          }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="min-w-0 flex-1">{opt}</span>
                        <span
                          className="hidden shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold sm:inline-block"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedOption === null ? (
                  <p className="mt-2.5 text-center text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Papan kekunci: tekan 1 - {activeGate.options.length} untuk memilih jawapan
                  </p>
                ) : (
                  <div
                    aria-live="polite"
                    className="sains-feedback-rise mt-3.5 rounded-2xl p-3 text-xs leading-relaxed"
                    style={{
                      backgroundColor: isAnswerCorrect
                        ? 'var(--success-soft)'
                        : 'var(--danger-soft)',
                      border: `1.5px solid ${isAnswerCorrect ? 'var(--success)' : 'var(--danger)'}`,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <div className="flex items-center gap-1.5 font-extrabold">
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
                      className="pill-cta mt-2.5 px-5 py-2 text-xs font-extrabold cursor-pointer"
                    >
                      <span>Teruskan (Enter)</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Victory / Retry Modal */}
          {result && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={result.won ? 'Tahap Selesai' : 'Cuba Lagi'}
              className="absolute inset-0 z-40 flex flex-col items-center overflow-y-auto p-3 sm:p-5"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--game-space) 84%, transparent)',
                touchAction: 'auto',
              }}
            >
              <div
                className="my-auto relative w-full max-w-md overflow-hidden rounded-[28px] border-2 p-5 text-center"
                style={{
                  background: result.won
                    ? 'radial-gradient(circle at 50% 0%, var(--accent-gold-soft) 0%, transparent 55%), var(--bg-surface)'
                    : 'var(--bg-surface)',
                  borderColor: result.won ? 'var(--success)' : 'var(--accent-gold)',
                  boxShadow: 'var(--shadow-md)',
                  animation: 'arcade-pop 280ms cubic-bezier(0.2, 0.9, 0.25, 1.15)',
                }}
              >
                {/* Bouncy Star-Burst Entrance */}
                <div className="flex justify-center gap-2.5 py-1">
                  {[1, 2, 3].map((idx) => {
                    const filled = result.won && idx <= result.stars;
                    return (
                      <div
                        key={idx}
                        style={{
                          animation: filled
                            ? `star-burst 420ms cubic-bezier(0.2, 0.9, 0.25, 1.3) ${(idx - 1) * 90}ms both`
                            : undefined,
                        }}
                      >
                        <Star
                          className={idx === 2 ? 'h-11 w-11 -translate-y-1' : 'h-9 w-9'}
                          style={{
                            color: filled ? 'var(--accent-gold)' : 'var(--border-strong)',
                            fill: filled ? 'var(--game-gold)' : 'transparent',
                          }}
                          aria-hidden="true"
                        />
                      </div>
                    );
                  })}
                </div>

                <h3
                  className="mt-1 text-xl font-extrabold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {result.won ? 'Tahniah! Misi Berjaya!' : 'Hampir Berjaya! Cuba Lagi!'}
                </h3>
                <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {game.title} · Tahap {result.levelNumber}: {level.title}
                </p>

                {/* Tactile Reward Capsules */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold tabular-nums"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Trophy className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                    <span>Skor {result.score}</span>
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold tabular-nums"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>+{reward?.xp ?? 5} XP</span>
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold tabular-nums"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                    <span>+{reward?.coins ?? 2} Syiling</span>
                  </div>
                </div>

                {result.totalQuestions > 0 && (
                  <p className="mt-2 text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                    Kuiz Sains Tepat: {result.correctAnswers}/{result.totalQuestions}
                  </p>
                )}

                {/* Crisp Fakta Emas KSSM Callout */}
                <div
                  className="mt-3.5 rounded-2xl px-4 py-3 text-left text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 font-extrabold"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Fakta Emas KSSM</span>
                  </div>
                  <p className="mt-1 font-medium">{level.scienceTakeaway}</p>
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
                        className="rounded-full border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                        style={{
                          backgroundColor:
                            result.difficulty === d
                              ? 'var(--accent-primary)'
                              : 'var(--bg-muted)',
                          color:
                            result.difficulty === d
                              ? 'var(--ink-on-accent)'
                              : 'var(--ink-primary)',
                          borderColor: 'var(--border-subtle)',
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
                      className="pill-cta min-h-[42px] px-5 py-2 text-xs font-extrabold cursor-pointer"
                      style={{
                        boxShadow: '0 3px 0 var(--game-btn-depth, var(--accent-primary-hover))',
                      }}
                    >
                      <span>Tahap Seterusnya</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}

                  {result.won && result.difficulty !== 'sukar' && (
                    <button
                      type="button"
                      onClick={handleTryHardMode}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--theme-f3-soft)',
                        color: 'var(--theme-f3)',
                        borderColor: 'var(--theme-f3)',
                      }}
                    >
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cuba Mod Sukar</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleRestartDirect}
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      result.won ? 'border' : 'pill-cta'
                    }`}
                    style={
                      result.won
                        ? {
                            backgroundColor: 'var(--bg-muted)',
                            color: 'var(--ink-primary)',
                            borderColor: 'var(--border-subtle)',
                          }
                        : undefined
                    }
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Main Semula</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDiffPicker((v) => !v)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--ink-primary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span>Tukar Mod</span>
                  </button>

                  <Link
                    to={`/bab/${primaryChapterId}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: 'var(--accent-bot-soft)',
                      color: 'var(--accent-bot-ink)',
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

      {/* Compact Capsule Controls & Mission Footer */}
      <div
        className="flex flex-col gap-2 rounded-2xl border px-3.5 py-2.5 sm:rounded-full sm:px-5"
        style={{
          backgroundColor: 'var(--game-panel)',
          borderColor: 'var(--game-panel-border)',
        }}
      >
        {controlsBar && (
          <div className="flex flex-wrap items-center justify-between gap-2">{controlsBar}</div>
        )}

        <div
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-medium"
          style={{ color: 'var(--ink-muted)' }}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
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

          <div className="flex shrink-0 flex-wrap items-center gap-2">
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
