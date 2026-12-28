import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Coins,
  Crown,
  Flame,
  Gamepad2,
  Gauge,
  Heart,
  HelpCircle,
  Play,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { concreteFormOrFallback, recommendedGameDifficulty } from '../lib/adaptiveLearning';
import { GAMES_CATALOG, getGameById } from '../games/data/gamesCatalog';
import { GameRenderer, preloadGame } from '../games/GameRegistry';
import {
  DIFFICULTY_CONFIGS,
  type FormLevel,
  type GameDifficulty,
  type GameId,
  type GameLevelSpec,
  type GameMetadata,
  type GameRunResult,
} from '../games/types';

const DIFFICULTIES: GameDifficulty[] = ['mudah', 'sederhana', 'sukar'];

interface RankTier {
  label: string;
  minStars: number;
  maxStars: number;
  accentVar: string;
}

const RANK_TIERS: RankTier[] = [
  { label: 'Perantis Makmal', minStars: 0, maxStars: 30, accentVar: 'var(--theme-f1)' },
  { label: 'Penjelajah Sains', minStars: 30, maxStars: 70, accentVar: 'var(--theme-f2)' },
  { label: 'Saintis Elit', minStars: 70, maxStars: 120, accentVar: 'var(--game-violet)' },
  { label: 'Jaguh KSSM', minStars: 120, maxStars: 180, accentVar: 'var(--theme-f3)' },
  { label: 'Profesor Kuantum', minStars: 180, maxStars: 231, accentVar: 'var(--accent-gold)' },
];

interface PhaseSpec {
  id: string;
  title: string;
  subtitle: string;
  minLevel: number;
  maxLevel: number;
  accentVar: string;
}

const TRAIL_PHASES: PhaseSpec[] = [
  {
    id: 'fasa-1',
    title: 'Fasa 1: Asas',
    subtitle: 'Tahap 1 - 3',
    minLevel: 1,
    maxLevel: 3,
    accentVar: 'var(--theme-f1)',
  },
  {
    id: 'fasa-2',
    title: 'Fasa 2: Taktikal',
    subtitle: 'Tahap 4 - 6',
    minLevel: 4,
    maxLevel: 6,
    accentVar: 'var(--theme-f2)',
  },
  {
    id: 'fasa-3',
    title: 'Fasa 3: Cabaran',
    subtitle: 'Tahap 7 - 9',
    minLevel: 7,
    maxLevel: 9,
    accentVar: 'var(--theme-f3)',
  },
  {
    id: 'fasa-4',
    title: 'Fasa 4: Arena Bos',
    subtitle: 'Tahap 10 - 11',
    minLevel: 10,
    maxLevel: 11,
    accentVar: 'var(--accent-gold)',
  },
];

function parseDifficulty(raw: string | null): GameDifficulty | null {
  if (raw === 'mudah' || raw === 'sederhana' || raw === 'sukar') return raw;
  return null;
}

function getFormColors(form: FormLevel): { color: string; soft: string } {
  if (form === 1) return { color: 'var(--theme-f1)', soft: 'var(--theme-f1-soft)' };
  if (form === 2) return { color: 'var(--theme-f2)', soft: 'var(--theme-f2-soft)' };
  return { color: 'var(--theme-f3)', soft: 'var(--theme-f3-soft)' };
}

function getRankInfo(stars: number): {
  tier: RankTier;
  nextTier: RankTier | null;
  progressPct: number;
  starsToNext: number;
} {
  let idx = 0;
  for (let i = 0; i < RANK_TIERS.length; i += 1) {
    if (stars >= RANK_TIERS[i].minStars) idx = i;
  }
  const tier = RANK_TIERS[idx];
  const nextTier = idx < RANK_TIERS.length - 1 ? RANK_TIERS[idx + 1] : null;
  const span = Math.max(1, tier.maxStars - tier.minStars);
  const progressPct = Math.max(0, Math.min(100, Math.round(((stars - tier.minStars) / span) * 100)));
  const starsToNext = nextTier ? Math.max(0, nextTier.minStars - stars) : 0;
  return { tier, nextTier, progressPct, starsToNext };
}

function computeGameStats(
  game: GameMetadata,
  gameProgress: Record<string, { bestStars: number; completedDifficulties: GameDifficulty[] }>,
): { cleared: number; stars: number } {
  let cleared = 0;
  let stars = 0;
  for (const level of game.levels) {
    const entry = gameProgress[`${game.id}:${level.levelNumber}`];
    if (!entry) continue;
    if (entry.bestStars > 0 || entry.completedDifficulties.length > 0) {
      cleared += 1;
    }
    stars += entry.bestStars;
  }
  return { cleared, stars };
}

function getDiffBadge(diff: GameDifficulty): string {
  if (diff === 'mudah') return 'M';
  if (diff === 'sederhana') return 'S';
  return 'K';
}

function getNodeOffsetX(indexInPhase: number, totalInPhase: number): number {
  if (totalInPhase === 1) return 50;
  if (totalInPhase === 2) return indexInPhase === 0 ? 32 : 68;
  const pattern = [24, 54, 76, 46, 26, 70];
  return pattern[indexInPhase % pattern.length];
}

function buildWindingPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function ProgressRing({
  value,
  max,
  size = 56,
  strokeWidth = 5,
  color = 'var(--accent-primary)',
  trackColor = 'var(--bg-muted)',
  label,
  sublabel,
}: {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label: string;
  sublabel?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const dashOffset = circumference * (1 - ratio);

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 320ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span
          className="tabular-nums font-extrabold"
          style={{
            color: 'var(--ink-primary)',
            fontSize: size >= 76 ? '1.125rem' : '0.75rem',
          }}
        >
          {label}
        </span>
        {sublabel && (
          <span
            className="mt-0.5 tabular-nums font-bold"
            style={{
              color: 'var(--ink-muted)',
              fontSize: size >= 76 ? '0.6875rem' : '0.5625rem',
            }}
          >
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

function GameMedallion({
  gameId,
  accentVar,
  softVar,
  size = 84,
}: {
  gameId: GameId;
  accentVar: string;
  softVar: string;
  size?: number;
}) {
  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, color-mix(in srgb, ${accentVar} 24%, var(--bg-surface)) 0%, ${softVar} 68%, color-mix(in srgb, ${accentVar} 14%, transparent) 100%)`,
      }}
    >
      <svg
        width={Math.round(size * 0.78)}
        height={Math.round(size * 0.78)}
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        {gameId === 'super-mario-sains' && (
          <g>
            {/* Floating cloud */}
            <path
              d="M16 25C16 21.5 18.8 19 22.2 19C23.4 16 26.5 14.5 29.6 15.8C32 16.8 33 19.2 33 21H35C37.5 21 39.5 22.8 39.5 25C39.5 27.2 37.5 29 35 29H20C17.8 29 16 27.2 16 25Z"
              fill="var(--bg-surface)"
              fillOpacity="0.9"
            />
            {/* Stepped platform peak */}
            <path
              d="M8 62L28 38L44 50L56 30L72 62Z"
              fill={accentVar}
              fillOpacity="0.88"
            />
            <path
              d="M28 38L34 45L26 48L22 45Z"
              fill="var(--bg-surface)"
              fillOpacity="0.5"
            />
            {/* Flagpole & waving pennant */}
            <line
              x1="56"
              y1="30"
              x2="56"
              y2="13"
              stroke="var(--ink-primary)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M56 14L70 19.5L56 25Z"
              fill="var(--game-gold)"
            />
            {/* Ground pill & golden coin */}
            <rect x="10" y="60" width="60" height="7" rx="3.5" fill="var(--game-emerald)" />
            <circle cx="22" cy="40" r="5" fill="var(--game-gold)" stroke="var(--bg-surface)" strokeWidth="1.8" />
            <circle cx="66" cy="14" r="2.2" fill="var(--game-gold)" />
          </g>
        )}

        {gameId === 'celestial-blaster' && (
          <g>
            {/* Swirl galaxy rings */}
            <ellipse
              cx="40"
              cy="42"
              rx="30"
              ry="12"
              transform="rotate(-24 40 42)"
              stroke={accentVar}
              strokeOpacity="0.4"
              strokeWidth="3"
              strokeDasharray="6 5"
            />
            <circle cx="19" cy="22" r="2.5" fill="var(--game-gold)" />
            <circle cx="64" cy="26" r="3" fill="var(--game-cyan)" />
            <circle cx="60" cy="58" r="2" fill="var(--game-gold)" />
            <path d="M23 58L24.5 54L26 58L30 59.5L26 61L24.5 65L23 61L19 59.5Z" fill={accentVar} />
            {/* Sleek Starfighter */}
            <path
              d="M40 13L53 45L45 49L40 42L35 49L27 45Z"
              fill={accentVar}
            />
            <path
              d="M40 13L46 37L40 42L34 37Z"
              fill="var(--bg-surface)"
              fillOpacity="0.35"
            />
            <ellipse cx="40" cy="31" rx="4.5" ry="6.5" fill="var(--game-cyan)" stroke="var(--bg-surface)" strokeWidth="1.8" />
            {/* Thruster glow */}
            <path d="M36 49L40 64L44 49Z" fill="var(--game-gold)" />
            <path d="M38 49L40 57L42 49Z" fill="var(--bg-surface)" />
          </g>
        )}

        {gameId === 'imun-kubu' && (
          <g>
            {/* Outer antibody halo dots */}
            <circle cx="18" cy="24" r="4.5" fill={accentVar} fillOpacity="0.45" />
            <circle cx="64" cy="26" r="3.5" fill="var(--game-cyan)" fillOpacity="0.7" />
            <circle cx="61" cy="57" r="4" fill={accentVar} fillOpacity="0.35" />
            <circle cx="19" cy="55" r="3" fill="var(--game-gold)" />
            {/* Shield */}
            <path
              d="M40 13L62 21V39C62 52.5 52.4 61.5 40 67C27.6 61.5 18 52.5 18 39V21L40 13Z"
              fill={accentVar}
            />
            <path
              d="M40 19L56 25V39C56 49 48.8 56 40 60.5C31.2 56 24 49 24 39V25L40 19Z"
              fill="var(--bg-surface)"
              fillOpacity="0.92"
            />
            {/* Medical immune cell cross & nucleus */}
            <rect x="35.5" y="28" width="9" height="22" rx="4.5" fill={accentVar} />
            <rect x="29" y="34.5" width="22" height="9" rx="4.5" fill={accentVar} />
            <circle cx="40" cy="39" r="3" fill="var(--bg-surface)" />
          </g>
        )}

        {gameId === 'prisma-lazer' && (
          <g>
            {/* Incoming beam */}
            <line x1="7" y1="45" x2="31" y2="38" stroke="var(--bg-surface)" strokeWidth="5" strokeLinecap="round" />
            <line x1="7" y1="45" x2="31" y2="38" stroke={accentVar} strokeWidth="2.5" strokeLinecap="round" />
            {/* Dispersed spectrum beams */}
            <line x1="48" y1="36" x2="72" y2="23" stroke="var(--game-crimson)" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="50" y1="41" x2="73" y2="36" stroke="var(--game-gold)" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="51" y1="46" x2="73" y2="49" stroke="var(--game-emerald)" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="50" y1="51" x2="70" y2="62" stroke="var(--game-violet)" strokeWidth="3.5" strokeLinecap="round" />
            {/* Prism triangle */}
            <path
              d="M40 15L60 56H20L40 15Z"
              fill="var(--bg-surface)"
              fillOpacity="0.72"
              stroke={accentVar}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M40 24L52 50H28L40 24Z"
              fill={accentVar}
              fillOpacity="0.22"
            />
            <circle cx="40" cy="38" r="3.5" fill={accentVar} />
          </g>
        )}

        {gameId === 'alkimia-reaksi' && (
          <g>
            {/* Rising bubbles */}
            <circle cx="35" cy="18" r="4" fill={accentVar} fillOpacity="0.75" />
            <circle cx="47" cy="13" r="3" fill="var(--game-emerald)" />
            <circle cx="44" cy="24" r="2.2" fill="var(--game-gold)" />
            {/* Flask glass */}
            <path
              d="M32 28H48V37L61 58C63.2 61.5 60.7 66 56.6 66H23.4C19.3 66 16.8 61.5 19 58L32 37V28Z"
              fill="var(--bg-surface)"
              fillOpacity="0.92"
              stroke={accentVar}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Flask rim */}
            <rect x="28" y="24" width="24" height="5.5" rx="2.75" fill={accentVar} />
            {/* Bubbling liquid */}
            <path
              d="M27.5 48C31.5 45.5 36.5 50.5 41 48C45.5 45.5 49 46.5 52.5 48L58 58C59 59.8 57.7 62 55.6 62H24.4C22.3 62 21 59.8 22 58L27.5 48Z"
              fill={accentVar}
              fillOpacity="0.88"
            />
            <circle cx="34" cy="55" r="3" fill="var(--bg-surface)" fillOpacity="0.7" />
            <circle cx="45" cy="57" r="2.2" fill="var(--game-gold)" />
            <circle cx="40" cy="51" r="1.8" fill="var(--bg-surface)" fillOpacity="0.85" />
          </g>
        )}

        {gameId === 'cyber-tuas' && (
          <g>
            {/* Tunnel wave bars */}
            <path
              d="M12 24C24 14 56 14 68 24"
              stroke={accentVar}
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />
            <path
              d="M12 58C24 68 56 68 68 58"
              stroke={accentVar}
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />
            {/* Speed streaks */}
            <line x1="12" y1="36" x2="22" y2="36" stroke="var(--game-cyan)" strokeWidth="3" strokeLinecap="round" />
            <line x1="15" y1="45" x2="25" y2="45" stroke="var(--game-gold)" strokeWidth="3" strokeLinecap="round" />
            {/* Hover pod */}
            <path
              d="M27 42C27 33.5 34.5 29 46 29C54 29 62 34 64 41C62 47 54 50 45 50C35 50 27 47.5 27 42Z"
              fill={accentVar}
            />
            <ellipse cx="47" cy="37" rx="9" ry="4.5" fill="var(--bg-surface)" fillOpacity="0.88" />
            {/* Dual gravity arrows */}
            <path d="M40 20L44 25H36L40 20Z" fill="var(--game-gold)" />
            <path d="M40 61L44 56H36L40 61Z" fill="var(--game-cyan)" />
          </g>
        )}

        {gameId === 'orbit-slingshot' && (
          <g>
            {/* Slingshot curved arc */}
            <path
              d="M14 56C14 31 35 16 62 21"
              stroke={accentVar}
              strokeWidth="3"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            {/* Orbit ring behind planet */}
            <ellipse
              cx="42"
              cy="43"
              rx="28"
              ry="10"
              transform="rotate(-20 42 43)"
              stroke="var(--game-cyan)"
              strokeWidth="3"
              strokeOpacity="0.65"
            />
            {/* Planet core */}
            <circle cx="42" cy="43" r="15" fill={accentVar} />
            <path
              d="M31 38C36 33 48 33 53 39C48 42 36 42 31 38Z"
              fill="var(--bg-surface)"
              fillOpacity="0.4"
            />
            {/* Launch probe */}
            <circle cx="62" cy="21" r="6" fill="var(--game-emerald)" stroke="var(--bg-surface)" strokeWidth="2" />
            <circle cx="15" cy="56" r="4" fill="var(--game-crimson)" stroke="var(--bg-surface)" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function GamesHubPage() {
  const { gameId } = useParams<{ gameId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { prefs, progress, recordGameResult, setSelectedForm } = useApp();

  const formFilter = prefs.selectedForm;
  const [selectedDifficulty, setSelectedDifficulty] = useState<GameDifficulty>(
    () => parseDifficulty(searchParams.get('mode')) ?? recommendedGameDifficulty(progress.gameProgress),
  );

  const selectedGame = gameId ? getGameById(gameId) : undefined;
  const levelParam = searchParams.get('level');
  const activeLevelNumber = levelParam ? Math.max(1, Math.min(11, Number(levelParam) || 1)) : null;
  const activeLevel =
    selectedGame && activeLevelNumber !== null
      ? selectedGame.levels.find((lv) => lv.levelNumber === activeLevelNumber) ?? null
      : null;

  const activeDifficulty = parseDifficulty(searchParams.get('mode')) ?? selectedDifficulty;

  const totalStats = useMemo(() => {
    let cleared = 0;
    let stars = 0;
    for (const game of GAMES_CATALOG) {
      const s = computeGameStats(game, progress.gameProgress);
      cleared += s.cleared;
      stars += s.stars;
    }
    return {
      cleared,
      stars,
      maxLevels: GAMES_CATALOG.length * 11,
      maxStars: GAMES_CATALOG.length * 33,
    };
  }, [progress.gameProgress]);

  const rankInfo = useMemo(() => getRankInfo(totalStats.stars), [totalStats.stars]);

  const recommendedMission = useMemo<{ game: GameMetadata; level: GameLevelSpec }>(() => {
    const recommendedForm = concreteFormOrFallback(formFilter);
    const matchesFilter = (lv: GameLevelSpec) => lv.form === recommendedForm;
    // Prefer first un-starred level matching selected Form
    for (const game of GAMES_CATALOG) {
      for (const lv of game.levels) {
        if (!matchesFilter(lv)) continue;
        const entry = progress.gameProgress[`${game.id}:${lv.levelNumber}`];
        if (!entry || entry.bestStars === 0) return { game, level: lv };
      }
    }
    // Otherwise first un-starred level across all forms
    for (const game of GAMES_CATALOG) {
      for (const lv of game.levels) {
        const entry = progress.gameProgress[`${game.id}:${lv.levelNumber}`];
        if (!entry || entry.bestStars === 0) return { game, level: lv };
      }
    }
    // All starred fallback
    const fallbackGame = GAMES_CATALOG[0];
    const fallbackLv =
      fallbackGame.levels.find(matchesFilter) ?? fallbackGame.levels[0];
    return { game: fallbackGame, level: fallbackLv };
  }, [formFilter, progress.gameProgress]);

  const recommendedLevelForSelectedGame = useMemo(() => {
    if (!selectedGame) return 1;
    const list =
      formFilter === 'all'
        ? selectedGame.levels
        : selectedGame.levels.filter((lv) => lv.form === formFilter);
    const firstUnstarred = list.find((lv) => {
      const e = progress.gameProgress[`${selectedGame.id}:${lv.levelNumber}`];
      return !e || e.bestStars === 0;
    });
    return firstUnstarred?.levelNumber ?? list[0]?.levelNumber ?? 1;
  }, [formFilter, progress.gameProgress, selectedGame]);

  const [selectedStageNum, setSelectedStageNum] = useState<number>(1);

  useEffect(() => {
    if (selectedGame) {
      setSelectedStageNum(recommendedLevelForSelectedGame);
      preloadGame(selectedGame.id);
    }
  }, [selectedGame?.id, formFilter, recommendedLevelForSelectedGame]);

  const handleLaunchLevel = useCallback(
    (targetGameId: string, levelNumber: number, diff: GameDifficulty) => {
      setSelectedDifficulty(diff);
      navigate(`/permainan/${targetGameId}?level=${levelNumber}&mode=${diff}`);
    },
    [navigate],
  );

  const handleExitGame = useCallback(() => {
    if (!selectedGame) {
      navigate('/permainan');
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete('level');
    setSearchParams(next);
  }, [navigate, searchParams, selectedGame, setSearchParams]);

  const handleChangeDifficulty = useCallback(
    (diff: GameDifficulty) => {
      setSelectedDifficulty(diff);
      const next = new URLSearchParams(searchParams);
      next.set('mode', diff);
      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  const handleCompleteRun = useCallback(
    (result: GameRunResult) => {
      const game = getGameById(result.gameId);
      const level = game?.levels.find((item) => item.levelNumber === result.levelNumber);
      recordGameResult(
        result.gameId,
        result.levelNumber,
        result.difficulty,
        result.score,
        result.stars,
        result.won,
        level?.chapterIds,
      );
    },
    [recordGameResult],
  );

  const studentLevel = Math.max(1, Math.floor(progress.xp / 100) + 1);

  // Active single-canvas play view
  if (selectedGame && activeLevel) {
    const nextLevelNum = activeLevel.levelNumber < 11 ? activeLevel.levelNumber + 1 : undefined;
    return (
      <div className="mx-auto max-w-6xl px-2.5 py-2.5 sm:px-6 sm:py-4">
        <GameRenderer
          game={selectedGame}
          level={activeLevel}
          difficulty={activeDifficulty}
          dlpMode={prefs.dlpMode}
          onComplete={handleCompleteRun}
          onExit={handleExitGame}
          onChangeDifficulty={handleChangeDifficulty}
          onSelectLevel={(lvNum) => handleLaunchLevel(selectedGame.id, lvNum, activeDifficulty)}
          levelProgress={progress.gameProgress}
          onNextLevel={
            nextLevelNum
              ? () => handleLaunchLevel(selectedGame.id, nextLevelNum, activeDifficulty)
              : undefined
          }
        />
      </div>
    );
  }

  // Game detail view (Interactive Winding Adventure Trail Map + Briefing Dock)
  if (selectedGame) {
    const stats = computeGameStats(selectedGame, progress.gameProgress);
    const filteredLevels =
      formFilter === 'all'
        ? selectedGame.levels
        : selectedGame.levels.filter((lv) => lv.form === formFilter);
    const currentDiffCfg = DIFFICULTY_CONFIGS[activeDifficulty];
    const activeStage =
      filteredLevels.find((lv) => lv.levelNumber === selectedStageNum) ??
      filteredLevels[0] ??
      selectedGame.levels[0];
    const activeStageEntry = progress.gameProgress[`${selectedGame.id}:${activeStage.levelNumber}`];
    const activeStageStars = activeStageEntry?.bestStars ?? 0;
    const activeStageDiffs = activeStageEntry?.completedDifficulties ?? [];
    const activeStageFormTone = getFormColors(activeStage.form);
    const activeStagePhase =
      TRAIL_PHASES.find(
        (p) => activeStage.levelNumber >= p.minLevel && activeStage.levelNumber <= p.maxLevel,
      ) ?? TRAIL_PHASES[0];

    const visiblePhases = TRAIL_PHASES.map((phase) => ({
      phase,
      levels: filteredLevels.filter(
        (lv) => lv.levelNumber >= phase.minLevel && lv.levelNumber <= phase.maxLevel,
      ),
    })).filter((g) => g.levels.length > 0);

    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-4 pb-36 sm:px-6 sm:py-5 lg:pb-28">
        <Link
          to="/permainan"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors hover:underline"
          style={{ color: 'var(--accent-primary)' }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Arked 7 Permainan</span>
        </Link>

        {/* Organic Game Hero */}
        <section
          className="relative overflow-hidden rounded-[28px] border p-4 sm:p-5"
          style={{
            background: `radial-gradient(circle at 88% 18%, color-mix(in srgb, ${selectedGame.accentVar} 16%, transparent) 0%, transparent 55%), radial-gradient(circle at 12% 85%, var(--game-mint-glow, var(--accent-primary-soft)) 0%, transparent 52%), var(--bg-mint)`,
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-start gap-4">
              <div className="hidden sm:block">
                <GameMedallion
                  gameId={selectedGame.id}
                  accentVar={selectedGame.accentVar}
                  softVar={selectedGame.softVar}
                  size={92}
                />
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: selectedGame.softVar,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selectedGame.accentVar }}
                      aria-hidden="true"
                    />
                    {selectedGame.genre}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-bold"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    <span>{selectedGame.timingLabel}</span>
                  </span>
                  {selectedGame.featured && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: 'var(--accent-gold-soft)',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      UTAMA
                    </span>
                  )}
                </div>
                <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                  {selectedGame.title}
                </h1>
                {prefs.dlpMode && (
                  <p className="text-xs font-semibold italic" style={{ color: 'var(--ink-muted)' }}>
                    {selectedGame.titleEn}
                  </p>
                )}
                <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {selectedGame.tagline}
                </p>
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  Kawalan: {selectedGame.controlsHint}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:flex-col sm:items-end sm:gap-3">
              <div className="flex items-center gap-3">
                <ProgressRing
                  value={stats.cleared}
                  max={11}
                  size={60}
                  strokeWidth={5}
                  color={selectedGame.accentVar}
                  trackColor="var(--bg-surface)"
                  label={`${stats.cleared}/11`}
                  sublabel="tahap"
                />
                <div className="flex flex-col gap-1 text-xs font-extrabold">
                  <span
                    className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3 py-1"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                    {stats.stars} / 33 Bintang
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleLaunchLevel(selectedGame.id, recommendedLevelForSelectedGame, activeDifficulty)
                }
                className="pill-cta px-5 py-2.5 text-sm cursor-pointer"
                style={{
                  boxShadow: '0 4px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
                }}
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>
                  Mula Tahap {recommendedLevelForSelectedGame} ({currentDiffCfg.label})
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Tactile Difficulty Pills + Form Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <span className="block text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              Mod Kesukaran (11 Tahap Terbuka)
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih tahap kesukaran">
              {DIFFICULTIES.map((diffKey) => {
                const cfg = DIFFICULTY_CONFIGS[diffKey];
                const isSelected = activeDifficulty === diffKey;
                return (
                  <button
                    key={diffKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleChangeDifficulty(diffKey)}
                    className="inline-flex flex-wrap items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold transition-transform transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-strong)',
                      color: isSelected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                      boxShadow: isSelected
                        ? '0 3px 0 var(--game-btn-depth, var(--accent-primary-hover))'
                        : 'var(--shadow-sm)',
                    }}
                  >
                    <span>{cfg.label}</span>
                    <span
                      className="tabular-nums opacity-90 font-bold"
                    >
                      x{cfg.scoreMultiplier.toFixed(1)} · {cfg.lives} nyawa
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5 md:text-right">
            <span className="block text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              Tapis Tingkatan ({filteredLevels.length} dipaparkan)
            </span>
            <div className="flex flex-wrap gap-1.5 md:justify-end">
              {(['all', 1, 2, 3] as const).map((f) => {
                const active = formFilter === f;
                return (
                  <button
                    key={String(f)}
                    type="button"
                    onClick={() => setSelectedForm(f)}
                    className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                    }}
                  >
                    {f === 'all' ? 'Semua' : `Tingkatan ${f}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Winding Adventure Trail Map + Sticky Stage Briefing Dock */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <section
            aria-label="Peta Kembara 11 Tahap"
            className="space-y-5 rounded-[28px] border p-4 sm:p-6"
            style={{
              background:
                'radial-gradient(circle at 20% 10%, var(--bg-mint) 0%, transparent 45%), var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {visiblePhases.map(({ phase, levels }) => {
              const rowH = 128;
              const padY = 62;
              const svgH = Math.max(150, padY * 2 + (levels.length - 1) * rowH);
              const nodePoints = levels.map((lv, idx) => ({
                lv,
                x: getNodeOffsetX(idx, levels.length),
                y: padY + idx * rowH,
              }));
              const pathD = buildWindingPath(nodePoints);

              return (
                <div key={phase.id} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: phase.accentVar }}
                        aria-hidden="true"
                      />
                      <h2 className="text-sm font-extrabold sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {phase.title}
                      </h2>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {phase.subtitle}
                    </span>
                  </div>

                  <div
                    className="relative mx-auto w-full max-w-[560px] rounded-[24px] overflow-hidden"
                    style={{
                      height: svgH,
                      background: `linear-gradient(180deg, color-mix(in srgb, ${phase.accentVar} 7%, transparent) 0%, color-mix(in srgb, ${phase.accentVar} 3%, transparent) 100%)`,
                    }}
                  >
                    {/* Flowing curved SVG trail */}
                    {nodePoints.length > 1 && (
                      <svg
                        viewBox={`0 0 100 ${svgH}`}
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        aria-hidden="true"
                      >
                        <path
                          d={pathD}
                          fill="none"
                          stroke="var(--border-subtle)"
                          strokeWidth="8"
                          vectorEffect="non-scaling-stroke"
                          strokeLinecap="round"
                        />
                        <path
                          d={pathD}
                          fill="none"
                          stroke={phase.accentVar}
                          strokeOpacity="0.55"
                          strokeWidth="3"
                          strokeDasharray="6 8"
                          vectorEffect="non-scaling-stroke"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    {/* Organic Stage Nodes */}
                    {nodePoints.map(({ lv, x, y }) => {
                      const entry = progress.gameProgress[`${selectedGame.id}:${lv.levelNumber}`];
                      const bestStars = entry?.bestStars ?? 0;
                      const completedDiffs = entry?.completedDifficulties ?? [];
                      const isSelected = activeStage.levelNumber === lv.levelNumber;
                      const isRecommended = lv.levelNumber === recommendedLevelForSelectedGame;
                      const isBoss = lv.levelNumber === 11;
                      const formTone = getFormColors(lv.form);
                      const alignRight = x >= 60;

                      return (
                        <div
                          key={lv.levelNumber}
                          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                          style={{ left: `${x}%`, top: `${y}px` }}
                        >
                          {/* Orbiting 3 Stars above node */}
                          <div
                            className="mb-1 flex items-center gap-0.5"
                            aria-label={`${bestStars} daripada 3 bintang`}
                          >
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={s === 2 ? 'h-4 w-4 -translate-y-0.5' : 'h-3.5 w-3.5'}
                                style={{
                                  color: s <= bestStars ? 'var(--accent-gold)' : 'var(--border-strong)',
                                  fill: s <= bestStars ? 'var(--accent-gold)' : 'var(--bg-surface)',
                                }}
                                aria-hidden="true"
                              />
                            ))}
                          </div>

                          <div className="relative">
                            {/* Recommended Stage Pulse Halo */}
                            {isRecommended && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-2 rounded-full"
                                style={{
                                  border: `2.5px solid ${phase.accentVar}`,
                                  opacity: 0.7,
                                  animation: 'node-pulse 2s ease-in-out infinite',
                                }}
                              />
                            )}

                            <button
                              type="button"
                              aria-label={`Tahap ${lv.levelNumber}: ${lv.title}, Tingkatan ${lv.form}, ${bestStars} bintang`}
                              aria-pressed={isSelected}
                              onClick={() => setSelectedStageNum(lv.levelNumber)}
                              onDoubleClick={() =>
                                handleLaunchLevel(selectedGame.id, lv.levelNumber, activeDifficulty)
                              }
                              className="arcade-node relative flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border-[3px] font-extrabold transition-transform transition-colors cursor-pointer sm:h-[68px] sm:w-[68px]"
                              style={{
                                backgroundColor: isSelected
                                  ? 'var(--accent-primary)'
                                  : isBoss
                                    ? 'var(--accent-gold-soft)'
                                    : bestStars > 0
                                      ? 'var(--success-soft)'
                                      : 'var(--bg-surface)',
                                borderColor: isSelected
                                  ? 'var(--ink-primary)'
                                  : isBoss
                                    ? 'var(--accent-gold)'
                                    : formTone.color,
                                color: isSelected
                                  ? 'var(--ink-on-accent)'
                                  : isBoss
                                    ? 'var(--accent-gold)'
                                    : 'var(--ink-primary)',
                                boxShadow: isSelected
                                  ? '0 5px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-md)'
                                  : '0 4px 0 var(--border-strong), var(--shadow-sm)',
                                transform: isSelected ? 'scale(1.08)' : undefined,
                              }}
                            >
                              {isBoss && (
                                <Crown
                                  className="h-4 w-4 -mb-0.5"
                                  style={{
                                    color: isSelected ? 'var(--ink-on-accent)' : 'var(--accent-gold)',
                                    fill: isSelected ? 'var(--ink-on-accent)' : 'var(--game-gold)',
                                  }}
                                  aria-hidden="true"
                                />
                              )}
                              <span className="tabular-nums text-sm leading-none sm:text-base">
                                L{lv.levelNumber}
                              </span>
                              <span
                                className="mt-0.5 text-[10px] font-bold leading-none opacity-90"
                              >
                                T{lv.form}
                              </span>
                            </button>
                          </div>

                          {/* Compact M/S/K completion dots */}
                          <div className="mt-1.5 flex items-center gap-1" aria-hidden="true">
                            {DIFFICULTIES.map((d) => {
                              const done = completedDiffs.includes(d);
                              return (
                                <span
                                  key={d}
                                  className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold"
                                  style={{
                                    backgroundColor: done ? 'var(--accent-primary)' : 'var(--bg-muted)',
                                    color: done ? 'var(--ink-on-accent)' : 'var(--ink-muted)',
                                  }}
                                >
                                  {getDiffBadge(d)}
                                </span>
                              );
                            })}
                          </div>

                          {/* Floating compact stage caption (desktop side) */}
                          <div
                            className={`pointer-events-none hidden sm:block absolute top-1/2 -translate-y-1/2 w-max max-w-[130px] ${
                              alignRight ? 'right-[calc(100%+12px)] text-right' : 'left-[calc(100%+12px)] text-left'
                            }`}
                          >
                            <div
                              className="line-clamp-2 text-xs font-extrabold leading-tight"
                              style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--ink-primary)' }}
                            >
                              {lv.title}
                            </div>
                            <div className="mt-0.5 line-clamp-1 text-[11px] font-semibold leading-tight" style={{ color: 'var(--ink-muted)' }}>
                              {lv.topic}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Integrated Selected Stage Briefing Dock */}
          <aside
            aria-label="Ringkasan Misi Terpilih"
            className="rounded-[28px] border-2 p-4 sm:p-5 lg:sticky lg:top-16 lg:mb-24"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="tabular-nums inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--ink-on-accent)',
                    }}
                  >
                    {activeStage.levelNumber === 11 && <Crown className="h-3 w-3" aria-hidden="true" />}
                    Tahap {activeStage.levelNumber}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: activeStageFormTone.soft,
                      color: activeStageFormTone.color,
                    }}
                  >
                    Tingkatan {activeStage.form}
                  </span>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                  {activeStagePhase.title}
                </p>
              </div>

              <div className="flex items-center gap-0.5 shrink-0" aria-label={`${activeStageStars} bintang terbaik`}>
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className="h-5 w-5"
                    style={{
                      color: s <= activeStageStars ? 'var(--accent-gold)' : 'var(--border-strong)',
                      fill: s <= activeStageStars ? 'var(--accent-gold)' : 'transparent',
                    }}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <h3 className="mt-2 text-base font-extrabold leading-snug sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
              {activeStage.title}
            </h3>
            <p className="mt-0.5 text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              Topik KSSM: {activeStage.topic}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {activeStage.scienceBrief}
            </p>

            {/* Formula Hint Preview (soft tint, zero bordered box-in-box) */}
            <div
              className="mt-2.5 rounded-2xl px-3 py-2 text-xs leading-relaxed"
              style={{
                backgroundColor: currentDiffCfg.hintVisible
                  ? 'var(--theme-f2-soft)'
                  : 'var(--danger-soft)',
                color: currentDiffCfg.hintVisible ? 'var(--ink-primary)' : 'var(--danger)',
              }}
            >
              <div className="flex items-center gap-1.5 font-extrabold">
                <HelpCircle
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: currentDiffCfg.hintVisible ? 'var(--theme-f2)' : 'var(--danger)' }}
                  aria-hidden="true"
                />
                <span>{currentDiffCfg.hintVisible ? 'Petunjuk Formula' : 'Mod Sukar Aktif'}</span>
              </div>
              <p className="mt-0.5 font-semibold">
                {currentDiffCfg.hintVisible
                  ? activeStage.formulaHint
                  : `Petunjuk disembunyikan dalam mod Sukar untuk bonus skor x${currentDiffCfg.scoreMultiplier.toFixed(1)}!`}
              </p>
            </div>

            {/* Personal Best & M/S/K Status */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                {DIFFICULTIES.map((d) => {
                  const done = activeStageDiffs.includes(d);
                  return (
                    <span
                      key={d}
                      title={`${DIFFICULTY_CONFIGS[d].label}: ${done ? 'Selesai' : 'Belum'}`}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold"
                      style={{
                        backgroundColor: done ? 'var(--success-soft)' : 'var(--bg-muted)',
                        color: done ? 'var(--success)' : 'var(--ink-muted)',
                      }}
                    >
                      {getDiffBadge(d)}
                    </span>
                  );
                })}
              </div>
              <span className="tabular-nums font-extrabold" style={{ color: 'var(--ink-secondary)' }}>
                Rekod: {activeStageEntry?.bestScore ?? 0} mata
              </span>
            </div>

            {/* Quick Difficulty Pills inside Dock */}
            <div className="mt-4 flex items-center gap-1.5 rounded-full p-1" style={{ backgroundColor: 'var(--bg-muted)' }}>
              {DIFFICULTIES.map((d) => {
                const isActive = activeDifficulty === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleChangeDifficulty(d)}
                    className="flex-1 rounded-full py-1.5 text-[11px] font-extrabold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                      color: isActive ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                      boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
                    }}
                  >
                    {DIFFICULTY_CONFIGS[d].label}
                  </button>
                );
              })}
            </div>

            {/* Primary Launch CTA */}
            <button
              type="button"
              onClick={() =>
                handleLaunchLevel(selectedGame.id, activeStage.levelNumber, activeDifficulty)
              }
              className="pill-cta mt-4 w-full min-h-[48px] px-5 py-3 text-sm font-extrabold cursor-pointer"
              style={{
                boxShadow: '0 4px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
              }}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Mula Misi Tahap {activeStage.levelNumber}</span>
            </button>

            <div className="mt-2.5 flex items-center justify-center gap-3 text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3 w-3" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                {currentDiffCfg.lives} nyawa
              </span>
              <span className="inline-flex items-center gap-1">
                <Gauge className="h-3 w-3" style={{ color: 'var(--theme-f2)' }} aria-hidden="true" />
                {Math.round(currentDiffCfg.speed * 100)}% laju
              </span>
            </div>
          </aside>
        </div>

        {/* Mobile Quick-Launch Sticky Pill */}
        <div className="fixed inset-x-3 bottom-[4.75rem] z-30 lg:hidden">
          <div
            className="flex items-center justify-between gap-2 rounded-full border px-3 py-2"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div className="min-w-0 pl-1">
              <div className="truncate text-xs font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                L{activeStage.levelNumber}: {activeStage.title}
              </div>
              <div className="truncate text-[10px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                {currentDiffCfg.label} · {activeStage.topic}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleLaunchLevel(selectedGame.id, activeStage.levelNumber, activeDifficulty)
              }
              className="pill-cta shrink-0 px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Mula</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Arcade Hub (/permainan)
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-24">
      {/* Organic Studio Hero Banner */}
      <section
        className="relative overflow-hidden rounded-[28px] border p-5 sm:p-8"
        style={{
          background:
            'radial-gradient(circle at 85% 20%, var(--game-mint-glow, var(--bg-mint-strong)) 0%, transparent 50%), radial-gradient(circle at 12% 90%, var(--theme-f2-soft) 0%, transparent 45%), var(--bg-mint)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Arked 7 Permainan Sains KSSM</span>
              </span>
              <span
                className="inline-flex items-center gap-1 text-[11px] font-bold"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                <span>77 Tahap Terbuka · 1 Kanvas Aktif</span>
              </span>
            </div>

            <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Latihan Sambil Bermain (Pilihan)
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Permainan motor membantu membina minat &amp; imbas semula istilah Sains KSSM,
              manakala penguasaan sebenar diukur di Bab &amp; UASA.
            </p>

            {/* Inline Tabular Stats Capsules */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-extrabold">
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                {progress.xp} XP · Lv.{studentLevel}
              </span>
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-gold)',
                }}
              >
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                {progress.coins} Syiling
              </span>
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-gold)',
                }}
              >
                <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                {totalStats.stars}/{totalStats.maxStars} Bintang
              </span>
              <span
                className="tabular-nums inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Target className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                {totalStats.cleared}/{totalStats.maxLevels} Tahap
              </span>
            </div>

            {/* Tactile Quick-Launch Recommended Mission Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  handleLaunchLevel(
                    recommendedMission.game.id,
                    recommendedMission.level.levelNumber,
                    selectedDifficulty,
                  )
                }
                className="pill-cta px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                style={{
                  boxShadow: '0 4px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
                }}
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>
                  Misi Cadangan: {recommendedMission.game.title} (L{recommendedMission.level.levelNumber})
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Real-data Pangkat Saintis Circular Progress Ring */}
          <div className="flex shrink-0 items-center gap-4 self-start rounded-[24px] px-5 py-4 lg:self-center" style={{ backgroundColor: 'var(--bg-surface)', boxShadow: 'var(--shadow-sm)' }}>
            <ProgressRing
              value={rankInfo.progressPct}
              max={100}
              size={84}
              strokeWidth={7}
              color={rankInfo.tier.accentVar}
              trackColor="var(--bg-muted)"
              label={`${totalStats.stars}`}
              sublabel="bintang"
            />
            <div className="space-y-0.5 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                Pangkat Saintis
              </div>
              <div className="text-base font-extrabold leading-tight" style={{ color: 'var(--ink-primary)' }}>
                {rankInfo.tier.label}
              </div>
              <div className="text-xs font-semibold tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                {rankInfo.nextTier
                  ? `${rankInfo.starsToNext} bintang ke ${rankInfo.nextTier.label}`
                  : 'Pangkat tertinggi dicapai!'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Tapis Mengikut Tingkatan:
        </span>
        <div className="flex flex-wrap gap-2">
          {(['all', 1, 2, 3] as const).map((f) => {
            const active = formFilter === f;
            return (
              <button
                key={String(f)}
                type="button"
                onClick={() => setSelectedForm(f)}
                className="rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {f === 'all' ? 'Semua' : `Tingkatan ${f}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7 Expressive Tactile Game Showcase Panels */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GAMES_CATALOG.map((game) => {
          const stats = computeGameStats(game, progress.gameProgress);
          const matchingLevels =
            formFilter === 'all'
              ? game.levels
              : game.levels.filter((lv) => lv.form === formFilter);
          const firstUnstarred = matchingLevels.find((lv) => {
            const e = progress.gameProgress[`${game.id}:${lv.levelNumber}`];
            return !e || e.bestStars === 0;
          });
          const launchLevel = firstUnstarred?.levelNumber ?? matchingLevels[0]?.levelNumber ?? 1;
          const isFeatured = game.featured;

          return (
            <article
              key={game.id}
              onPointerEnter={() => preloadGame(game.id)}
              onFocus={() => preloadGame(game.id)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border transition-transform transition-colors hover:-translate-y-0.5 ${
                isFeatured ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
              style={{
                backgroundColor: isFeatured ? 'var(--bg-mint)' : 'var(--bg-surface)',
                borderColor: isFeatured ? 'var(--border-strong)' : 'var(--border-subtle)',
                borderWidth: isFeatured ? '2px' : '1px',
                boxShadow: isFeatured ? 'var(--shadow-md)' : 'var(--shadow-sm)',
              }}
            >
              {/* Organic Curved Accent Wave Top Trim */}
              <svg
                viewBox="0 0 400 32"
                preserveAspectRatio="none"
                className="pointer-events-none block h-6 w-full"
                aria-hidden="true"
              >
                <path
                  d="M0 0H400V12C330 34 250 -4 170 18C100 36 45 14 0 22Z"
                  fill={game.accentVar}
                  fillOpacity={isFeatured ? '0.2' : '0.14'}
                />
              </svg>

              <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-1 sm:px-6">
                {isFeatured ? (
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row sm:items-center">
                      <GameMedallion
                        gameId={game.id}
                        accentVar={game.accentVar}
                        softVar={game.softVar}
                        size={104}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                            style={{
                              backgroundColor: 'var(--accent-gold-soft)',
                              color: 'var(--accent-gold)',
                            }}
                          >
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            UTAMA &amp; POPULAR
                          </span>
                          <span
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: game.accentVar }}
                              aria-hidden="true"
                            />
                            {game.genre}
                          </span>
                        </div>

                        <h2 className="text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
                          {game.title}
                        </h2>
                        {prefs.dlpMode && (
                          <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                            {game.titleEn}
                          </p>
                        )}
                        <p className="max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {game.tagline}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                            {game.timingLabel}
                          </span>
                          <span className="tabular-nums inline-flex items-center gap-1 font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                            <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                            {stats.stars}/33 bintang
                          </span>
                          {formFilter !== 'all' && (
                            <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                              {matchingLevels.length} tahap T{formFilter}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 md:flex-col md:items-end">
                      <ProgressRing
                        value={stats.cleared}
                        max={11}
                        size={64}
                        strokeWidth={6}
                        color={game.accentVar}
                        trackColor="var(--bg-surface)"
                        label={`${stats.cleared}/11`}
                        sublabel="tahap"
                      />
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={`/permainan/${game.id}?level=${launchLevel}&mode=${selectedDifficulty}`}
                          className="pill-cta px-6 py-2.5 text-xs font-extrabold"
                          style={{
                            boxShadow: '0 4px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
                          }}
                        >
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>Main L{launchLevel}</span>
                        </Link>
                        <Link
                          to={`/permainan/${game.id}`}
                          className="inline-flex items-center justify-center rounded-full border px-4 py-2.5 text-xs font-bold transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          Peta Level
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <GameMedallion
                          gameId={game.id}
                          accentVar={game.accentVar}
                          softVar={game.softVar}
                          size={78}
                        />
                        <ProgressRing
                          value={stats.cleared}
                          max={11}
                          size={50}
                          strokeWidth={4.5}
                          color={game.accentVar}
                          trackColor="var(--bg-muted)"
                          label={`${stats.cleared}/11`}
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                          <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--ink-primary)' }}>
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: game.accentVar }}
                              aria-hidden="true"
                            />
                            {game.genre}
                          </span>
                          <span className="tabular-nums inline-flex items-center gap-1" style={{ color: 'var(--accent-gold)' }}>
                            <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                            {stats.stars}
                          </span>
                        </div>

                        <h2 className="text-lg font-extrabold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                          {game.title}
                        </h2>
                        {prefs.dlpMode && (
                          <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                            {game.titleEn}
                          </p>
                        )}
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {game.tagline}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                          {game.timingLabel}
                        </span>
                        {formFilter !== 'all' && (
                          <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                            {matchingLevels.length} tahap T{formFilter}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <Link
                        to={`/permainan/${game.id}?level=${launchLevel}&mode=${selectedDifficulty}`}
                        className="pill-cta flex-1 px-4 py-2.5 text-xs font-extrabold"
                        style={{
                          boxShadow: '0 3px 0 var(--game-btn-depth, var(--accent-primary-hover)), var(--shadow-sm)',
                        }}
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Main L{launchLevel}</span>
                      </Link>
                      <Link
                        to={`/permainan/${game.id}`}
                        className="inline-flex items-center justify-center rounded-full border px-3.5 py-2.5 text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-strong)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        Peta
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default GamesHubPage;
