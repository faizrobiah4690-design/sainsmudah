import { Atom, Coins, Flame, Languages, Moon, Sun, Trophy } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { FontScale } from '../../types/science';

const NAV_LINKS = [
  { to: '/', label: 'Utama', end: true },
  { to: '/kurikulum', label: 'Kurikulum', end: false },
  { to: '/video', label: 'Video', end: false },
  { to: '/permainan', label: 'Permainan', end: false },
  { to: '/cabaran', label: 'Cabaran', end: false },
  { to: '/makmal', label: 'Makmal', end: false },
  { to: '/uasa', label: 'UASA', end: false },
  { to: '/alatan', label: 'Alatan', end: false },
  { to: '/info', label: 'Panduan', end: false },
];

const FONT_CYCLE: Record<FontScale, { next: FontScale; label: string; aria: string }> = {
  normal: { next: 'large', label: 'A', aria: 'Saiz teks normal. Klik untuk besarkan teks.' },
  large: { next: 'xlarge', label: 'A+', aria: 'Saiz teks besar. Klik untuk teks lebih besar.' },
  xlarge: { next: 'normal', label: 'A++', aria: 'Saiz teks sangat besar. Klik untuk kembali ke normal.' },
};

export function Navbar() {
  const { prefs, progress, toggleDlpMode, toggleTheme, setFontSize } = useApp();
  const fontMeta = FONT_CYCLE[prefs.fontSize] ?? FONT_CYCLE.normal;

  return (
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
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-bold transition-colors xl:px-2.5 xl:text-[13px]"
              style={({ isActive }) => ({
                backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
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
              <Coins className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
              <span className="tabular-nums">{progress.coins}</span>
            </span>
            <span className="flex items-center gap-1">
              <Flame className="h-3.5 w-3.5" style={{ color: 'var(--theme-f3)' }} aria-hidden="true" />
              <span className="tabular-nums">{progress.streakDays}h</span>
            </span>
            <span className="hidden items-center gap-1 2xl:flex">
              <Trophy className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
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
              backgroundColor: prefs.dlpMode ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
              borderColor: prefs.dlpMode ? 'var(--accent-primary)' : 'var(--border-subtle)',
              color: prefs.dlpMode ? 'var(--accent-primary)' : 'var(--ink-secondary)',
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
              backgroundColor: prefs.fontSize !== 'normal' ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
              borderColor: prefs.fontSize !== 'normal' ? 'var(--accent-primary)' : 'var(--border-subtle)',
              color: prefs.fontSize !== 'normal' ? 'var(--accent-primary)' : 'var(--ink-primary)',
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
  );
}
