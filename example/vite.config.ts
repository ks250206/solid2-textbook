import { defineConfig } from 'vite';
import solid from '@solidjs/vite-plugin';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: '/solid2-textbook/demo/',
  plugins: [solid()],
  build: {
    outDir: fileURLToPath(new URL('../dist/demo/', import.meta.url)),
    emptyOutDir: true,
  },
});
