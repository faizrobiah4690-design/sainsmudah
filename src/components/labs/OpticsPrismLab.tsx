import { useState } from 'react';
import { Sparkles, Sun } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface OpticsPrismLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type OpticsMode = 'reflection' | 'refraction' | 'prism';

const RAINBOW_BANDS = [
  { name: 'Merah', color: '#dc2626', offset: -18 },
  { name: 'Jingga', color: '#ea580c', offset: -12 },
  { name: 'Kuning', color: '#eab308', offset: -6 },
  { name: 'Hijau', color: '#16a34a', offset: 0 },
  { name: 'Biru', color: '#2563eb', offset: 6 },
  { name: 'Indigo', color: '#4f46e5', offset: 12 },
  { name: 'Ungu', color: '#9333ea', offset: 18 },
];

export function OpticsPrismLab({ dlpMode = false, onComplete }: OpticsPrismLabProps) {
  const [mode, setMode] = useState<OpticsMode>('reflection');
  const [angleDeg, setAngleDeg] = useState<number>(40);

  const rad = (angleDeg * Math.PI) / 180;
  // Snell's Law: Air (n=1.0) -> Glass (n=1.5)
  const refractedRad = Math.asin(Math.sin(rad) / 1.5);
  const refractedDeg = Number(((refractedRad * 180) / Math.PI).toFixed(1));

  const handleReset = () => {
    setMode('reflection');
    setAngleDeg(40);
  };

  // Geometry for reflection & refraction SVGs (origin at center (230, 165))
  const ox = 230;
  const oy = 165;
  const rayLen = 135;

  // Incident ray comes from top-left toward (ox, oy)
  const incX = ox - Math.sin(rad) * rayLen;
  const incY = oy - Math.cos(rad) * rayLen;

  // Reflected ray goes to top-right
  const refX = ox + Math.sin(rad) * rayLen;
  const refY = oy - Math.cos(rad) * rayLen;

  // Refracted ray goes into bottom-right glass
  const refrX = ox + Math.sin(refractedRad) * rayLen;
  const refrY = oy + Math.cos(refractedRad) * rayLen;

  return (
    <LabFrame
      title="Makmal Cermin, Pembiasan & Prisma"
      titleEn="Optics, Refraction & Prism Lab"
      dlpMode={dlpMode}
      form={1}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
          }}
        >
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          {mode === 'reflection' && `i = ${angleDeg}° | r = ${angleDeg}°`}
          {mode === 'refraction' && `i = ${angleDeg}° | r = ${refractedDeg}°`}
          {mode === 'prism' && `7 Warna Spektrum (ROYGBIV)`}
        </span>
      }
    >
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5">
        <button
          type="button"
          onClick={() => setMode('reflection')}
          className="rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'reflection' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'reflection' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          1. Pantulan (Cermin)
        </button>
        <button
          type="button"
          onClick={() => setMode('refraction')}
          className="rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'refraction' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'refraction' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          2. Pembiasan (Udara ke Kaca)
        </button>
        <button
          type="button"
          onClick={() => setMode('prism')}
          className="rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'prism' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'prism' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          3. Penyebaran Prisma (ROYGBIV)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Optical Ray Diagram SVG */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 460 310"
            className="w-full h-auto max-w-[460px]"
            role="img"
            aria-label="Rajah sinar optik interaktif"
          >
            <defs>
              <marker id="arrow-ray" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
              <marker id="arrow-refract" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9" />
              </marker>
            </defs>

            {mode === 'reflection' && (
              <g>
                {/* Normal line */}
                <line
                  x1={ox}
                  y1={24}
                  x2={ox}
                  y2={oy}
                  stroke="var(--ink-muted)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text x={ox + 6} y={36} fontSize="11" fontWeight="600" fill="var(--ink-muted)">
                  Garis Normal
                </text>

                {/* Mirror Surface */}
                <rect x="60" y={oy} width="340" height="14" fill="#94a3b8" rx="2" />
                <line x1="60" y1={oy} x2="400" y2={oy} stroke="#1e293b" strokeWidth="3" />
                <text x="230" y={oy + 34} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
                  Cermin Satah
                </text>

                {/* Incident Ray */}
                <line
                  x1={incX}
                  y1={incY}
                  x2={ox}
                  y2={oy}
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  markerEnd="url(#arrow-ray)"
                />
                {/* Reflected Ray */}
                <line
                  x1={ox}
                  y1={oy}
                  x2={refX}
                  y2={refY}
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  markerEnd="url(#arrow-ray)"
                />

                {/* Angle labels */}
                <text x={ox - 28} y={oy - 48} fontSize="12" fontWeight="700" fill="#d97706">
                  i = {angleDeg}°
                </text>
                <text x={ox + 10} y={oy - 48} fontSize="12" fontWeight="700" fill="#d97706">
                  r = {angleDeg}°
                </text>
              </g>
            )}

            {mode === 'refraction' && (
              <g>
                {/* Air & Glass media */}
                <rect x="30" y="20" width="400" height={oy - 20} fill="transparent" />
                <rect x="30" y={oy} width="400" height="130" fill="rgba(56, 189, 248, 0.22)" stroke="#0284c7" strokeWidth="1.5" />
                <text x="44" y="42" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
                  Udara (n = 1.00, kurang tumpat)
                </text>
                <text x="44" y={oy + 22} fontSize="12" fontWeight="700" fill="#0369a1">
                  Blok Kaca (n = 1.50, lebih tumpat)
                </text>

                {/* Normal line */}
                <line
                  x1={ox}
                  y1={24}
                  x2={ox}
                  y2={288}
                  stroke="var(--ink-muted)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />

                {/* Incident Ray */}
                <line
                  x1={incX}
                  y1={incY}
                  x2={ox}
                  y2={oy}
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  markerEnd="url(#arrow-ray)"
                />

                {/* Straight dashed continuation for comparison */}
                <line
                  x1={ox}
                  y1={oy}
                  x2={ox + Math.sin(rad) * rayLen}
                  y2={oy + Math.cos(rad) * rayLen}
                  stroke="var(--ink-muted)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Refracted Ray */}
                <line
                  x1={ox}
                  y1={oy}
                  x2={refrX}
                  y2={refrY}
                  stroke="#0ea5e9"
                  strokeWidth="3.5"
                  markerEnd="url(#arrow-refract)"
                />

                <text x={ox - 46} y={oy - 45} fontSize="12" fontWeight="700" fill="#d97706">
                  i = {angleDeg}°
                </text>
                <text x={ox + 12} y={oy + 66} fontSize="12" fontWeight="700" fill="#0284c7">
                  r = {refractedDeg}°
                </text>
              </g>
            )}

            {mode === 'prism' && (
              <g>
                {/* Dark screen background strip on right */}
                <rect x="385" y="40" width="16" height="230" rx="4" fill="#1e293b" />
                <text x="393" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                  Skrin
                </text>

                {/* White light beam incoming tilted by angleDeg slightly */}
                {(() => {
                  const tilt = (angleDeg - 40) * 0.6;
                  const entryY = 152 + tilt * 0.25;
                  return (
                    <>
                      <line
                        x1="28"
                        y1={172 + tilt}
                        x2="178"
                        y2={entryY}
                        stroke="#f8fafc"
                        strokeWidth="6"
                      />
                      <line
                        x1="28"
                        y1={172 + tilt}
                        x2="178"
                        y2={entryY}
                        stroke="#cbd5e1"
                        strokeWidth="1.5"
                        strokeDasharray="6 3"
                      />
                      <text x="36" y={156 + tilt} fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                        Cahaya Putih
                      </text>

                      {/* Rainbow dispersion inside & out */}
                      {RAINBOW_BANDS.map((band, idx) => {
                        const exitY = 155 + idx * 5.5;
                        const screenY = 112 + idx * 22 + tilt * 0.35;
                        return (
                          <g key={band.name}>
                            <line
                              x1="178"
                              y1={entryY}
                              x2="262"
                              y2={exitY}
                              stroke={band.color}
                              strokeWidth="2.5"
                              opacity="0.7"
                            />
                            <line
                              x1="262"
                              y1={exitY}
                              x2="385"
                              y2={screenY}
                              stroke={band.color}
                              strokeWidth="4.5"
                            />
                          </g>
                        );
                      })}
                    </>
                  );
                })()}

                {/* Equilateral Glass Prism */}
                <polygon
                  points="220,76 136,232 304,232"
                  fill="rgba(186, 230, 253, 0.32)"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
                <text x="220" y="254" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-secondary)">
                  Prisma Kaca
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Right: Angle Slider & Optical Rules */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <label
              htmlFor="optics-angle-slider"
              className="flex items-center justify-between text-sm font-bold mb-2"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span>{mode === 'prism' ? 'Sudut Cahaya Tuju' : 'Sudut Tuju (i)'}</span>
              <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {angleDeg}°
              </span>
            </label>
            <input
              id="optics-angle-slider"
              type="range"
              min={10}
              max={75}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-xs tabular-nums mt-1" style={{ color: 'var(--ink-muted)' }}>
              <span>10°</span>
              <span>45°</span>
              <span>75°</span>
            </div>
          </div>

          {/* Mode Explanation Card */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {mode === 'reflection' && (
              <>
                <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  Hukum Pantulan Cahaya
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Sudut tuju (<strong>i = {angleDeg}°</strong>) sentiasa <strong>sama dengan</strong> sudut
                  pantulan (<strong>r = {angleDeg}°</strong>). Sinar tuju, sinar pantulan dan garis normal
                  berada pada satah yang sama.
                </p>
              </>
            )}

            {mode === 'refraction' && (
              <>
                <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  Pembiasan Cahaya (Udara ke Kaca)
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Apabila cahaya bergerak dari medium <strong>kurang tumpat</strong> (udara) ke medium{' '}
                  <strong>lebih tumpat</strong> (kaca), kelajuan cahaya berkurang dan sinar dibiaskan{' '}
                  <strong>mendekati garis normal</strong> (r = {refractedDeg}° &lt; i = {angleDeg}°).
                </p>
              </>
            )}

            {mode === 'prism' && (
              <>
                <h4 className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  Penyebaran Cahaya (Spektrum ROYGBIV)
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Cahaya putih terdiri daripada 7 warna. Cahaya <strong>Merah</strong> bergerak paling
                  laju dalam kaca lalu dibiaskan paling sedikit, manakala cahaya <strong>Ungu</strong>{' '}
                  dibiaskan paling banyak.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {RAINBOW_BANDS.map((b) => (
                    <span
                      key={b.name}
                      className="rounded-md px-2 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: b.color,
                        color: b.name === 'Kuning' ? '#111827' : '#ffffff',
                      }}
                    >
                      {b.name}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
