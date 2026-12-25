import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import pages from './pages.plugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pages()],
  // Pictures stay files, so the pages made at build time can point at them.
  build: { assetsInlineLimit: 0 },
})
