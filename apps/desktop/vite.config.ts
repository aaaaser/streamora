import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@streamora/types': path.resolve(import.meta.dirname, '../../packages/types/src/index.ts'),
      '@streamora/shared': path.resolve(import.meta.dirname, '../../packages/shared/src/index.ts'),
      '@streamora/i18n': path.resolve(import.meta.dirname, '../../packages/i18n/src/index.ts'),
      '@streamora/ui/styles': path.resolve(import.meta.dirname, '../../packages/ui/src/styles/index.css'),
      '@streamora/ui': path.resolve(import.meta.dirname, '../../packages/ui/src/index.ts'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: 'ws',
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
});
