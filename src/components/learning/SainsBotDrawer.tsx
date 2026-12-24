import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Eye,
  EyeOff,
  FlaskConical,
  Loader2,
  Lock,
  Send,
  Settings,
  ShieldAlert,
  Sparkles,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { allChapters } from '../../data';
import {
  AI_PROVIDER_PRESETS,
  askSainsBotWithAi,
  isSafeAiEndpoint,
  loadAiConfig,
  saveAiConfig,
  testAiConnection,
  type AiConfig,
  type AiProviderId,
} from '../../lib/aiClient';
import { askSainsBot, type BotResponse } from '../../lib/sainsBot';

export function SainsBotAvatar({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="var(--accent-primary)" />
      <rect x="11" y="14" width="26" height="20" rx="8" fill="var(--bg-surface)" />
      <rect x="14.5" y="18.5" width="19" height="10" rx="4" fill="var(--ink-primary)" />
      <circle cx="19.5" cy="23.5" r="2" fill="var(--accent-primary-vivid)" />
      <circle cx="28.5" cy="23.5" r="2" fill="var(--accent-primary-vivid)" />
      <line
        x1="24"
        y1="8"
        x2="24"
        y2="14"
        stroke="var(--bg-surface)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="7.5" r="2.5" fill="var(--accent-gold)" />
    </svg>
  );
}

interface ChatEntry {
  id: string;
  query?: string;
  response: BotResponse;
  mode: 'offline' | 'ai';
  modelUsed?: string;
  fallbackNotice?: string;
}

const PROVIDER_ORDER: AiProviderId[] = [
  'offline',
  'zai-global',
  'bigmodel-cn',
  'openrouter',
  'proxy',
  'custom',
];

export function SainsBotDrawer() {
  const { isBotOpen, botInitialQuery, prefs, openBot, closeBot, parentPinEnabled, checkParentPin } = useApp();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [draftConfig, setDraftConfig] = useState<AiConfig>(() => loadAiConfig());
  const [showKey, setShowKey] = useState(false);
  const [adultConsent, setAdultConsent] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [pinError, setPinError] = useState('');
  const [testStatus, setTestStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const isAiSettingsLocked = parentPinEnabled && !pinUnlocked;

  const [history, setHistory] = useState<ChatEntry[]>(() => [
    {
      id: 'welcome',
      response: askSainsBot('', allChapters),
      mode: 'offline',
    },
  ]);

  const activePreset = AI_PROVIDER_PRESETS[aiConfig.provider];
  const isAiReady =
    aiConfig.provider !== 'offline' &&
    (!activePreset.requiresKey || aiConfig.apiKey.trim().length > 0);

  const runQuery = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || isLoading) return;
    setInput('');
    setIsLoading(true);

    try {
      const result = await askSainsBotWithAi(clean, allChapters, aiConfig, prefs.dlpMode);
      setHistory((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          query: clean,
          response: result.response,
          mode: result.mode,
          modelUsed: result.modelUsed,
          fallbackNotice: result.fallbackNotice,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isBotOpen && botInitialQuery.trim().length > 0) {
      void runQuery(botInitialQuery.trim());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBotOpen, botInitialQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runQuery(input);
  };

  const handleSelectDraftProvider = (providerId: AiProviderId) => {
    if (providerId !== 'offline' && isAiSettingsLocked) {
      setPinError('Sila masukkan PIN Ibu Bapa 4 digit untuk menukar penyedia AI luar.');
      return;
    }
    const preset = AI_PROVIDER_PRESETS[providerId];
    setTestStatus(null);
    setDraftConfig((prev) => ({
      ...prev,
      provider: providerId,
      baseUrl: preset.baseUrl,
      model: preset.defaultModel,
    }));
  };

  const handleUnlockPin = () => {
    if (checkParentPin(pinInput.trim())) {
      setPinUnlocked(true);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('PIN Ibu Bapa tidak tepat. Sila cuba lagi.');
    }
  };

  const handleSaveAndTest = async () => {
    if (draftConfig.provider !== 'offline') {
      if (isAiSettingsLocked) {
        setTestStatus({
          ok: false,
          text: 'Tetapan AI luar dikunci oleh PIN Ibu Bapa. Sila buka kunci dahulu.',
        });
        return;
      }
      if (!adultConsent) {
        setTestStatus({
          ok: false,
          text: 'Sila tandakan pengesahan ibu bapa / penjaga atau guru (18+) terlebih dahulu.',
        });
        return;
      }
      if (!isSafeAiEndpoint(draftConfig.baseUrl, draftConfig.provider)) {
        setTestStatus({
          ok: false,
          text: 'URL titik akhir tidak selamat. Hanya URL HTTPS awam (tanpa alamat tempatan/peribadi) atau proksi /api/... dibenarkan.',
        });
        return;
      }
    }

    saveAiConfig(draftConfig);
    setAiConfig(draftConfig);
    setIsTesting(true);
    setTestStatus(null);
    try {
      const res = await testAiConnection(draftConfig);
      setTestStatus({ ok: res.ok, text: res.message });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSwitchOffline = () => {
    const offlinePreset = AI_PROVIDER_PRESETS.offline;
    const next: AiConfig = {
      ...draftConfig,
      provider: 'offline',
      baseUrl: offlinePreset.baseUrl,
      model: offlinePreset.defaultModel,
    };
    setDraftConfig(next);
    setAiConfig(next);
    saveAiConfig(next);
    setTestStatus({
      ok: true,
      text: 'Ditukar ke Mod Luar Talian (100% percuma tanpa API key).',
    });
  };

  const draftPreset = AI_PROVIDER_PRESETS[draftConfig.provider];
  const location = useLocation();
  const isPlayingGame =
    location.pathname.startsWith('/permainan/') &&
    new URLSearchParams(location.search).has('level');

  return (
    <>
      {!isPlayingGame && (
        <button
          type="button"
          onClick={() => openBot()}
          aria-label="Buka Pembantu SainsBot"
          className="no-print fixed right-3 bottom-[4.75rem] z-30 flex items-center gap-2 rounded-full border py-1.5 pr-3 pl-1.5 text-xs font-extrabold transition-transform hover:-translate-y-0.5 lg:right-6 lg:bottom-6 lg:pr-4"
          style={{
            backgroundColor: 'var(--accent-bot-deep)',
            borderColor: 'var(--border-strong)',
            color: 'var(--footer-ink)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <SainsBotAvatar size={30} />
          <span className="hidden sm:inline">Tanya SainsBot</span>
          <span className="sm:hidden">SainsBot</span>
        </button>
      )}

      {isBotOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/45 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pembantu Belajar SainsBot"
        >
          <div
            className="flex h-[86vh] w-full flex-col overflow-hidden rounded-t-3xl border sm:h-[640px] sm:max-w-md sm:rounded-3xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              className="flex items-center justify-between gap-2 px-4 py-3"
              style={{
                backgroundColor: 'var(--accent-bot-deep)',
                color: 'var(--footer-ink)',
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <SainsBotAvatar size={34} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate text-sm font-extrabold">Tanya SainsBot</h2>
                    <span
                      className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: isAiReady
                          ? 'var(--accent-primary)'
                          : 'rgba(255, 255, 255, 0.16)',
                        color: isAiReady ? 'var(--ink-on-accent)' : 'var(--footer-ink)',
                      }}
                    >
                      {isAiReady ? (
                        <Wifi className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <WifiOff className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      <span>{isAiReady ? activePreset.shortLabel : 'Luar Talian'}</span>
                    </span>
                  </div>
                  <p className="truncate text-[11px] opacity-90">
                    KSSM T1-T3, formula, KPS &amp; sambungan AI percuma
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setDraftConfig(aiConfig);
                    setTestStatus(null);
                    setPinInput('');
                    setPinError('');
                    setPinUnlocked(false);
                    setShowSettings((s) => !s);
                  }}
                  aria-expanded={showSettings}
                  aria-label="Tetapan AI (Ibu Bapa/Guru)"
                  title="Tetapan AI (Ibu Bapa/Guru)"
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1.5 text-[11px] font-bold transition-colors hover:bg-white/25"
                >
                  <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Tetapan AI (Ibu Bapa/Guru)</span>
                  <span className="sm:hidden">Tetapan AI</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPinUnlocked(false);
                    setPinInput('');
                    setPinError('');
                    closeBot();
                  }}
                  aria-label="Tutup SainsBot"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {showSettings ? (
              <div
                className="flex flex-1 flex-col overflow-hidden"
                style={{ backgroundColor: 'var(--bg-mint)' }}
              >
                <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      Tetapan AI (Ibu Bapa/Guru)
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowSettings(false)}
                      className="font-bold underline"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Kembali ke Sembang
                    </button>
                  </div>

                  <div
                    className="rounded-xl border p-3 text-[11px] leading-relaxed"
                    style={{
                      backgroundColor: 'var(--accent-gold-soft)',
                      borderColor: 'var(--accent-gold)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <div className="flex items-center gap-1.5 font-extrabold" style={{ color: 'var(--accent-gold)' }}>
                      <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Amaran Ibu Bapa / Penjaga (18+)</span>
                    </div>
                    <p className="mt-1">
                      Mod luar talian adalah 100% percuma tanpa akaun dan tiada data keluar dari
                      peranti ini. Mod AI luar akan menghantar teks soalan ke pelayan pihak ketiga
                      dan memerlukan kunci API milik pengguna berumur 18+.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {PROVIDER_ORDER.map((pid) => {
                      const preset = AI_PROVIDER_PRESETS[pid];
                      const selected = draftConfig.provider === pid;
                      const lockedOption = pid !== 'offline' && isAiSettingsLocked;
                      return (
                        <button
                          key={pid}
                          type="button"
                          aria-pressed={selected}
                          disabled={lockedOption}
                          onClick={() => handleSelectDraftProvider(pid)}
                          className="rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors disabled:opacity-50"
                          style={{
                            backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                            borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                            color: selected ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                          }}
                        >
                          {preset.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {isAiSettingsLocked && (
                    <div
                      className="space-y-2 rounded-xl border p-3 text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--accent-primary)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 font-extrabold" style={{ color: 'var(--accent-primary)' }}>
                        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Tetapan AI luar dikunci oleh PIN Ibu Bapa</span>
                      </div>
                      <p style={{ color: 'var(--ink-secondary)' }}>
                        Masukkan PIN 4 digit untuk ubah, simpan atau uji penyedia AI luar. Anda masih boleh bertukar ke Mod Luar Talian secara bebas.
                      </p>
                      <div className="flex items-center gap-2">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={pinInput}
                          onChange={(e) => {
                            setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                            setPinError('');
                          }}
                          placeholder="PIN 4 digit"
                          aria-label="PIN Ibu Bapa 4 digit"
                          className="w-28 rounded-lg border px-2.5 py-1.5 text-xs font-bold tracking-widest"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-primary)',
                          }}
                        />
                        <button
                          type="button"
                          onClick={handleUnlockPin}
                          className="rounded-full px-3 py-1.5 text-[11px] font-extrabold"
                          style={{
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--ink-on-accent)',
                          }}
                        >
                          Buka Kunci
                        </button>
                      </div>
                      {pinError && (
                        <p className="font-bold" style={{ color: 'var(--danger)' }}>
                          {pinError}
                        </p>
                      )}
                    </div>
                  )}

                  <div
                    className="rounded-xl border p-2.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <div className="font-bold" style={{ color: 'var(--ink-primary)' }}>
                      {draftPreset.label}
                    </div>
                    <p className="mt-0.5 leading-relaxed">{draftPreset.description}</p>
                    {draftPreset.signupUrl && (
                      <a
                        href={draftPreset.signupUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1 font-bold underline"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span>Daftar kunci percuma di {draftPreset.signupUrl}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {draftConfig.provider !== 'offline' && (
                    <div className="space-y-2.5">
                      <label
                        className="flex cursor-pointer items-start gap-2 rounded-xl border p-2.5 text-[11px] font-bold leading-snug"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: adultConsent ? 'var(--accent-primary)' : 'var(--accent-gold)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <input
                          type="checkbox"
                          disabled={isAiSettingsLocked}
                          checked={adultConsent}
                          onChange={(e) => setAdultConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0"
                        />
                        <span>
                          Saya ibu bapa / penjaga atau guru (18+) dan faham soalan akan dihantar ke penyedia AI luar.
                        </span>
                      </label>

                      {draftPreset.requiresKey && (
                        <div>
                          <label
                            htmlFor="sainsbot-api-key"
                            className="block text-[11px] font-bold"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            API Key (Disimpan di pelayar ini sahaja)
                          </label>
                          <div className="mt-1 flex items-center gap-1.5">
                            <input
                              id="sainsbot-api-key"
                              type={showKey ? 'text' : 'password'}
                              disabled={isAiSettingsLocked || !adultConsent}
                              value={draftConfig.apiKey}
                              onChange={(e) =>
                                setDraftConfig((prev) => ({ ...prev, apiKey: e.target.value }))
                              }
                              placeholder="Tampal API key di sini..."
                              className="min-w-0 flex-1 rounded-xl border px-3 py-1.5 text-xs disabled:opacity-50"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-strong)',
                                color: 'var(--ink-primary)',
                              }}
                            />
                            <button
                              type="button"
                              disabled={isAiSettingsLocked || !adultConsent}
                              onClick={() => setShowKey((v) => !v)}
                              aria-label={showKey ? 'Sembunyikan kunci' : 'Tunjukkan kunci'}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border disabled:opacity-50"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {showKey ? (
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="grid gap-2 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="sainsbot-model"
                            className="block text-[11px] font-bold"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            Nama Model
                          </label>
                          <input
                            id="sainsbot-model"
                            type="text"
                            disabled={isAiSettingsLocked || !adultConsent}
                            value={draftConfig.model}
                            onChange={(e) =>
                              setDraftConfig((prev) => ({ ...prev, model: e.target.value }))
                            }
                            className="mt-1 w-full rounded-xl border px-3 py-1.5 text-xs disabled:opacity-50"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--ink-primary)',
                            }}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="sainsbot-endpoint"
                            className="block text-[11px] font-bold"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            URL Titik Akhir
                          </label>
                          <input
                            id="sainsbot-endpoint"
                            type="text"
                            disabled={isAiSettingsLocked || !adultConsent}
                            value={draftConfig.baseUrl}
                            onChange={(e) =>
                              setDraftConfig((prev) => ({ ...prev, baseUrl: e.target.value }))
                            }
                            className="mt-1 w-full rounded-xl border px-3 py-1.5 text-xs disabled:opacity-50"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--ink-primary)',
                            }}
                          />
                        </div>
                      </div>

                      <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        Nota Privasi &amp; Ketepatan: Kunci API disimpan pada pelayar ini sahaja, tetapi teks soalan dihantar ke pelayan penyedia AI pilihan anda. Jawapan AI boleh mengandungi kesilapan dan perlu disemak dengan nota KSSM atau guru.
                      </p>
                    </div>
                  )}

                  {testStatus && (
                    <div
                      className="rounded-xl border p-2.5 font-semibold"
                      style={{
                        backgroundColor: testStatus.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
                        borderColor: testStatus.ok ? 'var(--success)' : 'var(--danger)',
                        color: testStatus.ok ? 'var(--success)' : 'var(--danger)',
                      }}
                    >
                      {testStatus.text}
                    </div>
                  )}
                </div>

                <div
                  className="flex flex-wrap gap-2 border-t px-4 py-3 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <button
                    type="button"
                    disabled={isTesting || (draftConfig.provider !== 'offline' && (isAiSettingsLocked || !adultConsent))}
                    onClick={() => void handleSaveAndTest()}
                    className="pill-cta px-4 py-2 text-xs disabled:opacity-50"
                  >
                    {isTesting && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                    <span>Simpan &amp; Uji Sambungan</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSwitchOffline}
                    className="rounded-full border px-3.5 py-2 text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    Guna Luar Talian
                  </button>
                </div>
              </div>
            ) : (
            <>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-2.5">
                  {entry.query && (
                    <div className="flex justify-end">
                      <div
                        className="max-w-[85%] rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--accent-primary)',
                          color: 'var(--ink-on-accent)',
                        }}
                      >
                        {entry.query}
                      </div>
                    </div>
                  )}

                  <div
                    className="space-y-2.5 rounded-2xl rounded-tl-sm border p-3.5 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-mint)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <Sparkles
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                          {entry.response.headline}
                        </h3>
                      </div>
                      <span
                        className="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor:
                            entry.mode === 'ai' ? 'var(--accent-bot-soft)' : 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color:
                            entry.mode === 'ai' ? 'var(--accent-bot)' : 'var(--ink-muted)',
                        }}
                      >
                        {entry.mode === 'ai' ? `AI · ${entry.modelUsed ?? 'GLM'}` : 'Luar Talian'}
                      </span>
                    </div>

                    {entry.fallbackNotice && (
                      <div
                        className="rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--accent-gold-soft)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {entry.fallbackNotice}
                      </div>
                    )}

                    <p className="leading-relaxed whitespace-pre-line" style={{ color: 'var(--ink-secondary)' }}>
                      {entry.response.summary}
                    </p>

                    {entry.mode === 'ai' && (
                      <p
                        className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        Jawapan AI boleh silap - semak dengan nota bab atau guru.
                      </p>
                    )}

                    {entry.response.formula && (
                      <div
                        className="tabular-nums rounded-xl border px-3 py-2 font-bold"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {entry.response.formula}
                      </div>
                    )}

                    {entry.response.analogy && (
                      <div
                        className="rounded-xl p-2.5 leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <strong style={{ color: 'var(--ink-primary)' }}>Analogi Mudah: </strong>
                        {entry.response.analogy}
                      </div>
                    )}

                    {entry.response.examTip && (
                      <div
                        className="rounded-xl p-2.5 leading-relaxed"
                        style={{
                          backgroundColor: 'var(--accent-gold-soft)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <strong>Tip Pemeriksa UASA: </strong>
                        {entry.response.examTip}
                      </div>
                    )}

                    {(entry.response.relatedChapterId || entry.response.relatedLabId) && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {entry.response.relatedChapterId && (
                          <Link
                            to={`/bab/${entry.response.relatedChapterId}`}
                            onClick={() => {
                    setPinUnlocked(false);
                    setPinInput('');
                    setPinError('');
                    closeBot();
                  }}
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
                            style={{
                              backgroundColor: 'var(--accent-primary)',
                              color: 'var(--ink-on-accent)',
                            }}
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{entry.response.relatedChapterLabel ?? 'Buka Bab'}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )}
                        {entry.response.relatedLabId && (
                          <Link
                            to={`/makmal?lab=${entry.response.relatedLabId}`}
                            onClick={() => {
                    setPinUnlocked(false);
                    setPinInput('');
                    setPinError('');
                    closeBot();
                  }}
                            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--accent-primary)',
                            }}
                          >
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Cuba Makmal Maya</span>
                          </Link>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {entry.response.suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          disabled={isLoading}
                          onClick={() => void runQuery(sug)}
                          className="rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors disabled:opacity-50"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div
                  className="inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--bg-mint)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>SainsBot AI sedang menaip...</span>
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t p-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Taip topik sains atau soalan bebas..."
                aria-label="Soalan untuk SainsBot"
                className="flex-1 rounded-full border px-3.5 py-2 text-xs"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              />
              <button
                type="submit"
                disabled={isLoading}
                aria-label="Hantar soalan ke SainsBot"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
