import { Languages, PlayCircle, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getChapterVideoSlots } from '../../data/youtubeVideos';
import type { FormLevel } from '../../types/science';
import { YouTubeVideoPlayer } from './YouTubeVideoPlayer';

export interface ChapterVideoPlaylistProps {
  chapterId: string;
  chapterTitle: string;
  lessons: Array<{ id: string; title: string }>;
  form: FormLevel;
  activeVideoKey: string | null;
  onSelectPlay: (key: string) => void;
  onStopPlay: () => void;
}

type LangView = 'dual' | 'bm' | 'en';

export function ChapterVideoPlaylist({
  chapterId,
  chapterTitle,
  lessons,
  form,
  activeVideoKey,
  onSelectPlay,
  onStopPlay,
}: ChapterVideoPlaylistProps) {
  const lessonIds = useMemo(() => lessons.map((l) => l.id), [lessons]);
  const slots = useMemo(
    () => getChapterVideoSlots(chapterId, lessonIds),
    [chapterId, lessonIds],
  );
  const [selectedSlotKey, setSelectedSlotKey] = useState<string>(slots[0]?.slotKey ?? '');
  const [langView, setLangView] = useState<LangView>('dual');

  useEffect(() => {
    setSelectedSlotKey(slots[0]?.slotKey ?? '');
  }, [chapterId, slots]);

  if (slots.length === 0) return null;

  const activeSlot = slots.find((s) => s.slotKey === selectedSlotKey) ?? slots[0];
  const activeLessonIdx = activeSlot.lessonId
    ? lessons.findIndex((l) => l.id === activeSlot.lessonId)
    : -1;
  const activeSlotLabel =
    activeLessonIdx >= 0
      ? `Langkah ${activeLessonIdx + 1}: ${lessons[activeLessonIdx].title}`
      : `Rumusan & Visual Bab: ${chapterTitle}`;

  const handleChooseSlot = (slotKey: string) => {
    if (slotKey === activeSlot.slotKey) return;
    onStopPlay();
    setSelectedSlotKey(slotKey);
  };

  const handleChangeLangView = (next: LangView) => {
    if (next === langView) return;
    if (
      (next === 'bm' && activeVideoKey?.startsWith('dual-en-')) ||
      (next === 'en' && activeVideoKey?.startsWith('dual-bm-'))
    ) {
      onStopPlay();
    }
    setLangView(next);
  };

  const showBm = langView === 'dual' || langView === 'bm';
  const showEn = langView === 'dual' || langView === 'en';
  const isDualGrid = showBm && showEn && Boolean(activeSlot.bm && activeSlot.en);

  return (
    <section
      className="space-y-4 rounded-3xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <PlayCircle
              className="h-5 w-5 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <h2
              className="text-lg font-extrabold sm:text-xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Studio Video Dwi-Bahasa (BM + EN Sebelah-Menyebelah)
            </h2>
          </div>
          <p className="mt-1 text-xs font-medium sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Tingkatan {form} · {chapterTitle}. Tonton penerangan Bahasa Malaysia di sebelah kiri untuk faham asas, dan animasi visual Bahasa Inggeris di sebelah kanan sebagai pengukuhan.
          </p>
        </div>

        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent-forest)',
          }}
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>1 Pemain Aktif · Jimat RAM · youtube-nocookie</span>
        </span>
      </div>

      {/* Controls: Topic Slots + Language View Switcher */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih slot video bab">
          {slots.map((slot, idx) => {
            const isSelected = slot.slotKey === activeSlot.slotKey;
            const shortLabel = slot.lessonId ? `Langkah ${idx + 1}` : 'Rumusan Bab';
            return (
              <button
                key={slot.slotKey}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleChooseSlot(slot.slotKey)}
                className="min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: isSelected ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-full border p-1 self-start"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
          role="group"
          aria-label="Pilih paparan bahasa video"
        >
          <Languages className="ml-2 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          {(
            [
              { id: 'dual', label: 'BM + EN' },
              { id: 'bm', label: 'BM Sahaja' },
              { id: 'en', label: 'EN Sahaja' },
            ] as const
          ).map((opt) => {
            const active = langView === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleChangeLangView(opt.id)}
                className="min-h-[34px] rounded-full px-3 py-1 text-[11px] font-extrabold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Topic Caption */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-xs"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <span className="font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          {activeSlotLabel}
        </span>
        <span className="font-semibold" style={{ color: 'var(--accent-forest)' }}>
          Tip pelajar lemah: mula dengan video Bahasa Malaysia dahulu!
        </span>
      </div>

      {/* Side-by-Side Dual Players (BM Left, EN Right) */}
      <div className={isDualGrid ? 'grid gap-4 lg:grid-cols-2' : 'grid gap-4'}>
        {showBm && activeSlot.bm && (
          <YouTubeVideoPlayer
            video={activeSlot.bm}
            headerBadge="Bahasa Malaysia · Disyorkan"
            isPlaying={activeVideoKey === `dual-bm-${activeSlot.bm.id}`}
            onPlay={() => onSelectPlay(`dual-bm-${activeSlot.bm!.id}`)}
            onStop={onStopPlay}
            compact
          />
        )}

        {showEn && activeSlot.en && (
          <YouTubeVideoPlayer
            video={activeSlot.en}
            headerBadge="Bahasa Inggeris · Animasi Visual"
            isPlaying={activeVideoKey === `dual-en-${activeSlot.en.id}`}
            onPlay={() => onSelectPlay(`dual-en-${activeSlot.en!.id}`)}
            onStop={onStopPlay}
            compact
          />
        )}
      </div>
    </section>
  );
}
