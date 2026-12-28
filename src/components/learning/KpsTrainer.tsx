import { CheckCircle2, FlaskConical, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { balancedCorrectPositions, createSessionSeed, shuffleStringOptions } from '../../lib/answerShuffle';
import { playGameFeel } from '../../lib/gameFeel';
import { KPS_SCENARIOS } from '../../data/formulas';
import type { FormLevel } from '../../types/science';

export function KpsTrainer() {
  const { prefs, setSelectedForm } = useApp();
  const [formFilter, setFormFilter] = useState<'all' | FormLevel>(prefs.selectedForm);
  const [selectedId, setSelectedId] = useState<string>(KPS_SCENARIOS[0]?.id ?? '');

  useEffect(() => {
    setFormFilter(prefs.selectedForm);
  }, [prefs.selectedForm]);
  const [pmPick, setPmPick] = useState<string>('');
  const [pbPick, setPbPick] = useState<string>('');
  const [pdPick, setPdPick] = useState<string>('');
  const [checked, setChecked] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(() => createSessionSeed('kps'));

  const visibleScenarios = useMemo(() => {
    if (formFilter === 'all') return KPS_SCENARIOS;
    return KPS_SCENARIOS.filter((s) => s.form === formFilter);
  }, [formFilter]);

  const activeScenario = useMemo(() => {
    return (
      visibleScenarios.find((s) => s.id === selectedId) ??
      visibleScenarios[0] ??
      KPS_SCENARIOS[0]
    );
  }, [visibleScenarios, selectedId]);

  const kpsPositions = useMemo(
    () =>
      activeScenario
        ? balancedCorrectPositions(
            [activeScenario.pmOptions.length, activeScenario.pbOptions.length, activeScenario.pdOptions.length],
            `${sessionSeed}:${activeScenario.id}`,
          )
        : [],
    [activeScenario, sessionSeed],
  );
  const shuffledPm = useMemo(
    () =>
      activeScenario
        ? shuffleStringOptions(activeScenario.pmOptions, activeScenario.pm, `${sessionSeed}:${activeScenario.id}-pm`, kpsPositions[0])
        : [],
    [activeScenario, kpsPositions, sessionSeed],
  );
  const shuffledPb = useMemo(
    () =>
      activeScenario
        ? shuffleStringOptions(activeScenario.pbOptions, activeScenario.pb, `${sessionSeed}:${activeScenario.id}-pb`, kpsPositions[1])
        : [],
    [activeScenario, kpsPositions, sessionSeed],
  );
  const shuffledPd = useMemo(
    () =>
      activeScenario
        ? shuffleStringOptions(activeScenario.pdOptions, activeScenario.pd, `${sessionSeed}:${activeScenario.id}-pd`, kpsPositions[2])
        : [],
    [activeScenario, kpsPositions, sessionSeed],
  );

  if (!activeScenario) return null;

  const handleSelectScenario = (id: string) => {
    setSessionSeed(createSessionSeed('kps'));
    setSelectedId(id);
    setPmPick('');
    setPbPick('');
    setPdPick('');
    setChecked(false);
  };

  const handleReset = () => {
    setSessionSeed(createSessionSeed('kps'));
    setPmPick('');
    setPbPick('');
    setPdPick('');
    setChecked(false);
  };

  const pmOk = pmPick === activeScenario.pm;
  const pbOk = pbPick === activeScenario.pb;
  const pdOk = pdPick === activeScenario.pd;
  const allReady = Boolean(pmPick && pbPick && pdPick);

  const renderVariableSelector = (
    title: string,
    subtitle: string,
    options: string[],
    selected: string,
    correctVal: string,
    onSelect: (val: string) => void,
  ) => {
    return (
      <div
        className="rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          {title}
        </div>
        <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
          {subtitle}
        </p>

        <div className="mt-3 space-y-2">
          {options.map((opt) => {
            const isPicked = selected === opt;
            const isCorrectOpt = opt === correctVal;

            let bg = isPicked ? 'var(--accent-primary-soft)' : 'var(--bg-surface)';
            let border = isPicked ? 'var(--accent-primary)' : 'var(--border-subtle)';
            if (checked) {
              if (isCorrectOpt) {
                bg = 'var(--success-soft)';
                border = 'var(--success)';
              } else if (isPicked && !isCorrectOpt) {
                bg = 'var(--danger-soft)';
                border = 'var(--danger)';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={checked}
                onClick={() => onSelect(opt)}
                className={`sains-touch-option flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${checked && isCorrectOpt ? 'sains-option-pop' : ''}`}
                style={{
                  backgroundColor: bg,
                  borderColor: border,
                  color: 'var(--ink-primary)',
                }}
              >
                <span>{opt}</span>
                {checked && isCorrectOpt && (
                  <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                )}
                {checked && isPicked && !isCorrectOpt && (
                  <XCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      <aside
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap gap-1.5">
          {(['all', 1, 2, 3] as const).map((lvl) => {
            const active = formFilter === lvl;
            return (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => {
                  setFormFilter(lvl);
                  setSelectedForm(lvl);
                }}
                className="rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {lvl === 'all' ? 'Semua' : `T${lvl}`}
              </button>
            );
          })}
        </div>

        <div className="mt-3 space-y-1.5">
          {visibleScenarios.map((item) => {
            const active = item.id === activeScenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className="w-full rounded-xl border p-3 text-left transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <span className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                  Tingkatan {item.form}
                </span>
                <div className="mt-0.5 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {item.title}
                </div>
                {prefs.dlpMode && (
                  <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {item.titleEn}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      <section
        className="min-w-0 rounded-2xl border p-4 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>Latihan KPS Bahagian B &amp; C (Tingkatan {activeScenario.form})</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {activeScenario.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cuba Semula</span>
          </button>
        </div>

        <div
          className="mt-4 rounded-xl border p-4"
          style={{
            backgroundColor: 'var(--bg-muted)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            Situasi Eksperimen
          </div>
          <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            {activeScenario.scenario}
          </p>
          <p className="mt-2 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            <strong style={{ color: 'var(--ink-primary)' }}>Tujuan: </strong>
            {activeScenario.aim}
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {renderVariableSelector(
            'Pemboleh Ubah Dimanipulasi (PM)',
            'Apa yang sengaja diubah sebelum eksperimen?',
            shuffledPm,
            pmPick,
            activeScenario.pm,
            setPmPick,
          )}
          {renderVariableSelector(
            'Pemboleh Ubah Bergerak Balas (PB)',
            'Apa yang diukur atau diperhatikan sebagai hasil?',
            shuffledPb,
            pbPick,
            activeScenario.pb,
            setPbPick,
          )}
          {renderVariableSelector(
            'Pemboleh Ubah Dimalarkan (PD)',
            'Apa yang ditetapkan sama supaya adil?',
            shuffledPd,
            pdPick,
            activeScenario.pd,
            setPdPick,
          )}
        </div>

        {!checked ? (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              disabled={!allReady}
              onClick={() => { playGameFeel(pmOk && pbOk && pdOk ? 'complete' : 'retry'); setChecked(true); }}
              className="rounded-xl px-5 py-2.5 text-sm font-bold transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              Semak Ketiga-tiga Pemboleh Ubah
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div
              className="rounded-xl border p-4 text-sm font-bold"
              style={{
                backgroundColor: pmOk && pbOk && pdOk ? 'var(--success-soft)' : 'var(--accent-gold-soft)',
                borderColor: pmOk && pbOk && pdOk ? 'var(--success)' : 'var(--accent-gold)',
                color: 'var(--ink-primary)',
              }}
            >
              Skor KPS anda: {[pmOk, pbOk, pdOk].filter(Boolean).length} / 3 pemboleh ubah tepat.
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div
                className="rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                  Contoh Ayat Hipotesis (Skor Penuh)
                </div>
                <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {activeScenario.hypothesis}
                </p>
              </div>

              <div
                className="rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--theme-f1)' }}>
                  Contoh Ayat Inferens (Sebab Saintifik)
                </div>
                <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {activeScenario.inference}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
