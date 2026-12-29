import { ArrowRight, CheckCircle2, Lightbulb, RotateCcw, Star, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { playGameFeel } from '../../lib/gameFeel';
import {
  buildRescueMission,
  checkBuiltAnswer,
  checkNumberAnswer,
  FOUNDATION_SKILLS,
  type FoundationChallenge,
} from '../../lib/rescueMission';
import { ReadAloudButton } from './ReadAloudButton';

type Phase = 'answering' | 'hint' | 'revealed' | 'done';

export function RescueMission() {
  const { progress, recordFoundationResult, recordRescueMissionComplete } = useApp();
  const missionCount = progress.rescueMissionsCompleted ?? 0;
  const [run, setRun] = useState(0);
  const challenges = useMemo(
    () => buildRescueMission(progress.foundationSkills, missionCount + run, `rescue-${missionCount + run}`),
    // Mission is fixed for the run; progress changes during it must not reshuffle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [run],
  );
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [picked, setPicked] = useState<number | null>(null);
  const [numberValue, setNumberValue] = useState('');
  const [built, setBuilt] = useState<string[]>([]);
  const [firstTryWins, setFirstTryWins] = useState(0);
  const [corrections, setCorrections] = useState(0);
  const [finished, setFinished] = useState(false);

  const challenge: FoundationChallenge | undefined = challenges[index];

  const resetChallengeState = () => {
    setPhase('answering');
    setPicked(null);
    setNumberValue('');
    setBuilt([]);
  };

  const handleCorrect = (corrected: boolean) => {
    if (!challenge) return;
    playGameFeel('correct');
    recordFoundationResult(challenge.skill, !corrected, corrected);
    if (corrected) setCorrections((c) => c + 1);
    else setFirstTryWins((c) => c + 1);
    setPhase('done');
  };

  const handleWrong = () => {
    playGameFeel('retry');
    if (phase === 'answering') {
      setPhase('hint');
      setPicked(null);
      setBuilt([]);
    } else if (phase === 'hint') {
      setPhase('revealed');
    }
  };

  const submitChoice = (idx: number) => {
    if (!challenge || phase === 'done' || phase === 'revealed') return;
    setPicked(idx);
    if (idx === challenge.correctIndex) handleCorrect(phase === 'hint');
    else handleWrong();
  };

  const submitNumber = () => {
    if (!challenge || phase === 'done' || phase === 'revealed') return;
    if (checkNumberAnswer(challenge, numberValue)) handleCorrect(phase === 'hint');
    else handleWrong();
  };

  const submitBuilt = () => {
    if (!challenge || phase === 'done' || phase === 'revealed') return;
    if (checkBuiltAnswer(challenge, built)) handleCorrect(phase === 'hint');
    else handleWrong();
  };

  const confirmRevealed = () => {
    if (!challenge) return;
    // After seeing the worked answer, learner rebuilds/confirms to earn effort star.
    recordFoundationResult(challenge.skill, false, true);
    setCorrections((c) => c + 1);
    setPhase('done');
  };

  const next = () => {
    if (index < challenges.length - 1) {
      setIndex((i) => i + 1);
      resetChallengeState();
    } else {
      recordRescueMissionComplete();
      playGameFeel('complete');
      setFinished(true);
    }
  };

  const restart = () => {
    setRun((r) => r + 1);
    setIndex(0);
    setFirstTryWins(0);
    setCorrections(0);
    setFinished(false);
    resetChallengeState();
  };

  if (finished) {
    return (
      <div className="rounded-3xl border p-6 text-center" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--accent-primary)' }}>
        <Trophy className="mx-auto h-10 w-10" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
        <h2 className="mt-2 text-2xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>Misi Penyelamat Siap!</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Kamu dapat {firstTryWins} bintang penguasaan dan {corrections} bintang usaha membetulkan.
          Asas kamu makin kukuh. Esok misi baharu ikut kemahiran paling lemah kamu.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={restart} className="pill-cta min-h-[48px] px-6 py-3 text-sm">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Main Lagi
          </button>
          <Link to="/" className="inline-flex min-h-[48px] items-center rounded-full border px-6 py-3 text-sm font-extrabold" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--accent-primary)' }}>
            Kembali ke Misi Hari Ini
          </Link>
        </div>
      </div>
    );
  }

  if (!challenge) return null;
  const skillMeta = FOUNDATION_SKILLS.find((s) => s.id === challenge.skill);

  return (
    <div className="rounded-3xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-md)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full px-3 py-1 text-xs font-extrabold" style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
          {challenge.skillLabel}
        </span>
        <span className="tabular-nums text-xs font-extrabold" style={{ color: 'var(--ink-muted)' }}>
          Cabaran {index + 1} / {challenges.length} · Tiada pemasa
        </span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }} role="progressbar" aria-label="Kemajuan misi" aria-valuemin={0} aria-valuemax={challenges.length} aria-valuenow={index + 1}>
        <div className="h-full rounded-full transition-[width]" style={{ width: `${((index + 1) / challenges.length) * 100}%`, backgroundColor: 'var(--accent-primary)' }} />
      </div>

      <h2 className="mt-4 text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>{challenge.title}</h2>
      {skillMeta && <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>{skillMeta.desc}</p>}

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Situasi konkrit">
        {challenge.visual.map((chip) => (
          <span key={chip} className="rounded-xl border px-3 py-2 text-sm font-bold" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}>
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <p className="text-base font-bold leading-relaxed" style={{ color: 'var(--ink-primary)' }}>{challenge.prompt}</p>
        <ReadAloudButton text={challenge.prompt} compact />
      </div>

      {challenge.kind === 'choice' && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {challenge.options?.map((opt, idx) => {
            const isRight = phase === 'done' && idx === challenge.correctIndex;
            return (
              <button
                key={opt}
                type="button"
                disabled={phase === 'done' || phase === 'revealed'}
                aria-pressed={picked === idx}
                onClick={() => submitChoice(idx)}
                className="min-h-[52px] rounded-2xl border p-3.5 text-left text-sm font-bold transition-colors"
                style={{
                  backgroundColor: isRight ? 'var(--success-soft)' : 'var(--bg-canvas)',
                  borderColor: isRight ? 'var(--success)' : 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {challenge.kind === 'number' && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="rescue-number">Bina jawapan nombor</label>
          <input
            id="rescue-number"
            inputMode="decimal"
            value={numberValue}
            disabled={phase === 'done' || phase === 'revealed'}
            onChange={(e) => setNumberValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') submitNumber(); }}
            placeholder="Taip nombor jawapan"
            className="tabular-nums min-h-[52px] w-44 rounded-2xl border px-4 text-lg font-extrabold"
            style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
          />
          <span className="text-base font-extrabold" style={{ color: 'var(--ink-secondary)' }}>{challenge.unitLabel}</span>
          <button type="button" onClick={submitNumber} disabled={phase === 'done' || phase === 'revealed' || !numberValue.trim()} className="pill-cta min-h-[52px] px-6 py-3 text-sm disabled:opacity-50">
            Semak Jawapan
          </button>
        </div>
      )}

      {challenge.kind === 'build' && (
        <div className="mt-4 space-y-3">
          <div className="min-h-[52px] rounded-2xl border border-dashed p-3" style={{ borderColor: 'var(--accent-primary)', backgroundColor: 'var(--accent-primary-soft)' }} aria-live="polite">
            {built.length === 0
              ? <span className="text-sm font-semibold" style={{ color: 'var(--ink-muted)' }}>Sentuh perkataan di bawah mengikut susunan ayat.</span>
              : <span className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>{built.join(' ')}</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {challenge.tokens?.map((token) => {
              const used = built.includes(token);
              return (
                <button
                  key={token}
                  type="button"
                  disabled={used || phase === 'done' || phase === 'revealed'}
                  onClick={() => setBuilt((b) => [...b, token])}
                  className="min-h-[48px] rounded-full border px-4 py-2 text-sm font-extrabold transition-colors disabled:opacity-40"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
                >
                  {token}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setBuilt([])} disabled={built.length === 0 || phase === 'done'} className="min-h-[48px] rounded-full border px-5 py-2 text-sm font-bold" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
              Padam Susunan
            </button>
            <button type="button" onClick={submitBuilt} disabled={built.length !== (challenge.answerTokens?.length ?? 0) || phase === 'done' || phase === 'revealed'} className="pill-cta min-h-[48px] px-6 py-2 text-sm disabled:opacity-50">
              Semak Ayat
            </button>
          </div>
        </div>
      )}

      {phase === 'hint' && (
        <div aria-live="polite" className="mt-4 flex items-start gap-2 rounded-2xl border p-4 text-sm" style={{ backgroundColor: 'var(--accent-gold-soft)', borderColor: 'var(--accent-gold)', color: 'var(--ink-primary)' }}>
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
          <p><strong>Belum tepat, cuba sekali lagi.</strong> {challenge.hint} Jawapan belum didedah.</p>
        </div>
      )}

      {phase === 'revealed' && (
        <div aria-live="polite" className="mt-4 rounded-2xl border p-4 text-sm" style={{ backgroundColor: 'var(--bg-mint)', borderColor: 'var(--accent-primary)', color: 'var(--ink-primary)' }}>
          <p className="font-extrabold">Mari tengok caranya:</p>
          <p className="mt-1 leading-relaxed">{challenge.explanation}</p>
          <button type="button" onClick={confirmRevealed} className="pill-cta mt-3 min-h-[48px] px-6 py-2.5 text-sm">
            Saya Faham, Teruskan
          </button>
        </div>
      )}

      {phase === 'done' && (
        <div aria-live="polite" className="mt-4 rounded-2xl border p-4 text-sm" style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success)', color: 'var(--ink-primary)' }}>
          <p className="flex items-center gap-2 font-extrabold">
            <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--success)' }} aria-hidden="true" />
            Betul! <Star className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
          </p>
          <p className="mt-1 leading-relaxed">{challenge.explanation}</p>
          <button type="button" onClick={next} className="pill-cta mt-3 min-h-[48px] px-6 py-2.5 text-sm">
            {index < challenges.length - 1 ? 'Cabaran Seterusnya' : 'Siapkan Misi'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
