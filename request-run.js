(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const grid = get('flow-grid');
  const detail = get('flow-detail');
  const scenarios = get('run-scenarios');
  const play = get('flow-play');
  const back = get('flow-back');
  const next = get('flow-next');
  const themeSwitch = get('run-theme');

  const examples = {
    'Retail checkout': {
      action:'View order', host:'shop.example.com', data:'Order record', kind:'Database',
      work:'The shop checks that the order belongs to you and asks its database for the status.',
      lookup:'The database finds order #8421 and reads its status field.',
      sample:'The letter “c” in “confirmed”', bits:'01100011', reply:'Order #8421 is confirmed.',
      result:'The order page changes from its loading message to “Order confirmed”.'
    },
    'Video streaming': {
      action:'Play video', host:'video.example.com', data:'Video segment', kind:'Object storage',
      work:'The player asks for one small piece of the video. In this example, the nearby copy is missing, so the request goes to the video service.',
      lookup:'The video service finds the requested segment by name and reads its data.',
      sample:'One example byte in the video segment', bits:'01110011', reply:'The bytes for one piece of video.',
      result:'The player decodes the data into moving pictures and sound.'
    },
    'AI assistant': {
      action:'Send question', host:'assistant.example.com', data:'Model data', kind:'Model inference',
      work:'The service receives “How does a transistor work?” and passes the question to the model.',
      lookup:'The model’s processor reads numbers the model learned during training and uses them to predict the next piece of the answer.',
      sample:'The number 0.5 in an example model-weight format', bits:'00111000 00000000', reply:'The next piece of the answer.',
      result:'Words appear on screen while the rest of the answer is still being generated.'
    }
  };

  const definitions = [
    {id:'click', title:'Your click', icon:'↖', label:example => example.action,
      text:example => `You press “${example.action}”. The page asks the browser to get something from the website.`,
      payload:example => `A request for ${example.host}.`},
    {id:'dns', title:'Find an address', icon:'◎', label:() => 'DNS',
      text:example => `The browser knows the name ${example.host}. DNS is the address book that finds the number it can connect to.`,
      payload:() => 'The browser gets an IP address, 192.0.2.24 in this example.'},
    {id:'https', title:'Connect safely', icon:'◇', label:() => 'HTTPS',
      text:() => 'The browser checks the website’s identity and opens a protected connection. Your request travels through it.',
      payload:() => 'The request, carried by the protected connection.'},
    {id:'route', title:'Find a server', icon:'⇥', label:() => 'Website entrance',
      text:() => 'Think of a front desk. It can answer some requests from a nearby copy. This example goes on to a server that can do the work.',
      payload:() => 'Your request, forwarded to a server that is ready to handle it.'},
    {id:'service', title:'Do the work', icon:'▦', label:() => 'Website service',
      text:example => example.work, payload:example => `A request for ${example.data.toLowerCase()}.`},
    {id:'lookup', title:'Find the data', icon:'≡', label:example => example.kind,
      text:example => example.lookup, payload:example => `${example.data} to read or process.`},
    {id:'cell', title:'Read the bits', icon:'▤', label:() => 'Physical cells',
      text:() => 'Zoom inside a chip. A tiny electrical state represents data. Read enough cells together and you can reconstruct the bits the service needs.',
      payload:example => `${example.sample} is represented here by ${example.bits}.`},
    {id:'reply', title:'Send the reply', icon:'↗', label:() => 'Back over the network',
      text:() => 'The service puts the result into a reply and sends it back to the browser.',
      payload:example => example.reply},
    {id:'screen', title:'Show the result', icon:'▣', label:() => 'Your screen',
      text:example => example.result, payload:() => 'The journey ends with an answer you can see or hear.'}
  ];

  const routes = {
    fresh: {label:'Fresh lookup', hops:[
      ['Address desk','Your device asks its DNS resolver for the website’s address.','The website name goes to the resolver.'],
      ['Root signpost','The root server points the resolver toward the .com directory.','A referral to the .com directory.'],
      ['.com directory','The directory points the resolver to the server in charge of example.com.','A referral to the website’s name server.'],
      ['Website name server','The server supplies the address for the website.','The address, 192.0.2.24, goes to the resolver.'],
      ['Address returned','The resolver hands the address back to your device.']
    ]},
    desk: {label:'Resolver has it', hops:[
      ['Address desk','Your device asks its DNS resolver for the website’s address.','The website name goes to the resolver.'],
      ['Saved answer','The resolver already has a fresh copy. The root, .com directory and website name server are skipped.','The resolver can return its saved copy of the address.'],
      ['Address returned','The resolver hands its saved address back to your device.']
    ]},
    device: {label:'Device has it', hops:[
      ['Saved on your device','The device already has a fresh address. The request can continue without asking a DNS server.']
    ]}
  };
  const cellTypes = {
    ram:['Working memory','The memory chip senses a tiny stored charge, which it interprets as a 0 or 1.'],
    ssd:['SSD storage','If the data is on the SSD, its controller reads the electrical states of flash cells and passes the bytes to working memory.']
  };
  const directions = ['right','right','down','left','left','down','right','right'];
  let scenario = 'Retail checkout';
  let dns = 'fresh';
  let cell = 'ram';
  let cursor = 0;
  let timer;

  function element(tag,text,className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }

  function makeButton(label,className,action) {
    const button = element('button',label,className);
    button.type = 'button';
    button.onclick = action;
    return button;
  }

  function trace() {
    return definitions.flatMap(({id},node) => id === 'dns'
      ? routes[dns].hops.map((_,hop) => ({node,hop}))
      : [{node}]);
  }

  function drawNodes() {
    const example = examples[scenario];
    grid.replaceChildren(...definitions.map((stage,index) => {
      const row = Math.floor(index/3);
      const col = index%3;
      const item = element('li');
      item.style.setProperty('--row',row+1);
      item.style.setProperty('--col',row%2 ? 3-col : col+1);
      if (index >= 6) item.setAttribute('data-reply','');
      const card = makeButton('', 'flow-card', () => {
        stop();
        select(trace().findIndex(step => step.node === index));
      });
      const icon = element('span',stage.icon,'flow-icon');
      icon.setAttribute('aria-hidden','true');
      const label = element('span');
      label.append(element('strong',stage.title),element('small',stage.label(example)));
      card.append(icon,label);
      item.append(card);
      if (directions[index]) {
        const edge = element('span','','flow-edge');
        edge.dataset.direction = directions[index];
        edge.setAttribute('aria-hidden','true');
        item.append(edge);
      }
      return item;
    }));
  }

  function choices(label,entries,selected,change) {
    const container = element('div','','flow-choices');
    const title = element('p',label,'flow-choice-label');
    const group = element('div','','filter-bar');
    group.setAttribute('role','group');
    group.setAttribute('aria-label',label);
    for (const [key,name] of entries) {
      const button = makeButton(name,'',() => {
        change(key);
        detail.querySelector(`button[data-choice="${key}"]`)?.focus({preventScroll:true});
      });
      button.dataset.choice = key;
      button.setAttribute('aria-pressed',String(key === selected));
      group.append(button);
    }
    container.append(title,group);
    return container;
  }

  function drawDetails(stage,step,example) {
    detail.replaceChildren();
    if (stage.id === 'dns') {
      const paths = choices('Try a DNS path',Object.entries(routes).map(([key,route]) => [key,route.label]),dns,key => {
        stop();
        dns = key;
        select(1);
      });
      const hops = element('ol','','flow-hops');
      routes[dns].hops.forEach(([name],index) => {
        const item = element('li');
        const button = makeButton(name,'node flow-hop',() => {
          stop();
          select(index+1);
          detail.querySelector(`[data-hop="${index}"]`)?.focus({preventScroll:true});
        });
        button.dataset.hop = index;
        button.setAttribute('aria-pressed',String(index === step.hop));
        item.append(button);
        hops.append(item);
      });
      paths.append(hops,element('p',routes[dns].hops[step.hop][1],'flow-hop-copy'));
      detail.append(paths);
    }
    if (stage.id === 'cell') {
      const options = choices('Choose where the data lives',Object.entries(cellTypes).map(([key,[name]]) => [key,name]),cell,key => {
        stop();
        cell = key;
        select(cursor);
      });
      options.append(element('div',example.bits,'flow-bits'),element('p',cellTypes[cell][1],'flow-hop-copy'));
      detail.append(options);
    }
  }

  function select(position) {
    const route = trace();
    const previous = route[cursor]?.node;
    cursor = Math.max(0,Math.min(position,route.length-1));
    const step = route[cursor];
    const stage = definitions[step.node];
    const example = examples[scenario];
    Array.from(grid.children).forEach((item,index) => {
      item.firstElementChild.setAttribute('aria-pressed',String(index === step.node));
      const edge = item.querySelector('.flow-edge');
      if (edge) {
        edge.classList.toggle('crossed',index < step.node);
        edge.classList.toggle('pulse',index === previous && step.node === previous+1);
      }
    });
    get('flow-position').textContent = `Step ${step.node+1} of ${definitions.length}`;
    get('flow-title').textContent = stage.title;
    get('flow-caption').textContent = stage.text(example);
    const hopPayload = routes[dns].hops[step.hop]?.[2];
    get('flow-payload').textContent = hopPayload || stage.payload(example);
    back.disabled = cursor === 0;
    next.disabled = cursor === route.length-1;
    drawDetails(stage,step,example);
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
    play.textContent = '▶ Trace flow';
  }

  play.onclick = () => {
    if (timer) {
      stop();
      return;
    }
    if (next.disabled) select(0);
    play.textContent = 'Ⅱ Pause trace';
    timer = setInterval(() => {
      select(cursor+1);
      if (next.disabled) stop();
    },1050);
  };
  back.onclick = () => { stop(); select(cursor-1); };
  next.onclick = () => { stop(); select(cursor+1); };
  scenarios.onclick = event => {
    const which = event.target.closest('button')?.dataset.scenario;
    if (!Object.hasOwn(examples,which) || which === scenario) return;
    stop();
    scenario = which;
    dns = 'fresh';
    cell = 'ram';
    cursor = 0;
    scenarios.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.scenario === scenario)));
    drawNodes();
    select(0);
  };

  let theme = 'dark';
  try { if (localStorage.getItem('computing-atlas-theme') === 'light') theme = 'light'; } catch {}
  function showTheme() {
    document.documentElement.dataset.mode = theme;
    const label = theme === 'light' ? 'Dark mode' : 'Light mode';
    themeSwitch.textContent = label;
    themeSwitch.setAttribute('aria-label',`Switch to ${label.toLowerCase()}`);
    document.querySelector('meta[name=theme-color]').content = theme === 'light' ? '#f9fbff' : '#111520';
  }
  themeSwitch.onclick = () => {
    theme = theme === 'light' ? 'dark' : 'light';
    showTheme();
    try { localStorage.setItem('computing-atlas-theme',theme); } catch {}
  };

  showTheme();
  drawNodes();
  select(0);
})();
