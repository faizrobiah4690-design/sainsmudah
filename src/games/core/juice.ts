import { readGamePalette, type BiomeParticleKind } from './palette';

export interface FloatingPopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export interface JuiceState {
  trauma: number;
  shakeX: number;
  shakeY: number;
  shakeAngle: number;
  hitstop: number;
  flashAlpha: number;
  flashColor: string;
  fever: number;
  feverActive: boolean;
  feverTimer: number;
  popups: FloatingPopup[];
  time: number;
}

export interface SquashSpring {
  scaleX: number;
  scaleY: number;
  vx: number;
  vy: number;
}

export interface AmbientParticle {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  phase: number;
  alpha: number;
}

export interface AmbientField {
  kind: BiomeParticleKind;
  color: string;
  width: number;
  height: number;
  particles: AmbientParticle[];
}

const MAX_POPUPS = 24;

export function createJuiceState(): JuiceState {
  return {
    trauma: 0,
    shakeX: 0,
    shakeY: 0,
    shakeAngle: 0,
    hitstop: 0,
    flashAlpha: 0,
    flashColor: 'gold',
    fever: 0,
    feverActive: false,
    feverTimer: 0,
    popups: [],
    time: 0,
  };
}

export function addTrauma(state: JuiceState, amount: number): void {
  if (!Number.isFinite(amount) || amount <= 0) return;
  state.trauma = Math.min(1, state.trauma + amount);
}

export function triggerHitstop(state: JuiceState, durationSec: number): void {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return;
  state.hitstop = Math.min(0.25, Math.max(state.hitstop, durationSec));
}

export function triggerScreenFlash(
  state: JuiceState,
  color: string,
  alpha = 0.28,
): void {
  if (!Number.isFinite(alpha) || alpha <= 0) return;
  state.flashColor = color;
  state.flashAlpha = Math.min(0.65, Math.max(state.flashAlpha, alpha));
}

export function spawnPopup(
  state: JuiceState,
  x: number,
  y: number,
  text: string,
  color?: string,
  scale = 1,
  maxLife = 0.72,
): void {
  const palette = readGamePalette();
  const safeLife = maxLife > 0.1 ? maxLife : 0.72;
  if (state.popups.length >= MAX_POPUPS) {
    state.popups.shift();
  }
  state.popups.push({
    x,
    y,
    vy: -54,
    text,
    color: color ?? palette.gold,
    life: safeLife,
    maxLife: safeLife,
    scale: Math.max(0.6, Math.min(scale, 2.2)),
  });
}

export function addFever(
  state: JuiceState,
  amount: number,
  activeDurationSec = 7.5,
): boolean {
  if (!Number.isFinite(amount) || amount <= 0) return false;
  if (state.feverActive) {
    state.feverTimer = Math.min(activeDurationSec + 2, state.feverTimer + amount * 0.04);
    state.fever = 100;
    return false;
  }
  state.fever = Math.min(100, state.fever + amount);
  if (state.fever >= 100) {
    state.feverActive = true;
    state.feverTimer = activeDurationSec;
    const palette = readGamePalette();
    triggerScreenFlash(state, palette.fever, 0.26);
    addTrauma(state, 0.25);
    return true;
  }
  return false;
}

export function stepJuice(
  state: JuiceState,
  dt: number,
  maxOffset = 12,
): boolean {
  const safeDt = dt > 0 ? Math.min(dt, 0.05) : 0;
  state.time += safeDt;

  // Always decay shake, flash, and popups smoothly even during hitstop
  state.trauma = Math.max(0, state.trauma - safeDt * 1.9);
  if (state.trauma === 0) {
    state.shakeX = 0;
    state.shakeY = 0;
    state.shakeAngle = 0;
  } else {
    const shake = state.trauma * state.trauma;
    const t = state.time;
    state.shakeX = (Math.sin(t * 73.1) + Math.cos(t * 41.7) * 0.5) * 0.66 * maxOffset * shake;
    state.shakeY = (Math.cos(t * 67.3) + Math.sin(t * 53.9) * 0.5) * 0.66 * maxOffset * shake;
    state.shakeAngle = Math.sin(t * 49.3) * 0.018 * shake;
  }

  state.flashAlpha = Math.max(0, state.flashAlpha - safeDt * 1.75);

  for (let i = state.popups.length - 1; i >= 0; i -= 1) {
    const p = state.popups[i];
    p.life -= safeDt;
    if (p.life <= 0) {
      state.popups.splice(i, 1);
      continue;
    }
    p.y += p.vy * safeDt;
    p.vy *= Math.exp(-3.2 * safeDt);
  }

  if (state.hitstop > 0) {
    state.hitstop = Math.max(0, state.hitstop - safeDt);
    return true;
  }

  if (state.feverActive) {
    state.feverTimer -= safeDt;
    state.fever = Math.max(0, (state.feverTimer / 7.5) * 100);
    if (state.feverTimer <= 0) {
      state.feverActive = false;
      state.feverTimer = 0;
      state.fever = 0;
    }
  } else if (state.fever > 0) {
    state.fever = Math.max(0, state.fever - safeDt * 3.5);
  }

  return false;
}

export function drawPopups(
  ctx: CanvasRenderingContext2D,
  state: JuiceState,
  offsetX = 0,
  offsetY = 0,
): void {
  if (state.popups.length === 0) return;
  const palette = readGamePalette();
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < state.popups.length; i += 1) {
    const p = state.popups[i];
    const ratio = p.life / p.maxLife;
    const progress = 1 - ratio;
    const popScale = progress < 0.18
      ? 0.72 + (progress / 0.18) * 0.44
      : 1.16 - Math.min(0.24, (progress - 0.18) * 0.3);
    const alpha = ratio > 0.3 ? 1 : Math.max(0, ratio / 0.3);

    ctx.globalAlpha = alpha;
    ctx.save();
    ctx.translate(p.x - offsetX, p.y - offsetY);
    ctx.scale(p.scale * popScale, p.scale * popScale);
    ctx.font = '800 18px system-ui, -apple-system, sans-serif';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = palette.bezelBg;
    ctx.strokeText(p.text, 0, 0);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

export function drawScreenVignette(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: JuiceState,
  dangerRatio = 0,
): void {
  const palette = readGamePalette();
  ctx.save();

  if (state.feverActive) {
    const pulse = 0.24 + Math.sin(state.time * 9) * 0.08;
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.34,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.68,
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, palette.fever);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const clampedDanger = Math.max(0, Math.min(1, dangerRatio));
  if (clampedDanger > 0.02) {
    const pulse = 0.72 + Math.sin(state.time * 8) * 0.28;
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      Math.min(width, height) * 0.3,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.66,
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, palette.crimson);
    ctx.globalAlpha = clampedDanger * 0.34 * pulse;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  if (state.flashAlpha > 0.005) {
    ctx.globalAlpha = state.flashAlpha;
    ctx.fillStyle = state.flashColor;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.restore();
}

export function createSquash(): SquashSpring {
  return { scaleX: 1, scaleY: 1, vx: 0, vy: 0 };
}

export function impulseSquash(
  spring: SquashSpring,
  scaleX: number,
  scaleY: number,
): void {
  spring.scaleX = Math.max(0.55, Math.min(1.6, scaleX));
  spring.scaleY = Math.max(0.55, Math.min(1.6, scaleY));
  spring.vx = 0;
  spring.vy = 0;
}

export function stepSquash(
  spring: SquashSpring,
  dt: number,
  stiffness = 190,
  damping = 14,
): void {
  const safeDt = dt > 0 ? Math.min(dt, 0.05) : 0;
  const ax = (1 - spring.scaleX) * stiffness - spring.vx * damping;
  const ay = (1 - spring.scaleY) * stiffness - spring.vy * damping;
  spring.vx += ax * safeDt;
  spring.vy += ay * safeDt;
  spring.scaleX = Math.max(0.5, Math.min(1.7, spring.scaleX + spring.vx * safeDt));
  spring.scaleY = Math.max(0.5, Math.min(1.7, spring.scaleY + spring.vy * safeDt));
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function createAmbientField(
  width: number,
  height: number,
  kind: BiomeParticleKind,
  color: string,
  count = 22,
): AmbientField {
  const particles: AmbientParticle[] = [];
  const safeCount = Math.max(6, Math.min(48, Math.floor(count)));

  for (let i = 0; i < safeCount; i += 1) {
    const r1 = pseudoRandom(i * 3.1 + 1.3);
    const r2 = pseudoRandom(i * 7.7 + 2.9);
    const r3 = pseudoRandom(i * 11.3 + 5.1);

    let speedX = (r2 - 0.5) * 18;
    let speedY = -12 - r3 * 22;
    let radius = 1.6 + r3 * 2.8;

    if (kind === 'star') {
      speedX = -4 - r2 * 8;
      speedY = 0;
      radius = 1 + r3 * 2.2;
    } else if (kind === 'bubble') {
      speedX = (r2 - 0.5) * 10;
      speedY = -20 - r3 * 26;
      radius = 2.6 + r3 * 4.4;
    } else if (kind === 'ember') {
      speedX = (r2 - 0.5) * 24;
      speedY = -34 - r3 * 42;
      radius = 1.5 + r3 * 2.5;
    } else if (kind === 'spark') {
      speedX = -26 - r2 * 38;
      speedY = (r3 - 0.5) * 16;
      radius = 1.4 + r3 * 2.1;
    } else if (kind === 'spore') {
      speedX = (r2 - 0.5) * 14;
      speedY = -8 - r3 * 14;
      radius = 2 + r3 * 3.2;
    }

    particles.push({
      x: r1 * width,
      y: r2 * height,
      r: radius,
      speedX,
      speedY,
      phase: r3 * Math.PI * 2,
      alpha: 0.28 + r1 * 0.44,
    });
  }

  return { kind, color, width, height, particles };
}

export function updateAndDrawAmbient(
  ctx: CanvasRenderingContext2D,
  field: AmbientField,
  dt: number,
  elapsed: number,
): void {
  const { width, height, kind, color, particles } = field;
  const safeDt = dt > 0 ? Math.min(dt, 0.05) : 0;

  ctx.save();
  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i];
    const driftX = kind === 'bubble' || kind === 'spore' || kind === 'pollen'
      ? Math.sin(elapsed * 1.8 + p.phase) * 14
      : 0;

    p.x += (p.speedX + driftX) * safeDt;
    p.y += p.speedY * safeDt;

    if (p.x < -16) p.x = width + 12;
    else if (p.x > width + 16) p.x = -12;
    if (p.y < -16) p.y = height + 12;
    else if (p.y > height + 16) p.y = -12;

    if (kind === 'star') {
      const twinkle = 0.45 + 0.55 * Math.sin(elapsed * 3.1 + p.phase);
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'bubble') {
      ctx.globalAlpha = p.alpha * 0.85;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.globalAlpha = p.alpha * 0.35;
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(0.8, p.r * 0.25), 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'spark') {
      ctx.globalAlpha = p.alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.2, p.r * 0.7);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.speedX * 0.16, p.y - p.speedY * 0.16);
      ctx.stroke();
    } else if (kind === 'ember') {
      const fade = 0.55 + 0.45 * Math.sin(elapsed * 6 + p.phase);
      ctx.globalAlpha = p.alpha * fade;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.globalAlpha = p.alpha * 0.78;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
