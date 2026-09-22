import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { apiBaseUrl } from './api-config.mjs';


// https://vitejs.dev/config/
export default defineConfig(({command, mode}) => ({
  define: {'import.meta.env.VITE_NEON_API_BASE_URL': JSON.stringify(apiBaseUrl(
    process.env.VITE_NEON_API_BASE_URL || loadEnv(mode, process.cwd(), 'VITE_').VITE_NEON_API_BASE_URL,
    command === 'build' && mode !== 'development',
  ))},
  plugins: [react()],
  base: '/',
  server: {
    hmr: false,
    watch: {
      ignored: ['**/*'],
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-router', 'react-router-dom', 'cookie', 'set-cookie-parser'],
    exclude: ['lucide-react'],
  },
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router', 'react-router-dom'],
  },
}));
