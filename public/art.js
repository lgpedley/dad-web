// Hand-drawn style illustrations (inline SVG) for the cards: ink line figures and
// cut-paper shapes on a soft paper blob. window.art(name, i) returns an <svg> string.
(function () {
  'use strict';
  const INK = '#1f1d1a', CR = '#f6f1e6', CLAY = '#b5714f', GOLD = '#d4a24c', BROWN = '#6b4a35', TAN = '#d9b27c', SLATE = '#8fa0a3';
  const line = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w || 6}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, fill, w) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w == null ? 4 : w}" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || INK}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ''}/>`;
  const rect = (x, y, w, h, r, fill, sw, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw == null ? 4 : sw}"${extra || ''}/>`;

  const BLOBS = [
    'M60 8C90 6 114 30 111 61C108 93 84 113 55 110C25 107 7 85 10 56C13 29 33 10 60 8Z',
    'M63 10C93 14 112 38 108 66C104 95 76 114 49 108C20 102 5 76 12 48C18 24 38 7 63 10Z',
    'M56 9C84 4 113 24 112 55C111 88 89 112 59 112C28 112 8 90 9 60C10 33 29 13 56 9Z'
  ];

  const A = {
    walk: dot(66, 22, 8) + line('M63 34L56 62M59 42L44 52M59 42L74 54M56 62L44 88M56 62L70 76L76 90') + line('M28 98H96', 3),
    balance: dot(60, 20, 8) + line('M60 32V64M36 42L60 38L84 42M60 64V96M60 64L76 70L73 84') + line('M40 98H80', 3),
    big: dot(60, 26, 8) + line('M60 38V66M60 44L34 18M60 44L86 18M60 66L40 96M60 66L80 96'),
    stretch: dot(66, 26, 8) + line('M62 37Q58 54 60 70M61 43Q48 22 34 18M60 50L76 62M60 70L48 96M60 70L72 96'),
    chair: rect(40, 56, 46, 9, 3, TAN) + line('M44 22V96M44 22H50M44 34H52M82 65V96M48 65V96') + dot(47, 22, 3),
    treadmill: rect(18, 82, 84, 11, 5.5, INK, 0) + line('M88 82L80 40L62 42', 6) + dot(50, 28, 6) + line('M50 37L46 58M46 58L38 76M46 58L56 76M48 44L62 48', 5),
    dumbbell: line('M32 60H88', 7) + rect(20, 42, 12, 36, 3, INK, 0) + rect(88, 42, 12, 36, 3, INK, 0) + rect(32, 49, 7, 22, 2, CLAY, 3) + rect(81, 49, 7, 22, 2, CLAY, 3),
    pill: `<g transform="rotate(-35 60 60)">${rect(26, 46, 68, 28, 14, CR, 5)}${shape('M60 46H40A14 14 0 0 0 40 74H60Z', CLAY, 5)}</g>` + dot(90, 34, 4, GOLD, 2) + dot(30, 88, 3, GOLD, 2),
    water: shape('M38 26L45 96H75L82 26Z', CR, 5) + shape('M42 56Q51 51 60 56T79 56L75 96H45Z', SLATE, 0) + line('M38 26L45 96H75L82 26', 5),
    pan: line('M80 72L106 88', 9) + dot(54, 60, 30, INK) + shape('M36 58Q35 42 52 41Q70 39 72 56Q74 74 55 76Q37 77 36 58Z', CR, 0) + dot(55, 58, 9, GOLD),
    cookie: dot(60, 60, 32, TAN, 5) + dot(48, 48, 4) + dot(68, 46, 3.5) + dot(74, 64, 4) + dot(52, 70, 3.5) + dot(62, 78, 3) + dot(42, 62, 3),
    sandwich: rect(26, 82, 68, 12, 5, TAN) + rect(28, 74, 64, 9, 2, GOLD, 3) + shape('M26 74L60 32L94 74Z', TAN) + line('M60 32L60 74', 2),
    plate: line('M22 32V86M16 32V46Q16 52 22 52Q28 52 28 46V32', 4) + line('M98 32Q106 48 98 60V86', 5) + dot(60, 60, 28, CR, 5) + `<circle cx="60" cy="60" r="17" fill="none" stroke="${INK}" stroke-width="2"/>`,
    popcorn: dot(46, 44, 9, CR, 3) + dot(60, 38, 10, CR, 3) + dot(74, 44, 9, CR, 3) + dot(54, 50, 8, CR, 3) + dot(68, 50, 8, CR, 3) + shape('M36 52L45 98H75L84 52Z', CR, 5) + line('M50 54L54 96M64 54L66 96', 6).replace(INK, CLAY),
    icecream: rect(55, 78, 10, 24, 4, TAN, 3) + rect(38, 22, 44, 62, 20, BROWN, 5) + shape('M40 60Q48 66 54 60T70 62T80 58V64Q80 84 60 84Q40 84 40 64Z', CR, 0),
    candy: `<g transform="rotate(-18 60 60)">${shape('M24 46L16 40L18 60L16 80L24 74Z', CLAY)}${shape('M96 46L104 40L102 60L104 80L96 74Z', CLAY)}${rect(24, 44, 72, 32, 3, CLAY)}${rect(40, 52, 40, 16, 2, CR, 3)}</g>`,
    soda: rect(40, 24, 40, 74, 8, CR, 5) + rect(40, 46, 40, 26, 0, CLAY, 0) + line('M40 46H80M40 72H80', 3) + line('M52 18L58 30', 4),
    tea: line('M70 14L62 52', 5) + shape('M36 30L43 96H77L84 30Z', CR, 5) + shape('M40 52H80L77 96H43Z', '#a8763d', 0) + rect(48, 60, 12, 12, 2, CR, 2) + rect(62, 70, 11, 11, 2, CR, 2) + line('M36 30L43 96H77L84 30', 5),
    milk: shape('M30 30L35 96H63L68 30Z', CR, 5) + line('M32 48H66', 3) + dot(84, 82, 16, TAN, 4) + dot(80, 78, 2.5) + dot(88, 84, 2.5) + dot(84, 90, 2),
    donut: dot(60, 60, 32, TAN, 5) + shape('M32 56Q34 30 60 28Q86 30 88 56Q86 66 78 62Q72 70 64 64Q56 72 48 64Q40 70 32 56Z', BROWN, 0) + dot(60, 56, 10, CR, 4) + line('M44 44L48 40M70 38L74 42M78 52L82 50M40 54L44 56', 3).replace(INK, CR),
    shake: shape('M42 34H78L72 98H48Z', CR, 5) + shape('M40 34Q42 18 60 18Q78 18 80 34Z', BROWN) + line('M64 18L74 4', 5) + line('M44 52H76M46 70H74', 3).replace(INK, CLAY),
    hand: rect(41, 26, 10, 38, 5, CR, 4) + rect(52, 18, 10, 44, 5, CR, 4) + rect(63, 22, 10, 40, 5, CR, 4) + rect(74, 32, 9, 32, 4.5, CR, 4) + `<g transform="rotate(-40 40 70)">${rect(18, 64, 32, 11, 5.5, CR, 4)}</g>` + rect(38, 54, 46, 44, 14, CR, 4),
    pin: shape('M60 102C46 82 34 68 34 50A26 26 0 0 1 86 50C86 68 74 82 60 102Z', '#fff', 5) + dot(60, 50, 10, INK),
    car: shape('M18 76V64Q18 58 26 56L38 54L48 38Q52 34 58 34H78Q84 34 88 40L96 54Q104 56 104 64V76Z', CLAY, 5) + shape('M52 40H66V54H44Z', CR, 3) + shape('M70 40H82L90 54H70Z', CR, 3) + dot(38, 78, 10, INK) + dot(38, 78, 4, CR) + dot(84, 78, 10, INK) + dot(84, 78, 4, CR),
    bulb: shape('M60 16A26 26 0 0 1 76 62Q72 68 72 76H48Q48 68 44 62A26 26 0 0 1 60 16Z', GOLD, 5) + rect(48, 78, 24, 8, 3, CR, 4) + rect(50, 88, 20, 8, 3, CR, 4) + line('M60 76V54L52 46M60 54L68 46', 3)
  };

  window.art = function (name, i) {
    const body = A[name];
    if (!body) return '';
    return `<svg viewBox="0 0 120 120" class="art" aria-hidden="true" focusable="false"><path d="${BLOBS[(i || 0) % BLOBS.length]}" fill="${CR}" opacity=".5"/>${body}</svg>`;
  };
})();
