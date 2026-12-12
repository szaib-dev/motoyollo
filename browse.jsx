import React, { useState } from 'react';
import { FiArchive, FiBatteryCharging, FiBookmark, FiCalendar, FiCheckCircle, FiChevronDown, FiChevronLeft, FiChevronRight, FiCpu, FiExternalLink, FiFileText, FiGrid, FiLayers, FiSearch, FiTruck } from 'react-icons/fi';
import logos from './brand-logos.json';
import photos from './model-photos.json';
import { normalize, records, titleFor, yearsFor } from './catalog.js';
import { archivedYears, availabilityFor, diagramSections, engineSections, recordsForYear, yearCoverage } from './wiring.js';
import { engineOptions } from './engine-options.js';
import { Picker, pickerOptions } from './picker.jsx';

const popular = ['Honda', 'Toyota', 'Suzuki', 'Hyundai', 'Kia', 'Daihatsu', 'Nissan', 'Mitsubishi', 'Changan', 'Haval', 'MG', 'BYD'];
const makes = [...new Set(records.map(({ make }) => make))].sort((left, right) => {
  const rank = (make) => popular.indexOf(make) < 0 ? popular.length : popular.indexOf(make);
  return rank(left) - rank(right) || left.localeCompare(right);
});
const systems = {
  'Engine & ECU': FiCpu, 'Power, fuses & grounds': FiBatteryCharging, 'Lighting': FiGrid,
  'Body & cabin': FiLayers, 'Network & connectors': FiArchive, 'Complete wiring': FiFileText,
  'Brakes, transmission & safety': FiGrid,
  'Cooling & fans': FiLayers, 'Driver assistance': FiTruck,
};
const systemOrder = ['Engine & ECU', 'Cooling & fans', 'Power, fuses & grounds', 'Network & connectors', 'Brakes, transmission & safety', 'Driver assistance', 'Lighting', 'Body & cabin', 'Complete wiring'];
const manualListings = {
  fortunerAn150: ['Fortuner 2015–2025 regional wiring catalog (paid)', 'https://yokadata.com/p/toyota-fortuner-ggn15-gun15-gun16-kun15-electronic-wiring-diagram'],
  corollaE170: ['Corolla Altis Pakistan EM3110EG manual listing (paid)', 'https://workshopmanuals.org/product/toyota-corolla-altis-e170-2014-2020-workshop-repair-manual-download-pdf/'],
  cityGm6: ['City 2014–2018 regional wiring collection (paid)', 'https://www.ebookbkmt.com/2022/11/tai-lieu-so-o-mach-ien-xe-o-to-honda.html'],
};
const statuses = { diagram: 'Free Pakistan wiring', related: 'Free related-market wiring', missing: 'Missing' };
const makeSummary = Object.fromEntries(makes.map((make) => {
  const entries = records.filter((record) => record.make === make);
  return [make, {
    models: new Set(entries.map((record) => record.model)).size,
    linked: new Set(entries.filter((record) => availabilityFor(record) !== 'missing').map((record) => record.model)).size,
  }];
}));

export function Availability({ record, year }) {
  const kind = availabilityFor(record, year);
  return <span className={`status ${kind}`}>
    {kind === 'missing' ? <FiFileText aria-hidden="true" /> : <FiCheckCircle aria-hidden="true" />}
    {statuses[kind]}
  </span>;
}

function Logo({ make }) {
  const [failed, setFailed] = useState(false);
  return <span className="make-logo" aria-hidden="true">
    {logos[make] && !failed ? <img src={`/logos/${logos[make]}.png`} alt="" width="74" height="52" onError={() => setFailed(true)} /> : <FiTruck />}
  </span>;
}

function MakeGrid({ navigate }) {
  const [term, setTerm] = useState('');
  const filtered = makes.filter((make) => normalize(make).includes(normalize(term)))
    .sort((a, b) => Number(!makeSummary[a].linked) - Number(!makeSummary[b].linked));
  return <>
    <div className="browse-title">
      <div><h2>Browse by make</h2><p>Choose a brand to see its models.</p></div>
      <label className="brand-search"><FiSearch aria-hidden="true" /><input aria-label="Find a make" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Find a make" /></label>
    </div>
    {filtered.length ? <div className="brand-grid">
      {filtered.map((make) => {
        const { models, linked } = makeSummary[make];
        return <button className="brand-tile" key={make} onClick={() => navigate({ make })}>
          <Logo make={make} />
          <span className="brand-label"><strong>{make}</strong><span>{linked}/{models} with wiring</span></span>
          <FiChevronRight className="tile-next" aria-hidden="true" />
        </button>;
      })}
    </div> : <p className="empty">No makes match “{term}”.</p>}
  </>;
}

function ModelFamilies({ make, navigate }) {
  const [term, setTerm] = useState('');
  const families = new Map();
  for (const record of records) {
    if (record.make !== make) continue;
    if (!families.has(record.model)) families.set(record.model, []);
    families.get(record.model).push(record);
  }
  const visible = [...families].filter(([model]) => normalize(model).includes(normalize(term)))
    .map(([model, entries]) => ({ model, entries, hasWiring: entries.some((record) => availabilityFor(record) !== 'missing') }))
    .sort((a, b) => Number(b.hasWiring) - Number(a.hasWiring) || a.model.localeCompare(b.model));
  return <>
    <div className="browse-title">
      <div><h2>{make} models</h2><p>Pick a model to see its years and wiring.</p></div>
      <div className="family-tools">
        <label className="brand-search"><FiSearch aria-hidden="true" /><input aria-label={`Find a ${make} model`} value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Find a model" /></label>
        <button className="secondary-button" onClick={() => navigate({ make, view: 'years' })}><FiCalendar aria-hidden="true" /> Browse by year</button>
      </div>
    </div>
    {visible.length ? <div className="family-grid">
      {visible.map((family) => <FamilyCard key={family.model} make={make} {...family} navigate={navigate} />)}
    </div> : <p className="empty">No models match “{term}”.</p>}
  </>;
}

function FamilyCard({ make, model, entries, hasWiring, navigate }) {
  const [imageFailed, setImageFailed] = useState(false);
  const picture = photos[`${make}|${model}`];
  const from = Math.min(...entries.map((record) => record.from));
  const to = Math.max(...entries.map((record) => record.to));
  return <article className="family-card">
    <button type="button" className="family-action" onClick={() => navigate({ make, family: model })}>
      <span className="family-photo">
        {picture && !imageFailed ? <img className="vehicle-photo" src={picture.image} alt="" width="420" height="236" loading="lazy" onError={() => setImageFailed(true)} /> : <Logo make={make} />}
      </span>
      <span className="family-copy">
        <strong>{model}</strong>
        <span>{yearsFor({ from, to })} · {entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
        <span className={`status ${hasWiring ? 'related' : 'missing'}`}>{hasWiring ? 'Wiring available' : 'Missing'}</span>
      </span>
      <FiChevronRight className="family-next" aria-hidden="true" />
    </button>
  </article>;
}

function Years({ make, family, navigate }) {
  const makeRecords = records.filter((record) => record.make === make && (!family || record.model === family));
  const lastYear = Math.max(2025, ...makeRecords.map(({ to }) => to));
  const years = Array.from({ length: lastYear - 1989 }, (_, i) => lastYear - i).map((year) => {
    const models = recordsForYear(makeRecords, year);
    return { year, models, coverage: yearCoverage(models, year) };
  });
  const visibleYears = (family ? years.filter(({ year }) => year >= Math.min(...makeRecords.map((record) => record.from)) &&
    year <= Math.max(...makeRecords.map((record) => record.to))) : years)
    .sort((a, b) => Number(!a.models.length) - Number(!b.models.length) || Number(a.coverage === 'missing') - Number(b.coverage === 'missing'));
  return <>
    <div className="browse-title"><div><h2>{family ? `${make} ${family}` : `${make} by year`}</h2><p>Select a model year.</p></div>
      <div className="year-legend"><span><i /> Engine wiring</span>{visibleYears.some(({ coverage }) => coverage === 'reference') &&
        <span className="legend-reference"><i /> Related engine diagrams</span>}<span className="legend-other"><i /> Other wiring</span><span className="legend-missing"><i /> Missing wiring</span><span className="legend-none"><i /> No models indexed</span></div>
    </div>
    {make === 'Toyota' && ['Hilux', 'Hilux Revo'].includes(family) && <div className="nearby-editions">
      <button type="button" onClick={() => navigate({ make, family: family === 'Hilux' ? 'Hilux Revo' : 'Hilux' })}>
        {family === 'Hilux' ? 'Hilux Revo · 2016–2025' : 'Hilux Vigo · 2005–2016'}
      </button>
    </div>}
    <div className="year-grid">
      {visibleYears.map(({ year, models, coverage }) => {
        const label = coverage === 'engine' ? 'Engine' : coverage === 'reference' ? 'Related' : coverage === 'other' ? 'Other' : models.length ? 'Missing' : 'No models';
        return <button className={`year-tile year-${coverage}`} disabled={!models.length} key={year}
          aria-label={`${year} ${coverage === 'reference' ? 'Related engine diagrams' : models.length ? label + ' wiring' : label}`}
          onClick={() => navigate({ make, family, year, model: family && models.length === 1 ? models[0].id : undefined })}>
          <FiCalendar aria-hidden="true" /><strong>{year}</strong><span>{label}</span>
        </button>;
      })}
    </div>
  </>;
}

function ModelGrid({ make, family, year, navigate, saved, toggleSave }) {
  const [withWiring, setWithWiring] = useState(false);
  const models = recordsForYear(records.filter((record) => record.make === make && (!family || record.model === family)), year)
    .sort((left, right) => Number(availabilityFor(left, year) === 'missing') -
      Number(availabilityFor(right, year) === 'missing') || left.model.localeCompare(right.model) || right.from - left.from);
  const linked = models.filter((record) => availabilityFor(record, year) !== 'missing');
  const shown = withWiring ? linked : models;
  return <>
    <div className="browse-title"><div><h2>{family ? 'Select a generation' : 'Select a model'}</h2><p>{year} {make}{family ? ` ${family}` : ''} · {linked.length} of {models.length} with wiring</p></div>
      <div className="segment" aria-label="Model availability">
        <button type="button" aria-pressed={!withWiring} onClick={() => setWithWiring(false)}>All models</button>
        <button type="button" aria-pressed={withWiring} onClick={() => setWithWiring(true)}>Has wiring</button>
      </div>
    </div>
    {!shown.length && <p className="empty">No free wiring for this year. Select All models to see the vehicle records.</p>}
    <div className="vehicle-grid">
      {shown.map((record) => <article key={record.id} className="vehicle-card model-choice">
        <div className="card-top">
          <Availability record={record} year={year} />
          <button className="icon-button model-save" type="button" aria-label={`${saved.includes(record.id) ? 'Unsave' : 'Save'} ${titleFor(record)}`} aria-pressed={saved.includes(record.id)} onClick={() => toggleSave(record.id)}><FiBookmark aria-hidden="true" /></button>
        </div>
        <h3>{titleFor(record)}</h3><p className="generation">{record.generation}</p>
        <div className="engine-row"><FiCpu aria-hidden="true" /><span>{record.engines.join(' · ')}</span></div>
        <button className="card-action" onClick={() => navigate({ make, family: record.model, year, model: record.id })}>Wiring diagrams <FiChevronRight aria-hidden="true" /></button>
      </article>)}
    </div>
  </>;
}

function VehicleHeading({ record, year, children }) {
  return <div className="diagram-heading">
    <Logo make={record.make} />
    <div>
      <h2>{year ? `${year} ` : ''}{titleFor(record)}</h2>
      <p>{record.generation} · {record.body}{year ? '' : ` · ${yearsFor(record)}`}</p>
      {children}
    </div>
  </div>;
}

function DiagramRow({ section }) {
  return <article className="wiring-row">
    <div className="wiring-copy"><h5>{section.title}</h5>{section.note && <p>{section.note}</p>}
      {!!section.sheets?.length && <div className="diagram-sheet-links">
        {section.sheets.slice(1).map((sheet, index) => <a key={sheet} href={sheet} target="_blank" rel="noreferrer">Sheet {index + 2}</a>)}
        <a href={section.url} target="_blank" rel="noreferrer">Manual page</a>
      </div>}
    </div>
    {section.url ? <div className="wiring-actions">
      <span className={`status ${section.kind}`}>{section.source ?? (section.kind === 'related' ? 'Related market' : 'Pakistan wiring')}</span>
      <a className="open-diagram" href={section.sheets?.[0] ?? section.url} target="_blank" rel="noreferrer">{section.action ?? 'Open diagram'} <FiExternalLink aria-hidden="true" /></a>
    </div> : <span className="status missing">Missing</span>}
  </article>;
}

function EnginePicker({ record, year, route, navigate }) {
  const options = engineOptions(record, year).map((option) => {
    const { groups, wiringCount } = engineSections(record, year, option.code);
    return { ...option, count: wiringCount, references: groups.some(({ links }) => links.length) };
  });
  return <>
    <VehicleHeading record={record} year={year} />
    <div className="browse-title section-title engine-title">
      <div><h3>Select an engine</h3><p>Choose the displacement and engine code on your vehicle.</p></div>
      <button className="secondary-button" onClick={() => navigate({ ...route, view: 'vehicle' })}>
        <FiFileText aria-hidden="true" /> Vehicle-wide wiring
      </button>
    </div>
    <div className="engine-grid">
      {options.map(({ code, size, count, references }) => <button className="engine-choice" type="button" key={code}
        onClick={() => navigate({ ...route, engine: code, view: undefined })}>
        <span className="wiring-icon"><FiCpu aria-hidden="true" /></span>
        <span className="engine-choice-copy">
          <strong>{size ?? code}</strong>
          {size && <span className="engine-choice-code">{code}</span>}
          <span className={`status ${count || references ? 'related' : 'missing'}`}>{count ? `${count} wiring ${count === 1 ? 'link' : 'links'}` :
            references ? 'Related manuals' : 'Wiring missing'}</span>
        </span>
        <FiChevronRight aria-hidden="true" />
      </button>)}
    </div>
  </>;
}

function EngineLibrary({ record, year, engine, route, navigate }) {
  const { groups, wiringCount } = engineSections(record, year, engine);
  const referenceCount = groups.reduce((count, { links }) => count + links.length, 0) - wiringCount;
  const [term, setTerm] = useState('');
  const { size } = engineOptions(record, year).find(({ code }) => code === engine);
  const query = normalize(term);
  const shown = groups.map(({ name, links }) => ({
    name, links: links.filter(({ title, note }) => normalize(`${name} ${title} ${note ?? ''}`).includes(query)),
  })).filter(({ links }) => !query || links.length);
  return <>
    <VehicleHeading record={record} year={year}>
      <div className="engine-tags"><span>{size ? `${size} · ` : ''}{engine}</span></div>
    </VehicleHeading>
    <div className="browse-title section-title engine-title">
      <div><h3>Engine manual</h3><p>{wiringCount ? `${wiringCount} engine-specific wiring ${wiringCount === 1 ? 'link' : 'links'}` :
        referenceCount ? `${referenceCount} related wiring ${referenceCount === 1 ? 'reference' : 'references'}. Check the source and ECU match.` :
          'No engine wiring confirmed for this selection.'}</p></div>
      <div className="diagram-filters">
        <label className="brand-search"><FiSearch aria-hidden="true" /><input aria-label="Find an engine circuit" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="e.g. fuel pump" /></label>
        <button className="secondary-button" onClick={() => navigate({ ...route, engine: undefined, view: 'vehicle' })}>Vehicle-wide wiring</button>
      </div>
    </div>
    {shown.length ? <div className="systems-list" key={query}>
      {shown.map(({ name, links }, index) => <details className="system-panel engine-folder" key={name}
        open={Boolean(query || (links.length && shown.findIndex((group) => group.links.length) === index))}>
        <summary><span className="wiring-icon"><FiArchive aria-hidden="true" /></span><strong>{name}</strong>
          <span className={`status ${links.length ? 'related' : 'missing'}`}>{links.length ? links.length : 'Missing'}</span>
          <FiChevronDown className="system-chevron" aria-hidden="true" />
        </summary>
        {links.length ? links.map((link) => <DiagramRow key={link.id} section={link} />) :
          <p className="engine-folder-empty">No link indexed in this section.</p>}
      </details>)}
    </div> : <p className="empty">No engine circuits match your search.</p>}
  </>;
}

function DiagramLibrary({ record, year, navigate }) {
  const [system, setSystem] = useState('');
  const [term, setTerm] = useState('');
  const [expanded, setExpanded] = useState(() => new Set());
  const sections = diagramSections(record, year);
  const linkedSystems = new Set(sections.filter((item) => item.url).map((item) => item.system));
  const systemOptions = systemOrder.filter((name) => sections.some((item) => item.system === name))
    .sort((a, b) => Number(linkedSystems.has(b)) - Number(linkedSystems.has(a)));
  const visible = sections.filter((item) =>
    (!system || item.system === system) && normalize(item.title + item.system).includes(normalize(term)));
  const available = sections.filter((item) => item.url).length;
  const hasRelated = sections.some((item) => item.kind === 'related');
  const reference = record.source?.[0] === 'manual' ? record.source : null;
  const manualListing = manualListings[record.sourceKey];
  const alternatives = archivedYears(record).filter((item) => item !== year)
    .sort((a, b) => Math.abs(a - year) - Math.abs(b - year)).slice(0, 4);
  return <>
    <div className="diagram-heading">
      <Logo make={record.make} />
      <div>
        <h2>{year ? `${year} ` : ''}{titleFor(record)}</h2><p>{record.generation} · {yearsFor(record)} · {record.body}</p>
        <div className="engine-tags">{record.engines.map((engine) => <span key={engine}>{engine}</span>)}</div>
      </div>
      <Availability record={record} year={year} />
    </div>
    <div className="browse-title section-title">
      <div><h3>Vehicle-wide wiring</h3><p>{available ? `${available} links across ${linkedSystems.size} categories. Select a system below.` : 'No free diagram verified for this selection.'}</p></div>
      {available > 0 && <div className="diagram-filters">
        <label className="brand-search"><FiSearch aria-hidden="true" /><input aria-label="Find a circuit" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Find a circuit" /></label>
        <Picker label="System" value={system} onChange={setSystem} options={pickerOptions(systemOptions)} placeholder="All systems" />
      </div>}
    </div>
    {!available && alternatives.length > 0 && <div className="nearby-editions">Wiring indexed for nearby years
      {alternatives.map((item) => <button key={item} type="button" onClick={() => navigate({ make: record.make, family: record.model, year: item, model: record.id })}>{item}</button>)}
    </div>}
    {hasRelated && <p className="market-note">Related-market wiring is marked below. Match the model year, engine, steering side and connector numbers before use.</p>}
    {!visible.length ? <p className="empty">No circuits match your filters.</p> : <div className="systems-list">
      {systemOptions.map((name, index) => {
        const group = visible.filter((item) => item.system === name);
        if (!group.length) return null;
        const linked = group.filter((item) => item.url).length;
        const filtered = Boolean(system || term.trim());
        const isOpen = filtered ? !expanded.has('closed:' + name) : expanded.has(name);
        const Icon = systems[name] ?? FiFileText;
        const id = 'wiring-system-' + index;
        return <section className="system-panel" key={name}>
          <h4><button aria-expanded={isOpen} aria-controls={id} onClick={() => setExpanded((previous) => {
            const next = new Set(previous);
            const key = filtered ? 'closed:' + name : name;
            if (next.has(key)) next.delete(key); else next.add(key);
            return next;
          })}><span className="wiring-icon"><Icon aria-hidden="true" /></span><strong>{name}</strong>
            <span className={`status ${linked ? 'related' : 'missing'}`}>{linked ? `${linked} ${linked === 1 ? 'link' : 'links'}` : 'Missing'}</span>
            <FiChevronDown className="system-chevron" aria-hidden="true" />
          </button></h4>
          <div id={id} hidden={!isOpen}>
            {isOpen && group.map((section) => <DiagramRow key={section.id} section={section} />)}
          </div>
        </section>;
      })}
    </div>}
    {(reference || manualListing || record.evidence) && <div className="market-references">
      <h3>Vehicle and manual references</h3>
      {reference && <a href={reference[2]} target="_blank" rel="noreferrer">{reference[1]} <FiExternalLink aria-hidden="true" /></a>}
      {manualListing && <a href={manualListing[1]} target="_blank" rel="noreferrer">{manualListing[0]} <FiExternalLink aria-hidden="true" /></a>}
      {record.evidence && <a href={record.evidence[1]} target="_blank" rel="noreferrer">{record.evidence[0]} <FiExternalLink aria-hidden="true" /></a>}
    </div>}
  </>;
}

export function VehicleBrowser({ route, navigate, saved, toggleSave }) {
  const { make, family, year, model, view, engine } = route;
  const selected = records.find((record) => record.id === model);
  return <div className="browse-panel" key={[make, family, year, model, view, engine].join('/')}>
    {make && <nav className="breadcrumbs" aria-label="Vehicle selection">
      <button onClick={() => navigate({})}><FiChevronLeft aria-hidden="true" /> All makes</button>
      <FiChevronRight aria-hidden="true" />
      {year || family || view ? <button onClick={() => navigate({ make })}>{make}</button> : <span aria-current="step">{make}</span>}
      {family && <><FiChevronRight aria-hidden="true" />{year || selected ?
        <button onClick={() => navigate({ make, family })}>{family}</button> : <span aria-current="step">{family}</span>}</>}
      {year && <><FiChevronRight aria-hidden="true" />{selected ?
        <button onClick={() => navigate({ make, family })}>{year}</button> : <span aria-current="step">{year}</span>}</>}
      {selected && <><FiChevronRight aria-hidden="true" />{engine || view === 'vehicle' ?
        <><button onClick={() => navigate({ ...route, engine: undefined, view: undefined })}>Engines</button><FiChevronRight aria-hidden="true" /><span aria-current="step">{engine ?? 'Vehicle-wide wiring'}</span></>
        : <span aria-current="step">Engines</span>}</>}
    </nav>}
    {selected ? (engine ? <EngineLibrary record={selected} year={year} engine={engine} route={route} navigate={navigate} /> :
      view === 'vehicle' ? <DiagramLibrary record={selected} year={year} navigate={navigate} /> :
      <EnginePicker record={selected} year={year} route={route} navigate={navigate} />) :
      year ? <ModelGrid make={make} family={family} year={year} navigate={navigate} saved={saved} toggleSave={toggleSave} /> :
      make ? (family || view === 'years' ? <Years make={make} family={family} navigate={navigate} /> : <ModelFamilies make={make} navigate={navigate} />) : <MakeGrid navigate={navigate} />}
  </div>;
}
