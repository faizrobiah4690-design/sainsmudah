import { useCallback, useEffect, useRef, useState } from 'react';
import { HelpCircle, RotateCw, Star, Undo2 } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  useGameCanvas,
} from '../core/useGameCanvas';
import { getBiomeAtmosphere, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import {
  addTrauma,
  createAmbientField,
  createJuiceState,
  drawPopups,
  spawnPopup,
  stepJuice,
  triggerScreenFlash,
  updateAndDrawAmbient,
  type AmbientField,
  type JuiceState,
} from '../core/juice';
import {
  drawCapsulePill,
  drawGlowOrb,
  drawRoundedHex,
  drawStarShape,
} from '../core/visuals';
import { getLevelQuestions } from '../core/scienceFeed';
import {
  playCorrect,
  playLevelStart,
  playRotate,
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

const COLS = 10;
const ROWS = 6;
const CELL_W = 66;
const CELL_H = 60;
const GRID_X = 70;
const GRID_Y = 74;

// Directions: 0=Right, 1=Down, 2=Left, 3=Up
type Dir = 0 | 1 | 2 | 3;
type TileKind = 'empty' | 'wall' | 'emitter' | 'target' | 'mirror' | 'splitter' | 'prism' | 'line';

interface TileSpec {
  x: number;
  y: number;
  kind: TileKind;
  dir?: Dir;
  rot: 0 | 1;
  solvedRot?: 0 | 1;
  fixed?: boolean;
}

interface PuzzleLevelDef {
  mode: 'optics' | 'circuit' | 'sound' | 'transformer';
  telemetry: string;
  specBadge: string;
  parMoves: number;
  tiles: TileSpec[];
}

interface GridTile {
  kind: TileKind;
  dir: Dir;
  rot: 0 | 1;
  solvedRot: 0 | 1;
  fixed: boolean;
  lit: boolean;
  wasLit: boolean;
  hintFlash: number;
  displayAngle: number;
  angVel: number;
}

interface BeamSeg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  colorIdx: number;
}

interface HistoryEntry {
  x: number;
  y: number;
  prevRot: 0 | 1;
}

const DX: Record<Dir, number> = { 0: 1, 1: 0, 2: -1, 3: 0 };
const DY: Record<Dir, number> = { 0: 0, 1: 1, 2: 0, 3: -1 };

function reflectSlash(d: Dir): Dir {
  // '/' mirror: R<->U, D<->L
  if (d === 0) return 3;
  if (d === 3) return 0;
  if (d === 1) return 2;
  return 1;
}

function reflectBackslash(d: Dir): Dir {
  // '\' mirror: R<->D, U<->L
  if (d === 0) return 1;
  if (d === 1) return 0;
  if (d === 2) return 3;
  return 2;
}

function panFromX(x: number): number {
  return Math.max(-1, Math.min(1, (x / GAME_WIDTH) * 2 - 1));
}

export const PUZZLE_LEVELS: Record<number, PuzzleLevelDef> = {
  1: {
    mode: 'optics',
    telemetry: 'Hukum Pantulan: Sudut i = Sudut r',
    specBadge: 'λ 532nm',
    parMoves: 4,
    tiles: [
      { x: 1, y: 1, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 5, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 5, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
    ],
  },
  2: {
    mode: 'optics',
    telemetry: 'Pembiasan & Pantulan Koridor Kaca',
    specBadge: 'λ 488nm',
    parMoves: 6,
    tiles: [
      { x: 0, y: 4, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 4, y: 4, kind: 'wall', rot: 0, fixed: true },
      { x: 6, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 3, y: 4, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 3, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 5, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 5, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
    ],
  },
  3: {
    mode: 'optics',
    telemetry: 'Spektrum Prisma: 3 Alur Warna',
    specBadge: 'RGB 450-650nm',
    parMoves: 6,
    tiles: [
      { x: 1, y: 3, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 4, y: 3, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 4, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 6, y: 3, kind: 'prism', rot: 0, solvedRot: 1 },
      { x: 9, y: 3, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 1, kind: 'target', rot: 0, fixed: true },
      { x: 6, y: 5, kind: 'target', rot: 0, fixed: true },
    ],
  },
  4: {
    mode: 'circuit',
    telemetry: 'Litar Bersiri & Cabang: V = 6V | I = 0.5A | R = 12Ω',
    specBadge: '6V · 0.5A · 12Ω',
    parMoves: 7,
    tiles: [
      { x: 0, y: 1, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 1, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 7, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 7, y: 3, kind: 'line', rot: 0, solvedRot: 1 },
      { x: 7, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 4, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 2, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 1, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 5, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 2, y: 2, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  5: {
    mode: 'circuit',
    telemetry: 'Litar Selari: V = 12V | I = I1 + I2 = 2.0A | 6Ω',
    specBadge: '12V · 2.0A · 6Ω',
    parMoves: 8,
    tiles: [
      { x: 0, y: 2, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 6, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 7, y: 2, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 9, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 7, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'wall', rot: 0, fixed: true },
      { x: 5, y: 1, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  6: {
    mode: 'circuit',
    telemetry: 'Hukum Ohm: V = I x R (12V = 1.5A x 8Ω)',
    specBadge: '12V · 1.5A · 8Ω',
    parMoves: 9,
    tiles: [
      { x: 1, y: 0, kind: 'emitter', dir: 1, rot: 0, fixed: true },
      { x: 1, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 3, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 5, y: 2, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 5, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 8, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 7, y: 2, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 7, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 1, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 3, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 5, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 3, y: 0, kind: 'wall', rot: 0, fixed: true },
      { x: 9, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 8, y: 3, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  7: {
    mode: 'sound',
    telemetry: 'Gema Sonar: Pepejal > Cecair > Gas | 3 Pengesan',
    specBadge: '1480 m/s · 2kHz',
    parMoves: 9,
    tiles: [
      { x: 0, y: 2, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 2, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 2, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 5, y: 0, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 6, y: 2, kind: 'prism', rot: 0, solvedRot: 1 },
      { x: 9, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 6, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 1, y: 4, kind: 'wall', rot: 0, fixed: true },
      { x: 7, y: 1, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  8: {
    mode: 'circuit',
    telemetry: 'Suis AC Malaysia: 240V | 50Hz | Agihan 3 Fasa',
    specBadge: '240V · 50Hz AC',
    parMoves: 9,
    tiles: [
      { x: 0, y: 3, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 3, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 3, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 4, y: 5, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 5, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 5, kind: 'target', rot: 0, fixed: true },
      { x: 6, y: 3, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 9, y: 3, kind: 'target', rot: 0, fixed: true },
      { x: 6, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 8, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 1, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'wall', rot: 0, fixed: true },
      { x: 7, y: 2, kind: 'wall', rot: 0, fixed: true },
      { x: 8, y: 4, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  9: {
    mode: 'transformer',
    telemetry: 'Injak Naik: Vp/Vs = Np/Ns | 4 Gegelung Sasaran',
    specBadge: '12V→24V · 1:2',
    parMoves: 10,
    tiles: [
      { x: 0, y: 1, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 1, kind: 'prism', rot: 0, solvedRot: 1 },
      { x: 4, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 6, y: 1, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 6, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 8, y: 3, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 4, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 7, y: 4, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 7, y: 5, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 2, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 1, y: 4, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  10: {
    mode: 'transformer',
    telemetry: 'Grid Nasional: 132kV -> Kurang Haba I^2R',
    specBadge: '132kV · 4 Laluan',
    parMoves: 11,
    tiles: [
      { x: 0, y: 2, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 2, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 2, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 4, y: 0, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 7, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 6, y: 2, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 6, y: 1, kind: 'target', rot: 0, fixed: true },
      { x: 9, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 1, y: 4, kind: 'wall', rot: 0, fixed: true },
      { x: 3, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 7, y: 3, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  11: {
    mode: 'transformer',
    telemetry: 'Teras Fius Kuantum: 5 Sasaran | Prisma Berganda',
    specBadge: '500kV · KUANTUM',
    parMoves: 13,
    tiles: [
      { x: 0, y: 0, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 0, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 2, y: 2, kind: 'prism', rot: 0, solvedRot: 1 },
      { x: 5, y: 2, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 5, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 7, y: 0, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 7, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 9, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 3, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 5, y: 4, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 7, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 5, y: 5, kind: 'target', rot: 0, fixed: true },
      { x: 0, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 6, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 7, y: 3, kind: 'wall', rot: 0, fixed: true },
    ],
  },
};

export function buildGrid(levelNumber: number): { grid: GridTile[][]; def: PuzzleLevelDef } {
  const def = PUZZLE_LEVELS[levelNumber] ?? PUZZLE_LEVELS[1];
  const grid: GridTile[][] = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({
      kind: 'empty' as TileKind,
      dir: 0 as Dir,
      rot: 0 as 0 | 1,
      solvedRot: 0 as 0 | 1,
      fixed: true,
      lit: false,
      wasLit: false,
      hintFlash: 0,
      displayAngle: 0,
      angVel: 0,
    })),
  );
  for (const t of def.tiles) {
    grid[t.y][t.x] = {
      kind: t.kind,
      dir: t.dir ?? 0,
      rot: t.rot,
      solvedRot: t.solvedRot ?? t.rot,
      fixed: Boolean(t.fixed),
      lit: false,
      wasLit: false,
      hintFlash: 0,
      displayAngle: t.rot * (Math.PI / 2),
      angVel: 0,
    };
  }
  return { grid, def };
}

export function traceBeams(grid: GridTile[][]): {
  segments: BeamSeg[];
  targetsTotal: number;
  targetsLit: number;
  reflections: number;
  beamLength: number;
} {
  let targetsTotal = 0;
  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      grid[y][x].wasLit = grid[y][x].lit;
      grid[y][x].lit = false;
      if (grid[y][x].kind === 'target') targetsTotal += 1;
    }
  }

  const segments: BeamSeg[] = [];
  const visited = new Set<string>();
  const queue: Array<{ x: number; y: number; dir: Dir; colorIdx: number }> = [];
  let reflections = 0;

  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      if (grid[y][x].kind === 'emitter') {
        grid[y][x].lit = true;
        queue.push({ x, y, dir: grid[y][x].dir, colorIdx: 0 });
      }
    }
  }

  let steps = 0;
  while (queue.length > 0 && steps < 280) {
    steps += 1;
    const cur = queue.shift()!;
    const nx = cur.x + DX[cur.dir];
    const ny = cur.y + DY[cur.dir];
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
      segments.push({
        x1: GRID_X + (cur.x + 0.5) * CELL_W,
        y1: GRID_Y + (cur.y + 0.5) * CELL_H,
        x2: GRID_X + (cur.x + 0.5 + DX[cur.dir] * 0.44) * CELL_W,
        y2: GRID_Y + (cur.y + 0.5 + DY[cur.dir] * 0.44) * CELL_H,
        colorIdx: cur.colorIdx,
      });
      continue;
    }

    segments.push({
      x1: GRID_X + (cur.x + 0.5) * CELL_W,
      y1: GRID_Y + (cur.y + 0.5) * CELL_H,
      x2: GRID_X + (nx + 0.5) * CELL_W,
      y2: GRID_Y + (ny + 0.5) * CELL_H,
      colorIdx: cur.colorIdx,
    });

    const tile = grid[ny][nx];
    if (tile.kind === 'wall') continue;

    const pushNext = (d: Dir, cIdx: number) => {
      const key = `${nx},${ny},${d}`;
      if (visited.has(key)) return;
      visited.add(key);
      queue.push({ x: nx, y: ny, dir: d, colorIdx: cIdx });
    };

    if (tile.kind === 'target') {
      tile.lit = true;
      continue;
    }
    if (tile.kind === 'emitter') continue;
    if (tile.kind === 'empty') {
      pushNext(cur.dir, cur.colorIdx);
      continue;
    }
    if (tile.kind === 'line') {
      const ok =
        (tile.rot === 0 && (cur.dir === 0 || cur.dir === 2)) ||
        (tile.rot === 1 && (cur.dir === 1 || cur.dir === 3));
      if (ok) {
        tile.lit = true;
        pushNext(cur.dir, cur.colorIdx);
      }
      continue;
    }
    if (tile.kind === 'mirror') {
      tile.lit = true;
      const outDir = tile.rot === 0 ? reflectSlash(cur.dir) : reflectBackslash(cur.dir);
      reflections += 1;
      pushNext(outDir, cur.colorIdx);
      continue;
    }
    if (tile.kind === 'splitter' || tile.kind === 'prism') {
      tile.lit = true;
      const reflDir = tile.rot === 0 ? reflectSlash(cur.dir) : reflectBackslash(cur.dir);
      reflections += 1;
      pushNext(cur.dir, cur.colorIdx);
      pushNext(reflDir, tile.kind === 'prism' ? (cur.colorIdx + 1) % 3 : cur.colorIdx);
    }
  }

  let targetsLit = 0;
  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      if (grid[y][x].kind === 'target' && grid[y][x].lit) targetsLit += 1;
    }
  }
  const beamLength = Math.round(segments.length * 10) / 10;
  return { segments, targetsTotal, targetsLit, reflections, beamLength };
}

interface PuzzleState {
  grid: GridTile[][];
  def: PuzzleLevelDef;
  segments: BeamSeg[];
  targetsTotal: number;
  targetsLit: number;
  reflections: number;
  beamLength: number;
  history: HistoryEntry[];
  moves: number;
  parMoves: number;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  hintsUsed: number;
  solveDelay: number;
  prismSparkTimer: number;
  ended: boolean;
}

export function PrismaLazerGame(props: GameEngineProps) {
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
  const hoverCellRef = useRef<{ x: number; y: number } | null>(null);

  const init = buildGrid(level.levelNumber);
  const initTrace = traceBeams(init.grid);
  const stateRef = useRef<PuzzleState>({
    grid: init.grid,
    def: init.def,
    segments: initTrace.segments,
    targetsTotal: initTrace.targetsTotal,
    targetsLit: initTrace.targetsLit,
    reflections: initTrace.reflections,
    beamLength: initTrace.beamLength,
    history: [],
    moves: 0,
    parMoves: Math.max(
      2,
      Math.round(init.def.parMoves * (difficulty === 'sukar' ? 0.9 : difficulty === 'mudah' ? 1.35 : 1.05)),
    ),
    score: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    hintsUsed: 0,
    solveDelay: 0,
    prismSparkTimer: 0,
    ended: false,
  });

  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [parMoves, setParMoves] = useState(stateRef.current.parMoves);
  const [canUndo, setCanUndo] = useState(false);
  const [litInfo, setLitInfo] = useState(`${initTrace.targetsLit}/${initTrace.targetsTotal}`);
  const [readout, setReadout] = useState(`${init.def.specBadge} · ${initTrace.reflections} pantulan`);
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

  const computeParMoves = useCallback(
    (rawPar: number, relax: boolean) => {
      const base = Math.max(
        2,
        Math.round(rawPar * (difficulty === 'sukar' ? 0.9 : difficulty === 'mudah' ? 1.35 : 1.05)),
      );
      return relax ? Math.ceil(base * 1.35) : base;
    },
    [difficulty],
  );

  useEffect(() => {
    const st = stateRef.current;
    const nextPar = computeParMoves(st.def.parMoves, relaxMode);
    st.parMoves = nextPar;
    setParMoves(nextPar);
  }, [computeParMoves, relaxMode]);

  const resetRun = useCallback(() => {
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    juiceRef.current = createJuiceState();
    const pal = readGamePalette();
    const atmo = getBiomeAtmosphere(level.biomeKey, pal);
    ambientRef.current = createAmbientField(GAME_WIDTH, GAME_HEIGHT, atmo.particleKind, atmo.particleColor, 28);
    const built = buildGrid(level.levelNumber);
    const traced = traceBeams(built.grid);
    const par = computeParMoves(built.def.parMoves, relaxModeRef.current);
    stateRef.current = {
      grid: built.grid,
      def: built.def,
      segments: traced.segments,
      targetsTotal: traced.targetsTotal,
      targetsLit: traced.targetsLit,
      reflections: traced.reflections,
      beamLength: traced.beamLength,
      history: [],
      moves: 0,
      parMoves: par,
      score: 0,
      correctAnswers: 0,
      totalQuestions: 0,
      hintsUsed: 0,
      solveDelay: 0,
      prismSparkTimer: 0,
      ended: false,
    };
    setScore(0);
    setMoves(0);
    setParMoves(par);
    setCanUndo(false);
    setLitInfo(`${traced.targetsLit}/${traced.targetsTotal}`);
    setReadout(`${built.def.specBadge} · ${traced.reflections} pantulan`);
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    playLevelStart();
  }, [computeParMoves, level]);

  useEffect(() => {
    resetRun();
  }, [resetRun]);

  const finishWin = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    const st = stateRef.current;
    st.ended = true;
    const moveBonus = Math.max(0, (st.parMoves - st.moves) * 35);
    const total = Math.round((level.targetScore + moveBonus) * diff.scoreMultiplier);
    st.score = total;
    setScore(total);
    let stars = 1;
    if (st.moves <= st.parMoves + 3) stars = 2;
    if (st.moves <= st.parMoves && st.hintsUsed <= 1) stars = 3;
    playWin();
    const runResult: GameRunResult = {
      gameId: game.id,
      levelNumber: level.levelNumber,
      difficulty,
      score: total,
      stars,
      won: true,
      correctAnswers: st.correctAnswers,
      totalQuestions: st.totalQuestions,
    };
    setResult(runResult);
    onComplete(runResult);
  }, [diff.scoreMultiplier, difficulty, game.id, level.levelNumber, level.targetScore, onComplete]);

  const recompute = useCallback((announceChanges = true) => {
    const st = stateRef.current;
    const pal = readGamePalette();
    const prevRefl = st.reflections;
    const traced = traceBeams(st.grid);
    st.segments = traced.segments;
    st.targetsTotal = traced.targetsTotal;
    st.targetsLit = traced.targetsLit;
    st.reflections = traced.reflections;
    st.beamLength = traced.beamLength;
    setLitInfo(`${traced.targetsLit}/${traced.targetsTotal}`);
    setReadout(`${st.def.specBadge} · ${traced.reflections} pantulan`);

    if (announceChanges) {
      let litNewTarget = false;
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          if (tile.kind === 'target' && tile.lit && !tile.wasLit) {
            const mx = GRID_X + (x + 0.5) * CELL_W;
            const my = GRID_Y + (y + 0.5) * CELL_H;
            poolRef.current.ring(mx, my, pal.emerald, 52, 0.45);
            poolRef.current.burst(mx, my, pal.gold, 12, 125, 0, 4, 0.42, 'star');
            spawnPopup(juiceRef.current, mx, my - 26, 'TERHUBUNG!', pal.emerald, 1.0, 0.85);
            litNewTarget = true;
          }
        }
      }
      if (!litNewTarget && traced.reflections > prevRefl) {
        spawnPopup(juiceRef.current, GAME_WIDTH * 0.5, 92, 'PANTULAN!', pal.cyan, 0.92, 0.65);
      }
    }

    if (traced.targetsTotal > 0 && traced.targetsLit === traced.targetsTotal && !st.ended) {
      st.solveDelay = 0.85;
      addTrauma(juiceRef.current, 0.25);
      triggerScreenFlash(juiceRef.current, pal.gold, 0.28);
      spawnPopup(juiceRef.current, GAME_WIDTH * 0.5, GAME_HEIGHT * 0.42, 'SEMPURNA!', pal.gold, 1.55, 1.0);
      poolRef.current.confetti(
        GAME_WIDTH * 0.5,
        GAME_HEIGHT * 0.35,
        [pal.cyan, pal.gold, pal.emerald, pal.violet],
        48,
      );
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          if (st.grid[y][x].kind === 'target') {
            const mx = GRID_X + (x + 0.5) * CELL_W;
            const my = GRID_Y + (y + 0.5) * CELL_H;
            poolRef.current.ring(mx, my, pal.gold, 66, 0.55);
            poolRef.current.burst(mx, my, pal.gold, 14, 140, 0, 4.5, 0.55, 'star');
          }
        }
      }
      playCorrect();
    }
  }, []);

  const handleCanvasClick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || paused || overlayOpen || activeGate || st.solveDelay > 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
    const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
    const gx = Math.floor((mx - GRID_X) / CELL_W);
    const gy = Math.floor((my - GRID_Y) / CELL_H);
    if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return;
    const tile = st.grid[gy][gx];
    if (
      tile.fixed ||
      tile.kind === 'empty' ||
      tile.kind === 'wall' ||
      tile.kind === 'emitter' ||
      tile.kind === 'target'
    ) {
      return;
    }
    const prevRot = tile.rot;
    st.history.push({ x: gx, y: gy, prevRot });
    tile.rot = tile.rot === 0 ? 1 : 0;
    tile.angVel += 12;
    st.moves += 1;
    setMoves(st.moves);
    setCanUndo(true);
    const cx = GRID_X + (gx + 0.5) * CELL_W;
    const cy = GRID_Y + (gy + 0.5) * CELL_H;
    const pal = readGamePalette();
    poolRef.current.ring(cx, cy, pal.cyan, 36, 0.28);
    poolRef.current.burst(cx, cy, tile.kind === 'prism' ? pal.violet : pal.cyan, 7, 88, 0, 3, 0.25, 'spark');
    playRotate(panFromX(cx));
    recompute(true);
  };

  const handleUndo = useCallback(() => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || paused || overlayOpenRef.current || activeGate || st.solveDelay > 0 || st.history.length === 0) return;
    const last = st.history.pop()!;
    const tile = st.grid[last.y][last.x];
    tile.rot = last.prevRot;
    tile.angVel -= 10;
    st.moves = Math.max(0, st.moves - 1);
    setMoves(st.moves);
    setCanUndo(st.history.length > 0);
    const cx = GRID_X + (last.x + 0.5) * CELL_W;
    const cy = GRID_Y + (last.y + 0.5) * CELL_H;
    poolRef.current.ring(cx, cy, readGamePalette().amber, 32, 0.24);
    playRotate(panFromX(cx) - 0.15);
    recompute(false);
  }, [activeGate, paused, recompute]);

  const triggerHintGate = () => {
    unlockAudio();
    const st = stateRef.current;
    if (st.ended || overlayOpen || activeGate) return;
    const pool = questionsRef.current;
    if (pool.length === 0) return;
    const q = pool[gateCursorRef.current % pool.length];
    gateCursorRef.current += 1;
    setActiveGate(q);
  };

  const handleAnswerGate = useCallback(
    (correct: boolean) => {
      const st = stateRef.current;
      st.totalQuestions += 1;
      setActiveGate(null);
      if (correct) {
        st.correctAnswers += 1;
        st.hintsUsed += 1;
        for (let y = 0; y < ROWS; y += 1) {
          for (let x = 0; x < COLS; x += 1) {
            const tile = st.grid[y][x];
            if (!tile.fixed && tile.rot !== tile.solvedRot) {
              st.history.push({ x, y, prevRot: tile.rot });
              tile.rot = tile.solvedRot;
              tile.hintFlash = 2.8;
              setCanUndo(true);
              const mx = GRID_X + (x + 0.5) * CELL_W;
              const my = GRID_Y + (y + 0.5) * CELL_H;
              poolRef.current.ring(mx, my, readGamePalette().gold, 56, 0.48);
              poolRef.current.burst(mx, my, readGamePalette().gold, 14, 130, 0, 4, 0.48, 'star');
              spawnPopup(juiceRef.current, mx, my - 24, 'SAINS +1!', readGamePalette().gold, 1.1, 0.9);
              playCorrect();
              recompute(true);
              return;
            }
          }
        }
        playCorrect();
      } else {
        playWrong();
      }
    },
    [recompute],
  );

  const handleUpdate = useCallback(
    (dt: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      poolRef.current.update(dt);
      stepJuice(juiceRef.current, dt, 8);

      // Spring-animate tile display angles smoothly toward rot * (PI / 2)
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          if (tile.hintFlash > 0) {
            tile.hintFlash = Math.max(0, tile.hintFlash - dt);
          }
          const targetAngle = tile.rot * (Math.PI / 2);
          const force = (targetAngle - tile.displayAngle) * 190 - tile.angVel * 19;
          tile.angVel += force * dt;
          tile.displayAngle += tile.angVel * dt;
        }
      }

      // Vibrant 3-color prism dispersion sparkles on lit prisms
      st.prismSparkTimer -= dt;
      if (st.prismSparkTimer <= 0) {
        st.prismSparkTimer = 0.24;
        for (let y = 0; y < ROWS; y += 1) {
          for (let x = 0; x < COLS; x += 1) {
            const tile = st.grid[y][x];
            if (tile.kind === 'prism' && tile.lit) {
              const mx = GRID_X + (x + 0.5) * CELL_W;
              const my = GRID_Y + (y + 0.5) * CELL_H;
              const colors = [pal.cyan, pal.crimson, pal.violet];
              const col = colors[(x + y + Math.floor(juiceRef.current.time * 5)) % 3];
              poolRef.current.spawn(
                mx,
                my,
                (Math.cos(juiceRef.current.time * 7 + x) || 0.3) * 48,
                (Math.sin(juiceRef.current.time * 6 + y) || -0.4) * 48,
                col,
                3.2,
                0.55,
                0,
                'spark',
                0.05,
              );
            }
          }
        }
      }

      if (st.solveDelay > 0 && !st.ended) {
        st.solveDelay -= dt;
        if (st.solveDelay <= 0) {
          finishWin();
        }
      }
    },
    [finishWin],
  );

  const handleDraw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      const atmo = getBiomeAtmosphere(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;

      if (!ambientRef.current) {
        ambientRef.current = createAmbientField(width, height, atmo.particleKind, atmo.particleColor, 28);
      }

      ctx.save();
      ctx.translate(juiceRef.current.shakeX, juiceRef.current.shakeY);

      // Sleek dark laboratory blueprint bench backdrop
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, pal.space);
      bg.addColorStop(0.5, pal.bezelBg);
      bg.addColorStop(1, atmo.skyTop);
      ctx.fillStyle = bg;
      ctx.fillRect(-12, -12, width + 24, height + 24);

      // Soft overhead workbench lamp pool
      const lamp = ctx.createRadialGradient(width * 0.5, height * 0.45, 24, width * 0.5, height * 0.45, 390);
      lamp.addColorStop(0, pal.mintGlow);
      lamp.addColorStop(1, 'transparent');
      ctx.fillStyle = lamp;
      ctx.globalAlpha = 0.45;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      // Subtle blueprint calibration rings & trace lines (zero boxy grid!)
      ctx.save();
      ctx.strokeStyle = pal.cyan;
      ctx.globalAlpha = 0.08;
      ctx.lineWidth = 1;
      for (let rad = 110; rad <= 370; rad += 85) {
        ctx.beginPath();
        ctx.arc(width * 0.5, GRID_Y + ROWS * CELL_H * 0.5, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Ambient lab dust motes
      updateAndDrawAmbient(ctx, ambientRef.current, 1 / 60, elapsed);

      // Top Telemetry Optical Readout Capsule
      drawCapsulePill(ctx, 42, 12, width - 84, 42, pal.space, pal.cyan, 1.8);
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 11.5px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.def.telemetry, 62, 27);
      ctx.fillStyle = pal.cyan;
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(
        `Spektrum/Bacaan: ${st.def.specBadge}  ·  Panjang Alur: ${st.beamLength}m  ·  Pantulan: ${st.reflections}`,
        62,
        42,
      );

      // Right side: Live lit ratio + Par-Move stars
      ctx.textAlign = 'right';
      ctx.fillStyle = pal.gold;
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText(`Sasaran ${st.targetsLit}/${st.targetsTotal}  ·  Gerak ${st.moves}/${st.parMoves}`, width - 118, 33);
      const projStars =
        st.moves <= st.parMoves && st.hintsUsed <= 1 ? 3 : st.moves <= st.parMoves + 3 ? 2 : 1;
      for (let s = 0; s < 3; s += 1) {
        drawStarShape(
          ctx,
          width - 100 + s * 19,
          33,
          7,
          3.1,
          5,
          s < projStars ? pal.gold : pal.bgSurface,
          hudDark,
          0,
        );
      }

      // Hexagonal optical/circuit sockets (zero boxy grid squares!)
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          const mx = GRID_X + (x + 0.5) * CELL_W;
          const my = GRID_Y + (y + 0.5) * CELL_H;
          const isHover =
            hoverCellRef.current?.x === x &&
            hoverCellRef.current?.y === y &&
            !tile.fixed &&
            tile.kind !== 'empty' &&
            tile.kind !== 'wall' &&
            tile.kind !== 'emitter' &&
            tile.kind !== 'target';
          const interactive = !tile.fixed && tile.kind !== 'empty';

          if (isHover) {
            drawRoundedHex(ctx, mx, my, 30, pal.mintGlow, pal.emerald, 2.4, Math.PI / 6);
          }

          drawRoundedHex(
            ctx,
            mx,
            my,
            tile.kind === 'empty' ? 23 : 26.5,
            tile.kind === 'wall' ? pal.brick : interactive ? pal.bgSurface : pal.bezelBg,
            tile.hintFlash > 0
              ? pal.gold
              : isHover
                ? pal.emerald
                : tile.lit && tile.kind !== 'empty'
                  ? pal.cyan
                  : pal.bezelRim,
            tile.hintFlash > 0 ? 3.2 : isHover ? 2.5 : interactive ? 1.8 : 0.9,
            Math.PI / 6,
          );
          // Inner soft glass ring for interactive optical mounts
          if (interactive) {
            ctx.save();
            ctx.globalAlpha = 0.22;
            ctx.fillStyle = pal.cyan;
            ctx.beginPath();
            ctx.arc(mx, my, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Draw multi-layered glowing beams + flowing photon packets
      const beamColors = [
        st.def.mode === 'circuit' || st.def.mode === 'transformer'
          ? pal.gold
          : st.def.mode === 'sound'
            ? pal.emerald
            : pal.cyan,
        pal.crimson,
        pal.violet,
      ];
      ctx.lineCap = 'round';
      for (let i = 0; i < st.segments.length; i += 1) {
        const seg = st.segments[i];
        const col = beamColors[seg.colorIdx % beamColors.length];
        // Outer translucent halo
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
        // Mid vibrant beam
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 6;
        ctx.stroke();
        // Crisp luminous core
        ctx.globalAlpha = 1;
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Flowing photon packet zipping along each beam segment
        const t = (elapsed * 2.1 + i * 0.27) % 1;
        const px = seg.x1 + (seg.x2 - seg.x1) * t;
        const py = seg.y1 + (seg.y2 - seg.y1) * t;
        drawGlowOrb(ctx, px, py, 6.2, hudLight, col, 0.96);
      }

      // Draw sculpted optical/circuit components above beams with spring rotation
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          if (tile.kind === 'empty') continue;
          const mx = GRID_X + (x + 0.5) * CELL_W;
          const my = GRID_Y + (y + 0.5) * CELL_H;

          if (tile.kind === 'wall') {
            drawRoundedHex(ctx, mx, my, 21, pal.brick, hudDark, 2.2, Math.PI / 6);
            ctx.strokeStyle = hudLight;
            ctx.globalAlpha = 0.26;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(mx - 10, my - 8);
            ctx.lineTo(mx + 10, my + 8);
            ctx.moveTo(mx - 10, my + 8);
            ctx.lineTo(mx + 10, my - 8);
            ctx.stroke();
            ctx.globalAlpha = 1;
          } else if (tile.kind === 'emitter') {
            drawGlowOrb(ctx, mx, my, 23, pal.gold, pal.amber, 0.72);
            ctx.fillStyle = pal.gold;
            ctx.beginPath();
            ctx.arc(mx, my, 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 2.4;
            ctx.stroke();
            // Directional lens emitter pip
            drawGlowOrb(ctx, mx + DX[tile.dir] * 10, my + DY[tile.dir] * 10, 5.2, hudLight, pal.cyan, 1);
            ctx.fillStyle = pal.gold;
            ctx.font = 'bold 7.5px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('SUMBER', mx, my + 19);
          } else if (tile.kind === 'target') {
            if (tile.lit) {
              drawGlowOrb(ctx, mx, my, 25 + Math.sin(elapsed * 7) * 2.5, pal.emerald, pal.gold, 0.7);
            }
            ctx.fillStyle = tile.lit ? pal.emerald : pal.bgElevated;
            ctx.beginPath();
            ctx.arc(mx, my, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = tile.lit ? pal.gold : pal.inkMuted;
            ctx.lineWidth = tile.lit ? 3.4 : 2.2;
            ctx.stroke();
            // Rotating receiver core ring
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(elapsed * (tile.lit ? 3.2 : 0.6));
            ctx.strokeStyle = tile.lit ? hudLight : pal.inkMuted;
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
            ctx.fillStyle = tile.lit ? hudLight : pal.inkMuted;
            ctx.beginPath();
            ctx.arc(mx, my, 5.5 + (tile.lit ? Math.sin(elapsed * 9) * 1.4 : 0), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = tile.lit ? pal.emerald : hudLight;
            ctx.font = 'bold 7.5px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('SASARAN', mx, my + 19);
          } else if (tile.kind === 'mirror') {
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(tile.displayAngle);
            // Sleek rotated glass mirror blade (rot=0 -> '/', rot=1 -> '\')
            drawGlowOrb(ctx, 0, 0, 14, pal.bgSurface, tile.lit ? pal.gold : pal.cyan, tile.lit ? 0.42 : 0.18);
            ctx.lineCap = 'round';
            ctx.strokeStyle = tile.lit ? pal.gold : hudLight;
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(-19, 19);
            ctx.lineTo(19, -19);
            ctx.stroke();
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 2.6;
            ctx.stroke();
            ctx.restore();
          } else if (tile.kind === 'splitter' || tile.kind === 'prism') {
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(tile.displayAngle);
            if (tile.kind === 'prism') {
              drawGlowOrb(ctx, 0, 0, 19, pal.violet, pal.cyan, tile.lit ? 0.56 : 0.28);
              drawRoundedHex(ctx, 0, 0, 17, pal.violet, pal.gold, 2.2, elapsed * 0.4);
            } else {
              drawGlowOrb(ctx, 0, 0, 17, pal.cyan, pal.emerald, tile.lit ? 0.48 : 0.24);
            }
            ctx.lineCap = 'round';
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = tile.kind === 'prism' ? pal.gold : hudLight;
            ctx.lineWidth = 5.5;
            ctx.beginPath();
            ctx.moveTo(-19, 19);
            ctx.lineTo(19, -19);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          } else if (tile.kind === 'line') {
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(tile.displayAngle);
            ctx.lineCap = 'round';
            ctx.strokeStyle = tile.lit ? pal.gold : pal.inkMuted;
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(-22, 0);
            ctx.lineTo(22, 0);
            ctx.stroke();
            if (tile.lit) {
              ctx.strokeStyle = hudLight;
              ctx.lineWidth = 2.4;
              ctx.stroke();
            }
            drawGlowOrb(ctx, 0, 0, 6.2, hudLight, tile.lit ? pal.gold : pal.inkMuted, 0.95);
            ctx.restore();
          }
        }
      }

      poolRef.current.draw(ctx);
      drawPopups(ctx, juiceRef.current);

      // Subtle bottom legend capsule
      drawCapsulePill(ctx, width * 0.5 - 262, height - 34, 524, 24, pal.space, pal.cyan, 1.2);
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        'Klik soket heksagon untuk putar cermin (/ \\), prisma atau suis hingga semua pengesan menyala!',
        width * 0.5,
        height - 22,
      );

      ctx.restore();
    },
    [level.biomeKey],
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

  const projectedStars = moves <= parMoves ? 3 : moves <= parMoves + 3 ? 2 : 1;

  return (
    <GameShell
      game={game}
      level={level}
      difficulty={difficulty}
      dlpMode={dlpMode}
      relaxMode={relaxMode}
      onToggleRelaxMode={() => setRelaxMode((prev) => !prev)}
      score={score}
      lives={diff.lives}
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
        <div className="inline-flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--theme-f2-soft)',
              color: 'var(--theme-f2)',
            }}
          >
            <span>Pengesan {litInfo}</span>
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            <span>
              {moves}/{parMoves}
            </span>
          </span>
          <span
            className="inline-flex items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-bold"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
            }}
            aria-label={`Anggaran bintang: ${projectedStars} daripada 3`}
          >
            {[0, 1, 2].map((i) => (
              <Star
                key={i}
                className="h-3 w-3"
                style={{
                  opacity: i < projectedStars ? 1 : 0.25,
                  fill: i < projectedStars ? 'currentColor' : 'none',
                }}
                aria-hidden="true"
              />
            ))}
          </span>
          <span
            className="hidden items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold xl:inline-flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {readout}
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!canUndo}
            onClick={handleUndo}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95 disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Buat Asal (Undo)</span>
          </button>
          <button
            type="button"
            onClick={triggerHintGate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer transition-transform active:scale-95"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              color: 'var(--accent-gold)',
              border: '1px solid var(--accent-gold)',
            }}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Petunjuk Sains (Kuiz)</span>
          </button>
        </div>
      }
    >
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        onPointerDown={handleCanvasClick}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
          const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
          const gx = Math.floor((mx - GRID_X) / CELL_W);
          const gy = Math.floor((my - GRID_Y) / CELL_H);
          hoverCellRef.current = gx >= 0 && gx < COLS && gy >= 0 && gy < ROWS ? { x: gx, y: gy } : null;
        }}
        onPointerLeave={() => {
          hoverCellRef.current = null;
        }}
        className="block h-auto w-full cursor-pointer touch-none select-none"
        aria-label={`Kanvas ${game.title}`}
      />
    </GameShell>
  );
}

export default PrismaLazerGame;
