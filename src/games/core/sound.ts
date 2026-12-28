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

function clampPan(pan?: number): number {
  if (typeof pan !== 'number' || !Number.isFinite(pan)) return 0;
  if (pan < -1) return -1;
  if (pan > 1) return 1;
  return pan;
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
  pan?: number,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, startFreq), now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);

    const panValue = clampPan(pan);
    if (panValue !== 0 && typeof ctx.createStereoPanner === 'function') {
      try {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(panValue, now);
        gain.connect(panner);
        panner.connect(ctx.destination);
      } catch {
        gain.connect(ctx.destination);
      }
    } else {
      gain.connect(ctx.destination);
    }

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Abaikan ralat audio pada persekitaran tanpa sokongan Web Audio
  }
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.00001, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.01);
  } catch {
    // Abaikan jika browser menolak unlock senyap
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

export function playJump(pan?: number): void {
  playTone(260, 560, 0.14, 'square', 0.06, 0, pan);
}

export function playCoin(pan?: number): void {
  playTone(920, 920, 0.06, 'sine', 0.08, 0, pan);
  playTone(1320, 1320, 0.12, 'sine', 0.08, 0.055, pan);
}

export function playHit(pan?: number): void {
  playTone(190, 62, 0.18, 'sawtooth', 0.08, 0, pan);
}

export function playCorrect(pan?: number): void {
  playTone(523.25, 523.25, 0.09, 'triangle', 0.09, 0, pan);
  playTone(659.25, 659.25, 0.09, 'triangle', 0.09, 0.075, pan);
  playTone(783.99, 783.99, 0.16, 'triangle', 0.1, 0.15, pan);
}

export function playHint(pan?: number): void {
  playTone(660, 880, 0.1, 'sine', 0.055, 0, pan);
  playTone(990, 990, 0.08, 'sine', 0.04, 0.07, pan);
}

export function playGentleRetry(pan?: number): void {
  playTone(392, 349.23, 0.13, 'triangle', 0.055, 0, pan);
  playTone(440, 523.25, 0.12, 'sine', 0.045, 0.1, pan);
}

export function playWrong(pan?: number): void {
  playTone(280, 220, 0.12, 'sawtooth', 0.07, 0, pan);
  playTone(210, 140, 0.18, 'sawtooth', 0.07, 0.1, pan);
}

export function playLaser(pan?: number): void {
  playTone(880, 210, 0.09, 'square', 0.05, 0, pan);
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

export function playCombo(step: number, pan?: number): void {
  const clamped = Math.max(0, Math.min(Math.floor(step), 14));
  const freq = 440 * Math.pow(2, clamped / 12);
  playTone(freq, freq * 1.04, 0.09, 'triangle', 0.085, 0, pan);
  playTone(freq * 1.25, freq * 1.25, 0.08, 'sine', 0.045, 0.035, pan);
}

export function playFever(): void {
  playTone(523.25, 523.25, 0.08, 'triangle', 0.09, 0);
  playTone(659.25, 659.25, 0.08, 'triangle', 0.09, 0.06);
  playTone(783.99, 783.99, 0.08, 'triangle', 0.095, 0.12);
  playTone(1046.5, 1318.5, 0.26, 'sine', 0.11, 0.18);
}

export function playDash(pan?: number): void {
  playTone(520, 180, 0.11, 'triangle', 0.065, 0, pan);
  playTone(740, 320, 0.08, 'sine', 0.04, 0.015, pan);
}

export function playTelegraph(): void {
  playTone(660, 740, 0.07, 'sine', 0.055, 0);
  playTone(660, 740, 0.07, 'sine', 0.055, 0.11);
}

export function playBossHit(): void {
  playTone(165, 54, 0.22, 'sawtooth', 0.09, 0);
  playTone(330, 110, 0.12, 'square', 0.055, 0.02);
}

export function playSplash(pan?: number): void {
  playTone(420, 980, 0.08, 'sine', 0.06, 0, pan);
  playTone(680, 290, 0.12, 'triangle', 0.05, 0.04, pan);
}

export function playBounce(pan?: number): void {
  playTone(220, 620, 0.12, 'sine', 0.08, 0, pan);
}

export function playRotate(pan?: number): void {
  playTone(480, 720, 0.06, 'sine', 0.045, 0, pan);
}

export function playUnlock(): void {
  playTone(587.33, 587.33, 0.09, 'sine', 0.08, 0);
  playTone(880, 880, 0.12, 'triangle', 0.085, 0.075);
  playTone(1174.66, 1174.66, 0.22, 'sine', 0.095, 0.16);
}

export function disposeAudio(): void {
  if (!audioCtx) return;
  const ctx = audioCtx;
  audioCtx = null;
  void ctx.close().catch(() => {});
}
