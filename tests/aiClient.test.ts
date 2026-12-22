import { describe, expect, it, vi } from 'vitest';
import { allChapters } from '../src/data';
import {
  AI_PROVIDER_PRESETS,
  askSainsBotWithAi,
  createDefaultAiConfig,
  testAiConnection,
  type AiConfig,
} from '../src/lib/aiClient';
import { createDefaultProgress, exportProgressJson } from '../src/lib/storage';

describe('SainsBot AI Percuma (Zhipu GLM / OpenRouter / Offline Fallback)', () => {
  it('menggunakan mod luar talian secara lalai atau apabila kunci kosong tanpa memanggil fetch', async () => {
    const fetchSpy = vi.fn();
    const offlineCfg = createDefaultAiConfig();

    const res1 = await askSainsBotWithAi(
      'Formula ketumpatan',
      allChapters,
      offlineCfg,
      false,
      fetchSpy as unknown as typeof fetch,
    );
    expect(res1.mode).toBe('offline');
    expect(res1.response.formula).toContain('ρ = m / V');
    expect(fetchSpy).not.toHaveBeenCalled();

    const keyMissingCfg: AiConfig = {
      ...offlineCfg,
      provider: 'zai-global',
      apiKey: '',
    };
    const res2 = await askSainsBotWithAi(
      'Asid vs alkali',
      allChapters,
      keyMissingCfg,
      false,
      fetchSpy as unknown as typeof fetch,
    );
    expect(res2.mode).toBe('offline');
    expect(res2.response.relatedChapterId).toBe('f2-6');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('memanggil Z.ai GLM / OpenRouter dengan betul dan mengekalkan pautan bab serta makmal KSSM', async () => {
    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content:
                  'Ketumpatan ialah jisim per unit isi padu (ρ = m / V). Jika kurang daripada 1.0 g/cm³, objek akan terapung di atas air.',
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });

    const zaiCfg: AiConfig = {
      provider: 'zai-global',
      apiKey: 'test-zai-secret',
      baseUrl: AI_PROVIDER_PRESETS['zai-global'].baseUrl,
      model: 'glm-4.5-flash',
    };

    const resZai = await askSainsBotWithAi(
      'Formula ketumpatan',
      allChapters,
      zaiCfg,
      true,
      mockFetch as unknown as typeof fetch,
    );
    expect(resZai.mode).toBe('ai');
    expect(resZai.modelUsed).toBe('glm-4.5-flash');
    expect(resZai.response.summary).toContain('Ketumpatan ialah jisim');
    expect(resZai.response.relatedChapterId).toBe('f1-1');
    expect(resZai.response.relatedLabId).toBe('density-lab');

    const [calledUrl, init] = mockFetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(calledUrl).toBe('https://api.z.ai/api/paas/v4/chat/completions');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer test-zai-secret');

    const orCfg: AiConfig = {
      provider: 'openrouter',
      apiKey: 'test-or-secret',
      baseUrl: AI_PROVIDER_PRESETS.openrouter.baseUrl,
      model: 'openrouter/free',
    };
    await askSainsBotWithAi(
      'Asid vs alkali',
      allChapters,
      orCfg,
      false,
      mockFetch as unknown as typeof fetch,
    );
    const [orUrl, orInit] = mockFetch.mock.calls[1] as unknown as [string, RequestInit];
    expect(orUrl).toBe('https://openrouter.ai/api/v1/chat/completions');
    expect((orInit.headers as Record<string, string>)['X-Title']).toBe('SainsMudah');
  });

  it('kembali ke mod luar talian secara selamat apabila pelayan AI memulangkan 401, 429, atau ralat rangkaian', async () => {
    const fetch401 = vi.fn(async () => new Response('Unauthorized', { status: 401 }));
    const zaiCfg: AiConfig = {
      provider: 'zai-global',
      apiKey: 'bad-key',
      baseUrl: AI_PROVIDER_PRESETS['zai-global'].baseUrl,
      model: 'glm-4.5-flash',
    };

    const r401 = await askSainsBotWithAi(
      'Litar bersiri vs selari',
      allChapters,
      zaiCfg,
      false,
      fetch401 as unknown as typeof fetch,
    );
    expect(r401.mode).toBe('offline');
    expect(r401.fallbackNotice).toContain('401/403');
    expect(r401.response.relatedChapterId).toBe('f2-7');

    const fetch429 = vi.fn(async () => new Response('Rate Limit', { status: 429 }));
    const r429 = await askSainsBotWithAi(
      'Endotermik vs eksotermik',
      allChapters,
      zaiCfg,
      false,
      fetch429 as unknown as typeof fetch,
    );
    expect(r429.mode).toBe('offline');
    expect(r429.fallbackNotice).toContain('429');
    expect(r429.response.relatedChapterId).toBe('f3-5');

    const fetchCrash = vi.fn(async () => {
      throw new Error('Network error');
    });
    const rCrash = await askSainsBotWithAi(
      'Tips Skor A UASA',
      allChapters,
      zaiCfg,
      false,
      fetchCrash as unknown as typeof fetch,
    );
    expect(rCrash.mode).toBe('offline');
    expect(rCrash.fallbackNotice).toContain('Gagal menghubungi');
    expect(rCrash.response.summary).toContain('82');
  });

  it('testAiConnection menyemak kunci kosong dan mengesahkan sambungan berjaya', async () => {
    const missing = await testAiConnection({
      provider: 'zai-global',
      apiKey: '   ',
      baseUrl: AI_PROVIDER_PRESETS['zai-global'].baseUrl,
      model: 'glm-4.5-flash',
    });
    expect(missing.ok).toBe(false);

    const okFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({ choices: [{ message: { content: 'Ketumpatan ialah jisim per isi padu.' } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
    const okRes = await testAiConnection(
      {
        provider: 'bigmodel-cn',
        apiKey: 'cn-key',
        baseUrl: AI_PROVIDER_PRESETS['bigmodel-cn'].baseUrl,
        model: 'glm-4-flash',
      },
      okFetch as unknown as typeof fetch,
    );
    expect(okRes.ok).toBe(true);
    expect(okRes.message).toContain('glm-4-flash');
  });

  it('eksport sandaran JSON tidak pernah membocorkan kunci API AI', () => {
    const exported = exportProgressJson(createDefaultProgress());
    expect(exported).not.toContain('apiKey');
    expect(exported).not.toContain('sainsmudah_ai_config');
  });
});
