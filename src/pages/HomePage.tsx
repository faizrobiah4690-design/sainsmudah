import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Coins,
  Compass,
  Film,
  CalendarHeart,
  FlaskConical,
  Gamepad2,
  Lightbulb,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Store,
  Swords,
  Trophy,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LAB_METADATA } from '../components/labs/labMetadata';
import { BrollVideoPlayer } from '../components/learning/BrollVideoPlayer';
import { CikguWelcomeModal } from '../components/learning/CikguWelcomeModal';
import { ParentReportCardModal } from '../components/learning/ParentReportCardModal';
import { RoadToAMap } from '../components/learning/RoadToAMap';
import {
  getToneColors,
  ScientistAvatarIcon,
} from '../components/learning/ScientistAvatarIcon';
import { useApp } from '../context/AppContext';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../data';
import { FEATURED_HOME_BROLL } from '../data/featuredHomeBroll';
import { FAQ_ITEMS } from '../lib/seo';
import { FOUNDATION_SKILLS, weakestFoundationSkill } from '../lib/rescueMission';
import {
  computeRoadToAProgress,
  getRankProgressPercent,
  getScientistRank,
} from '../lib/tuition';
import type { FormLevel } from '../types/science';

const FORM_CHOICES: Array<{ value: FormLevel | 'all'; label: string; ariaLabel: string }> = [
  { value: 1, label: 'T1', ariaLabel: 'Tingkatan 1' },
  { value: 2, label: 'T2', ariaLabel: 'Tingkatan 2' },
  { value: 3, label: 'T3', ariaLabel: 'Tingkatan 3' },
  { value: 'all', label: 'Semua', ariaLabel: 'Semua Tingkatan' },
];

export function HomePage() {
  const { prefs, progress, openBot, setSelectedForm, completeOnboarding } = useApp();
  const [showWelcome, setShowWelcome] = useState(false);
  const [showParentReport, setShowParentReport] = useState(false);
  const [activeBrollId, setActiveBrollId] = useState<string | null>(null);

  const scopedChapters = useMemo(() => {
    if (prefs.selectedForm === 1) return form1Chapters;
    if (prefs.selectedForm === 2) return form2Chapters;
    if (prefs.selectedForm === 3) return form3Chapters;
    return allChapters;
  }, [prefs.selectedForm]);

  const formTitle =
    prefs.selectedForm === 'all'
      ? 'Semua Tingkatan (T1-T3)'
      : `Tingkatan ${prefs.selectedForm}`;

  const roadSummary = useMemo(
    () => computeRoadToAProgress(scopedChapters, progress, prefs),
    [scopedChapters, progress, prefs],
  );

  const rank = getScientistRank(progress.xp);
  const rankPct = getRankProgressPercent(progress.xp);
  const rankTone = getToneColors(rank.badgeTone);

  const labCount = Object.keys(LAB_METADATA).length;

  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const dailyDone = progress.dailyDate === todayIso ? progress.dailyCompletedToday : 0;
  const dailyPct = Math.min(
    100,
    Math.round((dailyDone / Math.max(1, progress.dailyGoalTarget)) * 100),
  );

  const recommended = roadSummary.recommendedChapter ?? scopedChapters[0];
  const recommendedPath = recommended ? `/tuisyen/${recommended.id}` : '/kurikulum';

  const exploreItems = [
    {
      title: `Kurikulum ${allChapters.length} Bab`,
      desc: 'Nota lengkap, infografik & video BM+EN.',
      to: '/kurikulum',
      icon: BookOpen,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: `${labCount} Makmal Maya`,
      desc: 'Simulasi interaktif terus di pelayar.',
      to: '/makmal',
      icon: FlaskConical,
      accent: 'var(--theme-f2)',
      soft: 'var(--theme-f2-soft)',
    },
    {
      title: 'Arked Permainan',
      desc: '7 permainan (77 tahap) buka Perisai Boss.',
      to: '/permainan',
      icon: Gamepad2,
      accent: 'var(--accent-primary)',
      soft: 'var(--accent-primary-soft)',
    },
    {
      title: 'Simulator UASA',
      desc: 'Latihan Bahagian A, B & C mengikut gred.',
      to: '/uasa',
      icon: ClipboardCheck,
      accent: 'var(--theme-f3)',
      soft: 'var(--theme-f3-soft)',
    },
    {
      title: 'Alatan Skor A',
      desc: 'Formula, KPS (PM/PB/PD) & kad imbas.',
      to: '/alatan',
      icon: Calculator,
      accent: 'var(--accent-gold)',
      soft: 'var(--accent-gold-soft)',
    },
    {
      title: 'Cabaran & Diagnostik',
      desc: 'Kuiz kilat 60s & kesan bab lemah.',
      to: '/diagnostik',
      icon: Compass,
      accent: 'var(--theme-f2)',
      soft: 'var(--theme-f2-soft)',
    },
  ];

  return (
    <div className="space-y-10 pb-12">
      <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-8">
        <div
          className="grid gap-6 rounded-3xl border p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: rankTone.bg,
                  borderColor: rankTone.fg,
                  color: rankTone.fg,
                }}
              >
                <ScientistAvatarIcon avatarId={progress.equippedAvatar} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Hai, {progress.studentName}!
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                  <span style={{ color: rankTone.fg }}>{rank.title}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>·</span>
                  <span style={{ color: 'var(--accent-primary)' }}>
                    Langkah kecil seterusnya: Misi 3 Minit
                  </span>
                </div>
              </div>
            </div>

            <h1
              className="text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Sains Jadi Game.{' '}
              <span style={{ color: 'var(--accent-primary)' }}>Asas Dulu</span>, Baru Skor A.
            </h1>

            <p className="tabular-nums max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              Main misi pendek 3 minit, kuasai istilah, KPS, graf, unit dan ayat jawapan.
              Salah tiada masalah: dapat petunjuk dan cuba lagi. Percuma, tanpa daftar akaun.
            </p>

            <div
              id="pilih-tingkatan"
              className="scroll-mt-24 rounded-2xl border p-3"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                  Pilih Tingkatan Peta
                </span>
                <button
                  type="button"
                  onClick={() => setShowWelcome(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold hover:underline"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                  <span>Ubah Pelan ({progress.dailyMinutesGoal}m/hari)</span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {FORM_CHOICES.map((choice) => {
                  const active = prefs.selectedForm === choice.value;
                  return (
                    <button
                      key={String(choice.value)}
                      type="button"
                      aria-pressed={active}
                      aria-label={choice.ariaLabel}
                      onClick={() => setSelectedForm(choice.value)}
                      className="min-h-[40px] rounded-xl border px-2 py-1.5 text-xs font-extrabold transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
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

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link to="/misi-penyelamat" className="pill-cta min-h-[56px] px-7 py-3.5 text-base">
                <span>Main Misi 3 Minit</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <Link
                to="/diagnostik"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Untuk Ibu Bapa: Diagnostik</span>
              </Link>
            </div>
          </div>

          <div
            className="flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-forest)' }}>
                  Misi Harian Anda
                </span>
                <span className="tabular-nums text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                  {dailyDone} / {progress.dailyGoalTarget} aktiviti
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${dailyPct}%`, backgroundColor: 'var(--accent-primary)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-1 text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                    <Coins className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                    <span>Syiling</span>
                  </div>
                  <div className="tabular-nums mt-0.5 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {progress.coins}
                  </div>
                </div>

                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-1 text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                    <CalendarHeart className="h-3.5 w-3.5" style={{ color: 'var(--theme-f3)' }} aria-hidden="true" />
                    <span>Hari Kamu Hadir Belajar</span>
                  </div>
                  <div className="tabular-nums mt-0.5 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {progress.daysPresent ?? 0} hari
                  </div>
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>Tidak pernah reset. Tiada tekanan streak.</div>
                </div>

                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-1 text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                    <Trophy className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    <span>Bintang Penguasaan</span>
                  </div>
                  <div className="tabular-nums mt-0.5 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {progress.masteryStars ?? 0}
                  </div>
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>+ {progress.effortStars ?? 0} bintang usaha membetulkan</div>
                </div>

                <div
                  className="rounded-xl border p-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-1 text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                    <Lightbulb className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
                    <span>Token Petunjuk</span>
                  </div>
                  <div className="tabular-nums mt-0.5 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {progress.hintTokens ?? 0}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span style={{ color: 'var(--ink-secondary)' }}>Kemajuan ke Pangkat Seterusnya</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {rankPct}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${rankPct}%`, backgroundColor: rankTone.fg }}
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/kedai"
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-extrabold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kedai &amp; Pangkat</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openBot('Tips Skor A UASA')}
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors"
                  style={{
                    backgroundColor: 'var(--accent-bot-deep)',
                    color: 'var(--footer-ink)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tanya Cikgu</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="misi-hari-ini">
        <div className="rounded-3xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--accent-primary)' }}>
          <h2 id="misi-hari-ini" className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>Misi Hari Ini</h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Satu laluan sahaja, app pilih untuk kamu: mula dengan Misi Penyelamat 3 Minit
            (fokus {FOUNDATION_SKILLS.find((sk) => sk.id === weakestFoundationSkill(progress.foundationSkills))?.label}),
            kemudian sambung {recommended ? `Bab ${recommended.number}: ${recommended.title}` : 'bab yang disyorkan'}.
            Pilihan bebas lain ada di bawah, tidak perlu pilih semua hari ini.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/misi-harian" className="pill-cta min-h-[52px] px-6 py-3 text-sm">
              <span>1. Main Misi 3 Minit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to={recommendedPath} className="inline-flex min-h-[52px] items-center gap-1.5 rounded-full border px-6 py-3 text-sm font-extrabold" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--accent-primary)' }}>
              2. Sambung Bab Disyorkan
            </Link>
            <button type="button" onClick={() => setShowParentReport(true)} className="inline-flex min-h-[52px] items-center gap-1.5 rounded-full border px-5 py-3 text-sm font-bold" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
              <Share2 className="h-4 w-4" aria-hidden="true" /> Laporan Ibu Bapa
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RoadToAMap
          chapters={scopedChapters}
          chapterProgressMap={progress.chapters}
          summary={roadSummary}
          formTitle={formTitle}
        />
      </div>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
              Teroka Semua Mod SainsMudah
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Akses pantas ke perpustakaan nota, makmal maya, permainan arked, dan latihan peperiksaan.
            </p>
          </div>
          <Link
            to="/cabaran"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Swords className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Arena Kuiz Kilat 60s</span>
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exploreItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-start gap-3.5 rounded-2xl border p-4 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: item.soft, color: item.accent }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl" style={{ color: 'var(--ink-primary)' }}>
              Sains di Dunia Sebenar (B-Roll Percuma)
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Klip fenomena sebenar daripada arkib awam NASA &amp; Wikimedia Commons.
            </p>
          </div>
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
                    to={`/tuisyen/${broll.chapterId}`}
                    className="inline-flex min-h-[36px] items-center gap-1 font-bold hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Masuk Tuisyen</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6" aria-labelledby="faq-sainsmudah">
        <h2 id="faq-sainsmudah" className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>Soalan Lazim SainsMudah</h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>SainsMudah ialah aplikasi Sains KSSM percuma untuk Tingkatan 1, 2 dan 3. Antara muka Bahasa Melayu dengan istilah dan video rujukan Bahasa Inggeris untuk DLP.</p>
        <div className="mt-4 space-y-2">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
              <summary className="cursor-pointer text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CikguWelcomeModal
        isOpen={showWelcome}
        initialName={progress.studentName}
        initialForm={prefs.selectedForm}
        initialPace={progress.dailyMinutesGoal ?? 15}
        onComplete={completeOnboarding}
        onClose={() => setShowWelcome(false)}
      />

      <ParentReportCardModal
        isOpen={showParentReport}
        onClose={() => setShowParentReport(false)}
        progress={progress}
        prefs={prefs}
        scopedChapters={scopedChapters}
      />
    </div>
  );
}
