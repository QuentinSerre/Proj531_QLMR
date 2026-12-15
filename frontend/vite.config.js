import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // URL du backend PHP : à définir dans frontend/.env.local (non versionné)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: env.API_TARGET || 'http://localhost/idu/qlmr/Proj531_QLMR/backend/public/',
          changeOrigin: true,
        },
      },
    },
  }
})
