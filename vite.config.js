import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      // 代理后端 API / Proxy backend API
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      // 代理 WebSocket / Proxy WebSocket
      '/ws': {
        target: 'ws://localhost:3001',
        ws: true,
      },
    },
  },
});
