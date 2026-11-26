import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* base './': zbudowana wersja działa z dowolnego adresu (GitHub Pages, Netlify, zwykły folder) */
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 8810, strictPort: true }
});
