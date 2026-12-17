// Dad's Daily. Everything is saved in this browser (localStorage). No accounts, no server.
(function () {
  'use strict';

  const GOALS = [
    { id: 'walk', icon: '🚶', title: 'Walk', hint: 'Outside or treadmill' },
    { id: 'move', icon: '💪', title: "Today's workout", hint: '10 to 15 minutes' },
    { id: 'meds', icon: '💊', title: 'Medicine', hint: 'Every dose on time' },
    { id: 'water', icon: '💧', title: 'Water', hint: '6 glasses' },
    { id: 'protein', icon: '🍳', title: 'Protein breakfast', hint: 'Eggs, yogurt, sausage' },
    { id: 'sweet', icon: '🍫', title: 'One sweet', hint: 'One portion, after a meal' }
  ];

  // Each move: name, amount, how to do it, and optional seconds for a timer.
  const WORKOUTS = [
    { id: 'chair', icon: '🪑', title: 'Chair Workout', sub: 'All sitting down', mins: 10, moves: [
      ['Seated march', '1 minute', 'Sit tall at the front of a sturdy chair. March your feet, lifting knees high. Swing your arms.', 60],
      ['Arm circles', '10 forward, 10 back', 'Arms straight out to the sides. Make big slow circles.'],
      ['Leg kicks', '10 each leg', 'Straighten one knee until your leg is level, hold for 2 seconds, lower it slowly.'],
      ['Big reach ups', '10 times', 'Reach both arms high over your head, open your hands wide, then lower.'],
      ['Sit to stand', '8 times', 'Feet flat, lean forward, stand up tall. Sit down slowly, counting to 3. Use your hands if needed.'],
      ['Shoulder rolls', '10 times', 'Roll shoulders up, back and down. Big and slow.'],
      ['Deep breaths', '5 breaths', 'Breathe in through your nose for 4, out through your mouth for 6.']
    ] },
    { id: 'walk', icon: '🚶', title: 'Treadmill Walk', sub: 'Easy pace, big steps', mins: 0, moves: [
      ['Clip on', 'Before you start', 'Attach the safety clip to your shirt. Hold the handrails to start.'],
      ['Warm up', '3 minutes', 'Slow and easy, around 1.5 mph.', 180],
      ['Main walk', '', 'A pace where you can still talk, around 2 to 2.5 mph. Take big steps, swing your arms.', 0],
      ['Cool down', '2 minutes', 'Slow back down to 1.5 mph.', 120],
      ['Calf stretch', '20 seconds each leg', 'Off the treadmill, hands on the wall, one foot back, heel down.', 40]
    ] },
    { id: 'balance', icon: '⚖️', title: 'Counter Balance', sub: 'Hold the kitchen counter', mins: 10, moves: [
      ['Heel raises', '10 times', 'Hands on the counter. Rise up on your toes, then lower slowly.'],
      ['Toe raises', '10 times', 'Rock back on your heels, lifting your toes. Then lower.'],
      ['Side leg lifts', '8 each leg', 'Stand tall. Lift one leg out to the side, keep toes pointing forward, lower slowly.'],
      ['Feet together', '30 seconds', 'Stand with feet touching. Light hands on the counter.', 30],
      ['Heel to toe stand', '20 seconds each side', 'One foot right in front of the other, like on a tightrope. Switch.', 40],
      ['One leg stand', '10 seconds each leg', 'Hold the counter with both hands. Lift one foot just off the floor.', 20],
      ['March in place', '1 minute', 'Knees up high, one hand on the counter.', 60]
    ] },
    { id: 'big', icon: '🙌', title: 'Big Moves', sub: 'Think BIG with every move', mins: 10, moves: [
      ['Big step and reach', '8 each side', 'Take a big step forward and reach both arms forward at shoulder height. Step back.'],
      ['Big side steps', '8 each way', 'Step wide to the side and open your arms wide. Bring feet back together.'],
      ['Big arm swings', '20 swings', 'Stand tall and swing your arms forward and back, big and loud.'],
      ['Rock and reach', '10 each side', 'Shift your weight onto one foot and reach that arm up high. Rock to the other side.'],
      ['Wall push ups', '10 times', 'Hands on the wall at shoulder height. Bend elbows toward the wall, push back.'],
      ['Count out loud', 'During every move', 'Count in a big, loud voice. It keeps the rhythm and the voice strong.']
    ] },
    { id: 'stretch', icon: '🧘', title: 'Stretch & Posture', sub: 'Stand taller', mins: 10, moves: [
      ['Wall stand', '30 seconds', 'Back, shoulders and head against a wall. Stand tall. Breathe.', 30],
      ['Chin tucks', '10 times', 'Against the wall, gently pull your chin back like making a double chin. Hold 2 seconds.'],
      ['Chest opener', '20 seconds, 3 times', 'In a doorway, forearms on the frame, lean gently forward.', 60],
      ['Side bends', '5 each side', 'Sitting tall, reach one arm up and over your head to the side.'],
      ['Seated hamstring', '20 seconds each leg', 'Sit at the edge of a chair, one leg straight out, heel down. Lean forward gently.', 40],
      ['Trunk twist', '5 each side', 'Sitting tall, arms crossed, turn your upper body slowly left, then right.']
    ] },
    { id: 'hands', icon: '✋', title: 'Hands & Voice', sub: 'Fingers and a strong voice', mins: 10, moves: [
      ['Finger taps', '10 rounds each hand', 'Touch your thumb to each fingertip, one by one, crisp and big.'],
      ['Starfish and fist', '10 times each hand', 'Open your hand wide like a starfish. Then make a tight fist.'],
      ['Coin pick up', '20 coins', 'Pick up coins one at a time and drop them in a cup. Both hands.'],
      ['Write big', 'Your name 5 times', 'Write your name in big, large letters on a sheet of paper.'],
      ['Buttons', '1 shirt', 'Button and unbutton a shirt laid on the table.'],
      ['Loud reading', '2 minutes', 'Read a page of the paper out loud, like talking across the room.', 120]
    ] }
  ];
  // Which workout each day: Sun..Sat
  const SCHEDULE = ['stretch', 'chair', 'walk', 'balance', 'big', 'walk', 'hands'];

  const SWAPS = [
    ['🍨', 'Big bowl of ice cream', 'One ice cream bar'],
    ['🍫', 'Full-size candy bar', 'Two fun-size bars'],
    ['🥤', 'Regular soda', 'Diet soda or flavored seltzer'],
    ['🧋', 'Sweet tea', 'Half sweet, half unsweet'],
    ['🍪', 'A sleeve of cookies', 'Two cookies and a glass of milk'],
    ['🍩', 'Donut for breakfast', 'Eggs first, small sweet after lunch'],
    ['📺', 'Candy during TV', 'Popcorn or sugar-free gum'],
    ['🥛', 'Milkshake', 'Chocolate protein shake']
  ];

  const FOOD_TYPES = { Breakfast: ['🍳', 'c3'], Lunch: ['🥪', 'c0'], Dinner: ['🍽️', 'c1'], Snack: ['🥨', 'c2'], Sweet: ['🍪', 'c4'] };

  const DOC_QUESTIONS = [
    'Is it safe for me to walk on the treadmill, and how hard should I push?',
    'Should I see a physical therapist for Parkinson\'s exercise or balance?',
    'Should I see a speech therapist to keep my voice strong?',
    'Do I need to time protein meals around my Parkinson\'s medicine?',
    'Is my weight affecting my blood pressure, blood sugar, or joints?',
    'Can I see a dietitian to help with weight loss?',
    'Are any of my medicines making me gain weight or feel dizzy when I stand?',
    'What should I do if I fall?'
  ];

  // ---------- storage ----------
  const KEY = 'dadPlan.v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const state = Object.assign({ days: {}, weights: [], walkWeek: 1, name: 'Dad', docChecks: {}, docNote: '', foods: [], moveChecks: {} }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } };

  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayKey = () => dayKey(new Date());
  const doneOn = key => (state.days[key] || []).filter(id => GOALS.some(g => g.id === id)).length;
  const isDone = id => (state.days[todayKey()] || []).includes(id);
  const GOOD_DAY = 4;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const walkMinutes = () => Math.min(10 + (state.walkWeek - 1) * 5, 40); // 10, 15, 20 ... 40
  const todaysWorkout = () => WORKOUTS.find(w => w.id === SCHEDULE[new Date().getDay()]);

  // A photo-style card: colored tile with a big emoji, caption underneath.
  function card(tag, color, icon, title, italic, meta) {
    const c = el(tag, 'card');
    const tile = el('span', 'tile ' + color, icon);
    tile.setAttribute('aria-hidden', 'true');
    const cap = el('span', 'cap');
    cap.appendChild(el('span', 't', title));
    if (italic) cap.appendChild(el('em', null, italic));
    if (meta) cap.appendChild(el('span', 'm', meta));
    c.append(tile, cap);
    return c;
  }

  // ---------- header ----------
  function renderHeader() {
    const h = new Date().getHours();
    $('greeting').textContent = (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + state.name + '.';
    $('today-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
  }

  // ---------- today ----------
  function renderToday() {
    const grid = $('goal-grid');
    grid.innerHTML = '';
    GOALS.forEach((g, i) => {
      const done = isDone(g.id);
      const hint = g.id === 'walk' ? walkMinutes() + ' minutes' : g.id === 'move' ? todaysWorkout().title : g.hint;
      const c = card('button', 'c' + i, g.icon, g.title, hint);
      if (done) c.classList.add('done');
      c.setAttribute('aria-pressed', String(done));
      c.addEventListener('click', () => toggleGoal(g.id));
      grid.appendChild(c);
    });
    const n = doneOn(todayKey());
    $('done-count').textContent = n;
    $('total-count').textContent = GOALS.length;
    $('cheer').textContent = n === GOALS.length ? 'Every one. Great day!' : n >= GOOD_DAY ? 'That is a good day.' : n > 0 ? 'Keep going.' : 'Let\'s get started.';

    const w = todaysWorkout();
    const tw = $('today-workout');
    tw.innerHTML = '';
    const c = card('button', 'c5', w.icon, w.title, w.sub, workoutMins(w) + ' minutes · tap to start');
    c.addEventListener('click', () => { showPage('workouts'); openWorkout(w.id); });
    tw.appendChild(c);
  }

  function setGoal(id, on) {
    const key = todayKey();
    const list = (state.days[key] || []).filter(x => x !== id);
    state.days[key] = on ? list.concat(id) : list;
    save(); renderToday(); renderProgress();
  }
  const toggleGoal = id => setGoal(id, !isDone(id));

  // ---------- timers ----------
  function makeTimer(secs, onDone) {
    const wrap = el('div', 'timer');
    const clock = el('span', 'clock');
    const go = el('button', 'btn dark', 'Start');
    const reset = el('button', 'btn', 'Reset');
    wrap.append(clock, go, reset);
    let left = secs, handle = null;
    const show = () => { clock.textContent = Math.floor(left / 60) + ':' + pad(left % 60); };
    const stop = () => { clearInterval(handle); handle = null; go.textContent = left < secs && left > 0 ? 'Resume' : 'Start'; };
    go.addEventListener('click', () => {
      if (handle) return stop();
      if (left <= 0) left = secs;
      go.textContent = 'Pause';
      const end = Date.now() + left * 1000;
      handle = setInterval(() => {
        left = Math.max(0, Math.round((end - Date.now()) / 1000));
        show();
        if (left === 0) { stop(); clock.textContent = 'Done!'; beep(); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); if (onDone) onDone(); }
      }, 250);
    });
    reset.addEventListener('click', () => { stop(); left = secs; go.textContent = 'Start'; show(); });
    show();
    wrap.stop = stop;
    return wrap;
  }

  let audio;
  function beep() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.45].forEach(at => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = 880; g.gain.value = 0.3;
        o.connect(g); g.connect(audio.destination);
        o.start(audio.currentTime + at); o.stop(audio.currentTime + at + 0.3);
      });
    } catch (e) { /* no sound */ }
  }

  // ---------- workouts ----------
  const workoutMins = w => w.id === 'walk' ? walkMinutes() + 7 : w.mins;
  const movesFor = w => w.moves.map(([name, amt, how, secs]) => {
    if (w.id === 'walk' && name === 'Main walk') return [name, walkMinutes() + ' minutes', how, walkMinutes() * 60];
    return [name, amt, how, secs];
  });

  function renderWorkoutGrid() {
    const grid = $('workout-grid');
    grid.innerHTML = '';
    const todays = todaysWorkout().id;
    const dayNames = id => SCHEDULE.map((s, i) => s === id ? new Date(2024, 0, 7 + i).toLocaleDateString(undefined, { weekday: 'short' }) : null).filter(Boolean).join(', ');
    WORKOUTS.forEach((w, i) => {
      const c = card('button', 'c' + i, w.icon, w.title, w.sub, workoutMins(w) + ' min · ' + (w.id === todays ? 'Today' : dayNames(w.id)));
      c.addEventListener('click', () => openWorkout(w.id));
      grid.appendChild(c);
    });
  }

  let timers = [];
  function openWorkout(id) {
    const w = WORKOUTS.find(x => x.id === id);
    const key = todayKey() + ':' + id;
    const checks = state.moveChecks[key] || [];
    timers.forEach(t => t.stop()); timers = [];
    const d = $('workout-detail');
    d.innerHTML = '';
    const back = el('button', 'btn', '← All workouts');
    back.addEventListener('click', closeWorkout);
    d.appendChild(back);
    d.appendChild(el('h1', 'headline', w.title));
    d.appendChild(el('p', 'lede', w.sub + '. About ' + workoutMins(w) + ' minutes. Check off each one as you go.'));

    if (id === 'walk') {
      const r = el('div', 'row');
      const easier = el('button', 'btn', 'Make it shorter');
      const harder = el('button', 'btn', 'Make it longer');
      easier.addEventListener('click', () => { if (state.walkWeek > 1) { state.walkWeek--; save(); openWorkout(id); renderToday(); renderWorkoutGrid(); } });
      harder.addEventListener('click', () => { if (walkMinutes() < 40) { state.walkWeek++; save(); openWorkout(id); renderToday(); renderWorkoutGrid(); } });
      r.append(easier, harder);
      d.appendChild(el('p', 'note', 'Add 5 minutes each week when it feels easy, up to 40.'));
      d.appendChild(r);
    }

    const ul = el('ul', 'moves');
    const moves = movesFor(w);
    const finish = el('p', 'finish');
    const update = () => {
      const all = moves.every((_, i) => checks.includes(i));
      finish.textContent = all ? 'All done. Nice work! It\'s checked off on Today.' : (moves.length - checks.length) + ' to go.';
      if (all && !isDone('move')) setGoal('move', true);
      if (all && id === 'walk' && !isDone('walk')) setGoal('walk', true);
    };
    moves.forEach(([name, amt, how, secs], i) => {
      const li = el('li', 'move' + (checks.includes(i) ? ' done' : ''));
      const tick = el('button', 'tick', checks.includes(i) ? '✓' : '');
      tick.setAttribute('aria-label', 'Done: ' + name);
      tick.setAttribute('aria-pressed', String(checks.includes(i)));
      const mark = on => {
        const at = checks.indexOf(i);
        if (on && at < 0) checks.push(i);
        if (!on && at >= 0) checks.splice(at, 1);
        state.moveChecks[key] = checks; save();
        li.classList.toggle('done', on); tick.textContent = on ? '✓' : ''; tick.setAttribute('aria-pressed', String(on));
        update();
      };
      tick.addEventListener('click', () => mark(!checks.includes(i)));
      const h = el('h3', null, name + ' ');
      h.appendChild(el('span', 'amt', amt));
      li.append(tick, h, el('p', null, how));
      if (secs) { const t = makeTimer(secs, () => mark(true)); timers.push(t); li.appendChild(t); }
      ul.appendChild(li);
    });
    d.append(ul, finish);
    update();
    $('workout-list').hidden = true;
    d.hidden = false;
    window.scrollTo(0, 0);
  }
  function closeWorkout() {
    timers.forEach(t => t.stop()); timers = [];
    $('workout-detail').hidden = true;
    $('workout-list').hidden = false;
    window.scrollTo(0, 0);
  }

  // ---------- food ----------
  function renderFoods() {
    const grid = $('food-grid');
    grid.innerHTML = '';
    if (!state.foods.length) {
      grid.appendChild(el('p', 'note', 'No foods yet. Add a few he likes above.'));
      return;
    }
    const order = Object.keys(FOOD_TYPES);
    state.foods.slice().sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || a.name.localeCompare(b.name)).forEach(f => {
      const [icon, color] = FOOD_TYPES[f.type] || FOOD_TYPES.Dinner;
      const c = card('div', color, icon, f.name, f.type);
      c.classList.add('food');
      c.dataset.id = f.id;
      const del = el('button', 'del', 'Remove');
      del.setAttribute('aria-label', 'Remove ' + f.name);
      del.addEventListener('click', () => { state.foods = state.foods.filter(x => x.id !== f.id); save(); renderFoods(); });
      c.querySelector('.cap').appendChild(del);
      grid.appendChild(c);
    });
  }

  function addFoods(list) {
    let added = 0;
    list.forEach(f => {
      const name = String(f.name || '').trim().slice(0, 60);
      const type = FOOD_TYPES[f.type] ? f.type : 'Dinner';
      if (!name || state.foods.some(x => x.name.toLowerCase() === name.toLowerCase())) return;
      state.foods.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, type });
      added++;
    });
    save(); renderFoods();
    return added;
  }

  function setupFood() {
    $('food-form').addEventListener('submit', e => {
      e.preventDefault();
      const n = addFoods([{ name: $('food-name').value, type: $('food-type').value }]);
      $('food-msg').textContent = n ? 'Added.' : 'That one is already on the list.';
      $('food-name').value = '';
      $('food-name').focus();
    });
    $('pick-food').addEventListener('click', () => {
      if (!state.foods.length) { $('food-msg').textContent = 'Add some foods first.'; return; }
      const f = state.foods[Math.floor(Math.random() * state.foods.length)];
      $('food-msg').textContent = 'How about: ' + f.name + '?';
      document.querySelectorAll('.food').forEach(c => c.classList.toggle('picked', c.dataset.id === f.id));
    });
    // A link that carries the list, so foods added on Grace's phone can be opened on Dad's.
    $('share-foods').addEventListener('click', () => {
      if (!state.foods.length) { $('food-msg').textContent = 'Add some foods first.'; return; }
      const data = state.foods.map(f => [f.name, f.type]);
      const url = location.origin + location.pathname + '#foods=' + encodeURIComponent(JSON.stringify(data));
      const done = () => { $('food-msg').textContent = 'Link copied. Text it to Dad and open it on his phone to add these foods.'; };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, () => { $('food-msg').textContent = url; });
      else $('food-msg').textContent = url;
    });

    SWAPS.forEach(([icon, from, to], i) => {
      const c = card('div', 'c' + (i % 6), icon, to, 'instead of ' + from.toLowerCase());
      c.classList.add('food');
      $('swap-grid').appendChild(c);
    });
    renderFoods();
  }

  function importFromLink() {
    const m = location.hash.match(/^#foods=(.+)$/);
    if (!m) return;
    try {
      const n = addFoods(JSON.parse(decodeURIComponent(m[1])).map(([name, type]) => ({ name, type })));
      history.replaceState(null, '', location.pathname);
      showPage('food');
      $('food-msg').textContent = n ? 'Added ' + n + ' food' + (n > 1 ? 's' : '') + ' to the list.' : 'These foods were already on the list.';
    } catch (e) { /* bad link, ignore */ }
  }

  // ---------- progress ----------
  function streak() {
    const d = new Date();
    if (doneOn(dayKey(d)) < GOOD_DAY) d.setDate(d.getDate() - 1); // today still in progress
    let n = 0;
    while (doneOn(dayKey(d)) >= GOOD_DAY) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function renderProgress() {
    $('streak').textContent = streak();
    const grid = $('week-grid');
    grid.innerHTML = '';
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const n = doneOn(dayKey(d));
      const c = el('div', 'day' + (n >= GOOD_DAY ? ' good' : ''));
      c.append(el('span', null, i === 0 ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short' })), el('b', null, n));
      c.setAttribute('aria-label', d.toLocaleDateString(undefined, { weekday: 'long' }) + ': ' + n + ' goals');
      grid.appendChild(c);
    }
    renderWeights();
  }

  function renderWeights() {
    const log = $('weight-log');
    log.innerHTML = '';
    const w = state.weights.slice().sort((a, b) => a.date < b.date ? 1 : -1);
    w.slice(0, 10).forEach(entry => {
      const li = el('li', null, new Date(entry.date + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ': ' + entry.lbs + ' lb');
      const del = el('button', null, 'remove');
      del.addEventListener('click', () => { state.weights = state.weights.filter(x => x !== entry); save(); renderWeights(); });
      li.appendChild(del);
      log.appendChild(li);
    });
    const s = $('weight-summary');
    if (w.length >= 2) {
      const diff = +(w[w.length - 1].lbs - w[0].lbs).toFixed(1);
      s.textContent = diff > 0 ? 'Down ' + diff + ' lb since the first weigh-in. Great work!'
        : diff === 0 ? 'Holding steady. Keep at the daily goals.'
        : 'Up ' + (-diff) + ' lb since the first weigh-in. No worries, keep going.';
    } else s.textContent = w.length ? 'First weigh-in saved. Check again next week.' : '';
  }

  function setupProgress() {
    $('weight-save').addEventListener('click', () => {
      const v = parseFloat($('weight-input').value);
      if (!(v >= 50 && v <= 600)) { $('weight-input').focus(); return; }
      const key = todayKey();
      state.weights = state.weights.filter(x => x.date !== key).concat({ date: key, lbs: +v.toFixed(1) });
      $('weight-input').value = '';
      save(); renderWeights();
    });
  }

  // ---------- helper ----------
  function setupHelp() {
    const ul = $('doc-questions');
    DOC_QUESTIONS.forEach((q, i) => {
      const li = el('li'), lab = el('label'), cb = el('input');
      cb.type = 'checkbox'; cb.checked = !!state.docChecks[i];
      cb.addEventListener('change', () => { state.docChecks[i] = cb.checked; save(); });
      lab.append(cb, el('span', null, q));
      li.appendChild(lab); ul.appendChild(li);
    });
    $('doc-note').value = state.docNote;
    $('doc-note').addEventListener('input', e => { state.docNote = e.target.value; save(); });
    $('print-btn').addEventListener('click', () => window.print());
    $('name-input').value = state.name;
    $('name-save').addEventListener('click', () => { state.name = $('name-input').value.trim() || 'Dad'; save(); renderHeader(); });
    $('reset-all').addEventListener('click', () => {
      if (!window.confirm('Clear all checkmarks, foods, weights and notes saved on this device?')) return;
      localStorage.removeItem(KEY); location.reload();
    });
  }

  // ---------- nav ----------
  function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    document.querySelectorAll('.nav button').forEach(b => {
      if (b.dataset.page === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (name === 'workouts') closeWorkout(); else window.scrollTo(0, 0);
  }
  document.querySelectorAll('.nav button').forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));

  // Refresh when the day changes (left open overnight) or the tab comes back.
  let shownDay = todayKey();
  function refreshIfNewDay() {
    if (todayKey() !== shownDay) { shownDay = todayKey(); renderHeader(); renderToday(); renderWorkoutGrid(); renderProgress(); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfNewDay(); });
  setInterval(refreshIfNewDay, 60000);

  renderHeader();
  renderWorkoutGrid();
  setupFood();
  setupProgress();
  setupHelp();
  renderToday();
  renderProgress();
  importFromLink();
})();
