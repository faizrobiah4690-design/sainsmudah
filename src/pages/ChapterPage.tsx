import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  Gamepad2,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChapterInfographicSummary } from '../components/learning/ChapterInfographicSummary';
import { ChapterMediaGallery } from '../components/learning/ChapterMediaGallery';
import { ChapterVideoPlaylist } from '../components/learning/ChapterVideoPlaylist';
import { ConceptVisualizer } from '../components/learning/ConceptVisualizer';
import { InteractiveSlotsStudio } from '../components/learning/InteractiveSlotsStudio';
import { ReadAloudButton } from '../components/learning/ReadAloudButton';
import { SubtopicInfographicCard } from '../components/learning/SubtopicInfographicCard';
import { TieredQuiz } from '../components/learning/TieredQuiz';
import { YouTubeVideoPlayer } from '../components/learning/YouTubeVideoPlayer';
import { useApp } from '../context/AppContext';
import { allChapters, getChapterById } from '../data';
import { getLessonVideosPair } from '../data/youtubeVideos';
import { getRecommendedGamesForChapter } from '../games/data/gamesCatalog';
import { lazyWithRetry } from '../lib/lazyWithRetry';
import { computeChapterMastery } from '../lib/mastery';
import type { ChapterDeepNotes } from '../types/science';

const LazyDeepNotesPanel = lazyWithRetry(() =>
  import('../components/learning/DeepNotesPanel').then((m) => ({ default: m.DeepNotesPanel })),
);

type ChapterTab = 'lihat' | 'cuba' | 'kuasai';

export function ChapterPage() {
  const { id } = useParams<{ id: string }>();
  const {
    prefs,
    progress,
    markLessonRead,
    markLabCompleted,
    recordQuizAnswer,
  } = useApp();

  const [activeTab, setActiveTab] = useState<ChapterTab>('lihat');
  const [openLessonId, setOpenLessonId] = useState<string>('');
  const [activeVideoKey, setActiveVideoKey] = useState<string | null>(null);

  const chapter = id ? getChapterById(id) : undefined;
  const [deepNotes, setDeepNotes] = useState<ChapterDeepNotes | undefined>(undefined);
  const recommendedGames = useMemo(
    () => (chapter ? getRecommendedGamesForChapter(chapter.id) : []),
    [chapter],
  );

  useEffect(() => {
    let cancelled = false;
    setDeepNotes(undefined);
    if (!chapter) return undefined;
    void import('../data/deepNotes').then((mod) => {
      if (!cancelled) {
        setDeepNotes(mod.getDeepNotesByChapterId(chapter.id));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [chapter]);

  useEffect(() => {
    setActiveTab('lihat');
    setOpenLessonId(chapter?.lessons[0]?.id ?? '');
    setActiveVideoKey(null);
  }, [chapter?.id, chapter?.lessons]);

  useEffect(() => {
    if (activeTab !== 'lihat') {
      setActiveVideoKey(null);
    }
  }, [activeTab]);

  const { prevChapter, nextChapter } = useMemo(() => {
    if (!chapter) return { prevChapter: undefined, nextChapter: undefined };
    const idx = allChapters.findIndex((c) => c.id === chapter.id);
    return {
      prevChapter: idx > 0 ? allChapters[idx - 1] : undefined,
      nextChapter: idx >= 0 && idx < allChapters.length - 1 ? allChapters[idx + 1] : undefined,
    };
  }, [chapter]);

  if (!chapter) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6">
        <h1 className="text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Bab tidak dijumpai
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Sila pilih bab daripada senarai kurikulum SainsMudah.
        </p>
        <Link
          to="/kurikulum"
          className="mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--ink-on-accent)',
          }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Kurikulum</span>
        </Link>
      </div>
    );
  }

  const chapterProgress = progress.chapters[chapter.id];
  const mastery = computeChapterMastery(chapterProgress, chapter);
  const lessonsReadSet = new Set(chapterProgress?.lessonsRead ?? []);
  const quizAnswers = chapterProgress?.quizAnswers ?? {};
  const labDone = Boolean(chapterProgress?.labCompleted);
  const answeredCount = chapter.questions.reduce(
    (acc, q) => (quizAnswers[q.id] ? acc + 1 : acc),
    0,
  );

  const handleSwitchTab = (tab: ChapterTab) => {
    setActiveTab(tab);
    window.requestAnimationFrame(() => {
      document.getElementById('aliran-bab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const formColor =
    chapter.form === 1
      ? 'var(--theme-f1)'
      : chapter.form === 2
        ? 'var(--theme-f2)'
        : 'var(--theme-f3)';
  const formSoft =
    chapter.form === 1
      ? 'var(--theme-f1-soft)'
      : chapter.form === 2
        ? 'var(--theme-f2-soft)'
        : 'var(--theme-f3-soft)';

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <nav aria-label="Jejak lokasi" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
        <Link to="/kurikulum" className="hover:underline" style={{ color: 'var(--accent-primary)' }}>
          Kurikulum
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to={`/kurikulum?form=${chapter.form}`} className="hover:underline">
          Tingkatan {chapter.form}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span style={{ color: 'var(--ink-primary)' }}>Bab {chapter.number}</span>
      </nav>

      <header
        className="rounded-2xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-md px-2.5 py-1 text-xs font-extrabold"
                style={{ backgroundColor: formSoft, color: formColor }}
              >
                Tingkatan {chapter.form} · Bab {chapter.number}
              </span>
              <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                {chapter.theme}
              </span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
              {chapter.title}
            </h1>
            {prefs.dlpMode && (
              <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
                {chapter.titleEn}
              </p>
            )}
            <div className="mt-3">
              <Link
                to={`/tuisyen/${chapter.id}`}
                className="pill-cta min-h-[40px] px-4 py-2 text-xs"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mula Mod Tuisyen 4-Langkah (10 Minit)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            className="w-full rounded-xl border p-3.5 sm:w-60"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span style={{ color: 'var(--ink-muted)' }}>Penguasaan Bab</span>
              <span className="tabular-nums text-sm font-extrabold" style={{ color: formColor }}>
                {mastery}%
              </span>
            </div>
            <div
              className="mt-2 h-2.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--bg-muted)' }}
            >
              <div
                className="h-full rounded-full"
                style={{ width: `${mastery}%`, backgroundColor: formColor }}
              />
            </div>
            <p className="tabular-nums mt-2 text-[11px] font-medium leading-snug" style={{ color: 'var(--ink-muted)' }}>
              {chapter.labId
                ? 'Nota (35%) + Makmal/Slot (20%) + Kuiz (45%) = 100%'
                : 'Nota (40%) + Kuiz (60%) = 100%'}
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div
            className="rounded-xl border-l-4 p-4 text-sm"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Idea Utama Bab
              </div>
              <ReadAloudButton text={`${chapter.title}. ${chapter.bigIdea}`} compact />
            </div>
            <p className="mt-1 leading-relaxed font-medium" style={{ color: 'var(--ink-primary)' }}>
              {chapter.bigIdea}
            </p>
          </div>

          <div
            className="rounded-xl border-l-4 p-4 text-sm"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
            }}
          >
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-gold)' }}>
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              <span>Analogi Kehidupan Sebenar</span>
            </div>
            <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
              {chapter.analogyHook}
            </p>
          </div>
        </div>
      </header>

      <div
        id="aliran-bab"
        role="tablist"
        aria-label="Aliran pembelajaran bab"
        className="scroll-mt-24 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-1.5 rounded-2xl border p-1.5 sm:gap-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'lihat'}
          onClick={() => handleSwitchTab('lihat')}
          className="flex min-h-[44px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center text-xs font-extrabold leading-tight transition-colors sm:flex-row sm:flex-wrap sm:gap-2 sm:px-3 sm:text-sm"
          style={{
            backgroundColor: activeTab === 'lihat' ? 'var(--accent-primary)' : 'transparent',
            color: activeTab === 'lihat' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
          }}
        >
          <span className="inline-flex min-w-0 items-center justify-center gap-1.5">
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-words">1. Nota Lengkap &amp; Visual</span>
          </span>
          <span
            className="tabular-nums rounded-md px-1.5 py-0.5 text-[11px] font-bold"
            style={{
              backgroundColor: activeTab === 'lihat' ? 'var(--bg-surface)' : 'var(--bg-muted)',
              color: activeTab === 'lihat' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
            }}
          >
            {lessonsReadSet.size}/{chapter.lessons.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'cuba'}
          onClick={() => handleSwitchTab('cuba')}
          className="flex min-h-[44px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center text-xs font-extrabold leading-tight transition-colors sm:flex-row sm:flex-wrap sm:gap-2 sm:px-3 sm:text-sm"
          style={{
            backgroundColor: activeTab === 'cuba' ? 'var(--accent-primary)' : 'transparent',
            color: activeTab === 'cuba' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
          }}
        >
          <span className="inline-flex min-w-0 items-center justify-center gap-1.5">
            <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-words">2. Slot Interaktif &amp; Makmal</span>
          </span>
          {labDone && (
            <span
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-bold"
              style={{
                backgroundColor: activeTab === 'cuba' ? 'var(--bg-surface)' : 'var(--success-soft)',
                color: activeTab === 'cuba' ? 'var(--success)' : 'var(--success)',
              }}
            >
              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Selesai</span>
            </span>
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'kuasai'}
          onClick={() => handleSwitchTab('kuasai')}
          className="flex min-h-[44px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center text-xs font-extrabold leading-tight transition-colors sm:flex-row sm:flex-wrap sm:gap-2 sm:px-3 sm:text-sm"
          style={{
            backgroundColor: activeTab === 'kuasai' ? 'var(--accent-primary)' : 'transparent',
            color: activeTab === 'kuasai' ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
          }}
        >
          <span className="inline-flex min-w-0 items-center justify-center gap-1.5">
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-words">3. Latihan Skor A</span>
          </span>
          <span
            className="tabular-nums rounded-md px-1.5 py-0.5 text-[11px] font-bold"
            style={{
              backgroundColor: activeTab === 'kuasai' ? 'var(--bg-surface)' : 'var(--bg-muted)',
              color: activeTab === 'kuasai' ? 'var(--ink-primary)' : 'var(--ink-secondary)',
            }}
          >
            {answeredCount}/{chapter.questions.length}
          </span>
        </button>
      </div>

      {activeTab === 'lihat' && (
        <div className="space-y-6">
          <ChapterInfographicSummary
            chapter={chapter}
            lessonsReadSet={lessonsReadSet}
            onJumpToLesson={(lessonId) => {
              setOpenLessonId(lessonId);
              const el = document.getElementById(`lesson-${lessonId}`);
              el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />

          <ChapterMediaGallery
            chapterId={chapter.id}
            chapterTitle={chapter.title}
            form={chapter.form}
            dlpMode={prefs.dlpMode}
          />

          <ChapterVideoPlaylist
            chapterId={chapter.id}
            chapterTitle={chapter.title}
            lessons={chapter.lessons}
            form={chapter.form}
            activeVideoKey={activeVideoKey}
            onSelectPlay={setActiveVideoKey}
            onStopPlay={() => setActiveVideoKey(null)}
          />

          <ConceptVisualizer diagram={chapter.visualDiagram} dlpMode={prefs.dlpMode} />

          {deepNotes && (
            <Suspense
              fallback={
                <div
                  className="rounded-3xl border p-6 text-center text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  Memuatkan nota mendalam bab...
                </div>
              }
            >
              <LazyDeepNotesPanel
                notes={deepNotes}
                chapterTitle={chapter.title}
                dlpMode={prefs.dlpMode}
              />
            </Suspense>
          )}

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Pelajaran Mikro Langkah demi Langkah
              </h2>
              <span className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                {lessonsReadSet.size} / {chapter.lessons.length} langkah selesai
              </span>
            </div>

            {chapter.lessons.map((lesson, idx) => {
              const isOpen = openLessonId === lesson.id;
              const isRead = lessonsReadSet.has(lesson.id);
              const lessonVideos = getLessonVideosPair(chapter.id, lesson.id);

              return (
                <article
                  id={`lesson-${lesson.id}`}
                  key={lesson.id}
                  className="scroll-mt-20 overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isRead ? 'var(--success)' : 'var(--border-subtle)',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenLessonId(isOpen ? '' : lesson.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors sm:p-5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="tabular-nums rounded-md px-2 py-0.5 text-xs font-bold"
                          style={{
                            backgroundColor: isRead ? 'var(--success-soft)' : 'var(--bg-muted)',
                            color: isRead ? 'var(--success)' : 'var(--ink-secondary)',
                          }}
                        >
                          Langkah {idx + 1}
                        </span>
                        {isRead && (
                          <span className="flex items-center gap-1 text-xs font-bold" style={{ color: 'var(--success)' }}>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Selesai
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                        {lesson.title}
                      </h3>
                      {prefs.dlpMode && (
                        <p className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                          {lesson.titleEn}
                        </p>
                      )}
                    </div>

                    <ChevronRight
                      className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                      style={{ color: 'var(--ink-muted)' }}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      className="space-y-5 border-t p-4 sm:p-5"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <SubtopicInfographicCard
                        lesson={lesson}
                        stepNumber={idx + 1}
                        form={chapter.form}
                        dlpMode={prefs.dlpMode}
                      />

                      {(lessonVideos.bm || lessonVideos.en) && (
                        <div className="space-y-2.5 pt-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div
                              className="flex items-center gap-1.5 text-xs font-extrabold uppercase"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>Video Subtopik Sebelah-Menyebelah (BM + EN)</span>
                            </div>
                            <span className="text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                              1 pemain aktif pada satu masa
                            </span>
                          </div>
                          <div
                            className={
                              lessonVideos.bm && lessonVideos.en
                                ? 'grid gap-4 lg:grid-cols-2'
                                : 'grid gap-4'
                            }
                          >
                            {lessonVideos.bm && (
                              <YouTubeVideoPlayer
                                video={lessonVideos.bm}
                                headerBadge="Bahasa Malaysia · Disyorkan"
                                compact
                                isPlaying={activeVideoKey === `inline-bm-${lesson.id}`}
                                onPlay={() => setActiveVideoKey(`inline-bm-${lesson.id}`)}
                                onStop={() => setActiveVideoKey(null)}
                              />
                            )}
                            {lessonVideos.en && (
                              <YouTubeVideoPlayer
                                video={lessonVideos.en}
                                headerBadge="Bahasa Inggeris · Animasi Visual"
                                compact
                                isPlaying={activeVideoKey === `inline-en-${lesson.id}`}
                                onPlay={() => setActiveVideoKey(`inline-en-${lesson.id}`)}
                                onStop={() => setActiveVideoKey(null)}
                              />
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="space-y-1">
                          <button
                            type="button"
                            onClick={() => {
                              markLessonRead(chapter.id, lesson.id);
                              const nextLesson = chapter.lessons[idx + 1];
                              if (nextLesson) {
                                setOpenLessonId(nextLesson.id);
                              }
                            }}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm"
                            style={{
                              backgroundColor: isRead ? 'var(--success-soft)' : 'var(--accent-primary)',
                              color: isRead ? 'var(--success)' : 'var(--ink-on-accent)',
                            }}
                          >
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{isRead ? 'Ditanda Dibaca' : 'Tanda Dibaca (Semakan Kendiri)'}</span>
                          </button>
                          <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            Penguasaan sebenar disahkan melalui Kuiz &amp; Makmal.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <section
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: 'var(--danger)' }}>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>Perangkap Biasa UASA</span>
              </div>
              <div className="mt-3 space-y-3">
                {chapter.examTraps.map((trap, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-3 text-sm"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    <p className="font-semibold" style={{ color: 'var(--danger)' }}>
                      Silap Lazim: {trap.trap}
                    </p>
                    <p className="mt-1" style={{ color: 'var(--success)' }}>
                      Pembetulan: {trap.fix}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Kod Ingat Pantas (Mnemonik)</span>
              </div>
              <div className="mt-3 space-y-3">
                {chapter.mnemonics.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-3 text-sm"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                  >
                    <div className="font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {m.title}
                    </div>
                    <div className="mt-1 font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {m.formula}
                    </div>
                    <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {m.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section
            className="flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Langkah Seterusnya
              </div>
              <p className="mt-1 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Dah habis baca nota? Teruskan ke Langkah 2: Slot Interaktif &amp; Makmal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSwitchTab('cuba')}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Ke Langkah 2</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </section>
        </div>
      )}

      {activeTab === 'cuba' && (
        <div className="space-y-6">
          <InteractiveSlotsStudio
            chapter={chapter}
            deepNotes={deepNotes}
            labDone={labDone}
            dlpMode={prefs.dlpMode}
            onComplete={() => markLabCompleted(chapter.id)}
          />

          <section
            className="flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Langkah Seterusnya
              </div>
              <p className="mt-1 text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Dah cuba eksperimen? Uji kefahaman anda di Langkah 3: Latihan Skor A.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSwitchTab('kuasai')}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Ke Langkah 3</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </section>
        </div>
      )}

      {activeTab === 'kuasai' && (
        <TieredQuiz
          questions={chapter.questions}
          quizAnswers={quizAnswers}
          dlpMode={prefs.dlpMode}
          onRecordAnswer={(questionId, correct) => recordQuizAnswer(chapter.id, questionId, correct)}
        />
      )}

      {recommendedGames.length > 0 && (
        <section
          className="space-y-3 rounded-2xl border p-5"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Main Permainan Berkaitan Bab Ini
              </h2>
            </div>
            <Link
              to="/permainan"
              className="text-xs font-extrabold hover:underline"
              style={{ color: 'var(--accent-primary)' }}
            >
              Lihat semua 7 permainan
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedGames.map((rec) => (
              <Link
                key={`${rec.game.id}-${rec.level.levelNumber}`}
                to={`/permainan/${rec.game.id}?level=${rec.level.levelNumber}`}
                className="flex flex-col justify-between rounded-xl border p-3.5 transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <span
                    className="inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: rec.game.softVar,
                      color: rec.game.accentVar,
                    }}
                  >
                    {rec.game.genre}
                  </span>
                  <h3 className="mt-2 text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {rec.game.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    Tahap {rec.level.levelNumber}: {rec.level.title}
                  </p>
                </div>
                <span
                  className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Main Sekarang <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
        {prevChapter ? (
          <Link
            to={`/bab/${prevChapter.id}`}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              T{prevChapter.form} Bab {prevChapter.number}: {prevChapter.title}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextChapter && (
          <Link
            to={`/bab/${nextChapter.id}`}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <span>
              T{nextChapter.form} Bab {nextChapter.number}: {nextChapter.title}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </footer>
    </div>
  );
}
