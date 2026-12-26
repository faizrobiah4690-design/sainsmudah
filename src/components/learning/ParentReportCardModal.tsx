import { CheckCircle2, Copy, MessageCircle, Printer, Shield, Star, Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildParentWhatsappReport,
  computeRoadToAProgress,
  getScientistRank,
} from '../../lib/tuition';
import type { AppPreferences, Chapter, UserProgress } from '../../types/science';
import { getToneColors, ScientistAvatarIcon } from './ScientistAvatarIcon';

interface ParentReportCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  prefs: AppPreferences;
  scopedChapters: Chapter[];
}

export function ParentReportCardModal({
  isOpen,
  onClose,
  progress,
  prefs,
  scopedChapters,
}: ParentReportCardModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rank = getScientistRank(progress.xp);
  const rankTone = getToneColors(rank.badgeTone);
  const road = computeRoadToAProgress(scopedChapters, progress, prefs);
  const whatsappText = buildParentWhatsappReport(progress, prefs, scopedChapters);
  const waHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="parent-report-title"
        className="w-full max-w-lg rounded-3xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: rankTone.bg,
                borderColor: rankTone.fg,
                color: rankTone.fg,
              }}
            >
              <ScientistAvatarIcon avatarId={progress.equippedAvatar} className="h-6 w-6" />
            </span>
            <div>
              <h2
                id="parent-report-title"
                className="text-lg font-extrabold"
                style={{ color: 'var(--ink-primary)' }}
              >
                Laporan Kemajuan Ibu Bapa
              </h2>
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                {progress.studentName} · {rank.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup laporan ibu bapa"
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div
            className="rounded-2xl border p-3 text-center"
            style={{
              backgroundColor: 'var(--bg-mint)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              Gred Anggaran
            </div>
            <div className="tabular-nums mt-0.5 text-2xl font-extrabold" style={{ color: 'var(--accent-primary)' }}>
              {road.projectedGrade.grade}
            </div>
            <div className="tabular-nums text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>
              {road.readinessPercent}%
            </div>
          </div>

          <div
            className="rounded-2xl border p-3 text-center"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Trophy className="mx-auto h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <div className="tabular-nums mt-1 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {road.masteredChapters}/{scopedChapters.length}
            </div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              Bab Skor A
            </div>
          </div>

          <div
            className="rounded-2xl border p-3 text-center"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Shield className="mx-auto h-4 w-4" style={{ color: 'var(--theme-f2)' }} aria-hidden="true" />
            <div className="tabular-nums mt-1 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {road.bossesDefeated}/{scopedChapters.length}
            </div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              Boss Tewas
            </div>
          </div>

          <div
            className="rounded-2xl border p-3 text-center"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Star className="mx-auto h-4 w-4" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            <div className="tabular-nums mt-1 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {road.totalStars}/{road.maxStars}
            </div>
            <div className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
              Bintang
            </div>
          </div>
        </div>

        <pre
          className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-2xl border p-3.5 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-muted)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-primary)',
            fontFamily: 'var(--font-body)',
          }}
        >
          {whatsappText}
        </pre>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-cta min-h-[42px] justify-center px-3 py-2 text-xs"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Kongsi WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-extrabold transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-primary)',
            }}
          >
            {copied ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Disalin!' : 'Salin Teks'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-extrabold transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Cetak / PDF</span>
          </button>
        </div>

        <p className="mt-3 text-center text-[11px]" style={{ color: 'var(--ink-muted)' }}>
          Semua data disimpan tempatan di pelayar ini tanpa akaun. Bukan gred rasmi sekolah atau KPM.
        </p>
      </div>
    </div>
  );
}
