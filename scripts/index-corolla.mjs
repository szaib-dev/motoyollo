import { writeFile } from 'node:fs/promises';

const base = 'https://corolla.automotive-manuals.com/corolla-2017/';
const engines = /^(1ZR-FE|2ZR-FE|2NZ-FE) (?:ENGINE CONTROL|COOLING|STARTING|CHARGING)/;
const systems = [
  [/^LIGHTING /, 'Lighting'],
  [/^NETWORK |CAN COMMUNICATION SYSTEM/, 'Network & connectors'],
  [/^BRAKE|^PARKING BRAKE|^STEERING|^POWER ASSIST|^SUPPLEMENTAL RESTRAINT|^AIRBAG|^(?:U340E|K313) AUTOMATIC/, 'Brakes, transmission & safety'],
  [/^POWER SOURCE|^STARTING|^CHARGING/, 'Power, fuses & grounds'],
  [/BODY ELECTRICAL|POWER WINDOW|DOOR LOCK|AIR CONDITIONING|WIPER|AUDIO|METER \/ GAUGE|MIRROR/, 'Body & cabin'],
];
const topicPattern = /circuit|terminals of|system diagram/i;
const engineFilters = /cooling fan|terminal[s]? of ecm|system diagram|fuel pump|injector|ignition coil|power source|vc output|throttle|coolant temperature|mass air flow|knock sensor|crankshaft|camshaft|oxygen sensor|heater control|starting system|charging system/i;
const sharedFilters = /headlight|fog light|stop light|turn signal|taillight|illumination|room light|ecu power|motor circuit|switch circuit|power source|speed sensor|communication|speaker|blower|speed signal|shift solenoid|control circuit/i;

const fetchPage = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
};
const index = await fetchPage(base);
const seen = new Set();
const candidates = [];
for (const [, file, rawTitle] of index.matchAll(/href=["'][^"']*\/(RM[\w]+\.html)["'][^>]*>([^<]+)</gi)) {
  const [subsystem, topic, ...details] = rawTitle.replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim().split(/\s{2,}/);
  const description = details.find((part) => !/^P\d{4}[A-Z]?$/i.test(part));
  if (!description || !topicPattern.test(description)) continue;
  const code = subsystem.match(engines)?.[1];
  const system = code ? (/COOLING/.test(subsystem) ? 'Cooling & fans' : 'Engine & ECU') :
    systems.find(([pattern]) => pattern.test(`${subsystem} / ${topic}`))?.[1];
  const label = code ? `${code} · ${description}` : `${topic} · ${description}`;
  const key = `${system}|${label}`;
  if (!system || seen.has(key) || !(code ? engineFilters : sharedFilters).test(description)) continue;
  seen.add(key);
  candidates.push({ file, code, system, label });
}

const results = Array(candidates.length);
let cursor = 0;
let failed = 0;
async function worker() {
  while (cursor < candidates.length) {
    const i = cursor++;
    const { file, code, system, label } = candidates[i];
    try {
      const html = await fetchPage(base + file);
      const circuit = html.match(/<div[^>]+id="(RM\w+_\w+)"[^>]*>\s*<h2>WIRING DIAGRAM<\/h2>([\s\S]*?)(?=<h2>|$)/i);
      if (!circuit) continue;
      const sheets = [...new Set([...circuit[2].matchAll(/<img\b[^>]+src="http:\/\/cdn\.automotive-manuals\.com\/toyota\/corolla-2017\/img\/png\/([\w-]+\.png)"/gi)].map((match) => match[1]))];
      if (!sheets.length) continue;
      const title = label.replace(/\s+P\d{4}[A-Z]?\b[\s\S]*$/i, '').trimEnd();
      results[i] = [title.endsWith('·') ? label : title, file + '#' + circuit[1], system, code ?? '', sheets];
    } catch (error) {
      failed++;
      console.warn(error.message);
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
const links = results.filter(Boolean);
if (failed > 5 || links.length < 35) throw new Error(`Incomplete verification: ${links.length} circuits, ${failed} fetch errors`);
await writeFile(new URL('../corolla-circuits.json', import.meta.url), JSON.stringify(links, null, 2) + '\n');
console.log(`Indexed ${links.length} illustrated circuits from ${candidates.length} candidates.`);
