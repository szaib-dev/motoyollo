import { writeFile } from 'node:fs/promises';

const origin = 'https://portal-diagnostov.com';
const cruiser = '/en/root/rukovodstva-po-remontu-on-line/elektroshemy/toyota/toyota-toyota-land-cruiser/';

async function fetchHtml(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error(`${response.status}: ${path}`);
  return await response.text();
}

function anchors(html) {
  return [...html.matchAll(/<a\b[^>]*href=['"]([^'"]+)['"][^>]*>([\s\S]*?)<\/a>/gi)]
    .map(([, href, title]) => [href.replaceAll('&amp;', '&'), title.replace(/<[^>]+>/g, '').trim()]);
}

function englishUrl(href) {
  const url = new URL(href, origin);
  if (url.origin !== origin) return '';
  if (!url.pathname.startsWith('/en/')) url.pathname = '/en' + url.pathname;
  return url.pathname + url.search;
}

const result = { cruiser: {}, liana: {} };
const yearLinks = anchors(await fetchHtml(cruiser))
  .filter(([href, title]) => href.startsWith(cruiser) && /^Toyota Land Cruiser (19\d{2}|20\d{2})$/.test(title));
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < yearLinks.length) {
    const [path, title] = yearLinks[cursor++];
    const year = Number(title.slice(-4));
    try {
      const links = [...new Map(anchors(await fetchHtml(path)).filter(([href, title]) =>
        /[?&]pds=\d+/.test(href) && href.includes(`land-cruiser-${year}-model`) && title
      ).map(([href, name]) => [englishUrl(href), name])).entries()].filter(([href]) => href);
      const sample = links.find(([, name]) => /^Engine performance$/i.test(name)) ?? links[0];
      if (!sample || !(await fetchHtml(sample[0])).includes('/images2/toyota/wiring-diagrams/')) continue;
      result.cruiser[year] = links.map(([href, name]) => [name, href]);
    } catch (error) {
      console.warn(`Land Cruiser ${year}: ${error.message}`);
    }
  }
}));

const aerio = '/en/2020/04/20/ground-distribution-suzuki-aerio-premium-2007-system-wiring-diagrams/';
const aerioPage = await fetchHtml(aerio);
if (!aerioPage.includes('/images2/suzuki/wiring-diagrams/')) throw Error('Aerio diagram artwork unavailable');
const body = /^(?:air conditioning|body computer|defoggers|exterior lights|headlights|horn|interior lights|power door locks|power mirrors|power windows|radio|wiper\/washer)$/i;
result.liana[2007] = [...new Map(anchors(aerioPage).filter(([href, name]) =>
  /aerio-premium-2007-system-wiring-diagrams/.test(href) && body.test(name)
).map(([href, name]) => [name, englishUrl(href)])).entries()].filter(([, href]) => href);
await writeFile(new URL('../portal-index.json', import.meta.url), JSON.stringify(result) + '\n');
console.log(`${Object.keys(result.cruiser).length} Land Cruiser years and ${result.liana[2007].length} Aerio cabin circuits indexed.`);
