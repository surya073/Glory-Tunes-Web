import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { handleInquiry } from './server/inquiry.mjs'

/** Serves the same /api/inquiry endpoint during `npm run dev` as `npm start` does. */
const inquiryApi = {
  name: 'inquiry-api',
  configureServer(server) {
    server.middlewares.use('/api/inquiry', handleInquiry)
  },
}

export default defineConfig(({ mode }) => {
  // Server-only values: put on process.env, never exposed to client code.
  const env = loadEnv(mode, process.cwd(), ['SMTP_', 'INQUIRY_'])
  for (const [key, value] of Object.entries(env)) if (value) process.env[key] = value

  return {
    plugins: [react(), tailwindcss(), inquiryApi],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  }
})
