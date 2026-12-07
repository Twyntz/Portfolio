import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages ne connaît pas les routes de l'application :
// 404.html est une copie de index.html pour que /Portfolio/projets/... fonctionne au rechargement.
const spaFallback = () => ({
  name: 'spa-fallback-404',
  closeBundle() {
    const dist = resolve(__dirname, 'dist')
    copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
  }
})

export default defineConfig({
  base: '/Portfolio/',
  plugins: [vue(), spaFallback()]
})
