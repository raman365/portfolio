import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The hero's "Download CV" button appears only when this file exists.
const hasCv = existsSync(fileURLToPath(new URL('./public/cv.pdf', import.meta.url)));

// https://vite.dev/config/
export default defineConfig({
  // Served from https://raman365.github.io/portfolio/ on GitHub Pages
  base: '/portfolio/',
  plugins: [react()],
  define: {
    __HAS_CV__: JSON.stringify(hasCv),
  },
  build: {
    outDir: 'build',
  },
});
