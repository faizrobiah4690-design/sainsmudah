const MUTE_STORAGE_KEY = 'sainsmudah_game_muted_v1';

let audioCtx: AudioContext | null = null;
let muted = readInitialMute();

function readInitialMute(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getAudioContext(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  if (!audioCtx) {
    try {
      audioCtx = new AudioCtor();
    } catch {
      return null;
    }
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  startFreq: number,
  endFreq: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Abaikan ralat audio pada persekitaran tanpa sokongan Web Audio
  }
}

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(nextMuted: boolean): void {
  muted = nextMuted;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MUTE_STORAGE_KEY, nextMuted ? '1' : '0');
  } catch {
    // Abaikan jika localStorage disekat
  }
}

export function toggleSoundMuted(): boolean {
  setSoundMuted(!muted);
  return muted;
}

export function playJump(): void {
  playTone(260, 560, 0.14, 'square', 0.06);
}

export function playCoin(): void {
  playTone(920, 920, 0.06, 'sine', 0.08, 0);
  playTone(1320, 1320, 0.12, 'sine', 0.08, 0.055);
}

export function playHit(): void {
  playTone(190, 62, 0.18, 'sawtooth', 0.08);
}

export function playCorrect(): void {
  playTone(523.25, 523.25, 0.09, 'triangle', 0.09, 0);
  playTone(659.25, 659.25, 0.09, 'triangle', 0.09, 0.075);
  playTone(783.99, 783.99, 0.16, 'triangle', 0.1, 0.15);
}

export function playWrong(): void {
  playTone(280, 220, 0.12, 'sawtooth', 0.07, 0);
  playTone(210, 140, 0.18, 'sawtooth', 0.07, 0.1);
}

export function playLaser(): void {
  playTone(880, 210, 0.09, 'square', 0.05);
}

export function playWin(): void {
  playTone(523.25, 523.25, 0.1, 'triangle', 0.09, 0);
  playTone(659.25, 659.25, 0.1, 'triangle', 0.09, 0.09);
  playTone(783.99, 783.99, 0.12, 'triangle', 0.09, 0.18);
  playTone(1046.5, 1046.5, 0.28, 'triangle', 0.11, 0.28);
}

export function playLevelStart(): void {
  playTone(392, 392, 0.08, 'sine', 0.08, 0);
  playTone(523.25, 523.25, 0.16, 'sine', 0.09, 0.08);
}

export function disposeAudio(): void {
  if (!audioCtx) return;
  const ctx = audioCtx;
  audioCtx = null;
  void ctx.close().catch(() => {});
}
