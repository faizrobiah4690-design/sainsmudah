import { ArrowRight, CheckCircle2, FlaskConical, Maximize2, Minimize2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LAB_METADATA, LabRenderer } from '../components/labs/LabRegistry';
import { useApp } from '../context/AppContext';
import { allChapters } from '../data';
import { concreteFormOrFallback } from '../lib/adaptiveLearning';
import type { FormLevel, LabId } from '../types/science';

const LAB_LIST = Object.values(LAB_METADATA);

export function LabsHubPage() {
  const { prefs, progress, markLabCompleted, setSelectedForm } = useApp();
  const [searchParams] = useSearchParams();
  const initialLabParam = searchParams.get('lab') as LabId | null;
  const hasValidLabParam = Boolean(initialLabParam && initialLabParam in LAB_METADATA);
  const [formFilter, setFormFilter] = useState<'all' | FormLevel>(
    hasValidLabParam && initialLabParam
      ? LAB_METADATA[initialLabParam].form
      : concreteFormOrFallback(prefs.selectedForm),
  );
  const [selectedLabId, setSelectedLabId] = useState<LabId>(
    hasValidLabParam && initialLabParam
      ? initialLabParam
      : (LAB_LIST.find((l) => l.form === concreteFormOrFallback(prefs.selectedForm))?.id ??
        LAB_LIST[0]?.id ??
        'density-lab'),
  );
  const [focusMode, setFocusMode] = useState(false);
  const labPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (initialLabParam && initialLabParam in LAB_METADATA) {
      setSelectedLabId(initialLabParam);
      setFormFilter(LAB_METADATA[initialLabParam].form);
    }
  }, [initialLabParam]);

  useEffect(() => {
    if (!hasValidLabParam) {
      setFormFilter(concreteFormOrFallback(prefs.selectedForm));
    }
  }, [hasValidLabParam, prefs.selectedForm]);

  const handleSelectLab = (labId: LabId) => {
    setSelectedLabId(labId);
    if (window.innerWidth < 1024 && labPanelRef.current) {
      labPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const visibleLabs = useMemo(() => {
    if (formFilter === 'all') return LAB_LIST;
    return LAB_LIST.filter((lab) => lab.form === formFilter);
  }, [formFilter]);

  useEffect(() => {
    if (visibleLabs.length === 0) return;
    if (!visibleLabs.some((lab) => lab.id === selectedLabId)) {
      setSelectedLabId(visibleLabs[0].id);
    }
  }, [visibleLabs, selectedLabId]);

  const activeLab =
    visibleLabs.find((lab) => lab.id === selectedLabId) ??
    visibleLabs[0] ??
    LAB_METADATA[selectedLabId] ??
    LAB_LIST[0];

  const parentChapter = useMemo(() => {
    if (!activeLab) return undefined;
    return allChapters.find((c) => c.labId === activeLab.id);
  }, [activeLab]);

  const isCompleted = parentChapter
    ? Boolean(progress.chapters[parentChapter.id]?.labCompleted)
    : false;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            Makmal Maya Sains ({LAB_LIST.length} Simulasi)
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Jalankan eksperimen interaktif Tingkatan 1, 2 dan 3 terus dari pelayar tanpa alatan fizikal.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 1, 2, 3] as const).map((lvl) => {
            const active = formFilter === lvl;
            return (
              <button
                key={String(lvl)}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFormFilter(lvl);
                  setSelectedForm(lvl);
                  if (lvl !== 'all') {
                    const firstInForm = LAB_LIST.find((lab) => lab.form === lvl);
                    if (firstInForm && LAB_METADATA[selectedLabId]?.form !== lvl) {
                      setSelectedLabId(firstInForm.id);
                    }
                  }
                }}
                className="min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors sm:text-sm"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {lvl === 'all' ? `Semua (${LAB_LIST.length})` : `Tingkatan ${lvl}`}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`grid gap-6 ${focusMode ? 'grid-cols-1' : 'lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]'}`}
      >
        {!focusMode && (
          <aside className="space-y-2">
            {visibleLabs.map((lab) => {
              const active = lab.id === activeLab?.id;
              const chapter = allChapters.find((c) => c.labId === lab.id);
              const done = chapter ? Boolean(progress.chapters[chapter.id]?.labCompleted) : false;

              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => handleSelectLab(lab.id)}
                  className="w-full rounded-2xl border p-3.5 text-left transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                      Tingkatan {lab.form}
                    </span>
                    {done && (
                      <span
                        className="flex items-center gap-1 text-xs font-bold"
                        style={{ color: 'var(--success)' }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Selesai
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {lab.title}
                  </div>
                  {prefs.dlpMode && (
                    <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {lab.titleEn}
                    </div>
                  )}
                  <p className="mt-1 line-clamp-2 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {lab.description}
                  </p>
                </button>
              );
            })}
          </aside>
        )}

        {activeLab && (
          <section
            ref={labPanelRef}
            className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:self-start"
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  <span>Tingkatan {activeLab.form}</span>
                  {isCompleted && (
                    <span
                      className="rounded-md px-2 py-0.5 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--success-soft)',
                        color: 'var(--success)',
                      }}
                    >
                      Selesai
                    </span>
                  )}
                </div>
                <h2 className="mt-0.5 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
                  {activeLab.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {parentChapter && (
                  <Link
                    to={`/bab/${parentChapter.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span>Buka Bab {parentChapter.number}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => setFocusMode((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {focusMode ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tunjuk Senarai</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fokus Penuh</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <LabRenderer
              labId={activeLab.id}
              dlpMode={prefs.dlpMode}
              onComplete={() => {
                if (parentChapter) {
                  markLabCompleted(parentChapter.id);
                }
              }}
            />
          </section>
        )}
      </div>
    </div>
  );
}
