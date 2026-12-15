(() => {
  const {dataset, versions, trails, facts, notes} = window.AbCatalogue;
  const byId = new Map(dataset.map(item => [item.id, item]));
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const types = ['Apps','Hardware','Languages','Infrastructure','Organizations','Updates'];
  const evidenceText = {verified:'Verified',reference:'Reference linked',research:'Research pending',illustrative:'Illustrative'};
  const eras = [
    {id:'early',start:1400,jump:1455,short:'Early instruments',name:'Instruments and printing',color:'#ff8e88'},
    {id:'mechanical',start:1642,jump:1642,short:'Mechanical origins',name:'Mechanical and relay origins',color:'#fa9e7a'},
    {id:'silicon',start:1947,jump:1947,short:'Silicon age',name:'The silicon age',color:'#d5ec93'},
    {id:'personal',start:1977,jump:1984,short:'Personal computing',name:'The personal computing era',color:'#ecabc6'},
    {id:'web',start:1990,jump:1995,short:'The open web',name:'The open web',color:'#82d8f1'},
    {id:'cloud',start:2006,jump:2006,short:'Cloud & mobile',name:'Cloud and mobile',color:'#73e3c6'},
    {id:'ai',start:2017,jump:2017,short:'The AI era',name:'The AI era',color:'#c5a5f6'}
  ];
  const eraFor = year => eras.findLast(era => year >= era.start) ?? eras[0];
  const centuryColors = [
    [1400,'Rubric red','#ff8e88','#a02442'],[1500,'Mariner’s indigo','#a8b8ff','#363d83'],
    [1600,'Engraver’s copper','#ff9876','#a53c24'],[1700,'Machine brass','#ffd054','#806009'],
    [1800,'Cyanotype blue','#9bd6ed','#265b76'],[1900,'Oxidized copper','#a9e2ca','#275b55'],
    [1910,'Etched copper','#ffb798','#8b4026'],[1920,'Bakelite violet','#d5b9e5','#674876'],
    [1930,'Relay amber','#ffce82','#754916'],[1940,'Instrument phosphor','#d5ec93','#496129'],
    [1950,'Switchboard turquoise','#8fe3db','#206964'],[1960,'Mainframe coral','#ff949a','#9a3347'],
    [1970,'Terminal green','#c0f18c','#426c25'],[1980,'Arcade magenta','#f5b2dc','#853e72'],
    [1990,'Browser cobalt','#a7d5ff','#245e85'],[2000,'Brushed aluminium','#ccd9f8','#445b85'],
    [2010,'Mobile teal','#91e9d6','#1a6859'],[2020,'Accelerator violet','#d6baff','#633b94']
  ];
  function applyPeriodColor() {
    const [period,material,dark,light] = centuryColors.findLast(color => year >= color[0]);
    const root = document.documentElement;
    root.style.setProperty('--period-color',root.dataset.mode === 'light' ? light : dark);
    $('atlas-material').textContent = `${period}s · ${material}`;
  }
  const badge = state => `<span class="evidence ${state}">${evidenceText[state]}</span>`;
  const openButton = (item, label = item.title) => `<button type="button" class="text-btn" data-entry="${item.id}">${esc(label)}</button>`;
  const sourceLink = (url, label) => `<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;

  for (const [parentId, releases] of Object.entries(versions)) {
    const parent = byId.get(parentId);
    for (const [year,title,detail,evidence,url] of releases) {
      const id = `${parent.id}-update-${year}-${window.AbCatalogue.slug(title)}`;
      const update = {id,year,title,maker:parent.maker,detail,evidence,type:'Updates',kind:'Version or feature milestone',tags:[parent.title,...parent.tags],region:parent.region,location:parent.location,originInherited:true,parentId,sources:url ? [{url,label:'Release reference'}] : evidence !== 'research' ? parent.sources : []};
      byId.set(id, update);
      dataset.push(update);
    }
  }
  const ordered = [...dataset].sort((a,b) => a.year - b.year || a.title.localeCompare(b.title));
  const yearList = [...new Set(ordered.map(item => item.year))];
  const eraTabs = $('era-tabs');
  const range = $('year-range');
  const yearJump = $('year-jump');
  const tracks = $('time-tracks');
  const filters = {$query:$('catalogue-search'),$era:$('era-filter'),$evidence:$('evidence-filter'),$region:$('origin-filter'),$year:$('year-filter')};
  const preferred = {
    1427:'key-to-arithmetic',1455:'gutenberg-bible',1494:'summa-de-arithmetica',1614:'napier-s-logarithms',1642:'pascaline',1837:'analytical-engine',1843:'lovelace-s-note-g',1941:'z3',1944:'colossus',1946:'eniac',1947:'the-transistor',1948:'manchester-baby',1964:'ibm-system-360',1969:'arpanet',1970:'relational-model',1971:'intel-4004',1974:'sql',1977:'apple-ii',1979:'visicalc',1984:'macintosh',1990:'worldwideweb-browser',1991:'the-first-website',1995:'javascript',2006:'aws-ec2',2014:'kubernetes',2017:'transformer',2022:'chatgpt',2024:'model-context-protocol'
  };
  const minYear = 1400;
  const maxYear = 2025;
  let year = 1455;
  let visible = 12;
  let category = 'All entries';
  let exactYear = null;
  const globe = window.createAbGlobe({entries:ordered,categories:types,onDiscover:showPlaceStory});
  const expandedEarly = 1947 - minYear;
  const sliderPosition = value => value < 1947 ? value-minYear : expandedEarly+(value-1947)*16;
  const sliderYear = position => position < expandedEarly ? minYear+position : 1947+Math.round((position-expandedEarly)/16);
  let focusEra = false;
  let railStart, railEnd, currentAxis;
  const labelRail = $('rail-labels');
  function percent(value) {
    const start = sliderPosition(railStart);
    return 100 * (sliderPosition(value)-start)/(sliderPosition(railEnd)-start);
  }
  const regions = [...new Set(ordered.map(item => item.region))].sort((a,b) => a.localeCompare(b));
  const regionOption = region => `<option value="${esc(region)}">${esc(region)}</option>`;
  eraTabs.innerHTML = eras.map(era => `<button type="button" class="era-tab" data-year="${era.jump}" data-era-tab="${era.id}"><span class="era-swatch" style="--swatch:${era.color}" aria-hidden="true"></span>${era.short}</button>`).join('');
  const fullAxis = [1400,1500,1642,1843,1947,1960,1977,1990,2006,2017,2025];
  const fullPriority = [1947,1642,1990,2006,1843,1977,1500,1960,2017];
  const entriesPerYear = new Map();
  for (const item of ordered) entriesPerYear.set(item.year, (entriesPerYear.get(item.year) ?? 0)+1);

  function spaceAxisLabels() {
    const labels = [...labelRail.children];
    if (!labels.length) return;
    for (const label of labels) label.hidden = false;
    const bounds = labels.map(label => label.getBoundingClientRect());
    const rank = value => {
      const index = fullPriority.indexOf(value);
      return index === -1 ? fullPriority.length : index;
    };
    const middle = labels.slice(1,-1).map((_,index) => index+1);
    if (!focusEra) middle.sort((left,right) => rank(currentAxis[left])-rank(currentAxis[right]));
    const accepted = [bounds[0],bounds.at(-1)];
    for (const index of middle) {
      const rect = bounds[index];
      if (accepted.some(other => rect.right+10 > other.left && other.right+10 > rect.left)) labels[index].hidden = true;
      else accepted.push(rect);
    }
  }

  function renderRail(era) {
    const next = eras[eras.indexOf(era)+1];
    const start = focusEra ? era.start : minYear;
    const end = focusEra && next ? next.start-1 : maxYear;
    if (railStart === start && railEnd === end) return;
    railStart = start;
    railEnd = end;
    currentAxis = fullAxis;
    if (focusEra) {
      const interval = end-start > 100 ? 50 : end-start > 16 ? 5 : 2;
      currentAxis = [start];
      for (let tick = Math.ceil((start+1)/interval)*interval; tick < end; tick += interval) {
        if (tick-start >= interval/2 && end-tick >= interval/2) currentAxis.push(tick);
      }
      currentAxis.push(end);
    }
    range.min = sliderPosition(start);
    range.max = sliderPosition(end);
    $('rail-ticks').innerHTML = currentAxis.map(value => `<span style="left:${percent(value)}%"></span>`).join('');
    labelRail.innerHTML = currentAxis.map(value => `<span style="left:${percent(value)}%">${value}</span>`).join('');
    $('event-ticks').innerHTML = [...entriesPerYear]
      .filter(([value]) => value >= start && value <= end)
      .map(([value,count]) => `<span style="left:${percent(value)}%;--height:${Math.min(26,4+count*2)}px"></span>`).join('');
    spaceAxisLabels();
  }
  new ResizeObserver(spaceAxisLabels).observe(labelRail);
  document.fonts?.ready.then(spaceAxisLabels);
  filters.$era.insertAdjacentHTML('beforeend', eras.map(era => `<option value="${era.id}">${era.short}</option>`).join(''));
  filters.$region.insertAdjacentHTML('beforeend', regions.map(regionOption).join(''));
  const yearFromUrl = Number(new URLSearchParams(location.search).get('year'));

  function renderTime(nextYear, syncRange = true) {
    year = Math.min(maxYear, Math.max(minYear, Math.round(nextYear)));
    const era = eraFor(year);
    renderRail(era);
    const recorded = ordered.filter(item => item.year === year);
    const chosenYear = recorded.length ? year : yearList.findLast(value => value < year) ?? yearList[0];
    const featured = byId.get(preferred[year]) ?? recorded.find(item => item.evidence === 'verified') ?? recorded[0] ?? byId.get(preferred[chosenYear]) ?? ordered.find(item => item.year === chosenYear);
    document.documentElement.dataset.era = era.id;
    applyPeriodColor();
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    if (syncRange) range.value = sliderPosition(year);
    range.setAttribute('aria-valuetext', String(year));
    $('year-float').textContent = year;
    range.parentElement.style.setProperty('--position', `${percent(year)}%`);
    $('atlas-year').textContent = year;
    $('atlas-era').textContent = era.name;
    globe.setYear(year,featured.id);
    if (document.activeElement !== yearJump) yearJump.value = year;
    $('year-filter-label').textContent = `Through ${year}`;
    eraTabs.querySelectorAll('button').forEach(element => element.setAttribute('aria-pressed', String(element.dataset.eraTab === era.id)));
    $('previous').disabled = year <= yearList[0];
    $('next').disabled = year >= yearList.at(-1);
    $('time-feature').innerHTML = `<article class="event-card"><p class="event-meta"><span>${featured.year} / ${esc(featured.type.toUpperCase())}</span>${badge(featured.evidence)}</p><h3 class="event-title">${esc(featured.title)}</h3><p>${esc(featured.detail)}</p><p class="card-meta">${esc(featured.location)}</p>${openButton(featured,'Open historical dossier')}${recorded.length ? '' : `<p class="source-info">${year < chosenYear ? 'First archive milestone after' : 'Latest recorded milestone before'} ${year}</p>`}</article>`;
    const summaries = types.map(type => {
      const items = recorded.filter(item => item.type === type);
      return `<div class="track-row"><span>${type}</span><div>${items.length ? items.slice(0,3).map(item => openButton(item)).join(' · ') + (items.length > 3 ? ` · <button class="text-btn" data-year-entry="${type}">See all ${items.length}</button>` : '') : '—'}</div></div>`;
    });
    tracks.innerHTML = `<div class="tracks"><h3>RECORDED IN ${year}</h3>${summaries.join('')}</div>`;
    if (filters.$year.checked) renderArchive();
  }
  function stepMilestone(direction) {
    const nextYear = direction < 0 ? yearList.findLast(value => value < year) : yearList.find(value => value > year);
    if (nextYear !== undefined) chooseTimelineYear(nextYear);
  }
  function chooseTimelineYear(nextYear) {
    renderTime(nextYear);
    globe.focusTimeline();
    $('globe-stage').scrollIntoView({block:'start'});
  }
  $('next').onclick = () => stepMilestone(1);
  $('previous').onclick = () => stepMilestone(-1);
  $('focus-era').onclick = () => {
    focusEra = !focusEra;
    $('focus-era').setAttribute('aria-pressed',String(focusEra));
    $('focus-era').title = focusEra ? 'Show 1400–2025 on the timeline' : 'Show only the selected era on the timeline';
    renderTime(year);
  };
  function showPlaceStory(item,place) {
    const chapter = $('place-story');
    const extra = notes[item.id]?.[0];
    const placeEntries = place.results.filter(entry => entry.id !== item.id).sort((a,b) => Math.abs(a.year-item.year)-Math.abs(b.year-item.year));
    const attribution = item.type === 'Organizations' ? 'Organization' : 'Who';
    const maker = item.type === 'Organizations' ? item.title : item.maker;
    renderTime(item.year);
    chapter.innerHTML = `<div class="place-story-head"><p class="eyebrow"><span class="signal"></span> ${esc(place.name.toUpperCase())} / ${item.year}</p><a href="#geography" class="source-link">Back to map</a></div>
      <h2 id="place-story-title" tabindex="-1">${esc(item.title)}</h2><div class="place-story-grid"><div><p>${esc(item.detail)}</p>${extra ? `<h3>${esc(extra[0])}</h3><p>${esc(extra[1])}</p>` : ''}</div>
      <dl><div><dt>${attribution}</dt><dd>${esc(maker)}</dd></div><div><dt>Where</dt><dd>${esc(item.location)}</dd></div><div><dt>Milestone</dt><dd>${item.year} · ${esc(item.kind)}</dd></div><div><dt>Evidence</dt><dd>${badge(item.evidence)}</dd></div></dl></div>
      <div class="place-story-actions">${openButton(item,'Open full dossier')}${item.sources[0] ? sourceLink(item.sources[0].url,item.sources[0].label) : ''}</div>
      ${placeEntries.length ? `<details class="place-related"><summary>More discoveries from ${esc(place.name)}</summary><ul>${placeEntries.map(entry => `<li><span class="milestone-year">${entry.year}</span><button type="button" class="text-btn" data-inline-story="${entry.id}">${esc(entry.title)}</button></li>`).join('')}</ul></details>` : ''}`;
    chapter.hidden = false;
    chapter.onclick = event => {
      const id = event.target.closest('button[data-inline-story]')?.dataset.inlineStory;
      if (id) showPlaceStory(byId.get(id),place);
    };
    $('place-story-title').focus({preventScroll:true});
    chapter.scrollIntoView({block:'start'});
  }
  range.addEventListener('input', () => renderTime(sliderYear(Number(range.value)), false));
  range.addEventListener('change', () => chooseTimelineYear(year));
  range.addEventListener('keydown', event => {
    const steps = {ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10};
    if (!(event.key in steps)) return;
    event.preventDefault();
    chooseTimelineYear(year + steps[event.key]);
  });
  $('year-form').addEventListener('submit', event => {
    event.preventDefault();
    chooseTimelineYear(Number(yearJump.value));
  });
  function applyTheme(mode) {
    document.documentElement.dataset.mode = mode;
    applyPeriodColor();
    const button = $('theme-switch');
    const label = mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
    button.textContent = mode === 'light' ? '☾' : '☼';
    button.setAttribute('aria-label',label);
    button.title = label;
    globe.refreshTheme();
    const color = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.querySelector('meta[name=theme-color]').content = color;
  }
  let theme = 'dark';
  try { if (localStorage.getItem('computing-atlas-theme') === 'light') theme = 'light'; } catch {}
  applyTheme(theme);
  $('theme-switch').onclick = () => {
    theme = theme === 'light' ? 'dark' : 'light';
    applyTheme(theme);
    try { localStorage.setItem('computing-atlas-theme',theme); } catch {}
  };

  const normalize = text => String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const searchText = new Map(ordered.map(item => [item.id,normalize([item.title,item.maker,item.year,item.type,item.detail,item.kind,item.location,item.region,...item.tags].join(' '))]));
  const words = value => normalize(value).trim().split(/\s+/).filter(Boolean);
  const match = (item, terms) => terms.every(term => searchText.get(item.id).includes(term));
  const archiveCard = item => `<button type="button" class="archive-card" data-entry="${item.id}"><span class="card-meta">${item.year} · ${item.type}</span><strong>${esc(item.title)}</strong><span class="maker">${esc(item.location)}</span>${badge(item.evidence)}</button>`;
  const tabButtons = (values, group, current) => values.map(value => `<button type="button" data-${group}="${esc(value)}" aria-pressed="${value === current}">${esc(value)}</button>`).join('');
  $('category-tabs').innerHTML = tabButtons(['All entries',...types],'category',category);
  const archiveGrid = $('archive-grid');
  function renderArchive() {
    const terms = words(filters.$query.value);
    const results = ordered.filter(item => (category === 'All entries' || item.type === category)
      && (filters.$era.value === 'all' || eraFor(item.year).id === filters.$era.value)
      && (filters.$evidence.value === 'all' || item.evidence === filters.$evidence.value)
      && (filters.$region.value === 'all' || item.region === filters.$region.value)
      && (!filters.$year.checked || item.year <= year) && (exactYear === null || item.year === exactYear) && match(item,terms));
    $('category-tabs').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.category === category)));
    $('results-count').textContent = results.length ? `Showing ${Math.min(visible,results.length)} of ${results.length} entries` : '0 entries';
    archiveGrid.innerHTML = results.slice(0,visible).map(archiveCard).join('') || '<p class="empty">No matches. Try a broader place, year or keyword.</p>';
    $('load-more').hidden = results.length <= visible;
  }
  const refreshArchive = () => { visible = 12; renderArchive(); };
  for (const field of Object.values(filters)) field.addEventListener(field === filters.$query ? 'input' : 'change', () => { exactYear = null; refreshArchive(); });
  $('load-more').addEventListener('click', () => {
    const firstNew = visible;
    visible += 12;
    renderArchive();
    archiveGrid.children[firstNew]?.focus({preventScroll:true});
  });
  function resetArchive() {
    category = 'All entries';
    exactYear = null;
    filters.$query.value = '';
    filters.$era.value = 'all';
    filters.$evidence.value = 'all';
    filters.$region.value = 'all';
    filters.$year.checked = false;
  }
  const geography = new Map(regions.map(region => [region,ordered.filter(item => item.region === region && item.type !== 'Updates')]));
  $('geography-grid').innerHTML = [...geography].sort((a,b) => {
    if (a[0] === 'Unresolved') return 1;
    if (b[0] === 'Unresolved') return -1;
    return b[1].length - a[1].length || a[0].localeCompare(b[0]);
  }).map(([region,items]) => `<button type="button" class="archive-card geo-card" data-region="${esc(region)}"><span class="card-meta">${items.length} ${items.length === 1 ? 'dossier' : 'dossiers'}</span><strong>${esc(region === 'Distributed' ? 'International and distributed' : region === 'Unresolved' ? 'Origins under research' : region)}</strong><span class="maker">${items.slice(0,3).map(item => esc(item.title)).join(' · ')}</span></button>`).join('');

  const dossier = $('dossier-dialog');
  const searchDialog = $('search-dialog');
  let returnHash = '';
  let avoidRestore = false;
  function relatedTo(item) {
    const related = new Set();
    if (item.parentId) related.add(item.parentId);
    for (const trail of trails) {
      const position = trail.ids.indexOf(item.id);
      if (position >= 0) {
        if (position) related.add(trail.ids[position-1]);
        if (position+1 < trail.ids.length) related.add(trail.ids[position+1]);
      }
    }
    const connections = {
      'bell-labs':['the-transistor','unix','c','mosfet'],'google':['google-search','mapreduce','bigtable','borg','transformer','kubernetes','go'],
      'ibm':['ibm-system-360','fortran','relational-model','ibm-ims','ibm-pc'],'apple':['apple-ii','macintosh','iphone','swift'],
      'xerox-parc':['xerox-alto','ethernet','smalltalk'],'sun-microsystems':['java'],'intel':['intel-4004','mosfet'],
      'amazon':['amazon-store','aws-s3','aws-ec2','aws-lambda'],'nvidia':['geforce-256','cuda','tensor-processing-unit'],
      'microsoft':['windows','ms-dos','microsoft-word','c-sharp','typescript','microsoft-azure'],'cern':['the-first-website','worldwideweb-browser'],
      'anthropic':['claude','model-context-protocol'],'openai':['chatgpt','whisper','transformer'],
      'whatsapp':['websocket','tls'],'xerox-alto':['alto-executive','macintosh'],'kubernetes':['borg','docker'],
      'postgresql':['ingres','sql','relational-model'],'rust':['c','c-plus-plus','mozilla-foundation']
    };
    for (const id of connections[item.id] ?? []) related.add(id);
    for (const [id, targets] of Object.entries(connections)) if (targets.includes(item.id)) related.add(id);
    if (related.size < 4) {
      const neighbors = ordered.filter(other => other.id !== item.id && other.type !== 'Updates' && other.tags.some(tag => item.tags.includes(tag)));
      neighbors.sort((a,b) => Math.abs(a.year-item.year) - Math.abs(b.year-item.year));
      for (const other of neighbors.slice(0, 4 - related.size)) related.add(other.id);
    }
    return [...related].map(id => byId.get(id)).filter(Boolean).slice(0,8);
  }
  function showDossier(id, fromHash = false) {
    const item = byId.get(id);
    if (!item) return;
    if (searchDialog.open) searchDialog.close();
    if (!dossier.open) returnHash = location.hash.startsWith('#entry/') ? '' : location.hash;
    if (!fromHash) history.replaceState(null,'',`#entry/${item.id}`);
    const updates = versions[id] ?? [];
    const relations = relatedTo(item);
    $('dossier-content').innerHTML = `<p class="event-meta"><span>${item.year} / ${item.type.toUpperCase()}</span>${badge(item.evidence)}</p>
      <h2 id="dossier-title">${esc(item.title)}</h2><p class="dossier-maker">${esc(item.maker)} · ${esc(item.kind)}</p><p>${esc(item.detail)}</p>
      <div class="dossier-details"><h3>${item.originInherited ? 'Product origin' : 'Place of origin'}</h3><p>${esc(item.location)}${item.originSource ? ` · ${sourceLink(item.originSource,'Location reference')}` : item.region === 'Unresolved' ? '' : ' · Catalogued location'}${item.originInherited ? '. Individual update location can differ.' : ''}</p>${item.region !== 'Unresolved' ? `<button type="button" class="text-btn" data-region="${esc(item.region)}">Explore this region</button>` : ''}</div>
      ${(notes[id] ?? []).map(([heading,detail]) => `<div class="dossier-details"><h3>${esc(heading)}</h3><p>${esc(detail)}</p></div>`).join('')}
      ${updates.length ? `<div class="dossier-details"><h3>Selected major updates</h3><ul class="version-list">${updates.map(([date,title,detail,status]) => {
        const update = byId.get(`${item.id}-update-${date}-${window.AbCatalogue.slug(title)}`);
        return `<li><span class="milestone-year">${date}</span>${openButton(update,title)} ${badge(status)}<small>${esc(detail)}</small></li>`;
      }).join('')}</ul>${id === 'whatsapp' ? '<p>Voice calls depend on audio codecs, packet transport and signalling. Real-time conversations have to stay intelligible despite delay and packet loss.</p>' : ''}</div>` : ''}
      ${relations.length ? `<div class="dossier-details"><h3>Related dossiers</h3><ul>${relations.map(related => `<li>${openButton(related)} <span class="card-meta">${related.year}</span></li>`).join('')}</ul></div>` : ''}
      <div class="dossier-details"><h3>Evidence</h3>${item.sources.length ? `<ul>${item.sources.map(link => `<li>${sourceLink(link.url,link.label)}</li>`).join('')}</ul>` : '<p>Selected for the prototype archive. A record-specific source is pending.</p>'}</div>
      <div class="dossier-actions"><button type="button" class="button primary" data-show-year="${item.year}">Show on timeline</button><button type="button" class="button outlined" id="copy-dossier">Copy dossier link</button></div><div id="copy-status" aria-live="polite"></div>`;
    if (!dossier.open) dossier.showModal();
    $('dossier-title').tabIndex = -1;
    $('dossier-title').focus({preventScroll:true});
    dossier.scrollTop = 0;
    $('copy-dossier').onclick = async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        $('copy-status').textContent = 'Dossier link copied.';
      } catch {
        $('copy-status').innerHTML = `<label class="sr-only" for="copy-value">Dossier link</label><input class="copy-value" id="copy-value" readonly value="${esc(location.href)}">`;
        $('copy-value').select();
      }
    };
  }
  dossier.addEventListener('close', () => {
    if (!avoidRestore && location.hash.startsWith('#entry/')) history.replaceState(null,'',returnHash || location.pathname + location.search);
    avoidRestore = false;
  });
  function followHash() {
    if (location.hash === '#trivia') { location.replace('trivia.html'); return; }
    if (location.hash.startsWith('#entry/')) showDossier(location.hash.slice(7),true);
    else if (dossier.open) dossier.close();
    const atlasSections = ['', '#top', '#geography', '#timeline'];
    document.querySelectorAll('nav a').forEach(link => link.classList.toggle('nav-current',link.hash === location.hash || (link.hash === '#geography' && atlasSections.includes(location.hash))));
  }
  window.addEventListener('hashchange',followHash);
  function renderSearch() {
    const terms = words($('global-search').value);
    const matches = terms.length ? ordered.filter(item => match(item,terms)).sort((a,b) => score(b) - score(a)) : Object.values(preferred).slice(-7).map(id => byId.get(id));
    function score(item) {
      const matchTitle = normalize(item.title).includes(terms.join(' '));
      return (matchTitle ? 4 : 0) + (item.evidence === 'verified' ? 1 : 0);
    }
    $('search-count').textContent = terms.length ? `${matches.length} matches${matches.length > 14 ? ' · first 14 shown' : ''}` : 'Featured dossiers';
    $('search-results').innerHTML = matches.slice(0,14).map(item => `<button type="button" class="search-result" data-entry="${item.id}"><span>${esc(item.title)} <small class="maker">${esc(item.region)}</small></span><span class="card-meta">${item.year} · ${item.type}</span></button>`).join('');
  }
  function openSearch() { if (!searchDialog.open) { searchDialog.showModal(); renderSearch(); $('global-search').focus(); } }
  $('open-search').addEventListener('click',openSearch);
  $('global-search').addEventListener('input',renderSearch);
  document.addEventListener('keydown',event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT','TEXTAREA','SELECT'].includes(event.target.tagName) && !document.querySelector('dialog[open]')) {
      event.preventDefault();
      openSearch();
    }
  });

  document.addEventListener('click',event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const action = button.dataset;
    if (action.close) $(action.close).close();
    if (action.entry) showDossier(action.entry);
    if (action.year) chooseTimelineYear(Number(action.year));
    if (action.category) { category = action.category; exactYear = null; refreshArchive(); }
    if (action.showYear) {
      avoidRestore = true;
      dossier.close();
      renderTime(Number(action.showYear));
      location.hash = '#timeline';
      $('timeline').scrollIntoView();
    }
    if (action.region || action.yearEntry) {
      if (dossier.open) { avoidRestore = true; dossier.close(); }
      resetArchive();
      if (action.region) filters.$region.value = action.region;
      if (action.yearEntry) { category = action.yearEntry; exactYear = year; }
      refreshArchive();
      location.hash = '#archive';
      $('archive').scrollIntoView();
    }
  });
  for (const dialog of document.querySelectorAll('dialog')) dialog.addEventListener('click',event => { if (event.target === dialog) dialog.close(); });

  $('method-content').innerHTML = `<p>The archive uses selected years for prototypes, papers, company foundations and public releases. Each dossier states which kind of date it uses.</p>
    <p>The timeline includes every year from 1400 through 2025. Space between ticks expands after 1947 to give the more densely documented part of the collection room. Taller ticks mark years with more recorded milestones. Tracks below the globe show recorded events for the selected year.</p>
    <ul><li>${badge('verified')} The core milestone was checked against the linked source.</li><li>${badge('reference')} A relevant reference is linked. Details and dates may still need a claim-by-claim check.</li><li>${badge('research')} The date or attribution awaits a record-specific check.</li><li>${badge('illustrative')} A simplified architecture, experiment or demonstration.</li></ul>
    <p>Origin refers to where the work began, where the machine was made or where an organization was founded. Known multi-site origins are shown together. A linked source in the location section supports the location. Other locations are provisional catalogue metadata.</p>
    <p>Trails are editorial paths through related techniques. The 100 software choices include applications, operating systems and developer tools. Product updates cover selected releases.</p>
    <p>For cross-checking early machines and key claims, consult ${sourceLink('https://www.computerhistory.org/timeline/computers/','Computer History Museum')}, ${sourceLink('https://www.ibm.com/history/relational-database','IBM’s relational database history')}, and ${sourceLink('https://arxiv.org/abs/1706.03762','the original Transformer paper')}. Map-first exploration and changing palettes draw inspiration from ${sourceLink('https://palimpsest.world/','Palimpsest')}. Both projections show present-day coastlines from Natural Earth and approximate pins for geocoded origins. The regional index also includes records with broad or distributed locations.</p>`;
  $('open-method').onclick = () => $('method-dialog').showModal();
  $('trails-grid').innerHTML = trails.map(trail => `<article class="trail-card"><h3>${esc(trail.title)}</h3><p>${esc(trail.intro)}</p><ol>${trail.ids.map(id => byId.has(id) ? `<li>${openButton(byId.get(id))}</li>` : '').join('')}</ol></article>`).join('');
  $('trail-picker').insertAdjacentHTML('beforeend',trails.map((trail,index) => `<option value="${index}">${esc(trail.title)}</option>`).join(''));
  let trailIndex = 0;
  function showTrailStop(index) {
    const chosen = $('trail-picker').value;
    $('trail-nav').hidden = chosen === '';
    $('trail-note').hidden = chosen === '';
    if (chosen === '') { globe.setTrail([]); return; }
    const stops = trails[Number(chosen)].ids.map(id => byId.get(id)).filter(Boolean);
    trailIndex = Math.min(stops.length-1,Math.max(0,index));
    const stop = stops[trailIndex];
    renderTime(stop.year);
    globe.setTrail(stops.map(entry => entry.id));
    globe.focusEntry(stop.id);
    $('trail-position').innerHTML = `Stop ${trailIndex+1} of ${stops.length} · ${openButton(stop)}`;
    $('trail-back').disabled = trailIndex === 0;
    $('trail-next').disabled = trailIndex === stops.length-1;
  }
  $('trail-picker').onchange = () => showTrailStop(0);
  $('trail-back').onclick = () => showTrailStop(trailIndex-1);
  $('trail-next').onclick = () => showTrailStop(trailIndex+1);
  $('facts-grid').innerHTML = facts.map(fact => `<details class="fact"><summary>${esc(fact.title)}</summary><p class="card-meta">${esc(fact.verdict)}</p><p>${esc(fact.text)}</p>${openButton(byId.get(fact.id),'Related dossier')} ${fact.url ? sourceLink(fact.url,'Source') : ''}</details>`).join('');

  const machineDefinitions = {
    'Automatic and programmable':['z3','The Z3 executed instructions automatically using relays and a program supplied on punched film. Relays move mechanically to open or close electrical contacts.'],
    'Special-purpose electronic':['colossus','Colossus used electronic valves for speed and was configurable for a specific task. The Atanasoff–Berry Computer also used electronics for a specialized numerical task, with a different approach to programmability.'],
    'General-purpose electronic':['eniac','ENIAC could be reconfigured to solve different types of numerical problems. Programs initially depended on manually set switches and cable connections.'],
    'Electronic stored program':['manchester-baby','Manchester Baby read program instructions from electronic memory. Changing the stored data could change which instructions the machine executed. EDSAC later made this idea practical for Cambridge researchers.']
  };
  function showMachine(definition) {
    const [id,detail] = machineDefinitions[definition];
    const item = byId.get(id);
    $('first-tabs').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.machine === definition)));
    $('first-detail').innerHTML = `<strong>${item.title} · ${item.year}</strong><p>${detail}</p>${openButton(item,'Read the historical dossier')}`;
  }
  $('first-tabs').innerHTML = tabButtons(Object.keys(machineDefinitions),'machine','Automatic and programmable');
  $('first-tabs').onclick = event => { if (event.target.dataset.machine) showMachine(event.target.dataset.machine); };
  showMachine('Automatic and programmable');

  /* Experiences */
  const scenarios = {
    'Retail checkout': {
      summary:'You click View order after checkout. Follow order #8421 until its status appears on screen.',
      action:'View order', host:'shop.example.com', request:'GET /api/orders/8421',
      payload:'{"id":8421,"status":"confirmed"}', result:'Order #8421 · Confirmed',
      input:'The order ID and the session already on your device.',
      ui:'The click handler shows a loading state and asks for order #8421. The API must check that the signed-in user can view it.',
      edge:'The order status is personalized. The edge forwards this request to the origin using a route that bypasses the shared CDN cache.',
      api:'The service validates the order ID, checks the session and verifies that the account can read this order. It passes the order ID to its data layer.',
      bytes:'The database page containing the row for order #8421.',
      physical:'Decoded text bytes for confirmed: 63 6F 6E 66 69 72 6D 65 64',
      render:'The app parses the JSON and replaces the loading state with an order status. The browser lays out and paints the new text.',
      service:['Cache','Database'], side:'Event queue'
    },
    'Video streaming': {
      summary:'You click Play. Follow one media segment on an edge cache miss, from the player to storage and back.',
      action:'Play', host:'video.example.com', request:'GET /media/film-12/seg-0042.m4s',
      payload:'HTTP 200 · video/mp4 · compressed segment bytes', result:'Decoded video frames and audio',
      input:'A viewer selects film #12 and presses Play.',
      ui:'The player loads a manifest listing media segments. It requests the next segment of a supported quality and buffers incoming data.',
      edge:'The edge looks up this segment by its cache key. A hit returns its bytes from the edge. In this walkthrough the segment is missing, so the edge requests it from the origin.',
      api:'The origin checks any access rules for this media and maps the segment URL to an object key its media service can read.',
      bytes:'The blocks holding the requested media segment.',
      physical:'Example segment header bytes: 00 00 00 18 73 74 79 70',
      render:'The player passes compressed bytes to audio and video decoders. The compositor presents the decoded frames on screen and the player sends audio samples to the audio device.',
      service:['Object storage'], side:'Event queue'
    },
    'AI assistant': {
      summary:'You click Send and follow a prompt to the model’s accelerator memory, then watch a reply stream back.',
      action:'Send', host:'assistant.example.com', request:'POST /api/chat',
      payload:'event: delta\ndata: {"text":"A transistor"}',
      result:'A transistor…',
      input:'The typed message “How does a transistor work?” and the current conversation.',
      ui:'The click handler submits the message and adds an empty answer area. The app will fill it as partial text arrives.',
      edge:'The edge routes the personalized streaming request to the service. The shared CDN cache can still serve public assets such as scripts.',
      api:'The API checks the session and request limits, validates the message and sends the prompt to the model service. This example also includes document retrieval.',
      bytes:'A block of model weights already in accelerator memory, plus intermediate values created during inference.',
      physical:'Example weight encoding · FP16 value 0.5 → bit pattern 0x3800',
      render:'The browser parses each streamed update and appends its text to the answer. The rendering engine lays out the changed text and paints it for the next frame.',
      service:['Retrieval','Model inference'], side:'Tool integration'
    }
  };
  const stages = {
    'UI click': {
      description:example => `You press “${example.action}”. The page turns a human action into a request.`,
      handoff:example => [example.input,example.ui,'The browser receives a request to fetch data from the service.'],
      sample:example => example.request, history:['javascript','the-first-website']
    },
    Browser: {
      description:() => 'The browser works out what to fetch and whether it can use anything it already has.',
      handoff:example => [`An HTTPS request addressed to ${example.host}.`,'The browser parses the URL and checks for a reusable response or connection. The example needs a fresh connection, so it asks for an address.','The hostname goes to the browser or operating system’s DNS resolver. The HTTP method, path and payload stay with the request.'],
      sample:example => `Hostname  ${example.host}\nRequest   ${example.request}`,
      sources:[['WHATWG Fetch Standard','https://fetch.spec.whatwg.org/']], history:['the-first-website','javascript','css']
    },
    DNS: {
      description:() => 'The Domain Name System turns the hostname into an IP address the browser can connect to.',
      handoff:example => [`The hostname ${example.host}. The example asks for IPv4 (A) and IPv6 (AAAA) records.`,'The client checks for a cached answer. When needed, a recursive resolver follows referrals to the DNS server responsible for the name.','One or more candidate IP addresses. The browser can now open an HTTPS connection to a reachable address.'],
      interaction:'dns', sources:[['IETF DNS specification','https://www.rfc-editor.org/rfc/rfc1034']], history:['dns','tcp-ip']
    },
    'TLS / HTTP': {
      description:() => 'The browser connects to an address from DNS while keeping the original hostname for HTTPS.',
      handoff:example => [`A candidate address and the name ${example.host}.`,'The browser checks the server certificate against the hostname and establishes encryption with TLS. It sends the HTTP request inside the protected connection.','The edge receives the method, path, headers and any body by reading the HTTP request after TLS termination.'],
      sample:example => `Connect to 192.0.2.24:443 (example IPv4)\nHost: ${example.host}\n${example.request}`,
      sources:[['TLS 1.3 specification','https://www.rfc-editor.org/rfc/rfc8446'],['HTTP semantics','https://www.rfc-editor.org/rfc/rfc9110']], history:['tls','http-3']
    },
    'CDN / edge': {
      description:() => 'A network entry point near the viewer can handle connection security, traffic rules and cached content.',
      handoff:example => [example.request,example.edge,'This example proceeds to the origin. A usable edge cache hit can return the response directly to the browser.'],
      sample:example => example.action === 'Play' ? 'Edge cache: MISS → fetch media segment from origin' : 'Shared edge cache: bypass → forward personalized request',
      history:['content-delivery-networks','http-3']
    },
    'Load balancer': {
      description:() => 'The origin has multiple instances that can process requests.',
      handoff:example => [`An origin-bound request for ${example.host}.`,'The router considers its upstreams and sends the request to an available instance. Health checks help it avoid instances that cannot serve traffic.','A selected service instance receives the request.'],
      sample:() => 'Instance 01 · unhealthy\nInstance 02 · healthy → selected', history:['aws-ec2','kubernetes']
    },
    'Application API': {
      description:() => 'Application code applies the service’s rules and decides which work to do.',
      handoff:example => [example.request,example.api,`A call into the next service in this example: ${example.service[0].toLowerCase()}.`],
      history:['rest','graphql','oauth-2-0']
    },
    Cache: {
      description:() => 'An application cache can answer repeated reads quickly after access has been checked.',
      handoff:() => ['A key for the previously authorized order.','The service checks for a fresh cached status. This example follows a miss, so the order service queries the database.','A database read for order #8421. On a hit, the cached status is available immediately.'],
      sample:() => 'GET order:8421:status\n→ MISS', history:['redis','content-delivery-networks']
    },
    Database: {
      description:() => 'The request narrows down to one row and one field.',
      handoff:() => ['An order ID, an account ID and a query for the status field.','An index can locate the matching row. PostgreSQL stores table data in pages. The database can use a page in memory or request it from storage.','The value confirmed from the status field of the matching row.'],
      sample:() => 'SELECT status FROM orders\nWHERE id = 8421 AND account_id = $1;\n→ confirmed',
      sources:[['PostgreSQL page layout','https://www.postgresql.org/docs/current/storage-page-layout.html']], history:['relational-model','postgresql','cap-theorem']
    },
    'Object storage': {
      description:() => 'The video segment is stored as an object, with a key that identifies its bytes.',
      handoff:() => ['The object key film-12/seg-0042.m4s.','The storage service finds the object and reads the requested data. Depending on its caches, it can use memory or read from persistent storage.','Compressed bytes travel back through the edge. A cacheable response can be reused at the edge on later requests.'],
      sample:() => 'Object key  film-12/seg-0042.m4s\nResult      compressed media bytes',
      sources:[['Amazon S3 GetObject reference','https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html']], history:['aws-s3','ibm-ramac']
    },
    Retrieval: {
      description:() => 'Some assistants retrieve documents to give the model relevant context.',
      handoff:() => ['The question “How does a transistor work?”','A retrieval service searches an index for relevant passages. The application can add excerpts to the text supplied to the model.','A prompt with the user’s question and optional document excerpts.'],
      sample:() => 'Question: How does a transistor work?\nRetrieved passage: A transistor can act as a switch…',
      history:['retrieval-augmented-generation','relational-model']
    },
    'Model inference': {
      description:() => 'A trained model predicts tokens using the prompt, weights and intermediate state.',
      handoff:() => ['The combined prompt, split into token IDs.','An accelerator reads blocks of model weights from memory and performs matrix operations. The model and decoding logic produce output tokens in sequence.','New tokens that the service decodes to text and can stream as updates.'],
      sample:() => 'Prompt tokens → accelerator operations → new token → text update',
      sources:[['CUDA programming guide','https://docs.nvidia.com/cuda/cuda-c-programming-guide/']], history:['transformer','vllm-pagedattention','cuda']
    },
    'Memory & device I/O': {
      description:() => 'A logical record, media segment or model parameter becomes a set of bytes accessed by hardware.',
      handoff:example => [example.bytes,'A processor can get bytes from on-chip caches or ask a memory controller for RAM. A storage read can use an SSD controller to fetch blocks and transfer them into RAM. Accelerators have their own memory hierarchy.','The responsible controller accesses memory or storage and makes the bytes available to the processor or accelerator.'],
      sample:example => example.action === 'Send' ? 'Accelerator cache → HBM on a cache miss' : 'CPU cache → RAM; if requested data must be fetched from disk, SSD → RAM',
      history:['virtual-memory','ibm-ramac','cuda']
    },
    'Physical cells': {
      description:() => 'Zoom all the way in. An electrical state inside a cell represents one or more bits.',
      handoff:example => [example.bytes,'A memory or storage chip selects a group of cells, senses their electrical states and turns those signals into digital values.','A group of bits becomes bytes. Controllers and software assemble and interpret them as records, media or model data.'],
      sample:example => example.physical, interaction:'cells',
      sources:[['Micron DRAM read diagram','https://www.micron.com/content/dam/micron/educatorhub/intro-to-memory/micron-intro-to-memory-presentation.pdf#page=53'],['Micron SSD overview','https://www.micron.com/about/micron-glossary/solid-state-drives']], history:['the-transistor','virtual-memory','ibm-ramac']
    },
    'Response on the wire': {
      description:() => 'The service sends data back over the HTTPS connection. An edge or proxy can relay it.',
      handoff:example => ['Bytes ready to return to the viewer.','The service encodes its output as an HTTP response. It can send a complete message, a media segment or successive stream updates.','The browser receives response headers and a body or stream, then hands them to the page or player.'],
      sample:example => example.payload,
      sources:[['HTTP semantics','https://www.rfc-editor.org/rfc/rfc9110']], history:['tcp-ip','http-3']
    },
    'Back on screen': {
      description:() => 'The data becomes something you can see or hear.',
      handoff:example => [example.payload,example.render,'The compositor submits a frame for display. Display electronics drive the pixels you see.'],
      sample:example => example.result,
      sources:[['Chromium browser rendering walkthrough','https://developer.chrome.com/blog/inside-browser-part3']], history:['css','javascript']
    },
    'Event queue': {
      description:() => 'Some related work can happen independently of the user-facing response.',
      handoff:example => [example.action === 'Play' ? 'A playback-started event.' : 'An order-viewed event.','A producer submits the event to a queue or log. A separate worker can consume it later and update analytics or another system.','An event available to background workers.'],
      history:['apache-kafka','aws-lambda']
    },
    'Tool integration': {
      description:() => 'An assistant may use a tool if the task calls for it and the integration permits it.',
      handoff:() => ['A proposed tool call with structured arguments.','The application checks access, asks for confirmation when required and invokes the tool. A simple question can be answered without a tool.','A tool result the assistant may use as additional context.'],
      history:['model-context-protocol','oauth-2-0']
    },
    Observability: {
      description:() => 'The system can record timings and errors while the request is being handled.',
      handoff:() => ['A trace identifier and signals from individual services.','Telemetry can link service spans and capture durations, response codes and errors. An operator can see which stage took longest.','Trace, metric or log entries for an operator’s tools.'],
      history:['google-dapper','opentelemetry']
    },
    Deployment: {
      description:() => 'The service version is shipped before the browser sends its request.',
      handoff:() => ['A change to the application source code.','Continuous integration runs checks and builds a release. A rollout puts that release on service instances.','Running instances a load balancer can route to.'],
      history:['git','terraform','docker','kubernetes']
    }
  };
  const dnsModes = ['Cold lookup','Resolver cache hit','Device cache hit'];
  const cellModes = ['RAM (DRAM)','SSD (NAND flash)'];
  let scenario = 'Retail checkout';
  let stage = 'UI click';

  function journeyPhases() {
    const example = scenarios[scenario];
    return [
      ['Your device',['UI click','Browser']],
      ['Across the network',['DNS','TLS / HTTP','CDN / edge','Load balancer']],
      ['Inside the service',['Application API',...example.service]],
      ['Down to the hardware',['Memory & device I/O','Physical cells']],
      ['The way back',['Response on the wire','Back on screen']],
      ['Related processes',[example.side,'Observability','Deployment']]
    ];
  }

  function renderDns(mode) {
    const host = scenarios[scenario].host;
    const coldTrace = [
      ['Browser / device','The device has no fresh address and asks its recursive resolver.'],
      ['Root name server','The resolver starts here. The root refers it to name servers for .com.'],
      ['.com name server','The resolver asks a .com server, which refers it to the authoritative name servers for example.com.'],
      ['Authoritative name server',`The resolver asks for ${host}. The authoritative server returns example A and AAAA records with a 300-second time to live.`],
      ['Recursive resolver','It sends the records back to the device and caches them for reuse.'],
      ['Browser','It now has candidate IP addresses and can open an HTTPS connection. The original hostname is still used for HTTPS.']
    ];
    const traces = {
      'Cold lookup':coldTrace,
      'Resolver cache hit':[coldTrace[0],['Recursive resolver','A previous lookup left a fresh copy. The resolver returns it with an example 240 seconds remaining without contacting the root, .com or authoritative servers.'],coldTrace.at(-1)],
      'Device cache hit':[['Browser / device','A fresh answer is already on the device with an example 180 seconds remaining. No query leaves the device.'],coldTrace.at(-1)]
    };
    const ttl = {'Cold lookup':300,'Resolver cache hit':240,'Device cache hit':180}[mode];
    $('journey-variant').innerHTML = `<ol class="journey-trace">${traces[mode].map(([actor,detail],i) =>
      `<li><span class="journey-trace-num" aria-hidden="true">${i+1}</span><div><strong>${esc(actor)}</strong><p>${esc(detail)}</p></div></li>`
    ).join('')}</ol>
      <div class="journey-sample"><h4>Address records returned to the browser</h4><pre>${esc(`${host}  A     192.0.2.24\n${host}  AAAA  2001:db8::24\nRemaining TTL: ${ttl} seconds`)}</pre></div>
      <p class="journey-note">Sample host and addresses for documentation. This simulation uses no live DNS lookups.</p>`;
  }

  function renderCells(mode) {
    const ram = scenario === 'AI assistant'
      ? 'High Bandwidth Memory (HBM) is a form of DRAM used by some accelerators. When a block of weights is needed from HBM, row circuitry senses the tiny charge changes in many cells and the controller sends the resulting bits to the accelerator’s memory hierarchy.'
      : 'A DRAM cell uses a transistor and capacitor. Activating a row connects its cells to bit lines. Sense amplifiers turn tiny voltage changes into bits, and the memory controller delivers the requested bytes.';
    const flash = scenario === 'AI assistant'
      ? 'When model weights have to be loaded from an SSD, its controller reads NAND pages by sensing the cells’ threshold voltages. The model’s data is loaded into working memory for inference.'
      : 'If the data must be read from an SSD, its controller maps the logical block to flash pages. It senses NAND cells’ threshold voltages and uses error correction to recover the data before returning bytes to the host.';
    $('journey-variant').innerHTML = `<strong>${mode === cellModes[0] ? 'Charge in a capacitor' : 'Charge shifts a transistor’s threshold voltage'}</strong><p>${esc(mode === cellModes[0] ? ram : flash)}</p>`;
  }

  function renderStage() {
    const example = scenarios[scenario];
    const steps = journeyPhases().slice(0,-1).flatMap(([,names]) => names);
    const stepIndex = steps.indexOf(stage);
    const current = stages[stage];
    const modes = current.interaction === 'dns' ? dnsModes : cellModes;
    $('request-path').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.stage === stage)));
    $('journey-position').textContent = stepIndex < 0 ? 'Related process' : `Step ${stepIndex+1} of ${steps.length}`;
    $('journey-prev').disabled = stepIndex <= 0;
    $('journey-next').disabled = stepIndex === steps.length-1;
    $('journey-prev').dataset.stage = steps[stepIndex-1] || '';
    $('journey-next').dataset.stage = steps[stepIndex+1] || '';
    $('journey-next').textContent = stepIndex < 0 ? 'Start journey →' : 'Next →';
    const labels = ['Receives','Does','Hands off'];
    const links = [
      ...(current.sources || []).map(([label,url]) => sourceLink(url,label)),
      ...current.history.map(id => byId.get(id)).filter(Boolean).map(entry => openButton(entry))
    ];
    $('stage-detail').innerHTML = `
      <h3 id="journey-stage-title" tabindex="-1">${esc(stage)}</h3>
      <p class="journey-description">${esc(current.description(example))}</p>
      <dl class="journey-handoff">${current.handoff(example).map((part,i) =>
        `<div><dt>${labels[i]}</dt><dd>${esc(part)}</dd></div>`
      ).join('')}</dl>
      ${current.sample ? `<div class="journey-sample"><h4>Example data</h4><pre>${esc(current.sample(example))}</pre></div>` : ''}
      ${current.interaction ? `<div class="journey-extras">
        <h4 id="journey-options-label">${current.interaction === 'dns' ? 'Try a DNS lookup' : 'Compare memory and storage cells'}</h4>
        <div class="filter-bar" id="journey-options" role="group" aria-labelledby="journey-options-label">${tabButtons(modes,'variant',modes[0])}</div>
        <div id="journey-variant" class="journey-variant" aria-live="polite"></div>
      </div>` : ''}
      <div class="journey-links" aria-label="Sources and historical dossiers">${links.join('')}</div>`;
    if (current.interaction) {
      const renderVariant = current.interaction === 'dns' ? renderDns : renderCells;
      const options = $('journey-options');
      renderVariant(modes[0]);
      options.onclick = event => {
        const mode = event.target.closest('button')?.dataset.variant;
        if (!mode) return;
        options.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.variant === mode)));
        renderVariant(mode);
      };
    }
  }

  function renderScenario() {
    $('scenario-tabs').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.scenario === scenario)));
    $('journey-summary').textContent = scenarios[scenario].summary;
    let number = 0;
    const phases = journeyPhases();
    $('request-path').innerHTML = phases.map(([phase,names],phaseIndex) => `<div class="journey-phase">
      <h3>${esc(phase)}</h3><ol>${names.map(name => `<li><button type="button" class="journey-step" data-stage="${esc(name)}"><span class="journey-step-num" aria-hidden="true">${phaseIndex === phases.length-1 ? '·' : String(++number).padStart(2,'0')}</span><span>${esc(name)}</span></button></li>`).join('')}</ol>
    </div>`).join('');
    renderStage();
  }

  function selectStage(button, fromPath = false) {
    if (!button?.dataset.stage) return;
    stage = button.dataset.stage;
    renderStage();
    const panel = $('stage-detail').parentElement;
    if (fromPath && (matchMedia('(max-width: 760px)').matches || panel.getBoundingClientRect().top < 76)) {
      panel.scrollIntoView({block:'start'});
    }
    if (button.disabled) $('journey-stage-title').focus({preventScroll:true});
  }
  $('scenario-tabs').innerHTML = tabButtons(Object.keys(scenarios),'scenario',scenario);
  $('scenario-tabs').onclick = event => {
    const selected = event.target.closest('button')?.dataset.scenario;
    if (selected) { scenario = selected; stage = 'UI click'; renderScenario(); }
  };
  $('request-path').onclick = event => selectStage(event.target.closest('button'),true);
  $('journey-choose').onclick = () => {
    const active = $('request-path').querySelector('[aria-pressed=true]');
    active.focus({preventScroll:true});
    active.scrollIntoView({block:'center'});
  };
  $('journey-prev').onclick = event => selectStage(event.currentTarget);
  $('journey-next').onclick = event => selectStage(event.currentTarget);
  const layers = {'Compute':'the-transistor','Operating systems':'unix','Memory':'virtual-memory','Storage':'ibm-ramac','Databases':'relational-model','Networking':'tcp-ip','Security':'tls','Virtualization':'vmware','Distributed systems':'cap-theorem','Cloud':'aws-ec2','Data engineering':'mapreduce','Observability':'opentelemetry','AI infrastructure':'cuda','Agent infrastructure':'model-context-protocol'};
  $('infra-list').innerHTML = Object.entries(layers).map(([name,id]) => `<button type="button" class="node" data-entry="${id}">${name}</button>`).join('');

  const labs = ['Logic gates','Scale a website','ELIZA','VisiCalc','Early web','DOS terminal','Query a table'];
  const rates = [10,100,1000,10000,100000,1000000];
  $('lab-tabs').innerHTML = tabButtons(labs,'lab',labs[0]);
  function renderLab(which) {
    $('lab-tabs').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lab === which)));
    const holder = $('lab-content');
    const content = {
      'Logic gates': `<h3>Build a logic gate</h3><p>A gate combines two binary inputs into one output. Change the gate or toggle an input.</p><div class="lab-fields"><label>Gate <select id="gate"><option>AND</option><option>OR</option><option>XOR</option><option>NAND</option></select></label><label class="check"><input type="checkbox" id="bit-a"> Input A</label><label class="check"><input type="checkbox" id="bit-b"> Input B</label><output id="gate-out" aria-live="polite"></output></div>${openButton(byId.get('the-transistor'),'Transistor dossier')}`,
      'Scale a website': `<h3>Scale a website</h3><p>Increase demand to see how capacity changes in a simple model with 1,000 requests per second per instance.</p><div class="lab-fields"><label for="load">Traffic</label><input id="load" type="range" min="0" max="5" step="1" value="2"><output id="scale-out" aria-live="polite"></output></div><p id="scale-notes"></p>${openButton(byId.get('aws-ec2'),'EC2 dossier')}`,
      'ELIZA': `<h3>A rule-based conversation</h3><p>This ELIZA-inspired model matches phrases against a small set of handwritten patterns.</p><pre id="eliza-log" class="terminal" role="log">ELIZA: How do you do? What would you like to talk about?</pre><form id="eliza-form"><label class="sr-only" for="eliza-in">Message to ELIZA</label><input id="eliza-in" maxlength="180" required placeholder="I feel curious"><button class="button primary">Send</button></form>${openButton(byId.get('eliza'),'ELIZA dossier')}`,
      'VisiCalc': `<h3>A spreadsheet that recalculates</h3><p>Change units or price to see a tiny, VisiCalc-inspired sheet update every formula that depends on them.</p><table class="demo-table"><thead><tr><th scope="col">Cell</th><th scope="col">Meaning</th><th scope="col">Value</th></tr></thead><tbody><tr><th scope="row">A1</th><td>Units</td><td><input id="sheet-units" aria-label="Units in A1" type="number" min="0" max="100000" value="12"></td></tr><tr><th scope="row">A2</th><td>Price</td><td><input id="sheet-price" aria-label="Price in A2" type="number" min="0" max="100000" step="0.01" value="6.50"></td></tr><tr><th scope="row">A3</th><td>=A1×A2</td><td><output id="sheet-out" aria-live="polite"></output></td></tr></tbody></table>${openButton(byId.get('visicalc'),'VisiCalc dossier')}`,
      'Early web': `<h3>Documents with links</h3><p>Choose a link in this miniature early Web. Each page is a small document connected to another.</p><div class="terminal" id="web-page"></div>${openButton(byId.get('the-first-website'),'First website dossier')} · ${sourceLink('https://info.cern.ch/','Visit CERN’s original website archive')}`,
      'DOS terminal': `<h3>Use a DOS-style prompt</h3><p>Try HELP, DIR, CD DOCS, TYPE README.TXT or CLS in a simulated local file system.</p><pre id="dos-log" class="terminal" role="log">ABSTRACTIONS DOS DEMO\nC:\\&gt;</pre><form id="dos-form"><label class="sr-only" for="dos-in">DOS command</label><input id="dos-in" maxlength="72" required spellcheck="false" autocomplete="off" placeholder="DIR"><button class="button primary">Run command</button></form>${openButton(byId.get('ms-dos'),'MS-DOS dossier')}`,
      'Query a table': `<h3>Think in rows and columns</h3><p>Choose a year threshold. This demonstration runs a fixed query against a small, bundled sample.</p><label for="sql-year">From year </label><select id="sql-year"><option>1940</option><option>1960</option><option selected>1970</option><option>1990</option></select><pre class="terminal" id="sql-view"></pre>${openButton(byId.get('sql'),'SQL dossier')}`
    };
    holder.innerHTML = `<div class="lab-card">${content[which]}</div>`;
    const updateGate = () => {
      const a = $('bit-a').checked, b = $('bit-b').checked;
      const results = {AND:a && b,OR:a || b,XOR:a !== b,NAND:!(a && b)};
      $('gate-out').textContent = `${Number(a)} ${$('gate').value} ${Number(b)} = ${Number(results[$('gate').value])}`;
    };
    const updateScale = () => {
      const load = rates[$('load').value];
      const instances = Math.ceil(load / 1000);
      $('scale-out').textContent = `${load.toLocaleString()} req/s · ${instances.toLocaleString()} minimum ${instances === 1 ? 'instance' : 'instances'}`;
      $('scale-notes').textContent = load <= 1000 ? 'One instance handles the modelled load. A spare can improve availability.' : load < 100000 ? 'A load balancer can distribute requests. Caching can reduce origin traffic.' : 'Consider regional routing, caching, data partitioning and spare capacity for failures.';
      $('load').setAttribute('aria-valuetext',`${load.toLocaleString()} requests per second`);
    };
    function appendLog(log, text) {
      log.textContent += text;
      log.scrollTop = log.scrollHeight;
    }
    if (which === 'Logic gates') { holder.oninput = updateGate; updateGate(); }
    else if (which === 'Scale a website') { holder.oninput = updateScale; updateScale(); }
    else if (which === 'VisiCalc') {
      const compute = () => $('sheet-out').textContent = (Math.max(0,Number($('sheet-units').value)) * Math.max(0,Number($('sheet-price').value))).toLocaleString('en-US',{style:'currency',currency:'USD'});
      holder.oninput = compute; compute();
    } else if (which === 'ELIZA') {
      $('eliza-form').onsubmit = event => {
        event.preventDefault();
        const input = $('eliza-in');
        const text = input.value.trim().replace(/[.!?]+$/,'');
        if (!text) return;
        const feeling = text.match(/\bi feel (.+)/i);
        const desire = text.match(/\bi want (.+)/i);
        let reply = 'Can you tell me a little more?';
        if (feeling) reply = `What led you to feel ${feeling[1]}?`;
        else if (desire) reply = `What would it mean to have ${desire[1]}?`;
        else if (/\b(computer|software|robot)\b/i.test(text)) reply = 'What comes to mind when you think about computers?';
        else if (/\b(hello|hi)\b/i.test(text)) reply = 'Hello. What is on your mind?';
        appendLog($('eliza-log'),`\nYOU: ${text}\nELIZA: ${reply}`);
        input.value = '';
      };
    } else if (which === 'Early web') {
      const pages = {
        Home:['A collection of linked documents','Documents live at addresses. Follow a link to retrieve a different one.','Hypertext','HTTP'],
        Hypertext:['Hypertext','A link connects part of one document to another address. This is the core idea behind browsing.','Home','HTTP'],
        HTTP:['HTTP','A browser asks a server for a resource. The server replies with a status and, often, a document.','Home','Hypertext']
      };
      const showPage = key => {
        const [title,text,...links] = pages[key];
        $('web-page').innerHTML = `<strong>${title}</strong><p>${text}</p>${links.map(link => `<button type="button" class="text-btn" data-web="${link}">${link}</button>`).join(' · ')}`;
      };
      $('web-page').onclick = event => { if (event.target.dataset.web) showPage(event.target.dataset.web); };
      showPage('Home');
    } else if (which === 'DOS terminal') {
      let directory = '';
      $('dos-form').onsubmit = event => {
        event.preventDefault();
        const input = $('dos-in');
        const command = input.value.trim().toUpperCase().replace(/\s+/g,' ');
        if (!command) return;
        const [verb,argument] = command.split(' ');
        const log = $('dos-log');
        const files = directory ? 'README.TXT    ATLAS.TXT' : 'DOCS <DIR>    HISTORY.TXT';
        let response = 'Bad command or file name';
        if (verb === 'HELP') response = 'Commands: DIR, CD DOCS, CD .., TYPE filename, CLS';
        if (verb === 'DIR') response = files;
        if (verb === 'CD' && argument === 'DOCS' && !directory) { directory = 'DOCS'; response = ''; }
        if (verb === 'CD' && (argument === '..' || argument === '\\')) { directory = ''; response = ''; }
        if (verb === 'TYPE') {
          const filesText = directory ? {'README.TXT':'Welcome to the DOS experiment.','ATLAS.TXT':'Try the archive to learn about the IBM PC.'} : {'HISTORY.TXT':'The original IBM PC shipped in 1981.'};
          response = filesText[argument] ?? 'File not found';
        }
        if (verb === 'CLS') log.textContent = `C:\\${directory}>`;
        else appendLog(log,` ${command}\n${response ? response+'\n' : ''}C:\\${directory}>`);
        input.value = '';
      };
    } else if (which === 'Query a table') {
      const query = () => {
        const threshold = Number($('sql-year').value);
        const examples = ['manchester-baby','ibm-system-360','intel-4004','ibm-pc','worldwideweb-browser','transformer'].map(id => byId.get(id));
        $('sql-view').textContent = `SELECT year, milestone FROM sample\nWHERE year >= ${threshold} ORDER BY year;\n\n${examples.filter(entry => entry.year >= threshold).map(entry => `${entry.year}  ${entry.title}`).join('\n')}`;
      };
      $('sql-year').onchange = query;
      query();
    }
    if (which !== 'Logic gates' && which !== 'Scale a website' && which !== 'VisiCalc') holder.oninput = null;
  }
  $('lab-tabs').onclick = event => { if (event.target.dataset.lab) renderLab(event.target.dataset.lab); };
  renderScenario();
  renderLab(labs[0]);
  renderTime(yearFromUrl >= minYear && yearFromUrl <= maxYear ? yearFromUrl : year);
  renderArchive();
  followHash();
})();
