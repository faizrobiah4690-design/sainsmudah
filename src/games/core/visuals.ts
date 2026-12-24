import type { GamePalette } from './palette';

export function drawGlowOrb(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  coreColor: string,
  glowColor: string,
  alpha = 1,
): void {
  if (radius <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const halo = ctx.createRadialGradient(x, y, radius * 0.15, x, y, radius * 2.15);
  halo.addColorStop(0, glowColor);
  halo.addColorStop(0.55, glowColor);
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.globalAlpha = alpha * 0.36;
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = alpha;
  ctx.fillStyle = coreColor;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Crisp specular glint for tactile arcade feel
  ctx.globalAlpha = alpha * 0.55;
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(x - radius * 0.3, y - radius * 0.3, Math.max(1.2, radius * 0.28), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawCapsulePill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke?: string,
  lineWidth = 2,
): void {
  if (w <= 0 || h <= 0) return;
  const r = Math.min(w, h) * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + r, r, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();

  ctx.fillStyle = fill;
  ctx.fill();

  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawDangerTelegraph(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  progress: number,
  color: string,
  label?: string,
): void {
  const clamped = Math.max(0, Math.min(1, progress));
  const pulse = 0.55 + Math.sin(clamped * Math.PI * 6) * 0.45;
  ctx.save();

  ctx.globalAlpha = 0.14 + clamped * 0.22 * pulse;
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);

  ctx.globalAlpha = 0.5 + clamped * 0.45;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2 + clamped * 2;
  ctx.setLineDash([10, 6]);
  ctx.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2));
  ctx.setLineDash([]);

  // Inner sweep bar indicating imminent impact
  const fillW = w * clamped;
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = color;
  ctx.fillRect(x + (w - fillW) * 0.5, y, fillW, h);

  if (label) {
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = color;
    ctx.font = '800 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w * 0.5, y + h * 0.5);
  }

  ctx.restore();
}

export function drawFeverBanner(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  ratio: number,
  active: boolean,
  palette: GamePalette,
  elapsed = 0,
): void {
  const clamped = Math.max(0, Math.min(1, ratio));
  if (clamped <= 0.01 && !active) return;

  const barW = Math.min(260, width * 0.36);
  const barH = active ? 16 : 10;
  const barX = (width - barW) * 0.5;
  const pulse = active ? 0.85 + Math.sin(elapsed * 10) * 0.15 : 1;

  ctx.save();
  ctx.globalAlpha = pulse;
  drawCapsulePill(ctx, barX - 3, y - 3, barW + 6, barH + 6, palette.bezelBg, palette.bezelRim, 1.5);

  const fillW = Math.max(barH, barW * clamped);
  drawCapsulePill(
    ctx,
    barX,
    y,
    fillW,
    barH,
    active ? palette.fever : palette.gold,
  );

  // Gloss highlight strip
  ctx.globalAlpha = 0.35;
  drawCapsulePill(
    ctx,
    barX + 3,
    y + 2,
    Math.max(4, fillW - 6),
    Math.max(2, barH * 0.32),
    palette.inkOnAccent,
  );

  if (active) {
    ctx.globalAlpha = 0.96;
    ctx.font = '800 11px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = palette.bezelBg;
    ctx.fillText('MOD DEMAM SAINS x2!', width * 0.5, y + barH * 0.5 + 0.5);
  }
  ctx.restore();
}

export function drawOrganicWavePath(
  ctx: CanvasRenderingContext2D,
  points: ReadonlyArray<{ x: number; y: number }>,
  width: number,
  outerColor: string,
  innerColor: string,
  dotColor?: string,
  elapsed = 0,
): void {
  if (points.length < 2) return;

  const traceSmooth = () => {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    if (points.length === 2) {
      ctx.lineTo(points[1].x, points[1].y);
      return;
    }
    for (let i = 1; i < points.length - 1; i += 1) {
      const midX = (points[i].x + points[i + 1].x) * 0.5;
      const midY = (points[i].y + points[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
  };

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft outer halo rim using layered translucent stroke
  ctx.globalAlpha = 0.24;
  ctx.strokeStyle = outerColor;
  ctx.lineWidth = width + 10;
  traceSmooth();
  ctx.stroke();

  // Outer vessel wall
  ctx.globalAlpha = 0.95;
  ctx.strokeStyle = outerColor;
  ctx.lineWidth = width;
  traceSmooth();
  ctx.stroke();

  // Inner lumen flow channel
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = Math.max(2, width * 0.58);
  traceSmooth();
  ctx.stroke();

  // Flowing plasma dots sampled smoothly along segments
  if (dotColor) {
    const dotCount = Math.max(3, Math.min(18, points.length * 2));
    ctx.fillStyle = dotColor;
    ctx.globalAlpha = 0.72;
    const lastIdx = points.length - 1;
    for (let i = 0; i < dotCount; i += 1) {
      const t = ((i / dotCount) + elapsed * 0.22) % 1;
      const pos = t * lastIdx;
      const idx = Math.min(lastIdx - 1, Math.floor(pos));
      const localT = pos - idx;
      const a = points[idx];
      const b = points[idx + 1];
      const px = a.x + (b.x - a.x) * localT;
      const py = a.y + (b.y - a.y) * localT;
      const dotR = Math.max(2, width * 0.14);
      ctx.beginPath();
      ctx.arc(px, py, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawExpressiveEyes(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  lookX = 0,
  lookY = 0,
  mood: 'happy' | 'focused' | 'hurt' | 'excited' = 'happy',
  pupilColor = 'darkslategray',
  scleraColor = 'white',
): void {
  const sep = radius * 0.48;
  const eyeR = Math.max(2.6, radius * 0.26);
  const lx = Math.max(-1, Math.min(1, lookX)) * eyeR * 0.34;
  const ly = Math.max(-1, Math.min(1, lookY)) * eyeR * 0.34;

  ctx.save();
  for (let side = -1; side <= 1; side += 2) {
    const ex = cx + side * sep;
    const ey = cy;

    if (mood === 'hurt') {
      ctx.strokeStyle = pupilColor;
      ctx.lineWidth = Math.max(1.8, eyeR * 0.34);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - eyeR * 0.65, ey - eyeR * 0.55);
      ctx.lineTo(ex + eyeR * 0.65, ey + eyeR * 0.55);
      ctx.moveTo(ex + eyeR * 0.65, ey - eyeR * 0.55);
      ctx.lineTo(ex - eyeR * 0.65, ey + eyeR * 0.55);
      ctx.stroke();
      continue;
    }

    ctx.fillStyle = scleraColor;
    ctx.beginPath();
    ctx.ellipse(
      ex,
      ey,
      eyeR,
      mood === 'excited' ? eyeR * 1.15 : mood === 'focused' ? eyeR * 0.85 : eyeR,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    const pR = eyeR * (mood === 'excited' ? 0.54 : 0.5);
    ctx.fillStyle = pupilColor;
    ctx.beginPath();
    ctx.arc(ex + lx, ey + ly, pR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = scleraColor;
    ctx.beginPath();
    ctx.arc(ex + lx - pR * 0.3, ey + ly - pR * 0.32, Math.max(0.9, pR * 0.34), 0, Math.PI * 2);
    ctx.fill();

    if (mood === 'focused') {
      ctx.strokeStyle = pupilColor;
      ctx.lineWidth = Math.max(1.4, eyeR * 0.28);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - eyeR * 0.9, ey - eyeR * (side < 0 ? 1.1 : 0.72));
      ctx.lineTo(ex + eyeR * 0.9, ey - eyeR * (side < 0 ? 0.72 : 1.1));
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawStarShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points = 5,
  fill?: string,
  stroke?: string,
  rotation = 0,
): void {
  const safePoints = Math.max(3, Math.floor(points));
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < safePoints * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = rotation + (i * Math.PI) / safePoints - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.restore();
}

export function drawRoundedHex(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  fill: string,
  stroke?: string,
  lineWidth = 2,
  rotation = 0,
): void {
  const verts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 6; i += 1) {
    const a = rotation + (i * Math.PI) / 3 - Math.PI / 6;
    verts.push({
      x: cx + Math.cos(a) * radius,
      y: cy + Math.sin(a) * radius,
    });
  }

  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const prev = verts[(i + 5) % 6];
    const curr = verts[i];
    const next = verts[(i + 1) % 6];
    const p1x = curr.x + (prev.x - curr.x) * 0.22;
    const p1y = curr.y + (prev.y - curr.y) * 0.22;
    const p2x = curr.x + (next.x - curr.x) * 0.22;
    const p2y = curr.y + (next.y - curr.y) * 0.22;
    if (i === 0) ctx.moveTo(p1x, p1y);
    else ctx.lineTo(p1x, p1y);
    ctx.quadraticCurveTo(curr.x, curr.y, p2x, p2y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}
