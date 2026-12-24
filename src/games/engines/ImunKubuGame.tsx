import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpCircle, FastForward, Shield, Sparkles, Trash2, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  useGameCanvas,
} from '../core/useGameCanvas';
import { getBiomeAtmosphere, getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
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
import {
  drawCapsulePill,
  drawDangerTelegraph,
  drawExpressiveEyes,
  drawFeverBanner,
  drawGlowOrb,
  drawOrganicWavePath,
  drawStarShape,
} from '../core/visuals';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playBossHit,
  playCoin,
  playCombo,
  playCorrect,
  playDash,
  playFever,
  playHit,
  playLaser,
  playLevelStart,
  playSplash,
  playTelegraph,
  playWin,
  playWrong,
  unlockAudio,
} from '../core/sound';
import {
  DIFFICULTY_CONFIGS,
  type GameEngineProps,
  type GameRunResult,
  type ScienceGateQuestion,
} from '../types';

type TowerKind = 'fagosit' | 'antibodi' | 'peneutral' | 'penapis';

interface Point {
  x: number;
  y: number;
}

interface TowerSpec {
  id: TowerKind;
  name: string;
  cost: number;
  range: number;
  damage: number;
  fireRate: number;
  slowFactor: number;
  splashRadius: number;
  colorKey: 'emerald' | 'cyan' | 'violet' | 'gold';
}

const TOWER_SPECS: Record<TowerKind, TowerSpec> = {
  fagosit: {
    id: 'fagosit',
    name: 'Fagosit',
    cost: 50,
    range: 112,
    damage: 20,
    fireRate: 0.44,
    slowFactor: 1,
    splashRadius: 0,
    colorKey: 'emerald',
  },
  antibodi: {
    id: 'antibodi',
    name: 'Antibodi',
    cost: 75,
    range: 170,
    damage: 36,
    fireRate: 0.76,
    slowFactor: 1,
    splashRadius: 0,
    colorKey: 'cyan',
  },
  peneutral: {
    id: 'peneutral',
    name: 'Peneutral',
    cost: 65,
    range: 134,
    damage: 12,
    fireRate: 0.7,
    slowFactor: 0.5,
    splashRadius: 48,
    colorKey: 'violet',
  },
  penapis: {
    id: 'penapis',
    name: 'Penapis',
    cost: 90,
    range: 124,
    damage: 21,
    fireRate: 1.0,
    slowFactor: 0.85,
    splashRadius: 72,
    colorKey: 'gold',
  },
};

const TOWER_ORDER: TowerKind[] = ['fagosit', 'antibodi', 'peneutral', 'penapis'];

interface BuildPad {
  x: number;
  y: number;
  tower: TowerUnit | null;
}

interface TowerUnit {
  kind: TowerKind;
  level: number;
  totalSpent: number;
  cooldown: number;
  angle: number;
  beamTimer: number;
  biteTimer: number;
  stunTimer: number;
  passiveTimer: number;
  targetX: number;
  targetY: number;
  squash: SquashSpring;
}

interface Pathogen {
  id: number;
  kind: 'bacteria' | 'virus' | 'toxin' | 'armored' | 'mitosis' | 'surge' | 'spore' | 'boss';
  pathIdx: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  slowTimer: number;
  slowFactor: number;
  reward: number;
  phase: number;
  hitFlash: number;
  dashCooldown: number;
  dashTelegraph: number;
  dashTimer: number;
  pulseCharge: number;
  pulseTelegraphing: boolean;
  bossStunTimer: number;
}

interface Projectile {
  x: number;
  y: number;
  tx: number;
  ty: number;
  speed: number;
  damage: number;
  slowFactor: number;
  splashRadius: number;
  colorKey: 'emerald' | 'cyan' | 'violet' | 'gold';
  fromPenapis: boolean;
  fromAntibodi: boolean;
  fromPeneutral: boolean;
}

interface SlowRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  colorKey: 'violet' | 'gold' | 'emerald';
}

interface Organelle {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  driftX: number;
  driftY: number;
  phase: number;
}

interface BloodCell {
  distFrac: number;
  offset: number;
  r: number;
  speed: number;
  tilt: number;
}

interface DefenseState {
  path: Point[];
  pathLengths: number[];
  totalPathLen: number;
  pads: BuildPad[];
  enemies: Pathogen[];
  projectiles: Projectile[];
  slowRings: SlowRing[];
  organelles: Organelle[];
  bloodCells: BloodCell[];
  wave: number;
  totalWaves: number;
  toSpawn: number;
  spawnTimer: number;
  waveWaiting: boolean;
  waveWaitTimer: number;
  nextEnemyId: number;
  bioEnergy: number;
  damageBoost: number;
  pulseCooldown: number;
  pulseRing: number;
  selectedPadIdx: number | null;
  score: number;
  lives: number;
  combo: number;
  comboTimer: number;
  correctAnswers: number;
  totalQuestions: number;
  bannerText: string;
  bannerTimer: number;
  pausedByGate: boolean;
  ended: boolean;
  bossActiveTelegraph: number;
}

interface SelectedPadInfo {
  index: number;
  kind: TowerKind;
  name: string;
  level: number;
  upgradeCost: number | null;
  sellValue: number;
}

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

function towerColor(pal: ReturnType<typeof readGamePalette>, key: TowerSpec['colorKey']): string {
  if (key === 'emerald') return pal.emerald;
  if (key === 'cyan') return pal.cyan;
  if (key === 'violet') return pal.violet;
  return pal.gold;
}

function computePathLengths(path: Point[]): { lengths: number[]; total: number } {
  const lengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < path.length; i += 1) {
    total += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
    lengths.push(total);
  }
  return { lengths, total };
}

function samplePathAt(path: Point[], lengths: number[], dist: number): { x: number; y: number; nx: number; ny: number } {
  const clamped = Math.max(0, Math.min(lengths[lengths.length - 1], dist));
  for (let i = 1; i < path.length; i += 1) {
    if (clamped <= lengths[i] || i === path.length - 1) {
      const segLen = Math.max(1, lengths[i] - lengths[i - 1]);
      const t = (clamped - lengths[i - 1]) / segLen;
      const dx = path[i].x - path[i - 1].x;
      const dy = path[i].y - path[i - 1].y;
      const inv = 1 / Math.hypot(dx, dy || 1);
      return {
        x: path[i - 1].x + dx * t,
        y: path[i - 1].y + dy * t,
        nx: -dy * inv,
        ny: dx * inv,
      };
    }
  }
  return { x: path[0].x, y: path[0].y, nx: 0, ny: 1 };
}

export function buildLevelMap(levelNumber: number): { path: Point[]; pads: BuildPad[] } {
  // 11 distinct deterministic winding maps across 800x480
  const preset = (levelNumber - 1) % 4;
  const yShift = ((levelNumber * 17) % 30) - 15;
  const clampY = (y: number) => Math.max(88, Math.min(410, Math.round(y)));

  let path: Point[];
  if (preset === 0) {
    path = [
      { x: -12, y: clampY(130 + yShift) },
      { x: 185, y: clampY(130 + yShift) },
      { x: 185, y: clampY(330 + yShift * 0.5) },
      { x: 405, y: clampY(330 + yShift * 0.5) },
      { x: 405, y: clampY(155 - yShift * 0.4) },
      { x: 615, y: clampY(155 - yShift * 0.4) },
      { x: 615, y: clampY(350) },
      { x: 812, y: clampY(350) },
    ];
  } else if (preset === 1) {
    path = [
      { x: -12, y: clampY(340 - yShift) },
      { x: 170, y: clampY(340 - yShift) },
      { x: 170, y: clampY(130) },
      { x: 375, y: clampY(130) },
      { x: 375, y: clampY(365) },
      { x: 590, y: clampY(365) },
      { x: 590, y: clampY(165 + yShift * 0.5) },
      { x: 812, y: clampY(165 + yShift * 0.5) },
    ];
  } else if (preset === 2) {
    path = [
      { x: -12, y: clampY(240 + yShift) },
      { x: 155, y: clampY(240 + yShift) },
      { x: 245, y: clampY(120) },
      { x: 455, y: clampY(120) },
      { x: 530, y: clampY(250) },
      { x: 330, y: clampY(375) },
      { x: 625, y: clampY(375) },
      { x: 695, y: clampY(215) },
      { x: 812, y: clampY(215) },
    ];
  } else {
    path = [
      { x: -12, y: clampY(120) },
      { x: 635, y: clampY(120) },
      { x: 635, y: clampY(250 + yShift * 0.4) },
      { x: 175, y: clampY(250 + yShift * 0.4) },
      { x: 175, y: clampY(378) },
      { x: 812, y: clampY(378) },
    ];
  }

  // Deterministic candidate pads spaced cleanly away from the path
  const distToSeg = (px: number, py: number, a: Point, b: Point): number => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy;
    const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / lenSq));
    const cx = a.x + t * dx;
    const cy = a.y + t * dy;
    return Math.hypot(px - cx, py - cy);
  };

  const candidates: Point[] = [];
  for (let gx = 96; gx <= 708; gx += 76) {
    for (let gy = 104; gy <= 398; gy += 68) {
      let minD = 999;
      for (let i = 0; i < path.length - 1; i += 1) {
        minD = Math.min(minD, distToSeg(gx, gy, path[i], path[i + 1]));
      }
      if (minD >= 44 && minD <= 108) {
        candidates.push({ x: gx, y: gy });
      }
    }
  }

  // Pick up to 8 well-spread pads deterministically
  const pads: BuildPad[] = [];
  const offset = (levelNumber * 3) % Math.max(1, candidates.length);
  for (let i = 0; i < candidates.length && pads.length < 8; i += 1) {
    const cand = candidates[(offset + i * 2) % candidates.length];
    if (pads.every((p) => Math.hypot(p.x - cand.x, p.y - cand.y) >= 82)) {
      pads.push({ x: cand.x, y: cand.y, tower: null });
    }
  }

  return { path, pads };
}

function createOrganelles(seed: number): Organelle[] {
  const list: Organelle[] = [];
  for (let i = 0; i < 9; i += 1) {
    const h = Math.sin(seed * 91.3 + i * 47.7) * 43758.5453;
    const frac = h - Math.floor(h);
    const h2 = Math.sin(seed * 31.7 + i * 19.1) * 19731.12;
    const frac2 = h2 - Math.floor(h2);
    list.push({
      x: 50 + frac * (GAME_WIDTH - 100),
      y: 50 + frac2 * (GAME_HEIGHT - 100),
      rx: 26 + (i % 3) * 14,
      ry: 14 + (i % 4) * 7,
      rot: frac * Math.PI,
      driftX: (frac2 - 0.5) * 6,
      driftY: (frac - 0.5) * 5,
      phase: i * 0.9,
    });
  }
  return list;
}

function createBloodCells(): BloodCell[] {
  const list: BloodCell[] = [];
  for (let i = 0; i < 16; i += 1) {
    list.push({
      distFrac: i / 16,
      offset: ((i * 7) % 15) - 7,
      r: 5 + (i % 3) * 2,
      speed: 0.042 + (i % 4) * 0.008,
      tilt: (i * 1.1) % Math.PI,
    });
  }
  return list;
}

function createInitialState(
  levelNumber: number,
  lives: number,
  diffId: 'mudah' | 'sederhana' | 'sukar',
): DefenseState {
  const { path, pads } = buildLevelMap(levelNumber);
  const { lengths, total } = computePathLengths(path);
  const startEnergy = diffId === 'mudah' ? 200 : diffId === 'sederhana' ? 165 : 145;
  const totalWaves = levelNumber >= 7 ? 4 : 3;
  return {
    path,
    pathLengths: lengths,
    totalPathLen: total,
    pads,
    enemies: [],
    projectiles: [],
    slowRings: [],
    organelles: createOrganelles(levelNumber),
    bloodCells: createBloodCells(),
    wave: 1,
    totalWaves,
    toSpawn: 6 + Math.floor(levelNumber * 0.65),
    spawnTimer: 5.5,
    waveWaiting: true,
    waveWaitTimer: 5.5,
    nextEnemyId: 1,
    bioEnergy: startEnergy,
    damageBoost: 1,
    pulseCooldown: 0,
    pulseRing: 0,
    selectedPadIdx: null,
    score: 0,
    lives,
    combo: 0,
    comboTimer: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    bannerText: 'Klik tapak bulat untuk bina menara Imun!',
    bannerTimer: 3.4,
    pausedByGate: false,
    ended: false,
    bossActiveTelegraph: 0,
  };
}

function makeSelectedPadInfo(st: DefenseState): SelectedPadInfo | null {
  if (st.selectedPadIdx === null) return null;
  const pad = st.pads[st.selectedPadIdx];
  if (!pad?.tower) return null;
  const t = pad.tower;
  return {
    index: st.selectedPadIdx,
    kind: t.kind,
    name: TOWER_SPECS[t.kind].name,
    level: t.level,
    upgradeCost: t.level < 3 ? t.level * 55 : null,
    sellValue: Math.round(t.totalSpent * 0.7),
  };
}

export function ImunKubuGame(props: GameEngineProps) {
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
  const juiceRef = useRef<JuiceState>(createJuiceState());
  const ambientRef = useRef<AmbientField | null>(null);
  const questionsRef = useRef<ScienceGateQuestion[]>([]);
  const gateCursorRef = useRef(0);
  const completedRef = useRef(false);
  const hoverPadRef = useRef<number | null>(null);

  const stateRef = useRef<DefenseState>(
    createInitialState(level.levelNumber, diff.lives, difficulty),
  );

  const [selectedTower, setSelectedTower] = useState<TowerKind>('fagosit');
  const [selectedPadInfo, setSelectedPadInfo] = useState<SelectedPadInfo | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diff.lives);
  const [combo, setCombo] = useState(0);
  const [bioEnergy, setBioEnergy] = useState(stateRef.current.bioEnergy);
  const [waveNum, setWaveNum] = useState(1);
  const [totalWaves, setTotalWaves] = useState(level.levelNumber >= 7 ? 4 : 3);
  const [canEarlyCall, setCanEarlyCall] = useState(true);
  const [pulseCd, setPulseCd] = useState(0);
  const [damageBoostPct, setDamageBoostPct] = useState(0);
  const [paused, setPaused] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(true);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);
  const overlayOpenRef = useRef(overlayOpen);
  overlayOpenRef.current = overlayOpen;
  const activeGateRef = useRef<ScienceGateQuestion | null>(activeGate);
  activeGateRef.current = activeGate;
  const resultRef = useRef<GameRunResult | null>(result);
  resultRef.current = result;

  const syncSelectedPad = useCallback((st: DefenseState) => {
    setSelectedPadInfo(makeSelectedPadInfo(st));
  }, []);

  const resetRun = useCallback(() => {
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    juiceRef.current = createJuiceState();
    const pal = readGamePalette();
    const atmo = getBiomeAtmosphere(level.biomeKey, pal);
    ambientRef.current = createAmbientField(GAME_WIDTH, GAME_HEIGHT, atmo.particleKind, atmo.particleColor, 26);
    const st = createInitialState(level.levelNumber, diff.lives, difficulty);
    stateRef.current = st;
    setScore(0);
    setLives(diff.lives);
    setCombo(0);
    setBioEnergy(st.bioEnergy);
    setWaveNum(1);
    setTotalWaves(st.totalWaves);
    setCanEarlyCall(true);
    setPulseCd(0);
    setDamageBoostPct(0);
    setSelectedPadInfo(null);
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    playLevelStart();
  }, [diff.lives, difficulty, level]);

  useEffect(() => {
    resetRun();
  }, [resetRun]);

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
        if (st.score >= level.targetScore && st.lives >= diff.lives) stars = 3;
        poolRef.current.confetti(GAME_WIDTH * 0.5, GAME_HEIGHT * 0.32, [pal.emerald, pal.gold, pal.cyan, pal.violet], 44);
        playWin();
      } else {
        addTrauma(juiceRef.current, 0.7);
        triggerScreenFlash(juiceRef.current, pal.crimson, 0.32);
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

  const counterBossTelegraph = useCallback(
    (st: DefenseState, pal: ReturnType<typeof readGamePalette>, reason: string) => {
      let countered = false;
      for (const e of st.enemies) {
        if (e.kind === 'boss' && e.pulseTelegraphing) {
          e.pulseTelegraphing = false;
          e.pulseCharge = 0;
          e.bossStunTimer = 2.6;
          st.bioEnergy += 40;
          st.score += Math.round(120 * diff.scoreMultiplier);
          spawnPopup(juiceRef.current, e.x, e.y - 28, `${reason} +40⚡`, pal.gold, 1.25, 1.15);
          poolRef.current.ring(e.x, e.y, pal.gold, 78, 0.5);
          poolRef.current.burst(e.x, e.y, pal.cyan, 14, 150, 0, 4, 0.45, 'spark');
          countered = true;
        }
      }
      if (countered) {
        st.bossActiveTelegraph = 0;
        addTrauma(juiceRef.current, 0.35);
        triggerHitstop(juiceRef.current, 0.06);
        setBioEnergy(st.bioEnergy);
        setScore(st.score);
        playBossHit();
      }
      return countered;
    },
    [diff.scoreMultiplier],
  );

  const registerKill = useCallback(
    (st: DefenseState, e: Pathogen, pal: ReturnType<typeof readGamePalette>) => {
      const feverMult = juiceRef.current.feverActive ? 1.5 : 1;
      st.bioEnergy += e.reward;
      st.combo += 1;
      st.comboTimer = 2.4;
      const pts = Math.round(e.reward * 2 * feverMult * (1 + Math.min(st.combo, 8) * 0.08) * diff.scoreMultiplier);
      st.score += pts;
      setBioEnergy(st.bioEnergy);
      setCombo(st.combo);
      setScore(st.score);

      spawnPopup(juiceRef.current, e.x, e.y - 12, `+${e.reward}⚡`, pal.gold, e.kind === 'boss' ? 1.3 : 0.95, 0.85);
      if (st.combo >= 3 && st.combo % 3 === 0) {
        playCombo(Math.min(10, Math.floor(st.combo / 2)), panFromX(e.x));
      }
      if (addFever(juiceRef.current, e.kind === 'boss' ? 0.45 : 0.08, 7.5)) {
        playFever();
        triggerScreenFlash(juiceRef.current, pal.fever, 0.25);
        spawnPopup(juiceRef.current, GAME_WIDTH * 0.5, 86, 'MOD FOKUS IMUN!', pal.fever, 1.35, 1.15);
      }

      if (e.kind === 'boss') {
        addTrauma(juiceRef.current, 0.85);
        triggerHitstop(juiceRef.current, 0.11);
        triggerScreenFlash(juiceRef.current, pal.gold, 0.34);
        poolRef.current.ring(e.x, e.y, pal.gold, 110, 0.6);
        poolRef.current.burst(e.x, e.y, pal.crimson, 20, 190, 60, 5, 0.6, 'star');
        playBossHit();
      } else if (e.kind === 'mitosis') {
        // Splits into 2 fast mini-spores on death!
        poolRef.current.burst(e.x, e.y, pal.violet, 12, 115, 0, 4, 0.38, 'circle');
        poolRef.current.ring(e.x, e.y, pal.violet, 42, 0.32);
        spawnPopup(juiceRef.current, e.x, e.y - 26, 'MITOSIS!', pal.violet, 0.95, 0.8);
        playSplash(panFromX(e.x));
        for (let s = 0; s < 2; s += 1) {
          const hp = Math.max(12, Math.round(e.maxHp * 0.36));
          st.enemies.push({
            id: st.nextEnemyId++,
            kind: 'spore',
            pathIdx: e.pathIdx,
            x: e.x + (s === 0 ? -8 : 8),
            y: e.y + (s === 0 ? -6 : 6),
            hp,
            maxHp: hp,
            speed: e.speed * 1.48,
            slowTimer: 0.25,
            slowFactor: 0.7,
            reward: 10,
            phase: e.phase + s * 1.7,
            hitFlash: 0.18,
            dashCooldown: 99,
            dashTelegraph: 0,
            dashTimer: 0,
            pulseCharge: 0,
            pulseTelegraphing: false,
            bossStunTimer: 0,
          });
        }
      } else {
        poolRef.current.burst(e.x, e.y, e.kind === 'armored' ? pal.amber : pal.emerald, 7, 100, 0, 3.2, 0.32);
      }
    },
    [diff.scoreMultiplier],
  );

  const triggerImmunePulse = useCallback(() => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused || overlayOpenRef.current || st.pulseCooldown > 0) return;
    const pal = readGamePalette();
    st.pulseCooldown = 12;
    st.pulseRing = 18;
    setPulseCd(12);
    triggerScreenFlash(juiceRef.current, pal.cyan, 0.22);
    addTrauma(juiceRef.current, 0.3);
    poolRef.current.ring(GAME_WIDTH * 0.5, GAME_HEIGHT * 0.5, pal.emerald, 420, 0.7);
    const countered = counterBossTelegraph(st, pal, 'PINTASAN!');

    let killed = 0;
    for (let i = st.enemies.length - 1; i >= 0; i -= 1) {
      const e = st.enemies[i];
      e.hp -= 36 * st.damageBoost;
      e.slowTimer = 3.2;
      e.slowFactor = 0.48;
      e.hitFlash = 0.2;
      poolRef.current.burst(e.x, e.y, pal.cyan, 5, 95, 0, 3, 0.3, 'spark');
      if (e.hp <= 0) {
        killed += 1;
        st.enemies.splice(i, 1);
        registerKill(st, e, pal);
      }
    }
    st.bannerText = countered
      ? 'Denyut Imun memintas Pulse Toksin Bos!'
      : killed > 0
        ? `Denyut Imun! ${killed} patogen musnah!`
        : 'Denyut Imun memperlahankan patogen!';
    st.bannerTimer = 2.4;
    playCorrect();
  }, [counterBossTelegraph, paused, registerKill]);

  const callWaveEarly = useCallback(() => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused || overlayOpenRef.current || !st.waveWaiting) return;
    const pal = readGamePalette();
    st.waveWaiting = false;
    st.waveWaitTimer = 0;
    st.spawnTimer = 0.05;
    st.bioEnergy += 25;
    st.score += Math.round(60 * diff.scoreMultiplier);
    setBioEnergy(st.bioEnergy);
    setScore(st.score);
    setCanEarlyCall(false);
    const startPt = st.path[0];
    spawnPopup(juiceRef.current, Math.max(84, startPt.x + 84), startPt.y - 24, '+25⚡ AWAL!', pal.gold, 1.2, 1.1);
    poolRef.current.ring(Math.max(40, startPt.x + 40), startPt.y, pal.gold, 66, 0.45);
    st.bannerText = `Gelombang ${st.wave} dipanggil awal! +25 Bio-Tenaga!`;
    st.bannerTimer = 2.2;
    playDash(-0.7);
  }, [diff.scoreMultiplier, paused]);

  const upgradeSelectedTower = useCallback(() => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused || overlayOpenRef.current || st.selectedPadIdx === null) return;
    const pad = st.pads[st.selectedPadIdx];
    if (!pad?.tower) return;
    const pal = readGamePalette();
    const t = pad.tower;
    if (t.level >= 3) {
      st.bannerText = `${TOWER_SPECS[t.kind].name} sudah tahap maksimum (Lv 3)!`;
      st.bannerTimer = 1.8;
      return;
    }
    const upgCost = t.level * 55;
    if (st.bioEnergy >= upgCost) {
      st.bioEnergy -= upgCost;
      t.totalSpent += upgCost;
      t.level += 1;
      impulseSquash(t.squash, 1.32, 0.76);
      setBioEnergy(st.bioEnergy);
      poolRef.current.ring(pad.x, pad.y, pal.gold, 56, 0.42);
      poolRef.current.burst(pad.x, pad.y, pal.gold, 12, 130, 0, 4, 0.45, 'star');
      spawnPopup(juiceRef.current, pad.x, pad.y - 28, `Lv ${t.level}!`, pal.gold, 1.1, 0.9);
      st.bannerText = `${TOWER_SPECS[t.kind].name} naik ke Lv ${t.level}!`;
      st.bannerTimer = 2.2;
      syncSelectedPad(st);
      playCorrect(panFromX(pad.x));
    } else {
      st.bannerText = `Naik taraf Lv ${t.level + 1} perlukan ${upgCost} Bio-Tenaga.`;
      st.bannerTimer = 2.0;
      playWrong(panFromX(pad.x));
    }
  }, [paused, syncSelectedPad]);

  const sellSelectedTower = useCallback(() => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused || overlayOpenRef.current || st.selectedPadIdx === null) return;
    const pad = st.pads[st.selectedPadIdx];
    if (!pad?.tower) return;
    const pal = readGamePalette();
    const refund = Math.round(pad.tower.totalSpent * 0.7);
    const name = TOWER_SPECS[pad.tower.kind].name;
    pad.tower = null;
    st.selectedPadIdx = null;
    st.bioEnergy += refund;
    setBioEnergy(st.bioEnergy);
    syncSelectedPad(st);
    poolRef.current.burst(pad.x, pad.y, pal.gold, 10, 105, 0, 3.5, 0.35, 'spark');
    poolRef.current.ring(pad.x, pad.y, pal.emerald, 44, 0.36);
    spawnPopup(juiceRef.current, pad.x, pad.y - 18, `+${refund}⚡`, pal.emerald, 1.1, 0.95);
    st.bannerText = `${name} dijual! Pulangan +${refund} Bio-Tenaga (70%).`;
    st.bannerTimer = 2.2;
    playCoin(panFromX(pad.x));
  }, [syncSelectedPad]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      st.totalQuestions += 1;
      st.pausedByGate = false;
      setActiveGate(null);
      if (correct) {
        st.correctAnswers += 1;
        st.bioEnergy += 50;
        st.damageBoost += 0.25;
        st.combo += 1;
        st.comboTimer = 4.0;
        const pts = Math.round(150 * diff.scoreMultiplier);
        st.score += pts;
        const countered = counterBossTelegraph(st, pal, 'SAINS!');
        setBioEnergy(st.bioEnergy);
        setDamageBoostPct(Math.round((st.damageBoost - 1) * 100));
        setCombo(st.combo);
        setScore(st.score);
        spawnPopup(juiceRef.current, GAME_WIDTH * 0.5, 110, '+50⚡ +25% KUASA!', pal.emerald, 1.25, 1.2);
        st.bannerText = countered
          ? 'Evolusi Sains memintas Pulse Toksin Bos!'
          : 'Evolusi Sains! +50 Bio-Tenaga & +25% Kuasa!';
        st.bannerTimer = 3.0;
        playCorrect();
      } else {
        st.combo = 0;
        setCombo(0);
        st.bannerText = `Gelombang ${st.wave} bersedia!`;
        st.bannerTimer = 2.4;
        playWrong();
      }
    },
    [counterBossTelegraph, diff.scoreMultiplier],
  );

  const handleCanvasPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused || overlayOpen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
    const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
    const pal = readGamePalette();

    const padIdx = st.pads.findIndex((p) => Math.hypot(p.x - mx, p.y - my) <= 28);
    if (padIdx === -1) {
      st.selectedPadIdx = null;
      syncSelectedPad(st);
      return;
    }

    const pad = st.pads[padIdx];
    const wasSelected = st.selectedPadIdx === padIdx;
    st.selectedPadIdx = padIdx;

    if (!pad.tower) {
      const spec = TOWER_SPECS[selectedTower];
      if (st.bioEnergy >= spec.cost) {
        st.bioEnergy -= spec.cost;
        setBioEnergy(st.bioEnergy);
        const sq = createSquash();
        impulseSquash(sq, 1.3, 0.72);
        pad.tower = {
          kind: selectedTower,
          level: 1,
          totalSpent: spec.cost,
          cooldown: 0,
          angle: 0,
          beamTimer: 0,
          biteTimer: 0,
          stunTimer: 0,
          passiveTimer: 3.8,
          targetX: pad.x,
          targetY: pad.y,
          squash: sq,
        };
        poolRef.current.ring(pad.x, pad.y, towerColor(pal, spec.colorKey), 44, 0.35);
        poolRef.current.burst(pad.x, pad.y, towerColor(pal, spec.colorKey), 9, 105, 0, 4, 0.35);
        spawnPopup(juiceRef.current, pad.x, pad.y - 24, `-${spec.cost}⚡`, towerColor(pal, spec.colorKey), 0.95, 0.7);
        st.bannerText = `${spec.name} dibina! Klik lagi untuk naik taraf.`;
        st.bannerTimer = 2.0;
        syncSelectedPad(st);
        playCoin(panFromX(pad.x));
      } else {
        st.bannerText = `Bio-Tenaga tidak cukup! Perlukan ${spec.cost}.`;
        st.bannerTimer = 2.0;
        syncSelectedPad(st);
        playWrong(panFromX(pad.x));
      }
    } else if (wasSelected) {
      upgradeSelectedTower();
    } else {
      syncSelectedPad(st);
      const spec = TOWER_SPECS[pad.tower.kind];
      st.bannerText = `${spec.name} Lv ${pad.tower.level} dipilih. Klik lagi naik taraf / butang Jual (70%).`;
      st.bannerTimer = 2.4;
      playCoin(panFromX(pad.x));
    }
  };

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      poolRef.current.update(dt);
      const inHitstop = stepJuice(juiceRef.current, dt, 10);

      // Move drifting organelles even during wave pause
      for (const org of st.organelles) {
        org.x += org.driftX * dt;
        org.y += org.driftY * dt;
        if (org.x < -40) org.x = GAME_WIDTH + 40;
        if (org.x > GAME_WIDTH + 40) org.x = -40;
        if (org.y < -40) org.y = GAME_HEIGHT + 40;
        if (org.y > GAME_HEIGHT + 40) org.y = -40;
      }
      for (const bc of st.bloodCells) {
        bc.distFrac = (bc.distFrac + bc.speed * dt) % 1;
      }

      if (st.ended || st.pausedByGate || inHitstop) return;

      const simDt = dt * (relaxModeRef.current ? 0.76 : 1);

      if (st.bannerTimer > 0) st.bannerTimer = Math.max(0, st.bannerTimer - dt);
      if (st.comboTimer > 0) {
        st.comboTimer = Math.max(0, st.comboTimer - dt);
        if (st.comboTimer === 0 && st.combo > 0) {
          st.combo = 0;
          setCombo(0);
        }
      }
      if (st.pulseCooldown > 0) {
        const nextCd = Math.max(0, st.pulseCooldown - simDt);
        if (Math.ceil(nextCd) !== Math.ceil(st.pulseCooldown)) {
          setPulseCd(Math.ceil(nextCd));
        }
        st.pulseCooldown = nextCd;
      }
      if (st.pulseRing > 0) {
        st.pulseRing += simDt * 760;
        if (st.pulseRing > GAME_WIDTH) st.pulseRing = 0;
      }

      // Slow / ripple rings update
      for (let i = st.slowRings.length - 1; i >= 0; i -= 1) {
        const sr = st.slowRings[i];
        sr.life -= dt;
        sr.r = sr.maxR * (1 - sr.life / sr.maxLife);
        if (sr.life <= 0) st.slowRings.splice(i, 1);
      }

      // Wave waiting countdown (early call bonus)
      if (st.waveWaiting) {
        st.waveWaitTimer = Math.max(0, st.waveWaitTimer - simDt);
        if (st.waveWaitTimer <= 0) {
          st.waveWaiting = false;
          st.spawnTimer = 0.05;
          setCanEarlyCall(false);
        }
      }

      // Spawn pathogens with escalating mechanics across L1..L11
      if (!st.waveWaiting && st.toSpawn > 0) {
        st.spawnTimer -= simDt;
        if (st.spawnTimer <= 0) {
          const lv = level.levelNumber;
          st.spawnTimer = Math.max(0.58, (1.32 - lv * 0.025) / diff.speed);
          const isBoss = st.wave === st.totalWaves && st.toSpawn === 1;
          const roll = (st.nextEnemyId * 37 + lv * 13 + st.wave * 7) % 12;

          let kind: Pathogen['kind'] = 'bacteria';
          if (isBoss) {
            kind = 'boss';
          } else if (lv >= 7 && roll >= 10) {
            kind = 'surge';
          } else if (lv >= 4 && roll >= 8) {
            kind = 'mitosis';
          } else if (lv >= 4 && roll >= 6) {
            kind = 'armored';
          } else if (roll < 3) {
            kind = 'bacteria';
          } else if (roll < 6) {
            kind = 'virus';
          } else {
            kind = 'toxin';
          }

          const waveScale = 1 + (st.wave - 1) * 0.24;
          const baseHp =
            kind === 'boss'
              ? 220 + lv * 34 + st.wave * 24
              : kind === 'armored'
                ? (58 + lv * 10) * waveScale
                : kind === 'mitosis'
                  ? (46 + lv * 8) * waveScale
                  : kind === 'surge'
                    ? (38 + lv * 7) * waveScale
                    : kind === 'bacteria'
                      ? (42 + lv * 8) * waveScale
                      : kind === 'virus'
                        ? (32 + lv * 7) * waveScale
                        : (26 + lv * 5) * waveScale;

          const baseSpeed =
            kind === 'boss'
              ? 34 + (lv >= 7 ? 5 : 0)
              : kind === 'armored'
                ? 44
                : kind === 'mitosis'
                  ? 54
                  : kind === 'surge'
                    ? 62
                    : kind === 'toxin'
                      ? 84
                      : kind === 'virus'
                        ? 68
                        : 52;

          const scaledHp = Math.round(baseHp * (0.85 + 0.25 * diff.speed));
          st.enemies.push({
            id: st.nextEnemyId++,
            kind,
            pathIdx: 0,
            x: st.path[0].x,
            y: st.path[0].y,
            hp: scaledHp,
            maxHp: scaledHp,
            speed: baseSpeed * diff.speed,
            slowTimer: 0,
            slowFactor: 1,
            reward:
              kind === 'boss'
                ? 110
                : kind === 'armored'
                  ? 26
                  : kind === 'mitosis'
                    ? 22
                    : kind === 'surge'
                      ? 24
                      : 18,
            phase: elapsed,
            hitFlash: 0,
            dashCooldown: kind === 'surge' ? 2.6 : 99,
            dashTelegraph: 0,
            dashTimer: 0,
            pulseCharge: 0,
            pulseTelegraphing: false,
            bossStunTimer: 0,
          });
          if (isBoss) {
            spawnPopup(juiceRef.current, 110, st.path[0].y - 26, 'BOS PATOGEN!', pal.crimson, 1.3, 1.4);
            st.bannerText =
              lv >= 7
                ? 'BOS tiba! Pintas Pulse Toksin dengan Denyut Imun / Kuiz!'
                : 'BOS PATOGEN tiba pada gelombang terakhir!';
            st.bannerTimer = 3.2;
            playTelegraph();
          }
          st.toSpawn -= 1;
        }
      } else if (!st.waveWaiting && st.toSpawn === 0 && st.enemies.length === 0) {
        // Wave cleared!
        if (st.wave >= st.totalWaves) {
          st.score += Math.round(280 * diff.scoreMultiplier);
          setScore(st.score);
          finishRun(true);
          return;
        }
        st.wave += 1;
        setWaveNum(st.wave);
        st.toSpawn = 6 + st.wave * 2 + Math.floor(level.levelNumber * 0.6);
        st.waveWaiting = true;
        st.waveWaitTimer = 5.5;
        st.spawnTimer = 5.5;
        setCanEarlyCall(true);
        st.bioEnergy += 35;
        setBioEnergy(st.bioEnergy);
        spawnPopup(juiceRef.current, GAME_WIDTH * 0.5, 92, `GELOMBANG ${st.wave}! +35⚡`, pal.emerald, 1.2, 1.2);
        const qPool = questionsRef.current;
        if (qPool.length > 0) {
          const q = qPool[gateCursorRef.current % qPool.length];
          gateCursorRef.current += 1;
          st.pausedByGate = true;
          setActiveGate(q);
          return;
        }
      }

      // Move enemies & handle special mechanics
      st.bossActiveTelegraph = 0;
      for (let i = st.enemies.length - 1; i >= 0; i -= 1) {
        const e = st.enemies[i];
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - simDt);
        if (e.slowTimer > 0) {
          e.slowTimer = Math.max(0, e.slowTimer - simDt);
          if (e.slowTimer === 0) e.slowFactor = 1;
        }

        // Boss telegraphed toxin pulse (L7-L11 full threat!)
        if (e.kind === 'boss' && level.levelNumber >= 7) {
          if (e.bossStunTimer > 0) {
            e.bossStunTimer = Math.max(0, e.bossStunTimer - simDt);
          } else {
            if (!e.pulseTelegraphing) {
              e.pulseCharge += simDt;
              if (e.pulseCharge >= 6.4) {
                e.pulseTelegraphing = true;
                e.pulseCharge = 0;
                playTelegraph();
                st.bannerText = 'AMARAN! Bos sedang mengecas Pulse Toksin! Tekan Denyut Imun!';
                st.bannerTimer = 2.6;
              }
            } else {
              e.pulseCharge += simDt;
              const progress = Math.min(1, e.pulseCharge / 2.6);
              st.bossActiveTelegraph = Math.max(st.bossActiveTelegraph, progress);
              if (e.pulseCharge >= 2.6) {
                // Toxin pulse lands! Stuns nearby towers briefly
                e.pulseTelegraphing = false;
                e.pulseCharge = 0;
                st.bossActiveTelegraph = 0;
                addTrauma(juiceRef.current, 0.55);
                triggerScreenFlash(juiceRef.current, pal.crimson, 0.28);
                poolRef.current.ring(e.x, e.y, pal.crimson, 185, 0.65);
                spawnPopup(juiceRef.current, e.x, e.y - 28, 'PULSE TOKSIN!', pal.crimson, 1.25, 1.1);
                playHit(panFromX(e.x));
                for (const pad of st.pads) {
                  if (pad.tower && Math.hypot(pad.x - e.x, pad.y - e.y) <= 190) {
                    pad.tower.stunTimer = 1.8;
                    impulseSquash(pad.tower.squash, 0.72, 1.28);
                  }
                }
              }
            }
          }
        }

        // Surge pathogen telegraphed dash
        let dashMult = 1;
        if (e.kind === 'surge') {
          if (e.dashTimer > 0) {
            e.dashTimer = Math.max(0, e.dashTimer - simDt);
            dashMult = 2.15;
          } else if (e.dashTelegraph > 0) {
            e.dashTelegraph = Math.max(0, e.dashTelegraph - simDt);
            dashMult = 0.45;
            if (e.dashTelegraph === 0) {
              e.dashTimer = 0.9;
              poolRef.current.ring(e.x, e.y, pal.amber, 28, 0.28);
              playDash(panFromX(e.x));
            }
          } else {
            e.dashCooldown -= simDt;
            if (e.dashCooldown <= 0) {
              e.dashTelegraph = 0.75;
              e.dashCooldown = 4.2;
            }
          }
        }

        const nextPt = st.path[e.pathIdx + 1];
        if (!nextPt) {
          st.enemies.splice(i, 1);
          st.lives -= e.kind === 'boss' ? 2 : 1;
          st.combo = 0;
          addTrauma(juiceRef.current, e.kind === 'boss' ? 0.7 : 0.4);
          triggerScreenFlash(juiceRef.current, pal.crimson, 0.24);
          setLives(st.lives);
          setCombo(0);
          playHit(0.9);
          if (st.lives <= 0) {
            finishRun(false);
            return;
          }
          continue;
        }
        const moveScale = e.bossStunTimer > 0 ? 0.15 : dashMult;
        const dx = nextPt.x - e.x;
        const dy = nextPt.y - e.y;
        const dist = Math.hypot(dx, dy);
        const step = e.speed * e.slowFactor * moveScale * simDt;
        if (dist <= step) {
          e.x = nextPt.x;
          e.y = nextPt.y;
          e.pathIdx += 1;
        } else {
          e.x += (dx / dist) * step;
          e.y += (dy / dist) * step;
        }
      }

      // Towers target & fire
      const feverFireBoost = juiceRef.current.feverActive ? 1.32 : 1;
      for (const pad of st.pads) {
        const t = pad.tower;
        if (!t) continue;
        stepSquash(t.squash, dt, 240, 16);
        if (t.beamTimer > 0) t.beamTimer = Math.max(0, t.beamTimer - simDt);
        if (t.biteTimer > 0) t.biteTimer = Math.max(0, t.biteTimer - simDt);
        if (t.stunTimer > 0) {
          t.stunTimer = Math.max(0, t.stunTimer - simDt);
          continue;
        }

        // Penapis generates passive Bio-Energy sparkles during active waves!
        if (t.kind === 'penapis' && st.enemies.length > 0) {
          t.passiveTimer -= simDt;
          if (t.passiveTimer <= 0) {
            t.passiveTimer = Math.max(3.4, 5.2 - t.level * 0.6);
            const bonus = 2 + t.level;
            st.bioEnergy += bonus;
            setBioEnergy(st.bioEnergy);
            spawnPopup(juiceRef.current, pad.x, pad.y - 22, `+${bonus}⚡`, pal.gold, 0.9, 0.85);
            poolRef.current.burst(pad.x, pad.y, pal.gold, 4, 55, -20, 3, 0.36, 'star');
          }
        }

        if (t.cooldown > 0) {
          t.cooldown -= simDt * feverFireBoost;
          continue;
        }
        const spec = TOWER_SPECS[t.kind];
        const range = spec.range + (t.level - 1) * 18;
        let best: Pathogen | null = null;
        let bestProgress = -1;
        for (const e of st.enemies) {
          const d = Math.hypot(e.x - pad.x, e.y - pad.y);
          if (d <= range && e.pathIdx >= bestProgress) {
            bestProgress = e.pathIdx;
            best = e;
          }
        }
        if (best) {
          t.angle = Math.atan2(best.y - pad.y, best.x - pad.x);
          t.cooldown = Math.max(0.22, spec.fireRate / (1 + (t.level - 1) * 0.25));
          const dmg = spec.damage * (1 + (t.level - 1) * 0.45) * st.damageBoost * (juiceRef.current.feverActive ? 1.2 : 1);
          impulseSquash(t.squash, 1.18, 0.84);

          if (t.kind === 'antibodi') {
            // Instant crisp Y-laser hit (pierces Armored Capsule Bacteria 100%!)
            t.beamTimer = 0.16;
            t.targetX = best.x;
            t.targetY = best.y;
            best.hp -= dmg;
            best.hitFlash = 0.14;
            poolRef.current.burst(best.x, best.y, pal.cyan, 5, 85, 0, 3, 0.22, 'spark');
            playLaser(panFromX(best.x));
            if (best.hp <= 0) {
              const idx = st.enemies.indexOf(best);
              if (idx !== -1) {
                st.enemies.splice(idx, 1);
                registerKill(st, best, pal);
              }
            }
          } else {
            if (t.kind === 'fagosit') t.biteTimer = 0.18;
            st.projectiles.push({
              x: pad.x,
              y: pad.y,
              tx: best.x,
              ty: best.y,
              speed: 375,
              damage: dmg,
              slowFactor: spec.slowFactor,
              splashRadius: spec.splashRadius + (t.level - 1) * 10,
              colorKey: spec.colorKey,
              fromPenapis: t.kind === 'penapis',
              fromAntibodi: false,
              fromPeneutral: t.kind === 'peneutral',
            });
          }
        }
      }

      // Move projectiles & resolve hits
      for (let i = st.projectiles.length - 1; i >= 0; i -= 1) {
        const pr = st.projectiles[i];
        const dx = pr.tx - pr.x;
        const dy = pr.ty - pr.y;
        const d = Math.hypot(dx, dy);
        const step = pr.speed * simDt;
        if (d <= step + 8) {
          st.projectiles.splice(i, 1);
          const hitColor = towerColor(pal, pr.colorKey);
          poolRef.current.burst(pr.tx, pr.ty, hitColor, 6, 85, 0, 3, 0.26);
          if (pr.fromPeneutral) {
            st.slowRings.push({
              x: pr.tx,
              y: pr.ty,
              r: 6,
              maxR: pr.splashRadius + 8,
              life: 0.36,
              maxLife: 0.36,
              colorKey: 'violet',
            });
          } else if (pr.fromPenapis) {
            st.slowRings.push({
              x: pr.tx,
              y: pr.ty,
              r: 8,
              maxR: pr.splashRadius,
              life: 0.34,
              maxLife: 0.34,
              colorKey: 'gold',
            });
          }
          const radius = pr.splashRadius > 0 ? pr.splashRadius : 34;
          let penapisGained = 0;
          for (let ei = st.enemies.length - 1; ei >= 0; ei -= 1) {
            const e = st.enemies[ei];
            if (Math.hypot(e.x - pr.tx, e.y - pr.ty) <= radius) {
              // Armored capsule absorbs 40% of non-Antibodi hits!
              const effDmg = e.kind === 'armored' && !pr.fromAntibodi ? pr.damage * 0.6 : pr.damage;
              e.hp -= effDmg;
              e.hitFlash = 0.14;
              if (e.kind === 'armored' && !pr.fromAntibodi && (e.id + ei) % 3 === 0) {
                spawnPopup(juiceRef.current, e.x, e.y - 20, 'KAPSUL -40%', pal.amber, 0.72, 0.55);
              }
              if (pr.slowFactor < 1) {
                e.slowTimer = 2.2;
                e.slowFactor = Math.min(e.slowFactor, pr.slowFactor);
              }
              if (pr.fromPenapis) {
                penapisGained += 2;
              }
              if (e.hp <= 0) {
                st.enemies.splice(ei, 1);
                registerKill(st, e, pal);
              }
              if (pr.splashRadius === 0) break;
            }
          }
          if (penapisGained > 0) {
            st.bioEnergy += penapisGained;
            setBioEnergy(st.bioEnergy);
            spawnPopup(juiceRef.current, pr.tx, pr.ty - 14, `+${penapisGained}⚡`, pal.gold, 0.85, 0.72);
          }
        } else {
          pr.x += (dx / d) * step;
          pr.y += (dy / d) * step;
        }
      }
    },
    [diff.scoreMultiplier, diff.speed, finishRun, level.levelNumber, registerKill],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, pal);
      const atmo = getBiomeAtmosphere(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;

      if (!ambientRef.current) {
        ambientRef.current = createAmbientField(width, height, atmo.particleKind, atmo.particleColor, 26);
      }

      ctx.save();
      ctx.translate(juiceRef.current.shakeX, juiceRef.current.shakeY);

      // Organic bio-arena backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, pal.panel);
      grad.addColorStop(0.55, atmo.skyBottom);
      grad.addColorStop(1, biome.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(-14, -14, width + 28, height + 28);

      // Soft ambient plasma pools (layered radial glow)
      const bgOrb = ctx.createRadialGradient(width * 0.22, height * 0.2, 8, width * 0.22, height * 0.2, 230);
      bgOrb.addColorStop(0, pal.mintGlow);
      bgOrb.addColorStop(1, 'transparent');
      ctx.fillStyle = bgOrb;
      ctx.fillRect(0, 0, width, height);

      // Faint cellular background organelles (mitochondria / vacuoles)
      for (const org of st.organelles) {
        ctx.save();
        ctx.translate(org.x, org.y);
        ctx.rotate(org.rot + Math.sin(elapsed * 0.4 + org.phase) * 0.08);
        ctx.globalAlpha = isDark ? 0.14 : 0.12;
        ctx.fillStyle = biome.ground;
        ctx.beginPath();
        ctx.ellipse(0, 0, org.rx, org.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // Inner cristae squiggle
        ctx.beginPath();
        ctx.moveTo(-org.rx * 0.55, 0);
        ctx.quadraticCurveTo(-org.rx * 0.2, -org.ry * 0.5, 0, 0);
        ctx.quadraticCurveTo(org.rx * 0.2, org.ry * 0.5, org.rx * 0.55, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // Ambient floating plasma motes
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // Organic winding blood vessel via drawOrganicWavePath
      drawOrganicWavePath(ctx, st.path, 48, pal.crimson, pal.bgElevated, pal.crimson, elapsed);

      // Glowing endothelial highlight lining matching the exact smooth quadratic curve
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = pal.dangerLane;
      ctx.lineWidth = 26;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      if (st.path.length >= 2) {
        ctx.moveTo(st.path[0].x, st.path[0].y);
        if (st.path.length === 2) {
          ctx.lineTo(st.path[1].x, st.path[1].y);
        } else {
          for (let i = 1; i < st.path.length - 1; i += 1) {
            const midX = (st.path[i].x + st.path[i + 1].x) * 0.5;
            const midY = (st.path[i].y + st.path[i + 1].y) * 0.5;
            ctx.quadraticCurveTo(st.path[i].x, st.path[i].y, midX, midY);
          }
          const lastPt = st.path[st.path.length - 1];
          ctx.lineTo(lastPt.x, lastPt.y);
        }
      }
      ctx.stroke();
      ctx.restore();

      // Drifting translucent red blood cells inside vessel
      for (const bc of st.bloodCells) {
        const pt = samplePathAt(st.path, st.pathLengths, bc.distFrac * st.totalPathLen);
        const rx = pt.x + pt.nx * bc.offset;
        const ry = pt.y + pt.ny * bc.offset;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(bc.tilt + elapsed * 0.6);
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = pal.crimson;
        ctx.beginPath();
        ctx.ellipse(0, 0, bc.r * 1.25, bc.r * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.2;
        ctx.fillStyle = pal.panel;
        ctx.beginPath();
        ctx.ellipse(0, 0, bc.r * 0.55, bc.r * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // Slow / splash translucent rings
      for (const sr of st.slowRings) {
        const c = sr.colorKey === 'violet' ? pal.violet : sr.colorKey === 'gold' ? pal.gold : pal.emerald;
        ctx.save();
        ctx.globalAlpha = Math.max(0, (sr.life / sr.maxLife) * 0.55);
        ctx.strokeStyle = c;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(sr.x, sr.y, sr.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = c;
        ctx.globalAlpha = Math.max(0, (sr.life / sr.maxLife) * 0.14);
        ctx.fill();
        ctx.restore();
      }

      // Immune pulse shockwave
      if (st.pulseRing > 0) {
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 7;
        ctx.globalAlpha = Math.max(0.12, 1 - st.pulseRing / width);
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, st.pulseRing, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Build pads & sculpted animated bio-towers
      const hoverIdx = hoverPadRef.current;
      for (let i = 0; i < st.pads.length; i += 1) {
        const pad = st.pads[i];
        const isSel = st.selectedPadIdx === i;
        const isHover = hoverIdx === i;

        if (pad.tower) {
          const t = pad.tower;
          const spec = TOWER_SPECS[t.kind];
          const tColor = towerColor(pal, spec.colorKey);
          const range = spec.range + (t.level - 1) * 18;

          // Clear range preview ring when selected or hovered
          if (isSel || isHover) {
            ctx.save();
            ctx.strokeStyle = tColor;
            ctx.fillStyle = tColor;
            ctx.globalAlpha = 0.08;
            ctx.beginPath();
            ctx.arc(pad.x, pad.y, range, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 0.52;
            ctx.setLineDash([6, 5]);
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          // Antibodi crisp layered beam
          if (t.beamTimer > 0) {
            ctx.save();
            ctx.lineCap = 'round';
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 9;
            ctx.globalAlpha = 0.3;
            ctx.beginPath();
            ctx.moveTo(pad.x, pad.y);
            ctx.lineTo(t.targetX, t.targetY);
            ctx.stroke();
            ctx.lineWidth = 5;
            ctx.globalAlpha = 0.72;
            ctx.stroke();
            ctx.strokeStyle = hudLight;
            ctx.lineWidth = 2.2;
            ctx.globalAlpha = 1;
            ctx.stroke();
            ctx.restore();
          }

          // Level 1-3 visual aura rings
          if (t.level >= 2) {
            ctx.save();
            ctx.strokeStyle = pal.gold;
            ctx.globalAlpha = t.level === 3 ? 0.55 : 0.34;
            ctx.lineWidth = t.level === 3 ? 2.6 : 1.8;
            ctx.setLineDash([5, 5]);
            ctx.lineDashOffset = -elapsed * 20;
            ctx.beginPath();
            ctx.arc(pad.x, pad.y, 26 + Math.sin(elapsed * 4 + i) * 1.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            if (t.level === 3) {
              ctx.globalAlpha = 0.25;
              ctx.strokeStyle = tColor;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(pad.x, pad.y, 31, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.restore();
          }

          // Sculpted tower base + animated body with SquashSpring
          ctx.save();
          ctx.translate(pad.x, pad.y);
          ctx.scale(t.squash.scaleX, t.squash.scaleY);

          // Soft socket base
          drawGlowOrb(ctx, 0, 0, 22, pal.bgSurface, tColor, isSel ? 0.5 : 0.25);
          ctx.fillStyle = pal.bgSurface;
          ctx.beginPath();
          ctx.arc(0, 0, 21, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = isSel ? pal.gold : tColor;
          ctx.lineWidth = isSel ? 3.8 : 2.8;
          ctx.stroke();

          if (t.kind === 'fagosit') {
            // Organic pulsing amoeba with animated pseudopods + expressive eyes
            ctx.save();
            const wobble = Math.sin(elapsed * 5 + i) * 0.1;
            ctx.fillStyle = pal.emerald;
            ctx.beginPath();
            const lobes = 7;
            for (let k = 0; k <= 28; k += 1) {
              const a = (k / 28) * Math.PI * 2;
              const biteBoost = t.biteTimer > 0 && Math.cos(a - t.angle) > 0.5 ? 5 : 0;
              const rad = 12 + Math.sin(a * lobes + elapsed * 4.5 + i) * 2.6 + wobble * 4 + biteBoost;
              const px = Math.cos(a) * rad;
              const py = Math.sin(a) * rad;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 1.4;
            ctx.stroke();
            drawExpressiveEyes(
              ctx,
              0,
              -1,
              9,
              Math.cos(t.angle),
              Math.sin(t.angle),
              t.stunTimer > 0 ? 'hurt' : t.biteTimer > 0 ? 'excited' : 'focused',
              hudDark,
              hudLight,
            );
            ctx.restore();
          } else if (t.kind === 'antibodi') {
            // Sleek rotating Y-shaped immunoglobulin
            ctx.save();
            ctx.rotate(t.angle);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 7.5;
            ctx.beginPath();
            ctx.moveTo(-12, 0);
            ctx.lineTo(2, 0);
            ctx.moveTo(2, 0);
            ctx.lineTo(14, -10);
            ctx.moveTo(2, 0);
            ctx.lineTo(14, 10);
            ctx.stroke();
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 4.6;
            ctx.stroke();
            drawGlowOrb(ctx, 14, -10, 4.5, hudLight, pal.cyan, 0.9);
            drawGlowOrb(ctx, 14, 10, 4.5, hudLight, pal.cyan, 0.9);
            ctx.restore();
          } else if (t.kind === 'peneutral') {
            // Swirling pH bubble emitter
            ctx.fillStyle = pal.violet;
            ctx.globalAlpha = 0.25;
            ctx.beginPath();
            ctx.arc(0, 0, 14 + Math.sin(elapsed * 6) * 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            for (let b = 0; b < 4; b += 1) {
              const ba = elapsed * 2.4 + b * (Math.PI / 2);
              const bx = Math.cos(ba) * 9;
              const by = Math.sin(ba) * 9;
              drawGlowOrb(ctx, bx, by, 5.2, hudLight, pal.violet, 0.92);
            }
            ctx.fillStyle = pal.violet;
            ctx.beginPath();
            ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = hudLight;
            ctx.font = 'bold 7px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('pH', 0, 0.5);
          } else {
            // Penapis: golden spiral vortex
            ctx.save();
            ctx.rotate(elapsed * 2.8);
            ctx.strokeStyle = pal.gold;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            for (let s = 0; s < 3; s += 1) {
              ctx.rotate((Math.PI * 2) / 3);
              ctx.beginPath();
              ctx.arc(5, 0, 9, 0.2, Math.PI * 1.15);
              ctx.stroke();
            }
            drawGlowOrb(ctx, 0, 0, 7, hudLight, pal.gold, 0.95);
            ctx.restore();
          }

          // Stun indicator if hit by boss toxin pulse
          if (t.stunTimer > 0) {
            ctx.strokeStyle = pal.crimson;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, 23, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Level stars / pips
          for (let lv = 0; lv < t.level; lv += 1) {
            const sx = -((t.level - 1) * 9) / 2 + lv * 9;
            drawStarShape(ctx, sx, 21, 5.2, 2.3, 5, pal.gold, hudDark, 0);
          }
          ctx.restore();
        } else {
          if (isHover) {
            const spec = TOWER_SPECS[selectedTower];
            const c = towerColor(pal, spec.colorKey);
            ctx.save();
            ctx.fillStyle = c;
            ctx.globalAlpha = 0.08;
            ctx.beginPath();
            ctx.arc(pad.x, pad.y, spec.range, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = c;
            ctx.globalAlpha = 0.45;
            ctx.setLineDash([5, 5]);
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }
          ctx.fillStyle = pal.bgSurface;
          ctx.globalAlpha = isHover ? 0.96 : 0.8;
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = isSel || isHover ? pal.accentPrimary : pal.inkMuted;
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = isHover ? 2.5 : 2;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = isHover ? pal.accentPrimary : pal.inkMuted;
          ctx.font = 'bold 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('+', pad.x, pad.y + 1);
        }
      }

      // Pulsing Bio-Heart base at path exit
      const exitPt = st.path[st.path.length - 1];
      if (exitPt) {
        const hx = Math.min(width - 24, exitPt.x - 18);
        const hy = exitPt.y;
        const beat = 16 + Math.sin(elapsed * 5.2) * 2.2;
        drawGlowOrb(ctx, hx, hy, beat + 10, pal.crimson, pal.crimson, 0.35);
        ctx.fillStyle = pal.crimson;
        ctx.beginPath();
        ctx.arc(hx, hy, beat, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        drawExpressiveEyes(
          ctx,
          hx,
          hy - 2,
          11,
          -0.6,
          0,
          st.lives <= 2 || st.bossActiveTelegraph > 0 ? 'hurt' : 'happy',
          hudDark,
          hudLight,
        );
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 7px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('TERAS', hx, hy + 18);
      }

      // Enemies (Pathogens) with distinct silhouettes
      for (const e of st.enemies) {
        const r =
          e.kind === 'boss'
            ? 21
            : e.kind === 'armored'
              ? 14
              : e.kind === 'mitosis'
                ? 13
                : e.kind === 'bacteria'
                  ? 12
                  : e.kind === 'spore'
                    ? 8
                    : 10.5;
        const baseColor =
          e.hitFlash > 0
            ? hudLight
            : e.slowTimer > 0
              ? pal.violet
              : e.kind === 'boss'
                ? pal.crimson
                : e.kind === 'armored'
                  ? pal.brick
                  : e.kind === 'mitosis'
                    ? pal.violet
                    : e.kind === 'surge'
                      ? pal.amber
                      : e.kind === 'virus'
                        ? pal.amber
                        : e.kind === 'spore'
                          ? pal.cyan
                          : pal.danger;

        // Surge dash telegraph glow
        if (e.kind === 'surge' && (e.dashTelegraph > 0 || e.dashTimer > 0)) {
          drawGlowOrb(ctx, e.x, e.y, r + 9, pal.gold, pal.amber, e.dashTimer > 0 ? 0.65 : 0.45);
        }

        // Boss pulse telegraph ring around boss
        if (e.kind === 'boss' && e.pulseTelegraphing) {
          const prog = Math.min(1, e.pulseCharge / 2.6);
          ctx.save();
          ctx.strokeStyle = pal.crimson;
          ctx.lineWidth = 3.5;
          ctx.globalAlpha = 0.45 + Math.sin(elapsed * 22) * 0.25;
          ctx.beginPath();
          ctx.arc(e.x, e.y, r + 14 + prog * 130, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(e.x, e.y);

        if (e.kind === 'boss' || e.kind === 'virus') {
          // Spiky viral crown
          const spikes = e.kind === 'boss' ? 10 : 8;
          ctx.strokeStyle = baseColor;
          ctx.lineWidth = e.kind === 'boss' ? 4 : 2.5;
          for (let s = 0; s < spikes; s += 1) {
            const a = (s / spikes) * Math.PI * 2 + elapsed * (e.kind === 'boss' ? 1.2 : 2.2);
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * (r - 2), Math.sin(a) * (r - 2));
            ctx.lineTo(Math.cos(a) * (r + 5.5), Math.sin(a) * (r + 5.5));
            ctx.stroke();
          }
        }

        // Main pathogen body
        ctx.fillStyle = baseColor;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hudDark;
        ctx.lineWidth = e.kind === 'boss' ? 2.5 : 1.8;
        ctx.stroke();

        // Armored capsule shell with crack visual
        if (e.kind === 'armored') {
          ctx.strokeStyle = pal.gold;
          ctx.lineWidth = 3.4;
          ctx.beginPath();
          ctx.arc(0, 0, r + 2, 0, Math.PI * 2);
          ctx.stroke();
          if (e.hp / e.maxHp < 0.65) {
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-6, -10);
            ctx.lineTo(0, -1);
            ctx.lineTo(-4, 7);
            ctx.lineTo(6, 11);
            ctx.stroke();
          }
        }

        // Mitosis dividing nucleus visual
        if (e.kind === 'mitosis') {
          ctx.fillStyle = hudLight;
          ctx.globalAlpha = 0.72;
          const sep = 3.5 + Math.sin(elapsed * 8 + e.phase) * 1.4;
          ctx.beginPath();
          ctx.arc(-sep, 0, 3.6, 0, Math.PI * 2);
          ctx.arc(sep, 0, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        if (e.kind === 'boss') {
          drawExpressiveEyes(
            ctx,
            0,
            -2,
            13,
            0,
            0,
            e.bossStunTimer > 0 ? 'hurt' : e.pulseTelegraphing ? 'excited' : 'focused',
            hudDark,
            hudLight,
          );
        }

        // HP bar
        const bw = r * 2.3;
        ctx.fillStyle = hudDark;
        ctx.fillRect(-bw * 0.5, -r - 9, bw, 4.5);
        ctx.fillStyle = e.kind === 'armored' ? pal.gold : e.kind === 'boss' ? pal.crimson : pal.emerald;
        ctx.fillRect(-bw * 0.5, -r - 9, Math.max(0, bw * (e.hp / e.maxHp)), 4.5);
        ctx.restore();
      }

      // Projectiles with crisp trailing core
      for (const pr of st.projectiles) {
        const pc = towerColor(pal, pr.colorKey);
        drawGlowOrb(ctx, pr.x, pr.y, pr.fromPenapis ? 8 : 6, hudLight, pc, 0.92);
      }

      // Particles & shockwave rings
      poolRef.current.draw(ctx);

      // Floating popups
      drawPopups(ctx, juiceRef.current);

      // Boss Toxin Pulse danger telegraph bar
      if (st.bossActiveTelegraph > 0) {
        drawDangerTelegraph(
          ctx,
          width * 0.5 - 165,
          48,
          330,
          24,
          st.bossActiveTelegraph,
          pal.crimson,
          'AMARAN: PULSE TOKSIN! (DENYUT IMUN / KUIZ)',
        );
      }

      // Top HUD capsule inside canvas
      drawCapsulePill(ctx, 14, 10, 326, 30, pal.space, pal.accentPrimary, 1.8);
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        `Gelombang ${st.wave}/${st.totalWaves}  |  Baki Patogen: ${st.toSpawn + st.enemies.length}`,
        28,
        25,
      );

      // Fever banner
      if (juiceRef.current.fever > 0.02 || juiceRef.current.feverActive) {
        drawFeverBanner(
          ctx,
          width,
          12,
          juiceRef.current.feverActive ? juiceRef.current.feverTimer / 7.5 : juiceRef.current.fever,
          juiceRef.current.feverActive,
          pal,
          elapsed,
        );
      }

      if (st.bannerTimer > 0 && st.bannerText) {
        ctx.globalAlpha = Math.min(1, st.bannerTimer);
        drawCapsulePill(ctx, width * 0.5 - 216, height - 34, 432, 24, pal.space, pal.accentPrimary, 1.5);
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.bannerText, width * 0.5, height - 22);
        ctx.globalAlpha = 1;
      }

      drawScreenVignette(ctx, width, height, juiceRef.current, st.lives <= 1 ? 0.55 : st.bossActiveTelegraph * 0.45);
      ctx.restore();
    },
    [level.biomeKey, selectedTower],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || overlayOpen || Boolean(activeGate) || Boolean(result),
    onUpdate: handleUpdate,
    onDraw: handleDraw,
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
        <div className="inline-flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--success-soft)',
              color: 'var(--success)',
            }}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{bioEnergy} Bio</span>
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span>
              G{waveNum}/{totalWaves}
            </span>
            {damageBoostPct > 0 ? <span>+{damageBoostPct}%</span> : null}
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center gap-1.5">
          {TOWER_ORDER.map((kind) => {
            const spec = TOWER_SPECS[kind];
            const active = selectedTower === kind;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  unlockAudio();
                  setSelectedTower(kind);
                }}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                }}
              >
                <Shield className="h-3 w-3" aria-hidden="true" />
                <span>
                  {spec.name} ({spec.cost})
                </span>
              </button>
            );
          })}

          {selectedPadInfo ? (
            <>
              {selectedPadInfo.upgradeCost !== null ? (
                <button
                  type="button"
                  onClick={upgradeSelectedTower}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95"
                  style={{
                    backgroundColor: 'var(--accent-gold-soft)',
                    color: 'var(--accent-gold)',
                    border: '1px solid var(--accent-gold)',
                  }}
                >
                  <ArrowUpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Naik Lv {selectedPadInfo.level + 1} ({selectedPadInfo.upgradeCost})
                  </span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={sellSelectedTower}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: 'var(--danger-soft)',
                  color: 'var(--danger)',
                  border: '1px solid var(--danger)',
                }}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jual (+{selectedPadInfo.sellValue})</span>
              </button>
            </>
          ) : null}

          <button
            type="button"
            disabled={!canEarlyCall}
            onClick={callWaveEarly}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95 disabled:opacity-40"
            style={{
              backgroundColor: canEarlyCall ? 'var(--bg-surface)' : 'var(--bg-elevated)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--accent-primary)',
            }}
          >
            <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Panggil Awal (+25⚡)</span>
          </button>

          <button
            type="button"
            disabled={pulseCd > 0}
            onClick={triggerImmunePulse}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95 disabled:opacity-45"
            style={{
              backgroundColor: pulseCd === 0 ? 'var(--theme-f2)' : 'var(--bg-surface)',
              color: pulseCd === 0 ? 'var(--ink-on-accent)' : 'var(--ink-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pulseCd === 0 ? 'Denyut Imun' : `Imun (${pulseCd}s)`}</span>
          </button>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={handleCanvasPointer}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
          const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
          const idx = stateRef.current.pads.findIndex((p) => Math.hypot(p.x - mx, p.y - my) <= 28);
          hoverPadRef.current = idx === -1 ? null : idx;
        }}
        onPointerLeave={() => {
          hoverPadRef.current = null;
        }}
        className="block h-auto w-full cursor-pointer touch-none select-none"
        aria-label={`Kanvas ${game.title}`}
      />
    </GameShell>
  );
}

export default ImunKubuGame;
