import { Atom, Crown, Dna, FlaskConical, Microscope, Rocket } from 'lucide-react';
import type { ScientistAvatarId } from '../../types/science';

export function ScientistAvatarIcon({
  avatarId,
  className = 'h-6 w-6',
}: {
  avatarId: ScientistAvatarId;
  className?: string;
}) {
  switch (avatarId) {
    case 'microscope':
      return <Microscope className={className} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />;
    case 'dna':
      return <Dna className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'atom':
    default:
      return <Atom className={className} aria-hidden="true" />;
  }
}

export function getToneColors(tone: 'primary' | 'f2' | 'f3' | 'gold'): {
  fg: string;
  bg: string;
} {
  if (tone === 'f2') return { fg: 'var(--theme-f2)', bg: 'var(--theme-f2-soft)' };
  if (tone === 'f3') return { fg: 'var(--theme-f3)', bg: 'var(--theme-f3-soft)' };
  if (tone === 'gold') return { fg: 'var(--accent-gold)', bg: 'var(--accent-gold-soft)' };
  return { fg: 'var(--accent-primary)', bg: 'var(--accent-primary-soft)' };
}
