import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const HASH_RETRY_DELAYS_MS = [80, 220, 450];

/**
 * Mengurus skrol halaman ke bahagian atas apabila bertukar laluan,
 * atau ke elemen sasaran apabila URL mempunyai hash.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timers: number[] = [];
    let rafId: number | null = null;
    let cancelled = false;

    const clearPending = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
      timers.length = 0;
    };

    if (hash) {
      const rawId = hash.slice(1);
      let targetId = rawId;
      try {
        targetId = decodeURIComponent(rawId);
      } catch {
        targetId = rawId;
      }

      const tryScrollToHash = (): boolean => {
        if (cancelled || !targetId) return false;
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (tryScrollToHash()) return;

        for (const delay of HASH_RETRY_DELAYS_MS) {
          const timer = window.setTimeout(() => {
            if (tryScrollToHash()) {
              clearPending();
            }
          }, delay);
          timers.push(timer);
        }
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    return () => {
      cancelled = true;
      clearPending();
    };
  }, [pathname, hash]);

  return null;
}
