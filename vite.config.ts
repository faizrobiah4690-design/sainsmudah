import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTE_SEO, SITE_URL } from './src/lib/seo';

function routeShells() {
  return {
    name: 'sainsmudah-route-shells',
    closeBundle() {
      const dist = join(process.cwd(), 'dist');
      const shell = readFileSync(join(dist, 'index.html'), 'utf8');
      for (const route of ROUTE_SEO) {
        if (route.path === '/') continue;
        const canonical = SITE_URL + route.path;
        const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        let html = shell
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
          .replace(/(<meta property="og:title"\s+content=")[^"]*(")/s, `$1${esc(route.title)}$2`)
          .replace(/(<meta property="og:description"\s+content=")[^"]*(")/s, `$1${esc(route.description)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
          .replace(/(<meta name="twitter:title"\s+content=")[^"]*(")/s, `$1${esc(route.title)}$2`)
          .replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/s, `$1${esc(route.description)}$2`);
        const dir = join(dist, route.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), routeShells()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
          }
          if (id.includes('/src/data/deepNotes')) return 'data-deepnotes';
          if (id.includes('/src/data/youtubeVideosBm')) return 'data-videos-bm';
          if (id.includes('/src/data/youtubeVideosF')) return 'data-videos-en';
          if (
            id.includes('/src/data/form1') ||
            id.includes('/src/data/form2') ||
            id.includes('/src/data/form3') ||
            id.includes('/src/data/index.ts')
          ) {
            return 'data-curriculum';
          }
          if (id.includes('/src/games/data/gamesCatalog')) return 'data-games-catalog';
          if (id.includes('/src/data/chapterMedia')) return 'data-chapter-media';
          if (id.includes('/src/data/formulas')) return 'data-formulas';
          if (id.includes('/src/games/core/')) return 'games-core';
          return undefined;
        },
      },
    },
  },
});
