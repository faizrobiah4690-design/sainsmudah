import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Coins,
  Cpu,
  Flame,
  Gamepad2,
  Gauge,
  Heart,
  HelpCircle,
  Play,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GAMES_CATALOG, getGameById } from '../games/data/gamesCatalog';
import { GameRenderer } from '../games/GameRegistry';
import {
  DIFFICULTY_CONFIGS,
  type FormLevel,
  type GameDifficulty,
  type GameMetadata,
  type GameRunResult,
} from '../games/types';

const DIFFICULTIES: GameDifficulty[] = ['mudah', 'sederhana', 'sukar'];

function parseDifficulty(raw: string | null): GameDifficulty {
  if (raw === 'mudah' || raw === 'sederhana' || raw === 'sukar') return raw;
  return 'sederhana';
}

function getFormColors(form: FormLevel): { color: string; soft: string } {
  if (form === 1) return { color: 'var(--theme-f1)', soft: 'var(--theme-f1-soft)' };
  if (form === 2) return { color: 'var(--theme-f2)', soft: 'var(--theme-f2-soft)' };
  return { color: 'var(--theme-f3)', soft: 'var(--theme-f3-soft)' };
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

export function GamesHubPage() {
  const { gameId } = useParams<{ gameId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { prefs, progress, recordGameResult, setSelectedForm } = useApp();

  const formFilter = prefs.selectedForm;
  const [selectedDifficulty, setSelectedDifficulty] = useState<GameDifficulty>(() =>
    parseDifficulty(searchParams.get('mode')),
  );

  const selectedGame = gameId ? getGameById(gameId) : undefined;
  const levelParam = searchParams.get('level');
  const activeLevelNumber = levelParam ? Math.max(1, Math.min(11, Number(levelParam) || 1)) : null;
  const activeLevel =
    selectedGame && activeLevelNumber !== null
      ? selectedGame.levels.find((lv) => lv.levelNumber === activeLevelNumber) ?? null
      : null;

  const activeDifficulty = parseDifficulty(searchParams.get('mode') ?? selectedDifficulty);

  const totalStats = useMemo(() => {
    let cleared = 0;
    let stars = 0;
    for (const game of GAMES_CATALOG) {
      const s = computeGameStats(game, progress.gameProgress);
      cleared += s.cleared;
      stars += s.stars;
    }
    return { cleared, stars, maxLevels: GAMES_CATALOG.length * 11, maxStars: GAMES_CATALOG.length * 33 };
  }, [progress.gameProgress]);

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
      recordGameResult(
        result.gameId,
        result.levelNumber,
        result.difficulty,
        result.score,
        result.stars,
        result.won,
      );
    },
    [recordGameResult],
  );

  // Active single-canvas play view
  if (selectedGame && activeLevel) {
    const nextLevelNum = activeLevel.levelNumber < 11 ? activeLevel.levelNumber + 1 : undefined;
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <Link
            to={`/permainan/${selectedGame.id}`}
            className="inline-flex items-center gap-1.5 hover:underline"
            style={{ color: 'var(--accent-primary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Peta Tahap {selectedGame.title}</span>
          </Link>
          <span style={{ color: 'var(--ink-muted)' }}>
            {selectedGame.controlsHint}
          </span>
        </div>

        <GameRenderer
          game={selectedGame}
          level={activeLevel}
          difficulty={activeDifficulty}
          dlpMode={prefs.dlpMode}
          onComplete={handleCompleteRun}
          onExit={handleExitGame}
          onChangeDifficulty={handleChangeDifficulty}
          onNextLevel={
            nextLevelNum
              ? () => handleLaunchLevel(selectedGame.id, nextLevelNum, activeDifficulty)
              : undefined
          }
        />
      </div>
    );
  }

  // Game detail view (difficulty selector + 11-level interactive map)
  if (selectedGame) {
    const stats = computeGameStats(selectedGame, progress.gameProgress);
    const filteredLevels =
      formFilter === 'all'
        ? selectedGame.levels
        : selectedGame.levels.filter((lv) => lv.form === formFilter);
    const currentDiffCfg = DIFFICULTY_CONFIGS[activeDifficulty];

    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-24">
        <Link
          to="/permainan"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
          style={{ color: 'var(--accent-primary)' }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Arked 7 Permainan</span>
        </Link>

        {/* Game Hero */}
        <section
          className="rounded-3xl border p-5 sm:p-7"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{
                    backgroundColor: selectedGame.softVar,
                    color: selectedGame.accentVar,
                  }}
                >
                  {selectedGame.genre}
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Clock className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  <span>{selectedGame.timingLabel}</span>
                </span>
                {selectedGame.featured && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    UTAMA &amp; POPULAR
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

            <div className="flex flex-col gap-2 sm:items-end">
              <div className="flex flex-wrap gap-2 text-xs font-extrabold">
                <span
                  className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  {stats.cleared} / 11 Level
                </span>
                <span
                  className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  {stats.stars} / 33 Bintang
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleLaunchLevel(selectedGame.id, 1, activeDifficulty)}
                className="pill-cta px-5 py-2.5 text-sm cursor-pointer"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Mula Tahap 1 ({currentDiffCfg.label})</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3-Mode Difficulty Selector */}
        <section
          className="space-y-3 rounded-3xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Pilih Tahap Kesukaran (Semua 11 Level Terbuka)
              </h2>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Setiap level boleh dimainkan dalam ketiga-tiga mod untuk mengumpul lencana M / S / K.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {DIFFICULTIES.map((diffKey) => {
              const cfg = DIFFICULTY_CONFIGS[diffKey];
              const isSelected = activeDifficulty === diffKey;
              return (
                <button
                  key={diffKey}
                  type="button"
                  onClick={() => handleChangeDifficulty(diffKey)}
                  className="flex flex-col items-start rounded-2xl border p-4 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    borderWidth: isSelected ? '2px' : '1px',
                  }}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm font-extrabold" style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--ink-primary)' }}>
                      {cfg.label}
                    </span>
                    <span
                      className="tabular-nums rounded-full px-2 py-0.5 text-[11px] font-extrabold"
                      style={{
                        backgroundColor: 'var(--accent-gold-soft)',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      Skor x{cfg.scoreMultiplier.toFixed(1)}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                      {cfg.lives} nyawa
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Gauge className="h-3.5 w-3.5" style={{ color: 'var(--theme-f2)' }} aria-hidden="true" />
                      Laju {Math.round(cfg.speed * 100)}%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HelpCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                      {cfg.hintVisible ? 'Petunjuk Aktif' : 'Tanpa Petunjuk'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Form Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Peta 11 Level KSSM ({filteredLevels.length} dipaparkan)
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 1, 2, 3] as const).map((f) => {
              const active = formFilter === f;
              return (
                <button
                  key={String(f)}
                  type="button"
                  onClick={() => setSelectedForm(f)}
                  className="rounded-full border px-3 py-1 text-xs font-bold transition-colors cursor-pointer"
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

        {/* 11-Level Interactive Map Grid */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLevels.map((lv) => {
            const entry = progress.gameProgress[`${selectedGame.id}:${lv.levelNumber}`];
            const bestStars = entry?.bestStars ?? 0;
            const completedDiffs = entry?.completedDifficulties ?? [];
            const formTone = getFormColors(lv.form);

            return (
              <article
                key={lv.levelNumber}
                className="flex flex-col justify-between rounded-2xl border p-4 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: bestStars > 0 ? 'var(--success)' : 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="tabular-nums rounded-lg px-2 py-0.5 text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--accent-primary-soft)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        L{lv.levelNumber}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: formTone.soft,
                          color: formTone.color,
                        }}
                      >
                        T{lv.form}
                      </span>
                    </div>

                    <div className="flex items-center gap-0.5" aria-label={`${bestStars} daripada 3 bintang`}>
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className="h-4 w-4"
                          style={{
                            color: s <= bestStars ? 'var(--accent-gold)' : 'var(--border-strong)',
                            fill: s <= bestStars ? 'var(--accent-gold)' : 'transparent',
                          }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-2.5 text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {lv.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {lv.topic}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {lv.scienceBrief}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {DIFFICULTIES.map((d) => {
                        const done = completedDiffs.includes(d);
                        return (
                          <span
                            key={d}
                            title={`${DIFFICULTY_CONFIGS[d].label}: ${done ? 'Selesai' : 'Belum'}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-extrabold"
                            style={{
                              backgroundColor: done ? 'var(--success-soft)' : 'var(--bg-muted)',
                              color: done ? 'var(--success)' : 'var(--ink-muted)',
                              border: `1px solid ${done ? 'var(--success)' : 'var(--border-subtle)'}`,
                            }}
                          >
                            {getDiffBadge(d)}
                          </span>
                        );
                      })}
                    </div>

                    {entry && entry.bestScore > 0 && (
                      <span className="tabular-nums text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                        Rekod: {entry.bestScore}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunchLevel(selectedGame.id, lv.levelNumber, activeDifficulty)}
                    className="pill-cta w-full px-4 py-2 text-xs cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Main Tahap {lv.levelNumber}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  // Main Arcade Hub (/permainan)
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-24">
      {/* Header Banner */}
      <section
        className="rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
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
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Cpu className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <span>Mod Jimat RAM (1 Kanvas Aktif)</span>
              </span>
            </div>

            <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              Latihan Sambil Bermain (Pilihan)
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Permainan motor membantu membina minat &amp; imbas semula istilah Sains KSSM (77 level terbuka),
              manakala penguasaan sebenar diukur di Bab &amp; UASA.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-extrabold sm:grid-cols-2">
            <div
              className="rounded-2xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Kemajuan Level
              </div>
              <div className="tabular-nums mt-0.5 text-base font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                {totalStats.cleared} / {totalStats.maxLevels} Level Selesai
              </div>
            </div>
            <div
              className="rounded-2xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Koleksi Bintang
              </div>
              <div className="tabular-nums mt-0.5 flex items-center gap-1 text-base font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                <Star className="h-4 w-4" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                <span>
                  {totalStats.stars} / {totalStats.maxStars}
                </span>
              </div>
            </div>
            <div
              className="rounded-2xl border px-3.5 py-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-1.5" style={{ color: 'var(--accent-primary)' }}>
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{progress.xp} XP</span>
              </div>
            </div>
            <div
              className="rounded-2xl border px-3.5 py-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-1.5" style={{ color: 'var(--accent-gold)' }}>
                <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">{progress.coins} Syiling</span>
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

      {/* 7 Game Cards Grid */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {GAMES_CATALOG.map((game) => {
          const stats = computeGameStats(game, progress.gameProgress);
          const matchingLevels =
            formFilter === 'all'
              ? game.levels
              : game.levels.filter((lv) => lv.form === formFilter);
          const firstMatchLevel = matchingLevels[0]?.levelNumber ?? 1;
          const isFeatured = game.featured;

          return (
            <article
              key={game.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition-colors ${
                isFeatured ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
              style={{
                backgroundColor: isFeatured ? 'var(--bg-mint)' : 'var(--bg-surface)',
                borderColor: isFeatured ? 'var(--border-strong)' : 'var(--border-subtle)',
                borderWidth: isFeatured ? '2px' : '1px',
                boxShadow: isFeatured ? 'var(--shadow-md)' : 'var(--shadow-sm)',
              }}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-extrabold"
                      style={{
                        backgroundColor: game.softVar,
                        color: game.accentVar,
                      }}
                    >
                      {game.genre}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <Clock className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                      <span>{game.timingLabel}</span>
                    </span>
                    {isFeatured && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--accent-gold-soft)',
                          color: 'var(--accent-gold)',
                        }}
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        UTAMA &amp; POPULAR
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-extrabold">
                    <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                      {stats.cleared}/11 level
                    </span>
                    <span
                      className="tabular-nums inline-flex items-center gap-1"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                      {stats.stars}
                    </span>
                  </div>
                </div>

                <div>
                  <h2
                    className={`font-extrabold ${isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'}`}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {game.title}
                  </h2>
                  {prefs.dlpMode && (
                    <p className="mt-0.5 text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                      {game.titleEn}
                    </p>
                  )}
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {game.tagline}
                  </p>
                </div>

                {formFilter !== 'all' && (
                  <p className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {matchingLevels.length} level khusus Tingkatan {formFilter} tersedia
                  </p>
                )}

                <div
                  className="h-2 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--bg-muted)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((stats.cleared / 11) * 100)}%`,
                      backgroundColor: 'var(--accent-primary)',
                    }}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/permainan/${game.id}?level=${firstMatchLevel}&mode=${selectedDifficulty}`}
                  className={`pill-cta px-5 py-2.5 text-xs ${isFeatured ? '' : 'flex-1'}`}
                >
                  <span>Main Sekarang</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                  Pilih Level (1-11)
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default GamesHubPage;
