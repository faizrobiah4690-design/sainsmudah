import { ChevronLeft, ChevronRight, Layers, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { allChapters } from '../../data';
import type { FlashcardConfidence, FormLevel } from '../../types/science';

interface FlashcardItem {
  id: string;
  form: FormLevel;
  chapterTitle: string;
  kind: 'Mnemonik' | 'Istilah';
  front: string;
  frontSub?: string;
  backMain: string;
  backNote: string;
}

export function FlashcardDeck() {
  const { prefs, progress, rateFlashcard, setSelectedForm } = useApp();
  const [formFilter, setFormFilter] = useState<'all' | FormLevel>(prefs.selectedForm);
  const [onlyHard, setOnlyHard] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setFormFilter(prefs.selectedForm);
    setIndex(0);
    setFlipped(false);
  }, [prefs.selectedForm]);

  const allCards = useMemo<FlashcardItem[]>(() => {
    const items: FlashcardItem[] = [];
    for (const ch of allChapters) {
      ch.mnemonics.forEach((m, idx) => {
        items.push({
          id: `${ch.id}-mn-${idx}`,
          form: ch.form,
          chapterTitle: `T${ch.form} Bab ${ch.number}: ${ch.title}`,
          kind: 'Mnemonik',
          front: m.title,
          frontSub: ch.title,
          backMain: m.formula,
          backNote: m.meaning,
        });
      });

      for (const lesson of ch.lessons) {
        lesson.keyTerms.forEach((kt, idx) => {
          items.push({
            id: `${ch.id}-${lesson.id}-kt-${idx}`,
            form: ch.form,
            chapterTitle: `T${ch.form} Bab ${ch.number}: ${ch.title}`,
            kind: 'Istilah',
            front: kt.bm,
            frontSub: prefs.dlpMode ? kt.en : undefined,
            backMain: kt.meaning,
            backNote: `Istilah Inggeris: ${kt.en}`,
          });
        });
      }
    }
    return items;
  }, [prefs.dlpMode]);

  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      if (formFilter !== 'all' && card.form !== formFilter) return false;
      if (onlyHard && progress.flashcardRatings[card.id] !== 'hard') return false;
      return true;
    });
  }, [allCards, formFilter, onlyHard, progress.flashcardRatings]);

  const safeIndex = filteredCards.length > 0 ? index % filteredCards.length : 0;
  const activeCard = filteredCards[safeIndex];

  const handleRate = (confidence: FlashcardConfidence) => {
    if (!activeCard) return;
    rateFlashcard(activeCard.id, confidence);
    setFlipped(false);
    setIndex((prev) => (prev + 1) % Math.max(1, filteredCards.length));
  };

  const ratedCount = Object.keys(progress.flashcardRatings).length;

  return (
    <div className="space-y-4">
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 1, 2, 3] as const).map((lvl) => {
            const active = formFilter === lvl;
            return (
              <button
                key={String(lvl)}
                type="button"
                onClick={() => {
                  setFormFilter(lvl);
                  setSelectedForm(lvl);
                  setIndex(0);
                  setFlipped(false);
                }}
                className="rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {lvl === 'all' ? 'Semua Tingkatan' : `Tingkatan ${lvl}`}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setOnlyHard((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors"
            style={{
              backgroundColor: onlyHard ? 'var(--danger-soft)' : 'var(--bg-surface)',
              borderColor: onlyHard ? 'var(--danger)' : 'var(--border-subtle)',
              color: onlyHard ? 'var(--danger)' : 'var(--ink-secondary)',
            }}
          >
            Fokus Kad Sukar Sahaja
          </button>
        </div>

        <div className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
          Dinilai: {ratedCount} kad | Jumlah kad: {filteredCards.length}
        </div>
      </div>

      {!activeCard ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          {allCards.length === 0
            ? 'Kad imbas sedang dimuatkan daripada data bab.'
            : 'Tiada kad imbas yang ditanda sukar dalam penapis ini. Tahniah!'}
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            <span>{activeCard.chapterTitle}</span>
            <span className="tabular-nums">
              Kad {safeIndex + 1} / {filteredCards.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Papar bahagian depan kad imbas' : 'Terbalikkan kad imbas untuk lihat jawapan'}
            className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border p-6 text-center transition-colors sm:p-8"
            style={{
              backgroundColor: flipped ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
              borderColor: flipped ? 'var(--accent-primary)' : 'var(--border-strong)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <span
              className="rounded-md px-2.5 py-1 text-xs font-bold"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--accent-primary)',
              }}
            >
              {flipped ? 'Maksud / Formula' : `${activeCard.kind} · Klik untuk Terbalikkan`}
            </span>

            {!flipped ? (
              <>
                <h3 className="mt-4 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {activeCard.front}
                </h3>
                {activeCard.frontSub && (
                  <p className="mt-2 text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {activeCard.frontSub}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="mt-4 text-lg font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {activeCard.backMain}
                </p>
                <p className="mt-3 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {activeCard.backNote}
                </p>
              </>
            )}

            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tekan untuk pusing kad</span>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
                }}
                aria-label="Kad sebelum"
                className="flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setIndex((prev) => (prev + 1) % filteredCards.length);
                }}
                aria-label="Kad seterusnya"
                className="flex h-10 w-10 items-center justify-center rounded-xl border transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Ingatan anda (+5 XP):
              </span>
              <button
                type="button"
                onClick={() => handleRate('hard')}
                className="rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--danger-soft)',
                  borderColor: 'var(--danger)',
                  color: 'var(--danger)',
                }}
              >
                Sukar
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderColor: 'var(--accent-gold)',
                  color: 'var(--accent-gold)',
                }}
              >
                Baik
              </button>
              <button
                type="button"
                onClick={() => handleRate('easy')}
                className="rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--success-soft)',
                  borderColor: 'var(--success)',
                  color: 'var(--success)',
                }}
              >
                Mudah
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
