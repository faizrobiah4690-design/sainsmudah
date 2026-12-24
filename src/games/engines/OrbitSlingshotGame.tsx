import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HelpCircle, Orbit, Rocket } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  addFever,
  addTrauma,
  createAmbientField,
  createJuiceState,
  drawPopups,
  drawScreenVignette,
  spawnPopup,
  stepJuice,
  triggerHitstop,
  triggerScreenFlash,
  updateAndDrawAmbient,
  type AmbientField,
  type JuiceState,
} from '../core/juice';
import { getBiomeAtmosphere, getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playCoin,
  playCombo,
  playCorrect,
  playFever,
  playHit,
  playLaser,
  playLevelStart,
  playWin,
  playWrong,
  unlockAudio,
} from '../core/sound';
import { GAME_HEIGHT, GAME_WIDTH, useGameCanvas } from '../core/useGameCanvas';
import { drawCapsulePill, drawGlowOrb, drawStarShape } from '../core/visuals';
import {
  DIFFICULTY_CONFIGS,
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

interface PlanetBody {
  x: number;
  y: number;
  radius: number;
  mass: number;
  hasRing: boolean;
  tone: 'cyan' | 'emerald' | 'violet' | 'amber';
}

interface DataBeacon {
  x: number;
  y: number;
  radius: number;
  captured: boolean;
  pulseOffset: number;
}

interface AsteroidObstacle {
  x: number;
  y: number;
  radius: number;
}

interface StarPoint {
  x: number;
  y: number;
  size: number;
  alpha: number;
}

interface BonusStarOrb {
  x: number;
  y: number;
  collected: boolean;
  phase: number;
}

interface ProbeBody {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  flightTime: number;
  trail: Array<{ x: number; y: number }>;
  shotBeacons: number;
  slingshotAwarded: number[];
  minPlanetDist: number[];
  slingshotGlowTimer: number;
}

interface SimState {
  phase: 'aiming' | 'flying' | 'gate' | 'won' | 'lost';
  score: number;
  probesLeft: number;
  maxProbes: number;
  launchX: number;
  launchY: number;
  angleDeg: number;
  powerPct: number;
  planets: PlanetBody[];
  beacons: DataBeacon[];
  asteroids: AsteroidObstacle[];
  stars: StarPoint[];
  bonusStars: BonusStarOrb[];
  lastTrail: Array<{ x: number; y: number }>;
  probe: ProbeBody;
  previewBonus: number;
  combo: number;
  tipText: string;
  tipTimer: number;
  correctAnswers: number;
  totalQuestions: number;
  questionCursor: number;
  helpUsed: number;
  dragging: boolean;
  dragPosX: number;
  dragPosY: number;
  dragIsPullBack: boolean;
  juice: JuiceState;
}

const FIXED_DT = 1 / 60;
const GRAV_SOFTENING = 420;
const MAX_FLIGHT_TIME = 7.2;

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

export function stepProbePhysics(
  x: number,
  y: number,
  vx: number,
  vy: number,
  planets: PlanetBody[],
  dt: number,
): { x: number; y: number; vx: number; vy: number } {
  let ax = 0;
  let ay = 0;
  for (let i = 0; i < planets.length; i += 1) {
    const p = planets[i];
    const dx = p.x - x;
    const dy = p.y - y;
    const distSq = dx * dx + dy * dy;
    const dist = Math.sqrt(distSq + GRAV_SOFTENING);
    const force = p.mass / (distSq + GRAV_SOFTENING);
    ax += (dx / dist) * force;
    ay += (dy / dist) * force;
  }
  const nvx = vx + ax * dt;
  const nvy = vy + ay * dt;
  return {
    x: x + nvx * dt,
    y: y + nvy * dt,
    vx: nvx,
    vy: nvy,
  };
}

export function getLaunchVelocity(angleDeg: number, powerPct: number): { vx: number; vy: number } {
  const rad = (angleDeg * Math.PI) / 180;
  const speed = 150 + (powerPct / 100) * 320;
  return {
    vx: Math.cos(rad) * speed,
    vy: Math.sin(rad) * speed,
  };
}

export function buildOrbitalMap(
  seed: number,
  levelNumber: number,
  hazardCount: number,
): {
  launchX: number;
  launchY: number;
  planets: PlanetBody[];
  beacons: DataBeacon[];
  asteroids: AsteroidObstacle[];
  stars: StarPoint[];
} {
  let rng = (seed * 9301 + levelNumber * 49297 + 233) >>> 0;
  const rand = () => {
    rng = (rng * 1664525 + 1013904223) >>> 0;
    return rng / 4294967296;
  };

  const stars: StarPoint[] = [];
  for (let i = 0; i < 64; i += 1) {
    stars.push({
      x: Math.round(rand() * GAME_WIDTH),
      y: Math.round(rand() * GAME_HEIGHT),
      size: rand() < 0.72 ? 1.5 : 2.6,
      alpha: 0.25 + rand() * 0.6,
    });
  }

  const launchX = 90;
  const launchY = Math.round(215 + (rand() - 0.5) * 60);

  const planets: PlanetBody[] = [];
  const planetCount = levelNumber <= 3 ? 1 : levelNumber <= 7 ? 2 : 3;
  const tones: PlanetBody['tone'][] = ['cyan', 'violet', 'emerald', 'amber'];

  if (planetCount === 1) {
    planets.push({
      x: Math.round(390 + (rand() - 0.5) * 50),
      y: Math.round(240 + (rand() - 0.5) * 55),
      radius: Math.round(36 + rand() * 10),
      mass: 2900000 + levelNumber * 160000,
      hasRing: levelNumber % 2 === 0,
      tone: tones[levelNumber % tones.length],
    });
  } else if (planetCount === 2) {
    planets.push({
      x: Math.round(315 + (rand() - 0.5) * 35),
      y: Math.round(155 + (rand() - 0.5) * 30),
      radius: 30 + Math.round(rand() * 7),
      mass: 2300000 + levelNumber * 90000,
      hasRing: false,
      tone: tones[levelNumber % tones.length],
    });
    planets.push({
      x: Math.round(525 + (rand() - 0.5) * 35),
      y: Math.round(325 + (rand() - 0.5) * 30),
      radius: 34 + Math.round(rand() * 8),
      mass: 2650000 + levelNumber * 100000,
      hasRing: true,
      tone: tones[(levelNumber + 1) % tones.length],
    });
  } else {
    planets.push({
      x: Math.round(280 + (rand() - 0.5) * 24),
      y: Math.round(145 + (rand() - 0.5) * 22),
      radius: 26,
      mass: 1950000,
      hasRing: false,
      tone: 'cyan',
    });
    planets.push({
      x: Math.round(445 + (rand() - 0.5) * 24),
      y: Math.round(315 + (rand() - 0.5) * 22),
      radius: 30,
      mass: 2350000,
      hasRing: true,
      tone: 'violet',
    });
    planets.push({
      x: Math.round(590 + (rand() - 0.5) * 20),
      y: Math.round(160 + (rand() - 0.5) * 22),
      radius: 25,
      mass: 1850000,
      hasRing: false,
      tone: 'amber',
    });
  }

  const beaconCount = Math.min(4, 2 + (levelNumber >= 5 ? 1 : 0) + (levelNumber >= 9 ? 1 : 0));
  const beacons: DataBeacon[] = [];
  const candidateSpots = [
    { x: 560, y: 120 },
    { x: 675, y: 245 },
    { x: 560, y: 375 },
    { x: 380, y: 95 },
    { x: 400, y: 390 },
    { x: 685, y: 135 },
  ];

  for (let i = 0; i < beaconCount; i += 1) {
    const base = candidateSpots[(i + levelNumber) % candidateSpots.length];
    let bx = base.x + Math.round((rand() - 0.5) * 32);
    let by = base.y + Math.round((rand() - 0.5) * 28);
    bx = Math.max(240, Math.min(GAME_WIDTH - 65, bx));
    by = Math.max(68, Math.min(GAME_HEIGHT - 68, by));
    const collidesPlanet = planets.some(
      (p) => Math.hypot(p.x - bx, p.y - by) < p.radius + 42,
    );
    if (collidesPlanet) {
      by = by < GAME_HEIGHT * 0.5 ? 78 : GAME_HEIGHT - 78;
    }
    beacons.push({ x: bx, y: by, radius: 18, captured: false, pulseOffset: rand() * Math.PI * 2 });
  }

  const asteroids: AsteroidObstacle[] = [];
  if (levelNumber >= 4) {
    const astCount = Math.min(4, Math.max(1, Math.floor((hazardCount - 2) * 0.7)));
    for (let i = 0; i < astCount; i += 1) {
      const ax = Math.round(240 + rand() * 440);
      const ay = Math.round(90 + rand() * 300);
      const clearPlanet = planets.every((p) => Math.hypot(p.x - ax, p.y - ay) > p.radius + 54);
      const clearBeacon = beacons.every((b) => Math.hypot(b.x - ax, b.y - ay) > 58);
      const clearLaunch = Math.hypot(launchX - ax, launchY - ay) > 105;
      if (clearPlanet && clearBeacon && clearLaunch) {
        asteroids.push({ x: ax, y: ay, radius: Math.round(14 + rand() * 8) });
      }
    }
  }

  return { launchX, launchY, planets, beacons, asteroids, stars };
}

function buildBonusStars(
  planets: PlanetBody[],
  beacons: DataBeacon[],
  levelNumber: number,
  seed: number,
): BonusStarOrb[] {
  if (levelNumber < 5) return [];
  const stars: BonusStarOrb[] = [];
  // Place optional non-blocking star orbs near skillful slingshot periapsis curves
  for (let i = 0; i < Math.min(2, planets.length); i += 1) {
    const p = planets[i];
    const angle = (seed + i * 2 + levelNumber) % 2 === 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const sx = Math.max(160, Math.min(GAME_WIDTH - 60, p.x + Math.cos(angle) * (p.radius + 46)));
    const sy = Math.max(58, Math.min(GAME_HEIGHT - 58, p.y + Math.sin(angle) * (p.radius + 46)));
    const overlapsBeacon = beacons.some((b) => Math.hypot(b.x - sx, b.y - sy) < 42);
    if (!overlapsBeacon) {
      stars.push({ x: sx, y: sy, collected: false, phase: i * 1.7 });
    }
  }
  return stars;
}

function computeGravityAt(x: number, y: number, planets: PlanetBody[]): number {
  let ax = 0;
  let ay = 0;
  for (let i = 0; i < planets.length; i += 1) {
    const p = planets[i];
    const dx = p.x - x;
    const dy = p.y - y;
    const distSq = dx * dx + dy * dy;
    const dist = Math.sqrt(distSq + GRAV_SOFTENING);
    const force = p.mass / (distSq + GRAV_SOFTENING);
    ax += (dx / dist) * force;
    ay += (dy / dist) * force;
  }
  return Math.hypot(ax, ay);
}

export function OrbitSlingshotGame({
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
  const maxProbes = Math.max(4, diffConfig.lives + 3);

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
  const [probesLeft, setProbesLeft] = useState(maxProbes);
  const [beaconsDone, setBeaconsDone] = useState(0);
  const [beaconsTotal, setBeaconsTotal] = useState(2);
  const [angleDeg, setAngleDeg] = useState(-22);
  const [powerPct, setPowerPct] = useState(68);
  const [isFlying, setIsFlying] = useState(false);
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
    const map = buildOrbitalMap(level.seed, level.levelNumber, level.waveOrHazardCount);
    return {
      phase: 'aiming',
      score: 0,
      probesLeft: maxProbes,
      maxProbes,
      launchX: map.launchX,
      launchY: map.launchY,
      angleDeg: -22,
      powerPct: 68,
      planets: map.planets,
      beacons: map.beacons,
      asteroids: map.asteroids,
      stars: map.stars,
      bonusStars: buildBonusStars(map.planets, map.beacons, level.levelNumber, level.seed),
      lastTrail: [],
      probe: {
        active: false,
        x: map.launchX,
        y: map.launchY,
        vx: 0,
        vy: 0,
        flightTime: 0,
        trail: [],
        shotBeacons: 0,
        slingshotAwarded: [],
        minPlanetDist: map.planets.map(() => 9999),
        slingshotGlowTimer: 0,
      },
      previewBonus: 0,
      combo: 0,
      tipText:
        level.levelNumber >= 5
          ? 'Tarik belakang untuk lastik! Lalu rapat planet untuk bonus!'
          : 'Tarik pad pelancar atau guna gelangsar untuk sasar suar data!',
      tipTimer: 3.4,
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      helpUsed: 0,
      dragging: false,
      dragPosX: map.launchX,
      dragPosY: map.launchY,
      dragIsPullBack: false,
      juice: createJuiceState(),
    };
  }, [level.levelNumber, level.seed, level.waveOrHazardCount, maxProbes]);

  const simRef = useRef<SimState>(createInitialState());

  const finishRun = useCallback(
    (won: boolean) => {
      const s = simRef.current;
      if (reportedRef.current) return;
      reportedRef.current = true;
      s.phase = won ? 'won' : 'lost';
      s.probe.active = false;

      const palette = readGamePalette();
      if (won) {
        s.score += Math.round(s.probesLeft * 110 * diffConfig.scoreMultiplier);
        particlesRef.current.confetti(
          GAME_WIDTH * 0.5,
          GAME_HEIGHT * 0.36,
          [palette.gold, palette.cyan, palette.emerald, palette.fever],
          44,
        );
      }

      const stars = won
        ? s.probesLeft >= Math.ceil(s.maxProbes * 0.5) || s.score >= level.targetScore
          ? 3
          : s.probesLeft >= 2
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
      setProbesLeft(s.probesLeft);
      setIsFlying(false);
      setResult(runResult);
      onCompleteRef.current(runResult);
    },
    [diffConfig.scoreMultiplier, difficulty, game.id, level.levelNumber, level.targetScore],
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
    setProbesLeft(fresh.probesLeft);
    setBeaconsDone(0);
    setBeaconsTotal(fresh.beacons.length);
    setAngleDeg(fresh.angleDeg);
    setPowerPct(fresh.powerPct);
    setIsFlying(false);
    playLevelStart();
  }, [createInitialState]);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  const launchProbe = useCallback(() => {
    unlockAudio();
    const s = simRef.current;
    if (s.phase !== 'aiming' || s.probesLeft <= 0 || paused || overlayOpen || activeGate || result) return;
    const vel = getLaunchVelocity(s.angleDeg, s.powerPct);
    s.probesLeft -= 1;
    s.phase = 'flying';
    s.probe = {
      active: true,
      x: s.launchX,
      y: s.launchY,
      vx: vel.vx,
      vy: vel.vy,
      flightTime: 0,
      trail: [{ x: s.launchX, y: s.launchY }],
      shotBeacons: 0,
      slingshotAwarded: [],
      minPlanetDist: s.planets.map(() => 9999),
      slingshotGlowTimer: 0,
    };
    setProbesLeft(s.probesLeft);
    setIsFlying(true);
    playLaser(panFromX(s.launchX));
    particlesRef.current.ring(s.launchX, s.launchY, readGamePalette().cyan, 44, 0.32);
    particlesRef.current.burst(
      s.launchX,
      s.launchY,
      readGamePalette().cyan,
      14,
      135,
      0,
      4,
      0.4,
      'spark',
    );
  }, [activeGate, overlayOpen, paused, result]);

  const triggerScienceHelp = useCallback(() => {
    unlockAudio();
    const s = simRef.current;
    if (s.phase !== 'aiming' || paused || overlayOpen || activeGate || result) return;
    const pool = questionsRef.current;
    if (pool.length === 0) return;
    const q = pool[s.questionCursor % pool.length];
    s.questionCursor += 1;
    s.helpUsed += 1;
    s.phase = 'gate';
    setActiveGate(q);
  }, [activeGate, overlayOpen, paused, result]);

  useEffect(() => {
    const clearDrag = () => {
      simRef.current.dragging = false;
    };
    const isInteractiveTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || target.isContentEditable;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isInteractiveTarget(e.target)) return;
      if (paused || overlayOpen || activeGate || result) return;
      if (e.code === 'Space') {
        e.preventDefault();
        launchProbe();
      }
    };
    window.addEventListener('blur', clearDrag);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('blur', clearDrag);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeGate, launchProbe, overlayOpen, paused, result]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const s = simRef.current;
      const palette = readGamePalette();
      s.totalQuestions += 1;
      setActiveGate(null);
      if (correct) {
        s.correctAnswers += 1;
        s.probesLeft += 2;
        s.maxProbes = Math.max(s.maxProbes, s.probesLeft);
        s.previewBonus += 45;
        s.score += Math.round(150 * diffConfig.scoreMultiplier);
        s.tipText = 'Tepat! +2 Prob tambahan & ramalan orbit lebih panjang!';
        s.tipTimer = 2.8;
        spawnPopup(s.juice, s.launchX + 60, s.launchY - 40, '+2 PROB!', palette.gold, 1.2);
        triggerScreenFlash(s.juice, palette.emerald, 0.22);
        particlesRef.current.ring(s.launchX, s.launchY, palette.gold, 56, 0.42);
        playCorrect();
      } else {
        s.tipText = 'Jawapan kurang tepat. Cuba kira lengkung graviti dengan teliti.';
        s.tipTimer = 2.4;
        playWrong();
      }
      s.phase = 'aiming';
      setProbesLeft(s.probesLeft);
      setScore(Math.round(s.score));
    },
    [diffConfig.scoreMultiplier],
  );

  const endProbeFlight = useCallback(
    (reason: string) => {
      const s = simRef.current;
      if (s.probe.trail.length > 4) {
        s.lastTrail = s.probe.trail.slice();
      }
      s.probe.active = false;
      setIsFlying(false);
      const remaining = s.beacons.filter((b) => !b.captured).length;
      if (remaining === 0) {
        finishRun(true);
        return;
      }
      if (s.probesLeft <= 0) {
        finishRun(false);
        return;
      }
      s.phase = 'aiming';
      s.tipText = reason;
      s.tipTimer = 2.2;
    },
    [finishRun],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      const palette = readGamePalette();
      particlesRef.current.update(dt);
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);
      if (s.probe.slingshotGlowTimer > 0) {
        s.probe.slingshotGlowTimer = Math.max(0, s.probe.slingshotGlowTimer - dt);
      }

      const hitstopActive = stepJuice(s.juice, dt, 10);
      if (hitstopActive || s.phase !== 'flying' || !s.probe.active) return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);
      const subSteps = Math.max(1, Math.min(4, Math.ceil(simDt / FIXED_DT)));
      const stepDt = simDt / subSteps;

      for (let step = 0; step < subSteps; step += 1) {
        const next = stepProbePhysics(
          s.probe.x,
          s.probe.y,
          s.probe.vx,
          s.probe.vy,
          s.planets,
          stepDt,
        );
        s.probe.x = next.x;
        s.probe.y = next.y;
        s.probe.vx = next.vx;
        s.probe.vy = next.vy;
        s.probe.flightTime += stepDt;

        // Slingshot gravity-assist close flyby detector
        for (let pi = 0; pi < s.planets.length; pi += 1) {
          const p = s.planets[pi];
          const dist = Math.hypot(s.probe.x - p.x, s.probe.y - p.y);
          const prevMin = s.probe.minPlanetDist[pi] ?? 9999;
          if (dist < prevMin) {
            s.probe.minPlanetDist[pi] = dist;
          } else if (
            !s.probe.slingshotAwarded.includes(pi) &&
            prevMin <= p.radius + 60 &&
            prevMin > p.radius + 6 &&
            dist > prevMin + 14
          ) {
            s.probe.slingshotAwarded.push(pi);
            s.probe.slingshotGlowTimer = 1.4;
            const bonus = Math.round(150 * diffConfig.scoreMultiplier);
            s.score += bonus;
            setScore(Math.round(s.score));
            addTrauma(s.juice, 0.34);
            addFever(s.juice, 0.4, 3.5);
            spawnPopup(
              s.juice,
              s.probe.x,
              s.probe.y - 26,
              `LASTIK GRAVITI! +${bonus}`,
              palette.fever,
              1.18,
              1.25,
            );
            particlesRef.current.ring(p.x, p.y, palette.fever, p.radius + 54, 0.45);
            particlesRef.current.burst(s.probe.x, s.probe.y, palette.gold, 14, 150, 0, 4.5, 0.45, 'star');
            playFever();
          }
        }

        // Optional non-blocking Bonus Star Orbs (L5-L11)
        for (let si = 0; si < s.bonusStars.length; si += 1) {
          const st = s.bonusStars[si];
          if (st.collected) continue;
          if (Math.hypot(s.probe.x - st.x, s.probe.y - st.y) <= 24) {
            st.collected = true;
            const pts = Math.round(120 * diffConfig.scoreMultiplier);
            s.score += pts;
            setScore(Math.round(s.score));
            spawnPopup(s.juice, st.x, st.y - 24, `BINTANG +${pts}`, palette.gold, 1.1);
            particlesRef.current.ring(st.x, st.y, palette.gold, 42, 0.35);
            particlesRef.current.burst(st.x, st.y, palette.gold, 14, 140, 0, 4.5, 0.45, 'star');
            playCombo(s.combo + 3, panFromX(st.x));
          }
        }

        // Beacon capture check
        for (let i = 0; i < s.beacons.length; i += 1) {
          const b = s.beacons[i];
          if (b.captured) continue;
          if (Math.hypot(s.probe.x - b.x, s.probe.y - b.y) <= b.radius + 11) {
            b.captured = true;
            s.combo += 1;
            s.probe.shotBeacons += 1;
            const pts = Math.round(180 * diffConfig.scoreMultiplier);
            s.score += pts;
            const done = s.beacons.filter((item) => item.captured).length;
            setBeaconsDone(done);
            setScore(Math.round(s.score));
            particlesRef.current.ring(b.x, b.y, palette.gold, 56, 0.42);
            particlesRef.current.burst(b.x, b.y, palette.gold, 18, 165, 0, 5, 0.55, 'star');

            if (s.probe.shotBeacons >= 2) {
              const comboBonus = Math.round(160 * s.probe.shotBeacons * diffConfig.scoreMultiplier);
              s.score += comboBonus;
              setScore(Math.round(s.score));
              triggerHitstop(s.juice, 0.045);
              addTrauma(s.juice, 0.42);
              spawnPopup(
                s.juice,
                b.x,
                b.y - 34,
                `ORBIT MASTER x${s.probe.shotBeacons}!`,
                palette.fever,
                1.3,
                1.35,
              );
              particlesRef.current.confetti(
                b.x,
                b.y,
                [palette.gold, palette.cyan, palette.emerald, palette.fever],
                26,
              );
              playFever();
            } else {
              spawnPopup(s.juice, b.x, b.y - 26, `SUAR +${pts}`, palette.gold, 1.08);
              playCoin(panFromX(b.x));
            }

            if (done >= s.beacons.length) {
              finishRun(true);
              return;
            }
          }
        }

        // Planet collision
        for (let i = 0; i < s.planets.length; i += 1) {
          const p = s.planets[i];
          if (Math.hypot(s.probe.x - p.x, s.probe.y - p.y) <= p.radius + 6) {
            addTrauma(s.juice, 0.65);
            triggerHitstop(s.juice, 0.045);
            triggerScreenFlash(s.juice, palette.crimson, 0.28);
            particlesRef.current.ring(s.probe.x, s.probe.y, palette.crimson, 50, 0.35);
            particlesRef.current.burst(s.probe.x, s.probe.y, palette.crimson, 18, 160, 0, 4.5, 0.45, 'spark');
            spawnPopup(s.juice, s.probe.x, s.probe.y - 22, 'TERHEMPAS!', palette.crimson, 1.15);
            playHit(panFromX(s.probe.x));
            endProbeFlight('Prob terhempas ke planet! Ubah sudut atau kuasa.');
            return;
          }
        }

        // Asteroid collision
        for (let i = 0; i < s.asteroids.length; i += 1) {
          const ast = s.asteroids[i];
          if (Math.hypot(s.probe.x - ast.x, s.probe.y - ast.y) <= ast.radius + 7) {
            addTrauma(s.juice, 0.52);
            triggerHitstop(s.juice, 0.04);
            triggerScreenFlash(s.juice, palette.amber, 0.22);
            particlesRef.current.ring(s.probe.x, s.probe.y, palette.amber, 42, 0.32);
            particlesRef.current.burst(s.probe.x, s.probe.y, palette.amber, 14, 140, 0, 4, 0.4, 'spark');
            spawnPopup(s.juice, s.probe.x, s.probe.y - 22, 'ASTEROID!', palette.amber, 1.1);
            playHit(panFromX(s.probe.x));
            endProbeFlight('Terkena asteroid! Cuba lintasan graviti lain.');
            return;
          }
        }

        if (
          s.probe.x < -45 ||
          s.probe.x > GAME_WIDTH + 45 ||
          s.probe.y < -45 ||
          s.probe.y > GAME_HEIGHT + 45 ||
          s.probe.flightTime > MAX_FLIGHT_TIME
        ) {
          endProbeFlight('Prob keluar dari orbit. Semak jejak bayang!');
          return;
        }
      }

      s.probe.trail.push({ x: s.probe.x, y: s.probe.y });
      if (s.probe.trail.length > 90) s.probe.trail.shift();

      if (s.probe.slingshotGlowTimer > 0) {
        particlesRef.current.spawn(s.probe.x, s.probe.y, 0, 0, palette.fever, 4.5, 0.35, 0, 'star');
      }
    },
    [diffConfig.scoreMultiplier, endProbeFlight, finishRun],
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

      if (!ambientRef.current || ambientRef.current.kind !== 'star') {
        ambientRef.current = createAmbientField(w, h, 'star', atmosphere.particleColor, 26);
      }

      ctx.save();
      ctx.translate(s.juice.shakeX, s.juice.shakeY);

      // Deep nebula backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, palette.space);
      bgGrad.addColorStop(0.55, atmosphere.skyMid);
      bgGrad.addColorStop(1, biome.skyBottom);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-16, -16, w + 32, h + 32);

      // Soft nebula color clouds (layered radial gradients)
      drawGlowOrb(ctx, w * 0.25, h * 0.22, 180, palette.violet, palette.violet, 0.14);
      drawGlowOrb(ctx, w * 0.72, h * 0.72, 210, palette.cyan, palette.violet, 0.12);

      // Twinkling background stars
      for (let i = 0; i < s.stars.length; i += 1) {
        const st = s.stars[i];
        const twinkle = 0.75 + Math.sin(elapsed * 2.2 + i * 1.3) * 0.25;
        ctx.save();
        ctx.globalAlpha = st.alpha * twinkle;
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // Ghost previous launch trajectory (so players iterate!)
      if (s.lastTrail.length > 2) {
        ctx.save();
        ctx.strokeStyle = hudLight;
        ctx.globalAlpha = 0.24;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.moveTo(s.lastTrail[0].x, s.lastTrail[0].y);
        for (let i = 1; i < s.lastTrail.length; i += 1) {
          ctx.lineTo(s.lastTrail[i].x, s.lastTrail[i].y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Gravity wells & lush shaded planets with atmospheric halos & 2-pass tilted rings
      for (let i = 0; i < s.planets.length; i += 1) {
        const p = s.planets[i];
        const pColor =
          p.tone === 'cyan'
            ? palette.cyan
            : p.tone === 'violet'
              ? palette.violet
              : p.tone === 'amber'
                ? palette.amber
                : palette.emerald;

        // Atmospheric halo & concentric gravity well contour rings
        drawGlowOrb(ctx, p.x, p.y, p.radius + 32, pColor, pColor, 0.28);

        ctx.save();
        ctx.strokeStyle = pColor;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 42, elapsed * 0.2, elapsed * 0.2 + Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.1;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + 82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Back half of ring
        if (p.hasRing) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(-0.28);
          ctx.strokeStyle = palette.gold;
          ctx.globalAlpha = 0.52;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.radius + 22, 9, 0, Math.PI, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Planet sphere body with radial shading & cloud bands
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.clip();

        const sphereGrad = ctx.createRadialGradient(
          p.x - p.radius * 0.32,
          p.y - p.radius * 0.32,
          p.radius * 0.1,
          p.x,
          p.y,
          p.radius * 1.15,
        );
        sphereGrad.addColorStop(0, hudLight);
        sphereGrad.addColorStop(0.28, pColor);
        sphereGrad.addColorStop(1, palette.space);
        ctx.fillStyle = sphereGrad;
        ctx.fillRect(p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);

        // Soft painted cloud bands
        ctx.fillStyle = hudLight;
        ctx.globalAlpha = 0.14;
        for (let b = -1; b <= 1; b += 1) {
          const bandY = p.y + b * (p.radius * 0.44) + Math.sin(elapsed * 0.6 + b + i) * 2;
          ctx.beginPath();
          ctx.ellipse(p.x, bandY, p.radius * 1.1, p.radius * 0.16, -0.16, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Atmospheric rim arc
        ctx.save();
        ctx.strokeStyle = hudLight;
        ctx.globalAlpha = 0.32;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, Math.PI * 0.9, Math.PI * 1.65);
        ctx.stroke();
        ctx.restore();

        // Front half of ring
        if (p.hasRing) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(-0.28);
          ctx.strokeStyle = palette.gold;
          ctx.globalAlpha = 0.82;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.radius + 22, 9, 0, 0, Math.PI);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Rotating faceted asteroids
      for (let i = 0; i < s.asteroids.length; i += 1) {
        const ast = s.asteroids[i];
        ctx.save();
        ctx.translate(ast.x, ast.y);
        ctx.rotate(elapsed * (0.3 + (i % 3) * 0.15) * (i % 2 === 0 ? 1 : -1));
        ctx.fillStyle = palette.brick;
        ctx.beginPath();
        const sides = 7;
        for (let k = 0; k < sides; k += 1) {
          const a = (k / sides) * Math.PI * 2;
          const rr = ast.radius * (k % 2 === 0 ? 1.04 : 0.82);
          if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
          else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = palette.amber;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Tiny crater dot
        ctx.fillStyle = palette.space;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(ast.radius * 0.25, -ast.radius * 0.2, ast.radius * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Optional Bonus Star Orbs (L5-L11)
      for (let i = 0; i < s.bonusStars.length; i += 1) {
        const st = s.bonusStars[i];
        if (st.collected) continue;
        drawGlowOrb(ctx, st.x, st.y, 20, palette.fever, palette.gold, 0.34);
        drawStarShape(ctx, st.x, st.y, 12, 5.5, 5, palette.gold, hudLight, elapsed * 2 + st.phase);
      }

      // Pulsing holographic Data Beacons
      for (let i = 0; i < s.beacons.length; i += 1) {
        const b = s.beacons[i];
        if (b.captured) continue;
        const pulse = 18 + Math.sin(elapsed * 4 + b.pulseOffset) * 3;
        drawGlowOrb(ctx, b.x, b.y, pulse + 12, palette.gold, palette.cyan, 0.28);

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(elapsed * 1.4 + b.pulseOffset);
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.arc(0, 0, pulse + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        ctx.fillStyle = palette.gold;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y - 12);
        ctx.lineTo(b.x + 12, b.y);
        ctx.lineTo(b.x, b.y + 12);
        ctx.lineTo(b.x - 12, b.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = palette.space;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Exact dotted Newtonian trajectory preview while aiming
      if (s.phase === 'aiming') {
        const vel = getLaunchVelocity(s.angleDeg, s.powerPct);
        let px = s.launchX;
        let py = s.launchY;
        let pvx = vel.vx;
        let pvy = vel.vy;
        const baseSteps = diffConfig.hintVisible ? 66 : 44;
        const steps = baseSteps + s.previewBonus;
        const pts: Array<{ x: number; y: number }> = [];
        let willHitBeacon = false;

        for (let i = 0; i < steps; i += 1) {
          const next = stepProbePhysics(px, py, pvx, pvy, s.planets, FIXED_DT * 2);
          px = next.x;
          py = next.y;
          pvx = next.vx;
          pvy = next.vy;
          const hitPlanet = s.planets.some((pl) => Math.hypot(px - pl.x, py - pl.y) <= pl.radius + 4);
          if (hitPlanet || px < 0 || px > w || py < 0 || py > h) break;
          if (s.beacons.some((b) => !b.captured && Math.hypot(px - b.x, py - b.y) <= b.radius + 11)) {
            willHitBeacon = true;
          }
          pts.push({ x: px, y: py });
        }

        for (let i = 0; i < pts.length; i += 1) {
          ctx.save();
          ctx.globalAlpha = Math.max(0.18, 0.94 - i / Math.max(1, pts.length));
          ctx.fillStyle = willHitBeacon
            ? palette.gold
            : s.previewBonus > 0
              ? palette.emerald
              : palette.cyan;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, willHitBeacon ? 3.5 : 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Elastic slingshot tension bands when dragging back
        if (s.dragging && s.dragIsPullBack) {
          ctx.save();
          ctx.strokeStyle = palette.fever;
          ctx.lineWidth = 3;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.moveTo(s.launchX, s.launchY - 14);
          ctx.lineTo(s.dragPosX, s.dragPosY);
          ctx.lineTo(s.launchX, s.launchY + 14);
          ctx.stroke();
          drawGlowOrb(ctx, s.dragPosX, s.dragPosY, 16, palette.fever, palette.gold, 0.4);
          ctx.restore();
        }
      }

      // Active probe trail (golden flame during slingshot assist!)
      if (s.probe.trail.length > 1) {
        const assistActive = s.probe.slingshotGlowTimer > 0;
        ctx.save();
        ctx.strokeStyle = assistActive ? palette.fever : palette.emerald;
        ctx.lineCap = 'round';
        for (let i = 1; i < s.probe.trail.length; i += 1) {
          const t = i / s.probe.trail.length;
          ctx.globalAlpha = t * 0.85;
          ctx.lineWidth = 1.5 + t * (assistActive ? 5.5 : 3);
          ctx.beginPath();
          ctx.moveTo(s.probe.trail[i - 1].x, s.probe.trail[i - 1].y);
          ctx.lineTo(s.probe.trail[i].x, s.probe.trail[i].y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Launch pad ring
      drawGlowOrb(ctx, s.launchX, s.launchY, 30, palette.emerald, palette.cyan, 0.22);
      ctx.save();
      ctx.strokeStyle = palette.emerald;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(s.launchX, s.launchY, 22, 0, Math.PI * 2);
      ctx.stroke();
      // Power arc gauge around launch pad
      const powerArc = (s.powerPct / 100) * Math.PI * 2;
      ctx.strokeStyle = palette.gold;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(s.launchX, s.launchY, 27, -Math.PI * 0.5, -Math.PI * 0.5 + powerArc);
      ctx.stroke();
      ctx.restore();

      // Probe head
      const probeX = s.probe.active ? s.probe.x : s.launchX;
      const probeY = s.probe.active ? s.probe.y : s.launchY;
      const probeAngle = s.probe.active
        ? Math.atan2(s.probe.vy, s.probe.vx)
        : (s.angleDeg * Math.PI) / 180;

      ctx.save();
      ctx.translate(probeX, probeY);
      ctx.rotate(probeAngle);
      if (s.probe.active) {
        const plume = 12 + Math.sin(elapsed * 45) * 4;
        const pCol = s.probe.slingshotGlowTimer > 0 ? palette.fever : palette.cyan;
        drawGlowOrb(ctx, -10, 0, plume, palette.gold, pCol, 0.5);
        ctx.fillStyle = palette.gold;
        ctx.beginPath();
        ctx.moveTo(-6, -4);
        ctx.lineTo(-8 - plume, 0);
        ctx.lineTo(-6, 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = hudLight;
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(-8, -7.5);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-8, 7.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = s.probe.slingshotGlowTimer > 0 ? palette.fever : palette.cyan;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      particlesRef.current.draw(ctx);

      // Physics telemetry HUD capsules
      const velNow = s.probe.active
        ? Math.hypot(s.probe.vx, s.probe.vy)
        : 150 + (s.powerPct / 100) * 320;
      const gravNow = computeGravityAt(probeX, probeY, s.planets);
      const aimHudText = `SUDUT ${Math.round(s.angleDeg)}° · HALAJU ${Math.round(velNow)} m/s · GRAVITI ${Math.round(gravNow)}`;
      const beaconHudText = `SUAR ${s.beacons.filter((b) => b.captured).length}/${s.beacons.length}`;
      ctx.font = '800 11px Inter, system-ui, sans-serif';
      const aimPillW = Math.ceil(ctx.measureText(aimHudText).width) + 28;
      const beaconPillW = Math.ceil(ctx.measureText(beaconHudText).width) + 26;

      drawCapsulePill(ctx, 12, 8, aimPillW, 26, palette.space, palette.emerald, 1.4);
      drawCapsulePill(ctx, w - 12 - beaconPillW, 8, beaconPillW, 26, palette.space, palette.gold, 1.4);

      ctx.textBaseline = 'middle';
      ctx.fillStyle = hudLight;
      ctx.textAlign = 'left';
      ctx.fillText(aimHudText, 26, 21.5);
      ctx.textAlign = 'right';
      ctx.fillStyle = palette.gold;
      ctx.fillText(beaconHudText, w - 25, 21.5);
      ctx.textBaseline = 'alphabetic';

      if (s.tipTimer > 0 && s.tipText) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.tipTimer);
        drawCapsulePill(ctx, w * 0.5 - 235, h - 38, 470, 26, palette.space, palette.emerald, 1.5);
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = hudLight;
        ctx.fillText(s.tipText, w * 0.5, h - 24.5);
        ctx.textBaseline = 'alphabetic';
        ctx.restore();
      }

      drawPopups(ctx, s.juice);
      drawScreenVignette(ctx, w, h, s.juice, 0);

      ctx.restore();
    },
    [diffConfig.hintVisible, level.biomeKey],
  );

  const updateAimFromPointer = useCallback((clientX: number, clientY: number, rect: DOMRect) => {
    const s = simRef.current;
    if (s.phase !== 'aiming') return;
    const gx = ((clientX - rect.left) / Math.max(1, rect.width)) * GAME_WIDTH;
    const gy = ((clientY - rect.top) / Math.max(1, rect.height)) * GAME_HEIGHT;
    const useForward = gx > s.launchX + 20;
    const aimDx = useForward ? gx - s.launchX : s.launchX - gx;
    const aimDy = useForward ? gy - s.launchY : s.launchY - gy;
    const dist = Math.hypot(aimDx, aimDy);
    s.dragPosX = gx;
    s.dragPosY = gy;
    s.dragIsPullBack = !useForward;
    if (dist < 10) return;

    const rawDeg = (Math.atan2(aimDy, aimDx) * 180) / Math.PI;
    const clampedDeg = Math.max(-75, Math.min(75, rawDeg));
    const clampedPower = Math.max(30, Math.min(100, (dist / (useForward ? 260 : 120)) * 100));

    s.angleDeg = clampedDeg;
    s.powerPct = clampedPower;
    setAngleDeg(Math.round(clampedDeg));
    setPowerPct(Math.round(clampedPower));
  }, []);

  const { canvasRef } = useGameCanvas({
    paused: paused || overlayOpen || Boolean(activeGate) || Boolean(result),
    onUpdate,
    onDraw,
    onAutoPause: () => {
      simRef.current.dragging = false;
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
      lives={probesLeft}
      maxLives={Math.max(maxProbes, probesLeft)}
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
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {beaconsDone}/{beaconsTotal} Suar
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-col gap-2.5 px-3 py-2.5 lg:flex-row lg:items-center lg:justify-between sm:px-4">
          <div className="grid flex-1 gap-2 sm:grid-cols-2">
            <label className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
              <span className="w-16 shrink-0 tabular-nums">Sudut {angleDeg}°</span>
              <input
                type="range"
                min={-75}
                max={75}
                value={angleDeg}
                disabled={isFlying}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  simRef.current.angleDeg = val;
                  setAngleDeg(val);
                }}
                className="w-full accent-emerald-600"
              />
            </label>
            <label className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
              <span className="w-16 shrink-0 tabular-nums">Kuasa {powerPct}%</span>
              <input
                type="range"
                min={30}
                max={100}
                value={powerPct}
                disabled={isFlying}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  simRef.current.powerPct = val;
                  setPowerPct(val);
                }}
                className="w-full accent-emerald-600"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isFlying ? (
              <button
                type="button"
                onClick={() => endProbeFlight('Prob dipanggil balik. Sasar semula!')}
                className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer transition-colors"
                style={{
                  backgroundColor: 'var(--danger-soft)',
                  color: 'var(--danger)',
                  border: '1px solid var(--danger)',
                }}
              >
                <span>Panggil Balik Prob</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={launchProbe}
                disabled={probesLeft <= 0}
                className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer transition-transform disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lancar ({probesLeft})</span>
              </button>
            )}
            <button
              type="button"
              onClick={triggerScienceHelp}
              disabled={isFlying}
              className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--accent-gold)',
              }}
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bantuan Sains (+2 Prob)</span>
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
          if (paused || overlayOpen || activeGate || result) return;
          if (simRef.current.phase !== 'aiming') return;
          unlockAudio();
          simRef.current.dragging = true;
          updateAimFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        }}
        onPointerMove={(e) => {
          if (!simRef.current.dragging || paused || overlayOpen || activeGate || result) return;
          updateAimFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        }}
        onPointerUp={() => {
          if (!simRef.current.dragging) return;
          simRef.current.dragging = false;
        }}
        onPointerCancel={() => {
          simRef.current.dragging = false;
        }}
        onPointerLeave={() => {
          simRef.current.dragging = false;
        }}
        className="block h-auto w-full touch-none select-none cursor-crosshair"
        aria-label="Kanvas permainan Pengembara Orbit"
      />
    </GameShell>
  );
}

export default OrbitSlingshotGame;
