import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '127.0.0.1' },
  build: {
    rollupOptions: {
      output: {
        // Cache the question library separately from the interface and artwork.
        manualChunks(id) {
          if (id.includes('/src/data/')) return 'questions'
        },
      },
    },
  },
})
