import { useState } from 'react';
import { ArrowDown, ArrowUp, Droplets, Scale } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface DensityLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface MaterialPreset {
  id: string;
  name: string;
  nameEn: string;
  density: number;
  mass: number;
  volume: number;
  blockFill: string;
  blockStroke: string;
  textColor: string;
}

interface LiquidOption {
  id: string;
  name: string;
  nameEn: string;
  density: number;
  fill: string;
  surfaceFill: string;
}

const MATERIAL_PRESETS: MaterialPreset[] = [
  {
    id: 'gabus',
    name: 'Gabus',
    nameEn: 'Cork',
    density: 0.25,
    mass: 10,
    volume: 40,
    blockFill: '#d4a373',
    blockStroke: '#8d5b2d',
    textColor: '#1f160c',
  },
  {
    id: 'kayu',
    name: 'Kayu',
    nameEn: 'Wood',
    density: 0.7,
    mass: 35,
    volume: 50,
    blockFill: '#b07d4f',
    blockStroke: '#6e4726',
    textColor: '#ffffff',
  },
  {
    id: 'ais',
    name: 'Ais',
    nameEn: 'Ice',
    density: 0.92,
    mass: 46,
    volume: 50,
    blockFill: '#bae6fd',
    blockStroke: '#0284c7',
    textColor: '#0c2d48',
  },
  {
    id: 'air',
    name: 'Air Tulen',
    nameEn: 'Pure Water',
    density: 1.0,
    mass: 50,
    volume: 50,
    blockFill: '#38bdf8',
    blockStroke: '#0369a1',
    textColor: '#082f49',
  },
  {
    id: 'aluminium',
    name: 'Aluminium',
    nameEn: 'Aluminium',
    density: 2.7,
    mass: 81,
    volume: 30,
    blockFill: '#cbd5e1',
    blockStroke: '#475569',
    textColor: '#0f172a',
  },
  {
    id: 'besi',
    name: 'Besi',
    nameEn: 'Iron',
    density: 7.8,
    mass: 156,
    volume: 20,
    blockFill: '#64748b',
    blockStroke: '#1e293b',
    textColor: '#ffffff',
  },
];

const LIQUIDS: LiquidOption[] = [
  {
    id: 'water',
    name: 'Air (1.0 g/cm3)',
    nameEn: 'Water (1.0 g/cm3)',
    density: 1.0,
    fill: 'rgba(14, 165, 233, 0.36)',
    surfaceFill: 'rgba(56, 189, 248, 0.65)',
  },
  {
    id: 'oil',
    name: 'Minyak (0.8 g/cm3)',
    nameEn: 'Cooking Oil (0.8 g/cm3)',
    density: 0.8,
    fill: 'rgba(234, 179, 8, 0.34)',
    surfaceFill: 'rgba(250, 204, 21, 0.62)',
  },
  {
    id: 'mercury',
    name: 'Merkuri (13.6 g/cm3)',
    nameEn: 'Mercury (13.6 g/cm3)',
    density: 13.6,
    fill: 'rgba(148, 163, 184, 0.58)',
    surfaceFill: 'rgba(203, 213, 225, 0.82)',
  },
];

export function DensityLab({ dlpMode = false, onComplete }: DensityLabProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('kayu');
  const [mass, setMass] = useState<number>(35);
  const [volume, setVolume] = useState<number>(50);
  const [liquidId, setLiquidId] = useState<string>('water');

  const density = Number((mass / volume).toFixed(2));
  const activeLiquid = LIQUIDS.find((l) => l.id === liquidId) ?? LIQUIDS[0];
  const activePreset = MATERIAL_PRESETS.find((p) => p.id === selectedPresetId);

  const isFloating = density < activeLiquid.density - 0.01;
  const isNeutral = Math.abs(density - activeLiquid.density) <= 0.01;

  // Cylinder geometry constants inside viewBox 0..360 x 0..320
  const cylTop = 44;
  const cylBottom = 290;
  const baseLiquidLevelY = 148; // 100 cm3 mark when empty
  const blockHeight = Math.max(36, Math.min(64, 28 + volume * 0.36));
  const blockWidth = Math.max(54, Math.min(82, 46 + volume * 0.36));

  // Submerged ratio: 0..1
  const submergedRatio = isFloating
    ? Math.max(0.14, Math.min(0.95, density / activeLiquid.density))
    : 1;

  // Displaced water raises meniscus slightly
  const displacedVol = volume * submergedRatio;
  const liquidRisePx = Math.min(34, displacedVol * 0.32);
  const liquidTopY = baseLiquidLevelY - liquidRisePx;

  // Compute block top Y
  let blockTopY: number;
  if (isFloating) {
    blockTopY = liquidTopY - blockHeight * (1 - submergedRatio);
  } else if (isNeutral) {
    blockTopY = liquidTopY + 34;
  } else {
    blockTopY = cylBottom - blockHeight - 6;
  }

  const handleSelectPreset = (preset: MaterialPreset) => {
    setSelectedPresetId(preset.id);
    setMass(preset.mass);
    setVolume(preset.volume);
  };

  const handleReset = () => {
    setSelectedPresetId('kayu');
    setMass(35);
    setVolume(50);
    setLiquidId('water');
  };

  const blockFill = activePreset?.blockFill ?? 'var(--accent-primary)';
  const blockStroke = activePreset?.blockStroke ?? 'var(--accent-primary-hover)';
  const blockText = activePreset?.textColor ?? '#ffffff';

  const statusText = isFloating
    ? 'Terapung'
    : isNeutral
      ? 'Terampai (Neutral)'
      : 'Tenggelam';

  return (
    <LabFrame
      title="Makmal Ketumpatan & Keapungan"
      titleEn="Density & Buoyancy Lab"
      dlpMode={dlpMode}
      form={1}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: isFloating
              ? 'var(--success-soft)'
              : isNeutral
                ? 'var(--accent-gold-soft)'
                : 'var(--danger-soft)',
            color: isFloating
              ? 'var(--success)'
              : isNeutral
                ? 'var(--accent-gold)'
                : 'var(--danger)',
          }}
        >
          {isFloating ? (
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {statusText} ({density.toFixed(2)} g/cm3)
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Graduated Cylinder SVG */}
        <div
          className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 360 320"
            className="w-full h-auto max-w-[360px]"
            role="img"
            aria-label={`Silinder penyukat menunjukkan objek berketumpatan ${density} g/cm3 dalam ${activeLiquid.name}`}
          >
            {/* Base stand */}
            <rect
              x="76"
              y="290"
              width="208"
              height="14"
              rx="4"
              fill="var(--border-strong)"
            />

            {/* Cylinder inner glass background */}
            <rect
              x="104"
              y={cylTop}
              width="152"
              height={cylBottom - cylTop}
              rx="4"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
            />

            {/* Liquid body */}
            <rect
              x="106"
              y={liquidTopY}
              width="148"
              height={cylBottom - liquidTopY - 2}
              fill={activeLiquid.fill}
              style={{ transition: 'y 400ms ease, height 400ms ease' }}
            />

            {/* Liquid surface meniscus */}
            <ellipse
              cx="180"
              cy={liquidTopY}
              rx="74"
              ry="5"
              fill={activeLiquid.surfaceFill}
              style={{ transition: 'cy 400ms ease' }}
            />

            {/* Graduated tick marks on left wall */}
            {[
              { y: 245, label: '50' },
              { y: 196, label: '100' },
              { y: 148, label: '150' },
              { y: 100, label: '200' },
              { y: 58, label: '250' },
            ].map((tick) => (
              <g key={tick.label}>
                <line
                  x1="106"
                  y1={tick.y}
                  x2="120"
                  y2={tick.y}
                  stroke="var(--ink-muted)"
                  strokeWidth="1.5"
                />
                <text
                  x="96"
                  y={tick.y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--ink-muted)"
                >
                  {tick.label}
                </text>
              </g>
            ))}
            <text
              x="96"
              y="38"
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fill="var(--ink-muted)"
            >
              cm3
            </text>

            {/* Animated Object Block */}
            <g
              style={{
                transform: `translateY(${blockTopY}px)`,
                transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <rect
                x={180 - blockWidth / 2}
                y={0}
                width={blockWidth}
                height={blockHeight}
                rx="6"
                fill={blockFill}
                stroke={blockStroke}
                strokeWidth="2"
              />
              <text
                x="180"
                y={blockHeight / 2 + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={blockText}
              >
                {density.toFixed(2)}
              </text>
            </g>

            {/* Displaced volume indicator */}
            <text
              x="270"
              y={liquidTopY + 4}
              fontSize="11"
              fontWeight="600"
              fill="var(--ink-secondary)"
            >
              Paras cecair
            </text>
            <line
              x1="256"
              y1={liquidTopY}
              x2="266"
              y2={liquidTopY}
              stroke="var(--ink-secondary)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Live Formula Readout */}
          <div
            className="mt-3 w-full rounded-xl p-3 text-center"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              Formula Ketumpatan
            </p>
            <p className="mt-1 text-base sm:text-lg font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
              {'\u03C1'} = m / V = {mass} g / {volume} cm3 ={' '}
              <span style={{ color: 'var(--accent-primary)' }}>{density.toFixed(2)} g/cm3</span>
            </p>
          </div>
        </div>

        {/* Right: Controls & Conclusion */}
        <div className="lg:col-span-7 flex flex-col gap-5 min-w-0">
          {/* Material Presets */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                1. Pilih Bahan Pratetap
              </span>
              {dlpMode && (
                <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Material Presets
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {MATERIAL_PRESETS.map((preset) => {
                const active = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className="flex flex-col items-start rounded-xl px-3 py-2 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                      border: active
                        ? '1.5px solid var(--accent-primary)'
                        : '1px solid var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span className="text-xs sm:text-sm font-bold">
                      {preset.name}
                      {dlpMode ? ` (${preset.nameEn})` : ''}
                    </span>
                    <span className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {preset.density.toFixed(2)} g/cm3
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mass & Volume Sliders */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <label
                htmlFor="density-mass"
                className="flex items-center justify-between text-sm font-semibold mb-2"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  Jisim (m)
                </span>
                <span className="tabular-nums font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {mass} g
                </span>
              </label>
              <input
                id="density-mass"
                type="range"
                min={5}
                max={200}
                step={1}
                value={mass}
                onChange={(e) => {
                  setSelectedPresetId('custom');
                  setMass(Number(e.target.value));
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs tabular-nums mt-1" style={{ color: 'var(--ink-muted)' }}>
                <span>5 g</span>
                <span>200 g</span>
              </div>
            </div>

            <div>
              <label
                htmlFor="density-volume"
                className="flex items-center justify-between text-sm font-semibold mb-2"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span>Isi Padu (V)</span>
                <span className="tabular-nums font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {volume} cm3
                </span>
              </label>
              <input
                id="density-volume"
                type="range"
                min={10}
                max={100}
                step={1}
                value={volume}
                onChange={(e) => {
                  setSelectedPresetId('custom');
                  setVolume(Number(e.target.value));
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs tabular-nums mt-1" style={{ color: 'var(--ink-muted)' }}>
                <span>10 cm3</span>
                <span>100 cm3</span>
              </div>
            </div>
          </div>

          {/* Liquid Selector */}
          <div>
            <span className="flex items-center gap-1.5 text-sm font-bold mb-2" style={{ color: 'var(--ink-primary)' }}>
              <Droplets className="h-4 w-4" aria-hidden="true" />
              2. Pilih Jenis Cecair
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {LIQUIDS.map((liq) => {
                const active = liq.id === liquidId;
                return (
                  <button
                    key={liq.id}
                    type="button"
                    onClick={() => setLiquidId(liq.id)}
                    className="rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--theme-f1-soft)' : 'var(--bg-muted)',
                      border: active
                        ? '1.5px solid var(--theme-f1)'
                        : '1px solid var(--border-subtle)',
                      color: active ? 'var(--theme-f1)' : 'var(--ink-primary)',
                    }}
                  >
                    {dlpMode ? liq.nameEn : liq.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scientific Conclusion Box */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: isFloating
                ? 'var(--success-soft)'
                : isNeutral
                  ? 'var(--accent-gold-soft)'
                  : 'var(--danger-soft)',
              border: `1px solid ${
                isFloating
                  ? 'var(--success)'
                  : isNeutral
                    ? 'var(--accent-gold)'
                    : 'var(--danger)'
              }`,
            }}
          >
            <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Kesimpulan Pemerhatian:
            </p>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {isFloating ? (
                <>
                  Objek <strong>terapung</strong> kerana ketumpatannya (
                  <span className="tabular-nums font-semibold">{density.toFixed(2)} g/cm3</span>) lebih
                  rendah daripada ketumpatan cecair (
                  <span className="tabular-nums font-semibold">{activeLiquid.density.toFixed(2)} g/cm3</span>).
                  Kira-kira <span className="tabular-nums font-semibold">{Math.round(submergedRatio * 100)}%</span> isi
                  padu objek tenggelam di bawah permukaan cecair.
                </>
              ) : isNeutral ? (
                <>
                  Objek <strong>terampai di tengah cecair</strong> kerana ketumpatannya sama dengan
                  ketumpatan cecair (
                  <span className="tabular-nums font-semibold">{activeLiquid.density.toFixed(2)} g/cm3</span>).
                </>
              ) : (
                <>
                  Objek <strong>tenggelam</strong> ke dasar silinder kerana ketumpatannya (
                  <span className="tabular-nums font-semibold">{density.toFixed(2)} g/cm3</span>) lebih
                  tinggi daripada ketumpatan cecair (
                  <span className="tabular-nums font-semibold">{activeLiquid.density.toFixed(2)} g/cm3</span>).
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
