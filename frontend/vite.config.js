import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During local dev, /api is proxied to the backend so the frontend and API
// share an origin (same as the nginx setup in production).
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY || 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  build: { outDir: 'dist', sourcemap: false },
});
