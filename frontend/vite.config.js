import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:8000' // se você tiver uma API local (FastAPI/Express)
    }
  }
})
