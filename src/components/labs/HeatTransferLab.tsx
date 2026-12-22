import { useEffect, useState } from 'react';
import { Flame, Pause, Play, Sun, Thermometer, Wind } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface HeatTransferLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type HeatTab = 'conduction' | 'convection' | 'radiation';

interface RodSpec {
  id: string;
  name: string;
  nameEn: string;
  type: string;
  rate: number; // heat propagation speed factor
  color: string;
  conclusion: string;
}

const RODS: RodSpec[] = [
  {
    id: 'copper',
    name: 'Kuprum',
    nameEn: 'Copper',
    type: 'Logam (Konduktor Terbaik)',
    rate: 1.0,
    color: '#d97706',
    conclusion: 'Lilin cair dan paku tekan jatuh paling cepat.',
  },
  {
    id: 'iron',
    name: 'Besi',
    nameEn: 'Iron',
    type: 'Logam (Konduktor Baik)',
    rate: 0.62,
    color: '#64748b',
    conclusion: 'Haba mengalir agak cepat melalui besi.',
  },
  {
    id: 'glass',
    name: 'Kaca',
    nameEn: 'Glass',
    type: 'Bukan Logam (Penebat)',
    rate: 0.16,
    color: '#0ea5e9',
    conclusion: 'Pengaliran haba sangat perlahan.',
  },
  {
    id: 'wood',
    name: 'Kayu',
    nameEn: 'Wood',
    type: 'Bukan Logam (Penebat Baik)',
    rate: 0.05,
    color: '#854d0e',
    conclusion: 'Hampir tiada pemindahan haba; lilin kekal pepejal.',
  },
];

export function HeatTransferLab({ dlpMode = false, onComplete }: HeatTransferLabProps) {
  const [activeTab, setActiveTab] = useState<HeatTab>('conduction');

  // Tab 1: Conduction state
  const [heating, setHeating] = useState<boolean>(false);
  const [conductionSec, setConductionSec] = useState<number>(0);

  // Tab 2: Convection state
  const [breezeMode, setBreezeMode] = useState<'sea' | 'land'>('sea');

  // Tab 3: Radiation state
  const [radiationMin, setRadiationMin] = useState<number>(0);

  useEffect(() => {
    if (!heating || activeTab !== 'conduction') return;
    const timer = window.setInterval(() => {
      setConductionSec((prev) => {
        if (prev >= 60) {
          setHeating(false);
          return 60;
        }
        return prev + 2;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [heating, activeTab]);

  const handleReset = () => {
    setHeating(false);
    setConductionSec(0);
    setBreezeMode('sea');
    setRadiationMin(0);
  };

  // Radiation temperatures over 0-10 minutes
  const blackTemp = Math.round((27 + radiationMin * 1.9) * 10) / 10;
  const whiteTemp = Math.round((27 + radiationMin * 0.55) * 10) / 10;

  return (
    <LabFrame
      title="Makmal Pemindahan Haba (Konduksi, Perolakan & Sinaran)"
      titleEn="Heat Transfer Lab (Conduction, Convection & Radiation)"
      dlpMode={dlpMode}
      form={2}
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
          <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
          {activeTab === 'conduction'
            ? `Masa Pemanasan: ${conductionSec}s`
            : activeTab === 'convection'
              ? breezeMode === 'sea'
                ? 'Bayu Laut (Siang)'
                : 'Bayu Darat (Malam)'
              : `Hitam ${blackTemp}°C · Putih ${whiteTemp}°C`}
        </span>
      }
    >
      {/* 3-Tab Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
        {[
          { id: 'conduction' as const, label: 'Konduksi', labelEn: 'Conduction', icon: Flame },
          { id: 'convection' as const, label: 'Perolakan (Bayu)', labelEn: 'Convection (Breeze)', icon: Wind },
          { id: 'radiation' as const, label: 'Sinaran', labelEn: 'Radiation', icon: Sun },
        ].map((tab) => {
          const active = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                border: active
                  ? '1.5px solid var(--accent-primary)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>
                {tab.label}
                {dlpMode ? ` (${tab.labelEn})` : ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONDUCTION */}
      {activeTab === 'conduction' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="lg:col-span-7 rounded-xl p-4 flex flex-col justify-between min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 540 270"
              className="w-full h-auto"
              role="img"
              aria-label="Perbandingan konduksi haba bagi rod kuprum, besi, kaca, dan kayu"
            >
              {/* Bunsen Burner Heat Source on Left */}
              <rect x="28" y="218" width="48" height="14" rx="4" fill="#475569" />
              <rect x="44" y="140" width="16" height="80" fill="#64748b" />
              {(heating || conductionSec > 0) && (
                <g>
                  <path
                    d="M52,44 Q68,85 60,136 L44,136 Q36,85 52,44 Z"
                    fill="#f97316"
                    opacity="0.88"
                  />
                  <path
                    d="M52,66 Q60,98 56,136 L48,136 Q44,98 52,66 Z"
                    fill="#fef08a"
                  />
                </g>
              )}
              <text x="52" y="252" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                Penunu Bunsen
              </text>

              {/* 4 Rods with wax drops */}
              {RODS.map((rod, idx) => {
                const y = 42 + idx * 50;
                const heatReach = Math.min(1, (conductionSec / 60) * rod.rate * 1.15);
                const heatWidth = Math.round(heatReach * 340);

                return (
                  <g key={rod.id}>
                    <text
                      x="85"
                      y={y - 6}
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--ink-primary)"
                    >
                      {rod.name}
                    </text>

                    {/* Base Rod */}
                    <rect
                      x="85"
                      y={y}
                      width="340"
                      height="16"
                      rx="6"
                      fill="var(--bg-muted)"
                      stroke={rod.color}
                      strokeWidth="2"
                    />

                    {/* Heat progression bar inside rod */}
                    {heatWidth > 0 && (
                      <rect
                        x="86"
                        y={y + 2}
                        width={Math.max(4, heatWidth - 2)}
                        height="12"
                        rx="4"
                        fill="#ef4444"
                        opacity="0.72"
                      />
                    )}

                    {/* 3 Wax Drops / Thumbtacks along rod */}
                    {[180, 280, 380].map((wx, wIdx) => {
                      const threshold = wx - 85;
                      const fallen = heatWidth >= threshold;
                      return (
                        <g key={wx}>
                          <circle
                            cx={wx}
                            cy={fallen ? y + 32 : y + 19}
                            r="5"
                            fill={fallen ? 'var(--danger)' : 'var(--accent-gold)'}
                          />
                          {fallen && (
                            <text
                              x={wx + 8}
                              y={y + 34}
                              fontSize="9"
                              fontWeight="700"
                              fill="var(--danger)"
                            >
                              Jatuh #{wIdx + 1}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <text
                      x="436"
                      y={y + 12}
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--ink-secondary)"
                    >
                      {Math.round(27 + heatReach * 68)}°C
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Play / Pause & Slider */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (conductionSec >= 60) setConductionSec(0);
                  setHeating((h) => !h);
                }}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: heating ? 'var(--danger-soft)' : 'var(--accent-primary)',
                  color: heating ? 'var(--danger)' : 'var(--ink-on-accent)',
                  border: heating ? '1px solid var(--danger)' : '1px solid transparent',
                }}
              >
                {heating ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Hentikan Pemanasan</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>{conductionSec >= 60 ? 'Ulang Pemanasan' : 'Nyalakan Penunu Bunsen'}</span>
                  </>
                )}
              </button>

              <div className="flex-1 min-w-[160px]">
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--ink-secondary)' }}>
                  Masa Pemanasan: <strong className="tabular-nums">{conductionSec} saat</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={2}
                  value={conductionSec}
                  onChange={(e) => {
                    setHeating(false);
                    setConductionSec(Number(e.target.value));
                  }}
                  className="w-full accent-[var(--accent-primary)]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
            <div
              className="rounded-xl p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Kadar Kekonduksian Haba
              </p>
              {RODS.map((rod) => {
                const pct = Math.min(100, Math.round((conductionSec / 60) * rod.rate * 115));
                return (
                  <div key={rod.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                        {rod.name}{' '}
                        <span className="font-normal" style={{ color: 'var(--ink-muted)' }}>
                          ({rod.type})
                        </span>
                      </span>
                      <span className="font-bold tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-muted)' }}>
                      <div
                        className="h-full rounded-full transition-[width]"
                        style={{ width: `${pct}%`, backgroundColor: rod.color }}
                      />
                    </div>
                    <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {rod.conclusion}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              className="rounded-xl p-4"
              style={{
                backgroundColor: 'var(--bg-mint)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>
                Konsep KSSM: Konduksi
              </p>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                Pemindahan haba melalui pepejal daripada bahagian panas ke bahagian sejuk tanpa pergerakan zarah.{' '}
                <strong>Logam (Kuprum, Besi)</strong> ialah konduktor haba baik manakala{' '}
                <strong>Kaca dan Kayu</strong> ialah penebat haba.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONVECTION (BAYU LAUT & BAYU DARAT) */}
      {activeTab === 'convection' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="lg:col-span-7 rounded-xl p-4 flex flex-col justify-between min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {/* Sea vs Land Breeze Toggle */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setBreezeMode('sea')}
                className="rounded-xl px-3 py-2 text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor:
                    breezeMode === 'sea' ? 'var(--accent-gold-soft)' : 'var(--bg-muted)',
                  color: breezeMode === 'sea' ? 'var(--accent-gold)' : 'var(--ink-primary)',
                  border:
                    breezeMode === 'sea'
                      ? '1.5px solid var(--accent-gold)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                Waktu Siang (Bayu Laut)
              </button>
              <button
                type="button"
                onClick={() => setBreezeMode('land')}
                className="rounded-xl px-3 py-2 text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor:
                    breezeMode === 'land' ? 'var(--theme-f2-soft)' : 'var(--bg-muted)',
                  color: breezeMode === 'land' ? 'var(--theme-f2)' : 'var(--ink-primary)',
                  border:
                    breezeMode === 'land'
                      ? '1.5px solid var(--theme-f2)'
                      : '1px solid var(--border-subtle)',
                }}
              >
                Waktu Malam (Bayu Darat)
              </button>
            </div>

            <svg
              viewBox="0 0 560 280"
              className="w-full h-auto"
              role="img"
              aria-label={
                breezeMode === 'sea'
                  ? 'Arus perolakan bayu laut pada waktu siang'
                  : 'Arus perolakan bayu darat pada waktu malam'
              }
            >
              <defs>
                <style>{`
                  @keyframes flowLoop {
                    from { stroke-dashoffset: 36; }
                    to { stroke-dashoffset: 0; }
                  }
                  .convection-dash {
                    animation: flowLoop 1.5s linear infinite;
                  }
                  @media (prefers-reduced-motion: reduce) {
                    .convection-dash { animation: none; }
                  }
                `}</style>
                <marker id="warm-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ea580c" />
                </marker>
                <marker id="cool-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
                </marker>
              </defs>

              {/* Sky Backdrop */}
              <rect
                x="10"
                y="10"
                width="540"
                height="205"
                rx="14"
                fill={breezeMode === 'sea' ? 'rgba(253, 224, 71, 0.14)' : 'rgba(15, 23, 42, 0.18)'}
              />

              {/* Sun or Moon */}
              {breezeMode === 'sea' ? (
                <g>
                  <circle cx="80" cy="54" r="22" fill="#f59e0b" />
                  <text x="80" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-gold)">
                    Matahari (Siang)
                  </text>
                </g>
              ) : (
                <g>
                  <circle cx="80" cy="54" r="18" fill="#cbd5e1" />
                  <circle cx="88" cy="48" r="15" fill="var(--bg-canvas)" />
                  <text x="80" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                    Malam
                  </text>
                </g>
              )}

              {/* Land (Left) & Sea (Right) */}
              <path
                d="M10,205 L270,205 L290,260 L10,260 Z"
                fill={breezeMode === 'sea' ? '#d97706' : '#78350f'}
                opacity="0.85"
              />
              <rect x="275" y="212" width="275" height="48" rx="6" fill="#0284c7" opacity="0.82" />

              <text x="140" y="238" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                DARATAN ({breezeMode === 'sea' ? '34°C · Lebih Panas' : '22°C · Lebih Sejuk'})
              </text>
              <text x="412" y="242" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                LAUTAN ({breezeMode === 'sea' ? '26°C · Lebih Sejuk' : '27°C · Lebih Panas'})
              </text>

              {breezeMode === 'sea' ? (
                /* Sea Breeze: Warm air rises over land -> flows to sea -> cools & sinks -> blows from sea to land */
                <g fill="none" strokeWidth="3.5" strokeDasharray="10 8" className="convection-dash">
                  <path d="M140,192 L140,72" stroke="#ea580c" markerEnd="url(#warm-arrow)" />
                  <path d="M160,64 L405,64" stroke="#ea580c" markerEnd="url(#warm-arrow)" />
                  <path d="M415,76 L415,186" stroke="#0284c7" markerEnd="url(#cool-arrow)" />
                  <path d="M395,192 L162,192" stroke="#0284c7" markerEnd="url(#cool-arrow)" />
                </g>
              ) : (
                /* Land Breeze: Warm air rises over sea -> flows to land -> cools & sinks -> blows from land to sea */
                <g fill="none" strokeWidth="3.5" strokeDasharray="10 8" className="convection-dash">
                  <path d="M415,192 L415,72" stroke="#ea580c" markerEnd="url(#warm-arrow)" />
                  <path d="M395,64 L152,64" stroke="#ea580c" markerEnd="url(#warm-arrow)" />
                  <path d="M140,76 L140,186" stroke="#0284c7" markerEnd="url(#cool-arrow)" />
                  <path d="M160,192 L392,192" stroke="#0284c7" markerEnd="url(#cool-arrow)" />
                </g>
              )}

              {/* Flow Labels */}
              <rect x="195" y="164" width="170" height="22" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text x="280" y="179" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--theme-f2)">
                {breezeMode === 'sea' ? '← Bayu Laut Bertiup Ke Darat' : 'Bayu Darat Bertiup Ke Laut →'}
              </text>
              <text x="280" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--theme-f3)">
                {breezeMode === 'sea' ? 'Udara panas naik di darat →' : '← Udara panas naik di laut'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
            <div className="grid grid-cols-2 gap-3">
              <div
                className="rounded-xl p-3.5"
                style={{
                  backgroundColor: breezeMode === 'sea' ? 'var(--danger-soft)' : 'var(--theme-f2-soft)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  Suhu Daratan
                </p>
                <p className="text-xl font-extrabold tabular-nums mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                  {breezeMode === 'sea' ? '34°C' : '22°C'}
                </p>
              </div>
              <div
                className="rounded-xl p-3.5"
                style={{
                  backgroundColor: breezeMode === 'sea' ? 'var(--theme-f2-soft)' : 'var(--danger-soft)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  Suhu Lautan
                </p>
                <p className="text-xl font-extrabold tabular-nums mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                  {breezeMode === 'sea' ? '26°C' : '27°C'}
                </p>
              </div>
            </div>

            <div
              className="rounded-xl p-4 space-y-2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {breezeMode === 'sea'
                  ? 'Mekanisme Bayu Laut (Waktu Siang)'
                  : 'Mekanisme Bayu Darat (Waktu Malam)'}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-4" style={{ color: 'var(--ink-secondary)' }}>
                {breezeMode === 'sea' ? (
                  <>
                    <li>Pada waktu siang, daratan menjadi panas lebih cepat daripada lautan.</li>
                    <li>Udara di atas daratan menjadi panas, kurang tumpat, lalu naik ke atas.</li>
                    <li>Udara sejuk yang lebih tumpat dari laut bergerak ke darat menggantikannya sebagai <strong>Bayu Laut</strong>.</li>
                  </>
                ) : (
                  <>
                    <li>Pada waktu malam, daratan menjadi sejuk lebih cepat daripada lautan.</li>
                    <li>Udara di atas lautan kekal lebih panas, kurang tumpat, lalu naik ke atas.</li>
                    <li>Udara sejuk dari daratan bergerak ke laut menggantikannya sebagai <strong>Bayu Darat</strong> (membantu nelayan keluar ke laut).</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RADIATION */}
      {activeTab === 'radiation' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="lg:col-span-7 rounded-xl p-4 flex flex-col justify-between min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 520 260"
              className="w-full h-auto"
              role="img"
              aria-label={`Perbandingan penyerapan sinaran haba antara kelalang hitam kusam (${blackTemp} darjah Celsius) dan kelalang putih berkilat (${whiteTemp} darjah Celsius)`}
            >
              {/* Sun Lamp in Top Center */}
              <circle cx="260" cy="42" r="22" fill="#f59e0b" />
              <line x1="230" y1="68" x2="155" y2="115" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1="290" y1="68" x2="365" y2="115" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />
              <text x="260" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-gold)">
                Lampu Haba / Sinaran Matahari
              </text>

              {/* Left Flask: Hitam Kusam */}
              <g transform="translate(80, 105)">
                <rect x="35" y="0" width="30" height="28" rx="3" fill="#1e293b" stroke="var(--border-strong)" strokeWidth="2" />
                <circle cx="50" cy="68" r="44" fill="#0f172a" stroke="#334155" strokeWidth="3" />
                <text x="50" y="65" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
                  Hitam Kusam
                </text>
                <text x="50" y="83" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fbbf24">
                  {blackTemp}°C
                </text>
                {/* Thermometer stem */}
                <rect x="46" y="-22" width="8" height="44" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                <rect
                  x="48"
                  y={16 - Math.min(34, (blackTemp - 27) * 1.7)}
                  width="4"
                  height={Math.max(4, (blackTemp - 27) * 1.7 + 4)}
                  fill="#ef4444"
                />
              </g>

              {/* Right Flask: Putih Berkilat */}
              <g transform="translate(340, 105)">
                <rect x="35" y="0" width="30" height="28" rx="3" fill="#f8fafc" stroke="var(--border-strong)" strokeWidth="2" />
                <circle cx="50" cy="68" r="44" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
                <text x="50" y="65" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
                  Putih Berkilat
                </text>
                <text x="50" y="83" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0284c7">
                  {whiteTemp}°C
                </text>
                {/* Thermometer stem */}
                <rect x="46" y="-22" width="8" height="44" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                <rect
                  x="48"
                  y={16 - Math.min(34, (whiteTemp - 27) * 1.7)}
                  width="4"
                  height={Math.max(4, (whiteTemp - 27) * 1.7 + 4)}
                  fill="#0ea5e9"
                />
              </g>
            </svg>

            {/* Time Slider 0-10 minit */}
            <div className="mt-4">
              <div className="flex justify-between text-xs font-semibold mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                <span>Tempoh Sinaran Cahaya (0 hingga 10 minit)</span>
                <strong className="tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  {radiationMin} minit
                </strong>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={radiationMin}
                onChange={(e) => setRadiationMin(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
            <div
              className="rounded-xl p-4 space-y-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Bacaan Suhu Selepas {radiationMin} Minit
              </p>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                    Kelalang Hitam Kusam
                  </span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--danger)' }}>
                    {blackTemp}°C (+{Math.round((blackTemp - 27) * 10) / 10}°C)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{
                      width: `${Math.min(100, ((blackTemp - 27) / 20) * 100)}%`,
                      backgroundColor: 'var(--danger)',
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                    Kelalang Putih Berkilat
                  </span>
                  <span className="font-bold tabular-nums" style={{ color: 'var(--theme-f2)' }}>
                    {whiteTemp}°C (+{Math.round((whiteTemp - 27) * 10) / 10}°C)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{
                      width: `${Math.min(100, ((whiteTemp - 27) / 20) * 100)}%`,
                      backgroundColor: 'var(--theme-f2)',
                    }}
                  />
                </div>
              </div>
            </div>

            <div
              className="rounded-xl p-4"
              style={{
                backgroundColor: 'var(--bg-mint)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold mb-1" style={{ color: 'var(--accent-primary)' }}>
                Kesimpulan KSSM: Sinaran
              </p>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                Permukaan <strong>gelap dan kusam</strong> ialah penyerap dan pemancar haba sinaran yang baik. Permukaan{' '}
                <strong>putih dan berkilat</strong> memantulkan sinaran haba, sebab itu tangki minyak dan bangunan di negara panas dicat putih.
              </p>
            </div>
          </div>
        </div>
      )}
    </LabFrame>
  );
}
