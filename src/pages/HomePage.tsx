import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Coins,
  Compass,
  Film,
  Flame,
  FlaskConical,
  Gamepad2,
  Sparkles,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LAB_METADATA } from '../components/labs/labMetadata';
import { BrollVideoPlayer } from '../components/learning/BrollVideoPlayer';
import { GuideToStartSection } from '../components/learning/GuideToStartSection';
import { SainsBotAvatar } from '../components/learning/SainsBotAvatar';
import { useApp } from '../context/AppContext';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../data';
import { FEATURED_HOME_BROLL } from '../data/featuredHomeBroll';
import { YOUTUBE_VIDEO_COUNT } from '../data/youtubeStats';
import { computeFormAverage } from '../lib/mastery';
import { getSmartNextAction } from '../lib/studyGuide';
import type { FormLevel } from '../types/science';

const FORM_CARDS = [
  {
    form: 1 as const,
    shortLabel: 'T1',
    title: 'Tingkatan 1',
    chapters: form1Chapters,
    fallbackCount: 9,
    colorVar: 'var(--theme-f1)',
    softVar: 'var(--theme-f1-soft)',
  },
  {
    form: 2 as const,
    shortLabel: 'T2',
    title: 'Tingkatan 2',
    chapters: form2Chapters,
    fallbackCount: 13,
    colorVar: 'var(--theme-f2)',
    softVar: 'var(--theme-f2-soft)',
  },
  {
    form: 3 as const,
    shortLabel: 'T3',
    title: 'Tingkatan 3',
    chapters: form3Chapters,
    fallbackCount: 10,
    colorVar: 'var(--theme-f3)',
    softVar: 'var(--theme-f3-soft)',
  },
];

export function HomePage() {
  const { prefs, progress, openBot, setSelectedForm } = useApp();
  const [heroTab, setHeroTab] = useState<'mula' | 'lab'>('mula');
  const [mass, setMass] = useState(80);
  const [volume, setVolume] = useState(100);
  const [activeBrollId, setActiveBrollId] = useState<string | null>(null);

  const totalQuestions = allChapters.reduce((sum, ch) => sum + ch.questions.length, 0);
  const labCount = Object.keys(LAB_METADATA).length;
  const smartAction = getSmartNextAction(progress, prefs, allChapters);

  const formChoices: Array<{ value: FormLevel | 'all'; label: string; ariaLabel: string }> = [
    { value: 1, label: 'T1', ariaLabel: 'Tingkatan 1' },
    { value: 2, label: 'T2', ariaLabel: 'Tingkatan 2' },
    { value: 3, label: 'T3', ariaLabel: 'Tingkatan 3' },
    { value: 'all', label: 'Semua', ariaLabel: 'Semua Tingkatan' },
  ];

  const mainLearningModes = [
    {
      title: 'Nota Visual & Video Dwi-Bahasa',
      desc: `Penerangan ${allChapters.length} bab bergambar dengan analogi harian Malaysia serta ${YOUTUBE_VIDEO_COUNT} video BM+EN sebelah-menyebelah.`,
      to: '/kurikulum',
      cta: `Buka ${allChapters.length} Bab`,
      icon: BookOpen,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: `${labCount} Makmal Maya Interaktif`,
      desc: 'Ubah suhu, voltan, pH, unsur berkala, haba, siratan makanan dan tuas terus di pelayar tanpa alatan sebenar.',
      to: '/makmal',
      cta: 'Terokai Makmal Maya',
      icon: FlaskConical,
      accent: 'var(--theme-f2)',
      soft: 'var(--theme-f2-soft)',
    },
    {
      title: 'Arked 7 Permainan Sains (77 Level)',
      desc: 'Main Kembara Saintis, Blaster, Pertahanan Imun, Prisma Laser, Alkimia, Pelari Kuantum & Orbit.',
      to: '/permainan',
      cta: 'Main Permainan Arked',
      icon: Gamepad2,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: 'Kuiz Kilat & Lawan SainsBot',
      desc: 'Cabaran 60 saat dan perlawanan kuiz 10 pusingan menentang SainsBot untuk uji kelajuan serta kumpul syiling.',
      to: '/cabaran',
      cta: 'Masuk Arena Cabaran',
      icon: Swords,
      accent: 'var(--theme-f3)',
      soft: 'var(--theme-f3-soft)',
    },
    {
      title: 'Simulator Latihan UASA',
      desc: 'Latihan Bahagian A, B dan C mengikut mod pantas atau penuh dengan pemasa serta kiraan gred automatik.',
      to: '/uasa',
      cta: 'Cuba Kertas UASA',
      icon: ClipboardCheck,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: 'Alatan Skor A: Formula, KPS & Kad Imbas',
      desc: 'Kalkulator formula interaktif, latihan PM/PB/PD serta kad imbas mnemonik untuk ulang kaji pantas.',
      to: '/alatan',
      cta: 'Guna Alatan Skor A',
      icon: Calculator,
      accent: 'var(--accent-gold)',
      soft: 'var(--accent-gold-soft)',
    },
  ];

  const density = volume > 0 ? mass / volume : 0;
  const floats = density <= 1.0;
  const blockTopPercent = floats
    ? Math.max(16, Math.min(44, 18 + density * 24))
    : 68;

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const dailyDone = progress.dailyDate === todayIso ? progress.dailyCompletedToday : 0;
  const dailyPct = Math.min(100, Math.round((dailyDone / Math.max(1, progress.dailyGoalTarget)) * 100));

  return (
    <div className="space-y-12 pb-12">
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="min-w-0 space-y-5">
            <h1
              className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Kuasai Sains{' '}
              <span style={{ color: 'var(--accent-primary)' }}>Tingkatan 1, 2 &amp; 3</span>{' '}
              Hingga Skor A.
            </h1>

            <p
              className="tabular-nums max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {allChapters.length} bab Sains KSSM, {labCount} makmal maya, dan {totalQuestions} soalan latihan. 100% percuma tanpa perlu daftar akaun.
            </p>

            <div
              id="pilih-tingkatan"
              className="scroll-mt-24 rounded-2xl border p-3.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                  Pilih Tingkatan Anda
                </span>
                <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {prefs.selectedForm === 'all'
                    ? 'Semua tingkatan dipaparkan'
                    : `Tingkatan ${prefs.selectedForm} aktif`}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {formChoices.map((choice) => {
                  const active = prefs.selectedForm === choice.value;
                  return (
                    <button
                      key={String(choice.value)}
                      type="button"
                      aria-pressed={active}
                      aria-label={choice.ariaLabel}
                      onClick={() => setSelectedForm(choice.value)}
                      className="min-h-[44px] rounded-xl border px-2 py-2 text-xs font-extrabold transition-colors sm:text-sm"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                      }}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to={smartAction.to} className="pill-cta min-h-[44px] px-6 py-3 text-sm">
                <span>{smartAction.ctaLabel}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <a
                href="#panduan-mula"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Panduan Mula</span>
              </a>
            </div>
          </div>

          <div
            className="min-w-0 rounded-3xl border p-4 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--bg-mint)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="min-w-0">
                <div className="truncate text-xs font-extrabold" style={{ color: 'var(--accent-forest)' }}>
                  Hai, {progress.studentName}!
                </div>
                <div className="tabular-nums text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  Misi harian: {dailyDone} / {progress.dailyGoalTarget} aktiviti
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-extrabold">
                <span
                  className="tabular-nums inline-flex items-center gap-1 rounded-full border px-2.5 py-1"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                  {progress.coins}
                </span>
                <span
                  className="tabular-nums inline-flex items-center gap-1 rounded-full border px-2.5 py-1"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--theme-f3)',
                  }}
                >
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  {progress.streakDays}h
                </span>
                <span
                  className="tabular-nums inline-flex items-center gap-1 rounded-full border px-2.5 py-1"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  {progress.xp} XP
                </span>
              </div>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${dailyPct}%`,
                  backgroundColor: 'var(--accent-primary)',
                }}
              />
            </div>

            <div
              className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border p-1"
              style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                aria-pressed={heroTab === 'mula'}
                onClick={() => setHeroTab('mula')}
                className="min-h-[40px] rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: heroTab === 'mula' ? 'var(--accent-primary)' : 'transparent',
                  color: heroTab === 'mula' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                Langkah Seterusnya
              </button>
              <button
                type="button"
                aria-pressed={heroTab === 'lab'}
                onClick={() => setHeroTab('lab')}
                className="min-h-[40px] rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: heroTab === 'lab' ? 'var(--accent-primary)' : 'transparent',
                  color: heroTab === 'lab' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                Cuba Makmal Mini
              </button>
            </div>

            {heroTab === 'mula' ? (
              <div className="mt-4 space-y-4">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-md px-2.5 py-0.5 text-xs font-extrabold"
                      style={{
                        backgroundColor:
                          smartAction.kind === 'rescue'
                            ? 'var(--danger-soft)'
                            : 'var(--accent-primary-soft)',
                        color:
                          smartAction.kind === 'rescue'
                            ? 'var(--danger)'
                            : 'var(--accent-primary)',
                      }}
                    >
                      {smartAction.badge}
                    </span>
                    {smartAction.progressPercent !== undefined && (
                      <span
                        className="tabular-nums text-xs font-extrabold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {smartAction.progressPercent}%
                      </span>
                    )}
                  </div>

                  <h2
                    className="mt-2.5 text-base font-extrabold leading-snug"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {smartAction.title}
                  </h2>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {smartAction.subtitle}
                  </p>

                  {smartAction.progressPercent !== undefined && (
                    <div
                      className="mt-3 h-2 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--bg-muted)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${smartAction.progressPercent}%`,
                          backgroundColor: 'var(--accent-primary)',
                        }}
                      />
                    </div>
                  )}

                  <Link
                    to={smartAction.to}
                    className="pill-cta mt-3.5 min-h-[44px] w-full px-4 py-2 text-xs"
                  >
                    <span>{smartAction.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    Kemajuan Mengikut Tingkatan
                  </div>
                  {FORM_CARDS.map((card) => {
                    const pct = computeFormAverage(card.chapters, progress.chapters);
                    const count = card.chapters.length || card.fallbackCount;
                    return (
                      <div
                        key={card.form}
                        className="flex items-center justify-between gap-3 py-1"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span style={{ color: 'var(--ink-primary)' }}>
                              {card.shortLabel} ({count} bab)
                            </span>
                            <span className="tabular-nums" style={{ color: card.colorVar }}>
                              {pct}%
                            </span>
                          </div>
                          <div
                            className="mt-1 h-2 overflow-hidden rounded-full"
                            style={{ backgroundColor: 'var(--bg-muted)' }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${pct}%`, backgroundColor: card.colorVar }}
                            />
                          </div>
                        </div>
                        <Link
                          to={`/kurikulum?form=${card.form}`}
                          className="inline-flex min-h-[36px] shrink-0 items-center rounded-full px-3 py-1 text-xs font-bold transition-colors"
                          style={{
                            backgroundColor: card.softVar,
                            color: card.colorVar,
                          }}
                        >
                          Buka
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    Cuba Terus: Kenapa Objek Terapung?
                  </h2>
                  <span
                    className="tabular-nums rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{
                      backgroundColor: floats ? 'var(--success-soft)' : 'var(--danger-soft)',
                      color: floats ? 'var(--success)' : 'var(--danger)',
                    }}
                  >
                    {floats ? 'TERAPUNG' : 'TENGGELAM'}
                  </span>
                </div>

                <div className="mt-3 grid items-center gap-4 sm:grid-cols-[minmax(0,136px)_minmax(0,1fr)]">
                  <div
                    className="relative mx-auto h-36 w-32 overflow-hidden rounded-2xl border-2"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-strong)',
                    }}
                    aria-label={`Visual bikar air menunjukkan objek ${floats ? 'terapung' : 'tenggelam'}`}
                  >
                    <div
                      className="absolute right-0 bottom-0 left-0 h-24 border-t-2"
                      style={{
                        backgroundColor: 'var(--theme-f2-soft)',
                        borderColor: 'var(--theme-f2)',
                      }}
                    />
                    <div
                      className="absolute left-1/2 flex h-10 w-14 -translate-x-1/2 items-center justify-center rounded-xl border-2 text-xs font-extrabold transition-transform"
                      style={{
                        top: `${blockTopPercent}%`,
                        backgroundColor: floats ? 'var(--theme-f1-soft)' : 'var(--theme-f3-soft)',
                        borderColor: floats ? 'var(--theme-f1)' : 'var(--theme-f3)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <span className="tabular-nums">{density.toFixed(2)}</span>
                    </div>
                    <span
                      className="absolute right-2 bottom-1 text-[10px] font-bold"
                      style={{ color: 'var(--theme-f2)' }}
                    >
                      Air: 1.00 g/cm³
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <div className="flex justify-between text-xs font-bold">
                        <label htmlFor="hero-mass" style={{ color: 'var(--ink-primary)' }}>
                          Jisim (m)
                        </label>
                        <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                          {mass} g
                        </span>
                      </div>
                      <input
                        id="hero-mass"
                        type="range"
                        min={20}
                        max={300}
                        step={5}
                        value={mass}
                        onChange={(e) => setMass(Number(e.target.value))}
                        className="mt-1 w-full accent-emerald-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold">
                        <label htmlFor="hero-volume" style={{ color: 'var(--ink-primary)' }}>
                          Isi padu (V)
                        </label>
                        <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                          {volume} cm³
                        </span>
                      </div>
                      <input
                        id="hero-volume"
                        type="range"
                        min={40}
                        max={200}
                        step={5}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        className="mt-1 w-full accent-emerald-600"
                      />
                    </div>

                    <div
                      className="rounded-xl p-2 text-xs"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span className="tabular-nums font-bold" style={{ color: 'var(--ink-primary)' }}>
                        ρ = {mass} / {volume} = {density.toFixed(2)} g/cm³.{' '}
                      </span>
                      {floats
                        ? 'Kurang tumpat daripada air, maka terapung!'
                        : 'Lebih tumpat daripada air, maka tenggelam!'}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMass(60);
                          setVolume(100);
                        }}
                        className="min-h-[36px] rounded-full border px-2.5 py-1 text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        Kayu (0.60)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMass(92);
                          setVolume(100);
                        }}
                        className="min-h-[36px] rounded-full border px-2.5 py-1 text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        Ais (0.92)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMass(270);
                          setVolume(100);
                        }}
                        className="min-h-[36px] rounded-full border px-2.5 py-1 text-xs font-bold transition-colors"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        Aluminium (2.70)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <GuideToStartSection />

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            6 Mod Pembelajaran Utama
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Semua mod belajar tersusun daripada nota asas, simulasi eksperimen, hingga latihan format UASA.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mainLearningModes.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex min-w-0 flex-col justify-between rounded-3xl border p-6"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: item.soft,
                      color: item.accent,
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>

                <Link
                  to={item.to}
                  className="pill-cta mt-5 min-h-[44px] w-full px-4 py-2.5 text-xs"
                >
                  <span>{item.cta}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          <div
            className="flex min-w-0 flex-col justify-between rounded-3xl border p-6 sm:p-7"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pelan Pemulihan (Diagnostik)</span>
              </div>
              <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Tak Pasti Bab Mana Perlu Diulang?
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Ambil Ujian Diagnostik Kendiri tanpa had masa. Pilih tingkatan anda dan guna butang &quot;Saya belum tahu&quot; bila perlu.
              </p>
            </div>
            <div className="mt-5">
              <Link to="/diagnostik" className="pill-cta min-h-[44px] px-5 py-2.5 text-xs">
                <span>Mula Diagnostik Kendiri</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="flex min-w-0 flex-col justify-between rounded-3xl border p-6 sm:p-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Panduan Ibu Bapa &amp; Privasi</span>
              </div>
              <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Panduan 7 Langkah &amp; Privasi
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Ketahui urutan belajar santai untuk anak, storan tempatan tanpa akaun, soalan lazim, serta cara lapor ralat.
              </p>
            </div>
            <div className="mt-5">
              <Link
                to="/info"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary)',
                }}
              >
                <span>Buka Panduan Ibu Bapa</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="flex min-w-0 flex-col justify-between rounded-3xl border p-6 sm:p-7"
            style={{
              backgroundColor: 'var(--accent-bot-deep)',
              borderColor: 'var(--accent-bot-deep)',
              color: 'var(--footer-ink)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase opacity-90">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tanya SainsBot</span>
                </div>
                <h2 className="text-xl font-extrabold">
                  Tanya SainsBot Bila-Bila Masa
                </h2>
                <p className="text-sm leading-relaxed opacity-90">
                  Taip istilah Sains KSSM, formula, atau soalan PM, PB &amp; PD untuk mendapat analogi mudah serta pautan bab terus.
                </p>
              </div>
              <div className="shrink-0">
                <SainsBotAvatar size={52} />
              </div>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => openBot('Tips Skor A UASA')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--accent-bot-ink)',
                }}
              >
                <span>Buka Tanya SainsBot</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Lihat Sains di Dunia Sebenar (Foto &amp; B-Roll Percuma)
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Klip video fenomena sebenar daripada arkib awam NASA &amp; Wikimedia Commons untuk membantu pelajar lemah membayangkan konsep abstrak.
            </p>
          </div>
          <Link
            to="/kurikulum"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>Lihat semua {allChapters.length} bab bergambar</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {FEATURED_HOME_BROLL.map((broll) => {
            const formColor =
              broll.form === 1
                ? 'var(--theme-f1)'
                : broll.form === 2
                  ? 'var(--theme-f2)'
                  : 'var(--theme-f3)';
            return (
              <article
                key={broll.chapterId}
                className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <BrollVideoPlayer
                    videoUrl={broll.videoUrl}
                    posterUrl={broll.posterUrl}
                    title={broll.title}
                    sourceUrl={broll.sourceUrl}
                    accentColor={formColor}
                    isPlaying={activeBrollId === broll.chapterId}
                    onPlay={() => setActiveBrollId(broll.chapterId)}
                    onStop={() => setActiveBrollId(null)}
                  />

                  <div className="mt-3 flex items-center gap-1.5 text-xs font-extrabold" style={{ color: formColor }}>
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Tingkatan {broll.form} · Bab {broll.chapterNumber}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {broll.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {broll.learningTakeaway}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span style={{ color: 'var(--ink-muted)' }}>{broll.license}</span>
                  <Link
                    to={`/bab/${broll.chapterId}`}
                    className="inline-flex min-h-[36px] items-center gap-1 font-bold hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Belajar Bab</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
