import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// `?screen=iphone` crops an app mockup (src/assets/images/apps/**, all 1080x1920 on
// the same iPhone template with a white background) down to just its screen,
// so pages can draw their own device frame on the dark theme. Runs after
// auto-orientation and before the resize, so `?screen=iphone&w=800` means "crop, then resize the crop".
const MOCKUP_SCREEN = { left: 172, top: 101, width: 780, height: 1712 }
const screenCrop = (config, ctx) => {
  if (config.screen !== 'iphone') return undefined
  ctx.useParam('screen')
  return (state, image) => {
    // Later transforms (resize) size the output from state.info, so record the crop.
    state.info.width = MOCKUP_SCREEN.width
    state.info.height = MOCKUP_SCREEN.height
    return image.extract(MOCKUP_SCREEN)
  }
}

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
    imagetools({
      // After autoOrient (which resets the recorded size), before resize.
      extendTransforms: (builtins) => {
        const i = builtins.findIndex((factory) => factory.name === 'autoOrient')
        return [...builtins.slice(0, i + 1), screenCrop, ...builtins.slice(i + 1)]
      },
    }),
    githubPagesSpaFallback(),
  ],
  server: {
    port: 3000,
  }
})
