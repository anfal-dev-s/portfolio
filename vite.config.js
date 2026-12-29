import { copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function staticRouteFallback() {
  return {
    name: 'static-route-fallback',
    apply: 'build',
    async writeBundle({ dir = 'dist' }) {
      await copyFile(resolve(dir, 'index.html'), resolve(dir, '404.html'))
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || (process.env.NODE_ENV === 'production' ? '/portfolio/' : '/'),
  plugins: [react(), tailwindcss(), staticRouteFallback()],
})
