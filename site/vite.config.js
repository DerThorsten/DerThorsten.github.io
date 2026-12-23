import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths, so the built site works from any sub-path.
  base: './',
  // box2d-wasm finds its .wasm file via `new URL(..., import.meta.url)`;
  // pre-bundling would break that path.
  optimizeDeps: { exclude: ['box2d-wasm'] },
});
