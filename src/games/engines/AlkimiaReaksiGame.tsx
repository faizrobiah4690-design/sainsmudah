import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Beaker, ChevronLeft, ChevronRight, ShieldAlert, Sparkles } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import { getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getClassificationWave, getLevelQuestions } from '../core/scienceFeed';
import {
  playCoin,
  playCorrect,
  playHit,
  playLevelStart,
  playWin,
  playWrong,
} from '../core/sound';
import { GAME_HEIGHT, GAME_WIDTH, useGameCanvas } from '../core/useGameCanvas';
import {
  DIFFICULTY_CONFIGS,
  type ClassificationWave,
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

const LANE_COUNT = 4;
const LANE_LEFT = 88;
const LANE_WIDTH = 156;
const LANE_CENTERS = [
  LANE_LEFT + LANE_WIDTH * 0.5,
  LANE_LEFT + LANE_WIDTH * 1.5,
  LANE_LEFT + LANE_WIDTH * 2.5,
  LANE_LEFT + LANE_WIDTH * 3.5,
];
const BEAKER_Y = 398;
const CATCH_Y_MIN = 362;
const CATCH_Y_MAX = 434;
const SPAWN_Y = 92;

type OrbKind = 'correct' | 'wrong' | 'stabilizer';

interface ReagentOrb {
  id: number;
  lane: number;
  y: number;
  speed: number;
  kind: OrbKind;
  label: string;
  phase: number;
}

interface FloatingNote {
  text: string;
  x: number;
  y: number;
  life: number;
  maxLife: number;
  positive: boolean;
}

interface SimState {
  phase: 'playing' | 'gate' | 'won' | 'lost';
  score: number;
  lives: number;
  maxLives: number;
  combo: number;
  beakerLane: number;
  beakerX: number;
  targetLane: number;
  recipeIdx: number;
  totalRecipes: number;
  recipeProgress: number;
  recipeTarget: number;
  totalCaught: number;
  totalNeeded: number;
  stability: number;
  orbs: ReagentOrb[];
  notes: FloatingNote[];
  spawnTimer: number;
  nextOrbId: number;
  rngState: number;
  shakeTimer: number;
  flashTimer: number;
  flashGood: boolean;
  tipText: string;
  tipTimer: number;
  gatesTriggered: number;
  maxGates: number;
  gateNextCatch: number;
  correctAnswers: number;
  totalQuestions: number;
  questionCursor: number;
  lastHudSync: number;
  liquidBubbleTime: number;
}

function nextRand(state: SimState): number {
  state.rngState = (state.rngState * 1664525 + 1013904223) >>> 0;
  return state.rngState / 4294967296;
}

function truncateLabel(text: string, maxLen = 16): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}.`;
}

function drawRoundedRect(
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

export function AlkimiaReaksiGame({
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
  const totalRecipes = level.levelNumber >= 8 ? 3 : 2;
  const waves = useMemo<ClassificationWave[]>(
    () =>
      Array.from({ length: totalRecipes }, (_, idx) =>
        getClassificationWave(level, idx),
      ),
    [level, totalRecipes],
  );

  const recipeTarget = Math.max(4, Math.min(6, 3 + Math.ceil(level.levelNumber / 4)));
  const totalNeeded = recipeTarget * totalRecipes;

  const [paused, setPaused] = useState(false);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diffConfig.lives);
  const [combo, setCombo] = useState(0);
  const [stability, setStability] = useState(55);
  const [recipeStep, setRecipeStep] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [activeLane, setActiveLane] = useState(1);
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);

  const particlesRef = useRef<ParticlePool>(new ParticlePool(48));
  const reportedRef = useRef(false);
  const wavesRef = useRef(waves);
  wavesRef.current = waves;
  const questionsRef = useRef(questions);
  questionsRef.current = questions;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const createInitialState = useCallback((): SimState => {
    const startLane = 1;
    return {
      phase: 'playing',
      score: 0,
      lives: diffConfig.lives,
      maxLives: diffConfig.lives,
      combo: 0,
      beakerLane: startLane,
      beakerX: LANE_CENTERS[startLane],
      targetLane: startLane,
      recipeIdx: 0,
      totalRecipes,
      recipeProgress: 0,
      recipeTarget,
      totalCaught: 0,
      totalNeeded,
      stability: 55,
      orbs: [],
      notes: [],
      spawnTimer: 0.45,
      nextOrbId: 1,
      rngState: (level.seed * 7919 + level.levelNumber * 3571 + 17) >>> 0,
      shakeTimer: 0,
      flashTimer: 0,
      flashGood: true,
      tipText: '',
      tipTimer: 0,
      gatesTriggered: 0,
      maxGates: Math.min(2, Math.max(1, Math.floor(totalRecipes))),
      gateNextCatch: Math.max(3, Math.floor(totalNeeded * 0.45)),
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      lastHudSync: 0,
      liquidBubbleTime: 0,
    };
  }, [diffConfig.lives, level.levelNumber, level.seed, recipeTarget, totalNeeded, totalRecipes]);

  const simRef = useRef<SimState>(createInitialState());

  const finishRun = useCallback(
    (won: boolean) => {
      const s = simRef.current;
      if (reportedRef.current) return;
      reportedRef.current = true;
      s.phase = won ? 'won' : 'lost';
      s.orbs = [];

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

      if (won) {
        playWin();
      } else {
        playWrong();
      }

      setScore(runResult.score);
      setLives(s.lives);
      setCombo(s.combo);
      setStability(Math.round(s.stability));
      setCaughtCount(s.totalCaught);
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
    setStability(55);
    setRecipeStep(0);
    setCaughtCount(0);
    setActiveLane(fresh.beakerLane);
    playLevelStart();
  }, [createInitialState]);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const moveBeakerToLane = useCallback((lane: number) => {
    const clamped = Math.max(0, Math.min(LANE_COUNT - 1, lane));
    simRef.current.targetLane = clamped;
    simRef.current.beakerLane = clamped;
    setActiveLane(clamped);
  }, []);

  const shiftLane = useCallback(
    (delta: number) => {
      const s = simRef.current;
      if (s.phase !== 'playing') return;
      moveBeakerToLane(s.targetLane + delta);
    },
    [moveBeakerToLane],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (paused || activeGate || result) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        shiftLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        shiftLane(1);
      } else if (e.key >= '1' && e.key <= '4') {
        moveBeakerToLane(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGate, moveBeakerToLane, paused, result, shiftLane]);

  const triggerScienceGate = useCallback(() => {
    const s = simRef.current;
    if (s.phase !== 'playing') return;
    const pool = questionsRef.current;
    if (pool.length === 0) return;
    const q = pool[s.questionCursor % pool.length];
    s.questionCursor += 1;
    s.gatesTriggered += 1;
    s.phase = 'gate';
    setActiveGate(q);
  }, []);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const s = simRef.current;
      s.totalQuestions += 1;
      setActiveGate(null);
      if (correct) {
        s.correctAnswers += 1;
        s.lives = Math.min(s.maxLives, s.lives + 1);
        s.stability = Math.min(100, s.stability + 25);
        s.score += Math.round(180 * diffConfig.scoreMultiplier);
        s.combo += 1;
        s.tipText = 'Penstabil Makmal aktif! +1 nyawa & +25% kestabilan.';
        s.tipTimer = 2.6;
        playCorrect();
        particlesRef.current.burst(s.beakerX, BEAKER_Y - 12, readGamePalette().gold, 14, 150, 180, 5, 0.55);
      } else {
        s.combo = 0;
        s.stability = Math.max(20, s.stability - 10);
        s.tipText = 'Kestabilan menurun sedikit. Semak label sebelum tangkap!';
        s.tipTimer = 2.6;
        playWrong();
      }
      s.phase = 'playing';
      s.gateNextCatch = s.totalCaught + Math.max(5, Math.ceil(totalNeeded * 0.45));
      setLives(s.lives);
      setScore(Math.round(s.score));
      setCombo(s.combo);
      setStability(Math.round(s.stability));
    },
    [diffConfig.scoreMultiplier, totalNeeded],
  );

  const handleCanvasPointer = useCallback(
    (clientX: number, rect: DOMRect) => {
      if (paused || activeGate || result) return;
      const ratio = (clientX - rect.left) / Math.max(1, rect.width);
      const gx = ratio * GAME_WIDTH;
      const laneFloat = (gx - LANE_LEFT) / LANE_WIDTH;
      const lane = Math.max(0, Math.min(LANE_COUNT - 1, Math.floor(laneFloat)));
      moveBeakerToLane(lane);
    },
    [activeGate, moveBeakerToLane, paused, result],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      particlesRef.current.update(dt);
      s.liquidBubbleTime += dt;

      if (s.shakeTimer > 0) s.shakeTimer = Math.max(0, s.shakeTimer - dt);
      if (s.flashTimer > 0) s.flashTimer = Math.max(0, s.flashTimer - dt);
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);

      for (let i = s.notes.length - 1; i >= 0; i -= 1) {
        const note = s.notes[i];
        note.life -= dt;
        note.y -= 42 * dt;
        if (note.life <= 0) {
          s.notes.splice(i, 1);
        }
      }

      if (s.phase !== 'playing') return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);

      // Smooth beaker glide
      const targetX = LANE_CENTERS[s.targetLane];
      s.beakerX += (targetX - s.beakerX) * Math.min(1, simDt * 16);

      const wave = wavesRef.current[Math.min(s.recipeIdx, wavesRef.current.length - 1)];
      const baseSpeed = (112 + level.levelNumber * 8 + s.recipeIdx * 16) * diffConfig.speed;
      const spawnInterval = Math.max(0.58, 1.32 / diffConfig.speed - level.levelNumber * 0.03);

      s.spawnTimer -= simDt;
      if (s.spawnTimer <= 0 && s.orbs.length < 7) {
        s.spawnTimer = spawnInterval;
        const lane = Math.floor(nextRand(s) * LANE_COUNT);
        const occupiedTop = s.orbs.some((o) => o.lane === lane && o.y < SPAWN_Y + 108);
        if (!occupiedTop) {
          const roll = nextRand(s);
          let kind: OrbKind = 'correct';
          let label = '';
          if (roll < 0.08 && s.lives < s.maxLives) {
            kind = 'stabilizer';
            label = 'PENSTABIL';
          } else if (roll < 0.56) {
            kind = 'correct';
            const pool = wave.correctItems;
            label = pool[Math.floor(nextRand(s) * pool.length)] ?? wave.correctLabel;
          } else {
            kind = 'wrong';
            const pool = wave.wrongItems;
            label = pool[Math.floor(nextRand(s) * pool.length)] ?? wave.wrongLabel;
          }

          s.orbs.push({
            id: s.nextOrbId++,
            lane,
            y: SPAWN_Y,
            speed: baseSpeed * (0.9 + nextRand(s) * 0.22),
            kind,
            label,
            phase: nextRand(s) * Math.PI * 2,
          });
        }
      }

      const palette = readGamePalette();

      for (let i = s.orbs.length - 1; i >= 0; i -= 1) {
        const orb = s.orbs[i];
        orb.y += orb.speed * simDt;
        orb.phase += simDt * 3.5;

        const orbX = LANE_CENTERS[orb.lane];
        const inCatchY = orb.y >= CATCH_Y_MIN && orb.y <= CATCH_Y_MAX;
        const inCatchX = Math.abs(orbX - s.beakerX) < 62;

        if (inCatchY && inCatchX) {
          s.orbs.splice(i, 1);

          if (orb.kind === 'stabilizer') {
            s.lives = Math.min(s.maxLives, s.lives + 1);
            s.stability = Math.min(100, s.stability + 20);
            s.score += Math.round(90 * diffConfig.scoreMultiplier);
            s.flashTimer = 0.22;
            s.flashGood = true;
            s.notes.push({
              text: '+1 NYAWA',
              x: orbX,
              y: BEAKER_Y - 26,
              life: 0.9,
              maxLife: 0.9,
              positive: true,
            });
            particlesRef.current.burst(orbX, BEAKER_Y - 10, palette.gold, 12, 140, 180, 5, 0.5);
            playCorrect();
          } else if (orb.kind === 'correct') {
            s.combo += 1;
            const bonus = Math.min(5, s.combo - 1) * 15;
            const pts = Math.round((80 + bonus) * diffConfig.scoreMultiplier);
            s.score += pts;
            s.stability = Math.min(100, s.stability + 9);
            s.recipeProgress += 1;
            s.totalCaught += 1;
            s.flashTimer = 0.16;
            s.flashGood = true;
            s.notes.push({
              text: `+${pts}${s.combo > 2 ? ` x${s.combo}` : ''}`,
              x: orbX,
              y: BEAKER_Y - 26,
              life: 0.85,
              maxLife: 0.85,
              positive: true,
            });
            particlesRef.current.burst(orbX, BEAKER_Y - 12, palette.emerald, 10, 130, 190, 4, 0.45);
            playCoin();

            if (
              s.gatesTriggered < s.maxGates &&
              s.totalCaught >= s.gateNextCatch &&
              s.totalCaught < s.totalNeeded
            ) {
              triggerScienceGate();
              break;
            }

            if (s.totalCaught >= s.totalNeeded) {
              s.score += Math.round(150 * diffConfig.scoreMultiplier);
              finishRun(true);
              return;
            }

            if (s.recipeProgress >= s.recipeTarget && s.recipeIdx < s.totalRecipes - 1) {
              s.recipeIdx += 1;
              s.recipeProgress = 0;
              const nextWave = wavesRef.current[s.recipeIdx];
              s.tipText = `Reaksi seterusnya! Kumpul ${nextWave.correctLabel}.`;
              s.tipTimer = 2.6;
              setRecipeStep(s.recipeIdx);
            }
          } else {
            s.combo = 0;
            s.lives -= 1;
            s.stability = Math.max(0, s.stability - 18);
            s.shakeTimer = 0.25;
            s.flashTimer = 0.25;
            s.flashGood = false;
            s.tipText = `${orb.label} ialah ${wave.wrongLabel}! Elakkan.`;
            s.tipTimer = 2.6;
            s.notes.push({
              text: 'SALAH!',
              x: orbX,
              y: BEAKER_Y - 26,
              life: 0.9,
              maxLife: 0.9,
              positive: false,
            });
            particlesRef.current.burst(orbX, BEAKER_Y - 12, palette.crimson, 12, 150, 210, 5, 0.45);
            playHit();

            if (s.lives <= 0) {
              finishRun(false);
              return;
            }
          }
          continue;
        }

        if (orb.y > GAME_HEIGHT + 36) {
          s.orbs.splice(i, 1);
          if (orb.kind === 'correct') {
            s.stability = Math.max(0, s.stability - 4);
          }
        }
      }

      s.lastHudSync += dt;
      if (s.lastHudSync >= 0.08) {
        s.lastHudSync = 0;
        setScore(Math.round(s.score));
        setLives(s.lives);
        setCombo(s.combo);
        setStability(Math.round(s.stability));
        setCaughtCount(s.totalCaught);
      }
    },
    [diffConfig.scoreMultiplier, diffConfig.speed, finishRun, level.levelNumber, triggerScienceGate],
  );

  const onDraw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, elapsed: number) => {
    const s = simRef.current;
    const palette = readGamePalette();
    const biome = getBiomeColors(level.biomeKey, palette);
    const wave = wavesRef.current[Math.min(s.recipeIdx, wavesRef.current.length - 1)];
    const isDarkTheme =
      typeof document !== 'undefined' &&
      document.documentElement.getAttribute('data-theme') === 'dark';
    const hudLight = isDarkTheme ? palette.ink : palette.panel;

    ctx.save();
    if (s.shakeTimer > 0) {
      const mag = s.shakeTimer * 22;
      ctx.translate(Math.sin(elapsed * 65) * mag, Math.cos(elapsed * 53) * mag * 0.6);
    }

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, biome.skyTop);
    bgGrad.addColorStop(1, palette.space);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle lab grid
    ctx.save();
    ctx.strokeStyle = palette.panelBorder;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 70; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    // Lab bench floor
    ctx.fillStyle = palette.space;
    ctx.fillRect(0, 428, w, 52);
    ctx.fillStyle = palette.panelBorder;
    ctx.fillRect(0, 428, w, 3);

    // 4 glass reagent chutes
    for (let lane = 0; lane < LANE_COUNT; lane += 1) {
      const lx = LANE_LEFT + lane * LANE_WIDTH + 10;
      const lw = LANE_WIDTH - 20;
      const active = lane === s.targetLane;

      ctx.save();
      ctx.fillStyle = active ? palette.cyan : palette.panel;
      ctx.globalAlpha = active ? 0.16 : 0.08;
      drawRoundedRect(ctx, lx, 74, lw, 354, 16);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = active ? palette.emerald : palette.panelBorder;
      ctx.globalAlpha = active ? 0.65 : 0.25;
      ctx.lineWidth = active ? 2.5 : 1.5;
      drawRoundedRect(ctx, lx, 74, lw, 354, 16);
      ctx.stroke();
      ctx.restore();

      // Top dispensing nozzle
      ctx.fillStyle = palette.space;
      drawRoundedRect(ctx, lx + lw * 0.5 - 22, 66, 44, 14, 6);
      ctx.fill();
      ctx.fillStyle = active ? palette.emerald : palette.cyan;
      ctx.fillRect(lx + lw * 0.5 - 12, 76, 24, 4);

      // Lane number badge on bench
      ctx.fillStyle = active ? palette.emerald : palette.panelBorder;
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`L${lane + 1}`, LANE_CENTERS[lane], 456);
    }

    // Top recipe mission banner
    ctx.save();
    ctx.fillStyle = palette.space;
    ctx.globalAlpha = 0.88;
    drawRoundedRect(ctx, 20, 12, w - 40, 48, 14);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = palette.emerald;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 20, 12, w - 40, 48, 14);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = 'bold 12px Plus Jakarta Sans, Inter, sans-serif';
    ctx.fillStyle = palette.emerald;
    ctx.fillText(`REAKSI ${s.recipeIdx + 1}/${s.totalRecipes} · KUMPUL:`, 36, 32);

    ctx.font = '800 14px Plus Jakarta Sans, Inter, sans-serif';
    ctx.fillStyle = hudLight;
    ctx.fillText(wave.correctLabel.toUpperCase(), 36, 50);

    ctx.textAlign = 'center';
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillStyle = isDarkTheme ? palette.crimson : palette.gold;
    ctx.fillText(`ELAK: ${wave.wrongLabel}`, w * 0.52, 41);

    // Stability / pH Gauge on top right
    const barX = w - 210;
    const barY = 29;
    const barW = 166;
    const barH = 14;
    ctx.textAlign = 'right';
    ctx.font = 'bold 11px Inter, system-ui, sans-serif';
    ctx.fillStyle = palette.gold;
    ctx.fillText(`KESTABILAN ${Math.round(s.stability)}%`, barX + barW, 24);
    ctx.fillStyle = palette.bgCanvas;
    drawRoundedRect(ctx, barX, barY, barW, barH, 7);
    ctx.fill();
    ctx.strokeStyle = palette.panelBorder;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, barX, barY, barW, barH, 7);
    ctx.stroke();
    const fillW = Math.max(8, (Math.max(0, Math.min(100, s.stability)) / 100) * barW);
    ctx.fillStyle =
      s.stability >= 60 ? palette.emerald : s.stability >= 35 ? palette.gold : palette.crimson;
    drawRoundedRect(ctx, barX, barY, fillW, barH, 7);
    ctx.fill();

    // Reagent orbs
    for (let i = 0; i < s.orbs.length; i += 1) {
      const orb = s.orbs[i];
      const ox = LANE_CENTERS[orb.lane];
      const oy = orb.y;

      const orbColor =
        orb.kind === 'stabilizer'
          ? palette.gold
          : diffConfig.hintVisible
            ? orb.kind === 'correct'
              ? palette.emerald
              : palette.crimson
            : palette.cyan;

      const dispLabel = truncateLabel(orb.label, 15);
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      const textW = ctx.measureText(dispLabel).width;
      const pillW = Math.max(78, Math.min(132, textW + 24));
      const pillH = 34;

      // Outer ring pulse
      ctx.save();
      ctx.fillStyle = orbColor;
      ctx.globalAlpha = 0.24 + Math.sin(orb.phase) * 0.08;
      drawRoundedRect(ctx, ox - pillW * 0.5 - 5, oy - pillH * 0.5 - 5, pillW + 10, pillH + 10, 18);
      ctx.fill();
      ctx.restore();

      // Orb body (neutral crisp color so player MUST classify by label!)
      ctx.fillStyle = orb.kind === 'stabilizer' ? palette.gold : palette.bgSurface;
      drawRoundedRect(ctx, ox - pillW * 0.5, oy - pillH * 0.5, pillW, pillH, 16);
      ctx.fill();

      ctx.strokeStyle = orbColor;
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, ox - pillW * 0.5, oy - pillH * 0.5, pillW, pillH, 16);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = orb.kind === 'stabilizer' ? palette.space : palette.inkPrimary;
      ctx.fillText(dispLabel, ox, oy + 0.5);
      ctx.textBaseline = 'alphabetic';
    }

    // Magnetic reaction beaker
    const bx = s.beakerX;
    const by = BEAKER_Y;
    const bw = 96;

    // Magnetic rails pad
    ctx.fillStyle = palette.emerald;
    drawRoundedRect(ctx, bx - 54, by + 24, 108, 10, 5);
    ctx.fill();

    // Liquid inside beaker
    ctx.save();
    ctx.fillStyle = s.flashTimer > 0 && !s.flashGood ? palette.crimson : palette.emerald;
    ctx.globalAlpha = 0.72;
    drawRoundedRect(ctx, bx - bw * 0.42, by - 4, bw * 0.84, 30, 8);
    ctx.fill();
    ctx.restore();

    // Bubbles inside liquid
    ctx.fillStyle = hudLight;
    for (let b = 0; b < 4; b += 1) {
      const bubbleX = bx - 26 + b * 17 + Math.sin(s.liquidBubbleTime * 3 + b) * 3;
      const bubbleY = by + 18 - ((s.liquidBubbleTime * 22 + b * 9) % 20);
      ctx.beginPath();
      ctx.arc(bubbleX, bubbleY, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Beaker glass rim & walls
    ctx.strokeStyle = hudLight;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(bx - bw * 0.5, by - 26);
    ctx.lineTo(bx - bw * 0.44, by + 24);
    ctx.lineTo(bx + bw * 0.44, by + 24);
    ctx.lineTo(bx + bw * 0.5, by - 26);
    ctx.stroke();

    // Rim lip
    ctx.fillStyle = palette.cyan;
    drawRoundedRect(ctx, bx - bw * 0.54, by - 30, bw * 1.08, 6, 3);
    ctx.fill();

    // Catch progress label on beaker
    ctx.save();
    ctx.fillStyle = palette.space;
    ctx.globalAlpha = 0.7;
    drawRoundedRect(ctx, bx - 26, by + 2, 52, 18, 6);
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center';
    ctx.font = '800 12px Inter, system-ui, sans-serif';
    ctx.fillStyle = hudLight;
    ctx.fillText(`${s.totalCaught}/${s.totalNeeded}`, bx, by + 15);

    // Floating score notes
    for (let i = 0; i < s.notes.length; i += 1) {
      const n = s.notes[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, n.life / n.maxLife);
      ctx.font = '800 15px Plus Jakarta Sans, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = n.positive ? palette.gold : palette.crimson;
      ctx.fillText(n.text, n.x, n.y);
      ctx.restore();
    }

    // One-line science tip toast
    if (s.tipTimer > 0 && s.tipText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, s.tipTimer);
      ctx.fillStyle = palette.space;
      drawRoundedRect(ctx, w * 0.5 - 230, 80, 460, 30, 10);
      ctx.fill();
      ctx.strokeStyle = s.flashGood ? palette.emerald : palette.crimson;
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, w * 0.5 - 230, 80, 460, 30, 10);
      ctx.stroke();
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = hudLight;
      ctx.fillText(truncateLabel(s.tipText, 64), w * 0.5, 99);
      ctx.restore();
    }

    particlesRef.current.draw(ctx);

    // Edge flash feedback
    if (s.flashTimer > 0) {
      ctx.save();
      ctx.strokeStyle = s.flashGood ? palette.emerald : palette.crimson;
      ctx.globalAlpha = Math.min(0.65, s.flashTimer * 2.5);
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, w - 10, h - 10);
      ctx.restore();
    }

    ctx.restore();
  }, [diffConfig.hintVisible, level.biomeKey]);

  const { canvasRef } = useGameCanvas({
    paused: paused || Boolean(activeGate) || Boolean(result),
    onUpdate,
    onDraw,
    onAutoPause: () => {
      if (!activeGate && !result) setPaused(true);
    },
  });

  const currentWave = waves[Math.min(recipeStep, waves.length - 1)];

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
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Beaker className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {caughtCount}/{totalNeeded} · {stability}%
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1"
              style={{
                backgroundColor: 'var(--success-soft)',
                color: 'var(--success)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Kumpul: {currentWave.correctLabel}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1"
              style={{
                backgroundColor: 'var(--danger-soft)',
                color: 'var(--danger)',
              }}
            >
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              Elak: {currentWave.wrongLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => shiftLane(-1)}
              aria-label="Gerak ke kiri"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            {[0, 1, 2, 3].map((lane) => {
              const selected = activeLane === lane;
              return (
                <button
                  key={lane}
                  type="button"
                  onClick={() => moveBeakerToLane(lane)}
                  className="min-h-[44px] min-w-[44px] rounded-xl border px-3 text-xs font-extrabold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: selected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  }}
                >
                  L{lane + 1}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => shiftLane(1)}
              aria-label="Gerak ke kanan"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          handleCanvasPointer(e.clientX, rect);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' || e.buttons === 1) {
            const rect = e.currentTarget.getBoundingClientRect();
            handleCanvasPointer(e.clientX, rect);
          }
        }}
        className="block h-auto w-full touch-none select-none cursor-pointer"
        aria-label="Kanvas permainan Makmal Alkimia"
      />
    </GameShell>
  );
}

export default AlkimiaReaksiGame;
