import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Flame,
  Shield,
  Sparkles,
  Star,
  Wind,
} from 'lucide-react';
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
  playBounce,
  playCoin,
  playCombo,
  playCorrect,
  playDash,
  playFever,
  playHit,
  playJump,
  playLaser,
  playLevelStart,
  playSplash,
  playTelegraph,
  playUnlock,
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

interface AerialPlatform extends Rect {
  style: 'moss' | 'alloy' | 'crystal';
}

interface CrumblingPlatform extends Rect {
  state: 'idle' | 'shaking' | 'gone';
  timer: number;
  originY: number;
}

interface StarCoinItem {
  x: number;
  y: number;
  r: number;
  collected: boolean;
  phase: number;
}

interface AerialDrone {
  x: number;
  y: number;
  baseY: number;
  r: number;
  vx: number;
  minX: number;
  maxX: number;
  phase: number;
  alive: boolean;
  squashTimer: number;
  hurtTimer: number;
}

interface ThermalVent {
  x: number;
  y: number;
  w: number;
  maxHeight: number;
  cycle: number;
  timer: number;
  warnDuration: number;
  eruptDuration: number;
  state: 'idle' | 'warn' | 'erupt';
  warnSounded: boolean;
  eruptSounded: boolean;
}

interface BossOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  targetX: number;
  life: number;
}

interface BossShockwave {
  x: number;
  y: number;
  vx: number;
  r: number;
  life: number;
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
  kind: 'pepijat-asid' | 'kumbang-virus' | 'mini-boss' | 'boss';
  vx: number;
  minX: number;
  maxX: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  squashTimer: number;
  hurtTimer: number;
  // Boss state machine
  attackState: 'patrol' | 'charge-warn' | 'charging' | 'orb-cast' | 'jump-warn' | 'jumping';
  attackTimer: number;
  attackCooldown: number;
  chargeDir: 1 | -1;
  chargeLaneX: number;
  chargeLaneW: number;
  vy: number;
  baseY: number;
  attackPatternIndex: number;
}

interface Fireball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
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

interface GrassBlade {
  x: number;
  h: number;
  phase: number;
}

interface WorldState {
  levelNumber: number;
  worldWidth: number;
  gravity: number;
  groundSegs: Rect[];
  blocks: BlockTile[];
  platforms: MovingPlatform[];
  aerialPlatforms: AerialPlatform[];
  crumblingPlatforms: CrumblingPlatform[];
  springs: SpringPad[];
  pipes: PipeObstacle[];
  coins: CoinItem[];
  starCoins: StarCoinItem[];
  drones: AerialDrone[];
  vents: ThermalVent[];
  bossOrbs: BossOrb[];
  bossShockwaves: BossShockwave[];
  enemies: EnemyUnit[];
  fireballs: Fireball[];
  hills: HillProp[];
  skyProps: SkyProp[];
  grassBlades: GrassBlade[];
  flagX: number;
  arenaStartX: number;
  isBossLevel: boolean;
  hasMiniBoss: boolean;
  bossDefeated: boolean;
  px: number;
  py: number;
  pvx: number;
  pvy: number;
  facing: 1 | -1;
  grounded: boolean;
  wasGrounded: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  jumpHeldPrev: boolean;
  airJumpsLeft: number;
  airDashUnlocked: boolean;
  dashTimer: number;
  dashCooldown: number;
  invulnTimer: number;
  shield: boolean;
  fireAmmo: number;
  fireCooldown: number;
  dustTimer: number;
  camX: number;
  camLookAhead: number;
  runCycle: number;
  scarfPts: Array<{ x: number; y: number }>;
  score: number;
  lives: number;
  combo: number;
  coinsCollected: number;
  starCoinsCollected: number;
  correctAnswers: number;
  totalQuestions: number;
  pausedByGate: boolean;
  ended: boolean;
  flagSlide: number;
  bannerText: string;
  bannerTimer: number;
  juice: JuiceState;
  playerSquash: SquashSpring;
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

const COIN_SYMBOLS = ['e-', 'pH', 'H2', 'Ω', 'N', 'O2'];

export function buildWorld(
  levelNumber: number,
  seed: number,
  lives: number,
  diffSpeed: number,
): WorldState {
  const rng = createRng(seed * 7919 + levelNumber * 31);
  const worldWidth = 2600 + (levelNumber - 1) * 110;
  const isBossLevel = levelNumber >= 10;
  const hasMiniBoss = levelNumber >= 7 && levelNumber <= 9;
  const gravity = isBossLevel ? 1100 : 1380;
  const flagX = worldWidth - 120;

  const groundSegs: Rect[] = [];
  const blocks: BlockTile[] = [];
  const platforms: MovingPlatform[] = [];
  const aerialPlatforms: AerialPlatform[] = [];
  const crumblingPlatforms: CrumblingPlatform[] = [];
  const springs: SpringPad[] = [];
  const pipes: PipeObstacle[] = [];
  const coins: CoinItem[] = [];
  const starCoins: StarCoinItem[] = [];
  const drones: AerialDrone[] = [];
  const vents: ThermalVent[] = [];
  const enemies: EnemyUnit[] = [];
  const hills: HillProp[] = [];
  const skyProps: SkyProp[] = [];
  const grassBlades: GrassBlade[] = [];

  for (let x = -100; x < worldWidth + 200; x += 180 + Math.floor(rng() * 140)) {
    hills.push({
      x,
      w: 140 + Math.floor(rng() * 130),
      h: 65 + Math.floor(rng() * 75),
      layer: rng() > 0.45 ? 0 : 1,
    });
  }
  for (let i = 0; i < 48; i += 1) {
    skyProps.push({
      x: Math.floor(rng() * worldWidth),
      y: 26 + Math.floor(rng() * 165),
      size: 16 + Math.floor(rng() * 24),
    });
  }

  // Disjoint zone reservation keeps lab pipes and block clusters clearly separated
  const bossArenaStart = isBossLevel ? worldWidth - 680 : hasMiniBoss ? worldWidth - 520 : worldWidth - 360;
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

    // Waving grass/foliage tufts along segment rim
    for (let gx = cursor + 12; gx < actualEnd - 12; gx += 22 + Math.floor(rng() * 16)) {
      grassBlades.push({
        x: gx,
        h: 7 + rng() * 8,
        phase: rng() * Math.PI * 2,
      });
    }

    const occupiedZones: Array<{ x1: number; x2: number }> = [];
    if (cursor === 0) {
      occupiedZones.push({ x1: 0, x2: 185 });
    }

    let placedPipeOnSeg = false;
    // Place lab conduit pipe in dedicated clear zone (strictly 44..62px tall)
    if (cursor > 240 && actualW >= 240 && rng() > 0.42) {
      const pipeW = 46;
      const pipeH = 44 + Math.floor(rng() * 18);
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

    // Brick + ? Science Block cluster in a non-pipe clear zone
    const clusterCount = actualW > 380 ? 4 : 3;
    const clusterW = clusterCount * BLOCK_SIZE;
    const rowY = GROUND_Y - 114;
    if (actualW >= 200) {
      const minBx = cursor + 56;
      const maxBx = actualEnd - clusterW - 56;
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
        blockSafeZones.push({ x1: cursor + 58, x2: actualEnd - 58 });
      }
    }

    // Bounce spring in clear zone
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

    // Thermal / Acid Vent hazard on L7-L11 in open segment spot
    if (levelNumber >= 7 && cursor > 360 && actualW >= 260 && rng() > 0.42) {
      const ventW = 30;
      const vxCand = cursor + Math.floor(actualW * 0.5) - ventW * 0.5;
      if (isZoneFree(occupiedZones, vxCand, vxCand + ventW, 24)) {
        vents.push({
          x: vxCand,
          y: GROUND_Y - 10,
          w: ventW,
          maxHeight: 112 + (levelNumber >= 9 ? 20 : 0),
          cycle: 3.4 - Math.min(0.6, (levelNumber - 7) * 0.12),
          timer: rng() * 2.2,
          warnDuration: 1.05,
          eruptDuration: 0.95,
          state: 'idle',
          warnSounded: false,
          eruptSounded: false,
        });
        occupiedZones.push({ x1: vxCand, x2: vxCand + ventW });
      }
    }

    // Patrolling enemy on ground segment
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
            attackState: 'patrol',
            attackTimer: 0,
            attackCooldown: 0,
            chargeDir: -1,
            chargeLaneX: 0,
            chargeLaneW: 0,
            vy: 0,
            baseY: GROUND_Y - (isKumbangVirus ? 32 : 26),
            attackPatternIndex: 0,
          });
        }
      }
    }

    // Separate High-Route Aerial Bonus Platforms (never in blocks/pipes!)
    if (cursor > 200 && actualW >= 240 && rng() > 0.32) {
      const platW = 96 + Math.floor(rng() * 44);
      const platX = cursor + Math.floor((actualW - platW) * (0.3 + rng() * 0.4));
      const platY = GROUND_Y - (188 + Math.floor(rng() * 34));
      const style: AerialPlatform['style'] =
        levelNumber >= 8 ? 'crystal' : levelNumber >= 4 ? 'alloy' : 'moss';
      aerialPlatforms.push({ x: platX, y: platY, w: platW, h: 16, style });
    }

    // Crumbling Platforms on L4-L10 (separate array!)
    if (levelNumber >= 4 && cursor > 280 && actualW >= 220 && rng() > 0.52) {
      const cx = cursor + Math.floor(actualW * 0.25);
      const cy = GROUND_Y - 142;
      crumblingPlatforms.push({
        x: cx,
        y: cy,
        w: 76,
        h: 15,
        state: 'idle',
        timer: 0,
        originY: cy,
      });
    }

    // Aerial Spore/Drone enemies patrolling upper lanes on L4-L11
    if (levelNumber >= 4 && cursor > 320 && actualW >= 250 && rng() > 0.42) {
      const minX = cursor + 30;
      const maxX = actualEnd - 30;
      const baseY = GROUND_Y - (155 + Math.floor(rng() * 48));
      drones.push({
        x: (minX + maxX) * 0.5,
        y: baseY,
        baseY,
        r: 15,
        vx: (68 + levelNumber * 4) * diffSpeed * (rng() > 0.5 ? 1 : -1),
        minX,
        maxX,
        phase: rng() * Math.PI * 2,
        alive: true,
        squashTimer: 0,
        hurtTimer: 0,
      });
    }

    // Guaranteed-jumpable pit (64..102 px wide)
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

  // Guarantee final gap before arena is <= 90px
  const lastRegular = groundSegs[groundSegs.length - 1];
  const arenaStartX = bossArenaStart - 20;
  if (lastRegular) {
    const gapToArena = arenaStartX - (lastRegular.x + lastRegular.w);
    if (gapToArena > 90) {
      lastRegular.w = Math.max(lastRegular.w, arenaStartX - 72 - lastRegular.x);
    }
  }

  // Final arena / flagpole segment
  groundSegs.push({
    x: arenaStartX,
    y: GROUND_Y,
    w: worldWidth - arenaStartX + 120,
    h: GROUND_H,
  });
  for (let gx = arenaStartX + 14; gx < worldWidth + 40; gx += 26) {
    grassBlades.push({
      x: gx,
      h: 7 + rng() * 7,
      phase: rng() * Math.PI * 2,
    });
  }

  // Ensure at least 3 ? Science Blocks per level on clear non-pipe spots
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

  // Place EXACTLY 3 Secret Science Star Coins per level along high-route aerial platforms
  if (aerialPlatforms.length < 3) {
    const span = Math.max(400, bossArenaStart - 420);
    for (let i = aerialPlatforms.length; i < 3; i += 1) {
      const px = 320 + Math.floor(((i + 0.5) / 3) * span);
      aerialPlatforms.push({
        x: px,
        y: GROUND_Y - (190 + (i % 2) * 18),
        w: 108,
        h: 16,
        style: levelNumber >= 8 ? 'crystal' : levelNumber >= 4 ? 'alloy' : 'moss',
      });
    }
  }
  const starStep = Math.max(1, Math.floor(aerialPlatforms.length / 3));
  for (let si = 0; si < 3; si += 1) {
    const pIdx = Math.min(aerialPlatforms.length - 1, si * starStep);
    const ap = aerialPlatforms[pIdx];
    starCoins.push({
      x: ap.x + ap.w * 0.5,
      y: ap.y - 30,
      r: 14,
      collected: false,
      phase: si * 1.4,
    });
  }

  // Mini-Boss Guardian on L7-L9
  if (hasMiniBoss) {
    enemies.push({
      x: bossArenaStart + 180,
      y: GROUND_Y - 48,
      w: 44,
      h: 48,
      kind: 'mini-boss',
      vx: -88 * diffSpeed,
      minX: arenaStartX + 36,
      maxX: flagX - 110,
      hp: 2,
      maxHp: 2,
      alive: true,
      squashTimer: 0,
      hurtTimer: 0,
      attackState: 'patrol',
      attackTimer: 0,
      attackCooldown: 2.2,
      chargeDir: -1,
      chargeLaneX: arenaStartX + 36,
      chargeLaneW: flagX - arenaStartX - 146,
      vy: 0,
      baseY: GROUND_Y - 48,
      attackPatternIndex: 0,
    });
  }

  // Multi-Phase Boss Arena on L10-L11
  if (isBossLevel) {
    const arenaMid = bossArenaStart + 120;
    aerialPlatforms.push(
      { x: arenaMid - 30, y: GROUND_Y - 135, w: 92, h: 15, style: 'alloy' },
      { x: arenaMid + 170, y: GROUND_Y - 135, w: 92, h: 15, style: 'alloy' },
    );
    blocks.push({
      x: bossArenaStart + 100,
      y: GROUND_Y - 114,
      w: BLOCK_SIZE,
      h: BLOCK_SIZE,
      kind: 'question',
      bumpOffset: 0,
      gateIndex: gateCounter++,
    });
    blocks.push({
      x: bossArenaStart + 280,
      y: GROUND_Y - 114,
      w: BLOCK_SIZE,
      h: BLOCK_SIZE,
      kind: 'question',
      bumpOffset: 0,
      gateIndex: gateCounter++,
    });
    const bossHp = levelNumber === 11 ? 4 : 3;
    enemies.push({
      x: bossArenaStart + 320,
      y: GROUND_Y - 64,
      w: 60,
      h: 64,
      kind: 'boss',
      vx: -95 * diffSpeed,
      minX: arenaStartX + 36,
      maxX: flagX - 120,
      hp: bossHp,
      maxHp: bossHp,
      alive: true,
      squashTimer: 0,
      hurtTimer: 0,
      attackState: 'patrol',
      attackTimer: 0,
      attackCooldown: 2.0,
      chargeDir: -1,
      chargeLaneX: arenaStartX + 36,
      chargeLaneW: flagX - arenaStartX - 156,
      vy: 0,
      baseY: GROUND_Y - 64,
      attackPatternIndex: 0,
    });
  }

  // Clean out or nudge any coin overlapping a block or pipe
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

  const startX = 64;
  const startY = GROUND_Y - PLAYER_H;

  return {
    levelNumber,
    worldWidth,
    gravity,
    groundSegs,
    blocks,
    platforms,
    aerialPlatforms,
    crumblingPlatforms,
    springs,
    pipes,
    coins: cleanCoins,
    starCoins,
    drones,
    vents,
    bossOrbs: [],
    bossShockwaves: [],
    enemies,
    fireballs: [],
    hills,
    skyProps,
    grassBlades,
    flagX,
    arenaStartX,
    isBossLevel,
    hasMiniBoss,
    bossDefeated: !isBossLevel && !hasMiniBoss,
    px: startX,
    py: startY,
    pvx: 0,
    pvy: 0,
    facing: 1,
    grounded: true,
    wasGrounded: true,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    jumpHeldPrev: false,
    airJumpsLeft: 0,
    airDashUnlocked: false,
    dashTimer: 0,
    dashCooldown: 0,
    invulnTimer: 0,
    shield: false,
    fireAmmo: isBossLevel ? 5 : 0,
    fireCooldown: 0,
    dustTimer: 0,
    camX: 0,
    camLookAhead: 0,
    runCycle: 0,
    scarfPts: Array.from({ length: 5 }, (_, i) => ({ x: startX - i * 5, y: startY + 17 })),
    score: 0,
    lives,
    combo: 0,
    coinsCollected: 0,
    starCoinsCollected: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    pausedByGate: false,
    ended: false,
    flagSlide: 0,
    bannerText: isBossLevel
      ? `Misi Akhir: Kalahkan Raksasa Karbon (${levelNumber === 11 ? 4 : 3} HP)!`
      : hasMiniBoss
        ? 'Awas lohong terma & Pengawal Mini di penghujung!'
        : levelNumber >= 4
          ? 'Cari 3 Bintang Sains! Jawab blok [?] untuk Lompat Berganda & Dash.'
          : 'Lompat blok [?] untuk Kuiz, Perisai & Kuasa!',
    bannerTimer: 3.6,
    juice: createJuiceState(),
    playerSquash: createSquash(),
  };
}

function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function panFromWorldX(x: number, camX: number): number {
  const norm = ((x - camX) / GAME_WIDTH) * 2 - 1;
  return Math.max(-1, Math.min(1, norm));
}

export function SuperMarioSainsGame(props: GameEngineProps) {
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
  const questionsRef = useRef<ScienceGateQuestion[]>([]);
  const poolRef = useRef<ParticlePool>(new ParticlePool(128));
  const ambientRef = useRef<AmbientField>(
    createAmbientField(GAME_WIDTH, GAME_HEIGHT, 'pollen', readGamePalette().gold, 28),
  );
  const worldRef = useRef<WorldState>(
    buildWorld(level.levelNumber, level.seed, diff.lives, diff.speed),
  );
  const keysRef = useRef({
    left: false,
    right: false,
    jump: false,
    fire: false,
    dash: false,
  });
  const touchRef = useRef({
    left: false,
    right: false,
    jump: false,
    fire: false,
    dash: false,
  });
  const completedRef = useRef(false);
  const gateCursorRef = useRef(0);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(diff.lives);
  const [combo, setCombo] = useState(0);
  const [starCount, setStarCount] = useState(0);
  const [shieldActive, setShieldActive] = useState(false);
  const [dashUnlocked, setDashUnlocked] = useState(false);
  const [fireAmmo, setFireAmmo] = useState(level.levelNumber >= 10 ? 5 : 0);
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
    keysRef.current.jump = false;
    keysRef.current.fire = false;
    keysRef.current.dash = false;
    touchRef.current.left = false;
    touchRef.current.right = false;
    touchRef.current.jump = false;
    touchRef.current.fire = false;
    touchRef.current.dash = false;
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
      30,
    );
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    const w = buildWorld(level.levelNumber, level.seed, diff.lives, diff.speed);
    worldRef.current = w;
    setScore(0);
    setLives(diff.lives);
    setCombo(0);
    setStarCount(0);
    setShieldActive(false);
    setDashUnlocked(false);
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
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        keysRef.current.jump = true;
        if (e.code === 'Space' || e.code === 'ArrowUp') e.preventDefault();
      }
      if (e.code === 'KeyF') keysRef.current.fire = true;
      if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.dash = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        keysRef.current.jump = false;
      }
      if (e.code === 'KeyF') keysRef.current.fire = false;
      if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.dash = false;
      }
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
      const w = worldRef.current;
      const pal = readGamePalette();
      w.ended = true;
      let stars = 0;
      if (won) {
        stars = 1;
        if (
          w.score >= level.targetScore ||
          w.lives >= Math.max(2, diff.lives - 1) ||
          w.starCoinsCollected >= 2
        ) {
          stars = 2;
        }
        if (
          w.score >= level.targetScore &&
          (w.lives >= Math.max(2, diff.lives - 1) || w.starCoinsCollected >= 3)
        ) {
          stars = 3;
        }
        poolRef.current.confetti(w.flagX, GROUND_Y - 140, [pal.gold, pal.emerald, pal.cyan, pal.amber], 34);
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
      const pal = readGamePalette();
      const pan = panFromWorldX(w.px, w.camX);
      if (w.shield) {
        w.shield = false;
        w.invulnTimer = 1.4;
        setShieldActive(false);
        w.bannerText = 'Perisai Sains menyerap serangan!';
        w.bannerTimer = 2.0;
        addTrauma(w.juice, 0.35);
        triggerScreenFlash(w.juice, pal.cyan, 0.25);
        poolRef.current.ring(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.cyan, 56, 0.35);
        poolRef.current.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.cyan, 12, 160, 80, 5, 0.45, 'spark');
        playHit(pan);
        return;
      }
      w.lives -= 1;
      w.combo = 0;
      w.juice.fever = Math.max(0, w.juice.fever - 0.35);
      w.invulnTimer = 1.5;
      setLives(w.lives);
      setCombo(0);
      addTrauma(w.juice, 0.55);
      triggerScreenFlash(w.juice, pal.crimson, 0.32);
      triggerHitstop(w.juice, 0.045);
      impulseSquash(w.playerSquash, 1.32, 0.72);
      playHit(pan);
      poolRef.current.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.crimson, 14, 170, 180, 5, 0.45, 'spark');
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
        w.airDashUnlocked = true;
        w.airJumpsLeft = 1;
        setScore(w.score);
        setCombo(w.combo);
        setShieldActive(true);
        setFireAmmo(w.fireAmmo);
        setDashUnlocked(true);
        const feverTriggered = addFever(w.juice, 0.35, 8);
        if (feverTriggered) playFever();
        w.bannerText = `Tepat! Perisai + Api + Lompat Berganda & Dash (+${bonus})`;
        w.bannerTimer = 3.2;
        spawnPopup(w.juice, w.px + PLAYER_W * 0.5, w.py - 16, `+${bonus}`, pal.gold, 1.2);
        poolRef.current.ring(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.gold, 62, 0.42);
        poolRef.current.confetti(w.px + PLAYER_W * 0.5, w.py, [pal.gold, pal.emerald, pal.cyan], 16);
        playUnlock();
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
    keysRef.current.dash = false;
    touchRef.current.left = false;
    touchRef.current.right = false;
    touchRef.current.jump = false;
    touchRef.current.dash = false;
    setActiveGate(q);
  }, []);

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const w = worldRef.current;
      const pool = poolRef.current;
      const pal = readGamePalette();
      pool.update(dt);
      stepSquash(w.playerSquash, dt);

      // Step juice (decays shake/flash/popups regardless of hitstop)
      const inHitstop = stepJuice(w.juice, dt, 9);
      if (w.ended || w.pausedByGate || inHitstop) return;

      const speedFactor = relaxModeRef.current ? 0.75 : 1;
      const simDt = dt * speedFactor;

      if (w.bannerTimer > 0) w.bannerTimer = Math.max(0, w.bannerTimer - dt);
      if (w.invulnTimer > 0) w.invulnTimer = Math.max(0, w.invulnTimer - simDt);
      if (w.fireCooldown > 0) w.fireCooldown = Math.max(0, w.fireCooldown - simDt);
      if (w.dashCooldown > 0) w.dashCooldown = Math.max(0, w.dashCooldown - simDt);
      if (w.dashTimer > 0) w.dashTimer = Math.max(0, w.dashTimer - simDt);

      // Moving platforms
      const platElapsed = elapsed * speedFactor;
      for (const p of w.platforms) {
        const oldX = p.x;
        const oldY = p.y;
        p.x = p.baseX + Math.sin(platElapsed * p.speed + p.phase) * p.rangeX;
        p.y = p.baseY + Math.sin(platElapsed * p.speed + p.phase) * p.rangeY;
        p.dx = p.x - oldX;
        p.dy = p.y - oldY;
      }

      // Crumbling platforms state machine
      for (const cp of w.crumblingPlatforms) {
        if (cp.state === 'shaking') {
          cp.timer -= simDt;
          if (cp.timer <= 0) {
            cp.state = 'gone';
            cp.timer = 2.8;
            pool.burst(cp.x + cp.w * 0.5, cp.y + cp.h * 0.5, pal.brick, 10, 110, 260, 4, 0.45, 'square');
          }
        } else if (cp.state === 'gone') {
          cp.timer -= simDt;
          if (cp.timer <= 0) {
            cp.state = 'idle';
            cp.y = cp.originY;
            pool.ring(cp.x + cp.w * 0.5, cp.y + cp.h * 0.5, pal.emerald, 36, 0.3);
          }
        }
      }

      // Thermal/Acid vents cycle
      for (const v of w.vents) {
        v.timer = (v.timer + simDt) % v.cycle;
        const idleDur = Math.max(0.6, v.cycle - v.warnDuration - v.eruptDuration);
        if (v.timer < idleDur) {
          v.state = 'idle';
          v.warnSounded = false;
          v.eruptSounded = false;
        } else if (v.timer < idleDur + v.warnDuration) {
          v.state = 'warn';
          if (!v.warnSounded && Math.abs(v.x - w.px) < 420) {
            v.warnSounded = true;
            playTelegraph();
          }
        } else {
          v.state = 'erupt';
          if (!v.eruptSounded && Math.abs(v.x - w.px) < 440) {
            v.eruptSounded = true;
            playSplash(panFromWorldX(v.x, w.camX));
          }
        }
      }

      // Bump / spring animations
      for (const b of w.blocks) {
        if (b.bumpOffset > 0) b.bumpOffset = Math.max(0, b.bumpOffset - simDt * 55);
      }
      for (const s of w.springs) {
        if (s.compress > 0) s.compress = Math.max(0, s.compress - simDt * 32);
      }

      // Input state
      const moveLeft = keysRef.current.left || touchRef.current.left;
      const moveRight = keysRef.current.right || touchRef.current.right;
      const jumpHeld = keysRef.current.jump || touchRef.current.jump;
      const fireHeld = keysRef.current.fire || touchRef.current.fire;
      const dashHeld = keysRef.current.dash || touchRef.current.dash;

      const feverBoost = w.juice.feverActive ? 1.18 : 1;
      const maxSpeed = 256 * feverBoost;
      const accel = w.grounded ? 1950 : 1280;
      const friction = w.grounded ? 1650 : 420;

      // Air-Dash trigger (unlocked by Science Gate)
      if (dashHeld && w.airDashUnlocked && w.dashCooldown <= 0 && w.dashTimer <= 0) {
        w.dashTimer = 0.16;
        w.dashCooldown = 0.95;
        w.pvx = w.facing * 520;
        w.pvy = 0;
        impulseSquash(w.playerSquash, 1.38, 0.72);
        pool.ring(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.cyan, 44, 0.28);
        pool.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H * 0.5, pal.mintGlow, 10, 120, 0, 4, 0.3, 'spark');
        playDash(panFromWorldX(w.px, w.camX));
      }

      if (w.dashTimer > 0) {
        pool.spawn(
          w.px + PLAYER_W * 0.5,
          w.py + PLAYER_H * 0.5,
          -w.facing * 80,
          (Math.random() - 0.5) * 40,
          w.juice.feverActive ? pal.gold : pal.cyan,
          5,
          0.22,
          0,
          'circle',
          0.12,
        );
      } else if (moveLeft && !moveRight) {
        w.pvx = Math.max(-maxSpeed, w.pvx - accel * simDt);
        w.facing = -1;
      } else if (moveRight && !moveLeft) {
        w.pvx = Math.min(maxSpeed, w.pvx + accel * simDt);
        w.facing = 1;
      } else {
        if (w.pvx > 0) w.pvx = Math.max(0, w.pvx - friction * simDt);
        if (w.pvx < 0) w.pvx = Math.min(0, w.pvx + friction * simDt);
      }

      // Running dust puffs
      if (w.grounded && Math.abs(w.pvx) > 90) {
        w.dustTimer -= simDt;
        if (w.dustTimer <= 0) {
          w.dustTimer = 0.09;
          pool.spawn(
            w.px + PLAYER_W * 0.5 - w.facing * 8,
            w.py + PLAYER_H - 2,
            -w.facing * (25 + Math.random() * 20),
            -18 - Math.random() * 22,
            pal.panel,
            4,
            0.3,
            -20,
            'circle',
            0.14,
          );
        }
      }

      // Fireball shot
      if (fireHeld && w.fireAmmo > 0 && w.fireCooldown <= 0) {
        w.fireAmmo -= 1;
        w.fireCooldown = 0.28;
        setFireAmmo(w.fireAmmo);
        w.fireballs.push({
          x: w.px + (w.facing === 1 ? PLAYER_W + 4 : -4),
          y: w.py + PLAYER_H * 0.45,
          vx: w.facing * 440,
          vy: -60,
          r: 7,
          life: 2.2,
        });
        playLaser(panFromWorldX(w.px, w.camX));
      }

      // Coyote time & jump buffer
      if (w.grounded) {
        w.coyoteTimer = 0.1;
        if (w.airDashUnlocked) w.airJumpsLeft = 1;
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
        w.pvy = w.isBossLevel ? -500 : -542;
        w.grounded = false;
        w.coyoteTimer = 0;
        w.jumpBufferTimer = 0;
        impulseSquash(w.playerSquash, 0.76, 1.32);
        playJump(panFromWorldX(w.px, w.camX));
        pool.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H, pal.skyBottom, 6, 70, 120, 3.5, 0.26);
      } else if (jumpJustPressed && !w.grounded && w.airJumpsLeft > 0) {
        w.airJumpsLeft -= 1;
        w.pvy = -490;
        impulseSquash(w.playerSquash, 0.72, 1.36);
        pool.ring(w.px + PLAYER_W * 0.5, w.py + PLAYER_H, pal.emerald, 36, 0.26);
        playBounce(panFromWorldX(w.px, w.camX));
      }

      // Variable jump height on release
      if (!jumpHeld && w.jumpHeldPrev && w.pvy < -220) {
        w.pvy *= 0.55;
      }
      w.jumpHeldPrev = jumpHeld;

      // Apply gravity (suppressed during air-dash)
      if (w.dashTimer <= 0) {
        w.pvy = Math.min(720, w.pvy + w.gravity * simDt);
      }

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
      w.wasGrounded = w.grounded;
      w.py += w.pvy * simDt;
      w.grounded = false;
      const pRectV: Rect = { x: w.px, y: w.py, w: PLAYER_W, h: PLAYER_H };

      for (const seg of w.groundSegs) {
        if (rectsOverlap(pRectV, seg) && w.pvy >= 0 && prevBottom <= seg.y + 18) {
          w.py = seg.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          pRectV.y = w.py;
        }
      }

      for (const pipe of w.pipes) {
        if (rectsOverlap(pRectV, pipe) && w.pvy >= 0 && prevBottom <= pipe.y + 16) {
          w.py = pipe.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          pRectV.y = w.py;
        }
      }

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

      // High-route aerial platforms (one-way)
      for (const ap of w.aerialPlatforms) {
        if (rectsOverlap(pRectV, ap) && w.pvy >= 0 && prevBottom <= ap.y + 14) {
          w.py = ap.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          pRectV.y = w.py;
        }
      }

      // Crumbling platforms (one-way, triggers 0.6s shake countdown)
      for (const cp of w.crumblingPlatforms) {
        if (cp.state === 'gone') continue;
        if (rectsOverlap(pRectV, cp) && w.pvy >= 0 && prevBottom <= cp.y + 14) {
          w.py = cp.y - PLAYER_H;
          w.pvy = 0;
          w.grounded = true;
          pRectV.y = w.py;
          if (cp.state === 'idle') {
            cp.state = 'shaking';
            cp.timer = 0.6;
            playHit(panFromWorldX(cp.x, w.camX));
          }
        }
      }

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
            impulseSquash(w.playerSquash, 1.24, 0.8);
            if (b.kind === 'question') {
              b.kind = 'used';
              pool.ring(b.x + b.w * 0.5, b.y + b.h * 0.5, pal.gold, 48, 0.35);
              pool.burst(b.x + b.w * 0.5, b.y, pal.gold, 12, 140, 160, 4, 0.45, 'star');
              triggerQuestionGate();
            } else {
              playHit(panFromWorldX(b.x, w.camX));
              pool.burst(b.x + b.w * 0.5, b.y + b.h * 0.5, pal.brick, 6, 95, 260, 4, 0.35, 'square');
            }
          }
          pRectV.y = w.py;
        }
      }

      if (w.grounded && !w.wasGrounded) {
        impulseSquash(w.playerSquash, 1.3, 0.74);
        pool.burst(w.px + PLAYER_W * 0.5, w.py + PLAYER_H, pal.panel, 4, 55, 80, 3, 0.22);
      }

      // Springs
      for (const sp of w.springs) {
        if (rectsOverlap(pRectV, sp) && w.pvy >= 0) {
          w.py = sp.y - PLAYER_H;
          w.pvy = -675;
          w.grounded = false;
          sp.compress = 8;
          impulseSquash(w.playerSquash, 0.68, 1.44);
          pool.ring(sp.x + sp.w * 0.5, sp.y, pal.emerald, 42, 0.3);
          playBounce(panFromWorldX(sp.x, w.camX));
          pool.burst(sp.x + sp.w * 0.5, sp.y, pal.emerald, 10, 130, 140, 4, 0.38, 'spark');
        }
      }

      // Thermal vent plume collision
      const playerHitBox: Rect = { x: w.px + 2, y: w.py + 2, w: PLAYER_W - 4, h: PLAYER_H - 2 };
      for (const v of w.vents) {
        if (v.state === 'erupt') {
          const plumeRect: Rect = {
            x: v.x + 3,
            y: GROUND_Y - v.maxHeight,
            w: v.w - 6,
            h: v.maxHeight,
          };
          if (rectsOverlap(playerHitBox, plumeRect)) {
            damagePlayer(w);
          }
        }
      }

      // Pit fall check
      if (w.py > GAME_HEIGHT + 40) {
        w.lives -= 1;
        w.combo = 0;
        w.juice.fever = Math.max(0, w.juice.fever - 0.35);
        setLives(w.lives);
        setCombo(0);
        addTrauma(w.juice, 0.5);
        triggerScreenFlash(w.juice, pal.crimson, 0.28);
        playSplash(panFromWorldX(w.px, w.camX));
        if (w.lives <= 0) {
          finishRun(false);
          return;
        }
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

      // Coins (with subtle Fever magnet pull!)
      const magnetR = w.juice.feverActive ? 132 : 0;
      for (const c of w.coins) {
        if (c.collected) continue;
        const pcx = w.px + PLAYER_W * 0.5;
        const pcy = w.py + PLAYER_H * 0.5;
        const dx = pcx - c.x;
        const dy = pcy - c.y;
        const dist = Math.hypot(dx, dy);
        if (magnetR > 0 && dist < magnetR && dist > 1) {
          c.x += (dx / dist) * 290 * simDt;
          c.y += (dy / dist) * 290 * simDt;
        }
        if (dist <= c.r + 18) {
          c.collected = true;
          w.coinsCollected += 1;
          const pts = Math.round(25 * diff.scoreMultiplier * (w.juice.feverActive ? 1.5 : 1));
          w.score += pts;
          setScore(w.score);
          const gotFever = addFever(w.juice, 0.08, 8);
          if (gotFever) {
            playFever();
            spawnPopup(w.juice, pcx, pcy - 28, 'DEMAM SAINS!', pal.fever, 1.3);
          }
          playCoin(panFromWorldX(c.x, w.camX));
          pool.burst(c.x, c.y, pal.gold, 6, 95, 110, 3, 0.32, 'star');
        }
      }

      // Secret Science Star Coins (3 per level)
      for (const sc of w.starCoins) {
        if (sc.collected) continue;
        const pcx = w.px + PLAYER_W * 0.5;
        const pcy = w.py + PLAYER_H * 0.5;
        const dx = pcx - sc.x;
        const dy = pcy - sc.y;
        const dist = Math.hypot(dx, dy);
        if (w.juice.feverActive && dist < 150 && dist > 1) {
          sc.x += (dx / dist) * 240 * simDt;
          sc.y += (dy / dist) * 240 * simDt;
        }
        if (dist <= sc.r + 20) {
          sc.collected = true;
          w.starCoinsCollected += 1;
          const pts = Math.round(300 * diff.scoreMultiplier);
          w.score += pts;
          w.combo += 1;
          setScore(w.score);
          setCombo(w.combo);
          setStarCount(w.starCoinsCollected);
          const gotFever = addFever(w.juice, 0.35, 8);
          if (gotFever) playFever();
          playUnlock();
          pool.ring(sc.x, sc.y, pal.gold, 56, 0.42);
          pool.confetti(sc.x, sc.y, [pal.gold, pal.emerald, pal.cyan, pal.amber], 18);
          spawnPopup(w.juice, sc.x, sc.y - 16, `BINTANG +${pts}!`, pal.gold, 1.25);
          w.bannerText = `Bintang Sains ${w.starCoinsCollected}/3 ditemui!`;
          w.bannerTimer = 2.4;
        }
      }

      // Fireballs update & collisions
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
          // Hit ground enemies & bosses
          for (const e of w.enemies) {
            if (!e.alive || e.hurtTimer > 0) continue;
            if (rectsOverlap(fbRect, e)) {
              remove = true;
              e.hp -= 1;
              e.hurtTimer = 0.28;
              const isBoss = e.kind === 'boss' || e.kind === 'mini-boss';
              pool.burst(fb.x, fb.y, pal.amber, 12, 160, 160, 4, 0.4, 'spark');
              if (e.hp <= 0) {
                e.alive = false;
                e.squashTimer = 0.35;
                const pts = Math.round((e.kind === 'boss' ? 450 : e.kind === 'mini-boss' ? 280 : 120) * diff.scoreMultiplier);
                w.score += pts;
                w.combo += 1;
                setScore(w.score);
                setCombo(w.combo);
                if (isBoss) {
                  w.bossDefeated = true;
                  addTrauma(w.juice, 0.72);
                  triggerHitstop(w.juice, 0.06);
                  triggerScreenFlash(w.juice, pal.gold, 0.35);
                  pool.confetti(e.x + e.w * 0.5, e.y + e.h * 0.5, [pal.gold, pal.cyan, pal.emerald], 26);
                  w.bannerText = `${e.kind === 'boss' ? 'Raksasa Karbon' : 'Pengawal Mini'} Tumbang! Mara ke Bendera!`;
                  w.bannerTimer = 3.2;
                  playBossHit();
                  playCorrect();
                } else {
                  playCombo(w.combo, panFromWorldX(e.x, w.camX));
                }
                spawnPopup(w.juice, e.x + e.w * 0.5, e.y, `+${pts}`, pal.emerald, 1.1);
              } else {
                addTrauma(w.juice, 0.35);
                triggerHitstop(w.juice, 0.048);
                pool.ring(e.x + e.w * 0.5, e.y + e.h * 0.5, pal.amber, 50, 0.32);
                w.bannerText = `Kena tepat! Baki HP: ${e.hp}`;
                w.bannerTimer = 1.8;
                playBossHit();
              }
              break;
            }
          }
          // Hit aerial drones
          if (!remove) {
            for (const d of w.drones) {
              if (!d.alive) continue;
              if (Math.hypot(fb.x - d.x, fb.y - d.y) <= d.r + fb.r + 3) {
                remove = true;
                d.alive = false;
                d.squashTimer = 0.3;
                w.combo += 1;
                const pts = Math.round(140 * diff.scoreMultiplier);
                w.score += pts;
                setScore(w.score);
                setCombo(w.combo);
                pool.ring(d.x, d.y, pal.violet, 42, 0.32);
                pool.burst(d.x, d.y, pal.violet, 10, 140, 80, 4, 0.4, 'spark');
                spawnPopup(w.juice, d.x, d.y - 10, `+${pts}`, pal.cyan, 1.1);
                playCombo(w.combo, panFromWorldX(d.x, w.camX));
                break;
              }
            }
          }
        }
        if (remove) w.fireballs.splice(i, 1);
      }

      // Aerial Drones update & collision
      for (const d of w.drones) {
        if (d.squashTimer > 0) d.squashTimer = Math.max(0, d.squashTimer - simDt);
        if (!d.alive) continue;
        d.x += d.vx * simDt;
        if (d.x < d.minX) {
          d.x = d.minX;
          d.vx = Math.abs(d.vx);
        } else if (d.x > d.maxX) {
          d.x = d.maxX;
          d.vx = -Math.abs(d.vx);
        }
        d.y = d.baseY + Math.sin(elapsed * 3.1 + d.phase) * 16;

        const dBox: Rect = { x: d.x - d.r, y: d.y - d.r, w: d.r * 2, h: d.r * 2 };
        if (rectsOverlap(playerHitBox, dBox)) {
          const isStomp = w.pvy > 0 && prevBottom <= d.y + 8;
          if (isStomp) {
            d.alive = false;
            d.squashTimer = 0.35;
            w.pvy = -440;
            w.combo += 1;
            const pts = Math.round(150 * diff.scoreMultiplier);
            w.score += pts;
            setScore(w.score);
            setCombo(w.combo);
            const gotFever = addFever(w.juice, 0.28, 8);
            if (gotFever) playFever();
            impulseSquash(w.playerSquash, 1.38, 0.68);
            triggerHitstop(w.juice, 0.048);
            addTrauma(w.juice, 0.28);
            pool.ring(d.x, d.y, pal.violet, 46, 0.34);
            pool.burst(d.x, d.y, pal.gold, 10, 150, 120, 4, 0.4, 'star');
            spawnPopup(w.juice, d.x, d.y - 12, `+${pts}`, pal.gold, 1.15);
            playCombo(w.combo, panFromWorldX(d.x, w.camX));
          } else {
            damagePlayer(w);
          }
        }
      }

      // Boss Orbs update & collision
      for (let i = w.bossOrbs.length - 1; i >= 0; i -= 1) {
        const orb = w.bossOrbs[i];
        orb.life -= simDt;
        orb.vy += 680 * simDt;
        orb.x += orb.vx * simDt;
        orb.y += orb.vy * simDt;
        if (orb.y + orb.r >= GROUND_Y) {
          pool.ring(orb.x, GROUND_Y - 2, pal.amber, 38, 0.28);
          pool.burst(orb.x, GROUND_Y - 4, pal.crimson, 8, 120, 180, 4, 0.34, 'spark');
          playSplash(panFromWorldX(orb.x, w.camX));
          w.bossOrbs.splice(i, 1);
          continue;
        }
        const orbBox: Rect = { x: orb.x - orb.r, y: orb.y - orb.r, w: orb.r * 2, h: orb.r * 2 };
        if (rectsOverlap(playerHitBox, orbBox)) {
          w.bossOrbs.splice(i, 1);
          damagePlayer(w);
          continue;
        }
        if (orb.life <= 0) w.bossOrbs.splice(i, 1);
      }

      // Boss Shockwaves update & collision
      for (let i = w.bossShockwaves.length - 1; i >= 0; i -= 1) {
        const sw = w.bossShockwaves[i];
        sw.x += sw.vx * simDt;
        sw.life -= simDt;
        const swBox: Rect = { x: sw.x - sw.r, y: sw.y - sw.r, w: sw.r * 2, h: sw.r };
        if (rectsOverlap(playerHitBox, swBox)) {
          w.bossShockwaves.splice(i, 1);
          damagePlayer(w);
          continue;
        }
        if (sw.life <= 0 || sw.x < w.arenaStartX - 20 || sw.x > w.flagX + 40) {
          w.bossShockwaves.splice(i, 1);
        }
      }

      // Update enemies & Boss state machine
      for (const e of w.enemies) {
        if (e.squashTimer > 0) e.squashTimer = Math.max(0, e.squashTimer - simDt);
        if (e.hurtTimer > 0) e.hurtTimer = Math.max(0, e.hurtTimer - simDt);
        if (!e.alive) continue;

        if (e.kind === 'boss') {
          const enraged = e.hp <= 1;
          const playerInArena = w.px > w.arenaStartX - 180;
          if (!playerInArena) {
            e.x += e.vx * 0.4 * simDt;
            if (e.x <= e.minX) e.vx = Math.abs(e.vx);
            if (e.x + e.w >= e.maxX) e.vx = -Math.abs(e.vx);
          } else if (e.attackState === 'patrol') {
            e.x += e.vx * (enraged ? 1.35 : 1) * simDt;
            if (e.x <= e.minX) {
              e.x = e.minX;
              e.vx = Math.abs(e.vx);
            } else if (e.x + e.w >= e.maxX) {
              e.x = e.maxX - e.w;
              e.vx = -Math.abs(e.vx);
            }
            e.attackCooldown -= simDt;
            if (e.attackCooldown <= 0) {
              const pat = e.attackPatternIndex % 3;
              e.attackPatternIndex += 1;
              if (pat === 0) {
                // Attack 1: Telegraphed Charge Dash
                e.attackState = 'charge-warn';
                e.attackTimer = 0.85;
                e.chargeDir = w.px < e.x ? -1 : 1;
                e.chargeLaneX = e.chargeDir === -1 ? e.minX : e.x;
                e.chargeLaneW = e.chargeDir === -1 ? e.x + e.w - e.minX : e.maxX - e.x;
                playTelegraph();
                w.bannerText = 'AMARAN: Bos sedang mengumpul tenaga serbu!';
                w.bannerTimer = 1.6;
              } else if (pat === 1) {
                // Attack 2: Lobbed Energy Orbs with landing markers
                e.attackState = 'orb-cast';
                e.attackTimer = 0.65;
                const targets = [-140, 0, 140];
                for (const offset of targets) {
                  const tx = Math.max(e.minX, Math.min(e.maxX + 40, w.px + offset));
                  const flightT = 1.05;
                  const vx = (tx - (e.x + e.w * 0.5)) / flightT;
                  const vy = -0.5 * 680 * flightT;
                  w.bossOrbs.push({
                    x: e.x + e.w * 0.5,
                    y: e.y + 8,
                    vx,
                    vy,
                    r: 10,
                    targetX: tx,
                    life: 2.0,
                  });
                }
                playTelegraph();
                pool.ring(e.x + e.w * 0.5, e.y + 8, pal.amber, 54, 0.36);
              } else {
                // Attack 3: Jump Shockwave (faster/stronger when enraged!)
                e.attackState = 'jump-warn';
                e.attackTimer = enraged ? 0.45 : 0.65;
                playTelegraph();
              }
            }
          } else if (e.attackState === 'charge-warn') {
            e.attackTimer -= simDt;
            // Ancang pull-back
            e.x = Math.max(e.minX, Math.min(e.maxX - e.w, e.x - e.chargeDir * 18 * simDt));
            if (e.attackTimer <= 0) {
              e.attackState = 'charging';
              e.attackTimer = 0.65;
              playDash(panFromWorldX(e.x, w.camX));
            }
          } else if (e.attackState === 'charging') {
            e.attackTimer -= simDt;
            e.x += e.chargeDir * (enraged ? 340 : 285) * simDt;
            pool.spawn(e.x + e.w * 0.5, e.y + e.h - 6, -e.chargeDir * 80, -30, pal.crimson, 5, 0.25, 0, 'spark');
            if (e.x <= e.minX || e.x + e.w >= e.maxX || e.attackTimer <= 0) {
              e.x = Math.max(e.minX, Math.min(e.maxX - e.w, e.x));
              e.attackState = 'patrol';
              e.attackCooldown = enraged ? 1.45 : 2.1;
              addTrauma(w.juice, 0.4);
              playBossHit();
            }
          } else if (e.attackState === 'orb-cast') {
            e.attackTimer -= simDt;
            if (e.attackTimer <= 0) {
              e.attackState = 'patrol';
              e.attackCooldown = enraged ? 1.4 : 2.0;
            }
          } else if (e.attackState === 'jump-warn') {
            e.attackTimer -= simDt;
            if (e.attackTimer <= 0) {
              e.attackState = 'jumping';
              e.vy = enraged ? -520 : -450;
              playJump(panFromWorldX(e.x, w.camX));
            }
          } else if (e.attackState === 'jumping') {
            e.vy += 1150 * simDt;
            e.y += e.vy * simDt;
            if (e.y >= e.baseY) {
              e.y = e.baseY;
              e.vy = 0;
              e.attackState = 'patrol';
              e.attackCooldown = enraged ? 1.35 : 2.1;
              addTrauma(w.juice, 0.65);
              triggerScreenFlash(w.juice, pal.amber, 0.22);
              playBossHit();
              pool.ring(e.x + e.w * 0.5, GROUND_Y - 4, pal.crimson, 72, 0.36);
              const waveSpeed = enraged ? 225 : 175;
              w.bossShockwaves.push(
                { x: e.x, y: GROUND_Y - 12, vx: -waveSpeed, r: 12, life: 2.2 },
                { x: e.x + e.w, y: GROUND_Y - 12, vx: waveSpeed, r: 12, life: 2.2 },
              );
            }
          }
        } else {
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
        }

        if (rectsOverlap(playerHitBox, e)) {
          const isStomp = w.pvy > 0 && prevBottom <= e.y + (e.kind === 'boss' ? 30 : e.kind === 'mini-boss' ? 24 : 18);
          if (isStomp && e.hurtTimer <= 0) {
            w.pvy = -410;
            w.py = e.y - PLAYER_H;
            e.hp -= 1;
            e.hurtTimer = 0.68;
            impulseSquash(w.playerSquash, 1.38, 0.66);
            triggerHitstop(w.juice, e.kind === 'boss' || e.kind === 'mini-boss' ? 0.06 : 0.048);
            addTrauma(w.juice, e.kind === 'boss' ? 0.58 : 0.28);
            if (e.hp <= 0) {
              e.alive = false;
              e.squashTimer = 0.4;
              w.combo += 1;
              const pts = Math.round(
                (e.kind === 'boss' ? 450 : e.kind === 'mini-boss' ? 280 : 100) *
                  Math.min(3, w.combo) *
                  0.6 *
                  diff.scoreMultiplier,
              );
              w.score += pts;
              setScore(w.score);
              setCombo(w.combo);
              const gotFever = addFever(w.juice, 0.3, 8);
              if (gotFever) {
                playFever();
                spawnPopup(w.juice, e.x + e.w * 0.5, e.y - 34, 'DEMAM SAINS!', pal.fever, 1.3);
              }
              spawnPopup(w.juice, e.x + e.w * 0.5, e.y - 8, `+${pts}`, pal.gold, 1.15);
              pool.ring(e.x + e.w * 0.5, e.y + e.h * 0.5, pal.gold, 48, 0.36);
              pool.burst(e.x + e.w * 0.5, e.y + e.h * 0.5, pal.gold, 12, 160, 180, 4, 0.42, 'star');
              if (e.kind === 'boss' || e.kind === 'mini-boss') {
                w.bossDefeated = true;
                triggerScreenFlash(w.juice, pal.gold, 0.32);
                pool.confetti(e.x + e.w * 0.5, e.y, [pal.gold, pal.emerald, pal.cyan], 26);
                w.bannerText = `${e.kind === 'boss' ? 'Raksasa Karbon' : 'Pengawal Mini'} Tumbang! Sentuh Bendera!`;
                w.bannerTimer = 3.2;
                playBossHit();
                playCorrect();
              } else {
                playCombo(w.combo, panFromWorldX(e.x, w.camX));
              }
            } else {
              triggerScreenFlash(w.juice, pal.cyan, 0.22);
              pool.ring(e.x + e.w * 0.5, e.y + 12, pal.cyan, 56, 0.34);
              w.bannerText = `Pijak tepat! Baki HP: ${e.hp}`;
              w.bannerTimer = 1.8;
              pool.burst(e.x + e.w * 0.5, e.y + 8, pal.cyan, 12, 160, 140, 5, 0.42, 'spark');
              playBossHit();
            }
          } else if (e.hurtTimer <= 0) {
            damagePlayer(w);
          }
        }
      }

      // Flagpole win condition
      if (w.px + PLAYER_W >= w.flagX - 8 && w.px <= w.flagX + 26) {
        if (!w.bossDefeated) {
          w.bannerText = 'Kalahkan penjaga dahulu untuk menaikkan bendera!';
          w.bannerTimer = 2.0;
          w.px = w.flagX - PLAYER_W - 14;
          w.pvx = -120;
        } else {
          w.flagSlide = 1;
          const finishBonus = Math.round(150 * diff.scoreMultiplier + w.starCoinsCollected * 100);
          w.score += finishBonus;
          setScore(w.score);
          finishRun(true);
        }
      }

      // Scarf trail kinematics (5-node flowing physics)
      const anchorX = w.px + PLAYER_W * 0.5 - w.facing * 6;
      const anchorY = w.py + 16;
      if (w.scarfPts.length > 0) {
        w.scarfPts[0].x = anchorX;
        w.scarfPts[0].y = anchorY;
        for (let i = 1; i < w.scarfPts.length; i += 1) {
          const prev = w.scarfPts[i - 1];
          const cur = w.scarfPts[i];
          const wave = Math.sin(elapsed * 14 - i * 0.9) * 2.2;
          const tx = prev.x - w.facing * 5.2;
          const ty = prev.y + wave;
          cur.x += (tx - cur.x) * Math.min(1, dt * 18);
          cur.y += (ty - cur.y) * Math.min(1, dt * 18);
        }
      }

      // Smooth run cycle & velocity camera look-ahead
      if (Math.abs(w.pvx) > 15 && w.grounded) {
        w.runCycle += dt * (Math.abs(w.pvx) * 0.06);
      }
      const targetLook = Math.max(-72, Math.min(115, w.pvx * 0.42));
      w.camLookAhead += (targetLook - w.camLookAhead) * Math.min(1, dt * 4.5);
      const targetCam = Math.max(
        0,
        Math.min(w.worldWidth - GAME_WIDTH, w.px + w.camLookAhead - GAME_WIDTH * 0.36),
      );
      w.camX += (targetCam - w.camX) * Math.min(1, dt * 8);
    },
    [damagePlayer, diff.scoreMultiplier, finishRun, triggerQuestionGate],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const w = worldRef.current;
      const pal = readGamePalette();
      const biome = getBiomeColors(level.biomeKey, pal);
      const atm = getBiomeAtmosphere(level.biomeKey, pal);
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

      // 1. Multi-stop atmospheric sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, atm.skyTop);
      skyGrad.addColorStop(0.55, atm.skyMid);
      skyGrad.addColorStop(1, atm.skyBottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Ambient biome particles (drifting pollen/spores/bubbles/stars)
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // 3. Sky props (organic clouds or glowing stars)
      for (const s of w.skyProps) {
        const sx = s.x - w.camX * 0.22;
        if (sx < -60 || sx > width + 60) continue;
        if (isNightBiome) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3 + s.x);
          drawGlowOrb(ctx, sx, s.y, 1.8 + (s.size % 3) * 0.8, pal.gold, pal.cyan, 0.45 + pulse * 0.45);
        } else {
          ctx.globalAlpha = 0.72;
          ctx.fillStyle = pal.bgSurface;
          ctx.beginPath();
          ctx.arc(sx, s.y, s.size * 0.42, 0, Math.PI * 2);
          ctx.arc(sx + s.size * 0.34, s.y - s.size * 0.14, s.size * 0.36, 0, Math.PI * 2);
          ctx.arc(sx + s.size * 0.68, s.y, s.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // 4. Parallax hills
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

      // Apply trauma camera shake for world space
      ctx.save();
      ctx.translate(w.juice.shakeX, w.juice.shakeY);
      const camX = Math.floor(w.camX);

      // 5. Bubbling Pit Hazards matching biome (acid/lava/plasma ripples)
      const sortedSegs = [...w.groundSegs].sort((a, b) => a.x - b.x);
      for (let i = 0; i < sortedSegs.length - 1; i += 1) {
        const gapStart = sortedSegs[i].x + sortedSegs[i].w;
        const gapEnd = sortedSegs[i + 1].x;
        const sx = gapStart - camX;
        const gw = gapEnd - gapStart;
        if (gw <= 4 || sx + gw < -10 || sx > width + 10) continue;
        const topY = GROUND_Y + 26;
        const pts: Array<{ x: number; y: number }> = [];
        for (let k = 0; k <= 5; k += 1) {
          pts.push({
            x: sx + (gw * k) / 5,
            y: topY + Math.sin(elapsed * 5 + k * 1.4 + i) * 3.5,
          });
        }
        ctx.fillStyle = biome.hazard;
        ctx.globalAlpha = 0.55;
        ctx.fillRect(sx, topY, gw, GAME_HEIGHT - topY + 20);
        ctx.globalAlpha = 1;
        drawOrganicWavePath(ctx, pts, 8, biome.hazard, pal.gold, pal.panel, elapsed);
        // Rising bubbles
        for (let bi = 0; bi < 3; bi += 1) {
          const cycle = (elapsed * 0.7 + bi * 0.33 + i * 0.2) % 1;
          const bx = sx + ((bi + 0.5) / 3) * gw + Math.sin(elapsed * 4 + bi) * 5;
          const by = GROUND_Y + 58 - cycle * 36;
          ctx.globalAlpha = (1 - cycle) * 0.75;
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(bx, by, 2.5 + (1 - cycle) * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // 6. Ground segments + waving grass blades
      for (const seg of w.groundSegs) {
        const sx = seg.x - camX;
        if (sx + seg.w < -10 || sx > width + 10) continue;
        ctx.fillStyle = biome.ground;
        ctx.fillRect(sx, seg.y, seg.w, seg.h);
        ctx.fillStyle = biome.accent;
        ctx.fillRect(sx, seg.y, seg.w, 12);
        ctx.fillStyle = hudLight;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(sx, seg.y, seg.w, 3);
        ctx.globalAlpha = 1;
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
      // Waving grass blades
      ctx.strokeStyle = biome.accent;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (const gb of w.grassBlades) {
        const sx = gb.x - camX;
        if (sx < -10 || sx > width + 10) continue;
        const sway = Math.sin(elapsed * 3.4 + gb.phase) * 3.5;
        ctx.beginPath();
        ctx.moveTo(sx, GROUND_Y + 1);
        ctx.quadraticCurveTo(sx + sway * 0.5, GROUND_Y - gb.h * 0.5, sx + sway, GROUND_Y - gb.h);
        ctx.stroke();
      }

      // 7. Thermal / Acid Vent danger telegraphs & plumes
      for (const v of w.vents) {
        const sx = v.x - camX;
        if (sx + v.w < -20 || sx > width + 20) continue;
        // Vent nozzle base
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.roundRect(sx - 3, GROUND_Y - 12, v.w + 6, 14, 5);
        ctx.fill();
        ctx.fillStyle = v.state === 'erupt' ? pal.amber : v.state === 'warn' ? pal.crimson : biome.hazard;
        ctx.beginPath();
        ctx.roundRect(sx + 3, GROUND_Y - 9, v.w - 6, 5, 2);
        ctx.fill();
        if (v.state === 'warn') {
          const idleDur = Math.max(0.6, v.cycle - v.warnDuration - v.eruptDuration);
          const prog = Math.max(0, Math.min(1, (v.timer - idleDur) / v.warnDuration));
          drawDangerTelegraph(ctx, sx, GROUND_Y - v.maxHeight, v.w, v.maxHeight - 8, prog, pal.crimson, '!');
        } else if (v.state === 'erupt') {
          const grad = ctx.createLinearGradient(0, GROUND_Y - v.maxHeight, 0, GROUND_Y);
          grad.addColorStop(0, pal.gold);
          grad.addColorStop(0.55, pal.amber);
          grad.addColorStop(1, pal.crimson);
          ctx.fillStyle = grad;
          ctx.globalAlpha = 0.88;
          ctx.beginPath();
          ctx.roundRect(sx + 2, GROUND_Y - v.maxHeight, v.w - 4, v.maxHeight - 6, 12);
          ctx.fill();
          ctx.globalAlpha = 1;
          drawGlowOrb(ctx, sx + v.w * 0.5, GROUND_Y - v.maxHeight + 8, 12 + Math.sin(elapsed * 24) * 3, pal.gold, pal.crimson, 0.75);
        }
      }

      // 8. Moving platforms (rounded capsule silhouette)
      for (const p of w.platforms) {
        const sx = p.x - camX;
        if (sx + p.w < -10 || sx > width + 10) continue;
        drawCapsulePill(ctx, sx, p.y, p.w, p.h, biome.platform, pal.ink, 2);
        drawCapsulePill(ctx, sx + 8, p.y + 4, p.w - 16, 4, pal.gold);
      }

      // 9. High-route Aerial Bonus Platforms
      for (const ap of w.aerialPlatforms) {
        const sx = ap.x - camX;
        if (sx + ap.w < -10 || sx > width + 10) continue;
        const fill =
          ap.style === 'crystal' ? pal.cyan : ap.style === 'alloy' ? pal.violet : pal.emerald;
        drawCapsulePill(ctx, sx, ap.y, ap.w, ap.h, fill, pal.ink, 2);
        drawCapsulePill(ctx, sx + 8, ap.y + 3, ap.w - 16, 4, pal.panel);
      }

      // 10. Crumbling Platforms
      for (const cp of w.crumblingPlatforms) {
        if (cp.state === 'gone') continue;
        const sx = cp.x - camX;
        if (sx + cp.w < -10 || sx > width + 10) continue;
        const jitterX = cp.state === 'shaking' ? Math.sin(elapsed * 65) * 3 : 0;
        const jitterY = cp.state === 'shaking' ? Math.cos(elapsed * 55) * 1.5 : 0;
        drawCapsulePill(
          ctx,
          sx + jitterX,
          cp.y + jitterY,
          cp.w,
          cp.h,
          cp.state === 'shaking' ? pal.crimson : pal.amber,
          pal.ink,
          2,
        );
        // Crack lines
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx + jitterX + cp.w * 0.35, cp.y + jitterY + 2);
        ctx.lineTo(sx + jitterX + cp.w * 0.44, cp.y + jitterY + cp.h - 2);
        ctx.moveTo(sx + jitterX + cp.w * 0.68, cp.y + jitterY + 2);
        ctx.lineTo(sx + jitterX + cp.w * 0.6, cp.y + jitterY + cp.h - 2);
        ctx.stroke();
      }

      // 11. Lab Conduit Pipes
      for (const pipe of w.pipes) {
        const sx = pipe.x - camX;
        if (sx + pipe.w < -10 || sx > width + 10) continue;
        ctx.fillStyle = pal.emerald;
        ctx.fillRect(sx + 4, pipe.y + pipe.lipH, pipe.w - 8, pipe.h - pipe.lipH);
        ctx.fillStyle = pal.accentPrimary;
        ctx.fillRect(sx + pipe.w * 0.56, pipe.y + pipe.lipH, (pipe.w - 8) * 0.3, pipe.h - pipe.lipH);
        ctx.fillStyle = pal.emerald;
        ctx.beginPath();
        ctx.roundRect(sx, pipe.y, pipe.w, pipe.lipH, 5);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx + 4, pipe.y + pipe.lipH, pipe.w - 8, pipe.h - pipe.lipH);
        ctx.stroke();
      }

      // 12. Springs
      for (const sp of w.springs) {
        const sx = sp.x - camX;
        if (sx + sp.w < -10 || sx > width + 10) continue;
        const h = Math.max(6, sp.h - sp.compress);
        const y = sp.y + (sp.h - h);
        drawCapsulePill(ctx, sx, y, sp.w, 7, pal.amber, pal.ink, 1.5);
        ctx.fillStyle = pal.crimson;
        ctx.fillRect(sx + 5, y + 6, sp.w - 10, Math.max(2, h - 6));
      }

      // 13. Brick & Science Question blocks
      for (const b of w.blocks) {
        const sx = b.x - camX;
        if (sx + b.w < -10 || sx > width + 10) continue;
        const sy = b.y - b.bumpOffset;
        if (b.kind === 'question') {
          const pulse = 0.86 + 0.14 * Math.sin(elapsed * 6 + b.x);
          drawGlowOrb(ctx, sx + b.w * 0.5, sy + b.h * 0.5, b.w * 0.72, pal.gold, pal.amber, 0.25);
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.roundRect(sx, sy, b.w, b.h, 7);
          ctx.fill();
          ctx.fillStyle = hudLight;
          ctx.globalAlpha = 0.35;
          ctx.fillRect(sx + 4, sy + 3, b.w - 8, 4);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = pal.brick;
          ctx.lineWidth = 2.4;
          ctx.stroke();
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
          ctx.roundRect(sx, sy, b.w, b.h, 6);
          ctx.fill();
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.fillStyle = pal.brick;
          ctx.beginPath();
          ctx.roundRect(sx, sy, b.w, b.h, 5);
          ctx.fill();
          ctx.fillStyle = pal.amber;
          ctx.globalAlpha = 0.3;
          ctx.fillRect(sx + 3, sy + 2, b.w - 6, 4);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(sx, sy + b.h * 0.5);
          ctx.lineTo(sx + b.w, sy + b.h * 0.5);
          ctx.moveTo(sx + b.w * 0.5, sy);
          ctx.lineTo(sx + b.w * 0.5, sy + b.h * 0.5);
          ctx.stroke();
        }
      }

      // 14. Coins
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

      // 15. Secret Science Star Coins
      for (const sc of w.starCoins) {
        if (sc.collected) continue;
        const sx = sc.x - camX;
        if (sx < -30 || sx > width + 30) continue;
        const bob = Math.sin(elapsed * 3.8 + sc.phase) * 5;
        drawGlowOrb(ctx, sx, sc.y + bob, sc.r * 1.45, pal.gold, pal.fever, 0.45);
        drawStarShape(ctx, sx, sc.y + bob, sc.r + 2, sc.r * 0.46, 5, pal.gold, pal.amber, elapsed * 1.1 + sc.phase);
      }

      // 16. Flagpole finish
      const fx = w.flagX - camX;
      if (fx > -60 && fx < width + 80) {
        ctx.fillStyle = pal.inkMuted;
        ctx.fillRect(fx, GROUND_Y - 190, 7, 190);
        drawGlowOrb(ctx, fx + 3.5, GROUND_Y - 192, 13, pal.gold, pal.amber, 0.65);
        ctx.fillStyle = w.bossDefeated ? pal.emerald : pal.danger;
        ctx.beginPath();
        ctx.moveTo(fx + 7, GROUND_Y - 184);
        ctx.lineTo(fx + 54, GROUND_Y - 166 + Math.sin(elapsed * 6) * 3);
        ctx.lineTo(fx + 7, GROUND_Y - 148);
        ctx.closePath();
        ctx.fill();
        drawCapsulePill(ctx, fx - 14, GROUND_Y - 18, 35, 18, pal.brick, pal.ink, 1.5);
      }

      // 17. Aerial Spore / Bio-Drone enemies
      for (const d of w.drones) {
        if (!d.alive && d.squashTimer <= 0) continue;
        const sx = d.x - camX;
        if (sx < -30 || sx > width + 30) continue;
        const sy = d.y;
        const wing = Math.sin(elapsed * 18 + d.phase) * 7;
        drawGlowOrb(ctx, sx, sy, d.r * 1.3, pal.violet, pal.cyan, 0.25);
        // Fluttering translucent wings
        ctx.fillStyle = pal.cyan;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.ellipse(sx - d.r * 0.9, sy - 4 + wing * 0.4, 9, 5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(sx + d.r * 0.9, sy - 4 - wing * 0.4, 9, 5, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        // Core body
        ctx.fillStyle = pal.violet;
        ctx.beginPath();
        ctx.arc(sx, sy, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawExpressiveEyes(ctx, sx, sy - 1, d.r * 0.22, d.vx > 0 ? 1 : -1, 0, 'focused', pal.crimson, pal.bgSurface);
      }

      // 18. Boss Orbs & Landing Markers
      for (const orb of w.bossOrbs) {
        const tx = orb.targetX - camX;
        drawGlowOrb(ctx, tx, GROUND_Y - 4, 16, pal.crimson, pal.dangerLane, 0.55);
        const ox = orb.x - camX;
        drawGlowOrb(ctx, ox, orb.y, orb.r * 1.6, pal.gold, pal.crimson, 0.9);
      }

      // Boss ground shockwaves
      for (const sw of w.bossShockwaves) {
        const sx = sw.x - camX;
        drawGlowOrb(ctx, sx, sw.y, sw.r * 1.45, pal.gold, pal.crimson, 0.9);
      }

      // 19. Ground Enemies, Mini-Boss & Multi-Phase Boss
      for (const e of w.enemies) {
        if (!e.alive && e.squashTimer <= 0) continue;
        const sx = e.x - camX;
        if (sx + e.w < -40 || sx > width + 40) continue;

        // Boss charge danger lane telegraph
        if (e.kind === 'boss' && e.attackState === 'charge-warn') {
          const laneProg = Math.max(0, Math.min(1, 1 - e.attackTimer / 0.85));
          drawDangerTelegraph(
            ctx,
            e.chargeLaneX - camX,
            GROUND_Y - e.h - 4,
            e.chargeLaneW,
            e.h + 4,
            laneProg,
            pal.crimson,
            'SERBUAN!',
          );
        }

        if (e.hurtTimer > 0 && Math.floor(elapsed * 20) % 2 === 0) {
          ctx.globalAlpha = 0.55;
        }
        const drawH = e.alive ? e.h : Math.max(8, e.h * 0.35);
        const drawY = e.y + (e.h - drawH);

        if (e.kind === 'boss' || e.kind === 'mini-boss') {
          const enraged = e.hp <= 1;
          drawGlowOrb(
            ctx,
            sx + e.w * 0.5,
            drawY + drawH * 0.5,
            e.w * 0.72,
            enraged ? pal.crimson : pal.violet,
            enraged ? pal.amber : pal.violet,
            0.28,
          );
          ctx.fillStyle = enraged ? pal.crimson : pal.violet;
          ctx.beginPath();
          ctx.roundRect(sx, drawY, e.w, drawH, 16);
          ctx.fill();
          ctx.strokeStyle = pal.gold;
          ctx.lineWidth = 3;
          ctx.stroke();
          // Crown spikes
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.moveTo(sx + e.w * 0.14, drawY + 2);
          ctx.lineTo(sx + e.w * 0.3, drawY - 12);
          ctx.lineTo(sx + e.w * 0.5, drawY + 2);
          ctx.lineTo(sx + e.w * 0.7, drawY - 12);
          ctx.lineTo(sx + e.w * 0.86, drawY + 2);
          ctx.fill();
          drawExpressiveEyes(
            ctx,
            sx + e.w * 0.5,
            drawY + drawH * 0.42,
            e.kind === 'boss' ? 7 : 5,
            w.px < e.x ? -1 : 1,
            0,
            enraged ? 'hurt' : 'focused',
            pal.crimson,
            pal.bgSurface,
          );
          // HP bar above head
          const barW = e.w;
          drawCapsulePill(ctx, sx, drawY - 24, barW, 8, hudDark);
          if (e.hp > 0) {
            drawCapsulePill(ctx, sx + 1, drawY - 23, Math.max(4, (barW - 2) * (e.hp / e.maxHp)), 6, pal.crimson);
          }
        } else if (e.kind === 'kumbang-virus') {
          ctx.fillStyle = pal.cyan;
          ctx.beginPath();
          ctx.roundRect(sx, drawY, e.w, drawH, 12);
          ctx.fill();
          ctx.strokeStyle = hudDark;
          ctx.lineWidth = 2;
          ctx.stroke();
          drawCapsulePill(ctx, sx + 5, drawY + 5, e.w - 10, 6, pal.gold);
          drawExpressiveEyes(ctx, sx + e.w * 0.5, drawY + 19, 3.6, e.vx > 0 ? 1 : -1, 0, 'focused', hudDark, hudLight);
        } else {
          ctx.fillStyle = pal.crimson;
          ctx.beginPath();
          ctx.arc(sx + e.w * 0.5, drawY + drawH * 0.5, Math.min(e.w, drawH) * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = hudDark;
          ctx.lineWidth = 2;
          ctx.stroke();
          drawExpressiveEyes(ctx, sx + e.w * 0.5, drawY + drawH * 0.42, 3.6, e.vx > 0 ? 1 : -1, 0, 'focused', hudDark, hudLight);
        }
        ctx.globalAlpha = 1;
      }

      // 20. Fireballs
      for (const fb of w.fireballs) {
        drawGlowOrb(ctx, fb.x - camX, fb.y, fb.r * 1.6, pal.gold, pal.amber, 0.9);
      }

      // 21. Hero: Saintis Muda (organic rounded silhouette + squash spring + flowing scarf + blinking goggles)
      const px = w.px - camX;
      const py = w.py;
      const blink = w.invulnTimer > 0 && Math.floor(elapsed * 18) % 2 === 0;
      if (!blink) {
        // Multi-segment flowing scarf drawn behind hero
        if (w.scarfPts.length >= 2) {
          ctx.strokeStyle = w.juice.feverActive ? pal.fever : pal.gold;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(w.scarfPts[0].x - camX, w.scarfPts[0].y);
          for (let i = 1; i < w.scarfPts.length; i += 1) {
            ctx.lineTo(w.scarfPts[i].x - camX, w.scarfPts[i].y);
          }
          ctx.stroke();
        }

        // Fever golden aura
        if (w.juice.feverActive) {
          drawGlowOrb(ctx, px + PLAYER_W * 0.5, py + PLAYER_H * 0.5, 32 + Math.sin(elapsed * 14) * 4, pal.gold, pal.fever, 0.42);
        }

        // Shield bubble
        if (w.shield) {
          ctx.strokeStyle = pal.cyan;
          ctx.lineWidth = 3;
          ctx.globalAlpha = 0.72 + 0.24 * Math.sin(elapsed * 8);
          ctx.beginPath();
          ctx.arc(px + PLAYER_W * 0.5, py + PLAYER_H * 0.5, 25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Squash-and-stretch transform pivoted at feet
        ctx.save();
        ctx.translate(px + PLAYER_W * 0.5, py + PLAYER_H);
        ctx.scale(w.playerSquash.scaleX, w.playerSquash.scaleY);
        const hx = -PLAYER_W * 0.5;
        const hy = -PLAYER_H;

        // Rounded boots with stride
        const stride = w.grounded ? Math.sin(w.runCycle) * 4.5 : 3;
        drawCapsulePill(ctx, hx + 4 + stride, hy + PLAYER_H - 7, 9, 7, pal.brick, pal.ink, 1);
        drawCapsulePill(ctx, hx + PLAYER_W - 13 - stride, hy + PLAYER_H - 7, 9, 7, pal.brick, pal.ink, 1);

        // Pants
        ctx.fillStyle = pal.cyan;
        ctx.beginPath();
        ctx.roundRect(hx + 5, hy + 20, PLAYER_W - 10, 12, 5);
        ctx.fill();

        // Rounded lab-coat torso
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        ctx.roundRect(hx + 2, hy + 13, PLAYER_W - 4, 14, 7);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        // Emerald collar stripe
        drawCapsulePill(ctx, hx + 5, hy + 13, PLAYER_W - 10, 4, pal.emerald);

        // Head
        ctx.fillStyle = hudLight;
        ctx.beginPath();
        ctx.arc(hx + PLAYER_W * 0.5, hy + 9, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Science visor cap
        drawCapsulePill(ctx, hx + 3, hy - 1, PLAYER_W - 6, 7, pal.emerald, pal.ink, 1);
        drawCapsulePill(ctx, w.facing === 1 ? hx + 12 : hx - 1, hy + 2, 16, 4, pal.gold);

        // Expressive blinking goggles
        const heroMood = w.invulnTimer > 0.9 ? 'hurt' : w.juice.feverActive ? 'excited' : 'happy';
        drawExpressiveEyes(
          ctx,
          hx + PLAYER_W * 0.5 + w.facing * 2.2,
          hy + 9.2,
          3.1,
          w.facing,
          w.pvy < -100 ? -0.6 : w.pvy > 100 ? 0.6 : 0,
          heroMood,
          hudDark,
          pal.cyan,
        );
        ctx.restore();
      }

      // 22. Particles & floating popups
      poolRef.current.draw(ctx, camX, 0);
      drawPopups(ctx, w.juice, camX, 0);
      ctx.restore(); // End world-space shake

      // 23. Screen-space Vignette, Fever Banner, Progress & Star Counter
      drawScreenVignette(ctx, width, height, w.juice, w.lives <= 1 ? 0.55 : 0);

      // Top progress bar
      const progress = Math.max(0, Math.min(1, w.px / w.flagX));
      drawCapsulePill(ctx, 14, 12, 200, 20, pal.space, pal.panelBorder, 1.5);
      drawCapsulePill(ctx, 16, 14, Math.max(12, 196 * progress), 16, pal.accentPrimary);
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Jarak: ${Math.round(progress * 100)}%`, 24, 22);

      // 3 Secret Star Coins HUD icons
      for (let si = 0; si < 3; si += 1) {
        const filled = si < w.starCoinsCollected;
        drawStarShape(
          ctx,
          234 + si * 24,
          22,
          9,
          4.2,
          5,
          filled ? pal.gold : pal.inkMuted,
          filled ? pal.amber : pal.ink,
          0,
        );
      }

      // Fever Gauge Banner when filling or active
      if (w.juice.fever > 0.08 || w.juice.feverActive) {
        drawFeverBanner(ctx, width, 10, w.juice.fever, w.juice.feverActive, pal, elapsed);
      }

      if (w.bannerTimer > 0 && w.bannerText) {
        ctx.globalAlpha = Math.min(1, w.bannerTimer);
        drawCapsulePill(ctx, width * 0.5 - 208, 42, 416, 28, pal.space, pal.accentPrimary, 2);
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(w.bannerText, width * 0.5, 56);
        ctx.globalAlpha = 1;
      }
    },
    [level.biomeKey],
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

  const setTouchKey = (key: 'left' | 'right' | 'jump' | 'fire' | 'dash', value: boolean) => {
    if (value) unlockAudio();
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
      onOverlayChange={setOverlayOpen}
      levelProgress={levelProgress}
      activeGate={activeGate}
      onAnswerGate={handleAnswerGate}
      result={result}
      extraHud={
        <div className="inline-flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
            }}
          >
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{starCount}/3</span>
          </span>
          {shieldActive && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold"
              style={{
                backgroundColor: 'var(--theme-f2-soft)',
                color: 'var(--theme-f2)',
              }}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Perisai</span>
            </span>
          )}
          {dashUnlocked && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold"
              style={{
                backgroundColor: 'var(--theme-f1-soft)',
                color: 'var(--theme-f1)',
              }}
            >
              <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dash (E)</span>
            </span>
          )}
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold tabular-nums"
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
        <div className="flex w-full items-center justify-between gap-3">
          {/* Circular floating D-pad */}
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Gerak kiri"
              onPointerDown={() => setTouchKey('left', true)}
              onPointerUp={() => setTouchKey('left', false)}
              onPointerLeave={() => setTouchKey('left', false)}
              onPointerCancel={() => setTouchKey('left', false)}
              className="arcade-tactile-btn inline-flex h-12 w-12 items-center justify-center rounded-full cursor-pointer select-none touch-none transition-transform active:scale-95"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '2px solid var(--border-subtle)',
              }}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Gerak kanan"
              onPointerDown={() => setTouchKey('right', true)}
              onPointerUp={() => setTouchKey('right', false)}
              onPointerLeave={() => setTouchKey('right', false)}
              onPointerCancel={() => setTouchKey('right', false)}
              className="arcade-tactile-btn inline-flex h-12 w-12 items-center justify-center rounded-full cursor-pointer select-none touch-none transition-transform active:scale-95"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '2px solid var(--border-subtle)',
              }}
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Action Capsules: Dash / Fire / Jump */}
          <div className="inline-flex flex-wrap items-center gap-2">
            {dashUnlocked && (
              <button
                type="button"
                aria-label="Dash Angin"
                onPointerDown={() => setTouchKey('dash', true)}
                onPointerUp={() => setTouchKey('dash', false)}
                onPointerLeave={() => setTouchKey('dash', false)}
                onPointerCancel={() => setTouchKey('dash', false)}
                className="arcade-tactile-btn inline-flex h-11 items-center gap-1 rounded-full px-4 text-xs font-bold cursor-pointer select-none touch-none transition-transform active:scale-95"
                style={{
                  backgroundColor: 'var(--theme-f2-soft)',
                  color: 'var(--theme-f2)',
                  border: '2px solid var(--theme-f2)',
                }}
              >
                <Wind className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dash</span>
              </button>
            )}
            <button
              type="button"
              aria-label="Tembak Formula Api"
              disabled={fireAmmo <= 0}
              onPointerDown={() => setTouchKey('fire', true)}
              onPointerUp={() => setTouchKey('fire', false)}
              onPointerLeave={() => setTouchKey('fire', false)}
              onPointerCancel={() => setTouchKey('fire', false)}
              className="arcade-tactile-btn inline-flex h-11 items-center gap-1 rounded-full px-4 text-xs font-bold cursor-pointer select-none touch-none transition-transform active:scale-95 disabled:opacity-45"
              style={{
                backgroundColor: 'var(--theme-f3-soft)',
                color: 'var(--theme-f3)',
                border: '2px solid var(--theme-f3)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Api (F)</span>
            </button>
            <button
              type="button"
              aria-label="Lompat"
              onPointerDown={() => setTouchKey('jump', true)}
              onPointerUp={() => setTouchKey('jump', false)}
              onPointerLeave={() => setTouchKey('jump', false)}
              onPointerCancel={() => setTouchKey('jump', false)}
              className="arcade-tactile-btn inline-flex h-12 items-center gap-1.5 rounded-full px-5 text-xs font-extrabold cursor-pointer select-none touch-none transition-transform active:scale-95"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
                border: '2px solid var(--game-bezel-rim)',
              }}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>Lompat</span>
            </button>
          </div>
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
