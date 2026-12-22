import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Copy,
  Download,
  Flame,
  Gamepad2,
  Lock,
  Pencil,
  RotateCcw,
  Star,
  Swords,
  Target,
  Trash2,
  Upload,
} from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../data';
import { evaluateBadges, getReportCardSummary } from '../lib/badges';
import { computeChapterMastery, computeFormAverage } from '../lib/mastery';
import type { Chapter, FormLevel } from '../types/science';

function getHeatmapTone(mastery: number): { bg: string; border: string; color: string } {
  if (mastery >= 82) {
    return {
      bg: 'var(--success-soft)',
      border: 'var(--success)',
      color: 'var(--success)',
    };
  }
  if (mastery >= 40) {
    return {
      bg: 'var(--accent-gold-soft)',
      border: 'var(--accent-gold)',
      color: 'var(--accent-gold)',
    };
  }
  if (mastery > 0) {
    return {
      bg: 'var(--accent-primary-soft)',
      border: 'var(--accent-primary)',
      color: 'var(--accent-primary)',
    };
  }
  return {
    bg: 'var(--bg-canvas)',
    border: 'var(--border-subtle)',
    color: 'var(--ink-muted)',
  };
}

export function ProgressPage() {
  const {
    progress,
    setStudentName,
    setDailyGoalTarget,
    exportBackup,
    importBackup,
    resetProgress,
  } = useApp();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.studentName);
  const [pasteText, setPasteText] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const overallReadiness = computeFormAverage(allChapters, progress.chapters);
  const masteredCount = allChapters.filter(
    (ch) => computeChapterMastery(progress.chapters[ch.id], ch) >= 82,
  ).length;

  const badges = evaluateBadges(progress, allChapters);
  const report = getReportCardSummary(progress, allChapters);
  const gameEntries = Object.values(progress.gameProgress ?? {});
  const gameLevelsCleared = gameEntries.filter(
    (entry) => entry.bestStars > 0 || entry.completedDifficulties.length > 0,
  ).length;
  const gameTotalStars = gameEntries.reduce((sum, entry) => sum + (entry.bestStars || 0), 0);

  const handleSaveName = () => {
    setStudentName(nameDraft);
    setEditingName(false);
    setStatusMessage({ ok: true, text: 'Nama pelajar dikemas kini.' });
  };

  const handleDownloadJson = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `sainsmudah-sandaran-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatusMessage({ ok: true, text: 'Fail sandaran JSON berjaya dimuat turun.' });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportBackup());
      setStatusMessage({ ok: true, text: 'Teks JSON disalin ke papan keratan.' });
    } catch {
      setStatusMessage({
        ok: false,
        text: 'Tidak dapat menyalin secara automatik. Gunakan butang Muat Turun JSON.',
      });
    }
  };

  const handleFileImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importBackup(text);
      if (res.ok) {
        setStatusMessage({ ok: true, text: 'Kemajuan daripada fail JSON berjaya dipulihkan.' });
      } else {
        setStatusMessage({ ok: false, text: res.error });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasteImport = () => {
    const res = importBackup(pasteText);
    if (res.ok) {
      setPasteText('');
      setStatusMessage({ ok: true, text: 'Kemajuan daripada teks JSON berjaya dipulihkan.' });
    } else {
      setStatusMessage({ ok: false, text: res.error });
    }
  };

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
    setNameDraft('Pelajar Hebat');
    setStatusMessage({ ok: true, text: 'Semua rekod kemajuan telah ditetapkan semula.' });
  };

  const groups: Array<{ form: FormLevel; label: string; chapters: Chapter[] }> = [
    { form: 1, label: 'Tingkatan 1', chapters: form1Chapters },
    { form: 2, label: 'Tingkatan 2', chapters: form2Chapters },
    { form: 3, label: 'Tingkatan 3', chapters: form3Chapters },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <section
        className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-6"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="space-y-1.5">
          {!editingName ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                Kad Laporan: {progress.studentName}
              </h1>
              <button
                type="button"
                onClick={() => {
                  setNameDraft(progress.studentName);
                  setEditingName(true);
                }}
                aria-label="Ubah nama pelajar"
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>Tukar Nama</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                aria-label="Nama pelajar baharu"
                className="rounded-full border px-3.5 py-1.5 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
              <button
                type="button"
                onClick={handleSaveName}
                className="pill-cta px-4 py-1.5 text-xs"
              >
                Simpan
              </button>
            </div>
          )}
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Pantau pencapaian Sains KSSM, koleksi lencana, serta kekuatan dan bab yang perlu dibaiki tanpa akaun.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
            <Target className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>Sasaran Harian:</span>
          </span>
          {[3, 5, 10].map((target) => {
            const active = progress.dailyGoalTarget === target;
            return (
              <button
                key={target}
                type="button"
                onClick={() => setDailyGoalTarget(target)}
                className="tabular-nums rounded-full border px-3 py-1 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {target} / hari
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Kesediaan</div>
          <div className="tabular-nums mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--accent-primary)' }}>
            {overallReadiness}%
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>Sasaran Gred A: 82%</p>
        </div>

        <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            <Coins className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            <span>Syiling Sains</span>
          </div>
          <div className="tabular-nums mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--accent-gold)' }}>
            {progress.coins}
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>Daripada nota, kuiz &amp; bot</p>
        </div>

        <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            <Award className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>Jumlah XP</span>
          </div>
          <div className="tabular-nums mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            {progress.xp} XP
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>Gred terbaik UASA: {report.bestUasaGrade}</p>
        </div>

        <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            <Flame className="h-4 w-4" style={{ color: 'var(--theme-f3)' }} aria-hidden="true" />
            <span>Streak Harian</span>
          </div>
          <div className="tabular-nums mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            {progress.streakDays} hari
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
            {progress.lastActiveDate ? `Aktif: ${progress.lastActiveDate}` : 'Mula belajar hari ini'}
          </p>
        </div>

        <div className="rounded-2xl border p-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            <Swords className="h-4 w-4" style={{ color: 'var(--accent-bot)' }} aria-hidden="true" />
            <span>Menang Bot</span>
          </div>
          <div className="tabular-nums mt-1.5 text-2xl font-extrabold" style={{ color: 'var(--accent-bot)' }}>
            {progress.battlesWon}
          </div>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
            Bab Skor A: {masteredCount} / {allChapters.length || 32}
          </p>
        </div>
      </section>

      <section
        className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-5"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--ink-on-accent)',
            }}
          >
            <Gamepad2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Rekod Arked 7 Permainan Sains
            </h2>
            <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs font-bold" style={{ color: 'var(--ink-secondary)' }}>
              <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {gameLevelsCleared} / 77 Level Selesai
              </span>
              <span className="tabular-nums inline-flex items-center gap-1" style={{ color: 'var(--accent-gold)' }}>
                <Star className="h-3.5 w-3.5" style={{ fill: 'var(--accent-gold)' }} aria-hidden="true" />
                {gameTotalStars} / 231 Bintang
              </span>
            </div>
          </div>
        </div>
        <Link to="/permainan" className="pill-cta px-4 py-2 text-xs">
          <span>Buka Arked Permainan</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div
          className="rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: 'var(--success)' }}>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Kekuatan Anda (&gt;= 70%)</span>
          </div>
          {report.strongChapters.length === 0 ? (
            <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Belum ada bab melepasi 70%. Teruskan membaca nota dan menjawab latihan bab untuk memenuhkan senarai kekuatan!
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {report.strongChapters.map(({ chapter, mastery }) => (
                <Link
                  key={chapter.id}
                  to={`/bab/${chapter.id}`}
                  className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--success-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span className="truncate">
                    T{chapter.form} Bab {chapter.number}: {chapter.title}
                  </span>
                  <span className="tabular-nums ml-2 shrink-0" style={{ color: 'var(--success)' }}>
                    {mastery}%
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div
          className="rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: 'var(--theme-f3)' }}>
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            <span>Keutamaan Untuk Dibaiki (&lt; 60%)</span>
          </div>
          <div className="mt-3 space-y-2">
            {report.weakChapters.slice(0, 5).map(({ chapter, mastery }) => (
              <Link
                key={chapter.id}
                to={`/bab/${chapter.id}`}
                className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <span className="truncate">
                  T{chapter.form} Bab {chapter.number}: {chapter.title}
                </span>
                <span className="tabular-nums ml-2 inline-flex shrink-0 items-center gap-1" style={{ color: 'var(--accent-primary)' }}>
                  {mastery}% <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="space-y-4 rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Bilik Lencana Pencapaian ({report.earnedBadgesCount} / {badges.length})
            </h2>
            <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
              Lencana terbuka secara automatik apabila anda belajar, bereksperimen dan menang cabaran.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex flex-col justify-between rounded-2xl border p-4"
              style={{
                backgroundColor: badge.earned ? 'var(--bg-mint)' : 'var(--bg-canvas)',
                borderColor: badge.earned ? 'var(--border-strong)' : 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: badge.earned ? 'var(--accent-primary)' : 'var(--bg-muted)',
                      color: badge.earned ? 'var(--ink-on-accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {badge.earned ? (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <span
                    className="tabular-nums text-[11px] font-extrabold"
                    style={{ color: badge.earned ? 'var(--accent-primary)' : 'var(--ink-muted)' }}
                  >
                    {badge.progressText}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                  {badge.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="space-y-5 rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Peta Penguasaan 32 Bab
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            <span>Belum Mula (0%)</span>
            <span style={{ color: 'var(--accent-primary)' }}>Sedang Belajar</span>
            <span style={{ color: 'var(--accent-gold)' }}>Sederhana (40-81%)</span>
            <span style={{ color: 'var(--success)' }}>Cemerlang (&gt;=82%)</span>
          </div>
        </div>

        <div className="space-y-5">
          {groups.map((grp) => (
            <div key={grp.form}>
              <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {grp.label} ({grp.chapters.length} Bab)
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                {grp.chapters.map((ch) => {
                  const m = computeChapterMastery(progress.chapters[ch.id], ch);
                  const tone = getHeatmapTone(m);
                  return (
                    <Link
                      key={ch.id}
                      to={`/bab/${ch.id}`}
                      className="rounded-2xl border p-3 transition-colors"
                      style={{
                        backgroundColor: tone.bg,
                        borderColor: tone.border,
                      }}
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold">
                        <span style={{ color: tone.color }}>Bab {ch.number}</span>
                        <span className="tabular-nums" style={{ color: tone.color }}>
                          {m}%
                        </span>
                      </div>
                      <div className="mt-1 truncate text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {ch.title}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Sejarah Simulator UASA
        </h2>
        {progress.uasaHistory.length === 0 ? (
          <p className="mt-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
            Belum ada rekod ujian UASA. Cuba Simulator UASA untuk mengukur gred semasa anda.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-2xl border" style={{ borderColor: 'var(--border-subtle)' }}>
            <table className="w-full text-left text-xs sm:text-sm">
              <thead style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}>
                <tr>
                  <th className="px-3 py-2.5 font-bold">Tarikh</th>
                  <th className="px-3 py-2.5 font-bold">Skop</th>
                  <th className="px-3 py-2.5 font-bold">Markah</th>
                  <th className="px-3 py-2.5 font-bold">Peratus</th>
                  <th className="px-3 py-2.5 font-bold">Gred</th>
                </tr>
              </thead>
              <tbody>
                {progress.uasaHistory.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    <td className="tabular-nums px-3 py-2.5">{item.date}</td>
                    <td className="px-3 py-2.5">
                      {item.formFilter === 'all' ? 'Campuran (T1-T3)' : `Tingkatan ${item.formFilter}`}
                    </td>
                    <td className="tabular-nums px-3 py-2.5 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {item.score} / {item.maxScore}
                    </td>
                    <td className="tabular-nums px-3 py-2.5 font-bold">{item.percent}%</td>
                    <td className="px-3 py-2.5">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                        style={{
                          backgroundColor:
                            item.grade === 'A' ? 'var(--success-soft)' : 'var(--accent-primary-soft)',
                          color: item.grade === 'A' ? 'var(--success)' : 'var(--accent-primary)',
                        }}
                      >
                        Gred {item.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section
        className="space-y-4 rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div>
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Sandaran &amp; Pemulihan JSON (Pindah Peranti)
          </h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Muat turun fail JSON untuk menyimpan kemajuan anda atau memindahkannya ke telefon atau komputer lain.
          </p>
        </div>

        {statusMessage && (
          <div
            className="rounded-2xl border p-3 text-sm font-semibold"
            style={{
              backgroundColor: statusMessage.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
              borderColor: statusMessage.ok ? 'var(--success)' : 'var(--danger)',
              color: statusMessage.ok ? 'var(--success)' : 'var(--danger)',
            }}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="pill-cta px-4 py-2.5 text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Muat Turun Sandaran JSON</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Salin Teks JSON</span>
          </button>

          <label
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Muat Naik Fail JSON</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileImport}
              className="sr-only"
            />
          </label>
        </div>

        <div className="space-y-2 pt-2">
          <label htmlFor="paste-json" className="block text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>
            Atau Tampal Teks Sandaran JSON di Sini
          </label>
          <textarea
            id="paste-json"
            rows={3}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder='{"app":"SainsMudah","version":1,...}'
            className="w-full rounded-2xl border p-3 font-mono text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          />
          <button
            type="button"
            disabled={pasteText.trim().length === 0}
            onClick={handlePasteImport}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold disabled:opacity-50"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pulihkan Dari Teks JSON</span>
          </button>
        </div>

        <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold"
              style={{
                backgroundColor: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tetapkan Semula Semua Kemajuan</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold" style={{ color: 'var(--danger)' }}>
                Pasti mahu memadam semua XP, syiling dan lencana di peranti ini?
              </span>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-full px-3.5 py-1.5 text-xs font-extrabold"
                style={{
                  backgroundColor: 'var(--danger)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                Ya, Padam Semua
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-full border px-3.5 py-1.5 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
