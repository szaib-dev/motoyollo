const jdm = 'https://www.jdmfsm.info/Auto/Japan/Toyota/';
const vigo = jdm + 'Hilux/AN10%20Hilux%20%282004-2015%29/2005-2014%20Hilux%20GGN15%20GGN25%20GGN35%20KUN10%20KUN15%20KUN16%20Wiring%20Diagram%20Europe%20%28EM1815E%29/';
const j120 = jdm + 'Land%20Cruiser/J120%20Land%20Cruiser%20Prado%20%282002-2009%29/2002-2009%20Land%20Cruiser%20Prado%20RZJ120%20RZJ125%20TRJ120%20TRJ125%20GRJ120%20GRJ125%20Service%20Manual%20General%20%28PZ471-Z00W0-CA%29/htmlweb/';
const j90 = jdm + 'Land%20Cruiser/J90%20Land%20Cruiser%20Prado%20%281996-2002%29/';
const j150 = jdm + 'Land%20Cruiser/J150%20Land%20Cruiser%20Prado%20%282009-2023%29/';
const j150Early = j150 + '2013%20Land%20Cruiser%20Prado%20GRJ150%20Wiring%20Diagram%20Europe%20%28EM24N0E%29/site/sys/';
const j150Late = j150 + '2015-2018%20Land%20Cruiser%20Prado%20GDJ150%20GDJ155%20GRJ150%20KDJ150%20KDJ155%20LJ150%20Wiring%20Diagram%20Europe%20%28EM27T3E%29/site/sys/';
const j150General = j150 + '2016%20Land%20Cruiser%20Prado%20TRJ150%20TRJ155%20GRJ150%20LJ150%20KDJ150%20KDJ155%20Service%20Manual%20General%20%28N00237%29/N00237/wiring/site/sys/';
const lc300 = jdm + 'Land%20Cruiser/J300%20Land%20Cruiser%20300%20%282021-%29/2021-2022%20Land%20Cruiser%20VJA300%20GRJ300%20FJA300%20Service%20Manual%20General%20%28N00403%29/N00403/manual/repair/contents/';
const fortuner = jdm + 'Fortuner/AN150%20Fortuner%20%282015-%29/2015-2018%20Fortuner%20GGN155%20GGN165%20GUN155%20GUN156%20GUN165%20GUN166%20Wiring%20Diagram%20Europe%20%28EM3275E%29/ewd/contents/';
const revoEarly = jdm + 'Hilux/AN120%20Hilux%20%282015-%29/2015-2018%20Hilux%20GGN120%20GGN125%20GGN135%20GUN112%20GUN122%20GUN123%20Wiring%20Diagram%20Europe%20%28EM3257E%29/ewd/contents/overall/pdf/12.pdf';
const revoLate = 'https://www.scribd.com/document/844986205/Toyota-Hilux-2GD';
const civicFe = 'https://www.jdmfsm.info/Auto/Japan/Honda/Civic/2022-2024%20Civic%20FE%20FL%20Service%20Manual%20USDM/';
const civicFuel = civicFe + '04%20Fuel%20%26%20Emissions.pdf';
const civicDtc = civicFe + '05%20Engine%20Control%20DTCs%20%28ECM-PCM%29.pdf';

function circuit(title, url, source, note, fields = {}) {
  return { title, url, id: url, source, note, kind: 'related', system: 'Engine & ECU', ...fields };
}

function harness(title, url, note, engine) {
  return circuit(title, url, 'Toyota EPC · harness layout', note,
    { engine, system: 'Network & connectors', referenceOnly: true, action: 'Open harness layout' });
}

function dated(links, year, from, to) {
  return links.map((link) => ({ ...link, referenceOnly: link.referenceOnly || Boolean(year && (year < from || year > to)) }));
}

function engineControl(engines, location, source, note) {
  return engines.map(([engine, path, label]) => circuit(`${engine} ${label ?? 'engine-control wiring'}`, location + path, source, note, { engine }));
}

const vigoWiring = [
  ...['1KD-FTV', '2KD-FTV'].map((engine) => circuit(`${engine} engine control wiring`,
    vigo + 'site/sys/engine-control-1kd-ftv-w-o-dpf-2kd-ftv-except-vn-turbocharge.html', 'Toyota EM1815E · 2005–2014',
    'Read the correct engine callouts. This circuit covers 1KD without DPF and 2KD without variable-nozzle turbo.', { engine, id: `vigo-control-${engine}` })),
  circuit('Vigo electrical system library', vigo, 'Toyota EM1815E · 2005–2014', 'Select the engine, production date and steering side in the wiring library.',
    { system: 'Complete wiring', action: 'Open wiring library' }),
];

const j120Wiring = [
  ...engineControl([['1GR-FE', '11.pdf'], ['2TR-FE', '12.pdf'], ['1KZ-TE', '14.pdf'],
    ['1KD-FTV', '13.pdf', 'engine wiring · before August 2006'], ['1KD-FTV', '59.pdf', 'engine wiring · from August 2006']],
  j120 + 'ewd/em00w2e/htmlweb/ewd/contents/system/print/', 'Toyota EM00W2E · J120',
  'Toyota J120/J125 regional manual. Match build month, engine and steering side to the publication.'),
  circuit('J120 system-by-system wiring index', j120 + 'site/ewd/em00w2e_system.html', 'Toyota EM00W2E · J120',
    'Includes charging, power, drivetrain, lighting and cabin circuits.', { system: 'Complete wiring', action: 'Open wiring library' }),
];

const earlyPrado = engineControl([['1GR-FE', 'engine-control-1gr-fe.html'], ['1KD-FTV', 'engine-control-1kd-ftv.html'], ['2TR-FE', 'engine-control-2tr-fe.html']],
  j150Early, 'Toyota EM24N0E · 2013', 'J150 regional electrical diagrams. Match the engine and production plate.');
const laterPrado = engineControl([['1GD-FTV', 'engine-control-1gd-ftv.html'], ['1GR-FE', 'engine-control-1gr-fe.html'],
  ['1KD-FTV', 'engine-control-1kd-ftv.html'], ['2TR-FE', 'engine-control-2tr-fe.html']],
  j150Late, 'Toyota EM27T3E · 2015–2018', 'J150 regional electrical diagrams. Match the production-date callouts and connector IDs.');

const civicWiring = [
  ['1.5 Turbo PCM input and output connector views', civicFuel, 355],
  ['1.5 Turbo fuel pump circuit', civicFuel, 689],
  ['1.5 Turbo fuel injector circuits', civicDtc, 1248],
  ['1.5 Turbo crankshaft position sensor circuit', civicDtc, 1357],
  ['1.5 Turbo camshaft position sensor circuit', civicDtc, 1369],
  ['1.5 Turbo ignition coil circuits', civicDtc, 1388],
  ['1.5 Turbo PCM sensor reference voltage circuit', civicDtc, 536],
].map(([title, url, page]) => circuit(title, url + '#page=' + page, 'Honda Civic FE/FL · 2022–2024',
  'North American service manual, 1.5L turbo branch. Match connector IDs, PCM hardware and transmission on the Pakistan car.',
  { engine: 'L15 Turbo' }));

const power = 'Power, fuses & grounds';
const lighting = 'Lighting';
const cabin = 'Body & cabin';
const safety = 'Brakes, transmission & safety';
const network = 'Network & connectors';
const assistance = 'Driver assistance';

function vehicleCircuits(entries, base, source, note, from, to, year) {
  return dated(entries.map(([system, title, path, action]) =>
    circuit(title, base + path, source, note, { system, action })), year, from, to);
}

const civicBody = [
  [safety, '1.5 Turbo CVT control module pinout', '06 Transmission & Driveline.pdf', 351, 'Open pinout'],
  [safety, 'VSA / ABS modulator connector pinout', '08 Brakes, VSA & Parking Brake.pdf', 188, 'Open pinout'],
  [safety, 'Electric parking brake system diagram', '08 Brakes, VSA & Parking Brake.pdf', 100],
  [safety, 'Airbag and restraint system diagram', '10 Driving Support, Cameras & SRS.pdf', 104],
  [assistance, 'Electric power steering connector pinout', '07 Suspension, Steering & Wheels.pdf', 205, 'Open pinout'],
  [assistance, 'Honda Sensing front camera connector pinout', '10 Driving Support, Cameras & SRS.pdf', 41, 'Open pinout'],
  [assistance, 'Adaptive cruise control system diagram', '10 Driving Support, Cameras & SRS.pdf', 295],
  [cabin, 'A/C system diagram', '09 HVAC.pdf', 12],
  [cabin, 'Climate control unit connector pinout', '09 HVAC.pdf', 126, 'Open pinout'],
  [cabin, 'Audio system diagram · 7-inch screen', '11 Body & Body Electrical.pdf', 22],
  [cabin, 'Audio system diagram · 9-inch screen', '11 Body & Body Electrical.pdf', 25],
  [cabin, 'Wipers and washers system diagram', '11 Body & Body Electrical.pdf', 363],
  [cabin, 'Sedan keyless entry and door lock diagram', '11 Body & Body Electrical.pdf', 936],
  [cabin, 'Power window system diagram', '11 Body & Body Electrical.pdf', 1005],
  [lighting, 'Exterior lighting system diagram', '11 Body & Body Electrical.pdf', 605],
  [power, 'Fuse and relay box connector locations', '11 Body & Body Electrical.pdf', 1061, 'Open connector locations'],
  [network, 'Body control module connector pinout', '11 Body & Body Electrical.pdf', 573, 'Open pinout'],
  [network, 'CAN gateway connector pinout', '13 Network Communication.pdf', 37, 'Open pinout'],
].map(([system, title, file, page, action]) => [system, title, encodeURIComponent(file) + '#page=' + page, action]);

const pickupBody = [
  [safety, 'ABS and stability control', 'ABS-VSC.pdf', 'ABS-VSC.pdf'],
  [safety, 'Airbag and restraint wiring', 'SRS.pdf', 'SRS-RHD.pdf'],
  [safety, 'Four-wheel drive control wiring', '4WD.pdf', '4WD.pdf'],
  [power, 'Power supply and fuse feeds', 'PS.pdf', 'PS.pdf'],
  [lighting, 'Headlamp wiring', 'HL-RHD.pdf', 'HL.pdf'],
  [lighting, 'Interior lighting · RHD', 'IL-RHD.pdf', 'IL-RHD.pdf'],
  [lighting, 'Stop lamp wiring', 'SL.pdf', 'SL.pdf'],
  [cabin, 'Automatic climate control', 'AC-A.pdf', 'AC-A.pdf'],
  [cabin, 'Manual air conditioning', 'AC-M.pdf', 'AC-M-RHD.pdf'],
  [cabin, 'Front wiper and washer', 'FWW.pdf', 'FWW.pdf'],
  [cabin, 'Driver power window · RHD', 'PW-D-RHD.pdf', 'PW-D-RHD.pdf'],
  [network, 'CAN communication · RHD', 'MPX-CAN-RHD.pdf', 'MPX-CAN-R.pdf'],
];

const vigoBody = [
  [safety, 'ABS with stability control', 'abs-w-vsc.html'],
  [safety, 'ABS without stability control', 'abs-w-o-vsc.html'],
  [safety, 'Airbag and restraint wiring', 'srs.html'],
  [safety, 'Rear differential lock', 'rear-differential-lock.html'],
  [power, 'Power source and fuse feeds', 'power-source.html'],
  [power, 'Charging circuit', 'charging.html'],
  [lighting, 'Headlamps without daytime running lights', 'headlight-w-o-daytime-running-light.html'],
  [lighting, 'Stop lamp wiring', 'stop-light.html'],
  [lighting, 'Tail lamp wiring', 'taillight.html'],
  [cabin, 'Automatic air conditioning', 'automatic-air-conditioner.html'],
  [cabin, 'Manual A/C without PTC heater', 'manual-air-conditioner-w-o-ptc-heater.html'],
  [cabin, 'Front wiper and washer', 'front-wiper-and-washer.html'],
  [cabin, 'Power window wiring', 'power-window.html'],
  [cabin, 'Door lock wiring', 'door-lock-control.html'],
  [network, 'CAN communication wiring', 'multiplex-communication-system-can.html'],
];

const prado120Body = [
  [safety, 'ABS with stability control · 1GR / 1KD', '33.pdf'],
  [safety, 'ABS without stability control', '35.pdf'],
  [safety, 'Airbag and restraint wiring', '32.pdf'],
  [power, 'Power source and fuse feeds', '1.pdf'],
  [lighting, 'Headlamp beam level control', '30.pdf'],
  [lighting, 'Stop lamp wiring', '26.pdf'],
  [cabin, 'Automatic A/C and rear climate control', '57.pdf'],
  [cabin, 'Manual A/C and rear climate control', '58.pdf'],
  [cabin, 'Front wiper and washer', '39.pdf'],
  [cabin, 'Power window · RHD without jam protection', '42.pdf'],
];

const prado150Body = [
  [safety, 'Airbag wiring with curtain airbags', 'srs-w-curtain-shield-airbag.html'],
  [safety, 'Airbag wiring without curtain airbags', 'srs-w-o-curtain-shield-airbag.html'],
  [safety, 'Rear differential lock wiring', 'rear-differential-lock.html'],
  [power, 'Power source and fuse feeds', 'power-source.html'],
  [lighting, 'Headlamp wiring', 'headlight.html'],
  [lighting, 'Stop lamp wiring', 'stop-light.html'],
  [cabin, 'Air conditioning wiring', 'air-conditioner.html'],
  [cabin, 'Front wipers with automatic mode · RHD', 'front-wiper-and-washer-rhd-w-auto-wiper-system.html'],
  [cabin, 'Front wipers without automatic mode · RHD', 'front-wiper-and-washer-rhd-w-o-auto-wiper-system.html'],
  [cabin, 'Door lock wiring', 'door-lock-control.html'],
  [cabin, 'Power window wiring', 'power-window.html'],
  [network, 'CAN communication · RHD', 'multiplex-communication-system-can-rhd.html'],
];

const lc300Body = [
  [safety, 'Electronic brake control system diagram', 'RM100000001VIF7.html'],
  [safety, 'Brake control module terminals', 'RM100000001VIEO.html', 'Open pinout'],
  [safety, 'Electric parking brake system diagram', 'RM100000001VHUI.html'],
  [safety, 'Airbag system diagram', 'RM100000001VACC.html'],
  [safety, 'Airbag ECU terminals', 'RM100000001VACH.html', 'Open pinout'],
  [assistance, 'Power steering system diagram', 'RM100000001VIE4.html'],
  [power, 'Integrated power distribution system diagram', 'RM100000001V922.html'],
  [lighting, 'Exterior lighting with headlamp ECU', 'RM100000001VE2S.html'],
  [lighting, 'Exterior lighting without headlamp ECU', 'RM100000001VMGX.html'],
  [lighting, 'Interior lighting system diagram', 'RM100000001VDVJ.html'],
  [cabin, 'Power door lock system diagram', 'RM100000001VDGP.html'],
  [cabin, 'Air conditioning system diagram', 'RM100000001XNZH.html'],
  [cabin, 'Air conditioning ECU terminals', 'RM100000001XNZV.html', 'Open pinout'],
  [cabin, 'Power window system diagram', 'RM100000001VDUI.html'],
  [cabin, 'Wireless door lock system diagram', 'RM100000001VDH5.html'],
  [cabin, 'Wiper and washer system diagram', 'RM1000000027S33.html'],
  [cabin, 'Radio receiver power supply circuit', 'RM100000001VEDG.html'],
  [cabin, '12.3-inch radio and display power circuit', 'RM100000001W71Y.html'],
  [network, 'CAN network diagram', 'RM1000000027ZDX.html'],
  [network, 'LIN network diagram', 'RM100000001V92O.html'],
];

const toyotaEditionNote = 'Toyota regional publication. Match steering side, production date, equipment and connector IDs.';

export function priorityVehicleCircuits(record, year) {
  switch (record.sourceKey) {
    case 'civicFe':
      return vehicleCircuits(civicBody, civicFe, 'Honda Civic FE/FL · 2022–2024',
        'North American service manual. Match the steering side, trim, connectors and installed systems.', 2022, 2024, year);
    case 'hilux':
      return vehicleCircuits(vigoBody, vigo + 'site/sys/', 'Toyota EM1815E · 2005–2014', toyotaEditionNote, 2005, 2014, year);
    case 'fortunerAn150':
      return vehicleCircuits(pickupBody.map(([system, title, file]) => [system, title, file]), fortuner + 'system/pdf/',
        'Toyota EM3275E · 2015–2018', toyotaEditionNote, 2015, 2018, year);
    case 'revo':
      return [
        ...(year >= 2020 ? vehicleCircuits([
          [safety, 'ABS and VSC circuit · May 2020 revision', '697805259/ABS-HILUX', 'Open circuit preview'],
          [lighting, 'RHD turn signal and hazard circuit · May 2020 revision', '741275925/22', 'Open circuit preview'],
        ], 'https://www.scribd.com/document/', 'Toyota Hilux EWD · May 2020 revision',
        'Regional production diagrams. Follow the plant, build month and equipment callouts in the circuit.', 2020, 2021, year) : []),
        ...vehicleCircuits(pickupBody.map(([system, title, , file]) => [system, title, file]),
          new URL('../../system/pdf/', revoEarly).href, 'Toyota EM3257E · 2015–2018', toyotaEditionNote, 2015, 2018, year),
      ];
    case 'prado':
      return vehicleCircuits([
        [cabin, 'Prado J90 air conditioning installation and wiring', '1996%20Land%20Cruiser%20Prado%20Air%20Conditioner%20Installation%20Manual%20%28MAC-A458%29.pdf', 'Open installation manual'],
      ], j90, 'Toyota MAC-A458 · 1996', 'Installation manual for the specified A/C kit. Check the chassis and equipment.', 1996, 1996, year);
    case 'prado120':
      return vehicleCircuits(prado120Body, j120 + 'ewd/em00w2e/htmlweb/ewd/contents/system/print/',
        'Toyota EM00W2E · J120', toyotaEditionNote, 2002, 2009, year);
    case 'prado150': {
      const [base, source, from, to, absFile] = year && year < 2015 ?
        [j150Early, 'Toyota EM24N0E · 2013', 2013, 2013, 'abs-1gr-fe-1kd-ftv.html'] : year >= 2019 ?
        [j150General, 'Toyota N00237 · J150 general-market revisions', 2020, 2020, 'abs-1gr-fe-1gd-ftv.html'] :
        [j150Late, 'Toyota EM27T3E · 2015–2018', 2015, 2018, 'abs-1gr-fe-1kd-ftv-1gd-ftv.html'];
      return vehicleCircuits([...prado150Body, [safety, 'ABS wiring · 1GR and applicable diesel variants', absFile]],
        base, source, toyotaEditionNote, from, to, year);
    }
    case 'prado250':
      return [circuit('Toyota factory 7-pin and 13-pin towbar wiring', 'https://www.manualslib.es/manual/995083/Toyota-Pw5D0-60008.html',
        'Toyota AIM 006 647-2 · March 2024 onward', 'For the listed pre-wired model codes and Toyota PW5D0-60008 / PW5D0-60009 kits.',
        { system: cabin, action: 'Open installation manual' }),
      circuit('Prado 250 RHD electrical and airbag component locations', 'https://s3.amazonaws.com/cdn.ancap.com.au/app/public/assets/7e0b1d8e2b120680f3ac8bf5bd7a9c7157ed7a88/original.pdf',
        'Toyota rescue sheet · via ANCAP', 'Location map for airbags, restraint components, low-voltage battery and fuse boxes.',
        { system: safety, referenceOnly: true, action: 'Open location sheet' }),
      circuit('J250 starting and charging · North American hybrid', 'https://lemon-manuals.la/Toyota/2025/Land%20Cruiser%201958/Repair%20and%20Diagnosis%20%28Single%20Page%29/Electrical/Wiring%20Diagrams/System%20Wiring%20Diagrams/Starting%2FCharging/',
        'LEMON · 2025 Land Cruiser 1958', '2.4L hybrid, left-hand drive. Applies to the specified hybrid configuration.',
        { system: power, referenceOnly: true })];
    case 'cruiser300':
      return vehicleCircuits(lc300Body, lc300, 'Toyota N00403 · 2021–2022', toyotaEditionNote, 2021, 2022, year);
    default:
      return [];
  }
}

export function priorityWiring(record, year) {
  switch (record.sourceKey) {
    case 'civicFe':
      return dated(civicWiring, year, 2022, 2024);
    case 'hilux':
      return dated(vigoWiring, year, 2005, 2014);
    case 'revo':
      return ['1GD-FTV', '2GD-FTV'].map((engine) => circuit(`${engine} Hilux Revo engine control schematics`,
        year >= 2020 ? revoLate : revoEarly, year >= 2020 ? 'Toyota Hilux EWD · May 2020 update' : 'Toyota EM3257E · 2015–2018',
        year >= 2020 ? 'Regional diagrams show the May 2020 changes and August 2021 revision. Verify the DPF, connector and plant code.' :
          'Select the engine and production-date callouts in the PDF.',
        { engine, id: `revo-${engine}`, referenceOnly: year === 2019 || year >= 2022, action: 'Open wiring manual' }));
    case 'prado':
      return ['1KZ-TE', '3RZ-FE', '5VZ-FE'].map((engine) => circuit(`${engine} Prado J90 wiring manual`,
        j90 + '1996%20Land%20Cruiser%20Prado%20Electrical%20Wiring%20Diagram%20%28RZJ9095%2C%20VZJ9095%2C%20KZJ9095%2C%20LJ9095%29%20%5BEWD269F%5D.pdf',
        'Toyota EWD269F · 1996 edition', 'Choose the engine and steering-side circuits in the system index. Verify your production date.',
        { engine, id: `prado90-${engine}`, referenceOnly: year > 1997, action: 'Open wiring manual' }));
    case 'prado120':
      return dated(j120Wiring, year, 2002, 2009);
    case 'prado150':
      if (year && year < 2015) return dated(earlyPrado, year, 2013, 2013);
      return [...dated(laterPrado, year, 2015, 2018), ...(year >= 2019 ? [circuit('1GD-FTV J150 general-market engine wiring',
        j150General + 'engine-control-1gd-ftv.html', 'Toyota N00237 · earlier J150 edition',
        'General-market Prado wiring. Compare the older engine control diagram against the ECM, DPF and harness in your vehicle.',
        { engine: '1GD-FTV', referenceOnly: true })] : [])];
    case 'prado250':
      return [harness('GDJ250R 1GD-FTV wiring and clamp layouts', year === 2025 ?
        'https://partsouq.com/en/catalog/toyota/diagram/EU/2025/LAND-CRUISER-PRADO/GDJ250R-GNTRY/category/4/diagram/8202/illustration/82H5B1B/vin/JTEAR9AJ80K039537' :
        'https://partsouq.com/en/catalog/toyota/diagram/GENERAL/2024/LAND-CRUISER-PRADO/GDJ250R-GNTUY/catalog/781290/category/4/diagram/8202/illustration/82H5AYC',
        'RHD chassis example. Shows harness position and parts on the GDJ250R.', '1GD-FTV'),
      harness('J250 electrical harness and clips', 'https://toyotaepc.com/toyota/land-cruiser-prado/GR/wiring-clamp?model_dir=783310',
        'Select chassis, engine and production month in the general-market parts catalog.'),
      circuit('Prado 250 towbar electrical connections', 'https://farkopros.ru/upload/iblock/6b7/dmxn46axq6mlrokr5k31r2q1ixqhxhun/Toyota%20Land%20Cruiser%20Prado%20250%20-%202024%20-%20T23.05E.pdf',
        '2024-on accessory instructions', 'Applies to the pictured Prado 250 towbar kit and its electrical connection. Match the installed kit.',
        { system: 'Body & cabin' })];
    case 'cruiser300':
      if (!year || year < 2023) return [];
      return [
        circuit('F33A-FTV ECM sensor supply and DPF circuit', lc300 + 'RM100000001XDDJ.html', 'Toyota N00403 · earlier J300 edition',
          '2021–2022 J300 diesel circuit. Confirm ECM, production date and DPF equipment for your later model.', { engine: 'F33A-FTV', referenceOnly: true }),
        circuit('V35A-FTS ECM circuit and power-source references', lc300 + 'RM100000001XGSH.html', 'Toyota N00403 · earlier J300 edition',
          'Select the V35A-FTS branch. Match ECM and connectors before applying the earlier edition.', { engine: 'V35A-FTS', referenceOnly: true }),
        harness('J300 engine-room and cabin harness routing', 'https://toyotaepc.com/toyota/land-cruiser/GR/wiring-clamp',
          'Select VJA300 or FJA300 and the production month in the general-market parts catalog.'),
        ...(year === 2024 ? [circuit('2024 LC300 fuse and relay layouts', 'https://www.startmycar.com/toyota/land-cruiser-300/info/fusebox/2024',
          'StartMyCar · 2024', 'Compare the listed fuse layout and ratings with the label on the vehicle.', { system: 'Power, fuses & grounds' })] : []),
      ];
    case 'fortunerAn150':
      if (!year || year < 2021) return [];
      return [
        ...engineControl([['1GD-FTV', 'ECS-1GD.pdf'], ['2TR-FE', 'ECS-2TR.pdf']], fortuner + 'system/pdf/',
          'Toyota EM3275E · earlier AN150/160 edition', '2015–2018 Toyota regional publication. Check vehicle production date, ECM, steering side and connector IDs.')
          .map((link) => ({ ...link, referenceOnly: true })),
        circuit('1GD-FTV AN160 engine control · May 2020 revision', 'https://www.scribd.com/document/783819874/toyota-fortuner-2020-1GD-FTV-2GD-FTV-From-May-2020-Production-TMT-Made-TMMIN-Made-01-02',
          'Toyota Fortuner EWD · May 2020 revision', 'Illustrated TMT/TMMIN production circuit. Match the factory, ECM and connectors for later vehicles.',
          { engine: '1GD-FTV', referenceOnly: true, action: 'Open circuit preview' }),
        harness('AN160 engine-room and body harness layouts', year < 2022 ?
          'https://toyotaepc.com/toyota/fortuner/GR/wiring-clamp' : year < 2024 ?
          'https://toyotaepc.com/toyota/fortuner-suv/GR/wiring-clamp?model_dir=6713E0' :
          'https://toyotaepc.com/toyota/fortuner-suv/GR/wiring-clamp',
        'General-market parts illustrations for GUN/TGN models. Confirm the exact production month and model code.'),
        ...(year === 2024 ? [circuit('2024 Fortuner fuse and relay layouts', 'https://www.startmycar.com/toyota/fortuner/info/fusebox/2024',
          'StartMyCar · 2024', 'Compare the listed fuse layout and ratings with the label on the vehicle.', { system: 'Power, fuses & grounds' })] : []),
      ];
    default:
      return [];
  }
}
