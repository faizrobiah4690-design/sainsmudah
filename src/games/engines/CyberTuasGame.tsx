import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Shield, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import { getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playCoin,
  playCorrect,
  playHit,
  playJump,
  playLevelStart,
  playWin,
  playWrong,
} from '../core/sound';
import { GAME_HEIGHT, GAME_WIDTH, useGameCanvas } from '../core/useGameCanvas';
import {
  DIFFICULTY_CONFIGS,
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

type ShieldMode = 'light' | 'heavy';
type ObstacleKind = 'laser' | 'gate-light' | 'gate-heavy' | 'quiz-gate';

interface CorridorObstacle {
  id: number;
  x: number;
  w: number;
  y: number;
  h: number;
  kind: ObstacleKind;
  hit: boolean;
}

interface EnergyOrb {
  x: number;
  y: number;
  collected: boolean;
  phase: number;
}

interface SimState {
  phase: 'playing' | 'gate' | 'won' | 'lost';
  score: number;
  lives: number;
  maxLives: number;
  combo: number;
  distance: number;
  courseLength: number;
  speed: number;
  runnerY: number;
  runnerVy: number;
  gravityDir: 1 | -1; // 1 = floor, -1 = ceiling
  shieldMode: ShieldMode;
  invulnTimer: number;
  hyperBoostTimer: number;
  shakeTimer: number;
  trailTimer: number;
  obstacles: CorridorObstacle[];
  orbs: EnergyOrb[];
  tipText: string;
  tipTimer: number;
  correctAnswers: number;
  totalQuestions: number;
  questionCursor: number;
  lastHudSync: number;
}

const RUNNER_X = 165;
const RUNNER_SIZE = 32;
const CEIL_Y = 66;
const FLOOR_Y = 414;

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function buildCourse(seed: number, levelNumber: number, hazardCount: number): {
  obstacles: CorridorObstacle[];
  orbs: EnergyOrb[];
  courseLength: number;
} {
  let rng = (seed * 1103515245 + levelNumber * 12345) >>> 0;
  const rand = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return rng / 4294967296;
  };

  const courseLength = 3400 + Math.min(1800, levelNumber * 180 + hazardCount * 90);
  const obstacles: CorridorObstacle[] = [];
  const orbs: EnergyOrb[] = [];
  let nextId = 1;

  // 3 mid-run Physics Law Gates
  const gatePositions = [
    Math.round(courseLength * 0.27),
    Math.round(courseLength * 0.54),
    Math.round(courseLength * 0.8),
  ];

  for (const gx of gatePositions) {
    obstacles.push({
      id: nextId++,
      x: gx,
      w: 28,
      y: CEIL_Y,
      h: FLOOR_Y - CEIL_Y,
      kind: 'quiz-gate',
      hit: false,
    });
  }

  const spacing = Math.max(295, 365 - levelNumber * 6);
  for (let x = 540; x < courseLength - 220; x += spacing) {
    const nearGate = gatePositions.some((gx) => Math.abs(gx - x) < 175);
    if (nearGate) {
      // Safe orb line leading to gate
      const oy = rand() < 0.5 ? CEIL_Y + 46 : FLOOR_Y - 46;
      orbs.push({ x, y: oy, collected: false, phase: rand() * 6 });
      continue;
    }

    const roll = rand();
    if (roll < 0.42) {
      // Laser pylon on floor or ceiling (gravity flip to dodge!)
      const onCeiling = rand() < 0.5;
      const h = 135 + Math.round(rand() * 35);
      obstacles.push({
        id: nextId++,
        x,
        w: 30,
        y: onCeiling ? CEIL_Y : FLOOR_Y - h,
        h,
        kind: 'laser',
        hit: false,
      });
      // Safe orbs on opposite track
      const orbY = onCeiling ? FLOOR_Y - 38 : CEIL_Y + 38;
      orbs.push({ x: x - 48, y: orbY, collected: false, phase: rand() * 6 });
      orbs.push({ x: x + 15, y: orbY, collected: false, phase: rand() * 6 });
      orbs.push({ x: x + 78, y: orbY, collected: false, phase: rand() * 6 });
    } else {
      // Full-height color-coded buoyancy / force barrier
      const isLight = rand() < 0.5;
      obstacles.push({
        id: nextId++,
        x,
        w: 32,
        y: CEIL_Y,
        h: FLOOR_Y - CEIL_Y,
        kind: isLight ? 'gate-light' : 'gate-heavy',
        hit: false,
      });
      const orbY = rand() < 0.5 ? CEIL_Y + 56 : FLOOR_Y - 56;
      orbs.push({ x: x - 65, y: orbY, collected: false, phase: rand() * 6 });
      orbs.push({ x: x + 68, y: (CEIL_Y + FLOOR_Y) * 0.5, collected: false, phase: rand() * 6 });
    }
  }

  return { obstacles, orbs, courseLength };
}

export function CyberTuasGame({
  game,
  level,
  difficulty,
  dlpMode,
  onComplete,
  onExit,
  onNextLevel,
  onSelectLevel,
  levelProgress,
  onChangeDifficulty,
}: GameEngineProps) {
  const diffConfig = DIFFICULTY_CONFIGS[difficulty];
  const questions = useMemo(() => getLevelQuestions(level), [level]);

  const [paused, setPaused] = useState(false);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diffConfig.lives);
  const [combo, setCombo] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [shieldMode, setShieldMode] = useState<ShieldMode>('light');
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);

  const particlesRef = useRef<ParticlePool>(new ParticlePool(48));
  const reportedRef = useRef(false);
  const questionsRef = useRef(questions);
  questionsRef.current = questions;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const createInitialState = useCallback((): SimState => {
    const course = buildCourse(level.seed, level.levelNumber, level.waveOrHazardCount);
    return {
      phase: 'playing',
      score: 0,
      lives: diffConfig.lives,
      maxLives: diffConfig.lives,
      combo: 0,
      distance: 0,
      courseLength: course.courseLength,
      speed: Math.min(390, (235 + level.levelNumber * 10) * diffConfig.speed),
      runnerY: FLOOR_Y - RUNNER_SIZE,
      runnerVy: 0,
      gravityDir: 1,
      shieldMode: 'light',
      invulnTimer: 0,
      hyperBoostTimer: 0,
      shakeTimer: 0,
      trailTimer: 0,
      obstacles: course.obstacles,
      orbs: course.orbs,
      tipText: 'Tekan Space tukar graviti, Shift tukar perisai Biru/Jingga!',
      tipTimer: 3.4,
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      lastHudSync: 0,
    };
  }, [diffConfig.lives, diffConfig.speed, level.levelNumber, level.seed, level.waveOrHazardCount]);

  const simRef = useRef<SimState>(createInitialState());

  const finishRun = useCallback(
    (won: boolean) => {
      const s = simRef.current;
      if (reportedRef.current) return;
      reportedRef.current = true;
      s.phase = won ? 'won' : 'lost';

      const stars = won
        ? s.lives >= s.maxLives || s.score >= level.targetScore
          ? 3
          : s.lives >= Math.ceil(s.maxLives * 0.5)
            ? 2
            : 1
        : 0;

      const runResult: GameRunResult = {
        gameId: game.id,
        levelNumber: level.levelNumber,
        difficulty,
        score: Math.round(s.score),
        stars,
        won,
        correctAnswers: s.correctAnswers,
        totalQuestions: s.totalQuestions,
      };

      if (won) playWin();
      else playWrong();

      setScore(runResult.score);
      setLives(s.lives);
      setCombo(s.combo);
      setProgressPct(won ? 100 : Math.round((s.distance / s.courseLength) * 100));
      setResult(runResult);
      onCompleteRef.current(runResult);
    },
    [difficulty, game.id, level.levelNumber, level.targetScore],
  );

  const resetGame = useCallback(() => {
    particlesRef.current.clear();
    reportedRef.current = false;
    const fresh = createInitialState();
    simRef.current = fresh;
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    setScore(0);
    setLives(fresh.lives);
    setCombo(0);
    setProgressPct(0);
    setShieldMode('light');
    playLevelStart();
  }, [createInitialState]);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const flipGravity = useCallback(() => {
    const s = simRef.current;
    if (s.phase !== 'playing' || paused || activeGate || result) return;
    s.gravityDir = s.gravityDir === 1 ? -1 : 1;
    s.runnerVy = s.gravityDir * 520;
    const palette = readGamePalette();
    particlesRef.current.burst(
      RUNNER_X + RUNNER_SIZE * 0.5,
      s.runnerY + RUNNER_SIZE * 0.5,
      s.shieldMode === 'light' ? palette.cyan : palette.amber,
      8,
      110,
      0,
      4,
      0.32,
    );
    playJump();
  }, [activeGate, paused, result]);

  const toggleShield = useCallback(() => {
    const s = simRef.current;
    if (s.phase !== 'playing' || paused || activeGate || result) return;
    s.shieldMode = s.shieldMode === 'light' ? 'heavy' : 'light';
    setShieldMode(s.shieldMode);
    const palette = readGamePalette();
    particlesRef.current.burst(
      RUNNER_X + RUNNER_SIZE * 0.5,
      s.runnerY + RUNNER_SIZE * 0.5,
      s.shieldMode === 'light' ? palette.cyan : palette.amber,
      6,
      90,
      0,
      3,
      0.26,
    );
    playCoin();
  }, [activeGate, paused, result]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (paused || activeGate || result) return;
      if (e.code === 'Space' || e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        e.preventDefault();
        flipGravity();
      } else if (
        e.key === 'Shift' ||
        e.key === 'e' ||
        e.key === 'E' ||
        e.key === 's' ||
        e.key === 'S' ||
        e.key === 'ArrowDown'
      ) {
        e.preventDefault();
        toggleShield();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGate, flipGravity, paused, result, toggleShield]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const s = simRef.current;
      s.totalQuestions += 1;
      setActiveGate(null);
      if (correct) {
        s.correctAnswers += 1;
        s.hyperBoostTimer = 3.5;
        s.invulnTimer = Math.max(s.invulnTimer, 3.5);
        s.score += Math.round(250 * diffConfig.scoreMultiplier);
        s.combo += 1;
        s.tipText = 'HYPER-BOOST AKTIF! Kebal halangan selama 3.5 saat!';
        s.tipTimer = 2.6;
        playCorrect();
        particlesRef.current.burst(
          RUNNER_X + RUNNER_SIZE * 0.5,
          s.runnerY + RUNNER_SIZE * 0.5,
          readGamePalette().gold,
          16,
          160,
          0,
          5,
          0.5,
        );
      } else {
        s.combo = 0;
        s.tipText = 'Tiada boost kali ini. Terus fokus pada warna halangan!';
        s.tipTimer = 2.4;
        playWrong();
      }
      s.phase = 'playing';
      setScore(Math.round(s.score));
      setCombo(s.combo);
    },
    [diffConfig.scoreMultiplier],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      particlesRef.current.update(dt);

      if (s.shakeTimer > 0) s.shakeTimer = Math.max(0, s.shakeTimer - dt);
      if (s.invulnTimer > 0) s.invulnTimer = Math.max(0, s.invulnTimer - dt);
      if (s.hyperBoostTimer > 0) s.hyperBoostTimer = Math.max(0, s.hyperBoostTimer - dt);
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);

      if (s.phase !== 'playing') return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);

      const palette = readGamePalette();
      const boostFactor = s.hyperBoostTimer > 0 ? 1.28 : 1;
      const dx = s.speed * boostFactor * simDt;
      s.distance += dx;
      s.score += simDt * 18 * diffConfig.scoreMultiplier;

      // Runner vertical physics
      s.runnerVy += s.gravityDir * 2100 * simDt;
      s.runnerY += s.runnerVy * simDt;
      if (s.runnerY <= CEIL_Y) {
        s.runnerY = CEIL_Y;
        s.runnerVy = 0;
      } else if (s.runnerY >= FLOOR_Y - RUNNER_SIZE) {
        s.runnerY = FLOOR_Y - RUNNER_SIZE;
        s.runnerVy = 0;
      }

      // Snappy trail particles
      s.trailTimer -= dt;
      if (s.trailTimer <= 0) {
        s.trailTimer = 0.045;
        particlesRef.current.spawn(
          RUNNER_X - 4,
          s.runnerY + RUNNER_SIZE * 0.5,
          -95,
          (Math.sin(s.distance * 0.1) * 18),
          s.hyperBoostTimer > 0
            ? palette.gold
            : s.shieldMode === 'light'
              ? palette.cyan
              : palette.amber,
          s.hyperBoostTimer > 0 ? 5 : 4,
          0.26,
          0,
        );
      }

      const rLeft = RUNNER_X + 4;
      const rRight = RUNNER_X + RUNNER_SIZE - 4;
      const rTop = s.runnerY + 4;
      const rBottom = s.runnerY + RUNNER_SIZE - 4;

      // Collect energy orbs
      for (let i = 0; i < s.orbs.length; i += 1) {
        const orb = s.orbs[i];
        if (orb.collected) continue;
        orb.phase += dt * 4;
        const sx = orb.x - s.distance + RUNNER_X;
        if (sx < -40 || sx > GAME_WIDTH + 40) continue;
        const cx = RUNNER_X + RUNNER_SIZE * 0.5;
        const cy = s.runnerY + RUNNER_SIZE * 0.5;
        const distSq = (sx - cx) * (sx - cx) + (orb.y - cy) * (orb.y - cy);
        const radius = s.hyperBoostTimer > 0 ? 56 : 28;
        if (distSq <= radius * radius) {
          orb.collected = true;
          s.combo += 1;
          s.score += Math.round((50 + Math.min(5, s.combo) * 8) * diffConfig.scoreMultiplier);
          particlesRef.current.burst(sx, orb.y, palette.gold, 6, 95, 0, 3, 0.3);
          playCoin();
        }
      }

      // Check obstacles
      for (let i = 0; i < s.obstacles.length; i += 1) {
        const ob = s.obstacles[i];
        if (ob.hit) continue;
        const sx = ob.x - s.distance + RUNNER_X;
        if (sx > GAME_WIDTH + 40 || sx + ob.w < -40) continue;

        const overlaps = rRight > sx && rLeft < sx + ob.w && rBottom > ob.y && rTop < ob.y + ob.h;
        if (!overlaps) continue;

        if (ob.kind === 'quiz-gate') {
          ob.hit = true;
          const pool = questionsRef.current;
          if (pool.length > 0) {
            const q = pool[s.questionCursor % pool.length];
            s.questionCursor += 1;
            s.phase = 'gate';
            setActiveGate(q);
            return;
          }
          continue;
        }

        if (s.hyperBoostTimer > 0) {
          ob.hit = true;
          s.score += Math.round(45 * diffConfig.scoreMultiplier);
          particlesRef.current.burst(sx + ob.w * 0.5, s.runnerY + 16, palette.gold, 10, 140, 0, 4, 0.35);
          playCoin();
          continue;
        }

        if (ob.kind === 'gate-light' && s.shieldMode === 'light') {
          ob.hit = true;
          s.combo += 1;
          s.score += Math.round(60 * diffConfig.scoreMultiplier);
          particlesRef.current.burst(sx + ob.w * 0.5, s.runnerY + 16, palette.cyan, 8, 120, 0, 4, 0.3);
          playCoin();
          continue;
        }

        if (ob.kind === 'gate-heavy' && s.shieldMode === 'heavy') {
          ob.hit = true;
          s.combo += 1;
          s.score += Math.round(60 * diffConfig.scoreMultiplier);
          particlesRef.current.burst(sx + ob.w * 0.5, s.runnerY + 16, palette.amber, 8, 120, 0, 4, 0.3);
          playCoin();
          continue;
        }

        if (s.invulnTimer <= 0) {
          ob.hit = true;
          s.lives -= 1;
          s.combo = 0;
          s.invulnTimer = 1.2;
          s.shakeTimer = 0.28;
          s.tipText =
            ob.kind === 'laser'
              ? 'Elak laser merah dengan tukar graviti (Space)!'
              : ob.kind === 'gate-light'
                ? 'Pagar Biru perlukan Perisai RINGAN (Terapung)!'
                : 'Pagar Jingga perlukan Perisai BERAT (Tenggelam)!';
          s.tipTimer = 2.4;
          particlesRef.current.burst(
            RUNNER_X + RUNNER_SIZE * 0.5,
            s.runnerY + RUNNER_SIZE * 0.5,
            palette.crimson,
            12,
            150,
            0,
            5,
            0.4,
          );
          playHit();

          if (s.lives <= 0) {
            finishRun(false);
            return;
          }
        }
      }

      if (s.distance >= s.courseLength) {
        s.score += Math.round(200 * diffConfig.scoreMultiplier);
        finishRun(true);
        return;
      }

      s.lastHudSync += dt;
      if (s.lastHudSync >= 0.08) {
        s.lastHudSync = 0;
        setScore(Math.round(s.score));
        setLives(s.lives);
        setCombo(s.combo);
        setProgressPct(Math.min(100, Math.round((s.distance / s.courseLength) * 100)));
      }
    },
    [diffConfig.scoreMultiplier, finishRun],
  );

  const onDraw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, elapsed: number) => {
    const s = simRef.current;
    const palette = readGamePalette();
    const biome = getBiomeColors(level.biomeKey, palette);
    const isDarkTheme =
      typeof document !== 'undefined' &&
      document.documentElement.getAttribute('data-theme') === 'dark';
    const hudLight = isDarkTheme ? palette.ink : palette.panel;

    ctx.save();
    if (s.shakeTimer > 0) {
      const mag = s.shakeTimer * 22;
      ctx.translate(Math.sin(elapsed * 70) * mag, Math.cos(elapsed * 55) * mag * 0.7);
    }

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, palette.space);
    bgGrad.addColorStop(1, biome.skyTop);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Scrolling parallax grid
    const scrollFar = (s.distance * 0.35) % 80;
    ctx.save();
    ctx.strokeStyle = palette.cyan;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1;
    for (let x = -scrollFar; x < w + 80; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, CEIL_Y);
      ctx.lineTo(x, FLOOR_Y);
      ctx.stroke();
    }
    for (let y = CEIL_Y + 58; y < FLOOR_Y; y += 58) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    // Ceiling & floor rails
    ctx.fillStyle = palette.space;
    ctx.fillRect(0, 0, w, CEIL_Y);
    ctx.fillRect(0, FLOOR_Y, w, h - FLOOR_Y);

    ctx.fillStyle = palette.emerald;
    ctx.fillRect(0, CEIL_Y - 4, w, 4);
    ctx.fillRect(0, FLOOR_Y, w, 4);

    // Moving stripe ticks on rails
    const scrollNear = s.distance % 60;
    ctx.fillStyle = palette.cyan;
    for (let x = -scrollNear; x < w + 60; x += 60) {
      ctx.fillRect(x, CEIL_Y - 12, 22, 4);
      ctx.fillRect(x, FLOOR_Y + 8, 22, 4);
    }

    // Progress bar inside ceiling
    const barX = 120;
    const barW = w - 240;
    const barY = 24;
    ctx.fillStyle = palette.space;
    drawRoundRect(ctx, barX, barY, barW, 12, 6);
    ctx.fill();
    ctx.strokeStyle = palette.panelBorder;
    ctx.lineWidth = 1.5;
    drawRoundRect(ctx, barX, barY, barW, 12, 6);
    ctx.stroke();

    const pct = Math.max(0, Math.min(1, s.distance / s.courseLength));
    ctx.fillStyle = s.hyperBoostTimer > 0 ? palette.gold : palette.emerald;
    drawRoundRect(ctx, barX, barY, Math.max(10, barW * pct), 12, 6);
    ctx.fill();

    // Quiz gate markers on progress bar
    for (const ob of s.obstacles) {
      if (ob.kind !== 'quiz-gate') continue;
      const gx = barX + (ob.x / s.courseLength) * barW;
      ctx.fillStyle = ob.hit ? palette.emerald : palette.gold;
      ctx.beginPath();
      ctx.arc(gx, barY + 6, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = 'bold 11px Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = hudLight;
    ctx.fillText(`JARAK ${Math.round(pct * 100)}%`, 24, 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = s.shieldMode === 'light' ? palette.cyan : palette.amber;
    ctx.fillText(
      s.shieldMode === 'light' ? 'PERISAI: RINGAN' : 'PERISAI: BERAT',
      w - 24,
      34,
    );

    // Finish portal
    const finishX = s.courseLength - s.distance + RUNNER_X;
    if (finishX > -40 && finishX < w + 60) {
      ctx.save();
      ctx.fillStyle = palette.emerald;
      ctx.globalAlpha = 0.35;
      drawRoundRect(ctx, finishX, CEIL_Y, 44, FLOOR_Y - CEIL_Y, 12);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 4;
      drawRoundRect(ctx, finishX, CEIL_Y, 44, FLOOR_Y - CEIL_Y, 12);
      ctx.stroke();
      ctx.font = '800 13px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = palette.gold;
      ctx.textAlign = 'center';
      ctx.fillText('TAMAT', finishX + 22, (CEIL_Y + FLOOR_Y) * 0.5);
    }

    // Obstacles
    for (let i = 0; i < s.obstacles.length; i += 1) {
      const ob = s.obstacles[i];
      const sx = ob.x - s.distance + RUNNER_X;
      if (sx > w + 40 || sx + ob.w < -40) continue;

      if (ob.kind === 'laser') {
        ctx.save();
        ctx.fillStyle = palette.crimson;
        ctx.globalAlpha = ob.hit ? 0.3 : 0.92;
        drawRoundRect(ctx, sx, ob.y, ob.w, ob.h, 8);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = palette.gold;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx + 6, ob.y + 6, ob.w - 12, ob.h - 12);
        ctx.save();
        ctx.translate(sx + ob.w * 0.5, ob.y + ob.h * 0.5);
        ctx.rotate(-Math.PI * 0.5);
        ctx.textAlign = 'center';
        ctx.font = '800 10px Inter, system-ui, sans-serif';
        ctx.fillStyle = hudLight;
        ctx.fillText('LASER', 0, 3);
        ctx.restore();
      } else if (ob.kind === 'gate-light' || ob.kind === 'gate-heavy') {
        const isLight = ob.kind === 'gate-light';
        const color = isLight ? palette.cyan : palette.amber;
        ctx.save();
        ctx.fillStyle = color;
        ctx.globalAlpha = ob.hit ? 0.14 : 0.46;
        ctx.fillRect(sx, ob.y, ob.w, ob.h);
        ctx.restore();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.strokeRect(sx, ob.y, ob.w, ob.h);

        ctx.save();
        ctx.translate(sx + ob.w * 0.5, ob.y + ob.h * 0.5);
        ctx.rotate(-Math.PI * 0.5);
        ctx.fillStyle = palette.space;
        ctx.globalAlpha = 0.78;
        drawRoundRect(ctx, -58, -10, 116, 20, 6);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.textAlign = 'center';
        ctx.font = '800 11px Plus Jakarta Sans, Inter, sans-serif';
        ctx.fillStyle = hudLight;
        ctx.fillText(isLight ? 'RINGAN (BIRU)' : 'BERAT (JINGGA)', 0, 4);
        ctx.restore();
      } else if (ob.kind === 'quiz-gate') {
        ctx.save();
        ctx.fillStyle = palette.gold;
        ctx.globalAlpha = ob.hit ? 0.08 : 0.25;
        ctx.fillRect(sx, ob.y, ob.w, ob.h);
        ctx.restore();
        ctx.strokeStyle = palette.gold;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(sx, ob.y, ob.w, ob.h);
        ctx.setLineDash([]);
        ctx.fillStyle = palette.gold;
        ctx.font = '800 13px Plus Jakarta Sans, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('?', sx + ob.w * 0.5, ob.y + ob.h * 0.5 + 4);
      }
    }

    // Energy Orbs
    for (let i = 0; i < s.orbs.length; i += 1) {
      const orb = s.orbs[i];
      if (orb.collected) continue;
      const sx = orb.x - s.distance + RUNNER_X;
      if (sx < -30 || sx > w + 30) continue;
      const pulse = 9 + Math.sin(orb.phase) * 2;
      ctx.save();
      ctx.fillStyle = palette.gold;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.arc(sx, orb.y, pulse + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = palette.gold;
      ctx.beginPath();
      ctx.arc(sx, orb.y, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hudLight;
      ctx.beginPath();
      ctx.arc(sx - 2, orb.y - 2, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Right-edge incoming obstacle warning badges
    for (let i = 0; i < s.obstacles.length; i += 1) {
      const ob = s.obstacles[i];
      if (ob.hit || ob.kind === 'quiz-gate') continue;
      const sx = ob.x - s.distance + RUNNER_X;
      if (sx > w && sx < w + 260) {
        const badgeY = Math.max(CEIL_Y + 20, Math.min(FLOOR_Y - 20, ob.y + ob.h * 0.5));
        const badgeColor =
          ob.kind === 'laser'
            ? palette.crimson
            : ob.kind === 'gate-light'
              ? palette.cyan
              : palette.amber;
        ctx.fillStyle = badgeColor;
        ctx.globalAlpha = 0.88;
        drawRoundRect(ctx, w - 58, badgeY - 10, 52, 20, 6);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = palette.space;
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          ob.kind === 'laser' ? 'LASER' : ob.kind === 'gate-light' ? 'BIRU' : 'JINGGA',
          w - 32,
          badgeY,
        );
      }
    }

    particlesRef.current.draw(ctx);

    // Runner avatar
    const blinkSkip = s.invulnTimer > 0 && s.hyperBoostTimer <= 0 && Math.floor(elapsed * 16) % 2 === 0;
    if (!blinkSkip) {
      const rx = RUNNER_X;
      const ry = s.runnerY;
      const cx = rx + RUNNER_SIZE * 0.5;
      const cy = ry + RUNNER_SIZE * 0.5;
      const modeColor =
        s.hyperBoostTimer > 0
          ? palette.gold
          : s.shieldMode === 'light'
            ? palette.cyan
            : palette.amber;

      // Shield ring
      ctx.save();
      ctx.strokeStyle = modeColor;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = s.hyperBoostTimer > 0 ? 4 : 3;
      ctx.beginPath();
      ctx.arc(cx, cy, RUNNER_SIZE * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Runner body
      ctx.fillStyle = modeColor;
      drawRoundRect(ctx, rx, ry, RUNNER_SIZE, RUNNER_SIZE, 9);
      ctx.fill();

      // Visor
      ctx.fillStyle = palette.space;
      drawRoundRect(ctx, rx + 14, ry + 7, 14, 10, 4);
      ctx.fill();
      ctx.fillStyle = hudLight;
      ctx.fillRect(rx + 21, ry + 9, 4, 4);

      // Gravity direction chevron
      ctx.fillStyle = palette.space;
      ctx.beginPath();
      if (s.gravityDir === 1) {
        ctx.moveTo(rx + 6, ry + 20);
        ctx.lineTo(rx + 12, ry + 26);
        ctx.lineTo(rx + 18, ry + 20);
      } else {
        ctx.moveTo(rx + 6, ry + 14);
        ctx.lineTo(rx + 12, ry + 8);
        ctx.lineTo(rx + 18, ry + 14);
      }
      ctx.closePath();
      ctx.fill();
    }

    // Short 1-line tip toast
    if (s.tipTimer > 0 && s.tipText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, s.tipTimer);
      ctx.fillStyle = palette.space;
      drawRoundRect(ctx, w * 0.5 - 235, h - 46, 470, 30, 10);
      ctx.fill();
      ctx.strokeStyle = palette.emerald;
      ctx.lineWidth = 1.5;
      drawRoundRect(ctx, w * 0.5 - 235, h - 46, 470, 30, 10);
      ctx.stroke();
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = hudLight;
      ctx.fillText(s.tipText, w * 0.5, h - 27);
      ctx.restore();
    }

    ctx.restore();
  }, [level.biomeKey]);

  const { canvasRef } = useGameCanvas({
    paused: paused || Boolean(activeGate) || Boolean(result),
    onUpdate,
    onDraw,
    onAutoPause: () => {
      if (!activeGate && !result) setPaused(true);
    },
  });

  return (
    <GameShell
      game={game}
      level={level}
      difficulty={difficulty}
      dlpMode={dlpMode}
      relaxMode={relaxMode}
      onToggleRelaxMode={() => setRelaxMode((prev) => !prev)}
      score={score}
      lives={lives}
      maxLives={diffConfig.lives}
      combo={combo}
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
      onRestart={resetGame}
      onExit={onExit}
      onChangeDifficulty={onChangeDifficulty}
      onNextLevel={onNextLevel}
      onSelectLevel={onSelectLevel}
      levelProgress={levelProgress}
      activeGate={activeGate}
      onAnswerGate={handleAnswerGate}
      result={result}
      extraHud={
        <div
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: shieldMode === 'light' ? 'var(--theme-f2-soft)' : 'var(--theme-f3-soft)',
            color: shieldMode === 'light' ? 'var(--theme-f2)' : 'var(--theme-f3)',
          }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{progressPct}%</span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={flipGravity}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tukar Graviti (Space)</span>
            </button>

            <button
              type="button"
              onClick={toggleShield}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold cursor-pointer transition-colors"
              style={{
                backgroundColor:
                  shieldMode === 'light' ? 'var(--theme-f2-soft)' : 'var(--theme-f3-soft)',
                borderColor: shieldMode === 'light' ? 'var(--theme-f2)' : 'var(--theme-f3)',
                color: shieldMode === 'light' ? 'var(--theme-f2)' : 'var(--theme-f3)',
              }}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Perisai: {shieldMode === 'light' ? 'Biru (Ringan)' : 'Jingga (Berat)'}
              </span>
            </button>
          </div>

          <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Ketik kanvas untuk tukar graviti | Shift/E untuk tukar perisai
          </span>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={() => flipGravity()}
        className="block h-auto w-full touch-none select-none cursor-pointer"
        aria-label="Kanvas permainan Pelari Kuantum"
      />
    </GameShell>
  );
}

export default CyberTuasGame;
