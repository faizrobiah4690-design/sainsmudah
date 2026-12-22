import { useState } from 'react';
import { CheckCircle2, Flame, Factory, XCircle } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface ReactivityLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type MetalId = 'K' | 'Na' | 'Mg' | 'Al' | 'C' | 'Zn' | 'Fe' | 'Cu' | 'Au';

interface ReactivityElement {
  id: MetalId;
  name: string;
  nameEn: string;
  rank: number; // 1 = most reactive
  aboveCarbon: boolean;
  isReference?: boolean;
  flameColor: string;
  glowIntensity: number; // 0..5
  oxygenDesc: string;
  oxygenEquation: string;
  oxideName: string;
}

const REACTIVITY_SERIES: ReactivityElement[] = [
  {
    id: 'K',
    name: 'Kalium',
    nameEn: 'Potassium',
    rank: 1,
    aboveCarbon: true,
    flameColor: '#c084fc',
    glowIntensity: 5,
    oxygenDesc: 'Terbakar sangat cergas dengan nyalaan ungu terang dan percikan api.',
    oxygenEquation: 'Kalium + Oksigen → Kalium Oksida',
    oxideName: 'Kalium Oksida',
  },
  {
    id: 'Na',
    name: 'Natrium',
    nameEn: 'Sodium',
    rank: 2,
    aboveCarbon: true,
    flameColor: '#facc15',
    glowIntensity: 5,
    oxygenDesc: 'Terbakar sangat cergas dengan nyalaan kuning keemasan yang terang.',
    oxygenEquation: 'Natrium + Oksigen → Natrium Oksida',
    oxideName: 'Natrium Oksida',
  },
  {
    id: 'Mg',
    name: 'Magnesium',
    nameEn: 'Magnesium',
    rank: 3,
    aboveCarbon: true,
    flameColor: '#f8fafc',
    glowIntensity: 4,
    oxygenDesc: 'Terbakar cergas dengan nyalaan putih berkilau dan menghasilkan serbuk putih.',
    oxygenEquation: 'Magnesium + Oksigen → Magnesium Oksida',
    oxideName: 'Magnesium Oksida',
  },
  {
    id: 'Al',
    name: 'Aluminium',
    nameEn: 'Aluminium',
    rank: 4,
    aboveCarbon: true,
    flameColor: '#e2e8f0',
    glowIntensity: 3.5,
    oxygenDesc: 'Terbakar agak cergas apabila serbuk dipanaskan dan membentuk pepejal putih.',
    oxygenEquation: 'Aluminium + Oksigen → Aluminium Oksida',
    oxideName: 'Aluminium Oksida',
  },
  {
    id: 'C',
    name: 'Karbon (Rujukan)',
    nameEn: 'Carbon (Reference)',
    rank: 5,
    aboveCarbon: false,
    isReference: true,
    flameColor: '#fb923c',
    glowIntensity: 3,
    oxygenDesc: 'Bukan logam penanda aras dalam Siri Kereaktifan Logam (di antara Al dan Zn).',
    oxygenEquation: 'Karbon + Oksigen → Karbon Dioksida',
    oxideName: 'Karbon Dioksida',
  },
  {
    id: 'Zn',
    name: 'Zink',
    nameEn: 'Zinc',
    rank: 6,
    aboveCarbon: false,
    flameColor: '#fde047',
    glowIntensity: 3,
    oxygenDesc: 'Membara terang; menghasilkan serbuk kuning ketika panas dan putih apabila sejuk.',
    oxygenEquation: 'Zink + Oksigen → Zink Oksida',
    oxideName: 'Zink Oksida',
  },
  {
    id: 'Fe',
    name: 'Besi',
    nameEn: 'Iron',
    rank: 7,
    aboveCarbon: false,
    flameColor: '#f97316',
    glowIntensity: 2,
    oxygenDesc: 'Membara perlahan dengan percikan jingga; membentuk pepejal hitam keperangan.',
    oxygenEquation: 'Besi + Oksigen → Besi Oksida',
    oxideName: 'Besi(III) Oksida',
  },
  {
    id: 'Cu',
    name: 'Kuprum',
    nameEn: 'Copper',
    rank: 8,
    aboveCarbon: false,
    flameColor: '#34d399',
    glowIntensity: 1,
    oxygenDesc: 'Hanya membara malap di permukaan dan disaluti lapisan hitam kuprum(II) oksida.',
    oxygenEquation: 'Kuprum + Oksigen → Kuprum Oksida',
    oxideName: 'Kuprum(II) Oksida',
  },
  {
    id: 'Au',
    name: 'Emas',
    nameEn: 'Gold',
    rank: 9,
    aboveCarbon: false,
    flameColor: 'transparent',
    glowIntensity: 0,
    oxygenDesc: 'Tiada tindak balas berlaku; emas sangat tidak reaktif dan kekal berkilau.',
    oxygenEquation: 'Emas + Oksigen → Tiada Tindak Balas',
    oxideName: 'Tiada Oksida (Unsur Bebas)',
  },
];

export function ReactivityLab({ dlpMode = false, onComplete }: ReactivityLabProps) {
  const [mode, setMode] = useState<'oxygen' | 'furnace'>('oxygen');
  const [selectedId, setSelectedId] = useState<MetalId>('Mg');
  const [heated, setHeated] = useState<boolean>(false);

  const selected =
    REACTIVITY_SERIES.find((item) => item.id === selectedId) ?? REACTIVITY_SERIES[2];

  const handleSelect = (id: MetalId) => {
    if (mode === 'furnace' && id === 'C') return;
    setSelectedId(id);
    setHeated(false);
  };

  const handleSwitchMode = (nextMode: 'oxygen' | 'furnace') => {
    setMode(nextMode);
    setHeated(false);
    if (nextMode === 'furnace' && selectedId === 'C') {
      setSelectedId('Fe');
    }
  };

  const handleReset = () => {
    setMode('oxygen');
    setSelectedId('Mg');
    setHeated(false);
  };

  const extractionSuccess = !selected.aboveCarbon && selected.id !== 'Au' && !selected.isReference;
  const isGold = selected.id === 'Au';

  return (
    <LabFrame
      title="Makmal Siri Kereaktifan Logam & Pengekstrakan"
      titleEn="Metal Reactivity Series & Extraction Lab"
      dlpMode={dlpMode}
      form={3}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
          style={{
            backgroundColor: 'var(--theme-f3-soft)',
            color: 'var(--theme-f3)',
          }}
        >
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          {selected.name} ({selected.id})
        </span>
      }
    >
      {/* Mode Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
        <button
          type="button"
          onClick={() => handleSwitchMode('oxygen')}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'oxygen' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'oxygen' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border:
              mode === 'oxygen'
                ? '1.5px solid var(--accent-primary)'
                : '1px solid var(--border-subtle)',
          }}
        >
          <Flame className="h-4 w-4" aria-hidden="true" />
          <span>Tindak Balas Dengan Oksigen</span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchMode('furnace')}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'furnace' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'furnace' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border:
              mode === 'furnace'
                ? '1.5px solid var(--accent-primary)'
                : '1px solid var(--border-subtle)',
          }}
        >
          <Factory className="h-4 w-4" aria-hidden="true" />
          <span>Relau Bagas (Pengekstrakan Karbon)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Reactivity Bench Ladder */}
        <div
          className="lg:col-span-5 rounded-xl p-4 flex flex-col gap-2 min-w-0"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
              Siri Kereaktifan Logam
            </p>
            <span className="text-[11px] font-semibold" style={{ color: 'var(--theme-f3)' }}>
              Paling Reaktif (Atas)
            </span>
          </div>

          <div className="space-y-1.5">
            {REACTIVITY_SERIES.map((el) => {
              const active = el.id === selectedId;
              const disabled = mode === 'furnace' && el.isReference;
              return (
                <button
                  key={el.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelect(el.id)}
                  className="w-full rounded-lg px-3 py-2 flex items-center justify-between text-left transition-colors cursor-pointer disabled:opacity-75 disabled:cursor-default"
                  style={{
                    backgroundColor: el.isReference
                      ? 'var(--accent-gold-soft)'
                      : active
                        ? 'var(--accent-primary-soft)'
                        : 'var(--bg-muted)',
                    border: el.isReference
                      ? '1.5px dashed var(--accent-gold)'
                      : active
                        ? '1.5px solid var(--accent-primary)'
                        : '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-extrabold"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: el.isReference ? 'var(--accent-gold)' : 'var(--ink-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {el.id}
                    </span>
                    <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {el.name}
                      {dlpMode && (
                        <span className="font-normal text-xs ml-1" style={{ color: 'var(--ink-muted)' }}>
                          ({el.nameEn})
                        </span>
                      )}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: el.isReference
                        ? 'var(--accent-gold)'
                        : el.aboveCarbon
                          ? 'var(--danger)'
                          : 'var(--accent-primary)',
                    }}
                  >
                    {el.isReference
                      ? 'Penanda Aras'
                      : el.aboveCarbon
                        ? 'Atas Karbon'
                        : el.id === 'Au'
                          ? 'Unsur Bebas'
                          : 'Bawah Karbon'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Experimental Chamber SVG + Results */}
        <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl p-4 flex flex-col items-center"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {mode === 'oxygen' ? (
              <svg
                viewBox="0 0 420 240"
                className="w-full h-auto max-w-[420px]"
                role="img"
                aria-label={`Radas tindak balas ${selected.name} dengan gas oksigen`}
              >
                {/* Boiling Tube Horizontal */}
                <rect
                  x="60"
                  y="72"
                  width="300"
                  height="64"
                  rx="24"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="2.5"
                />

                {/* KMnO4 Crystals (Oxygen supplier on right) */}
                <path d="M295,128 Q320,104 342,128 Z" fill="#6b21a8" />
                <text x="318" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-secondary)">
                  KMnO₄ (Bekal O₂)
                </text>

                {/* Metal Sample on Asbestos Paper / Wool */}
                <rect x="148" y="120" width="44" height="10" rx="3" fill="#94a3b8" />
                <text x="170" y="154" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink-primary)">
                  {selected.name} ({selected.id})
                </text>

                {/* Bunsen Burners */}
                <rect x="312" y="176" width="12" height="44" fill="#64748b" />
                <rect x="164" y="176" width="12" height="44" fill="#64748b" />

                {heated && (
                  <g>
                    {/* Burner Flames */}
                    <path d="M318,140 Q328,158 322,176 L314,176 Q308,158 318,140 Z" fill="#f97316" />
                    <path d="M170,140 Q180,158 174,176 L166,176 Q160,158 170,140 Z" fill="#f97316" />

                    {/* Oxygen Gas Bubbles flowing from KMnO4 to metal */}
                    <circle cx="272" cy="98" r="4" fill="#38bdf8" opacity="0.85" />
                    <circle cx="242" cy="105" r="4.5" fill="#38bdf8" opacity="0.85" />
                    <circle cx="215" cy="96" r="4" fill="#38bdf8" opacity="0.85" />

                    {/* Reaction Glow / Flame scaled by reactivity */}
                    {selected.glowIntensity > 0 && (
                      <g>
                        <circle
                          cx="170"
                          cy="112"
                          r={8 + selected.glowIntensity * 5}
                          fill={selected.flameColor}
                          opacity="0.45"
                        />
                        <circle
                          cx="170"
                          cy="112"
                          r={5 + selected.glowIntensity * 2.5}
                          fill={selected.flameColor}
                          opacity="0.9"
                        />
                        {selected.glowIntensity >= 4 && (
                          <g stroke={selected.flameColor} strokeWidth="2.5">
                            <line x1="170" y1="78" x2="170" y2="90" />
                            <line x1="142" y1="90" x2="152" y2="100" />
                            <line x1="198" y1="90" x2="188" y2="100" />
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                )}
              </svg>
            ) : (
              <svg
                viewBox="0 0 420 240"
                className="w-full h-auto max-w-[420px]"
                role="img"
                aria-label={`Simulasi Relau Bagas pengekstrakan ${selected.oxideName} dengan Karbon`}
              >
                {/* Crucible / Blast Furnace Chamber */}
                <path
                  d="M135,55 L285,55 L265,168 Q262,178 248,178 L172,178 Q158,178 155,168 Z"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="3"
                />

                {/* Mixture inside crucible */}
                <path d="M162,135 L258,135 L250,168 L170,168 Z" fill="#475569" opacity="0.85" />
                <text x="210" y="155" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                  {isGold ? 'Bijih Emas Tulen' : `${selected.oxideName} + Karbon`}
                </text>

                {/* Heating Flame underneath */}
                <rect x="204" y="192" width="12" height="36" fill="#64748b" />
                {heated && (
                  <g>
                    <path d="M210,166 Q224,180 216,194 L204,194 Q196,180 210,166 Z" fill="#f97316" />
                    {extractionSuccess && (
                      <>
                        {/* Molten pure metal pool & CO2 gas bubbles */}
                        <rect x="174" y="158" width="72" height="12" rx="4" fill="#fbbf24" />
                        <text x="210" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--success)">
                          CO₂ dibebaskan ↑
                        </text>
                        <text x="210" y="110" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--success)">
                          Logam {selected.name} Tulen Terhasil!
                        </text>
                      </>
                    )}
                    {selected.aboveCarbon && (
                      <text x="210" y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--danger)">
                        Tiada Tindak Balas (Ikatan terlalu kuat)
                      </text>
                    )}
                    {isGold && (
                      <text x="210" y="102" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-gold)">
                        Sudah Wujud Sebagai Unsur Bebas!
                      </text>
                    )}
                  </g>
                )}
              </svg>
            )}

            <button
              type="button"
              onClick={() => setHeated(true)}
              className="mt-3 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>
                {mode === 'oxygen'
                  ? 'Panaskan Dalam Oksigen'
                  : 'Panaskan Campuran Dengan Karbon'}
              </span>
            </button>
          </div>

          {/* Outcome / Observation Panel */}
          <div
            className="rounded-xl p-4 space-y-2.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {mode === 'oxygen' ? (
              <>
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                  Pemerhatian & Persamaan Perkataan
                </p>
                <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {heated
                    ? selected.oxygenDesc
                    : `Pilih logam (${selected.name}) dan klik "Panaskan Dalam Oksigen" untuk memerhati kecergasan tindak balas.`}
                </p>
                <div
                  className="rounded-lg px-3 py-2 text-xs sm:text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--bg-mint)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {selected.oxygenEquation}
                </div>
              </>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ink-muted)' }}>
                  Keputusan Pengekstrakan Relau Bagas
                </p>
                {!heated ? (
                  <p className="text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    Klik &quot;Panaskan Campuran Dengan Karbon&quot; untuk menguji sama ada Karbon boleh menurunkan {selected.oxideName}.
                  </p>
                ) : extractionSuccess ? (
                  <div
                    className="rounded-lg p-3 flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--success-soft)',
                      border: '1px solid var(--success)',
                    }}
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--success)' }} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold" style={{ color: 'var(--success)' }}>
                        Karbon BERJAYA mengekstrak logam!
                      </p>
                      <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                        {selected.name} terletak di <strong>bawah Karbon</strong>. Karbon lebih reaktif dan menurunkan oksida logam:
                      </p>
                      <p className="text-xs font-bold mt-1" style={{ color: 'var(--ink-primary)' }}>
                        {selected.oxideName} + Karbon → {selected.name} + Karbon Dioksida
                      </p>
                    </div>
                  </div>
                ) : selected.aboveCarbon ? (
                  <div
                    className="rounded-lg p-3 flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--danger-soft)',
                      border: '1px solid var(--danger)',
                    }}
                  >
                    <XCircle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold" style={{ color: 'var(--danger)' }}>
                        Karbon GAGAL! Perlu Elektrolisis
                      </p>
                      <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                        {selected.name} lebih reaktif dan terletak di <strong>atas Karbon</strong>. Logam ini mesti diekstrak melalui <strong>elektrolisis sebatian lebur</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    className="rounded-lg p-3 flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      border: '1px solid var(--accent-gold)',
                    }}
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                        Emas Wujud Sebagai Unsur Bebas
                      </p>
                      <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                        Emas terlalu tidak reaktif untuk bergabung dengan oksigen dan dijumpai secara semula jadi di kerak Bumi tanpa perlu pengekstrakan kimia.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
