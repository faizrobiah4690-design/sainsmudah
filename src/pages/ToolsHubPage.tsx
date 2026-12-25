import { Calculator, FlaskConical, Layers } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { FlashcardDeck } from '../components/learning/FlashcardDeck';
import { FormulaCalculator } from '../components/learning/FormulaCalculator';
import { KpsTrainer } from '../components/learning/KpsTrainer';

type ToolTab = 'formula' | 'kps' | 'kad';

function parseTab(raw: string | null): ToolTab {
  if (raw === 'kps') return 'kps';
  if (raw === 'kad' || raw === 'flashcard') return 'kad';
  return 'formula';
}

export function ToolsHubPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = parseTab(searchParams.get('tab'));

  const setTab = (tab: ToolTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  const tabs: Array<{ id: ToolTab; label: string; icon: typeof Calculator }> = [
    { id: 'formula', label: 'Kalkulator Formula', icon: Calculator },
    { id: 'kps', label: 'Jurulatih KPS (PM/PB/PD)', icon: FlaskConical },
    { id: 'kad', label: 'Kad Imbas Mnemonik', icon: Layers },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
          Alatan &amp; Pecutan Skor A
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Kuasai pengiraan formula sains, kemahiran pemboleh ubah eksperimen KPS, dan istilah penting dengan kad imbas.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Alatan pembelajaran"
        className="grid gap-2 rounded-2xl border p-1.5 sm:grid-cols-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(tab.id)}
              className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-colors sm:text-sm"
              style={{
                backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
              }}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'formula' && <FormulaCalculator />}
      {activeTab === 'kps' && <KpsTrainer />}
      {activeTab === 'kad' && <FlashcardDeck />}
    </div>
  );
}
