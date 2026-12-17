// Dad's Daily. Saved in this browser (localStorage); when logged in, also synced to the
// family account so Dad's phone and Grace's phone see the same thing.
(function () {
  'use strict';

  const GOALS = [
    { id: 'walk', icon: 'walk', title: 'Walk', hint: 'Outside or treadmill' },
    { id: 'move', icon: 'dumbbell', title: "Today's workout", hint: '10 to 15 minutes' },
    { id: 'meds', icon: 'pill', title: 'Medicine', hint: 'Every dose on time' },
    { id: 'water', icon: 'water', title: 'Water', hint: '6 glasses' },
    { id: 'protein', icon: 'pan', title: 'Protein breakfast', hint: 'Eggs, yogurt, sausage' },
    { id: 'sweet', icon: 'cookie', title: 'One sweet', hint: 'One portion, after a meal' }
  ];

  // Each move: [name, amount, how to do it, timer seconds (optional), YouTube video id (optional)].
  // Videos are short how-to clips from physical therapists and health systems, checked by hand.
  const WORKOUTS = [
    { id: 'chair', icon: 'chair', title: 'Chair Workout', sub: 'All sitting down', mins: 10,
      video: ['AZV3_NfcpVs', "Follow along: Sit 'n' Fit (Parkinson's Foundation, 14 min)"], moves: [
      ['Seated march', '1 minute', 'Sit tall at the front of a sturdy chair. March your feet, lifting knees high. Swing your arms.', 60, 'xxf93bq9-vA'],
      ['Arm circles', '10 forward, 10 back', 'Arms straight out to the sides. Make big slow circles.', 0, '5R2aFtejVlE'],
      ['Leg kicks', '10 each leg', 'Straighten one knee until your leg is level, hold for 2 seconds, lower it slowly.', 0, 'VuJZ6dqMf8M'],
      ['Big reach ups', '10 times', 'Reach both arms high over your head, open your hands wide, then lower.', 0, 'U_MBT_gC7Ps'],
      ['Sit to stand', '8 times', 'Feet flat, lean forward, stand up tall. Sit down slowly, counting to 3. Use your hands if needed.', 0, 'ITv-_BkcrD0'],
      ['Shoulder rolls', '10 times', 'Roll shoulders up, back and down. Big and slow.', 0, 'XbzY45Z5DE8'],
      ['Deep breaths', '5 breaths', 'Breathe in through your nose for 4, out through your mouth for 6.', 0, 'qhcBjSirMss']
    ] },
    { id: 'walk', icon: 'treadmill', title: 'Treadmill Walk', sub: 'Easy pace, big steps', mins: 0,
      video: ['jkJkmy8IHXU', 'How to walk on a treadmill (2 min)'], moves: [
      ['Clip on', 'Before you start', 'Attach the safety clip to your shirt. Hold the handrails to start.', 0, 'jkJkmy8IHXU'],
      ['Warm up', '3 minutes', 'Slow and easy, around 1.5 mph.', 180],
      ['Main walk', '', 'A pace where you can still talk, around 2 to 2.5 mph. Take big steps, swing your arms.', 0],
      ['Cool down', '2 minutes', 'Slow back down to 1.5 mph.', 120],
      ['Calf stretch', '20 seconds each leg', 'Off the treadmill, hands on the wall, one foot back, heel down.', 40, 'tUA4MO1kXV8']
    ] },
    { id: 'balance', icon: 'balance', title: 'Counter Balance', sub: 'Hold the kitchen counter', mins: 10,
      video: ['uOljoOvycuo', "Follow along: Balance (Parkinson's Foundation, 14 min)"], moves: [
      ['Heel raises', '10 times', 'Hands on the counter. Rise up on your toes, then lower slowly.', 0, 'MW2WG5l-fYE'],
      ['Toe raises', '10 times', 'Rock back on your heels, lifting your toes. Then lower.', 0, 'jbh9Wzt2Lfk'],
      ['Side leg lifts', '8 each leg', 'Stand tall. Lift one leg out to the side, keep toes pointing forward, lower slowly.', 0, 'l_U2uoePtS4'],
      ['Feet together', '30 seconds', 'Stand with feet touching. Light hands on the counter.', 30, 'AOcQoURMnP4'],
      ['Heel to toe stand', '20 seconds each side', 'One foot right in front of the other, like on a tightrope. Switch.', 40, '_ZPmfGXwlGQ'],
      ['One leg stand', '10 seconds each leg', 'Hold the counter with both hands. Lift one foot just off the floor.', 20, '4s-FOz95u5E'],
      ['March in place', '1 minute', 'Knees up high, one hand on the counter.', 60, 'XIhqeDe4TLE']
    ] },
    { id: 'big', icon: 'big', title: 'Big Moves', sub: 'Think BIG with every move', mins: 10,
      video: ['2dS90O_cVGM', "Big movement exercises for Parkinson's (3 min)"], moves: [
      ['Big step and reach', '8 each side', 'Take a big step forward and reach both arms forward at shoulder height. Step back.', 0, '2dS90O_cVGM'],
      ['Big side steps', '8 each way', 'Step wide to the side and open your arms wide. Bring feet back together.', 0, 'arUBoAxSLVA'],
      ['Big arm swings', '20 swings', 'Stand tall and swing your arms forward and back, big and loud.'],
      ['Rock and reach', '10 each side', 'Shift your weight onto one foot and reach that arm up high. Rock to the other side.'],
      ['Wall push ups', '10 times', 'Hands on the wall at shoulder height. Bend elbows toward the wall, push back.', 0, 'wIPJvBQs7RA'],
      ['Count out loud', 'During every move', 'Count in a big, loud voice. It keeps the rhythm and the voice strong.']
    ] },
    { id: 'stretch', icon: 'stretch', title: 'Stretch & Posture', sub: 'Stand taller', mins: 10,
      video: ['effXAxgxXb0', "Posture exercises for Parkinson's (6 min)"], moves: [
      ['Wall stand', '30 seconds', 'Back, shoulders and head against a wall. Stand tall. Breathe.', 30, 'Tv7ZH2iFEpI'],
      ['Chin tucks', '10 times', 'Against the wall, gently pull your chin back like making a double chin. Hold 2 seconds.', 0, '7rnlAVhAK-8'],
      ['Chest opener', '20 seconds, 3 times', 'In a doorway, forearms on the frame, lean gently forward.', 60, 'B9uY01NoqBg'],
      ['Side bends', '5 each side', 'Sitting tall, reach one arm up and over your head to the side.', 0, 'RTZf-pIlaWg'],
      ['Seated hamstring', '20 seconds each leg', 'Sit at the edge of a chair, one leg straight out, heel down. Lean forward gently.', 40, 'u55F2jOzBVI'],
      ['Trunk twist', '5 each side', 'Sitting tall, arms crossed, turn your upper body slowly left, then right.', 0, 'fBQ1nMmf3b0']
    ] },
    { id: 'hands', icon: 'hand', title: 'Hands & Voice', sub: 'Fingers and a strong voice', mins: 10,
      video: ['au67q96Xmhs', "Hand exercises for Parkinson's (6 min)"], moves: [
      ['Finger taps', '10 rounds each hand', 'Touch your thumb to each fingertip, one by one, crisp and big.', 0, 'au67q96Xmhs'],
      ['Starfish and fist', '10 times each hand', 'Open your hand wide like a starfish. Then make a tight fist.', 0, 'Glj2ozTzVe4'],
      ['Coin pick up', '20 coins', 'Pick up coins one at a time and drop them in a cup. Both hands.'],
      ['Write big', 'Your name 5 times', 'Write your name in big, large letters on a sheet of paper.'],
      ['Buttons', '1 shirt', 'Button and unbutton a shirt laid on the table.'],
      ['Loud voice', '5 minutes', 'Follow along with the video, or read a page of the paper out loud like talking across the room.', 120, 'AHlSjkjkmd8']
    ] }
  ];
  // Which workout each day: Sun..Sat
  const SCHEDULE = ['stretch', 'chair', 'walk', 'balance', 'big', 'walk', 'hands'];
  const yt = id => 'https://www.youtube.com/watch?v=' + id;

  // Places to walk near home: [title, minutes each way (null = drive), miles each way, how to get there, map search].
  // Street-corner turnaround points, measured along the streets at an easy 2.5 mph.
  // Only landmark names go here, never the home address.
  const PLACES = [
    ['37th St corner', 4, 0.16, 'Down 115th Ave SE to the 37th St SE corner, then back.', '115th Ave SE & 37th St SE'],
    ['West on 37th', 8, 0.35, 'Along 37th St SE to the 113th Ave SE corner, then turn around.', '113th Ave SE & 37th St SE'],
    ['North to 31st', 9, 0.36, 'Up 115th Ave SE to the 31st St SE corner, then back.', '115th Ave SE & 31st St SE'],
    ['South to 42nd', 10, 0.42, 'Down 115th Ave SE to 42nd Pl SE, then back.', '115th Ave SE & 42nd Pl SE'],
    ['Centennial Trail', null, null, 'A short drive. Flat, paved trail with parking at Machias Park. Great for longer walks.', 'Centennial Trailhead At Machias Park']
  ];
  const PLACES_AREA = 'Snohomish, WA';

  const SWAPS = [
    ['icecream', 'Big bowl of ice cream', 'One ice cream bar'],
    ['candy', 'Full-size candy bar', 'Two fun-size bars'],
    ['soda', 'Regular soda', 'Diet soda or flavored seltzer'],
    ['tea', 'Sweet tea', 'Half sweet, half unsweet'],
    ['milk', 'A sleeve of cookies', 'Two cookies and a glass of milk'],
    ['donut', 'Donut for breakfast', 'Eggs first, small sweet after lunch'],
    ['popcorn', 'Candy during TV', 'Popcorn or sugar-free gum'],
    ['shake', 'Milkshake', 'Chocolate protein shake']
  ];

  const FOOD_TYPES = { Breakfast: ['pan', 'c3'], Lunch: ['sandwich', 'c0'], Dinner: ['plate', 'c1'], Snack: ['popcorn', 'c2'], Sweet: ['cookie', 'c4'] };

  // Meal ideas, matched by words in the foods Dad likes. Each idea: [name, meal type].
  const IDEAS = [
    [['burger', 'hamburger', 'cheeseburger'], [['Single-patty cheeseburger with baked fries', 'Dinner'], ['Turkey burger with pickles and cheese', 'Dinner'], ['Burger in a bowl: patty, cheese, pickles over rice', 'Lunch']]],
    [['beef', 'roast', 'pot roast'], [['Slow cooker pot roast with potatoes', 'Dinner'], ['Roast beef sandwich on whole wheat', 'Lunch'], ['Beef and rice skillet', 'Dinner']]],
    [['steak'], [['Sirloin steak with a baked potato', 'Dinner'], ['Steak and eggs', 'Breakfast'], ['Steak tacos with salsa', 'Dinner']]],
    [['meatloaf', 'meatball'], [['Turkey meatloaf with mashed potatoes', 'Dinner'], ['Meatloaf sandwich', 'Lunch'], ['Spaghetti with turkey meatballs', 'Dinner']]],
    [['chicken', 'wings', 'tenders', 'nuggets'], [['Rotisserie chicken with a baked potato', 'Dinner'], ['Air-fryer chicken tenders', 'Dinner'], ['Grilled chicken sandwich', 'Lunch'], ['BBQ chicken drumsticks', 'Dinner']]],
    [['turkey'], [['Turkey and cheese sandwich', 'Lunch'], ['Turkey chili', 'Dinner'], ['Turkey sausage and egg muffin', 'Breakfast']]],
    [['pork', 'ribs', 'bbq', 'pulled', 'chop'], [['Pulled pork sandwich, one bun', 'Dinner'], ['Baked pork chop with applesauce', 'Dinner'], ['BBQ chicken instead of ribs', 'Dinner']]],
    [['ham', 'sausage', 'bacon', 'hot dog', 'brat'], [['Turkey bacon and eggs', 'Breakfast'], ['Ham and cheese omelet', 'Breakfast'], ['Chicken sausage on a bun with mustard', 'Lunch']]],
    [['egg', 'omelet', 'scramble'], [['Scrambled eggs with cheese', 'Breakfast'], ['Egg muffin cups (make a batch)', 'Breakfast'], ['Breakfast burrito with eggs and cheese', 'Breakfast']]],
    [['pancake', 'waffle', 'french toast'], [['Protein pancakes (mix with an egg)', 'Breakfast'], ['Whole wheat waffle with peanut butter', 'Breakfast'], ['French toast, 2 slices, light syrup', 'Breakfast']]],
    [['pizza'], [['Thin crust pizza, 2 slices', 'Dinner'], ['English muffin pizzas', 'Lunch'], ['Chicken and cheese flatbread', 'Dinner']]],
    [['spaghetti', 'pasta', 'lasagna', 'mac', 'noodle', 'alfredo'], [['Spaghetti with meat sauce, 1 cup', 'Dinner'], ['Baked ziti with ground turkey', 'Dinner'], ['Mac and cheese with chicken mixed in', 'Dinner']]],
    [['taco', 'burrito', 'enchilada', 'quesadilla', 'nacho', 'mexican'], [['Chicken tacos with salsa and cheese', 'Dinner'], ['Burrito bowl: rice, beans, chicken', 'Lunch'], ['Chicken quesadilla', 'Lunch']]],
    [['chili', 'soup', 'stew'], [['Chili with lean beef and beans', 'Dinner'], ['Chicken noodle soup', 'Lunch'], ['Beef stew', 'Dinner']]],
    [['fish', 'shrimp', 'salmon', 'tuna', 'catfish', 'cod'], [['Baked fish with tartar sauce', 'Dinner'], ['Shrimp and rice', 'Dinner'], ['Tuna melt', 'Lunch']]],
    [['sandwich', 'blt', 'sub', 'club', 'grilled cheese'], [['Turkey club on whole wheat', 'Lunch'], ['Grilled cheese with tomato soup', 'Lunch'], ['BLT with turkey bacon', 'Lunch']]],
    [['potato', 'fries', 'tots'], [['Baked potato with cheese and chili', 'Dinner'], ['Air-fryer fries', 'Snack'], ['Loaded baked potato with chicken', 'Dinner']]],
    [['rice', 'fried rice', 'chinese', 'stir'], [['Chicken fried rice (go easy on the oil)', 'Dinner'], ['Teriyaki chicken and rice', 'Dinner'], ['Beef and rice bowl', 'Dinner']]],
    [['chip', 'cracker', 'popcorn', 'pretzel', 'jerky', 'nut', 'cheese'], [['Popcorn (one bowl)', 'Snack'], ['Cheese stick and crackers', 'Snack'], ['Beef jerky', 'Snack'], ['Handful of peanuts', 'Snack']]],
    [['ice cream', 'shake', 'frozen'], [['Ice cream bar', 'Sweet'], ['Chocolate protein shake', 'Sweet'], ['Frozen yogurt cup', 'Sweet']]],
    [['chocolate', 'candy', 'reese', 'snickers', 'm&m', 'brownie'], [['Two fun-size candy bars', 'Sweet'], ['Chocolate pudding cup', 'Sweet'], ['Greek yogurt with chocolate chips', 'Sweet']]],
    [['cookie', 'cake', 'pie', 'donut', 'cupcake', 'pastry', 'cinnamon'], [['Two cookies and a glass of milk', 'Sweet'], ['Angel food cake with whipped cream', 'Sweet'], ['Sugar-free pudding with whipped cream', 'Sweet']]]
  ];
  const TYPE_IDEAS = {
    Breakfast: [['Scrambled eggs with cheese and toast', 'Breakfast'], ['Greek yogurt with honey and granola', 'Breakfast'], ['Peanut butter toast', 'Breakfast']],
    Lunch: [['Turkey and cheese sandwich', 'Lunch'], ['Chicken noodle soup', 'Lunch'], ['Chicken quesadilla', 'Lunch']],
    Dinner: [['Rotisserie chicken with a baked potato', 'Dinner'], ['Spaghetti with meat sauce, 1 cup', 'Dinner'], ['Chili with lean beef and beans', 'Dinner']],
    Snack: [['Cheese stick', 'Snack'], ['Popcorn (one bowl)', 'Snack'], ['Beef jerky', 'Snack']],
    Sweet: [['Ice cream bar', 'Sweet'], ['Chocolate pudding cup', 'Sweet'], ['Two cookies and a glass of milk', 'Sweet']]
  };

  // Short, sourced facts on how exercise may help slow Parkinson's symptoms. Not a cure.
  // [big number, what it means, source name, source link]
  const FACTS = [
    ['2.5 hrs', 'People with Parkinson\'s who exercised at least 2.5 hours a week (about 20 minutes a day) had a slower decline in quality of life.', 'Parkinson\'s Foundation, Parkinson\'s Outcomes Project', 'https://www.parkinson.org/living-with-parkinsons/treatment/exercise'],
    ['5 years', 'In a study of 237 people with Parkinson\'s, those who kept up about 4 hours a week of exercise like walking had slower decline in balance and walking 5 years later. Sticking with it mattered more than how fit they were at the start.', 'American Academy of Neurology, 2022', 'https://www.aan.com/PressRoom/Home/PressRelease/4946'],
    ['Steady', 'In a 6-month study of 128 people recently diagnosed, brisk treadmill exercise (heart pumping hard) kept motor symptoms from getting worse, while the group that did not exercise more got worse.', 'JAMA Neurology, 2018 (SPARK study)', 'https://michaeljfox.org/news/high-intensity-treadmill-exercise-may-slow-parkinsons-progression'],
    ['67%', 'Tai chi twice a week for 6 months led to 67% fewer falls than stretching, plus better balance and longer steps.', 'New England Journal of Medicine, 2012 (via NIH)', 'https://www.nih.gov/node/5776'],
    ['6 months', 'Exercise programs that lasted longer than 6 months gave real gains in balance and mobility, no matter how hard the workouts were. Easy counts if you keep doing it.', 'Parkinson\'s Foundation', 'https://www.parkinson.org/living-with-parkinsons/treatment/exercise'],
    ['2x a week', 'Twice-a-week tango dance classes helped people with Parkinson\'s improve their movement, balance and walking speed.', 'Parkinson\'s Foundation', 'https://www.parkinson.org/living-with-parkinsons/treatment/exercise']
  ];

  // ---------- storage ----------
  const KEY = 'dadPlan.v1';
  const AUTH_KEY = 'dadPlan.auth';
  const DEFAULTS = () => ({ days: {}, weights: [], walkAdjust: 0, walkStart: '', name: 'Dad', foods: [], moveChecks: {}, walks: [] });
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let state = Object.assign(DEFAULTS(), load());
  function migrate() {
    if (state.walkWeek) { state.walkAdjust = (state.walkAdjust || 0) + state.walkWeek - 1; delete state.walkWeek; }
    if (typeof state.walkAdjust !== 'number') state.walkAdjust = 0;
  }
  migrate();
  let auth = (() => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch (e) { return null; } })();
  const writeLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ } };
  const save = () => { writeLocal(); if (auth) { state.dirty = true; writeLocal(); schedulePush(); } };

  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayKey = () => dayKey(new Date());
  const doneOn = key => (state.days[key] || []).filter(id => GOALS.some(g => g.id === id)).length;
  const isDone = id => (state.days[todayKey()] || []).includes(id);
  const GOOD_DAY = 4;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // The walk goal goes up 5 minutes every week on its own (10, 15, 20 ... up to 40),
  // counted from the first day the site was used. "Shorter"/"Longer" nudge it.
  const DAY_MS = 864e5;
  const walkWeekNum = () => state.walkStart ? Math.max(0, Math.floor((new Date(todayKey() + 'T12:00') - new Date(state.walkStart + 'T12:00')) / (7 * DAY_MS))) : 0;
  const walkMinutes = () => Math.max(10, Math.min(40, 10 + 5 * (walkWeekNum() + state.walkAdjust)));
  const todaysWorkout = () => WORKOUTS.find(w => w.id === SCHEDULE[new Date().getDay()]);
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // A photo-style card: colored tile with a big emoji, caption underneath.
  function card(tag, color, icon, title, italic, meta) {
    const c = el(tag, 'card');
    const tile = el('span', 'tile ' + color);
    tile.setAttribute('aria-hidden', 'true');
    tile.innerHTML = window.art(icon, color.charCodeAt(1));
    const cap = el('span', 'cap');
    cap.appendChild(el('span', 't', title));
    if (italic) cap.appendChild(el('em', null, italic));
    if (meta) cap.appendChild(el('span', 'm', meta));
    c.append(tile, cap);
    return c;
  }
  // Videos play inside the site, in a full-screen player with a big Back button.
  function videoLink(id, text, main, title) {
    const a = el('a', 'vid' + (main ? ' main' : ''), '▶ ' + text);
    a.href = yt(id);
    a.addEventListener('click', e => { e.preventDefault(); openVideo(id, title || text); });
    return a;
  }
  function openVideo(id, title) {
    $('player-title').textContent = title;
    $('player-frame').src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    $('player-yt').href = yt(id);
    $('player').hidden = false;
    document.body.classList.add('playing');
    history.pushState({ video: id }, '');
    $('player-back').focus();
  }
  function closeVideo(fromHistory) {
    if ($('player').hidden) return;
    $('player-frame').src = 'about:blank';
    $('player').hidden = true;
    document.body.classList.remove('playing');
    if (!fromHistory && history.state && history.state.video) history.back();
  }
  window.addEventListener('popstate', () => closeVideo(true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

  // ---------- header ----------
  function renderHeader() {
    const h = new Date().getHours();
    $('greeting').textContent = (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + state.name + '.';
    $('today-date').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    $('acct-link').textContent = auth ? auth.username : 'Log in';
    $('foot-saved').textContent = auth ? 'Saved to your account' : 'Saved on this device';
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
  const movesFor = w => w.moves.map(([name, amt, how, secs, vid]) => {
    if (w.id === 'walk' && name === 'Main walk') return [name, walkMinutes() + ' minutes', how, walkMinutes() * 60, vid];
    return [name, amt, how, secs, vid];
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
    d.appendChild(el('p', 'lede', w.sub + '. About ' + workoutMins(w) + ' minutes. Tap ▶ to see how, then check each one off.'));
    if (w.video) d.appendChild(videoLink(w.video[0], w.video[1], true));

    if (id === 'walk') {
      const r = el('div', 'row');
      const easier = el('button', 'btn', 'Make it shorter');
      const harder = el('button', 'btn', 'Make it longer');
      const change = delta => { state.walkAdjust += delta; save(); openWorkout(id); renderToday(); renderWorkoutGrid(); renderWalk(); };
      easier.addEventListener('click', () => { if (walkMinutes() > 10) change(-1); });
      harder.addEventListener('click', () => { if (walkMinutes() < 40) change(1); });
      r.append(easier, harder);
      d.appendChild(el('p', 'note', 'The goal goes up 5 minutes every week on its own, up to 40. Too much or too easy? Change it here.'));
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
    moves.forEach(([name, amt, how, secs, vid], i) => {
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
      const body = el('div');
      body.appendChild(el('p', null, how));
      if (vid) body.appendChild(videoLink(vid, 'Watch how', false, name));
      if (secs) { const t = makeTimer(secs, () => mark(true)); timers.push(t); body.appendChild(t); }
      li.append(tick, h, body);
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

  // ---------- walk tracking ----------
  // An in-progress walk is kept in its own key so a page reload doesn't lose it.
  const LIVE_KEY = 'dadPlan.liveWalk';
  let live = (() => { try { return JSON.parse(localStorage.getItem(LIVE_KEY)); } catch (e) { return null; } })();
  let watchId = null, tick = null, wakeLock = null, lastFix = null;
  const saveLive = () => { try { live ? localStorage.setItem(LIVE_KEY, JSON.stringify(live)) : localStorage.removeItem(LIVE_KEY); } catch (e) { /* ignore */ } };
  const meters = (a, b) => {
    const R = 6371000, rad = x => x * Math.PI / 180;
    const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const miles = m => m / 1609.34;
  const fmtMiles = mi => (Math.round(mi * 100) / 100).toFixed(2);

  function startWalk(kind) {
    live = { kind, start: Date.now(), meters: 0 };
    saveLive();
    resumeWalk();
  }
  function resumeWalk() {
    $('walk-idle').hidden = true; $('walk-finish').hidden = true; $('walk-live').hidden = false;
    lastFix = null;
    if (live.kind === 'outside') {
      if (!navigator.geolocation) live.noGps = true;
      else watchId = navigator.geolocation.watchPosition(pos => {
        const fix = { lat: pos.coords.latitude, lon: pos.coords.longitude, t: pos.timestamp, acc: pos.coords.accuracy };
        if (fix.acc > 40) return; // too fuzzy to count
        if (lastFix) {
          const d = meters(lastFix, fix), secs = (fix.t - lastFix.t) / 1000;
          if (d < 5) return; // standing still, GPS wobble
          if (secs > 0 && d / secs < 3) { live.meters += d; saveLive(); } // ignore jumps faster than a brisk walk
        }
        lastFix = fix;
      }, () => { live.noGps = true; }, { enableHighAccuracy: true, maximumAge: 5000 });
    }
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(l => { wakeLock = l; }, () => {});
    const show = () => {
      const s = Math.floor((Date.now() - live.start) / 1000);
      $('live-time').textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' + pad(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + pad(s % 60);
      $('live-dist').textContent = live.kind === 'treadmill' ? 'Treadmill walk. Goal: ' + walkMinutes() + ' minutes.'
        : live.noGps ? 'Location is off, so distance can\'t be measured. Time still counts.'
        : fmtMiles(miles(live.meters)) + ' miles so far';
    };
    show();
    clearInterval(tick); tick = setInterval(show, 1000);
  }
  function stopTracking() {
    if (watchId != null) navigator.geolocation.clearWatch(watchId);
    watchId = null; clearInterval(tick);
    if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
  }
  function finishWalk() {
    stopTracking();
    const mins = Math.max(1, Math.round((Date.now() - live.start) / 60000));
    live.mins = mins; saveLive();
    $('walk-live').hidden = true; $('walk-finish').hidden = false;
    const est = live.kind === 'outside' && !live.noGps ? miles(live.meters) : mins / 60 * 2; // about 2 mph if unmeasured
    $('finish-miles').value = fmtMiles(est);
    $('finish-note').textContent = mins + ' minutes. ' + (live.kind === 'treadmill' ? 'Check the treadmill screen and type in its distance.' : live.noGps ? 'This is a guess from the time. Change it if you know the distance.' : 'Measured by the phone. Change it if it looks wrong.');
  }
  function addWalk(mins, mi, kind) {
    state.walks.push({ id: newId(), date: todayKey(), mins, miles: +mi.toFixed(2), kind });
    save();
    if (mins >= 5 && !isDone('walk')) setGoal('walk', true);
    renderWalk(); renderProgress();
  }
  function resetWalkUi() {
    live = null; saveLive();
    $('walk-live').hidden = true; $('walk-finish').hidden = true; $('walk-idle').hidden = false;
  }

  // This week's route: rotates every week through the nearby spots that fit the goal.
  function routeOfWeek() {
    const walkable = PLACES.filter(p => p[1]);
    if (!walkable.length) return null;
    const goal = walkMinutes();
    const isoWeek = Math.floor((Date.now() / DAY_MS + 3) / 7); // changes every Monday-ish, same for everyone
    const p = walkable[isoWeek % walkable.length];
    const laps = Math.max(1, Math.round(goal / (p[1] * 2)));
    return { place: p, laps, mins: laps * p[1] * 2, miles: +(laps * p[2] * 2).toFixed(2) };
  }
  function renderWalk() {
    $('walk-goal').textContent = walkMinutes();
    $('walk-weeknum').textContent = walkWeekNum() + 1;
    const r = routeOfWeek(), box = $('walk-route');
    box.innerHTML = '';
    if (r) {
      const [name, , , what, where] = r.place;
      const c = card('a', 'c2', 'pin', "This week's walk: " + name, r.laps > 1 ? 'There and back ' + r.laps + ' times, about ' + r.mins + ' minutes' : 'There and back, about ' + r.mins + ' minutes', what + ' About ' + r.miles + ' miles in all. A new route every week.');
      c.classList.add('place', 'route');
      c.href = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + encodeURIComponent(where + ', ' + PLACES_AREA);
      box.appendChild(c);
    }
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 6);
    const wk = state.walks.filter(w => w.date >= dayKey(weekAgo)).reduce((a, w) => a + (w.miles || 0), 0);
    $('walk-week-miles').textContent = fmtMiles(wk);
    const log = $('walk-log');
    log.innerHTML = '';
    const recent = state.walks.slice().sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0).slice(0, 10);
    if (!recent.length) log.appendChild(el('li', null, 'No walks yet. Tap Start when you head out.'));
    recent.forEach(w => {
      const li = el('li', null, new Date(w.date + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + ': ' + w.mins + ' min, ' + fmtMiles(w.miles) + ' mi' + (w.kind === 'treadmill' ? ' (treadmill)' : ''));
      const del = el('button', null, 'remove');
      del.addEventListener('click', () => { state.walks = state.walks.filter(x => x.id !== w.id); save(); renderWalk(); });
      li.appendChild(del);
      log.appendChild(li);
    });

    const pg = $('place-grid');
    pg.innerHTML = '';
    if (!PLACES.length) { pg.appendChild(el('p', 'note', 'Walking spots near home are coming soon.')); return; }
    PLACES.forEach(([name, mins, mi, what, where], i) => {
      const c = card('a', 'c' + (i % 6), mins ? 'pin' : 'car', name, mins ? mins + ' min each way · ' + mi + ' mi' : 'Short drive', what);
      c.classList.add('place');
      c.href = 'https://www.google.com/maps/dir/?api=1&travelmode=' + (mins ? 'walking' : 'driving') + '&destination=' + encodeURIComponent(where + ', ' + PLACES_AREA);
      pg.appendChild(c);
    });
  }

  function setupWalk() {
    $('walk-outside').addEventListener('click', () => startWalk('outside'));
    $('walk-tread').addEventListener('click', () => startWalk('treadmill'));
    $('walk-stop').addEventListener('click', finishWalk);
    $('walk-finish').addEventListener('submit', e => {
      e.preventDefault();
      const mi = parseFloat($('finish-miles').value);
      addWalk(live.mins, mi >= 0 && mi <= 20 ? mi : 0, live.kind);
      resetWalkUi();
    });
    $('walk-discard').addEventListener('click', resetWalkUi);
    $('manual-save').addEventListener('click', () => {
      const m = parseInt($('manual-mins').value, 10), mi = parseFloat($('manual-miles').value) || 0;
      if (!(m >= 1 && m <= 300)) { $('manual-mins').focus(); return; }
      addWalk(m, Math.min(Math.max(mi, 0), 20), 'manual');
      $('manual-mins').value = ''; $('manual-miles').value = '';
    });
    if (live) { if (live.mins) { resumeWalk(); finishWalk(); } else resumeWalk(); }
    renderWalk();
  }

  // ---------- food ----------
  function ideasFor(food) {
    const name = food.name.toLowerCase();
    const out = [];
    IDEAS.forEach(([keys, list]) => { if (keys.some(k => name.includes(k))) out.push(...list); });
    if (!out.length) out.push(...(TYPE_IDEAS[food.type] || TYPE_IDEAS.Dinner));
    const have = new Set(state.foods.map(f => f.name.toLowerCase()));
    return out.filter(([n], i) => !have.has(n.toLowerCase()) && out.findIndex(x => x[0] === n) === i).slice(0, 4);
  }

  function showIdeas(food) {
    const box = $('food-ideas');
    box.innerHTML = '';
    box.appendChild(el('h3', null, 'Since he likes ' + food.name + ', try:'));
    const ul = el('ul');
    ideasFor(food).forEach(([n, type]) => {
      const li = el('li');
      li.appendChild(el('span', null, n));
      const add = el('button', 'btn', '+ Add');
      add.setAttribute('aria-label', 'Add ' + n + ' to the list');
      add.addEventListener('click', () => { addFoods([{ name: n, type }]); add.textContent = 'Added'; add.disabled = true; });
      li.appendChild(add);
      ul.appendChild(li);
    });
    // other things he already likes for the same meal
    const same = state.foods.filter(f => f.type === food.type && f.id !== food.id).map(f => f.name);
    box.appendChild(ul);
    if (same.length) box.appendChild(el('p', 'note', 'Other ' + food.type.toLowerCase() + 's he likes: ' + same.slice(0, 6).join(', ') + '.'));
    box.hidden = false;
    document.querySelectorAll('#food-grid .food').forEach(c => c.classList.toggle('picked', c.dataset.id === food.id));
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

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
      const c = card('div', color, icon, f.name, f.type, 'Tap for ideas');
      c.classList.add('food', 'liked');
      c.dataset.id = f.id;
      c.tabIndex = 0;
      c.setAttribute('role', 'button');
      c.addEventListener('click', e => { if (!e.target.closest('.del')) showIdeas(f); });
      c.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); showIdeas(f); } });
      const del = el('button', 'del', 'Remove');
      del.setAttribute('aria-label', 'Remove ' + f.name);
      del.addEventListener('click', () => { state.foods = state.foods.filter(x => x.id !== f.id); save(); renderFoods(); $('food-ideas').hidden = true; });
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
      state.foods.push({ id: newId(), name, type });
      added++;
    });
    save(); renderFoods();
    return added;
  }

  function setupFood() {
    $('food-form').addEventListener('submit', e => {
      e.preventDefault();
      const n = addFoods([{ name: $('food-name').value, type: $('food-type').value }]);
      $('food-msg').textContent = n ? 'Added. Tap it for meal ideas.' : 'That one is already on the list.';
      $('food-name').value = '';
      $('food-name').focus();
    });
    $('pick-food').addEventListener('click', () => {
      if (!state.foods.length) { $('food-msg').textContent = 'Add some foods first.'; return; }
      const f = state.foods[Math.floor(Math.random() * state.foods.length)];
      $('food-msg').textContent = 'How about: ' + f.name + '?';
      showIdeas(f);
    });
    SWAPS.forEach(([icon, from, to], i) => {
      const c = card('div', 'c' + (i % 6), icon, to, 'instead of ' + from.toLowerCase());
      c.classList.add('food');
      $('swap-grid').appendChild(c);
    });
    renderFoods();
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
      del.addEventListener('click', () => { state.weights = state.weights.filter(x => x.date !== entry.date); save(); renderWeights(); });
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

  // ---------- facts + settings ----------
  function factCard(f) {
    const box = el('div', 'fact');
    box.appendChild(el('p', 'fact-num', f[0]));
    box.appendChild(el('p', 'fact-text', f[1]));
    const src = el('a', 'fact-src', 'Source: ' + f[2]);
    src.href = f[3];
    box.appendChild(src);
    return box;
  }
  function renderFacts() {
    const daily = new Date(); const n = Math.floor((daily - new Date(daily.getFullYear(), 0, 0)) / 864e5);
    const t = $('today-fact'); t.innerHTML = ''; t.appendChild(factCard(FACTS[n % FACTS.length]));
    const all = $('fact-list'); all.innerHTML = ''; FACTS.forEach(f => all.appendChild(factCard(f)));
  }
  function renderHelp() {
    $('name-input').value = state.name;
  }
  function setupHelp() {
    $('name-save').addEventListener('click', () => { state.name = $('name-input').value.trim() || 'Dad'; save(); renderHeader(); });
    $('reset-all').addEventListener('click', () => {
      if (!window.confirm('Clear all checkmarks, foods, walks and weights saved on this device?' + (auth ? ' (Your account keeps its copy.)' : ''))) return;
      localStorage.removeItem(KEY); localStorage.removeItem(LIVE_KEY); location.reload();
    });
    renderFacts();
    renderHelp();
  }

  // ---------- account + sync ----------
  const SYNC_FIELDS = ['days', 'weights', 'walkAdjust', 'walkStart', 'name', 'foods', 'moveChecks', 'walks'];
  const payload = () => { const o = {}; SYNC_FIELDS.forEach(k => { o[k] = state[k]; }); return o; };

  // Combine this device's data with the account's the first time you log in here.
  function merge(a, b) {
    const out = Object.assign(DEFAULTS(), a);
    b = Object.assign(DEFAULTS(), b);
    Object.keys(b.days).forEach(k => { out.days[k] = [...new Set([...(out.days[k] || []), ...b.days[k]])]; });
    Object.keys(b.moveChecks).forEach(k => { out.moveChecks[k] = [...new Set([...(out.moveChecks[k] || []), ...b.moveChecks[k]])]; });
    b.foods.forEach(f => { if (!out.foods.some(x => x.name.toLowerCase() === f.name.toLowerCase())) out.foods.push(f); });
    b.walks.forEach(w => { if (!out.walks.some(x => x.id === w.id)) out.walks.push(w); });
    b.weights.forEach(w => { if (!out.weights.some(x => x.date === w.date)) out.weights.push(w); });
    if (b.walkStart && (!out.walkStart || b.walkStart < out.walkStart)) out.walkStart = b.walkStart;
    return out;
  }

  async function api(path, method, body) {
    const headers = { 'content-type': 'application/json' };
    if (auth) headers.authorization = 'Bearer ' + auth.token;
    const r = await fetch('/api/' + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && auth && path !== 'login') signedOut('Please log in again.');
    if (!r.ok) throw Object.assign(new Error(j.error || 'failed'), { code: j.error, status: r.status });
    return j;
  }
  const setSync = t => { $('sync-status').textContent = t; };

  let pushTimer = null, pushing = false;
  function schedulePush() { clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200); setSync('Saving...'); }
  async function push() {
    if (!auth || pushing) return;
    pushing = true;
    try {
      const sent = JSON.stringify(payload());
      const r = await api('data', 'PUT', { data: payload() });
      state.syncedAt = r.savedAt;
      if (JSON.stringify(payload()) === sent) state.dirty = false; else schedulePush();
      writeLocal(); setSync('Saved.');
    } catch (e) { setSync('Not saved yet. Will try again.'); clearTimeout(pushTimer); pushTimer = setTimeout(push, 15000); }
    pushing = false;
  }
  async function pull() {
    if (!auth) return;
    if (state.dirty) return push();
    try {
      const r = await api('data', 'GET');
      if (r.data && r.savedAt > (state.syncedAt || 0) && !state.dirty) {
        state = Object.assign(DEFAULTS(), r.data, { syncedAt: r.savedAt, dirty: false });
        migrate(); if (!state.walkStart) state.walkStart = todayKey();
        writeLocal(); renderAll();
      }
      setSync('Saved.');
    } catch (e) { /* offline: keep local copy */ }
  }

  async function logIn(isNew) {
    const username = $('login-user').value.trim(), password = $('login-pass').value;
    const msg = $('login-msg');
    if (!username || !password) { msg.textContent = 'Type a username and password.'; return; }
    msg.textContent = isNew ? 'Making your account...' : 'Logging in...';
    try {
      const r = await api(isNew ? 'signup' : 'login', 'POST', { username, password });
      auth = { token: r.token, username: r.username };
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      state = Object.assign(merge(r.data || {}, payload()), { syncedAt: r.savedAt || 0 });
      migrate();
      $('login-pass').value = ''; msg.textContent = '';
      save(); renderAll(); showPage('today');
    } catch (e) {
      msg.textContent = {
        wrong: 'That username and password don\'t match.', taken: 'That username is taken. Try another, or log in.',
        'bad-username': 'Usernames are 3 to 30 letters or numbers, no spaces.', 'bad-password': 'Passwords need at least 6 characters.',
        locked: 'Too many tries. Wait 15 minutes and try again.'
      }[e.code] || 'Couldn\'t reach the server. Check the internet and try again.';
    }
  }
  function signedOut(note) {
    auth = null; localStorage.removeItem(AUTH_KEY);
    state.dirty = false; state.syncedAt = 0; writeLocal();
    renderAll();
    $('login-msg').textContent = note || '';
  }
  function renderAccount() {
    $('acct-out').hidden = !!auth; $('acct-in').hidden = !auth;
    if (auth) $('acct-name').textContent = auth.username;
  }
  function setupAccount() {
    $('login-form').addEventListener('submit', e => { e.preventDefault(); logIn(false); });
    $('signup-btn').addEventListener('click', () => logIn(true));
    $('logout-btn').addEventListener('click', async () => {
      if (state.dirty) await push();
      try { await api('logout', 'POST'); } catch (e) { /* already gone */ }
      signedOut('Logged out. This device keeps its own copy.');
    });
    renderAccount();
  }

  // ---------- nav ----------
  function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    document.querySelectorAll('.nav button').forEach(b => {
      if (b.dataset.page === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (name === 'workouts') closeWorkout(); else window.scrollTo(0, 0);
  }
  $('player-back').addEventListener('click', () => closeVideo());
  document.querySelectorAll('.nav button, #acct-link').forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));

  function renderAll() {
    renderHeader(); renderToday(); renderWorkoutGrid(); renderWalk(); renderFoods(); renderProgress(); renderHelp(); renderFacts(); renderAccount();
  }

  // Refresh when the day changes (left open overnight) or the tab comes back.
  let shownDay = todayKey();
  function refreshIfNewDay() {
    if (todayKey() !== shownDay) { shownDay = todayKey(); renderAll(); }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (state.dirty) push(); return; }
    refreshIfNewDay(); pull();
    if (live && !live.mins && navigator.wakeLock && !wakeLock) navigator.wakeLock.request('screen').then(l => { wakeLock = l; }, () => {});
  });
  setInterval(refreshIfNewDay, 60000);

  if (!state.walkStart) { state.walkStart = todayKey(); save(); }
  renderHeader();
  renderWorkoutGrid();
  setupWalk();
  setupFood();
  setupProgress();
  setupHelp();
  setupAccount();
  renderToday();
  renderProgress();
  pull();
})();
