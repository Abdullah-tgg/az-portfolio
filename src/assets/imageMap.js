// Vite-processed image map.
//
// Only the folders the JSON data and the recents strip draw from are globbed;
// team, service, brand and background images are imported directly.
//
// Image paths stored as plain strings in the JSON data files (ebooks.json,
// kdp-books.json, mobile-apps.json) are not seen by Vite's bundler, so every
// image under `src/assets/images/**` is imported here via `import.meta.glob`
// and looked up by filename. The JSON files can keep any folder prefix.
//
// vite-imagetools converts each source PNG/JPG at build time into WebP in two
// sizes, so the multi-megabyte originals are never shipped:
//   - full:  up to 1600px on the long edge, for modals, galleries, detail pages
//   - thumb: up to 800px, for cards and carousels
// The originals stay in the repo as the source of truth.

// Glob options must be literals: Vite reads them statically.
const fullModules = import.meta.glob('./images/{design,recents,apps}/**/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?w=1600&h=1600&fit=inside&withoutEnlargement&format=webp&quality=80',
});

const thumbModules = import.meta.glob('./images/{design,recents,apps}/**/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?w=800&h=800&fit=inside&withoutEnlargement&format=webp&quality=78',
});

// App screenshots cropped to just the screen (see `?screen` in vite.config.js).
// The *Thumbnail.png banners aren't phone mockups, so they're left out.
const screenModules = import.meta.glob(['./images/apps/*/*.png', '!**/*Thumbnail.png'], {
  eager: true,
  import: 'default',
  query: '?screen=iphone&w=720&format=webp&quality=82',
});

// The recent-work marquee shows tiles up to ~260px wide (520px on Retina): 720px stays sharp.
const recentsSmallModules = import.meta.glob('./images/recents/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?w=720&h=960&fit=inside&withoutEnlargement&format=webp&quality=80',
});

// Apps whose screenshots are already flat screens (no mockup around them) keep
// them in apps/<app>/screens/: resized only, no crop.
const flatScreenModules = import.meta.glob('./images/apps/*/screens/*.png', {
  eager: true,
  import: 'default',
  query: '?w=720&format=webp&quality=82',
});

const byFilename = (modules) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url])
  );

const fullMap = byFilename(fullModules);
const thumbMap = byFilename(thumbModules);
const screenMap = { ...byFilename(screenModules), ...byFilename(flatScreenModules) };

/**
 * Returns the optimized URL for an image path from the JSON data.
 * @param {string} path  Any path ending in the image's filename.
 * @param {'full'|'thumb'} [size='full']
 */
export function resolveImage(path, size = 'full') {
  if (!path) return path;
  const filename = String(path).split('/').pop();
  const map = size === 'thumb' ? thumbMap : fullMap;
  return map[filename] ?? fullMap[filename] ?? path;
}

/**
 * The screen area of an app mockup, for drawing inside a `.phone-frame`.
 * Falls back to the full image for anything that isn't a mockup.
 * @param {string} path
 */
export function resolveScreen(path) {
  if (!path) return path;
  const filename = String(path).split('/').pop();
  return screenMap[filename] ?? resolveImage(path, 'thumb');
}

/**
 * The images in one folder under `src/assets/images` (e.g. 'recents'),
 * sorted by filename with numeric ordering.
 * @param {string} folder
 * @param {'full'|'thumb'|'small'} [size='thumb']  'small' exists for recents only
 */
export function imagesInFolder(folder, size = 'thumb') {
  const modules = size === 'small' && folder === 'recents'
    ? recentsSmallModules
    : size === 'full' ? fullModules : thumbModules;
  return Object.entries(modules)
    .filter(([path]) => path.startsWith(`./images/${folder}/`))
    .map(([path, url]) => ({ path, name: path.split('/').pop(), url }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}
