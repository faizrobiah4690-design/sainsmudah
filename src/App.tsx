import { Component, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { applySeo } from './lib/seo';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Navbar } from './components/layout/Navbar';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { SainsBotLauncher } from './components/learning/SainsBotLauncher';
import { AppProvider } from './context/AppContext';
import { isChunkLoadError, lazyWithRetry } from './lib/lazyWithRetry';
import { HomePage } from './pages/HomePage';

const CurriculumPage = lazyWithRetry(() =>
  import('./pages/CurriculumPage').then((m) => ({ default: m.CurriculumPage })),
);
const ChallengePage = lazyWithRetry(() =>
  import('./pages/ChallengePage').then((m) => ({ default: m.ChallengePage })),
);
const GamesHubPage = lazyWithRetry(() =>
  import('./pages/GamesHubPage').then((m) => ({ default: m.GamesHubPage })),
);
const ChapterPage = lazyWithRetry(() =>
  import('./pages/ChapterPage').then((m) => ({ default: m.ChapterPage })),
);
const TuitionSessionPage = lazyWithRetry(() =>
  import('./pages/TuitionSessionPage').then((m) => ({ default: m.TuitionSessionPage })),
);
const ShopRanksPage = lazyWithRetry(() =>
  import('./pages/ShopRanksPage').then((m) => ({ default: m.ShopRanksPage })),
);
const VideosHubPage = lazyWithRetry(() =>
  import('./pages/VideosHubPage').then((m) => ({ default: m.VideosHubPage })),
);
const LabsHubPage = lazyWithRetry(() =>
  import('./pages/LabsHubPage').then((m) => ({ default: m.LabsHubPage })),
);
const DiagnosticPage = lazyWithRetry(() =>
  import('./pages/DiagnosticPage').then((m) => ({ default: m.DiagnosticPage })),
);
const UasaSimulatorPage = lazyWithRetry(() =>
  import('./pages/UasaSimulatorPage').then((m) => ({ default: m.UasaSimulatorPage })),
);
const ToolsHubPage = lazyWithRetry(() =>
  import('./pages/ToolsHubPage').then((m) => ({ default: m.ToolsHubPage })),
);
const ProgressPage = lazyWithRetry(() =>
  import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })),
);
const RescueMissionPage = lazyWithRetry(() =>
  import('./pages/RescueMissionPage').then((m) => ({ default: m.RescueMissionPage })),
);
const InfoParentsPage = lazyWithRetry(() =>
  import('./pages/InfoParentsPage').then((m) => ({ default: m.InfoParentsPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-4xl flex-col items-center justify-center px-4 py-12 text-center">
      <div
        className="h-9 w-9 animate-spin rounded-full border-3 border-t-transparent"
        style={{ borderColor: 'var(--accent-primary)', borderTopColor: 'transparent' }}
        aria-hidden="true"
      />
      <p className="mt-3 text-sm font-bold" style={{ color: 'var(--ink-secondary)' }}>
        Memuatkan halaman SainsMudah...
      </p>
    </div>
  );
}

interface RouteErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
  message: string;
}

class RouteErrorBoundary extends Component<{ children: ReactNode }, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
    const chunkErr = isChunkLoadError(error);
    return {
      hasError: true,
      isChunkError: chunkErr,
      message: chunkErr
        ? 'Halaman gagal dimuat turun kerana sambungan terganggu atau versi aplikasi baru dikemas kini.'
        : error.message || 'Ralat tidak dijangka semasa membuka halaman.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('RouteErrorBoundary:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-12 text-center">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--danger-soft)', color: 'var(--danger)' }}
          >
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-3 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Halaman gagal dimuatkan
          </h1>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {this.state.message}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, isChunkError: false, message: '' })}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--ink-on-accent)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cuba Semula</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') window.location.reload();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Muat Semula</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => { applySeo(pathname); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <div
        className="flex min-h-screen flex-col"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--ink-primary)',
        }}
      >
        <a
          href="#kandungan-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--ink-on-accent)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          Langkau ke kandungan utama
        </a>
        <SeoManager />
        <ScrollToTop />
        <Navbar />
        <main id="kandungan-utama" className="flex-1">
          <RouteErrorBoundary>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/kurikulum" element={<CurriculumPage />} />
                <Route path="/cabaran" element={<ChallengePage />} />
                <Route path="/permainan" element={<GamesHubPage />} />
                <Route path="/permainan/:gameId" element={<GamesHubPage />} />
                <Route path="/bab/:id" element={<ChapterPage />} />
                <Route path="/tuisyen/:chapterId" element={<TuitionSessionPage />} />
                <Route path="/kedai" element={<ShopRanksPage />} />
                <Route path="/video" element={<VideosHubPage />} />
                <Route path="/makmal" element={<LabsHubPage />} />
                <Route path="/diagnostik" element={<DiagnosticPage />} />
                <Route path="/misi-penyelamat" element={<RescueMissionPage />} />
                <Route path="/misi-harian" element={<RescueMissionPage />} />
                <Route path="/foundation-lab" element={<RescueMissionPage />} />
                <Route path="/uasa" element={<UasaSimulatorPage />} />
                <Route path="/alatan" element={<ToolsHubPage />} />
                <Route path="/kemajuan" element={<ProgressPage />} />
                <Route path="/info" element={<InfoParentsPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </RouteErrorBoundary>
        </main>
        <Footer />
        <MobileBottomNav />
        <SainsBotLauncher />
      </div>
    </AppProvider>
  );
}
