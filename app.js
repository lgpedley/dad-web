// Dad's Daily Plan. Everything is saved in this browser (localStorage). No accounts, no server.
(function () {
  'use strict';

  const GOALS = [
    { id: 'walk', icon: '🚶', title: 'Go for a walk', hint: 'Outside or on the treadmill. See the Move tab for today\'s minutes.' },
    { id: 'move', icon: '💪', title: 'Do the daily movement routine', hint: 'About 15 minutes. Stretch, balance, big moves, hands.' },
    { id: 'meds', icon: '💊', title: 'Take medicine on time', hint: 'Every dose, at the times the doctor set.' },
    { id: 'water', icon: '💧', title: 'Drink 6 glasses of water', hint: 'Water, sparkling water, or diet drinks count.' },
    { id: 'protein', icon: '🍳', title: 'Eat protein at breakfast', hint: 'Eggs, Greek yogurt, sausage, peanut butter toast.' },
    { id: 'sweet', icon: '🍫', title: 'One sweet, done smart', hint: 'One portion, after a meal, from a bowl. See Food tab.' }
  ];

  const EXERCISES = [
    { tag: 'Warm up', title: 'Seated big reaches', secs: 120, steps: [
      'Sit tall at the front of a sturdy chair.',
      'Reach both arms up high, open your hands wide, and stretch tall.',
      'Reach out to the left side as far as you can, then the right.',
      'Go slow and make every reach as BIG as you can.'
    ] },
    { tag: 'Strength', title: 'Sit to stand', secs: 120, steps: [
      'Sit in a sturdy chair without wheels, feet flat, nose over toes.',
      'Stand up all the way, tall and proud. Use your hands if you need to.',
      'Sit back down slowly, like you are counting to 3.',
      'Do as many as you can in 2 minutes. Rest when you need to.'
    ] },
    { tag: 'Balance', title: 'Counter balance', secs: 120, steps: [
      'Stand at the kitchen counter with both hands resting on it.',
      'Stand with feet close together for 20 seconds.',
      'Then put one foot in front of the other (heel near toe) for 20 seconds. Switch.',
      'Feeling steady? Try with just one hand resting on the counter.'
    ] },
    { tag: 'Big steps', title: 'March and step', secs: 120, steps: [
      'Hold the counter. March in place, lifting knees high.',
      'Swing your free arm big with each step.',
      'Then take one BIG step forward, and step back. Switch legs.',
      'Say "step" out loud with each step. It helps keep the rhythm.'
    ] },
    { tag: 'Stretch', title: 'Chest and back stretch', secs: 90, steps: [
      'Stand or sit tall. Clasp hands behind your back if you can, or hold the chair seat.',
      'Squeeze shoulder blades together and lift your chest. Hold 20 seconds.',
      'Then round forward, hug yourself, and stretch your upper back. Hold 20 seconds.',
      'This helps with stooped posture.'
    ] },
    { tag: 'Hands', title: 'Finger taps and fists', secs: 120, steps: [
      'Touch your thumb to each finger, one by one, as BIG and crisp as you can.',
      'Open your hand wide like a starfish, then make a tight fist. Repeat 10 times.',
      'Flip a coin or pick up coins one at a time and drop them in a cup.',
      'Do both hands.'
    ] },
    { tag: 'Voice', title: 'Read out loud, loud', secs: 120, steps: [
      'Pick a newspaper, a page of a book, or sports scores.',
      'Read it out loud, louder than feels normal, like talking across a room.',
      'Take a deep breath before each sentence.',
      'A strong voice now helps keep it strong later.'
    ] }
  ];

  const SWAPS = [
    ['A big bowl of ice cream', 'A single ice cream bar or a half-cup bowl', 'Same treat, about half the sugar.'],
    ['A full-size candy bar', 'Two fun-size bars', 'Still chocolate. Way less of it.'],
    ['Regular soda', 'Diet soda or flavored sparkling water', 'One of the easiest wins there is.'],
    ['Sweet tea', 'Half sweet, half unsweet tea', 'Then try going to one-quarter sweet.'],
    ['A sleeve of cookies', 'Two cookies on a plate with a glass of milk', 'The milk adds protein and fills you up.'],
    ['Donut for breakfast', 'Peanut butter toast, then a small sweet after lunch', 'Protein first keeps you full till lunch.'],
    ['Candy while watching TV', 'Sugar-free gum, popcorn, or a few dark chocolate squares', 'Hands busy, mouth busy, fewer calories.'],
    ['Milkshake', 'Chocolate protein shake (store-bought)', 'Tastes like a treat, has protein.']
  ];

  const MEALS = [
    ['Breakfast', 'Scrambled eggs with cheese and a slice of toast', 'or Greek yogurt with honey and granola'],
    ['Breakfast', 'Breakfast sandwich: egg, cheese, and turkey sausage on an English muffin', 'Make 5 at once and freeze them'],
    ['Lunch', 'Turkey and cheese sandwich on whole wheat with pickles', 'Pickles count as a crunchy side'],
    ['Lunch', 'Chili with beans (canned is fine)', 'Beans are fiber, and they hide in the chili'],
    ['Dinner', 'Grilled or rotisserie chicken with a baked potato', 'Store-bought rotisserie chicken is easy'],
    ['Dinner', 'Spaghetti with meat sauce, regular plate not a heaping one', 'Tomato sauce sneaks in some veggie'],
    ['Snack', 'Cheese stick, beef jerky, or a handful of peanuts', 'Salty and filling instead of sweet']
  ];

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
  const state = Object.assign({ days: {}, weights: [], walkWeek: 1, name: 'Dad', docChecks: {}, docNote: '' }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ } };

  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayKey = () => dayKey(new Date());
  const doneOn = key => (state.days[key] || []).filter(id => GOALS.some(g => g.id === id)).length;
  const GOOD_DAY = 4;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // ---------- header ----------
  function renderHeader() {
    const h = new Date().getHours();
    const part = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    $('greeting').textContent = part + ', ' + state.name;
    $('today-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  }

  // ---------- today ----------
  function renderToday() {
    const key = todayKey();
    const done = state.days[key] || [];
    const list = $('goal-list');
    list.innerHTML = '';
    GOALS.forEach(g => {
      const isDone = done.includes(g.id);
      const li = el('li');
      const b = el('button', 'goal' + (isDone ? ' done' : ''));
      b.setAttribute('aria-pressed', String(isDone));
      const box = el('span', 'box', isDone ? '✓' : '');
      box.setAttribute('aria-hidden', 'true');
      const txt = el('span');
      txt.appendChild(el('strong', null, g.icon + '  ' + g.title));
      txt.appendChild(el('span', 'hint', g.hint));
      b.append(box, txt);
      b.addEventListener('click', () => toggleGoal(g.id));
      li.appendChild(b);
      list.appendChild(li);
    });
    const n = doneOn(key);
    $('done-count').textContent = n;
    $('total-count').textContent = GOALS.length;
    $('done-bar').style.width = (100 * n / GOALS.length) + '%';
    $('cheer').textContent = n === GOALS.length ? 'Every goal done. That is a great day!'
      : n >= GOOD_DAY ? 'That counts as a good day. Streak is safe!'
      : n > 0 ? 'Nice start. Keep going!' : '';
  }

  function toggleGoal(id) {
    const key = todayKey();
    const done = state.days[key] || [];
    state.days[key] = done.includes(id) ? done.filter(x => x !== id) : done.concat(id);
    save();
    renderToday();
    renderProgress();
  }

  // ---------- timers ----------
  function makeTimer(root, secs, onDone) {
    let left = secs, handle = null;
    const clock = root.querySelector('.clock');
    const startBtn = root.querySelector('[data-act="start"]');
    const show = () => { clock.textContent = Math.floor(left / 60) + ':' + pad(left % 60); };
    const stop = () => { clearInterval(handle); handle = null; startBtn.textContent = left < secs ? 'Resume' : 'Start'; };
    const t = {
      setSecs(s) { stop(); secs = left = s; root.classList.remove('finished'); show(); startBtn.textContent = 'Start'; },
      reset() { t.setSecs(secs); }
    };
    startBtn.addEventListener('click', () => {
      if (handle) return stop();
      if (left <= 0) t.reset();
      root.classList.remove('finished');
      startBtn.textContent = 'Pause';
      const end = Date.now() + left * 1000;
      handle = setInterval(() => {
        left = Math.max(0, Math.round((end - Date.now()) / 1000));
        show();
        if (left === 0) {
          stop();
          startBtn.textContent = 'Start again';
          root.classList.add('finished');
          clock.textContent = 'Done!';
          beep();
          if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
          if (onDone) onDone();
        }
      }, 250);
    });
    root.querySelector('[data-act="reset"]').addEventListener('click', t.reset);
    show();
    return t;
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
    } catch (e) { /* no sound available */ }
  }

  // ---------- move ----------
  const walkMinutes = w => Math.min(10 + (w - 1) * 5, 40); // 10, 15, 20 ... up to 40
  let walkTimer;
  function renderWalk() {
    const m = walkMinutes(state.walkWeek);
    $('walk-week').textContent = state.walkWeek;
    $('walk-mins').textContent = m;
    walkTimer.setSecs(m * 60);
  }

  function setupMove() {
    walkTimer = makeTimer($('walk-timer'), 600, () => {
      const key = todayKey();
      if (!(state.days[key] || []).includes('walk')) toggleGoal('walk');
    });
    $('walk-up').addEventListener('click', () => { if (walkMinutes(state.walkWeek) < 40) { state.walkWeek++; save(); renderWalk(); } });
    $('walk-down').addEventListener('click', () => { if (state.walkWeek > 1) { state.walkWeek--; save(); renderWalk(); } });
    renderWalk();

    const wrap = $('exercise-list');
    EXERCISES.forEach((ex, i) => {
      const c = el('div', 'card ex');
      c.appendChild(el('span', 'tag', (i + 1) + '. ' + ex.tag));
      c.appendChild(el('h4', null, ex.title));
      const ol = el('ol');
      ex.steps.forEach(s => ol.appendChild(el('li', null, s)));
      c.appendChild(ol);
      const t = el('div', 'timer');
      t.innerHTML = '<p class="clock"></p><div class="row"><button class="btn go" data-act="start">Start</button><button class="btn" data-act="reset">Reset</button></div>';
      c.appendChild(t);
      wrap.appendChild(c);
      makeTimer(t, ex.secs, i === EXERCISES.length - 1 ? () => {
        const key = todayKey();
        if (!(state.days[key] || []).includes('move')) toggleGoal('move');
      } : null);
    });
  }

  // ---------- food ----------
  function setupFood() {
    const sw = $('swap-list');
    SWAPS.forEach(([from, to, note]) => {
      const c = el('div', 'card swap');
      c.append(el('span', 'from', from), el('span', 'arrow', '→'), el('span', 'to', to), el('p', 'swap-note', note));
      c.querySelector('.arrow').setAttribute('aria-label', 'swap for');
      sw.appendChild(c);
    });
    const ml = $('meal-list');
    MEALS.forEach(([when, what, tip]) => {
      const c = el('div', 'card');
      c.append(el('span', 'tag', when), el('p', null, what));
      c.querySelector('p').style.margin = '.2rem 0';
      c.querySelector('p').style.fontWeight = '700';
      c.appendChild(el('p', 'small', tip)).style.margin = '0';
      ml.appendChild(c);
    });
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
      const c = el('div', 'day' + (n >= GOOD_DAY ? ' good' : '') + (i === 0 ? ' today' : ''));
      c.append(el('span', null, d.toLocaleDateString(undefined, { weekday: 'short' })), el('b', null, n));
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
      s.textContent = diff > 0 ? 'Down ' + diff + ' lb since you started. Great work!'
        : diff === 0 ? 'Holding steady. Keep at the daily goals.'
        : 'Up ' + (-diff) + ' lb since you started. No worries, keep going.';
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
      if (!window.confirm('Clear all checkmarks, weights and notes saved on this device?')) return;
      localStorage.removeItem(KEY); location.reload();
    });
  }

  // ---------- tabs ----------
  function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.page === name)));
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));

  // Refresh when the day changes (left open overnight) or the tab comes back.
  let shownDay = todayKey();
  function refreshIfNewDay() {
    if (todayKey() !== shownDay) { shownDay = todayKey(); renderHeader(); renderToday(); renderProgress(); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshIfNewDay(); });
  setInterval(refreshIfNewDay, 60000);

  renderHeader();
  setupMove();
  setupFood();
  setupProgress();
  setupHelp();
  renderToday();
  renderProgress();
})();
