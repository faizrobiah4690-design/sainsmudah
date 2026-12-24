import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Beaker, ChevronLeft, ChevronRight, ShieldAlert, Sparkles } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  createAmbientField,
  createJuiceState,
  createSquash,
  drawPopups,
  drawScreenVignette,
  impulseSquash,
  spawnPopup,
  stepJuice,
  stepSquash,
  triggerHitstop,
  triggerScreenFlash,
  updateAndDrawAmbient,
  addFever,
  addTrauma,
  type AmbientField,
  type JuiceState,
  type SquashSpring,
} from '../core/juice';
import { getBiomeAtmosphere, getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getClassificationWave, getLevelQuestions } from '../core/scienceFeed';
import {
  playCoin,
  playCombo,
  playCorrect,
  playFever,
  playHit,
  playLevelStart,
  playSplash,
  playTelegraph,
  playWin,
  playWrong,
  unlockAudio,
} from '../core/sound';
import { GAME_HEIGHT, GAME_WIDTH, useGameCanvas } from '../core/useGameCanvas';
import {
  drawCapsulePill,
  drawDangerTelegraph,
  drawExpressiveEyes,
  drawFeverBanner,
  drawGlowOrb,
  drawStarShape,
} from '../core/visuals';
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
const BEAKER_Y = 394;
const CATCH_Y_MIN = 356;
const CATCH_Y_MAX = 434;
const SPAWN_Y = 92;

type OrbKind = 'correct' | 'wrong' | 'stabilizer' | 'catalyst' | 'acid';

interface ReagentOrb {
  id: number;
  lane: number;
  xOffset: number;
  y: number;
  speed: number;
  kind: OrbKind;
  label: string;
  phase: number;
  swayAmp: number;
  swayFreq: number;
}

interface AcidTelegraph {
  lane: number;
  timer: number;
  duration: number;
}

interface SplashDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  life: number;
  maxLife: number;
}

interface SimState {
  phase: 'playing' | 'gate' | 'won' | 'lost';
  score: number;
  lives: number;
  maxLives: number;
  combo: number;
  beakerLane: number;
  beakerX: number;
  beakerVx: number;
  beakerTilt: number;
  targetLane: number;
  recipeIdx: number;
  totalRecipes: number;
  recipeProgress: number;
  recipeTarget: number;
  totalCaught: number;
  totalNeeded: number;
  stability: number;
  orbs: ReagentOrb[];
  telegraphs: AcidTelegraph[];
  splashes: SplashDrop[];
  spawnTimer: number;
  acidCooldown: number;
  catalystCooldown: number;
  nextOrbId: number;
  rngState: number;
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
  stageFlashTimer: number;
  beakerMood: 'happy' | 'focused' | 'hurt' | 'excited';
  beakerMoodTimer: number;
  juice: JuiceState;
  squash: SquashSpring;
}

function nextRand(state: SimState): number {
  state.rngState = (state.rngState * 1664525 + 1013904223) >>> 0;
  return state.rngState / 4294967296;
}

function truncateLabel(text: string, maxLen = 15): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}.`;
}

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

function spawnSplashBurst(
  state: SimState,
  x: number,
  y: number,
  color: string,
  count: number,
): void {
  for (let i = 0; i < count; i += 1) {
    const spread = (nextRand(state) - 0.5) * 2;
    state.splashes.push({
      x: x + spread * 18,
      y,
      vx: spread * 135 + (nextRand(state) - 0.5) * 40,
      vy: -95 - nextRand(state) * 125,
      r: 2.5 + nextRand(state) * 3.5,
      color,
      life: 0.42 + nextRand(state) * 0.25,
      maxLife: 0.67,
    });
  }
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
  const totalRecipes = level.levelNumber >= 7 ? 3 : 2;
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
  const [overlayOpen, setOverlayOpen] = useState(true);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const overlayOpenRef = useRef(overlayOpen);
  overlayOpenRef.current = overlayOpen;
  const activeGateRef = useRef<ScienceGateQuestion | null>(null);
  const resultRef = useRef<GameRunResult | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diffConfig.lives);
  const [combo, setCombo] = useState(0);
  const [stability, setStability] = useState(55);
  const [recipeStep, setRecipeStep] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [activeLane, setActiveLane] = useState(1);
  const [feverActive, setFeverActive] = useState(false);
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);
  activeGateRef.current = activeGate;
  resultRef.current = result;

  const particlesRef = useRef<ParticlePool>(new ParticlePool(128));
  const ambientRef = useRef<AmbientField | null>(null);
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
      beakerVx: 0,
      beakerTilt: 0,
      targetLane: startLane,
      recipeIdx: 0,
      totalRecipes,
      recipeProgress: 0,
      recipeTarget,
      totalCaught: 0,
      totalNeeded,
      stability: level.levelNumber >= 7 ? 52 : 60,
      orbs: [],
      telegraphs: [],
      splashes: [],
      spawnTimer: 0.42,
      acidCooldown: level.levelNumber >= 7 ? 4.2 : 999,
      catalystCooldown: level.levelNumber >= 4 ? 7.5 : 999,
      nextOrbId: 1,
      rngState: (level.seed * 7919 + level.levelNumber * 3571 + 17) >>> 0,
      flashGood: true,
      tipText:
        level.levelNumber >= 7
          ? 'Awas muncung merah: Asid Meruap akan tumpah!'
          : level.levelNumber >= 4
            ? 'Titisan bergoyang! Cari Kelalang Mangkin Emas!'
            : '',
      tipTimer: level.levelNumber >= 4 ? 3.2 : 0,
      gatesTriggered: 0,
      maxGates: Math.min(2, Math.max(1, totalRecipes - 1)),
      gateNextCatch: Math.max(3, Math.floor(totalNeeded * 0.45)),
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      lastHudSync: 0,
      liquidBubbleTime: 0,
      stageFlashTimer: 0,
      beakerMood: 'focused',
      beakerMoodTimer: 0,
      juice: createJuiceState(),
      squash: createSquash(),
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
      s.telegraphs = [];

      const palette = readGamePalette();
      if (won) {
        particlesRef.current.confetti(
          GAME_WIDTH * 0.5,
          GAME_HEIGHT * 0.35,
          [palette.emerald, palette.gold, palette.cyan, palette.fever],
          42,
        );
      }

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
      setStability(Math.round(s.stability));
      setCaughtCount(s.totalCaught);
      setFeverActive(false);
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
    ambientRef.current = null;
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    setScore(0);
    setLives(fresh.lives);
    setCombo(0);
    setStability(Math.round(fresh.stability));
    setRecipeStep(0);
    setCaughtCount(0);
    setFeverActive(false);
    setActiveLane(fresh.beakerLane);
    playLevelStart();
  }, [createInitialState]);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const moveBeakerToLane = useCallback((lane: number) => {
    unlockAudio();
    const clamped = Math.max(0, Math.min(LANE_COUNT - 1, lane));
    const s = simRef.current;
    if (clamped !== s.targetLane) {
      impulseSquash(s.squash, 1.12, 0.9);
    }
    s.targetLane = clamped;
    s.beakerLane = clamped;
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
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return;
      if (paused || overlayOpen || activeGate || result) return;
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
  }, [activeGate, moveBeakerToLane, overlayOpen, paused, result, shiftLane]);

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
      const palette = readGamePalette();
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
        s.beakerMood = 'excited';
        s.beakerMoodTimer = 1.6;
        spawnPopup(s.juice, s.beakerX, BEAKER_Y - 40, '+1 NYAWA', palette.gold, 1.15);
        triggerScreenFlash(s.juice, palette.emerald, 0.25);
        impulseSquash(s.squash, 1.24, 0.78);
        particlesRef.current.ring(s.beakerX, BEAKER_Y - 12, palette.gold, 62, 0.45);
        particlesRef.current.burst(s.beakerX, BEAKER_Y - 12, palette.gold, 16, 170, 180, 5, 0.55, 'star');
        playCorrect();
      } else {
        s.combo = 0;
        s.stability = Math.max(15, s.stability - 12);
        s.tipText = 'Kestabilan menurun sedikit. Semak label sebelum tangkap!';
        s.tipTimer = 2.6;
        s.beakerMood = 'hurt';
        s.beakerMoodTimer = 0.9;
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
      if (paused || overlayOpen || activeGate || result) return;
      const ratio = (clientX - rect.left) / Math.max(1, rect.width);
      const gx = ratio * GAME_WIDTH;
      const laneFloat = (gx - LANE_LEFT) / LANE_WIDTH;
      const lane = Math.max(0, Math.min(LANE_COUNT - 1, Math.floor(laneFloat)));
      moveBeakerToLane(lane);
    },
    [activeGate, moveBeakerToLane, overlayOpen, paused, result],
  );

  const advanceRecipeIfNeeded = useCallback(
    (s: SimState, palette: ReturnType<typeof readGamePalette>) => {
      if (s.totalCaught >= s.totalNeeded) {
        s.score += Math.round(180 * diffConfig.scoreMultiplier);
        finishRun(true);
        return true;
      }
      if (s.recipeProgress >= s.recipeTarget && s.recipeIdx < s.totalRecipes - 1) {
        s.recipeIdx += 1;
        s.recipeProgress = 0;
        s.stageFlashTimer = 0.6;
        const nextWave = wavesRef.current[s.recipeIdx];
        s.tipText = `Sintesis ${s.recipeIdx + 1}/${s.totalRecipes}! Kumpul ${nextWave.correctLabel}.`;
        s.tipTimer = 2.9;
        s.beakerMood = 'excited';
        s.beakerMoodTimer = 1.5;
        particlesRef.current.confetti(
          s.beakerX,
          BEAKER_Y - 40,
          [palette.emerald, palette.cyan, palette.gold, palette.violet],
          28,
        );
        spawnPopup(
          s.juice,
          GAME_WIDTH * 0.5,
          170,
          `TAHAP ${s.recipeIdx + 1}!`,
          palette.fever,
          1.35,
          1.2,
        );
        playFever();
        setRecipeStep(s.recipeIdx);
      }
      return false;
    },
    [diffConfig.scoreMultiplier, finishRun],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      const palette = readGamePalette();
      particlesRef.current.update(dt);
      s.liquidBubbleTime += dt;
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);
      if (s.stageFlashTimer > 0) s.stageFlashTimer = Math.max(0, s.stageFlashTimer - dt);
      if (s.beakerMoodTimer > 0) {
        s.beakerMoodTimer = Math.max(0, s.beakerMoodTimer - dt);
        if (s.beakerMoodTimer <= 0) {
          s.beakerMood = s.juice.feverActive ? 'excited' : 'focused';
        }
      }

      // Update splash droplets even during hitstop
      for (let i = s.splashes.length - 1; i >= 0; i -= 1) {
        const d = s.splashes[i];
        d.life -= dt;
        d.vy += 420 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.life <= 0) s.splashes.splice(i, 1);
      }

      stepSquash(s.squash, dt, 240, 16);
      const hitstopActive = stepJuice(s.juice, dt, 10);
      if (hitstopActive || s.phase !== 'playing') return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);

      // Physics-tilting Magnetic Beaker glide
      const targetX = LANE_CENTERS[s.targetLane];
      const prevX = s.beakerX;
      s.beakerX += (targetX - s.beakerX) * Math.min(1, simDt * 16);
      const instVx = simDt > 0 ? (s.beakerX - prevX) / simDt : 0;
      s.beakerVx += (instVx - s.beakerVx) * Math.min(1, simDt * 14);
      const desiredTilt = Math.max(-0.22, Math.min(0.22, s.beakerVx * 0.00038));
      s.beakerTilt += (desiredTilt - s.beakerTilt) * Math.min(1, simDt * 12);

      const wave = wavesRef.current[Math.min(s.recipeIdx, wavesRef.current.length - 1)];
      const baseSpeed = (114 + level.levelNumber * 8.5 + s.recipeIdx * 18) * diffConfig.speed;
      const spawnInterval = Math.max(0.56, 1.3 / diffConfig.speed - level.levelNumber * 0.028);

      // L7-L11 Telegraphed Volatile Acid Spills
      if (level.levelNumber >= 7) {
        s.acidCooldown -= simDt;
        if (s.acidCooldown <= 0 && s.telegraphs.length < 1) {
          const acidLane = Math.floor(nextRand(s) * LANE_COUNT);
          s.telegraphs.push({ lane: acidLane, timer: 0, duration: 0.9 });
          s.acidCooldown = Math.max(3.4, 5.8 - (level.levelNumber - 7) * 0.45);
          playTelegraph();
        }
      }

      // Advance acid telegraphs -> spawn rapid volatile acid spill
      for (let i = s.telegraphs.length - 1; i >= 0; i -= 1) {
        const tg = s.telegraphs[i];
        tg.timer += simDt;
        if (tg.timer >= tg.duration) {
          s.telegraphs.splice(i, 1);
          s.orbs.push({
            id: s.nextOrbId++,
            lane: tg.lane,
            xOffset: 0,
            y: SPAWN_Y - 4,
            speed: baseSpeed * 1.95,
            kind: 'acid',
            label: 'ASID!',
            phase: 0,
            swayAmp: 0,
            swayFreq: 0,
          });
        }
      }

      // L4-L11 Catalyst Golden Flask timer
      if (level.levelNumber >= 4) {
        s.catalystCooldown -= simDt;
      }

      // Regular reagent spawn
      s.spawnTimer -= simDt;
      if (s.spawnTimer <= 0 && s.orbs.length < 8) {
        s.spawnTimer = spawnInterval;
        const lane = Math.floor(nextRand(s) * LANE_COUNT);
        const occupiedTop =
          s.orbs.some((o) => o.lane === lane && o.y < SPAWN_Y + 104) ||
          s.telegraphs.some((tg) => tg.lane === lane);

        if (!occupiedTop) {
          let kind: OrbKind = 'correct';
          let label = '';

          if (level.levelNumber >= 4 && s.catalystCooldown <= 0) {
            kind = 'catalyst';
            label = 'MANGKIN';
            s.catalystCooldown = 9.5 + nextRand(s) * 4;
          } else {
            const roll = nextRand(s);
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
          }

          const hasSway = level.levelNumber >= 4;
          s.orbs.push({
            id: s.nextOrbId++,
            lane,
            xOffset: 0,
            y: SPAWN_Y,
            speed: baseSpeed * (kind === 'catalyst' ? 1.06 : 0.9 + nextRand(s) * 0.22),
            kind,
            label,
            phase: nextRand(s) * Math.PI * 2,
            swayAmp: hasSway ? 10 + nextRand(s) * 10 : 0,
            swayFreq: hasSway ? 2.2 + nextRand(s) * 1.4 : 0,
          });
        }
      }

      const isFever = s.juice.feverActive;
      const catchHalfW = isFever ? 78 : 62;
      const liquidColor = isFever
        ? palette.fever
        : s.recipeIdx === 0
          ? palette.emerald
          : s.recipeIdx === 1
            ? palette.cyan
            : palette.violet;

      for (let i = s.orbs.length - 1; i >= 0; i -= 1) {
        const orb = s.orbs[i];
        orb.y += orb.speed * simDt;
        orb.phase += simDt * 3.5;

        // L4+ Sine-drift sway
        if (orb.swayAmp > 0) {
          orb.xOffset = Math.sin(orb.phase * orb.swayFreq * 0.5) * orb.swayAmp;
        }

        // Catalyst Fever gently magnetizes nearby correct & catalyst droplets
        if (isFever && (orb.kind === 'correct' || orb.kind === 'catalyst') && orb.y > 235) {
          const baseOrbX = LANE_CENTERS[orb.lane] + orb.xOffset;
          const dx = s.beakerX - baseOrbX;
          if (Math.abs(dx) < 175) {
            orb.xOffset += dx * Math.min(1, simDt * 2.6);
          }
        }

        const orbX = LANE_CENTERS[orb.lane] + orb.xOffset;
        const pan = panFromX(orbX);
        const inCatchY = orb.y >= CATCH_Y_MIN && orb.y <= CATCH_Y_MAX;
        const inCatchX = Math.abs(orbX - s.beakerX) < catchHalfW;

        if (inCatchY && inCatchX) {
          s.orbs.splice(i, 1);

          if (orb.kind === 'catalyst') {
            s.combo += 2;
            const bonusCatch = Math.min(2, s.totalNeeded - s.totalCaught);
            s.recipeProgress += bonusCatch;
            s.totalCaught += bonusCatch;
            s.stability = Math.min(100, s.stability + 22);
            const pts = Math.round(240 * diffConfig.scoreMultiplier);
            s.score += pts;
            s.flashGood = true;
            s.beakerMood = 'excited';
            s.beakerMoodTimer = 1.6;
            const triggered = addFever(s.juice, 0.55, 7.5);
            if (triggered || s.juice.feverActive) {
              playFever();
            } else {
              playCorrect(pan);
            }
            playSplash(pan);
            impulseSquash(s.squash, 1.3, 0.74);
            addTrauma(s.juice, 0.25);
            triggerScreenFlash(s.juice, palette.fever, 0.22);
            spawnSplashBurst(s, orbX, BEAKER_Y - 12, palette.gold, 10);
            particlesRef.current.ring(orbX, BEAKER_Y - 10, palette.gold, 56, 0.42);
            particlesRef.current.burst(orbX, BEAKER_Y - 12, palette.gold, 18, 175, 190, 5, 0.55, 'star');
            spawnPopup(s.juice, orbX, BEAKER_Y - 40, 'MANGKIN +2!', palette.fever, 1.25);

            if (advanceRecipeIfNeeded(s, palette)) return;
            continue;
          }

          if (orb.kind === 'stabilizer') {
            s.lives = Math.min(s.maxLives, s.lives + 1);
            s.stability = Math.min(100, s.stability + 20);
            s.score += Math.round(90 * diffConfig.scoreMultiplier);
            s.flashGood = true;
            s.beakerMood = 'happy';
            s.beakerMoodTimer = 1.1;
            impulseSquash(s.squash, 1.2, 0.82);
            spawnSplashBurst(s, orbX, BEAKER_Y - 12, palette.gold, 6);
            spawnPopup(s.juice, orbX, BEAKER_Y - 34, '+1 NYAWA', palette.gold, 1.1);
            particlesRef.current.burst(orbX, BEAKER_Y - 10, palette.gold, 14, 150, 180, 5, 0.5, 'star');
            playCorrect(pan);
            playSplash(pan);
          } else if (orb.kind === 'correct') {
            s.combo += 1;
            const feverMult = isFever ? 1.5 : 1;
            const bonus = Math.min(6, s.combo - 1) * 18;
            const pts = Math.round((80 + bonus) * diffConfig.scoreMultiplier * feverMult);
            s.score += pts;
            s.stability = Math.min(100, s.stability + 9);
            s.recipeProgress += 1;
            s.totalCaught += 1;
            s.flashGood = true;
            s.beakerMood = s.combo >= 5 ? 'excited' : 'happy';
            s.beakerMoodTimer = 0.8;

            const feverTriggered =
              addFever(s.juice, s.combo >= 5 ? 0.3 : 0.18, 7.0) ||
              (s.combo === 5 && !s.juice.feverActive && addFever(s.juice, 1, 7.0));
            if (feverTriggered) {
              playFever();
              spawnPopup(s.juice, GAME_WIDTH * 0.5, 160, 'DEMAM MANGKIN!', palette.fever, 1.4, 1.25);
              particlesRef.current.ring(s.beakerX, BEAKER_Y, palette.fever, 84, 0.5);
            } else if (s.combo >= 2) {
              playCombo(s.combo, pan);
            } else {
              playCoin(pan);
            }
            playSplash(pan);

            impulseSquash(s.squash, 1.22, 0.8);
            spawnSplashBurst(s, orbX, BEAKER_Y - 12, liquidColor, 6);
            particlesRef.current.burst(orbX, BEAKER_Y - 12, liquidColor, 12, 140, 200, 4.5, 0.45);
            spawnPopup(
              s.juice,
              orbX,
              BEAKER_Y - 34,
              `+${pts}${s.combo > 2 ? ` x${s.combo}` : ''}`,
              isFever ? palette.fever : palette.gold,
              s.combo >= 5 ? 1.15 : 1.0,
            );

            if (
              s.gatesTriggered < s.maxGates &&
              s.totalCaught >= s.gateNextCatch &&
              s.totalCaught < s.totalNeeded
            ) {
              triggerScienceGate();
              break;
            }

            if (advanceRecipeIfNeeded(s, palette)) return;
          } else {
            // wrong or volatile acid spill
            const isAcid = orb.kind === 'acid';
            s.combo = 0;
            s.lives -= 1;
            const stabLoss = isAcid ? 26 : level.levelNumber >= 7 ? 22 : 18;
            s.stability = Math.max(0, s.stability - stabLoss);
            s.flashGood = false;
            s.beakerMood = 'hurt';
            s.beakerMoodTimer = 1.0;
            s.tipText = isAcid
              ? 'Asid Meruap mengenai bikar! Perhatikan muncung merah!'
              : `${orb.label} ialah ${wave.wrongLabel}! Elakkan.`;
            s.tipTimer = 2.6;
            impulseSquash(s.squash, 0.78, 1.28);
            addTrauma(s.juice, isAcid ? 0.85 : 0.62);
            triggerHitstop(s.juice, 0.045);
            triggerScreenFlash(s.juice, palette.crimson, isAcid ? 0.36 : 0.24);
            spawnSplashBurst(s, orbX, BEAKER_Y - 12, palette.crimson, isAcid ? 12 : 8);
            spawnPopup(
              s.juice,
              orbX,
              BEAKER_Y - 36,
              isAcid ? 'ASID!' : 'SALAH!',
              palette.crimson,
              isAcid ? 1.28 : 1.1,
            );
            particlesRef.current.ring(orbX, BEAKER_Y - 12, palette.crimson, 58, 0.38);
            particlesRef.current.burst(orbX, BEAKER_Y - 12, palette.crimson, 16, 175, 220, 5, 0.48, 'spark');
            playHit(pan);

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
            s.stability = Math.max(0, s.stability - (level.levelNumber >= 7 ? 6 : 4));
          } else if (orb.kind === 'acid') {
            s.score += Math.round(20 * diffConfig.scoreMultiplier);
            spawnPopup(s.juice, orbX, BEAKER_Y - 24, 'ELAK +20', palette.cyan, 0.85, 0.7);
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
        setFeverActive(s.juice.feverActive);
      }
    },
    [
      advanceRecipeIfNeeded,
      diffConfig.scoreMultiplier,
      diffConfig.speed,
      finishRun,
      level.levelNumber,
      triggerScienceGate,
    ],
  );

  const onDraw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, elapsed: number) => {
      const s = simRef.current;
      const palette = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, palette);
      const atmosphere = getBiomeAtmosphere(level.biomeKey, palette);
      const wave = wavesRef.current[Math.min(s.recipeIdx, wavesRef.current.length - 1)];
      const isDarkTheme =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDarkTheme ? palette.ink : palette.panel;

      if (!ambientRef.current || ambientRef.current.kind !== atmosphere.particleKind) {
        ambientRef.current = createAmbientField(
          w,
          h,
          atmosphere.particleKind === 'pollen' ? 'bubble' : atmosphere.particleKind,
          atmosphere.particleColor,
          26,
        );
      }

      const isFever = s.juice.feverActive;
      const liquidColor = isFever
        ? palette.fever
        : s.recipeIdx === 0
          ? palette.emerald
          : s.recipeIdx === 1
            ? palette.cyan
            : palette.violet;

      ctx.save();
      ctx.translate(s.juice.shakeX, s.juice.shakeY);

      // Rich atmospheric lab backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, atmosphere.skyTop);
      bgGrad.addColorStop(0.58, biome.skyTop);
      bgGrad.addColorStop(1, palette.space);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-16, -16, w + 32, h + 32);

      // Soft ambient lab lighting pools
      drawGlowOrb(ctx, w * 0.22, 180, 140, palette.cyan, palette.cyan, 0.12);
      drawGlowOrb(ctx, w * 0.78, 170, 150, liquidColor, liquidColor, 0.14);

      // Ambient drifting bubbles/sparks
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // Decorative curved lab distillation pipe behind tubes
      ctx.save();
      ctx.strokeStyle = palette.panelBorder;
      ctx.globalAlpha = 0.16;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 118);
      ctx.bezierCurveTo(w * 0.28, 86, w * 0.42, 152, w * 0.7, 114);
      ctx.bezierCurveTo(w * 0.85, 96, w * 0.94, 132, w, 120);
      ctx.stroke();
      ctx.restore();

      // Organic curved magnetic lab bench
      const benchGrad = ctx.createLinearGradient(0, 424, 0, h);
      benchGrad.addColorStop(0, palette.bezelBg);
      benchGrad.addColorStop(1, palette.space);
      ctx.fillStyle = benchGrad;
      ctx.fillRect(0, 426, w, h - 426);

      ctx.fillStyle = isFever ? palette.fever : palette.emerald;
      ctx.fillRect(0, 426, w, 3);

      // Magnetic glide track rail under beaker
      ctx.save();
      ctx.strokeStyle = palette.cyan;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(LANE_LEFT + 18, 441);
      ctx.lineTo(LANE_LEFT + LANE_COUNT * LANE_WIDTH - 18, 441);
      ctx.stroke();
      ctx.restore();

      // 4 Curved translucent glass siphon tubes
      for (let lane = 0; lane < LANE_COUNT; lane += 1) {
        const cx = LANE_CENTERS[lane];
        const halfW = (LANE_WIDTH - 34) * 0.5;
        const active = lane === s.targetLane;
        const acidWarn = s.telegraphs.find((tg) => tg.lane === lane);
        const tubeGrad = ctx.createLinearGradient(cx - halfW, 74, cx + halfW, 74);
        tubeGrad.addColorStop(0, hudLight);
        tubeGrad.addColorStop(0.28, active ? palette.cyan : palette.panel);
        tubeGrad.addColorStop(0.72, 'rgba(255,255,255,0)');
        tubeGrad.addColorStop(1, hudLight);

        // Soft curved glass body (tapered at nozzle, gently flared toward beaker)
        ctx.save();
        ctx.globalAlpha = acidWarn ? 0.24 : active ? 0.16 : 0.08;
        ctx.fillStyle = acidWarn ? palette.crimson : tubeGrad;
        ctx.beginPath();
        ctx.moveTo(cx - halfW * 0.72, 74);
        ctx.bezierCurveTo(cx - halfW * 0.8, 175, cx - halfW * 1.02, 290, cx - halfW, 426);
        ctx.lineTo(cx + halfW, 426);
        ctx.bezierCurveTo(cx + halfW * 1.02, 290, cx + halfW * 0.8, 175, cx + halfW * 0.72, 74);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Glass rim strokes + inner glossy reflection streak
        ctx.save();
        ctx.strokeStyle = acidWarn ? palette.crimson : active ? liquidColor : palette.panelBorder;
        ctx.globalAlpha = acidWarn ? 0.8 : active ? 0.68 : 0.28;
        ctx.lineWidth = active || acidWarn ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - halfW * 0.72, 74);
        ctx.bezierCurveTo(cx - halfW * 0.8, 175, cx - halfW * 1.02, 290, cx - halfW, 426);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + halfW * 0.72, 74);
        ctx.bezierCurveTo(cx + halfW * 0.8, 175, cx + halfW * 1.02, 290, cx + halfW, 426);
        ctx.stroke();

        // Glossy specular highlight on left curve
        ctx.strokeStyle = hudLight;
        ctx.globalAlpha = active ? 0.34 : 0.16;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - halfW * 0.56, 96);
        ctx.bezierCurveTo(cx - halfW * 0.66, 190, cx - halfW * 0.84, 300, cx - halfW * 0.82, 410);
        ctx.stroke();
        ctx.restore();

        // Acid spill danger telegraph inside lane
        if (acidWarn) {
          const progress = Math.min(1, acidWarn.timer / acidWarn.duration);
          drawDangerTelegraph(
            ctx,
            cx - halfW * 0.7,
            82,
            halfW * 1.4,
            340,
            progress,
            palette.crimson,
            'ASID!',
          );
          drawGlowOrb(ctx, cx, 82, 34, palette.crimson, palette.crimson, 0.35 + progress * 0.45);
        }

        // Flared curved metallic dispensing nozzle
        drawCapsulePill(
          ctx,
          cx - 30,
          61,
          60,
          19,
          acidWarn ? palette.crimson : palette.bezelBg,
          acidWarn ? palette.gold : active ? liquidColor : palette.panelBorder,
          2,
        );
        ctx.fillStyle = acidWarn ? palette.gold : active ? liquidColor : palette.cyan;
        drawRoundedRect(ctx, cx - 14, 75, 28, 5, 2.5);
        ctx.fill();

        // Lane pill marker on lab bench
        drawCapsulePill(
          ctx,
          cx - 22,
          444,
          44,
          22,
          active ? liquidColor : palette.space,
          active ? hudLight : palette.panelBorder,
          1.5,
        );
        ctx.fillStyle = active ? palette.space : hudLight;
        ctx.font = '800 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`L${lane + 1}`, cx, 455.5);
        ctx.textBaseline = 'alphabetic';
      }

      // Top recipe mission banner (capsule glass)
      drawCapsulePill(ctx, 18, 10, w - 36, 48, palette.space, liquidColor, 2);

      ctx.textAlign = 'left';
      ctx.font = 'bold 11px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = liquidColor;
      ctx.fillText(`SINTESIS ${s.recipeIdx + 1}/${s.totalRecipes} · KUMPUL:`, 38, 29);

      ctx.font = '800 14px Plus Jakarta Sans, Inter, sans-serif';
      ctx.fillStyle = hudLight;
      ctx.fillText(wave.correctLabel.toUpperCase(), 38, 47);

      ctx.textAlign = 'center';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillStyle = isDarkTheme ? palette.crimson : palette.gold;
      ctx.fillText(`ELAK: ${wave.wrongLabel}`, w * 0.52, 38);

      // Stability gauge on top right
      const barX = w - 210;
      const barY = 30;
      const barW = 166;
      const barH = 12;
      ctx.textAlign = 'right';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.fillStyle = palette.gold;
      ctx.fillText(`KESTABILAN ${Math.round(s.stability)}%`, barX + barW, 24);
      drawCapsulePill(ctx, barX, barY, barW, barH, palette.bgCanvas, palette.panelBorder, 1);
      const fillW = Math.max(12, (Math.max(0, Math.min(100, s.stability)) / 100) * barW);
      const stabColor =
        s.stability >= 60 ? palette.emerald : s.stability >= 35 ? palette.gold : palette.crimson;
      drawCapsulePill(ctx, barX, barY, fillW, barH, stabColor);

      // Fever banner when charging or active
      const feverRatio = s.juice.feverActive ? Math.max(0, s.juice.feverTimer / 7.5) : s.juice.fever;
      if (feverRatio > 0.08 || isFever) {
        drawFeverBanner(ctx, w, 68, feverRatio, isFever, palette, elapsed);
      }

      // Bubbling organic reagent droplets / flasks
      for (let i = 0; i < s.orbs.length; i += 1) {
        const orb = s.orbs[i];
        const ox = LANE_CENTERS[orb.lane] + orb.xOffset;
        const oy = orb.y;

        const isAcid = orb.kind === 'acid';
        const isCatalyst = orb.kind === 'catalyst';
        const isStabilizer = orb.kind === 'stabilizer';

        const orbColor = isAcid
          ? palette.crimson
          : isCatalyst
            ? palette.fever
            : isStabilizer
              ? palette.gold
              : diffConfig.hintVisible
                ? orb.kind === 'correct'
                  ? palette.emerald
                  : palette.crimson
                : palette.cyan;

        const dispLabel = truncateLabel(orb.label, 14);
        ctx.font = '800 12px Inter, system-ui, sans-serif';
        const textW = ctx.measureText(dispLabel).width;
        const pillW = Math.max(82, Math.min(134, textW + 26));
        const pillH = isAcid ? 38 : 34;

        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(Math.sin(orb.phase * 1.1) * (isAcid ? 0.08 : 0.04));

        // Soft halo behind droplet
        drawGlowOrb(ctx, 0, 0, pillW * 0.45, orbColor, orbColor, isAcid ? 0.36 : 0.22);

        if (isCatalyst || isStabilizer) {
          // Flask neck cap
          drawCapsulePill(ctx, -10, -pillH * 0.5 - 7, 20, 10, orbColor, hudLight, 1.5);
        } else if (isAcid) {
          // Spiky warning glow halo
          drawStarShape(ctx, 0, 0, pillW * 0.46, pillW * 0.34, 8, palette.crimson, palette.gold, elapsed * 2.5);
        } else {
          // Curved glass droplet neck cap
          drawCapsulePill(ctx, -8, -pillH * 0.5 - 5, 16, 8, palette.bgSurface, orbColor, 1.5);
        }

        // Main capsule reagent body (neutral surface so student classifies by label!)
        const fill = isAcid
          ? palette.crimson
          : isCatalyst
            ? palette.gold
            : isStabilizer
              ? palette.gold
              : palette.bgSurface;
        drawCapsulePill(ctx, -pillW * 0.5, -pillH * 0.5, pillW, pillH, fill, orbColor, 2.5);

        // Inner liquid meniscus tint + bubble
        if (!isAcid && !isCatalyst && !isStabilizer) {
          ctx.save();
          ctx.globalAlpha = 0.14;
          ctx.fillStyle = orbColor;
          ctx.beginPath();
          ctx.moveTo(-pillW * 0.44, 2);
          ctx.quadraticCurveTo(0, 6 + Math.sin(orb.phase * 2) * 2, pillW * 0.44, 2);
          ctx.lineTo(pillW * 0.44, pillH * 0.42);
          ctx.quadraticCurveTo(0, pillH * 0.5, -pillW * 0.44, pillH * 0.42);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Glossy top specular shine streak
        ctx.save();
        ctx.globalAlpha = 0.48;
        ctx.fillStyle = hudLight;
        drawCapsulePill(ctx, -pillW * 0.34, -pillH * 0.36, pillW * 0.45, 5, hudLight);
        ctx.restore();

        // Catalyst star emblem
        if (isCatalyst) {
          drawStarShape(ctx, -pillW * 0.36, 0, 7, 3.2, 5, hudLight, palette.space, elapsed * 3);
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isAcid || isCatalyst || isStabilizer ? palette.space : palette.inkPrimary;
        ctx.fillText(dispLabel, isCatalyst ? 6 : 0, 0.5);
        ctx.textBaseline = 'alphabetic';
        ctx.restore();
      }

      // Splash droplets from catches
      for (let i = 0; i < s.splashes.length; i += 1) {
        const d = s.splashes[i];
        ctx.save();
        ctx.globalAlpha = Math.max(0, d.life / d.maxLife);
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Physics-tilting Magnetic Reaction Beaker
      const bx = s.beakerX;
      const by = BEAKER_Y;
      const bw = isFever ? 118 : 96;

      // Magnetic levitation glow coil under beaker
      drawGlowOrb(ctx, bx, by + 28, isFever ? 58 : 42, liquidColor, liquidColor, isFever ? 0.36 : 0.22);

      ctx.save();
      ctx.translate(bx, by + 16);
      ctx.rotate(s.beakerTilt);
      ctx.scale(s.squash.scaleX, s.squash.scaleY);
      ctx.translate(0, -16);

      // Magnetic base pad
      drawCapsulePill(ctx, -bw * 0.56, 22, bw * 1.12, 11, isFever ? palette.fever : palette.emerald, hudLight, 1.5);

      // Sloshing sinusoidal liquid inside beaker
      const sloshAmp = Math.min(8, Math.abs(s.beakerVx) * 0.015 + (isFever ? 3.5 : 1.5));
      const sloshPhase = elapsed * (isFever ? 9 : 5.5);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-bw * 0.44, -6);
      ctx.lineTo(-bw * 0.41, 22);
      ctx.lineTo(bw * 0.41, 22);
      ctx.lineTo(bw * 0.44, -6);
      ctx.closePath();
      ctx.clip();

      ctx.fillStyle = s.juice.flashAlpha > 0.08 && !s.flashGood ? palette.crimson : liquidColor;
      ctx.globalAlpha = 0.84;
      ctx.beginPath();
      ctx.moveTo(-bw * 0.5, 24);
      ctx.lineTo(-bw * 0.5, -2);
      for (let sx = -bw * 0.5; sx <= bw * 0.5 + 4; sx += 10) {
        const wy = -2 + Math.sin(sloshPhase + sx * 0.08) * sloshAmp - s.beakerTilt * sx * 0.55;
        ctx.lineTo(sx, wy);
      }
      ctx.lineTo(bw * 0.5, 24);
      ctx.closePath();
      ctx.fill();

      // Rising bubbles inside liquid (extra golden fizz in fever)
      const bubbleCount = isFever ? 8 : 5;
      for (let b = 0; b < bubbleCount; b += 1) {
        const bubbleX = -bw * 0.34 + ((b * 19) % (bw * 0.68)) + Math.sin(s.liquidBubbleTime * 3.5 + b) * 3;
        const bubbleY = 20 - ((s.liquidBubbleTime * (isFever ? 38 : 22) + b * 9) % 24);
        ctx.fillStyle = isFever && b % 2 === 0 ? palette.gold : hudLight;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(bubbleX, bubbleY, isFever ? 3 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Translucent curved glass walls
      ctx.strokeStyle = hudLight;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-bw * 0.5, -28);
      ctx.lineTo(-bw * 0.43, 21);
      ctx.quadraticCurveTo(-bw * 0.42, 24, -bw * 0.36, 24);
      ctx.lineTo(bw * 0.36, 24);
      ctx.quadraticCurveTo(bw * 0.42, 24, bw * 0.43, 21);
      ctx.lineTo(bw * 0.5, -28);
      ctx.stroke();

      // Rim lip + specular glass gleam
      drawCapsulePill(ctx, -bw * 0.54, -32, bw * 1.08, 8, isFever ? palette.fever : palette.cyan, hudLight, 1.5);
      ctx.save();
      ctx.strokeStyle = hudLight;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-bw * 0.36, -18);
      ctx.lineTo(-bw * 0.32, 14);
      ctx.stroke();
      ctx.restore();

      // Expressive beaker face eyes
      drawExpressiveEyes(
        ctx,
        0,
        -11,
        5.5,
        Math.max(-1, Math.min(1, s.beakerVx * 0.002)),
        -0.4,
        s.beakerMood,
        palette.space,
        hudLight,
      );

      // Progress pill on beaker base
      drawCapsulePill(ctx, -28, 3, 56, 17, palette.space, liquidColor, 1.5);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '800 11px Inter, system-ui, sans-serif';
      ctx.fillStyle = hudLight;
      ctx.fillText(`${s.totalCaught}/${s.totalNeeded}`, 0, 12);
      ctx.textBaseline = 'alphabetic';

      ctx.restore();

      // One-line science tip toast
      if (s.tipTimer > 0 && s.tipText) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.tipTimer);
        drawCapsulePill(
          ctx,
          w * 0.5 - 235,
          92,
          470,
          28,
          palette.space,
          s.flashGood ? palette.emerald : palette.crimson,
          1.5,
        );
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = hudLight;
        ctx.fillText(truncateLabel(s.tipText, 64), w * 0.5, 106.5);
        ctx.textBaseline = 'alphabetic';
        ctx.restore();
      }

      // Stage transition burst border
      if (s.stageFlashTimer > 0) {
        ctx.save();
        ctx.strokeStyle = palette.fever;
        ctx.globalAlpha = s.stageFlashTimer;
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.restore();
      }

      particlesRef.current.draw(ctx);
      drawPopups(ctx, s.juice);
      const dangerRatio = s.stability < 35 ? (35 - s.stability) / 35 : 0;
      drawScreenVignette(ctx, w, h, s.juice, dangerRatio);

      ctx.restore();
    },
    [diffConfig.hintVisible, level.biomeKey],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || overlayOpen || Boolean(activeGate) || Boolean(result),
    onUpdate,
    onDraw,
    onAutoPause: () => {
      if (!overlayOpenRef.current && !activeGateRef.current && !resultRef.current) {
        setPaused(true);
      }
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
      onOverlayChange={setOverlayOpen}
      levelProgress={levelProgress}
      activeGate={activeGate}
      onAnswerGate={handleAnswerGate}
      result={result}
      extraHud={
        <div
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: feverActive ? 'var(--accent-gold-soft)' : 'var(--accent-primary-soft)',
            color: feverActive ? 'var(--game-fever)' : 'var(--accent-primary)',
          }}
        >
          <Beaker className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {caughtCount}/{totalNeeded} · {stability}%{feverActive ? ' · DEMAM' : ''}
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
              className="arcade-tactile-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border font-bold cursor-pointer transition-transform"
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
                  className="arcade-tactile-btn min-h-[44px] min-w-[44px] rounded-xl border px-3 text-xs font-extrabold cursor-pointer transition-colors"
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
              className="arcade-tactile-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border font-bold cursor-pointer transition-transform"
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
          if (e.pointerType === 'mouse' || e.pointerType === 'touch' || e.buttons === 1) {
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
