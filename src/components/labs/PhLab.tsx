import { useState } from 'react';
import { Beaker, CheckCircle2, Droplet } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface PhLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface Substance {
  id: string;
  name: string;
  nameEn: string;
  ph: number;
  liquidColor: string;
}

const SUBSTANCES: Substance[] = [
  { id: 'lemon', name: 'Jus Lemon', nameEn: 'Lemon Juice', ph: 2, liquidColor: 'rgba(250, 204, 21, 0.55)' },
  { id: 'vinegar', name: 'Cuka', nameEn: 'Vinegar', ph: 3, liquidColor: 'rgba(245, 158, 11, 0.35)' },
  { id: 'water', name: 'Air Suling', nameEn: 'Distilled Water', ph: 7, liquidColor: 'rgba(56, 189, 248, 0.35)' },
  { id: 'toothpaste', name: 'Ubat Gigi', nameEn: 'Toothpaste', ph: 9, liquidColor: 'rgba(94, 234, 212, 0.45)' },
  { id: 'soap', name: 'Air Sabun', nameEn: 'Soap Water', ph: 10, liquidColor: 'rgba(129, 140, 248, 0.4)' },
  { id: 'bleach', name: 'Peluntur', nameEn: 'Bleach', ph: 12, liquidColor: 'rgba(192, 132, 252, 0.4)' },
];

const PH_SCALE_COLORS: { ph: number; bg: string; text: string }[] = [
  { ph: 1, bg: '#dc2626', text: '#ffffff' },
  { ph: 2, bg: '#ea580c', text: '#ffffff' },
  { ph: 3, bg: '#f97316', text: '#111827' },
  { ph: 4, bg: '#f59e0b', text: '#111827' },
  { ph: 5, bg: '#eab308', text: '#111827' },
  { ph: 6, bg: '#84cc16', text: '#111827' },
  { ph: 7, bg: '#16a34a', text: '#ffffff' },
  { ph: 8, bg: '#10b981', text: '#111827' },
  { ph: 9, bg: '#06b6d4', text: '#111827' },
  { ph: 10, bg: '#0284c7', text: '#ffffff' },
  { ph: 11, bg: '#2563eb', text: '#ffffff' },
  { ph: 12, bg: '#4f46e5', text: '#ffffff' },
  { ph: 13, bg: '#7c3aed', text: '#ffffff' },
  { ph: 14, bg: '#6b21a8', text: '#ffffff' },
];

export function PhLab({ dlpMode = false, onComplete }: PhLabProps) {
  const [mode, setMode] = useState<'indicator' | 'titration'>('indicator');
  const [selectedId, setSelectedId] = useState<string>('lemon');
  const [dipped, setDipped] = useState<boolean>(true);

  // Titration state: starts with 5 drops of acid excess (pH 2)
  const [alkaliDrops, setAlkaliDrops] = useState<number>(0);
  const targetDrops = 5;

  const substance = SUBSTANCES.find((s) => s.id === selectedId) ?? SUBSTANCES[0];

  // Calculate titration pH from alkaliDrops (0..10, where 5 = neutral pH 7)
  const titrationPh = Math.max(1, Math.min(13, 2 + alkaliDrops));
  const activePh = mode === 'indicator' ? substance.ph : titrationPh;
  const activePhInfo = PH_SCALE_COLORS[Math.min(13, Math.max(0, activePh - 1))];

  const nature =
    activePh < 7 ? 'Asid' : activePh === 7 ? 'Neutral' : 'Alkali';

  // Litmus colors after dip
  const redLitmusBottom = !dipped
    ? '#ef4444'
    : activePh > 7
      ? '#2563eb'
      : '#ef4444';
  const blueLitmusBottom = !dipped
    ? '#2563eb'
    : activePh < 7
      ? '#ef4444'
      : '#2563eb';

  const handleReset = () => {
    setSelectedId('lemon');
    setDipped(true);
    setAlkaliDrops(0);
  };

  return (
    <LabFrame
      title="Makmal Skala pH & Peneutralan"
      titleEn="pH Scale & Neutralisation Lab"
      dlpMode={dlpMode}
      form={2}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: activePhInfo.bg,
            color: activePhInfo.text,
          }}
        >
          pH {activePh} · {nature}
        </span>
      }
    >
      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        <button
          type="button"
          onClick={() => setMode('indicator')}
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'indicator' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: mode === 'indicator' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Beaker className="h-4 w-4" aria-hidden="true" />
          Uji Bahan Harian & Litmus
        </button>
        <button
          type="button"
          onClick={() => setMode('titration')}
          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: mode === 'titration' ? 'var(--theme-f2)' : 'var(--bg-muted)',
            color: mode === 'titration' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Droplet className="h-4 w-4" aria-hidden="true" />
          Cabaran Peneutralan (Titrasi)
        </button>
      </div>

      {/* Universal Indicator pH 1-14 Bar */}
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--ink-muted)' }}>
          Skala Penunjuk Semesta (pH 1 - 14)
        </p>
        <div className="grid grid-cols-7 sm:grid-cols-14 gap-1">
          {PH_SCALE_COLORS.map((item) => {
            const isCurrent = item.ph === activePh;
            return (
              <div
                key={item.ph}
                className="flex flex-col items-center justify-center rounded-lg py-1.5 text-xs font-bold tabular-nums transition-transform"
                style={{
                  backgroundColor: item.bg,
                  color: item.text,
                  transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
                  outline: isCurrent ? '2.5px solid var(--ink-primary)' : 'none',
                  outlineOffset: '1px',
                }}
              >
                {item.ph}
              </div>
            );
          })}
        </div>
        <div className="flex justify-between text-xs font-semibold mt-1.5" style={{ color: 'var(--ink-muted)' }}>
          <span>Asid Kuat (1)</span>
          <span>Neutral (7)</span>
          <span>Alkali Kuat (14)</span>
        </div>
      </div>

      {mode === 'indicator' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Beaker + Litmus SVG */}
          <div
            className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 320 260"
              className="w-full h-auto max-w-[320px]"
              role="img"
              aria-label={`Bikar berisi ${substance.name} dengan kertas litmus merah dan biru`}
            >
              {/* Beaker */}
              <path
                d="M78,86 L78,224 Q78,236 90,236 L230,236 Q242,236 242,224 L242,86"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="3"
              />
              {/* Liquid inside beaker */}
              <path
                d="M80,136 L240,136 L240,224 Q240,234 230,234 L90,234 Q80,234 80,224 Z"
                fill={substance.liquidColor}
              />

              {/* Red Litmus Paper */}
              <g
                style={{
                  transform: dipped ? 'translateY(34px)' : 'translateY(0px)',
                  transition: 'transform 350ms ease',
                }}
              >
                <rect x="98" y="34" width="22" height="90" rx="3" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
                <rect x="98" y="88" width="22" height="36" rx="2" fill={redLitmusBottom} />
                <text x="109" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  Litmus Merah
                </text>
              </g>

              {/* Blue Litmus Paper */}
              <g
                style={{
                  transform: dipped ? 'translateY(34px)' : 'translateY(0px)',
                  transition: 'transform 350ms ease',
                }}
              >
                <rect x="200" y="34" width="22" height="90" rx="3" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.5" />
                <rect x="200" y="88" width="22" height="36" rx="2" fill={blueLitmusBottom} />
                <text x="211" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  Litmus Biru
                </text>
              </g>

              <text x="160" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
                {substance.name} (pH {substance.ph})
              </text>
            </svg>

            <button
              type="button"
              onClick={() => setDipped((d) => !d)}
              className="mt-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              {dipped ? 'Angkat Kertas Litmus' : 'Celup Kertas Litmus'}
            </button>
          </div>

          {/* Substance Selector & Litmus Readout */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            <div>
              <p className="text-sm font-bold mb-2" style={{ color: 'var(--ink-primary)' }}>
                Pilih Bahan Harian untuk Diuji:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUBSTANCES.map((item) => {
                  const active = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setDipped(true);
                      }}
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
                        {item.name}
                        {dlpMode ? ` (${item.nameEn})` : ''}
                      </span>
                      <span className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        pH {item.ph}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="rounded-xl p-4"
              style={{
                backgroundColor: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--ink-primary)' }}>
                Keputusan Ujian Kertas Litmus
              </h4>
              <ul className="space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                <li>
                  <strong>Litmus Merah:</strong>{' '}
                  {substance.ph > 7 ? 'Bertukar menjadi BIRU (Alkali)' : 'Kekal MERAH'}
                </li>
                <li>
                  <strong>Litmus Biru:</strong>{' '}
                  {substance.ph < 7 ? 'Bertukar menjadi MERAH (Asid)' : 'Kekal BIRU'}
                </li>
                <li>
                  <strong>Sifat Bahan:</strong>{' '}
                  {substance.ph < 7
                    ? 'Berasid (rasa masam, mengakis)'
                    : substance.ph === 7
                      ? 'Neutral (tidak menukar warna kedua-dua kertas litmus)'
                      : 'Beralkali (rasa pahit dan licin)'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* Titration Challenge */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <svg
              viewBox="0 0 300 270"
              className="w-full h-auto max-w-[300px]"
              role="img"
              aria-label="Simulasi pentitratan asid dan alkali"
            >
              {/* Burette */}
              <rect x="138" y="16" width="24" height="96" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <rect x="140" y="34" width="20" height="76" fill="rgba(56, 189, 248, 0.35)" />
              <path d="M145,112 L155,112 L151,132 L149,132 Z" fill="var(--border-strong)" />
              <text x="172" y="64" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                Buret (NaOH)
              </text>

              {/* Falling drop */}
              {alkaliDrops > 0 && (
                <circle cx="150" cy="144" r="4" fill="#38bdf8" />
              )}

              {/* Conical Flask */}
              <path
                d="M128,154 L172,154 L212,240 Q215,248 205,248 L95,248 Q85,248 88,240 Z"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeWidth="2.5"
              />
              {/* Flask Liquid with universal indicator color */}
              <path
                d="M107,204 L193,204 L210,240 Q212,246 205,246 L95,246 Q88,246 90,240 Z"
                fill={activePhInfo.bg}
                opacity="0.85"
              />
              <text
                x="150"
                y="232"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill={activePhInfo.text}
              >
                pH {titrationPh}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            <div
              className="rounded-xl p-4"
              style={{
                backgroundColor: 'var(--bg-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Misi Peneutralan: Asid Hidroklorik + Natrium Hidroksida
              </h4>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Kelalang kon mengandungi 25 ml asid (pH 2) bercampur penunjuk semesta. Tambah titis
                alkali sehingga larutan mencapai <strong>pH 7 (hijau neutral)</strong>!
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAlkaliDrops((d) => Math.min(10, d + 1))}
                  className="rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--ink-on-accent)',
                  }}
                >
                  +1 Titis Alkali (NaOH)
                </button>
                <button
                  type="button"
                  onClick={() => setAlkaliDrops((d) => Math.max(0, d - 1))}
                  className="rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  +1 Titis Asid (HCl)
                </button>
              </div>

              <p className="mt-3 text-xs font-semibold tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                Bilangan titis alkali ditambah: {alkaliDrops} titis (Sasaran tepat: {targetDrops} titis)
              </p>
            </div>

            {titrationPh === 7 ? (
              <div
                className="flex items-start gap-2.5 rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--success-soft)',
                  border: '1px solid var(--success)',
                  color: 'var(--success)',
                }}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">Peneutralan Sempurna! (pH 7)</p>
                  <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    Asid + Alkali {'->'} Garam (Natrium Klorida) + Air.
                  </p>
                </div>
              </div>
            ) : (
              <div
                className="rounded-xl p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {titrationPh < 7
                    ? 'Larutan masih berasid! Tambah lagi titis alkali.'
                    : 'Terlebih alkali (pH > 7)! Tambah 1 titis asid untuk kembali ke pH 7.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </LabFrame>
  );
}
