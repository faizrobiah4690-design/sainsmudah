import { useEffect, useRef, useState } from 'react';
import { Flame, Snowflake, Thermometer } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface MatterStatesLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

type MatterState = 'pepejal' | 'cecair' | 'gas';

function getStateFromTemp(temp: number): MatterState {
  if (temp < 0) return 'pepejal';
  if (temp <= 100) return 'cecair';
  return 'gas';
}

export function MatterStatesLab({ dlpMode = false, onComplete }: MatterStatesLabProps) {
  const [temperature, setTemperature] = useState<number>(25);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tempRef = useRef<number>(temperature);
  tempRef.current = temperature;

  const state = getStateFromTemp(temperature);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cols = 6;
    const rows = 6;
    const spacingX = 36;
    const spacingY = 30;
    const startX = (width - (cols - 1) * spacingX) / 2;
    const startY = height - 30 - (rows - 1) * spacingY;

    const particles: Particle[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = startX + c * spacingX;
        const by = startY + r * spacingY;
        particles.push({
          x: bx,
          y: by,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          baseX: bx,
          baseY: by,
        });
      }
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastTime = 0;
    let tick = 0;

    const drawFrame = (dt: number) => {
      const t = tempRef.current;
      const currentState = getStateFromTemp(t);
      const stepScale = dt * 60;
      tick += 0.08 * stepScale;

      ctx.clearRect(0, 0, width, height);

      // Container background
      ctx.fillStyle = currentState === 'pepejal'
        ? 'rgba(56, 189, 248, 0.08)'
        : currentState === 'cecair'
          ? 'rgba(14, 165, 233, 0.12)'
          : 'rgba(249, 115, 22, 0.08)';
      ctx.fillRect(0, 0, width, height);

      const radius = 10;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (currentState === 'pepejal') {
          const vibAmp = Math.max(0.6, (t + 25) * 0.09);
          p.x = p.baseX + Math.sin(tick * 2.5 + i) * vibAmp;
          p.y = p.baseY + Math.cos(tick * 3.1 + i * 1.7) * vibAmp;
        } else if (currentState === 'cecair') {
          const speedScale = (0.7 + (t / 100) * 1.4) * stepScale;
          p.x += p.vx * speedScale;
          p.y += p.vy * speedScale + 0.08 * stepScale; // gentle gravity keeping liquid below mid-height

          if (p.x < radius + 8) {
            p.x = radius + 8;
            p.vx = Math.abs(p.vx);
          } else if (p.x > width - radius - 8) {
            p.x = width - radius - 8;
            p.vx = -Math.abs(p.vx);
          }

          const liquidSurface = height * 0.44;
          if (p.y < liquidSurface) {
            p.y = liquidSurface;
            p.vy = Math.abs(p.vy) * 0.6;
          } else if (p.y > height - radius - 6) {
            p.y = height - radius - 6;
            p.vy = -Math.abs(p.vy) * 0.85 - Math.random() * 0.6;
          }
        } else {
          // Gas: fast movement filling entire container
          const speedScale = (1.6 + ((t - 100) / 40) * 1.8) * stepScale;
          p.x += p.vx * speedScale;
          p.y += p.vy * speedScale;

          if (p.x < radius + 4) {
            p.x = radius + 4;
            p.vx = Math.abs(p.vx);
          } else if (p.x > width - radius - 4) {
            p.x = width - radius - 4;
            p.vx = -Math.abs(p.vx);
          }
          if (p.y < radius + 4) {
            p.y = radius + 4;
            p.vy = Math.abs(p.vy);
          } else if (p.y > height - radius - 4) {
            p.y = height - radius - 4;
            p.vy = -Math.abs(p.vy);
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          currentState === 'pepejal'
            ? '#0284c7'
            : currentState === 'cecair'
              ? '#0d9488'
              : '#ea580c';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    };

    const animate = (now: number) => {
      if (lastTime === 0) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      drawFrame(dt);
      if (!reducedMotionQuery.matches) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    drawFrame(0);
    if (!reducedMotionQuery.matches) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Reposition particles meaningfully when temperature state crosses boundary in reduced-motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    const cols = 6;
    const rows = 6;
    const radius = 10;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let px = 60 + c * 42;
        let py = height - 30 - r * 30;
        if (state === 'cecair') {
          px = 38 + c * 48 + ((r % 2) * 16);
          py = height * 0.52 + r * 22;
        } else if (state === 'gas') {
          px = 34 + c * 52 + ((r % 2) * 20);
          py = 28 + r * 44;
        }
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          state === 'pepejal' ? '#0284c7' : state === 'cecair' ? '#0d9488' : '#ea580c';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }
  }, [state, temperature]);

  const stateMeta = {
    pepejal: {
      label: 'Pepejal',
      labelEn: 'Solid',
      arrangement: 'Tersusun rapat dan teratur',
      movement: 'Bergetar pada kedudukan tetap sahaja',
      attraction: 'Sangat kuat',
      kinetic: 'Paling rendah',
      badgeBg: 'var(--accent-primary-soft)',
      badgeColor: 'var(--accent-primary)',
    },
    cecair: {
      label: 'Cecair',
      labelEn: 'Liquid',
      arrangement: 'Rapat tetapi tidak teratur (ada ruang kecil)',
      movement: 'Bergerak bebas, menggelongsor dan berlanggar',
      attraction: 'Sederhana kuat',
      kinetic: 'Sederhana',
      badgeBg: 'var(--theme-f2-soft)',
      badgeColor: 'var(--theme-f2)',
    },
    gas: {
      label: 'Gas',
      labelEn: 'Gas',
      arrangement: 'Berjauhan antara satu sama lain',
      movement: 'Bergerak rawak dengan laju tinggi ke semua arah',
      attraction: 'Sangat lemah',
      kinetic: 'Paling tinggi',
      badgeBg: 'var(--theme-f3-soft)',
      badgeColor: 'var(--theme-f3)',
    },
  }[state];

  const handleReset = () => setTemperature(25);

  return (
    <LabFrame
      title="Simulasi Zarah Jirim & Suhu"
      titleEn="Matter Particle & Temperature Simulator"
      dlpMode={dlpMode}
      form={1}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{ backgroundColor: stateMeta.badgeBg, color: stateMeta.badgeColor }}
        >
          <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
          {stateMeta.label}
          {dlpMode ? ` (${stateMeta.labelEn})` : ''} · {temperature}°C
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: HTML5 Canvas Container */}
        <div
          className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div
            className="w-full max-w-[360px] overflow-hidden rounded-xl"
            style={{
              border: '2px solid var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <canvas
              ref={canvasRef}
              width={340}
              height={280}
              className="w-full h-auto block"
              aria-label={`Simulasi zarah bagi keadaan ${stateMeta.label} pada suhu ${temperature} darjah Celsius`}
            />
          </div>
          <p className="mt-2.5 text-xs text-center" style={{ color: 'var(--ink-muted)' }}>
            Model zarah air (Takat beku: 0°C, Takat didih: 100°C)
          </p>
        </div>

        {/* Right: Temperature Controls & Properties Comparison */}
        <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
          {/* Quick State Presets */}
          <div>
            <span className="text-sm font-bold block mb-2" style={{ color: 'var(--ink-primary)' }}>
              Pilih Keadaan Jirim Pantas
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTemperature(-10)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: state === 'pepejal' ? 'var(--accent-primary)' : 'var(--bg-muted)',
                  color: state === 'pepejal' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Snowflake className="h-4 w-4" aria-hidden="true" />
                Pepejal
              </button>
              <button
                type="button"
                onClick={() => setTemperature(45)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: state === 'cecair' ? 'var(--theme-f2)' : 'var(--bg-muted)',
                  color: state === 'cecair' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                Cecair
              </button>
              <button
                type="button"
                onClick={() => setTemperature(120)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: state === 'gas' ? 'var(--theme-f3)' : 'var(--bg-muted)',
                  color: state === 'gas' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <Flame className="h-4 w-4" aria-hidden="true" />
                Gas
              </button>
            </div>
          </div>

          {/* Temperature Slider */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <label
              htmlFor="matter-temp-slider"
              className="flex items-center justify-between text-sm font-bold mb-2"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>Suhu Pemanasan / Penyejukan</span>
              <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {temperature}°C
              </span>
            </label>
            <input
              id="matter-temp-slider"
              type="range"
              min={-20}
              max={140}
              step={1}
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-xs tabular-nums mt-1" style={{ color: 'var(--ink-muted)' }}>
              <span>-20°C</span>
              <span>0°C (Lebur)</span>
              <span>100°C (Didih)</span>
              <span>140°C</span>
            </div>
          </div>

          {/* Live Particle Properties Table */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border-subtle)' }}
          >
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="px-3.5 py-2.5 font-semibold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}>
                    Susunan Zarah
                  </th>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {stateMeta.arrangement}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="px-3.5 py-2.5 font-semibold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}>
                    Pergerakan Zarah
                  </th>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {stateMeta.movement}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="px-3.5 py-2.5 font-semibold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}>
                    Daya Tarikan
                  </th>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {stateMeta.attraction}
                  </td>
                </tr>
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}>
                    Tenaga Kinetik
                  </th>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: stateMeta.badgeColor }}>
                    {stateMeta.kinetic}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
