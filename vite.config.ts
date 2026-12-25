import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
