import { readFile, writeFile, rename } from 'node:fs/promises';
import { records } from '../catalog.js';

const target = new URL('../model-photos.json', import.meta.url);
const temporary = new URL('../model-photos.tmp', import.meta.url);
const pictures = JSON.parse(await readFile(target, 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return '{}';
  throw error;
}));
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const supported = new Set(['Toyota', 'Honda', 'Suzuki', 'Hyundai', 'Kia', 'Daihatsu', 'Nissan', 'Mitsubishi', 'Changan', 'Haval', 'MG', 'BYD']);
const corrected = {
  'Toyota|Hilux Revo': 'hilux', 'Toyota|Land Cruiser Prado': 'prado',
  'Hyundai|Sonata N Line': 'sonata', 'Toyota|Premio / Allion': 'premio',
};
const models = [...new Map(records.filter((row) => supported.has(row.make))
  .map((row) => [`${row.make}|${row.model}`, row])).entries()].filter(([key]) => !pictures[key]);
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < models.length) {
    const [key, { make, model }] = models[cursor++];
    const modelSlug = corrected[key] ?? slug(model);
    const url = `https://www.pakwheels.com/new-cars/${slug(make)}/${modelSlug}/`;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!response.ok || !new URL(response.url).pathname.endsWith(`/${modelSlug}/`)) continue;
      const html = await response.text();
      const meta = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
      if (!meta) continue;
      const photo = new URL(meta[1].replaceAll('&amp;', '&'));
      if (!/^(?:cache\d*|static)\.pakwheels\.com$/.test(photo.hostname) || !photo.pathname.includes('/car_generation_pictures/')) continue;
      pictures[key] = { image: photo.href, source: url };
    } catch (error) {
      console.warn(`${key}: ${error.message}`);
    }
  }
}));
await writeFile(temporary, JSON.stringify(pictures) + '\n');
await rename(temporary, target);
console.log(`${Object.keys(pictures).length} model photos indexed.`);
