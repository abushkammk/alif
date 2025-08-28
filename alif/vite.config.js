import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()], 
  
  base: '/', 
  
  build: {
    outDir: 'dist',
  },

  // --- ДОБАВЬТЕ ЭТОТ БЛОК ---
  server: {
    proxy: {
      // Все запросы, начинающиеся с /api, будут перенаправлены
      '/api': {
        target: 'http://localhost:5000', // Адрес вашего бэкенд-сервера
        changeOrigin: true, // Необходимо для корректной работы прокси
      },
    }
  }
  // -------------------------
})