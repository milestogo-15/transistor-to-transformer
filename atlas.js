(() => {
  const {dataset, versions, trails, facts, notes} = window.AbCatalogue;
  const byId = new Map(dataset.map(item => [item.id, item]));
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const types = ['Apps','Hardware','Languages','Infrastructure','Organizations','Updates'];
  const evidenceText = {verified:'Verified',reference:'Reference linked',research:'Research pending',illustrative:'Illustrative'};
  const eras = [
    {id:'early',start:1400,jump:1455,short:'Early instruments',name:'Instruments and printing',color:'#ffe14a'},
    {id:'mechanical',start:1642,jump:1642,short:'Mechanical origins',name:'Mechanical and relay origins',color:'#ffab5e'},
    {id:'silicon',start:1947,jump:1947,short:'Silicon age',name:'The silicon age',color:'#b8ff5c'},
    {id:'personal',start:1977,jump:1984,short:'Personal computing',name:'The personal computing era',color:'#ff9be6'},
    {id:'web',start:1990,jump:1995,short:'The open web',name:'The open web',color:'#8fd8ff'},
    {id:'cloud',start:2006,jump:2006,short:'Cloud & mobile',name:'Cloud and mobile',color:'#4ff5d2'},
    {id:'ai',start:2017,jump:2017,short:'The AI era',name:'The AI era',color:'#ffffff'}
  ];
  const eraFor = year => eras.findLast(era => year >= era.start) ?? eras[0];
  // Year, name, colour on the blue page, colour on the yellow page.
  const centuryColors = [
    [1400,'Gold and lapis','#ffe14a','#1f1fb8'],[1500,'Mariner’s indigo','#c3ccff','#2f2fa8'],
    [1600,'Engraver’s copper','#ffb066','#962d00'],[1700,'Machine brass','#ffd21f','#6b4700'],
    [1800,'Cyanotype blue','#6fe0ff','#0a4a8f'],[1900,'Oxidized copper','#5ff0c0','#00563f'],
    [1910,'Etched copper','#ffb570','#8f3300'],[1920,'Bakelite pink','#ffb0dc','#a3005c'],
    [1930,'Relay amber','#ffc933','#7a3f00'],[1940,'Instrument phosphor','#b8ff5c','#2f5a00'],
    [1950,'Switchboard turquoise','#4df0e6','#005a5a'],[1960,'Mainframe orange','#ffb266','#962a00'],
    [1970,'Terminal green','#7dff7a','#0b5c12'],[1980,'Arcade magenta','#ffa8ea','#a3006e'],
    [1990,'Browser cobalt','#8fd8ff','#0b3fae'],[2000,'Candy plastic','#ffaccc','#a8004f'],
    [2010,'Mobile teal','#4ff5d2','#00594c'],[2020,'Accelerator lime','#d4ff3d','#3f5c00']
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
  // Regions group the countries in the catalogue. The centre is where the map turns to.
  const areas = [
    {id:'all',icon:'🌍',name:'Everywhere'},
    {id:'america',icon:'🌎',name:'North America',regions:['United States','Canada'],center:{lon:-98,lat:38}},
    {id:'europe',icon:'🏰',name:'Europe',regions:['United Kingdom','France','Germany','Switzerland','Italy','Netherlands','Sweden','Finland','Norway','Belgium','Nordic region'],center:{lon:9,lat:50}},
    {id:'asia',icon:'🌏',name:'Asia',regions:['Japan','China','South Korea','Taiwan','Uzbekistan','Israel'],center:{lon:105,lat:32}},
    {id:'australia',icon:'🦘',name:'Australia',regions:['Australia'],center:{lon:140,lat:-27}},
    {id:'worldwide',icon:'🤝',name:'Teams across countries',regions:['Distributed','Unresolved']}
  ];
  let area = areas[0];
  const inArea = (item,place = area) => !place.regions || item.region.split(' / ').some(part => place.regions.includes(part));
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
      && inArea(item) && (filters.$region.value === 'all' || item.region === filters.$region.value)
      && (!filters.$year.checked || item.year <= year) && (exactYear === null || item.year === exactYear) && match(item,terms));
    $('category-tabs').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.category === category)));
    $('results-count').textContent = results.length ? `Showing ${Math.min(visible,results.length)} of ${results.length} entries${area.regions ? ` · ${area.name}` : ''}` : '0 entries';
    archiveGrid.innerHTML = results.slice(0,visible).map(archiveCard).join('') || '<p class="empty">No matches. Try a broader place, year or keyword.</p>';
    $('load-more').hidden = results.length <= visible;
  }
  filters.$region.addEventListener('change',() => { if (filters.$region.value !== 'all') setArea('all'); });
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
  const showRegions = () => { $('geography-grid').innerHTML = [...geography].filter(([,items]) => items.some(item => inArea(item))).sort((a,b) => {
    if (a[0] === 'Unresolved') return 1;
    if (b[0] === 'Unresolved') return -1;
    return b[1].length - a[1].length || a[0].localeCompare(b[0]);
  }).map(([region,items]) => `<button type="button" class="archive-card geo-card" data-region="${esc(region)}"><span class="card-meta">${items.length} ${items.length === 1 ? 'dossier' : 'dossiers'}</span><strong>${esc(region === 'Distributed' ? 'International and distributed' : region === 'Unresolved' ? 'Origins under research' : region)}</strong><span class="maker">${items.slice(0,3).map(item => esc(item.title)).join(' · ')}</span></button>`).join(''); };
  const areaBars = document.querySelectorAll('[data-areas]');
  for (const bar of areaBars) bar.innerHTML = areas.map(place => `<button type="button" data-area="${place.id}"><span aria-hidden="true">${place.icon}</span> ${place.name} <small>${ordered.filter(item => item.type !== 'Updates' && inArea(item,place)).length}</small></button>`).join('');
  function setArea(id) {
    area = areas.find(place => place.id === id);
    for (const bar of areaBars) bar.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.area === id)));
    globe.setArea(area.regions ? inArea : null,area.center);
    showRegions();
  }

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
    document.querySelectorAll('nav a').forEach(link => link.classList.toggle('nav-current',(link.hash && link.hash === location.hash) || (link.hash === '#geography' && atlasSections.includes(location.hash))));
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
    if (action.area) { filters.$region.value = 'all'; setArea(action.area); refreshArchive(); }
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
      if (area.regions && (action.yearEntry || dossier.contains(button))) setArea('all');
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
    <ul><li>${badge('verified')} The core milestone was checked against the linked source.</li><li>${badge('reference')} A relevant reference is linked. Details and dates may still need a claim-by-claim check.</li><li>${badge('research')} The date or attribution awaits a record-specific check.</li><li>${badge('illustrative')} A simplified architecture or demonstration.</li></ul>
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

  renderTime(yearFromUrl >= minYear && yearFromUrl <= maxYear ? yearFromUrl : year);
  setArea('all');
  renderArchive();
  followHash();
})();
