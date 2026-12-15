(() => {
  const locate = [
    ['Rouen',49.44,1.10,/Rouen/],['Lyon',45.76,4.84,/Lyon/],
    ['Mainz',50.00,8.27,/Mainz/],['Nuremberg',49.45,11.08,/Nuremberg/],['Tübingen',48.52,9.06,/Tübingen/],
    ['Venice',45.44,12.33,/Venice/],['Leuven',50.88,4.70,/Leuven/],['Samarkand',39.65,66.96,/Samarkand/],
    ['Edinburgh',55.95,-3.19,/Edinburgh/],['Paris',48.86,2.35,/Paris/],['Hannover',52.37,9.74,/Hannover/],
    ['London',51.51,-.13,/London/],['Manchester',53.48,-2.24,/Manchester/],
    ['Bletchley Park',51.997,-.74,/Bletchley/],['Cambridge, England',52.21,.12,/Cambridge, England/],
    ['Berlin',52.52,13.41,/Berlin/],['CERN, Geneva area',46.23,6.05,/CERN, near Geneva/],
    ['Zürich',47.38,8.54,/Zürich/],['Eindhoven',51.44,5.48,/Eindhoven/],
    ['Amsterdam',52.37,4.90,/Amsterdam/],['Oslo',59.91,10.75,/Oslo/],
    ['Stockholm',59.33,18.07,/Stockholm/],['Helsinki',60.17,24.94,/Helsinki/],
    ['Tokyo',35.68,139.69,/Tokyo/],['Matsumoto',36.24,137.97,/Matsumoto/],
    ['Daegu',35.87,128.60,/Daegu/],['Taipei area',25.03,121.57,/Taipei/],
    ['Hsinchu',24.80,120.97,/Hsinchu/],['Beijing',39.90,116.41,/Beijing/],
    ['Sydney',-33.87,151.21,/Sydney/],['Vancouver',49.28,-123.12,/Vancouver/],['Toronto',43.65,-79.38,/Toronto/],
    ['Tallinn',59.44,24.75,/Tallinn/],
    ['Philadelphia',39.95,-75.17,/Philadelphia/],['Washington, DC',38.90,-77.04,/Washington, DC/],
    ['Cambridge, Massachusetts',42.37,-71.11,/Cambridge, Massachusetts/],['Boston area',42.36,-71.06,/Boston|Maynard/],
    ['Pittsburgh',40.44,-79.99,/Pittsburgh/],['Hanover',43.70,-72.29,/Hanover/],
    ['Endicott',42.11,-76.05,/Endicott/],['Murray Hill',40.69,-74.40,/Murray Hill/],
    ['New York City',40.71,-74.01,/New York City/],['Poughkeepsie',41.70,-73.92,/Poughkeepsie/],
    ['Chippewa Falls',44.94,-91.39,/Chippewa Falls/],['Ames',42.03,-93.63,/Ames/],
    ['San Jose',37.34,-121.89,/San Jose/],['Palo Alto',37.44,-122.14,/Palo Alto|Silicon Valley|Stanford/],
    ['Menlo Park',37.45,-122.18,/Menlo Park/],['Berkeley and Oakland',37.86,-122.27,/Berkeley|Oakland/],
    ['Cupertino area',37.32,-122.03,/Cupertino/],['San Mateo',37.56,-122.33,/San Mateo/],
    ['Mountain View',37.39,-122.08,/Mountain View/],['San Francisco Bay Area',37.77,-122.42,/San Francisco Bay Area/],
    ['Boca Raton',26.37,-80.13,/Boca Raton/],['Dallas',32.78,-96.80,/Dallas/],
    ['Austin',30.27,-97.74,/Austin/],['Albuquerque',35.08,-106.65,/Albuquerque/],
    ['Seattle region',47.61,-122.33,/Seattle/],['Urbana–Champaign',40.11,-88.23,/Urbana/],
    ['Los Angeles',34.05,-118.24,/Los Angeles/],['Irvine',33.68,-117.83,/Irvine/]
  ];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const wrapLongitude = value => ((value+180)%360+360)%360-180;
  const radians = Math.PI / 180;
  function arcPoints(from,to) {
    const unit = ({lat,lon}) => [Math.cos(lat*radians)*Math.cos(lon*radians),Math.cos(lat*radians)*Math.sin(lon*radians),Math.sin(lat*radians)];
    const a = unit(from), b = unit(to);
    const angle = Math.acos(clamp(a.reduce((sum,part,index) => sum+part*b[index],0),-1,1));
    if (angle < .0001 || Math.PI-angle < .0001) return [];
    const steps = Math.max(8,Math.ceil(angle*24));
    return Array.from({length:steps+1},(_,index) => {
      const weightA = Math.sin(angle*(1-index/steps));
      const weightB = Math.sin(angle*index/steps);
      const [x,y,z] = a.map((part,axis) => part*weightA+b[axis]*weightB);
      return {lon:Math.atan2(y,x)/radians,lat:Math.atan2(z,Math.hypot(x,y))/radians};
    });
  }
  const rgb = text => text.trim().match(/[a-f\d]{2}/gi).map(part => Number.parseInt(part,16));
  const mix = (a,b,amount) => a.map((part,i) => Math.round(part + (b[i]-part)*amount));
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const ac = id => document.getElementById(id);
  const maskWidth = 1440, maskHeight = 720;

  function drawLandMask() {
    const map = document.createElement('canvas');
    map.width = maskWidth;
    map.height = maskHeight;
    const ctx = map.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle = '#fff';
    for (const polygon of window.AbLand || []) {
      ctx.beginPath();
      for (const ring of polygon) {
        for (let i=0;i<ring.length;i++) {
          const [lon,lat] = ring[i];
          const x = (lon+180)*maskWidth/360;
          const y = (90-lat)*maskHeight/180;
          if (!i) ctx.moveTo(x,y);
          else ctx.lineTo(x,y);
        }
        ctx.closePath();
      }
      ctx.fill('evenodd');
    }
    const pixels = ctx.getImageData(0,0,maskWidth,maskHeight).data;
    return Uint8Array.from({length:maskWidth*maskHeight},(_,i) => pixels[i*4+3]);
  }

  function createGlobe({entries, categories, onDiscover}) {
    const stage = ac('globe-stage');
    const canvas = ac('world-canvas');
    const ctx = canvas.getContext('2d');
    const pins = ac('globe-pins');
    const placeSelect = ac('globe-place');
    const scope = ac('globe-scope');
    const type = ac('globe-type');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const mask = drawLandMask();
    const places = locate.map(([name,lat,lon,matcher],key) => ({name,lat,lon,matcher,key,entries:[]}));
    for (const entry of entries) {
      if (entry.type === 'Updates') continue;
      const place = places.find(point => point.matcher.test(entry.location));
      place?.entries.push(entry);
    }
    type.insertAdjacentHTML('beforeend',categories.filter(category => category !== 'Updates').map(category => `<option>${escape(category)}</option>`).join(''));
    const home = {lon:-18,lat:34,zoom:1};
    let camera = {...home};
    let projection = 'globe';
    let selected = null, activeYear, featuredId, customPlace = false, allMapped = false;
    let selectedEntryId, flight, releaseMotion;
    let trailStops = new Map();
    let trailArcs = [];
    let currentPoints = [];
    let pendingFrame = false;
    let renderPalette;
    let width = 1, height = 1, viewWidth = 1, viewHeight = 1;
    let floatingStory = false;
    let inArea = null;
    const gestures = new Map();

    function refreshPalette() {
      const style = getComputedStyle(document.documentElement);
      const accent = rgb(style.getPropertyValue('--period-color') || style.getPropertyValue('--accent'));
      const surface = rgb(style.getPropertyValue('--surface'));
      const light = document.documentElement.dataset.mode === 'light';
      renderPalette = {
        water:rgb(style.getPropertyValue('--water')),
        land:rgb(style.getPropertyValue('--land')),
        coast:rgb(style.getPropertyValue('--coast')),
        lines:mix(rgb(style.getPropertyValue('--water')),[255,255,255],.25),
        glow:mix(surface,accent,.72),accent,light
      };
    }
    function filterPoints() {
      let totalRecords = 0;
      for (const entry of entries) if (matches(entry)) totalRecords++;
      currentPoints = places.map(place => ({...place,results:place.entries.filter(matches)})).filter(place => place.results.length);
      if (!allMapped && (!customPlace || !currentPoints.some(point => point.key === selected))) {
        const featured = currentPoints.find(point => point.results.some(entry => entry.id === featuredId));
        selected = featured?.key ?? null;
        customPlace = false;
        selectedEntryId = undefined;
      }
      const mapped = currentPoints.reduce((count,point) => count+point.results.length,0);
      const timeframe = scope.value === 'all' ? 'in all years' : scope.value === 'year' ? `in ${activeYear}` : `through ${activeYear}`;
      ac('globe-count').textContent = `${mapped} mapped of ${totalRecords} milestones ${timeframe} · ${currentPoints.length} places`;
      placeSelect.innerHTML = '<option value="">Choose a mapped place</option><option value="mapped">All mapped</option>'+currentPoints.slice().sort((a,b) => a.name.localeCompare(b.name)).map(point => `<option value="${point.key}">${point.name} (${point.results.length})</option>`).join('');
      pins.replaceChildren();
      for (const point of currentPoints) {
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'map-pin';
        pin.classList.toggle('map-historic',!point.results.some(entry => entry.year === activeYear));
        pin.onclick = () => {
          const [lead] = nearbyEntries(point);
          select(point.key,false,lead.id);
          onDiscover(lead,point);
        };
        pins.append(pin);
        point.pin = pin;
      }
      refreshPins();
      readout();
      schedule();
    }
    function matches(entry) {
      return entry.type !== 'Updates' && (!inArea || inArea(entry)) && (type.value === 'all' || entry.type === type.value)
        && (scope.value === 'all' || (scope.value === 'year' ? entry.year === activeYear : entry.year <= activeYear));
    }
    function nearbyEntries(point) {
      const preferred = point.key === selected && selectedEntryId ? selectedEntryId : featuredId;
      return point.results.slice().sort((a,b) => Number(b.id === preferred)-Number(a.id === preferred)
        || Math.abs(a.year-activeYear)-Math.abs(b.year-activeYear));
    }
    function readout() {
      const point = currentPoints.find(place => place.key === selected);
      ac('globe-center').disabled = !point;
      placeSelect.value = allMapped ? 'mapped' : point?.key ?? '';
      const nearby = point ? nearbyEntries(point) : [];
      const lead = nearby[0];
      ac('globe-readout').innerHTML = point
        ? `<h3>${point.name}</h3><div class="map-exhibit"><time class="card-meta">${lead.year}</time><strong>${escape(lead.title)}</strong><p class="map-maker">${escape(lead.maker)}</p><p>${escape(lead.detail)}</p><button class="text-btn" type="button" data-discovery="${escape(lead.id)}">Read the discovery below</button></div>${nearby.length > 1 ? `<details class="nearby-discoveries"><summary>${nearby.length-1} more from this place</summary><ul>${nearby.slice(1).map(entry => `<li><time>${entry.year}</time><button type="button" class="text-btn" data-discovery="${escape(entry.id)}">${escape(entry.title)}</button></li>`).join('')}</ul></details>` : ''}`
        : `${allMapped ? '<h3>All mapped places</h3>' : ''}<p class="source-info">${currentPoints.length
          ? 'Select a pin or choose a place to open its historical dossiers.'
          : 'There are no mapped milestones for these filters. Try a different region, year or category.'}</p>`;
    }
    function refreshPins() {
      for (const point of currentPoints) {
        const [lead] = nearbyEntries(point);
        point.pin.setAttribute('aria-label',`Explore ${point.name}: ${lead.title}, ${lead.year}, ${lead.maker}`);
        point.pin.innerHTML = `<span class="pin-preview" aria-hidden="true"><strong>${escape(point.name)} · ${lead.year}</strong><b>${escape(lead.title)}</b><small>${escape(lead.maker)}</small><em>Read below</em></span>`;
        if (trailStops.has(point.key)) point.pin.dataset.trail = trailStops.get(point.key);
        else delete point.pin.dataset.trail;
      }
    }
    function select(key, recenter, entryId) {
      allMapped = false;
      selected = key;
      customPlace = key !== null;
      selectedEntryId = entryId;
      const point = currentPoints.find(place => place.key === key);
      if (recenter && point) flyTo(point);
      readout();
      refreshPins();
      schedule();
    }
    function resize() {
      viewWidth = stage.clientWidth || 1;
      viewHeight = stage.clientHeight || 1;
      floatingStory = getComputedStyle(document.querySelector('.globe-sidebar')).position === 'absolute';
      const rasterScale = Math.min(1.15, 700/viewWidth, 540/viewHeight);
      width = Math.max(1,Math.round(viewWidth * rasterScale));
      height = Math.max(1,Math.round(viewHeight * rasterScale));
      canvas.width = width;
      canvas.height = height;
      schedule();
    }
    function schedule() {
      if (!pendingFrame) {
        pendingFrame = true;
        requestAnimationFrame(draw);
      }
    }
    function framing() {
      const flat = projection === 'flat';
      const dockSpace = flat || !floatingStory ? 0 : Math.min(270,viewWidth*.25);
      return {
        x:(viewWidth-dockSpace)/2,
        y:viewHeight/2,
        sphere:Math.min(viewWidth-dockSpace,viewHeight)*.445*camera.zoom,
        pxPerDegree:Math.min(viewWidth/350,viewHeight/170)*camera.zoom,
        flat
      };
    }
    function draw(now) {
      pendingFrame = false;
      if (!ctx || !renderPalette) return;
      if (flight) {
        const progress = clamp((now-flight.start)/flight.duration,0,1);
        const eased = 1-Math.pow(1-progress,3);
        camera.lon = wrapLongitude(flight.from.lon+flight.dx*eased);
        camera.lat = flight.from.lat+(flight.lat-flight.from.lat)*eased;
        if (progress === 1) flight = null;
      }
      const {lon,lat,zoom} = camera;
      const sl = Math.sin(lon*radians), cl = Math.cos(lon*radians);
      const sf = Math.sin(lat*radians), cf = Math.cos(lat*radians);
      const {x:viewX,y:viewY,sphere,pxPerDegree,flat} = framing();
      const rx = sphere*width/viewWidth, ry = sphere*height/viewHeight;
      const centerX = viewX*width/viewWidth, centerY = viewY*height/viewHeight;
      const image = ctx.createImageData(width,height);
      const target = image.data;
      const colors = renderPalette;
      const flatLat = clamp(lat,-50,50);
      const xMin = flat ? 0 : Math.max(0,Math.floor(centerX-rx-1));
      const xMax = flat ? width-1 : Math.min(width-1,Math.ceil(centerX+rx+1));
      const yMin = flat ? 0 : Math.max(0,Math.floor(centerY-ry-1));
      const yMax = flat ? height-1 : Math.min(height-1,Math.ceil(centerY+ry+1));
      for (let row=yMin;row<=yMax;row++) {
        const y = (centerY-row)/ry;
        const flatY = flatLat+(centerY-row)*viewHeight/(height*pxPerDegree);
        if (flat && Math.abs(flatY) > 90) continue;
        for (let col=xMin;col<=xMax;col++) {
          const x = (col-centerX)/rx;
          const disk = 1-x*x-y*y;
          if (!flat && disk < 0) continue;
          const z = flat ? 1 : Math.sqrt(disk);
          const component = z*cf-y*sf;
          const flatOffset = (col-centerX)*viewWidth/(width*pxPerDegree);
          if (flat && Math.abs(flatOffset) > 180) continue;
          const geoX = flat ? (lon+flatOffset+540)%360-180 : Math.atan2(x*cl+sl*component,-x*sl+cl*component)/radians;
          const geoY = flat ? flatY : Math.asin(clamp(y*cf+z*sf,-1,1))/radians;
          const mx = clamp(Math.floor((geoX+180)*4),1,maskWidth-2);
          const my = clamp(Math.floor((90-geoY)*4),1,maskHeight-2);
          const index = my*maskWidth+mx;
          const land = mask[index] > 100;
          const coast = land && (mask[index-1] < 110 || mask[index+1] < 110 || mask[index-maskWidth] < 110 || mask[index+maskWidth] < 110);
          const longitudeLine = Math.abs(geoX-Math.round(geoX/15)*15);
          const latitudeLine = Math.abs(geoY-Math.round(geoY/15)*15);
          const gridWidth = .18+(1-z)*.3;
          const grid = Math.min(longitudeLine,latitudeLine) < gridWidth;
          const tint = coast ? colors.coast : grid ? colors.lines : land ? colors.land : colors.water;
          const shade = flat ? 1 : colors.light ? .9+.1*z+.08*(-x+y)*z : .67+.34*z+.18*(-x+y)*z;
          const output = (row*width+col)*4;
          target[output] = tint[0]*shade;
          target[output+1] = tint[1]*shade;
          target[output+2] = tint[2]*shade;
          target[output+3] = 255;
        }
      }
      ctx.putImageData(image,0,0);
      if (!flat) {
        ctx.save();
        ctx.scale(width/viewWidth,height/viewHeight);
        ctx.beginPath();
        ctx.arc(viewX,viewY,sphere,0,2*Math.PI);
        ctx.shadowColor = `rgb(${colors.glow.join(',')})`;
        ctx.shadowBlur = colors.light ? 6 : 15;
        ctx.strokeStyle = `rgb(${colors.glow.join(',')})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
      function project(point) {
        const offset = wrapLongitude(point.lon-lon);
        const delta = offset*radians;
        const latitudeCosine = Math.cos(point.lat*radians);
        const vertical = Math.sin(point.lat*radians);
        return {
          front:flat ? 1 : sf*vertical+cf*latitudeCosine*Math.cos(delta),
          x:viewX+(flat ? pxPerDegree*offset : sphere*latitudeCosine*Math.sin(delta)),
          y:viewY-(flat ? pxPerDegree*(point.lat-flatLat) : sphere*(cf*vertical-sf*latitudeCosine*Math.cos(delta)))
        };
      }
      if (trailArcs.length) {
        ctx.save();
        ctx.scale(width/viewWidth,height/viewHeight);
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5,4]);
        ctx.strokeStyle = `rgb(${colors.accent.join(',')})`;
        for (const arc of trailArcs) {
          ctx.beginPath();
          let previous;
          for (const coordinate of arc) {
            const point = project(coordinate);
            if (point.front < 0) { previous = undefined; continue; }
            if (!previous || (flat && Math.abs(point.x-previous.x) > 180*pxPerDegree)) ctx.moveTo(point.x,point.y);
            else ctx.lineTo(point.x,point.y);
            previous = point;
          }
          ctx.stroke();
        }
        ctx.restore();
      }
      const prioritized = currentPoints.slice().sort((a,b) => Number(b.key===selected)-Number(a.key===selected)
        || Number(trailStops.has(b.key))-Number(trailStops.has(a.key))
        || Number(b.results.some(item => item.year === activeYear))-Number(a.results.some(item => item.year === activeYear))
        || b.results.length-a.results.length);
      const occupied = [];
      for (const point of prioritized) {
        const {x,y,front} = project(point);
        const hidden = front < .16 || x < 13 || y < 13 || x > viewWidth-13 || y > viewHeight-13
          || occupied.some(position => Math.hypot(x-position.x,y-position.y) < 17);
        point.pin.hidden = hidden;
        if (hidden) continue;
        occupied.push({x,y});
        point.pin.style.left = `${x}px`;
        point.pin.style.top = `${y}px`;
        point.pin.classList.toggle('pin-label-left',x > viewWidth*.61);
        point.pin.classList.toggle('pin-label-above',y > viewHeight-74);
        point.pin.classList.toggle('pin-label-below',y < 74);
        point.pin.setAttribute('aria-pressed',String(point.key === selected));
      }
      ac('globe-coordinates').textContent = `${Math.abs(lat).toFixed(0)}°${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lon).toFixed(0)}°${lon >= 0 ? 'E' : 'W'} · ${zoom.toFixed(1)}×`;
      if (flight) schedule();
    }
    function zoomBy(factor) {
      camera.zoom = clamp(camera.zoom*factor,.75,2.15);
      ac('globe-plus').disabled = camera.zoom >= 2.15;
      ac('globe-minus').disabled = camera.zoom <= .75;
      schedule();
    }
    function rotate(dx,dy) {
      flight = null;
      camera.lon = wrapLongitude(camera.lon+dx);
      camera.lat = clamp(camera.lat+dy,-80,80);
      schedule();
    }
    function flyTo(point,duration=420) {
      const dx = wrapLongitude(point.lon-camera.lon);
      const lat = clamp(point.lat,-80,80);
      if (motion.matches) {
        rotate(dx,lat-camera.lat);
        return;
      }
      flight = {from:{...camera},dx,lat,duration,start:performance.now()};
      schedule();
    }
    function reset() {
      flight = null;
      releaseMotion = null;
      camera = projection === 'flat' ? {lon:0,lat:0,zoom:1} : {...home};
      zoomBy(1);
    }
    stage.addEventListener('pointerdown',event => {
      if (event.target.closest('button') || event.button !== 0) return;
      flight = null;
      releaseMotion = null;
      stage.setPointerCapture(event.pointerId);
      gestures.set(event.pointerId,{x:event.clientX,y:event.clientY});
      stage.classList.add('dragging');
    });
    stage.addEventListener('pointermove',event => {
      const before = gestures.get(event.pointerId);
      if (!before) return;
      const now = {x:event.clientX,y:event.clientY};
      gestures.set(event.pointerId,now);
      if (gestures.size === 2) {
        releaseMotion = null;
        const second = [...gestures].find(([id]) => id !== event.pointerId)[1];
        const original = Math.hypot(second.x-before.x,second.y-before.y);
        if (original > 5) zoomBy(Math.hypot(second.x-now.x,second.y-now.y)/original);
      } else {
        const sensitivity = .38/camera.zoom;
        const dx = (before.x-now.x)*sensitivity;
        const dy = (now.y-before.y)*sensitivity;
        releaseMotion = {dx,dy,time:performance.now()};
        rotate(dx,dy);
      }
    });
    for (const kind of ['pointercancel','pointerup','lostpointercapture']) stage.addEventListener(kind,event => {
      if (!gestures.delete(event.pointerId) || gestures.size) return;
      stage.classList.remove('dragging');
      if (kind === 'pointerup' && releaseMotion && performance.now()-releaseMotion.time < 70) {
        flyTo({lon:camera.lon+clamp(releaseMotion.dx*2.3,-24,24),lat:camera.lat+clamp(releaseMotion.dy*2.3,-16,16)},200);
      }
      releaseMotion = null;
    });
    stage.addEventListener('dblclick',event => {
      if (event.target.closest('button')) return;
      const frame = framing();
      const bounds = stage.getBoundingClientRect();
      const x = event.clientX-bounds.left-frame.x;
      const y = frame.y-(event.clientY-bounds.top);
      if (frame.flat) {
        flyTo({lon:camera.lon+x/frame.pxPerDegree,lat:clamp(camera.lat,-50,50)+y/frame.pxPerDegree});
      } else {
        const east = x/frame.sphere, north = y/frame.sphere;
        const disk = 1-east*east-north*north;
        if (disk <= 0) return;
        const depth = Math.sqrt(disk);
        const basis = camera.lat*radians;
        flyTo({
          lon:camera.lon+Math.atan2(east,depth*Math.cos(basis)-north*Math.sin(basis))/radians,
          lat:Math.asin(clamp(north*Math.cos(basis)+depth*Math.sin(basis),-1,1))/radians
        });
      }
    });
    stage.addEventListener('wheel',event => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      zoomBy(event.deltaY > 0 ? .91 : 1.1);
    },{passive:false});
    stage.addEventListener('keydown',event => {
      if (event.target !== stage) return;
      const actions = {ArrowLeft:() => rotate(-12,0),ArrowRight:() => rotate(12,0),ArrowUp:() => rotate(0,10),ArrowDown:() => rotate(0,-10),'+':() => zoomBy(1.25),'=':() => zoomBy(1.25),'-':() => zoomBy(.8),'0':reset};
      if (!Object.hasOwn(actions,event.key)) return;
      event.preventDefault();
      actions[event.key]();
    });
    ac('globe-plus').onclick = () => zoomBy(1.25);
    ac('globe-minus').onclick = () => zoomBy(.8);
    ac('globe-west').onclick = () => flyTo({lon:camera.lon-28,lat:camera.lat});
    ac('globe-east').onclick = () => flyTo({lon:camera.lon+28,lat:camera.lat});
    ac('globe-center').onclick = () => {
      const point = currentPoints.find(place => place.key === selected);
      if (point) flyTo(point);
    };
    ac('globe-reset').onclick = reset;
    function setProjection(next) {
      projection = next;
      ac('map-projection').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.projection === projection)));
      stage.setAttribute('aria-label',projection === 'flat' ? 'Interactive flat map. Drag or use the arrow keys to pan.' : 'Interactive globe. Drag or use the arrow keys to rotate.');
      ac('map-instruction').textContent = projection === 'flat' ? 'Drag to pan · double-click to center' : 'Drag to rotate · double-click to center';
      reset();
    }
    ac('map-projection').onclick = event => {
      const next = event.target.closest('button')?.dataset.projection;
      if (next && next !== projection) setProjection(next);
    };
    scope.onchange = filterPoints;
    type.onchange = filterPoints;
    placeSelect.onchange = () => {
      if (placeSelect.value !== 'mapped') {
        select(placeSelect.value === '' ? null : Number(placeSelect.value),true);
        return;
      }
      select(null,false);
      allMapped = true;
      setProjection('flat');
      readout();
    };
    ac('globe-readout').onclick = event => {
      const id = event.target.closest('button[data-discovery]')?.dataset.discovery;
      const point = currentPoints.find(place => place.key === selected);
      const item = point?.results.find(entry => entry.id === id);
      if (item) onDiscover(item,point);
    };
    new ResizeObserver(resize).observe(stage);
    resize();
    return {
      setYear(year,id) {
        if (activeYear !== year || featuredId !== id) {
          activeYear = year;
          featuredId = id;
          refreshPalette();
          filterPoints();
        }
      },
      refreshTheme() { refreshPalette(); schedule(); },
      setArea(test,center) {
        if (!test && !inArea) return;
        inArea = test;
        customPlace = false;
        filterPoints();
        if (center) flyTo(center); else if (!test) flyTo(home);
      },
      focusTimeline() {
        const preferred = currentPoints.find(place => place.results.some(entry => entry.id === featuredId && entry.year === activeYear));
        if (preferred) {
          select(preferred.key,true,featuredId);
          return;
        }
        const candidates = currentPoints.flatMap(place => place.results.map(entry => ({place,entry})));
        candidates.sort((a,b) => Math.abs(a.entry.year-activeYear)-Math.abs(b.entry.year-activeYear)
          || a.entry.year-b.entry.year);
        const nearest = candidates[0];
        if (nearest) select(nearest.place.key,true,nearest.entry.id);
      },
      focusEntry(id) {
        const point = currentPoints.find(place => place.results.some(entry => entry.id === id));
        if (point) select(point.key,true,id);
      },
      setTrail(ids) {
        const route = ids.map(id => places.find(place => place.entries.some(entry => entry.id === id)));
        trailStops = new Map();
        route.forEach((place,index) => {
          if (place && !trailStops.has(place.key)) trailStops.set(place.key,index+1);
        });
        trailArcs = route.slice(1).flatMap((place,index) => place && route[index] ? [arcPoints(route[index],place)] : []);
        refreshPins();
        schedule();
      }
    };
  }
  window.createAbGlobe = createGlobe;
})();
