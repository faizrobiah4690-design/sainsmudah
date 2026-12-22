import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Flame,
  Shield,
  Sparkles,
} from 'lucide-react';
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
  playJump,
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

export const GROUND_Y = 408;
const GROUND_H = GAME_HEIGHT - GROUND_Y;
export const PLAYER_W = 28;
export const PLAYER_H = 36;
const BLOCK_SIZE = 34;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface BlockTile extends Rect {
  kind: 'brick' | 'question' | 'used';
  bumpOffset: number;
  gateIndex: number;
}

interface MovingPlatform extends Rect {
  baseX: number;
  baseY: number;
  rangeX: number;
  rangeY: number;
  speed: number;
  phase: number;
  dx: number;
  dy: number;
}

interface SpringPad extends Rect {
  compress: number;
}

interface PipeObstacle extends Rect {
  lipH: number;
}

interface CoinItem {
  x: number;
  y: number;
  r: number;
  symbol: string;
  collected: boolean;
  phase: number;
}

interface EnemyUnit extends Rect {
  kind: 'pepijat-asid' | 'kumbang-virus' | 'boss';
  vx: number;
  minX: number;
  maxX: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  squashTimer: number;
  hurtTimer: number;
}

interface Fireball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  colorKey: 'gold' | 'emerald' | 'crimson' | 'cyan';
  life: number;
}

interface HillProp {
  x: number;
  w: number;
  h: number;
  layer: 0 | 1;
}

interface SkyProp {
  x: number;
  y: number;
  size: number;
}

interface WorldState {
  worldWidth: number;
  gravity: number;
  groundSegs: Rect[];
  blocks: BlockTile[];
  platforms: MovingPlatform[];
  springs: SpringPad[];
  pipes: PipeObstacle[];
  coins: CoinItem[];
  enemies: EnemyUnit[];
  fireballs: Fireball[];
  texts: FloatingText[];
  hills: HillProp[];
  skyProps: SkyProp[];
  flagX: number;
  isBossLevel: boolean;
  bossDefeated: boolean;
  px: number;
  py: number;
  pvx: number;
  pvy: number;
  facing: 1 | -1;
  grounded: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  jumpHeldPrev: boolean;
  invulnTimer: number;
  shield: boolean;
  fireAmmo: number;
  fireCooldown: number;
  camX: number;
  runCycle: number;
  score: number;
  lives: number;
  combo: number;
  coinsCollected: number;
  correctAnswers: number;
  totalQuestions: number;
  pausedByGate: boolean;
  ended: boolean;
  flagSlide: number;
  bannerText: string;
  bannerTimer: number;
}

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COIN_SYMBOLS = ['e-', 'pH', 'H2', 'Ω', 'N', '★'];

export function buildWorld(
  levelNumber: number,
  seed: number,
  lives: number,
  diffSpeed: number,
): WorldState {
  const rng = createRng(seed * 7919 + levelNumber * 31);
  const worldWidth = 2600 + (levelNumber - 1) * 110;
  const isBossLevel = levelNumber === 11;
  const gravity = isBossLevel ? 1080 : 1380;
  const flagX = worldWidth - 120;

  const groundSegs: Rect[] = [];
  const blocks: BlockTile[] = [];
  const platforms: MovingPlatform[] = [];
  const springs: SpringPad[] = [];
  const pipes: PipeObstacle[] = [];
  const coins: CoinItem[] = [];
  const enemies: EnemyUnit[] = [];
  const hills: HillProp[] = [];
  const skyProps: SkyProp[] = [];

  // Parallax hills & sky props
  for (let x = -100; x < worldWidth + 200; x += 180 + Math.floor(rng() * 140)) {
    hills.push({
      x,
      w: 140 + Math.floor(rng() * 130),
      h: 65 + Math.floor(rng() * 75),
      layer: rng() > 0.45 ? 0 : 1,
    });
  }
  for (let i = 0; i < 42; i += 1) {
    skyProps.push({
      x: Math.floor(rng() * worldWidth),
      y: 26 + Math.floor(rng() * 170),
      size: 16 + Math.floor(rng() * 24),
    });
  }

  // Deterministic ground with guaranteed-jumpable pits (64..102 px wide)
  // Disjoint zone reservation prevents pipe-under-block traps!
  const bossArenaStart = isBossLevel ? worldWidth - 620 : worldWidth - 360;
  let cursor = 0;
  let gateCounter = 0;
  const blockSafeZones: Array<{ x1: number; x2: number }> = [];

  const isZoneFree = (
    zones: Array<{ x1: number; x2: number }>,
    x1: number,
    x2: number,
    pad = 0,
  ) => zones.every((z) => x2 + pad <= z.x1 || x1 - pad >= z.x2);

  while (cursor < bossArenaStart - 180) {
    const segW = 300 + Math.floor(rng() * 200);
    const actualEnd = Math.min(cursor + segW, bossArenaStart - 90);
    const actualW = actualEnd - cursor;
    groundSegs.push({ x: cursor, y: GROUND_Y, w: actualW, h: GROUND_H });

    const occupiedZones: Array<{ x1: number; x2: number }> = [];
    // Keep spawn safe area clear on segment 0
    if (cursor === 0) {
      occupiedZones.push({ x1: 0, x2: 185 });
    }

    let placedPipeOnSeg = false;
    // Place warp pipe in a dedicated clear zone with >= 56px segment edge margins
    if (cursor > 240 && actualW >= 240 && rng() > 0.42) {
      const pipeW = 46;
      const pipeH = 44 + Math.floor(rng() * 18); // strictly 44..62px (easy jump clearance!)
      const minPx = cursor + 60;
      const maxPx = actualEnd - pipeW - 60;
      if (maxPx > minPx) {
        const pipeX = minPx + Math.floor(rng() * (maxPx - minPx));
        if (isZoneFree(occupiedZones, pipeX, pipeX + pipeW, 64)) {
          pipes.push({
            x: pipeX,
            y: GROUND_Y - pipeH,
            w: pipeW,
            h: pipeH,
            lipH: 14,
          });
          occupiedZones.push({ x1: pipeX, x2: pipeX + pipeW });
          placedPipeOnSeg = true;
          // Clean coin arc high above pipe
          for (let ci = 0; ci < 3; ci += 1) {
            coins.push({
              x: pipeX - 12 + ci * 35,
              y: GROUND_Y - pipeH - 46 - (ci === 1 ? 18 : 0),
              r: 10,
              symbol: COIN_SYMBOLS[(ci + levelNumber) % COIN_SYMBOLS.length],
              collected: false,
              phase: rng() * Math.PI * 2,
            });
          }
        }
      }
    }

    // Place brick + ? Science Block cluster ONLY in a non-pipe clear zone!
    const clusterCount = actualW > 380 ? 4 : 3;
    const clusterW = clusterCount * BLOCK_SIZE;
    const rowY = GROUND_Y - 114;
    if (actualW >= 200) {
      const minBx = cursor + 56;
      const maxBx = actualEnd - clusterW - 56;
      // Try up to 4 candidate offsets in this segment to find a pipe-free horizontal band
      let chosenBx: number | null = null;
      if (maxBx >= minBx) {
        const candidates = [
          minBx,
          maxBx,
          Math.floor((minBx + maxBx) * 0.5),
          minBx + Math.floor(rng() * (maxBx - minBx + 1)),
        ];
        for (const cand of candidates) {
          if (isZoneFree(occupiedZones, cand, cand + clusterW, 64)) {
            chosenBx = cand;
            break;
          }
        }
      }
      if (chosenBx !== null && (!placedPipeOnSeg || actualW >= 340)) {
        const qPos = Math.floor(clusterCount / 2);
        for (let bi = 0; bi < clusterCount; bi += 1) {
          const isQ = bi === qPos;
          blocks.push({
            x: chosenBx + bi * BLOCK_SIZE,
            y: rowY,
            w: BLOCK_SIZE,
            h: BLOCK_SIZE,
            kind: isQ ? 'question' : 'brick',
            bumpOffset: 0,
            gateIndex: isQ ? gateCounter++ : -1,
          });
          if (!isQ && rng() > 0.35) {
            coins.push({
              x: chosenBx + bi * BLOCK_SIZE + BLOCK_SIZE * 0.5,
              y: rowY - 30,
              r: 9,
              symbol: COIN_SYMBOLS[(gateCounter + bi) % COIN_SYMBOLS.length],
              collected: false,
              phase: bi * 0.7,
            });
          }
        }
        occupiedZones.push({ x1: chosenBx, x2: chosenBx + clusterW });
      } else if (!placedPipeOnSeg && actualW >= 180) {
        // Remember open clear segment for guaranteed Science Blocks fallback
        blockSafeZones.push({ x1: cursor + 58, x2: actualEnd - 58 });
      }
    }

    // Bounce spring only in clear zone (>= 52px away from pipes, blocks, and pit edges)
    if (cursor > 320 && actualW > 220 && rng() > 0.62) {
      const springW = 32;
      const sxCandidates = [actualEnd - 68, cursor + 54];
      for (const sx of sxCandidates) {
        if (sx >= cursor + 48 && sx + springW <= actualEnd - 48 && isZoneFree(occupiedZones, sx, sx + springW, 52)) {
          springs.push({
            x: sx,
            y: GROUND_Y - 16,
            w: springW,
            h: 16,
            compress: 0,
          });
          occupiedZones.push({ x1: sx, x2: sx + springW });
          for (let ci = 0; ci < 3; ci += 1) {
            coins.push({
              x: sx + 16 + ci * 26,
              y: GROUND_Y - 196 - ci * 10,
              r: 10,
              symbol: COIN_SYMBOLS[(ci + gateCounter) % COIN_SYMBOLS.length],
              collected: false,
              phase: ci * 0.5,
            });
          }
          break;
        }
      }
    }

    // Patrolling enemy on ground segment (avoiding pipes)
    if (cursor > 260 && actualW > 180) {
      const enemyCount = actualW > 380 && levelNumber >= 4 ? 2 : 1;
      for (let ei = 0; ei < enemyCount; ei += 1) {
        const margin = 32;
        const patrolMin = cursor + margin + ei * actualW * 0.42;
        const patrolMax = Math.min(actualEnd - margin - 30, patrolMin + 170);
        if (patrolMax - patrolMin > 54) {
          const isKumbangVirus = (ei + levelNumber + gateCounter) % 3 === 0;
          const speedBase = (isKumbangVirus ? 76 : 60) * (0.9 + levelNumber * 0.04) * diffSpeed;
          enemies.push({
            x: patrolMin + (patrolMax - patrolMin) * 0.5,
            y: GROUND_Y - (isKumbangVirus ? 32 : 26),
            w: isKumbangVirus ? 30 : 28,
            h: isKumbangVirus ? 32 : 26,
            kind: isKumbangVirus ? 'kumbang-virus' : 'pepijat-asid',
            vx: ei % 2 === 0 ? speedBase : -speedBase,
            minX: patrolMin,
            maxX: patrolMax,
            hp: 1,
            maxHp: 1,
            alive: true,
            squashTimer: 0,
            hurtTimer: 0,
          });
        }
      }
    }

    // Guaranteed-jumpable pit (64..102 px wide, max jump reach ~205px)
    const gapW = 64 + Math.floor(rng() * 38);
    const nextStart = actualEnd + gapW;
    if (nextStart < bossArenaStart - 120) {
      for (let ci = 0; ci < 3; ci += 1) {
        const frac = (ci + 0.5) / 3;
        coins.push({
          x: actualEnd + gapW * frac,
          y: GROUND_Y - 76 - (ci === 1 ? 24 : 0),
          r: 10,
          symbol: COIN_SYMBOLS[(ci + levelNumber) % COIN_SYMBOLS.length],
          collected: false,
          phase: frac * Math.PI,
        });
      }
      // Gentle moving platform over wider pits or on mid-high levels
      if (gapW > 88 || (rng() > 0.58 && levelNumber >= 3)) {
        const platW = 84;
        const baseX = actualEnd + (gapW - platW) * 0.5;
        const baseY = GROUND_Y - 56;
        platforms.push({
          x: baseX,
          y: baseY,
          w: platW,
          h: 16,
          baseX,
          baseY,
          rangeX: 0,
          rangeY: 18,
          speed: 1.6 + rng() * 0.5,
          phase: rng() * Math.PI * 2,
          dx: 0,
          dy: 0,
        });
      }
    }
    cursor = nextStart;
  }

  // Guarantee final gap before boss arena is never wider than 90px
  const lastRegular = groundSegs[groundSegs.length - 1];
  const arenaStartX = bossArenaStart - 20;
  if (lastRegular) {
    const gapToArena = arenaStartX - (lastRegular.x + lastRegular.w);
    if (gapToArena > 90) {
      // Extend the last regular segment to leave a clean, jumpable 72px gap
      lastRegular.w = Math.max(lastRegular.w, arenaStartX - 72 - lastRegular.x);
    }
  }

  // Solid final arena + flagpole stretch
  groundSegs.push({
    x: arenaStartX,
    y: GROUND_Y,
    w: worldWidth - arenaStartX + 120,
    h: GROUND_H,
  });

  // Guarantee at least 3 Science Blocks per level on clear non-pipe ground spots
  const isClearOfPipesAndBlocks = (bx: number): boolean => {
    const overGround = groundSegs.some((seg) => bx >= seg.x + 28 && bx + BLOCK_SIZE <= seg.x + seg.w - 28);
    if (!overGround) return false;
    const clearPipe = pipes.every((p) => bx + BLOCK_SIZE + 54 <= p.x || bx - 54 >= p.x + p.w);
    const clearBlock = blocks.every((b) => bx + BLOCK_SIZE + 22 <= b.x || bx - 22 >= b.x + b.w);
    return clearPipe && clearBlock;
  };

  for (const zone of blockSafeZones) {
    if (gateCounter >= 3) break;
    const bx = Math.floor((zone.x1 + zone.x2 - BLOCK_SIZE) * 0.5);
    if (isClearOfPipesAndBlocks(bx)) {
      blocks.push({
        x: bx,
        y: GROUND_Y - 114,
        w: BLOCK_SIZE,
        h: BLOCK_SIZE,
        kind: 'question',
        bumpOffset: 0,
        gateIndex: gateCounter++,
      });
    }
  }
  for (let scanX = 240; gateCounter < 3 && scanX < worldWidth - 220; scanX += 90) {
    if (isClearOfPipesAndBlocks(scanX)) {
      blocks.push({
        x: scanX,
        y: GROUND_Y - 114,
        w: BLOCK_SIZE,
        h: BLOCK_SIZE,
        kind: 'question',
        bumpOffset: 0,
        gateIndex: gateCounter++,
      });
    }
  }

  // Level 11 Boss Arena
  if (isBossLevel) {
    blocks.push({
      x: bossArenaStart + 110,
      y: GROUND_Y - 114,
      w: BLOCK_SIZE,
      h: BLOCK_SIZE,
      kind: 'question',
      bumpOffset: 0,
      gateIndex: gateCounter++,
    });
    blocks.push({
      x: bossArenaStart + 260,
      y: GROUND_Y - 114,
      w: BLOCK_SIZE,
      h: BLOCK_SIZE,
      kind: 'question',
      bumpOffset: 0,
      gateIndex: gateCounter++,
    });
    enemies.push({
      x: bossArenaStart + 280,
      y: GROUND_Y - 62,
      w: 58,
      h: 62,
      kind: 'boss',
      vx: -95 * diffSpeed,
      minX: bossArenaStart + 40,
      maxX: flagX - 130,
      hp: 3,
      maxHp: 3,
      alive: true,
      squashTimer: 0,
      hurtTimer: 0,
    });
  }

  // Clean out or nudge any coin overlapping a block or pipe (zero clutter!)
  const solidRects: Rect[] = [...blocks, ...pipes];
  const cleanCoins: CoinItem[] = [];
  for (const c of coins) {
    let cx = c.x;
    let cy = c.y;
    let overlaps = solidRects.some(
      (r) =>
        cx + c.r + 6 > r.x &&
        cx - c.r - 6 < r.x + r.w &&
        cy + c.r + 6 > r.y &&
        cy - c.r - 6 < r.y + r.h,
    );
    if (overlaps) {
      cy = cy - 46;
      overlaps = solidRects.some(
        (r) =>
          cx + c.r + 6 > r.x &&
          cx - c.r - 6 < r.x + r.w &&
          cy + c.r + 6 > r.y &&
          cy - c.r - 6 < r.y + r.h,
      );
    }
    if (!overlaps && cy > 52) {
      cleanCoins.push({ ...c, x: cx, y: cy });
    }
  }

  return {
    worldWidth,
    gravity,
    groundSegs,
    blocks,
    platforms,
    springs,
    pipes,
    coins: cleanCoins,
    enemies,
    fireballs: [],
    texts: [],
    hills,
    skyProps,
    flagX,
    isBossLevel,
    bossDefeated: !isBossLevel,
    px: 64,
    py: GROUND_Y - PLAYER_H,
    pvx: 0,
    pvy: 0,
    facing: 1,
    grounded: true,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    jumpHeldPrev: false,
    invulnTimer: 0,
    shield: false,
    fireAmmo: isBossLevel ? 4 : 0,
    fireCooldown: 0,
    camX: 0,
    runCycle: 0,
    score: 0,
    lives,
    combo: 0,
    coinsCollected: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    pausedByGate: false,
    ended: false,
    flagSlide: 0,
    bannerText: isBossLevel
      ? 'Misi Akhir: Kalahkan Raksasa Karbon (3 HP)!'
      : 'Lompat blok [?] untuk Kuiz & Kuasa!',
    bannerTimer: 3.4,
  };
}

function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function SuperMarioSainsGame(props: GameEngineProps) {
  const { game, level, difficulty, dlpMode, onComplete, onExit, onNextLevel, onSelectLevel, levelProgress, onChangeDifficulty } =
    props;
  const diff = DIFFICULTY_CONFIGS[difficulty];
  const questionsRef = useRef<ScienceGateQuestion[]>([]);
  const poolRef = useRef<ParticlePool>(new ParticlePool(48));
  const worldRef = useRef<WorldState>(
    buildWorld(level.levelNumber, level.seed, diff.lives, diff.speed),
  );
  const keysRef = useRef({
    left: false,
    right: false,
    jump: false,
    fire: false,
  });
  const touchRef = useRef({
    left: false,
    right: false,
    jump: false,
    fire: false,
  });
  const completedRef = useRef(false);
  const gateCursorRef = useRef(0);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diff.lives);
  const [combo, setCombo] = useState(0);
  const [shieldActive, setShieldActive] = useState(false);
  const [fireAmmo, setFireAmmo] = useState(level.levelNumber === 11 ? 4 : 0);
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
    const w = buildWorld(level.levelNumber, level.seed, diff.lives, diff.speed);
    worldRef.current = w;
    setScore(0);
    setLives(diff.lives);
    setCombo(0);
    setShieldActive(false);
    setFireAmmo(w.fireAmmo);
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    playLevelStart();
  }, [diff.lives, diff.speed, level]);

  useEffect(() => {
    resetRun();
  }, [resetRun]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = true;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        keysRef.current.jump = true;
        if (e.code === 'Space' || e.code === 'ArrowUp') e.preventDefault();
      }
      if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.fire = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        keysRef.current.jump = false;
      }
      if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.fire = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const finishRun = useCallback(
    (won: boolean) => {
      if (completedRef.current) return;
      completedRef.current = true;
      const w = worldRef.current;
      w.ended = true;
      let stars = 0;
      if (won) {
        stars = 1;
        if (w.score >= level.targetScore || w.lives >= Math.max(2, diff.lives - 1)) stars = 2;
        if (w.score >= level.targetScore && w.lives >= Math.max(2, diff.lives - 1)) stars = 3;
        playWin();
      } else {
        playWrong();
      }
      const runResult: GameRunResult = {
        gameId: game.id,
        levelNumber: level.levelNumber,
        difficulty,
        score: w.score,
        stars,
        won,
        correctAnswers: w.correctAnswers,
        totalQuestions: w.totalQuestions,
      };
      setResult(runResult);
      onComplete(runResult);
    },
    [diff.lives, difficulty, game.id, level.levelNumber, level.targetScore, onComplete],
  );

  const damagePlayer = useCallback(
    (w: WorldState) => {
      if (w.invulnTimer > 0 || w.ended) return;
      if (w.shield) {
        w.shield = false;
        w.invulnTimer = 1.4;
        setShieldActive(false);
        w.bannerText = 'Perisai Sains menyerap serangan!';
        w.bannerTimer = 2.0;
        playHit();
        poolRef.current.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, readGamePalette().cyan, 10, 140, 80, 5, 0.45);
        return;
      }
      w.lives -= 1;
      w.combo = 0;
      w.invulnTimer = 1.5;
      setLives(w.lives);
      setCombo(0);
      playHit();
      poolRef.current.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, readGamePalette().crimson, 10, 150, 180, 5, 0.45);
      if (w.lives <= 0) {
        finishRun(false);
      } else {
        w.pvy = -300;
        w.pvx = -w.facing * 120;
      }
    },
    [finishRun],
  );

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const w = worldRef.current;
      w.totalQuestions += 1;
      setActiveGate(null);
      w.pausedByGate = false;
      const pal = readGamePalette();
      if (correct) {
        w.correctAnswers += 1;
        w.combo += 1;
        const bonus = Math.round(200 * diff.scoreMultiplier);
        w.score += bonus;
        w.shield = true;
        w.fireAmmo += 5;
        setScore(w.score);
        setCombo(w.combo);
        setShieldActive(true);
        setFireAmmo(w.fireAmmo);
        w.bannerText = `Tepat! Perisai + 5 Bebola Api (+${bonus})`;
        w.bannerTimer = 2.8;
        w.texts.push({
          x: w.px + PLAYER_W * 0.5,
          y: w.py - 12,
          vy: -48,
          text: `+${bonus}`,
          colorKey: 'gold',
          life: 1.0,
        });
        poolRef.current.burst(w.px + PLAYER_W * 0.5, w.py + 8, pal.gold, 12, 160, 120, 5, 0.55);
        playCorrect();
      } else {
        w.combo = 0;
        setCombo(0);
        w.bannerText = 'Teruskan! Cuba blok [?] seterusnya.';
        w.bannerTimer = 2.2;
        playWrong();
      }
    },
    [diff.scoreMultiplier],
  );

  const triggerQuestionGate = useCallback(() => {
    const w = worldRef.current;
    const pool = questionsRef.current;
    if (pool.length === 0) return;
    const q = pool[gateCursorRef.current % pool.length];
    gateCursorRef.current += 1;
    w.pausedByGate = true;
    keysRef.current.left = false;
    keysRef.current.right = false;
    keysRef.current.jump = false;
    touchRef.current.left = false;
    touchRef.current.right = false;
    touchRef.current.jump = false;
    setActiveGate(q);
  }, []);

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const w = worldRef.current;
      const pool = poolRef.current;
      const pal = readGamePalette();
      pool.update(dt);

      if (w.ended || w.pausedByGate) return;

      const speedFactor = relaxModeRef.current ? 0.75 : 1;
      const simDt = dt * speedFactor;

      if (w.bannerTimer > 0) w.bannerTimer = Math.max(0, w.bannerTimer - dt);
      if (w.invulnTimer > 0) w.invulnTimer = Math.max(0, w.invulnTimer - simDt);
      if (w.fireCooldown > 0) w.fireCooldown = Math.max(0, w.fireCooldown - simDt);

      // Update moving platforms
      const platElapsed = elapsed * speedFactor;
      for (const p of w.platforms) {
        const oldX = p.x;
        const oldY = p.y;
        p.x = p.baseX + Math.sin(platElapsed * p.speed + p.phase) * p.rangeX;
        p.y = p.baseY + Math.sin(platElapsed * p.speed + p.phase) * p.rangeY;
        p.dx = p.x - oldX;
        p.dy = p.y - oldY;
      }

      // Bump / spring animations
      for (const b of w.blocks) {
        if (b.bumpOffset > 0) b.bumpOffset = Math.max(0, b.bumpOffset - simDt * 55);
      }
      for (const s of w.springs) {
        if (s.compress > 0) s.compress = Math.max(0, s.compress - simDt * 32);
      }

      // Floating texts
      for (let i = w.texts.length - 1; i >= 0; i -= 1) {
        const t = w.texts[i];
        t.y += t.vy * simDt;
        t.life -= dt;
        if (t.life <= 0) w.texts.splice(i, 1);
      }

      // Input state
      const moveLeft = keysRef.current.left || touchRef.current.left;
      const moveRight = keysRef.current.right || touchRef.current.right;
      const jumpHeld = keysRef.current.jump || touchRef.current.jump;
      const fireHeld = keysRef.current.fire || touchRef.current.fire;

      const maxSpeed = 252;
      const accel = w.grounded ? 1900 : 1250;
      const friction = w.grounded ? 1600 : 420;

      if (moveLeft && !moveRight) {
        w.pvx = Math.max(-maxSpeed, w.pvx - accel * simDt);
        w.facing = -1;
      } else if (moveRight && !moveLeft) {
        w.pvx = Math.min(maxSpeed, w.pvx + accel * simDt);
        w.facing = 1;
      } else {
        if (w.pvx > 0) w.pvx = Math.max(0, w.pvx - friction * simDt);
        if (w.pvx < 0) w.pvx = Math.min(0, w.pvx + friction * simDt);
      }

      // Fireball shot
      if (fireHeld && w.fireAmmo > 0 && w.fireCooldown <= 0) {
        w.fireAmmo -= 1;
        w.fireCooldown = 0.28;
        setFireAmmo(w.fireAmmo);
        w.fireballs.push({
          x: w.px + (w.facing === 1 ? PLAYER_W + 4 : -4),
          y: w.py + PLAYER_H * 0.45,
          vx: w.facing * 430,
          vy: -60,
          r: 7,
          life: 2.2,
        });
        playLaser();
      }

      // Coyote time & jump buffer
      if (w.grounded) {
        w.coyoteTimer = 0.1;
      } else {
        w.coyoteTimer = Math.max(0, w.coyoteTimer - simDt);
      }

      const jumpJustPressed = jumpHeld && !w.jumpHeldPrev;
      if (jumpJustPressed) {
        w.jumpBufferTimer = 0.1;
      } else {
        w.jumpBufferTimer = Math.max(0, w.jumpBufferTimer - simDt);
      }

      if (w.jumpBufferTimer > 0 && w.coyoteTimer > 0) {
        w.pvy = w.isBossLevel ? -495 : -540;
        w.grounded = false;
        w.coyoteTimer = 0;
        w.jumpBufferTimer = 0;
        playJump();
        pool.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H, pal.skyBottom, 5, 70, 120, 3, 0.25);
      }

      // Variable jump height on release
      if (!jumpHeld && w.jumpHeldPrev && w.pvy < -220) {
        w.pvy *= 0.55;
      }
      w.jumpHeldPrev = jumpHeld;

      // Apply gravity
      w.pvy = Math.min(720, w.pvy + w.gravity * simDt);

      // Horizontal movement & solid collision
      w.px += w.pvx * simDt;
      w.px = Math.max(8, Math.min(w.worldWidth - PLAYER_W - 20, w.px));
      const pRectH: Rect = { x: w.px, y: w.py, w: PLAYER_W, h: PLAYER_H };

      for (const b of w.blocks) {
        if (rectsOverlap(pRectH, b)) {
          if (w.pvx > 0) w.px = b.x - PLAYER_W;
          else if (w.pvx < 0) w.px = b.x + b.w;
          w.pvx = 0;
          pRectH.x = w.px;
        }
      }
      for (const pipe of w.pipes) {
        if (rectsOverlap(pRectH, pipe)) {
          if (w.pvx > 0) w.px = pipe.x - PLAYER_W;
          else if (w.pvx < 0) w.px = pipe.x + pipe.w;
          w.pvx = 0;
          pRectH.x = w.px;
        }
      }

      // Vertical movement & solid collision
      const prevBottom = w.py + PLAYER_H;
      w.py += w.pvy * simDt;
      w.grounded = false;
      const pRectV: Rect = { x: w.px, y: w.py, w: PLAYER_W, h: PLAYER_H };

      // Ground segments
      for (const seg of w.groundSegs) {
        if (rectsOverlap(pRectV, seg) && w.pvy >= 0 && prevBottom <= seg.y + 18) {
          w.py = seg.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          pRectV.y = w.py;
        }
      }

      // Pipes top landing
      for (const pipe of w.pipes) {
        if (rectsOverlap(pRectV, pipe)) {
          if (w.pvy >= 0 && prevBottom <= pipe.y + 16) {
            w.py = pipe.y - PLAYER_H;
            w.pvy = 0;
            w.grounded = true;
            pRectV.y = w.py;
          }
        }
      }

      // Moving platforms (one-way from above)
      for (const plat of w.platforms) {
        if (rectsOverlap(pRectV, plat) && w.pvy >= 0 && prevBottom <= plat.y + 14) {
          w.py = plat.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          w.px += plat.dx;
          pRectV.x = w.px;
          pRectV.y = w.py;
        }
      }

      // Blocks top/bottom collision
      for (const b of w.blocks) {
        if (rectsOverlap(pRectV, b)) {
          if (w.pvy >= 0 && prevBottom <= b.y + 14) {
            w.py = b.y - PLAYER_H;
            w.pvy = 0;
            w.grounded = true;
          } else if (w.pvy < 0 && w.py >= b.y + b.h - 18) {
            w.py = b.y + b.h;
            w.pvy = 40;
            b.bumpOffset = 9;
            if (b.kind === 'question') {
              b.kind = 'used';
              pool.burst(b.x + b.w * 0.5, b.y, pal.gold, 10, 130, 160, 4, 0.45);
              triggerQuestionGate();
            } else {
              playHit();
              pool.burst(b.x + b.w * 0.5, b.y + b.h * 0.5, pal.brick, 5, 90, 260, 4, 0.35);
            }
          }
          pRectV.y = w.py;
        }
      }

      // Springs
      for (const sp of w.springs) {
        if (rectsOverlap(pRectV, sp) && w.pvy >= 0) {
          w.py = sp.y - PLAYER_H;
          w.pvy = -670;
          w.grounded = false;
          sp.compress = 8;
          playJump();
          pool.burst(sp.x + sp.w * 0.5, sp.y, pal.emerald, 8, 120, 140, 4, 0.38);
        }
      }

      // Pit fall check
      if (w.py > GAME_HEIGHT + 40) {
        w.lives -= 1;
        w.combo = 0;
        setLives(w.lives);
        setCombo(0);
        playHit();
        if (w.lives <= 0) {
          finishRun(false);
          return;
        }
        // Respawn safely on last ground segment before player
        let safeX = 64;
        for (const seg of w.groundSegs) {
          if (seg.x < w.px && seg.w > 80) {
            safeX = Math.max(seg.x + 28, Math.min(w.px - 90, seg.x + seg.w - 64));
          }
        }
        w.px = safeX;
        w.py = GROUND_Y - PLAYER_H - 36;
        w.pvx = 0;
        w.pvy = 0;
        w.invulnTimer = 1.6;
        w.bannerText = 'Jatuh ke gaung! Cuba lagi.';
        w.bannerTimer = 2.0;
      }

      // Collect coins
      for (const c of w.coins) {
        if (c.collected) continue;
        const dx = w.px + PLAYER_W * 0.5 - c.x;
        const dy = w.py + PLAYER_H * 0.5 - c.y;
        if (dx * dx + dy * dy <= (c.r + 18) * (c.r + 18)) {
          c.collected = true;
          w.coinsCollected += 1;
          const pts = Math.round(25 * diff.scoreMultiplier);
          w.score += pts;
          setScore(w.score);
          playCoin();
          pool.burst(c.x, c.y, pal.gold, 6, 95, 110, 3, 0.32);
        }
      }

      // Fireballs update & hit enemies
      for (let i = w.fireballs.length - 1; i >= 0; i -= 1) {
        const fb = w.fireballs[i];
        fb.life -= simDt;
        fb.vy += 900 * simDt;
        fb.x += fb.vx * simDt;
        fb.y += fb.vy * simDt;
        if (fb.y + fb.r >= GROUND_Y) {
          fb.y = GROUND_Y - fb.r;
          fb.vy = -260;
        }
        let remove = fb.life <= 0 || fb.x < w.camX - 40 || fb.x > w.camX + GAME_WIDTH + 60;
        if (!remove) {
          const fbRect: Rect = { x: fb.x - fb.r, y: fb.y - fb.r, w: fb.r * 2, h: fb.r * 2 };
          for (const e of w.enemies) {
            if (!e.alive || e.hurtTimer > 0) continue;
            if (rectsOverlap(fbRect, e)) {
              remove = true;
              e.hp -= 1;
              e.hurtTimer = 0.25;
              pool.burst(fb.x, fb.y, pal.amber, 10, 150, 160, 4, 0.4);
              if (e.hp <= 0) {
                e.alive = false;
                e.squashTimer = 0.35;
                const pts = Math.round((e.kind === 'boss' ? 400 : 120) * diff.scoreMultiplier);
                w.score += pts;
                w.combo += 1;
                setScore(w.score);
                setCombo(w.combo);
                w.texts.push({ x: e.x + e.w * 0.5, y: e.y, vy: -45, text: `+${pts}`, colorKey: 'emerald', life: 0.9 });
                if (e.kind === 'boss') {
                  w.bossDefeated = true;
                  w.bannerText = 'Raksasa Karbon Tumbang! Mara ke Bendera!';
                  w.bannerTimer = 3.2;
                  playCorrect();
                } else {
                  playCoin();
                }
              } else {
                w.bannerText = `Raksasa Karbon terkena Formula! Baki HP: ${e.hp}`;
                w.bannerTimer = 1.8;
                playHit();
              }
              break;
            }
          }
        }
        if (remove) w.fireballs.splice(i, 1);
      }

      // Update enemies
      const playerHitBox: Rect = { x: w.px + 2, y: w.py + 2, w: PLAYER_W - 4, h: PLAYER_H - 2 };
      for (const e of w.enemies) {
        if (e.squashTimer > 0) e.squashTimer = Math.max(0, e.squashTimer - simDt);
        if (e.hurtTimer > 0) e.hurtTimer = Math.max(0, e.hurtTimer - simDt);
        if (!e.alive) continue;

        e.x += e.vx * simDt;
        if (e.x <= e.minX) {
          e.x = e.minX;
          e.vx = Math.abs(e.vx);
        } else if (e.x + e.w >= e.maxX) {
          e.x = e.maxX - e.w;
          e.vx = -Math.abs(e.vx);
        }
        for (const pipe of w.pipes) {
          if (rectsOverlap(e, pipe)) {
            e.vx = -e.vx;
            e.x += e.vx * simDt * 2;
          }
        }

        if (rectsOverlap(playerHitBox, e)) {
          const isStomp = w.pvy > 0 && prevBottom <= e.y + (e.kind === 'boss' ? 28 : 18);
          if (isStomp && e.hurtTimer <= 0) {
            w.pvy = -380;
            w.py = e.y - PLAYER_H;
            e.hp -= 1;
            e.hurtTimer = 0.65;
            if (e.hp <= 0) {
              e.alive = false;
              e.squashTimer = 0.4;
              w.combo += 1;
              const pts = Math.round(
                (e.kind === 'boss' ? 400 : 100) * Math.min(3, w.combo) * 0.6 * diff.scoreMultiplier,
              );
              w.score += pts;
              setScore(w.score);
              setCombo(w.combo);
              w.texts.push({ x: e.x + e.w * 0.5, y: e.y - 6, vy: -48, text: `+${pts}`, colorKey: 'gold', life: 0.9 });
              pool.burst(e.x + e.w * 0.5, e.y + e.h * 0.5, pal.gold, 10, 140, 180, 4, 0.42);
              if (e.kind === 'boss') {
                w.bossDefeated = true;
                w.bannerText = 'Raksasa Karbon Tumbang! Sentuh Bendera!';
                w.bannerTimer = 3.2;
                playCorrect();
              } else {
                playCoin();
              }
            } else {
              w.bannerText = `Pijak tepat! Baki HP Raksasa Karbon: ${e.hp}`;
              w.bannerTimer = 1.8;
              pool.burst(e.x + e.w * 0.5, e.y + 8, pal.cyan, 10, 150, 140, 5, 0.42);
              playHit();
            }
          } else if (e.hurtTimer <= 0) {
            damagePlayer(w);
          }
        }
      }

      // Flagpole win condition
      if (w.px + PLAYER_W >= w.flagX - 8 && w.px <= w.flagX + 26) {
        if (!w.bossDefeated) {
          w.bannerText = 'Kalahkan Raksasa Karbon dahulu untuk menaikkan bendera!';
          w.bannerTimer = 2.0;
          w.px = w.flagX - PLAYER_W - 14;
          w.pvx = -120;
        } else {
          w.flagSlide = 1;
          const finishBonus = Math.round(150 * diff.scoreMultiplier);
          w.score += finishBonus;
          setScore(w.score);
          pool.burst(w.flagX, GROUND_Y - 120, pal.gold, 18, 170, 140, 5, 0.65);
          finishRun(true);
        }
      }

      // Smooth run cycle & camera follow
      if (Math.abs(w.pvx) > 15 && w.grounded) {
        w.runCycle += dt * (Math.abs(w.pvx) * 0.06);
      }
      const targetCam = Math.max(0, Math.min(w.worldWidth - GAME_WIDTH, w.px - GAME_WIDTH * 0.34));
      w.camX += (targetCam - w.camX) * Math.min(1, dt * 8);
    },
    [damagePlayer, diff.scoreMultiplier, finishRun, triggerQuestionGate],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const w = worldRef.current;
      const pal = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;
      const isNightBiome =
        level.biomeKey === 'space' ||
        level.biomeKey === 'prism' ||
        level.biomeKey === 'crystal' ||
        level.biomeKey === 'electric';

      // 1. Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, biome.skyTop);
      skyGrad.addColorStop(1, biome.skyBottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Sky props (clouds or twinkling stars)
      for (const s of w.skyProps) {
        const sx = s.x - w.camX * 0.22;
        if (sx < -60 || sx > width + 60) continue;
        if (isNightBiome) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3 + s.x);
          ctx.globalAlpha = 0.45 + pulse * 0.5;
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(sx, s.y, 1.8 + (s.size % 3) * 0.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          ctx.globalAlpha = 0.75;
          ctx.fillStyle = pal.bgSurface;
          ctx.beginPath();
          ctx.arc(sx, s.y, s.size * 0.42, 0, Math.PI * 2);
          ctx.arc(sx + s.size * 0.34, s.y - s.size * 0.14, s.size * 0.36, 0, Math.PI * 2);
          ctx.arc(sx + s.size * 0.68, s.y, s.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // 3. Parallax hills
      for (const h of w.hills) {
        const factor = h.layer === 0 ? 0.32 : 0.5;
        const hx = h.x - w.camX * factor;
        if (hx + h.w < -20 || hx > width + 20) continue;
        ctx.fillStyle = h.layer === 0 ? biome.accent : biome.ground;
        ctx.globalAlpha = h.layer === 0 ? 0.22 : 0.3;
        ctx.beginPath();
        ctx.moveTo(hx, GROUND_Y);
        ctx.quadraticCurveTo(hx + h.w * 0.5, GROUND_Y - h.h, hx + h.w, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 4. World-space draw
      const camX = Math.floor(w.camX);

      // Ground segments with rich KiraCerdas-grade brick & grass trim
      for (const seg of w.groundSegs) {
        const sx = seg.x - camX;
        if (sx + seg.w < -10 || sx > width + 10) continue;
        ctx.fillStyle = biome.ground;
        ctx.fillRect(sx, seg.y, seg.w, seg.h);
        // Top grass/trim band + bright specular rim
        ctx.fillStyle = biome.accent;
        ctx.fillRect(sx, seg.y, seg.w, 12);
        ctx.fillStyle = hudLight;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(sx, seg.y, seg.w, 3);
        ctx.globalAlpha = 1;
        // Staggered brick pattern
        ctx.strokeStyle = pal.ink;
        ctx.globalAlpha = 0.2;
        ctx.lineWidth = 1.2;
        for (let row = 0; row < 3; row += 1) {
          const ry = seg.y + 12 + row * 20;
          ctx.beginPath();
          ctx.moveTo(sx, ry);
          ctx.lineTo(sx + seg.w, ry);
          ctx.stroke();
          const rowOffset = (row % 2) * 18;
          for (let tx = rowOffset; tx < seg.w; tx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx + tx, ry);
            ctx.lineTo(sx + tx, ry + 20);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      // Moving platforms
      for (const p of w.platforms) {
        const sx = p.x - camX;
        if (sx + p.w < -10 || sx > width + 10) continue;
        ctx.fillStyle = biome.platform;
        ctx.fillRect(sx, p.y, p.w, p.h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx, p.y, p.w, p.h);
        ctx.fillStyle = pal.gold;
        ctx.fillRect(sx + 6, p.y + 4, p.w - 12, 3);
      }

      // Warp pipes
      for (const pipe of w.pipes) {
        const sx = pipe.x - camX;
        if (sx + pipe.w < -10 || sx > width + 10) continue;
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(sx + 4, pipe.y + pipe.lipH, pipe.w - 8, pipe.h - pipe.lipH);
        ctx.fillStyle = pal.accentPrimary;
        ctx.fillRect(sx + pipe.w * 0.56, pipe.y + pipe.lipH, (pipe.w - 8) * 0.3, pipe.h - pipe.lipH);
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(sx, pipe.y, pipe.w, pipe.lipH);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx + 4, pipe.y + pipe.lipH, pipe.w - 8, pipe.h - pipe.lipH);
        ctx.strokeRect(sx, pipe.y, pipe.w, pipe.lipH);
      }

      // Springs
      for (const sp of w.springs) {
        const sx = sp.x - camX;
        if (sx + sp.w < -10 || sx > width + 10) continue;
        const h = Math.max(6, sp.h - sp.compress);
        const y = sp.y + (sp.h - h);
        ctx.fillStyle = pal.amber;
        ctx.fillRect(sx, y, sp.w, 6);
        ctx.fillStyle = pal.crimson;
        ctx.fillRect(sx + 4, y + 6, sp.w - 8, Math.max(2, h - 6));
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx, y, sp.w, h);
      }

      // Brick & Science Question blocks with beveled highlights & rivets
      for (const b of w.blocks) {
        const sx = b.x - camX;
        if (sx + b.w < -10 || sx > width + 10) continue;
        const sy = b.y - b.bumpOffset;
        if (b.kind === 'question') {
          const pulse = 0.86 + 0.14 * Math.sin(elapsed * 6 + b.x);
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.roundRect(sx, sy, b.w, b.h, 5);
          ctx.fill();
          ctx.fillStyle = hudLight;
          ctx.globalAlpha = 0.35;
          ctx.fillRect(sx + 3, sy + 3, b.w - 6, 4);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = pal.brick;
          ctx.lineWidth = 2.4;
          ctx.strokeRect(sx + 1, sy + 1, b.w - 2, b.h - 2);
          // Corner rivets
          ctx.fillStyle = pal.brick;
          ctx.fillRect(sx + 4, sy + 4, 3, 3);
          ctx.fillRect(sx + b.w - 7, sy + 4, 3, 3);
          ctx.fillRect(sx + 4, sy + b.h - 7, 3, 3);
          ctx.fillRect(sx + b.w - 7, sy + b.h - 7, 3, 3);
          ctx.globalAlpha = pulse;
          ctx.fillStyle = hudDark;
          ctx.font = 'bold 20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', sx + b.w * 0.5, sy + b.h * 0.54);
          ctx.globalAlpha = 1;
        } else if (b.kind === 'used') {
          ctx.fillStyle = pal.inkMuted;
          ctx.beginPath();
          ctx.roundRect(sx, sy, b.w, b.h, 4);
          ctx.fill();
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 2;
          ctx.strokeRect(sx, sy, b.w, b.h);
        } else {
          ctx.fillStyle = pal.brick;
          ctx.fillRect(sx, sy, b.w, b.h);
          ctx.fillStyle = pal.amber;
          ctx.globalAlpha = 0.3;
          ctx.fillRect(sx + 2, sy + 2, b.w - 4, 4);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 1.8;
          ctx.strokeRect(sx, sy, b.w, b.h);
          ctx.beginPath();
          ctx.moveTo(sx, sy + b.h * 0.5);
          ctx.lineTo(sx + b.w, sy + b.h * 0.5);
          ctx.moveTo(sx + b.w * 0.5, sy);
          ctx.lineTo(sx + b.w * 0.5, sy + b.h * 0.5);
          ctx.stroke();
        }
      }

      // Coins
      for (const c of w.coins) {
        if (c.collected) continue;
        const sx = c.x - camX;
        if (sx < -20 || sx > width + 20) continue;
        const bob = Math.sin(elapsed * 4.5 + c.phase) * 3.5;
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(sx, c.y + bob, c.r + 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.amber;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = hudDark;
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.symbol, sx, c.y + bob + 0.5);
      }

      // Flagpole finish
      const fx = w.flagX - camX;
      if (fx > -60 && fx < width + 80) {
        ctx.fillStyle = pal.inkMuted;
        ctx.fillRect(fx, GROUND_Y - 190, 7, 190);
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(fx + 3.5, GROUND_Y - 192, 8, 0, Math.PI * 2);
        ctx.fill();
        // Flag banner
        ctx.fillStyle = w.bossDefeated ? pal.emerald : pal.danger;
        ctx.beginPath();
        ctx.moveTo(fx + 7, GROUND_Y - 184);
        ctx.lineTo(fx + 54, GROUND_Y - 166);
        ctx.lineTo(fx + 7, GROUND_Y - 148);
        ctx.closePath();
        ctx.fill();
        // Base pedestal
        ctx.fillStyle = pal.brick;
        ctx.fillRect(fx - 14, GROUND_Y - 18, 35, 18);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(fx - 14, GROUND_Y - 18, 35, 18);
      }

      // Enemies & Boss
      for (const e of w.enemies) {
        if (!e.alive && e.squashTimer <= 0) continue;
        const sx = e.x - camX;
        if (sx + e.w < -20 || sx > width + 20) continue;
        if (e.hurtTimer > 0 && Math.floor(elapsed * 20) % 2 === 0) {
          ctx.globalAlpha = 0.55;
        }
        const drawH = e.alive ? e.h : Math.max(8, e.h * 0.35);
        const drawY = e.y + (e.h - drawH);
        if (e.kind === 'boss') {
          // Patrol Science Boss
          ctx.fillStyle = pal.violet;
          ctx.beginPath();
          ctx.roundRect(sx, drawY, e.w, drawH, 10);
          ctx.fill();
          ctx.strokeStyle = pal.gold;
          ctx.lineWidth = 3;
          ctx.stroke();
          // Crown spikes
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.moveTo(sx + 8, drawY);
          ctx.lineTo(sx + 18, drawY - 12);
          ctx.lineTo(sx + 29, drawY);
          ctx.lineTo(sx + 40, drawY - 12);
          ctx.lineTo(sx + 50, drawY);
          ctx.fill();
          // Eyes
          ctx.fillStyle = pal.bgSurface;
          ctx.fillRect(sx + 12, drawY + 16, 12, 10);
          ctx.fillRect(sx + 34, drawY + 16, 12, 10);
          ctx.fillStyle = pal.crimson;
          ctx.fillRect(sx + 16, drawY + 19, 6, 6);
          ctx.fillRect(sx + 38, drawY + 19, 6, 6);
          // Boss HP bar above head
          const barW = 58;
          ctx.fillStyle = hudDark;
          ctx.fillRect(sx, drawY - 24, barW, 7);
          ctx.fillStyle = pal.crimson;
          ctx.fillRect(sx + 1, drawY - 23, (barW - 2) * (e.hp / e.maxHp), 5);
        } else if (e.kind === 'kumbang-virus') {
          ctx.fillStyle = pal.cyan;
          ctx.beginPath();
          ctx.roundRect(sx, drawY, e.w, drawH, 8);
          ctx.fill();
          ctx.strokeStyle = hudDark;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = pal.gold;
          ctx.fillRect(sx + 6, drawY + 6, e.w - 12, 6);
          ctx.fillStyle = hudLight;
          ctx.beginPath();
          ctx.arc(sx + (e.vx > 0 ? e.w - 8 : 8), drawY + 18, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = pal.crimson;
          ctx.beginPath();
          ctx.arc(sx + e.w * 0.5, drawY + drawH * 0.5, Math.min(e.w, drawH) * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = hudDark;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = hudLight;
          ctx.fillRect(sx + 7, drawY + 7, 5, 5);
          ctx.fillRect(sx + 16, drawY + 7, 5, 5);
        }
        ctx.globalAlpha = 1;
      }

      // Fireballs
      for (const fb of w.fireballs) {
        const sx = fb.x - camX;
        ctx.fillStyle = pal.amber;
        ctx.beginPath();
        ctx.arc(sx, fb.y, fb.r + 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(sx, fb.y, fb.r - 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Player (Saintis Muda hero with lab goggles, scarf & coat)
      const px = w.px - camX;
      const py = w.py;
      const blink = w.invulnTimer > 0 && Math.floor(elapsed * 18) % 2 === 0;
      if (!blink) {
        if (w.shield) {
          ctx.strokeStyle = pal.cyan;
          ctx.lineWidth = 3;
          ctx.globalAlpha = 0.72 + 0.24 * Math.sin(elapsed * 8);
          ctx.beginPath();
          ctx.arc(px + PLAYER_W * 0.5, py + PLAYER_H * 0.5, 24, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        // Fluttering scarf tail
        const scarfWave = Math.sin(elapsed * 14) * 3;
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        if (w.facing === 1) {
          ctx.moveTo(px + 6, py + 15);
          ctx.lineTo(px - 6, py + 16 + scarfWave);
          ctx.lineTo(px - 4, py + 21 + scarfWave);
          ctx.lineTo(px + 8, py + 19);
        } else {
          ctx.moveTo(px + PLAYER_W - 6, py + 15);
          ctx.lineTo(px + PLAYER_W + 6, py + 16 + scarfWave);
          ctx.lineTo(px + PLAYER_W + 4, py + 21 + scarfWave);
          ctx.lineTo(px + PLAYER_W - 8, py + 19);
        }
        ctx.closePath();
        ctx.fill();
        // Pants / boots base
        ctx.fillStyle = pal.cyan;
        ctx.fillRect(px + 5, py + 19, PLAYER_W - 10, 12);
        // Lab coat torso
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        ctx.roundRect(px + 3, py + 13, PLAYER_W - 6, 12, 3);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        // Emerald collar stripe
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(px + 5, py + 13, PLAYER_W - 10, 4);
        // Head
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        ctx.roundRect(px + 5, py + 3, PLAYER_W - 10, 11, 3);
        ctx.fill();
        // Science visor cap + goggles
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(px + 3, py, PLAYER_W - 6, 5);
        ctx.fillRect(w.facing === 1 ? px + 14 : px, py + 2, 14, 3);
        ctx.fillStyle = pal.cyan;
        ctx.fillRect(w.facing === 1 ? px + 14 : px + 5, py + 5, 9, 4);
        ctx.fillStyle = hudDark;
        ctx.fillRect(w.facing === 1 ? px + 18 : px + 7, py + 6, 3, 3);
        // Boots animation
        const stride = w.grounded ? Math.sin(w.runCycle) * 4 : 3;
        ctx.fillStyle = pal.brick;
        ctx.fillRect(px + 4 + stride, py + PLAYER_H - 6, 8, 6);
        ctx.fillRect(px + PLAYER_W - 12 - stride, py + PLAYER_H - 6, 8, 6);
      }

      // Particles
      poolRef.current.draw(ctx, camX, 0);

      // Floating score texts
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = hudDark;
      for (const t of w.texts) {
        ctx.globalAlpha = Math.max(0, Math.min(1, t.life));
        ctx.fillStyle =
          t.colorKey === 'gold'
            ? pal.gold
            : t.colorKey === 'emerald'
              ? pal.emerald
              : t.colorKey === 'cyan'
                ? pal.cyan
                : pal.crimson;
        ctx.strokeText(t.text, t.x - camX, t.y);
        ctx.fillText(t.text, t.x - camX, t.y);
      }
      ctx.globalAlpha = 1;

      // Top progress bar & transient banner with crisp translucent pill backing
      const progress = Math.max(0, Math.min(1, w.px / w.flagX));
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.roundRect(14, 12, 210, 20, 10);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.accentPrimary;
      ctx.beginPath();
      ctx.roundRect(16, 14, Math.max(8, 206 * progress), 16, 8);
      ctx.fill();
      // Inner pill behind label so text stays high-contrast over both bar & track
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.roundRect(20, 15, 78, 14, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Jarak: ${Math.round(progress * 100)}%`, 26, 22);

      if (w.bannerTimer > 0 && w.bannerText) {
        ctx.globalAlpha = Math.min(1, w.bannerTimer);
        ctx.fillStyle = pal.space;
        ctx.beginPath();
        ctx.roundRect(width * 0.5 - 196, 40, 392, 28, 12);
        ctx.fill();
        ctx.strokeStyle = pal.accentPrimary;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(w.bannerText, width * 0.5, 54);
        ctx.globalAlpha = 1;
      }
    },
    [level.biomeKey],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || Boolean(activeGate) || Boolean(result),
    onUpdate: handleUpdate,
    onDraw: handleDraw,
    onAutoPause: () => setPaused(true),
  });

  const setTouchKey = (key: 'left' | 'right' | 'jump' | 'fire', value: boolean) => {
    touchRef.current[key] = value;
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
      levelProgress={levelProgress}
      activeGate={activeGate}
      onAnswerGate={handleAnswerGate}
      result={result}
      extraHud={
        <div className="inline-flex items-center gap-1.5">
          {shieldActive && (
            <span
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold"
              style={{
                backgroundColor: 'var(--theme-f2-soft)',
                color: 'var(--theme-f2)',
              }}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Perisai</span>
            </span>
          )}
          <span
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
            }}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{fireAmmo}</span>
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-label="Gerak kiri"
            onPointerDown={() => setTouchKey('left', true)}
            onPointerUp={() => setTouchKey('left', false)}
            onPointerLeave={() => setTouchKey('left', false)}
            onPointerCancel={() => setTouchKey('left', false)}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer select-none touch-none"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kiri</span>
          </button>
          <button
            type="button"
            aria-label="Gerak kanan"
            onPointerDown={() => setTouchKey('right', true)}
            onPointerUp={() => setTouchKey('right', false)}
            onPointerLeave={() => setTouchKey('right', false)}
            onPointerCancel={() => setTouchKey('right', false)}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer select-none touch-none"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <span>Kanan</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Lompat"
            onPointerDown={() => setTouchKey('jump', true)}
            onPointerUp={() => setTouchKey('jump', false)}
            onPointerLeave={() => setTouchKey('jump', false)}
            onPointerCancel={() => setTouchKey('jump', false)}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer select-none touch-none"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
            }}
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lompat</span>
          </button>
          <button
            type="button"
            aria-label="Tembak Formula Api"
            disabled={fireAmmo <= 0}
            onPointerDown={() => setTouchKey('fire', true)}
            onPointerUp={() => setTouchKey('fire', false)}
            onPointerLeave={() => setTouchKey('fire', false)}
            onPointerCancel={() => setTouchKey('fire', false)}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer select-none touch-none disabled:opacity-45"
            style={{
              backgroundColor: 'var(--theme-f3-soft)',
              color: 'var(--theme-f3)',
              border: '1px solid var(--theme-f3)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Api (F)</span>
          </button>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="block h-auto w-full touch-none select-none"
        aria-label={`Kanvas ${game.title}`}
      />
    </GameShell>
  );
}

export default SuperMarioSainsGame;
