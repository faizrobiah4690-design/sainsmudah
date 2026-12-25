import { Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
import { SainsBotAvatar } from './SainsBotAvatar';

const LazySainsBotDrawer = lazyWithRetry(() =>
  import('./SainsBotDrawer').then((m) => ({ default: m.SainsBotDrawer })),
);

export function SainsBotLauncher() {
  const { isBotOpen, openBot } = useApp();
  const [hasOpened, setHasOpened] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isBotOpen) {
      setHasOpened(true);
    }
  }, [isBotOpen]);

  const isPlayingGame =
    location.pathname.startsWith('/permainan/') &&
    new URLSearchParams(location.search).has('level');

  return (
    <>
      {!isPlayingGame && (
        <button
          type="button"
          onClick={() => openBot()}
          aria-label="Buka Pembantu SainsBot"
          className="no-print fixed right-3 bottom-[4.75rem] z-30 flex min-h-[44px] items-center gap-2 rounded-full border py-1.5 pr-3 pl-1.5 text-xs font-extrabold transition-transform hover:-translate-y-0.5 lg:right-6 lg:bottom-6 lg:pr-4"
          style={{
            backgroundColor: 'var(--accent-bot-deep)',
            borderColor: 'var(--border-strong)',
            color: 'var(--footer-ink)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <SainsBotAvatar size={30} />
          <span className="hidden sm:inline">Tanya SainsBot</span>
          <span className="sm:hidden">SainsBot</span>
        </button>
      )}

      {(hasOpened || isBotOpen) && (
        <Suspense fallback={null}>
          <LazySainsBotDrawer hideLauncher />
        </Suspense>
      )}
    </>
  );
}
