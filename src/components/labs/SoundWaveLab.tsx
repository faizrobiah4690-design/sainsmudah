import { useEffect, useRef, useState } from 'react';
import { Volume2, Waves } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface SoundWaveLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

interface SoundPreset {
  id: string;
  name: string;
  amplitude: number;
  frequency: number;
}

const SOUND_PRESETS: SoundPreset[] = [
  { id: 'bisikan', name: 'Bisikan', amplitude: 22, frequency: 320 },
  { id: 'biasa', name: 'Suara Biasa', amplitude: 55, frequency: 440 },
  { id: 'wisel', name: 'Wisel Tinggi', amplitude: 65, frequency: 980 },
  { id: 'gendang', name: 'Gendang Bes', amplitude: 92, frequency: 180 },
];

export function SoundWaveLab({ dlpMode = false, onComplete }: SoundWaveLabProps) {
  const [amplitude, setAmplitude] = useState<number>(55);
  const [frequency, setFrequency] = useState<number>(440);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = 0;
    const step = (now: number) => {
      if (lastTime === 0) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      setPhase((p) => (p + dt * 8.4) % (Math.PI * 2));
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handlePlayTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      const peakGain = Math.max(0.02, (amplitude / 100) * 0.16);
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      setIsPlaying(true);
      osc.start(now);
      osc.stop(now + 0.62);
      osc.onended = () => setIsPlaying(false);
    } catch {
      setIsPlaying(false);
    }
  };

  // Build SVG sine wave path inside 440 x 220
  const width = 440;
  const centerY = 110;
  const maxAmpPx = 76;
  const ampPx = (amplitude / 100) * maxAmpPx;
  const cycles = 1.5 + ((frequency - 150) / 1050) * 6.5;

  const points: string[] = [];
  for (let x = 0; x <= width; x += 4) {
    const t = (x / width) * Math.PI * 2 * cycles - phase;
    const y = centerY - Math.sin(t) * ampPx;
    points.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
  }
  const wavePath = points.join(' ');

  const loudnessLabel = amplitude < 35 ? 'Perlahan' : amplitude < 75 ? 'Sederhana' : 'Kuat';
  const pitchLabel = frequency < 300 ? 'Rendah (Garau)' : frequency < 700 ? 'Sederhana' : 'Tinggi (Nyaring)';

  const handleReset = () => {
    setAmplitude(55);
    setFrequency(440);
  };

  return (
    <LabFrame
      title="Osiloskop Gelombang Bunyi"
      titleEn="Sound Wave Oscilloscope"
      dlpMode={dlpMode}
      form={2}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: 'var(--theme-f2-soft)',
            color: 'var(--theme-f2)',
          }}
        >
          <Waves className="h-3.5 w-3.5" aria-hidden="true" />
          {frequency} Hz · Amp {amplitude}%
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Oscilloscope Screen */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: '#0b1220',
            border: '2px solid var(--border-strong)',
          }}
        >
          <svg
            viewBox="0 0 440 220"
            className="w-full h-auto max-w-[460px]"
            role="img"
            aria-label={`Osiloskop menunjukkan gelombang bunyi dengan amplitud ${amplitude} peratus dan frekuensi ${frequency} Hertz`}
          >
            {/* Oscilloscope grid lines */}
            {[55, 110, 165].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="440"
                y2={y}
                stroke={y === 110 ? '#475569' : '#1e293b'}
                strokeWidth={y === 110 ? '1.5' : '1'}
                strokeDasharray={y === 110 ? 'none' : '4 4'}
              />
            ))}
            {[110, 220, 330].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            ))}

            {/* Amplitude indicator bracket */}
            <line x1="24" y1={centerY} x2="24" y2={centerY - ampPx} stroke="#fbbf24" strokeWidth="2" />
            <text x="30" y={centerY - ampPx / 2 + 4} fontSize="10" fontWeight="700" fill="#fbbf24">
              A
            </text>

            {/* Sine Wave */}
            <path
              d={wavePath}
              fill="none"
              stroke="#34d399"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 w-full">
            <span className="text-xs font-semibold tabular-nums" style={{ color: '#cbd5e1' }}>
              Kenyaringan: {loudnessLabel} | Kelangsingan: {pitchLabel}
            </span>
            <button
              type="button"
              onClick={handlePlayTone}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: isPlaying ? '#10b981' : '#2563eb',
                color: '#ffffff',
              }}
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              {isPlaying ? 'Memainkan Nada...' : 'Dengar Nada 0.6 Saat'}
            </button>
          </div>
        </div>

        {/* Right: Controls & Presets */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          <div>
            <p className="text-sm font-bold mb-2" style={{ color: 'var(--ink-primary)' }}>
              Pratetap Bunyi:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SOUND_PRESETS.map((preset) => {
                const active = preset.amplitude === amplitude && preset.frequency === frequency;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setAmplitude(preset.amplitude);
                      setFrequency(preset.frequency);
                    }}
                    className="rounded-xl px-3 py-2 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-muted)',
                      border: active
                        ? '1.5px solid var(--accent-primary)'
                        : '1px solid var(--border-subtle)',
                    }}
                  >
                    <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {preset.name}
                    </p>
                    <p className="text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {preset.frequency} Hz · {preset.amplitude}%
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="rounded-xl p-4 space-y-4"
            style={{ backgroundColor: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}
          >
            <div>
              <label htmlFor="sound-amp" className="flex justify-between text-sm font-bold mb-1">
                <span>Amplitud (Kenyaringan)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {amplitude}%
                </span>
              </label>
              <input
                id="sound-amp"
                type="range"
                min={10}
                max={100}
                step={5}
                value={amplitude}
                onChange={(e) => setAmplitude(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="sound-freq" className="flex justify-between text-sm font-bold mb-1">
                <span>Frekuensi (Kelangsingan)</span>
                <span className="tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {frequency} Hz
                </span>
              </label>
              <input
                id="sound-freq"
                type="range"
                min={150}
                max={1200}
                step={10}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <strong>Amplitud</strong> yang lebih tinggi menghasilkan bunyi yang lebih{' '}
              <strong>kuat (nyaring)</strong>. <strong>Frekuensi</strong> yang lebih tinggi menghasilkan
              gelombang yang lebih rapat dan bunyi yang lebih <strong>langsing (tinggi)</strong>.
            </p>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
