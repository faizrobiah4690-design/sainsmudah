const DEFAULT_POOL_SIZE = 48;

interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  gravity: number;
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
        life: 0,
        maxLife: 0.4,
        color: 'gold',
        gravity: 220,
      };
    }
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
  ): void {
    const slot = this.slots[this.cursor];
    this.cursor = (this.cursor + 1) % this.slots.length;
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.vx = vx;
    slot.vy = vy;
    slot.color = color;
    slot.size = size;
    slot.life = maxLife;
    slot.maxLife = maxLife > 0 ? maxLife : 0.4;
    slot.gravity = gravity;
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
      );
    }
  }

  update(dt: number): void {
    for (let i = 0; i < this.slots.length; i += 1) {
      const p = this.slots[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  draw(ctx: CanvasRenderingContext2D, offsetX = 0, offsetY = 0): void {
    const prevAlpha = ctx.globalAlpha;
    for (let i = 0; i < this.slots.length; i += 1) {
      const p = this.slots[i];
      if (!p.active) continue;
      const ratio = p.life / p.maxLife;
      ctx.globalAlpha = ratio > 0 ? (ratio > 1 ? 1 : ratio) : 0;
      ctx.fillStyle = p.color;
      const half = p.size * 0.5;
      ctx.fillRect(p.x - offsetX - half, p.y - offsetY - half, p.size, p.size);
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
