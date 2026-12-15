(() => {
  const root = document.getElementById('trivia-content');
  const genres = window.AbTrivia;
  if (!root || !genres) return;
  const {dataset} = window.AbCatalogue;
  const byId = new Map(dataset.map(item => [item.id,item]));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const $ = selector => root.querySelector(selector);
  const SECONDS = 20, LIVES = 3, YEAR_MARGIN = 5;
  const SURPRISE = {id:'surprise',icon:'🎲',name:'Surprise me',tagline:'A bit of everything'};

  // Pixel characters: # main colour, + outline, o face.
  const stages = [
    ['Transistor',['....####....','...######...','..########..','..##o##o##..','..########..','..###oo###..','..########..','...+.++.+...','...+.++.+...','...+.++.+...']],
    ['Logic gate',['............','..######....','..########..','++#########.','..##o##o###.','..#########+','++###oo###+.','..########..','..######....','............']],
    ['Microchip',['..+.+..+.+..','.##########.','+##########+','.###o##o###.','+##########+','.####oo####.','+##########+','.##########.','..+.+..+.+..','............']],
    ['PC',['.++++++++++.','.+########+.','.+##o##o##+.','.+########+.','.+###oo###+.','.++++++++++.','.....++.....','..########..','.#+#+##+#+#.','............']],
    ['Web server',['.++++++++++.','.+#######o+.','.++++++++++.','.+##o##o##+.','.+########+.','.+###oo###+.','.++++++++++.','.+#######o+.','.++++++++++.','..+......+..']],
    ['Smartphone',['..++++++++..','..+######+..','..+#o##o#+..','..+######+..','..+##oo##+..','..+######+..','..+######+..','..+######+..','..+++oo+++..','..++++++++..']],
    ['GPU',['............','+..........+','+##########.','+#+oo##oo+#.','+#oooooooo#.','+#+oo##oo+#.','+##########.','+..+++++++..','............','............']],
    ['Transformer',['#....##....#','.#.######.#.','..########..','.##o####o##.','############','.##o####o##.','..##oooo##..','.#.######.#.','#....##....#','............']]
  ];
  const last = stages.length-1;
  function sprite(stage, extra = '') {
    const cells = {'#':'',  '+':'', 'o':''};
    stages[stage][1].forEach((line,y) => [...line].forEach((char,x) => { if (char in cells) cells[char] += `M${x} ${y}h1v1h-1z`; }));
    return `<svg class="px ${extra}" viewBox="0 0 12 10" shape-rendering="crispEdges" aria-hidden="true"><path class="px-main" d="${cells['#']}"/><path class="px-line" d="${cells['+']}"/><path class="px-face" d="${cells.o}"/></svg>`;
  }

  const shuffle = list => {
    const copy = [...list];
    for (let i = copy.length-1; i > 0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  };
  const load = (key,fallback) => { try { return {...fallback,...JSON.parse(localStorage.getItem(key))}; } catch { return {...fallback}; } };
  const save = (key,value) => { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} };
  const best = load('computing-atlas-trivia-best',{});
  const settings = load('computing-atlas-trivia-settings',{players:1,timer:true,sound:false});

  // ---------- questions ----------
  function unpack([source,prompt,options,why], genre) {
    const [emoji,text] = Array.isArray(prompt) ? prompt : ['',prompt];
    const binary = options.includes('True');
    return {source,emoji,prompt:text,why,genre,binary,correct:options[0],options:binary ? ['True','False'] : shuffle(options)};
  }
  // These records are dated by a paper or disclosure that came after the system itself.
  const datedLate = new Set(['borg','google-s-search-cluster','google-dapper','bigtable','tensor-processing-unit','mapreduce']);
  const dated = dataset.filter(item => item.evidence !== 'research' && !['Updates','Organizations'].includes(item.type) && !datedLate.has(item.id));
  function timeQuestions(genre) {
    const used = new Set();
    const questions = [];
    for (const item of shuffle(dated)) {
      if (questions.length >= 20) break;
      if (used.has(item.id)) continue;
      if (questions.length%2 === 0) {
        if (item.year < 1940) continue;
        questions.push({year:item.year,source:item.id,genre,prompt:`When did this happen? ${item.title}`,hint:item.kind,why:`${item.title}: ${item.year} (${item.kind}).`,correct:String(item.year),options:[]});
      } else {
        const other = shuffle(dated).find(entry => !used.has(entry.id) && Math.abs(entry.year-item.year) >= 4 && Math.abs(entry.year-item.year) <= 30);
        if (!other) continue;
        used.add(other.id);
        const [first,second] = item.year < other.year ? [item,other] : [other,item];
        questions.push({source:first.id,genre,prompt:'Which came first?',binary:true,correct:first.title,options:shuffle([first.title,second.title]),why:`${first.title}: ${first.year} (${first.kind}). ${second.title}: ${second.year} (${second.kind}).`});
      }
      used.add(item.id);
    }
    return questions;
  }
  const questionsFor = genre => shuffle(genre.generated ? timeQuestions(genre) : genre.questions.map(item => unpack(item,genre)));
  function buildDeck(genre) {
    const others = shuffle(genres.filter(item => item !== genre).flatMap(questionsFor));
    return genre === SURPRISE ? others : [...questionsFor(genre),...others];
  }
  const sourceButton = question => question.source.startsWith('w:')
    ? `<a class="source-link" href="https://en.wikipedia.org/wiki/${esc(question.source.slice(2))}" target="_blank" rel="noopener noreferrer">Read more on Wikipedia</a>`
    : `<button type="button" class="text-btn" data-entry="${question.source}">Read more in the atlas</button>`;

  // ---------- banter ----------
  const banter = window.AbTriviaBanter ?? {};
  const unsaid = new Map();
  function say(key, lines = []) {
    if (!lines.length) return '';
    if (!unsaid.get(key)?.length) unsaid.set(key,shuffle(lines));
    return unsaid.get(key).pop();
  }
  function remark(right, player, timedOut) {
    const genre = game.question.genre.id, kind = right ? 'right' : 'wrong';
    if (player.stage === last) return say('win',banter.win);
    if (!player.lives) return say('out',banter.out);
    if (right && (player.streak === 3 || player.streak === 5)) return say('streak',banter.streak);
    if (!right && player.lives === 1) return say('lastLife',banter.lastLife);
    if (timedOut) return say('timeout',banter.timeout);
    const special = banter.genres?.[genre]?.[kind];
    return special && Math.random() < .5 ? say(`${genre}-${kind}`,special) : say(kind,banter[kind]);
  }

  // ---------- sound ----------
  let audio;
  function play(notes, length = .09) {
    if (!settings.sound) return;
    try {
      audio ??= new AudioContext();
      audio.resume();
      notes.forEach((frequency,i) => {
        const tone = audio.createOscillator(), volume = audio.createGain(), at = audio.currentTime+i*length;
        tone.type = 'square';
        tone.frequency.value = frequency;
        volume.gain.setValueAtTime(.05,at);
        volume.gain.exponentialRampToValueAtTime(.001,at+length*1.6);
        tone.connect(volume).connect(audio.destination);
        tone.start(at);
        tone.stop(at+length*1.7);
      });
    } catch {}
  }

  // ---------- menu ----------
  let game = null;
  const toView = () => {
    const top = root.getBoundingClientRect().top;
    if (top < 60 || top > innerHeight*.45) root.scrollIntoView({block:'start'});
  };
  function renderMenu() {
    game = null;
    const won = genres.filter(genre => best[genre.id]?.won).length;
    const card = genre => {
      const record = best[genre.id];
      return `<button type="button" class="genre" data-genre="${genre.id}"><span class="genre-icon" aria-hidden="true">${genre.icon}</span><span><strong>${esc(genre.name)}</strong><small>${esc(genre.tagline)}</small></span>${record ? `<span class="genre-best">${record.won ? '<span role="img" aria-label="Won">🏆</span> ' : ''}${record.points.toLocaleString()}</span>` : ''}</button>`;
    };
    const toggle = (name,label,options) => `<div class="game-setting" role="group" aria-label="${label}"><span aria-hidden="true">${label}</span>${options.map(([value,text]) => `<button type="button" data-setting="${name}" data-value="${value}" aria-pressed="${String(settings[name]) === value}">${text}</button>`).join('')}</div>`;
    root.innerHTML = `<div class="game-intro"><div class="game-evolve" aria-hidden="true">${sprite(0)}<span>›</span>${sprite(3)}<span>›</span>${sprite(last,'px-live')}</div>
        <p>You start as a transistor. Each right answer evolves you one step. Get seven right before you lose three lives, and you become a Transformer.</p></div>
      <div class="game-settings">${toggle('players','Players',[['1','1'],['2','2']])}${toggle('timer','Timer',[['true','On'],['false','Off']])}${toggle('sound','Sound',[['true','On'],['false','Off']])}</div>
      <h3 class="game-heading" tabindex="-1">Choose a genre <small>${won} of ${genres.length} won</small></h3>
      <div class="genre-grid">${genres.map(card).join('')}${card(SURPRISE)}</div>`;
  }

  // ---------- play ----------
  function start(id) {
    const genre = id === SURPRISE.id ? SURPRISE : genres.find(item => item.id === id);
    const players = Array.from({length:settings.players},(_,i) => ({name:settings.players > 1 ? `Player ${i+1}` : 'You',stage:0,lives:LIVES,points:0,streak:0,log:[],fifty:true,skip:true}));
    game = {genre,players,turn:0,deck:buildDeck(genre),missed:[],question:null,left:0,open:false};
    nextQuestion();
    focusQuestion();
  }
  const current = () => game.players[game.turn];
  const multiplier = player => player.streak >= 5 ? 3 : player.streak >= 3 ? 2 : 1;
  const hearts = player => `<span class="hearts" role="img" aria-label="${player.lives} of ${LIVES} lives left">${'♥'.repeat(player.lives)}<i>${'♥'.repeat(LIVES-player.lives)}</i></span>`;
  function hud() {
    return `<div class="game-hud">${game.players.map((player,i) => `<div class="game-player${i === game.turn ? ' active' : ''}${player.lives ? '' : ' out'}"><strong>${player.name}</strong>${hearts(player)}<span>${player.points.toLocaleString()} pts</span>${multiplier(player) > 1 ? `<span class="streak">×${multiplier(player)} streak</span>` : ''}</div>`).join('')}</div>`;
  }
  function track() {
    const player = current();
    return `<ol class="game-track" aria-label="Your progress">${stages.map(([name],i) => `<li class="${i < player.stage ? 'done' : i === player.stage ? 'now' : ''}"${i === player.stage ? ' aria-current="step"' : ''} title="${name}"><span class="sr-only">${name}</span></li>`).join('')}</ol>`;
  }
  function nextQuestion() {
    if (!game.deck.length) game.deck = buildDeck(game.genre);
    const question = game.question = game.deck.shift();
    const player = current();
    game.left = SECONDS;
    game.open = true;
    const isYear = question.year !== undefined;
    const canFifty = player.fifty && !isYear && !question.binary;
    root.innerHTML = `<div class="game-board"><div class="game-top"><span>${question.genre.icon} ${esc(question.genre.name)}</span><button type="button" class="text-btn" data-menu>Quit</button></div>
      <div id="game-hud">${hud()}</div><div id="game-track">${track()}</div>
      <div class="game-stage"><div id="game-hero" class="game-hero">${sprite(player.stage,'px-live')}<span>${stages[player.stage][0]}</span></div>
        <div><h3 id="game-question" tabindex="-1">${question.emoji ? `<span class="game-emoji">${question.emoji}</span>` : ''}${esc(question.prompt)}</h3>${question.hint ? `<p class="game-hint">${esc(question.hint)}. Get within ${YEAR_MARGIN} years.</p>` : ''}</div></div>
      ${settings.timer ? '<div class="game-timer" aria-hidden="true"><span id="game-time"></span></div>' : ''}
      ${isYear ? `<div class="game-year"><output id="game-year-out" for="game-year">1985</output><input id="game-year" type="range" min="1940" max="2025" value="1985" aria-label="Your guess for the year"><div><span>1940</span><span>2025</span></div><button type="button" class="button primary" data-lock>Lock in 1985</button></div>`
        : `<div class="game-options${question.binary ? ' two' : ''}">${question.options.map((option,i) => `<button type="button" class="game-option" data-answer="${i}"><kbd aria-hidden="true">${i+1}</kbd><span>${esc(option)}</span></button>`).join('')}</div>`}
      <div class="game-lifelines"><button type="button" class="node" data-fifty${canFifty ? '' : ' disabled'}>50:50</button><button type="button" class="node" data-skip${player.skip ? '' : ' disabled'}>Skip</button></div>
      <div id="game-feedback" class="game-feedback" aria-live="polite"></div></div>`;
    tick();
  }
  function focusQuestion() {
    $('#game-question')?.focus({preventScroll:true});
    toView();
  }
  function tick() {
    const bar = $('#game-time');
    if (!bar) return;
    bar.style.width = `${100*game.left/SECONDS}%`;
    bar.classList.toggle('low',game.left <= 5);
  }
  setInterval(() => {
    if (!game?.open || !settings.timer || document.hidden || document.querySelector('dialog[open]')) return;
    const box = root.getBoundingClientRect();
    if (box.bottom < 80 || box.top > innerHeight) return;
    game.left = Math.max(0,game.left-.1);
    tick();
    if (game.left === 0) settle(false,null);
  },100);

  function settle(right, choice) {
    if (!game.open) return;
    game.open = false;
    const player = current(), {question} = game;
    let gained = 0;
    if (right) {
      player.streak++;
      gained = (100+(settings.timer ? Math.round(game.left*5) : 0))*multiplier(player);
      player.points += gained;
      player.stage++;
      play(player.stage === last ? [523,659,784,1047,1319] : [523,784]);
    } else {
      player.streak = 0;
      player.lives--;
      game.missed.push(question);
      play([196,147],.14);
    }
    player.log.push(right);
    root.querySelectorAll('.game-option').forEach((button,i) => {
      button.disabled = true;
      const mark = question.options[i] === question.correct ? 'right' : i === choice ? 'wrong' : '';
      if (!mark) return;
      button.classList.add(mark);
      button.insertAdjacentHTML('beforeend',`<b>${mark === 'right' ? '✓<span class="sr-only"> Correct answer</span>' : '✕<span class="sr-only"> Your answer</span>'}</b>`);
    });
    root.querySelectorAll('.game-lifelines button,#game-year,[data-lock]').forEach(control => { control.disabled = true; });
    $('#game-hud').innerHTML = hud();
    $('#game-track').innerHTML = track();
    const hero = $('#game-hero');
    hero.innerHTML = `${sprite(player.stage,right ? 'px-evolve' : 'px-hurt')}<span>${stages[player.stage][0]}</span>${right ? burst() : ''}`;
    const finished = player.stage === last || game.players.every(item => !item.lives);
    const others = game.players.filter(item => item !== player && item.lives);
    const label = finished ? 'See result' : others.length ? `Pass to ${others[0].name}` : 'Next question';
    const verdict = right ? `+${gained} points. You evolved into a ${stages[player.stage][0]}!` : `${choice === null ? 'Time’s up. ' : ''}${question.binary && question.options.includes('True') ? `It’s ${question.correct.toLowerCase()}.` : `Answer: ${question.correct}.`}`;
    const quip = remark(right,player,choice === null);
    $('#game-feedback').innerHTML = `${quip ? `<div class="game-quip ${right ? 'good' : 'bad'}">${sprite(player.stage)}<p>${esc(quip)}</p></div>` : ''}<p><strong>${esc(verdict)}</strong> ${esc(question.why)}</p><div class="game-actions"><button type="button" class="button primary" data-next="${finished ? 'end' : ''}">${label}</button>${sourceButton(question)}</div>`;
    const next = $('[data-next]');
    next.focus({preventScroll:true});
    next.scrollIntoView({block:'nearest'});
  }
  const burst = () => `<i class="burst" aria-hidden="true">${Array.from({length:14},(_,i) => `<i style="--a:${i*360/14}deg;--d:${34+(i%3)*13}px"></i>`).join('')}</i>`;
  function advance() {
    if (game.players.length > 1) {
      const other = 1-game.turn;
      if (game.players[other].lives) game.turn = other;
    }
    nextQuestion();
    focusQuestion();
  }

  // ---------- result ----------
  function renderResult() {
    const {players,genre,missed} = game;
    const ranked = [...players].sort((a,b) => b.stage-a.stage || b.points-a.points);
    const top = ranked[0], won = top.stage === last;
    const tied = players.length > 1 && ranked[0].stage === ranked[1].stage && ranked[0].points === ranked[1].points;
    if (players.length === 1) {
      const old = best[genre.id];
      best[genre.id] = {points:Math.max(old?.points ?? 0,top.points),won:Boolean(old?.won || won)};
      save('computing-atlas-trivia-best',best);
    }
    const title = players.length > 1 ? tied ? 'It’s a tie!' : `${top.name} wins!` : won ? 'You became a Transformer!' : top.stage ? `You made it to ${stages[top.stage][0]}` : 'Still a transistor';
    const others = shuffle(genres.filter(item => item !== genre && !best[item.id]?.won));
    const suggestion = others[0] ?? SURPRISE;
    const retry = genre !== SURPRISE && players.length === 1 && !won;
    game.share = `${title.replace('You became','I became').replace('You made','I made').replace('Still a','I’m still a')}\n${genre.icon} ${genre.name}\n${players.map(player => `${players.length > 1 ? `${player.name}: ` : ''}${player.log.map(ok => ok ? '🟩' : '🟥').join('')} ${player.points.toLocaleString()} pts`).join('\n')}`;
    root.innerHTML = `<div class="game-board game-result"><div class="game-hero big">${sprite(top.stage,won ? 'px-evolve' : 'px-live')}${won ? burst() : ''}</div>
      <h3 tabindex="-1">${title}</h3>
      ${players.map(player => `<p class="game-score">${players.length > 1 ? `<strong>${player.name}</strong> · ${stages[player.stage][0]} · ` : ''}${player.points.toLocaleString()} points · ${player.log.filter(Boolean).length} of ${player.log.length} right</p>`).join('')}
      <div class="game-actions"><button type="button" class="button primary" data-genre="${retry ? genre.id : suggestion.id}">${retry ? 'Try again' : `Play ${esc(suggestion.name)}`}</button><button type="button" class="button outlined" data-menu>All genres</button><button type="button" class="button outlined" data-share>Share result</button></div><p id="game-share" class="game-hint" aria-live="polite"></p>
      ${missed.length ? `<details class="game-missed"><summary>Review what was missed (${missed.length})</summary><ul>${missed.map(question => `<li><strong>${question.emoji ? `${question.emoji} ` : ''}${esc(question.prompt)}</strong><span>${esc(question.correct)}. ${esc(question.why)}</span></li>`).join('')}</ul></details>` : ''}
      ${genre.reddit ? `<p class="game-hint">More on this topic: <a class="source-link" href="https://www.reddit.com/r/${genre.reddit}/" target="_blank" rel="noopener noreferrer">r/${genre.reddit} on Reddit</a></p>` : ''}</div>`;
    root.querySelector('h3').focus({preventScroll:true});
    toView();
  }
  async function share() {
    const url = location.protocol.startsWith('http') ? `${location.origin}${location.pathname}#trivia` : '';
    const text = `${game.share}${url ? `\n${url}` : ''}`;
    if (navigator.share) {
      try { await navigator.share({text}); return; } catch (error) { if (error.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(text);
      $('#game-share').textContent = 'Result copied. Paste it anywhere.';
    } catch {
      $('#game-share').innerText = text;
    }
  }

  // ---------- input ----------
  root.addEventListener('click',event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    if (data.genre) start(data.genre);
    else if (data.setting) {
      settings[data.setting] = JSON.parse(data.value);
      save('computing-atlas-trivia-settings',settings);
      root.querySelectorAll(`[data-setting=${data.setting}]`).forEach(item => item.setAttribute('aria-pressed',String(item === button)));
      if (data.setting === 'sound') play([523,784]);
    } else if ('menu' in data) { renderMenu(); $('.game-heading').focus({preventScroll:true}); toView(); }
    else if ('share' in data) share();
    else if ('next' in data) { if (data.next) renderResult(); else advance(); }
    else if (data.answer !== undefined) settle(game.question.options[data.answer] === game.question.correct,Number(data.answer));
    else if ('lock' in data) {
      const guess = Number($('#game-year').value);
      settle(Math.abs(guess-game.question.year) <= YEAR_MARGIN,guess);
    } else if ('fifty' in data) {
      current().fifty = false;
      button.disabled = true;
      const wrong = [...root.querySelectorAll('.game-option')].filter((_,i) => game.question.options[i] !== game.question.correct);
      shuffle(wrong).slice(0,2).forEach(item => { item.disabled = true; item.classList.add('gone'); });
    } else if ('skip' in data) { current().skip = false; nextQuestion(); focusQuestion(); }
  });
  root.addEventListener('input',event => {
    if (event.target.id !== 'game-year') return;
    $('#game-year-out').textContent = event.target.value;
    $('[data-lock]').textContent = `Lock in ${event.target.value}`;
  });
  root.addEventListener('keydown',event => {
    if (game?.open && /^[1-4]$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) root.querySelectorAll('.game-option')[event.key-1]?.click();
  });
  renderMenu();
})();
