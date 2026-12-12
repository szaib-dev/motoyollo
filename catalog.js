const reference = {
  history: ['Pakistan automotive history', 'https://www.pakwheels.com/blog/history-international-car-brands-pakistan/'],
  pama: ['PAMA production and sales, December 2025', 'https://pama.org.pk/wp-content/uploads/2026/01/Production-Sales-December-2025.pdf'],
  cultus: ['Pak Suzuki Cultus K10B specifications and variants', 'https://suzukipakistan.com/products/automobiles/cultus'],
  assembly: ['National Assembly historic production records', 'https://na.gov.pk/uploads/documents/questions/1359188566_598.pdf#page=40'],
  launches: ['Pakistan launch roundup, 2025', 'https://www.pakwheels.com/blog/cars-wrap-2025-the-complete-list-of-all-launches-unveils-and-facelifts/'],
  brands: ['Pakistan distributor and model history', 'https://www.pakwheels.com/blog/meet-the-in-laws-pakistans-car-brand-family-tree/'],
  byd: ['BYD Pakistan business timeline', 'https://dps.psx.com.pk/download/document/288435.pdf#page=6'],
  suzuki: ['Pak Suzuki vehicle manuals and customer care', 'https://suzukipakistan.com/customer-care/automobiles'],
  imports: ['Pakistan JDM model references', 'https://ustadfix.com/about/'],
  pakSuzukiHistory: ['Pak Suzuki model history', 'https://www.pakwheels.com/blog/suzuki-in-pakistan-1970-to-2016/'],
  every: ['Suzuki Every Pakistan launch and specifications', 'https://www.globalsuzuki.com/globalnews/2024/1014.html'],
  fortuner: ['Pakistan launch of locally assembled Fortuner', 'https://tribune.com.pk/story/518455/indus-motor-starts-assembling-toyota-fortuner'],
  pamaHistory: ['PAMA production and sales archive, 1995–2023', 'https://pama.org.pk/wp-content/uploads/2023/10/Historical-Data-1995-2023.pdf'],
  kei: ['Japanese kei models offered through Pakistan importers', 'https://www.nobelmotorsjapan.com/660cc-japanese-cars-pakistan'],
  logos: ['Manufacturer badge image credits', 'https://github.com/filippofilip95/car-logos-dataset'],
  lemon: ['LEMON automotive wiring archive', 'https://lemon-manuals.la/'],
  portal: ['Portal-Diagnostov circuit archive', 'https://portal-diagnostov.com/en/'],
  landCruiser: ['Land Cruiser Workshop factory publications', 'https://landcruiserworkshop.com/'],
  toyotaManuals: ['Toyota factory wiring publication index', 'https://toyotamanuals.gitlab.io/toyotamanuals/'],
  jdmfsm: ['JDM Factory Service Manuals', 'https://www.jdmfsm.info/Auto/Japan/'],
  fixmycarinfo: ['FixMyCarInfo electrical publications', 'https://fixmycarinfo.com/toyota/fortuner-2-an150-an160/toyota-fortuner-2-an150-an160-2023-wiring-diagrams/'],
  vehiclePhotos: ['Representative model photography · PakWheels', 'https://www.pakwheels.com/new-cars/'],
};

const diagramSources = {
  mehranEfi: ['diagram', 'Mehran Euro II engine wiring walkthrough', 'https://www.youtube.com/watch?v=9qe9PKMjx_Y', 'Pakistan-market F8B EFI walkthrough. Match the ECU and connector.'],
  sf310: ['related', 'Swift SF310 generation electrical diagrams', 'https://www.carmanualsonline.info/suzuki-swift-2000-1-g-sf310-service-workshop-manual/?srch=wiring+diagram', 'SF310 service-manual wiring index. Check engine equipment against the carburettor-era harness.'],
  sf413: ['related', 'SF413 fuse, dash and body wiring diagram', 'https://www.manualslib.com/manual/4249475/Suzuki-Sf413-1991.html?page=104', 'Swift SF413 supplement, model-platform reference for the Margalla. Match steering side, body and harness.'],
  hrvHybrid: ['related', 'HR-V e:HEV fuse layout and protected circuits', 'https://www.manuals.co.uk/honda/hr-v-ehev-2025/manual?p=652', '2025 right-hand-drive hybrid manual. Match the fuse box and ratings to the local trim.'],
  carryF8b: ['diagram', 'F8B Bolan alternator wiring walkthrough', 'https://www.youtube.com/watch?v=b3UFZl8ujDY', 'Local Bolan reference. Match alternator regulator and connector.'],
  swiftK12m: ['related', 'K12M injector, ignition and ECM terminals', 'https://www.scribd.com/document/1029344224/SUZUKI-NEW-SWIFT-D-ZIRE-SSM-WIRING-1-44015825-2026-04-09-18-46', 'Swift/Dzire regional service extract. Compare ECM and pin numbering against the local K12M. Preview access can vary.'],
  ciaz: ['related', 'Ciaz keyless start circuit wiring', 'https://www.scribd.com/document/717704413/Ciaz-2014Keyless-Start-System-01-01-04c02f64-0791-4ecb-b16a-e99092d58d72', '2014-generation Ciaz reference for trims with keyless start. Preview access can vary.'],
  brv: ['related', 'BR-V DG1 fuse locations and protected circuits', 'https://www.honda.com.my/asset/pdf/BR-V%202020-Current.pdf#page=316', 'Honda Malaysia 2020-generation manual. Match fuse ratings and trim against the local car.'],
  raviF8b: ['diagram', 'Ravi F8B distributor wiring walkthrough', 'https://www.youtube.com/watch?v=Jip7VbErdu4', 'Pakistan workshop video for Ravi/Bolan with the matching distributor.'],
  mehran: ['diagram', 'SB308 carburettor electrical wiring scan', 'https://www.eserviceinfo.com/downloadsm/41234/Suzuki%20Alto_800CC.html', 'Archived scan listed for Pakistan-market 800 cc carburettor models through 2009. Match the harness before using it for a later car.'],
  jimny: ['related', 'JB74 connector and ECU pinouts', 'https://teamghettoracing.com/vehicles/cars/2019-jimny-jb74w/servicing/wiring/', 'Australian K15B reference. Match connector IDs and regional equipment before use.'],
  baleno: ['related', 'Esteem / Baleno electrical schematics', 'https://suzukibaleno.narod.ru/diagrams.html', 'Includes 1999 Baleno 1.6 wagon source. Check body, engine and wiring configuration.'],
  swift: ['related', 'Swift RS engine-compartment connector layouts', 'https://www.manualslib.com/manual/1067391/Suzuki-Swift-Sport-2004.html?page=1181', 'Includes M13A and M15A harness references. Verify the connector layout on local cars.'],
  alto: ['related', 'HA36 R06A engine control and ECM connector wiring', 'https://mysuzukialto.ru/manual/upravlenie-dvigatelem/', 'Japanese service information in Russian. Check the vehicle connector numbers and transmission.'],
  everySignal: ['related', 'DA17V R06A signal wire reference', 'https://pivotjp.com/public_html/download/pdf/wiring/3DR-L-signal.pdf?date=20251121#page=14', 'Japanese aftermarket reference to selected signals. It covers part of the electrical system.'],
  corollaE120: ['diagram', 'Corolla E120 wiring diagrams with Pakistan 2NZ-FE references', 'https://ustadfix.com/toyota/corolla-e120/wiring-diagrams/', 'Includes the local 1.3 EFI circuit. Verify engine and production date before selecting another circuit.'],
  corollaE170: ['related', 'Corolla E170 factory CVT and engine controls', 'https://jdmfsm.info/Auto/Japan/Toyota/Corolla/E170%20Corolla%20Auris%20%282012-2019%29/2012-2017%20Corolla%20Auris%20NDE180%20NRE180%20ZRE181%20ZRE182%20ADE186%20NRE185%20Wiring%20Diagram%20Europe%20%28EM3026E%29/ewd/contents/overall/pdf/12.pdf', 'European edition includes selected 1ZR-FE and 2ZR-FE diagrams. Check model code and avoid using this edition for a 2NZ-FE.'],
  yarisXp150: ['related', 'Yaris NSP150 1NR-FE sensor and ECM circuit', 'https://www.jdmfsm.info/Auto/Japan/Toyota/Yaris/XP130%20Yaris%20Vitz%20%282011-2020%29/2018%20Yaris%20NCP150%20NCP151%20NSP150%20NSP151%20Service%20Manual%20General%20%28N00067%29/N00067/manual/repair/contents/RM100000001AEJ8.html', '2018 Toyota NSP150 regional reference, with separate RHD wiring. Use only for a matching 1NR-FE ECM and connector layout.'],
  fortuner: ['related', 'Fortuner / Hilux SW4 factory EWD', 'https://toyotamanuals.gitlab.io/rm21k6e/rm21k6e/MANUAL.HTM/rm21k6e/ewd/index.html', '2012 production. Match model code, engine, steering side and production date.'],
  hilux: ['related', 'Toyota Hilux factory EWD archive', 'https://jdmfsm.info/Auto/Japan/Toyota/Hilux/', 'Multiple engine and market versions. Select the appropriate publication.'],
  revo: ['related', 'Hilux 1GD-FTV / 2GD-FTV electrical wiring PDF', 'https://www.5021.tips/ujanja/DOWNS/toyo%201G%2C%202GD-FTV.pdf', 'Factory diagram excerpt for 1GD / 2GD. Match the chassis and connector layout.'],
  toyota: ['manual', 'Toyota factory manual archive', 'https://jdmfsm.info/Auto/Japan/Toyota/', 'Select the chassis and electrical wiring publication. A matching edition is unconfirmed.'],
  honda: ['manual', 'Honda factory manual archive', 'https://jdmfsm.info/Auto/Japan/Honda/', 'Browse by chassis. A matching edition is unconfirmed.'],
  civic: ['related', 'Honda Civic manual archive', 'https://charm.li/Honda/2010/', 'North American donor reference. Select a matching engine and verify connector assignments.'],
  civicFc: ['related', 'Civic FC / FK electrical manual', 'https://jdmfsm.info/Auto/Japan/Honda/Civic/2016-2018%20Civic%20FC%20FK%20Service%20Manual%20USDM/index.html', 'North American version with variant-specific differences.'],
  civicFe: ['related', 'Civic FE / FL electrical manual', 'https://jdmfsm.info/Auto/Japan/Honda/Civic/2022-2024%20Civic%20FE%20FL%20Service%20Manual%20USDM/', 'North American edition with separate engine and trim coverage.'],
  cityGm6: ['related', 'Pakistan City Aspire stereo connector diagram', 'https://www.pakwheels.com/forums/t/2021-honda-city-gm6-dedicated-discussion-owner-fan-club-thread/1445346/11579', 'Community image for the Tracking World head unit on a local 2022 Aspire.'],
  nissan: ['manual', 'Nissan and Datsun electrical chapters', 'https://www.nicoclub.com/nissan-service-manuals', 'Includes electrical sections for selected chassis. A matching edition is unconfirmed.'],
  l200: ['related', 'L200 4N14 factory engine control diagram', 'https://mmc-manuals.ru/manuals/l200_v/online/Service_Manual_v2/2020/M1/html/M190100081520400ENG.html', 'European 4N14 example. Other L200 diesels require their own diagram.'],
  mitsubishi: ['manual', 'Mitsubishi factory manual archive', 'https://mmc-manuals.ru/', 'Find the correct workshop manual and open chapter 90, Circuit Diagrams.'],
  asx: ['related', 'ASX RHD headlamp circuit', 'https://mmc-manuals.ru/manuals/asx/online/Service_Manual_v2/2020/M1/html/M19010015A005100ENG.html', 'European model-year 2020 example. Confirm your production year and trim.'],
  defender: ['related', 'Defender electrical PDF library', 'https://pace4x4.com/pages/technical', 'Circuit PDFs for several engines and generations. Verify equipment and steering side.'],
  chery: ['manual', 'Chery circuit document archive', 'https://share.qclt.com/%E6%B1%BD%E8%BD%A6%E8%AE%BA%E5%9D%9B%E5%85%8D%E8%B4%B9%E8%B5%84%E6%96%99%E7%AC%AC%E5%9B%9B%E6%9C%9F/%E5%A5%87%E7%91%9E%E6%B1%BD%E8%BD%A6%E7%BB%B4%E4%BF%AE%E8%B5%84%E6%96%99/', 'China-market older Chery models. Verify the title sheet before using.'],
  bydRhd: ['manual', 'BYD RHD wiring index on 17VIN', 'https://en.17vin.com/automotive_repair_manual_wiring_diagrams/BYD.html', 'Lists ATTO 3 RHD and SEAL RHD electrical files. Full PDF access is unverified.'],
  santro: ['related', 'Hyundai Atos 2003 G4HC workshop manual and wiring', 'https://vnx.su/content/avto/hyundai/atos.html', 'Related Atos MX publication for G4HC. Match ECU and connectors to your Santro.'],
  matiz: ['related', 'Daewoo Matiz M100 electrical wiring chapter', 'https://s3cf792cad773e861.jimcontent.com/download/version/1508395484/module/12666607922/name/Daewoo%20Matiz%20Service%20Manual.pdf#page=909', 'Related M100 manual. Match engine and equipment before using it on a Chevrolet-badged model.'],
  cuore: ['related', 'Daihatsu L500 workshop and electrical manual', 'https://www.manualslib.de/manual/954495/Daihatsu-Cuore-L500-1997.html', 'European publication includes an ED-10 right-hand-drive engine harness. Match the local harness before use.'],
  picantoTa: ['related', 'Picanto TA service manual and wiring library', 'https://www.allcarmanuals.com/factory-service-manual-396-Kia-Picanto-TA.html', 'Same TA platform. Select the G3LA 1.0 and the appropriate steering side.'],
  pride: ['related', 'Kia Pride DA electrical material', 'https://carmanualshub.com/kia-workshop-repair-manuals-pdf/', 'Open the Kia Pride 91 wiring PDF in the catalog. Compare the local B3 wiring.'],
  cityGm2: ['related', '2009 Honda City electrical diagrams', 'https://manualesdetodo.net/en/diagrama-electrico-honda-city-2009/', 'GM2 power windows and body circuits. Compare the trim and electrical connectors.'],
  fortunerAn150: ['related', 'AN150 / AN160 Fortuner factory electrical diagrams', 'https://jdmfsm.info/Auto/Japan/Toyota/Fortuner/AN150%20Fortuner%20%282015-%29/', 'Toyota EM3275E regional publication. Choose the correct engine and production date.'],
  hiaceH200: ['related', 'Hiace H200 Toyota factory EWD', 'https://jdmfsm.info/Auto/Japan/Toyota/Hiace/H200%20Hiace%20%282004-%29/2005-2017%20Hiace%20KDH200%20KDH201%20KDH202%20KDH203%20KDH212%20KDH213%20Wiring%20Diagram%20Europe%20%28EM26T4E%29/site/index.html', 'Select the KDH/TRH model, engine, production date and electrical system.'],
  pivotSuzuki: ['related', 'R06A road speed and brake signal pin reference', 'https://pivotjp.com/download/pdf/wiring/3DA-B-signal.pdf?date=20180628#page=3', 'PIVOT Japanese reference for MK32S Spacia, MR31S Hustler and other R06A variants. Match the chassis row.'],
  pivotSuzukiRpm: ['related', 'R06A tachometer signal connector reference', 'https://pivotjp.com/download/pdf/wiring/rpm-signal_DST.pdf#page=10', 'PIVOT Japanese list includes MK42S Spacia and MR31S Hustler.'],
  pivotHonda: ['related', 'S07A speed signal and ECU connector reference', 'https://pivotjp.com/download/pdf/wiring/THA-signal.pdf#page=11', 'PIVOT Japanese reference for JF1/JF2 N-Box and JG1/JG2 N-One. Check the chassis and engine before using.'],
  k10b: ['related', 'K10B ECU connector pinout', 'https://valvulita.com/manuales/suzuki/ecu-pinout-suzuki-alto-maruti-celerio-k10#manual-pdf', 'C41, C42 and G58 connector references. Confirm the ECU number and connector layout on the local car.'],
  n16: ['related', 'N16 Almera electrical and engine manual index', 'https://sylphy.ru/2008/01/13/almera_manual.html', 'Same N16 platform as the Sunny. Select QG engine and RHD sections where applicable.'],
  cityGd: ['related', '2006 City electrical manual', 'https://manualesdetodo.net/en/diagrama-electrico-honda-city-2006/', 'Public GD-era electrical source. Check engine, trim and connector layouts.'],
  jalion: ['manual', 'Jolion diagram catalog at DiagnostData', 'https://portal-diagnostov.com/en/dd/haval/jolion/i-2021-2026/', 'Catalog entry for paid wiring coverage. No full free source has been checked.'],
  h6Phev: ['manual', 'H6 DHT-PHEV diagram catalog at DiagnostData', 'https://portal-diagnostov.com/en/dd/haval/h6-dht-phev/i-2021-2026/', 'Catalog entry for paid wiring coverage. No full free source has been checked.'],
  cruiser80: ['related', 'Land Cruiser J80 Toyota wiring library', 'https://landcruiserworkshop.com/', 'Factory papers distinguish FJ80, FZJ80, HZJ80 and HDJ80.'],
  cruiser200: ['related', 'J200 Toyota EWD EM0813E', 'https://toyotamanuals.gitlab.io/rm2661e/rm2661e/MANUAL.HTM/rm2661e/ewd/index.html', 'Applicable to selected J200 variants and production dates.'],
  cruiser300: ['related', 'J300 Toyota service manual N00403', 'https://toyotamanuals.gitlab.io/n00403/', 'April 2021 to November 2022. Select the country, engine and production date.'],
  aquaNhp10: ['related', 'NHP10 Prius c / Aqua electrical manual', 'https://toyotamanuals.gitlab.io/rm2173e/rm2173e/MANUAL.HTM/rm2173e/ewd/index.html', 'Prius c regional edition for the NHP10 platform. Match Japanese Aqua equipment and connector numbers.'],
  passoKgc10: ['related', 'Passo first-generation wiring publications', 'https://carmanualsclub.com/toyota-passo-owners-workshop-service-repair-manuals-pdf/', 'Includes KGC10/KGC15 and QNC10 electrical material. Match model code and production date.'],
  prado: ['related', 'Prado factory EWD EWD269F', 'https://files.landcruiserworkshop.com/manuals/EWD269F.pdf', 'J90/J95 printed wiring reference. Confirm engine and drive side.'],
  china: ['manual', 'Chinese repair and circuit catalog', 'https://www.qixiu88.com/', 'Public index. The sampled full circuit section requires a membership.'],
  suzuki: ['manual', ...reference.suzuki, 'OEM customer care and vehicle manuals. Wiring diagram availability is unconfirmed.'],
  alsvin: ['related', 'Alsvin B511 fuse and relay layout by year', 'https://www.opinautos.com/changan/alsvin/info/fusibles', 'Select the year and compare the regional fuse and relay assignments with the car.'],
  volvo: ['related', 'Volvo MY24 SPA wiring publication', 'https://static.nhtsa.gov/odi/tsbs/2023/MC-10236766-9999.pdf', 'Factory technical bulletin for North America. Confirm applicability to your car.'],
};

// Rows represent searchable generations and powertrains. Approximate
// Each Pakistan-market window follows the years indexed for that vehicle.
const inventory = `
Suzuki|Mehran|SB308 · carburettor|1990–2012|F8B|Hatchback|mehran|pakSuzukiHistory
Suzuki|Mehran|Euro II · EFI|2012–2019|F8B EFI|Hatchback|mehranEfi|pakSuzukiHistory
Suzuki|Khyber|SF310|1990–2000|G10|Hatchback|sf310|pakSuzukiHistory
Suzuki|Margalla|SF413|1992–1998|G13|Sedan|sf413|pakSuzukiHistory
Suzuki|Baleno|SY413 / SY416|1998–2006|G13BB, G16B|Sedan|baleno|pakSuzukiHistory
Suzuki|Cultus|Early carburettor|2000–2007|G10|Hatchback||assembly
Suzuki|Cultus|Euro II / EFI|2007–2017|G10B|Hatchback|cultusEfi|assembly
Suzuki|Cultus|Celerio · second generation locally|2017–2026|K10B|Hatchback|cultusK10b|cultus
Suzuki|Alto|Local 1000 cc|2000–2012|F10A|Hatchback||assembly
Suzuki|Alto|HA36 · local 660 cc|2019–2025|R06A|Hatchback|alto|pama
Suzuki|Wagon R|Local 1000 cc|2014–2025|K10B|Hatchback|k10b|pama
Suzuki|Swift|Local first generation|2010–2021|M13A|Hatchback|swift|assembly
Suzuki|Swift|Local next generation|2022–2025|K12M|Hatchback|swiftK12m|pama
Suzuki|Liana|RH413 / RH416|2005–2014|M13A, M16A|Sedan||history
Suzuki|Bolan|Carry van|1990–2024|F8B|Van|carryF8b|assembly
Suzuki|Ravi|Carry pickup|1990–2025|F8B|Pickup|raviF8b|pama
Suzuki|Every|DA17V · local|2024–2025|R06A|Van|everySignal|every
Suzuki|Ciaz|CBU sedan|2017–2020|K14B|Sedan|ciaz|history
Suzuki|Vitara|LY · CBU|2016–2020|M16A|SUV||history
Suzuki|APV|CBU people carrier|2005–2025|G16A|Van||history
Suzuki|Potohar|SJ410|1990–2006|F10A|SUV||history
Suzuki|Jimny|JB43|2006–2018|M13A|SUV||history
Suzuki|Jimny|JB74|2019–2025|K15B|SUV|jimny|history
Toyota|Corolla|E90 / E100|1990–2002|2E, 4A-FE, 2C|Sedan|toyota|history
Toyota|Corolla|E120 · ninth generation|2002–2008|2NZ-FE, 3ZZ-FE, 1ZZ-FE, 2C|Sedan|corollaE120|assembly
Toyota|Corolla|E140 · tenth generation|2008–2014|2NZ-FE, 1ZR-FE, 2ZR-FE, 1ZZ-FE, 2C|Sedan|toyota|assembly
Toyota|Corolla|E170 · eleventh generation|2014–2025|2NZ-FE, 1ZR-FE, 2ZR-FE|Sedan|corollaE170|pama
Toyota|Yaris|XP150 · sedan|2020–2025|1NR-FE, 2NR-FE|Sedan|yarisXp150|pama
Toyota|Corolla Cross|XG10 · hybrid and petrol|2021–2025|2ZR-FXE, 2ZR-FE|SUV|toyota|pama
Toyota|Fortuner|AN50 / AN60|2013–2016|2TR-FE|SUV|fortuner|fortuner
Toyota|Fortuner|AN150 / AN160|2017–2025|2TR-FE, 1GD-FTV|SUV|fortunerAn150|pama
Toyota|Hilux|Vigo · AN10 / AN20 / AN30|2005–2016|2KD-FTV, 1KD-FTV|Pickup|hilux|assembly
Toyota|Hilux Revo|AN120 / AN130|2016–2025|1GD-FTV, 2GD-FTV|Pickup|revo|pama
Toyota|Hiace|H100|1990–2005|3L, 5L|Van|toyota|history
Toyota|Hiace|H200|2005–2019|2KD-FTV, 1KD-FTV|Van|hiaceH200|history
Toyota|Hiace|H300|2019–2025|1GD-FTV|Van|toyota|history
Toyota|Land Cruiser|J80 · 80 series|1990–1997|1FZ-FE, 1HZ, 1HD-T, 1HD-FT|SUV|cruiser80|landCruiser
Toyota|Land Cruiser|J100 / J105 · 100 series|1998–2007|1FZ-FE, 2UZ-FE, 1HZ, 1HD-FTE|SUV|cruiser100|landCruiser
Toyota|Land Cruiser|J200 · 200 series|2008–2021|1GR-FE, 2UZ-FE, 1UR-FE, 3UR-FE, 1VD-FTV|SUV|cruiser200|history
Toyota|Land Cruiser|J300 · 300 series|2021–2025|V35A-FTS, F33A-FTV|SUV|cruiser300|history
Toyota|Land Cruiser Prado|J90 / J95|1996–2002|1KZ-TE, 1KD-FTV, 3RZ-FE, 5VZ-FE|SUV|prado|landCruiser
Toyota|Land Cruiser Prado|J120 / J125|2002–2009|1KZ-TE, 1KD-FTV, 2TR-FE, 1GR-FE|SUV|prado120|history
Toyota|Land Cruiser Prado|J150 / J155|2009–2024|1KD-FTV, 1GD-FTV, 2TR-FE, 1GR-FE|SUV|prado150|history
Toyota|Land Cruiser Prado|J250|2024–2025|1GD-FTV, 2TR-FE, T24A-FTS|SUV|prado250|history
Toyota|Vitz|Japanese import|1999–2020|1SZ-FE, 1KR-FE, 2NZ-FE, 1NR-FE|Hatchback|toyota|imports
Toyota|Passo|KGC10 / QNC10 · first generation|2004–2010|1KR-FE, K3-VE|Hatchback|passoKgc10|imports
Toyota|Passo|KGC30 / NGC30 · second generation|2010–2016|1KR-FE, 1NR-FE|Hatchback|toyota|imports
Toyota|Passo|M700 · third generation|2016–2023|1KR-FE|Hatchback|toyota|imports
Toyota|Aqua|NHP10 · first generation|2011–2021|1NZ-FXE|Hybrid|aquaNhp10|imports
Toyota|Aqua|MXPK · second generation|2021–2025|M15A-FXE|Hybrid|toyota|imports
Toyota|Prius|NHW / ZVW families|1997–2025|1NZ-FXE, 2ZR-FXE, M20A-FXS|Hybrid|toyota|imports
Toyota|Premio / Allion|Japanese import|2001–2021|1NZ-FE, 1ZZ-FE, 1AZ-FSE, 2ZR-FE, 3ZR-FAE|Sedan|toyota|imports
Honda|Civic|EG / EK|1994–2001|D15B, D16Y|Sedan|honda|history
Honda|Civic|ES · seventh generation|2001–2006|D15Y, D16W|Sedan|honda|assembly
Honda|Civic|FD · Reborn|2006–2012|R18A|Sedan|civic|assembly
Honda|Civic|FB · ninth generation|2012–2016|R18Z|Sedan|honda|history
Honda|Civic|FC · tenth generation|2016–2021|R18Z, L15B Turbo|Sedan|civicFc|history
Honda|Civic|FE · eleventh generation|2022–2025|L15 Turbo|Sedan|civicFe|pama
Honda|City|SX8|1997–2003|D13B, D15B|Sedan|honda|history
Honda|City|GD · i-DSI / VTEC|2003–2008|L12A, L13A, L15A|Sedan|cityGd|assembly
Honda|City|GM2 · i-VTEC|2009–2021|L13Z, L15A|Sedan|cityGm2|assembly
Honda|City|GM6 · local Aspire / City|2021–2025|L12B, L15Z|Sedan|cityGm6|pama
Honda|City Aspire S|GM6 facelift|2025|1.5 i-VTEC|Sedan||launches
Honda|BR-V|DG1|2017–2025|L15Z|SUV|brv|pama
Honda|HR-V|RU · CBU|2016–2021|R18Z|SUV|honda|history
Honda|HR-V|RV · local petrol|2022–2025|L15|SUV||pama
Honda|HR-V e:HEV|RV · hybrid|2025|1.5 e:HEV|Hybrid|hrvHybrid|launches
Honda|Accord|CB / CD / CG / CL / CU / CR / CV|1990–2025|F20, F22, K24, J30, L15 Turbo|Sedan|honda|history
Honda|Vezel|RU · Japanese import|2013–2021|L15B, LEB|Hybrid|honda|imports
Honda|Fit|GD / GE / GK / GR · Japanese import|2001–2025|L13A, L15A, L15B, LEB|Hatchback|honda|imports
Honda|N-One|JG1 / JG2 · Japanese import|2012–2020|S07A|Hatchback|pivotHonda|imports
Honda|N-One|JG3 / JG4 · Japanese import|2020–2025|S07B|Hatchback|honda|imports
Daihatsu|Cuore|L500 · local|2000–2012|ED-10 847 cc|Hatchback|cuore|assembly
Daihatsu|Mira|L275 / LA300 / LA350 · Japanese import|2006–2025|KF-VE|Hatchback||imports
Daihatsu|Move|L175 / LA100 / LA150 · Japanese import|2006–2025|KF-VE, KF-DET|Hatchback||imports
Nissan|Sunny|B13 / B14|1990–1999|GA13, GA15|Sedan|nissan|history
Nissan|Sunny|N16|2000–2012|QG13, QG15, QG16|Sedan|n16|assembly
Nissan|Dayz|B21W / B4xW · Japanese import|2013–2025|3B20, BR06|Hatchback|nissan|imports
Nissan|Note|E11 / E12 / E13 · Japanese import|2005–2025|HR15DE, HR12DE, HR12DDR|Hatchback|nissan|imports
Mitsubishi|Lancer|CB / CK / CS|1990–2012|4G13, 4G15, 4G18, 4G92|Sedan|mitsubishi|history
Mitsubishi|Pajero|Gen 2 / 3 / 4|1991–2021|4D56, 4M40, 4M41, 6G72, 6G74, 6G75|SUV|mitsubishi|history
Mitsubishi|L200|Double cab diesel|2006–2025|4D56, 4N15, 4N14|Pickup|l200|history
Mitsubishi|ASX|GA · imported|2010–2025|4B10, 4B11, 4J10|SUV|asx|imports
Hyundai|Santro|MX · Dewan assembly|2000–2014|G4HC, G4HE|Hatchback|santro|assembly
Hyundai|Shehzore|Porter · Dewan|2000–2013|D4BB|Pickup||assembly
Hyundai|Porter H-100|Local light pickup|2019–2025|D4CB|Pickup||pama
Hyundai|Tucson|TL · petrol|2020–2025|G4NA|SUV||pama
Hyundai|Tucson|NX4 · hybrid|2025|1.6 T-GDi Hybrid|Hybrid||launches
Hyundai|Elantra|AD · petrol|2021–2025|G4FG, G4NA|Sedan||pama
Hyundai|Elantra|CN7 · hybrid|2024–2025|1.6 GDi Hybrid|Hybrid||pama
Hyundai|Sonata|DN8 · petrol|2021–2025|2.0 MPi, 2.5 MPi|Sedan||pama
Hyundai|Sonata N Line|DN8 facelift|2025|2.5 T-GDi|Sedan||launches
Hyundai|Santa Fe|TM · hybrid|2023–2025|1.6 T-GDi Hybrid|Hybrid||pama
Hyundai|Ioniq 5|E-GMP crossover|2024–2025|Electric drive|EV||brands
Hyundai|Ioniq 6|E-GMP sedan|2024–2025|Electric drive|EV||brands
Kia|Pride|DA|1995–2000|B3|Hatchback|pride|history
Kia|Classic|Local sedan|2000–2005|1.3 petrol|Sedan||history
Kia|Spectra|FB|2000–2005|1.5 DOHC|Sedan||history
Kia|Sportage|First generation · Dewan|2000–2005|2.0 petrol, 2.0 diesel|SUV||history
Kia|Sportage|QL · Lucky Motor|2019–2025|G4NA|SUV||history
Kia|Sportage L|NQ5 · petrol and hybrid|2025|2.0 MPi, 1.6 T-GDi Hybrid|SUV||launches
Kia|Picanto|TA · local|2019–2025|G3LA|Hatchback|picantoTa|history
Kia|Stonic|YB CUV|2021–2025|G4LC|SUV||brands
Kia|Sorento|UM / MQ4|2021–2025|2.4 MPi, 3.5 V6, 1.6 T-GDi Hybrid|SUV||launches
Kia|Carnival|YP / KA4|2019–2025|3.3 V6, 3.5 V6|Van||brands
Kia|EV5|Imported electric SUV|2024–2025|Electric drive|EV||brands
Kia|EV9|Imported electric SUV|2025|Electric drive|EV||launches
Daewoo|Racer|Local-market sedan|1993–1997|G15SF, 1.5 petrol|Sedan||history
Chevrolet|Joy / Exclusive / Spark|M100 / M200|2003–2011|F8CV, B10S1|Hatchback|matiz|assembly
Chevrolet|Optra|J200|2003–2011|F16D3, T18SED|Sedan||history
Fiat|Uno|Raja Motors diesel|1997–2004|1.7 diesel|Hatchback||history
Revo|Adam Revo|Local hatchback|2005–2006|0.8 petrol, 1.05 petrol|Hatchback||history
FAW|V2|Local hatchback|2014–2021|CA4GA1|Hatchback||history
FAW|X-PV / Carrier|Local van and pickup|2013–2021|1.0 petrol|Van||history
United|Bravo|Local hatchback|2018–2025|0.8 petrol|Hatchback||history
United|Alpha|Local hatchback|2021–2025|1.0 petrol|Hatchback||history
Prince|Pearl|Local hatchback|2020–2025|0.8 petrol|Hatchback||history
DFSK|Glory 580|580 / 580 Pro|2018–2025|SFG15T, 1.8 petrol|SUV|china|brands
DFSK|K07|Van|2018–2025|1.0 petrol|Van|china|brands
Changan|Alsvin|B511 sedan|2021–2025|JL473Q4, JL473QF|Sedan|alsvin|brands
Changan|Karvaan|MPV|2018–2025|1.0 petrol, 1.2 petrol|Van|china|pama
Changan|M9|Pickup|2018–2025|1.0 petrol|Pickup|china|brands
Changan|Oshan X7|X7 · local|2022–2025|1.5 TGDI|SUV|china|brands
Deepal|L07|Electric sedan|2024–2025|Electric drive|EV|china|brands
Deepal|S07|Electric SUV|2024–2025|Electric drive|EV|china|brands
Deepal|S05|Local crossover|2025|Electric drive, range extender|EV|china|launches
MG|HS|Petrol / PHEV|2020–2025|1.5 Turbo, 1.5 PHEV, 2.0 Turbo|SUV|china|brands
MG|ZS|ZS petrol crossover|2021–2025|1.5 petrol|SUV|china|brands
MG|ZS EV|Electric crossover|2021–2025|Electric drive|EV|china|brands
MG|MG4|Imported electric hatchback|2023–2025|Electric drive|EV|china|brands
MG|Marvel R|Imported electric SUV|2023–2025|Electric drive|EV|china|brands
MG|Cyberster|Electric roadster|2025|Electric drive|EV|china|launches
Proton|Saga|BT · local|2021–2025|1.3 VVT|Sedan||brands
Proton|X70|SUV|2020–2025|1.5 TGDI|SUV||brands
Haval|Jolion|Petrol and HEV|2021–2025|1.5 Turbo, 1.5 HEV|SUV|jalion|brands
Haval|H6|Third generation|2021–2025|1.5 Turbo, 2.0 Turbo, 1.5 HEV, 1.5 PHEV|SUV|china|pama
GWM|Tank 500|Hybrid SUV|2024–2025|2.0 Turbo Hybrid|Hybrid|china|brands
Chery|QQ|Early import|2005–2010|SQR372, 0.8 petrol|Hatchback|chery|history
Chery|Tiggo 4 Pro|Local SUV|2022–2025|1.5 Turbo|SUV|china|brands
Chery|Tiggo 8 Pro|Local SUV|2022–2025|1.6 TGDI|SUV|china|brands
Peugeot|2008|P24 · local|2022–2025|1.2 PureTech Turbo|SUV||brands
Land Rover|Defender|Td5 / Puma / L663|1998–2025|Td5, 2.4 TDCi, 2.2 TDCi, D4, P4, P6|SUV|defender|history
Volvo|XC90 / XC60|SPA · imported|2016–2025|2.0 Drive-E, B5, B6, T8|SUV|volvo|imports
BAIC|BJ40 Plus|Local SUV|2021–2025|2.0 Turbo|SUV|china|brands
BAIC|D20|Hatchback|2021–2023|1.3 petrol, 1.5 petrol|Hatchback|china|brands
BAIC|X25|Crossover|2021–2023|1.5 petrol|SUV|china|brands
JAC|X200|Light pickup|2018–2025|2.8 diesel|Pickup|china|brands
JAC|T9 Hunter|Double cab pickup|2025|2.0 turbo diesel|Pickup|china|launches
Isuzu|D-Max|Local double cab|2018–2025|4JK1, 4JJ1, 4JJ3|Pickup||history
BYD|Atto 3|Yuan Plus|2024–2025|Electric drive|EV|bydRhd|byd
BYD|Seal|Electric sedan|2024–2025|Electric drive|EV|bydRhd|byd
BYD|Shark 6|Plug-in hybrid pickup|2025|1.5 Turbo DM-O|Pickup|china|byd
Jetour|Dashing|Crossover|2025|1.5 Turbo|SUV|china|launches
Jetour|X70 Plus|Seven-seat crossover|2025|1.5 Turbo|SUV|china|launches
Jaecoo|J6|iCar 03 platform|2025|Electric drive|EV|china|launches
Jaecoo|J7 SHS|Plug-in hybrid|2025|1.5 TGDI PHEV|Hybrid|china|launches
Omoda|E5|Electric crossover|2025|Electric drive|EV|china|launches
Dongfeng|Box / Nammi 01|Dongfeng-branded launch|2025|Electric drive|EV|china|launches
Seres|Seres 3|Electric crossover|2024–2025|Electric drive|EV|china|brands
Honri|Ve|Electric hatchback|2024–2025|Electric drive|EV|china|brands
Inverex|Xio|Electric hatchback|2025|Electric drive|EV|china|launches
Riddara|RD6|Electric pickup|2025|Electric drive|Pickup|china|launches
Foton|Tunland G7|Double cab pickup|2025|2.0 turbo diesel|Pickup|china|launches
Suzuki|Alto|HA36 · Pakistan facelift|2025|R06A|Hatchback|alto|launches
Suzuki|Hustler|MR31S / MR41S · Japanese import|2014–2019|R06A, R06A-T|Hatchback|pivotSuzuki|kei
Suzuki|Hustler|MR52S / MR92S · Japanese import|2020–2025|R06A Turbo, R06D|Hatchback||kei
Suzuki|Spacia|MK32S / MK42S · Japanese import|2013–2017|R06A|Van|pivotSuzukiRpm|kei
Suzuki|Spacia|MK53S · Japanese import|2017–2023|R06A, R06A-T|Van||kei
Suzuki|Spacia|MK54S / MK94S · Japanese import|2023–2025|R06A Turbo, R06D|Van||kei
Daihatsu|Tanto|LA600S / LA650S · Japanese import|2013–2025|KF-VE, KF-DET|Hatchback||kei
Daihatsu|Cast|LA250S / LA260S · Japanese import|2015–2023|KF-VE, KF-DET|Hatchback||kei
Honda|N-Box|JF1 / JF2 · Japanese import|2011–2017|S07A|Van|pivotHonda|kei
Honda|N-Box|JF3 / JF4 · Japanese import|2017–2023|S07B|Van||kei
Honda|N-Box|JF5 / JF6 · Japanese import|2023–2025|S07B|Van||kei
Mitsubishi|Delica Mini|B34A / B38A · Japanese import|2023–2025|BR06|Van||kei
GuGo|Box|Nammi 01 platform|2025|Electric drive|EV|china|launches
Forthing|Friday|Range-extender SUV|2025|1.5 range extender|SUV|china|launches
JMEV|Elight|Electric sedan|2025|Electric drive|EV|china|launches
Zeekr|009|Electric MPV|2025|Electric drive|EV||launches
Zeekr|X|Electric crossover|2025|Electric drive|EV||launches
Zeekr|7X|Electric SUV|2025|Electric drive|EV||launches
JAC|T9 Frison 2X|4×2 double cab pickup|2025|2.0 turbo diesel|Pickup|china|launches
Hyundai|Elantra|AD 2.0 Limited Edition|2025|2.0 MPi|Sedan||launches
Deepal|E07|Electric crossover pickup|2025|Electric drive|EV|china|launches
GAC|Aion UT|Imported electric hatchback|2025|Electric drive|EV|china|launches
GAC|Aion V|Imported electric SUV|2025|Electric drive|EV|china|launches
Dongfeng|007|eπ 007 electric sedan|2025|Electric drive|EV|china|launches
Avatr|11|Electric SUV|2025|Electric drive|EV||launches
Haval|H6 PHEV|Local plug-in hybrid|2025|1.5 Turbo PHEV|Hybrid|h6Phev|launches
Isuzu|D-Max|Third generation launch|2025|4JJ3|Pickup||launches
MG|HS Trophy|2025 facelift|2025|1.5 Turbo|SUV|china|launches
`;

export const records = inventory.trim().split('\n').map((line) => {
  const [make, model, generation, years, engines, body, source, evidence] = line.split('|');
  const [from, to = from] = years.split('–').map(Number);
  return {
    id: [make, model, generation].join('|'), make, model, generation, from, to, engines: engines.split(', '),
    body, sourceKey: source, source: diagramSources[source] ?? null, evidence: reference[evidence],
  };
});

export const research = Object.values(reference);
export const latestYear = Math.max(...records.map(({ to }) => to));
export const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
export const titleFor = ({ make, model }) => `${make} ${model}`;
export const yearsFor = ({ from, to }) => from === to ? String(from) : `${from}–${to}`;
