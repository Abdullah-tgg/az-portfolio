// Vite-processed image map.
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
const fullModules = import.meta.glob('./images/**/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?w=1600&h=1600&fit=inside&withoutEnlargement&format=webp&quality=80',
});

const thumbModules = import.meta.glob('./images/**/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?w=800&h=800&fit=inside&withoutEnlargement&format=webp&quality=78',
});

const byFilename = (modules) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url])
  );

const fullMap = byFilename(fullModules);
const thumbMap = byFilename(thumbModules);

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
 * The images in one folder under `src/assets/images` (e.g. 'recents'),
 * sorted by filename with numeric ordering.
 * @param {string} folder
 * @param {'full'|'thumb'} [size='thumb']
 */
export function imagesInFolder(folder, size = 'thumb') {
  const modules = size === 'thumb' ? thumbModules : fullModules;
  return Object.entries(modules)
    .filter(([path]) => path.startsWith(`./images/${folder}/`))
    .map(([path, url]) => ({ path, name: path.split('/').pop(), url }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}
