import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  HelpCircle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { allChapters } from '../../data';
import { getQuickStartChecklist } from '../../lib/studyGuide';
import type { FormLevel } from '../../types/science';
import { LAB_METADATA } from '../labs/labMetadata';

const QUICK_FORM_OPTIONS: Array<{ value: FormLevel; label: string; ariaLabel: string }> = [
  { value: 1, label: 'T1', ariaLabel: 'Pilih Tingkatan 1' },
  { value: 2, label: 'T2', ariaLabel: 'Pilih Tingkatan 2' },
  { value: 3, label: 'T3', ariaLabel: 'Pilih Tingkatan 3' },
];

export function GuideToStartSection() {
  const { prefs, progress, openBot, setSelectedForm } = useApp();
  const steps = getQuickStartChecklist(progress, prefs, allChapters);
  const completedCount = steps.filter((step) => step.completed).length;
  const labCount = Object.keys(LAB_METADATA).length;

  const quickPaths = [
    {
      title: 'Ulang kaji 1 bab hari ini',
      desc: 'Nota bergambar, analogi & latihan',
      to: '/kurikulum',
      icon: BookOpen,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: 'Cari bab mana yang lemah',
      desc: 'Ujian kendiri 5 minit tanpa tekanan',
      to: '/diagnostik',
      icon: Compass,
      accent: 'var(--theme-f2)',
      soft: 'var(--theme-f2-soft)',
    },
    {
      title: 'Belajar guna video & makmal',
      desc: `Video BM+EN & ${labCount} simulasi eksperimen`,
      to: '/video',
      icon: PlayCircle,
      accent: 'var(--theme-f3)',
      soft: 'var(--theme-f3-soft)',
    },
    {
      title: 'Latih format exam UASA',
      desc: 'Mod pantas 15 soalan atau penuh 31 soalan',
      to: '/uasa',
      icon: ClipboardCheck,
      accent: 'var(--accent-gold)',
      soft: 'var(--accent-gold-soft)',
    },
  ];

  return (
    <section
      id="panduan-mula"
      className="scroll-mt-24 border-y py-10 sm:py-12"
      style={{
        backgroundColor: 'var(--bg-mint)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h2
              className="text-2xl font-extrabold tracking-tight sm:text-3xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Panduan Mula Pantas (Guide to Start)
            </h2>
            <p
              className="mt-1.5 text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Baru pertama kali di SainsMudah? Ikut 4 langkah ringkas ini untuk mula belajar dengan yakin tanpa perlu daftar akaun.
            </p>
          </div>

          <div
            className="tabular-nums inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: completedCount === steps.length ? 'var(--success)' : 'var(--accent-forest)',
            }}
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0"
              style={{
                color: completedCount === steps.length ? 'var(--success)' : 'var(--accent-primary)',
              }}
              aria-hidden="true"
            />
            <span>{completedCount} / 4 langkah selesai</span>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: step.completed ? 'var(--accent-primary)' : 'var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  {step.completed ? (
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: 'var(--success-soft)',
                        color: 'var(--success)',
                      }}
                      aria-label={`Langkah ${step.stepNumber} selesai`}
                    >
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                  ) : (
                    <span
                      className="tabular-nums inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {step.stepNumber}
                    </span>
                  )}

                  <span
                    className="tabular-nums text-xs font-semibold"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {step.durationLabel}
                  </span>
                </div>

                <h3
                  className="mt-3.5 text-base font-extrabold leading-snug"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-1.5 text-xs leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {step.description}
                </p>
              </div>

              <div className="mt-4 space-y-2.5 pt-2">
                <p
                  className="tabular-nums text-xs font-bold"
                  style={{
                    color: step.completed ? 'var(--success)' : 'var(--ink-muted)',
                  }}
                >
                  {step.statusText}
                </p>

                {step.id === 'choose-form' ? (
                  <div className="grid grid-cols-3 gap-1.5">
                    {QUICK_FORM_OPTIONS.map((option) => {
                      const active = prefs.selectedForm === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={active}
                          aria-label={option.ariaLabel}
                          onClick={() => setSelectedForm(option.value)}
                          className="min-h-[40px] rounded-xl border px-2 py-1.5 text-xs font-extrabold transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                            borderColor: active ? 'var(--accent-primary)' : 'var(--border-strong)',
                            color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <Link
                    to={step.to}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
                    style={{
                      backgroundColor: step.completed
                        ? 'var(--accent-primary-soft)'
                        : 'var(--accent-primary)',
                      borderColor: 'var(--accent-primary)',
                      color: step.completed ? 'var(--accent-forest)' : 'var(--ink-on-accent)',
                    }}
                  >
                    <span className="truncate">{step.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="space-y-3">
          <h3 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Anda Nak Buat Apa Hari Ini?
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickPaths.map((path) => {
              const Icon = path.icon;
              return (
                <Link
                  key={path.to}
                  to={path.to}
                  className="group flex min-w-0 items-start gap-3 rounded-2xl border p-4 transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: path.soft,
                      color: path.accent,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className="flex items-center justify-between gap-1 text-sm font-extrabold leading-snug"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span className="min-w-0">{path.title}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                        style={{ color: path.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {path.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div
          className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <Link
            to="/info#mula"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold transition-colors hover:underline"
            style={{ color: 'var(--accent-forest)' }}
          >
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Lihat Panduan Penuh, Peta Ciri &amp; Panduan Ibu Bapa</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => openBot('Bagaimana cara mula belajar SainsMudah?')}
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border px-5 py-2 text-xs font-extrabold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--accent-bot)',
              color: 'var(--accent-bot)',
            }}
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tanya SainsBot</span>
          </button>
        </div>
      </div>
    </section>
  );
}
