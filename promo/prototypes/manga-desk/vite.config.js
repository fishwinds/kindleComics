import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  define: {
    __TURNTABLE_AUDIO_AVAILABLE__: JSON.stringify(
      existsSync(fileURLToPath(new URL('./public/music/gondola.mp3', import.meta.url))),
    ),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core';
        },
      },
    },
  },
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL('.', import.meta.url)),
        fileURLToPath(new URL('../../website/assets/', import.meta.url)),
        fileURLToPath(new URL('../../../frontend/src/support/', import.meta.url)),
      ],
    },
  },
});
