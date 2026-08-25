import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { compression } from 'vite-plugin-compression2';
import { visualizer } from 'rollup-plugin-visualizer';

// Performance-focused Vite config:
// - gzip + brotli pre-compression for smaller network payloads
// - manual vendor chunk splitting so browsers cache libraries separately from app code
// - bundle visualizer report (dist/stats.html) to spot bloat
export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'gzip' }),
    compression({ algorithm: 'brotliCompress', exclude: [/\.(br)$/, /\.(gz)$/] }),
    visualizer({ filename: 'dist/stats.html', gzipSize: true }),
  ],
  server: {
    port: 5173,
    proxy: {
      // Proxies /api calls to the Express backend in dev, avoids CORS setup
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2018',
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
          'ui-vendor': ['framer-motion', 'lucide-react', 'swiper'],
        },
      },
    },
  },
});
