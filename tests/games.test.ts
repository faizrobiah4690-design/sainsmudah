import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { allChapters } from '../src/data';
import {
  GAMES_CATALOG,
  getGameById,
  getRecommendedGamesForChapter,
} from '../src/games/data/gamesCatalog';
import { buildWorld, GROUND_Y, PLAYER_H, PLAYER_W } from '../src/games/engines/SuperMarioSainsGame';
import { buildGrid, PUZZLE_LEVELS, traceBeams } from '../src/games/engines/PrismaLazerGame';
import { buildLevelMap } from '../src/games/engines/ImunKubuGame';
import {
  buildOrbitalMap,
  getLaunchVelocity,
  stepProbePhysics,
} from '../src/games/engines/OrbitSlingshotGame';
import { getClassificationWave, getLevelQuestions } from '../src/games/core/scienceFeed';
import { DIFFICULTY_CONFIGS } from '../src/games/types';
import {
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
} from '../src/lib/storage';

const ROOT_DIR = resolve(process.cwd());
const GAMES_DIR = join(ROOT_DIR, 'src', 'games');
const ENGINES_DIR = join(GAMES_DIR, 'engines');

const AUDITED_EXTRA_FILES = [
  'src/pages/GamesHubPage.tsx',
  'src/App.tsx',
  'src/components/layout/Navbar.tsx',
  'src/components/layout/MobileBottomNav.tsx',
  'src/components/layout/Footer.tsx',
  'src/pages/HomePage.tsx',
  'src/pages/ChallengePage.tsx',
  'src/pages/ChapterPage.tsx',
  'src/pages/ProgressPage.tsx',
];

function collectFilesRecursive(dir: string, extensions: string[]): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFilesRecursive(fullPath, extensions));
    } else if (extensions.some((ext) => entry.endsWith(ext))) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function getLineNumber(content: string, index: number): number {
  return content.slice(0, index).split('\n').length;
}

describe('SainsMudah Arcade Games Suite', () => {
  it('contains exactly 7 games in GAMES_CATALOG with super-mario-sains first and featured', () => {
    expect(GAMES_CATALOG).toHaveLength(7);

    const ids = GAMES_CATALOG.map((g) => g.id);
    expect(new Set(ids).size).toBe(7);

    const first = GAMES_CATALOG[0];
    expect(first.id).toBe('super-mario-sains');
    expect(first.featured).toBe(true);
    expect(getGameById('super-mario-sains')).toBe(first);

    const expectedIds = [
      'super-mario-sains',
      'celestial-blaster',
      'imun-kubu',
      'prisma-lazer',
      'alkimia-reaksi',
      'cyber-tuas',
      'orbit-slingshot',
    ];
    for (const id of expectedIds) {
      expect(getGameById(id), `Game "${id}" must exist in GAMES_CATALOG`).toBeDefined();
    }
  });

  it('gives every game exactly 11 sequential levels (levelNumber 1..11) for 77 total levels', () => {
    let totalLevels = 0;

    for (const game of GAMES_CATALOG) {
      expect(game.levels, `${game.id} should have 11 levels`).toHaveLength(11);
      const numbers = game.levels.map((l) => l.levelNumber);
      expect(numbers, `${game.id} levelNumber must be sequential 1..11`).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
      ]);
      totalLevels += game.levels.length;
    }

    expect(totalLevels).toBe(77);
  });

  it('defines mudah, sederhana, sukar in DIFFICULTY_CONFIGS with strictly ordered speed, scoreMultiplier, and lives', () => {
    expect(Object.keys(DIFFICULTY_CONFIGS).sort()).toEqual(['mudah', 'sederhana', 'sukar']);

    const mudah = DIFFICULTY_CONFIGS.mudah;
    const sederhana = DIFFICULTY_CONFIGS.sederhana;
    const sukar = DIFFICULTY_CONFIGS.sukar;

    expect(mudah).toBeDefined();
    expect(sederhana).toBeDefined();
    expect(sukar).toBeDefined();

    // Strictly increasing speed
    expect(mudah.speed).toBeLessThan(sederhana.speed);
    expect(sederhana.speed).toBeLessThan(sukar.speed);

    // Strictly increasing scoreMultiplier
    expect(mudah.scoreMultiplier).toBeLessThan(sederhana.scoreMultiplier);
    expect(sederhana.scoreMultiplier).toBeLessThan(sukar.scoreMultiplier);

    // Strictly decreasing lives
    expect(mudah.lives).toBeGreaterThan(sederhana.lives);
    expect(sederhana.lives).toBeGreaterThan(sukar.lives);
  });

  it('maps every level chapterId to a valid chapter and covers all 32 KSSM chapters', () => {
    const validChapterIds = new Set(allChapters.map((c) => c.id));
    const coveredChapterIds = new Set<string>();

    for (const game of GAMES_CATALOG) {
      for (const level of game.levels) {
        expect(
          level.chapterIds.length,
          `${game.id} L${level.levelNumber} must reference at least 1 chapterId`,
        ).toBeGreaterThanOrEqual(1);

        for (const chId of level.chapterIds) {
          expect(
            validChapterIds.has(chId),
            `${game.id} L${level.levelNumber} references unknown chapterId "${chId}"`,
          ).toBe(true);
          coveredChapterIds.add(chId);
        }
      }
    }

    const expectedAll32 = [
      ...Array.from({ length: 9 }, (_, i) => `f1-${i + 1}`),
      ...Array.from({ length: 13 }, (_, i) => `f2-${i + 1}`),
      ...Array.from({ length: 10 }, (_, i) => `f3-${i + 1}`),
    ];

    expect(validChapterIds.size).toBe(32);
    for (const chId of expectedAll32) {
      expect(
        coveredChapterIds.has(chId),
        `KSSM chapter "${chId}" is not covered by any game level`,
      ).toBe(true);
    }
  });

  it('returns at least 1 recommended game for every chapter in allChapters', () => {
    for (const chapter of allChapters) {
      const recs = getRecommendedGamesForChapter(chapter.id);
      expect(
        recs.length,
        `getRecommendedGamesForChapter("${chapter.id}") returned empty array`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it('provides valid science gate questions and classification waves for ALL 77 levels', () => {
    let checkedLevels = 0;

    for (const game of GAMES_CATALOG) {
      for (const level of game.levels) {
        checkedLevels += 1;

        const questions = getLevelQuestions(level);
        expect(
          questions.length,
          `${game.id} L${level.levelNumber} getLevelQuestions() returned empty array`,
        ).toBeGreaterThan(0);

        for (const q of questions) {
          expect(
            q.options.length,
            `${game.id} L${level.levelNumber} question "${q.id}" has fewer than 3 options`,
          ).toBeGreaterThanOrEqual(3);
          expect(
            q.correctIndex,
            `${game.id} L${level.levelNumber} question "${q.id}" correctIndex < 0`,
          ).toBeGreaterThanOrEqual(0);
          expect(
            q.correctIndex,
            `${game.id} L${level.levelNumber} question "${q.id}" correctIndex out of range`,
          ).toBeLessThan(q.options.length);
        }

        const wave = getClassificationWave(level, 0);
        expect(
          wave.correctItems.length,
          `${game.id} L${level.levelNumber} wave.correctItems is empty`,
        ).toBeGreaterThan(0);
        expect(
          wave.wrongItems.length,
          `${game.id} L${level.levelNumber} wave.wrongItems is empty`,
        ).toBeGreaterThan(0);
      }
    }

    expect(checkedLevels).toBe(77);
  });

  it('round-trips gameProgress in storage, clamps invalid values, filters difficulties, and supports legacy v1 JSON', () => {
    const progress = createDefaultProgress();
    progress.gameProgress = {
      'super-mario-sains:1': {
        bestScore: 540,
        bestStars: 3,
        completedDifficulties: ['mudah', 'sederhana'],
        attempts: 4,
        lastPlayed: '2026-12-22',
      },
      'prisma-lazer:11': {
        bestScore: 910,
        bestStars: 2,
        completedDifficulties: ['sukar'],
        attempts: 1,
        lastPlayed: '2026-12-21',
      },
    };

    const exported = exportProgressJson(progress);
    const roundTripped = importProgressJson(exported);
    expect(roundTripped.ok).toBe(true);
    if (roundTripped.ok) {
      expect(roundTripped.progress.gameProgress).toEqual(progress.gameProgress);
    }

    // Clamp invalid scores/stars/attempts and filter invalid/duplicate difficulties
    const dirtyJson = JSON.stringify({
      xp: 50,
      chapters: {},
      uasaHistory: [],
      flashcardRatings: {},
      diagnosticWeakIds: [],
      diagnosticCompleted: false,
      gameProgress: {
        'imun-kubu:2': {
          bestScore: -120,
          bestStars: 99,
          completedDifficulties: ['mudah', 'impossible', 'mudah', 42, 'sukar'],
          attempts: -3,
          lastPlayed: '2026-12-20',
        },
        'orbit-slingshot:5': {
          bestScore: 300.9,
          bestStars: -5,
          completedDifficulties: ['sederhana', 'hard'],
          attempts: 2.7,
          lastPlayed: '2026-12-19',
        },
      },
    });
    const dirtyImported = importProgressJson(dirtyJson);
    expect(dirtyImported.ok).toBe(true);
    if (dirtyImported.ok) {
      expect(dirtyImported.progress.gameProgress['imun-kubu:2']).toEqual({
        bestScore: 0,
        bestStars: 3,
        completedDifficulties: ['mudah', 'sukar'],
        attempts: 0,
        lastPlayed: '2026-12-20',
      });
      expect(dirtyImported.progress.gameProgress['orbit-slingshot:5']).toEqual({
        bestScore: 300,
        bestStars: 0,
        completedDifficulties: ['sederhana'],
        attempts: 2,
        lastPlayed: '2026-12-19',
      });
    }

    // Legacy v1 JSON lacking gameProgress
    const legacyV1Json = JSON.stringify({
      xp: 120,
      streakDays: 3,
      lastActiveDate: '2026-12-15',
      chapters: {},
      uasaHistory: [],
      flashcardRatings: {},
      diagnosticWeakIds: [],
      diagnosticCompleted: false,
    });
    const legacyImported = importProgressJson(legacyV1Json);
    expect(legacyImported.ok).toBe(true);
    if (legacyImported.ok) {
      expect(legacyImported.progress.gameProgress).toEqual({});
      expect(legacyImported.progress.xp).toBe(120);
      expect(legacyImported.progress.streakDays).toBe(3);
    }
  });

  describe('Programmatic Playability & Geometry Verification (All 11 Levels)', () => {
    it('Kembara Saintis (SuperMarioSains) has zero pipe-block traps, clearable pipes/pits, and clean coins across 11 levels x 3 modes', () => {
      const game = getGameById('super-mario-sains')!;
      for (const lv of game.levels) {
        for (const diffKey of ['mudah', 'sederhana', 'sukar'] as const) {
          const cfg = DIFFICULTY_CONFIGS[diffKey];
          const w = buildWorld(lv.levelNumber, lv.seed, cfg.lives, cfg.speed);

          // At least 3 question blocks
          const qBlocks = w.blocks.filter((b) => b.kind === 'question');
          expect(qBlocks.length, `L${lv.levelNumber} ${diffKey} needs >= 3 ? blocks`).toBeGreaterThanOrEqual(3);

          // Every pipe must be easily jump-clearable (<= 64px) and NEVER directly under a block
          for (const pipe of w.pipes) {
            expect(pipe.h, `L${lv.levelNumber} pipe too tall: ${pipe.h}`).toBeLessThanOrEqual(64);
            for (const block of w.blocks) {
              const horizontalOverlap =
                block.x < pipe.x + pipe.w + 40 && block.x + block.w > pipe.x - 40;
              expect(
                horizontalOverlap,
                `L${lv.levelNumber} ${diffKey} pipe-block trap: pipe [${pipe.x},${pipe.x + pipe.w}] vs block [${block.x},${block.x + block.w}]`,
              ).toBe(false);
            }
          }

          // Every pit gap between ground segments must be safely jumpable (<= 106px)
          const segs = [...w.groundSegs].sort((a, b) => a.x - b.x);
          for (let i = 0; i < segs.length - 1; i += 1) {
            const gap = segs[i + 1].x - (segs[i].x + segs[i].w);
            expect(gap, `L${lv.levelNumber} ${diffKey} pit too wide: ${gap}px`).toBeLessThanOrEqual(106);
          }

          // No coin overlaps a block or pipe
          const solids = [...w.blocks, ...w.pipes];
          for (const c of w.coins) {
            for (const s of solids) {
              const hit =
                c.x + c.r > s.x &&
                c.x - c.r < s.x + s.w &&
                c.y + c.r > s.y &&
                c.y - c.r < s.y + s.h;
              expect(hit, `L${lv.levelNumber} coin overlaps solid at (${c.x},${c.y})`).toBe(false);
            }
          }

          // Flagpole sits solidly on final ground segment and spawn is safe
          expect(w.py + PLAYER_H).toBe(GROUND_Y);
          expect(w.px + PLAYER_W).toBeLessThan(segs[0].x + segs[0].w);
          const lastSeg = segs[segs.length - 1];
          expect(w.flagX).toBeGreaterThan(lastSeg.x);
          expect(w.flagX).toBeLessThan(lastSeg.x + lastSeg.w);
        }
      }
    });

    it('Prisma Lazer solves 11/11 levels using each tile solvedRot', () => {
      for (let lv = 1; lv <= 11; lv += 1) {
        expect(PUZZLE_LEVELS[lv], `Missing puzzle level ${lv}`).toBeDefined();
        const { grid } = buildGrid(lv);
        for (const row of grid) {
          for (const tile of row) {
            if (!tile.fixed) tile.rot = tile.solvedRot;
          }
        }
        const traced = traceBeams(grid);
        expect(traced.targetsTotal, `Prisma L${lv} needs >= 1 target`).toBeGreaterThanOrEqual(1);
        expect(traced.targetsLit, `Prisma L${lv} unsolved`).toBe(traced.targetsTotal);
      }
    });

    it('Imun Kubu builds valid winding maps with >= 6 pads across all 11 levels', () => {
      for (let lv = 1; lv <= 11; lv += 1) {
        const { path, pads } = buildLevelMap(lv);
        expect(path.length, `Imun L${lv} needs >= 5 path points`).toBeGreaterThanOrEqual(5);
        expect(pads.length, `Imun L${lv} needs >= 6 build pads`).toBeGreaterThanOrEqual(6);
      }
    });

    it('Orbit Slingshot makes every single beacon reachable across all 11 levels', () => {
      const game = getGameById('orbit-slingshot')!;
      for (const lv of game.levels) {
        const map = buildOrbitalMap(lv.seed, lv.levelNumber, lv.waveOrHazardCount);
        const reachable = new Array(map.beacons.length).fill(false);

        for (let deg = -75; deg <= 75; deg += 3) {
          for (let pwr = 30; pwr <= 100; pwr += 10) {
            const vel = getLaunchVelocity(deg, pwr);
            let x = map.launchX;
            let y = map.launchY;
            let vx = vel.vx;
            let vy = vel.vy;
            for (let step = 0; step < 260; step += 1) {
              const next = stepProbePhysics(x, y, vx, vy, map.planets, 1 / 30);
              x = next.x;
              y = next.y;
              vx = next.vx;
              vy = next.vy;
              if (x < -45 || x > 845 || y < -45 || y > 525) break;
              if (map.planets.some((p) => Math.hypot(x - p.x, y - p.y) <= p.radius + 6)) break;
              if (map.asteroids.some((a) => Math.hypot(x - a.x, y - a.y) <= a.radius + 7)) break;
              map.beacons.forEach((b, bi) => {
                if (Math.hypot(x - b.x, y - b.y) <= b.radius + 11) reachable[bi] = true;
              });
            }
          }
        }

        const unreachable = reachable.filter((ok) => !ok).length;
        expect(unreachable, `Orbit L${lv.levelNumber} has ${unreachable} unreachable beacon(s)`).toBe(0);
      }
    });
  });

  describe('Static DESIGN.md & RAM-safety compliance audit', () => {
    const gameFiles = collectFilesRecursive(GAMES_DIR, ['.ts', '.tsx']);
    const extraFiles = AUDITED_EXTRA_FILES.map((rel) => join(ROOT_DIR, rel));
    const allAuditedFiles = Array.from(new Set([...gameFiles, ...extraFiles]));

    it('finds 0 em-dash, 0 raw hex codes in .tsx, 0 transition-all, and 0 shadowBlur calls', () => {
      const violations: string[] = [];

      const hexRegex = /#[0-9a-fA-F]{3,8}\b/g;
      const transitionAllRegex = /\btransition-all\b|transition\s*:\s*all\b/g;
      const shadowBlurRegex = /\bshadowBlur\b/g;

      for (const filePath of allAuditedFiles) {
        const relPath = relative(ROOT_DIR, filePath).replace(/\\/g, '/');
        const content = readFileSync(filePath, 'utf8');

        // 1. Em-dash check (\u2014)
        for (let i = 0; i < content.length; i += 1) {
          if (content[i] === '\u2014') {
            violations.push(`${relPath}:${getLineNumber(content, i)} contains em-dash (\\u2014)`);
          }
        }

        // 2. Raw hex codes in .tsx files
        if (filePath.endsWith('.tsx')) {
          hexRegex.lastIndex = 0;
          let match: RegExpExecArray | null;
          while ((match = hexRegex.exec(content)) !== null) {
            violations.push(
              `${relPath}:${getLineNumber(content, match.index)} contains raw hex color "${match[0]}"`,
            );
          }
        }

        // 3. transition-all / transition: all
        transitionAllRegex.lastIndex = 0;
        let transMatch: RegExpExecArray | null;
        while ((transMatch = transitionAllRegex.exec(content)) !== null) {
          violations.push(
            `${relPath}:${getLineNumber(content, transMatch.index)} contains "${transMatch[0]}"`,
          );
        }

        // 4. shadowBlur (RAM/perf gate)
        shadowBlurRegex.lastIndex = 0;
        let shadowMatch: RegExpExecArray | null;
        while ((shadowMatch = shadowBlurRegex.exec(content)) !== null) {
          violations.push(
            `${relPath}:${getLineNumber(content, shadowMatch.index)} references "shadowBlur"`,
          );
        }
      }

      expect(violations, `Compliance violations found:\n${violations.join('\n')}`).toEqual([]);
    });

    it('verifies every game engine file exports both named and default export and calls useGameCanvas', () => {
      const engineFiles = collectFilesRecursive(ENGINES_DIR, ['.tsx']);
      expect(engineFiles).toHaveLength(7);

      const issues: string[] = [];

      for (const filePath of engineFiles) {
        const relPath = relative(ROOT_DIR, filePath).replace(/\\/g, '/');
        const content = readFileSync(filePath, 'utf8');

        const hasNamedExport =
          /\bexport\s+(?:function|const|class)\s+[A-Z]\w*/.test(content) ||
          /\bexport\s*\{[^}]*\b[A-Z]\w*\b[^}]*\}/.test(content);
        const hasDefaultExport = /\bexport\s+default\b/.test(content);
        const callsUseGameCanvas = /\buseGameCanvas\s*\(/.test(content);

        if (!hasNamedExport) {
          issues.push(`${relPath}: missing named component export`);
        }
        if (!hasDefaultExport) {
          issues.push(`${relPath}: missing default export`);
        }
        if (!callsUseGameCanvas) {
          issues.push(`${relPath}: does not call useGameCanvas(...)`);
        }
      }

      expect(issues, `Game engine contract issues:\n${issues.join('\n')}`).toEqual([]);
    });
  });
});
