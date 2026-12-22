import { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface HeartCirculationLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface HeartPart {
  id: string;
  name: string;
  nameEn: string;
  bloodType: 'terdeoksigen' | 'beroksigen' | 'struktur';
  role: string;
}

const HEART_PARTS: HeartPart[] = [
  {
    id: 'atrium-kanan',
    name: 'Atrium Kanan',
    nameEn: 'Right Atrium',
    bloodType: 'terdeoksigen',
    role: 'Menerima darah terdeoksigen dari seluruh badan melalui vena kava, lalu mengepamnya ke ventrikel kanan.',
  },
  {
    id: 'ventrikel-kanan',
    name: 'Ventrikel Kanan',
    nameEn: 'Right Ventricle',
    bloodType: 'terdeoksigen',
    role: 'Mengepam darah terdeoksigen ke peparu melalui arteri pulmonari untuk mengambil oksigen.',
  },
  {
    id: 'atrium-kiri',
    name: 'Atrium Kiri',
    nameEn: 'Left Atrium',
    bloodType: 'beroksigen',
    role: 'Menerima darah beroksigen dari peparu melalui vena pulmonari, lalu mengepamnya ke ventrikel kiri.',
  },
  {
    id: 'ventrikel-kiri',
    name: 'Ventrikel Kiri',
    nameEn: 'Left Ventricle',
    bloodType: 'beroksigen',
    role: 'Mempunyai dinding otot paling tebal untuk mengepam darah beroksigen bertekanan tinggi ke seluruh badan melalui aorta.',
  },
  {
    id: 'injap-trikuspid',
    name: 'Injap Trikuspid',
    nameEn: 'Tricuspid Valve',
    bloodType: 'struktur',
    role: 'Membenarkan darah mengalir satu arah sahaja dari atrium kanan ke ventrikel kanan dan menghalang aliran balik.',
  },
  {
    id: 'injap-bikuspid',
    name: 'Injap Bikuspid',
    nameEn: 'Bicuspid Valve',
    bloodType: 'struktur',
    role: 'Membenarkan darah mengalir satu arah sahaja dari atrium kiri ke ventrikel kiri dan menghalang aliran balik.',
  },
  {
    id: 'injap-sabit',
    name: 'Injap Sabit',
    nameEn: 'Semilunar Valve',
    bloodType: 'struktur',
    role: 'Terletak di pangkal arteri pulmonari dan aorta untuk menghalang darah berpatah balik ke dalam ventrikel.',
  },
];

export function HeartCirculationLab({ dlpMode = false, onComplete }: HeartCirculationLabProps) {
  const [selectedId, setSelectedId] = useState<string>('ventrikel-kiri');
  const [bpm, setBpm] = useState<number>(72);

  const selectedPart = HEART_PARTS.find((p) => p.id === selectedId) ?? HEART_PARTS[3];
  const cycleSec = Number((60 / bpm).toFixed(2));

  const handleReset = () => {
    setSelectedId('ventrikel-kiri');
    setBpm(72);
  };

  const isSel = (id: string) => selectedId === id;

  return (
    <LabFrame
      title="Simulasi Jantung & Peredaran Darah Ganda Dua"
      titleEn="Heart & Double Blood Circulation Simulator"
      dlpMode={dlpMode}
      form={3}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: 'var(--danger-soft)',
            color: 'var(--danger)',
          }}
        >
          <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
          {bpm} bpm
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Double Circulation Animated SVG */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 460 340"
            className="w-full h-auto max-w-[460px]"
            role="img"
            aria-label="Rajah sistem peredaran darah ganda dua dengan empat ruang jantung dan injap"
          >
            <style>{`
              @keyframes bloodPulse {
                to { stroke-dashoffset: -36; }
              }
              .blood-flow {
                stroke-dasharray: 8 10;
                animation: bloodPulse ${cycleSec}s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .blood-flow { animation: none; }
              }
            `}</style>

            {/* Lungs Box (Top) */}
            <rect x="145" y="14" width="170" height="44" rx="12" fill="#fce7f3" stroke="#db2777" strokeWidth="2" />
            <text x="230" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#831843">
              Peparu (Pertukaran Gas)
            </text>

            {/* Body Box (Bottom) */}
            <rect x="135" y="284" width="190" height="44" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
            <text x="230" y="310" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink-primary)">
              Seluruh Badan (Sel)
            </text>

            {/* Deoxygenated Blue Vessels (Right side of heart = viewer's LEFT!) */}
            <path d="M135,306 L52,306 L52,130 L132,130" fill="none" stroke="#2563eb" strokeWidth="6" />
            <path d="M135,306 L52,306 L52,130 L132,130" fill="none" stroke="#93c5fd" strokeWidth="3" className="blood-flow" />

            <path d="M168,185 L168,36 L145,36" fill="none" stroke="#2563eb" strokeWidth="6" />
            <path d="M168,185 L168,36 L145,36" fill="none" stroke="#93c5fd" strokeWidth="3" className="blood-flow" />

            {/* Oxygenated Red Vessels (Left side of heart = viewer's RIGHT!) */}
            <path d="M315,36 L408,36 L408,130 L328,130" fill="none" stroke="#dc2626" strokeWidth="6" />
            <path d="M315,36 L408,36 L408,130 L328,130" fill="none" stroke="#fca5a5" strokeWidth="3" className="blood-flow" />

            <path d="M292,185 L292,74 L428,74 L428,306 L325,306" fill="none" stroke="#dc2626" strokeWidth="6" />
            <path d="M292,185 L292,74 L428,74 L428,306 L325,306" fill="none" stroke="#fca5a5" strokeWidth="3" className="blood-flow" />

            {/* Vessel Labels */}
            <text x="36" y="220" fontSize="10" fontWeight="700" fill="#2563eb" transform="rotate(-90 36 220)">
              Vena Kava
            </text>
            <text x="444" y="210" fontSize="10" fontWeight="700" fill="#dc2626" transform="rotate(90 444 210)">
              Aorta
            </text>

            {/* Heart Outer Frame */}
            <rect x="126" y="96" width="208" height="156" rx="22" fill="var(--bg-surface)" stroke="var(--ink-primary)" strokeWidth="2.5" />

            {/* Atrium Kanan (Top-left on diagram) */}
            <rect
              x="132"
              y="102"
              width="94"
              height="66"
              rx="12"
              fill="#dbeafe"
              stroke={isSel('atrium-kanan') ? 'var(--accent-gold)' : '#2563eb'}
              strokeWidth={isSel('atrium-kanan') ? 4 : 2}
              className="cursor-pointer"
              onClick={() => setSelectedId('atrium-kanan')}
            />
            <text x="179" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" pointerEvents="none">
              Atrium
            </text>
            <text x="179" y="146" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" pointerEvents="none">
              Kanan
            </text>

            {/* Ventrikel Kanan (Bottom-left on diagram) */}
            <rect
              x="132"
              y="178"
              width="94"
              height="68"
              rx="12"
              fill="#bfdbfe"
              stroke={isSel('ventrikel-kanan') ? 'var(--accent-gold)' : '#1d4ed8'}
              strokeWidth={isSel('ventrikel-kanan') ? 4 : 2}
              className="cursor-pointer"
              onClick={() => setSelectedId('ventrikel-kanan')}
            />
            <text x="179" y="210" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" pointerEvents="none">
              Ventrikel
            </text>
            <text x="179" y="224" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e3a8a" pointerEvents="none">
              Kanan
            </text>

            {/* Atrium Kiri (Top-right on diagram) */}
            <rect
              x="234"
              y="102"
              width="94"
              height="66"
              rx="12"
              fill="#fee2e2"
              stroke={isSel('atrium-kiri') ? 'var(--accent-gold)' : '#dc2626'}
              strokeWidth={isSel('atrium-kiri') ? 4 : 2}
              className="cursor-pointer"
              onClick={() => setSelectedId('atrium-kiri')}
            />
            <text x="281" y="132" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7f1d1d" pointerEvents="none">
              Atrium
            </text>
            <text x="281" y="146" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7f1d1d" pointerEvents="none">
              Kiri
            </text>

            {/* Ventrikel Kiri (Bottom-right on diagram, thicker border!) */}
            <rect
              x="234"
              y="178"
              width="94"
              height="68"
              rx="12"
              fill="#fecaca"
              stroke={isSel('ventrikel-kiri') ? 'var(--accent-gold)' : '#991b1b'}
              strokeWidth={isSel('ventrikel-kiri') ? 5 : 4}
              className="cursor-pointer"
              onClick={() => setSelectedId('ventrikel-kiri')}
            />
            <text x="281" y="210" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7f1d1d" pointerEvents="none">
              Ventrikel
            </text>
            <text x="281" y="224" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7f1d1d" pointerEvents="none">
              Kiri
            </text>

            {/* Valves (Clickable pills) */}
            <rect
              x="156"
              y="165"
              width="46"
              height="16"
              rx="6"
              fill="#f59e0b"
              stroke={isSel('injap-trikuspid') ? '#111827' : '#ffffff'}
              strokeWidth="2"
              className="cursor-pointer"
              onClick={() => setSelectedId('injap-trikuspid')}
            />
            <text x="179" y="176" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#111827" pointerEvents="none">
              Trikuspid
            </text>

            <rect
              x="258"
              y="165"
              width="46"
              height="16"
              rx="6"
              fill="#f59e0b"
              stroke={isSel('injap-bikuspid') ? '#111827' : '#ffffff'}
              strokeWidth="2"
              className="cursor-pointer"
              onClick={() => setSelectedId('injap-bikuspid')}
            />
            <text x="281" y="176" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#111827" pointerEvents="none">
              Bikuspid
            </text>

            <circle
              cx="292"
              cy="96"
              r="9"
              fill="#f59e0b"
              stroke={isSel('injap-sabit') ? '#111827' : '#ffffff'}
              strokeWidth="2"
              className="cursor-pointer"
              onClick={() => setSelectedId('injap-sabit')}
            />
            <text x="292" y="99" textAnchor="middle" fontSize="8" fontWeight="800" fill="#111827" pointerEvents="none">
              IS
            </text>
          </svg>

          {/* Legend */}
          <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5" style={{ color: '#dc2626' }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#dc2626' }} />
              Darah Beroksigen
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: '#2563eb' }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: '#2563eb' }} />
              Darah Terdeoksigen
            </span>
          </div>
        </div>

        {/* Right: Chamber/Valve Selector & Heart Rate */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
          >
            <label htmlFor="heart-bpm" className="flex justify-between text-sm font-bold mb-1.5">
              <span>Kadar Denyutan Jantung</span>
              <span className="tabular-nums" style={{ color: 'var(--danger)' }}>
                {bpm} bpm ({bpm < 90 ? 'Rehat' : 'Bersenam'})
              </span>
            </label>
            <input
              id="heart-bpm"
              type="range"
              min={60}
              max={150}
              step={5}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>
              Pilih Ruang atau Injap Jantung:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HEART_PARTS.map((part) => {
                const active = part.id === selectedId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedId(part.id)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                      color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {part.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                {selectedPart.name}
                {dlpMode ? ` (${selectedPart.nameEn})` : ''}
              </h4>
              <span
                className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                style={{
                  backgroundColor:
                    selectedPart.bloodType === 'beroksigen'
                      ? 'var(--danger-soft)'
                      : selectedPart.bloodType === 'terdeoksigen'
                        ? 'var(--accent-primary-soft)'
                        : 'var(--accent-gold-soft)',
                  color:
                    selectedPart.bloodType === 'beroksigen'
                      ? 'var(--danger)'
                      : selectedPart.bloodType === 'terdeoksigen'
                        ? 'var(--accent-primary)'
                        : 'var(--accent-gold)',
                }}
              >
                {selectedPart.bloodType === 'beroksigen'
                  ? 'Darah Beroksigen'
                  : selectedPart.bloodType === 'terdeoksigen'
                    ? 'Darah Terdeoksigen'
                    : 'Injap Satu Arah'}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {selectedPart.role}
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
