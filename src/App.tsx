import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Navbar } from './components/layout/Navbar';
import { SainsBotDrawer } from './components/learning/SainsBotDrawer';
import { AppProvider } from './context/AppContext';
import { ChallengePage } from './pages/ChallengePage';
import { ChapterPage } from './pages/ChapterPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { GamesHubPage } from './pages/GamesHubPage';
import { HomePage } from './pages/HomePage';
import { InfoParentsPage } from './pages/InfoParentsPage';
import { LabsHubPage } from './pages/LabsHubPage';
import { ProgressPage } from './pages/ProgressPage';
import { ToolsHubPage } from './pages/ToolsHubPage';
import { UasaSimulatorPage } from './pages/UasaSimulatorPage';
import { VideosHubPage } from './pages/VideosHubPage';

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
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/kurikulum" element={<CurriculumPage />} />
            <Route path="/cabaran" element={<ChallengePage />} />
            <Route path="/permainan" element={<GamesHubPage />} />
            <Route path="/permainan/:gameId" element={<GamesHubPage />} />
            <Route path="/bab/:id" element={<ChapterPage />} />
            <Route path="/video" element={<VideosHubPage />} />
            <Route path="/makmal" element={<LabsHubPage />} />
            <Route path="/diagnostik" element={<DiagnosticPage />} />
            <Route path="/uasa" element={<UasaSimulatorPage />} />
            <Route path="/alatan" element={<ToolsHubPage />} />
            <Route path="/kemajuan" element={<ProgressPage />} />
            <Route path="/info" element={<InfoParentsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <MobileBottomNav />
        <SainsBotDrawer />
      </div>
    </AppProvider>
  );
}
