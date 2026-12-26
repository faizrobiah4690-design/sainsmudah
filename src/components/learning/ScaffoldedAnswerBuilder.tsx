import { Check, ChevronDown, ChevronUp, Coins, Lightbulb, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildScaffoldedPromptData } from '../../lib/tuition';
import type { QuizQuestion } from '../../types/science';

export interface ScaffoldedAnswerBuilderProps {
  question: QuizQuestion;
  value: string;
  onChange: (next: string) => void;
  disabled: boolean;
  submitted: boolean;
  defaultGuided?: boolean;
  hintTokens: number;
  onUseHintToken: () => boolean;
  onSubmit: () => void;
}

export function ScaffoldedAnswerBuilder({
  question,
  value,
  onChange,
  disabled,
  submitted,
  defaultGuided = true,
  hintTokens,
  onUseHintToken,
  onSubmit,
}: ScaffoldedAnswerBuilderProps) {
  const [guided, setGuided] = useState(defaultGuided);
  const [showFormula, setShowFormula] = useState(false);
  const [revealedKeywords, setRevealedKeywords] = useState<string[]>([]);
  const [tokenMessage, setTokenMessage] = useState<string | null>(null);

  const scaffold = useMemo(() => buildScaffoldedPromptData(question), [question]);

  const lowerValue = value.toLowerCase();

  const handleInsertChip = (chip: string) => {
    if (disabled || submitted) return;
    const trimmed = value.trimEnd();
    const needsSpace = trimmed.length > 0 && !trimmed.endsWith('(');
    const next = trimmed.length === 0 ? chip : `${trimmed}${needsSpace ? ' ' : ''}${chip}`;
    onChange(next);
  };

  const handleRevealOneKeyword = () => {
    if (disabled || submitted) return;
    const nextHidden = scaffold.canonicalKeywords.find(
      (kw) =>
        !lowerValue.includes(kw.toLowerCase()) &&
        !revealedKeywords.some((r) => r.toLowerCase() === kw.toLowerCase()),
    );
    if (!nextHidden) {
      setTokenMessage('Semua kata kunci utama sudah ada atau telah dibuka.');
      return;
    }
    const used = onUseHintToken();
    if (!used) {
      setTokenMessage('Token petunjuk habis. Kumpul syiling & tukar di Kedai & Pangkat.');
      return;
    }
    setRevealedKeywords((prev) => [...prev, nextHidden]);
    setTokenMessage(`Kata kunci dibuka: "${nextHidden}"`);
  };

  return (
    <div className="mt-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex rounded-full border p-1"
          style={{
            backgroundColor: 'var(--bg-muted)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <button
            type="button"
            disabled={submitted}
            aria-pressed={guided}
            onClick={() => setGuided(true)}
            className="min-h-[34px] rounded-full px-3 py-1 text-xs font-extrabold transition-colors disabled:opacity-70"
            style={{
              backgroundColor: guided ? 'var(--accent-primary)' : 'transparent',
              color: guided ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
            }}
          >
            Mod Bantu (Disyorkan)
          </button>
          <button
            type="button"
            disabled={submitted}
            aria-pressed={!guided}
            onClick={() => setGuided(false)}
            className="min-h-[34px] rounded-full px-3 py-1 text-xs font-extrabold transition-colors disabled:opacity-70"
            style={{
              backgroundColor: !guided ? 'var(--accent-primary)' : 'transparent',
              color: !guided ? 'var(--ink-on-accent)' : 'var(--ink-secondary)',
            }}
          >
            Mod Peperiksaan
          </button>
        </div>

        {guided && !submitted && (
          <button
            type="button"
            onClick={() => setShowFormula((v) => !v)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-colors"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
            }}
          >
            <Lightbulb className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            <span>Formula Jawapan 3-Langkah</span>
            {showFormula ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {guided && showFormula && (
        <div
          className="rounded-xl border p-3 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            borderColor: 'var(--accent-gold)',
            color: 'var(--ink-primary)',
          }}
        >
          <p className="font-extrabold">Formula Jawapan Skor A:</p>
          <p className="mt-1">
            1. <strong>Fakta</strong> (jawab terus soalan) -&gt; 2. <strong>Sebab</strong> (guna
            &quot;kerana&quot;) -&gt; 3. <strong>Kesan</strong> (guna &quot;menyebabkan&quot;).
          </p>
          {scaffold.hasKpsContext && (
            <p className="mt-1.5 font-semibold" style={{ color: 'var(--accent-forest)' }}>
              Tip KPS: Nyatakan parameter + objek dengan jelas (contoh: PM = jisim objek, PB = isi
              padu air).
            </p>
          )}
        </div>
      )}

      {guided && (
        <div
          className="space-y-2.5 rounded-xl border p-3.5"
          style={{
            backgroundColor: 'var(--bg-mint)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase" style={{ color: 'var(--accent-primary)' }}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Rangka Ayat Berpandu</span>
            </div>
            <p className="mt-1 text-xs font-semibold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
              {scaffold.sentenceFrame}
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Tekan Kata Kunci Pemeriksa:
              </span>
              {!submitted && (
                <button
                  type="button"
                  onClick={handleRevealOneKeyword}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Coins className="h-3 w-3" aria-hidden="true" />
                  <span className="tabular-nums">Buka 1 Kata Kunci (Token: {hintTokens})</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {scaffold.keywordChips.map((chip) => {
                const used = lowerValue.includes(chip.toLowerCase());
                const isSpotlight = revealedKeywords.some(
                  (r) => r.toLowerCase() === chip.toLowerCase(),
                );
                return (
                  <button
                    key={chip}
                    type="button"
                    disabled={disabled || submitted}
                    onClick={() => handleInsertChip(chip)}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-colors disabled:opacity-75"
                    style={{
                      backgroundColor: used
                        ? 'var(--success-soft)'
                        : isSpotlight
                          ? 'var(--accent-gold-soft)'
                          : 'var(--bg-surface)',
                      borderColor: used
                        ? 'var(--success)'
                        : isSpotlight
                          ? 'var(--accent-gold)'
                          : 'var(--border-subtle)',
                      color: used
                        ? 'var(--success)'
                        : isSpotlight
                          ? 'var(--accent-gold)'
                          : 'var(--ink-primary)',
                    }}
                  >
                    {used && <Check className="h-3 w-3" aria-hidden="true" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>

            {tokenMessage && (
              <p className="mt-1.5 text-[11px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                {tokenMessage}{' '}
                {hintTokens === 0 && (
                  <Link
                    to="/kedai"
                    className="font-extrabold underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Buka Kedai &amp; Pangkat
                  </Link>
                )}
              </p>
            )}
          </div>
        </div>
      )}

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled || submitted}
        rows={3}
        placeholder={
          guided
            ? 'Tekan cip kata kunci di atas atau taip ayat penuh anda di sini...'
            : 'Taip jawapan anda dengan kata kunci sains yang tepat...'
        }
        className="w-full rounded-xl border p-3 text-sm leading-relaxed"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-strong)',
          color: 'var(--ink-primary)',
        }}
      />

      {!submitted && (
        <button
          type="button"
          disabled={disabled || value.trim().length < 2}
          onClick={onSubmit}
          className="min-h-[42px] rounded-xl px-4 py-2 text-sm font-extrabold transition-opacity disabled:opacity-50"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--ink-on-accent)',
          }}
        >
          Semak Kata Kunci Pemeriksa
        </button>
      )}
    </div>
  );
}
