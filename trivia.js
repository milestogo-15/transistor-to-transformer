(() => {
  const root = document.getElementById('trivia-content');
  const genres = window.AbTrivia;
  if (!root || !genres) return;
  const {dataset} = window.AbCatalogue;
  const byId = new Map(dataset.map(item => [item.id,item]));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const $ = selector => root.querySelector(selector);
  const LIVES = 3, RIGHT = 5, WRONG = -1;
  const SECONDS = {choice:20,binary:15,number:30,type:35,order:45,match:50,connect:30};
  // Longer questions get extra reading time.
  const timeFor = question => SECONDS[question.kind]+Math.max(0,Math.round((question.prompt.split(/\s+/).length-12)*.45));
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
  const best = load('computing-atlas-trivia-scores',{});
  // For every genre: question key -> 1 once answered correctly, 0 if only seen.
  const progress = load('computing-atlas-trivia-progress',{});
  const keyOf = text => { let hash = 7; for (const char of text) hash = (hash*31+char.codePointAt(0))>>>0; return hash.toString(36); };
  const signed = value => value < 0 ? `−${-value}` : String(value);
  const plural = (value,word) => `${signed(value)} ${word}${Math.abs(value) === 1 ? '' : 's'}`;
  const settings = load('computing-atlas-trivia-settings',{players:1,timer:true,sound:false});

  // ---------- questions ----------
  const inOrder = list => list.join(' → ');
  const scramble = list => { let mixed; do mixed = shuffle(list); while (list.length > 1 && mixed.every((item,i) => item === list[i])); return mixed; };
  const finish = question => ({emoji:'',...question,key:question.key ?? keyOf(`${question.emoji ?? ''}${question.prompt}|${question.correct}`)});
  const binary = (truth,prompt,why,source,genre) => finish({kind:'binary',swipe:true,prompt,why,source,genre,options:['False','True'],correct:truth ? 'True' : 'False'});
  const splitEmoji = text => { const [first,...rest] = text.split(' '); return /[a-z0-9]/i.test(first) ? ['',text] : [first,rest.join(' ')]; };

  // Questions written as arrays in trivia-questions.js.
  function unpack([source,prompt,options,why], genre) {
    const [emoji,text] = Array.isArray(prompt) ? prompt : ['',prompt];
    if (options.includes('True')) return binary(options[0] === 'True',text,why,source,genre);
    return finish({kind:'choice',source,emoji,prompt:text,why,genre,correct:options[0],options:shuffle(options)});
  }
  // Questions written as lines in trivia-bank.js.
  function parseLine(line, genre) {
    const type = /^([TF#?>=&]): /.exec(line)?.[1];
    const parts = (type ? line.slice(3) : line).split('|').map(part => part.trim());
    const last = parts.pop();
    const source = last.startsWith('@') ? last.slice(1) : `w:${last}`;
    if (genre.id === 'time') return finish({kind:'number',genre,source,prompt:`In which year? ${parts[0]}`,value:Number(parts[1]),min:1940,max:2025,margin:4,unit:'',correct:parts[1],why:`${parts[0]} in ${parts[1]}.`});
    const why = parts.pop();
    if (type === 'T' || type === 'F') return binary(type === 'T',parts[0],why,source,genre);
    const [emoji,prompt] = genre.id === 'emoji' ? splitEmoji(parts[0]) : ['',parts[0]];
    const base = {genre,source,why,emoji,prompt};
    if (type === '#') {
      const [value,min,max,margin] = parts.slice(1,5).map(Number), unit = parts[5];
      return finish({...base,kind:'number',value,min,max,margin,unit,correct:`${min >= 1900 && !unit ? value : value.toLocaleString('en-US')}${unit ? ` ${unit}` : ''}`});
    }
    if (type === '?') { const answers = parts[1].split('/'); return finish({...base,kind:'type',answers,correct:answers[0]}); }
    if (type === '>') return finish({...base,kind:'order',items:parts.slice(1),options:scramble(parts.slice(1)),correct:inOrder(parts.slice(1))});
    if (type === '=') {
      const pairs = parts.slice(1).map(pair => pair.split(' ~ '));
      return finish({...base,kind:'match',pairs,options:scramble(pairs.map(pair => pair[1])),correct:pairs.map(pair => pair.join(' – ')).join(', ')});
    }
    if (type === '&') return finish({...base,kind:'connect',clues:parts[1].split(' ; '),correct:parts[2],options:shuffle(parts.slice(2))});
    return finish({...base,kind:'choice',correct:parts[1],options:shuffle(parts.slice(1))});
  }
  // These records are dated by a paper or disclosure that came after the system itself.
  const datedLate = new Set(['borg','google-s-search-cluster','google-dapper','bigtable','tensor-processing-unit','mapreduce']);
  const dated = dataset.filter(item => item.evidence !== 'research' && !['Updates','Organizations'].includes(item.type) && !datedLate.has(item.id));
  // Time machine also builds fresh questions from sourced records in the archive.
  function timeQuestions(genre) {
    const questions = [];
    for (let round = 0; round < 4; round++) {
      const [item] = shuffle(dated);
      const other = shuffle(dated).find(entry => Math.abs(entry.year-item.year) >= 4 && Math.abs(entry.year-item.year) <= 30);
      if (other) {
        const [first,second] = item.year < other.year ? [item,other] : [other,item];
        questions.push(finish({kind:'binary',genre,source:first.id,prompt:'Which came first?',key:'',correct:first.title,options:shuffle([first.title,second.title]),why:`${first.title}: ${first.year} (${first.kind}). ${second.title}: ${second.year} (${second.kind}).`}));
      }
      const picked = [];
      for (const entry of shuffle(dated)) if (picked.length < 4 && picked.every(old => Math.abs(old.year-entry.year) >= 4)) picked.push(entry);
      picked.sort((a,b) => a.year-b.year);
      const names = picked.map(entry => entry.title);
      questions.push(finish({kind:'order',genre,source:picked[0].id,prompt:'Put these in order, oldest first',key:'',items:names,options:scramble(names),correct:inOrder(names),why:picked.map(entry => `${entry.title}: ${entry.year}`).join('. ')+'.'}));
    }
    return questions;
  }
  const banks = new Map(genres.map(genre => [genre,[...(genre.questions ?? []).map(item => () => unpack(item,genre)),...(window.AbTriviaBank?.[genre.id] ?? '').trim().split('\n').filter(Boolean).map(line => () => parseLine(line,genre))]]));
  const total = genre => banks.get(genre).length;
  const mastered = genre => Math.min(total(genre),Object.values(progress[genre.id] ?? {}).filter(Boolean).length);
  // New questions come first, then ones you missed, then ones you know.
  function questionsFor(genre) {
    const seen = progress[genre.id] ?? {};
    const rank = question => seen[question.key] ?? -1;
    return shuffle(banks.get(genre).map(make => make())).sort((a,b) => rank(a)-rank(b));
  }
  // Mix the ways of answering, so the same kind rarely comes twice in a row.
  function mix(questions) {
    const rest = [...questions], mixed = [];
    while (rest.length) {
      const next = rest.findIndex(question => question.kind !== mixed.at(-1)?.kind);
      mixed.push(...rest.splice(Math.max(next,0),1));
    }
    return mixed;
  }
  function buildDeck(genre) {
    if (genre === SURPRISE) return mix(shuffle(genres.flatMap(item => questionsFor(item).slice(0,4))));
    const own = questionsFor(genre);
    const opening = genre.id === 'time' ? [...own.slice(0,8),...timeQuestions(genre)] : own.slice(0,24);
    return [...mix(shuffle(opening)),...own.slice(genre.id === 'time' ? 8 : 24)];
  }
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

  function roast(top, won, tied) {
    const lines = banter.result ?? {};
    const level = tied ? 'tie' : won ? top.log.every(Boolean) ? 'perfect' : 'won' : top.stage >= 4 ? 'close' : top.stage ? 'poor' : 'zero';
    return say(`result-${level}`,lines[level]);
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
    closePopup();
    const won = genres.filter(genre => best[genre.id]?.won).length;
    const card = genre => {
      const record = best[genre.id];
      return `<button type="button" class="genre" data-genre="${genre.id}"><span class="genre-icon" aria-hidden="true">${genre.icon}</span><span><strong>${esc(genre.name)}</strong><small>${esc(genre.tagline)}</small>${genre === SURPRISE ? '' : `<span class="genre-progress"><i style="width:${100*mastered(genre)/total(genre)}%"></i></span><small>${mastered(genre)} of ${total(genre)} mastered</small>`}</span>${record ? `<span class="genre-best">${record.won ? '<span role="img" aria-label="Won">🏆</span> ' : ''}Best ${signed(record.points)}</span>` : ''}</button>`;
    };
    const toggle = (name,label,options) => `<div class="game-setting" role="group" aria-label="${label}"><span aria-hidden="true">${label}</span>${options.map(([value,text]) => `<button type="button" data-setting="${name}" data-value="${value}" aria-pressed="${String(settings[name]) === value}">${text}</button>`).join('')}</div>`;
    root.innerHTML = `<div class="game-intro"><div class="game-evolve" aria-hidden="true">${sprite(0)}<span>›</span>${sprite(3)}<span>›</span>${sprite(last,'px-live')}</div>
        <p>You start as a transistor. Each right answer evolves you one step. Get seven right before you lose three lives, and you become a Transformer. <b>+${RIGHT} for a right answer, −1 for a wrong one.</b></p></div>
      <div class="game-settings">${toggle('players','Players',[['1','1'],['2','2']])}${toggle('timer','Timer',[['true','On'],['false','Off']])}${toggle('sound','Sound',[['true','On'],['false','Off']])}</div>
      <h3 class="game-heading" tabindex="-1">Choose a genre <small>${won} of ${genres.length} won</small></h3>
      <div class="genre-grid">${card(SURPRISE)}${genres.map(card).join('')}</div>`;
  }

  // ---------- play ----------
  function start(id) {
    const genre = id === SURPRISE.id ? SURPRISE : genres.find(item => item.id === id);
    const players = Array.from({length:settings.players},(_,i) => ({name:settings.players > 1 ? `Player ${i+1}` : 'You',stage:0,lives:LIVES,points:0,streak:0,log:[],help:true,skip:true}));
    game = {genre,players,turn:0,deck:buildDeck(genre),missed:[],question:null,left:0,total:1,open:false,picked:[],pairs:[],active:null};
    nextQuestion();
    focusQuestion();
  }
  const current = () => game.players[game.turn];
  const hearts = player => `<span class="hearts" role="img" aria-label="${player.lives} of ${LIVES} lives left">${'♥'.repeat(player.lives)}<i>${'♥'.repeat(LIVES-player.lives)}</i></span>`;
  function hud() {
    return `<div class="game-hud">${game.players.map((player,i) => `<div class="game-player${i === game.turn ? ' active' : ''}${player.lives ? '' : ' out'}"><strong>${player.name}</strong>${hearts(player)}<span class="game-points">${plural(player.points,'point')}</span>${player.streak > 1 ? `<span class="streak">🔥 ${player.streak} in a row</span>` : ''}</div>`).join('')}</div>`;
  }
  function track() {
    const player = current();
    return `<ol class="game-track" aria-label="Your progress">${stages.map(([name],i) => `<li class="${i < player.stage ? 'done' : i === player.stage ? 'now' : ''}"${i === player.stage ? ' aria-current="step"' : ''} title="${name}"><span class="sr-only">${name}</span></li>`).join('')}</ol>`;
  }
  const KINDS = {choice:'Pick one',binary:'Pick one',number:'Slide to guess',type:'Type the answer',order:'Tap in order',match:'Match the pairs',connect:'Find the connection'};
  const step = question => { const span = question.max-question.min; return span > 20000 ? 500 : span > 2000 ? 24 : 1; };
  const showNumber = (question,value) => `${question.min >= 1900 && !question.unit ? value : Number(value).toLocaleString('en-US')}${question.unit ? ` ${question.unit}` : ''}`;
  function answerArea(question) {
    if (question.kind === 'number') {
      const middle = question.min+Math.round((question.max-question.min)/2/step(question))*step(question);
      return `<div class="game-year"><output id="game-year-out" for="game-year">${esc(showNumber(question,middle))}</output><input id="game-year" type="range" min="${question.min}" max="${question.max}" step="${step(question)}" value="${middle}" aria-label="Your guess"><div><span id="game-low">${esc(showNumber(question,question.min))}</span><span id="game-high">${esc(showNumber(question,question.max))}</span></div><button type="button" class="button primary" data-lock>Lock it in</button></div>`;
    }
    if (question.kind === 'type') return `<div class="game-type"><input id="game-typed" type="text" enterkeyhint="done" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="Type your answer" aria-label="Your answer"><button type="button" data-typed class="button primary">Check</button></div>`;
    if (question.kind === 'order') return `<div class="game-options stack">${question.options.map((option,i) => `<button type="button" class="game-option" data-pick="${i}" aria-label="${esc(option)}"><b class="game-place" aria-hidden="true"></b><span>${esc(option)}</span></button>`).join('')}</div><div class="game-check"><button type="button" class="button primary" data-check disabled>Check order</button></div>`;
    if (question.kind === 'match') return `<div class="game-match"><div>${question.pairs.map(([left],i) => `<button type="button" class="game-option" data-left="${i}"><span>${esc(left)}</span></button>`).join('')}</div><div>${question.options.map((right,i) => `<button type="button" class="game-option" data-right="${i}"><span>${esc(right)}</span></button>`).join('')}</div></div><div class="game-check"><button type="button" class="button primary" data-check disabled>Check pairs</button></div>`;
    const clues = question.kind === 'connect' ? `<ul class="game-clues">${question.clues.map(clue => `<li>${esc(clue)}</li>`).join('')}</ul>` : '';
    return `${clues}<div class="game-options${question.kind === 'binary' ? ' two' : ''}">${question.options.map((option,i) => `<button type="button" class="game-option" data-answer="${i}">${question.swipe ? `<b aria-hidden="true">${i ? '👍' : '👎'}</b>` : `<kbd aria-hidden="true">${i+1}</kbd>`}<span>${esc(option)}</span></button>`).join('')}</div>`;
  }
  function hintFor(question) {
    if (question.kind === 'number') return question.margin ? `Get within ${showNumber({...question,min:0},question.margin)}${question.unit ? '' : question.margin === 1 ? ' year' : ' years'}.` : 'This one has to be exact.';
    if (question.kind === 'order') return 'Tap them one by one. Tap again to undo.';
    if (question.kind === 'match') return 'Tap one on the left, then its partner on the right.';
    return question.swipe ? 'Tap an answer, or swipe this card: left for false, right for true.' : '';
  }
  function nextQuestion() {
    closePopup();
    if (!game.deck.length) game.deck = buildDeck(game.genre);
    const question = game.question = game.deck.shift();
    const player = current();
    Object.assign(game,{left:timeFor(question),total:timeFor(question),open:true,picked:[],pairs:[],active:null});
    const hint = hintFor(question);
    root.innerHTML = `<div class="game-board"><div class="game-top"><span>${question.genre.icon} ${esc(question.genre.name)}</span><button type="button" class="text-btn" data-menu>Quit</button></div>
      <div id="game-hud">${hud()}</div><div id="game-track">${track()}</div>
      <div class="game-stage${question.swipe ? ' swipe' : ''}"><div id="game-hero" class="game-hero">${sprite(player.stage,'px-live')}<span>${stages[player.stage][0]}</span></div>
        <div><span class="game-kind">${question.swipe ? 'True or false' : KINDS[question.kind]}</span><h3 id="game-question" tabindex="-1"${question.prompt.length > 90 ? ' class="long"' : ''}>${question.emoji ? `<span class="game-emoji">${question.emoji}</span>` : ''}${esc(question.prompt)}</h3>${hint ? `<p class="game-hint">${hint}</p>` : ''}</div></div>
      ${settings.timer ? '<div class="game-timer" aria-hidden="true"><span id="game-time"></span></div>' : ''}
      ${answerArea(question)}
      <div class="game-lifelines"><button type="button" class="node" data-help${player.help && question.kind !== 'binary' ? '' : ' disabled'}>${['choice','connect'].includes(question.kind) ? '50:50' : 'Hint'}</button><button type="button" class="node" data-skip${player.skip ? '' : ' disabled'}>Skip</button></div><p id="game-clue" class="game-hint" aria-live="polite"></p></div>`;
    if (question.swipe) enableSwipe($('.game-stage'));
    tick();
  }
  // Drag the question card left for false, right for true.
  function enableSwipe(card) {
    let from = null, moved = 0;
    card.addEventListener('pointerdown',event => { if (game.open) { from = event.clientX; moved = 0; } });
    card.addEventListener('pointermove',event => {
      if (from === null || !game.open) return;
      moved = event.clientX-from;
      if (Math.abs(moved) > 8 && !card.hasPointerCapture(event.pointerId)) card.setPointerCapture(event.pointerId);
      card.style.transform = `translateX(${moved}px) rotate(${moved/28}deg)`;
      card.dataset.lean = moved > 70 ? 'True' : moved < -70 ? 'False' : '';
    });
    const release = event => {
      if (from === null) return;
      from = null;
      card.style.transform = '';
      const choice = event.type === 'pointerup' ? card.dataset.lean : '';
      card.dataset.lean = '';
      if (choice) settle(game.question.correct === choice,choice);
    };
    card.addEventListener('pointerup',release);
    card.addEventListener('pointercancel',release);
  }
  function focusQuestion() {
    const typed = $('#game-typed');
    if (typed && matchMedia('(hover:hover)').matches) typed.focus({preventScroll:true});
    else $('#game-question')?.focus({preventScroll:true});
    toView();
  }
  function tick() {
    const bar = $('#game-time');
    if (!bar) return;
    bar.style.width = `${100*game.left/game.total}%`;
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

  // choice is what the player answered, as text, or null when time ran out.
  function settle(right, choice) {
    if (!game.open) return;
    game.open = false;
    const player = current(), {question} = game;
    const gained = right ? RIGHT : WRONG;
    player.points += gained;
    if (right) {
      player.streak++;
      player.stage++;
      play(player.stage === last ? [523,659,784,1047,1319] : [523,784]);
    } else {
      player.streak = 0;
      player.lives--;
      game.missed.push({...question,choice});
      play([196,147],.14);
      navigator.vibrate?.(80);
    }
    player.log.push(right);
    if (question.key) {
      const seen = progress[question.genre.id] ??= {};
      seen[question.key] = right || seen[question.key] ? 1 : 0;
      save('computing-atlas-trivia-progress',progress);
    }
    const mark = (button,good) => {
      button.classList.add(good ? 'right' : 'wrong');
      button.insertAdjacentHTML('beforeend',`<b>${good ? '✓<span class="sr-only"> Correct</span>' : '✕<span class="sr-only"> Wrong</span>'}</b>`);
    };
    root.querySelectorAll('[data-answer]').forEach((button,i) => {
      if (question.options[i] === question.correct) mark(button,true);
      else if (question.options[i] === choice) mark(button,false);
    });
    root.querySelectorAll('[data-pick]').forEach((button,i) => mark(button,game.picked.indexOf(i) === question.items.indexOf(question.options[i])));
    root.querySelectorAll('[data-left]').forEach((button,i) => mark(button,question.options[game.pairs[i]] === question.pairs[i][1]));
    root.querySelectorAll('.game-option,.game-lifelines button,#game-year,[data-lock],[data-check],.game-type input,.game-type button').forEach(control => { control.disabled = true; });
    $('#game-hud').innerHTML = hud();
    $('#game-track').innerHTML = track();
    $('.game-board').classList.add(right ? 'cheer' : 'shake');
    $('#game-hero').innerHTML = `${sprite(player.stage,right ? 'px-evolve' : 'px-hurt')}<span>${stages[player.stage][0]}</span><b class="game-float ${right ? 'good' : 'bad'}" aria-hidden="true">${right ? '+' : ''}${signed(gained)}</b>`;
    const finished = player.stage === last || game.players.every(item => !item.lives);
    (right ? openToast : openPopup)(choice,player,gained,finished);
  }

  // ---------- the message after each answer ----------
  const popup = document.createElement('dialog');
  popup.id = 'game-popup';
  popup.setAttribute('aria-labelledby','game-verdict');
  document.body.append(popup);
  function closePopup() { hideToast(); if (popup.open) popup.close(); }
  function openPopup(choice, player, gained, finished) {
    const {question} = game;
    const others = game.players.filter(item => item !== player && item.lives);
    const label = finished ? 'See result' : others.length ? `Pass to ${others[0].name}` : 'Next question';
    const long = ['order','match'].includes(question.kind);
    const list = items => `<ol class="game-answer-list">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ol>`;
    const answer = question.kind === 'order' ? list(question.items) : question.kind === 'match' ? list(question.pairs.map(pair => pair.join(' – '))) : `<strong>${esc(question.correct)}</strong>`;
    const quip = remark(false,player,choice === null);
    popup.innerHTML = `<div class="popup-head"><div class="popup-hero">${sprite(player.stage,'px-hurt')}</div><div><h3 id="game-verdict" tabindex="-1">${choice === null ? 'Time’s up!' : 'Wrong answer!'}</h3><span class="popup-score">${plural(gained,'point')}</span></div></div>
      ${quip ? `<p class="popup-quip">${esc(quip)}</p>` : ''}
      <dl class="popup-answer">${choice && !long ? `<div class="yours"><dt>You said</dt><dd>${esc(choice)}</dd></div>` : ''}<div class="correct"><dt>${question.kind === 'order' ? 'Right order' : question.kind === 'match' ? 'Right pairs' : 'Right answer'}</dt><dd>${answer}</dd></div></dl>
      <p class="popup-why">${esc(question.why)}</p>
      <div class="game-actions"><button type="button" class="button primary" data-next="${finished ? 'end' : ''}">${label}</button>${finished ? '' : `<span class="popup-lives">${player.lives} ${player.lives === 1 ? 'life' : 'lives'} left</span>`}</div>`;
    popup.showModal();
    popup.querySelector('[data-next]').focus({preventScroll:true});
  }
  // A right answer shows a green bar, then moves on by itself. Tapping the bar moves on sooner.
  const toast = document.createElement('div');
  toast.id = 'game-toast';
  toast.setAttribute('role','status');
  document.body.append(toast);
  let moveOn = null;
  function hideToast() { clearTimeout(moveOn); moveOn = null; toast.innerHTML = ''; }
  function openToast(choice, player, gained, finished) {
    const {question} = game, quip = remark(true,player,false).replace(/^(Correct|Right)[.!] /,'');
    const exact = question.kind === 'number' && choice !== question.correct ? ` It’s ${question.correct}.` : '';
    const text = `${quip}${exact}`;
    const next = () => { hideToast(); if (finished) renderResult(); else advance(); };
    toast.innerHTML = `<button type="button"><span class="toast-head"><b>✓ Correct!</b><i>+${plural(gained,'point')}</i></span><span>${esc(text)}</span></button>`;
    toast.firstChild.onclick = next;
    moveOn = setTimeout(next,1100+text.split(/\s+/).length*130);
  }
  popup.addEventListener('cancel',event => { event.preventDefault(); popup.querySelector('[data-next]')?.click(); });
  popup.addEventListener('click',event => {
    const next = event.target.closest('[data-next]');
    if (!next) return;
    closePopup();
    if (next.dataset.next) renderResult(); else advance();
  });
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
    closePopup();
    const {players,genre,missed} = game;
    const ranked = [...players].sort((a,b) => b.stage-a.stage || b.points-a.points);
    const top = ranked[0], won = top.stage === last;
    const tied = players.length > 1 && ranked[0].stage === ranked[1].stage && ranked[0].points === ranked[1].points;
    if (players.length === 1) {
      const old = best[genre.id];
      best[genre.id] = {points:Math.max(old?.points ?? -Infinity,top.points),won:Boolean(old?.won || won)};
      save('computing-atlas-trivia-scores',best);
    }
    const title = players.length > 1 ? tied ? 'It’s a tie!' : `${top.name} wins!` : won ? 'You became a Transformer!' : top.stage ? `You made it to ${stages[top.stage][0]}` : 'Still a transistor';
    const others = shuffle(genres.filter(item => item !== genre && !best[item.id]?.won));
    const suggestion = others[0] ?? SURPRISE;
    const retry = genre !== SURPRISE && players.length === 1 && !won;
    game.share = `${title.replace('You became','I became').replace('You made','I made').replace('Still a','I’m still a')}\n${genre.icon} ${genre.name}\n${players.map(player => `${players.length > 1 ? `${player.name}: ` : ''}${player.log.map(ok => ok ? '🟩' : '🟥').join('')} ${plural(player.points,'point')}`).join('\n')}`;
    root.innerHTML = `<div class="game-board game-result"><div class="game-hero big">${sprite(top.stage,won ? 'px-evolve' : 'px-live')}${won ? burst() : ''}</div>
      <h3 tabindex="-1">${title}</h3>
      <p class="popup-quip result-roast">${esc(roast(top,won,tied))}</p>
      ${players.map(player => `<p class="game-score">${players.length > 1 ? `<strong>${player.name}</strong> · ${stages[player.stage][0]} · ` : ''}${plural(player.points,'point')} · ${player.log.filter(Boolean).length} of ${player.log.length} right</p>`).join('')}
      <div class="game-actions"><button type="button" class="button primary" data-genre="${retry ? genre.id : suggestion.id}">${retry ? 'Try again' : `Play ${esc(suggestion.name)}`}</button><button type="button" class="button outlined" data-menu>All genres</button><button type="button" class="button outlined" data-share>Share result</button></div>
      ${missed.length ? `<details class="game-missed"><summary>Review what was missed (${missed.length})</summary><ul>${missed.map(question => `<li><strong>${question.emoji ? `${question.emoji} ` : ''}${esc(question.prompt)}${question.clues ? ` ${esc(question.clues.join(', '))}` : ''}</strong>${question.choice && !['order','match'].includes(question.kind) ? `<span class="missed-yours">You said: ${esc(question.choice)}</span>` : ''}<span>Right answer: ${esc(question.correct)}. ${esc(question.why)}</span></li>`).join('')}</ul></details>` : ''}
      ${genre.reddit ? `<p class="game-hint">More on this topic: <a class="source-link" href="https://www.reddit.com/r/${genre.reddit}/" target="_blank" rel="noopener noreferrer">r/${genre.reddit} on Reddit</a></p>` : ''}</div>`;
    root.querySelector('h3').focus({preventScroll:true});
    toView();
  }
  // The share box works without the phone's own share menu, which some browsers and previews block.
  const SITE = 'https://transistor-to-transformer.vercel.app/trivia';
  const shareBox = document.createElement('dialog');
  shareBox.id = 'share-box';
  shareBox.setAttribute('aria-labelledby','share-title');
  document.body.append(shareBox);
  function share() {
    const text = `${game.share}\nAre you a tech nerd? ${SITE}`, link = encodeURIComponent(text);
    shareBox.innerHTML = `<h3 id="share-title">Share your result</h3>
      <textarea readonly rows="6" aria-label="Your result">${esc(text)}</textarea>
      <div class="game-actions"><a class="button primary" href="https://wa.me/?text=${link}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="button outlined" href="https://twitter.com/intent/tweet?text=${link}" target="_blank" rel="noopener noreferrer">X</a><button type="button" class="button outlined" data-copy>Copy</button>${navigator.share ? '<button type="button" class="button outlined" data-more>More apps</button>' : ''}<button type="button" class="text-btn" data-close>Close</button></div>
      <p role="status" class="share-status"></p>`;
    const box = shareBox.querySelector('textarea'), status = shareBox.querySelector('.share-status');
    const copyBox = () => { box.focus(); box.select(); box.setSelectionRange(0,text.length); try { return document.execCommand('copy'); } catch { return false; } };
    shareBox.onclick = async event => {
      const data = event.target.dataset;
      if (event.target === shareBox || 'close' in data) shareBox.close();
      if ('copy' in data) {
        let copied = copyBox();
        if (!copied) try { await navigator.clipboard.writeText(text); copied = true; } catch {}
        status.textContent = copied ? 'Copied. Paste it anywhere.' : 'Press and hold the text above to copy it.';
      }
      if ('more' in data) try { await navigator.share({text}); } catch (error) { if (error.name !== 'AbortError') status.textContent = 'The share menu is blocked here. Use Copy instead.'; }
    };
    shareBox.showModal();
  }

  // ---------- ordering, matching, typing and hints ----------
  function pick(option) {
    const {picked,question} = game, at = picked.indexOf(option);
    if (at >= 0) picked.splice(at,1); else picked.push(option);
    root.querySelectorAll('[data-pick]').forEach((button,i) => {
      const place = picked.indexOf(i);
      button.classList.toggle('chosen',place >= 0);
      button.querySelector('.game-place').textContent = place >= 0 ? place+1 : '';
      button.setAttribute('aria-label',`${question.options[i]}${place >= 0 ? `, number ${place+1}` : ''}`);
    });
    $('[data-check]').disabled = picked.length < question.options.length;
    play([330+60*picked.length],.05);
  }
  function pair(side, index) {
    const {pairs,question} = game;
    if (game.active && game.active.side !== side) {
      const left = side === 'left' ? index : game.active.index, right = side === 'right' ? index : game.active.index;
      pairs.forEach((value,i) => { if (value === right) pairs[i] = undefined; });
      pairs[left] = right;
      game.active = null;
      play([523],.05);
    } else game.active = game.active?.index === index ? null : {side,index};
    const paint = (button,number,active) => {
      button.classList.toggle('active',active);
      if (number === undefined) delete button.dataset.pair; else button.dataset.pair = number;
      button.setAttribute('aria-pressed',String(active || number !== undefined));
    };
    root.querySelectorAll('[data-left]').forEach((button,i) => paint(button,pairs[i] === undefined ? undefined : i+1,game.active?.side === 'left' && game.active.index === i));
    root.querySelectorAll('[data-right]').forEach((button,i) => { const left = pairs.indexOf(i); paint(button,left < 0 ? undefined : left+1,game.active?.side === 'right' && game.active.index === i); });
    $('[data-check]').disabled = question.pairs.some((_,i) => pairs[i] === undefined);
  }
  const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(the|a|an)\s+/,'').replace(/[\s.,'’"!-]+/g,'');
  // Forgives one slip in longer words, but never in numbers.
  function sameAnswer(typed, answer) {
    const a = plain(typed), b = plain(answer);
    if (a === b) return true;
    if (b.length < 5 || /\d/.test(b) || Math.abs(a.length-b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.slice(i+1) === b.slice(i+1) || a.slice(i+1) === b.slice(i) || a.slice(i) === b.slice(i+1)) return true;
    return a.length === b.length && a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2);
  }
  function help() {
    const {question} = game, clue = $('#game-clue');
    if (['choice','connect'].includes(question.kind)) {
      const wrong = [...root.querySelectorAll('[data-answer]')].filter((_,i) => question.options[i] !== question.correct);
      shuffle(wrong).slice(0,2).forEach(item => { item.disabled = true; item.classList.add('gone'); });
    } else if (question.kind === 'number') {
      const quarter = (question.max-question.min)/4, size = step(question), snap = value => question.min+Math.round((value-question.min)/size)*size;
      const low = Math.max(question.min,snap(question.value-quarter*(.5+Math.random()))), high = Math.min(question.max,snap(low+quarter*2));
      clue.textContent = `It’s between ${showNumber(question,low)} and ${showNumber(question,Math.max(high,question.value))}.`;
    } else if (question.kind === 'type') {
      const [answer] = question.answers;
      clue.textContent = answer.length > 1 ? `It starts with “${answer[0]}” and has ${answer.length} characters.` : 'It’s a single character.';
    } else if (question.kind === 'order') clue.textContent = `“${question.items[0]}” goes first.`;
    else clue.textContent = `“${question.pairs[0][0]}” goes with “${question.pairs[0][1]}”.`;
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
    else if ('typed' in data) checkTyped();
    else if ('share' in data) share();
    else if (data.answer !== undefined) settle(game.question.options[data.answer] === game.question.correct,game.question.options[data.answer]);
    else if ('lock' in data) {
      const guess = Number($('#game-year').value), {question} = game;
      settle(Math.abs(guess-question.value) <= question.margin,showNumber(question,guess));
    } else if (data.pick !== undefined) pick(Number(data.pick));
    else if (data.left !== undefined || data.right !== undefined) pair(data.left !== undefined ? 'left' : 'right',Number(data.left ?? data.right));
    else if ('check' in data) {
      const {question,picked,pairs} = game;
      if (question.kind === 'order') settle(picked.every((option,i) => question.options[option] === question.items[i]),inOrder(picked.map(option => question.options[option])));
      else settle(question.pairs.every(([,right],i) => question.options[pairs[i]] === right),'pairs');
    } else if ('help' in data) {
      current().help = false;
      button.disabled = true;
      help();
    } else if ('skip' in data) { current().skip = false; nextQuestion(); focusQuestion(); }
  });
  // Not a form, because pages shown inside a preview window can block forms.
  function checkTyped() {
    if (!game?.open) return;
    const typed = $('#game-typed').value.trim();
    if (!typed) { $('#game-typed').focus(); return; }
    settle(game.question.answers.some(answer => sameAnswer(typed,answer)),typed);
  }
  root.addEventListener('input',event => {
    if (event.target.id !== 'game-year') return;
    $('#game-year-out').textContent = showNumber(game.question,event.target.value);
  });
  root.addEventListener('keydown',event => {
    if (event.target.id === 'game-typed' && event.key === 'Enter' && !event.isComposing) { event.preventDefault(); checkTyped(); return; }
    if (game?.open && event.target.tagName !== 'INPUT' && /^[1-4]$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) root.querySelectorAll('.game-option')[event.key-1]?.click();
  });
  // The light and dark switch on the trivia page.
  const theme = document.getElementById('trivia-theme');
  const isLight = () => document.documentElement.dataset.mode === 'light';
  const nameTheme = () => { theme.textContent = isLight() ? 'Dark mode' : 'Light mode'; };
  theme?.addEventListener('click',() => {
    document.documentElement.dataset.mode = isLight() ? 'dark' : 'light';
    try { localStorage.setItem('computing-atlas-theme',isLight() ? 'light' : 'dark'); } catch {}
    nameTheme();
  });
  if (theme) nameTheme();
  renderMenu();
})();
