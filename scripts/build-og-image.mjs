#!/usr/bin/env node
/**
 * Builds the social share image (public/og-image.jpg, 1200x630).
 *
 * imageMagick's text shaper mishandles Arabic bidi and punctuation, so the
 * layout is authored as SVG (which the browser/thumbnail engines render
 * correctly) and only rasterised here. Re-run after a brand or tagline change:
 *   node scripts/build-og-image.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'og-image.jpg');
const PHOTO = path.join(ROOT, 'public', 'images', 'kitchens', 'kitchen-wood-white-led-bar-1400.webp');

const W = 1200;
const H = 630;

// Right-to-left layout: Arabic is anchored from the right edge.
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0d1a17" stop-opacity="0.96"/>
      <stop offset="0.55" stop-color="#0d1a17" stop-opacity="0.86"/>
      <stop offset="1" stop-color="#0d1a17" stop-opacity="0.55"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#dc855d"/>
      <stop offset="1" stop-color="#c86d44"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#0d1a17"/>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>

  <!-- Architectural mark: the hexagonal aluminium profile from the favicon -->
  <g transform="translate(1090 108) scale(2.35)" opacity="0.95">
    <path d="M32 12L50 22.5V41.5L32 52L14 41.5V22.5L32 12Z" fill="none" stroke="#faf8f4" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M32 12V32M32 32L50 22.5M32 32L14 22.5" fill="none" stroke="#faf8f4" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M32 32L50 22.5V41.5L32 52V32Z" fill="#c86d44" fill-opacity="0.92"/>
    <path d="M38 35V43" stroke="#faf8f4" stroke-width="2.5" stroke-linecap="round"/>
  </g>

  <!-- Arabic runs: anchored right. Latin-only runs are drawn in their own
       <text> because the SVG shaper does not apply the Unicode bidi
       algorithm (a mixed string renders "3D" as "D3"), positioned by hand. -->
  <g font-family="Noto Sans Arabic">
    <text x="1100" y="300" font-size="76" font-weight="700" fill="#faf8f4" text-anchor="end">الصادق للألوميتال</text>
    <rect x="880" y="330" width="220" height="5" rx="2.5" fill="url(#accent)"/>

    <!-- line 2: right-aligned Arabic, then "3D", then the rest to its left -->
    <text x="1100" y="404" font-size="34" font-weight="500" fill="#f0d9c9" text-anchor="end">قبل التنفيذ</text>
    <text x="800" y="404" font-size="34" font-weight="600" fill="#f0d9c9" text-anchor="middle">3D</text>
    <text x="758" y="404" font-size="34" font-weight="500" fill="#f0d9c9" text-anchor="end">وتصميم مطابخ ألوميتال</text>

    <!-- line 3 -->
    <text x="1100" y="462" font-size="28" font-weight="400" fill="#9fb0aa" text-anchor="end">صيانة وتعديل مطابخ</text>
    <text x="762" y="462" font-size="28" font-weight="400" fill="#9fb0aa" text-anchor="middle">UPVC</text>
    <text x="716" y="462" font-size="28" font-weight="400" fill="#9fb0aa" text-anchor="end">شبابيك وأبواب</text>

    <text x="1100" y="552" font-size="30" font-weight="600" fill="#ffffff" text-anchor="end">المنصورة وجميع مراكز الدقهلية</text>
  </g>
</svg>`;

async function main() {
  const photo = await sharp(PHOTO)
    .resize(W, H, { fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.72, saturation: 0.85 })
    .blur(1.2)
    .toBuffer();

  const overlay = Buffer.from(svg);

  await sharp(photo)
    .composite([{ input: overlay, top: 0, left: 0 }])
    .jpeg({ quality: 88, mozjpeg: true, progressive: true })
    .toFile(OUT);

  const stat = await fs.stat(OUT);
  const meta = await sharp(OUT).metadata();
  console.log(`wrote ${path.relative(ROOT, OUT)}  ${meta.width}x${meta.height}  ${Math.round(stat.size / 1024)} KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
