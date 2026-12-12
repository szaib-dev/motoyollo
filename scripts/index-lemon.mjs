import { readFile, writeFile, rename } from 'node:fs/promises';
import { records } from '../catalog.js';

const destination = new URL('../lemon-index.json', import.meta.url);
const temporary = new URL('../lemon-index.tmp', import.meta.url);
const origin = 'https://lemon-manuals.la';
const publicMakes = new Set(['Honda', 'Toyota', 'Hyundai', 'Kia', 'Mitsubishi', 'Nissan', 'Suzuki', 'Mazda', 'Subaru', 'Land Rover', 'Volvo', 'Chevrolet', 'Daihatsu', 'Daewoo', 'Isuzu', 'Lexus', 'Audi', 'BMW', 'Mercedes Benz', 'Ford']);
const aliases = { 'Hilux Revo': 'Hilux', 'Sportage L': 'Sportage', 'Sonata N Line': 'Sonata', 'HR-V e:HEV': 'HR-V', 'Premio / Allion': 'Premio', 'Joy / Exclusive / Spark': 'Spark', 'XC90 / XC60': 'XC90' };
const exactName = (record) => aliases[record.model] ?? record.model;
const titleKey = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const repairSegment = 'Repair%20and%20Diagnosis/';
const wiringSegment = 'Quick%20Lookups/Wiring%20Diagrams/System%20Wiring%20Diagrams/';
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const hrefPattern = /<a\b([^>]*)\bhref=(['"])(.*?)\2[^>]*>([\s\S]*?)<\/a>/gi;
// North American generation boundaries can differ from Pakistan assembly dates.
const regionLimits = [
  [/^Toyota\|Corolla\|E90/, 1990, 1997],
  [/^Toyota\|Yaris\|XP150/, 0, 0],
  [/^Honda\|Civic\|EG/, 1994, 2000],
  [/^Honda\|Civic\|ES/, 2001, 2005],
  [/^Honda\|Civic\|FD/, 2006, 2011],
  [/^Honda\|Civic\|FB/, 2012, 2015],
  [/^Honda\|HR-V\|RV/, 0, 0],
  [/^Hyundai\|Tucson\|TL/, 2016, 2021],
  [/^Hyundai\|Elantra\|AD/, 2017, 2020],
  [/^Hyundai\|Santa Fe\|TM/, 2019, 2023],
  [/^Kia\|Sportage\|First generation/, 1995, 2002],
  [/^Kia\|Sportage\|QL/, 2017, 2022],
];

function allowedEdition(record, year) {
  const limit = regionLimits.find(([model]) => model.test(record.id));
  return !limit || (year >= limit[1] && year <= limit[2]);
}

function anchors(html) {
  return [...html.matchAll(hrefPattern)]
    .filter((match) => !/breadcrumb-part/.test(match[1]))
    .map((match) => ({ href: decode(match[3]), title: decode(match[4].replace(/<[^>]+>/g, '')).trim() }));
}

async function fetchPage(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(16000) });
  if (response.status === 404) return '';
  if (!response.ok) throw Error(`Archive returned ${response.status}`);
  const html = await response.text();
  return html.includes('LEMON Manuals') ? html : '';
}

async function pooled(values, limit, callback) {
  let next = 0;
  await Promise.all(Array.from({ length: limit }, async () => {
    while (next < values.length) await callback(values[next++]);
  }));
}

const yearPages = new Map();
const archiveMake = (make) => make === 'Nissan' ? 'Nissan-Datsun' : make;

function getYearPage(make, year) {
  const path = `/${encodeURIComponent(archiveMake(make))}/${year}/`;
  if (!yearPages.has(path)) {
    yearPages.set(path, fetchPage(path).then((html) => anchors(html)
      .filter((link) => link.href.startsWith(path) && link.href !== path && !link.href.includes('#'))
      .map((link) => ({ path: link.href, variant: decodeURIComponent(link.href.slice(path.length).split('/')[0]) }))));
  }
  return yearPages.get(path);
}

function findVariant(variants, record) {
  const model = titleKey(exactName(record));
  const hybrid = /hybrid|phev|hev/i.test(record.generation);
  const disallowed = /Sportage$/.test(record.model) || /Corolla$/.test(record.model) ? /^(?:sportage|corolla) (?:cross|im|gr|matrix)\b/ : /$a/;
  return variants.filter(({ variant }) => {
    const title = titleKey(variant);
    return (title === model || title.startsWith(model + ' ')) && !disallowed.test(title) &&
      (hybrid || !/\b(?:hybrid|phev|plug in|prime|type r|si|sportback|coupe)\b/i.test(title));
  }).map((entry) => {
    const title = titleKey(entry.variant);
    const engineMatch = record.engines.some((engine) => title.includes(titleKey(engine)));
    const baseTrim = /\b(?:lx|le|base|se|ls|es|gl)\b/.test(title);
    const hybridMatch = /\b(?:hybrid|phev|hev|plug in|prime)\b/.test(title) === hybrid;
    const trimMatch = record.model === 'Sonata N Line' && title.includes('n line');
    return { ...entry, score: (engineMatch ? 30 : 0) + (hybridMatch ? 12 : 0) + (baseTrim ? 3 : 0) + (trimMatch ? 40 : 0) - (title.includes('hatchback') && record.body === 'Sedan' ? 20 : 0) };
  }).sort((a, b) => b.score - a.score)[0];
}

function modernLinks(html, base) {
  return anchors(html).filter(({ href, title }) =>
    href.endsWith('/') && !href.startsWith('/') && !href.includes('..') &&
    !/using |how to |instructions|diagram information/i.test(title)
  ).map(({ href, title }) => {
    const folder = href.split('/').filter(Boolean);
    return [folder.length > 1 ? `${decodeURIComponent(folder[0])} · ${title}` : title, base + href];
  });
}

function legacyLinks(html, base) {
  const byTitle = new Map();
  for (const { href, title } of anchors(html)) {
    if (!href.includes('/Electrical%20Diagrams/') || !href.endsWith('/') || href.startsWith('/') || href.includes('..')) continue;
    const [before, leaf] = href.split('/Electrical%20Diagrams/');
    if (!leaf || leaf.split('/').filter(Boolean).length > 1 || !title) continue;
    if (/diagram information|diagnostic aids|connector list|key to diagrams|^all$/i.test(title)) continue;
    const component = decodeURIComponent(before.split('/').filter((name) => name !== 'Diagrams').at(-1));
    const name = /^(diagram|electrical diagram|wiring diagram|schematic|page \d+)$/i.test(title) ? `${component} · ${title}` : title;
    if (!byTitle.has(name)) byTitle.set(name, [name, base + href]);
  }
  return [...byTitle.values()].slice(0, 70);
}

async function collect(variant, year) {
  const repair = variant.path + repairSegment;
  if (year >= 2011) {
    const direct = repair + wiringSegment;
    const links = modernLinks(await fetchPage(direct), direct);
    if (links.length >= 3) return { title: variant.variant, source: direct, links };
  }
  const html = await fetchPage(repair);
  if (!html) return null;
  const wiringRoot = anchors(html).find(({ href, title }) => /^System Wiring Diagrams$/i.test(title) && !href.startsWith('/') && !href.includes('..'));
  if (wiringRoot) {
    const base = repair + wiringRoot.href;
    const links = modernLinks(await fetchPage(base), base);
    if (links.length >= 3) return { title: variant.variant, source: base, links };
  }
  const links = legacyLinks(html, repair);
  return links.length >= 3 ? { title: variant.variant, source: repair, links } : null;
}

const index = JSON.parse(await readFile(destination, 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return '{}';
  throw error;
}));
const requestedMakes = new Set(process.argv.slice(2));
const candidates = records.filter((record) => publicMakes.has(record.make) && (!requestedMakes.size || requestedMakes.has(record.make)));
for (const record of candidates) {
  const editions = index[record.id];
  if (!editions) continue;
  for (const year of Object.keys(editions)) {
    if (!allowedEdition(record, Number(year))) delete editions[year];
  }
  if (!Object.keys(editions).length) delete index[record.id];
}
const searchYears = (record) => {
  const sampleOnly = process.env.ARCHIVE_FULL !== '1';
  const years = Array.from({ length: record.to - record.from + 1 }, (_, i) => record.to - i)
    .filter((year) => allowedEdition(record, year));
  if (!sampleOnly) return years;
  return [...new Set([years[0], years.at(-1), years[Math.floor(years.length / 2)], ...years.filter((year) => [2017, 2020, 2024, 2025].includes(year))])].filter(Boolean);
};
const tasks = candidates.filter((record) => process.env.ARCHIVE_KNOWN !== '1' || index[record.id])
  .flatMap((record) => searchYears(record).map((year) => ({ record, year })))
  .filter(({ record, year }) => !index[record.id]?.[year]);
let done = 0;
let added = 0;
const variants = new Map();

await pooled(tasks, 5, async ({ record, year }) => {
  try {
    const variant = findVariant(await getYearPage(record.make, year), record);
    if (!variant) return;
    if (!variants.has(variant.path)) variants.set(variant.path, collect(variant, year));
    const issue = await variants.get(variant.path);
    if (issue) {
      (index[record.id] ??= {})[year] = issue;
      added++;
    }
  } catch (error) {
    console.warn(`${record.make} ${record.model} ${year}: ${error.message}`);
  } finally {
    done++;
    if (done % 35 === 0) console.log(`${done}/${tasks.length} checked, ${added} editions indexed`);
  }
});
for (const edition of Object.values(index).flatMap(Object.values)) {
  edition.links = edition.links.map(([title, href]) => [
    title, href.startsWith(edition.source) ? href.slice(edition.source.length) : href,
  ]);
}
await writeFile(temporary, JSON.stringify(index) + '\n');
await rename(temporary, destination);
console.log(`Added ${added} editions across ${Object.keys(index).length} vehicle records.`);
