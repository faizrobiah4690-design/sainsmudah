export const config = {
  runtime: 'edge',
};

const DEFAULT_BASE_URL = 'https://api.z.ai/api/paas/v4/chat/completions';
const DEFAULT_MODEL = 'glm-4.5-flash';

interface IncomingBody {
  messages?: Array<{ role: string; content: string }>;
  query?: string;
  model?: string;
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Gunakan kaedah POST sahaja.' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
  const apiKey = env?.AI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: 'Pemboleh ubah AI_API_KEY belum ditetapkan pada tetapan projek Vercel.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  let body: IncomingBody;
  try {
    body = (await request.json()) as IncomingBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Permintaan JSON tidak sah.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const messages = Array.isArray(body.messages) && body.messages.length > 0
    ? body.messages.slice(0, 6)
    : [{ role: 'user', content: String(body.query ?? '').slice(0, 800) }];

  const targetUrl = env?.AI_BASE_URL || DEFAULT_BASE_URL;
  const model = env?.AI_MODEL || body.model || DEFAULT_MODEL;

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
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Gagal menghubungi pelayan AI huluan.' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  } finally {
    clearTimeout(timer);
  }
}
