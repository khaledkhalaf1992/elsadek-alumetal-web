#!/usr/bin/env node
/**
 * Generates WebP derivatives for the portfolio gallery.
 *
 * The Facebook archive holds 169 JPEGs (~28 MB) that the /portfolio page
 * renders as a grid. Serving them raw costs ~28 MB of transfer and tanks
 * LCP on mobile. This script writes two derivatives next to the originals
 * and never touches the source files:
 *
 *   public/images/gallery/thumbs/<name>.webp   400px wide  (grid tiles, ~20 KB)
 *   public/images/gallery/full/<name>.webp    1400px wide  (lightbox / full view)
 *
 * Re-run after adding photos:  npm run images:optimize
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GALLERY_DIR = path.join(ROOT, 'public', 'images', 'gallery');
const THUMBS_DIR = path.join(GALLERY_DIR, 'thumbs');
const FULL_DIR = path.join(GALLERY_DIR, 'full');

const SOURCE_RE = /\.(jpe?g|png|webp)$/i;
const TARGETS = [
  { dir: THUMBS_DIR, width: 400, quality: 72 },
  { dir: FULL_DIR, width: 1400, quality: 80 },
];

async function main() {
  await fs.mkdir(THUMBS_DIR, { recursive: true });
  await fs.mkdir(FULL_DIR, { recursive: true });

  const entries = await fs.readdir(GALLERY_DIR, { withFileTypes: true });
  const originals = entries
    .filter((e) => e.isFile() && SOURCE_RE.test(e.name))
    .map((e) => e.name)
    .sort();

  if (originals.length === 0) {
    console.log('No source images found in', GALLERY_DIR);
    return;
  }

  let written = 0;
  let skipped = 0;
  let bytesOut = 0;

  for (const name of originals) {
    const source = path.join(GALLERY_DIR, name);
    const base = name.replace(SOURCE_RE, '');
    let sourceStat;
    try {
      sourceStat = await fs.stat(source);
    } catch {
      continue;
    }

    for (const target of TARGETS) {
      const dest = path.join(target.dir, `${base}.webp`);
      let destStat;
      try {
        destStat = await fs.stat(dest);
      } catch {
        destStat = null;
      }
      // Skip when the derivative is newer than its source.
      if (destStat && destStat.mtimeMs >= sourceStat.mtimeMs) {
        skipped += 1;
        bytesOut += destStat.size;
        continue;
      }

      const buffer = await sharp(source)
        .rotate() // honour EXIF orientation
        .resize({ width: target.width, withoutEnlargement: true })
        .webp({ quality: target.quality, effort: 5 })
        .toBuffer();
      await fs.writeFile(dest, buffer);
      written += 1;
      bytesOut += buffer.length;
    }
  }

  const sourceBytes = (
    await Promise.all(
      originals.map(async (n) => (await fs.stat(path.join(GALLERY_DIR, n))).size),
    )
  ).reduce((a, b) => a + b, 0);

  const mb = (n) => (n / 1048576).toFixed(1);
  console.log(`originals  ${originals.length} files  ${mb(sourceBytes)} MB`);
  console.log(`derivatives written ${written}, reused ${skipped}`);
  console.log(`derivatives total   ${mb(bytesOut)} MB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
