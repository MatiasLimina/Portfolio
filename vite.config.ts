import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

function resolveBuildMode(command: 'serve' | 'build'): 'development' | 'preview' | 'production' {
  if (command === 'serve') {
    return 'development';
  }
  if (process.env.VERCEL_ENV === 'preview') {
    return 'preview';
  }
  return 'production';
}

export default defineConfig(({ command }) => ({
  plugins: [react()],
  define: {
    __BUILD_MODE__: JSON.stringify(resolveBuildMode(command)),
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: false,
  },
}));
