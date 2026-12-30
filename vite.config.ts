import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from a sub-path (the repo name "2"),
// so production builds need base '/2/'.
// Local dev stays on '/' so nothing changes while developing.
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/2/' : '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssMinify: true,
  },
}));
