import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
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
    port: 5173,
  },
});
