import { defineConfig } from 'vite';
import { configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';

import { cloudflare } from "@cloudflare/vite-plugin";

// `--mode capacitor` builds the bundle shipped inside the iOS app. The
// Cloudflare plugin only matters for web deploys and would otherwise copy
// wrangler.json / .assetsignore (with local absolute paths) into the app.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'capacitor' ? [react()] : [react(), cloudflare()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change far less often than the app, so the web version can
        // keep them cached across deploys.
        manualChunks: {
          react: ['react', 'react-dom', 'react-dom/client'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  test: {
    // Playwright owns e2e/; Vitest would otherwise try to run those specs.
    // build/ holds Xcode's package checkouts, which ship their own test files.
    exclude: [...configDefaults.exclude, 'e2e/**', 'build/**', 'ios/**', 'dist-e2e/**'],
  },
}));
