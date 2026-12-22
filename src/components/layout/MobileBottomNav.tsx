import { BookOpen, ClipboardCheck, FlaskConical, Gamepad2, Home } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MOBILE_ITEMS = [
  { to: '/', label: 'Utama', icon: Home, end: true },
  { to: '/kurikulum', label: 'Bab', icon: BookOpen, end: false },
  { to: '/permainan', label: 'Permainan', icon: Gamepad2, end: false },
  { to: '/makmal', label: 'Makmal', icon: FlaskConical, end: false },
  { to: '/uasa', label: 'UASA', icon: ClipboardCheck, end: false },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Navigasi mudah alih"
      className="fixed right-0 bottom-0 left-0 z-40 border-t lg:hidden"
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
              className="flex flex-col items-center justify-center gap-1 py-2 text-xs font-bold transition-colors"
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
      </div>
    </nav>
  );
}
