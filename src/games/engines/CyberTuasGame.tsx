import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Shield, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  addFever,
  addTrauma,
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
  type AmbientField,
  type JuiceState,
  type SquashSpring,
} from '../core/juice';
import { getBiomeAtmosphere, getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playBounce,
  playCoin,
  playCombo,
  playCorrect,
  playDash,
  playFever,
  playHit,
  playLevelStart,
  playRotate,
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
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

type ShieldMode = 'light' | 'heavy';
type ObstacleKind = 'laser' | 'osc-gate' | 'gate-light' | 'gate-heavy' | 'quiz-gate';

interface CorridorObstacle {
  id: number;
  x: number;
  w: number;
  y: number;
  h: number;
  baseY: number;
  oscAmp: number;
  oscFreq: number;
  oscPhase: number;
  kind: ObstacleKind;
  hit: boolean;
}

interface EnergyOrb {
  x: number;
  y: number;
  collected: boolean;
  phase: number;
  kind: 'orb' | 'star';
}

interface BoostRing {
  x: number;
  y: number;
  r: number;
  used: boolean;
  phase: number;
}

interface LaserPulseEvent {
  lane: 'top' | 'bottom';
  state: 'telegraph' | 'firing';
  timer: number;
  telegraphDuration: number;
  fireDuration: number;
  hitApplied: boolean;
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
  wasGrounded: boolean;
  gravityDir: 1 | -1;
  shieldMode: ShieldMode;
  invulnTimer: number;
  hyperBoostTimer: number;
  ringSpeedBoost: number;
  trailHistory: Array<{ x: number; y: number }>;
  trailTimer: number;
  obstacles: CorridorObstacle[];
  orbs: EnergyOrb[];
  boostRings: BoostRing[];
  laserPulse: LaserPulseEvent | null;
  laserPulseCooldown: number;
  rngState: number;
  tipText: string;
  tipTimer: number;
  correctAnswers: number;
  totalQuestions: number;
  questionCursor: number;
  lastHudSync: number;
  podMood: 'happy' | 'focused' | 'hurt' | 'excited';
  podMoodTimer: number;
  juice: JuiceState;
  squash: SquashSpring;
}

const RUNNER_X = 165;
const RUNNER_SIZE = 34;
const CEIL_Y = 66;
const FLOOR_Y = 414;
const TUNNEL_MID_Y = (CEIL_Y + FLOOR_Y) * 0.5;

function nextRand(state: SimState): number {
  state.rngState = (state.rngState * 1664525 + 1013904223) >>> 0;
  return state.rngState / 4294967296;
}

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

function buildCourse(seed: number, levelNumber: number, hazardCount: number): {
  obstacles: CorridorObstacle[];
  orbs: EnergyOrb[];
  boostRings: BoostRing[];
  courseLength: number;
} {
  let rng = (seed * 1103515245 + levelNumber * 12345) >>> 0;
  const rand = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return rng / 4294967296;
  };

  const courseLength = 3500 + Math.min(1900, levelNumber * 185 + hazardCount * 95);
  const obstacles: CorridorObstacle[] = [];
  const orbs: EnergyOrb[] = [];
  const boostRings: BoostRing[] = [];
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
      w: 30,
      y: CEIL_Y,
      h: FLOOR_Y - CEIL_Y,
      baseY: CEIL_Y,
      oscAmp: 0,
      oscFreq: 0,
      oscPhase: 0,
      kind: 'quiz-gate',
      hit: false,
    });
  }

  const spacing = Math.max(285, 360 - levelNumber * 6);
  let lastDualX = -999;

  for (let x = 540; x < courseLength - 220; x += spacing) {
    const nearGate = gatePositions.some((gx) => Math.abs(gx - x) < 180);
    if (nearGate) {
      const oy = rand() < 0.5 ? CEIL_Y + 48 : FLOOR_Y - 48;
      orbs.push({ x, y: oy, collected: false, phase: rand() * 6, kind: 'orb' });
      continue;
    }

    const roll = rand();

    // L4-L11: Mid-air Hover Boost Ring near tunnel midpoint
    if (levelNumber >= 4 && roll > 0.72 && roll < 0.88) {
      const ry = TUNNEL_MID_Y + Math.round((rand() - 0.5) * 44);
      boostRings.push({ x, y: ry, r: 30, used: false, phase: rand() * 6 });
      orbs.push({ x: x - 62, y: ry, collected: false, phase: rand() * 6, kind: 'orb' });
      orbs.push({ x: x + 62, y: ry, collected: false, phase: rand() * 6, kind: 'star' });
      continue;
    }

    // L7-L11: Rapid Dual-Switch gauntlet (Light -> Heavy pair with generous spacing)
    if (levelNumber >= 7 && x - lastDualX > 900 && roll > 0.88 && x < courseLength - 420) {
      lastDualX = x;
      const firstLight = rand() < 0.5;
      obstacles.push({
        id: nextId++,
        x,
        w: 32,
        y: CEIL_Y,
        h: FLOOR_Y - CEIL_Y,
        baseY: CEIL_Y,
        oscAmp: 0,
        oscFreq: 0,
        oscPhase: 0,
        kind: firstLight ? 'gate-light' : 'gate-heavy',
        hit: false,
      });
      obstacles.push({
        id: nextId++,
        x: x + 155,
        w: 32,
        y: CEIL_Y,
        h: FLOOR_Y - CEIL_Y,
        baseY: CEIL_Y,
        oscAmp: 0,
        oscFreq: 0,
        oscPhase: 0,
        kind: firstLight ? 'gate-heavy' : 'gate-light',
        hit: false,
      });
      orbs.push({ x: x + 78, y: TUNNEL_MID_Y, collected: false, phase: rand() * 6, kind: 'star' });
      x += 120;
      continue;
    }

    // L7-L11: Oscillating Vertical Energy Gate
    if (levelNumber >= 7 && roll < 0.24) {
      const h = 118;
      const midTop = TUNNEL_MID_Y - h * 0.5;
      obstacles.push({
        id: nextId++,
        x,
        w: 28,
        y: midTop,
        h,
        baseY: midTop,
        oscAmp: 92,
        oscFreq: 1.9 + rand() * 0.65,
        oscPhase: rand() * Math.PI * 2,
        kind: 'osc-gate',
        hit: false,
      });
      orbs.push({ x: x - 54, y: CEIL_Y + 46, collected: false, phase: rand() * 6, kind: 'orb' });
      orbs.push({ x: x + 54, y: FLOOR_Y - 46, collected: false, phase: rand() * 6, kind: 'orb' });
      continue;
    }

    if (roll < 0.45) {
      // Curved plasma pylon on floor or ceiling
      const onCeiling = rand() < 0.5;
      const h = 132 + Math.round(rand() * 34);
      obstacles.push({
        id: nextId++,
        x,
        w: 32,
        y: onCeiling ? CEIL_Y : FLOOR_Y - h,
        h,
        baseY: onCeiling ? CEIL_Y : FLOOR_Y - h,
        oscAmp: 0,
        oscFreq: 0,
        oscPhase: 0,
        kind: 'laser',
        hit: false,
      });
      // Safe orb line on opposite track + risk/reward gold science star on L4+
      const orbY = onCeiling ? FLOOR_Y - 38 : CEIL_Y + 38;
      orbs.push({ x: x - 48, y: orbY, collected: false, phase: rand() * 6, kind: 'orb' });
      orbs.push({ x: x + 15, y: orbY, collected: false, phase: rand() * 6, kind: 'orb' });
      orbs.push({ x: x + 78, y: orbY, collected: false, phase: rand() * 6, kind: 'orb' });
      if (levelNumber >= 4) {
        const riskY = onCeiling ? CEIL_Y + h + 30 : FLOOR_Y - h - 30;
        orbs.push({ x: x + 15, y: riskY, collected: false, phase: rand() * 6, kind: 'star' });
      }
    } else {
      // Color-coded buoyancy / force barrier
      const isLight = rand() < 0.5;
      obstacles.push({
        id: nextId++,
        x,
        w: 32,
        y: CEIL_Y,
        h: FLOOR_Y - CEIL_Y,
        baseY: CEIL_Y,
        oscAmp: 0,
        oscFreq: 0,
        oscPhase: 0,
        kind: isLight ? 'gate-light' : 'gate-heavy',
        hit: false,
      });
      const orbY = rand() < 0.5 ? CEIL_Y + 56 : FLOOR_Y - 56;
      orbs.push({ x: x - 65, y: orbY, collected: false, phase: rand() * 6, kind: 'orb' });
      orbs.push({
        x: x + 68,
        y: TUNNEL_MID_Y,
        collected: false,
        phase: rand() * 6,
        kind: levelNumber >= 4 && rand() < 0.45 ? 'star' : 'orb',
      });
    }
  }

  return { obstacles, orbs, boostRings, courseLength };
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
  const [progressPct, setProgressPct] = useState(0);
  const [shieldMode, setShieldMode] = useState<ShieldMode>('light');
  const [hyperActive, setHyperActive] = useState(false);
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);
  activeGateRef.current = activeGate;
  resultRef.current = result;

  const particlesRef = useRef<ParticlePool>(new ParticlePool(128));
  const ambientRef = useRef<AmbientField | null>(null);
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
      speed: Math.min(395, (238 + level.levelNumber * 10) * diffConfig.speed),
      runnerY: FLOOR_Y - RUNNER_SIZE,
      runnerVy: 0,
      wasGrounded: true,
      gravityDir: 1,
      shieldMode: 'light',
      invulnTimer: 0,
      hyperBoostTimer: 0,
      ringSpeedBoost: 0,
      trailHistory: [],
      trailTimer: 0,
      obstacles: course.obstacles,
      orbs: course.orbs,
      boostRings: course.boostRings,
      laserPulse: null,
      laserPulseCooldown: level.levelNumber >= 7 ? 5.2 : 999,
      rngState: (level.seed * 6131 + level.levelNumber * 919) >>> 0,
      tipText:
        level.levelNumber >= 7
          ? 'Awas amaran laser merah & pintu bergerak!'
          : level.levelNumber >= 4
            ? 'Terbang melalui Gelang Boost tengah untuk kombo!'
            : 'Space tukar graviti, Shift tukar perisai Biru/Jingga!',
      tipTimer: 3.4,
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      lastHudSync: 0,
      podMood: 'focused',
      podMoodTimer: 0,
      juice: createJuiceState(),
      squash: createSquash(),
    };
  }, [diffConfig.lives, diffConfig.speed, level.levelNumber, level.seed, level.waveOrHazardCount]);

  const simRef = useRef<SimState>(createInitialState());

  const finishRun = useCallback(
    (won: boolean) => {
      const s = simRef.current;
      if (reportedRef.current) return;
      reportedRef.current = true;
      s.phase = won ? 'won' : 'lost';

      const palette = readGamePalette();
      if (won) {
        particlesRef.current.confetti(
          GAME_WIDTH * 0.5,
          GAME_HEIGHT * 0.38,
          [palette.cyan, palette.gold, palette.emerald, palette.fever],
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
      setProgressPct(won ? 100 : Math.round((s.distance / s.courseLength) * 100));
      setHyperActive(false);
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
    setProgressPct(0);
    setShieldMode('light');
    setHyperActive(false);
    playLevelStart();
  }, [createInitialState]);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const flipGravity = useCallback(() => {
    unlockAudio();
    const s = simRef.current;
    if (s.phase !== 'playing' || paused || overlayOpen || activeGate || result) return;
    s.gravityDir = s.gravityDir === 1 ? -1 : 1;
    s.runnerVy = s.gravityDir * 560;
    s.wasGrounded = false;
    impulseSquash(s.squash, 0.78, 1.28);
    const palette = readGamePalette();
    const pan = panFromX(RUNNER_X);
    particlesRef.current.burst(
      RUNNER_X + RUNNER_SIZE * 0.5,
      s.runnerY + RUNNER_SIZE * 0.5,
      s.hyperBoostTimer > 0 ? palette.fever : s.shieldMode === 'light' ? palette.cyan : palette.amber,
      10,
      130,
      0,
      4,
      0.34,
      'spark',
    );
    playDash(pan);
  }, [activeGate, overlayOpen, paused, result]);

  const toggleShield = useCallback(() => {
    unlockAudio();
    const s = simRef.current;
    if (s.phase !== 'playing' || paused || overlayOpen || activeGate || result) return;
    s.shieldMode = s.shieldMode === 'light' ? 'heavy' : 'light';
    setShieldMode(s.shieldMode);
    impulseSquash(s.squash, 1.18, 0.86);
    const palette = readGamePalette();
    const color = s.shieldMode === 'light' ? palette.cyan : palette.amber;
    particlesRef.current.ring(RUNNER_X + RUNNER_SIZE * 0.5, s.runnerY + RUNNER_SIZE * 0.5, color, 46, 0.28);
    particlesRef.current.burst(RUNNER_X + RUNNER_SIZE * 0.5, s.runnerY + RUNNER_SIZE * 0.5, color, 8, 100, 0, 3.5, 0.28, 'spark');
    playRotate(panFromX(RUNNER_X));
  }, [activeGate, overlayOpen, paused, result]);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return;
      if (paused || overlayOpen || activeGate || result) return;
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
  }, [activeGate, flipGravity, overlayOpen, paused, result, toggleShield]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const s = simRef.current;
      const palette = readGamePalette();
      s.totalQuestions += 1;
      setActiveGate(null);
      if (correct) {
        s.correctAnswers += 1;
        s.hyperBoostTimer = 4.2;
        s.invulnTimer = Math.max(s.invulnTimer, 4.2);
        s.score += Math.round(250 * diffConfig.scoreMultiplier);
        s.combo += 2;
        s.tipText = 'HYPER-BOOST AKTIF! Kebal halangan & pecutan emas!';
        s.tipTimer = 2.6;
        s.podMood = 'excited';
        s.podMoodTimer = 2.0;
        addFever(s.juice, 1, 4.2);
        triggerHitstop(s.juice, 0.045);
        addTrauma(s.juice, 0.35);
        triggerScreenFlash(s.juice, palette.fever, 0.28);
        spawnPopup(s.juice, RUNNER_X + 70, s.runnerY - 26, 'HYPER-BOOST!', palette.fever, 1.35);
        particlesRef.current.ring(RUNNER_X + RUNNER_SIZE * 0.5, s.runnerY + RUNNER_SIZE * 0.5, palette.fever, 82, 0.45);
        particlesRef.current.burst(
          RUNNER_X + RUNNER_SIZE * 0.5,
          s.runnerY + RUNNER_SIZE * 0.5,
          palette.gold,
          20,
          190,
          0,
          5,
          0.52,
          'star',
        );
        playCorrect();
        playFever();
      } else {
        s.combo = 0;
        s.tipText = 'Tiada boost kali ini. Terus fokus pada warna halangan!';
        s.tipTimer = 2.4;
        s.podMood = 'hurt';
        s.podMoodTimer = 0.8;
        playWrong();
      }
      s.phase = 'playing';
      setScore(Math.round(s.score));
      setCombo(s.combo);
      setHyperActive(s.hyperBoostTimer > 0);
    },
    [diffConfig.scoreMultiplier],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      const palette = readGamePalette();
      particlesRef.current.update(dt);
      stepSquash(s.squash, dt, 260, 17);
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);
      if (s.podMoodTimer > 0) {
        s.podMoodTimer = Math.max(0, s.podMoodTimer - dt);
        if (s.podMoodTimer <= 0) {
          s.podMood = s.hyperBoostTimer > 0 || s.juice.feverActive ? 'excited' : 'focused';
        }
      }

      const hitstopActive = stepJuice(s.juice, dt, 10);
      if (hitstopActive || s.phase !== 'playing') return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);

      if (s.invulnTimer > 0) s.invulnTimer = Math.max(0, s.invulnTimer - dt);
      if (s.hyperBoostTimer > 0) s.hyperBoostTimer = Math.max(0, s.hyperBoostTimer - dt);
      if (s.ringSpeedBoost > 0) s.ringSpeedBoost = Math.max(0, s.ringSpeedBoost - dt);

      const isHyper = s.hyperBoostTimer > 0 || s.juice.feverActive;
      const boostFactor = s.hyperBoostTimer > 0 ? 1.32 : s.ringSpeedBoost > 0 ? 1.24 : 1;
      const dx = s.speed * boostFactor * simDt;
      s.distance += dx;
      s.score += simDt * 18 * diffConfig.scoreMultiplier;

      // Runner vertical physics with landing squash
      s.runnerVy += s.gravityDir * 2200 * simDt;
      s.runnerY += s.runnerVy * simDt;
      let grounded = false;
      if (s.runnerY <= CEIL_Y) {
        s.runnerY = CEIL_Y;
        if (!s.wasGrounded) {
          impulseSquash(s.squash, 1.28, 0.74);
          particlesRef.current.burst(RUNNER_X + 16, CEIL_Y + 4, palette.cyan, 6, 95, 40, 3, 0.25, 'spark');
        }
        s.runnerVy = 0;
        grounded = true;
      } else if (s.runnerY >= FLOOR_Y - RUNNER_SIZE) {
        s.runnerY = FLOOR_Y - RUNNER_SIZE;
        if (!s.wasGrounded) {
          impulseSquash(s.squash, 1.28, 0.74);
          particlesRef.current.burst(RUNNER_X + 16, FLOOR_Y - 4, palette.emerald, 6, 95, -40, 3, 0.25, 'spark');
        }
        s.runnerVy = 0;
        grounded = true;
      }
      s.wasGrounded = grounded;

      // Curved arc trail history
      s.trailTimer -= dt;
      if (s.trailTimer <= 0) {
        s.trailTimer = 0.025;
        s.trailHistory.push({ x: RUNNER_X, y: s.runnerY + RUNNER_SIZE * 0.5 });
        if (s.trailHistory.length > 22) s.trailHistory.shift();
        for (let t = 0; t < s.trailHistory.length - 1; t += 1) {
          s.trailHistory[t].x -= dx * 0.45;
        }
        particlesRef.current.spawn(
          RUNNER_X - 6,
          s.runnerY + RUNNER_SIZE * 0.5 + (Math.sin(s.juice.time * 18) * 6),
          -140,
          (Math.sin(s.distance * 0.1) * 20),
          isHyper ? palette.fever : s.shieldMode === 'light' ? palette.cyan : palette.amber,
          isHyper ? 5 : 3.5,
          0.26,
          0,
          isHyper ? 'star' : 'circle',
        );
      }

      // L7-L11: Telegraphed Laser Pulse event along ceiling or floor track
      if (level.levelNumber >= 7) {
        if (!s.laserPulse) {
          s.laserPulseCooldown -= simDt;
          if (s.laserPulseCooldown <= 0 && s.distance < s.courseLength - 460) {
            s.laserPulse = {
              lane: nextRand(s) < 0.5 ? 'top' : 'bottom',
              state: 'telegraph',
              timer: 0,
              telegraphDuration: 1.15,
              fireDuration: 0.78,
              hitApplied: false,
            };
            s.laserPulseCooldown = Math.max(4.6, 7.2 - (level.levelNumber - 7) * 0.45);
            playTelegraph();
          }
        } else {
          const lp = s.laserPulse;
          lp.timer += simDt;
          if (lp.state === 'telegraph' && lp.timer >= lp.telegraphDuration) {
            lp.state = 'firing';
            lp.timer = 0;
            addTrauma(s.juice, 0.25);
            playHit(0.2);
          } else if (lp.state === 'firing') {
            const podCy = s.runnerY + RUNNER_SIZE * 0.5;
            const hitZone =
              lp.lane === 'top' ? podCy < CEIL_Y + 46 : podCy > FLOOR_Y - 46;
            if (hitZone && !lp.hitApplied && !isHyper && s.invulnTimer <= 0) {
              lp.hitApplied = true;
              s.lives -= 1;
              s.combo = 0;
              s.invulnTimer = 1.25;
              s.podMood = 'hurt';
              s.podMoodTimer = 0.9;
              s.tipText = 'Denyut laser mengenai pod! Lompat ke laluan selamat!';
              s.tipTimer = 2.4;
              addTrauma(s.juice, 0.72);
              triggerHitstop(s.juice, 0.045);
              triggerScreenFlash(s.juice, palette.crimson, 0.32);
              spawnPopup(s.juice, RUNNER_X + 20, s.runnerY - 20, 'LASER!', palette.crimson, 1.2);
              particlesRef.current.burst(RUNNER_X + 16, podCy, palette.crimson, 14, 160, 0, 5, 0.4, 'spark');
              playHit(panFromX(RUNNER_X));
              if (s.lives <= 0) {
                finishRun(false);
                return;
              }
            }
            if (lp.timer >= lp.fireDuration) {
              s.laserPulse = null;
            }
          }
        }
      }

      const cx = RUNNER_X + RUNNER_SIZE * 0.5;
      const cy = s.runnerY + RUNNER_SIZE * 0.5;
      const rLeft = RUNNER_X + 5;
      const rRight = RUNNER_X + RUNNER_SIZE - 5;
      const rTop = s.runnerY + 5;
      const rBottom = s.runnerY + RUNNER_SIZE - 5;

      // Update oscillating gates
      for (let i = 0; i < s.obstacles.length; i += 1) {
        const ob = s.obstacles[i];
        if (ob.kind === 'osc-gate') {
          ob.y = Math.max(
            CEIL_Y + 4,
            Math.min(
              FLOOR_Y - ob.h - 4,
              ob.baseY + Math.sin(s.juice.time * ob.oscFreq + ob.oscPhase) * ob.oscAmp,
            ),
          );
        }
      }

      // Collect Mid-Air Hover Boost Rings (L4+)
      for (let i = 0; i < s.boostRings.length; i += 1) {
        const ring = s.boostRings[i];
        ring.phase += dt * 4;
        if (ring.used) continue;
        const sx = ring.x - s.distance + RUNNER_X;
        if (sx < -50 || sx > GAME_WIDTH + 50) continue;
        if (Math.hypot(sx - cx, ring.y - cy) <= ring.r + 18) {
          ring.used = true;
          s.combo += 2;
          s.ringSpeedBoost = 1.6;
          const pts = Math.round(140 * diffConfig.scoreMultiplier);
          s.score += pts;
          s.podMood = 'excited';
          s.podMoodTimer = 1.1;
          addFever(s.juice, 0.35, 5.5);
          impulseSquash(s.squash, 1.32, 0.74);
          spawnPopup(s.juice, sx, ring.y - 30, `BOOST +${pts}!`, palette.gold, 1.2);
          particlesRef.current.ring(sx, ring.y, palette.cyan, 66, 0.4);
          particlesRef.current.burst(sx, ring.y, palette.gold, 14, 155, 0, 4.5, 0.45, 'star');
          playBounce(panFromX(sx));
        }
      }

      // Collect energy orbs & gold science stars
      for (let i = 0; i < s.orbs.length; i += 1) {
        const orb = s.orbs[i];
        if (orb.collected) continue;
        orb.phase += dt * 4.5;
        const sx = orb.x - s.distance + RUNNER_X;
        if (sx < -40 || sx > GAME_WIDTH + 40) continue;
        const distSq = (sx - cx) * (sx - cx) + (orb.y - cy) * (orb.y - cy);
        const radius = isHyper ? 60 : orb.kind === 'star' ? 34 : 30;
        if (distSq <= radius * radius) {
          orb.collected = true;
          s.combo += 1;
          const isStar = orb.kind === 'star';
          const pts = Math.round(
            (isStar ? 120 : 50 + Math.min(6, s.combo) * 8) * diffConfig.scoreMultiplier,
          );
          s.score += pts;
          addFever(s.juice, isStar ? 0.25 : 0.08, 5.5);
          if (isStar) {
            spawnPopup(s.juice, sx, orb.y - 20, `BINTANG +${pts}`, palette.fever, 1.12);
            particlesRef.current.burst(sx, orb.y, palette.gold, 12, 130, 0, 4.5, 0.4, 'star');
            playCombo(s.combo + 2, panFromX(sx));
          } else {
            particlesRef.current.burst(sx, orb.y, palette.gold, 6, 95, 0, 3, 0.28);
            if (s.combo % 3 === 0) playCombo(s.combo, panFromX(sx));
            else playCoin(panFromX(sx));
          }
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

        if (isHyper) {
          ob.hit = true;
          s.score += Math.round(55 * diffConfig.scoreMultiplier);
          addTrauma(s.juice, 0.25);
          triggerHitstop(s.juice, 0.03);
          particlesRef.current.ring(sx + ob.w * 0.5, cy, palette.fever, 52, 0.3);
          particlesRef.current.burst(sx + ob.w * 0.5, cy, palette.gold, 12, 165, 0, 4.5, 0.35, 'spark');
          spawnPopup(s.juice, sx + 12, cy - 22, 'REMPUH +55', palette.fever, 1.0);
          playBounce(panFromX(sx));
          continue;
        }

        if (ob.kind === 'gate-light' && s.shieldMode === 'light') {
          ob.hit = true;
          s.combo += 1;
          s.score += Math.round(65 * diffConfig.scoreMultiplier);
          addFever(s.juice, 0.16, 5.5);
          particlesRef.current.ring(sx + ob.w * 0.5, cy, palette.cyan, 44, 0.28);
          particlesRef.current.burst(sx + ob.w * 0.5, cy, palette.cyan, 10, 130, 0, 4, 0.32, 'spark');
          spawnPopup(s.juice, sx + 12, cy - 22, 'TEMBUS!', palette.cyan, 0.95);
          playCombo(s.combo, panFromX(sx));
          continue;
        }

        if (ob.kind === 'gate-heavy' && s.shieldMode === 'heavy') {
          ob.hit = true;
          s.combo += 1;
          s.score += Math.round(65 * diffConfig.scoreMultiplier);
          addFever(s.juice, 0.16, 5.5);
          particlesRef.current.ring(sx + ob.w * 0.5, cy, palette.amber, 44, 0.28);
          particlesRef.current.burst(sx + ob.w * 0.5, cy, palette.amber, 10, 130, 0, 4, 0.32, 'spark');
          spawnPopup(s.juice, sx + 12, cy - 22, 'TEMBUS!', palette.amber, 0.95);
          playCombo(s.combo, panFromX(sx));
          continue;
        }

        if (s.invulnTimer <= 0) {
          ob.hit = true;
          s.lives -= 1;
          s.combo = 0;
          s.invulnTimer = 1.25;
          s.podMood = 'hurt';
          s.podMoodTimer = 0.95;
          s.tipText =
            ob.kind === 'laser' || ob.kind === 'osc-gate'
              ? 'Elak pilon plasma dengan tukar graviti (Space)!'
              : ob.kind === 'gate-light'
                ? 'Pagar Biru perlukan Perisai RINGAN (Terapung)!'
                : 'Pagar Jingga perlukan Perisai BERAT (Tenggelam)!';
          s.tipTimer = 2.5;
          addTrauma(s.juice, 0.78);
          triggerHitstop(s.juice, 0.045);
          triggerScreenFlash(s.juice, palette.crimson, 0.3);
          impulseSquash(s.squash, 0.72, 1.32);
          spawnPopup(s.juice, cx, cy - 24, 'LANGGAR!', palette.crimson, 1.18);
          particlesRef.current.ring(cx, cy, palette.crimson, 58, 0.35);
          particlesRef.current.burst(cx, cy, palette.crimson, 16, 170, 0, 5, 0.42, 'spark');
          playHit(panFromX(sx));

          if (s.lives <= 0) {
            finishRun(false);
            return;
          }
        }
      }

      if (s.distance >= s.courseLength) {
        s.score += Math.round(220 * diffConfig.scoreMultiplier);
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
        setHyperActive(isHyper);
      }
    },
    [diffConfig.scoreMultiplier, finishRun, level.levelNumber],
  );

  const onDraw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, elapsed: number) => {
      const s = simRef.current;
      const palette = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, palette);
      const atmosphere = getBiomeAtmosphere(level.biomeKey, palette);
      const isDarkTheme =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDarkTheme ? palette.ink : palette.panel;

      if (!ambientRef.current || ambientRef.current.kind !== atmosphere.particleKind) {
        ambientRef.current = createAmbientField(
          w,
          h,
          atmosphere.particleKind === 'pollen' ? 'spark' : atmosphere.particleKind,
          atmosphere.particleColor,
          28,
        );
      }

      const isHyper = s.hyperBoostTimer > 0 || s.juice.feverActive;

      ctx.save();
      ctx.translate(s.juice.shakeX, s.juice.shakeY);

      // Rich kinetic tunnel backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, palette.space);
      bgGrad.addColorStop(0.5, atmosphere.skyMid);
      bgGrad.addColorStop(1, biome.skyTop);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-16, -16, w + 32, h + 32);

      // Far parallax curved energy ribs
      const scrollFar = (s.distance * 0.25) % 140;
      ctx.save();
      ctx.strokeStyle = isHyper ? palette.fever : palette.cyan;
      ctx.globalAlpha = isHyper ? 0.24 : 0.12;
      ctx.lineWidth = 2;
      for (let x = -scrollFar; x < w + 140; x += 140) {
        ctx.beginPath();
        ctx.moveTo(x + 28, CEIL_Y);
        ctx.quadraticCurveTo(x - 18, TUNNEL_MID_Y, x + 28, FLOOR_Y);
        ctx.stroke();
      }
      ctx.restore();

      // Layered parallax speed lines (faster during boost!)
      const lineSpeed = isHyper ? 2.4 : s.ringSpeedBoost > 0 ? 1.8 : 1;
      ctx.save();
      ctx.strokeStyle = isHyper ? palette.gold : hudLight;
      ctx.globalAlpha = isHyper ? 0.28 : 0.1;
      ctx.lineWidth = isHyper ? 2 : 1.2;
      for (let i = 0; i < 8; i += 1) {
        const ly = CEIL_Y + 26 + ((i * 41) % (FLOOR_Y - CEIL_Y - 52));
        const len = 48 + (i % 3) * 32;
        const lx = w - (((s.distance * lineSpeed * (0.6 + (i % 3) * 0.25) + i * 190) % (w + 180)) - 90);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + len, ly);
        ctx.stroke();
      }
      ctx.restore();

      // Ambient drifting particles
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // Ceiling & floor metallic rails
      ctx.fillStyle = palette.space;
      ctx.fillRect(0, 0, w, CEIL_Y);
      ctx.fillRect(0, FLOOR_Y, w, h - FLOOR_Y);

      ctx.fillStyle = isHyper ? palette.fever : palette.emerald;
      ctx.fillRect(0, CEIL_Y - 4, w, 4);
      ctx.fillRect(0, FLOOR_Y, w, 4);

      const scrollNear = s.distance % 72;
      ctx.fillStyle = isHyper ? palette.gold : palette.cyan;
      for (let x = -scrollNear; x < w + 72; x += 72) {
        drawCapsulePill(ctx, x, CEIL_Y - 14, 28, 5, isHyper ? palette.gold : palette.cyan);
        drawCapsulePill(ctx, x, FLOOR_Y + 9, 28, 5, isHyper ? palette.gold : palette.cyan);
      }

      // Progress bar inside ceiling
      const barX = 128;
      const barW = w - 280;
      const barY = 24;
      drawCapsulePill(ctx, barX, barY, barW, 12, palette.bgCanvas, palette.panelBorder, 1.5);
      const pct = Math.max(0, Math.min(1, s.distance / s.courseLength));
      drawCapsulePill(ctx, barX, barY, Math.max(12, barW * pct), 12, isHyper ? palette.fever : palette.emerald);

      // Quiz gate markers on progress bar
      for (const ob of s.obstacles) {
        if (ob.kind !== 'quiz-gate') continue;
        const gx = barX + (ob.x / s.courseLength) * barW;
        drawGlowOrb(ctx, gx, barY + 6, 8, palette.gold, palette.gold, ob.hit ? 0.15 : 0.45);
        ctx.fillStyle = ob.hit ? palette.emerald : palette.gold;
        ctx.beginPath();
        ctx.arc(gx, barY + 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = hudLight;
      ctx.fillText(`JARAK ${Math.round(pct * 100)}%`, 24, 34);
      ctx.textAlign = 'right';
      ctx.fillStyle = s.shieldMode === 'light' ? palette.cyan : palette.amber;
      ctx.fillText(s.shieldMode === 'light' ? 'PERISAI: RINGAN' : 'PERISAI: BERAT', w - 24, 34);

      // Fever banner
      const feverRatio = isHyper ? Math.max(0.25, s.hyperBoostTimer / 4.2, s.juice.feverTimer / 5.5) : s.juice.fever;
      if (feverRatio > 0.08 || isHyper) {
        drawFeverBanner(ctx, w, 84, feverRatio, isHyper, palette, elapsed);
      }

      // L7-L11 Telegraphed Laser Pulse lane hazard
      if (s.laserPulse) {
        const lp = s.laserPulse;
        const hy = lp.lane === 'top' ? CEIL_Y + 2 : FLOOR_Y - 46;
        if (lp.state === 'telegraph') {
          const prog = Math.min(1, lp.timer / lp.telegraphDuration);
          drawDangerTelegraph(ctx, 0, hy, w, 44, prog, palette.crimson, 'DENYUT LASER!');
        } else {
          ctx.save();
          ctx.fillStyle = palette.crimson;
          ctx.globalAlpha = 0.72 + Math.sin(elapsed * 55) * 0.18;
          ctx.fillRect(0, hy + 4, w, 36);
          ctx.fillStyle = palette.gold;
          ctx.fillRect(0, hy + 16, w, 12);
          ctx.fillStyle = hudLight;
          ctx.fillRect(0, hy + 20, w, 4);
          ctx.restore();
        }
      }

      // Finish portal
      const finishX = s.courseLength - s.distance + RUNNER_X;
      if (finishX > -60 && finishX < w + 80) {
        drawGlowOrb(ctx, finishX + 24, TUNNEL_MID_Y, 110, palette.gold, palette.emerald, 0.25);
        drawCapsulePill(ctx, finishX, CEIL_Y + 8, 48, FLOOR_Y - CEIL_Y - 16, palette.emerald, palette.gold, 4);
        ctx.font = '800 13px Plus Jakarta Sans, Inter, sans-serif';
        ctx.fillStyle = palette.space;
        ctx.textAlign = 'center';
        ctx.fillText('TAMAT', finishX + 24, TUNNEL_MID_Y + 4);
      }

      // Mid-air Hover Boost Rings (L4+)
      for (let i = 0; i < s.boostRings.length; i += 1) {
        const ring = s.boostRings[i];
        if (ring.used) continue;
        const sx = ring.x - s.distance + RUNNER_X;
        if (sx < -60 || sx > w + 60) continue;
        const pulse = ring.r + Math.sin(ring.phase) * 3;
        drawGlowOrb(ctx, sx, ring.y, pulse + 14, palette.cyan, palette.gold, 0.25);
        ctx.save();
        ctx.translate(sx, ring.y);
        ctx.strokeStyle = palette.cyan;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 0, pulse * 0.48, pulse, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = palette.gold;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.ellipse(0, 0, pulse * 0.34, pulse * 0.78, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Obstacles (Curved plasma pylons, oscillating gates, meniscus force curtains)
      for (let i = 0; i < s.obstacles.length; i += 1) {
        const ob = s.obstacles[i];
        const sx = ob.x - s.distance + RUNNER_X;
        if (sx > w + 50 || sx + ob.w < -50) continue;

        if (ob.kind === 'laser' || ob.kind === 'osc-gate') {
          const isOsc = ob.kind === 'osc-gate';
          const coreColor = isOsc ? palette.violet : palette.crimson;
          const midX = sx + ob.w * 0.5;

          // Oscillating rail guide track
          if (isOsc) {
            ctx.save();
            ctx.strokeStyle = palette.violet;
            ctx.globalAlpha = 0.26;
            ctx.lineWidth = 4;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(midX, CEIL_Y);
            ctx.lineTo(midX, FLOOR_Y);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          drawGlowOrb(ctx, midX, ob.y + ob.h * 0.5, ob.h * 0.42, coreColor, coreColor, ob.hit ? 0.08 : 0.22);

          // Organic tapered plasma pylon capsule
          ctx.save();
          ctx.globalAlpha = ob.hit ? 0.28 : 0.92;
          drawCapsulePill(ctx, sx + 3, ob.y + 4, ob.w - 6, ob.h - 8, coreColor, palette.gold, 2);

          // Animated electric plasma arc inside pylon
          ctx.strokeStyle = hudLight;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let py = ob.y + 16; py < ob.y + ob.h - 14; py += 14) {
            const zig = Math.sin(elapsed * 22 + py * 0.25 + ob.id) * 5;
            if (py === ob.y + 16) ctx.moveTo(midX + zig, py);
            else ctx.lineTo(midX + zig, py);
          }
          ctx.stroke();

          // Emitter caps
          drawCapsulePill(ctx, sx - 2, ob.y, ob.w + 4, 12, palette.bezelBg, palette.gold, 1.5);
          drawCapsulePill(ctx, sx - 2, ob.y + ob.h - 12, ob.w + 4, 12, palette.bezelBg, palette.gold, 1.5);
          ctx.restore();
        } else if (ob.kind === 'gate-light' || ob.kind === 'gate-heavy') {
          const isLight = ob.kind === 'gate-light';
          const color = isLight ? palette.cyan : palette.amber;
          const midX = sx + ob.w * 0.5;

          ctx.save();
          ctx.globalAlpha = ob.hit ? 0.14 : 0.44;
          drawCapsulePill(ctx, sx + 2, ob.y, ob.w - 4, ob.h, color, color, 2);
          ctx.restore();

          // Flowing vertical energy strands
          ctx.save();
          ctx.strokeStyle = color;
          ctx.globalAlpha = ob.hit ? 0.2 : 0.85;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let py = ob.y; py <= ob.y + ob.h; py += 18) {
            const waveX = midX + Math.sin(elapsed * 7 + py * 0.04) * 5;
            if (py === ob.y) ctx.moveTo(waveX, py);
            else ctx.lineTo(waveX, py);
          }
          ctx.stroke();
          ctx.restore();

          // Crisp vertical label badge
          ctx.save();
          ctx.translate(midX, ob.y + ob.h * 0.5);
          ctx.rotate(-Math.PI * 0.5);
          drawCapsulePill(ctx, -58, -11, 116, 22, palette.space, color, 1.5);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '800 10px Plus Jakarta Sans, Inter, sans-serif';
          ctx.fillStyle = hudLight;
          ctx.fillText(isLight ? 'RINGAN (BIRU)' : 'BERAT (JINGGA)', 0, 0.5);
          ctx.textBaseline = 'alphabetic';
          ctx.restore();
        } else if (ob.kind === 'quiz-gate') {
          const midX = sx + ob.w * 0.5;
          drawGlowOrb(ctx, midX, TUNNEL_MID_Y, 64, palette.gold, palette.gold, ob.hit ? 0.06 : 0.24);
          ctx.save();
          ctx.globalAlpha = ob.hit ? 0.12 : 0.3;
          drawCapsulePill(ctx, sx, ob.y + 4, ob.w, ob.h - 8, palette.gold, palette.gold, 2);
          ctx.restore();
          ctx.fillStyle = palette.gold;
          ctx.font = '800 16px Plus Jakarta Sans, Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('?', midX, TUNNEL_MID_Y + 6);
        }
      }

      // Energy Orbs & Gold Science Stars
      for (let i = 0; i < s.orbs.length; i += 1) {
        const orb = s.orbs[i];
        if (orb.collected) continue;
        const sx = orb.x - s.distance + RUNNER_X;
        if (sx < -30 || sx > w + 30) continue;
        if (orb.kind === 'star') {
          drawGlowOrb(ctx, sx, orb.y, 18, palette.fever, palette.gold, 0.38);
          drawStarShape(ctx, sx, orb.y, 13, 6, 5, palette.gold, hudLight, elapsed * 2.5 + orb.phase);
        } else {
          const pulse = 9 + Math.sin(orb.phase) * 2;
          drawGlowOrb(ctx, sx, orb.y, pulse + 8, palette.gold, palette.gold, 0.34);
          ctx.fillStyle = palette.gold;
          ctx.beginPath();
          ctx.arc(sx, orb.y, pulse, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hudLight;
          ctx.beginPath();
          ctx.arc(sx - 2.5, orb.y - 2.5, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Right-edge incoming hazard indicator pills
      for (let i = 0; i < s.obstacles.length; i += 1) {
        const ob = s.obstacles[i];
        if (ob.hit || ob.kind === 'quiz-gate') continue;
        const sx = ob.x - s.distance + RUNNER_X;
        if (sx > w && sx < w + 250) {
          const badgeY = Math.max(CEIL_Y + 20, Math.min(FLOOR_Y - 20, ob.y + ob.h * 0.5));
          const badgeColor =
            ob.kind === 'laser'
              ? palette.crimson
              : ob.kind === 'osc-gate'
                ? palette.violet
                : ob.kind === 'gate-light'
                  ? palette.cyan
                  : palette.amber;
          drawCapsulePill(ctx, w - 58, badgeY - 10, 52, 20, badgeColor, hudLight, 1);
          ctx.fillStyle = palette.space;
          ctx.font = '800 9px Inter, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            ob.kind === 'laser'
              ? 'LASER'
              : ob.kind === 'osc-gate'
                ? 'GERAK'
                : ob.kind === 'gate-light'
                  ? 'BIRU'
                  : 'JINGGA',
            w - 32,
            badgeY + 0.5,
          );
          ctx.textBaseline = 'alphabetic';
        }
      }

      // Curved glowing energy arc trail behind Hover-Pod
      if (s.trailHistory.length > 2) {
        ctx.save();
        ctx.strokeStyle = isHyper ? palette.fever : s.shieldMode === 'light' ? palette.cyan : palette.amber;
        ctx.lineCap = 'round';
        for (let i = 1; i < s.trailHistory.length; i += 1) {
          const p0 = s.trailHistory[i - 1];
          const p1 = s.trailHistory[i];
          const t = i / s.trailHistory.length;
          ctx.globalAlpha = t * (isHyper ? 0.65 : 0.42);
          ctx.lineWidth = 2 + t * (isHyper ? 10 : 6);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      particlesRef.current.draw(ctx);

      // Organic Quantum Hover-Pod Avatar
      const blinkSkip = s.invulnTimer > 0 && !isHyper && Math.floor(elapsed * 16) % 2 === 0;
      if (!blinkSkip) {
        const cx = RUNNER_X + RUNNER_SIZE * 0.5;
        const cy = s.runnerY + RUNNER_SIZE * 0.5;
        const modeColor = isHyper
          ? palette.fever
          : s.shieldMode === 'light'
            ? palette.cyan
            : palette.amber;
        const tiltAngle = Math.max(-0.35, Math.min(0.35, s.runnerVy * 0.00055));

        // Dual-tone orbiting Force Shield ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = modeColor;
        ctx.globalAlpha = isHyper ? 0.9 : 0.72;
        ctx.lineWidth = isHyper ? 3.5 : 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, RUNNER_SIZE * 0.78, elapsed * 3, elapsed * 3 + Math.PI * 1.45);
        ctx.stroke();
        ctx.strokeStyle = isHyper ? palette.gold : hudLight;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, RUNNER_SIZE * 0.9, -elapsed * 2.4, -elapsed * 2.4 + Math.PI * 0.9);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltAngle);
        ctx.scale(s.squash.scaleX, s.squash.scaleY);

        // Animated thruster plume
        const plumeLen = (isHyper ? 28 : 18) + Math.sin(elapsed * 40) * 5;
        drawGlowOrb(ctx, -18, 0, plumeLen * 0.85, palette.gold, modeColor, 0.45);
        ctx.fillStyle = palette.gold;
        ctx.beginPath();
        ctx.moveTo(-12, -7);
        ctx.lineTo(-14 - plumeLen, 0);
        ctx.lineTo(-12, 7);
        ctx.closePath();
        ctx.fill();

        // Sleek aerodynamic pod hull
        ctx.fillStyle = modeColor;
        ctx.beginPath();
        ctx.moveTo(22, 0);
        ctx.bezierCurveTo(18, -16, -6, -18, -18, -10);
        ctx.lineTo(-14, 0);
        ctx.lineTo(-18, 10);
        ctx.bezierCurveTo(-6, 18, 18, 16, 22, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Dorsal stabilizer fin oriented with gravity
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        if (s.gravityDir === 1) {
          ctx.moveTo(-4, -12);
          ctx.lineTo(-14, -22);
          ctx.lineTo(-14, -8);
        } else {
          ctx.moveTo(-4, 12);
          ctx.lineTo(-14, 22);
          ctx.lineTo(-14, 8);
        }
        ctx.closePath();
        ctx.fill();

        // Cockpit visor + expressive eyes
        drawCapsulePill(ctx, -2, -9, 19, 18, palette.space, hudLight, 1);
        drawExpressiveEyes(
          ctx,
          7,
          0,
          4.2,
          0.6,
          s.gravityDir * 0.35,
          s.podMood,
          palette.space,
          hudLight,
        );

        ctx.restore();
      }

      // Tip toast
      if (s.tipTimer > 0 && s.tipText) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.tipTimer);
        drawCapsulePill(ctx, w * 0.5 - 235, h - 44, 470, 28, palette.space, palette.emerald, 1.5);
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = hudLight;
        ctx.fillText(s.tipText, w * 0.5, h - 29.5);
        ctx.textBaseline = 'alphabetic';
        ctx.restore();
      }

      drawPopups(ctx, s.juice);
      drawScreenVignette(ctx, w, h, s.juice, s.laserPulse?.state === 'firing' ? 0.5 : 0);

      ctx.restore();
    },
    [level.biomeKey],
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
            backgroundColor: hyperActive
              ? 'var(--accent-gold-soft)'
              : shieldMode === 'light'
                ? 'var(--theme-f2-soft)'
                : 'var(--theme-f3-soft)',
            color: hyperActive
              ? 'var(--game-fever)'
              : shieldMode === 'light'
                ? 'var(--theme-f2)'
                : 'var(--theme-f3)',
          }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {progressPct}%{hyperActive ? ' · BOOST' : ''}
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={flipGravity}
              className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer transition-transform"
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
              className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-extrabold cursor-pointer transition-colors"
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
