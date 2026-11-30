import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// In development, /api/tmdb is proxied to TMDB with the key from TMDB_API_KEY
// (in .env), the same thing the Vercel function does in production.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      port: 5173,
      open: true,
      proxy: {
        '/api/tmdb': {
          target: 'https://api.themoviedb.org',
          changeOrigin: true,
          rewrite: (path) => {
            const rewritten = path.replace(/^\/api\/tmdb/, '/3')
            const sep = rewritten.includes('?') ? '&' : '?'
            return `${rewritten}${sep}api_key=${encodeURIComponent(env.TMDB_API_KEY || '')}`
          }
        }
      }
    },
    preview: {
      proxy: {
        '/api/tmdb': {
          target: 'https://api.themoviedb.org',
          changeOrigin: true,
          rewrite: (path) => {
            const rewritten = path.replace(/^\/api\/tmdb/, '/3')
            const sep = rewritten.includes('?') ? '&' : '?'
            return `${rewritten}${sep}api_key=${encodeURIComponent(env.TMDB_API_KEY || '')}`
          }
        }
      }
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.js',
      css: false
    }
  }
})
