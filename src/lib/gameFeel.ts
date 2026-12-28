import {
  isSoundMuted,
  playCoin,
  playCombo,
  playCorrect,
  playGentleRetry,
  playHint,
  playWin,
} from '../games/core/sound';

export type GameFeelEvent = 'hint' | 'correct' | 'retry' | 'combo' | 'complete' | 'reward';

export const HAPTIC_PATTERNS: Record<GameFeelEvent, number[]> = {
  hint: [12],
  correct: [18, 35, 24],
  retry: [16],
  combo: [14, 28, 18, 28, 26],
  complete: [24, 45, 32, 45, 48],
  reward: [16, 32, 22],
};

export function playGameFeel(event: GameFeelEvent, comboStep = 0): void {
  if (isSoundMuted()) return;
  if (event === 'hint') playHint();
  else if (event === 'correct') playCorrect();
  else if (event === 'retry') playGentleRetry();
  else if (event === 'combo') playCombo(comboStep);
  else if (event === 'complete') playWin();
  else playCoin();

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(HAPTIC_PATTERNS[event]);
    }
  } catch {
    // Haptics are optional enhancement only.
  }
}
