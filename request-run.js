(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const canvas = get('run-canvas');
  const ctx = canvas.getContext('2d');
  const tabs = get('run-scenarios');
  const actions = get('run-actions');
  const hotspots = get('run-hotspots');
  const themeSwitch = get('run-theme');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const width = 1000;
  const height = 480;

  const stories = {
    'Retail checkout': {
      button:'View order', host:'shop.example.com', data:'Order #8421', ending:'Order confirmed',
      work:'The shop checks that the order belongs to you and asks for its status.',
      store:'The order vault opens one record. It finds the word “confirmed” in the status field.',
      landmark:'Order vault', result:'The shop page replaces its loading message with “Order confirmed”.', type:'archive'
    },
    'Video streaming': {
      button:'Play video', host:'video.example.com', data:'One piece of the video', ending:'Your video is playing',
      work:'The player asks for a short piece of the video. This time the nearby copy is missing, so the request travels to the video service.',
      store:'The vault finds the requested piece of video by name and reads its bytes.',
      landmark:'Video vault', result:'The player turns the bytes into moving pictures and sound. Your video starts playing.', type:'video'
    },
    'AI assistant': {
      button:'Send question', host:'assistant.example.com', data:'One piece of the answer', ending:'A transistor is a tiny switch…',
      work:'The assistant takes your question, “How does a transistor work?” and sends it to the model.',
      store:'The model reads numbers it learned during training. Its chip uses them to work out the next piece of the answer.',
      landmark:'Model workshop', result:'The answer appears a few words at a time. You can start reading while the model keeps working.', type:'model'
    }
  };

  const checkpoints = ['Click','Address','Tunnel','Crossroads','Workshop','Find the data','Tiny cells','Return','Screen'];
  const palettes = {
    launch:['#132957','#677bc7','#ffd08e','#203962','#415390','#27e0ce'],
    address:['#241c4a','#995b80','#ffc98b','#302554','#543668','#ffd073'],
    tunnel:['#111a3b','#323989','#9da6ff','#171c4d','#333677','#a8adff'],
    city:['#17284d','#4e73a1','#ffb394','#1b3558','#344e74','#7beced'],
    work:['#28334b','#a56e5d','#ffe1a0','#384450','#594d57','#ffa96d'],
    archive:['#202b4a','#7c536d','#ffc48e','#282d49','#52415d','#ffb266'],
    video:['#19284c','#616bb1','#e6a3dd','#242a55','#403b77','#ff9fd7'],
    model:['#142d51','#487c8b','#a6efe1','#1c3a5c','#335675','#88ffe3'],
    chip:['#102640','#427088','#9ff2d7','#1a3350','#2a526a','#6af0ca'],
    return:['#112344','#37458b','#93a5fc','#1e3057','#343e78','#f7d878'],
    finish:['#24506b','#82a68d','#ffe596','#234b5d','#456d69','#e2ff8f']
  };
  const dnsStops = {
    full:[
      {sign:'Root signpost', hint:'Try the .com district', title:'Find the right district', text:'The address desk asks a root server. It points toward .com, like a sign showing which district to try.', action:'Go to .com'},
      {sign:'.com directory', hint:'Ask example.com', title:'Find who knows the street', text:'The .com directory points your runner to the name server that keeps the addresses for example.com.', action:'Ask for the address'},
      {sign:'192.0.2.24', hint:'Example IP address', title:'Pick up an address', text:'The website’s name server gives your runner an IP address, 192.0.2.24 in this example. The browser can now connect to it.', action:'Enter the tunnel'}
    ],
    resolver:[{sign:'192.0.2.24', hint:'Copy at the address desk', title:'The address desk has a copy', text:'The DNS resolver still has a fresh answer from an earlier lookup. It hands over the address and skips the other stops.', action:'Enter the tunnel'}],
    device:[{sign:'192.0.2.24', hint:'Copy on your device', title:'Your device has a copy', text:'The browser already has a fresh address saved. Your runner can head straight for the tunnel.', action:'Enter the tunnel'}]
  };

  let scenario = 'Retail checkout';
  let step = 0;
  let dnsRoute = null;
  let dnsIndex = 0;
  let cell = null;
  let animation = 0;
  let moving = false;

  function advance() {
    step += 1;
  }

  function restart() {
    cancelAnimationFrame(animation);
    moving = false;
    step = 0;
    dnsRoute = null;
    dnsIndex = 0;
    cell = null;
  }

  function getScene() {
    const story = stories[scenario];
    switch (step) {
      case 0: return {
        world:'launch', place:'Starting line', sign:story.button, hint:'Your screen', title:'You’re the runner',
        text:'Your click becomes a glowing parcel. First, you’ll work out where to deliver it.',
        moves:[[story.button,advance]]
      };
      case 1: {
        const stop = dnsStops[dnsRoute]?.[dnsIndex];
        if (stop) return {
          world:'address', place:'The address gate', carry:'Request',
          ...stop, moves:[[stop.action,() => {
            if (dnsIndex + 1 < dnsStops[dnsRoute].length) dnsIndex += 1;
            else advance();
          }]]
        };
        return {
          world:'address', place:'The address gate', carry:'Request', sign:story.host, hint:'Website name',
          title:'Where should you go?', text:'You know the website’s name. DNS works like an address book and finds a number the browser can travel to.',
          moves:[['Look up the address',() => { dnsRoute = 'full'; },0],['Use the address desk’s copy',() => { dnsRoute = 'resolver'; },-1],['Use my device’s copy',() => { dnsRoute = 'device'; },1]]
        };
      }
      case 2: return {
        world:'tunnel', place:'The secure tunnel', carry:'Request', sign:'Protected', hint:'HTTPS',
        title:'Get your click through safely', text:'The browser checks the website’s ID and sets up a private connection. Your request goes through the tunnel.',
        moves:[['Go through the tunnel',advance]]
      };
      case 3: return {
        world:'city', place:'The crossroads', carry:'Request', gates:true,
        title:'Take the open lane', text:'The site’s front desk sends you to a server that can handle your request. One door is busy today. The lit door is ready.',
        moves:[['Take the lit lane',advance,1],['Check the busy door',null,-1]]
      };
      case 4: return {
        world:'work', place:'The service workshop', carry:'Request', sign:story.button, hint:'Work ticket',
        title:'Hand over the request', text:story.work, moves:[['Follow the work ticket',advance]]
      };
      case 5: return {
        world:story.type, place:story.landmark, carry:'Looking for data', sign:story.data, hint:'What you came for',
        title:scenario === 'AI assistant' ? 'Make the next words' : 'Find your piece of data',
        text:story.store, moves:[['Zoom in to the chip',advance]]
      };
      case 6: {
        const save = scenario === 'AI assistant'
          ? 'If the model needs loading first, an SSD can supply its saved numbers. The chip reads tiny electrical states to recover the data.'
          : 'If the data has to come from storage, an SSD senses tiny electrical states that stay saved even when power is off.';
        return {
          world:'chip', place:'Inside a chip', carry:'Zoomed in', sign:cell ? 'Bit read: 1' : '0 or 1',
          hint:cell === 'ram' ? 'RAM capacitor' : cell === 'ssd' ? 'SSD flash cell' : 'One tiny cell',
          title:cell ? 'You picked up a bit' : 'How small is a piece of data?',
          text:cell === 'ssd' ? save : cell === 'ram'
            ? 'The memory chip senses the charge in a tiny cell. That gives it a 0 or 1. Put lots of bits together and you get the data the service needs.'
            : 'A tiny electrical state can represent a bit. Choose where to look for an example.',
          moves:cell ? [['Carry the reply back',advance],['Try the other cell',() => { cell = cell === 'ram' ? 'ssd' : 'ram'; },cell === 'ram' ? 1 : -1]]
            : [['Read a memory cell',() => { cell = 'ram'; },-1],['Read an SSD cell',() => { cell = 'ssd'; },1]]
        };
      }
      case 7: return {
        world:'return', place:'The way back', carry:'Reply', sign:'Reply ready', hint:'Back to your browser',
        title:'Carry the answer home', text:'The service puts your answer into a reply. It travels back to the browser through the protected connection.',
        moves:[['Deliver the reply',advance]]
      };
      default: return {
        world:'finish', place:'Finish line', carry:'Delivered', title:'You made it back',
        text:story.result, finish:story.ending, moves:[['Run again',restart]]
      };
    }
  }

  function polygon(points,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x,y],index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fill();
  }

  function line(points,color,stroke) {
    ctx.strokeStyle = color;
    ctx.lineWidth = stroke;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach(([x,y],index) => index ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.stroke();
  }

  function box(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
  }

  function oval(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x,y,w,h,0,0,Math.PI*2);
    ctx.fill();
  }

  function gradient(x1,y1,x2,y2,a,b) {
    const fill = ctx.createLinearGradient(x1,y1,x2,y2);
    fill.addColorStop(0,a);
    fill.addColorStop(1,b);
    return fill;
  }

  function building(x,y,w,h,d,colors,lit) {
    const [face,side,roof,glow] = colors;
    ctx.save();
    ctx.translate(x,y);
    polygon([[-w/2,0],[w/2,0],[w/2+d,-d*.65],[-w/2+d,-d*.65]],'#09152b80');
    polygon([[w/2,0],[w/2+d,-d*.65],[w/2+d,-h-d*.65],[w/2,-h]],side);
    polygon([[-w/2,-h],[w/2,-h],[w/2+d,-h-d*.65],[-w/2+d,-h-d*.65]],roof);
    box(-w/2,-h,w,h,face);
    box(-w/2,-h,w,3,lit ? glow : roof);
    box(-w*.18,-h*.57,w*.36,h*.57,'#101b35');
    if (lit) box(-w*.12,-h*.52,w*.24,h*.52,gradient(0,-h*.52,0,0,glow,'#273b59'));
    for (const edge of [-.35,.28]) box(w*edge,-h*.72,w*.07,h*.17,lit ? glow : '#43516b');
    ctx.restore();
  }

  function scenery(scene,shift) {
    const [sky,horizon,moon,ground,road,glow] = palettes[scene.world];
    const sunX = scene.world === 'return' ? 730 : 380;
    box(0,0,width,height,gradient(0,0,0,278,sky,horizon));
    oval(sunX,133,65,65,moon);
    box(sunX-65,139,130,4,horizon+'aa');
    box(sunX-53,151,106,3,horizon+'aa');
    for (let i=0;i<46;i+=1) {
      const x = (47+i*127)%width;
      const y = 20+(i*41)%153;
      if (Math.hypot(x-sunX,y-133)>76) box(x,y,i%6===0 ? 3 : 1.5,i%6===0 ? 3 : 1.5,'#e6fbff86');
    }
    polygon([[0,245],[0,188],[95,145],[180,193],[269,165],[362,215],[470,177],[565,216],[681,145],[788,204],[884,155],[1000,202],[1000,255]],sky+'b8');
    polygon([[0,268],[0,222],[121,187],[214,231],[313,207],[405,243],[520,212],[645,234],[788,196],[895,241],[1000,206],[1000,260]],ground);
    box(0,254,width,226,gradient(0,250,0,height,ground,sky));
    for (let i=0;i<26;i+=1) {
      const x = (i*139+11)%width;
      const tall = 9+(i*11)%42;
      box(x,258-tall,17+(i*7)%26,tall,sky+'b8');
      if (i%3===0) box(x+5,262-tall,4,2,moon);
    }
    const vanX = 538;
    const point = (depth,lane) => [vanX+(-38+lane*486)*depth,247+259*depth];
    polygon([point(0,-1),point(0,1),point(1,1),point(1,-1)],gradient(0,246,0,480,road,ground));
    for (const side of [-1,1]) {
      line([point(.025,side),point(1,side)],glow,3);
      line([point(.04,side*1.06),point(1,side*1.06)],sky,6);
    }
    for (let i=0;i<14;i+=1) {
      const depth = ((i/14+shift)%1)**2;
      line([point(depth,-1),point(depth,1)],depth>.12 ? '#dbe8fc35' : '#dbe8fc22',Math.max(1,depth*2));
      for (const side of [-1,.99]) {
        const [x,y] = point(depth,side*.94);
        box(x,y-3*depth,3+14*depth,1+4*depth,glow);
      }
    }
    for (const lane of [-.33,.33]) line([point(.14,lane),point(1,lane)],'#ddeeff3c',1.5);
    for (const side of [-1,1]) {
      const [x,y] = point(.76,side*1.02);
      line([[x,y],[x,y-56]],'#1a2948',6);
      oval(x,y-57,13,6,glow);
      oval(x,y-57,20,9,glow+'36');
    }
  }

  function monitor(x,y,w,h,screen,finish) {
    box(x+w*.42,y+h,w*.17,h*.13,'#23324c');
    box(x+w*.28,y+h*1.1,w*.46,h*.05,'#bccceb');
    polygon([[x,y],[x+w,y],[x+w+12,y-10],[x+12,y-10]],'#b6cbe7');
    polygon([[x+w,y],[x+w+12,y-10],[x+w+12,y+h-10],[x+w,y+h]],'#395a77');
    box(x,y,w,h,'#17253e');
    box(x+7,y+8,w-14,h-16,screen);
    box(x+7,y+8,w-14,h*.14,'#203955');
    for (let i=0;i<3;i+=1) oval(x+14+i*8,y+12,2,2,i===0 ? '#fff299' : '#9fcafa');
    if (finish) {
      if (scenario === 'Video streaming') {
        polygon([[x+w*.44,y+h*.47],[x+w*.44,y+h*.81],[x+w*.68,y+h*.65]],'#17415e');
      } else {
        line([[x+w*.27,y+h*.67],[x+w*.42,y+h*.78],[x+w*.71,y+h*.43]],'#255b57',6);
      }
    } else {
      box(x+w*.19,y+h*.48,w*.62,h*.22,'#f8ca72');
      oval(x+w*.85,y+h*.72,6,6,'#f5f9ff');
    }
  }

  function landmark(scene) {
    const [sky,,moon,ground,road,glow] = palettes[scene.world];
    const colors = [road,sky,ground,glow];
    building(148,352,103,104,29,colors,false);
    building(857,341,100,134,28,colors,true);
    building(907,299,46,61,19,colors,false);
    switch (scene.world) {
      case 'launch':
      case 'finish':
        monitor(263,111,240,153,scene.world === 'finish' ? '#a4dfb0' : '#8fbae5',scene.world === 'finish');
        building(578,266,80,19,20,colors,true);
        break;
      case 'address':
        building(295,281,148,112,34,colors,true);
        building(648,274,110,74,24,colors,true);
        line([[330,205],[330,117]],sky,7);
        polygon([[329,110],[369,122],[347,128],[347,141],[329,134]],glow);
        oval(277,211,13,13,glow);
        line([[269,211],[285,211]],sky,2);
        line([[277,203],[277,219]],sky,2);
        break;
      case 'tunnel':
      case 'return': {
        const arch = [[332,278],[332,187],[385,111],[578,111],[631,187],[631,278]];
        polygon(arch,sky);
        line(arch,road,23);
        line(arch,glow,4);
        for (let i=1;i<4;i+=1) {
          const inset = i*26;
          line([[332+inset,277-inset*.25],[332+inset,194+inset*.24],[391+inset*.6,124+inset*.65],[571-inset*.6,124+inset*.65],[631-inset,194+inset*.24],[631-inset,277-inset*.25]],glow+'7d',3);
        }
        break;
      }
      case 'city':
        building(351,279,119,143,29,colors,false);
        building(650,288,136,145,36,colors,true);
        line([[633,182],[666,182],[656,175]],glow,5);
        line([[327,172],[347,191]],'#f48d88',4);
        line([[327,191],[347,172]],'#f48d88',4);
        break;
      case 'chip':
        polygon([[248,246],[441,151],[727,177],[535,287]],'#112942');
        polygon([[248,226],[441,131],[727,157],[535,267]],'#254f67');
        line([[248,226],[441,131],[727,157],[535,267],[248,226]],glow,3);
        for (let row=0;row<4;row+=1) {
          for (let col=0;col<7;col+=1) {
            const x=352+col*39-row*19;
            const y=184+col*4+row*12;
            polygon([[x-13,y],[x,y-8],[x+20,y-5],[x+7,y+4]],scene.hint === 'Example bit read' && row===1 && col===4 ? '#fff39f' : (col+row)%4===0 ? glow : '#468a87');
          }
        }
        for (let i=0;i<8;i+=1) {
          const x=280+i*28;
          line([[x,232+i*3],[x-13,248+i*3],[x-42,248+i*3]],glow+'9c',2);
        }
        if (cell === 'ram') {
          line([[401,168],[425,168],[425,150],[473,150],[473,169],[497,169]],glow,4);
          line([[429,135],[468,135]],moon,5);
          line([[429,150],[468,150]],moon,5);
          oval(448,144,23,22,glow+'35');
        } else if (cell === 'ssd') {
          for (let i=0;i<3;i+=1) box(414,132+i*10,61,5,i===1 ? moon : glow);
          for (let i=0;i<5;i+=1) oval(423+i*11,146,2.6,2.6,'#fff6b4');
          oval(445,146,32,20,glow+'25');
        }
        break;
      case 'model':
        for (let i=0;i<4;i+=1) {
          const x=314+i*57;
          building(x,273,55,94+i*9,16,colors,true);
          oval(x,179-i*9,9,4,i%2 ? glow : moon);
        }
        break;
      default:
        building(383,290,209,133,46,colors,true);
        for (let i=0;i<4;i+=1) {
          box(292+i*40,172,22,38+i*4,i%2 ? glow : moon);
          box(296+i*40,177,14,3,sky);
        }
        break;
    }
  }

  function drawRunner(lane,progress,running,delivered) {
    const sway = running ? Math.sin(progress*52) : 0;
    const x = 500+lane*130;
    const y = 410-progress*88+(running ? -Math.abs(sway)*10 : 0);
    ctx.save();
    ctx.translate(x,y);
    const scale = 1-progress*.40;
    ctx.scale(scale,scale);
    oval(0,10,39,9,'#090f25bc');
    line([[-14,-25],[-19,-9],[sway*13-17,4]],'#15233d',14);
    line([[13,-25],[18,-9],[-sway*13+17,4]],'#28395d',14);
    line([[sway*13-24,3],[sway*13-12,3]],'#eee9ff',7);
    line([[-sway*13+13,3],[-sway*13+26,3]],'#eee9ff',7);
    line([[-23,-57],[-30,-45+sway*8],[-34,-33+sway*9]],'#15294e',13);
    line([[23,-57],[32,-45-sway*8],[38,-32-sway*9]],'#15294e',13);
    polygon([[-25,-60],[-15,-68],[15,-68],[25,-60],[22,-22],[-19,-22]],'#349fbd');
    polygon([[-24,-61],[-12,-65],[-7,-24],[-22,-24]],'#196785');
    polygon([[5,-65],[19,-61],[18,-26],[-4,-26]],'#087489');
    line([[-14,-64],[16,-28]],'#172f4c',6);
    box(2,-46,24,20,'#302d4b');
    box(4,-44,19,16,'#f6bc5b');
    box(7,-42,13,5,'#ffdc8a');
    oval(0,-83,23,23,'#142747');
    oval(-1,-86,19,20,'#e5f1f3');
    oval(2,-87,17,16,'#7acbe2');
    polygon([[-22,-84],[22,-84],[18,-73],[-16,-73]],'#25456e');
    box(-12,-82,24,3,'#cafafa');
    if (!delivered) {
      oval(41,-59,23,21,'#ffcd6740');
      polygon([[41,-77],[56,-63],[41,-48],[26,-63]],'#ffd875');
      polygon([[41,-74],[50,-63],[41,-58],[32,-63]],'#fff1bd');
    }
    ctx.restore();
  }

  function paint(scene,progress=0,lane=0,running=false) {
    if (!ctx) return;
    scenery(scene,progress*.85);
    landmark(scene);
    drawRunner(lane,progress,running,Boolean(scene.finish));
  }

  function updateCourse() {
    const list = document.createElement('ol');
    checkpoints.forEach((name,index) => {
      const item = document.createElement('li');
      const marker = document.createElement('span');
      marker.className = 'run-checkpoint';
      if (index < step) marker.classList.add('complete');
      if (index === step) marker.setAttribute('aria-current','step');
      marker.textContent = name;
      item.append(marker);
      list.append(item);
    });
    get('run-route').replaceChildren(list);
  }

  function play(move,scene,keyboard) {
    if (moving) return;
    const [,destination,lane=0] = move;
    if (!destination) {
      get('run-description').textContent = 'This server is busy. Try the lit door. The front desk can route you to a server that’s ready.';
      paint(scene,0,lane);
      return;
    }
    moving = true;
    actions.querySelectorAll('button').forEach(button => { button.disabled = true; });
    hotspots.querySelectorAll('button').forEach(button => { button.disabled = true; });
    const finish = () => {
      destination();
      moving = false;
      render();
      if (keyboard) get('run-title').focus({preventScroll:true});
    };
    if (!ctx || reduceMotion.matches) {
      finish();
      return;
    }
    let start;
    function run(time) {
      start ??= time;
      const progress = Math.min((time-start)/680,1);
      paint(scene,progress,lane*Math.min(progress*3,1),true);
      if (progress < 1) animation = requestAnimationFrame(run);
      else finish();
    }
    animation = requestAnimationFrame(run);
  }

  function render() {
    const scene = getScene();
    get('run-chapter').textContent = step === 8 ? 'Journey complete' : `Checkpoint ${step+1} of ${checkpoints.length}`;
    get('run-place').textContent = scene.place;
    get('run-carry').textContent = scene.carry || '';
    get('run-title').textContent = scene.title;
    get('run-description').textContent = scene.text;
    const picture = document.createElement('div');
    if (scene.finish) {
      picture.className = 'run-finish-message';
      picture.textContent = scene.finish;
    } else if (scene.sign) {
      const name = document.createElement('strong');
      const hint = document.createElement('span');
      picture.className = 'run-sign';
      name.textContent = scene.sign;
      hint.textContent = scene.hint;
      picture.append(hint,name);
    }
    get('run-picture').replaceChildren(picture);
    const buttons = scene.moves.map((move,index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = index === 0 ? 'button primary' : 'button';
      button.textContent = move[0];
      button.onclick = event => play(move,scene,event.detail===0);
      return button;
    });
    actions.replaceChildren(...buttons);
    const gates = scene.gates ? ['Open door','Busy door'].map((label,index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `run-gate ${index === 0 ? 'open' : 'busy'}`;
      button.textContent = label;
      button.onclick = event => play(scene.moves[index],scene,event.detail===0);
      return button;
    }) : [];
    hotspots.replaceChildren(...gates);
    updateCourse();
    paint(scene);
  }

  tabs.addEventListener('click',event => {
    const selected = event.target.closest('button')?.dataset.scenario;
    if (!Object.hasOwn(stories,selected) || selected === scenario) return;
    scenario = selected;
    tabs.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.scenario === scenario)));
    restart();
    render();
  });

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
  render();
})();
