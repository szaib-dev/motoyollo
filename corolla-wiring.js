import circuits from './corolla-circuits.json' with { type: 'json' };

const regionalManual = 'https://corolla.automotive-manuals.com/corolla-2017/';
const diagramHost = 'https://storage.googleapis.com/cdn.automotive-manuals.com/toyota/corolla-2017/img/png/';
const regionalNote = 'Toyota 2017 NZE17/ZRE17 regional manual. Compare production date, trim and connector IDs with the Pakistan vehicle.';
const zre172Manual = 'https://lemon-manuals.la/Toyota/2018/Corolla%20XSE/Repair%20and%20Diagnosis/Quick%20Lookups/Wiring%20Diagrams/System%20Wiring%20Diagrams%20%28Model%20Code%3A%20ZRE172%29/';
const factory140 = 'https://www.scribd.com/document/876630211/EM11C1EG-1';
const oldManual = 'https://www.scribd.com/document/581013991/Corolla-AE101-1992-1998-Wiring';

function reference(title, url, system, source, note, fields = {}) {
  return { id: url, title, url, system, source, note, kind: 'related', ...fields };
}

const edition2018 = [
  ['Headlights', 'Headlights/', 'Lighting'],
  ['Power distribution', 'Power%20Distribution/', 'Power, fuses & grounds'],
  ['Electronic power steering', 'Electronic%20Power%20Steering/', 'Brakes, transmission & safety'],
  ['Body control modules', 'Body%20Control%20Modules/', 'Network & connectors'],
  ['Power door locks', 'Power%20Door%20Locks/', 'Body & cabin'],
  ['Power windows', 'Power%20Windows/', 'Body & cabin'],
  ['Power mirrors', 'Power%20Mirrors/', 'Body & cabin'],
  ['Power seats', 'Power%20Seats/', 'Body & cabin'],
  ['Sunroof', 'Power%20Top%2FSunroof/', 'Body & cabin'],
].map(([title, path, system]) => reference(title, zre172Manual + path, system, '2018 LEMON · ZRE172',
  'North American ZRE172 XSE edition. Check steering side, trim and connector IDs.'));

const altisTerminals = [
  ['1ZR-FE', 'RM100000000DHC4.html'],
  ['2ZR-FE', 'RM100000000DQ5A.html'],
  ['2NZ-FE', 'RM100000000DLHA.html'],
];

function altisLinks(year) {
  const selectedYear = Number(year) || 2017;
  const edition = selectedYear === 2017 ? 'Toyota NZE17/ZRE17' : selectedYear > 2017 ? 'Earlier regional edition' : 'Later regional edition';
  const coverage = selectedYear === 2017 ? {} : { referenceOnly: true };
  const keep = (code) => selectedYear < 2020 || code !== '2NZ-FE';
  const links = circuits.filter(([, , , code]) => keep(code)).map(([title, path, system, code, sheets]) =>
    reference(title, regionalManual + path, system, edition, regionalNote,
      { ...coverage, engine: code, sheets: sheets?.map((file) => diagramHost + file) }));
  for (const [code, path] of altisTerminals.filter(([code]) => keep(code))) {
    links.push(reference(`${code} ECM terminal map`, regionalManual + path, 'Engine & ECU', edition, regionalNote, { ...coverage, engine: code }));
  }
  if (selectedYear === 2018) links.push(...edition2018);
  links.push(reference('Pakistan Corolla fuse box locations', 'https://ustadfix.com/toyota/corolla-e170/fuses/', 'Power, fuses & grounds',
    'UstadFix · Pakistan', 'E170 guide for 2014–2020. Match the fuse box and assignments to the label on the vehicle.',
    { action: 'Open fuse reference', referenceOnly: selectedYear > 2020 }));
  if (selectedYear <= 2020) {
    links.push(reference('E170 engine-room, cabin and body harness layouts', 'https://toyotaepc.com/toyota/corolla-altis/GR/wiring-clamp?model_dir=156370',
      'Network & connectors', 'Toyota EPC · harness layout', 'Choose the chassis and production month. Parts illustrations show routing and connectors.',
      { action: 'Open harness layout' }));
  }
  if (selectedYear === 2025) {
    links.push(reference('2ZR-FE Altis 1.8 electrical parts and harness layouts', 'https://partsouq.com/en/catalog/toyota/vehicle/GENERAL/2025/COROLLA-ALTIS/ZRE172R-GEXNKP/category/4/vin/RL4BU9HE0H7425654',
      'Network & connectors', 'Pakistan ZRE172R · harness layout', 'Pakistan-market RHD 2ZR-FE CVT catalog example. Select Wiring and Clamp for harness routing.',
      { engine: '2ZR-FE', action: 'Open harness layout', referenceOnly: true }));
  }
  return links;
}

export function corollaLinks(record, year) {
  if (record.make !== 'Toyota' || record.model !== 'Corolla') return [];
  if (record.sourceKey === 'corollaE170') return altisLinks(year);
  if (record.generation.startsWith('E90 / E100') && (!year || year >= 1992)) {
    return [
      reference('AE101 4A-FE factory electrical manual', oldManual, 'Engine & ECU', 'E100 · regional edition',
        'Earlier E100 North American publication. Choose the 4A-FE section, then confirm the harness and steering side.',
        { engine: '4A-FE', referenceOnly: true, action: 'Open wiring manual' }),
      reference('2C pre-heating and glow plug circuit', 'https://www.jdmfsm.info/Auto/Japan/Toyota/Corolla/E120%20Corolla%20Matrix%20Allex%20Runx%20%282000-2006%29/2001-2007%20Corolla%20NZE120%20NZE121%20ZZE121%20ZZE122%20CE120%20Service%20Manual%20General%20%28RM01J1E%29/htmlweb/rm01j1e/ewd/ewd481e/h_system/print/glow-2c.pdf',
        'Engine & ECU', 'Related 2C engine', 'Toyota CE120 publication for the 2C engine. Compare the glow relay, timer and connector with the E100 harness.',
        { engine: '2C', referenceOnly: true }),
      reference('E100 wiring harness and clamp layouts', 'https://toyotaepc.com/toyota/corolla-sed-cp-wg/GR/wiring-clamp', 'Network & connectors',
        'Toyota EPC · harness layout', 'AE10#, CE100 and EE10# routing diagrams for 1991–2001. Select the correct model.',
        { referenceOnly: true, action: 'Open harness layout' }),
      reference('2E EE100R wire and clamp layout',
        'https://partsouq.com/en/catalog/genuine/unit?c=Toyota&cid=4&q=&ssd=%24HQwdckgWVlERDhZJVEwGAgEFEB8UFAIRWwgTFmVzYXV7SUlZEF5XFwgTFmwxIEgAB3oYdGNkcSBHVRIRQlYQCRRYHgkVHhMWU1tXFgxLXARMRl1RckgWVQIBWwgHGBdUWlAUUUdBAwIFFx4RXVhJX1sKAgYABQFwFBYbJnJJTgNZAEZiLQg7XRI%24&uid=56784&vid=0',
        'Network & connectors', 'Toyota EPC · harness layout', 'Right-hand-drive EE100 parts layout. Match the items against the harness on the car.',
        { engine: '2E', referenceOnly: true, action: 'Open harness layout' }),
    ];
  }
  if (record.generation.startsWith('E140')) {
    const note = 'Toyota EM11C1EG for the ZRE141 / NZE140 family. Check the model code, engine and build date before use.';
    const chapters = [['1ZR-FE', 90], ['1ZZ-FE', 102], ['2NZ-FE', 112]];
    return chapters.map(([engine, page]) => reference(`${engine} engine-control wiring · printed page ${page}`,
      factory140 + `#page=${page}`, 'Engine & ECU', 'EM11C1EG · regional edition', note,
      { engine, referenceOnly: true, action: 'Open wiring manual' }));
  }
  return [];
}
