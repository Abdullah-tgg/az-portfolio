import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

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

// GitHub Pages has no SPA rewrites. Two things make client-side routes work:
//  - every known route gets its own copy of index.html as `<route>.html`
//    (Pages serves /kdp-designs from kdp-designs.html with a 200, so the
//    pages are real, indexable pages rather than error pages);
//  - 404.html (another copy) catches unknown paths, and React Router shows
//    its "Page not found" page.
const readJson = (file) => JSON.parse(readFileSync(resolve(import.meta.dirname, file), 'utf8'))
const knownRoutes = () => [
  'blogs',
  'DetailedAbout',
  'ebooks-designing',
  'kdp-designs',
  'mobile-apps',
  ...readJson('src/assets/data/mobile-apps.json').map((app) => `mobile-apps/${app.id}`),
  ...readJson('src/assets/data/ebooks.json').map((ebook) => `ebook-details/${ebook.id}`),
]

const githubPagesRoutes = () => ({
  name: 'github-pages-routes',
  apply: 'build',
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist')
    const index = resolve(dist, 'index.html')
    for (const route of knownRoutes()) {
      const file = resolve(dist, `${route}.html`)
      mkdirSync(dirname(file), { recursive: true })
      copyFileSync(index, file)
    }
    // /mobile-apps is also a folder (its detail pages live in it), and Pages
    // resolves the folder first: give the folder an index too.
    copyFileSync(index, resolve(dist, 'mobile-apps', 'index.html'))
    copyFileSync(index, resolve(dist, '404.html'))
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
    githubPagesRoutes(),
  ],
  server: {
    port: 3000,
  }
})
