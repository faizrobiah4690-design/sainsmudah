import { useMemo, useState } from 'react';
import { AlertTriangle, Leaf, Minus, Plus, Scale } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface FoodWebLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type ScenarioId = 'normal' | 'pesticide' | 'eagle-hunted' | 'drought';

interface OrganismState {
  id: 'padi' | 'belalang' | 'tikus' | 'katak' | 'pipit' | 'ular' | 'helang';
  name: string;
  nameEn: string;
  role: string;
  tier: 1 | 2 | 3 | 4;
  population: number;
  basePop: number;
}

const SCENARIO_PRESETS: {
  id: ScenarioId;
  label: string;
  labelEn: string;
  belalangDelta: number;
  tikusDelta: number;
  helangDelta: number;
  padiStress: number;
}[] = [
  {
    id: 'normal',
    label: 'Normal (Seimbang)',
    labelEn: 'Normal (Balanced)',
    belalangDelta: 0,
    tikusDelta: 0,
    helangDelta: 0,
    padiStress: 0,
  },
  {
    id: 'pesticide',
    label: 'Racun Serangga (Belalang Jatuh)',
    labelEn: 'Pesticide (Grasshoppers Drop)',
    belalangDelta: -70,
    tikusDelta: 0,
    helangDelta: 0,
    padiStress: 0,
  },
  {
    id: 'eagle-hunted',
    label: 'Helang Diburu',
    labelEn: 'Eagles Hunted',
    belalangDelta: 0,
    tikusDelta: 0,
    helangDelta: -70,
    padiStress: 0,
  },
  {
    id: 'drought',
    label: 'Kemarau (Padi Merosot)',
    labelEn: 'Drought (Paddy Drops)',
    belalangDelta: 0,
    tikusDelta: 0,
    helangDelta: 0,
    padiStress: -60,
  },
];

function clampPop(val: number): number {
  return Math.max(10, Math.min(180, Math.round(val)));
}

export function FoodWebLab({ dlpMode = false, onComplete }: FoodWebLabProps) {
  const [scenario, setScenario] = useState<ScenarioId>('normal');
  const [belalangOffset, setBelalangOffset] = useState<number>(0);
  const [tikusOffset, setTikusOffset] = useState<number>(0);
  const [helangOffset, setHelangOffset] = useState<number>(0);
  const [padiStress, setPadiStress] = useState<number>(0);

  const organisms = useMemo<OrganismState[]>(() => {
    const helang = clampPop(100 + helangOffset);
    const helangDiff = helang - 100;

    // Fewer eagles -> snakes & rats increase; more eagles -> snakes & rats drop
    const ular = clampPop(100 - helangDiff * 0.65 + padiStress * 0.25);

    // Rats are affected by eagle pressure + manual offset + drought
    const tikus = clampPop(100 + tikusOffset - helangDiff * 0.55 + padiStress * 0.4);

    // Grasshoppers affected by manual offset + drought
    const belalang = clampPop(100 + belalangOffset + padiStress * 0.5);

    // Frogs & sparrows depend heavily on grasshopper prey and suffer slightly from more snakes/eagles
    const belalangDiff = belalang - 100;
    const katak = clampPop(100 + belalangDiff * 0.7 - (ular - 100) * 0.25);
    const pipit = clampPop(100 + belalangDiff * 0.65 - helangDiff * 0.2);

    // Paddy yield drops if rats/grasshoppers surge OR if drought hits
    const herbivorePressure = (belalang - 100) * 0.35 + (tikus - 100) * 0.5;
    const padi = clampPop(100 + padiStress - herbivorePressure);

    return [
      { id: 'padi', name: 'Padi', nameEn: 'Paddy', role: 'Pengeluar', tier: 1, population: padi, basePop: 100 },
      { id: 'belalang', name: 'Belalang', nameEn: 'Grasshopper', role: 'Pengguna Primer', tier: 2, population: belalang, basePop: 100 },
      { id: 'tikus', name: 'Tikus', nameEn: 'Rat', role: 'Pengguna Primer', tier: 2, population: tikus, basePop: 100 },
      { id: 'katak', name: 'Katak', nameEn: 'Frog', role: 'Pengguna Sekunder', tier: 3, population: katak, basePop: 100 },
      { id: 'pipit', name: 'Burung Pipit', nameEn: 'Sparrow', role: 'Pengguna Sekunder', tier: 3, population: pipit, basePop: 100 },
      { id: 'ular', name: 'Ular', nameEn: 'Snake', role: 'Pengguna Tertier', tier: 3, population: ular, basePop: 100 },
      { id: 'helang', name: 'Helang', nameEn: 'Eagle', role: 'Pemangsa Puncak', tier: 4, population: helang, basePop: 100 },
    ];
  }, [belalangOffset, tikusOffset, helangOffset, padiStress]);

  const byId = useMemo(() => {
    const map: Record<string, OrganismState> = {};
    for (const org of organisms) map[org.id] = org;
    return map;
  }, [organisms]);

  const explanation = useMemo(() => {
    if (scenario === 'eagle-hunted' || helangOffset <= -20) {
      return 'Apabila Helang berkurang, populasi Ular dan Tikus meningkat kerana kekurangan pemangsa, menyebabkan hasil Padi menurun!';
    }
    if (helangOffset >= 20) {
      return 'Apabila Helang bertambah, populasi Tikus dan Ular terkawal dan menurun, membolehkan hasil Padi pulih dan meningkat.';
    }
    if (scenario === 'pesticide' || belalangOffset <= -20) {
      return 'Apabila Belalang jatuh akibat racun serangga, Katak dan Burung Pipit kekurangan makanan lalu populasinya menurun; hasil Padi meningkat sementara.';
    }
    if (belalangOffset >= 20) {
      return 'Ledakan populasi Belalang memakan lebih banyak daun Padi dan meningkatkan sumber makanan bagi Katak dan Burung Pipit.';
    }
    if (tikusOffset >= 20) {
      return 'Pertambahan Tikus merosakkan tanaman Padi secara langsung sambil membekalkan lebih banyak makanan kepada Ular dan Helang.';
    }
    if (tikusOffset <= -20) {
      return 'Pengurangan Tikus membantu hasil Padi meningkat, tetapi populasi Ular boleh menurun kerana kekurangan mangsa.';
    }
    if (scenario === 'drought' || padiStress <= -20) {
      return 'Kemarau mengurangkan pengeluar (Padi). Kekurangan tenaga di aras asas menyebabkan pengguna primer, sekunder, dan puncak merosot secara berantai!';
    }
    return 'Ekosistem sawah padi berada dalam keseimbangan dinamik. Setiap pengguna mengawal populasi aras trofik di bawahnya.';
  }, [scenario, belalangOffset, tikusOffset, helangOffset, padiStress]);

  const applyPreset = (preset: (typeof SCENARIO_PRESETS)[number]) => {
    setScenario(preset.id);
    setBelalangOffset(preset.belalangDelta);
    setTikusOffset(preset.tikusDelta);
    setHelangOffset(preset.helangDelta);
    setPadiStress(preset.padiStress);
  };

  const handleReset = () => {
    applyPreset(SCENARIO_PRESETS[0]);
  };

  const isBalanced =
    belalangOffset === 0 && tikusOffset === 0 && helangOffset === 0 && padiStress === 0;

  const getStatusColor = (pop: number) => {
    if (pop <= 65) return 'var(--danger)';
    if (pop >= 130) return 'var(--accent-gold)';
    return 'var(--accent-primary)';
  };

  const getStatusBg = (pop: number) => {
    if (pop <= 65) return 'var(--danger-soft)';
    if (pop >= 130) return 'var(--accent-gold-soft)';
    return 'var(--accent-primary-soft)';
  };

  const tier1Pop = byId.padi.population;
  const tier2Pop = Math.round((byId.belalang.population + byId.tikus.population) / 2);
  const tier3Pop = Math.round(
    (byId.katak.population + byId.pipit.population + byId.ular.population) / 3
  );
  const tier4Pop = byId.helang.population;

  return (
    <LabFrame
      title="Siratan Makanan & Keseimbangan Ekosistem Sawah Padi"
      titleEn="Food Web & Paddy Field Ecosystem Balance"
      dlpMode={dlpMode}
      form={2}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: isBalanced ? 'var(--success-soft)' : 'var(--accent-gold-soft)',
            color: isBalanced ? 'var(--success)' : 'var(--accent-gold)',
          }}
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          Padi: {byId.padi.population}% · Helang: {byId.helang.population}%
        </span>
      }
    >
      {/* Scenario Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
        {SCENARIO_PRESETS.map((item) => {
          const active = scenario === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => applyPreset(item)}
              className="rounded-xl p-3 text-left transition-colors cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                border: active
                  ? '1.5px solid var(--accent-primary)'
                  : '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                {item.label}
              </p>
              {dlpMode && (
                <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {item.labelEn}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Paddy Field Food Web SVG */}
        <div
          className="lg:col-span-7 rounded-xl p-4 flex flex-col justify-between min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 600 340"
            className="w-full h-auto"
            role="img"
            aria-label="Siratan makanan ekosistem sawah padi daripada Padi hingga ke Helang"
          >
            <defs>
              <marker
                id="food-arrow"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--border-strong)" />
              </marker>
            </defs>

            {/* Food Web Energy Flow Edges (bottom to top) */}
            <g stroke="var(--border-strong)" strokeWidth="2" markerEnd="url(#food-arrow)" fill="none">
              {/* Padi -> Belalang & Tikus */}
              <path d="M270,285 L180,226" />
              <path d="M330,285 L420,226" />
              {/* Belalang -> Katak & Burung Pipit */}
              <path d="M145,190 L110,138" />
              <path d="M185,190 L265,138" />
              {/* Tikus -> Ular & Helang */}
              <path d="M435,190 L440,138" />
              <path d="M460,192 Q525,130 348,46" strokeDasharray="4 3" />
              {/* Katak & Pipit -> Ular */}
              <path d="M148,118 L398,118" />
              <path d="M322,118 L398,118" />
              {/* Pipit & Ular -> Helang */}
              <path d="M292,98 L296,64" />
              <path d="M425,98 L335,54" />
            </g>

            {/* Nodes */}
            {[
              { org: byId.helang, x: 300, y: 40, w: 120, h: 42 },
              { org: byId.katak, x: 105, y: 118, w: 108, h: 42 },
              { org: byId.pipit, x: 280, y: 118, w: 118, h: 42 },
              { org: byId.ular, x: 445, y: 118, w: 108, h: 42 },
              { org: byId.belalang, x: 165, y: 208, w: 120, h: 42 },
              { org: byId.tikus, x: 435, y: 208, w: 114, h: 42 },
              { org: byId.padi, x: 300, y: 298, w: 150, h: 44 },
            ].map(({ org, x, y, w, h }) => {
              const borderCol = getStatusColor(org.population);
              const bgCol = getStatusBg(org.population);
              return (
                <g key={org.id} transform={`translate(${x - w / 2}, ${y - h / 2})`}>
                  <rect
                    width={w}
                    height={h}
                    rx="10"
                    fill={bgCol}
                    stroke={borderCol}
                    strokeWidth="2"
                  />
                  <text
                    x={w / 2}
                    y="17"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="var(--ink-primary)"
                  >
                    {org.name}
                  </text>
                  <text
                    x={w / 2}
                    y="33"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={borderCol}
                  >
                    {org.population}%
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Cause and Effect Callout */}
          <div
            className="mt-4 rounded-xl p-3.5 flex items-start gap-2.5"
            style={{
              backgroundColor: isBalanced ? 'var(--bg-mint)' : 'var(--accent-gold-soft)',
              border: isBalanced
                ? '1px solid var(--border-subtle)'
                : '1px solid var(--accent-gold)',
            }}
          >
            {isBalanced ? (
              <Leaf className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            )}
            <div>
              <p className="text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Kesan Rantaian Ekosistem
              </p>
              <p className="text-xs sm:text-sm mt-0.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Manual +/- Controls, Cascading Bars & Piramid Bilangan */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          {/* Manual Population Controls */}
          <div
            className="rounded-xl p-4 space-y-3"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Ubah Populasi Secara Manual
            </p>

            {[
              {
                label: 'Belalang',
                pop: byId.belalang.population,
                onDec: () => {
                  setScenario('normal');
                  setBelalangOffset((v) => Math.max(-80, v - 20));
                },
                onInc: () => {
                  setScenario('normal');
                  setBelalangOffset((v) => Math.min(80, v + 20));
                },
              },
              {
                label: 'Tikus',
                pop: byId.tikus.population,
                onDec: () => {
                  setScenario('normal');
                  setTikusOffset((v) => Math.max(-80, v - 20));
                },
                onInc: () => {
                  setScenario('normal');
                  setTikusOffset((v) => Math.min(80, v + 20));
                },
              },
              {
                label: 'Helang',
                pop: byId.helang.population,
                onDec: () => {
                  setScenario('normal');
                  setHelangOffset((v) => Math.max(-80, v - 20));
                },
                onInc: () => {
                  setScenario('normal');
                  setHelangOffset((v) => Math.min(80, v + 20));
                },
              },
            ].map((ctrl) => (
              <div
                key={ctrl.label}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2"
                style={{ backgroundColor: 'var(--bg-muted)' }}
              >
                <div>
                  <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {ctrl.label}
                  </span>
                  <span className="ml-2 text-xs font-bold tabular-nums" style={{ color: getStatusColor(ctrl.pop) }}>
                    {ctrl.pop}%
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={ctrl.onDec}
                    aria-label={`Kurangkan populasi ${ctrl.label}`}
                    className="h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={ctrl.onInc}
                    aria-label={`Tambahkan populasi ${ctrl.label}`}
                    className="h-8 w-8 rounded-lg flex items-center justify-center cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--ink-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cascading Effect Bars */}
          <div
            className="rounded-xl p-4 space-y-2.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Populasi Semasa Organisma (%)
            </p>
            {organisms.map((org) => {
              const barWidth = Math.min(100, (org.population / 180) * 100);
              const color = getStatusColor(org.population);
              return (
                <div key={org.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {org.name}{' '}
                      <span className="font-normal" style={{ color: 'var(--ink-muted)' }}>
                        ({org.role})
                      </span>
                    </span>
                    <span className="font-bold tabular-nums" style={{ color }}>
                      {org.population}%
                    </span>
                  </div>
                  <div
                    className="h-2 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-muted)' }}
                  >
                    <div
                      className="h-full rounded-full transition-[width]"
                      style={{ width: `${barWidth}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Piramid Bilangan Visual */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs sm:text-sm font-bold mb-2.5" style={{ color: 'var(--ink-primary)' }}>
              Piramid Bilangan (Aras Trofik)
            </p>
            <div className="flex flex-col items-center gap-1.5">
              {[
                { label: 'Pemangsa Puncak (Helang)', val: tier4Pop, baseW: 34, color: 'var(--theme-f3)' },
                { label: 'Pengguna Sekunder & Tertier', val: tier3Pop, baseW: 54, color: 'var(--accent-gold)' },
                { label: 'Pengguna Primer (Belalang & Tikus)', val: tier2Pop, baseW: 74, color: 'var(--theme-f2)' },
                { label: 'Pengeluar (Padi)', val: tier1Pop, baseW: 96, color: 'var(--accent-primary)' },
              ].map((tier) => {
                const scaledW = Math.max(24, Math.min(100, Math.round((tier.baseW * tier.val) / 100)));
                return (
                  <div
                    key={tier.label}
                    className="rounded-md py-1.5 px-2 text-center text-[11px] font-bold transition-[width] truncate"
                    style={{
                      width: `${scaledW}%`,
                      backgroundColor: tier.color,
                      color: 'var(--ink-on-accent)',
                    }}
                    title={`${tier.label}: ${tier.val}%`}
                  >
                    {tier.label} ({tier.val}%)
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
