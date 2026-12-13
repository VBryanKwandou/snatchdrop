import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// In local dev, /api goes to scripts/dev-api.mjs, which runs the same handlers Vercel runs.
const api = { '/api': 'http://localhost:8787' }

export default defineConfig({
  plugins: [react()],
  server: { proxy: api },
  preview: { proxy: api },
})
