import { BookOpen, ClipboardCheck, Gamepad2, Home, LayoutGrid } from 'lucide-react';
import { Suspense, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { lazyWithRetry } from '../../lib/lazyWithRetry';

const LazyMobileMenuDrawer = lazyWithRetry(() =>
  import('./MobileMenuDrawer').then((m) => ({ default: m.MobileMenuDrawer })),
);
const LazyQuickSearchModal = lazyWithRetry(() =>
  import('./QuickSearchModal').then((m) => ({ default: m.QuickSearchModal })),
);

const MOBILE_ITEMS = [
  { to: '/', label: 'Utama', icon: Home, end: true },
  { to: '/kurikulum', label: 'Bab', icon: BookOpen, end: false },
  { to: '/permainan', label: 'Permainan', icon: Gamepad2, end: false },
  { to: '/uasa', label: 'UASA', icon: ClipboardCheck, end: false },
];

export function MobileBottomNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Navigasi mudah alih"
        className="no-print fixed right-0 bottom-0 left-0 z-40 border-t lg:hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div className="grid grid-cols-5">
          {MOBILE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-bold transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent-primary)' : 'var(--ink-muted)',
                })}
              >
                {({ isActive }) => (
                  <>
                    <span
                      className="flex h-7 w-11 items-center justify-center rounded-full transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-label="Buka menu penuh SainsMudah"
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-bold transition-colors"
            style={{
              color: menuOpen ? 'var(--accent-primary)' : 'var(--ink-muted)',
            }}
          >
            <span
              className="flex h-7 w-11 items-center justify-center rounded-full transition-colors"
              style={{
                backgroundColor: menuOpen ? 'var(--accent-primary-soft)' : 'transparent',
              }}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <Suspense fallback={null}>
          <LazyMobileMenuDrawer
            isOpen={menuOpen}
            onClose={() => setMenuOpen(false)}
            onOpenSearch={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          />
        </Suspense>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <LazyQuickSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
