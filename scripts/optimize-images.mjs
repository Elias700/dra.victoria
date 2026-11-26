/**
 * Gera as imagens responsivas do site a partir de assets-src/photos.
 * Saída: public/images/<nome>-<largura>.webp (consumidas pelo IMAGE_LOADER em app.config.ts),
 * og-image.jpg e os favicons.
 *
 * Uso: node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const SRC = 'assets-src/photos';
const OUT = 'public/images';
const WIDTHS = [480, 768, 1080];

/** Cada saída: arquivo-fonte + recorte opcional (em pixels da imagem original). */
const images = [
  { name: 'hero-portrait', file: 'portrait-clinic.png' },
  { name: 'about-portrait', file: 'portrait-studio.png' },
  // metade direita do post, sem o texto gravado na arte
  { name: 'dentistry-portrait', file: 'portrait-clinic-post.png', crop: { left: 500, top: 120, width: 586, height: 732 } },
  // close de rosto (olhar e pele) para a seção de naturalidade
  { name: 'detail-gaze', file: 'portrait-studio.png', crop: { left: 330, top: 300, width: 560, height: 700 } },
  // cartões da seção de harmonização facial (fotos conceituais; o enquadramento é feito no CSS)
  { name: 'facial-portrait', file: 'facial-portrait.png' },
  { name: 'facial-assessment', file: 'facial-assessment.png' },
  { name: 'facial-smile', file: 'facial-smile.png' },
];

await mkdir(OUT, { recursive: true });

for (const img of images) {
  const base = () => {
    const s = sharp(`${SRC}/${img.file}`);
    return img.crop ? s.extract(img.crop) : s;
  };
  const meta = await base().toBuffer({ resolveWithObject: true });
  for (const w of WIDTHS) {
    const width = Math.min(w, meta.info.width);
    await base()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(`${OUT}/${img.name}-${w}.webp`);
  }
  console.log(`${img.name}: ${meta.info.width}x${meta.info.height}`);
}

// Open Graph 1200x630
await sharp(`${SRC}/portrait-studio.png`)
  .resize({ width: 1200 })
  .extract({ left: 0, top: 230, width: 1200, height: 630 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og-image.jpg');

// Favicons provisórios (monograma). TODO: substituir pelo logo em SVG quando disponível.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#3B2A22"/>
  <path d="M18 18 L32 48 L46 18" fill="none" stroke="#D9BE94" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M24 52 H40" stroke="#D9BE94" stroke-width="1.6" stroke-linecap="round"/>
</svg>`;
await writeFile('public/favicon.svg', svg);
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile('public/icon-512.png');
// favicon.ico: PNG 32x32 embutido num contêiner ICO
const png32 = await sharp(Buffer.from(svg)).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));

console.log('ok');
