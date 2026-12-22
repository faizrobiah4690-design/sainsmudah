import { useCallback, useEffect, useRef, useState } from 'react';
import { HelpCircle, RotateCw } from 'lucide-react';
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

const COLS = 10;
const ROWS = 6;
const CELL_W = 66;
const CELL_H = 60;
const GRID_X = 70;
const GRID_Y = 72;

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
  hintFlash: number;
}

interface BeamSeg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  colorIdx: number;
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

export const PUZZLE_LEVELS: Record<number, PuzzleLevelDef> = {
  1: {
    mode: 'optics',
    telemetry: 'Hukum Pantulan: Sudut i = Sudut r',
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
    telemetry: 'Litar Bersiri: I sama | V = V1 + V2 (6V, 0.5A, 12Ω)',
    parMoves: 7,
    tiles: [
      { x: 1, y: 1, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 3, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 6, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 3, kind: 'line', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 3, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 1, y: 4, kind: 'target', rot: 0, fixed: true },
    ],
  },
  5: {
    mode: 'circuit',
    telemetry: 'Litar Selari: V = 12V | I = I1 + I2 = 2A',
    parMoves: 7,
    tiles: [
      { x: 0, y: 2, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 6, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
    ],
  },
  6: {
    mode: 'circuit',
    telemetry: 'Hukum Ohm: V = I x R (12V = 1.5A x 8Ω)',
    parMoves: 7,
    tiles: [
      { x: 1, y: 0, kind: 'emitter', dir: 1, rot: 0, fixed: true },
      { x: 1, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 3, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 6, y: 2, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 1, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 3, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 8, y: 3, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  7: {
    mode: 'sound',
    telemetry: 'Gema Sonar: Pepejal > Cecair > Gas',
    parMoves: 7,
    tiles: [
      { x: 1, y: 4, kind: 'emitter', dir: 3, rot: 0, fixed: true },
      { x: 4, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 2, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 1, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 3, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 3, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 6, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 8, y: 1, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
    ],
  },
  8: {
    mode: 'circuit',
    telemetry: 'Suis AC Malaysia: 240V | 50Hz',
    parMoves: 7,
    tiles: [
      { x: 0, y: 3, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 3, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 4, y: 3, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 7, y: 3, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 7, y: 5, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 1, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 6, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 1, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 1, kind: 'wall', rot: 0, fixed: true },
      { x: 6, y: 4, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  9: {
    mode: 'transformer',
    telemetry: 'Injak Naik: Vp/Vs = Np/Ns (12V/24V = 100/200)',
    parMoves: 7,
    tiles: [
      { x: 0, y: 1, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 2, y: 1, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 5, y: 1, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 7, y: 1, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 7, y: 3, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 5, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 8, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 4, y: 2, kind: 'wall', rot: 0, fixed: true },
      { x: 4, y: 3, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  10: {
    mode: 'transformer',
    telemetry: 'Grid Nasional: 132kV -> Kurang Haba I^2R',
    parMoves: 8,
    tiles: [
      { x: 0, y: 2, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 3, y: 2, kind: 'splitter', rot: 1, solvedRot: 0 },
      { x: 3, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 6, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 5, y: 2, kind: 'splitter', rot: 0, solvedRot: 1 },
      { x: 8, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 5, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 7, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 2, y: 4, kind: 'wall', rot: 0, fixed: true },
    ],
  },
  11: {
    mode: 'transformer',
    telemetry: 'Teras Fius Kuantum: Vp/Vs = Np/Ns | 3 Sasaran',
    parMoves: 10,
    tiles: [
      { x: 0, y: 0, kind: 'emitter', dir: 0, rot: 0, fixed: true },
      { x: 3, y: 0, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 3, y: 2, kind: 'prism', rot: 0, solvedRot: 1 },
      { x: 6, y: 2, kind: 'prism', rot: 1, solvedRot: 0 },
      { x: 6, y: 0, kind: 'mirror', rot: 1, solvedRot: 0 },
      { x: 9, y: 0, kind: 'target', rot: 0, fixed: true },
      { x: 8, y: 2, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 2, kind: 'target', rot: 0, fixed: true },
      { x: 3, y: 4, kind: 'mirror', rot: 0, solvedRot: 1 },
      { x: 6, y: 4, kind: 'line', rot: 1, solvedRot: 0 },
      { x: 9, y: 4, kind: 'target', rot: 0, fixed: true },
      { x: 1, y: 3, kind: 'wall', rot: 0, fixed: true },
      { x: 5, y: 1, kind: 'wall', rot: 0, fixed: true },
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
      hintFlash: 0,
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
      hintFlash: 0,
    };
  }
  return { grid, def };
}

export function traceBeams(grid: GridTile[][]): {
  segments: BeamSeg[];
  targetsTotal: number;
  targetsLit: number;
} {
  let targetsTotal = 0;
  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      grid[y][x].lit = false;
      if (grid[y][x].kind === 'target') targetsTotal += 1;
    }
  }

  const segments: BeamSeg[] = [];
  const visited = new Set<string>();
  const queue: Array<{ x: number; y: number; dir: Dir; colorIdx: number }> = [];

  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      if (grid[y][x].kind === 'emitter') {
        grid[y][x].lit = true;
        queue.push({ x, y, dir: grid[y][x].dir, colorIdx: 0 });
      }
    }
  }

  let steps = 0;
  while (queue.length > 0 && steps < 240) {
    steps += 1;
    const cur = queue.shift()!;
    const nx = cur.x + DX[cur.dir];
    const ny = cur.y + DY[cur.dir];
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
      // Short edge tail
      segments.push({
        x1: GRID_X + (cur.x + 0.5) * CELL_W,
        y1: GRID_Y + (cur.y + 0.5) * CELL_H,
        x2: GRID_X + (cur.x + 0.5 + DX[cur.dir] * 0.45) * CELL_W,
        y2: GRID_Y + (cur.y + 0.5 + DY[cur.dir] * 0.45) * CELL_H,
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
      pushNext(outDir, cur.colorIdx);
      continue;
    }
    if (tile.kind === 'splitter' || tile.kind === 'prism') {
      tile.lit = true;
      const reflDir = tile.rot === 0 ? reflectSlash(cur.dir) : reflectBackslash(cur.dir);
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
  return { segments, targetsTotal, targetsLit };
}

interface PuzzleState {
  grid: GridTile[][];
  def: PuzzleLevelDef;
  segments: BeamSeg[];
  targetsTotal: number;
  targetsLit: number;
  moves: number;
  parMoves: number;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  hintsUsed: number;
  solveDelay: number;
  ended: boolean;
}

export function PrismaLazerGame(props: GameEngineProps) {
  const { game, level, difficulty, dlpMode, onComplete, onExit, onNextLevel, onSelectLevel, levelProgress, onChangeDifficulty } =
    props;
  const diff = DIFFICULTY_CONFIGS[difficulty];
  const poolRef = useRef<ParticlePool>(new ParticlePool(48));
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
    moves: 0,
    parMoves: Math.max(2, Math.round(init.def.parMoves * (difficulty === 'sukar' ? 0.9 : difficulty === 'mudah' ? 1.35 : 1.05))),
    score: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    hintsUsed: 0,
    solveDelay: 0,
    ended: false,
  });

  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [litInfo, setLitInfo] = useState(`${initTrace.targetsLit}/${initTrace.targetsTotal}`);
  const [paused, setPaused] = useState(false);
  const [relaxMode, setRelaxMode] = useState(false);
  const [activeGate, setActiveGate] = useState<ScienceGateQuestion | null>(null);
  const [result, setResult] = useState<GameRunResult | null>(null);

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
    st.parMoves = computeParMoves(st.def.parMoves, relaxMode);
  }, [computeParMoves, relaxMode]);

  const resetRun = useCallback(() => {
    questionsRef.current = getLevelQuestions(level);
    gateCursorRef.current = 0;
    completedRef.current = false;
    poolRef.current.clear();
    const built = buildGrid(level.levelNumber);
    const traced = traceBeams(built.grid);
    const par = computeParMoves(built.def.parMoves, relaxMode);
    stateRef.current = {
      grid: built.grid,
      def: built.def,
      segments: traced.segments,
      targetsTotal: traced.targetsTotal,
      targetsLit: traced.targetsLit,
      moves: 0,
      parMoves: par,
      score: 0,
      correctAnswers: 0,
      totalQuestions: 0,
      hintsUsed: 0,
      solveDelay: 0,
      ended: false,
    };
    setScore(0);
    setMoves(0);
    setLitInfo(`${traced.targetsLit}/${traced.targetsTotal}`);
    setPaused(false);
    setActiveGate(null);
    setResult(null);
    playLevelStart();
  }, [computeParMoves, level, relaxMode]);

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

  const recompute = useCallback(() => {
    const st = stateRef.current;
    const traced = traceBeams(st.grid);
    st.segments = traced.segments;
    st.targetsTotal = traced.targetsTotal;
    st.targetsLit = traced.targetsLit;
    setLitInfo(`${traced.targetsLit}/${traced.targetsTotal}`);
    if (traced.targetsTotal > 0 && traced.targetsLit === traced.targetsTotal && !st.ended) {
      st.solveDelay = 0.65;
      const pal = readGamePalette();
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          if (st.grid[y][x].kind === 'target') {
            poolRef.current.burst(
              GRID_X + (x + 0.5) * CELL_W,
              GRID_Y + (y + 0.5) * CELL_H,
              pal.gold,
              10,
              130,
              0,
              4,
              0.5,
            );
          }
        }
      }
      playCorrect();
    }
  }, []);

  const handleCanvasClick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = stateRef.current;
    if (st.ended || paused || activeGate || st.solveDelay > 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (GAME_WIDTH / rect.width);
    const my = (e.clientY - rect.top) * (GAME_HEIGHT / rect.height);
    const gx = Math.floor((mx - GRID_X) / CELL_W);
    const gy = Math.floor((my - GRID_Y) / CELL_H);
    if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return;
    const tile = st.grid[gy][gx];
    if (tile.fixed || tile.kind === 'empty' || tile.kind === 'wall' || tile.kind === 'emitter' || tile.kind === 'target') {
      return;
    }
    tile.rot = tile.rot === 0 ? 1 : 0;
    st.moves += 1;
    setMoves(st.moves);
    poolRef.current.burst(
      GRID_X + (gx + 0.5) * CELL_W,
      GRID_Y + (gy + 0.5) * CELL_H,
      readGamePalette().cyan,
      5,
      70,
      0,
      3,
      0.22,
    );
    playCoin();
    recompute();
  };

  const triggerHintGate = () => {
    const st = stateRef.current;
    if (st.ended || activeGate) return;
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
        // Auto-align one unaligned rotatable tile!
        for (let y = 0; y < ROWS; y += 1) {
          for (let x = 0; x < COLS; x += 1) {
            const tile = st.grid[y][x];
            if (!tile.fixed && tile.rot !== tile.solvedRot) {
              tile.rot = tile.solvedRot;
              tile.hintFlash = 2.6;
              poolRef.current.burst(
                GRID_X + (x + 0.5) * CELL_W,
                GRID_Y + (y + 0.5) * CELL_H,
                readGamePalette().gold,
                12,
                120,
                0,
                4,
                0.45,
              );
              playCorrect();
              recompute();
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
      poolRef.current.update(dt);
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          if (st.grid[y][x].hintFlash > 0) {
            st.grid[y][x].hintFlash = Math.max(0, st.grid[y][x].hintFlash - dt);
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
      const biome = getBiomeColors(level.biomeKey, pal);
      const isDark =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'dark';
      const hudLight = isDark ? pal.ink : pal.panel;
      const hudDark = isDark ? pal.space : pal.ink;

      // Background
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, pal.space);
      bg.addColorStop(1, biome.skyTop);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Top Telemetry Bar (translucent dark backing for both themes)
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.84;
      ctx.beginPath();
      ctx.roundRect(70, 14, COLS * CELL_W, 40, 12);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.def.telemetry, 86, 34);
      ctx.textAlign = 'right';
      ctx.fillStyle = pal.gold;
      ctx.fillText(
        `Sasaran: ${st.targetsLit}/${st.targetsTotal}  |  Gerakan: ${st.moves}/${st.parMoves}`,
        70 + COLS * CELL_W - 16,
        34,
      );

      // Grid cells
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          const cx = GRID_X + x * CELL_W;
          const cy = GRID_Y + y * CELL_H;
          const isHover =
            hoverCellRef.current?.x === x &&
            hoverCellRef.current?.y === y &&
            !tile.fixed &&
            tile.kind !== 'empty' &&
            tile.kind !== 'wall' &&
            tile.kind !== 'emitter' &&
            tile.kind !== 'target';
          ctx.fillStyle = pal.bgSurface;
          ctx.globalAlpha = tile.kind === 'wall' ? 0.35 : isHover ? 0.32 : 0.14;
          ctx.fillRect(cx + 2, cy + 2, CELL_W - 4, CELL_H - 4);
          ctx.globalAlpha = 1;
          ctx.strokeStyle = tile.hintFlash > 0 ? pal.gold : isHover ? pal.emerald : pal.panelBorder;
          ctx.globalAlpha = tile.hintFlash > 0 || isHover ? 0.95 : 0.28;
          ctx.lineWidth = tile.hintFlash > 0 ? 3 : isHover ? 2.5 : 1;
          ctx.strokeRect(cx + 2, cy + 2, CELL_W - 4, CELL_H - 4);
          ctx.globalAlpha = 1;
        }
      }

      // Draw double-stroke glowing laser/current beams (RAM-efficient)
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
      for (const seg of st.segments) {
        const col = beamColors[seg.colorIdx % beamColors.length];
        // Outer glow stroke
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.38;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
        // Crisp inner core
        ctx.globalAlpha = 1;
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 3;
        ctx.stroke();
        // Marching energy dash
        ctx.setLineDash([7, 9]);
        ctx.lineDashOffset = -elapsed * 52;
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw tile components above beams
      for (let y = 0; y < ROWS; y += 1) {
        for (let x = 0; x < COLS; x += 1) {
          const tile = st.grid[y][x];
          if (tile.kind === 'empty') continue;
          const mx = GRID_X + (x + 0.5) * CELL_W;
          const my = GRID_Y + (y + 0.5) * CELL_H;

          if (tile.kind === 'wall') {
            ctx.fillStyle = pal.brick;
            ctx.fillRect(GRID_X + x * CELL_W + 7, GRID_Y + y * CELL_H + 7, CELL_W - 14, CELL_H - 14);
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 2;
            ctx.strokeRect(GRID_X + x * CELL_W + 7, GRID_Y + y * CELL_H + 7, CELL_W - 14, CELL_H - 14);
          } else if (tile.kind === 'emitter') {
            ctx.fillStyle = pal.gold;
            ctx.beginPath();
            ctx.arc(mx, my, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = hudDark;
            ctx.lineWidth = 2.5;
            ctx.stroke();
            // Directional arrow
            ctx.fillStyle = hudDark;
            ctx.beginPath();
            ctx.arc(mx + DX[tile.dir] * 10, my + DY[tile.dir] * 10, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.gold;
            ctx.font = 'bold 8px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('SUMBER', mx, my + 20);
          } else if (tile.kind === 'target') {
            ctx.fillStyle = tile.lit ? pal.emerald : pal.bgElevated;
            ctx.beginPath();
            ctx.arc(mx, my, 19, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = tile.lit ? pal.gold : pal.inkMuted;
            ctx.lineWidth = tile.lit ? 3.5 : 2.5;
            ctx.stroke();
            ctx.fillStyle = tile.lit ? hudLight : pal.inkMuted;
            ctx.beginPath();
            ctx.arc(mx, my, 7 + (tile.lit ? Math.sin(elapsed * 8) * 1.5 : 0), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = tile.lit ? pal.emerald : hudLight;
            ctx.font = 'bold 8px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('SASARAN', mx, my + 21);
          } else if (tile.kind === 'mirror') {
            // Rotatable ring hint
            ctx.fillStyle = hudLight;
            ctx.globalAlpha = 0.2;
            ctx.beginPath();
            ctx.arc(mx, my, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.strokeStyle = tile.lit ? pal.gold : hudLight;
            ctx.lineWidth = 6;
            ctx.beginPath();
            if (tile.rot === 0) {
              ctx.moveTo(mx - 18, my + 18);
              ctx.lineTo(mx + 18, my - 18);
            } else {
              ctx.moveTo(mx - 18, my - 18);
              ctx.lineTo(mx + 18, my + 18);
            }
            ctx.stroke();
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 2.5;
            ctx.stroke();
          } else if (tile.kind === 'splitter' || tile.kind === 'prism') {
            ctx.fillStyle = tile.kind === 'prism' ? pal.violet : pal.cyan;
            ctx.globalAlpha = 0.35;
            ctx.beginPath();
            ctx.arc(mx, my, 21, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = tile.kind === 'prism' ? pal.gold : hudLight;
            ctx.lineWidth = 5;
            ctx.beginPath();
            if (tile.rot === 0) {
              ctx.moveTo(mx - 19, my + 19);
              ctx.lineTo(mx + 19, my - 19);
            } else {
              ctx.moveTo(mx - 19, my - 19);
              ctx.lineTo(mx + 19, my + 19);
            }
            ctx.stroke();
            ctx.setLineDash([]);
          } else if (tile.kind === 'line') {
            ctx.strokeStyle = tile.lit ? pal.gold : pal.inkMuted;
            ctx.lineWidth = 7;
            ctx.beginPath();
            if (tile.rot === 0) {
              ctx.moveTo(mx - 22, my);
              ctx.lineTo(mx + 22, my);
            } else {
              ctx.moveTo(mx, my - 22);
              ctx.lineTo(mx, my + 22);
            }
            ctx.stroke();
            ctx.fillStyle = hudLight;
            ctx.beginPath();
            ctx.arc(mx, my, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      poolRef.current.draw(ctx);

      // Bottom legend (translucent dark backing for both themes)
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.roundRect(width * 0.5 - 246, height - 34, 492, 24, 10);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        'Klik cermin (/ \\), pembahagi atau suis untuk putar hingga semua pengesan menyala!',
        width * 0.5,
        height - 22,
      );
    },
    [level.biomeKey],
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
      lives={diff.lives}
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
            <span>{moves}</span>
          </span>
        </div>
      }
      controlsBar={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={triggerHintGate}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer"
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
