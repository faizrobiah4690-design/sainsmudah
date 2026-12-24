import {
  Component,
  lazy,
  Suspense,
  useMemo,
  useState,
  type ComponentType,
  type ErrorInfo,
  type LazyExoticComponent,
  type ReactNode,
} from 'react';
import { AlertTriangle, Cpu, RefreshCw, RotateCcw } from 'lucide-react';
import { importWithRetry, isChunkLoadError } from '../lib/lazyWithRetry';
import type { GameEngineProps, GameId } from './types';

const GAME_IMPORTERS: Record<GameId, () => Promise<{ default: ComponentType<GameEngineProps> }>> = {
  'super-mario-sains': () =>
    import('./engines/SuperMarioSainsGame').then((m) => ({
      default: m.default ?? m.SuperMarioSainsGame,
    })),
  'celestial-blaster': () =>
    import('./engines/CelestialBlasterGame').then((m) => ({
      default: m.default ?? m.CelestialBlasterGame,
    })),
  'imun-kubu': () =>
    import('./engines/ImunKubuGame').then((m) => ({
      default: m.default ?? m.ImunKubuGame,
    })),
  'prisma-lazer': () =>
    import('./engines/PrismaLazerGame').then((m) => ({
      default: m.default ?? m.PrismaLazerGame,
    })),
  'alkimia-reaksi': () =>
    import('./engines/AlkimiaReaksiGame').then((m) => ({
      default: m.default ?? m.AlkimiaReaksiGame,
    })),
  'cyber-tuas': () =>
    import('./engines/CyberTuasGame').then((m) => ({
      default: m.default ?? m.CyberTuasGame,
    })),
  'orbit-slingshot': () =>
    import('./engines/OrbitSlingshotGame').then((m) => ({
      default: m.default ?? m.OrbitSlingshotGame,
    })),
};

const preloadedGames = new Set<GameId>();
const lazyCache = new Map<string, LazyExoticComponent<ComponentType<GameEngineProps>>>();

function getLazyGame(
  gameId: GameId,
  retryNonce: number,
): LazyExoticComponent<ComponentType<GameEngineProps>> {
  const key = `${gameId}:${retryNonce}`;
  const existing = lazyCache.get(key);
  if (existing) return existing;

  const created = lazy(() => importWithRetry(GAME_IMPORTERS[gameId], 2, 260));
  lazyCache.set(key, created);
  return created;
}

export function preloadGame(gameId: GameId): void {
  if (preloadedGames.has(gameId)) return;
  preloadedGames.add(gameId);
  const importer = GAME_IMPORTERS[gameId];
  if (!importer) return;
  void importer().catch(() => {
    // Izinkan percubaan semula apabila pengguna membuka permainan
    preloadedGames.delete(gameId);
  });
}

interface ErrorBoundaryProps {
  resetKey: string;
  onRetry: () => void;
  onExit: () => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  isChunkError: boolean;
}

class GameErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
    isChunkError: false,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const chunkErr = isChunkLoadError(error);
    return {
      hasError: true,
      isChunkError: chunkErr,
      errorMessage: chunkErr
        ? 'Modul permainan gagal dimuat turun kerana sambungan terganggu atau versi aplikasi baru dikemas kini.'
        : error.message || 'Ralat tidak dijangka semasa memuatkan permainan.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('GameRenderer error:', error, info);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, errorMessage: '', isChunkError: false });
    }
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: '', isChunkError: false });
    this.props.onRetry();
  };

  private handleHardReload = (): void => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-2xl border p-8 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--danger)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--danger-soft)',
              color: 'var(--danger)',
            }}
          >
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Permainan gagal dimuatkan
          </h3>
          <p className="mt-1 max-w-md text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {this.state.errorMessage}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cuba Semula</span>
            </button>
            {this.state.isChunkError && (
              <button
                type="button"
                onClick={this.handleHardReload}
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-bot-soft)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-bot-ink)',
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Muat Semula Halaman</span>
              </button>
            )}
            <button
              type="button"
              onClick={this.props.onExit}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <span>Kembali ke Arked</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function GameLoadingCard({ title }: { title: string }) {
  return (
    <div
      className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border p-8 text-center"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--game-panel-border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: 'var(--accent-primary-soft)',
          color: 'var(--accent-primary)',
        }}
      >
        <Cpu className="h-6 w-6 animate-pulse" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
        Memuatkan {title}...
      </h3>
      <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
        Mod Jimat RAM aktif: hanya 1 enjin kanvas dimuatkan pada satu masa.
      </p>
    </div>
  );
}

export function GameRenderer(props: GameEngineProps) {
  const [retryNonce, setRetryNonce] = useState(0);
  const ActiveGame = useMemo(
    () => getLazyGame(props.game.id, retryNonce),
    [props.game.id, retryNonce],
  );
  const resetKey = `${props.game.id}-${props.level.levelNumber}-${props.difficulty}-${retryNonce}`;

  const handleRetry = () => {
    preloadedGames.delete(props.game.id);
    setRetryNonce((n) => n + 1);
  };

  return (
    <GameErrorBoundary resetKey={resetKey} onRetry={handleRetry} onExit={props.onExit}>
      <Suspense fallback={<GameLoadingCard title={props.game.title} />}>
        <ActiveGame key={resetKey} {...props} />
      </Suspense>
    </GameErrorBoundary>
  );
}

export default GameRenderer;
