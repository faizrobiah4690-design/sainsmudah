import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Calculator,
  ChevronDown,
  FlaskConical,
  HelpCircle,
  Sparkles,
  Table2,
} from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { ChapterDeepNotes } from '../../types/science';
import { ReadAloudButton } from './ReadAloudButton';

type NoteTabId = 'sections' | 'table' | 'experiment' | 'example' | 'faq';

interface DeepNotesPanelProps {
  notes: ChapterDeepNotes;
  chapterTitle: string;
  dlpMode: boolean;
}

const NOTE_TABS: Array<{ id: NoteTabId; label: string; icon: typeof BookOpenCheck }> = [
  { id: 'sections', label: 'Nota Mendalam', icon: BookOpenCheck },
  { id: 'table', label: 'Jadual Perbandingan', icon: Table2 },
  { id: 'experiment', label: 'Eksperimen Wajib', icon: FlaskConical },
  { id: 'example', label: 'Contoh Jawapan', icon: Calculator },
  { id: 'faq', label: 'Soalan Lazim', icon: HelpCircle },
];

export function DeepNotesPanel({ notes, chapterTitle, dlpMode }: DeepNotesPanelProps) {
  const { openBot } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<NoteTabId>('sections');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  return (
    <section
      className="space-y-4 rounded-3xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
            Nota Lengkap Tanpa Buku Rujukan
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Penjelasan daripada asas, jadual perbandingan, eksperimen KSSM, serta contoh jawapan penuh markah.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openBot(chapterTitle)}
          className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-colors"
          style={{
            backgroundColor: 'var(--accent-bot-soft)',
            borderColor: 'var(--accent-bot)',
            color: 'var(--accent-bot)',
          }}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Tanya SainsBot Tentang Bab Ini</span>
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Bahagian nota lengkap"
        className="flex flex-wrap gap-1.5 rounded-2xl border p-1.5"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {NOTE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(tab.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold"
              style={{
                backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
              }}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeSubTab === 'sections' && (
        <div className="space-y-4">
          {notes.detailedSections.map((sec, idx) => (
            <article
              key={`${sec.title}-${idx}`}
              className="space-y-3 rounded-2xl border p-4 sm:p-5"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                    Topik {idx + 1}
                  </div>
                  <h3 className="mt-0.5 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {sec.title}
                  </h3>
                  {dlpMode && (
                    <p className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                      {sec.titleEn}
                    </p>
                  )}
                </div>
                <ReadAloudButton
                  text={`${sec.title}. ${sec.explanation}. ${sec.keyPoints.join('. ')}. Contoh harian: ${sec.realLifeExample}`}
                  label="Dengar Nota"
                  compact
                />
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {sec.explanation}
              </p>

              <ul className="space-y-2 text-sm">
                {sec.keyPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2.5" style={{ color: 'var(--ink-primary)' }}>
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>

              <div
                className="rounded-xl border-l-4 p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-mint)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--ink-primary)',
                }}
              >
                <strong style={{ color: 'var(--accent-forest)' }}>Contoh Kehidupan Harian: </strong>
                {sec.realLifeExample}
              </div>
            </article>
          ))}
        </div>
      )}

      {activeSubTab === 'table' && (
        <div className="space-y-3">
          <h3 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            {notes.comparisonTable.title}
          </h3>
          <div
            className="overflow-x-auto rounded-2xl border"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
              <thead
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <tr>
                  {notes.comparisonTable.headers.map((header, hIdx) => (
                    <th key={hIdx} className="px-3.5 py-3 font-extrabold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {notes.comparisonTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-t"
                    style={{
                      backgroundColor: rIdx % 2 === 0 ? 'var(--bg-canvas)' : 'var(--bg-mint)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top leading-relaxed ${cIdx === 0 ? 'font-bold' : ''}`}
                        style={{ color: cIdx === 0 ? 'var(--ink-primary)' : 'var(--ink-secondary)' }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'experiment' && (
        <div
          className="space-y-4 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div>
            <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
              Panduan Eksperimen KSSM (Bahagian B &amp; C)
            </div>
            <h3 className="mt-1 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {notes.keyExperiment.title}
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className="rounded-xl border p-3 text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <strong style={{ color: 'var(--ink-primary)' }}>Tujuan: </strong>
              <span style={{ color: 'var(--ink-secondary)' }}>{notes.keyExperiment.aim}</span>
            </div>
            <div
              className="rounded-xl border p-3 text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <strong style={{ color: 'var(--ink-primary)' }}>Bahan &amp; Radas: </strong>
              <span style={{ color: 'var(--ink-secondary)' }}>{notes.keyExperiment.materials}</span>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border p-3 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span className="rounded-full px-3 py-1" style={{ backgroundColor: 'var(--theme-f1-soft)', color: 'var(--theme-f1)' }}>
              UBAH (PM)
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
            <span className="rounded-full px-3 py-1" style={{ backgroundColor: 'var(--theme-f2-soft)', color: 'var(--theme-f2)' }}>
              UKUR (PB)
            </span>
            <span className="px-1 font-bold" style={{ color: 'var(--ink-muted)' }}>|</span>
            <span className="rounded-full px-3 py-1" style={{ backgroundColor: 'var(--theme-f3-soft)', color: 'var(--theme-f3)' }}>
              KEKAL SAMA (PD)
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div
              className="rounded-xl border p-3 text-xs"
              style={{ backgroundColor: 'var(--theme-f1-soft)', borderColor: 'var(--theme-f1)' }}
            >
              <div className="font-extrabold" style={{ color: 'var(--theme-f1)' }}>
                Dimanipulasi (PM)
              </div>
              <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {notes.keyExperiment.pm}
              </p>
            </div>
            <div
              className="rounded-xl border p-3 text-xs"
              style={{ backgroundColor: 'var(--theme-f2-soft)', borderColor: 'var(--theme-f2)' }}
            >
              <div className="font-extrabold" style={{ color: 'var(--theme-f2)' }}>
                Bergerak Balas (PB)
              </div>
              <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {notes.keyExperiment.pb}
              </p>
            </div>
            <div
              className="rounded-xl border p-3 text-xs"
              style={{ backgroundColor: 'var(--theme-f3-soft)', borderColor: 'var(--theme-f3)' }}
            >
              <div className="font-extrabold" style={{ color: 'var(--theme-f3)' }}>
                Dimalarkan (PD)
              </div>
              <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                {notes.keyExperiment.pd}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className="rounded-xl border p-3 text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)' }}
            >
              <strong style={{ color: 'var(--accent-forest)' }}>Pemerhatian: </strong>
              <span style={{ color: 'var(--ink-primary)' }}>{notes.keyExperiment.observation}</span>
            </div>
            <div
              className="rounded-xl border p-3 text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success)' }}
            >
              <strong style={{ color: 'var(--success)' }}>Kesimpulan: </strong>
              <span style={{ color: 'var(--ink-primary)' }}>{notes.keyExperiment.conclusion}</span>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'example' && (
        <div
          className="space-y-4 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{notes.workedExample.title}</span>
            </div>
            <ReadAloudButton
              text={`${notes.workedExample.title}. Soalan: ${notes.workedExample.question}. Langkah penyelesaian: ${notes.workedExample.steps.join('. ')}. Jawapan akhir: ${notes.workedExample.finalAnswer}.`}
              label="Dengar Penyelesaian"
              compact
            />
          </div>

          <div
            className="rounded-xl border p-3.5 text-sm font-bold leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            Soalan: {notes.workedExample.question}
          </div>

          <div className="space-y-2">
            {notes.workedExample.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className="flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span
                  className="tabular-nums flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold"
                  style={{
                    backgroundColor: 'var(--accent-primary-soft)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {sIdx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div
            className="rounded-xl border p-3.5 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--success-soft)',
              borderColor: 'var(--success)',
              color: 'var(--success)',
            }}
          >
            Jawapan Akhir: {notes.workedExample.finalAnswer}
          </div>

          <div
            className="rounded-xl border p-3 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            <strong>Nota Pemeriksa UASA: </strong>
            {notes.workedExample.examinerNote}
          </div>
        </div>
      )}

      {activeSubTab === 'faq' && (
        <div className="space-y-2.5">
          {notes.quickFaq.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: isOpen ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-extrabold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    className="border-t px-4 py-3 text-xs leading-relaxed sm:text-sm"
                    style={{
                      backgroundColor: 'var(--bg-mint)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
