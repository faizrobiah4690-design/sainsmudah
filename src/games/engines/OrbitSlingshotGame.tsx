import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HelpCircle, Orbit, Rocket } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import { getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playCoin,
  playCorrect,
  playHit,
  playLaser,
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

interface ProbeBody {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  flightTime: number;
  trail: Array<{ x: number; y: number }>;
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
  probe: ProbeBody;
  previewBonus: number;
  combo: number;
  tipText: string;
  tipTimer: number;
  shakeTimer: number;
  correctAnswers: number;
  totalQuestions: number;
  questionCursor: number;
  helpUsed: number;
  dragging: boolean;
}

const FIXED_DT = 1 / 60;
const GRAV_SOFTENING = 420;
const MAX_FLIGHT_TIME = 7.2;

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
  for (let i = 0; i < 42; i += 1) {
    stars.push({
      x: Math.round(rand() * GAME_WIDTH),
      y: Math.round(rand() * GAME_HEIGHT),
      size: rand() < 0.7 ? 1.5 : 2.5,
      alpha: 0.25 + rand() * 0.55,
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
    // Ensure not inside any planet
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
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [score, setScore] = useState(0);
  const [probesLeft, setProbesLeft] = useState(maxProbes);
  const [beaconsDone, setBeaconsDone] = useState(0);
  const [beaconsTotal, setBeaconsTotal] = useState(2);
  const [angleDeg, setAngleDeg] = useState(-22);
  const [powerPct, setPowerPct] = useState(68);
  const [isFlying, setIsFlying] = useState(false);
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);

  const particlesRef = useRef<ParticlePool>(new ParticlePool(48));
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
      probe: {
        active: false,
        x: map.launchX,
        y: map.launchY,
        vx: 0,
        vy: 0,
        flightTime: 0,
        trail: [],
      },
      previewBonus: 0,
      combo: 0,
      tipText: 'Tarik pada kanvas atau guna gelangsar untuk sasar suar data!',
      tipTimer: 3.4,
      shakeTimer: 0,
      correctAnswers: 0,
      totalQuestions: 0,
      questionCursor: 0,
      helpUsed: 0,
      dragging: false,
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

      if (won) {
        s.score += Math.round(s.probesLeft * 110 * diffConfig.scoreMultiplier);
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
    const s = simRef.current;
    if (s.phase !== 'aiming' || s.probesLeft <= 0 || paused || activeGate || result) return;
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
    };
    setProbesLeft(s.probesLeft);
    setIsFlying(true);
    playLaser();
    particlesRef.current.burst(
      s.launchX,
      s.launchY,
      readGamePalette().cyan,
      10,
      115,
      0,
      4,
      0.38,
    );
  }, [activeGate, paused, result]);

  const triggerScienceHelp = useCallback(() => {
    const s = simRef.current;
    if (s.phase !== 'aiming' || paused || activeGate || result) return;
    const pool = questionsRef.current;
    if (pool.length === 0) return;
    const q = pool[s.questionCursor % pool.length];
    s.questionCursor += 1;
    s.helpUsed += 1;
    s.phase = 'gate';
    setActiveGate(q);
  }, [activeGate, paused, result]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const s = simRef.current;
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
      s.tipTimer = 2.0;
    },
    [finishRun],
  );

  const onUpdate = useCallback(
    (dt: number) => {
      const s = simRef.current;
      particlesRef.current.update(dt);
      if (s.shakeTimer > 0) s.shakeTimer = Math.max(0, s.shakeTimer - dt);
      if (s.tipTimer > 0) s.tipTimer = Math.max(0, s.tipTimer - dt);

      if (s.phase !== 'flying' || !s.probe.active) return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);
      const palette = readGamePalette();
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

        // Beacon capture check
        for (let i = 0; i < s.beacons.length; i += 1) {
          const b = s.beacons[i];
          if (b.captured) continue;
          if (Math.hypot(s.probe.x - b.x, s.probe.y - b.y) <= b.radius + 11) {
            b.captured = true;
            s.combo += 1;
            const pts = Math.round(180 * diffConfig.scoreMultiplier);
            s.score += pts;
            const done = s.beacons.filter((item) => item.captured).length;
            setBeaconsDone(done);
            setScore(Math.round(s.score));
            particlesRef.current.burst(b.x, b.y, palette.gold, 16, 150, 0, 5, 0.55);
            playCoin();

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
            s.shakeTimer = 0.25;
            particlesRef.current.burst(s.probe.x, s.probe.y, palette.crimson, 14, 140, 0, 4, 0.45);
            playHit();
            endProbeFlight('Prob terhempas ke planet! Ubah sudut atau kuasa.');
            return;
          }
        }

        // Asteroid collision
        for (let i = 0; i < s.asteroids.length; i += 1) {
          const ast = s.asteroids[i];
          if (Math.hypot(s.probe.x - ast.x, s.probe.y - ast.y) <= ast.radius + 7) {
            s.shakeTimer = 0.2;
            particlesRef.current.burst(s.probe.x, s.probe.y, palette.amber, 12, 125, 0, 4, 0.4);
            playHit();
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
          endProbeFlight('Prob keluar dari orbit. Sasar semula!');
          return;
        }
      }

      s.probe.trail.push({ x: s.probe.x, y: s.probe.y });
      if (s.probe.trail.length > 70) {
        s.probe.trail.shift();
      }
    },
    [diffConfig.scoreMultiplier, endProbeFlight, finishRun],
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
      const mag = s.shakeTimer * 18;
      ctx.translate(Math.sin(elapsed * 68) * mag, Math.cos(elapsed * 52) * mag * 0.7);
    }

    // Space sky backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, palette.space);
    bgGrad.addColorStop(1, biome.skyBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Stars
    for (let i = 0; i < s.stars.length; i += 1) {
      const st = s.stars[i];
      ctx.save();
      ctx.globalAlpha = st.alpha;
      ctx.fillStyle = hudLight;
      ctx.fillRect(st.x, st.y, st.size, st.size);
      ctx.restore();
    }

    // Gravity wells & planets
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

      // Concentric gravity well rings
      ctx.save();
      ctx.strokeStyle = pColor;
      ctx.globalAlpha = 0.2;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius + 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius + 76, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (p.hasRing) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(-0.28);
        ctx.strokeStyle = palette.gold;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.radius + 20, 8, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = pColor;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Lit crescent highlight
      ctx.save();
      ctx.fillStyle = hudLight;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(p.x - p.radius * 0.26, p.y - p.radius * 0.26, p.radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Asteroids
    for (let i = 0; i < s.asteroids.length; i += 1) {
      const ast = s.asteroids[i];
      ctx.fillStyle = palette.brick;
      ctx.beginPath();
      ctx.arc(ast.x, ast.y, ast.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = palette.amber;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Data Beacons
    for (let i = 0; i < s.beacons.length; i += 1) {
      const b = s.beacons[i];
      if (b.captured) continue;
      const pulse = 18 + Math.sin(elapsed * 4 + b.pulseOffset) * 3;
      ctx.save();
      ctx.strokeStyle = palette.gold;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, pulse + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = palette.gold;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y - 12);
      ctx.lineTo(b.x + 12, b.y);
      ctx.lineTo(b.x, b.y + 12);
      ctx.lineTo(b.x - 12, b.y);
      ctx.closePath();
      ctx.fill();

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
      const baseSteps = diffConfig.hintVisible ? 62 : 42;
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
        ctx.globalAlpha = Math.max(0.2, 0.92 - i / Math.max(1, pts.length));
        ctx.fillStyle = willHitBeacon
          ? palette.gold
          : s.previewBonus > 0
            ? palette.emerald
            : palette.cyan;
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, willHitBeacon ? 3.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Active probe trail
    if (s.probe.trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = palette.emerald;
      ctx.globalAlpha = 0.75;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s.probe.trail[0].x, s.probe.trail[0].y);
      for (let i = 1; i < s.probe.trail.length; i += 1) {
        ctx.lineTo(s.probe.trail[i].x, s.probe.trail[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Launch pad
    ctx.save();
    ctx.strokeStyle = palette.emerald;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(s.launchX, s.launchY, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = palette.emerald;
    ctx.beginPath();
    ctx.arc(s.launchX, s.launchY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Probe head (either on launch pad or flying)
    const probeX = s.probe.active ? s.probe.x : s.launchX;
    const probeY = s.probe.active ? s.probe.y : s.launchY;
    const probeAngle = s.probe.active
      ? Math.atan2(s.probe.vy, s.probe.vx)
      : (s.angleDeg * Math.PI) / 180;

    ctx.save();
    ctx.translate(probeX, probeY);
    ctx.rotate(probeAngle);
    ctx.fillStyle = hudLight;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-8, -7);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = palette.cyan;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    particlesRef.current.draw(ctx);

    // HUD strip inside canvas with translucent dark backing for both themes
    const aimHudText = `SUDUT: ${Math.round(s.angleDeg)} deg | KUASA: ${Math.round(s.powerPct)}%`;
    const beaconHudText = `SUAR DATA: ${s.beacons.filter((b) => b.captured).length}/${s.beacons.length}`;
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    const aimPillW = Math.ceil(ctx.measureText(aimHudText).width) + 20;
    const beaconPillW = Math.ceil(ctx.measureText(beaconHudText).width) + 20;

    ctx.save();
    ctx.fillStyle = palette.space;
    ctx.globalAlpha = 0.78;
    ctx.fillRect(10, 8, aimPillW, 26);
    ctx.fillRect(w - 10 - beaconPillW, 8, beaconPillW, 26);
    ctx.restore();

    ctx.strokeStyle = palette.emerald;
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 8, aimPillW, 26);
    ctx.strokeStyle = palette.gold;
    ctx.strokeRect(w - 10 - beaconPillW, 8, beaconPillW, 26);

    ctx.fillStyle = hudLight;
    ctx.textAlign = 'left';
    ctx.fillText(aimHudText, 20, 25);
    ctx.textAlign = 'right';
    ctx.fillStyle = palette.gold;
    ctx.fillText(beaconHudText, w - 20, 25);

    if (s.tipTimer > 0 && s.tipText) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, s.tipTimer);
      ctx.fillStyle = palette.space;
      ctx.fillRect(w * 0.5 - 230, h - 38, 460, 26);
      ctx.strokeStyle = palette.emerald;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(w * 0.5 - 230, h - 38, 460, 26);
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = hudLight;
      ctx.fillText(s.tipText, w * 0.5, h - 21);
      ctx.restore();
    }

    ctx.restore();
  }, [diffConfig.hintVisible, level.biomeKey]);

  const updateAimFromPointer = useCallback((clientX: number, clientY: number, rect: DOMRect) => {
    const s = simRef.current;
    if (s.phase !== 'aiming') return;
    const gx = ((clientX - rect.left) / Math.max(1, rect.width)) * GAME_WIDTH;
    const gy = ((clientY - rect.top) / Math.max(1, rect.height)) * GAME_HEIGHT;
    const dx = s.launchX - gx;
    const dy = s.launchY - gy;
    // Sling-back when dragging behind launcher; forward aim otherwise
    const useForward = gx > s.launchX + 18;
    const aimDx = useForward ? gx - s.launchX : dx;
    const aimDy = useForward ? gy - s.launchY : dy;
    const dist = Math.hypot(aimDx, aimDy);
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
      lives={probesLeft}
      maxLives={Math.max(maxProbes, probesLeft)}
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer"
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer disabled:opacity-50"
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
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer disabled:opacity-50"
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
          if (simRef.current.phase !== 'aiming') return;
          simRef.current.dragging = true;
          updateAimFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        }}
        onPointerMove={(e) => {
          if (!simRef.current.dragging) return;
          updateAimFromPointer(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        }}
        onPointerUp={() => {
          if (!simRef.current.dragging) return;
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
