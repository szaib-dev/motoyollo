import { writeFile } from 'node:fs/promises';

const sources = [
  ['elantraAd', 'https://www.helantraad.com/', 'Elantra AD workshop manual', '2016–2020 reference. Match the engine and equipment on the Pakistan-built AD.'],
  ['sportageQl', 'https://www.ksportagegl.com/', 'Sportage QL workshop manual', 'Regional QL workshop manual. Use the sections that match your engine and drivetrain.'],
];

const index = {};
for (const [key, origin, source, note] of sources) {
  const response = await fetch(new URL('sitemap.html', origin), { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error(`${source}: ${response.status}`);
  const html = await response.text();
  const links = new Map();
  for (const match of html.matchAll(/href=["']([^"']+\.html)["'][^>]*>([^<>]+)/g)) {
    const [, path, label] = match;
    const name = label.trim().replace(/\s+(?:schematic|circuit)\s+diagrams?$/i, '').replace(/&amp;/g, '&');
    if (name === label.trim() || !path.startsWith('/') || !name || /^(schematic|circuit) diagrams?$/i.test(name)) continue;
    const url = new URL(path, origin).href;
    const title = links.has(name) ? `${name} · variant ${path.match(/(\d+)\.html$/)?.[1] ?? 'B'}` : name;
    links.set(title, url);
  }
  if (links.size < 20) throw Error(`No usable schematic index for ${source}`);
  index[key] = { source, note, links: [...links] };
  console.log(`${source}: ${links.size} schematics`);
}
await writeFile(new URL('../korean-index.json', import.meta.url), JSON.stringify(index) + '\n');
