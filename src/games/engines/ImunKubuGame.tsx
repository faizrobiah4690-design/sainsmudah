import { useCallback, useEffect, useRef, useState } from 'react';
import { Shield, Sparkles, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  useGameCanvas,
} from '../core/useGameCanvas';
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
    range: 108,
    damage: 18,
    fireRate: 0.42,
    slowFactor: 1,
    splashRadius: 0,
    colorKey: 'emerald',
  },
  antibodi: {
    id: 'antibodi',
    name: 'Antibodi',
    cost: 75,
    range: 165,
    damage: 34,
    fireRate: 0.78,
    slowFactor: 1,
    splashRadius: 0,
    colorKey: 'cyan',
  },
  peneutral: {
    id: 'peneutral',
    name: 'Peneutral',
    cost: 65,
    range: 130,
    damage: 11,
    fireRate: 0.72,
    slowFactor: 0.52,
    splashRadius: 0,
    colorKey: 'violet',
  },
  penapis: {
    id: 'penapis',
    name: 'Penapis',
    cost: 90,
    range: 120,
    damage: 20,
    fireRate: 1.05,
    slowFactor: 0.85,
    splashRadius: 68,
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
  cooldown: number;
  angle: number;
  beamTimer: number;
  targetX: number;
  targetY: number;
}

interface Pathogen {
  id: number;
  kind: 'bacteria' | 'virus' | 'toxin' | 'boss';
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
}

interface DefenseState {
  path: Point[];
  pads: BuildPad[];
  enemies: Pathogen[];
  projectiles: Projectile[];
  wave: number;
  totalWaves: number;
  toSpawn: number;
  spawnTimer: number;
  nextEnemyId: number;
  bioEnergy: number;
  damageBoost: number;
  pulseCooldown: number;
  pulseRing: number;
  selectedPadIdx: number | null;
  score: number;
  lives: number;
  combo: number;
  correctAnswers: number;
  totalQuestions: number;
  bannerText: string;
  bannerTimer: number;
  pausedByGate: boolean;
  ended: boolean;
  betweenWaveTimer: number;
  gatePendingForWave: boolean;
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

function createInitialState(
  levelNumber: number,
  lives: number,
  diffId: 'mudah' | 'sederhana' | 'sukar',
): DefenseState {
  const { path, pads } = buildLevelMap(levelNumber);
  const startEnergy = diffId === 'mudah' ? 190 : diffId === 'sederhana' ? 155 : 135;
  return {
    path,
    pads,
    enemies: [],
    projectiles: [],
    wave: 1,
    totalWaves: 3,
    toSpawn: 6 + Math.floor(levelNumber * 0.6),
    spawnTimer: 4.5,
    nextEnemyId: 1,
    bioEnergy: startEnergy,
    damageBoost: 1,
    pulseCooldown: 0,
    pulseRing: 0,
    selectedPadIdx: null,
    score: 0,
    lives,
    combo: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    bannerText: 'Klik tapak bulat untuk bina menara Imun!',
    bannerTimer: 3.4,
    pausedByGate: false,
    ended: false,
    betweenWaveTimer: 0,
    gatePendingForWave: false,
  };
}

export function ImunKubuGame(props: GameEngineProps) {
  const { game, level, difficulty, dlpMode, onComplete, onExit, onNextLevel, onSelectLevel, levelProgress, onChangeDifficulty } =
    props;
  const diff = DIFFICULTY_CONFIGS[difficulty];
  const poolRef = useRef<ParticlePool>(new ParticlePool(48));
  const questionsRef = useRef<ScienceGateQuestion[]>([]);
  const gateCursorRef = useRef(0);
  const completedRef = useRef(false);
  const hoverPadRef = useRef<number | null>(null);

  const stateRef = useRef<DefenseState>(
    createInitialState(level.levelNumber, diff.lives, difficulty),
  );

  const [selectedTower, setSelectedTower] = useState<TowerKind>('fagosit');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diff.lives);
  const [combo, setCombo] = useState(0);
  const [bioEnergy, setBioEnergy] = useState(stateRef.current.bioEnergy);
  const [waveNum, setWaveNum] = useState(1);
  const [pulseCd, setPulseCd] = useState(0);
  const [damageBoostPct, setDamageBoostPct] = useState(0);
  const [paused, setPaused] = useState(false);
  const [relaxMode, setRelaxMode] = useState(false);
  const relaxModeRef = useRef(false);
  relaxModeRef.current = relaxMode;
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);

  const resetRun = useCallback(() => {
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    const st = createInitialState(level.levelNumber, diff.lives, difficulty);
    stateRef.current = st;
    setScore(0);
    setLives(diff.lives);
    setCombo(0);
    setBioEnergy(st.bioEnergy);
    setWaveNum(1);
    setPulseCd(0);
    setDamageBoostPct(0);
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
      st.ended = true;
      let stars = 0;
      if (won) {
        stars = 1;
        if (st.score >= level.targetScore || st.lives >= Math.max(2, diff.lives - 1)) stars = 2;
        if (st.score >= level.targetScore && st.lives >= diff.lives) stars = 3;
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

  const triggerImmunePulse = useCallback(() => {
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || st.pulseCooldown > 0) return;
    const pal = readGamePalette();
    st.pulseCooldown = 12;
    st.pulseRing = 18;
    setPulseCd(12);
    let killed = 0;
    for (let i = st.enemies.length - 1; i >= 0; i -= 1) {
      const e = st.enemies[i];
      e.hp -= 32 * st.damageBoost;
      e.slowTimer = 3.0;
      e.slowFactor = 0.5;
      poolRef.current.burst(e.x, e.y, pal.cyan, 4, 90, 0, 3, 0.3);
      if (e.hp <= 0) {
        killed += 1;
        st.bioEnergy += e.reward;
        st.score += Math.round(e.reward * 2 * diff.scoreMultiplier);
        st.enemies.splice(i, 1);
      }
    }
    setBioEnergy(st.bioEnergy);
    setScore(st.score);
    st.bannerText = killed > 0 ? `Denyut Imun! ${killed} patogen musnah!` : 'Denyut Imun memperlahankan patogen!';
    st.bannerTimer = 2.4;
    playCorrect();
  }, [diff.scoreMultiplier]);

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const st = stateRef.current;
      st.totalQuestions += 1;
      st.pausedByGate = false;
      setActiveGate(null);
      if (correct) {
        st.correctAnswers += 1;
        st.bioEnergy += 50;
        st.damageBoost += 0.25;
        st.combo += 1;
        const pts = Math.round(150 * diff.scoreMultiplier);
        st.score += pts;
        setBioEnergy(st.bioEnergy);
        setDamageBoostPct(Math.round((st.damageBoost - 1) * 100));
        setCombo(st.combo);
        setScore(st.score);
        st.bannerText = `Evolusi Sains! +50 Bio-Tenaga & +25% Kuasa!`;
        st.bannerTimer = 3.0;
        playCorrect();
      } else {
        st.combo = 0;
        setCombo(0);
        st.bannerText = `Gelombang ${st.wave} bermula!`;
        st.bannerTimer = 2.4;
        playWrong();
      }
    },
    [diff.scoreMultiplier],
  );

  const handleCanvasPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    if (st.ended || st.pausedByGate || paused) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
    const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
    const pal = readGamePalette();

    const padIdx = st.pads.findIndex((p) => Math.hypot(p.x - mx, p.y - my) <= 26);
    if (padIdx === -1) {
      st.selectedPadIdx = null;
      return;
    }

    const pad = st.pads[padIdx];
    st.selectedPadIdx = padIdx;

    if (!pad.tower) {
      const spec = TOWER_SPECS[selectedTower];
      if (st.bioEnergy >= spec.cost) {
        st.bioEnergy -= spec.cost;
        setBioEnergy(st.bioEnergy);
        pad.tower = {
          kind: selectedTower,
          level: 1,
          cooldown: 0,
          angle: 0,
          beamTimer: 0,
          targetX: pad.x,
          targetY: pad.y,
        };
        poolRef.current.burst(pad.x, pad.y, pal.emerald, 8, 100, 0, 4, 0.35);
        st.bannerText = `${spec.name} dibina! Klik lagi untuk naik taraf.`;
        st.bannerTimer = 2.0;
        playCoin();
      } else {
        st.bannerText = `Bio-Tenaga tidak cukup! Perlukan ${spec.cost}.`;
        st.bannerTimer = 2.0;
        playWrong();
      }
    } else if (pad.tower.level < 3) {
      const upgCost = pad.tower.level * 55;
      if (st.bioEnergy >= upgCost) {
        st.bioEnergy -= upgCost;
        pad.tower.level += 1;
        setBioEnergy(st.bioEnergy);
        poolRef.current.burst(pad.x, pad.y, pal.gold, 10, 120, 0, 4, 0.42);
        st.bannerText = `${TOWER_SPECS[pad.tower.kind].name} naik ke Lv ${pad.tower.level}!`;
        st.bannerTimer = 2.2;
        playCorrect();
      } else {
        st.bannerText = `Naik taraf Lv ${pad.tower.level + 1} perlukan ${upgCost} Bio-Tenaga.`;
        st.bannerTimer = 2.0;
        playWrong();
      }
    } else {
      st.bannerText = `${TOWER_SPECS[pad.tower.kind].name} sudah tahap maksimum (Lv 3)!`;
      st.bannerTimer = 1.8;
    }
  };

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      poolRef.current.update(dt);

      if (st.ended || st.pausedByGate) return;

      const simDt = dt * (relaxModeRef.current ? 0.75 : 1);

      if (st.bannerTimer > 0) st.bannerTimer = Math.max(0, st.bannerTimer - dt);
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

      // Spawn pathogens
      if (st.toSpawn > 0) {
        st.spawnTimer -= simDt;
        if (st.spawnTimer <= 0) {
          st.spawnTimer = Math.max(0.65, 1.35 / diff.speed);
          const isBoss = st.wave === st.totalWaves && st.toSpawn === 1;
          const roll = (st.nextEnemyId * 37 + level.levelNumber) % 10;
          const kind: Pathogen['kind'] = isBoss
            ? 'boss'
            : roll < 4
              ? 'bacteria'
              : roll < 8
                ? 'virus'
                : 'toxin';
          const baseHp =
            kind === 'boss'
              ? 180 + level.levelNumber * 28
              : kind === 'bacteria'
                ? 42 + level.levelNumber * 8 + st.wave * 10
                : kind === 'virus'
                  ? 32 + level.levelNumber * 7 + st.wave * 8
                  : 26 + level.levelNumber * 5 + st.wave * 6;
          const baseSpeed =
            kind === 'boss'
              ? 36
              : kind === 'toxin'
                ? 84
                : kind === 'virus'
                  ? 66
                  : 52;
          st.enemies.push({
            id: st.nextEnemyId++,
            kind,
            pathIdx: 0,
            x: st.path[0].x,
            y: st.path[0].y,
            hp: Math.round(baseHp * (0.85 + 0.25 * diff.speed)),
            maxHp: Math.round(baseHp * (0.85 + 0.25 * diff.speed)),
            speed: baseSpeed * diff.speed,
            slowTimer: 0,
            slowFactor: 1,
            reward: kind === 'boss' ? 95 : kind === 'bacteria' ? 20 : 18,
            phase: elapsed,
          });
          st.toSpawn -= 1;
        }
      } else if (st.enemies.length === 0) {
        // Wave cleared!
        if (st.wave >= st.totalWaves) {
          st.score += Math.round(250 * diff.scoreMultiplier);
          setScore(st.score);
          finishRun(true);
          return;
        }
        st.wave += 1;
        setWaveNum(st.wave);
        st.toSpawn = 6 + st.wave * 2 + Math.floor(level.levelNumber * 0.6);
        st.spawnTimer = 1.4;
        st.bioEnergy += 35;
        setBioEnergy(st.bioEnergy);
        const qPool = questionsRef.current;
        if (qPool.length > 0) {
          const q = qPool[gateCursorRef.current % qPool.length];
          gateCursorRef.current += 1;
          st.pausedByGate = true;
          setActiveGate(q);
          return;
        }
      }

      // Move enemies along winding path
      for (let i = st.enemies.length - 1; i >= 0; i -= 1) {
        const e = st.enemies[i];
        if (e.slowTimer > 0) {
          e.slowTimer = Math.max(0, e.slowTimer - simDt);
          if (e.slowTimer === 0) e.slowFactor = 1;
        }
        const nextPt = st.path[e.pathIdx + 1];
        if (!nextPt) {
          st.enemies.splice(i, 1);
          st.lives -= e.kind === 'boss' ? 2 : 1;
          st.combo = 0;
          setLives(st.lives);
          setCombo(0);
          playHit();
          if (st.lives <= 0) {
            finishRun(false);
            return;
          }
          continue;
        }
        const dx = nextPt.x - e.x;
        const dy = nextPt.y - e.y;
        const dist = Math.hypot(dx, dy);
        const step = e.speed * e.slowFactor * simDt;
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
      for (const pad of st.pads) {
        const t = pad.tower;
        if (!t) continue;
        if (t.beamTimer > 0) t.beamTimer = Math.max(0, t.beamTimer - simDt);
        if (t.cooldown > 0) {
          t.cooldown -= simDt;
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
          const dmg = spec.damage * (1 + (t.level - 1) * 0.45) * st.damageBoost;

          if (t.kind === 'antibodi') {
            // Instant crisp Y-laser hit
            t.beamTimer = 0.14;
            t.targetX = best.x;
            t.targetY = best.y;
            best.hp -= dmg;
            poolRef.current.burst(best.x, best.y, pal.cyan, 4, 80, 0, 3, 0.22);
            playLaser();
            if (best.hp <= 0) {
              const idx = st.enemies.indexOf(best);
              if (idx !== -1) {
                st.enemies.splice(idx, 1);
                st.bioEnergy += best.reward;
                st.combo += 1;
                st.score += Math.round(best.reward * 2 * diff.scoreMultiplier);
                setBioEnergy(st.bioEnergy);
                setCombo(st.combo);
                setScore(st.score);
              }
            }
          } else {
            st.projectiles.push({
              x: pad.x,
              y: pad.y,
              tx: best.x,
              ty: best.y,
              speed: 360,
              damage: dmg,
              slowFactor: spec.slowFactor,
              splashRadius: spec.splashRadius + (t.level - 1) * 10,
              colorKey: spec.colorKey,
              fromPenapis: t.kind === 'penapis',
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
          const hitColor =
            pr.colorKey === 'emerald'
              ? pal.emerald
              : pr.colorKey === 'cyan'
                ? pal.cyan
                : pr.colorKey === 'violet'
                  ? pal.violet
                  : pal.gold;
          poolRef.current.burst(pr.tx, pr.ty, hitColor, 5, 85, 0, 3, 0.26);
          const radius = pr.splashRadius > 0 ? pr.splashRadius : 34;
          for (let ei = st.enemies.length - 1; ei >= 0; ei -= 1) {
            const e = st.enemies[ei];
            if (Math.hypot(e.x - pr.tx, e.y - pr.ty) <= radius) {
              e.hp -= pr.damage;
              if (pr.slowFactor < 1) {
                e.slowTimer = 2.0;
                e.slowFactor = Math.min(e.slowFactor, pr.slowFactor);
              }
              if (pr.fromPenapis) {
                st.bioEnergy += 2;
              }
              if (e.hp <= 0) {
                st.enemies.splice(ei, 1);
                st.bioEnergy += e.reward;
                st.combo += 1;
                st.score += Math.round(e.reward * 2 * diff.scoreMultiplier);
                setBioEnergy(st.bioEnergy);
                setCombo(st.combo);
                setScore(st.score);
              }
              if (pr.splashRadius === 0) break;
            }
          }
          if (pr.fromPenapis) setBioEnergy(st.bioEnergy);
        } else {
          pr.x += (dx / d) * step;
          pr.y += (dy / d) * step;
        }
      }
    },
    [diff.scoreMultiplier, diff.speed, finishRun, level.levelNumber],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;

      // Arena backdrop
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, pal.panel);
      grad.addColorStop(1, biome.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle bio cell grid
      ctx.strokeStyle = biome.ground;
      ctx.globalAlpha = 0.08;
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Winding blood vessel / bio path (double stroke)
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = pal.crimson;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 46;
      ctx.beginPath();
      st.path.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.bgElevated;
      ctx.lineWidth = 34;
      ctx.stroke();
      ctx.setLineDash([8, 12]);
      ctx.lineDashOffset = -elapsed * 26;
      ctx.strokeStyle = pal.crimson;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Pulse wave ring
      if (st.pulseRing > 0) {
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 6;
        ctx.globalAlpha = Math.max(0.15, 1 - st.pulseRing / width);
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, st.pulseRing, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Build pads & placed towers
      const hoverIdx = hoverPadRef.current;
      for (let i = 0; i < st.pads.length; i += 1) {
        const pad = st.pads[i];
        const isSel = st.selectedPadIdx === i;
        const isHover = hoverIdx === i;

        if (pad.tower) {
          const spec = TOWER_SPECS[pad.tower.kind];
          const tColor =
            spec.colorKey === 'emerald'
              ? pal.emerald
              : spec.colorKey === 'cyan'
                ? pal.cyan
                : spec.colorKey === 'violet'
                  ? pal.violet
                  : pal.gold;
          // Range ring if selected or hovered
          if (isSel || isHover) {
            ctx.strokeStyle = tColor;
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(pad.x, pad.y, spec.range + (pad.tower.level - 1) * 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
          // Laser beam for Antibodi
          if (pad.tower.beamTimer > 0) {
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 5;
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.moveTo(pad.x, pad.y);
            ctx.lineTo(pad.tower.targetX, pad.tower.targetY);
            ctx.stroke();
            ctx.globalAlpha = 1;
            ctx.strokeStyle = hudLight;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
          // Tower base
          ctx.fillStyle = pal.bgSurface;
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 21, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = tColor;
          ctx.lineWidth = 3.5;
          ctx.stroke();
          // Turret glyph
          ctx.fillStyle = tColor;
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 11, 0, Math.PI * 2);
          ctx.fill();
          // Level pips
          for (let lv = 0; lv < pad.tower.level; lv += 1) {
            ctx.fillStyle = pal.gold;
            ctx.beginPath();
            ctx.arc(pad.x - 8 + lv * 8, pad.y + 18, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          if (isHover) {
            const spec = TOWER_SPECS[selectedTower];
            ctx.strokeStyle = pal.accentPrimary;
            ctx.globalAlpha = 0.32;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(pad.x, pad.y, spec.range, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
          ctx.fillStyle = pal.bgSurface;
          ctx.globalAlpha = isHover ? 0.96 : 0.78;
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
        const hx = Math.min(width - 20, exitPt.x - 16);
        const hy = exitPt.y;
        const pulse = 18 + Math.sin(elapsed * 5) * 2.5;
        ctx.fillStyle = pal.crimson;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(hx, hy, pulse + 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = pal.crimson;
        ctx.beginPath();
        ctx.arc(hx, hy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TERAS', hx, hy + 0.5);
      }

      // Enemies (Pathogens)
      for (const e of st.enemies) {
        const r = e.kind === 'boss' ? 19 : e.kind === 'bacteria' ? 12 : 10;
        ctx.fillStyle =
          e.slowTimer > 0
            ? pal.violet
            : e.kind === 'boss'
              ? pal.crimson
              : e.kind === 'virus'
                ? pal.amber
                : pal.danger;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = hudDark;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        // HP bar
        const bw = r * 2.2;
        ctx.fillStyle = hudDark;
        ctx.fillRect(e.x - bw * 0.5, e.y - r - 8, bw, 4);
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(e.x - bw * 0.5, e.y - r - 8, Math.max(0, bw * (e.hp / e.maxHp)), 4);
      }

      // Projectiles
      for (const pr of st.projectiles) {
        ctx.fillStyle =
          pr.colorKey === 'emerald'
            ? pal.emerald
            : pr.colorKey === 'cyan'
              ? pal.cyan
              : pr.colorKey === 'violet'
                ? pal.violet
                : pal.gold;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.fromPenapis ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Particles
      poolRef.current.draw(ctx);

      // Top HUD pill inside canvas (translucent dark backing for both themes)
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.roundRect(14, 10, 310, 30, 12);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.accentPrimary;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        `Gelombang ${st.wave}/${st.totalWaves}  |  Baki Patogen: ${st.toSpawn + st.enemies.length}`,
        26,
        25,
      );

      if (st.bannerTimer > 0 && st.bannerText) {
        ctx.globalAlpha = Math.min(1, st.bannerTimer);
        ctx.fillStyle = pal.space;
        ctx.beginPath();
        ctx.roundRect(width * 0.5 - 196, height - 34, 392, 24, 10);
        ctx.fill();
        ctx.strokeStyle = pal.accentPrimary;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.bannerText, width * 0.5, height - 22);
        ctx.globalAlpha = 1;
      }
    },
    [level.biomeKey, selectedTower],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || Boolean(activeGate) || Boolean(result),
    onUpdate: handleUpdate,
    onDraw: handleDraw,
    onAutoPause: () => setPaused(true),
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
            <span>G{waveNum}/3</span>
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
                onClick={() => setSelectedTower(kind)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer"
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
          <button
            type="button"
            onClick={() => {
              stateRef.current.spawnTimer = 0;
              stateRef.current.bannerText = 'Gelombang bermula!';
              stateRef.current.bannerTimer = 1.6;
            }}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--accent-primary)',
            }}
          >
            <span>Mula Segera</span>
          </button>
          <button
            type="button"
            disabled={pulseCd > 0}
            onClick={triggerImmunePulse}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer disabled:opacity-45"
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
