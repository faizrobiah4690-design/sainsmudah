import { Atom, Coins, Flame, Languages, Moon, Sun, Trophy } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const NAV_LINKS = [
  { to: '/', label: 'Utama', end: true },
  { to: '/kurikulum', label: 'Kurikulum', end: false },
  { to: '/permainan', label: 'Permainan', end: false },
  { to: '/cabaran', label: 'Cabaran', end: false },
  { to: '/makmal', label: 'Makmal', end: false },
  { to: '/uasa', label: 'UASA', end: false },
  { to: '/alatan', label: 'Alatan', end: false },
];

export function Navbar() {
  const { prefs, progress, toggleDlpMode, toggleTheme } = useApp();

  return (
    <div className="sticky top-0 z-40 px-3 pt-2.5 pb-1.5 sm:px-6">
      <header
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full border px-3 sm:px-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-full py-1 pr-1 font-bold tracking-tight transition-opacity hover:opacity-90"
          style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
            }}
          >
            <Atom className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-base font-extrabold sm:text-lg">SainsMudah</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors"
              style={({ isActive }) => ({
                backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            to="/kemajuan"
            aria-label="Kad Laporan, Lencana dan Sandaran Data"
            title="Kad Laporan, Syiling & Lencana"
            className="flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors"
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
            <span className="hidden items-center gap-1 sm:flex">
              <Flame className="h-3.5 w-3.5" style={{ color: 'var(--theme-f3)' }} aria-hidden="true" />
              <span className="tabular-nums">{progress.streakDays}h</span>
            </span>
            <span className="hidden items-center gap-1 md:flex">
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
                ? 'Mod DLP aktif: Bahasa Melayu dan Inggeris'
                : 'Aktifkan mod dwibahasa DLP BM dan EN'
            }
            title="Tukar paparan dwibahasa DLP (BM / EN)"
            className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors"
            style={{
              backgroundColor: prefs.dlpMode ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
              borderColor: prefs.dlpMode ? 'var(--accent-primary)' : 'var(--border-subtle)',
              color: prefs.dlpMode ? 'var(--accent-primary)' : 'var(--ink-secondary)',
            }}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{prefs.dlpMode ? 'BM + EN' : 'BM / EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={prefs.theme === 'dark' ? 'Tukar ke mod cerah' : 'Tukar ke mod gelap'}
            title={prefs.theme === 'dark' ? 'Mod Cerah' : 'Mod Gelap'}
            className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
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
