import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allChapters, getChapterById } from '../data';
import { concreteFormOrFallback } from '../lib/adaptiveLearning';
import { balanceMcqQuestions, seededRandom } from '../lib/answerShuffle';
import { playGameFeel } from '../lib/gameFeel';
import { getUasaGrade, scoreStructuredAnswer } from '../lib/mastery';
import type { FormLevel, QuizQuestion, UasaAttempt } from '../types/science';

type ExamMode = 'quick' | 'full';

interface ExamItem {
  chapterId: string;
  chapterTitle: string;
  question: QuizQuestion;
  maxMarks: number;
}

interface GradedItem {
  item: ExamItem;
  earnedMarks: number;
  feedback: string;
}

function deterministicPick<T>(arr: T[], count: number, seedNum: number): T[] {
  const copy = [...arr];
  let seed = seedNum;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 1103515245 + 12345) % 2147483647;
    const j = seed % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, count);
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function UasaSimulatorPage() {
  const { prefs, saveUasaAttempt, setSelectedForm } = useApp();
  const [formFilter, setFormFilter] = useState<FormLevel | 'all'>(() => concreteFormOrFallback(prefs.selectedForm));
  const [mode, setMode] = useState<ExamMode>('quick');

  useEffect(() => {
    setFormFilter(concreteFormOrFallback(prefs.selectedForm));
  }, [prefs.selectedForm]);
  const [stage, setStage] = useState<'setup' | 'exam' | 'result'>('setup');
  const [seed, setSeed] = useState(1);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<string, string>>>({});
  const [activeLeft, setActiveLeft] = useState<string | null>(null);

  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [paused, setPaused] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [lastAttempt, setLastAttempt] = useState<UasaAttempt | null>(null);
  const [gradedItems, setGradedItems] = useState<GradedItem[]>([]);

  const examItems = useMemo<ExamItem[]>(() => {
    const poolChapters =
      formFilter === 'all'
        ? allChapters
        : allChapters.filter((c) => c.form === formFilter);

    const allPool: ExamItem[] = [];
    for (const ch of poolChapters) {
      for (const q of ch.questions) {
        allPool.push({
          chapterId: ch.id,
          chapterTitle: `T${ch.form} Bab ${ch.number}: ${ch.title}`,
          question: q,
          maxMarks: q.uasaSection === 'A' ? 1 : 2,
        });
      }
    }

    const secA = deterministicPick(
      allPool.filter((i) => i.question.uasaSection === 'A'),
      mode === 'quick' ? 8 : 18,
      seed + 11,
    );
    const secB = deterministicPick(
      allPool.filter((i) => i.question.uasaSection === 'B'),
      mode === 'quick' ? 4 : 8,
      seed + 23,
    );
    const secC = deterministicPick(
      allPool.filter((i) => i.question.uasaSection === 'C'),
      mode === 'quick' ? 3 : 5,
      seed + 37,
    );

    const combined = [...secA, ...secB, ...secC];
    const picked =
      combined.length > 0
        ? combined
        : deterministicPick(allPool, mode === 'quick' ? 15 : 31, seed);
    const balanced = balanceMcqQuestions(
      picked.map((item) => item.question),
      `uasa:${seed}:${formFilter}:${mode}`,
    );
    return picked.map((item, index) => ({ ...item, question: balanced[index] }));
  }, [formFilter, mode, seed]);

  useEffect(() => {
    if (stage !== 'exam' || paused) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, paused]);

  const startExam = () => {
    playGameFeel('hint');
    setSeed(() => Math.floor(Math.random() * 1000000000) + 1);
    setCurrentIdx(0);
    setMcqAnswers({});
    setTextAnswers({});
    setMatchAnswers({});
    setActiveLeft(null);
    setConfirmSubmit(false);
    setPaused(false);
    setSecondsLeft(mode === 'quick' ? 20 * 60 : 120 * 60);
    setStage('exam');
  };

  const finishAndGrade = () => {
    let totalScore = 0;
    let totalMax = 0;
    const weakSet = new Set<string>();
    const results: GradedItem[] = [];

    for (const item of examItems) {
      const q = item.question;
      totalMax += item.maxMarks;
      let earned = 0;
      let feedback = q.explanation;

      const isMcq = Array.isArray(q.options) && typeof q.correctIndex === 'number';
      const isMatching = Array.isArray(q.matchingPairs) && q.matchingPairs.length > 0;

      if (isMcq) {
        const picked = mcqAnswers[q.id];
        if (picked === q.correctIndex) {
          earned = item.maxMarks;
        } else {
          weakSet.add(item.chapterId);
        }
      } else if (isMatching && q.matchingPairs) {
        const map = matchAnswers[q.id] ?? {};
        const matchedCount = q.matchingPairs.filter((p) => map[p.left] === p.right).length;
        const ratio = matchedCount / q.matchingPairs.length;
        earned = ratio === 1 ? item.maxMarks : ratio >= 0.5 ? 1 : 0;
        if (earned < item.maxMarks) {
          weakSet.add(item.chapterId);
        }
      } else {
        const userText = textAnswers[q.id] ?? '';
        const evalRes = scoreStructuredAnswer(userText, q.keywords ?? []);
        earned = Math.round(evalRes.scoreRatio * item.maxMarks);
        if (earned < item.maxMarks) {
          weakSet.add(item.chapterId);
        }
        feedback = `Kata kunci tepat: ${evalRes.matched.length}/${
          (q.keywords ?? []).length
        }. ${q.modelAnswer ?? q.explanation}`;
      }

      totalScore += earned;
      results.push({ item, earnedMarks: earned, feedback });
    }

    const percent = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;
    const gradeRes = getUasaGrade(percent);
    const attempt: UasaAttempt = {
      id: `uasa-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      formFilter,
      score: totalScore,
      maxScore: totalMax,
      percent,
      grade: gradeRes.grade,
      weakChapterIds: Array.from(weakSet),
    };

    playGameFeel('complete');
    saveUasaAttempt(attempt);
    setLastAttempt(attempt);
    setGradedItems(results);
    setStage('result');
  };

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Simulasi Peperiksaan UASA</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
            Simulator Latihan Ujian Akhir Sesi Akademik (UASA)
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Soalan dibahagikan kepada Bahagian A (Objektif), Bahagian B (KPS &amp; Struktur), dan Bahagian C (KBAT) mengikut format latihan UASA.
          </p>
          <div
            className="mt-3 rounded-2xl border p-3.5 text-xs font-semibold leading-relaxed"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            Penafian: Simulator ini ialah alat latihan kendiri berasaskan format UASA dan bukan peperiksaan rasmi Kementerian Pendidikan Malaysia (KPM). Markah dan gred yang dipaparkan hanyalah anggaran latihan.
          </div>
        </div>

        <div
          className="space-y-6 rounded-2xl border p-5 sm:p-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div>
            <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              1. Pilih Skop Tingkatan
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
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
                    className="rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:text-sm"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                    }}
                  >
                    {lvl === 'all' ? 'Campuran (T1 - T3)' : `Tingkatan ${lvl}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              2. Pilih Mod Ujian
            </div>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('quick')}
                className="rounded-xl border p-4 text-left transition-colors"
                style={{
                  backgroundColor: mode === 'quick' ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                  borderColor: mode === 'quick' ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Mod Latihan Pantas (15 Soalan)
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  Cadangan masa 20 minit. Sesuai untuk ulang kaji harian yang padat.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('full')}
                className="rounded-xl border p-4 text-left transition-colors"
                style={{
                  backgroundColor: mode === 'full' ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                  borderColor: mode === 'full' ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <div className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  Simulasi Penuh UASA (31 Soalan)
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  Cadangan masa 2 jam. Menguji ketahanan menjawab Bahagian A, B dan C.
                </p>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="tabular-nums text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Soalan tersedia dalam set ini: {examItems.length} soalan
            </span>
            <button
              type="button"
              disabled={examItems.length === 0}
              onClick={startExam}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-opacity disabled:opacity-50"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Mula Simulasi UASA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result' && lastAttempt) {
    const gradeInfo = getUasaGrade(lastAttempt.percent);
    const sections: Array<'A' | 'B' | 'C'> = ['A', 'B', 'C'];

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Kad Laporan Latihan UASA (+50 XP)</span>
              </div>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                Gred {lastAttempt.grade}: {gradeInfo.label}
              </h1>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {gradeInfo.isSkorA
                  ? 'Tahniah! Anda mencapai sasaran Skor A (>= 82%) bagi gred anggaran UASA.'
                  : 'Teruskan ulang kaji bab yang terlepas untuk mencapai sasaran Skor A (82%).'}
              </p>
            </div>

            <div
              className="rounded-2xl border px-6 py-4 text-center"
              style={{
                backgroundColor: gradeInfo.isSkorA ? 'var(--success-soft)' : 'var(--accent-primary-soft)',
                borderColor: gradeInfo.isSkorA ? 'var(--success)' : 'var(--accent-primary)',
              }}
            >
              <div
                className="tabular-nums text-3xl font-extrabold"
                style={{ color: gradeInfo.isSkorA ? 'var(--success)' : 'var(--accent-primary)' }}
              >
                {lastAttempt.percent}%
              </div>
              <div className="tabular-nums text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
                Markah: {lastAttempt.score} / {lastAttempt.maxScore}
              </div>
            </div>
          </div>

          <div
            className="mt-4 rounded-2xl border p-3.5 text-xs font-semibold leading-relaxed"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            Penafian: Simulator ini ialah alat latihan kendiri berasaskan format UASA dan bukan peperiksaan rasmi Kementerian Pendidikan Malaysia (KPM). Markah dan gred yang dipaparkan hanyalah anggaran latihan.
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {sections.map((sec) => {
              const secItems = gradedItems.filter((g) => g.item.question.uasaSection === sec);
              const earned = secItems.reduce((acc, g) => acc + g.earnedMarks, 0);
              const max = secItems.reduce((acc, g) => acc + g.item.maxMarks, 0);
              return (
                <div
                  key={sec}
                  className="rounded-xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
                    Bahagian {sec}
                  </div>
                  <div className="tabular-nums mt-1 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {earned} / {max} markah
                  </div>
                </div>
              );
            })}
          </div>

          {lastAttempt.weakChapterIds.length > 0 && (
            <div className="mt-6">
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Bab Perlu Diulang Kaji
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {lastAttempt.weakChapterIds.map((chId) => {
                  const ch = getChapterById(chId);
                  return (
                    <Link
                      key={chId}
                      to={`/bab/${chId}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--danger-soft)',
                        borderColor: 'var(--danger)',
                        color: 'var(--danger)',
                      }}
                    >
                      <span>{ch ? `T${ch.form} Bab ${ch.number}: ${ch.title}` : chId}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Simulasi Baharu</span>
            </button>
            <Link
              to="/kemajuan"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Lihat Sejarah di Kemajuan</span>
            </Link>
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Semakan Jawapan Terperinci
            </h2>
          </div>
          <div
            className="rounded-2xl border p-3.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            Semakan Kata Kunci Automatik (Anggaran Latihan · rujuk contoh jawapan/guru untuk markah rasmi).
          </div>
          {gradedItems.map((g, i) => {
            const full = g.earnedMarks === g.item.maxMarks;
            return (
              <div
                key={g.item.question.id}
                className="rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: full ? 'var(--success)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span style={{ color: 'var(--accent-primary)' }}>
                    S{i + 1} · Bahagian {g.item.question.uasaSection} · {g.item.chapterTitle}
                  </span>
                  <span
                    className="tabular-nums rounded-md px-2 py-0.5"
                    style={{
                      backgroundColor: full ? 'var(--success-soft)' : 'var(--accent-gold-soft)',
                      color: full ? 'var(--success)' : 'var(--accent-gold)',
                    }}
                  >
                    {g.earnedMarks} / {g.item.maxMarks} markah
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {g.item.question.prompt}
                </p>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {g.feedback}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  const activeItem = examItems[currentIdx];
  if (!activeItem) return null;
  const q = activeItem.question;
  const isMcq = Array.isArray(q.options) && typeof q.correctIndex === 'number';
  const isMatching = Array.isArray(q.matchingPairs) && q.matchingPairs.length > 0;

  const shuffledMatchingRights = useMemo(() => {
    if (!q.matchingPairs) return [];
    const rights = q.matchingPairs.map((pair) => pair.right);
    const random = seededRandom(`uasa:${seed}:${q.id}:matching`);
    for (let i = rights.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [rights[i], rights[j]] = [rights[j], rights[i]];
    }
    return rights;
  }, [q.id, q.matchingPairs, seed]);

  const isAnswered = (item: ExamItem) => {
    const qq = item.question;
    if (Array.isArray(qq.options) && typeof qq.correctIndex === 'number') {
      return mcqAnswers[qq.id] !== undefined;
    }
    if (Array.isArray(qq.matchingPairs) && qq.matchingPairs.length > 0) {
      return Object.keys(matchAnswers[qq.id] ?? {}).length === qq.matchingPairs.length;
    }
    return (textAnswers[qq.id] ?? '').trim().length > 0;
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div>
          <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
            Bahagian {q.uasaSection} · {activeItem.chapterTitle}
          </span>
          <div className="tabular-nums text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
            Soalan {currentIdx + 1} daripada {examItems.length} ({activeItem.maxMarks} markah)
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="tabular-nums flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-extrabold"
            style={{
              backgroundColor: secondsLeft < 180 ? 'var(--danger-soft)' : 'var(--bg-canvas)',
              borderColor: secondsLeft < 180 ? 'var(--danger)' : 'var(--border-subtle)',
              color: secondsLeft < 180 ? 'var(--danger)' : 'var(--ink-primary)',
            }}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{paused ? 'Sambung' : 'Jeda'}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmSubmit(true)}
            className="rounded-xl px-3.5 py-1.5 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--success)',
              color: 'var(--ink-on-accent)',
            }}
          >
            Hantar Kertas
          </button>
        </div>
      </div>

      <div
        className="rounded-xl border px-3.5 py-2 text-xs font-semibold"
        style={{
          backgroundColor: 'var(--accent-gold-soft)',
          borderColor: 'var(--accent-gold)',
          color: 'var(--ink-primary)',
        }}
      >
        Penafian: Alat latihan kendiri berasaskan format UASA (bukan peperiksaan rasmi KPM). Gred &amp; markah hanyalah anggaran latihan.
      </div>

      {confirmSubmit && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            borderColor: 'var(--accent-gold)',
          }}
        >
          <p className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
            Anda telah menjawab {examItems.filter(isAnswered).length} / {examItems.length} soalan. Sahkan hantar untuk semakan gred?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmSubmit(false)}
              className="rounded-xl border px-3 py-1.5 text-xs font-bold"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              Semak Lagi
            </button>
            <button
              type="button"
              onClick={finishAndGrade}
              className="rounded-xl px-4 py-1.5 text-xs font-extrabold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              Ya, Hantar Sekarang
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
        <section
          className="min-w-0 rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <p className="text-base font-semibold leading-relaxed sm:text-lg" style={{ color: 'var(--ink-primary)' }}>
            {q.prompt}
          </p>
          {prefs.dlpMode && q.promptEn && (
            <p className="mt-1 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
              {q.promptEn}
            </p>
          )}

          {isMcq && q.options && (
            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, idx) => {
                const selected = mcqAnswers[q.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`sains-touch-option flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${selected ? 'sains-option-pop' : ''}`}
                    style={{
                      backgroundColor: selected ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                      borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                      style={{
                        backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                        color: selected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {isMatching && q.matchingPairs && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                {q.matchingPairs.map((pair) => {
                  const chosen = (matchAnswers[q.id] ?? {})[pair.left];
                  const isSel = activeLeft === pair.left;
                  return (
                    <button
                      key={pair.left}
                      type="button"
                      onClick={() => setActiveLeft(pair.left)}
                      className="w-full rounded-xl border p-3 text-left text-sm transition-colors"
                      style={{
                        backgroundColor: isSel ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                        borderColor: isSel ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <div className="font-bold">{pair.left}</div>
                      <div className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {chosen ? `Dipilih: ${chosen}` : 'Klik untuk padankan'}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2">
                {shuffledMatchingRights.map((rightText) => (
                  <button
                    key={rightText}
                    type="button"
                    disabled={!activeLeft}
                    onClick={() => {
                      if (!activeLeft) return;
                      setMatchAnswers((prev) => ({
                        ...prev,
                        [q.id]: {
                          ...(prev[q.id] ?? {}),
                          [activeLeft]: rightText,
                        },
                      }));
                      setActiveLeft(null);
                    }}
                    className="w-full rounded-xl border p-3 text-left text-sm font-medium transition-colors disabled:opacity-65"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: activeLeft ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {rightText}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!isMcq && !isMatching && (
            <div className="mt-5 space-y-2">
              <textarea
                rows={4}
                value={textAnswers[q.id] ?? ''}
                onChange={(e) =>
                  setTextAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                }
                placeholder="Tulis jawapan berstruktur lengkap anda di sini..."
                className="w-full rounded-xl border p-3.5 text-sm"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
              <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Semakan Kata Kunci Automatik (Anggaran Latihan · rujuk contoh jawapan/guru untuk markah rasmi).
              </p>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setActiveLeft(null);
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="rounded-xl border px-4 py-2 text-xs font-bold disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              Sebelum
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveLeft(null);
                if (currentIdx < examItems.length - 1) {
                  setCurrentIdx((i) => i + 1);
                } else {
                  setConfirmSubmit(true);
                }
              }}
              className="rounded-xl px-4 py-2 text-xs font-extrabold"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--ink-on-accent)',
              }}
            >
              {currentIdx < examItems.length - 1 ? 'Seterusnya' : 'Selesai & Semak'}
            </button>
          </div>
        </section>

        <aside
          className="rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
            Navigasi Soalan
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {examItems.map((item, idx) => {
              const active = idx === currentIdx;
              const answered = isAnswered(item);
              return (
                <button
                  key={item.question.id}
                  type="button"
                  onClick={() => {
                    setActiveLeft(null);
                    setCurrentIdx(idx);
                  }}
                  className="tabular-nums flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: active
                      ? 'var(--accent-primary)'
                      : answered
                        ? 'var(--success-soft)'
                        : 'var(--bg-canvas)',
                    borderColor: active
                      ? 'var(--accent-primary)'
                      : answered
                        ? 'var(--success)'
                        : 'var(--border-subtle)',
                    color: active
                      ? 'var(--ink-on-accent)'
                      : answered
                        ? 'var(--success)'
                        : 'var(--ink-primary)',
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
            <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" />
            <span>Hijau menandakan soalan telah dijawab.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
