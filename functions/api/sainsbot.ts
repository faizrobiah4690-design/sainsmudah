interface CloudflareEnv {
  AI_API_KEY?: string;
  AI_BASE_URL?: string;
  AI_MODEL?: string;
}

interface PagesContext {
  request: Request;
  env: CloudflareEnv;
}

interface IncomingBody {
  messages?: Array<{ role: string; content: string }>;
  query?: string;
  model?: string;
}

const DEFAULT_BASE_URL = 'https://api.z.ai/api/paas/v4/chat/completions';
const DEFAULT_MODEL = 'glm-4.5-flash';

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const apiKey = context.env.AI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: 'Pemboleh ubah AI_API_KEY belum ditetapkan pada pelayan Cloudflare Pages.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  let body: IncomingBody;
  try {
    body = (await context.request.json()) as IncomingBody;
  } catch {
    return new Response(JSON.stringify({ error: 'Permintaan JSON tidak sah.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const messages = Array.isArray(body.messages) && body.messages.length > 0
    ? body.messages.slice(0, 6)
    : [{ role: 'user', content: String(body.query ?? '').slice(0, 800) }];

  const targetUrl = context.env.AI_BASE_URL || DEFAULT_BASE_URL;
  const model = context.env.AI_MODEL || body.model || DEFAULT_MODEL;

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
