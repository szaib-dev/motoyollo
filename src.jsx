import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FiBookmark, FiCalendar, FiChevronDown, FiChevronLeft, FiChevronRight, FiCpu, FiExternalLink, FiFileText, FiFilter, FiGrid, FiMapPin, FiSearch, FiX } from 'react-icons/fi';
import { latestYear, records, research, normalize, titleFor, yearsFor } from './catalog.js';
import { Availability, VehicleBrowser } from './browse.jsx';
import { availabilityFor, recordsForYear } from './wiring.js';
import { Picker, pickerOptions } from './picker.jsx';
import { engineOptions } from './engine-options.js';
import './style.css';

const pageSize = 12;
const makes = [...new Set(records.map(({ make }) => make))].sort();
const bodies = [...new Set(records.map(({ body }) => body))].sort();
const years = Array.from({ length: latestYear - 1989 }, (_, index) => String(latestYear - index));
const wiringCount = records.filter((record) => availabilityFor(record) !== 'missing').length;
const featured = [
  ['Suzuki', 'Mehran', 1990], ['Toyota', 'Corolla', 2014], ['Honda', 'Civic', 2006],
  ['Suzuki', 'Alto', 2019], ['Hyundai', 'Santro', 2000], ['Toyota', 'Hilux Revo', 2016],
  ['Suzuki', 'Cultus', 2017], ['Honda', 'City', 2021], ['Changan', 'Alsvin', 2021],
  ['Honda', 'BR-V', 2017], ['Kia', 'Sportage', 2019], ['BYD', 'Atto 3', 2024],
];
const defaultOrder = new Map(featured.map(([make, model, from], index) => [`${make}|${model}|${from}`, index]));
const featuredRank = (record) => defaultOrder.get(`${record.make}|${record.model}|${record.from}`) ?? featured.length;
const formerGroups = new Set([
  'Toyota|Land Cruiser|80 / 100 / 200 / 300 series',
  'Toyota|Land Cruiser Prado|90 / 120 / 150 / 250 series',
  'Toyota|Aqua|Japanese import',
  'Toyota|Passo|Japanese import',
  'Nissan|Sunny|B13 / B14 / N16',
]);

function resolveRecordId(id, year) {
  if (!formerGroups.has(id)) return records.find((record) => record.id === id);
  const [make, model] = id.split('|');
  const candidates = records.filter((record) => record.make === make && record.model === model);
  return year ? recordsForYear(candidates, year).at(-1) : candidates.at(-1);
}

function readRoute() {
  const params = new URLSearchParams(location.search);
  const make = params.get('make');
  if (!makes.includes(make)) return {};
  const year = Number(params.get('year'));
  const makeRecords = records.filter((record) => record.make === make);
  const family = params.get('family');
  const validFamily = makeRecords.some((record) => record.model === family) ? family : undefined;
  const showingYears = params.get('view') === 'years';
  const filtered = validFamily ? makeRecords.filter((record) => record.model === validFamily) : makeRecords;
  const requested = params.get('model');
  const matching = resolveRecordId(requested, year);
  const selected = matching?.make === make && (!validFamily || matching.model === validFamily) ? matching : undefined;
  const engine = params.get('engine');
  const powertrain = selected && engineOptions(selected, year).some(({ code }) => code === engine) ? engine : undefined;
  const library = params.get('view') === 'vehicle' ? 'vehicle' : undefined;
  if (year && recordsForYear(filtered, year).length) {
    const model = selected && recordsForYear([selected], year).length ? selected.id : undefined;
    return { make, family: validFamily, year, model, engine: model ? powertrain : undefined, view: model ? library : undefined };
  }
  if (selected && !year) return { make, family: validFamily, model: selected.id, engine: powertrain, view: library };
  return { make, family: validFamily, view: showingYears ? 'years' : undefined };
}

function BrandMark() {
  return <img className="brand-mark" src="/motoyolo-mark.svg" alt="" width="40" height="40" />;
}

function SelectField({ label, value, onChange, options, first }) {
  return <Picker label={label} value={value} onChange={onChange} options={pickerOptions(options)} placeholder={first} />;
}

function VehicleCard({ record, year, onOpen, saved, onSave }) {
  const title = titleFor(record);
  return <article className="vehicle-card">
    <div className="card-top"><Availability record={record} year={year} />
      <button type="button" aria-label={`${saved ? 'Unsave' : 'Save'} ${title}`} aria-pressed={saved} className="icon-button bookmark" onClick={onSave}><FiBookmark /></button>
    </div>
    <h3>{title}</h3>
    <p className="generation">{record.generation}</p>
    <div className="vehicle-meta"><span><FiCalendar />{yearsFor(record)}</span><span><FiGrid />{record.body}</span></div>
    <div className="engine-row" title={record.engines.join(', ')}><FiCpu /><span>{record.engines.join(' · ')}</span></div>
    <button className="card-action" onClick={onOpen}>Wiring diagrams <FiChevronRight aria-hidden="true" /></button>
  </article>;
}

function selectedModelYear(record, year, query) {
  const match = years.find((item) => query.trim().split(/\s+/).includes(item));
  const candidate = Number(year || match);
  return candidate >= record.from && candidate <= record.to ? candidate : undefined;
}

function App() {
  const [query, setQuery] = useState('');
  const [make, setMake] = useState('');
  const [year, setYear] = useState('');
  const [body, setBody] = useState('');
  const [engine, setEngine] = useState('');
  const [onlyWiring, setOnlyWiring] = useState(false);
  const [onlySaved, setOnlySaved] = useState(false);
  const [order, setOrder] = useState('Featured');
  const [page, setPage] = useState(1);
  const [route, setRoute] = useState(readRoute);
  const [homeVisit, setHomeVisit] = useState(0);
  const [searchMode, setSearchMode] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [saved, setSaved] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('mdpk-saved-v1'));
      return Array.isArray(stored) ? [...new Set(stored.map((id) => resolveRecordId(id)?.id).filter(Boolean))] : [];
    } catch { return []; }
  });
  const resultsHeader = useRef(null);
  const searchInput = useRef(null);
  const browseRef = useRef(null);

  function change(setter, value) { setter(value); setPage(1); }
  function reset() {
    setQuery(''); setMake(''); setYear(''); setBody(''); setEngine('');
    setOnlyWiring(false); setOnlySaved(false); setOrder('Featured'); setPage(1);
  }
  function goHome(event) {
    event.preventDefault();
    reset();
    setFiltersOpen(false);
    setSearchMode(false);
    setRoute({});
    setHomeVisit((visit) => visit + 1);
    const url = new URL('/', location.href);
    if (url.href !== location.href) history.pushState(null, '', url);
    searchInput.current?.blur();
    window.scrollTo({ top: 0 });
  }
  function navigate(next) {
    const url = new URL(location.href);
    for (const key of ['make', 'family', 'year', 'model', 'engine', 'view']) {
      if (next[key]) url.searchParams.set(key, next[key]);
      else url.searchParams.delete(key);
    }
    url.hash = 'catalog';
    if (url.href !== location.href) history.pushState(null, '', url);
    setRoute(next);
    setSearchMode(false);
    browseRef.current?.scrollIntoView({ block: 'start' });
  }
  function searchFor(value) {
    change(setQuery, value);
    setSearchMode(Boolean(value.trim()));
  }
  function toggleSave(id) {
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem('mdpk-saved-v1', JSON.stringify(next)); } catch {}
    if (onlySaved) setPage(1);
  }
  function showSaved() {
    const next = !onlySaved;
    reset();
    setOnlySaved(next);
    setSearchMode(next);
    if (!next) navigate({});
  }

  useEffect(() => {
    function focusSearch(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); searchInput.current?.focus();
      }
    }
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);
  useEffect(() => {
    const restore = () => { setRoute(readRoute()); setSearchMode(false); };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed'); observer.unobserve(entry.target);
      }
    }), { threshold: .13 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const filtered = useMemo(() => {
    const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
    const list = records.filter((record) => {
      const variants = engineOptions(record, selectedModelYear(record, year, query));
      const haystack = normalize([titleFor(record), record.generation, record.body, ...variants.flatMap(({ code, size }) => [code, size])].join(' '));
      return terms.every((term) => haystack.includes(term) || ( /^\d{4}$/.test(term) && +term >= record.from && +term <= record.to)) &&
        (!make || record.make === make) &&
        (!year || (+year >= record.from && +year <= record.to)) &&
        (!body || record.body === body) &&
        (!engine || variants.some(({ code, size }) => normalize(`${code} ${size ?? ''}`).includes(normalize(engine)))) &&
        (!onlyWiring || availabilityFor(record, selectedModelYear(record, year, query)) !== 'missing') &&
        (!onlySaved || saved.includes(record.id));
    });
    const missing = new Set(list.filter((record) => availabilityFor(record, selectedModelYear(record, year, query)) === 'missing'));
    const compare = order === 'A–Z' ? (a, b) => titleFor(a).localeCompare(titleFor(b)) || a.from - b.from :
      order === 'Newest first' ? (a, b) => b.from - a.from : (a, b) => featuredRank(a) - featuredRank(b);
    return list.sort((a, b) => Number(missing.has(a)) - Number(missing.has(b)) || compare(a, b));
  }, [query, make, year, body, engine, onlyWiring, onlySaved, saved, order]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const activePage = Math.min(page, pages);
  const start = (activePage - 1) * pageSize;
  const pageRecords = filtered.slice(start, start + pageSize);
  const filterCount = [make, year, body, engine, onlyWiring].filter(Boolean).length;

  function movePage(next) {
    setPage(next);
    resultsHeader.current.scrollIntoView({ block: 'start' });
  }

  return <>
    <header className="header"><div className="container header-inner">
      <a href="/" className="brand" aria-label="Motoyolo home" onClick={goHome}><BrandMark /><span>Motoyolo</span></a>
      <form className="main-search header-search" role="search" onSubmit={(event) => {
        event.preventDefault(); setSearchMode(true); searchInput.current?.blur(); browseRef.current?.scrollIntoView({ block: 'start' });
      }}>
        <FiSearch aria-hidden="true" />
        <input ref={searchInput} aria-label="Search make, model, year or engine code" type="search" enterKeyHint="search" autoComplete="off" placeholder="Model, year or engine" value={query} onChange={(event) => searchFor(event.target.value)} />
        {query && <button className="clear-search icon-button" type="button" aria-label="Clear search" onClick={() => searchFor('')}><FiX /></button>}
        <button type="submit" aria-label="Search"><span>Search</span><FiSearch aria-hidden="true" /></button>
      </form>
      <nav aria-label="Main navigation">
        <a href="#catalog" onClick={(event) => { event.preventDefault(); reset(); navigate({}); }}>Catalog</a><a href="#sources">Sources</a>
        <a href="#catalog" className="saved-nav" aria-label="Saved" aria-current={searchMode && onlySaved ? 'page' : undefined} onClick={showSaved}><FiBookmark /> <span>Saved</span></a>
      </nav>
    </div></header>

    <main id="top">
      <section className="hero">
        <img className="hero-photo" src="/motoyolo-engine-bay.webp" alt="" width="1120" height="840" fetchPriority="high" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-label"><FiMapPin aria-hidden="true" /> Pakistan vehicle archive</div>
            <h1>Wiring diagrams,<br /> <em>by vehicle.</em></h1>
            <p>Find engine, ECU and electrical diagrams by make, model year or engine code.</p>
            <a href="#catalog" className="primary-button hero-action" onClick={(event) => { event.preventDefault(); reset(); navigate({}); }}>Browse vehicles <FiChevronRight aria-hidden="true" /></a>
            <dl className="hero-stats">
              <div><dt>Model years</dt><dd>1990–{latestYear}</dd></div>
              <div><dt>Manufacturers</dt><dd>{makes.length}</dd></div>
              <div><dt>With wiring</dt><dd>{wiringCount}</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section id="catalog" className="container catalog" ref={browseRef}>
        {!searchMode ? <VehicleBrowser key={homeVisit} route={route} navigate={navigate} saved={saved} toggleSave={toggleSave} /> : <>
        <div className="browse-title">
          <div><h2>{onlySaved ? 'Saved vehicles' : 'Vehicle search'}</h2><p>Filter by make, year, body style or engine code.</p></div>
          <button className="text-button" onClick={() => { reset(); navigate({}); }}>Browse all makes</button>
        </div>
        <button className="mobile-filter" aria-expanded={filtersOpen} aria-controls="archive-filters" onClick={() => setFiltersOpen(!filtersOpen)}><FiFilter /> Filters {filterCount > 0 && `(${filterCount})`} <FiChevronDown /></button>
        <div className="catalog-layout">
          <aside className={`filters ${filtersOpen ? 'filters-open' : ''}`} id="archive-filters">
            <div className="filter-heading"><h3><FiFilter /> Filters</h3><button className="text-button" onClick={reset}>Reset</button></div>
            <SelectField label="Make" value={make} onChange={(value) => change(setMake, value)} options={makes} first="All makes" />
            <SelectField label="Year" value={year} onChange={(value) => change(setYear, value)} options={years} first="All years" />
            <SelectField label="Body style" value={body} onChange={(value) => change(setBody, value)} options={bodies} first="All body styles" />
            <label className="field">Engine code<span className="input-wrap"><FiCpu aria-hidden="true" /><input value={engine} onChange={(event) => change(setEngine, event.target.value)} placeholder="e.g. R06A" /></span></label>
            <label className="check"><input type="checkbox" checked={onlyWiring} onChange={(event) => change(setOnlyWiring, event.target.checked)} /> Wiring references only</label>
            <label className="check"><input type="checkbox" checked={onlySaved} onChange={(event) => change(setOnlySaved, event.target.checked)} /> Saved vehicles only</label>
          </aside>
          <div className="results">
            <div className="results-heading" ref={resultsHeader}>
              <span role="status" aria-live="polite"><strong>{filtered.length}</strong> {filtered.length === 1 ? 'entry' : 'entries'}</span>
              <Picker label="Sort by" value={order} options={pickerOptions(['Featured', 'A–Z', 'Newest first'])} onChange={(value) => change(setOrder, value)} />
            </div>
            {pageRecords.length > 0 ? <div className="vehicle-grid" key={pageRecords.map(({ id }) => id).join('-')}>
              {pageRecords.map((record) => {
                const selectedYear = selectedModelYear(record, year, query);
                return <VehicleCard key={record.id} record={record} year={selectedYear}
                  onOpen={() => navigate({ make: record.make, family: record.model, year: selectedYear, model: record.id })}
                  saved={saved.includes(record.id)} onSave={() => toggleSave(record.id)} />;
              })}
            </div> : <div className="empty"><FiSearch /><h3>No matching vehicles</h3><p>Try a different model or engine code, or reset your filters.</p><button className="primary-button" onClick={reset}>Reset filters</button></div>}
            {pages > 1 && <nav className="pagination" aria-label="Catalog pages">
              <button className="icon-button" aria-label="Previous page" disabled={activePage === 1} onClick={() => movePage(activePage - 1)}><FiChevronLeft /></button>
              <span>Page {activePage} of {pages}</span>
              <button className="icon-button" aria-label="Next page" disabled={activePage === pages} onClick={() => movePage(activePage + 1)}><FiChevronRight /></button>
            </nav>}
          </div>
        </div></>}
      </section>

      <section id="sources" className="sources">
        <div className="container sources-layout" data-reveal>
          <div><h2>Coverage &amp; sources</h2><p>Pakistan-market records include local assembly, distributor releases and selected common imports. Year ranges are approximate. Match your engine, chassis and connector numbers before using any regional diagram.</p>
          <div className="coverage-counts">{makes.length} makes · {records.length} vehicle entries · {wiringCount} with free wiring</div></div>
          <ul>{research.map(([title, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{title}<FiExternalLink /></a></li>)}</ul>
        </div>
      </section>
    </main>
    <footer><div className="container footer-inner"><a href="/" className="brand" aria-label="Motoyolo home" onClick={goHome}><BrandMark /><span>Motoyolo</span></a><span>Pakistan automotive wiring index · 1990–{latestYear}</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
