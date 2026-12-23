import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages has no SPA rewrites: a refresh on /kdp-designs would return its
// own 404 page. It serves 404.html for unknown paths instead, so ship a copy of
// index.html under that name and let React Router render the requested route.
const githubPagesSpaFallback = () => ({
  name: 'github-pages-spa-fallback',
  apply: 'build',
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist')
    copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  // Served from the root of the custom domain (nexmax.org). An absolute base
  // keeps asset URLs working on nested routes such as /mobile-apps/nsuna.
  base: '/',
  plugins: [
    react(),
    // Resizes and converts images at build time (see src/assets/imageMap.js).
    imagetools(),
    githubPagesSpaFallback(),
  ],
  server: {
    port: 3000,
  }
})
