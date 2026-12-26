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
  GraduationCap,
  Lock,
  MessageCircle,
  Pencil,
  Printer,
  RotateCcw,
  ShieldCheck,
  Star,
  Swords,
  Target,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../data';
import { evaluateBadges, getReportCardSummary } from '../lib/badges';
import {
  computeChapterMastery,
  computeFormAverage,
  estimatePbdLevel,
  hasChapterAttempt,
} from '../lib/mastery';
import { getSmartNextAction } from '../lib/studyGuide';
import {
  buildParentWhatsappReport,
  computeRoadToAProgress,
  getScientistRank,
} from '../lib/tuition';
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
    prefs,
    progress,
    profiles,
    activeProfileId,
    switchProfile,
    addProfile,
    removeProfile,
    setStudentName,
    setSelectedForm,
    setDailyGoalTarget,
    exportBackup,
    importBackup,
    resetProgress,
    parentPinEnabled,
    enableParentPin,
    disableParentPin,
    checkParentPin,
  } = useApp();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.studentName);
  const [showAddProfile, setShowAddProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileForm, setNewProfileForm] = useState<FormLevel | 'all'>(1);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [currentPinForDisable, setCurrentPinForDisable] = useState('');
  const [resetPinInput, setResetPinInput] = useState('');
  const [pinStatus, setPinStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const scopedChapters =
    prefs.selectedForm === 'all'
      ? allChapters
      : allChapters.filter((ch) => ch.form === prefs.selectedForm);

  const overallReadiness = computeFormAverage(scopedChapters, progress.chapters);
  const masteredCount = scopedChapters.filter(
    (ch) => computeChapterMastery(progress.chapters[ch.id], ch) >= 82,
  ).length;

  const badges = evaluateBadges(progress, allChapters);
  const report = getReportCardSummary(progress, scopedChapters);
  const bestUasaPercent = progress.uasaHistory.reduce(
    (best, item) => Math.max(best, item.percent),
    0,
  );
  const pbdEstimate = estimatePbdLevel(
    overallReadiness,
    report.attemptedChaptersCount,
    bestUasaPercent,
  );
  const formLabel =
    prefs.selectedForm === 'all' ? 'Semua Tingkatan (T1-T3)' : `Tingkatan ${prefs.selectedForm}`;

  const gameEntries = Object.values(progress.gameProgress ?? {});
  const gameLevelsCleared = gameEntries.filter(
    (entry) => entry.bestStars > 0 || entry.completedDifficulties.length > 0,
  ).length;
  const gameTotalStars = gameEntries.reduce((sum, entry) => sum + (entry.bestStars || 0), 0);

  const handleAddProfile = () => {
    const res = addProfile(newProfileName, newProfileForm);
    if (!res.ok) {
      setStatusMessage({ ok: false, text: res.error ?? 'Gagal menambah profil.' });
      return;
    }
    setNewProfileName('');
    setShowAddProfile(false);
    setStatusMessage({ ok: true, text: 'Profil adik-beradik baharu berjaya ditambah.' });
  };

  const handleConfirmRemoveProfile = (profileId: string) => {
    const res = removeProfile(profileId);
    setConfirmRemoveId(null);
    if (!res.ok) {
      setStatusMessage({ ok: false, text: res.error ?? 'Gagal memadam profil.' });
      return;
    }
    setStatusMessage({ ok: true, text: 'Profil telah dipadam.' });
  };

  const whatsappReportText = buildParentWhatsappReport(progress, prefs, scopedChapters);
  const scientistRank = getScientistRank(progress.xp);
  const roadSummary = computeRoadToAProgress(scopedChapters, progress, prefs);

  const handleCopyWhatsappSummary = async () => {
    try {
      await navigator.clipboard.writeText(whatsappReportText);
      setStatusMessage({ ok: true, text: 'Ringkasan WhatsApp berjaya disalin.' });
    } catch {
      setStatusMessage({
        ok: false,
        text: 'Tidak dapat menyalin secara automatik. Sila cuba cetak laporan PDF.',
      });
    }
  };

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
    if (parentPinEnabled && !checkParentPin(resetPinInput.trim())) {
      setStatusMessage({
        ok: false,
        text: 'PIN Ibu Bapa tidak tepat. Kemajuan tidak dipadam.',
      });
      return;
    }
    resetProgress();
    setConfirmReset(false);
    setResetPinInput('');
    setNameDraft('Pelajar Hebat');
    setStatusMessage({ ok: true, text: 'Semua rekod kemajuan telah ditetapkan semula.' });
  };

  const handleEnablePin = () => {
    if (!/^\d{4}$/.test(newPin)) {
      setPinStatus({ ok: false, text: 'PIN mesti tepat 4 digit nombor (0-9).' });
      return;
    }
    if (newPin !== confirmNewPin) {
      setPinStatus({ ok: false, text: 'Pengesahan PIN tidak sepadan.' });
      return;
    }
    const ok = enableParentPin(newPin);
    if (!ok) {
      setPinStatus({ ok: false, text: 'Gagal menyimpan PIN Ibu Bapa pada pelayar ini.' });
      return;
    }
    setNewPin('');
    setConfirmNewPin('');
    setPinStatus({
      ok: true,
      text: 'PIN Ibu Bapa aktif. Tetapan AI luar & Reset Kemajuan kini dilindungi.',
    });
  };

  const handleDisablePin = () => {
    if (!disableParentPin(currentPinForDisable.trim())) {
      setPinStatus({ ok: false, text: 'PIN semasa tidak tepat. PIN kekal aktif.' });
      return;
    }
    setCurrentPinForDisable('');
    setResetPinInput('');
    setPinStatus({ ok: true, text: 'PIN Ibu Bapa telah dimatikan.' });
  };

  const groups: Array<{ form: FormLevel; label: string; chapters: Chapter[] }> = [
    { form: 1, label: 'Tingkatan 1', chapters: form1Chapters },
    { form: 2, label: 'Tingkatan 2', chapters: form2Chapters },
    { form: 3, label: 'Tingkatan 3', chapters: form3Chapters },
  ];
  const visibleGroups =
    prefs.selectedForm === 'all'
      ? groups
      : groups.filter((g) => g.form === prefs.selectedForm);
  const smartAction = getSmartNextAction(progress, prefs, allChapters);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <section
        aria-label="Cadangan langkah seterusnya untuk pelajar dan ibu bapa"
        className="no-print flex flex-col justify-between gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
            Cadangan Langkah Seterusnya (Untuk Pelajar &amp; Ibu Bapa)
          </p>
          <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            {smartAction.title}
          </h2>
          <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {smartAction.subtitle}
          </p>
        </div>
        <Link
          to={smartAction.to}
          className="pill-cta min-h-[44px] shrink-0 px-5 py-2.5 text-xs sm:text-sm"
        >
          <span>{smartAction.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </section>

      <section
        className="no-print space-y-4 rounded-3xl border p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                Penukar Profil Adik-Beradik ({profiles.length} / 5)
              </h2>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Simpan kemajuan berasingan untuk sehingga 5 pelajar pada peranti yang sama.
              </p>
            </div>
          </div>

          {profiles.length < 5 && (
            <button
              type="button"
              onClick={() => setShowAddProfile((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
              }}
            >
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah Profil</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {profiles.map((prof) => {
            const active = prof.id === activeProfileId;
            return (
              <div
                key={prof.id}
                className="flex items-center gap-1 rounded-full border p-1"
                style={{
                  backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                <button
                  type="button"
                  onClick={() => switchProfile(prof.id)}
                  aria-pressed={active}
                  className="min-h-[36px] rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                  }}
                >
                  {prof.name} · {prof.form === 'all' ? 'Semua' : `T${prof.form}`}
                </button>
                {profiles.length > 1 && confirmRemoveId !== prof.id && (
                  <button
                    type="button"
                    onClick={() => setConfirmRemoveId(prof.id)}
                    aria-label={`Padam profil ${prof.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                {confirmRemoveId === prof.id && (
                  <div className="flex items-center gap-1 pr-1 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => handleConfirmRemoveProfile(prof.id)}
                      className="rounded-full px-2 py-0.5"
                      style={{ backgroundColor: 'var(--danger)', color: 'var(--ink-on-accent)' }}
                    >
                      Padam
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveId(null)}
                      className="rounded-full px-2 py-0.5"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {showAddProfile && (
          <div
            className="flex flex-wrap items-end gap-3 rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="min-w-[180px] flex-1">
              <label htmlFor="new-profile-name" className="block text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Nama Pelajar
              </label>
              <input
                id="new-profile-name"
                type="text"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="Contoh: Aina / Amir"
                className="mt-1 min-h-[40px] w-full rounded-xl border px-3 text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <div>
              <label htmlFor="new-profile-form" className="block text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Tingkatan
              </label>
              <select
                id="new-profile-form"
                value={String(newProfileForm)}
                onChange={(e) => {
                  const val = e.target.value;
                  setNewProfileForm(val === 'all' ? 'all' : (Number(val) as FormLevel));
                }}
                className="mt-1 min-h-[40px] rounded-xl border px-3 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                <option value="1">Tingkatan 1</option>
                <option value="2">Tingkatan 2</option>
                <option value="3">Tingkatan 3</option>
                <option value="all">Semua (T1-T3)</option>
              </select>
            </div>
            <button
              type="button"
              onClick={handleAddProfile}
              className="pill-cta min-h-[40px] px-4 py-2 text-xs"
            >
              Simpan Profil
            </button>
          </div>
        )}
      </section>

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
                className="no-print inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold"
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
            <div className="no-print flex flex-wrap items-center gap-2">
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
            Skop aktif: <strong>{formLabel}</strong>. Pantau pencapaian Sains KSSM, anggaran PBD dan koleksi lencana tanpa akaun.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cetak / Simpan PDF Laporan</span>
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(whatsappReportText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-cta min-h-[40px] px-3.5 py-2 text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kongsi ke WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => void handleCopyWhatsappSummary()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-primary)',
            }}
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Salin Teks WhatsApp</span>
          </button>
          <span
            className="tabular-nums inline-flex min-h-[40px] items-center rounded-full border px-3 py-1.5 text-xs font-extrabold"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-forest)',
            }}
          >
            {scientistRank.title} · {roadSummary.bossesDefeated}/{scopedChapters.length} Boss
          </span>
        </div>

        <div className="no-print flex w-full flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
            <GraduationCap className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>Tingkatan Aktif:</span>
          </span>
          {([1, 2, 3, 'all'] as const).map((lvl) => {
            const active = prefs.selectedForm === lvl;
            return (
              <button
                key={String(lvl)}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedForm(lvl)}
                className="rounded-full border px-3 py-1 text-xs font-extrabold transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
                }}
              >
                {lvl === 'all' ? 'Semua' : `Tingkatan ${lvl}`}
              </button>
            );
          })}
          <span className="mx-1 hidden h-4 w-px sm:inline-block" style={{ backgroundColor: 'var(--border-subtle)' }} aria-hidden="true" />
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

      <section
        className="rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
                Anggaran Tahap Penguasaan PBD (TP1 - TP6)
              </div>
              <h2 className="mt-0.5 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                TP{pbdEstimate.level}: {pbdEstimate.label}
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {pbdEstimate.description}
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl border px-5 py-3 text-center"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="tabular-nums text-3xl font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              TP{pbdEstimate.level}
            </div>
            <div className="tabular-nums text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              {report.attemptedChaptersCount} / {scopedChapters.length} bab dicuba
            </div>
          </div>
        </div>
        <p className="mt-3 rounded-xl border px-3 py-2 text-xs font-semibold" style={{ backgroundColor: 'var(--accent-gold-soft)', borderColor: 'var(--accent-gold)', color: 'var(--ink-primary)' }}>
          Anggaran kendiri berdasarkan latihan aplikasi, bukan gred rasmi guru sekolah.
        </p>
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
            Bab Skor A: {masteredCount} / {scopedChapters.length}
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
            <span>Bab Perlu Ulang Kaji ({report.weakChapters.length})</span>
          </div>
          {report.weakChapters.length === 0 ? (
            <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Tiada bab yang bertanda lemah atau perlu ulang kaji buat masa ini.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {report.weakChapters.slice(0, 5).map(({ chapter, mastery }) => (
                <Link
                  key={chapter.id}
                  to={`/bab/${chapter.id}`}
                  className="flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--danger-soft)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span className="truncate">
                    T{chapter.form} Bab {chapter.number}: {chapter.title}
                  </span>
                  <span className="tabular-nums ml-2 inline-flex shrink-0 items-center gap-1" style={{ color: 'var(--danger)' }}>
                    {mastery}% <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div
            className="mt-4 rounded-2xl border p-3.5 text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <div className="font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Bab Belum Dimulakan: {report.unattemptedChaptersCount} bab
            </div>
            <p className="mt-0.5 leading-relaxed">
              Bab yang belum pernah dicuba diasingkan supaya anak tidak berasa terbeban atau
              dilabel lemah secara tidak adil.
            </p>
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
            Peta Penguasaan {scopedChapters.length} Bab ({formLabel})
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            <span>Belum Mula (0%)</span>
            <span style={{ color: 'var(--accent-primary)' }}>Sedang Belajar</span>
            <span style={{ color: 'var(--accent-gold)' }}>Sederhana (40-81%)</span>
            <span style={{ color: 'var(--success)' }}>Cemerlang (&gt;=82%)</span>
          </div>
        </div>

        <div className="space-y-5">
          {visibleGroups.map((grp) => (
            <div key={grp.form}>
              <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {grp.label} ({grp.chapters.length} Bab)
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                {grp.chapters.map((ch) => {
                  const m = computeChapterMastery(progress.chapters[ch.id], ch);
                  const attempted = hasChapterAttempt(progress.chapters[ch.id]);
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
                          {attempted ? `${m}%` : 'Belum'}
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
        className="no-print space-y-4 rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: parentPinEnabled ? 'var(--success-soft)' : 'var(--accent-primary-soft)',
                color: parentPinEnabled ? 'var(--success)' : 'var(--accent-primary)',
              }}
            >
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                PIN Ibu Bapa (4 Digit · Pilihan)
              </h2>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Kunci tetapan penyedia AI luar dalam SainsBot dan minta pengesahan PIN sebelum Reset Kemajuan. PIN disimpan dalam bentuk cincang (hash) pada pelayar ini sahaja.
              </p>
            </div>
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-extrabold"
            style={{
              backgroundColor: parentPinEnabled ? 'var(--success-soft)' : 'var(--bg-muted)',
              color: parentPinEnabled ? 'var(--success)' : 'var(--ink-muted)',
            }}
          >
            {parentPinEnabled ? 'Aktif' : 'Tidak Aktif'}
          </span>
        </div>

        {pinStatus && (
          <div
            className="rounded-2xl border p-3 text-xs font-semibold"
            style={{
              backgroundColor: pinStatus.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
              borderColor: pinStatus.ok ? 'var(--success)' : 'var(--danger)',
              color: pinStatus.ok ? 'var(--success)' : 'var(--danger)',
            }}
          >
            {pinStatus.text}
          </div>
        )}

        {!parentPinEnabled ? (
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="parent-pin-new" className="block text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                PIN Baharu (4 digit)
              </label>
              <input
                id="parent-pin-new"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="****"
                className="mt-1 min-h-[40px] w-28 rounded-xl border px-3 text-sm font-bold tracking-widest"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <div>
              <label htmlFor="parent-pin-confirm" className="block text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Sahkan PIN
              </label>
              <input
                id="parent-pin-confirm"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={confirmNewPin}
                onChange={(e) => setConfirmNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="****"
                className="mt-1 min-h-[40px] w-28 rounded-xl border px-3 text-sm font-bold tracking-widest"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleEnablePin}
              className="pill-cta min-h-[40px] px-4 py-2 text-xs"
            >
              Aktifkan PIN Ibu Bapa
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="parent-pin-disable" className="block text-xs font-bold" style={{ color: 'var(--ink-primary)' }}>
                Masukkan PIN Semasa untuk Matikan
              </label>
              <input
                id="parent-pin-disable"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={currentPinForDisable}
                onChange={(e) => setCurrentPinForDisable(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="****"
                className="mt-1 min-h-[40px] w-32 rounded-xl border px-3 text-sm font-bold tracking-widest"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleDisablePin}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold"
              style={{
                backgroundColor: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              Matikan PIN
            </button>
          </div>
        )}
      </section>

      <section
        className="no-print space-y-4 rounded-3xl border p-5 sm:p-6"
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
              {parentPinEnabled && (
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={resetPinInput}
                  onChange={(e) => setResetPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="PIN 4 digit"
                  aria-label="Sahkan PIN Ibu Bapa untuk Reset Kemajuan"
                  className="w-28 rounded-full border px-3 py-1.5 text-xs font-bold tracking-widest"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--danger)',
                    color: 'var(--ink-primary)',
                  }}
                />
              )}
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
                onClick={() => {
                  setConfirmReset(false);
                  setResetPinInput('');
                }}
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
