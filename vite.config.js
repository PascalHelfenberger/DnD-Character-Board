import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// base './' : alle Verweise bleiben relativ, die Seite läuft unter jeder Adresse.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: [{ find: '@', replacement: path.resolve('src') }, { find: /^cn$/, replacement: path.resolve('src/lib/utils.ts') }] },
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
})
