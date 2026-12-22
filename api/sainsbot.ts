export const config = {
  runtime: 'edge',
};

const DEFAULT_BASE_URL = 'https://api.z.ai/api/paas/v4/chat/completions';
const DEFAULT_MODEL = 'glm-4.5-flash';
const TUTOR_SYSTEM_PROMPT =
  'Anda ialah tutor Sains KSSM Tingkatan 1, 2 dan 3 di Malaysia. Jawab dengan jelas, ringkas, tepat, dan mudah difahami dalam Bahasa Melayu (sertakan istilah DLP jika diminta). Fokus pada konsep teras, analogi kehidupan harian di Malaysia, dan kata kunci pemeriksa UASA.';
const SECURITY_HEADERS = {
  'Content-Type': 'application/json',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

interface IncomingBody {
  messages?: Array<{ role: string; content: string }>;
  query?: string;
}

function buildSanitizedMessages(body: IncomingBody): Array<{ role: 'system' | 'user' | 'assistant'; content: string }> {
  const safeCallerMessages: Array<{ role: 'user' | 'assistant'; content: string }> = [];

  if (Array.isArray(body.messages)) {
    for (const msg of body.messages) {
      if (typeof msg !== 'object' || msg === null) continue;
      if (msg.role !== 'user' && msg.role !== 'assistant') continue;
      if (typeof msg.content !== 'string') continue;
      const trimmed = msg.content.trim().slice(0, 800);
      if (!trimmed) continue;
      safeCallerMessages.push({ role: msg.role, content: trimmed });
      if (safeCallerMessages.length >= 6) break;
    }
  }

  if (safeCallerMessages.length === 0) {
    const fallbackQuery = String(body.query ?? '').trim().slice(0, 800);
    if (fallbackQuery) {
      safeCallerMessages.push({ role: 'user', content: fallbackQuery });
    }
  }

  return [{ role: 'system', content: TUTOR_SYSTEM_PROMPT }, ...safeCallerMessages];
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Gunakan kaedah POST sahaja.' }), {
      status: 405,
      headers: SECURITY_HEADERS,
    });
  }

  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const apiKey = env?.AI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: 'Pemboleh ubah AI_API_KEY belum ditetapkan pada tetapan projek Vercel.',
      }),
      { status: 503, headers: SECURITY_HEADERS },
    );
  }

  let body: IncomingBody;
  try {
    body = (await request.json()) as IncomingBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Permintaan JSON tidak sah.' }), {
      status: 400,
      headers: SECURITY_HEADERS,
    });
  }

  const messages = buildSanitizedMessages(body);
  if (messages.length <= 1) {
    return new Response(JSON.stringify({ error: 'Soalan tidak boleh kosong.' }), {
      status: 400,
      headers: SECURITY_HEADERS,
    });
  }

  const targetUrl = env?.AI_BASE_URL || DEFAULT_BASE_URL;
  const model = env?.AI_MODEL || DEFAULT_MODEL;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 450,
        messages,
      }),
    });

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: SECURITY_HEADERS,
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Gagal menghubungi pelayan AI huluan.' }), {
      status: 502,
      headers: SECURITY_HEADERS,
    });
  } finally {
    clearTimeout(timer);
  }
}
