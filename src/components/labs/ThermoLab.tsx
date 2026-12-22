import { useState } from 'react';
import { Flame, Snowflake, Thermometer } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface ThermoLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface ThermoReaction {
  id: string;
  name: string;
  reactants: string;
  type: 'exothermic' | 'endothermic';
  initialTemp: number;
  finalTemp: number;
  equation: string;
}

const REACTIONS: ThermoReaction[] = [
  {
    id: 'naoh-water',
    name: 'Natrium Hidroksida + Air',
    reactants: 'NaOH(p) + H2O(ce)',
    type: 'exothermic',
    initialTemp: 27,
    finalTemp: 42,
    equation: 'Membebaskan haba ke persekitaran (Suhu meningkat +15°C)',
  },
  {
    id: 'hcl-naoh',
    name: 'Asid Hidroklorik + NaOH (Peneutralan)',
    reactants: 'HCl + NaOH -> NaCl + H2O',
    type: 'exothermic',
    initialTemp: 27,
    finalTemp: 38,
    equation: 'Tindak balas peneutralan membebaskan haba (+11°C)',
  },
  {
    id: 'nh4cl-water',
    name: 'Ammonium Klorida + Air',
    reactants: 'NH4Cl(p) + H2O(ce)',
    type: 'endothermic',
    initialTemp: 27,
    finalTemp: 16,
    equation: 'Menyerap haba dari persekitaran (Suhu menurun -11°C)',
  },
  {
    id: 'nahco3-vinegar',
    name: 'Natrium Bikarbonat + Cuka',
    reactants: 'NaHCO3 + CH3COOH',
    type: 'endothermic',
    initialTemp: 27,
    finalTemp: 19,
    equation: 'Tindak balas menyerap haba menjadikan bikar sejuk (-8°C)',
  },
];

export function ThermoLab({ dlpMode = false, onComplete }: ThermoLabProps) {
  const [reactionId, setReactionId] = useState<string>('naoh-water');
  const [mixed, setMixed] = useState<boolean>(false);

  const reaction = REACTIONS.find((r) => r.id === reactionId) ?? REACTIONS[0];
  const currentTemp = mixed ? reaction.finalTemp : reaction.initialTemp;
  const deltaT = currentTemp - reaction.initialTemp;
  const isExo = reaction.type === 'exothermic';

  // Thermometer mercury height inside 0..50°C scale (bottom y=220, top y=50)
  const mercuryY = 220 - ((currentTemp - 10) / 40) * 160;

  const handleSelectReaction = (id: string) => {
    setReactionId(id);
    setMixed(false);
  };

  const handleReset = () => {
    setReactionId('naoh-water');
    setMixed(false);
  };

  return (
    <LabFrame
      title="Makmal Termokimia (Eksotermik vs Endotermik)"
      titleEn="Thermochemistry Lab (Exothermic vs Endothermic)"
      dlpMode={dlpMode}
      form={3}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: !mixed
              ? 'var(--bg-muted)'
              : isExo
                ? 'var(--danger-soft)'
                : 'var(--accent-primary-soft)',
            color: !mixed
              ? 'var(--ink-primary)'
              : isExo
                ? 'var(--danger)'
                : 'var(--accent-primary)',
          }}
        >
          <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
          Suhu: {currentTemp}°C {mixed ? `(${deltaT > 0 ? `+${deltaT}` : deltaT}°C)` : '(Awal)'}
        </span>
      }
    >
      {/* Reaction Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-5">
        {REACTIONS.map((item) => {
          const active = item.id === reactionId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectReaction(item.id)}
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
              <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                {item.type === 'exothermic' ? 'Eksotermik' : 'Endotermik'}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Calorimeter + Thermometer SVG */}
        <div
          className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 360 270"
            className="w-full h-auto max-w-[360px]"
            role="img"
            aria-label={`Kalorimeter dan termometer menunjukkan suhu ${currentTemp} darjah Celsius`}
          >
            {/* Polystyrene Cup / Calorimeter */}
            <path
              d="M90,114 L106,236 Q108,244 118,244 L222,244 Q232,244 234,236 L250,114 Z"
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="3"
            />
            {/* Liquid inside */}
            <path
              d="M98,160 L242,160 L232,236 Q230,242 222,242 L118,242 Q110,242 108,236 Z"
              fill={
                !mixed
                  ? 'rgba(56, 189, 248, 0.28)'
                  : isExo
                    ? 'rgba(239, 68, 68, 0.35)'
                    : 'rgba(14, 165, 233, 0.42)'
              }
            />

            {/* Thermometer stem */}
            <rect x="162" y="24" width="16" height="196" rx="8" fill="var(--bg-surface)" stroke="var(--ink-secondary)" strokeWidth="2" />
            <circle cx="170" cy="222" r="14" fill="#dc2626" />
            {/* Mercury column */}
            <rect
              x="166"
              y={mercuryY}
              width="8"
              height={222 - mercuryY}
              rx="4"
              fill="#dc2626"
              style={{ transition: 'y 500ms ease, height 500ms ease' }}
            />

            {/* Temperature ticks */}
            {[10, 20, 30, 40, 50].map((t) => {
              const ty = 220 - ((t - 10) / 40) * 160;
              return (
                <g key={t}>
                  <line x1="178" y1={ty} x2="186" y2={ty} stroke="var(--ink-muted)" strokeWidth="1.5" />
                  <text x="190" y={ty + 4} fontSize="10" fontWeight="700" fill="var(--ink-muted)">
                    {t}°C
                  </text>
                </g>
              );
            })}

            {/* Heat arrows when mixed */}
            {mixed && isExo && (
              <g>
                <line x1="86" y1="184" x2="48" y2="184" stroke="#dc2626" strokeWidth="3" />
                <polygon points="40,184 52,178 52,190" fill="#dc2626" />
                <line x1="254" y1="184" x2="292" y2="184" stroke="#dc2626" strokeWidth="3" />
                <polygon points="300,184 288,178 288,190" fill="#dc2626" />
                <text x="170" y="264" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
                  Haba Dibebaskan ke Persekitaran
                </text>
              </g>
            )}

            {mixed && !isExo && (
              <g>
                <line x1="40" y1="184" x2="80" y2="184" stroke="#0284c7" strokeWidth="3" />
                <polygon points="88,184 76,178 76,190" fill="#0284c7" />
                <line x1="300" y1="184" x2="260" y2="184" stroke="#0284c7" strokeWidth="3" />
                <polygon points="252,184 264,178 264,190" fill="#0284c7" />
                <text x="170" y="264" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284c7">
                  Haba Diserap dari Persekitaran
                </text>
              </g>
            )}
          </svg>

          <button
            type="button"
            onClick={() => setMixed(true)}
            disabled={mixed}
            className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
            }}
          >
            {isExo ? <Flame className="h-4 w-4" aria-hidden="true" /> : <Snowflake className="h-4 w-4" aria-hidden="true" />}
            {mixed ? 'Bahan Telah Dicampurkan' : 'Campurkan Bahan'}
          </button>
        </div>

        {/* Right: Energy Level Diagram SVG & Summary */}
        <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>
              Gambar Rajah Aras Tenaga ({isExo ? 'Eksotermik' : 'Endotermik'})
            </p>
            <svg viewBox="0 0 320 175" className="w-full h-auto max-w-[340px]" role="img" aria-label="Gambar rajah aras tenaga">
              {/* Y-Axis */}
              <line x1="42" y1="18" x2="42" y2="150" stroke="var(--ink-primary)" strokeWidth="2" />
              <polygon points="42,12 37,22 47,22" fill="var(--ink-primary)" />
              <text x="14" y="88" fontSize="11" fontWeight="700" fill="var(--ink-primary)" transform="rotate(-90 14 88)">
                Tenaga
              </text>

              {isExo ? (
                <g>
                  {/* Bahan tindak balas (higher) */}
                  <line x1="68" y1="48" x2="152" y2="48" stroke="var(--accent-primary)" strokeWidth="3.5" />
                  <text x="110" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                    Bahan Tindak Balas
                  </text>

                  {/* Arrow down */}
                  <line x1="175" y1="50" x2="175" y2="112" stroke="#dc2626" strokeWidth="2.5" />
                  <polygon points="175,120 170,108 180,108" fill="#dc2626" />
                  <text x="184" y="88" fontSize="11" fontWeight="800" fill="#dc2626">
                    {'\u0394'}H Negatif (-)
                  </text>

                  {/* Hasil tindak balas (lower) */}
                  <line x1="196" y1="122" x2="290" y2="122" stroke="var(--theme-f1)" strokeWidth="3.5" />
                  <text x="243" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                    Hasil Tindak Balas
                  </text>
                </g>
              ) : (
                <g>
                  {/* Bahan tindak balas (lower) */}
                  <line x1="68" y1="122" x2="152" y2="122" stroke="var(--accent-primary)" strokeWidth="3.5" />
                  <text x="110" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                    Bahan Tindak Balas
                  </text>

                  {/* Arrow up */}
                  <line x1="175" y1="120" x2="175" y2="56" stroke="#0284c7" strokeWidth="2.5" />
                  <polygon points="175,48 170,60 180,60" fill="#0284c7" />
                  <text x="184" y="88" fontSize="11" fontWeight="800" fill="#0284c7">
                    {'\u0394'}H Positif (+)
                  </text>

                  {/* Hasil tindak balas (higher) */}
                  <line x1="196" y1="48" x2="290" y2="48" stroke="var(--theme-f1)" strokeWidth="3.5" />
                  <text x="243" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
                    Hasil Tindak Balas
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
              Persamaan & Pemerhatian
            </p>
            <p className="mt-1 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              {reaction.reactants}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {reaction.equation}.{' '}
              {isExo
                ? 'Kandungan tenaga hasil tindak balas lebih rendah daripada bahan tindak balas.'
                : 'Kandungan tenaga hasil tindak balas lebih tinggi daripada bahan tindak balas.'}
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
