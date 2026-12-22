import React, { useState } from 'react';
import { CheckCircle2, FlaskConical, RotateCcw } from 'lucide-react';
import type { FormLevel } from '../../types/science';

export interface LabFrameProps {
  title: string;
  titleEn?: string;
  dlpMode?: boolean;
  form?: FormLevel;
  statusSlot?: React.ReactNode;
  onReset?: () => void;
  onComplete?: () => void;
  children: React.ReactNode;
}

const FORM_BADGE_STYLES: Record<FormLevel, { bg: string; color: string; label: string }> = {
  1: { bg: 'var(--theme-f1-soft)', color: 'var(--theme-f1)', label: 'Tingkatan 1' },
  2: { bg: 'var(--theme-f2-soft)', color: 'var(--theme-f2)', label: 'Tingkatan 2' },
  3: { bg: 'var(--theme-f3-soft)', color: 'var(--theme-f3)', label: 'Tingkatan 3' },
};

export function LabFrame({
  title,
  titleEn,
  dlpMode = false,
  form,
  statusSlot,
  onReset,
  onComplete,
  children,
}: LabFrameProps) {
  const [completed, setCompleted] = useState(false);

  const handleComplete = () => {
    setCompleted(true);
    onComplete?.();
  };

  const handleReset = () => {
    onReset?.();
  };

  const formStyle = form ? FORM_BADGE_STYLES[form] : null;

  return (
    <section
      aria-label={title}
      className="w-full min-w-0 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Lab Header */}
      <div
        className="flex flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              color: 'var(--accent-primary)',
            }}
          >
            <FlaskConical className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className="text-base sm:text-lg font-bold leading-snug"
                style={{ color: 'var(--ink-primary)' }}
              >
                {title}
              </h3>
              {formStyle && (
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: formStyle.bg,
                    color: formStyle.color,
                  }}
                >
                  {formStyle.label}
                </span>
              )}
            </div>
            {dlpMode && titleEn && (
              <p
                className="mt-0.5 text-xs sm:text-sm font-medium"
                style={{ color: 'var(--ink-muted)' }}
              >
                {titleEn}
              </p>
            )}
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
          {statusSlot && <div className="flex items-center">{statusSlot}</div>}

          {onReset && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Set Semula</span>
            </button>
          )}

          {onComplete && (
            <button
              type="button"
              onClick={handleComplete}
              title="Sahkan bahawa anda telah menjalankan simulasi dan mencatat pemerhatian eksperimen ini."
              aria-label={
                completed
                  ? 'Pemerhatian eksperimen telah disahkan'
                  : 'Sahkan pemerhatian eksperimen selepas menjalankan simulasi'
              }
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: completed ? 'var(--success-soft)' : 'var(--accent-primary)',
                color: completed ? 'var(--success)' : 'var(--ink-on-accent)',
                border: completed
                  ? '1px solid var(--success)'
                  : '1px solid transparent',
              }}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>
                {completed ? 'Pemerhatian Disahkan' : 'Sahkan Pemerhatian Eksperimen'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Lab Body */}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
