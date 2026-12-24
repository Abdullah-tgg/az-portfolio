# Nexmax — Portfolio (`az-portfolio`)

Portfolio website for **Nexmax**, a small studio that ships polished design and
software under one roof. We work across two crafts:

- **Design and content**: lead-magnet ebooks, KDP book covers, social media and AI-generated content, by **Abeera Zafar**.
- **Engineering**: web and mobile apps, AI integrations, FFmpeg and WebRTC, by **Abdullah**.

A single-page React app with client-side routing, smooth scrolling and
scroll-driven animation, deployed as a static site to GitHub Pages.

> Live site: <https://nexmax.org>

---

## Features

- **Dark, animated design system** — custom CSS (no Bootstrap), brand-blue accent,
  self-hosted Bricolage Grotesque + Instrument Serif.
- **Motion layer** — Lenis smooth scrolling driven by GSAP's ticker, ScrollTrigger
  reveals, SplitText line reveals, a once-per-session preloader, page transitions,
  and a custom cursor, magnetic buttons and tilt cards on desktop.
- **3D layer** (`src/three`) — one fixed React Three Fiber canvas behind the home
  page. Real work floats in the hero as 3D cards plus a drag-to-spin phone, then
  drifts into the background and flies away as you scroll. Loaded lazily, only
  on screens ≥ 900px with WebGL 2 and enough cores/memory; everyone else gets
  the CSS collage.
- **Design showcase ring** — all ebook + KDP projects on a 3D ring in the same
  canvas: scroll turns it, drag spins it, arrows step it, clicking a cover opens
  its gallery. Without 3D it's a swipeable row of the same covers.
- **App development section** — a sticky section that walks through the apps as
  you scroll: a 3D phone spins between apps and swaps its screen while its back
  (with the Nexmax mark) faces you; case-study text, app index and progress bar
  alongside. Without 3D, a CSS phone cross-fades between the screens.
- **Finishing touches** — a kinetic type band that speeds up and leans with
  scroll velocity, mouse drag-to-scroll testimonials with a progress bar, and a
  paper plane that launches when the contact form sends (EmailJS is loaded only
  on submit).
- **Per-page titles and descriptions** via `src/hooks/useDocumentMeta.js`.
- **Reduced motion respected** — no preloader, cursor or split text; content shows
  immediately for visitors who ask for less motion.
- **Home** — hero with a floating collage of real work, a scroll-reactive "recent
  work" marquee, services, animated stats, studio, full-length testimonials and a
  contact form ([EmailJS](https://www.emailjs.com/), no backend).
- **Optimised images** — every image is converted to WebP at build time in the
  sizes the page needs; app mockups are cropped to just their screen.

## Tech Stack

| Area | Library |
| --- | --- |
| Framework | [React 19](https://react.dev/) |
| Build tool | [Vite 8](https://vite.dev/) (Rolldown) |
| Routing | [React Router 7](https://reactrouter.com/) |
| Animation | [GSAP 3](https://gsap.com/) (ScrollTrigger, SplitText) + [Motion](https://motion.dev/) |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering/) |
| 3D | [three.js](https://threejs.org/) + [React Three Fiber](https://r3f.docs.pmnd.rs/) + [drei](https://drei.docs.pmnd.rs/) |
| Images | [vite-imagetools](https://github.com/JonasKruckenberg/imagetools) |
| Icons | [react-icons](https://react-icons.github.io/react-icons/) |
| Email | [@emailjs/browser](https://www.emailjs.com/) |
| Linting | [ESLint 9](https://eslint.org/) (flat config) |
| Deployment | [gh-pages](https://www.npmjs.com/package/gh-pages) → GitHub Pages |

## Project Structure

```
az-portfolio/
├── index.html                  # Vite entry HTML (meta, icons)
├── vite.config.js              # imagetools (+ app-screen crop), 404.html fallback
├── public/                     # CNAME, favicons, og-image.png, site.webmanifest
└── src/
    ├── main.jsx                # Fonts, styles, BrowserRouter
    ├── App.jsx                 # Shell (smooth scroll, cursor, preloader) + lazy routes
    ├── styles/                 # tokens, base, components, sections, pages
    ├── three/                  # 3D layer: Stage (canvas), stations (where objects
    │                           # sit per scroll stop), Ring (showcase), AppPhone, ringInput,
    │                           # scrollLayout, capability
    ├── motion/                 # GSAP setup, SmoothScroll, Cursor, Preloader,
    │                           # RevealText, Counter, useMagnetic, useTilt
    ├── hooks/useReveal.js      # .reveal → .is-visible on scroll
    ├── assets/
    │   ├── data/               # ebooks, kdp-books, mobile-apps, testimonials (JSON)
    │   ├── images/             # design/, recents/, apps/, team/, services/, brand/…
    │   └── imageMap.js         # resolveImage / resolveScreen / imagesInFolder
    └── components/
        ├── layout/             # Header, Footer, Whatsapp
        ├── ui/                 # Button, SectionHeading, PageHero, Modal, Gallery
        ├── home/               # HomeHero, HeroScene3D, WorkMarquee, Services, Stats,
        │                       # RingShowcase, AppsShowcase, Studio, KineticBand,
        │                       # Testimonials, Contact
        ├── design/             # DesignGallery (Ebooks + KDP pages), ProjectModal
        └── pages/              # one component per route
```

### How images are loaded

Image paths stored as plain strings in the JSON files aren't seen by the
bundler, so `src/assets/imageMap.js` globs the image folders and looks images
up by **filename** (any folder prefix in the JSON is ignored):

- `resolveImage(path, 'thumb' | 'full')` — 800px or 1600px WebP.
- `resolveScreen(path)` — an app mockup cropped to its screen (`?screen=iphone`
  in `vite.config.js`), for drawing inside the CSS phone frame.
- `imagesInFolder('recents')` — every image in a folder, sorted by filename.

The original PNG/JPGs stay in the repo; only the converted WebP files ship.

## Routes

| Path | Component | Description |
| --- | --- | --- |
| `/` | `Home` | Hero, recent work, services, stats, design showcase, app development, studio, testimonials, contact |
| `/DetailedAbout` | `DetailedAbout` | Studio page with team bios |
| `/blogs` | `Blogs` | Latest posts from Abeera's Medium |
| `/ebooks-designing` | `EbooksDesigning` | Ebook design showcase (Abeera) |
| `/ebook-details/:id` | `EbookDetails` | Single ebook page |
| `/kdp-designs` | `KDPDesigns` | KDP cover showcase (Abeera) |
| `/mobile-apps` | `MobileApps` | Mobile app grid (Abdullah) |
| `/mobile-apps/:id` | `MobileAppDetails` | App detail with screenshots, stack & store links |
| `*` | `NotFound` | 404 page |

The site is served from the root of `nexmax.org`, so there's no base path.
GitHub Pages has no SPA rewrites, so the build (see `vite.config.js`):

- writes a copy of `index.html` for every known route as `<route>.html`
  (e.g. `kdp-designs.html`, `mobile-apps/nsuna.html`, `ebook-details/3.html`)
  plus `mobile-apps/index.html`, so each page is served with a 200 and can be
  indexed;
- writes `404.html` for anything else, where React Router shows the
  "Page not found" page.

New apps and ebooks in the JSON data get their route files automatically.

## Performance

Lighthouse (mobile, simulated slow 4G) on the production build: Performance
~80, Accessibility 100, Best Practices 100, SEO 100 on home, ebooks and app
pages. What keeps it there:

- Only the shell and the hero are in the first JS bundle (~147 KB gzip):
  every route, the home sections below the hero, Motion, EmailJS and the
  3D layer are separate chunks.
- Images are WebP at the size they're shown, with intrinsic width/height.
- Fonts are self-hosted; there are no third-party scripts on first load.

## Adding content

### A new mobile app

Add an entry to `src/assets/data/mobile-apps.json`:

```json
{
  "id": "my-app",
  "title": "My App",
  "tagline": "One-line pitch",
  "description": "Longer description shown on the detail page.",
  "platforms": ["iOS", "Android"],
  "stack": ["React Native", "TypeScript"],
  "role": "Mobile developer",
  "year": "2026",
  "links": {
    "playStore": "https://play.google.com/...",
    "appStore": "https://apps.apple.com/..."
  },
  "thumbnail": "myAppThumbnail.png",
  "images": ["m1.png", "m2.png"]
}
```

Put the images in `src/assets/images/apps/<app>/`. Screenshots should use the
same 1080×1920 iPhone mockup template as the existing ones, so the screen crop
lines up. `links` is optional.

### A new ebook or KDP cover

Add an entry to `ebooks.json` or `kdp-books.json` and drop the images into
`src/assets/images/design/`. The filename is what gets matched.

### A new "recent work" item

Drop an image into `src/assets/images/recents/`. It appears in the marquee
automatically, ordered by filename.

## Getting Started

Requires **Node.js** ≥ 20.19 (Vite 8) and **npm** ≥ 10.

```bash
git clone https://github.com/abdullah-tgg/az-portfolio.git
cd az-portfolio
npm install
npm run dev      # http://localhost:3000
```

## Deployment

```bash
npm run deploy
```

Builds the site (via `predeploy`) and publishes `dist/` to the `gh-pages`
branch. `public/CNAME` keeps the custom domain.

## Configuration

### EmailJS

The contact form's service, template and public key are in
`src/components/home/Contact.jsx`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the source tree |
| `npm run deploy` | Build and publish to GitHub Pages |

## Credits

- **Design**: all design work in this portfolio is by **Abeera Zafar** (Nexmax Designer & Content Creator).
- **Engineering**: apps and the site itself are built by **Abdullah** (Nexmax Full-Stack Engineer).
