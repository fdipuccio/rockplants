import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // In sviluppo le API e le foto sono servite da `wrangler dev` (porta 8787).
  server: { proxy: { '/api': 'http://localhost:8787', '/img': 'http://localhost:8787' } },
})
