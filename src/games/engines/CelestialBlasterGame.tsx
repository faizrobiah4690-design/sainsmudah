import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { GameShell } from '../components/GameShell';
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  useGameCanvas,
} from '../core/useGameCanvas';
import { getBiomeColors, readGamePalette } from '../core/palette';
import { ParticlePool } from '../core/particlePool';
import { getClassificationWave, getLevelQuestions } from '../core/scienceFeed';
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
}

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  fromBoss: boolean;
}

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
  phase: number;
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
  fireTimer: number;
  shieldBrokenTriggered: boolean;
  hurtTimer: number;
}

interface BlasterState {
  px: number;
  py: number;
  invulnTimer: number;
  fireCooldown: number;
  autoFire: boolean;
  spawnTimer: number;
  waveIndex: number;
  totalWaves: number;
  waveKills: number;
  waveQuota: number;
  wave: ClassificationWave;
  nova: number;
  novaRing: number;
  stars: StarDot[];
  bullets: Bullet[];
  targets: TargetShip[];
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
}

function nextRand(state: BlasterState): number {
  let s = (state.seedState + 0x6d2b79f5) >>> 0;
  state.seedState = s;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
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
  const bossMaxHp = Math.round((14 + levelNumber * 3) * (0.85 + 0.3 * diffSpeed));
  const s: BlasterState = {
    px: GAME_WIDTH * 0.5,
    py: GAME_HEIGHT - 66,
    invulnTimer: 0,
    fireCooldown: 0,
    autoFire: false,
    spawnTimer: 0.55,
    waveIndex: 0,
    totalWaves,
    waveKills: 0,
    waveQuota,
    wave,
    nova: 25,
    novaRing: 0,
    stars: [],
    bullets: [],
    targets: [],
    boss: {
      active: false,
      x: GAME_WIDTH * 0.5 - 64,
      y: -96,
      w: 128,
      h: 64,
      vx: 115 * diffSpeed,
      hp: bossMaxHp,
      maxHp: bossMaxHp,
      fireTimer: 1.4,
      shieldBrokenTriggered: false,
      hurtTimer: 0,
    },
    score: 0,
    lives,
    combo: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    feedbackText: `Gelombang 1: Tembak ${wave.correctLabel}!`,
    feedbackKind: 'info',
    feedbackTimer: 3.0,
    pausedByGate: false,
    ended: false,
    seedState: seed * 1664525 + levelNumber * 1013904223,
  };
  for (let i = 0; i < 48; i += 1) {
    s.stars.push({
      x: nextRand(s) * GAME_WIDTH,
      y: nextRand(s) * GAME_HEIGHT,
      speed: 25 + nextRand(s) * 95,
      r: 1 + nextRand(s) * 1.8,
    });
  }
  return s;
}

export function CelestialBlasterGame(props: GameEngineProps) {
  const { game, level, difficulty, dlpMode, onComplete, onExit, onNextLevel, onSelectLevel, levelProgress, onChangeDifficulty } =
    props;
  const diff = DIFFICULTY_CONFIGS[difficulty];
  const poolRef = useRef<ParticlePool>(new ParticlePool(48));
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
    const onKeyDown = (e: KeyboardEvent) => {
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
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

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
        if (st.score >= level.targetScore && st.lives >= Math.max(2, diff.lives - 1)) stars = 3;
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
    const pal = readGamePalette();
    st.nova = 0;
    st.novaRing = 18;
    setNovaPct(0);
    // Clear enemy bullets & targets safely
    st.bullets = st.bullets.filter((b) => !b.fromBoss);
    let cleared = 0;
    for (const t of st.targets) {
      if (t.isCorrect) {
        const pts = Math.round(45 * diff.scoreMultiplier);
        st.score += pts;
        cleared += 1;
      }
      poolRef.current.burst(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.gold, 5, 130, 0, 4, 0.4);
    }
    st.targets = [];
    if (st.boss.active) {
      st.boss.hp = Math.max(0, st.boss.hp - 7);
      st.boss.hurtTimer = 0.35;
      poolRef.current.burst(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.cyan, 16, 180, 0, 5, 0.55);
      if (st.boss.hp <= 0) {
        st.score += Math.round(350 * diff.scoreMultiplier);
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
        st.boss.hurtTimer = 0.5;
        st.nova = 100;
        const bonus = Math.round(220 * diff.scoreMultiplier);
        st.score += bonus;
        st.combo += 1;
        setNovaPct(100);
        setScore(st.score);
        setCombo(st.combo);
        st.feedbackText = `Perisai musnah! -${dmg} HP Bos & Nova Penuh!`;
        st.feedbackKind = 'good';
        st.feedbackTimer = 2.8;
        poolRef.current.burst(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.gold, 16, 190, 0, 5, 0.55);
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
      st.lives -= 1;
      st.combo = 0;
      st.invulnTimer = 1.25;
      st.feedbackText = reason;
      st.feedbackKind = 'bad';
      st.feedbackTimer = 2.8;
      setLives(st.lives);
      setCombo(0);
      poolRef.current.burst(st.px, st.py, readGamePalette().crimson, 12, 150, 0, 4, 0.42);
      playHit();
      if (st.lives <= 0) {
        finishRun(false);
      }
    },
    [finishRun],
  );

  const handleUpdate = useCallback(
    (dt: number, elapsed: number) => {
      const st = stateRef.current;
      const pal = readGamePalette();
      poolRef.current.update(dt);

      const speedFactor = relaxModeRef.current ? 0.75 : 1;
      const simDt = dt * speedFactor;

      // Starfield always drifts lightly
      for (const star of st.stars) {
        star.y += star.speed * (st.pausedByGate ? 0.15 : 1) * simDt;
        if (star.y > GAME_HEIGHT) {
          star.y = -4;
          star.x = nextRand(st) * GAME_WIDTH;
        }
      }

      if (st.ended || st.pausedByGate) return;

      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - simDt);
      if (st.fireCooldown > 0) st.fireCooldown = Math.max(0, st.fireCooldown - simDt);
      if (st.feedbackTimer > 0) st.feedbackTimer = Math.max(0, st.feedbackTimer - dt);
      if (st.novaRing > 0) {
        st.novaRing += simDt * 980;
        if (st.novaRing > GAME_WIDTH * 1.15) st.novaRing = 0;
      }

      // Keyboard movement
      const speed = 340;
      if (keysRef.current.left) st.px -= speed * simDt;
      if (keysRef.current.right) st.px += speed * simDt;
      if (keysRef.current.up) st.py -= speed * simDt;
      if (keysRef.current.down) st.py += speed * simDt;
      st.px = Math.max(30, Math.min(GAME_WIDTH - 30, st.px));
      st.py = Math.max(120, Math.min(GAME_HEIGHT - 36, st.py));

      // Twin plasma firing
      if ((st.autoFire || keysRef.current.fire || pointerActiveRef.current) && st.fireCooldown <= 0) {
        st.fireCooldown = keysRef.current.fire ? 0.16 : 0.24;
        st.bullets.push(
          { x: st.px - 10, y: st.py - 18, vx: 0, vy: -520, fromBoss: false },
          { x: st.px + 10, y: st.py - 18, vx: 0, vy: -520, fromBoss: false },
        );
        playLaser();
      }

      // Spawn classification targets when boss not active
      if (!st.boss.active) {
        st.spawnTimer -= simDt;
        if (st.spawnTimer <= 0 && st.targets.length < 7) {
          st.spawnTimer = Math.max(0.7, 1.35 / diff.speed);
          const isCorrect = nextRand(st) < 0.56;
          const items = isCorrect ? st.wave.correctItems : st.wave.wrongItems;
          const label = items[Math.floor(nextRand(st) * items.length)] ?? 'Sasaran';
          const w = Math.max(92, Math.min(148, 28 + label.length * 8.2));
          let x = 30 + nextRand(st) * (GAME_WIDTH - w - 60);
          let clear = true;
          for (let tries = 0; tries < 4; tries += 1) {
            const overlapsTop = st.targets.some(
              (other) => other.y < 60 && Math.abs(other.x + other.w * 0.5 - (x + w * 0.5)) < (other.w + w) * 0.55,
            );
            const tooCloseToPlayer = !isCorrect && Math.abs(x + w * 0.5 - st.px) < 60 && st.py < 180;
            if (!overlapsTop && !tooCloseToPlayer) {
              clear = true;
              break;
            }
            clear = false;
            x = 30 + nextRand(st) * (GAME_WIDTH - w - 60);
          }
          if (clear) {
            st.targets.push({
              x,
              y: -44,
              vx: (nextRand(st) - 0.5) * 44 * diff.speed,
              vy: (58 + level.levelNumber * 3.2) * diff.speed,
              w,
              h: 34,
              label,
              isCorrect,
              hp: 1,
              phase: nextRand(st) * Math.PI * 2,
            });
          }
        }
      } else {
        // Boss logic
        const b = st.boss;
        if (b.hurtTimer > 0) b.hurtTimer = Math.max(0, b.hurtTimer - simDt);
        if (b.y < 86) {
          b.y += 95 * simDt;
        } else {
          b.x += b.vx * simDt;
          if (b.x < 40) {
            b.x = 40;
            b.vx = Math.abs(b.vx);
          } else if (b.x + b.w > GAME_WIDTH - 40) {
            b.x = GAME_WIDTH - 40 - b.w;
            b.vx = -Math.abs(b.vx);
          }
          b.fireTimer -= simDt;
          if (b.fireTimer <= 0) {
            b.fireTimer = Math.max(0.7, 1.55 / diff.speed);
            const spread = level.levelNumber >= 6 ? [-90, 0, 90] : [-55, 55];
            for (const svx of spread) {
              st.bullets.push({
                x: b.x + b.w * 0.5,
                y: b.y + b.h,
                vx: svx,
                vy: 210 * diff.speed,
                fromBoss: true,
              });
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
          if (dx * dx + dy * dy <= 22 * 22) {
            st.bullets.splice(i, 1);
            damageShield('Terkena tembakan Bos! Elak bola plasma!');
          }
          continue;
        }

        // Player bullet vs Boss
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
          poolRef.current.burst(bul.x, bul.y, pal.gold, 4, 90, 0, 3, 0.25);

          // Trigger Science Gate when boss shield cracks at 50% HP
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
            st.score += Math.round(350 * diff.scoreMultiplier);
            setScore(st.score);
            poolRef.current.burst(st.boss.x + st.boss.w * 0.5, st.boss.y + st.boss.h * 0.5, pal.gold, 22, 210, 0, 6, 0.7);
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
            st.targets.splice(ti, 1);
            if (t.isCorrect) {
              st.combo += 1;
              st.waveKills += 1;
              const pts = Math.round(50 * Math.min(3, 1 + (st.combo - 1) * 0.25) * diff.scoreMultiplier);
              st.score += pts;
              st.nova = Math.min(100, st.nova + 16);
              setScore(st.score);
              setCombo(st.combo);
              setNovaPct(Math.floor(st.nova));
              st.feedbackText = `Tepat! ${t.label} (+${pts})`;
              st.feedbackKind = 'good';
              st.feedbackTimer = 1.4;
              poolRef.current.burst(t.x + t.w * 0.5, t.y + t.h * 0.5, pal.emerald, 10, 140, 0, 4, 0.42);
              playCoin();

              // Wave progression
              if (st.waveKills >= st.waveQuota) {
                st.waveKills = 0;
                st.waveIndex += 1;
                st.targets = [];
                if (st.waveIndex >= st.totalWaves) {
                  st.boss.active = true;
                  st.feedbackText = 'AMARAN! Bos Galaksi telah tiba!';
                  st.feedbackKind = 'info';
                  st.feedbackTimer = 3.0;
                } else {
                  st.wave = getClassificationWave(level, st.waveIndex);
                  st.feedbackText = `Gelombang ${st.waveIndex + 1}: Tembak ${st.wave.correctLabel}!`;
                  st.feedbackKind = 'info';
                  st.feedbackTimer = 3.2;
                  playCorrect();
                }
              }
            } else {
              damageShield(`Salah! ${t.label} bukan ${st.wave.correctLabel}.`);
            }
            break;
          }
        }
        if (hit) st.bullets.splice(i, 1);
      }

      // Move targets & handle player collision
      for (let ti = st.targets.length - 1; ti >= 0; ti -= 1) {
        const t = st.targets[ti];
        t.y += t.vy * simDt;
        t.x += Math.sin(elapsed * 2.2 + t.phase) * t.vx * simDt;
        t.x = Math.max(12, Math.min(GAME_WIDTH - t.w - 12, t.x));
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
            playCoin();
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
    [damageShield, diff.scoreMultiplier, diff.speed, finishRun, level],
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

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, biome.skyTop);
      bg.addColorStop(1, pal.space);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Twinkling starfield
      for (const s of st.stars) {
        ctx.fillStyle = hudLight;
        ctx.globalAlpha = 0.35 + (s.r / 3) * 0.6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Super Nova expanding ring
      if (st.novaRing > 0) {
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 6;
        ctx.globalAlpha = Math.max(0.15, 1 - st.novaRing / width);
        ctx.beginPath();
        ctx.arc(st.px, st.py, st.novaRing, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Classification Targets
      for (const t of st.targets) {
        ctx.fillStyle = pal.bgSurface;
        ctx.globalAlpha = 0.94;
        ctx.beginPath();
        ctx.roundRect(t.x, t.y, t.w, t.h, 12);
        ctx.fill();
        ctx.globalAlpha = 1;
        // In Mudah/Sederhana (hintVisible), show subtle tint border; in Sukar keep uniform for pure reading
        ctx.strokeStyle = diff.hintVisible
          ? t.isCorrect
            ? pal.emerald
            : pal.amber
          : pal.cyan;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = pal.inkPrimary;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.label, t.x + t.w * 0.5, t.y + t.h * 0.5 + 0.5);
      }

      // Boss Ship
      if (st.boss.active) {
        const b = st.boss;
        const flash = b.hurtTimer > 0;
        ctx.fillStyle = flash ? pal.gold : pal.violet;
        ctx.beginPath();
        ctx.moveTo(b.x + 18, b.y);
        ctx.lineTo(b.x + b.w - 18, b.y);
        ctx.lineTo(b.x + b.w, b.y + b.h * 0.5);
        ctx.lineTo(b.x + b.w - 22, b.y + b.h);
        ctx.lineTo(b.x + 22, b.y + b.h);
        ctx.lineTo(b.x, b.y + b.h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 3;
        ctx.stroke();
        // Boss glowing core
        ctx.fillStyle = pal.crimson;
        ctx.beginPath();
        ctx.arc(b.x + b.w * 0.5, b.y + b.h * 0.52, 13 + Math.sin(elapsed * 8) * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(b.x + b.w * 0.5, b.y + b.h * 0.52, 6, 0, Math.PI * 2);
        ctx.fill();
        // Boss HP bar
        ctx.fillStyle = hudDark;
        ctx.fillRect(b.x, b.y - 16, b.w, 8);
        ctx.fillStyle = pal.danger;
        ctx.fillRect(b.x + 1, b.y - 15, Math.max(0, (b.w - 2) * (b.hp / b.maxHp)), 6);
      }

      // Bullets
      for (const bul of st.bullets) {
        if (bul.fromBoss) {
          ctx.fillStyle = pal.crimson;
          ctx.beginPath();
          ctx.arc(bul.x, bul.y, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(bul.x, bul.y, 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = pal.cyan;
          ctx.fillRect(bul.x - 2.5, bul.y - 9, 5, 16);
          ctx.fillStyle = hudLight;
          ctx.fillRect(bul.x - 1, bul.y - 7, 2, 12);
        }
      }

      // Subtle laser sightline from starfighter
      ctx.save();
      ctx.strokeStyle = pal.cyan;
      ctx.globalAlpha = 0.2;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(st.px, st.py - 22);
      ctx.lineTo(st.px, 54);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Player Starfighter
      const blink = st.invulnTimer > 0 && Math.floor(elapsed * 18) % 2 === 0;
      if (!blink) {
        ctx.save();
        ctx.translate(st.px, st.py);
        // Thruster flame
        ctx.fillStyle = pal.amber;
        ctx.beginPath();
        ctx.moveTo(-7, 16);
        ctx.lineTo(0, 27 + Math.sin(elapsed * 45) * 4);
        ctx.lineTo(7, 16);
        ctx.closePath();
        ctx.fill();
        // Wings
        ctx.fillStyle = pal.cyan;
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(22, 16);
        ctx.lineTo(8, 12);
        ctx.lineTo(-8, 12);
        ctx.lineTo(-22, 16);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hudLight;
        ctx.lineWidth = 2;
        ctx.stroke();
        // Cockpit
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.ellipse(0, -2, 6, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Particles
      poolRef.current.draw(ctx);

      // Top Live Science Rule Banner (translucent dark backing for both themes)
      ctx.fillStyle = pal.space;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.roundRect(14, 10, width - 28, 38, 12);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = st.boss.active ? pal.danger : pal.accentPrimary;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = hudLight;
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (st.boss.active) {
        ctx.fillText(
          `BOS GALAKSI | HP: ${st.boss.hp}/${st.boss.maxHp} | Pecahkan perisai untuk Kuiz Bonus!`,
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

      // Crisp 1-line feedback banner at bottom (high contrast in light & dark mode)
      if (st.feedbackTimer > 0 && st.feedbackText) {
        ctx.globalAlpha = Math.min(1, st.feedbackTimer);
        ctx.fillStyle = pal.space;
        ctx.beginPath();
        ctx.roundRect(width * 0.5 - 220, height - 34, 440, 24, 10);
        ctx.fill();
        ctx.strokeStyle =
          st.feedbackKind === 'good'
            ? pal.emerald
            : st.feedbackKind === 'bad'
              ? pal.crimson
              : pal.cyan;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = hudLight;
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(st.feedbackText, width * 0.5, height - 22);
        ctx.globalAlpha = 1;
      }
    },
    [diff.hintVisible, level.biomeKey],
  );

  const { canvasRef } = useGameCanvas({
    paused: paused || Boolean(activeGate) || Boolean(result),
    onUpdate: handleUpdate,
    onDraw: handleDraw,
    onAutoPause: () => setPaused(true),
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerActiveRef.current && e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = GAME_WIDTH / rect.width;
    const scaleY = GAME_HEIGHT / rect.height;
    const st = stateRef.current;
    st.px = Math.max(30, Math.min(GAME_WIDTH - 30, (e.clientX - rect.left) * scaleX));
    st.py = Math.max(120, Math.min(GAME_HEIGHT - 36, (e.clientY - rect.top) * scaleY));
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
        <span
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold tabular-nums"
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
              const next = !stateRef.current.autoFire;
              stateRef.current.autoFire = next;
              setAutoFire(next);
            }}
            className="min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: autoFire ? 'var(--theme-f2-soft)' : 'var(--bg-surface)',
              color: autoFire ? 'var(--theme-f2)' : 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {autoFire ? 'Auto-Tembak: ON' : 'Auto-Tembak: OFF'}
          </button>
          <button
            type="button"
            disabled={novaPct < 100}
            onClick={triggerSuperNova}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer disabled:opacity-45"
            style={{
              backgroundColor: novaPct >= 100 ? 'var(--accent-gold)' : 'var(--bg-surface)',
              color: novaPct >= 100 ? 'var(--ink-primary)' : 'var(--ink-muted)',
              border: '1px solid var(--border-subtle)',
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
          pointerActiveRef.current = true;
          handlePointerMove(e);
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={() => {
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
