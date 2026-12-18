// Regenerates apple-touch-icon.png and og.png from the chosen logo mark. Run: node scripts/icons.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
const svg = readFileSync('./src/assets/logos/K14.svg');
await sharp(svg, { density: 300 }).resize(180, 180).png().toFile('./public/apple-touch-icon.png');
const mark = await sharp(svg, { density: 300 }).resize(540, 540).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#F4EFE6' } })
  .composite([{ input: mark, gravity: 'center' }]).png().toFile('./public/og.png');
