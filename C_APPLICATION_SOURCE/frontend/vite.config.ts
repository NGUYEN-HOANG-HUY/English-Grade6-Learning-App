/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 127.0.0.1 like the app server on 4100. A later /api proxy must rewrite Host AND Origin:
  // app/server.mjs rejects any Host or Origin other than 127.0.0.1:4100.
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  test: { environment: 'jsdom' },
})
