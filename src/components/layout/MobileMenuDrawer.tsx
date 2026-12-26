import {
  BookOpen,
  Bot,
  ChevronRight,
  ClipboardCheck,
  Coins,
  Compass,
  Flame,
  FlaskConical,
  Gamepad2,
  Languages,
  Moon,
  Search,
  ShieldCheck,
  Store,
  Sun,
  Target,
  Trophy,
  Type,
  Video,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { allChapters } from '../../data';
import { GAMES_COUNT } from '../../games/data/gamesSummary';
import type { FontScale, FormLevel } from '../../types/science';
import { LAB_METADATA } from '../labs/labMetadata';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

const FORM_OPTIONS: Array<{ value: FormLevel | 'all'; label: string }> = [
  { value: 1, label: 'T1' },
  { value: 2, label: 'T2' },
  { value: 3, label: 'T3' },
  { value: 'all', label: 'Semua' },
];

const FONT_CYCLE: Record<FontScale, { next: FontScale; label: string }> = {
  normal: { next: 'large', label: 'A' },
  large: { next: 'xlarge', label: 'A+' },
  xlarge: { next: 'normal', label: 'A++' },
};

interface DrawerLinkProps {
  to: string;
  label: string;
  subtitle?: string;
  icon: typeof BookOpen;
  onClose: () => void;
}

function DrawerLink({ to, label, subtitle, icon: Icon, onClose }: DrawerLinkProps) {
  return (
    <Link
      to={to}
      onClick={onClose}
      className="flex min-h-[44px] w-full min-w-0 items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors"
      style={{ color: 'var(--ink-primary)' }}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{
          backgroundColor: 'var(--bg-mint)',
          color: 'var(--accent-primary)',
        }}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">{label}</span>
        {subtitle && (
          <span
            className="block truncate text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            {subtitle}
          </span>
        )}
      </span>
      <ChevronRight
        className="h-4 w-4 shrink-0"
        style={{ color: 'var(--ink-muted)' }}
        aria-hidden="true"
      />
    </Link>
  );
}

export function MobileMenuDrawer({
  isOpen,
  onClose,
  onOpenSearch,
}: MobileMenuDrawerProps) {
  const {
    prefs,
    progress,
    openBot,
    setSelectedForm,
    toggleDlpMode,
    setFontSize,
    toggleTheme,
  } = useApp();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fontMeta = FONT_CYCLE[prefs.fontSize] ?? FONT_CYCLE.normal;
  const chapterCount = allChapters.length;
  const labCount = Object.keys(LAB_METADATA).length;
  const gameCount = GAMES_COUNT;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px] lg:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu penuh SainsMudah"
        className="flex h-full w-full max-w-[360px] min-w-0 flex-col border-l"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-md)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div
          className="flex items-center justify-between gap-2 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span
            className="text-base font-extrabold"
            style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}
          >
            Menu SainsMudah
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu penuh"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          <Link
            to="/kemajuan"
            onClick={onClose}
            className="block rounded-2xl border p-3.5 transition-colors"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">{progress.studentName}</p>
                <p className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  Kad Laporan &amp; Profil
                </p>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--ink-muted)' }}
                aria-hidden="true"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="flex min-w-0 items-center gap-1.5 text-xs font-bold">
                <Coins
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-gold)' }}
                  aria-hidden="true"
                />
                <span className="truncate tabular-nums">{progress.coins}</span>
              </div>
              <div className="flex min-w-0 items-center gap-1.5 text-xs font-bold">
                <Flame
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--theme-f3)' }}
                  aria-hidden="true"
                />
                <span className="truncate tabular-nums">{progress.streakDays}h</span>
              </div>
              <div className="flex min-w-0 items-center gap-1.5 text-xs font-bold">
                <Trophy
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span className="truncate tabular-nums">{progress.xp} XP</span>
              </div>
            </div>
          </Link>

          <section className="mt-4 px-1" aria-labelledby="drawer-form-heading">
            <h2
              id="drawer-form-heading"
              className="mb-2 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Pilih Tingkatan
            </h2>
            <div className="grid grid-cols-4 gap-1.5">
              {FORM_OPTIONS.map((option) => {
                const isSelected = prefs.selectedForm === option.value;
                return (
                  <button
                    key={String(option.value)}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedForm(option.value)}
                    className="min-h-[44px] rounded-xl border px-2 text-xs font-extrabold transition-colors"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--accent-primary)'
                        : 'var(--bg-surface)',
                      borderColor: isSelected
                        ? 'var(--accent-primary)'
                        : 'var(--border-subtle)',
                      color: isSelected
                        ? 'var(--ink-on-accent)'
                        : 'var(--ink-secondary)',
                    }}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mt-5" aria-labelledby="drawer-start-heading">
            <h2
              id="drawer-start-heading"
              className="mb-1 px-3 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Mula Di Sini
            </h2>
            <div className="flex flex-col gap-0.5">
              <DrawerLink
                to="/kedai"
                label="Kedai & Pangkat"
                subtitle="Pelindung Streak, Token & Avatar"
                icon={Store}
                onClose={onClose}
              />
              <DrawerLink
                to="/info#mula"
                label="Panduan Mula Pantas"
                subtitle="Langkah mula dalam 2 minit"
                icon={Compass}
                onClose={onClose}
              />
              <DrawerLink
                to="/diagnostik"
                label="Ujian Diagnostik"
                subtitle="Kesan bab yang perlu ulang kaji"
                icon={Target}
                onClose={onClose}
              />
            </div>
          </section>

          <section className="mt-4" aria-labelledby="drawer-learn-heading">
            <h2
              id="drawer-learn-heading"
              className="mb-1 px-3 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Belajar &amp; Visual
            </h2>
            <div className="flex flex-col gap-0.5">
              <DrawerLink
                to="/kurikulum"
                label={`Kurikulum ${chapterCount} Bab`}
                subtitle="Nota mikro bergambar T1 - T3"
                icon={BookOpen}
                onClose={onClose}
              />
              <DrawerLink
                to="/video"
                label="Video Dwi-Bahasa (BM+EN)"
                subtitle="Video penerangan mengikut bab"
                icon={Video}
                onClose={onClose}
              />
              <DrawerLink
                to="/makmal"
                label={`${labCount} Makmal Maya`}
                subtitle="Simulasi eksperimen interaktif"
                icon={FlaskConical}
                onClose={onClose}
              />
            </div>
          </section>

          <section className="mt-4" aria-labelledby="drawer-practice-heading">
            <h2
              id="drawer-practice-heading"
              className="mb-1 px-3 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Latihan &amp; Permainan
            </h2>
            <div className="flex flex-col gap-0.5">
              <DrawerLink
                to="/permainan"
                label={`Arked ${gameCount} Permainan`}
                subtitle="Ulang kaji sambil bermain"
                icon={Gamepad2}
                onClose={onClose}
              />
              <DrawerLink
                to="/cabaran"
                label="Cabaran Kuiz Kilat"
                subtitle="Kuiz 60 saat & lawan SainsBot"
                icon={Zap}
                onClose={onClose}
              />
              <DrawerLink
                to="/uasa"
                label="Simulator UASA"
                subtitle="Latihan Bahagian A, B & C"
                icon={ClipboardCheck}
                onClose={onClose}
              />
              <DrawerLink
                to="/alatan"
                label="Alatan (Formula, KPS, Kad)"
                subtitle="Kira formula, PM/PB/PD & kad imbas"
                icon={Wrench}
                onClose={onClose}
              />
            </div>
          </section>

          <section className="mt-4" aria-labelledby="drawer-help-heading">
            <h2
              id="drawer-help-heading"
              className="mb-1 px-3 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Bantuan
            </h2>
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => {
                  openBot();
                  onClose();
                }}
                className="flex min-h-[44px] w-full min-w-0 items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-bot-soft)',
                    color: 'var(--accent-bot)',
                  }}
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">Tanya SainsBot</span>
                  <span
                    className="block truncate text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Pembantu ulang kaji pantas
                  </span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--ink-muted)' }}
                  aria-hidden="true"
                />
              </button>

              <DrawerLink
                to="/info#panduan"
                label="Panduan Ibu Bapa & Privasi"
                subtitle="Storan tempatan & sokongan anak"
                icon={ShieldCheck}
                onClose={onClose}
              />

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="flex min-h-[44px] w-full min-w-0 items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">Cari Pantas</span>
                  <span
                    className="block truncate text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Cari bab, makmal atau permainan
                  </span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--ink-muted)' }}
                  aria-hidden="true"
                />
              </button>
            </div>
          </section>

          <section
            className="mt-5 border-t pt-4"
            style={{ borderColor: 'var(--border-subtle)' }}
            aria-labelledby="drawer-prefs-heading"
          >
            <h2
              id="drawer-prefs-heading"
              className="mb-2 px-1 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: 'var(--ink-muted)' }}
            >
              Tetapan Paparan
            </h2>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={toggleDlpMode}
                aria-pressed={prefs.dlpMode}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors"
                style={{
                  backgroundColor: prefs.dlpMode
                    ? 'var(--accent-primary-soft)'
                    : 'var(--bg-surface)',
                  borderColor: prefs.dlpMode
                    ? 'var(--accent-primary)'
                    : 'var(--border-subtle)',
                  color: prefs.dlpMode
                    ? 'var(--accent-primary)'
                    : 'var(--ink-primary)',
                }}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">Istilah Inggeris (DLP)</span>
                </span>
                <span className="shrink-0 text-xs font-extrabold">
                  {prefs.dlpMode ? 'Aktif' : 'Tutup'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFontSize(fontMeta.next)}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors"
                style={{
                  backgroundColor:
                    prefs.fontSize !== 'normal'
                      ? 'var(--accent-primary-soft)'
                      : 'var(--bg-surface)',
                  borderColor:
                    prefs.fontSize !== 'normal'
                      ? 'var(--accent-primary)'
                      : 'var(--border-subtle)',
                  color:
                    prefs.fontSize !== 'normal'
                      ? 'var(--accent-primary)'
                      : 'var(--ink-primary)',
                }}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Type className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">Saiz Teks (A / A+ / A++)</span>
                </span>
                <span className="shrink-0 text-xs font-extrabold">{fontMeta.label}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  {prefs.theme === 'dark' ? (
                    <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="truncate">Mod Gelap / Cerah</span>
                </span>
                <span
                  className="shrink-0 text-xs font-extrabold"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {prefs.theme === 'dark' ? 'Gelap' : 'Cerah'}
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
