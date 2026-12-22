import { useEffect, useState } from 'react';
import { Activity, Pause, Play, Wind } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface RespirationLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type BreathPhase = 'inhale' | 'exhale';
type ActivityMode = 'rest' | 'running';

export function RespirationLab({ dlpMode = false, onComplete }: RespirationLabProps) {
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [autoBreathe, setAutoBreathe] = useState<boolean>(false);
  const [activity, setActivity] = useState<ActivityMode>('rest');

  useEffect(() => {
    if (!autoBreathe) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const intervalMs = activity === 'rest' ? 2200 : 1100;
    if (reducedMotion) return;

    const id = window.setInterval(() => {
      setPhase((prev) => (prev === 'inhale' ? 'exhale' : 'inhale'));
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [autoBreathe, activity]);

  const isInhale = phase === 'inhale';
  const breathRate = activity === 'rest' ? 16 : 34;

  const handleReset = () => {
    setPhase('inhale');
    setAutoBreathe(false);
    setActivity('rest');
  };

  return (
    <LabFrame
      title="Simulator Mekanisme Pernafasan"
      titleEn="Breathing Mechanism Simulator"
      dlpMode={dlpMode}
      form={3}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: isInhale ? 'var(--theme-f1-soft)' : 'var(--theme-f3-soft)',
            color: isInhale ? 'var(--theme-f1)' : 'var(--theme-f3)',
          }}
        >
          <Wind className="h-3.5 w-3.5" aria-hidden="true" />
          {isInhale ? 'Tarik Nafas (Inhalasi)' : 'Hembus Nafas (Ekshalasi)'} · {breathRate}/min
        </span>
      }
    >
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setAutoBreathe(false);
              setPhase('inhale');
            }}
            className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: isInhale ? 'var(--theme-f1)' : 'var(--bg-muted)',
              color: isInhale ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Tarik Nafas (Inhalasi)
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoBreathe(false);
              setPhase('exhale');
            }}
            className="rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: !isInhale ? 'var(--theme-f3)' : 'var(--bg-muted)',
              color: !isInhale ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Hembus Nafas (Ekshalasi)
          </button>
          <button
            type="button"
            onClick={() => setAutoBreathe((a) => !a)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: autoBreathe ? 'var(--accent-primary)' : 'var(--bg-muted)',
              color: autoBreathe ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {autoBreathe ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            Auto-Nafas
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          <button
            type="button"
            onClick={() => setActivity('rest')}
            className="rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: activity === 'rest' ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
              color: activity === 'rest' ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Rehat (16/min)
          </button>
          <button
            type="button"
            onClick={() => setActivity('running')}
            className="rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            style={{
              backgroundColor: activity === 'running' ? 'var(--danger-soft)' : 'var(--bg-muted)',
              color: activity === 'running' ? 'var(--danger)' : 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            Berlari (34/min)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Thoracic Cavity SVG */}
        <div
          className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 380 310"
            className="w-full h-auto max-w-[380px]"
            role="img"
            aria-label={`Rongga toraks semasa ${isInhale ? 'tarik nafas' : 'hembus nafas'}`}
          >
            {/* Outer Thoracic Cage Outline */}
            <path
              d={
                isInhale
                  ? 'M115,72 C72,96 68,200 84,236 L296,236 C312,200 308,96 265,72 Z'
                  : 'M126,80 C90,104 88,196 102,226 L278,226 C292,196 290,104 254,80 Z'
              }
              fill="rgba(148, 163, 184, 0.14)"
              stroke="var(--border-strong)"
              strokeWidth="2.5"
              style={{ transition: 'd 450ms ease' }}
            />

            {/* Trachea */}
            <rect x="180" y="34" width="20" height="62" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
            {/* Bronchi */}
            <path d="M186,92 L152,118 M194,92 L228,118" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />

            {/* Air Flow Arrows */}
            {isInhale ? (
              <g>
                <line x1="190" y1="8" x2="190" y2="30" stroke="#0d9488" strokeWidth="3.5" />
                <polygon points="190,36 183,24 197,24" fill="#0d9488" />
                <text x="206" y="22" fontSize="11" fontWeight="700" fill="#0d9488">
                  Udara Masuk
                </text>
              </g>
            ) : (
              <g>
                <line x1="190" y1="36" x2="190" y2="14" stroke="#ea580c" strokeWidth="3.5" />
                <polygon points="190,6 183,18 197,18" fill="#ea580c" />
                <text x="206" y="22" fontSize="11" fontWeight="700" fill="#ea580c">
                  Udara Keluar
                </text>
              </g>
            )}

            {/* Left & Right Lungs */}
            <g
              style={{
                transform: isInhale ? 'scale(1.12)' : 'scale(0.92)',
                transformOrigin: '190px 155px',
                transition: 'transform 450ms ease',
              }}
            >
              <path
                d="M174,104 C132,102 106,136 106,184 C106,204 126,214 166,208 C176,206 178,194 176,162 Z"
                fill="#fda4af"
                stroke="#e11d48"
                strokeWidth="2.5"
              />
              <path
                d="M206,104 C248,102 274,136 274,184 C274,204 254,214 214,208 C204,206 202,194 204,162 Z"
                fill="#fda4af"
                stroke="#e11d48"
                strokeWidth="2.5"
              />
            </g>

            {/* Ribcage Bars (shift up/out on inhale) */}
            <g
              style={{
                transform: isInhale ? 'translateY(-6px)' : 'translateY(6px)',
                transition: 'transform 450ms ease',
              }}
            >
              {[124, 152, 180].map((y) => (
                <g key={y}>
                  <path
                    d={`M185,${y} Q115,${y + 6} ${isInhale ? 86 : 102},${y + 18}`}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  <path
                    d={`M195,${y} Q265,${y + 6} ${isInhale ? 294 : 278},${y + 18}`}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </g>
              ))}
            </g>

            {/* Diaphragm */}
            <path
              d={
                isInhale
                  ? 'M86,242 Q190,248 294,242'
                  : 'M102,232 Q190,192 278,232'
              }
              fill="none"
              stroke="#b45309"
              strokeWidth="8"
              strokeLinecap="round"
              style={{ transition: 'd 450ms ease' }}
            />
            <text x="190" y="276" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
              Diafragma: {isInhale ? 'Mengecut & Mendatar' : 'Mengendur & Melengkung ke Atas'}
            </text>
          </svg>
        </div>

        {/* Right: Live Mechanism Table */}
        <div className="lg:col-span-6 flex flex-col gap-4 min-w-0">
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border-subtle)' }}
          >
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="px-3.5 py-2.5 font-bold" style={{ color: 'var(--ink-primary)' }}>
                    Struktur / Keadaan
                  </th>
                  <th
                    className="px-3.5 py-2.5 font-bold"
                    style={{ color: isInhale ? 'var(--theme-f1)' : 'var(--theme-f3)' }}
                  >
                    {isInhale ? 'Semasa Tarik Nafas' : 'Semasa Hembus Nafas'}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Otot Interkosta Luar
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {isInhale ? 'Mengecut' : 'Mengendur'}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Sangkar Rusuk
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {isInhale ? 'Ditarik ke atas dan ke luar' : 'Bergerak ke bawah dan ke dalam'}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Diafragma
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {isInhale ? 'Mengecut dan mendatar' : 'Mengendur dan melengkung ke atas'}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Isipadu Rongga Toraks
                  </td>
                  <td className="px-3.5 py-2.5 font-bold" style={{ color: isInhale ? 'var(--theme-f1)' : 'var(--theme-f3)' }}>
                    {isInhale ? 'Bertambah' : 'Berkurang'}
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Tekanan Udara di Peparu
                  </td>
                  <td className="px-3.5 py-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    {isInhale
                      ? 'Berkurang (lebih rendah daripada tekanan atmosfera)'
                      : 'Bertambah (lebih tinggi daripada tekanan atmosfera)'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            className="rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <strong>Hukum Boyle Ringkas:</strong> Apabila isipadu rongga toraks{' '}
            <strong>{isInhale ? 'bertambah' : 'berkurang'}</strong>, tekanan udara di dalam peparu{' '}
            <strong>{isInhale ? 'menurun' : 'meningkat'}</strong>, menyebabkan udara{' '}
            <strong>{isInhale ? 'ditolak masuk' : 'ditolak keluar'}</strong>.
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
