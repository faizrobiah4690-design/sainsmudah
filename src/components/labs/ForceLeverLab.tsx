import { useState } from 'react';
import { CheckCircle2, Footprints, Scale } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface ForceLeverLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type LeverClass = 1 | 2 | 3;

const LEVER_EXAMPLES: Record<
  LeverClass,
  { title: string; example: string; order: string; rule: string }
> = {
  1: {
    title: 'Tuas Kelas Pertama',
    example: 'Gunting, Playar, Jongkang-jongket',
    order: 'Beban - Fulkrum - Daya (Fulkrum di tengah)',
    rule: 'Boleh mengubah arah daya dan menghasilkan kelebihan mekanikal.',
  },
  2: {
    title: 'Tuas Kelas Kedua',
    example: 'Kereta Sorong, Pemecah Kekeras, Pembuka Botol',
    order: 'Fulkrum - Beban - Daya (Beban di tengah)',
    rule: 'Daya kecil dapat mengangkat beban besar kerana jarak daya lebih panjang.',
  },
  3: {
    title: 'Tuas Kelas Ketiga',
    example: 'Penyepit Ais, Joran Pancing, Lengan Manusia',
    order: 'Fulkrum - Daya - Beban (Daya di tengah)',
    rule: 'Daya lebih besar diperlukan, tetapi menghasilkan jarak gerakan yang luas dan laju.',
  },
};

export function ForceLeverLab({ dlpMode = false, onComplete }: ForceLeverLabProps) {
  const [mode, setMode] = useState<'lever' | 'pressure'>('lever');

  // Mode 1: Lever Seesaw
  const [leverClass, setLeverClass] = useState<LeverClass>(1);
  const [loadForce, setLoadForce] = useState<number>(40);
  const [loadDist, setLoadDist] = useState<number>(1.5);
  const [effortForce, setEffortForce] = useState<number>(30);
  const [effortDist, setEffortDist] = useState<number>(2.0);

  // Mode 2: Pressure P = F / A
  const [pressureScenario, setPressureScenario] = useState<'heel' | 'boot' | 'nail' | 'block'>('heel');
  const [appliedForce, setAppliedForce] = useState<number>(500);

  const loadMoment = Number((loadForce * loadDist).toFixed(1));
  const effortMoment = Number((effortForce * effortDist).toFixed(1));
  const diff = effortMoment - loadMoment;
  const isBalanced = Math.abs(diff) <= 1.5;

  // Seesaw angle (-14 to +14 degrees)
  const tiltDeg = isBalanced ? 0 : Math.max(-14, Math.min(14, diff * 0.25));

  // Pressure data
  const areaMap: Record<'heel' | 'boot' | 'nail' | 'block', { name: string; area: number; widthPx: number }> = {
    heel: { name: 'Kasut Tumit Tinggi', area: 0.0005, widthPx: 14 },
    boot: { name: 'Kasut Tapak Rata', area: 0.02, widthPx: 110 },
    nail: { name: 'Paku Tajam', area: 0.0001, widthPx: 8 },
    block: { name: 'Blok Kayu Tumpul', area: 0.01, widthPx: 88 },
  };
  const activeObj = areaMap[pressureScenario];
  const pressurePa = Math.round(appliedForce / activeObj.area);
  // Compression depth on foam (6px to 44px)
  const compressionPx = Math.min(44, Math.max(6, Math.log10(pressurePa) * 7.2 - 14));

  const handleReset = () => {
    setLeverClass(1);
    setLoadForce(40);
    setLoadDist(1.5);
    setEffortForce(30);
    setEffortDist(2.0);
    setPressureScenario('heel');
    setAppliedForce(500);
  };

  return (
    <LabFrame
      title="Simulator Tuas, Momen Daya & Tekanan"
      titleEn="Lever, Moment of Force & Pressure Simulator"
      dlpMode={dlpMode}
      form={2}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        mode === 'lever' ? (
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: isBalanced ? 'var(--success-soft)' : 'var(--accent-gold-soft)',
              color: isBalanced ? 'var(--success)' : 'var(--accent-gold)',
            }}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {isBalanced ? 'Tuas Seimbang!' : `Momen: ${loadMoment} vs ${effortMoment} Nm`}
          </span>
        ) : (
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
            Tekanan: {pressurePa.toLocaleString()} Pa
          </span>
        )
      }
    >
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 mb-5">
        <button
          type="button"
          onClick={() => setMode('lever')}
          className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'lever' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'lever' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          Mod 1: Tuas & Momen Daya
        </button>
        <button
          type="button"
          onClick={() => setMode('pressure')}
          className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'pressure' ? 'var(--theme-f2)' : 'var(--bg-muted)',
            color: mode === 'pressure' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          Mod 2: Tekanan (P = F / A)
        </button>
      </div>

      {mode === 'lever' ? (
        <div className="space-y-5">
          {/* Lever Classes Quick Reference */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {([1, 2, 3] as LeverClass[]).map((cls) => {
              const active = leverClass === cls;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setLeverClass(cls)}
                  className="rounded-xl p-3 text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                    border: active
                      ? '1.5px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                  }}
                >
                  <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {LEVER_EXAMPLES[cls].title}
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {LEVER_EXAMPLES[cls].example}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            className="rounded-xl p-3.5 text-xs sm:text-sm"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <strong>Susunan ({LEVER_EXAMPLES[leverClass].title}):</strong> {LEVER_EXAMPLES[leverClass].order}.{' '}
            {LEVER_EXAMPLES[leverClass].rule}
          </div>

          {/* Interactive Seesaw Equilibrium Simulator */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <svg
                viewBox="0 0 420 250"
                className="w-full h-auto max-w-[440px]"
                role="img"
                aria-label="Jongkang-jongket keseimbangan momen daya"
              >
                {/* Ground line */}
                <line x1="30" y1="210" x2="390" y2="210" stroke="var(--border-strong)" strokeWidth="3" />

                {/* Fulcrum triangle */}
                <polygon points="210,154 186,210 234,210" fill="var(--accent-gold)" />
                <text x="210" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                  Fulkrum (F)
                </text>

                {/* Rotating Beam */}
                <g
                  style={{
                    transform: `rotate(${tiltDeg}deg)`,
                    transformOrigin: '210px 150px',
                    transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect x="40" y="142" width="340" height="12" rx="4" fill="#475569" />

                  {/* Load Box on Left */}
                  {(() => {
                    const lx = 210 - loadDist * 50;
                    const size = 28 + loadForce * 0.22;
                    return (
                      <g>
                        <rect
                          x={lx - size / 2}
                          y={142 - size}
                          width={size}
                          height={size}
                          rx="4"
                          fill="#ea580c"
                          stroke="#7c2d12"
                          strokeWidth="2"
                        />
                        <text
                          x={lx}
                          y={142 - size / 2 + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="800"
                          fill="#ffffff"
                        >
                          {loadForce}N
                        </text>
                        <text x={lx} y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
                          d1 = {loadDist}m
                        </text>
                      </g>
                    );
                  })()}

                  {/* Effort Arrow & Weight on Right */}
                  {(() => {
                    const rx = 210 + effortDist * 50;
                    const size = 28 + effortForce * 0.22;
                    return (
                      <g>
                        <rect
                          x={rx - size / 2}
                          y={142 - size}
                          width={size}
                          height={size}
                          rx="4"
                          fill="#0284c7"
                          stroke="#0c4a6e"
                          strokeWidth="2"
                        />
                        <text
                          x={rx}
                          y={142 - size / 2 + 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="800"
                          fill="#ffffff"
                        >
                          {effortForce}N
                        </text>
                        <text x={rx} y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
                          d2 = {effortDist}m
                        </text>
                      </g>
                    );
                  })()}
                </g>
              </svg>

              {/* Moments comparison */}
              <div
                className="mt-2 w-full rounded-xl p-3 text-center"
                style={{
                  backgroundColor: isBalanced ? 'var(--success-soft)' : 'var(--bg-surface)',
                  border: `1px solid ${isBalanced ? 'var(--success)' : 'var(--border-subtle)'}`,
                }}
              >
                <p className="text-xs sm:text-sm font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  Momen Beban = {loadForce} x {loadDist} = <span style={{ color: 'var(--theme-f3)' }}>{loadMoment} Nm</span>
                  {' | '}
                  Momen Daya = {effortForce} x {effortDist} = <span style={{ color: 'var(--accent-primary)' }}>{effortMoment} Nm</span>
                </p>
                {isBalanced && (
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--success)' }}>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Keseimbangan Tercapai! (Beban x d1 = Daya x d2)
                  </p>
                )}
              </div>
            </div>

            {/* Sliders for Load & Effort */}
            <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
              <div
                className="rounded-xl p-4 space-y-3"
                style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--theme-f3)' }}>
                  Sebelah Kiri (Beban)
                </p>
                <div>
                  <label htmlFor="lever-load" className="flex justify-between text-xs sm:text-sm font-semibold mb-1">
                    <span>Beban (N)</span>
                    <span className="tabular-nums font-bold">{loadForce} N</span>
                  </label>
                  <input
                    id="lever-load"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={loadForce}
                    onChange={(e) => setLoadForce(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="lever-d1" className="flex justify-between text-xs sm:text-sm font-semibold mb-1">
                    <span>Jarak Beban dari Fulkrum (d1)</span>
                    <span className="tabular-nums font-bold">{loadDist.toFixed(1)} m</span>
                  </label>
                  <input
                    id="lever-d1"
                    type="range"
                    min={0.5}
                    max={3.0}
                    step={0.5}
                    value={loadDist}
                    onChange={(e) => setLoadDist(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>

              <div
                className="rounded-xl p-4 space-y-3"
                style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                  Sebelah Kanan (Daya)
                </p>
                <div>
                  <label htmlFor="lever-effort" className="flex justify-between text-xs sm:text-sm font-semibold mb-1">
                    <span>Daya (N)</span>
                    <span className="tabular-nums font-bold">{effortForce} N</span>
                  </label>
                  <input
                    id="lever-effort"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={effortForce}
                    onChange={(e) => setEffortForce(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label htmlFor="lever-d2" className="flex justify-between text-xs sm:text-sm font-semibold mb-1">
                    <span>Jarak Daya dari Fulkrum (d2)</span>
                    <span className="tabular-nums font-bold">{effortDist.toFixed(1)} m</span>
                  </label>
                  <input
                    id="lever-d2"
                    type="range"
                    min={0.5}
                    max={3.0}
                    step={0.5}
                    value={effortDist}
                    onChange={(e) => setEffortDist(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode 2: Pressure P = F / A */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 360 250"
              className="w-full h-auto max-w-[360px]"
              role="img"
              aria-label={`Visualisasi mampatan span oleh ${activeObj.name}`}
            >
              {/* Force arrow */}
              <line x1="180" y1="20" x2="180" y2="66" stroke="var(--danger)" strokeWidth="4" />
              <polygon points="180,74 172,60 188,60" fill="var(--danger)" />
              <text x="196" y="46" fontSize="12" fontWeight="700" fill="var(--danger)">
                Daya F = {appliedForce} N
              </text>

              {/* Pressing object */}
              <rect
                x={180 - activeObj.widthPx / 2}
                y={78 + compressionPx}
                width={activeObj.widthPx}
                height="62"
                rx="4"
                fill="#475569"
                stroke="var(--ink-primary)"
                strokeWidth="2"
                style={{ transition: 'y 300ms ease, x 300ms ease, width 300ms ease' }}
              />

              {/* Foam / Sponge block compressing */}
              <path
                d={`M50,140 L${180 - activeObj.widthPx / 2},140 L${180 - activeObj.widthPx / 2},${140 + compressionPx} L${180 + activeObj.widthPx / 2},${140 + compressionPx} L${180 + activeObj.widthPx / 2},140 L310,140 L310,226 L50,226 Z`}
                fill="#fde68a"
                stroke="#d97706"
                strokeWidth="2.5"
              />
              <text x="180" y="210" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">
                Span / Tanah Lembut
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
            <div>
              <p className="text-sm font-bold mb-2" style={{ color: 'var(--ink-primary)' }}>
                Pilih Luas Permukaan Sentuhan (A):
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['heel', 'boot', 'nail', 'block'] as const).map((key) => {
                  const item = areaMap[key];
                  const active = pressureScenario === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPressureScenario(key)}
                      className="rounded-xl p-3 text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                        border: active
                          ? '1.5px solid var(--accent-primary)'
                          : '1px solid var(--border-subtle)',
                      }}
                    >
                      <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {item.name}
                      </p>
                      <p className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        Luas A = {item.area} m2
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
            >
              <label htmlFor="pressure-force" className="flex justify-between text-sm font-bold mb-1.5">
                <span>Daya Dikenakan (F)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>{appliedForce} N</span>
              </label>
              <input
                id="pressure-force"
                type="range"
                min={100}
                max={600}
                step={50}
                value={appliedForce}
                onChange={(e) => setAppliedForce(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-sm font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                P = F / A = {appliedForce} N / {activeObj.area} m2 ={' '}
                <span style={{ color: 'var(--accent-primary)' }}>{pressurePa.toLocaleString()} Pa</span>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Semakin <strong>kecil luas permukaan sentuhan</strong>, semakin <strong>tinggi tekanan</strong> yang
                terhasil bagi daya yang sama.
              </p>
            </div>
          </div>
        </div>
      )}
    </LabFrame>
  );
}
