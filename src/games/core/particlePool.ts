export type ParticleShape = 'circle' | 'square' | 'spark' | 'ring' | 'star';

const DEFAULT_POOL_SIZE = 128;

interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  endRadius: number;
  life: number;
  maxLife: number;
  color: string;
  gravity: number;
  drag: number;
  shape: ParticleShape;
  rotation: number;
  spin: number;
}

function drawMiniStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  rotation: number,
): void {
  const innerR = outerR * 0.45;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = rotation + (i * Math.PI) / 5 - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export class ParticlePool {
  private readonly slots: ParticleSlot[];
  private cursor = 0;

  constructor(capacity = DEFAULT_POOL_SIZE) {
    const safeCapacity = Math.max(8, Math.min(capacity, DEFAULT_POOL_SIZE));
    this.slots = new Array<ParticleSlot>(safeCapacity);
    for (let i = 0; i < safeCapacity; i += 1) {
      this.slots[i] = {
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 3,
        endRadius: 36,
        life: 0,
        maxLife: 0.4,
        color: 'gold',
        gravity: 220,
        drag: 0,
        shape: 'circle',
        rotation: 0,
        spin: 0,
      };
    }
  }

  private nextSlot(): ParticleSlot {
    const slot = this.slots[this.cursor];
    this.cursor = (this.cursor + 1) % this.slots.length;
    return slot;
  }

  spawn(
    x: number,
    y: number,
    vx: number,
    vy: number,
    color: string,
    size = 4,
    maxLife = 0.45,
    gravity = 220,
    shape: ParticleShape = 'circle',
    drag = 0,
  ): void {
    const slot = this.nextSlot();
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.vx = vx;
    slot.vy = vy;
    slot.color = color;
    slot.size = size;
    slot.endRadius = Math.max(size * 4, 28);
    slot.life = maxLife > 0 ? maxLife : 0.4;
    slot.maxLife = slot.life;
    slot.gravity = gravity;
    slot.drag = Math.max(0, drag);
    slot.shape = shape;
    slot.rotation = ((this.cursor * 1.17) % (Math.PI * 2));
    slot.spin = shape === 'star' || shape === 'square' ? ((this.cursor % 2 === 0 ? 1 : -1) * 5.2) : 0;
  }

  burst(
    x: number,
    y: number,
    color: string,
    count = 8,
    speed = 130,
    gravity = 220,
    size = 4,
    maxLife = 0.42,
    shape: ParticleShape = 'circle',
    drag = 0.08,
  ): void {
    const n = Math.min(count, this.slots.length);
    for (let i = 0; i < n; i += 1) {
      const angle = (Math.PI * 2 * i) / n + (i % 2 === 0 ? 0.14 : -0.14);
      const scale = 0.55 + ((i * 37) % 10) / 14;
      this.spawn(
        x,
        y,
        Math.cos(angle) * speed * scale,
        Math.sin(angle) * speed * scale - 24,
        color,
        size,
        maxLife,
        gravity,
        shape,
        drag,
      );
    }
  }

  ring(
    x: number,
    y: number,
    color: string,
    maxRadius = 48,
    maxLife = 0.36,
  ): void {
    const slot = this.nextSlot();
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.vx = 0;
    slot.vy = 0;
    slot.color = color;
    slot.size = 6;
    slot.endRadius = Math.max(12, maxRadius);
    slot.life = maxLife > 0 ? maxLife : 0.36;
    slot.maxLife = slot.life;
    slot.gravity = 0;
    slot.drag = 0;
    slot.shape = 'ring';
    slot.rotation = 0;
    slot.spin = 0;
  }

  confetti(
    x: number,
    y: number,
    colors: readonly string[],
    count = 18,
  ): void {
    if (colors.length === 0) return;
    const n = Math.min(count, this.slots.length);
    for (let i = 0; i < n; i += 1) {
      const spread = (Math.PI * 1.15 * i) / Math.max(1, n - 1) - Math.PI * 1.075;
      const speed = 110 + ((i * 53) % 130);
      const color = colors[i % colors.length];
      const shape: ParticleShape = i % 3 === 0 ? 'star' : i % 2 === 0 ? 'square' : 'spark';
      this.spawn(
        x,
        y,
        Math.cos(spread) * speed,
        Math.sin(spread) * speed - 60,
        color,
        shape === 'star' ? 6 : 5,
        0.72 + ((i * 19) % 30) / 100,
        320,
        shape,
        0.22,
      );
    }
  }

  update(dt: number): void {
    if (dt <= 0) return;
    for (let i = 0; i < this.slots.length; i += 1) {
      const p = this.slots[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      if (p.shape === 'ring') continue;
      if (p.drag > 0) {
        const damp = Math.exp(-p.drag * 6 * dt);
        p.vx *= damp;
        p.vy *= damp;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;
    }
  }

  draw(ctx: CanvasRenderingContext2D, offsetX = 0, offsetY = 0): void {
    const prevAlpha = ctx.globalAlpha;
    for (let i = 0; i < this.slots.length; i += 1) {
      const p = this.slots[i];
      if (!p.active) continue;
      const ratio = p.life / p.maxLife;
      const alpha = ratio > 0 ? (ratio > 1 ? 1 : ratio) : 0;
      const sx = p.x - offsetX;
      const sy = p.y - offsetY;

      if (p.shape === 'ring') {
        const progress = 1 - alpha;
        const r = p.size + (p.endRadius - p.size) * (1 - (1 - progress) * (1 - progress));
        ctx.globalAlpha = alpha * 0.82;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, 5 * alpha);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.stroke();
        continue;
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        const r = Math.max(1, p.size * (0.45 + 0.55 * alpha));
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'spark') {
        const angle = Math.atan2(p.vy, p.vx);
        const len = Math.max(p.size * 2, Math.hypot(p.vx, p.vy) * 0.045);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(angle);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, p.size * 0.55);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.lineTo(len * 0.5, 0);
        ctx.stroke();
        ctx.restore();
      } else if (p.shape === 'star') {
        drawMiniStar(ctx, sx, sy, Math.max(2, p.size * (0.55 + 0.45 * alpha)), p.rotation);
      } else {
        const half = p.size * 0.5;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(p.rotation);
        ctx.fillRect(-half, -half, p.size, p.size);
        ctx.restore();
      }
    }
    ctx.globalAlpha = prevAlpha;
  }

  clear(): void {
    for (let i = 0; i < this.slots.length; i += 1) {
      this.slots[i].active = false;
    }
    this.cursor = 0;
  }
}
