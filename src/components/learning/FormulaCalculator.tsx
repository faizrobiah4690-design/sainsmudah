import { Calculator, Lightbulb, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FORMULA_BANK, type ScienceFormula } from '../../data/formulas';
import type { FormLevel } from '../../types/science';

function buildInitialValues(formula: ScienceFormula): Record<string, number> {
  const values: Record<string, number> = {};
  for (const v of formula.variables) {
    values[v.key] = v.defaultValue;
  }
  return values;
}

function formatComputed(val: number): string {
  if (!Number.isFinite(val)) return '0';
  if (Math.abs(val) >= 1000) return val.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (Number.isInteger(val)) return String(val);
  return val.toFixed(2);
}

export function FormulaCalculator() {
  const { prefs, setSelectedForm } = useApp();
  const [formFilter, setFormFilter] = useState<'all' | FormLevel>(prefs.selectedForm);
  const [selectedId, setSelectedId] = useState<string>(FORMULA_BANK[0]?.id ?? '');

  useEffect(() => {
    setFormFilter(prefs.selectedForm);
  }, [prefs.selectedForm]);

  const visibleFormulas = useMemo(() => {
    if (formFilter === 'all') return FORMULA_BANK;
    return FORMULA_BANK.filter((f) => f.form === formFilter);
  }, [formFilter]);

  const activeFormula = useMemo(() => {
    return (
      visibleFormulas.find((f) => f.id === selectedId) ??
      visibleFormulas[0] ??
      FORMULA_BANK[0]
    );
  }, [visibleFormulas, selectedId]);

  const [valuesMap, setValuesMap] = useState<Record<string, Record<string, number>>>(() => {
    const map: Record<string, Record<string, number>> = {};
    for (const f of FORMULA_BANK) {
      map[f.id] = buildInitialValues(f);
    }
    return map;
  });

  if (!activeFormula) return null;

  const currentValues = valuesMap[activeFormula.id] ?? buildInitialValues(activeFormula);
  const result = activeFormula.compute(currentValues);

  const handleValueChange = (key: string, num: number) => {
    setValuesMap((prev) => ({
      ...prev,
      [activeFormula.id]: {
        ...(prev[activeFormula.id] ?? buildInitialValues(activeFormula)),
        [key]: Number.isFinite(num) ? num : 0,
      },
    }));
  };

  const handleResetFormula = () => {
    setValuesMap((prev) => ({
      ...prev,
      [activeFormula.id]: buildInitialValues(activeFormula),
    }));
  };

  const substitutionText = activeFormula.variables
    .map((v) => `${v.symbol}=${currentValues[v.key] ?? v.defaultValue}${v.unit}`)
    .join(', ');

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
          {visibleFormulas.map((formula) => {
            const active = formula.id === activeFormula.id;
            return (
              <button
                key={formula.id}
                type="button"
                onClick={() => setSelectedId(formula.id)}
                className="w-full rounded-xl border p-3 text-left transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {formula.chapterRef}
                  </span>
                  <span className="tabular-nums text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {formula.equation}
                  </span>
                </div>
                <div className="mt-1 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {formula.title}
                </div>
                {prefs.dlpMode && (
                  <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {formula.titleEn}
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
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>{activeFormula.chapterRef}</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {activeFormula.title}
              {prefs.dlpMode && (
                <span className="ml-2 text-base font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  ({activeFormula.titleEn})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetFormula}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Set Semula Nilai</span>
          </button>
        </div>

        <div
          className="mt-4 rounded-xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--accent-primary-soft)',
            borderColor: 'var(--accent-primary)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Rumus Sains
              </div>
              <div className="tabular-nums mt-1 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {activeFormula.equation}
              </div>
              <div className="tabular-nums mt-1 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                Penggantian: {substitutionText}
              </div>
            </div>

            <div
              className="rounded-xl border px-4 py-3 text-right"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                {activeFormula.resultName} ({activeFormula.resultSymbol})
              </div>
              <div className="tabular-nums text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--accent-primary)' }}>
                {formatComputed(result)}{' '}
                <span className="text-sm font-bold" style={{ color: 'var(--ink-secondary)' }}>
                  {activeFormula.resultUnit}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {activeFormula.variables.map((variable) => {
            const val = currentValues[variable.key] ?? variable.defaultValue;
            return (
              <div
                key={variable.key}
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={`calc-${activeFormula.id}-${variable.key}`}
                    className="text-sm font-bold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {variable.name} ({variable.symbol})
                    {prefs.dlpMode && (
                      <span className="ml-1.5 text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>
                        / {variable.nameEn}
                      </span>
                    )}
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min={variable.min}
                      max={variable.max}
                      step={variable.step}
                      value={val}
                      onChange={(e) => handleValueChange(variable.key, Number(e.target.value))}
                      aria-label={`Nilai angka ${variable.name}`}
                      className="tabular-nums w-24 rounded-lg border px-2.5 py-1 text-right text-sm font-bold"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                    <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                      {variable.unit}
                    </span>
                  </div>
                </div>
                <input
                  id={`calc-${activeFormula.id}-${variable.key}`}
                  type="range"
                  min={variable.min}
                  max={variable.max}
                  step={variable.step}
                  value={Math.min(variable.max, Math.max(variable.min, val))}
                  onChange={(e) => handleValueChange(variable.key, Number(e.target.value))}
                  className="mt-3 w-full accent-blue-600"
                />
                <div className="tabular-nums mt-1 flex justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
                  <span>
                    {variable.min} {variable.unit}
                  </span>
                  <span>
                    {variable.max} {variable.unit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div
            className="rounded-xl border p-4 text-sm"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
              Contoh Pengiraan UASA
            </div>
            <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {activeFormula.workedExample}
            </p>
          </div>

          <div
            className="rounded-xl border p-4 text-sm"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
            }}
          >
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-gold)' }}>
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>Tip Skor A Pemeriksa</span>
            </div>
            <p className="mt-1.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
              {activeFormula.examTip}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
