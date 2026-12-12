import lemon from './lemon-index.json' with { type: 'json' };
import korean from './korean-index.json' with { type: 'json' };
import portal from './portal-index.json' with { type: 'json' };
import { engineCodeIn } from './engine-options.js';
import { corollaLinks } from './corolla-wiring.js';
import { priorityVehicleCircuits, priorityWiring } from './priority-wiring.js';
import { cultusLinks } from './cultus-wiring.js';

const civicFc = 'https://jdmfsm.info/Auto/Japan/Honda/Civic/2016-2018%20Civic%20FC%20FK%20Service%20Manual%20USDM/02%20Wiring%20Diagrams%2C%20Connectors%2C%20Fuses%20%26%20Relays.pdf';
const e120Root = 'https://ustadfix.com/toyota/corolla-e120/img/wiring/';
const altoRoot = 'https://mysuzukialto.ru/manual/';
const fortunerRoot = 'https://jdmfsm.info/Auto/Japan/Toyota/Fortuner/AN150%20Fortuner%20%282015-%29/2015-2018%20Fortuner%20GGN155%20GGN165%20GUN155%20GUN156%20GUN165%20GUN166%20Wiring%20Diagram%20Europe%20%28EM3275E%29/ewd/contents/overall/pdf/';
const fortunerSystems = fortunerRoot.replace('/overall/', '/system/');
const j300Repair = 'https://jdmfsm.info/Auto/Japan/Toyota/Land%20Cruiser/J300%20Land%20Cruiser%20300%20%282021-%29/2021-2022%20Land%20Cruiser%20VJA300%20GRJ300%20FJA300%20Service%20Manual%20General%20%28N00403%29/N00403/manual/repair/contents/';
const aquaRepair = 'https://www.jdmfsm.info/Auto/Japan/Toyota/Prius/XW30%20Prius%20%282009-2015%29/2015%20Prius%20C%20NHP10%20Service%20Manual%20General%20%28RM2173E%29/rm2173e/repair2/html/contents/';
const corollaGeneral = 'https://www.jdmfsm.info/Auto/Japan/Toyota/Corolla/E170%20Corolla%20Auris%20%282012-2019%29/2016%20Corolla%20ZRE171%20ZRE172%20ZRE173%20ZZE172%20Service%20Manual%20General%20%28N00076%29/N00076/';
const corollaAltisTopics = [
  ['2ZR-FE SFI system diagram', 'RM1000000010ECM'],
  ['2ZR-FE ECM power supply circuit', 'RM1000000010EFZ'],
  ['2ZR-FE ECM connector terminals', 'RM1000000010ECP'],
  ['2ZR-FE fuel pump control circuit', 'RM1000000010EG1'],
  ['2ZR-FE fuel injector circuit', 'RM1000000010EG3'],
  ['2ZR-FE ignition system diagram', 'RM100000000O8A9'],
];
const systems = ['Engine & ECU', 'Cooling & fans', 'Driver assistance', 'Power, fuses & grounds', 'Lighting', 'Body & cabin', 'Network & connectors', 'Brakes, transmission & safety'];
const sectionTitle = {
  'Engine & ECU': 'Engine control and sensors',
  'Cooling & fans': 'Radiator fan control',
  'Driver assistance': 'Cruise and driver assistance systems',
  'Power, fuses & grounds': 'Starting, charging, fuses and grounds',
  'Lighting': 'Exterior and interior lights',
  'Body & cabin': 'Body controls, HVAC and audio',
  'Network & connectors': 'Connectors and communications',
  'Brakes, transmission & safety': 'Brake, transmission and restraint circuits',
};

const e120EngineCircuits = {
  '2NZ-FE 1.3': [
    ['Airflow meter', '0025_p2-2'], ['Coolant temperature sensor', '0037_p1-1'],
    ['Throttle position sensor', '0041_p1-1'], ['Oxygen sensors', '0048_p3-3'],
    ['Knock sensor', '0063_p1-1'], ['Crank sensor', '0066_p1-1'],
    ['Cam sensor', '0069_p1-1'], ['Ignition coils', '0081_p3-3'],
    ['VVT position signal', '0089_p1-1'], ['VVT oil control valve', '0097_p1-1'],
  ],
  '1ZZ-FE 1.8': [
    ['Airflow meter', '0151_p2-2'], ['Coolant temperature sensor', '0162_p1-1'],
    ['Throttle position sensor', '0166_p1-1'], ['Crank sensor', '0176_p1-1'],
    ['Cam sensor', '0179_p1-1'], ['Ignition coils', '0193_p3-3'],
  ],
  '3ZZ-FE 1.6': [
    ['Airflow meter', '0245_p2-2'], ['Coolant temperature sensor', '0257_p1-1'],
    ['Oxygen sensors', '0268_p3-3'], ['Crank sensor', '0286_p1-1'],
    ['Ignition coils', '0303_p3-3'], ['VVT position signal', '0311_p1-1'],
    ['VVT oil control valve', '0319_p1-1'],
  ],
};
const e120OtherCircuits = {
  'Brakes, transmission & safety': [
    ['Right front ABS sensor', '0353_p1-1'], ['ABS ignition feed', '0370_p1-1'],
    ['ABS warning indicator', '0381_p1-1'], ['A246E transmission solenoid', '0421_p1-1'],
    ['U340E transmission solenoid', '0473_p1-1'], ['Driver airbag circuit', '0662_p1-4'],
    ['Passenger airbag circuit', '0677_p1-3'],
  ],
  'Body & cabin': [
    ['HVAC heater relay', '0633_p1-2'], ['HVAC blower motor', '0635_p1-2'],
    ['A/C compressor', '0637_p1-4'], ['A/C condenser fan', '0643_p1-5'],
    ['Stereo power feed', '0756_p1-2'], ['Audio speaker wiring', '0759_p1-3'],
    ['Instrument cluster feeds', '0794_p1-2'], ['Speedometer', '0796_p1-2'],
    ['Tachometer', '0798_p1-2'], ['Fuel gauge', '0800_p1-2'],
    ['Temperature gauge', '0802_p1-2'], ['Key reminder and light shutoff', '0804_p1-2'],
    ['Driver seatbelt chime', '0806_p1-2'], ['Passenger belt indicator', '0808_p1-4'],
    ['Clock circuit', '0812_p1-2'],
  ],
};

const sections = {
  mehran: [
    ['Complete wiring', 'SB308 carburettor electrical wiring scan', 'https://www.eserviceinfo.com/downloadsm/41234/Suzuki%20Alto_800CC.html',
      'Archived scan listed for the Pakistan-market 800 cc carburettor harness through 2009.', 1990, 2009],
    ['Complete wiring', 'SB308 carburettor wiring scan · earlier edition', 'https://www.eserviceinfo.com/downloadsm/41234/Suzuki%20Alto_800CC.html',
      'Earlier wiring scan. Confirm plug layouts before using it on a 2010–2012 carburettor car.', 2010, 2012, 'related'],
    ['Complete wiring', 'Ignition switch, headlight and horn wire colours', 'https://www.youtube.com/watch?v=g5m5ubONRsM',
      'Urdu workshop walkthrough covering the Mehran and other local Suzuki models. Follow the Mehran segment and check your harness.', undefined, undefined, 'related'],
    ['Network & connectors', 'SB308 wiring harness and fuse-box parts layout', 'https://partsouq.com/catalogs/suzuki/vehicle/vin/jsaecb91s00207665/c4q0e/record/exact/1021101/',
      'Regional Suzuki SB308-2 parts drawings. Select Wiring Harness under Electrical.', undefined, undefined, 'related', 'Open parts catalog'],
  ],
  mehranEfi: [
    ['Engine & ECU', 'F8B EFI engine management and main relay diagram', 'https://www.youtube.com/watch?v=9qe9PKMjx_Y',
      'Subhan Garage ECM wiring walkthrough for the Pakistan-market Mehran Euro II.', 2012, 2019],
    ['Engine & ECU', 'F8B EFI ECU connector pinout · 16 pins', 'https://www.youtube.com/watch?v=nKrMEbB6RtU',
      'Urdu pinout walkthrough. Match the plug and ECM part number on the vehicle.', 2012, 2019],
    ['Engine & ECU', 'F8B EFI ECU connector pinout · 22 pins', 'https://www.youtube.com/watch?v=8e6iJpkSD3U',
      'Yasir Zaman workshop video. Match the plug and ECM part number on the vehicle.', 2012, 2019],
    ['Engine & ECU', 'F8B EFI fuel pump pinout and relay diagram', 'https://www.youtube.com/watch?v=EwYAmSqKT4Y',
      'CAR Doctor PRO walkthrough covering the pump connector, relay and ECM connections.', 2012, 2019],
    ['Engine & ECU', 'F8B EFI distributor and ignition wiring', 'https://www.youtube.com/watch?v=v74yNn3wLGQ',
      'Tasveer Hussain workshop video showing distributor wiring on a Mehran Euro II.', 2012, 2019],
    ['Power, fuses & grounds', 'Euro II fuse box and main fusible links', 'https://ustadfix.com/suzuki/mehran-efi/fuses/',
      'Based on the Pak Suzuki SB308 Euro II owner’s manual. Check the fuse-box lid for trim differences.', 2012, 2019, 'related', 'Open fuse layout'],
  ],
  revo: [
    ['Engine & ECU', 'Hilux 1GD-FTV / 2GD-FTV electrical wiring PDF', 'https://www.5021.tips/ujanja/DOWNS/toyo%201G%2C%202GD-FTV.pdf',
      'Early GD wiring excerpt. Match the chassis, equipment and connector layout.', 2016, 2018],
  ],
  brv: [
    ['Power, fuses & grounds', 'BR-V DG1 fuse locations and protected circuits', 'https://www.honda.com.my/asset/pdf/BR-V%202020-Current.pdf#page=316', '2020 Malaysian DG1 manual. Match fuse ratings and trim against the local car.', 2020, 2022],
  ],
  fortuner: [
    ['Complete wiring', 'Fortuner / Hilux SW4 factory EWD', 'https://toyotamanuals.gitlab.io/rm21k6e/rm21k6e/MANUAL.HTM/rm21k6e/ewd/index.html', 'Earlier 2012 regional production. Check the chassis and production plate.', 2013, 2016],
    ['Engine & ECU', 'AN50 / AN60 2TR-FE engine control', 'https://fixmycarinfo.com/toyota/fortuner-1-an50-an60/toyota-fortuner-1-an50-an60-2007-wiring-diagrams/', 'Earlier regional AN50 / AN60 diagram. Use the 2TR-FE section only when the ECM and connector numbers match.', 2013, 2016],
  ],
  corollaE170: [
    ['Engine & ECU', '1ZR-FE / 2ZR-FE CVT and engine-control circuit', 'https://jdmfsm.info/Auto/Japan/Toyota/Corolla/E170%20Corolla%20Auris%20%282012-2019%29/2012-2017%20Corolla%20Auris%20NDE180%20NRE180%20ZRE181%20ZRE182%20ADE186%20NRE185%20Wiring%20Diagram%20Europe%20%28EM3026E%29/ewd/contents/overall/pdf/12.pdf', 'European EM3026E. Compare the model code and connector layout.', 2014, 2017],
    ['Engine & ECU', '2ZR-FE sensor reference voltage circuit', corollaGeneral + 'manual/repair/contents/RM100000000D7R8.html', 'Toyota ZRE172 regional manual. March 2014 to August 2016 production.', 2014, 2016],
    ...corollaAltisTopics.map(([title, file]) => ['Engine & ECU', title, corollaGeneral + `manual/repair/contents/${file}.html`, '2016 Toyota ZRE172 regional manual. Verify the connector layout and production date.', 2016, 2016]),
  ],
  aquaNhp10: [
    ['Complete wiring', 'NHP10 electrical wiring · EM2170E', 'https://toyotamanuals.gitlab.io/rm2173e/rm2173e/MANUAL.HTM/rm2173e/ewd/index.html', 'Prius c regional diagrams for December 2011 to November 2013 production.', 2011, 2013],
    ['Engine & ECU', '1NZ-FXE ECM sensor supply circuit', aquaRepair + 'rm000001d6v0vfx.html', 'NHP10 Prius c regional edition. Check ECM pins against the Aqua.', 2015, 2015],
    ['Cooling & fans', '1NZ-FXE radiator fan circuit', aquaRepair + 'rm000002we906ix.html', 'NHP10 Prius c regional edition. Check relay and pin assignments.', 2015, 2015],
  ],
  passoKgc10: [
    ['Power, fuses & grounds', 'Passo first-generation fuse and relay diagrams', 'https://carmanualsclub.com/toyota-passo-owners-workshop-service-repair-manuals-pdf/', 'Open the Passo 2005–2010 electrical PDF in the source index.', 2005, 2010],
    ['Lighting', 'KGC10, KGC15 and QNC10 headlight switch wiring', 'https://www.p-c-p.co.jp/datalib/TATLIGHT/tatlight-passo-10.pdf', 'Japanese auto-light installation diagram. Match the connector and wire colours.', 2004, 2010],
  ],
  cruiser80: [
    ['Complete wiring', 'J80 electrical manual · EWD090F', 'https://files.landcruiserworkshop.com/manuals/EWD090F.pdf', 'FJ80, HZJ80 and HDJ80 base manual.', 1990, 1992],
    ['Complete wiring', 'J80 electrical manual · EWD169F', 'https://files.landcruiserworkshop.com/manuals/EWD169F.pdf', 'FZJ80, HZJ80 and HDJ80 base manual.', 1992, 1997],
    ['Complete wiring', 'January 1995 J80 supplement · EWD232F', 'https://files.landcruiserworkshop.com/manuals/EWD232F.pdf', 'Check model and production date.', 1995, 1997],
    ['Complete wiring', 'August 1996 J80 supplement · EWD272F', 'https://files.landcruiserworkshop.com/manuals/EWD272F.pdf', 'Check model and production date.', 1996, 1997],
  ],
  cruiser200: [
    ['Complete wiring', 'J200 Toyota EWD EM0813E', 'https://toyotamanuals.gitlab.io/rm2661e/rm2661e/MANUAL.HTM/rm2661e/ewd/index.html', 'Toyota 2009–2010 production window. Check chassis code.', 2009, 2010],
  ],
  cruiser300: [
    ['Network & connectors', 'J300 CAN loom connection and wire identification', 'https://rhino4x4.com.au/wp-content/uploads/2024/01/TOYOTA-LC300-All-Models-CAN-BUS-Instructions-V01.pdf#page=3', '2024 Australian accessory wiring instructions. Applies to the illustrated loom and connector.', 2024, 2024],
    ['Engine & ECU', 'F33A-FTV ECM sensor supply · with DPF', j300Repair + 'RM100000001XDDJ.html', 'Toyota N00403, April 2021 to November 2022 production. Check the DPF configuration.', 2021, 2022],
    ['Engine & ECU', 'V35A-FTS and F33A-FTV ECM power references', j300Repair + 'RM100000001XGSH.html', 'Toyota N00403 links to petrol and diesel power source circuits. Match the engine and emissions equipment.', 2021, 2022],
    ['Network & connectors', 'J300 ECM and CAN connector checks', j300Repair + 'RM100000001XM99.html', 'Toyota N00403 regional manual. Select the correct engine connector.', 2021, 2022],
  ],
  prado: [
    ['Complete wiring', 'Prado J90/J95 EWD269F', 'https://files.landcruiserworkshop.com/manuals/EWD269F.pdf', 'Early J90/J95 factory wiring. Match the model code and production date.', 1996, 1998],
    ['Complete wiring', 'Prado J90/J95 EWD340F', 'https://files.landcruiserworkshop.com/manuals/EWD340F.pdf', '1998 Toyota factory wiring publication.', 1998, 1999],
    ['Complete wiring', 'Prado J90/J95 EWD376F', 'https://files.landcruiserworkshop.com/manuals/EWD376F.pdf', 'June 1999 publication for selected J90/J95 variants.', 1999, 2002],
  ],
  fortunerAn150: [
    ['Engine & ECU', '1GD-FTV diesel engine control wiring', fortunerSystems + 'ECS-1GD.pdf', 'Toyota EM3275E. Includes 1GD and 2GD, with separate notes for steering and production date.', 2017, 2018],
    ['Engine & ECU', '2TR-FE petrol engine control wiring', fortunerSystems + 'ECS-2TR.pdf', 'Toyota EM3275E. Match production date and connector configuration.', 2017, 2018],
    ['Engine & ECU', '1GD-FTV diesel engine control · pre-May 2020 and TSAM', 'https://fixmycarinfo.com/toyota/fortuner-2-an150-an160/toyota-fortuner-2-an150-an160-2023-wiring-diagrams/', 'This collection includes early wiring and May–September 2020 South African production. Select Engine Control and match the plant code.', 2019, 2020],
    ['Engine & ECU', '1GD-FTV diesel engine control · May 2020 TMT/TMMIN', 'https://www.scribd.com/document/783819874/toyota-fortuner-2020-1GD-FTV-2GD-FTV-From-May-2020-Production-TMT-Made-TMMIN-Made-01-02', 'Public page preview for Thai and Indonesian production. Confirm ECU and connector IDs. Downloads may require sign-in.', 2020, 2020],
    ['Power, fuses & grounds', 'Starting circuit without Smart Entry', fortunerRoot + '6.pdf', 'Toyota EM3275E for selected 2015–2018 models. Match production date.', 2017, 2018],
    ['Power, fuses & grounds', 'Power feeds and junction connectors', fortunerRoot + '2.pdf#page=2', 'Toyota EM3275E for selected 2015–2018 models. Match production date.', 2017, 2018],
    ['Brakes, transmission & safety', '4WD and rear differential lock', fortunerRoot + '29.pdf#page=2', 'Toyota EM3275E for selected 2015–2018 4WD models.', 2017, 2018],
  ],
  civicFc: [
    ['Complete wiring', 'Honda factory Civic Sedan wiring selector', 'https://techinfo.honda.com/rjanisis/content/rjxa_isisviewer_sa.aspx?k=start&p=SM&package=2016_KA_KL_KC_KX_TBA&t=2', 'Select the engine and trim in Honda’s North American 2016 edition.', 2016, 2016],
    ['Complete wiring', 'FC / FK electrical manual and circuit diagrams', civicFc, 'North American 2016–2018 manual, includes multiple body and engine configurations.', 2016, 2018],
    ['Power, fuses & grounds', 'Accessory power sockets', civicFc + '#page=1', 'North American manual. Check outlet and fuse assignments.', 2016, 2018],
    ['Power, fuses & grounds', 'Under-hood fuse and relay table', civicFc + '#page=15', 'Rating and designation vary with equipment.', 2016, 2018],
    ['Network & connectors', 'Engine-compartment harness layout', civicFc + '#page=67', 'North American connector-location diagram.', 2016, 2018],
    ['Body & cabin', 'Factory stereo and speaker wiring', 'https://www.modifiedlife.com/2016-2021-honda-civic-radio-wiring-diagram-10th-gen-fc-fk7-fk8/', 'Aftermarket reference covering selected FC/FK configurations.', 2016, 2021],
    ['Engine & ECU', 'L15BB Turbo ECU wire and pin reference', 'https://ac.com.pl/pub/Download/Dokumenty_montazowe/Aneksy%20monta%C5%BCowe%20poprawione/Appendix_L15BB_1.5_vtec_turbo%29.pdf#page=8', 'Aftermarket 2020 Civic 1.5T reference. Covers selected signals on L15BB only.', 2020, 2020],
  ],
  civicFe: [
    ['Complete wiring', 'Civic FE / FL electrical and diagnostic chapters', 'https://jdmfsm.info/Auto/Japan/Honda/Civic/2022-2024%20Civic%20FE%20FL%20Service%20Manual%20USDM/', 'North American factory edition. Choose 1.5L Turbo and compare the CVT and connector layouts.', 2022, 2024],
    ['Engine & ECU', '1.5L Turbo PCM connector inputs and outputs', 'https://lemon-manuals.la/Honda/2024/Civic%20Si/Repair%20and%20Diagnosis/Engine%20Performance/Fuel%20Delivery/Engine%20Mechanical%20%28Except%20Hybrid%29/Connector%20View/PCM%20Connector%20for%20Inputs%20and%20Outputs%20%281.5L%20Engine%29/', 'North American Civic Si reference. Match PCM hardware and transmission before using pin assignments.', 2024, 2024],
  ],
  civic: [
    ['Engine & ECU', 'R18A fuel and emissions wiring', 'https://omanual.ru/Honda/Civic-4D/8/R00/HTML/30/SNB6E30A20300000000EART00.HTML', 'Civic 4D FD manual in Russian. Select the diagram for the correct transmission.'],
    ['Engine & ECU', 'R18A ECM/PCM inputs and outputs · manual transmission', 'https://omanual.ru/Honda/Civic-4D/8/R00/HTML/3A/SNB6E3AA20300024601CART00.HTML', 'Civic 4D FD manual. Manual transmission connector assignment.'],
  ],
  cityGd: [
    ['Engine & ECU', 'L15A ECM inputs and outputs · Fit / Jazz reference', 'https://hondafitjazz.com/spanish/html/F00/HTML/S6/SAA5ES6A20300000000CAST11.HTML', 'Same-era Fit / Jazz L15A1 and L15A5 only. Compare the engine suffix and connector layout.', 2003, 2008],
    ['Complete wiring', '2006 City electrical manual', 'https://manualesdetodo.net/en/diagrama-electrico-honda-city-2006/', 'City GD regional manual. Match the engine, trim and connectors.', 2006, 2006],
  ],
  cityGm2: [
    ['Engine & ECU', 'L15 City injector and sensor circuit examples', 'https://amigosdagraxa.com.br/esquema-injecao-honda-fit-city/', 'Brazilian workshop illustrations for early 1.5 PGM-FI. Confirm pin numbers against the local ECU.', 2009, 2009],
    ['Body & cabin', '2009 City windows and body wiring', 'https://manualesdetodo.net/en/diagrama-electrico-honda-city-2009/', 'GM2 regional electrical diagrams. Match the trim and connectors.', 2009, 2009],
  ],
  cityGm6: [
    ['Body & cabin', 'Aspire stereo connector diagram', 'https://www.pakwheels.com/forums/t/2021-honda-city-gm6-dedicated-discussion-owner-fan-club-thread/1445346/11579', 'Local 2022 Aspire with the Tracking World head unit.', 2022, 2022, 'diagram'],
  ],
  corollaE120: [
    ...Object.entries(e120EngineCircuits).flatMap(([engine, items]) => items.map(([title, file]) =>
      ['Engine & ECU', `${title} · ${engine}`, `${e120Root}m_05_${file}.webp`, 'Toyota RM821E EFI circuit.'])),
    ...Object.entries(e120OtherCircuits).flatMap(([system, items]) => items.map(([title, file]) =>
      [system, title, `${e120Root}m_05_${file}.webp`, 'Toyota RM821E circuit. Confirm equipment and market.', null, null, 'related'])),
    ['Body & cabin', 'Window switch wiring, page 1', e120Root + 'us2004_ewd_p114.webp', 'North American trim.', null, null, 'related'],
    ['Body & cabin', 'Window switch wiring, page 2', e120Root + 'us2004_ewd_p115.webp', 'North American trim.', null, null, 'related'],
    ['Body & cabin', 'Power door lock circuit', e120Root + 'us2004_ewd_p118.webp', 'North American trim.', null, null, 'related'],
    ['Lighting', 'Headlight wiring, page 1', e120Root + 'us2004_ewd_p70.webp', 'North American trim. Check lamp type.', null, null, 'related'],
    ['Lighting', 'Headlight wiring, page 2', e120Root + 'us2004_ewd_p72.webp', 'North American trim. Check lamp type.', null, null, 'related'],
    ['Lighting', 'Turn signals and hazard lights', e120Root + 'us2004_ewd_p78.webp', 'North American trim.', null, null, 'related'],
    ['Lighting', 'Tail lamps', e120Root + 'us2004_ewd_p82.webp', 'North American trim.', null, null, 'related'],
    ['Lighting', 'Brake lamps', e120Root + 'us2004_ewd_p94.webp', 'North American trim.', null, null, 'related'],
  ],
  alto: [
    ['Engine & ECU', 'R06A engine management and ECM pinout', altoRoot + 'upravlenie-dvigatelem/', 'Japanese HA36 service chapter, translated into Russian.'],
    ['Network & connectors', 'Body controller, CAN and keyless systems', altoRoot + 'elektronnye-sistemy/', 'Applicable systems vary by equipment and body variant.'],
    ['Power, fuses & grounds', 'Fuse assignments and electrical reference', altoRoot, 'Open the electrical diagrams and fuses section (9A).'],
  ],
  asx: [
    ['Lighting', 'RHD headlamp wiring', 'https://mmc-manuals.ru/manuals/asx/online/Service_Manual_v2/2020/M1/html/M19010015A005100ENG.html', '2020 European factory publication.', 2020, 2020],
    ['Network & connectors', 'CAN network wiring', 'https://mmc-manuals.ru/manuals/asx/online/Service_Manual_v2/2020/M1/html/M19010211A004500ENG.html', '2020 European factory publication.', 2020, 2020],
    ['Body & cabin', 'RHD windshield wiper and washer', 'https://www.mmc-manuals.ru/manuals/asx/online/Service_Manual_v2/2020/M1/html/M19010061A003600ENG.html', '2020 European factory publication.', 2020, 2020],
  ],
  volvo: [
    ['Complete wiring', 'MY2024 SPA electrical bulletin', 'https://static.nhtsa.gov/odi/tsbs/2023/MC-10236766-9999.pdf', 'North American factory PDF with a system index.', 2024, 2024],
    ['Power, fuses & grounds', 'Central junction box power distribution', 'https://static.nhtsa.gov/odi/tsbs/2023/MC-10236766-9999.pdf#page=7', 'MY2024 SPA electrical bulletin.', 2024, 2024],
    ['Body & cabin', 'Infotainment module wiring', 'https://static.nhtsa.gov/odi/tsbs/2023/MC-10236766-9999.pdf#page=133', 'MY2024 SPA electrical bulletin.', 2024, 2024],
  ],
};

const sourceCategories = {
  raviF8b: 'Engine & ECU', carryF8b: 'Power, fuses & grounds',
  sf413: 'Body & cabin', hrvHybrid: 'Power, fuses & grounds', alsvin: 'Power, fuses & grounds',
  swiftK12m: 'Engine & ECU', ciaz: 'Body & cabin',
  swift: 'Network & connectors', jimny: 'Engine & ECU', everySignal: 'Network & connectors',
  yarisXp150: 'Engine & ECU', l200: 'Engine & ECU',
  k10b: 'Engine & ECU', n16: 'Complete wiring',
  pivotSuzuki: 'Network & connectors', pivotSuzukiRpm: 'Network & connectors', pivotHonda: 'Network & connectors',
};

function curatedLinks(record, year) {
  const source = record.source;
  if (!source || source[0] === 'manual') return [];
  const curated = sections[record.sourceKey];
  if (!curated) return [{
    id: source[2], system: sourceCategories[record.sourceKey] ?? 'Complete wiring',
    title: source[1], url: source[2], note: source[3], kind: source[0],
  }];
  return curated.filter(([, , , , from, to]) => !from || !year || (+year >= from && +year <= to))
    .map(([system, title, url, note, , , kind = source[0], action]) => ({
      id: url, system, title, url, note, kind,
      action: action ?? (url.startsWith('https://www.youtube.com/') ? 'Watch walkthrough' : undefined),
    }));
}

function circuitSystem(title) {
  if (/trunk|tailgate|fuel (?:door|lid|gauge|level)|low fuel|immobili[sz]|anti.?theft|smart key|door lock|ignition key/i.test(title)) return 'Body & cabin';
  if (/cooling fan|radiator fan/i.test(title)) return 'Cooling & fans';
  if (/cruise|lane (?:assist|departure|keep)|collision avoidance|blind spot/i.test(title)) return 'Driver assistance';
  if (/engine (?:performance|control|management)|[ep]cm (?:pinout|control|power|connector)|fuel (?:delivery|pump|injection|supply|and emissions)|pgm-fi|ignition\b|injector|throttle|emission/i.test(title)) return 'Engine & ECU';
  if (/light|lamps|illumination/i.test(title)) return 'Lighting';
  if (/data|communicat|connector|harness|engine compartment|\bcan\b|network/i.test(title)) return 'Network & connectors';
  if (/brake|transmission|restraint|steering|suspension|interlock|traction|airbag/i.test(title)) return 'Brakes, transmission & safety';
  if (/fuse|power distribut|ground|alternator|charg|start|relay|battery/i.test(title)) return 'Power, fuses & grounds';
  return 'Body & cabin';
}

function lemonEditions(record) {
  const editions = lemon[record.id] ?? {};
  if (record.make !== 'Toyota') return editions;
  if (record.model === 'Corolla' && record.generation.startsWith('E170')) {
    // North American Corolla LE switched to the E210 for MY2020.
    return Object.fromEntries(Object.entries(editions).filter(([year]) => Number(year) < 2020));
  }
  if (record.model !== 'Land Cruiser') return editions;
  if (record.generation.startsWith('J300')) return {};
  return lemon['Toyota|Land Cruiser|80 / 100 / 200 / 300 series'] ?? {};
}

function portalEditions(record) {
  if (record.make === 'Toyota' && record.model === 'Land Cruiser' && !record.generation.startsWith('J300')) return portal.cruiser;
  if (record.make === 'Suzuki' && record.model === 'Liana') return portal.liana;
  return {};
}

export function archivedYears(record) {
  return [...new Set([...Object.keys(lemonEditions(record)), ...Object.keys(portalEditions(record))])]
    .map(Number).filter((year) => year >= record.from && year <= record.to).sort((a, b) => b - a);
}

function archivedLinks(record, year) {
  const editions = lemonEditions(record);
  const edition = Number(year) || archivedYears(record).find((value) => editions[value]);
  const publication = editions[edition];
  if (!publication) return [];
  const links = publication.links.filter(([title]) => {
    if (record.sourceKey === 'civicFe') return circuitSystem(title) !== 'Engine & ECU';
    if (record.sourceKey === 'corollaE170') return !/\b2\.0\s*L\b|\bhybrid\b|M20A/i.test(title);
    return true;
  });
  return links.map(([title, path]) => ({
    id: path, title, url: new URL(path, `https://lemon-manuals.la${publication.source}`).href,
    system: circuitSystem(title), kind: 'related',
    source: 'LEMON',
    note: `${edition} ${publication.title} · regional model. Verify engine and connectors.`,
  }));
}

function portalLinks(record, year) {
  const editions = portalEditions(record);
  const edition = Number(year) || archivedYears(record).find((value) => editions[value]);
  return (editions[edition] ?? []).map(([title, path]) => ({
    id: `portal:${path}`, title, url: `https://portal-diagnostov.com${path}`,
    system: circuitSystem(title), kind: 'related', source: 'Portal-Diagnostov',
    note: record.model === 'Liana' ? 'Aerio sister model, cabin circuits only. Match connector layout.' :
      `${edition} Land Cruiser regional wiring. Match engine and trim.`,
  }));
}

function linksFor(record, year) {
  const supplemental = record.id.startsWith('Hyundai|Elantra|AD') ? korean.elantraAd :
    record.id.startsWith('Kia|Sportage|QL') ? korean.sportageQl : null;
  const extra = supplemental?.links.map(([title, url]) => ({
    id: url, title, url, system: circuitSystem(title), kind: 'related',
    source: supplemental.source, note: supplemental.note,
  })) ?? [];
  const all = [...curatedLinks(record, year), ...cultusLinks(record, year), ...corollaLinks(record, year), ...priorityWiring(record, year), ...priorityVehicleCircuits(record, year),
    ...archivedLinks(record, year), ...portalLinks(record, year), ...extra];
  return [...new Map(all.map((item) => [item.id, item])).values()];
}

const engineWiringGroups = ['Engine wiring diagrams', 'ECU & connectors', 'Fuel & emissions', 'Ignition & sensors', 'Cooling & charging', 'Repair & diagnosis'];

function engineTopic({ title, system }) {
  if (system === 'Cooling & fans' || /charg|alternator|starting/i.test(title)) return 'Cooling & charging';
  if (/fuel|emission|injector|pgm-fi/i.test(title)) return 'Fuel & emissions';
  if (/pinout|connector|terminal|inputs and outputs|pcm|ecm/i.test(title)) return 'ECU & connectors';
  if (/ignition|sensor|airflow|throttle|vvt/i.test(title)) return 'Ignition & sensors';
  return 'Engine wiring diagrams';
}

export function engineSections(record, year, code) {
  const relevant = linksFor(record, year).filter((link) =>
    ['Engine & ECU', 'Cooling & fans', 'Power, fuses & grounds', 'Network & connectors'].includes(link.system) &&
    (link.engine === code || (!link.engine && engineCodeIn(link.title, code))));
  const links = relevant.map((link) => ({ ...link, group: link.group ?? engineTopic(link) }));
  if (record.sourceKey === 'corollaE170' && code === '2ZR-FE') {
    const chapter = corollaGeneral + 'site/s/repair-51-2zr-fe-engine-control.html';
    links.push({ id: chapter, url: chapter, title: '2ZR-FE engine control and diagnosis', group: 'Repair & diagnosis',
      kind: 'related', source: 'Toyota N00076', action: 'Open chapter',
      note: '2016 regional ZRE172 manual. Select the topic and production dates inside.' });
    if (year && year !== 2016) {
      for (const [system, title, url, note, from] of sections.corollaE170.slice(1)) {
        if (relevant.some((link) => link.url === url)) continue;
        links.push({ id: url, url, title, note, group: engineTopic({ title, system }), kind: 'related',
          source: year > from ? 'Earlier edition' : 'Different-year edition' });
      }
    }
  }
  return {
    groups: engineWiringGroups.map((name) => ({ name, links: links.filter((link) => link.group === name) })),
    wiringCount: relevant.filter((link) => !link.referenceOnly).length,
  };
}

export function availabilityFor(record, year) {
  const links = linksFor(record, year);
  if (links.some((link) => link.kind === 'diagram')) return 'diagram';
  return links.length ? 'related' : 'missing';
}

export function yearCoverage(records, year) {
  const links = records.flatMap((record) => linksFor(record, year));
  if (links.some(({ system, referenceOnly }) => system === 'Engine & ECU' && !referenceOnly)) return 'engine';
  if (links.some(({ system }) => system === 'Engine & ECU')) return 'reference';
  return links.length ? 'other' : 'missing';
}

export function diagramSections(record, year) {
  const links = linksFor(record, year);
  return [...links, ...systems.filter((system) => !links.some((link) => link.system === system))
    .map((system) => ({ id: system, system, title: sectionTitle[system] }))];
}

export function recordsForYear(list, year) {
  return list.filter((record) => record.from <= +year && record.to >= +year);
}
