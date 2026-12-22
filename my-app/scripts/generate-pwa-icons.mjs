import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

async function icon(size) {
  const r = Math.round(size * 0.22);
  const fontSize = Math.round(size * 0.38);
  const svg = `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a5f8a"/>
      <stop offset="100%" stop-color="#051937"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${r}" fill="url(#g)"/>
  <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle"
    font-family="system-ui,-apple-system,sans-serif" font-weight="700"
    font-size="${fontSize}" fill="#f8fafc">E</text>
</svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

const publicDir = join(import.meta.dirname, "..", "public");
for (const size of [192, 512]) {
  const buf = await icon(size);
  await writeFile(join(publicDir, `icon-${size}.png`), buf);
  console.log(`wrote icon-${size}.png`);
}