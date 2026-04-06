import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget =
    env.VITE_PROXY_TARGET || 'https://dinehbekeyahtours-api.4dmdemos.com'

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5173,
      // Dev only: same-origin /api and /uploads → remote API (avoids browser CORS from localhost)
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true, secure: true },
        '/uploads': { target: apiTarget, changeOrigin: true, secure: true },
      },
    },
  }
})
