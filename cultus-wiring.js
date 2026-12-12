const pinoutPdf = 'https://valvulita.com/manuales/descargar/33033/0/ecu_pinout_suzuki_k10.pdf';

const g10bLinks = [
  ['ECM 16-pin connector pinout', '2-gbn8ZK5Kw'],
  ['ECM 22-pin connector pinout', 'sUE1lPoOyt8'],
  ['ECM 26-pin connector pinout', 'dI6W92X9jbw'],
].map(([title, video]) => ({
  title, url: `https://www.youtube.com/watch?v=${video}`,
  system: 'Engine & ECU', group: 'ECU & connectors', action: 'Watch pinout',
  source: 'Yasir Zaman · Pakistan Cultus 1.0',
  note: 'Local EFI connector walkthrough. Compare the ECM part number, plug shape and wire colours on your car.',
}));

g10bLinks.push(
  {
    title: 'ECM permanent power and ground pinout walkthrough', url: 'https://www.youtube.com/watch?v=01g0LGhDnj8',
    system: 'Engine & ECU', group: 'ECU & connectors', action: 'Watch walkthrough',
    source: 'CAR Doctor PRO · Cultus EFI', note: 'Urdu video covering battery positive and ground on the featured local Cultus EFI ECU.',
  },
  {
    title: '2010 EFI distributor signal reference', url: 'https://www.pakwheels.com/forums/t/cultus-efi-2010-distributor/3008603',
    system: 'Engine & ECU', group: 'Repair & diagnosis', action: 'Open discussion', year: 2010, referenceOnly: true,
    source: 'PakWheels · 2010 Cultus EFI', note: 'Owner discussion about distributor signal wiring and hot stalling on a 2010 EFI car.',
  },
);

const k10bLinks = [
  {
    title: 'K10B engine management schematic · earlier Celerio', url: 'https://www.scribd.com/document/922091510/Celerio-diagram',
    system: 'Engine & ECU', group: 'Engine wiring diagrams', action: 'Open circuit preview',
    source: 'Regional Celerio 1.0 · 2008–2015',
    note: 'Shows ECM, lambda sensors, temperature and position sensors, fuel pump and relay. Verify the chassis and ECM hardware before using this earlier diagram.',
  },
  ...[
    ['C41 · injectors, fuel pump relay and ECM grounds', 2, 'Fuel & emissions', 'Also lists the main relay and ignition coils.'],
    ['C42 · sensor supply, O₂, crank and cam sensor pinout', 4, 'Ignition & sensors', 'Crankshaft and camshaft signal terminals continue on page 5.'],
    ['G58 · starter relay, A/C and CAN pinout', 6, 'ECU & connectors', 'CAN terminal details continue on page 7.'],
  ].map(([title, page, group, coverage]) => ({
    title, url: `${pinoutPdf}#page=${page}`, system: 'Engine & ECU', group, action: 'Open PDF pinout',
    source: 'Valvulita · Suzuki K10 connector reference',
    note: `${coverage} Use this shared K10 reference only with matching ECM hardware and connectors.`,
  })),
  {
    title: 'Radiator fan relay terminal · C41', url: `${pinoutPdf}#page=2`,
    id: 'cultus-k10b-radiator-fan-terminal', system: 'Cooling & fans', group: 'Cooling & charging', action: 'Open PDF pinout',
    source: 'Valvulita · Suzuki K10 connector reference',
    note: 'The C41 table identifies the radiator fan relay control terminal. Compare the ECM and connector IDs before use.',
  },
  {
    title: 'Celerio injector wiring walkthrough', url: 'https://www.youtube.com/watch?v=9ozxuyuXSVg',
    system: 'Engine & ECU', group: 'Fuel & emissions', action: 'Watch walkthrough',
    source: 'Multi Car Technician · Maruti Celerio',
    note: 'Regional injector wiring walkthrough. Confirm the engine code and ECM connector before applying it to a local Cultus.',
  },
];

export function cultusLinks(record, year) {
  if (record.sourceKey === 'cultusEfi') {
    return g10bLinks.filter((link) => !link.year || !year || link.year === Number(year))
      .map((link) => ({ kind: link.referenceOnly ? 'related' : 'diagram', id: link.url, engine: 'G10B', ...link }));
  }
  if (record.sourceKey === 'cultusK10b') {
    return k10bLinks.map((link) => ({ kind: 'related', referenceOnly: true, id: link.url, engine: 'K10B', ...link }));
  }
  return [];
}
