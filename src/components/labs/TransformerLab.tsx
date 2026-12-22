import { useState } from 'react';
import { Calculator, Cpu, Zap } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface TransformerLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

const STANDARD_FUSES = [1, 3, 5, 10, 13];

export function TransformerLab({ dlpMode = false, onComplete }: TransformerLabProps) {
  // Transformer states
  const [vp, setVp] = useState<number>(240);
  const [np, setNp] = useState<number>(1000);
  const [ns, setNs] = useState<number>(200);

  // Mini Fuse & TNB Bill calculator states
  const [appliancePower, setAppliancePower] = useState<number>(1500);
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);

  const vs = Number(((ns / np) * vp).toFixed(1));
  const transformerType =
    ns > np
      ? 'Transformer Injak Naik (Step-Up)'
      : ns < np
        ? 'Transformer Injak Turun (Step-Down)'
        : 'Nisbah 1:1 (Voltan Sama)';

  // Coil loop visualization count (4 to 14 loops)
  const pLoops = Math.max(4, Math.min(14, Math.round(np / 150)));
  const sLoops = Math.max(4, Math.min(14, Math.round(ns / 150)));

  // Fuse & TNB calculation (Malaysia domestic 240V, RM 0.218/kWh Tier 1)
  const currentA = appliancePower / 240;
  const recommendedFuse =
    STANDARD_FUSES.find((f) => f > currentA) ?? 13;
  const monthlyKwh = (appliancePower / 1000) * hoursPerDay * 30;
  const monthlyCost = monthlyKwh * 0.218;

  const handleReset = () => {
    setVp(240);
    setNp(1000);
    setNs(200);
    setAppliancePower(1500);
    setHoursPerDay(2);
  };

  const renderCoilLoops = (x: number, count: number, color: string) => {
    const startY = 66;
    const totalH = 108;
    const step = totalH / count;
    const elements = [];
    for (let i = 0; i < count; i++) {
      const y = startY + i * step;
      elements.push(
        <ellipse
          key={i}
          cx={x}
          cy={y + step / 2}
          rx="16"
          ry={Math.max(3, step * 0.36)}
          fill="none"
          stroke={color}
          strokeWidth="2.8"
        />
      );
    }
    return elements;
  };

  return (
    <LabFrame
      title="Simulator Transformer, Fius & Bil TNB"
      titleEn="Transformer, Fuse & Electricity Cost Simulator"
      dlpMode={dlpMode}
      form={3}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: ns > np ? 'var(--theme-f3-soft)' : 'var(--theme-f2-soft)',
            color: ns > np ? 'var(--theme-f3)' : 'var(--theme-f2)',
          }}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          Vs = {vs} V ({ns > np ? 'Injak Naik' : ns < np ? 'Injak Turun' : '1:1'})
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Transformer SVG + Controls */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <div
            className="flex flex-col items-center justify-center rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 440 235"
              className="w-full h-auto max-w-[450px]"
              role="img"
              aria-label="Teras besi lembut berlamina dengan gegelung primer dan gegelung sekunder"
            >
              {/* Laminated Soft Iron Core (Hollow rectangle) */}
              <rect x="115" y="44" width="210" height="152" rx="8" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
              <rect x="155" y="76" width="130" height="88" rx="4" fill="var(--bg-canvas)" stroke="#334155" strokeWidth="2" />
              {/* Lamination lines */}
              {[50, 56, 62].map((y) => (
                <line key={y} x1="122" y1={y} x2="318" y2={y} stroke="#475569" strokeWidth="1" opacity="0.5" />
              ))}
              <text x="220" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                Teras Besi Lembut
              </text>
              <text x="220" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-muted)">
                Berlamina
              </text>

              {/* Primary Input Wires */}
              <line x1="48" y1="68" x2="119" y2="68" stroke="#0284c7" strokeWidth="3" />
              <line x1="48" y1="172" x2="119" y2="172" stroke="#0284c7" strokeWidth="3" />
              <circle cx="46" cy="120" r="20" fill="var(--bg-surface)" stroke="#0284c7" strokeWidth="2.5" />
              <line x1="46" y1="68" x2="46" y2="100" stroke="#0284c7" strokeWidth="3" />
              <line x1="46" y1="140" x2="46" y2="172" stroke="#0284c7" strokeWidth="3" />
              <text x="46" y="117" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0284c7">
                AU
              </text>
              <text x="46" y="130" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--ink-primary)">
                {vp}V
              </text>

              {/* Primary Coil Loops */}
              {renderCoilLoops(135, pLoops, '#0284c7')}
              <text x="135" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
                Np = {np}
              </text>

              {/* Secondary Output Wires */}
              <line x1="321" y1="68" x2="394" y2="68" stroke="#ea580c" strokeWidth="3" />
              <line x1="321" y1="172" x2="394" y2="172" stroke="#ea580c" strokeWidth="3" />
              <rect x="372" y="98" width="44" height="44" rx="8" fill="var(--bg-surface)" stroke="#ea580c" strokeWidth="2.5" />
              <line x1="394" y1="68" x2="394" y2="98" stroke="#ea580c" strokeWidth="3" />
              <line x1="394" y1="142" x2="394" y2="172" stroke="#ea580c" strokeWidth="3" />
              <text x="394" y="117" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ea580c">
                Vs
              </text>
              <text x="394" y="131" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="var(--ink-primary)">
                {vs}V
              </text>

              {/* Secondary Coil Loops */}
              {renderCoilLoops(305, sLoops, '#ea580c')}
              <text x="305" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">
                Ns = {ns}
              </text>
            </svg>

            <div
              className="mt-2 w-full rounded-xl p-3 text-center"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                {transformerType}
              </p>
              <p className="mt-1 text-sm font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                Vp / Vs = Np / Ns {'->'} Vs = ({ns} / {np}) x {vp} V ={' '}
                <span style={{ color: 'var(--theme-f3)' }}>{vs} V</span>
              </p>
            </div>
          </div>

          {/* Transformer Sliders */}
          <div
            className="rounded-xl p-4 space-y-3"
            style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
          >
            <div>
              <label htmlFor="tx-vp" className="flex justify-between text-xs sm:text-sm font-bold mb-1">
                <span>Voltan Input Primer (Vp, Arus Ulang-alik)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>{vp} V</span>
              </label>
              <input
                id="tx-vp"
                type="range"
                min={12}
                max={240}
                step={12}
                value={vp}
                onChange={(e) => setVp(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="tx-np" className="flex justify-between text-xs sm:text-sm font-bold mb-1">
                  <span>Lilitan Primer (Np)</span>
                  <span className="tabular-nums">{np}</span>
                </label>
                <input
                  id="tx-np"
                  type="range"
                  min={100}
                  max={2000}
                  step={100}
                  value={np}
                  onChange={(e) => setNp(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="tx-ns" className="flex justify-between text-xs sm:text-sm font-bold mb-1">
                  <span>Lilitan Sekunder (Ns)</span>
                  <span className="tabular-nums">{ns}</span>
                </label>
                <input
                  id="tx-ns"
                  type="range"
                  min={100}
                  max={2000}
                  step={100}
                  value={ns}
                  onChange={(e) => setNs(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Mini Fuse & TNB Electricity Bill Calculator */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl p-4 space-y-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1.5px solid var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <h4 className="text-sm sm:text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                Kalkulator Fius & Bil TNB (240V)
              </h4>
            </div>

            <div>
              <label htmlFor="tnb-power" className="flex justify-between text-xs sm:text-sm font-bold mb-1">
                <span>Kuasa Alat Elektrik (P)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>{appliancePower} W</span>
              </label>
              <input
                id="tnb-power"
                type="range"
                min={100}
                max={3000}
                step={100}
                value={appliancePower}
                onChange={(e) => setAppliancePower(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="tnb-hours" className="flex justify-between text-xs sm:text-sm font-bold mb-1">
                <span>Tempoh Guna Sehari</span>
                <span className="tabular-nums">{hoursPerDay} jam/hari</span>
              </label>
              <input
                id="tnb-hours"
                type="range"
                min={1}
                max={24}
                step={1}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>Arus (I = P / V)</p>
                <p className="text-base font-extrabold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  {currentA.toFixed(2)} A
                </p>
              </div>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success)' }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--success)' }}>Fius Sesuai</p>
                <p className="text-base font-extrabold tabular-nums" style={{ color: 'var(--success)' }}>
                  {recommendedFuse} A
                </p>
              </div>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>Tenaga (30 hari)</p>
                <p className="text-base font-extrabold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  {monthlyKwh.toFixed(1)} kWj
                </p>
              </div>
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: 'var(--accent-gold-soft)', border: '1px solid var(--accent-gold)' }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>Anggaran Bil</p>
                <p className="text-base font-extrabold tabular-nums" style={{ color: 'var(--accent-gold)' }}>
                  RM {monthlyCost.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <Cpu className="h-4 w-4" style={{ color: 'var(--theme-f3)' }} aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ink-primary)' }}>
                Tip Peperiksaan UASA
              </p>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Transformer hanya berfungsi dengan <strong>arus ulang-alik (AU)</strong> kerana medan magnet
              berubah-ubah diperlukan untuk aruhan elektromagnet. Nilai fius mestilah sedikit lebih
              tinggi daripada arus normal alat.
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
