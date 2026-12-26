import {
  Atom,
  BarChart3,
  BookOpen,
  ChevronDown,
  Coins,
  Compass,
  Flame,
  FlaskConical,
  Gamepad2,
  Languages,
  Moon,
  Search,
  Sun,
  Target,
  Trophy,
  Video,
  Wrench,
  Zap,
} from 'lucide-react';
import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
import type { FontScale } from '../../types/science';

const LazyQuickSearchModal = lazyWithRetry(() =>
  import('./QuickSearchModal').then((m) => ({ default: m.QuickSearchModal })),
);

const PRIMARY_NAV_LINKS = [
  { to: '/', label: 'Laluan A', end: true },
  { to: '/kedai', label: 'Kedai & Pangkat', end: false },
  { to: '/uasa', label: 'UASA', end: false },
];

const MORE_MENU_ITEMS = [
  {
    to: '/kurikulum',
    label: 'Kurikulum 32 Bab',
    subtitle: 'Nota lengkap, infografik & kuiz',
    icon: BookOpen,
  },
  {
    to: '/makmal',
    label: 'Makmal Maya',
    subtitle: 'Simulasi eksperimen interaktif',
    icon: FlaskConical,
  },
  {
    to: '/permainan',
    label: 'Arked Permainan',
    subtitle: '7 permainan (77 tahap) Sains KSSM',
    icon: Gamepad2,
  },
  {
    to: '/video',
    label: 'Video Dwi-Bahasa',
    subtitle: 'Video BM & EN mengikut bab',
    icon: Video,
  },
  {
    to: '/diagnostik',
    label: 'Ujian Diagnostik',
    subtitle: 'Kesan bab lemah tanpa had masa',
    icon: Target,
  },
  {
    to: '/cabaran',
    label: 'Cabaran Kuiz Kilat',
    subtitle: 'Kuiz 60 saat & lawan SainsBot',
    icon: Zap,
  },
  {
    to: '/alatan',
    label: 'Alatan Skor A',
    subtitle: 'Formula, KPS (PM/PB/PD) & Kad Imbas',
    icon: Wrench,
  },
  {
    to: '/kemajuan',
    label: 'Kad Laporan & Profil',
    subtitle: 'Lencana, PBD & sandaran JSON',
    icon: BarChart3,
  },
  {
    to: '/info',
    label: 'Panduan Ibu Bapa & Mula',
    subtitle: 'Langkah mula, FAQ & privasi tempatan',
    icon: Compass,
  },
];

const MORE_ROUTE_PREFIXES = [
  '/kurikulum',
  '/makmal',
  '/permainan',
  '/video',
  '/diagnostik',
  '/cabaran',
  '/alatan',
  '/kemajuan',
  '/info',
];

const FONT_CYCLE: Record<FontScale, { next: FontScale; label: string; aria: string }> = {
  normal: { next: 'large', label: 'A', aria: 'Saiz teks normal. Klik untuk besarkan teks.' },
  large: { next: 'xlarge', label: 'A+', aria: 'Saiz teks besar. Klik untuk teks lebih besar.' },
  xlarge: { next: 'normal', label: 'A++', aria: 'Saiz teks sangat besar. Klik untuk kembali ke normal.' },
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function Navbar() {
  const { prefs, progress, toggleDlpMode, toggleTheme, setFontSize } = useApp();
  const location = useLocation();
  const fontMeta = FONT_CYCLE[prefs.fontSize] ?? FONT_CYCLE.normal;

  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const isMoreRouteActive = MORE_ROUTE_PREFIXES.some(
    (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`),
  );

  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    if (!moreOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [moreOpen]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const isCmdK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      const isSlash =
        event.key === '/' &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isEditableTarget(event.target);

      if (isCmdK || isSlash) {
        event.preventDefault();
        const existingDialog = document.querySelector(
          '[aria-label="Carian pantas SainsMudah"]',
        );
        if (!existingDialog) {
          setMoreOpen(false);
          setSearchOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  return (
    <>
      <div className="no-print sticky top-0 z-40 px-2.5 pt-2.5 pb-1.5 sm:px-6">
        <header
          className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 rounded-full border px-2.5 sm:px-3.5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <Link
            to="/"
            className="flex shrink-0 items-center gap-1.5 rounded-full py-1 pr-1 font-bold tracking-tight transition-opacity hover:opacity-90 sm:gap-2"
            style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full sm:h-8 sm:w-8"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <Atom className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
            </span>
            <span className="text-[15px] font-extrabold sm:text-lg">SainsMudah</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden min-w-0 items-center gap-0.5 lg:flex">
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-bold transition-colors xl:px-3"
                style={({ isActive }) => ({
                  backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                  color: isActive ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                })}
              >
                {item.label}
              </NavLink>
            ))}

            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-bold transition-colors xl:px-3"
                style={{
                  backgroundColor:
                    moreOpen || isMoreRouteActive
                      ? 'var(--accent-primary-soft)'
                      : 'transparent',
                  color:
                    moreOpen || isMoreRouteActive
                      ? 'var(--accent-primary)'
                      : 'var(--ink-secondary)',
                }}
              >
                <span>Teroka</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  aria-label="Menu tambahan SainsMudah"
                  className="absolute right-0 mt-2 w-72 rounded-2xl border p-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  {MORE_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        onClick={() => setMoreOpen(false)}
                        className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition-colors hover:opacity-90"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <span
                          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--bg-mint)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold leading-tight">
                            {item.label}
                          </span>
                          <span
                            className="mt-0.5 block text-xs leading-snug"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {item.subtitle}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Buka carian pantas (Ctrl+K)"
              title="Carian pantas (Ctrl+K atau /)"
              className="flex min-h-[36px] min-w-[36px] items-center justify-center gap-1.5 rounded-full border px-2 py-1 text-xs font-bold transition-colors xl:px-2.5"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Cari</span>
              <kbd
                className="hidden rounded border px-1.5 py-0.5 font-sans text-[10px] font-bold 2xl:inline"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-muted)',
                }}
              >
                Ctrl K
              </kbd>
            </button>

            <Link
              to="/kemajuan"
              aria-label="Kad Laporan, Lencana dan Sandaran Data"
              title="Kad Laporan, Syiling & Lencana"
              className="hidden min-h-[36px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors sm:flex lg:hidden xl:flex"
              style={{
                backgroundColor: 'var(--bg-mint)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <span className="flex items-center gap-1">
                <Coins
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-gold)' }}
                  aria-hidden="true"
                />
                <span className="tabular-nums">{progress.coins}</span>
              </span>
              <span className="flex items-center gap-1">
                <Flame
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--theme-f3)' }}
                  aria-hidden="true"
                />
                <span className="tabular-nums">{progress.streakDays}h</span>
              </span>
              <span className="hidden items-center gap-1 2xl:flex">
                <Trophy
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span className="tabular-nums">{progress.xp} XP</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleDlpMode}
              aria-pressed={prefs.dlpMode}
              aria-label={
                prefs.dlpMode
                  ? 'Istilah DLP aktif (BM+EN). Antara muka kekal Bahasa Melayu.'
                  : 'Paparkan istilah Inggeris (DLP). Antara muka kekal Bahasa Melayu.'
              }
              title="Antara muka kekal Bahasa Melayu. Butang ini menambah atau menyembunyikan istilah rujukan Bahasa Inggeris (DLP)."
              className="flex min-h-[36px] items-center gap-1 whitespace-nowrap rounded-full border px-2 py-1 text-xs font-bold transition-colors xl:px-2.5"
              style={{
                backgroundColor: prefs.dlpMode
                  ? 'var(--accent-primary-soft)'
                  : 'var(--bg-surface)',
                borderColor: prefs.dlpMode
                  ? 'var(--accent-primary)'
                  : 'var(--border-subtle)',
                color: prefs.dlpMode
                  ? 'var(--accent-primary)'
                  : 'var(--ink-secondary)',
              }}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="xl:hidden">{prefs.dlpMode ? 'DLP' : 'EN'}</span>
              <span className="hidden xl:inline">{prefs.dlpMode ? 'DLP: BM+EN' : 'Istilah EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setFontSize(fontMeta.next)}
              aria-label={fontMeta.aria}
              title="Tukar saiz teks bacaan (A / A+ / A++)"
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border px-1.5 text-xs font-extrabold transition-colors sm:px-2"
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
              {fontMeta.label}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={prefs.theme === 'dark' ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
              title={prefs.theme === 'dark' ? 'Mod Cerah' : 'Mod Gelap'}
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              {prefs.theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <LazyQuickSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
