import {
  CheckCircle2,
  FlaskConical,
  Layers,
  PenLine,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { LabRenderer } from '../labs/LabRegistry';
import type { Chapter, ChapterDeepNotes } from '../../types/science';

type SlotId = 'lab' | 'classify' | 'cloze' | 'myths';

interface InteractiveSlotsStudioProps {
  chapter: Chapter;
  deepNotes?: ChapterDeepNotes;
  labDone: boolean;
  dlpMode: boolean;
  onComplete: () => void;
}

export function InteractiveSlotsStudio({
  chapter,
  deepNotes,
  labDone,
  dlpMode,
  onComplete,
}: InteractiveSlotsStudioProps) {
  const availableSlots = useMemo(() => {
    const slots: Array<{ id: SlotId; label: string; icon: typeof FlaskConical }> = [];
    if (chapter.labId) {
      slots.push({ id: 'lab', label: 'Makmal Maya', icon: FlaskConical });
    }
    if (deepNotes) {
      slots.push({ id: 'classify', label: 'Susun & Kelaskan', icon: Layers });
      slots.push({ id: 'cloze', label: 'Bina Ayat UASA', icon: PenLine });
      slots.push({ id: 'myths', label: 'Mitos atau Fakta', icon: ShieldAlert });
    }
    return slots;
  }, [chapter.labId, deepNotes]);

  const [activeSlot, setActiveSlot] = useState<SlotId>(chapter.labId ? 'lab' : 'classify');

  useEffect(() => {
    setActiveSlot(chapter.labId ? 'lab' : 'classify');
  }, [chapter.id, chapter.labId]);

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{
          backgroundColor: labDone ? 'var(--success-soft)' : 'var(--bg-surface)',
          borderColor: labDone ? 'var(--success)' : 'var(--border-subtle)',
        }}
      >
        <div className="text-xs font-bold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
          {labDone
            ? 'Aktiviti interaktif bab ini telah diselesaikan (+30 XP & +15 Syiling).'
            : 'Cuba simulasi dan permainan interaktif di bawah untuk meraih +30 XP dan mengukuhkan kefahaman.'}
        </div>
        {!labDone && (
          <button
            type="button"
            onClick={onComplete}
            className="pill-cta px-4 py-2 text-xs"
          >
            Tandakan Slot Selesai (+30 XP)
          </button>
        )}
      </div>

      {availableSlots.length > 0 && (
        <div
          role="tablist"
          aria-label="Slot aktiviti interaktif"
          className="flex flex-wrap gap-2 rounded-2xl border p-2"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {availableSlots.map((slot) => {
            const Icon = slot.icon;
            const active = activeSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSlot(slot.id)}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                }}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{slot.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {activeSlot === 'lab' && chapter.labId && (
        <LabRenderer labId={chapter.labId} dlpMode={dlpMode} onComplete={onComplete} />
      )}

      {activeSlot === 'classify' && deepNotes && (
        <ClassifyBucketGame data={deepNotes.classify} onComplete={onComplete} />
      )}

      {activeSlot === 'cloze' && deepNotes && (
        <ClozeSentenceBuilder data={deepNotes.cloze} onComplete={onComplete} />
      )}

      {activeSlot === 'myths' && deepNotes && (
        <MythBusterCards myths={deepNotes.myths} chapter={chapter} onComplete={onComplete} />
      )}
    </div>
  );
}

function ClassifyBucketGame({
  data,
  onComplete,
}: {
  data: ChapterDeepNotes['classify'];
  onComplete: () => void;
}) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelectedItemId(null);
    setPlacements({});
    setChecked(false);
  }, [data]);

  const placedCount = Object.keys(placements).length;
  const correctCount = data.items.filter((item) => placements[item.id] === item.bucketId).length;

  const handleAssignBucket = (bucketId: string) => {
    if (!selectedItemId || checked) return;
    setPlacements((prev) => ({ ...prev, [selectedItemId]: bucketId }));
    setSelectedItemId(null);
  };

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === data.items.length) {
      onComplete();
    }
  };

  const handleReset = () => {
    setSelectedItemId(null);
    setPlacements({});
    setChecked(false);
  };

  return (
    <section
      className="space-y-4 rounded-3xl border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Slot Interaktif: Susun &amp; Kelaskan Konsep
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {data.instruction} (Klik item dahulu, kemudian klik kotak kategori yang sesuai.)
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Set Semula</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.items
          .filter((item) => !placements[item.id])
          .map((item) => {
            const isSelected = selectedItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItemId(isSelected ? null : item.id)}
                className="rounded-full border px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-mint)',
                  borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-strong)',
                  color: isSelected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                }}
              >
                {item.text}
              </button>
            );
          })}
        {placedCount === data.items.length && !checked && (
          <span className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
            Semua item telah diletakkan! Klik &quot;Semak Pengelasan&quot; di bawah.
          </span>
        )}
      </div>

      <div className={`grid gap-3 ${data.buckets.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {data.buckets.map((bucket) => {
          const itemsInBucket = data.items.filter((item) => placements[item.id] === bucket.id);
          return (
            <div
              key={bucket.id}
              onClick={() => handleAssignBucket(bucket.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleAssignBucket(bucket.id);
                }
              }}
              className="min-h-[130px] cursor-pointer rounded-2xl border-2 border-dashed p-3.5 transition-colors"
              style={{
                backgroundColor: selectedItemId ? 'var(--bg-mint)' : 'var(--bg-canvas)',
                borderColor: selectedItemId ? 'var(--accent-primary)' : 'var(--border-strong)',
              }}
            >
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                {bucket.label}
              </div>
              <div className="mt-2.5 space-y-2">
                {itemsInBucket.length === 0 ? (
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {selectedItemId ? 'Klik di sini untuk letak item dipilih' : 'Belum ada item'}
                  </p>
                ) : (
                  itemsInBucket.map((item) => {
                    const ok = item.bucketId === bucket.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border p-2 text-xs"
                        style={{
                          backgroundColor: checked
                            ? ok
                              ? 'var(--success-soft)'
                              : 'var(--danger-soft)'
                            : 'var(--bg-surface)',
                          borderColor: checked
                            ? ok
                              ? 'var(--success)'
                              : 'var(--danger)'
                            : 'var(--border-subtle)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 font-bold" style={{ color: 'var(--ink-primary)' }}>
                          <span>{item.text}</span>
                          {!checked && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPlacements((prev) => {
                                  const next = { ...prev };
                                  delete next[item.id];
                                  return next;
                                });
                              }}
                              className="text-[11px] underline"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              Alih
                            </button>
                          )}
                          {checked &&
                            (ok ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0" style={{ color: 'var(--danger)' }} aria-hidden="true" />
                            ))}
                        </div>
                        {checked && (
                          <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {item.reason}
                          </p>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={placedCount === 0 || checked}
          onClick={handleCheck}
          className="pill-cta px-5 py-2.5 text-xs disabled:opacity-50"
        >
          Semak Pengelasan
        </button>

        {checked && (
          <div className="tabular-nums text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            Skor Pengelasan: {correctCount} / {data.items.length} tepat
          </div>
        )}
      </div>
    </section>
  );
}

function ClozeSentenceBuilder({
  data,
  onComplete,
}: {
  data: ChapterDeepNotes['cloze'];
  onComplete: () => void;
}) {
  const [filled, setFilled] = useState<Array<string | null>>(() =>
    Array.from({ length: data.blanks.length }, () => null),
  );
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setFilled(Array.from({ length: data.blanks.length }, () => null));
    setChecked(false);
  }, [data]);

  const usedWords = new Set(filled.filter((w): w is string => Boolean(w)));
  const allFilled = filled.every(Boolean);
  const correctCount = data.blanks.filter((b, idx) => filled[idx] === b.answer).length;

  const handlePickWord = (word: string) => {
    if (checked) return;
    const nextEmptyIdx = filled.findIndex((item) => item === null);
    if (nextEmptyIdx === -1) return;
    setFilled((prev) => prev.map((val, i) => (i === nextEmptyIdx ? word : val)));
  };

  const handleClearSlot = (idx: number) => {
    if (checked) return;
    setFilled((prev) => prev.map((val, i) => (i === idx ? null : val)));
  };

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === data.blanks.length) {
      onComplete();
    }
  };

  const handleReset = () => {
    setFilled(Array.from({ length: data.blanks.length }, () => null));
    setChecked(false);
  };

  return (
    <section
      className="space-y-4 rounded-3xl border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Slot Interaktif: {data.title}
          </h3>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Klik kata kunci dari bank perkataan untuk melengkapkan ayat jawapan penuh markah UASA.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Set Semula</span>
        </button>
      </div>

      <div
        className="rounded-2xl border p-4 text-sm leading-loose sm:text-base"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--ink-primary)',
        }}
      >
        {data.sentenceParts.map((part, i) => {
          const blank = data.blanks[i];
          const val = filled[i];
          const ok = blank && val === blank.answer;
          return (
            <span key={i}>
              <span>{part}</span>
              {blank && (
                <button
                  type="button"
                  onClick={() => handleClearSlot(i)}
                  className="mx-1 inline-flex min-w-[90px] items-center justify-center rounded-full border-2 px-3 py-0.5 text-xs font-extrabold transition-colors"
                  style={{
                    backgroundColor: checked
                      ? ok
                        ? 'var(--success-soft)'
                        : 'var(--danger-soft)'
                      : val
                        ? 'var(--bg-surface)'
                        : 'var(--bg-canvas)',
                    borderColor: checked
                      ? ok
                        ? 'var(--success)'
                        : 'var(--danger)'
                      : val
                        ? 'var(--accent-primary)'
                        : 'var(--border-strong)',
                    color: checked
                      ? ok
                        ? 'var(--success)'
                        : 'var(--danger)'
                      : 'var(--accent-primary)',
                  }}
                >
                  {val ?? `[Tempat ${i + 1}]`}
                </button>
              )}
            </span>
          );
        })}
      </div>

      <div>
        <div className="mb-2 text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
          Bank Kata Kunci:
        </div>
        <div className="flex flex-wrap gap-2">
          {data.wordBank.map((word) => {
            const isUsed = usedWords.has(word);
            return (
              <button
                key={word}
                type="button"
                disabled={isUsed || checked}
                onClick={() => handlePickWord(word)}
                className="rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={!allFilled || checked}
          onClick={handleCheck}
          className="pill-cta px-5 py-2.5 text-xs disabled:opacity-50"
        >
          Semak Ayat UASA
        </button>

        {checked && (
          <div className="tabular-nums text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            Skor: {correctCount} / {data.blanks.length} tempat betul
          </div>
        )}
      </div>

      {checked && (
        <div
          className="rounded-2xl border p-3.5 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <strong style={{ color: 'var(--ink-primary)' }}>Jawapan Lengkap &amp; Penjelasan: </strong>
          {data.explanation}
        </div>
      )}
    </section>
  );
}

function MythBusterCards({
  myths,
  chapter,
  onComplete,
}: {
  myths: ChapterDeepNotes['myths'];
  chapter: Chapter;
  onComplete: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [revealedTerms, setRevealedTerms] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setAnswers({});
    setRevealedTerms({});
  }, [chapter.id]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = myths.filter((m) => answers[m.id] === m.isTrue).length;
  const terms = chapter.lessons.flatMap((l) => l.keyTerms).slice(0, 6);

  const handlePick = (mythId: string, choice: boolean) => {
    if (answers[mythId] !== undefined) return;
    const next = { ...answers, [mythId]: choice };
    setAnswers(next);
    if (Object.keys(next).length === myths.length) {
      onComplete();
    }
  };

  return (
    <div className="space-y-5">
      <section
        className="space-y-4 rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Slot Interaktif: Mitos atau Fakta Sains?
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Uji sama ada pernyataan berikut Fakta Sains atau Mitos yang sering memerangkap pelajar.
            </p>
          </div>
          <span className="tabular-nums text-xs font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            Skor: {correctCount} / {myths.length} ({answeredCount} dijawab)
          </span>
        </div>

        <div className="space-y-3">
          {myths.map((m) => {
            const userChoice = answers[m.id];
            const isAnswered = userChoice !== undefined;
            const isCorrect = isAnswered && userChoice === m.isTrue;
            return (
              <div
                key={m.id}
                className="space-y-2.5 rounded-2xl border p-4"
                style={{
                  backgroundColor: isAnswered
                    ? isCorrect
                      ? 'var(--success-soft)'
                      : 'var(--danger-soft)'
                    : 'var(--bg-canvas)',
                  borderColor: isAnswered
                    ? isCorrect
                      ? 'var(--success)'
                      : 'var(--danger)'
                    : 'var(--border-subtle)',
                }}
              >
                <p className="text-sm font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {m.statement}
                </p>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handlePick(m.id, true)}
                    className="rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors disabled:opacity-75"
                    style={{
                      backgroundColor:
                        userChoice === true ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor:
                        userChoice === true ? 'var(--accent-primary)' : 'var(--border-strong)',
                      color: userChoice === true ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                    }}
                  >
                    Fakta (Benar)
                  </button>
                  <button
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handlePick(m.id, false)}
                    className="rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors disabled:opacity-75"
                    style={{
                      backgroundColor:
                        userChoice === false ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor:
                        userChoice === false ? 'var(--accent-primary)' : 'var(--border-strong)',
                      color: userChoice === false ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                    }}
                  >
                    Mitos (Salah)
                  </button>
                </div>

                {isAnswered && (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <strong>{m.isTrue ? 'Jawapan: Fakta. ' : 'Jawapan: Mitos. '}</strong>
                    {m.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {terms.length > 0 && (
        <section
          className="space-y-3 rounded-3xl border p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Kad Imbas Istilah Pantas Bab Ini</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {terms.map((t, idx) => {
              const isShown = Boolean(revealedTerms[idx]);
              return (
                <button
                  key={`${t.bm}-${idx}`}
                  type="button"
                  onClick={() => setRevealedTerms((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="rounded-2xl border p-3.5 text-left transition-colors"
                  style={{
                    backgroundColor: isShown ? 'var(--bg-mint)' : 'var(--bg-canvas)',
                    borderColor: isShown ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold sm:text-sm" style={{ color: 'var(--ink-primary)' }}>
                      {t.bm}
                    </span>
                    <span className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>
                      {t.en}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {isShown ? t.meaning : 'Klik untuk papar maksud istilah ini...'}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
