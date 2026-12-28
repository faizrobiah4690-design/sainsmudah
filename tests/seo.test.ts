import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildJsonLd, FAQ_ITEMS, ROUTE_SEO, seoForPath } from '../src/lib/seo';

describe('SEO/AEO SainsMudah', () => {
  it('route metadata unik dan merangkumi 32 bab', () => {
    expect(new Set(ROUTE_SEO.map((r) => r.path)).size).toBe(ROUTE_SEO.length);
    expect(ROUTE_SEO.filter((r) => r.path.startsWith('/bab/'))).toHaveLength(32);
    for (const r of ROUTE_SEO) { expect(r.title.length).toBeGreaterThan(10); expect(r.description.length).toBeGreaterThan(40); }
  });
  it('FAQ schema sepadan FAQ kelihatan dan dakwaan jujur', () => {
    const ld = buildJsonLd('/') as { '@graph': Array<Record<string, unknown>> };
    const faq = ld['@graph'].find((g) => g['@type'] === 'FAQPage') as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(FAQ_ITEMS.length);
    expect(JSON.stringify(ld)).toContain('bukan markah rasmi'.length ? 'anggaran latihan sahaja' : '');
    expect(seoForPath('/kemajuan').indexable).toBe(false);
    expect(seoForPath('/bab/f1-2').canonical).toBe('https://sainsmudah.pages.dev/bab/f1-2');
  });
  it('sitemap, robots dan llms wujud dan konsisten', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    expect((sitemap.match(/<url>/g) ?? []).length).toBe(ROUTE_SEO.length);
    expect(readFileSync('public/robots.txt', 'utf8')).toContain('Sitemap: https://sainsmudah.pages.dev/sitemap.xml');
    const llms = readFileSync('public/llms.txt', 'utf8');
    expect(llms).toContain('128 video Bahasa Melayu dan 128 video Bahasa Inggeris');
    for (const f of FAQ_ITEMS) expect(llms).toContain(f.q);
  });
});
