import { useState } from 'react';
import { Lightbulb, Power, Zap } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface CircuitLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type CircuitType = 'series' | 'parallel';

export function CircuitLab({ dlpMode = false, onComplete }: CircuitLabProps) {
  const [circuitType, setCircuitType] = useState<CircuitType>('series');
  const [voltage, setVoltage] = useState<number>(6);
  const [bulbResistance, setBulbResistance] = useState<number>(4);
  const [switchOn, setSwitchOn] = useState<boolean>(true);
  const [bulb1Broken, setBulb1Broken] = useState<boolean>(false);

  // Circuit calculations
  let iTotal = 0;
  let i1 = 0;
  let i2 = 0;
  let v1 = 0;
  let v2 = 0;
  let rTotal = 0;

  if (switchOn) {
    if (circuitType === 'series') {
      if (bulb1Broken) {
        iTotal = 0;
        i1 = 0;
        i2 = 0;
        v1 = 0;
        v2 = 0;
        rTotal = Infinity;
      } else {
        rTotal = bulbResistance * 2;
        iTotal = voltage / rTotal;
        i1 = iTotal;
        i2 = iTotal;
        v1 = voltage / 2;
        v2 = voltage / 2;
      }
    } else {
      // Parallel
      i1 = bulb1Broken ? 0 : voltage / bulbResistance;
      i2 = voltage / bulbResistance;
      iTotal = i1 + i2;
      v1 = bulb1Broken ? 0 : voltage;
      v2 = voltage;
      rTotal = bulb1Broken ? bulbResistance : bulbResistance / 2;
    }
  } else {
    rTotal =
      circuitType === 'series'
        ? bulb1Broken
          ? Infinity
          : bulbResistance * 2
        : bulb1Broken
          ? bulbResistance
          : bulbResistance / 2;
  }

  const brightness1 = Math.min(1, i1 / 3);
  const brightness2 = Math.min(1, i2 / 3);

  const handleReset = () => {
    setCircuitType('series');
    setVoltage(6);
    setBulbResistance(4);
    setSwitchOn(true);
    setBulb1Broken(false);
  };

  const renderBulb = (x: number, y: number, label: string, brightness: number, broken: boolean) => {
    const glowOpacity = broken ? 0 : Math.min(0.85, brightness * 0.9);
    const bulbFill = broken
      ? '#475569'
      : brightness > 0.05
        ? '#facc15'
        : 'var(--bg-surface)';

    return (
      <g>
        {glowOpacity > 0.05 && (
          <circle
            cx={x}
            cy={y}
            r={24 + brightness * 14}
            fill="#fde047"
            opacity={glowOpacity * 0.45}
          />
        )}
        <circle
          cx={x}
          cy={y}
          r="18"
          fill={bulbFill}
          stroke={broken ? 'var(--danger)' : 'var(--ink-primary)'}
          strokeWidth="2.5"
        />
        {broken ? (
          <path
            d={`M${x - 8},${y - 8} L${x + 8},${y + 8} M${x + 8},${y - 8} L${x - 8},${y + 8}`}
            stroke="#f87171"
            strokeWidth="3"
          />
        ) : (
          <path
            d={`M${x - 8},${y + 3} Q${x},${y - 9} ${x + 8},${y + 3}`}
            fill="none"
            stroke="#78350f"
            strokeWidth="2"
          />
        )}
        <text
          x={x}
          y={y + 32}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="var(--ink-primary)"
        >
          {label} {broken ? '(Putus)' : ''}
        </text>
      </g>
    );
  };

  return (
    <LabFrame
      title="Makmal Litar Bersiri & Selari"
      titleEn="Series & Parallel Circuit Lab"
      dlpMode={dlpMode}
      form={2}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: iTotal > 0 ? 'var(--success-soft)' : 'var(--bg-muted)',
            color: iTotal > 0 ? 'var(--success)' : 'var(--ink-muted)',
          }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Arus: {iTotal.toFixed(2)} A
        </span>
      }
    >
      {/* Circuit Type Toggle */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => setCircuitType('series')}
          className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: circuitType === 'series' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: circuitType === 'series' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          Litar Bersiri {dlpMode ? '(Series)' : ''}
        </button>
        <button
          type="button"
          onClick={() => setCircuitType('parallel')}
          className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: circuitType === 'parallel' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: circuitType === 'parallel' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          Litar Selari {dlpMode ? '(Parallel)' : ''}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Live Circuit SVG */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 440 290"
            className="w-full h-auto max-w-[460px]"
            role="img"
            aria-label={`Rajah ${circuitType === 'series' ? 'litar bersiri' : 'litar selari'} dengan bacaan ammeter dan voltmeter`}
          >
            <style>{`
              @keyframes electronFlow {
                to { stroke-dashoffset: -28; }
              }
              .circuit-flow {
                stroke-dasharray: 6 8;
                animation: electronFlow 0.7s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .circuit-flow { animation: none; }
              }
            `}</style>

            {circuitType === 'series' ? (
              <g>
                {/* Main rectangular loop */}
                <rect
                  x="64"
                  y="64"
                  width="312"
                  height="168"
                  rx="8"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="4"
                />
                {/* Animated electron dots when current flows */}
                {iTotal > 0 && (
                  <rect
                    x="64"
                    y="64"
                    width="312"
                    height="168"
                    rx="8"
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="3"
                    className="circuit-flow"
                  />
                )}

                {/* Battery at bottom center */}
                <rect x="194" y="218" width="52" height="28" fill="var(--bg-canvas)" />
                <line x1="210" y1="214" x2="210" y2="250" stroke="var(--ink-primary)" strokeWidth="4" />
                <line x1="226" y1="222" x2="226" y2="242" stroke="var(--ink-primary)" strokeWidth="6" />
                <text x="220" y="268" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                  Sel Kering ({voltage} V)
                </text>

                {/* Switch on left wire */}
                <rect x="52" y="128" width="24" height="44" fill="var(--bg-canvas)" />
                <circle cx="64" cy="130" r="4" fill="var(--ink-primary)" />
                <circle cx="64" cy="170" r="4" fill="var(--ink-primary)" />
                <line
                  x1="64"
                  y1="170"
                  x2={switchOn ? 64 : 84}
                  y2={switchOn ? 130 : 136}
                  stroke={switchOn ? 'var(--success)' : 'var(--danger)'}
                  strokeWidth="4"
                />
                <text x="28" y="154" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                  Suis
                </text>

                {/* Ammeter on right wire */}
                <circle cx="376" cy="148" r="20" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2.5" />
                <text x="376" y="146" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-primary)">
                  A
                </text>
                <text x="376" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  {iTotal.toFixed(2)}A
                </text>

                {/* Two Bulbs on top branch */}
                {renderBulb(162, 64, 'Mentol 1', brightness1, bulb1Broken)}
                {renderBulb(284, 64, 'Mentol 2', brightness2, false)}
              </g>
            ) : (
              <g>
                {/* Outer loop (Branch 2 at top y=52, battery at bottom y=240) */}
                <path
                  d="M64,240 L64,52 L376,52 L376,240 Z"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="4"
                />
                {/* Middle parallel branch (Branch 1 at y=144) */}
                <line x1="64" y1="144" x2="376" y2="144" stroke="#0284c7" strokeWidth="4" />

                {/* Electron flow branch 2 (top) */}
                {switchOn && i2 > 0 && (
                  <path
                    d="M64,240 L64,52 L376,52 L376,240 Z"
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="3"
                    className="circuit-flow"
                  />
                )}
                {/* Electron flow branch 1 (middle) */}
                {switchOn && i1 > 0 && (
                  <line
                    x1="64"
                    y1="144"
                    x2="376"
                    y2="144"
                    stroke="#facc15"
                    strokeWidth="3"
                    className="circuit-flow"
                  />
                )}

                {/* Battery at bottom */}
                <rect x="194" y="226" width="52" height="28" fill="var(--bg-canvas)" />
                <line x1="210" y1="222" x2="210" y2="256" stroke="var(--ink-primary)" strokeWidth="4" />
                <line x1="226" y1="230" x2="226" y2="248" stroke="var(--ink-primary)" strokeWidth="6" />
                <text x="220" y="274" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                  Sel Kering ({voltage} V)
                </text>

                {/* Main Switch on bottom-left */}
                <rect x="52" y="182" width="24" height="36" fill="var(--bg-canvas)" />
                <circle cx="64" cy="184" r="4" fill="var(--ink-primary)" />
                <circle cx="64" cy="216" r="4" fill="var(--ink-primary)" />
                <line
                  x1="64"
                  y1="216"
                  x2={switchOn ? 64 : 84}
                  y2={switchOn ? 184 : 188}
                  stroke={switchOn ? 'var(--success)' : 'var(--danger)'}
                  strokeWidth="4"
                />
                <text x="28" y="204" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                  Suis
                </text>

                {/* Ammeter on main return wire */}
                <circle cx="376" cy="196" r="20" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2.5" />
                <text x="376" y="194" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-primary)">
                  A
                </text>
                <text x="376" y="207" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  {iTotal.toFixed(2)}A
                </text>

                {/* Bulbs on separate branches */}
                {renderBulb(220, 144, 'Mentol 1', brightness1, bulb1Broken)}
                {renderBulb(220, 52, 'Mentol 2', brightness2, false)}
              </g>
            )}
          </svg>

          {/* Live Ammeter & Voltmeter Readouts */}
          <div className="mt-3 grid grid-cols-3 gap-2 w-full">
            <div
              className="rounded-lg p-2.5 text-center"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>Arus Jumlah (I)</p>
              <p className="text-sm sm:text-base font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {iTotal.toFixed(2)} A
              </p>
            </div>
            <div
              className="rounded-lg p-2.5 text-center"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>Voltan M2 (V2)</p>
              <p className="text-sm sm:text-base font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                {v2.toFixed(1)} V
              </p>
            </div>
            <div
              className="rounded-lg p-2.5 text-center"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>Rintangan (R)</p>
              <p className="text-sm sm:text-base font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                {Number.isFinite(rTotal) ? `${rTotal.toFixed(1)} \u03A9` : 'Terbuka'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Controls & Observations */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          {/* Interactive Switch & Broken Bulb */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSwitchOn((s) => !s)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: switchOn ? 'var(--success-soft)' : 'var(--danger-soft)',
                color: switchOn ? 'var(--success)' : 'var(--danger)',
                border: `1.5px solid ${switchOn ? 'var(--success)' : 'var(--danger)'}`,
              }}
            >
              <Power className="h-4 w-4" aria-hidden="true" />
              Suis: {switchOn ? 'HIDUP' : 'MATI'}
            </button>

            <button
              type="button"
              onClick={() => setBulb1Broken((b) => !b)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: bulb1Broken ? 'var(--danger-soft)' : 'var(--bg-muted)',
                color: bulb1Broken ? 'var(--danger)' : 'var(--ink-primary)',
                border: `1.5px solid ${bulb1Broken ? 'var(--danger)' : 'var(--border-subtle)'}`,
              }}
            >
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              {bulb1Broken ? 'Baiki Mentol 1' : 'Putuskan Mentol 1'}
            </button>
          </div>

          {/* Voltage & Resistance Sliders */}
          <div
            className="rounded-xl p-4 space-y-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <label
                htmlFor="circuit-voltage"
                className="flex items-center justify-between text-sm font-bold mb-1.5"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span>Voltan Bekalan (V)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {voltage} V
                </span>
              </label>
              <input
                id="circuit-voltage"
                type="range"
                min={3}
                max={12}
                step={1}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="circuit-resistance"
                className="flex items-center justify-between text-sm font-bold mb-1.5"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span>Rintangan Setiap Mentol (R)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {bulbResistance} {'\u03A9'}
                </span>
              </label>
              <input
                id="circuit-resistance"
                type="range"
                min={2}
                max={10}
                step={1}
                value={bulbResistance}
                onChange={(e) => setBulbResistance(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Comparison Insight */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Hukum Ohm (V = I x R) & Kesan Mentol Putus
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {circuitType === 'series' ? (
                bulb1Broken ? (
                  <>
                    Dalam <strong>litar bersiri</strong>, hanya ada <strong>satu laluan arus</strong>.
                    Apabila Mentol 1 putus, litar menjadi terbuka dan <strong>Mentol 2 turut terpadam</strong>!
                  </>
                ) : (
                  <>
                    Dalam <strong>litar bersiri</strong>, voltan dibahagi antara mentol (V1 = {v1.toFixed(1)}V,
                    V2 = {v2.toFixed(1)}V), maka mentol menyala lebih malap berbanding litar selari.
                  </>
                )
              ) : bulb1Broken ? (
                <>
                  Dalam <strong>litar selari</strong>, setiap cabang mempunyai laluan tersendiri. Walaupun
                  Mentol 1 putus, <strong>Mentol 2 masih menyala</strong> pada kecerahan penuh ({v2.toFixed(1)}V)!
                </>
              ) : (
                <>
                  Dalam <strong>litar selari</strong>, setiap cabang menerima voltan penuh ({voltage}V).
                  Arus jumlah (I = {iTotal.toFixed(2)} A) adalah hasil tambah arus di setiap cabang.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
