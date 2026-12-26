import { ArrowRight, Compass, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DAILY_PACE_OPTIONS } from '../../lib/tuition';
import type { DailyPaceMinutes, FormLevel } from '../../types/science';

interface CikguWelcomeModalProps {
  isOpen: boolean;
  initialName: string;
  initialForm: FormLevel | 'all';
  initialPace: DailyPaceMinutes;
  onComplete: (opts: {
    studentName?: string;
    form: FormLevel;
    dailyMinutes: DailyPaceMinutes;
  }) => void;
  onClose: () => void;
}

export function CikguWelcomeModal({
  isOpen,
  initialName,
  initialForm,
  initialPace,
  onComplete,
  onClose,
}: CikguWelcomeModalProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(initialName === 'Pelajar Hebat' ? '' : initialName);
  const [form, setForm] = useState<FormLevel>(initialForm === 'all' ? 1 : initialForm);
  const [pace, setPace] = useState<DailyPaceMinutes>(initialPace);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setName(initialName === 'Pelajar Hebat' ? '' : initialName);
    setForm(initialForm === 'all' ? 1 : initialForm);
    setPace(initialPace);
  }, [isOpen, initialName, initialForm, initialPace]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFinishMap = () => {
    onComplete({
      studentName: name.trim() || undefined,
      form,
      dailyMinutes: pace,
    });
    onClose();
    window.requestAnimationFrame(() => {
      document.getElementById('peta-laluan-a')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleFinishDiagnostic = () => {
    onComplete({
      studentName: name.trim() || undefined,
      form,
      dailyMinutes: pace,
    });
    onClose();
    navigate('/diagnostik');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cikgu-welcome-title"
        className="w-full max-w-lg rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tetapan Cikgu Sains · Langkah {step}/3</span>
            </span>
            <h2
              id="cikgu-welcome-title"
              className="mt-2 text-xl font-extrabold sm:text-2xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              {step === 1 && 'Selamat Datang ke Laluan Skor A!'}
              {step === 2 && 'Pilih Rentak Tuisyen Harian Anda'}
              {step === 3 && 'Pelan Tuisyen Anda Sudah Sedia!'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Langkau dan tutup tetapan"
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-1.5 rounded-full"
              style={{
                backgroundColor: n <= step ? 'var(--accent-primary)' : 'var(--bg-muted)',
              }}
            />
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {step === 1 && (
            <>
              <div>
                <label
                  htmlFor="welcome-name-input"
                  className="block text-xs font-extrabold uppercase"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Nama Panggilan (Pilihan)
                </label>
                <input
                  id="welcome-name-input"
                  type="text"
                  maxLength={32}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Aiman / Alya"
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                />
              </div>

              <div>
                <span
                  className="block text-xs font-extrabold uppercase"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Pilih Tingkatan Anda
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((lvl) => {
                    const active = form === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setForm(lvl)}
                        className="min-h-[52px] rounded-2xl border px-3 py-2 text-sm font-extrabold transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                          borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                          color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                        }}
                      >
                        Tingkatan {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="space-y-2.5">
              {DAILY_PACE_OPTIONS.map((opt) => {
                const active = pace === opt.minutes;
                return (
                  <button
                    key={opt.minutes}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPace(opt.minutes)}
                    className="w-full rounded-2xl border p-3.5 text-left transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    }}
                  >
                    <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {opt.label}
                    </div>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <div
                className="rounded-2xl border p-4 text-sm"
                style={{
                  backgroundColor: 'var(--bg-mint)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                <p className="font-extrabold">
                  Hebat{name.trim() ? `, ${name.trim()}` : ''}! Pelan anda:
                </p>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  Fokus <strong>Tingkatan {form}</strong> selama <strong>{pace} minit sehari</strong>.
                  Semua bab boleh dibuka bila-bila masa, dan bab keutamaan akan bercahaya sebagai
                  &quot;Kelas Hari Ini&quot;.
                </p>
              </div>

              <button
                type="button"
                onClick={handleFinishMap}
                className="pill-cta min-h-[48px] w-full px-5 py-3 text-sm"
              >
                <span>Terus ke Peta Laluan A</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleFinishDiagnostic}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Ambil Diagnostik Mini 2 Minit Dahulu</span>
              </button>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              Kembali
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onComplete({ form, dailyMinutes: pace });
                onClose();
              }}
              className="text-xs font-bold underline"
              style={{ color: 'var(--ink-muted)' }}
            >
              Langkau dulu
            </button>
          )}

          {step < 3 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
              className="pill-cta min-h-[40px] px-5 py-2 text-xs"
            >
              <span>Seterusnya</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
