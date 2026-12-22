import { askSainsBot, type BotResponse } from './sainsBot';
import type { Chapter } from '../types/science';

export type AiProviderId =
  | 'offline'
  | 'zai-global'
  | 'bigmodel-cn'
  | 'openrouter'
  | 'proxy'
  | 'custom';

export interface AiConfig {
  provider: AiProviderId;
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface AiProviderPreset {
  id: AiProviderId;
  label: string;
  shortLabel: string;
  description: string;
  baseUrl: string;
  defaultModel: string;
  requiresKey: boolean;
  signupUrl?: string;
}

export const AI_CONFIG_STORAGE_KEY = 'sainsmudah_ai_config_v1';

export const AI_PROVIDER_PRESETS: Record<AiProviderId, AiProviderPreset> = {
  offline: {
    id: 'offline',
    label: 'Mod Luar Talian (100% Percuma, 0 API Key)',
    shortLabel: 'Luar Talian',
    description:
      'Gunakan pangkalan ilmu tempatan SainsMudah merentas 32 bab KSSM, formula, dan KPS tanpa sambungan luar.',
    baseUrl: '',
    defaultModel: 'local-kssm-v2',
    requiresKey: false,
  },
  'zai-global': {
    id: 'zai-global',
    label: 'Zhipu AI / Z.ai Global (GLM Flash Percuma)',
    shortLabel: 'Z.ai GLM',
    description:
      'Peringkat percuma rasmi ($0.00) untuk model GLM Flash daripada Zhipu AI antarabangsa.',
    baseUrl: 'https://api.z.ai/api/paas/v4/chat/completions',
    defaultModel: 'glm-4.5-flash',
    requiresKey: true,
    signupUrl: 'https://z.ai',
  },
  'bigmodel-cn': {
    id: 'bigmodel-cn',
    label: 'Zhipu BigModel China (GLM-4-Flash Percuma)',
    shortLabel: 'BigModel CN',
    description:
      'Titik akhir tanah besar China (open.bigmodel.cn) dengan sokongan model GLM-4-Flash percuma.',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    defaultModel: 'glm-4-flash',
    requiresKey: true,
    signupUrl: 'https://open.bigmodel.cn',
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter Percuma (:free)',
    shortLabel: 'OpenRouter',
    description:
      'Laluan automatik ke model percuma (DeepSeek, Qwen, GLM :free) dengan had kadar harian percuma.',
    baseUrl: 'https://openrouter.ai/api/v1/chat/completions',
    defaultModel: 'openrouter/free',
    requiresKey: true,
    signupUrl: 'https://openrouter.ai',
  },
  proxy: {
    id: 'proxy',
    label: 'Proksi Pelayan Sendiri (/api/sainsbot)',
    shortLabel: 'Proksi Web',
    description:
      'Menghubungi fungsi Cloudflare Pages atau Vercel anda sendiri tanpa mendedahkan kunci di pelayar.',
    baseUrl: '/api/sainsbot',
    defaultModel: 'glm-4.5-flash',
    requiresKey: false,
  },
  custom: {
    id: 'custom',
    label: 'Titik Akhir Serasi OpenAI Tersuai',
    shortLabel: 'Tersuai',
    description:
      'Masukkan mana-mana URL Chat Completions serasi OpenAI dan nama model pilihan anda.',
    baseUrl: 'https://api.z.ai/api/paas/v4/chat/completions',
    defaultModel: 'glm-4.5-flash',
    requiresKey: true,
  },
};

export function createDefaultAiConfig(): AiConfig {
  return {
    provider: 'offline',
    apiKey: '',
    baseUrl: AI_PROVIDER_PRESETS['zai-global'].baseUrl,
    model: AI_PROVIDER_PRESETS['zai-global'].defaultModel,
  };
}

export function loadAiConfig(): AiConfig {
  try {
    const raw = window.localStorage.getItem(AI_CONFIG_STORAGE_KEY);
    if (!raw) return createDefaultAiConfig();
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return createDefaultAiConfig();
    }
    const obj = parsed as Record<string, unknown>;
    const provider: AiProviderId =
      typeof obj.provider === 'string' && obj.provider in AI_PROVIDER_PRESETS
        ? (obj.provider as AiProviderId)
        : 'offline';
    const preset = AI_PROVIDER_PRESETS[provider];
    return {
      provider,
      apiKey: typeof obj.apiKey === 'string' ? obj.apiKey.trim() : '',
      baseUrl:
        typeof obj.baseUrl === 'string' && obj.baseUrl.trim().length > 0
          ? obj.baseUrl.trim()
          : preset.baseUrl,
      model:
        typeof obj.model === 'string' && obj.model.trim().length > 0
          ? obj.model.trim()
          : preset.defaultModel,
    };
  } catch {
    return createDefaultAiConfig();
  }
}

export function saveAiConfig(config: AiConfig): void {
  try {
    window.localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Abaikan jika storan pelayar disekat
  }
}

export interface AiAskResult {
  response: BotResponse;
  mode: 'offline' | 'ai';
  modelUsed?: string;
  fallbackNotice?: string;
}

function isBlockedHostname(rawHostname: string): boolean {
  const host = rawHostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.endsWith('.localhost')
  ) {
    return true;
  }

  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map(Number);
    if (octets.some((n) => n < 0 || n > 255)) return true;
    const [a, b] = octets;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 192 && b === 168) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
  }

  if (host.includes(':')) {
    if (
      host === '::' ||
      host.startsWith('fe80:') ||
      host.startsWith('fc') ||
      host.startsWith('fd')
    ) {
      return true;
    }
  }

  return false;
}

export function isSafeAiEndpoint(rawUrl: string, provider: AiProviderId): boolean {
  if (provider === 'offline') return true;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  if (provider === 'proxy') {
    if (trimmed === '/api/sainsbot') return true;
    return (
      trimmed.startsWith('/api/') &&
      !trimmed.startsWith('//') &&
      !trimmed.includes('\\') &&
      !/[\r\n\t]/.test(trimmed)
    );
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    if (isBlockedHostname(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

function buildSystemPrompt(localContext: BotResponse, dlpMode: boolean): string {
  const langNote = dlpMode
    ? 'Jawab dalam Bahasa Melayu mudah dan sertakan istilah DLP Bahasa Inggeris dalam kurungan.'
    : 'Jawab dalam Bahasa Melayu yang sangat mudah difahami oleh pelajar lemah Tingkatan 1 hingga 3 di Malaysia.';

  const contextLines = [
    `Tajuk rujukan tempatan: ${localContext.headline}`,
    `Ringkasan KSSM: ${localContext.summary}`,
    localContext.formula ? `Formula berkaitan: ${localContext.formula}` : '',
    localContext.analogy ? `Analogi: ${localContext.analogy}` : '',
    localContext.examTip ? `Tip UASA: ${localContext.examTip}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return [
    'Anda ialah SainsBot, guru tutor Sains KSSM Tingkatan 1, 2 dan 3 yang sabar, mesra, dan tepat.',
    langNote,
    'Fokus kepada kefahaman konsep, analogi kehidupan harian di Malaysia, serta kata kunci pemeriksa UASA (sasaran Gred A >= 82%).',
    'Berikan jawapan ringkas, jelas (3 hingga 5 ayat atau poin pendek), dan elakkan simbol sengkang panjang.',
    '',
    'Konteks KSSM dari pangkalan data SainsMudah:',
    contextLines,
  ].join('\n');
}

function resolveRequestDetails(aiConfig: AiConfig): {
  endpoint: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
} {
  const preset = AI_PROVIDER_PRESETS[aiConfig.provider];
  const endpoint = aiConfig.baseUrl.trim() || preset.baseUrl;
  const model = aiConfig.model.trim() || preset.defaultModel;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (preset.requiresKey && aiConfig.apiKey.trim()) {
    headers.Authorization = `Bearer ${aiConfig.apiKey.trim()}`;
  }

  if (aiConfig.provider === 'openrouter') {
    headers['HTTP-Referer'] =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://sainsmudah.app';
    headers['X-Title'] = 'SainsMudah';
  }

  return {
    endpoint,
    headers,
    body: {
      model,
      temperature: 0.4,
      max_tokens: 450,
    },
  };
}

function extractAssistantText(payload: unknown): string {
  if (typeof payload !== 'object' || payload === null) return '';
  const data = payload as Record<string, unknown>;
  if (typeof data.reply === 'string' && data.reply.trim()) {
    return data.reply.trim();
  }
  const choices = data.choices;
  if (!Array.isArray(choices) || choices.length === 0) return '';
  const first = choices[0];
  if (typeof first !== 'object' || first === null) return '';
  const message = (first as Record<string, unknown>).message;
  if (typeof message !== 'object' || message === null) return '';
  const content = (message as Record<string, unknown>).content;
  return typeof content === 'string' ? content.trim() : '';
}

function mapHttpErrorNotice(status: number): string {
  if (status === 401 || status === 403) {
    return 'Kunci API tidak sah atau tiada kebenaran (401/403). SainsBot bertukar ke mod luar talian.';
  }
  if (status === 429) {
    return 'Had kadar percuma penyedia AI penuh buat sementara (429). SainsBot bertukar ke mod luar talian.';
  }
  return `Pelayan AI memulangkan ralat HTTP ${status}. SainsBot bertukar ke mod luar talian.`;
}

export async function askSainsBotWithAi(
  query: string,
  chapters: Chapter[],
  aiConfig: AiConfig,
  dlpMode: boolean,
  fetchImpl: typeof fetch = fetch,
): Promise<AiAskResult> {
  const localResponse = askSainsBot(query, chapters);
  const preset = AI_PROVIDER_PRESETS[aiConfig.provider];

  if (
    aiConfig.provider === 'offline' ||
    (preset.requiresKey && aiConfig.apiKey.trim().length === 0)
  ) {
    return {
      response: localResponse,
      mode: 'offline',
    };
  }

  const { endpoint, headers, body } = resolveRequestDetails(aiConfig);
  if (!endpoint) {
    return {
      response: localResponse,
      mode: 'offline',
      fallbackNotice: 'URL titik akhir AI kosong. Menggunakan mod luar talian.',
    };
  }
  if (!isSafeAiEndpoint(endpoint, aiConfig.provider)) {
    return {
      response: localResponse,
      mode: 'offline',
      fallbackNotice:
        'URL titik akhir AI tidak selamat (hanya HTTPS awam atau proksi /api/... dibenarkan). SainsBot bertukar ke mod luar talian.',
    };
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 18000);

  try {
    const messages = [
      { role: 'system', content: buildSystemPrompt(localResponse, dlpMode) },
      { role: 'user', content: query.trim() },
    ];

    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        ...body,
        messages,
        query: query.trim(),
        dlpMode,
      }),
    });

    if (!res.ok) {
      return {
        response: localResponse,
        mode: 'offline',
        fallbackNotice: mapHttpErrorNotice(res.status),
      };
    }

    const json: unknown = await res.json();
    const replyText = extractAssistantText(json);

    if (!replyText) {
      return {
        response: localResponse,
        mode: 'offline',
        fallbackNotice: 'Jawapan AI kosong. Menggunakan jawapan luar talian SainsMudah.',
      };
    }

    const modelName = String(body.model ?? preset.defaultModel);
    const merged: BotResponse = {
      headline: localResponse.relatedChapterLabel
        ? `Jawapan AI (${localResponse.relatedChapterLabel})`
        : `Jawapan SainsBot AI`,
      summary: replyText,
      formula: localResponse.formula,
      examTip: localResponse.examTip,
      relatedChapterId: localResponse.relatedChapterId,
      relatedChapterLabel: localResponse.relatedChapterLabel,
      relatedLabId: localResponse.relatedLabId,
      suggestions: localResponse.suggestions,
    };

    return {
      response: merged,
      mode: 'ai',
      modelUsed: modelName,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      response: localResponse,
      mode: 'offline',
      fallbackNotice: isAbort
        ? 'Sambungan AI melebihi had masa 18 saat. SainsBot bertukar ke mod luar talian.'
        : 'Gagal menghubungi pelayan AI (semak internet, CORS, atau URL). SainsBot bertukar ke mod luar talian.',
    };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

export async function testAiConnection(
  aiConfig: AiConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: boolean; message: string }> {
  const preset = AI_PROVIDER_PRESETS[aiConfig.provider];

  if (aiConfig.provider === 'offline') {
    return {
      ok: true,
      message: 'Mod luar talian sedia digunakan tanpa sebarang kunci API.',
    };
  }

  if (preset.requiresKey && aiConfig.apiKey.trim().length === 0) {
    return {
      ok: false,
      message: 'Sila masukkan API key anda sebelum menguji sambungan.',
    };
  }

  const { endpoint, headers, body } = resolveRequestDetails(aiConfig);
  if (!endpoint) {
    return { ok: false, message: 'URL titik akhir tidak sah.' };
  }
  if (!isSafeAiEndpoint(endpoint, aiConfig.provider)) {
    return {
      ok: false,
      message:
        'URL titik akhir ditolak atas sebab keselamatan. Gunakan URL HTTPS awam tanpa maklumat log masuk atau proksi /api/sainsbot.',
    };
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        ...body,
        max_tokens: 32,
        messages: [
          { role: 'system', content: 'Balas ringkas dalam Bahasa Melayu.' },
          { role: 'user', content: 'Sebutkan maksud ketumpatan dalam satu ayat.' },
        ],
        query: 'Sebutkan maksud ketumpatan dalam satu ayat.',
      }),
    });

    if (!res.ok) {
      return { ok: false, message: mapHttpErrorNotice(res.status) };
    }

    const json: unknown = await res.json();
    const reply = extractAssistantText(json);
    if (!reply) {
      return {
        ok: false,
        message: 'Sambungan berjaya tetapi format jawapan model tidak dikenali.',
      };
    }

    return {
      ok: true,
      message: `Sambungan AI berjaya menggunakan model ${String(body.model)}!`,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      message: isAbort
        ? 'Sambungan tamat masa (15s). Cuba periksa rangkaian atau penyedia AI.'
        : 'Gagal menghubungi pelayan AI. Pastikan URL betul dan tiada sekatan CORS.',
    };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}
