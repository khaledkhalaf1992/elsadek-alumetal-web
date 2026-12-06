import fs from 'node:fs';
import path from 'node:path';

const FULL_DIR = path.join(process.cwd(), 'public', 'images', 'gallery', 'full');

/**
 * Full-size gallery photos ship as ~250KB JPEG originals alongside a ~30KB
 * WebP derivative built by `npm run images:optimize`. Pages that show a photo
 * at roughly 800px should use the derivative and keep the original only as a
 * fallback for photos the optimizer never touched.
 */
export function galleryImage(src: string): string {
  if (!src.startsWith('/images/gallery/')) return src;
  if (src.includes('/thumbs/') || src.includes('/full/')) return src;
  const base = path.basename(src).replace(/\.(jpe?g|png)$/i, '');
  return fs.existsSync(path.join(FULL_DIR, `${base}.webp`))
    ? `/images/gallery/full/${base}.webp`
    : src;
}
