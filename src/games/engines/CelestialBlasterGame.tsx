import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  useGameCanvas,
} from '../core/useGameCanvas';
import {
  getBiomeAtmosphere,
  getBiomeColors,
  readGamePalette,
} from '../core/palette';
import { ParticlePool } from '../core/particlePool';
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
import {
  drawCapsulePill,
  drawDangerTelegraph,
  drawExpressiveEyes,
  drawFeverBanner,
  drawGlowOrb,
  drawRoundedHex,
  drawStarShape,
} from '../core/visuals';
import { getClassificationWave, getLevelQuestions } from '../core/scienceFeed';
import {
  playBossHit,
  playCoin,
  playCombo,
  playCorrect,
  playFever,
  playHit,
  playLaser,
  playLevelStart,
  playTelegraph,
  playUnlock,
  playWin,
  playWrong,
  unlockAudio,
} from '../core/sound';
import {
  DIFFICULTY_CONFIGS,
  type ClassificationWave,
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

interface StarDot {
  x: number;
  y: number;
  speed: number;
  r: number;
  layer: 0 | 1 | 2;
}

interface NebulaBlob {
  x: number;
  y: number;
  r: number;
  speed: number;
  colorKey: 'cyan' | 'violet' | 'emerald' | 'amber';
  alpha: number;
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  fromBoss: boolean;
  isOverdrive?: boolean;
  r?: number;
}

type TargetArchetype = 'drone' | 'asteroid' | 'comet' | 'saucer' | 'armored' | 'turret';

interface TargetShip {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  label: string;
  isCorrect: boolean;
  hp: number;
  maxHp: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  archetype: TargetArchetype;
  fireTimer: number;
  cracked: boolean;
  hurtTimer: number;
}

interface PickupItem {
  x: number;
  y: number;
  vy: number;
  kind: 'shield' | 'energy';
  phase: number;
}

interface MeteorLane {
  x: number;
  w: number;
  state: 'warn' | 'streak' | 'done';
  timer: number;
  warnDuration: number;
  meteorY: number;
  meteorSpeed: number;
  sounded: boolean;
}

interface BossShip {
  active: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  hp: number;
  maxHp: number;
  leftPodHp: number;
  rightPodHp: number;
  podMaxHp: number;
  fireTimer: number;
  beamTimer: number;
  beamState: 'idle' | 'warn' | 'firing';
  beamX: number;
  beamW: number;
  beamStateTimer: number;
  spiralAngle: number;
  spiralTimer: number;
  shieldBrokenTriggered: boolean;
  hurtTimer: number;
  isDreadnought: boolean;
}

interface BlasterState {
  levelNumber: number;
  px: number;
  py: number;
  prevPx: number;
  bankAngle: number;
  trailPts: Array<{ x: number; y: number }>;
  invulnTimer: number;
  fireCooldown: number;
  autoFire: boolean;
  spawnTimer: number;
  formationTimer: number;
  pickupTimer: number;
  meteorTimer: number;
  waveIndex: number;
  totalWaves: number;
  waveKills: number;
  waveQuota: number;
  midWaveFlipped: boolean;
  wave: ClassificationWave;
  nova: number;
  novaRing: number;
  stars: StarDot[];
  nebulae: NebulaBlob[];
  bullets: Bullet[];
  targets: TargetShip[];
  pickups: PickupItem[];
  meteorLanes: MeteorLane[];
  boss: BossShip;
  score: number;
  lives: number;
  combo: number;
  correctAnswers: number;
  totalQuestions: number;
  feedbackText: string;
  feedbackKind: 'info' | 'good' | 'bad';
  feedbackTimer: number;
  pausedByGate: boolean;
  ended: boolean;
  seedState: number;
  juice: JuiceState;
}

function nextRand(state: BlasterState): number {
  const s = (state.seedState + 0x6d2b79f5) >>> 0;
  state.seedState = s;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

function createInitialState(
  levelNumber: number,
  seed: number,
  lives: number,
  diffSpeed: number,
  wave: ClassificationWave,
): BlasterState {
  const totalWaves = levelNumber >= 6 ? 3 : 2;
  const waveQuota = 5 + Math.floor(levelNumber / 3);
  const isDreadnought = levelNumber >= 10;
  const bossMaxHp = Math.round(
    (isDreadnought ? 26 + (levelNumber - 10) * 6 : 14 + levelNumber * 3) *
      (0.85 + 0.3 * diffSpeed),
  );
  const podMaxHp = isDreadnought ? 6 : 0;

  const s: BlasterState = {
    levelNumber,
    px: GAME_WIDTH * 0.5,
    py: GAME_HEIGHT - 66,
    prevPx: GAME_WIDTH * 0.5,
    bankAngle: 0,
    trailPts: Array.from({ length: 6 }, () => ({ x: GAME_WIDTH * 0.5, y: GAME_HEIGHT - 44 })),
    invulnTimer: 0,
    fireCooldown: 0,
    autoFire: false,
    spawnTimer: 0.55,
    formationTimer: 5.5,
    pickupTimer: 8.5,
    meteorTimer: levelNumber >= 4 ? 5.2 : 999,
    waveIndex: 0,
    totalWaves,
    waveKills: 0,
    waveQuota,
    midWaveFlipped: false,
    wave,
    nova: 25,
    novaRing: 0,
    stars: [],
    nebulae: [],
    bullets: [],
    targets: [],
    pickups: [],
    meteorLanes: [],
    boss: {
      active: false,
      x: GAME_WIDTH * 0.5 - (isDreadnought ? 82 : 66),
      y: -110,
      w: isDreadnought ? 164 : 132,
      h: isDreadnought ? 74 : 64,
      vx: (isDreadnought ? 105 : 118) * diffSpeed,
      hp: bossMaxHp,
      maxHp: bossMaxHp,
      leftPodHp: podMaxHp,
      rightPodHp: podMaxHp,
      podMaxHp,
      fireTimer: 1.4,
      beamTimer: 4.5,
      beamState: 'idle',
      beamX: GAME_WIDTH * 0.5 - 48,
      beamW: 96,
      beamStateTimer: 0,
      spiralAngle: 0,
      spiralTimer: 0.25,
      shieldBrokenTriggered: false,
      hurtTimer: 0,
      isDreadnought,
    },
    score: 0,
    lives,
    combo: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    feedbackText: `Gelombang 1: Tembak ${wave.correctLabel}!`,
    feedbackKind: 'info',
    feedbackTimer: 3.2,
    pausedByGate: false,
    ended: false,
    seedState: seed * 1664525 + levelNumber * 1013904223,
    juice: createJuiceState(),
  };

  for (let i = 0; i < 64; i += 1) {
    const layer = (i % 3) as 0 | 1 | 2;
    s.stars.push({
      x: nextRand(s) * GAME_WIDTH,
      y: nextRand(s) * GAME_HEIGHT,
      speed: layer === 0 ? 18 + nextRand(s) * 20 : layer === 1 ? 45 + nextRand(s) * 35 : 85 + nextRand(s) * 45,
      r: layer === 0 ? 0.9 + nextRand(s) * 0.6 : layer === 1 ? 1.3 + nextRand(s) * 0.8 : 1.8 + nextRand(s) * 1.1,
      layer,
    });
  }

  const colorKeys: NebulaBlob['colorKey'][] = ['cyan', 'violet', 'emerald', 'amber'];
  for (let i = 0; i < 5; i += 1) {
    s.nebulae.push({
      x: nextRand(s) * GAME_WIDTH,
      y: nextRand(s) * GAME_HEIGHT,
      r: 110 + nextRand(s) * 95,
      speed: 8 + nextRand(s) * 10,
      colorKey: colorKeys[i % colorKeys.length],
      alpha: 0.08 + nextRand(s) * 0.06,
    });
  }

  return s;
}

function chooseArchetype(st: BlasterState, isCorrect: boolean): TargetArchetype {
  const roll = nextRand(st);
  if (st.levelNumber >= 7 && !isCorrect && roll < 0.24) return 'turret';
  if (st.levelNumber >= 4 && !isCorrect && roll < 0.45) return 'armored';
  if (isCorrect) {
    if (roll < 0.34) return 'drone';
    if (roll < 0.68) return 'saucer';
    return 'comet';
  }
  if (roll < 0.5) return 'asteroid';
  return 'drone';
}

export function CelestialBlasterGame(props: GameEngineProps) {
  const {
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
  } = props;
  const diff = DIFFICULTY_CONFIGS[difficulty];
  const poolRef = useRef<ParticlePool>(new ParticlePool(128));
  const ambientRef = useRef<AmbientField>(
    createAmbientField(GAME_WIDTH, GAME_HEIGHT, 'star', readGamePalette().gold, 28),
  );
  const questionsRef = useRef<ScienceGateQuestion[]>([]);
  const gateCursorRef = useRef(0);
  const completedRef = useRef(false);
  const keysRef = useRef({ left: false, right: false, up: false, down: false, fire: false });
  const pointerActiveRef = useRef(false);

  const stateRef = useRef<BlasterState>(
    createInitialState(level.levelNumber, level.seed, diff.lives, diff.speed, getClassificationWave(level, 0)),
  );

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diff.lives);
  const [combo, setCombo] = useState(0);
  const [novaPct, setNovaPct] = useState(25);
  const [autoFire, setAutoFire] = useState(false);
  const [paused, setPaused] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(true);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const overlayOpenRef = useRef(overlayOpen);
  overlayOpenRef.current = overlayOpen;
  const activeGateRef = useRef<ScienceGateQuestion | null>(activeGate);
  activeGateRef.current = activeGate;
  const resultRef = useRef<GameRunResult | null>(result);
  resultRef.current = result;

  const clearInputs = useCallback(() => {
    keysRef.current.left = false;
    keysRef.current.right = false;
    keysRef.current.up = false;
    keysRef.current.down = false;
    keysRef.current.fire = false;
    pointerActiveRef.current = false;
  }, []);

  useEffect(() => {
    if (paused || overlayOpen || activeGate || result) {
      clearInputs();
    }
  }, [activeGate, clearInputs, overlayOpen, paused, result]);

  const resetRun = useCallback(() => {
    const pal = readGamePalette();
    const atm = getBiomeAtmosphere(level.biomeKey, pal);
    ambientRef.current = createAmbientField(
      GAME_WIDTH,
      GAME_HEIGHT,
      atm.particleKind,
      atm.particleColor,
      26,
    );
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    const initialWave = getClassificationWave(level, 0);
    stateRef.current = createInitialState(
      level.levelNumber,
      level.seed,
      diff.lives,
      diff.speed,
      initialWave,
    );
    setScore(0);
    setLives(diff.lives);
    setCombo(0);
    setNovaPct(25);
    setAutoFire(false);
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    playLevelStart();
  }, [diff.lives, diff.speed, level]);

  useEffect(() => {
    resetRun();
  }, [resetRun]);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return;
      if (pausedRef.current || overlayOpenRef.current || activeGateRef.current || resultRef.current) return;
      unlockAudio();
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = true;
      if (e.code === 'Space') {
        keysRef.current.fire = true;
        e.preventDefault();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = false;
      if (e.code === 'Space') keysRef.current.fire = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
    };
  }, [clearInputs]);

  const finishRun = useCallback(
    (won: boolean) => {
      if (completedRef.current) return;
      completedRef.current = true;
      const st = stateRef.current;
      const pal = readGamePalette();
      st.ended = true;
      let stars = 0;
      if (won) {
        stars = 1;
        if (st.score >= level.targetScore || st.lives >= Math.max(2, diff.lives - 1)) stars = 2;
        if (st.score >= level.targetScore && st.lives >= Math.max(2, diff.lives - 1)) stars = 3;
        poolRef.current.confetti(GAME_WIDTH * 0.5, GAME_HEIGHT * 0.35, [pal.gold, pal.cyan, pal.emerald, pal.amber], 38);
        playWin();
      } else {
        playWrong();
      }
      const runResult: GameRunResult = {
        gameId: game.id,
        levelNumber: level.levelNumber,
        difficulty,
        score: st.score,
        stars,
        won,
        correctAnswers: st.correctAnswers,
        totalQuestions: st.totalQuestions,
      };
      setResult(runResult);
      onComplete(runResult);
    },
    [diff.lives, difficulty, game.id, level.levelNumber, level.targetScore, onComplete],
  );

  const triggerSuperNova = useCallback(() => {
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || st.nova < 100) return;
    unlockAudio();
    const pal = readGamePalette();
    st.nova = 0;
    st.novaRing = 18;
    setNovaPct(0);
    addTrauma(st.juice, 0.58);
    triggerScreenFlash(st.juice, pal.gold, 0.32);
    st.bullets = st.bullets.filter((b) => !b.fromBoss);
    st.meteorLanes = [];
    let cleared = 0;
    for (const t of st.targets) {
      if (t.isCorrect) {
        const pts = Math.round(45 * diff.scoreMultiplier);
        st.score += pts;
        cleared += 1;
      }
      poolRef.current.burst(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.gold, 8, 150, 0, 4, 0.44, 'star');
    }
    st.targets = [];
    if (st.boss.active) {
      st.boss.hp = Math.max(0, st.boss.hp - 7);
      st.boss.hurtTimer = 0.35;
      triggerHitstop(st.juice, 0.05);
      poolRef.current.ring(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.cyan, 110, 0.48);
      poolRef.current.confetti(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, [pal.gold, pal.cyan, pal.emerald], 24);
      playBossHit();
      if (st.boss.hp <= 0) {
        st.score += Math.round(400 * diff.scoreMultiplier);
        setScore(st.score);
        finishRun(true);
        return;
      }
    } else if (cleared > 0) {
      st.waveKills += cleared;
    }
    setScore(st.score);
    st.feedbackText = 'SUPER NOVA! Gelombang zarah dibersihkan!';
    st.feedbackKind = 'good';
    st.feedbackTimer = 2.2;
    playCorrect();
  }, [diff.scoreMultiplier, finishRun]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      st.totalQuestions += 1;
      st.pausedByGate = false;
      setActiveGate(null);
      if (correct) {
        st.correctAnswers += 1;
        const dmg = Math.max(5, Math.round(st.boss.maxHp * 0.3));
        st.boss.hp = Math.max(0, st.boss.hp - dmg);
        st.boss.hurtTimer = 0.55;
        st.nova = 100;
        const bonus = Math.round(240 * diff.scoreMultiplier);
        st.score += bonus;
        st.combo += 1;
        setNovaPct(100);
        setScore(st.score);
        setCombo(st.combo);
        addTrauma(st.juice, 0.62);
        triggerScreenFlash(st.juice, pal.gold, 0.32);
        triggerHitstop(st.juice, 0.055);
        addFever(st.juice, 0.65, 8);
        playFever();
        st.feedbackText = `Perisai musnah! -${dmg} HP Bos & Nova Penuh!`;
        st.feedbackKind = 'good';
        st.feedbackTimer = 2.8;
        poolRef.current.ring(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.gold, 120, 0.5);
        poolRef.current.confetti(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, [pal.gold, pal.cyan, pal.emerald], 28);
        spawnPopup(st.juice, st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h, `-${dmg} HP!`, pal.gold, 1.4);
        playBossHit();
        playCorrect();
        if (st.boss.hp <= 0) {
          finishRun(true);
        }
      } else {
        st.combo = 0;
        setCombo(0);
        st.feedbackText = 'Serangan teruskan! Tembak teras bos.';
        st.feedbackKind = 'info';
        st.feedbackTimer = 2.4;
        playWrong();
      }
    },
    [diff.scoreMultiplier, finishRun],
  );

  const damageShield = useCallback(
    (reason: string) => {
      const st = stateRef.current;
      if (st.invulnTimer > 0 || st.ended) return;
      const pal = readGamePalette();
      st.lives -= 1;
      st.combo = 0;
      st.juice.fever = Math.max(0, st.juice.fever - 0.35);
      st.invulnTimer = 1.25;
      st.feedbackText = reason;
      st.feedbackKind = 'bad';
      st.feedbackTimer = 2.8;
      setLives(st.lives);
      setCombo(0);
      addTrauma(st.juice, 0.55);
      triggerScreenFlash(st.juice, pal.crimson, 0.3);
      triggerHitstop(st.juice, 0.045);
      poolRef.current.ring(st.px, st.py, pal.crimson, 54, 0.32);
      poolRef.current.burst(st.px, st.py, pal.crimson, 14, 170, 0, 4, 0.42, 'spark');
      playHit(panFromX(st.px));
      if (st.lives <= 0) {
        finishRun(false);
      }
    },
    [finishRun],
  );

  const spawnTarget = useCallback(
    (st: BlasterState, forcedX?: number, forcedY?: number, forcedCorrect?: boolean) => {
      const isCorrect = forcedCorrect !== undefined ? forcedCorrect : nextRand(st) < 0.56;
      const items = isCorrect ? st.wave.correctItems : st.wave.wrongItems;
      const label = items[Math.floor(nextRand(st) * items.length)] ?? 'Sasaran';
      const w = Math.max(94, Math.min(150, 30 + label.length * 8.2));
      let x = forcedX !== undefined ? forcedX - w * 0.5 : 30 + nextRand(st) * (GAME_WIDTH - w - 60);
      x = Math.max(18, Math.min(GAME_WIDTH - w - 18, x));
      const y = forcedY !== undefined ? forcedY : -44;
      if (forcedX === undefined) {
        let clear = true;
        for (let tries = 0; tries < 4; tries += 1) {
          const overlapsTop = st.targets.some(
            (other) => other.y < 66 && Math.abs(other.x + other.w * 0.5 - (x + w * 0.5)) < (other.w + w) * 0.55,
          );
          const tooCloseToPlayer = !isCorrect && Math.abs(x + w * 0.5 - st.px) < 60 && st.py < 180;
          if (!overlapsTop && !tooCloseToPlayer) {
            clear = true;
            break;
          }
          clear = false;
          x = 30 + nextRand(st) * (GAME_WIDTH - w - 60);
        }
        if (!clear) return;
      }
      const archetype = chooseArchetype(st, isCorrect);
      const hp = archetype === 'armored' ? 2 : 1;
      st.targets.push({
        x,
        y,
        vx: (nextRand(st) - 0.5) * 48 * diff.speed,
        vy: (archetype === 'comet' ? 76 : 56 + level.levelNumber * 3.1) * diff.speed,
        w,
        h: archetype === 'armored' ? 40 : 34,
        label,
        isCorrect,
        hp,
        maxHp: hp,
        phase: nextRand(st) * Math.PI * 2,
        rot: nextRand(st) * Math.PI * 2,
        rotSpeed: (nextRand(st) - 0.5) * 2.1,
        archetype,
        fireTimer: 1.5 + nextRand(st) * 1.4,
        cracked: false,
        hurtTimer: 0,
      });
    },
    [diff.speed, level.levelNumber],
  );

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      poolRef.current.update(dt);

      const speedFactor = relaxModeRef.current ? 0.75 : 1;
      const simDt = dt * speedFactor;

      // Multi-layer starfield & nebula always drift
      for (const star of st.stars) {
        star.y += star.speed * (st.pausedByGate ? 0.15 : 1) * simDt;
        if (star.y > GAME_HEIGHT) {
          star.y = -4;
          star.x = nextRand(st) * GAME_WIDTH;
        }
      }
      for (const nb of st.nebulae) {
        nb.y += nb.speed * (st.pausedByGate ? 0.15 : 1) * simDt;
        if (nb.y - nb.r > GAME_HEIGHT + 20) {
          nb.y = -nb.r - 10;
          nb.x = nextRand(st) * GAME_WIDTH;
        }
      }

      const inHitstop = stepJuice(st.juice, dt, 8);
      if (st.ended || st.pausedByGate || inHitstop) return;

      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - simDt);
      if (st.fireCooldown > 0) st.fireCooldown = Math.max(0, st.fireCooldown - simDt);
      if (st.feedbackTimer > 0) st.feedbackTimer = Math.max(0, st.feedbackTimer - dt);
      if (st.novaRing > 0) {
        st.novaRing += simDt * 980;
        if (st.novaRing > GAME_WIDTH * 1.15) st.novaRing = 0;
      }

      // Keyboard movement
      st.prevPx = st.px;
      const speed = 355;
      if (keysRef.current.left) st.px -= speed * simDt;
      if (keysRef.current.right) st.px += speed * simDt;
      if (keysRef.current.up) st.py -= speed * simDt;
      if (keysRef.current.down) st.py += speed * simDt;
      st.px = Math.max(30, Math.min(GAME_WIDTH - 30, st.px));
      st.py = Math.max(115, Math.min(GAME_HEIGHT - 36, st.py));

      // Banking starfighter angle & afterburner trail
      const horizVel = (st.px - st.prevPx) / Math.max(0.008, simDt);
      const targetBank = Math.max(-0.34, Math.min(0.34, horizVel * 0.00095));
      st.bankAngle += (targetBank - st.bankAngle) * Math.min(1, dt * 12);
      st.trailPts[0].x = st.px;
      st.trailPts[0].y = st.py + 22;
      for (let i = 1; i < st.trailPts.length; i += 1) {
        const prev = st.trailPts[i - 1];
        const cur = st.trailPts[i];
        cur.x += (prev.x - cur.x) * Math.min(1, dt * 20);
        cur.y += (prev.y + 8 - cur.y) * Math.min(1, dt * 20);
      }

      // Overdrive Triple-Spread Laser when Fever active or combo >= 5!
      const isOverdrive = st.juice.feverActive || st.combo >= 5;
      if ((st.autoFire || keysRef.current.fire || pointerActiveRef.current) && st.fireCooldown <= 0) {
        st.fireCooldown = isOverdrive ? 0.14 : keysRef.current.fire ? 0.16 : 0.23;
        if (isOverdrive) {
          st.bullets.push(
            { x: st.px, y: st.py - 20, vx: 0, vy: -580, fromBoss: false, isOverdrive: true },
            { x: st.px - 12, y: st.py - 14, vx: -115, vy: -545, fromBoss: false, isOverdrive: true },
            { x: st.px + 12, y: st.py - 14, vx: 115, vy: -545, fromBoss: false, isOverdrive: true },
          );
        } else {
          st.bullets.push(
            { x: st.px - 10, y: st.py - 18, vx: 0, vy: -540, fromBoss: false },
            { x: st.px + 10, y: st.py - 18, vx: 0, vy: -540, fromBoss: false },
          );
        }
        playLaser(panFromX(st.px));
      }

      // Floating Shield / Energy Pickups
      st.pickupTimer -= simDt;
      if (st.pickupTimer <= 0 && st.pickups.length < 2) {
        st.pickupTimer = 10 + nextRand(st) * 5;
        st.pickups.push({
          x: 64 + nextRand(st) * (GAME_WIDTH - 128),
          y: -26,
          vy: 74,
          kind: st.lives < diff.lives && nextRand(st) < 0.6 ? 'shield' : 'energy',
          phase: nextRand(st) * Math.PI * 2,
        });
      }
      for (let i = st.pickups.length - 1; i >= 0; i -= 1) {
        const pk = st.pickups[i];
        pk.y += pk.vy * simDt;
        pk.x += Math.sin(elapsed * 2.5 + pk.phase) * 18 * simDt;
        if (Math.hypot(pk.x - st.px, pk.y - st.py) <= 30) {
          st.pickups.splice(i, 1);
          if (pk.kind === 'shield' && st.lives < diff.lives) {
            st.lives += 1;
            setLives(st.lives);
            spawnPopup(st.juice, pk.x, pk.y, '+1 PERISAI', pal.emerald, 1.15);
            st.feedbackText = 'Perisai Tenaga dipulihkan (+1 Nyawa)!';
          } else {
            st.nova = Math.min(100, st.nova + 30);
            st.score += Math.round(60 * diff.scoreMultiplier);
            setNovaPct(Math.floor(st.nova));
            setScore(st.score);
            spawnPopup(st.juice, pk.x, pk.y, '+30% NOVA', pal.gold, 1.15);
            st.feedbackText = 'Tenaga Nova ditambah (+30%)!';
          }
          st.feedbackKind = 'good';
          st.feedbackTimer = 2.0;
          poolRef.current.ring(pk.x, pk.y, pk.kind === 'shield' ? pal.emerald : pal.gold, 42, 0.34);
          playUnlock();
          continue;
        }
        if (pk.y > GAME_HEIGHT + 30) st.pickups.splice(i, 1);
      }

      // Telegraphed Meteor Lanes (L4-L11)
      if (st.levelNumber >= 4) {
        st.meteorTimer -= simDt;
        if (st.meteorTimer <= 0 && st.meteorLanes.length < 2) {
          st.meteorTimer = Math.max(3.8, 6.4 - st.levelNumber * 0.22) / diff.speed;
          const laneW = 48;
          const laneX = Math.max(36, Math.min(GAME_WIDTH - laneW - 36, st.px - laneW * 0.5 + (nextRand(st) - 0.5) * 90));
          st.meteorLanes.push({
            x: laneX,
            w: laneW,
            state: 'warn',
            timer: 0,
            warnDuration: 1.2,
            meteorY: -48,
            meteorSpeed: (490 + st.levelNumber * 16) * diff.speed,
            sounded: false,
          });
        }
      }
      for (let i = st.meteorLanes.length - 1; i >= 0; i -= 1) {
        const ml = st.meteorLanes[i];
        if (ml.state === 'warn') {
          ml.timer += simDt;
          if (!ml.sounded) {
            ml.sounded = true;
            playTelegraph();
          }
          if (ml.timer >= ml.warnDuration) {
            ml.state = 'streak';
            addTrauma(st.juice, 0.24);
          }
        } else if (ml.state === 'streak') {
          ml.meteorY += ml.meteorSpeed * simDt;
          poolRef.current.spawn(
            ml.x + ml.w * 0.5 + (Math.random() - 0.5) * 14,
            ml.meteorY - 12,
            (Math.random() - 0.5) * 40,
            -90,
            pal.amber,
            4.5,
            0.28,
            0,
            'spark',
          );
          if (
            Math.abs(st.px - (ml.x + ml.w * 0.5)) < ml.w * 0.42 + 12 &&
            Math.abs(st.py - ml.meteorY) < 28
          ) {
            ml.state = 'done';
            damageShield('Terkena Meteor Kosmik! Elak lorong merah!');
          }
          if (ml.meteorY > GAME_HEIGHT + 70) ml.state = 'done';
        } else {
          st.meteorLanes.splice(i, 1);
        }
      }

      // Spawn classification targets when boss not active
      if (!st.boss.active) {
        st.spawnTimer -= simDt;
        if (st.spawnTimer <= 0 && st.targets.length < 7) {
          st.spawnTimer = Math.max(0.7, 1.32 / diff.speed);
          spawnTarget(st);
        }

        // L1-L3 Curved V-Formation bonus waves
        if (st.levelNumber <= 3) {
          st.formationTimer -= simDt;
          if (st.formationTimer <= 0 && st.targets.length <= 4) {
            st.formationTimer = 7.5;
            const centerX = GAME_WIDTH * (0.28 + nextRand(st) * 0.44);
            spawnTarget(st, centerX, -38, true);
            spawnTarget(st, centerX - 115, -82, true);
            spawnTarget(st, centerX + 115, -82, false);
          }
        }
      } else {
        // Multi-Phase Galactic Dreadnought Boss logic
        const b = st.boss;
        if (b.hurtTimer > 0) b.hurtTimer = Math.max(0, b.hurtTimer - simDt);
        if (b.y < 84) {
          b.y += 95 * simDt;
        } else {
          b.x += b.vx * simDt;
          if (b.x < 46) {
            b.x = 46;
            b.vx = Math.abs(b.vx);
          } else if (b.x + b.w > GAME_WIDTH - 46) {
            b.x = GAME_WIDTH - 46 - b.w;
            b.vx = -Math.abs(b.vx);
          }

          const podsAlive = (b.leftPodHp > 0 ? 1 : 0) + (b.rightPodHp > 0 ? 1 : 0);
          b.fireTimer -= simDt;
          if (b.fireTimer <= 0) {
            b.fireTimer = Math.max(0.75, (1.6 - podsAlive * 0.16) / diff.speed);
            const spread = b.isDreadnought ? [-100, 0, 100] : [-60, 60];
            for (const svx of spread) {
              st.bullets.push({
                x: b.x + b.w * 0.5,
                y: b.y + b.h,
                vx: svx,
                vy: 215 * diff.speed,
                fromBoss: true,
              });
            }
          }

          // Dreadnought Telegraphed Sweeping Beam (L10-L11)
          if (b.isDreadnought) {
            if (b.beamState === 'idle') {
              b.beamTimer -= simDt;
              if (b.beamTimer <= 0) {
                b.beamState = 'warn';
                b.beamStateTimer = 1.25;
                b.beamW = 104;
                b.beamX = Math.max(54, Math.min(GAME_WIDTH - b.beamW - 54, st.px - b.beamW * 0.5));
                playTelegraph();
                st.feedbackText = 'AMARAN! Pancaran Kuantum! Elak ke lorong selamat!';
                st.feedbackKind = 'bad';
                st.feedbackTimer = 1.6;
              }
            } else if (b.beamState === 'warn') {
              b.beamStateTimer -= simDt;
              if (b.beamStateTimer <= 0) {
                b.beamState = 'firing';
                b.beamStateTimer = 1.1;
                addTrauma(st.juice, 0.38);
                playBossHit();
              }
            } else if (b.beamState === 'firing') {
              b.beamStateTimer -= simDt;
              if (st.px >= b.beamX + 6 && st.px <= b.beamX + b.beamW - 6 && st.py >= b.y + b.h - 8) {
                damageShield('Terkena Pancaran Kuantum Bos!');
              }
              if (b.beamStateTimer <= 0) {
                b.beamState = 'idle';
                b.beamTimer = b.hp < b.maxHp * 0.4 ? 3.8 : 5.4;
              }
            }

            // Enraged Spiral Burst below 40% HP
            if (b.hp < b.maxHp * 0.4 && b.hp > 0) {
              b.spiralTimer -= simDt;
              if (b.spiralTimer <= 0) {
                b.spiralTimer = 0.28;
                b.spiralAngle += 0.58;
                const sp = 165 * diff.speed;
                st.bullets.push({
                  x: b.x + b.w * 0.5,
                  y: b.y + b.h * 0.6,
                  vx: Math.cos(b.spiralAngle) * sp,
                  vy: Math.abs(Math.sin(b.spiralAngle)) * sp * 0.85 + 85,
                  fromBoss: true,
                });
              }
            }
          }
        }
      }

      // Advance bullets & collisions
      for (let i = st.bullets.length - 1; i >= 0; i -= 1) {
        const bul = st.bullets[i];
        bul.x += bul.vx * simDt;
        bul.y += bul.vy * simDt;
        if (bul.y < -20 || bul.y > GAME_HEIGHT + 20 || bul.x < -20 || bul.x > GAME_WIDTH + 20) {
          st.bullets.splice(i, 1);
          continue;
        }
        if (bul.fromBoss) {
          const dx = bul.x - st.px;
          const dy = bul.y - st.py;
          if (dx * dx + dy * dy <= 21 * 21) {
            st.bullets.splice(i, 1);
            damageShield('Terkena tembakan musuh! Elak bola plasma!');
          }
          continue;
        }

        // Player bullet vs Dreadnought Destructible Wing Pods
        if (st.boss.active && st.boss.isDreadnought) {
          const b = st.boss;
          const lPodX = b.x - 26;
          const lPodY = b.y + 18;
          const rPodX = b.x + b.w - 4;
          const rPodY = b.y + 18;
          if (b.leftPodHp > 0 && bul.x >= lPodX && bul.x <= lPodX + 30 && bul.y >= lPodY && bul.y <= lPodY + 34) {
            st.bullets.splice(i, 1);
            b.leftPodHp -= 1;
            poolRef.current.burst(bul.x, bul.y, pal.amber, 5, 110, 0, 3, 0.28, 'spark');
            if (b.leftPodHp === 0) {
              b.hp = Math.max(1, b.hp - 3);
              addTrauma(st.juice, 0.45);
              triggerHitstop(st.juice, 0.048);
              poolRef.current.ring(lPodX + 15, lPodY + 17, pal.gold, 56, 0.4);
              poolRef.current.confetti(lPodX + 15, lPodY + 17, [pal.gold, pal.amber, pal.crimson], 16);
              spawnPopup(st.juice, lPodX + 15, lPodY, 'SAYAP MUSNAH!', pal.gold, 1.15);
              playBossHit();
            }
            continue;
          }
          if (b.rightPodHp > 0 && bul.x >= rPodX && bul.x <= rPodX + 30 && bul.y >= rPodY && bul.y <= rPodY + 34) {
            st.bullets.splice(i, 1);
            b.rightPodHp -= 1;
            poolRef.current.burst(bul.x, bul.y, pal.amber, 5, 110, 0, 3, 0.28, 'spark');
            if (b.rightPodHp === 0) {
              b.hp = Math.max(1, b.hp - 3);
              addTrauma(st.juice, 0.45);
              triggerHitstop(st.juice, 0.048);
              poolRef.current.ring(rPodX + 15, rPodY + 17, pal.gold, 56, 0.4);
              poolRef.current.confetti(rPodX + 15, rPodY + 17, [pal.gold, pal.amber, pal.crimson], 16);
              spawnPopup(st.juice, rPodX + 15, rPodY, 'SAYAP MUSNAH!', pal.gold, 1.15);
              playBossHit();
            }
            continue;
          }
        }

        // Player bullet vs Boss Hull
        if (
          st.boss.active &&
          bul.x >= st.boss.x &&
          bul.x <= st.boss.x + st.boss.w &&
          bul.y >= st.boss.y &&
          bul.y <= st.boss.y + st.boss.h
        ) {
          st.bullets.splice(i, 1);
          st.boss.hp -= 1;
          st.boss.hurtTimer = 0.12;
          st.nova = Math.min(100, st.nova + 3);
          setNovaPct(Math.floor(st.nova));
          poolRef.current.burst(bul.x, bul.y, pal.gold, 4, 95, 0, 3, 0.25, 'spark');

          if (!st.boss.shieldBrokenTriggered && st.boss.hp <= st.boss.maxHp * 0.5 && st.boss.hp > 0) {
            st.boss.shieldBrokenTriggered = true;
            const qPool = questionsRef.current;
            if (qPool.length > 0) {
              const q = qPool[gateCursorRef.current % qPool.length];
              gateCursorRef.current += 1;
              st.pausedByGate = true;
              setActiveGate(q);
              return;
            }
          }
          if (st.boss.hp <= 0) {
            st.score += Math.round(400 * diff.scoreMultiplier);
            setScore(st.score);
            addTrauma(st.juice, 0.78);
            triggerHitstop(st.juice, 0.06);
            triggerScreenFlash(st.juice, pal.gold, 0.35);
            poolRef.current.ring(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.gold, 130, 0.55);
            playBossHit();
            finishRun(true);
            return;
          }
          continue;
        }

        // Player bullet vs Targets
        let hit = false;
        for (let ti = st.targets.length - 1; ti >= 0; ti -= 1) {
          const t = st.targets[ti];
          if (bul.x >= t.x && bul.x <= t.x + t.w && bul.y >= t.y && bul.y <= t.y + t.h) {
            hit = true;
            t.hp -= 1;
            t.hurtTimer = 0.14;
            if (t.hp > 0) {
              t.cracked = true;
              poolRef.current.burst(bul.x, bul.y, pal.amber, 8, 130, 0, 3.5, 0.34, 'spark');
              playBossHit();
              break;
            }
            const wasArmored = t.maxHp > 1;
            st.targets.splice(ti, 1);
            if (t.isCorrect) {
              st.combo += 1;
              st.waveKills += 1;
              const pts = Math.round(
                50 * Math.min(3, 1 + (st.combo - 1) * 0.25) * diff.scoreMultiplier * (st.juice.feverActive ? 1.5 : 1),
              );
              st.score += pts;
              st.nova = Math.min(100, st.nova + 16);
              setScore(st.score);
              setCombo(st.combo);
              setNovaPct(Math.floor(st.nova));
              const gotFever = addFever(st.juice, 0.22, 8);
              if (gotFever || st.combo === 5) {
                playFever();
                spawnPopup(st.juice, st.px, st.py - 34, 'LASER TRIPLE!', pal.fever, 1.3);
              }
              spawnPopup(st.juice, t.x + t.w * 0.5, t.y + t.h * 0.5, `+${pts}`, pal.emerald, 1.1);
              st.feedbackText = `Tepat! ${t.label} (+${pts})`;
              st.feedbackKind = 'good';
              st.feedbackTimer = 1.4;
              poolRef.current.ring(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.emerald, 44, 0.32);
              poolRef.current.burst(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.emerald, 10, 145, 0, 4, 0.42, 'star');
              playCombo(st.combo, panFromX(t.x + t.w * 0.5));

              // Dynamic Mid-Wave Category Flip on L7-L9
              if (
                st.levelNumber >= 7 &&
                st.levelNumber <= 9 &&
                !st.midWaveFlipped &&
                st.waveKills === Math.ceil(st.waveQuota * 0.5)
              ) {
                st.midWaveFlipped = true;
                st.wave = getClassificationWave(level, st.waveIndex + 10);
                st.targets = [];
                st.feedbackText = `TUKAR KATEGORI! Tembak: ${st.wave.correctLabel}!`;
                st.feedbackKind = 'info';
                st.feedbackTimer = 3.2;
                triggerScreenFlash(st.juice, pal.cyan, 0.22);
                spawnPopup(st.juice, GAME_WIDTH * 0.5, 110, 'KATEGORI TUKAR!', pal.cyan, 1.35);
                playUnlock();
              }

              // Wave progression
              if (st.waveKills >= st.waveQuota) {
                st.waveKills = 0;
                st.midWaveFlipped = false;
                st.waveIndex += 1;
                st.targets = [];
                if (st.waveIndex >= st.totalWaves) {
                  st.boss.active = true;
                  st.feedbackText = st.boss.isDreadnought
                    ? 'AMARAN! Dreadnought Galaksi telah tiba!'
                    : 'AMARAN! Bos Galaksi telah tiba!';
                  st.feedbackKind = 'info';
                  st.feedbackTimer = 3.2;
                  addTrauma(st.juice, 0.45);
                  playTelegraph();
                } else {
                  st.wave = getClassificationWave(level, st.waveIndex);
                  st.feedbackText = `Gelombang ${st.waveIndex + 1}: Tembak ${st.wave.correctLabel}!`;
                  st.feedbackKind = 'info';
                  st.feedbackTimer = 3.2;
                  playUnlock();
                  playCorrect();
                }
              }
            } else if (wasArmored) {
              // Armored Myth Carrier shattered: bonus shatter feedback instead of punishing player when deliberately clearing it
              const pts = Math.round(80 * diff.scoreMultiplier);
              st.score += pts;
              setScore(st.score);
              triggerHitstop(st.juice, 0.045);
              addTrauma(st.juice, 0.3);
              poolRef.current.ring(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.amber, 52, 0.38);
              poolRef.current.confetti(t.x + t.w * 0.5, t.y + t.h * 0.5, [pal.amber, pal.gold, pal.cyan], 12);
              spawnPopup(st.juice, t.x + t.w * 0.5, t.y, `PECAH +${pts}`, pal.amber, 1.15);
              playBossHit();
            } else {
              damageShield(`Salah! ${t.label} bukan ${st.wave.correctLabel}.`);
            }
            break;
          }
        }
        if (hit) st.bullets.splice(i, 1);
      }

      // Move targets, turret fire & player collision
      for (let ti = st.targets.length - 1; ti >= 0; ti -= 1) {
        const t = st.targets[ti];
        if (t.hurtTimer > 0) t.hurtTimer = Math.max(0, t.hurtTimer - simDt);
        t.y += t.vy * simDt;
        t.rot += t.rotSpeed * simDt;
        t.x += Math.sin(elapsed * 2.2 + t.phase) * t.vx * simDt;
        t.x = Math.max(12, Math.min(GAME_WIDTH - t.w - 12, t.x));

        // Turret Drones (L7-L11) fire slow telegraphed plasma orbs
        if (t.archetype === 'turret' && t.y > 40 && t.y < GAME_HEIGHT - 140) {
          t.fireTimer -= simDt;
          if (t.fireTimer <= 0) {
            t.fireTimer = 2.6 / diff.speed;
            const dx = st.px - (t.x + t.w * 0.5);
            const dy = st.py - (t.y + t.h);
            const len = Math.max(1, Math.hypot(dx, dy));
            const orbSpd = 155 * diff.speed;
            st.bullets.push({
              x: t.x + t.w * 0.5,
              y: t.y + t.h,
              vx: (dx / len) * orbSpd,
              vy: (dy / len) * orbSpd,
              fromBoss: true,
              r: 6,
            });
            playTelegraph();
          }
        }

        if (
          st.px > t.x - 14 &&
          st.px < t.x + t.w + 14 &&
          st.py > t.y - 14 &&
          st.py < t.y + t.h + 14
        ) {
          st.targets.splice(ti, 1);
          if (!t.isCorrect) {
            damageShield(`Terlanggar ${t.label}! Elak sasaran salah.`);
          } else {
            st.score += Math.round(25 * diff.scoreMultiplier);
            setScore(st.score);
            playCoin(panFromX(t.x));
          }
          continue;
        }
        if (t.y > GAME_HEIGHT + 40) {
          if (t.isCorrect && st.combo > 0) {
            st.combo = 0;
            setCombo(0);
          }
          st.targets.splice(ti, 1);
        }
      }
    },
    [damageShield, diff.lives, diff.scoreMultiplier, diff.speed, finishRun, level, spawnTarget],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      const atm = getBiomeAtmosphere(level.biomeKey, pal);
      const biome = getBiomeColors(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;

      // 1. Deep space gradient matching biome
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, atm.skyTop);
      bg.addColorStop(0.55, biome.skyTop);
      bg.addColorStop(1, pal.space);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 2. Parallax nebula clouds (layered radial gradients)
      for (const nb of st.nebulae) {
        const c =
          nb.colorKey === 'cyan'
            ? pal.cyan
            : nb.colorKey === 'violet'
              ? pal.violet
              : nb.colorKey === 'emerald'
                ? pal.emerald
                : pal.amber;
        drawGlowOrb(ctx, nb.x, nb.y, nb.r, c, pal.space, nb.alpha);
      }

      // 3. Multi-layer twinkling starfield + ambient biome field
      for (const s of st.stars) {
        ctx.fillStyle = s.layer === 2 ? pal.gold : hudLight;
        ctx.globalAlpha = (s.layer === 0 ? 0.25 : s.layer === 1 ? 0.5 : 0.78) * (0.7 + 0.3 * Math.sin(elapsed * 3 + s.x));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // World shake transform
      ctx.save();
      ctx.translate(st.juice.shakeX, st.juice.shakeY);

      // 4. Telegraphed Meteor Lanes (L4-L11)
      for (const ml of st.meteorLanes) {
        if (ml.state === 'warn') {
          const prog = Math.min(1, ml.timer / ml.warnDuration);
          drawDangerTelegraph(ctx, ml.x, 48, ml.w, height - 56, prog, pal.crimson, 'METEOR!');
        } else if (ml.state === 'streak') {
          const cx = ml.x + ml.w * 0.5;
          drawGlowOrb(ctx, cx, ml.meteorY, 34, pal.gold, pal.crimson, 0.9);
          ctx.fillStyle = pal.brick;
          ctx.beginPath();
          ctx.arc(cx, ml.meteorY, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = pal.amber;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }

      // 5. Dreadnought Sweeping Beam (telegraphed safe lane!)
      if (st.boss.active && st.boss.isDreadnought) {
        const b = st.boss;
        if (b.beamState === 'warn') {
          const prog = Math.max(0, Math.min(1, 1 - b.beamStateTimer / 1.25));
          drawDangerTelegraph(ctx, b.beamX, b.y + b.h, b.beamW, height - (b.y + b.h), prog, pal.crimson, 'ELAK!');
        } else if (b.beamState === 'firing') {
          const beamGrad = ctx.createLinearGradient(b.beamX, 0, b.beamX + b.beamW, 0);
          beamGrad.addColorStop(0, pal.dangerLane);
          beamGrad.addColorStop(0.25, pal.crimson);
          beamGrad.addColorStop(0.5, pal.gold);
          beamGrad.addColorStop(0.75, pal.crimson);
          beamGrad.addColorStop(1, pal.dangerLane);
          ctx.fillStyle = beamGrad;
          ctx.globalAlpha = 0.85 + Math.sin(elapsed * 40) * 0.12;
          ctx.fillRect(b.beamX, b.y + b.h, b.beamW, height - (b.y + b.h));
          ctx.globalAlpha = 1;
        }
      }

      // 6. Floating Shield / Energy Pickups
      for (const pk of st.pickups) {
        const c = pk.kind === 'shield' ? pal.emerald : pal.gold;
        drawGlowOrb(ctx, pk.x, pk.y, 20, c, c, 0.35);
        if (pk.kind === 'shield') {
          drawRoundedHex(ctx, pk.x, pk.y, 13, pal.emerald, hudLight, 2, elapsed * 1.2);
          ctx.fillStyle = hudLight;
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('+', pk.x, pk.y + 0.5);
        } else {
          drawStarShape(ctx, pk.x, pk.y, 13, 6, 5, pal.gold, pal.amber, elapsed * 2);
        }
      }

      // 7. Super Nova expanding ring
      if (st.novaRing > 0) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 7;
        ctx.globalAlpha = Math.max(0.15, 1 - st.novaRing / width);
        ctx.beginPath();
        ctx.arc(st.px, st.py, st.novaRing, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // 8. Organic Classification Targets (zero boxy rectangles!)
      for (const t of st.targets) {
        const cx = t.x + t.w * 0.5;
        const cy = t.y + t.h * 0.5;
        const strokeColor = diff.hintVisible
          ? t.isCorrect
            ? pal.emerald
            : pal.amber
          : pal.cyan;

        if (t.hurtTimer > 0) ctx.globalAlpha = 0.72;

        if (t.archetype === 'asteroid') {
          ctx.save();
          ctx.translate(cx, cy - 8);
          ctx.rotate(t.rot);
          drawRoundedHex(ctx, 0, 0, 22, pal.brick, strokeColor, 2.2, 0);
          // Craters
          ctx.fillStyle = pal.ink;
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.arc(-6, -4, 4, 0, Math.PI * 2);
          ctx.arc(7, 5, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          ctx.globalAlpha = 1;
        } else if (t.archetype === 'comet') {
          // Glowing plasma comet tail trailing upward
          drawGlowOrb(ctx, cx, cy - 22, 18, pal.gold, pal.cyan, 0.35);
          ctx.fillStyle = pal.cyan;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.moveTo(cx - 12, cy - 6);
          ctx.lineTo(cx, cy - 42);
          ctx.lineTo(cx + 12, cy - 6);
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 1;
        } else if (t.archetype === 'saucer') {
          // Curved flying saucer silhouette
          ctx.fillStyle = pal.violet;
          ctx.beginPath();
          ctx.ellipse(cx, cy - 4, t.w * 0.38, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = 2;
          ctx.stroke();
          // Translucent dome
          ctx.fillStyle = pal.cyan;
          ctx.globalAlpha = 0.75;
          ctx.beginPath();
          ctx.arc(cx, cy - 11, 14, Math.PI, 0);
          ctx.fill();
          ctx.globalAlpha = 1;
        } else if (t.archetype === 'armored') {
          // Heavy 2-HP rounded-hex Myth Carrier with crack lines
          drawGlowOrb(ctx, cx, cy - 2, 34, pal.amber, pal.crimson, 0.22);
          drawRoundedHex(ctx, cx, cy - 4, 24, t.cracked ? pal.crimson : pal.brick, pal.gold, 2.8, 0.5);
          if (t.cracked) {
            ctx.strokeStyle = pal.gold;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx - 10, cy - 16);
            ctx.lineTo(cx - 2, cy - 4);
            ctx.lineTo(cx + 8, cy + 6);
            ctx.stroke();
          }
        } else if (t.archetype === 'turret') {
          // Turret drone firing slow plasma orbs
          drawGlowOrb(ctx, cx, cy + 8, 14, pal.crimson, pal.dangerLane, 0.4);
          drawRoundedHex(ctx, cx, cy - 4, 20, pal.violet, pal.crimson, 2.4, elapsed * 0.7);
          drawExpressiveEyes(ctx, cx, cy - 6, 3.2, 0, 1, 'focused', pal.crimson, hudLight);
        } else {
          // Sculpted alien bio-drone with curved wing fins
          const wing = Math.sin(elapsed * 12 + t.phase) * 4;
          ctx.fillStyle = t.isCorrect ? pal.emerald : pal.crimson;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.ellipse(cx - t.w * 0.42, cy + wing * 0.4, 14, 7, -0.35, 0, Math.PI * 2);
          ctx.ellipse(cx + t.w * 0.42, cy - wing * 0.4, 14, 7, 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        // Crisp curved capsule label pill
        drawCapsulePill(ctx, t.x, t.y, t.w, t.h, pal.bgSurface, strokeColor, 2.5);
        ctx.fillStyle = pal.inkPrimary;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.label, cx, cy + 0.5);
        ctx.globalAlpha = 1;
      }

      // 9. Boss Ship / Galactic Dreadnought
      if (st.boss.active) {
        const b = st.boss;
        const flash = b.hurtTimer > 0;
        const bcx = b.x + b.w * 0.5;
        const bcy = b.y + b.h * 0.5;
        drawGlowOrb(ctx, bcx, bcy, b.w * 0.65, flash ? pal.gold : pal.violet, pal.crimson, 0.25);

        // Destructible Wing Pods (Dreadnought L10-L11)
        if (b.isDreadnought) {
          if (b.leftPodHp > 0) {
            drawRoundedHex(ctx, b.x - 11, b.y + 35, 19, pal.cyan, pal.gold, 2.4, 0.2);
            drawCapsulePill(ctx, b.x - 26, b.y + 58, 30, 5, hudDark);
            drawCapsulePill(ctx, b.x - 25, b.y + 59, Math.max(2, 28 * (b.leftPodHp / b.podMaxHp)), 3, pal.emerald);
          }
          if (b.rightPodHp > 0) {
            drawRoundedHex(ctx, b.x + b.w + 11, b.y + 35, 19, pal.cyan, pal.gold, 2.4, -0.2);
            drawCapsulePill(ctx, b.x + b.w - 4, b.y + 58, 30, 5, hudDark);
            drawCapsulePill(ctx, b.x + b.w - 3, b.y + 59, Math.max(2, 28 * (b.rightPodHp / b.podMaxHp)), 3, pal.emerald);
          }
        }

        // Main hull silhouette
        ctx.fillStyle = flash ? pal.gold : pal.violet;
        ctx.beginPath();
        ctx.moveTo(b.x + 22, b.y);
        ctx.lineTo(b.x + b.w - 22, b.y);
        ctx.lineTo(b.x + b.w, b.y + b.h * 0.5);
        ctx.lineTo(b.x + b.w - 26, b.y + b.h);
        ctx.lineTo(b.x + 26, b.y + b.h);
        ctx.lineTo(b.x, b.y + b.h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 3;
        ctx.stroke();
        // Boss glowing core
        drawGlowOrb(ctx, bcx, bcy + 2, 18 + Math.sin(elapsed * 8) * 3, pal.gold, pal.crimson, 0.9);
        drawExpressiveEyes(ctx, bcx, b.y + b.h * 0.34, 4.5, (st.px - bcx) / 300, 0.6, b.hp < b.maxHp * 0.4 ? 'hurt' : 'focused', pal.crimson, hudLight);
        // Boss HP capsule bar
        drawCapsulePill(ctx, b.x, b.y - 16, b.w, 9, hudDark);
        if (b.hp > 0) {
          drawCapsulePill(ctx, b.x + 1, b.y - 15, Math.max(4, (b.w - 2) * (b.hp / b.maxHp)), 7, pal.danger);
        }
      }

      // 10. Bullets
      for (const bul of st.bullets) {
        if (bul.fromBoss) {
          drawGlowOrb(ctx, bul.x, bul.y, (bul.r ?? 7) * 1.65, pal.gold, pal.crimson, 0.92);
        } else {
          const core = bul.isOverdrive ? pal.gold : pal.cyan;
          drawGlowOrb(ctx, bul.x, bul.y, bul.isOverdrive ? 10 : 8, hudLight, core, 0.72);
          drawCapsulePill(ctx, bul.x - 2.6, bul.y - 10, 5.2, 17, core);
        }
      }

      // Subtle laser sightline
      ctx.save();
      ctx.strokeStyle = st.juice.feverActive || st.combo >= 5 ? pal.gold : pal.cyan;
      ctx.globalAlpha = 0.2;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(st.px, st.py - 22);
      ctx.lineTo(st.px, 54);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 11. Plasma Afterburner Trail
      for (let i = st.trailPts.length - 1; i >= 1; i -= 1) {
        const pt = st.trailPts[i];
        const frac = 1 - i / st.trailPts.length;
        drawGlowOrb(
          ctx,
          pt.x,
          pt.y,
          (4 + frac * 6) * (st.juice.feverActive ? 1.2 : 1),
          st.juice.feverActive ? pal.gold : pal.amber,
          pal.cyan,
          frac * 0.45,
        );
      }

      // 12. Player Starfighter with smooth banking wings
      const blink = st.invulnTimer > 0 && Math.floor(elapsed * 18) % 2 === 0;
      if (!blink) {
        if (st.juice.feverActive || st.combo >= 5) {
          drawGlowOrb(ctx, st.px, st.py, 36 + Math.sin(elapsed * 14) * 4, pal.gold, pal.fever, 0.34);
        }
        ctx.save();
        ctx.translate(st.px, st.py);
        ctx.rotate(st.bankAngle);
        // Thruster flame
        ctx.fillStyle = pal.amber;
        ctx.beginPath();
        ctx.moveTo(-7, 15);
        ctx.lineTo(0, 29 + Math.sin(elapsed * 45) * 4);
        ctx.lineTo(7, 15);
        ctx.closePath();
        ctx.fill();
        // Swept sculpted wings
        ctx.fillStyle = st.juice.feverActive ? pal.gold : pal.cyan;
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.quadraticCurveTo(10, -4, 24, 15);
        ctx.lineTo(10, 11);
        ctx.lineTo(0, 17);
        ctx.lineTo(-10, 11);
        ctx.lineTo(-24, 15);
        ctx.quadraticCurveTo(-10, -4, 0, -24);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 2;
        ctx.stroke();
        // Cockpit canopy
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.ellipse(0, -3, 6, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = hudLight;
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.ellipse(-1.5, -6, 2, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();
      }

      // 13. Particles & floating popups
      poolRef.current.draw(ctx);
      drawPopups(ctx, st.juice);
      ctx.restore(); // end shake

      // 14. Screen-space Vignette & Fever Banner
      drawScreenVignette(ctx, width, height, st.juice, st.lives <= 1 ? 0.52 : 0);
      if (st.juice.fever > 0.08 || st.juice.feverActive || st.combo >= 5) {
        drawFeverBanner(
          ctx,
          width,
          52,
          st.combo >= 5 ? 1 : st.juice.fever,
          st.juice.feverActive || st.combo >= 5,
          pal,
          elapsed,
        );
      }

      // Top Live Science Rule Banner
      drawCapsulePill(
        ctx,
        14,
        10,
        width - 28,
        38,
        pal.space,
        st.boss.active ? pal.danger : pal.accentPrimary,
        2,
      );
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (st.boss.active) {
        ctx.fillText(
          `${st.boss.isDreadnought ? 'DREADNOUGHT GALAKSI' : 'BOS GALAKSI'} | HP: ${st.boss.hp}/${st.boss.maxHp} | Pecahkan perisai untuk Kuiz Bonus!`,
          width * 0.5,
          29,
        );
      } else {
        ctx.fillText(
          `TEMBAK: ${st.wave.correctLabel}   |   ELAK: ${st.wave.wrongLabel}   (${st.waveKills}/${st.waveQuota})`,
          width * 0.5,
          29,
        );
      }

      // Crisp 1-line feedback banner at bottom
      if (st.feedbackTimer > 0 && st.feedbackText) {
        ctx.globalAlpha = Math.min(1, st.feedbackTimer);
        drawCapsulePill(
          ctx,
          width * 0.5 - 224,
          height - 34,
          448,
          24,
          pal.space,
          st.feedbackKind === 'good'
            ? pal.emerald
            : st.feedbackKind === 'bad'
              ? pal.crimson
              : pal.cyan,
          2,
        );
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(st.feedbackText, width * 0.5, height - 22);
        ctx.globalAlpha = 1;
      }
    },
    [diff.hintVisible, level.biomeKey],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || overlayOpen || Boolean(activeGate) || Boolean(result),
    onUpdate: handleUpdate,
    onDraw: handleDraw,
    onAutoPause: () => {
      clearInputs();
      if (!overlayOpenRef.current && !activeGateRef.current && !resultRef.current) {
        setPaused(true);
      }
    },
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerActiveRef.current && e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = GAME_WIDTH / rect.width;
    const scaleY = GAME_HEIGHT / rect.height;
    const st = stateRef.current;
    st.px = Math.max(30, Math.min(GAME_WIDTH - 30, (e.clientX - rect.left) * scaleX));
    st.py = Math.max(115, Math.min(GAME_HEIGHT - 36, (e.clientY - rect.top) * scaleY));
  };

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
      combo={combo}
      paused={paused}
      onTogglePause={() => setPaused((p) => !p)}
      onRestart={resetRun}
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
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: novaPct >= 100 ? 'var(--accent-gold-soft)' : 'var(--bg-surface)',
            color: novaPct >= 100 ? 'var(--accent-gold)' : 'var(--ink-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Nova {novaPct}%</span>
        </span>
      }
      controlsBar={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              const next = !stateRef.current.autoFire;
              stateRef.current.autoFire = next;
              setAutoFire(next);
            }}
            className="arcade-tactile-btn min-h-[44px] rounded-full px-4 py-2 text-xs font-bold cursor-pointer select-none touch-none transition-transform active:scale-95"
            style={{
              backgroundColor: autoFire ? 'var(--theme-f2-soft)' : 'var(--bg-surface)',
              color: autoFire ? 'var(--theme-f2)' : 'var(--ink-primary)',
              border: '2px solid var(--border-subtle)',
            }}
          >
            {autoFire ? 'Auto-Tembak: ON' : 'Auto-Tembak: OFF'}
          </button>
          <button
            type="button"
            disabled={novaPct < 100}
            onClick={triggerSuperNova}
            className="arcade-tactile-btn inline-flex min-h-[44px] items-center gap-1 rounded-full px-4 py-2 text-xs font-bold cursor-pointer select-none touch-none transition-transform active:scale-95 disabled:opacity-45"
            style={{
              backgroundColor: novaPct >= 100 ? 'var(--accent-gold)' : 'var(--bg-surface)',
              color: novaPct >= 100 ? 'var(--ink-primary)' : 'var(--ink-muted)',
              border: '2px solid var(--border-subtle)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Super Nova</span>
          </button>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={(e) => {
          if (pausedRef.current || overlayOpenRef.current || activeGateRef.current || resultRef.current) return;
          unlockAudio();
          pointerActiveRef.current = true;
          handlePointerMove(e);
        }}
        onPointerMove={(e) => {
          if (pausedRef.current || overlayOpenRef.current || activeGateRef.current || resultRef.current) return;
          handlePointerMove(e);
        }}
        onPointerUp={() => {
          pointerActiveRef.current = false;
        }}
        onPointerCancel={() => {
          pointerActiveRef.current = false;
        }}
        onPointerLeave={() => {
          pointerActiveRef.current = false;
        }}
        className="block h-auto w-full cursor-crosshair touch-none select-none"
        aria-label={`Kanvas ${game.title}`}
      />
    </GameShell>
  );
}

export default CelestialBlasterGame;
