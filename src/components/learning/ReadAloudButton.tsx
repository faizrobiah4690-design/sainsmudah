import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';

interface ReadAloudButtonProps {
  text: string;
  lang?: string;
  label?: string;
  compact?: boolean;
}

function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function ReadAloudButton({
  text,
  lang = 'ms-MY',
  label = 'Baca',
  compact = false,
}: ReadAloudButtonProps) {
  const [supported] = useState<boolean>(() => isSpeechSupported());
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (isSpeechSupported()) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (isSpeaking && isSpeechSupported()) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, lang]);

  if (!supported) {
    return null;
  }

  const handleToggle = () => {
    if (!isSpeechSupported()) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const cleanText = text.trim();
    if (!cleanText) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang;
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSpeaking}
      aria-label={isSpeaking ? `Hentikan bacaan ${label}` : `${label} kuat`}
      title={isSpeaking ? 'Hentikan bacaan' : `${label} kuat`}
      className={`no-print inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full border text-xs font-semibold transition-colors ${
        compact ? 'min-w-[36px] px-2.5' : 'px-3 py-1.5'
      }`}
      style={{
        borderColor: isSpeaking ? 'var(--accent-primary)' : 'var(--border-subtle)',
        backgroundColor: isSpeaking ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
        color: isSpeaking ? 'var(--accent-primary)' : 'var(--ink-secondary)',
      }}
    >
      {isSpeaking ? (
        <Square className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {!compact && <span>{isSpeaking ? 'Henti' : label}</span>}
    </button>
  );
}
