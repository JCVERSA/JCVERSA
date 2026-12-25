import { writeFileSync } from 'node:fs';
import { piece, rect, line, circle } from 'ascii.rest/kit';
import { svg } from 'ascii.rest/svg';

const W = 96;
const H = 28;
const FPS = 10;
const LOOP = 30;

const C = {
  wall: 0, wallLight: 1, wallShade: 2, floor: 3, floorLight: 1,
  pink: 4, pinkHot: 5, purple: 6, violet: 7, cyan: 8, cyanBright: 9,
  blue: 10, blueLight: 11, text: 12, muted: 13, orange: 14, green: 15,
};

const palette = [
  '#15112d', '#21183d', '#30204d', '#0b1023',
  '#a52e91', '#f344b8', '#572b86', '#8b48bf', '#1596c7', '#53e2ff',
  '#263b70', '#496da5', '#d7e3ff', '#8998bd', '#dc815c', '#62d5b3',
];

const write = (s, x, y, value, color = C.text) => s.write(x, y, value, color);
const stamp = (s, x, y, rows, color = C.text) => rows.forEach((row, i) => write(s, x, y + i, row, color));
const box = (s, x, y, w, h, color, style = 'rounded', fill) => rect(s, x, y, w, h, {
  style, color, ...(fill ? { fill, fillColor: color } : {}),
});
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, t) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

function roomBase(s) {
  s.fill(' ', C.wall);
  // Subtle wall grain: a hand-set pattern rather than a noisy full-screen texture.
  for (let y = 2; y < 18; y++) {
    for (let x = 0; x < W; x++) {
      const n = (x * 17 + y * 31 + (x * y) % 19) % 47;
      if (n === 0) s.set(x, y, '·', C.wallLight);
      else if (n === 3) s.set(x, y, '.', C.wallShade);
    }
  }
  // Ceiling and neon cove light.
  write(s, 0, 0, '╔' + '═'.repeat(W - 2) + '╗', C.purple);
  line(s, 2, 1, 93, 1, { char: '━', color: C.pink });
  line(s, 3, 2, 92, 2, { char: '·', color: C.pinkHot });
  write(s, 0, 3, '║', C.purple);
  write(s, 95, 3, '║', C.purple);
  // Left-side window with a quiet blue night outside.
  box(s, 2, 5, 22, 12, C.violet, 'double');
  stamp(s, 4, 6, [
    ' .     *      .  ',
    '     .      *    ',
    '  *       .      ',
    '       .      *  ',
    ' .    *      .   ',
    '----------------',
    '  ╱╲    ╱╲   ╱╲ ',
    ' /  ╲__/  ╲_/  ╲',
  ], C.cyan);
  line(s, 13, 6, 13, 16, { char: '│', color: C.purple });
  line(s, 4, 11, 21, 11, { char: '─', color: C.violet });
  // Floating shelf above the monitor, kept clear of its frame.
  write(s, 31, 2, 'SHELF / 01', C.muted);
  stamp(s, 29, 3, ['▥ ▣ ▥  ▤  ▥ ▣'], C.blueLight);
  line(s, 27, 4, 49, 4, { char: '━', color: C.pinkHot });
  write(s, 35, 5, '✦', C.orange);
  // Posters and wall art on the right.
  box(s, 75, 3, 9, 8, C.violet, 'single');
  stamp(s, 77, 4, ['  ╱╲  ', ' ╱  ╲ ', '| <> |', ' ╲__╱ ', '  ||  '], C.pinkHot);
  write(s, 76, 10, 'NEON', C.muted);
  box(s, 86, 4, 8, 7, C.blue, 'single');
  stamp(s, 88, 5, [' .--. ', '/_  _╲', '  ||  ', ' /__╲', '  **  '], C.cyan);
  write(s, 87, 10, 'NIGHT', C.muted);
  // Small clock and wall strip.
  circle(s, 7, 3, 2, { char: '·', color: C.cyan });
  write(s, 5, 2, '◷', C.cyanBright);
  write(s, 1, 27, '23:47  /  NIGHT', C.muted);
  // Bedroom floor, baseboard and rug.
  s.fill(' ', C.floor, { x: 0, y: 24, cols: W, rows: 4 });
  line(s, 0, 24, 95, 24, { char: '━', color: C.purple });
  for (let x = 1; x < 95; x += 5) write(s, x, 26 + (x % 2), '·', C.floorLight);
  box(s, 25, 25, 50, 3, C.blue, 'rounded');
  write(s, 41, 26, 'J C V E R S A', C.blueLight);
  // Bed on the right, as in the reference bedroom.
  box(s, 77, 18, 18, 7, C.blue, 'rounded');
  stamp(s, 79, 19, ['(____)   (____)', '~~~~~~~~~~~~~~~~', ' ::::::::::::::', ' ::::::::::::::'], C.cyan);
  line(s, 78, 23, 94, 23, { char: '─', color: C.blueLight });
  write(s, 81, 17, 'REST ZONE', C.muted);
  // Plant and a small floor lamp on the far left.
  stamp(s, 2, 18, ['  ╲ | ╱', '   ╲|╱', '  _/ ╲_', ' /____╲'], C.green);
  line(s, 7, 19, 7, 23, { char: '│', color: C.violet });
  write(s, 4, 23, '▰▰▰', C.pink);
  // Monitor with a dark, textured editor surface.
  box(s, 27, 5, 43, 13, C.cyan, 'rounded');
  box(s, 29, 6, 39, 11, C.screen, 'single', '░');
  write(s, 30, 7, '● ● ●  JCVERSA / WORKSPACE', C.pinkHot);
  line(s, 30, 8, 66, 8, { char: '─', color: C.blue });
  write(s, 30, 16, '              [  BUILD / 30s LOOP  ]', C.cyan);
  line(s, 46, 18, 51, 18, { char: '│', color: C.blueLight });
  line(s, 43, 18, 54, 18, { char: '━', color: C.blueLight });
  // Chair is behind the desk and the developer.
  box(s, 43, 20, 15, 6, C.blue, 'rounded');
  line(s, 49, 25, 49, 27, { char: '│', color: C.blueLight });
  line(s, 45, 27, 53, 27, { char: '━', color: C.blueLight });
  // Desk top and legs.
  line(s, 22, 19, 75, 19, { char: '━', color: C.pinkHot });
  line(s, 23, 20, 23, 25, { char: '│', color: C.pink });
  line(s, 73, 20, 73, 25, { char: '│', color: C.pink });
  line(s, 23, 25, 73, 25, { char: '─', color: C.purple });
  // Keyboard, a small desk lamp and a cup.
  box(s, 33, 20, 15, 3, C.blueLight, 'single');
  write(s, 34, 21, '[Q][W][E][R]', C.cyan);
  write(s, 35, 22, '[A][S][D]', C.blueLight);
  box(s, 55, 20, 5, 3, C.violet, 'rounded');
  write(s, 56, 21, 'MUG', C.muted);
  stamp(s, 61, 20, ['  .--.', ' (____)', '  ||||'], C.pink);
  // Tower with RGB details.
  box(s, 65, 19, 8, 7, C.violet, 'rounded');
  write(s, 67, 20, 'ROG', C.pinkHot);
  // A few hardware details around the room.
  write(s, 26, 23, 'USB  /  SSD', C.muted);
  write(s, 84, 16, 'LED', C.cyan);
}

function drawMonitor(s, t) {
  const cycle = t % LOOP;
  const lines = [
    'const room = createScene();',
    'const claude = await connect();',
    'claude.review(room.layout);',
    'await build({ theme: neon });',
    'return JCVERSA;',
  ];
  const isTyping = (cycle >= 3 && cycle < 10) || (cycle >= 16 && cycle < 21);
  const progress = cycle < 3 ? 0.2 : cycle < 10 ? smooth(3, 10, cycle) * 0.55 : cycle < 16 ? 0.55 : cycle < 21 ? 0.7 : cycle < 25 ? smooth(21, 25, cycle) : cycle < 28 ? 1 : 1 - smooth(28, 30, cycle) * 0.8;
  for (let i = 0; i < lines.length; i++) {
    const reveal = cycle < 3 ? Math.min(lines[i].length, 17 + i * 3)
      : cycle < 10 ? Math.min(lines[i].length, Math.max(0, Math.floor((cycle - 3) * 6) - i * 2))
      : cycle < 16 ? lines[i].length
      : cycle < 21 ? Math.min(lines[i].length, Math.max(0, Math.floor((cycle - 16) * 7) - i * 2))
      : lines[i].length;
    const lineText = lines[i].slice(0, reveal);
    write(s, 31, 9 + i, `${String(i + 1).padStart(2, '0')}  ${lineText}`, i % 2 ? C.blueLight : C.text);
  }
  // Cursor blinks while the developer types.
  if (isTyping && Math.floor(t * 2) % 2 === 0) write(s, 31 + 4 + Math.min(33, Math.floor((cycle - (cycle < 10 ? 3 : 16)) * 6)), 9 + Math.min(4, Math.floor((cycle - (cycle < 10 ? 3 : 16)) / 1.5)), '▌', C.cyanBright);
  // Status rail.
  const status = cycle < 3 || cycle >= 28 ? '● READY  /  FOCUS MODE' : cycle < 10 ? '● LIVE EDIT  /  SYNCING' : cycle < 18 ? '● REVIEW  /  ASSISTANT READY' : cycle < 25 ? '● TESTS RUNNING' : '● BUILD SUCCESS';
  write(s, 30, 14, status, cycle >= 25 && cycle < 28 ? C.green : C.cyan);
  const bars = Math.round(progress * 24);
  write(s, 31, 15, `[${'█'.repeat(bars)}${'·'.repeat(24 - bars)}]`, cycle >= 25 && cycle < 28 ? C.green : C.cyan);
  // Screen scanline and occasional tiny data flicker.
  const scanTick = Math.floor(cycle * 1.5);
  const scanY = 9 + (scanTick % 5);
  if (scanTick % 2 === 0) write(s, 65, scanY, '·', C.cyanBright);
}

function drawDeveloper(s, t) {
  const cycle = t % LOOP;
  const typing = (cycle >= 3 && cycle < 10) || (cycle >= 16 && cycle < 25);
  const hand = typing && Math.floor(t * 5) % 2 ? 1 : 0;
  // A generic back-facing hoodie silhouette at the desk, with no assumed facial features.
  stamp(s, 44, 18, [
    '    .------.    ',
    '   /        ╲   ',
    '  |  .----.  |  ',
    '  | |      | |  ',
    '   ╲|______|╱   ',
    '  ╭╱        ╲╮  ',
    ' ╱  ╲______╱  ╲ ',
  ], C.purple);
  write(s, 48, 23, 'JCVERSA', C.cyanBright);
  // Sleeves reach toward the keys, alternating as the typing beat runs.
  write(s, 41, 21, hand ? '╲____╱' : '╲___╱', C.pink);
  write(s, 56, 21, hand ? '╲____╱' : '╲___╱', C.pink);
  write(s, 42 + hand, 22, hand ? '✦' : '·', C.cyanBright);
  write(s, 57 - hand, 22, hand ? '✦' : '·', C.cyanBright);
  if (typing) write(s, 35 + (Math.floor(t * 4) % 4), 21, '▰', C.cyanBright);
}

function drawClaude(s, t) {
  const local = t % LOOP;
  const appear = smooth(8, 10.5, local) * (1 - smooth(27, 29.5, local));
  if (appear < 0.08) return;
  const x = 70 + Math.round(Math.sin((t % 3) * Math.PI * 2 / 3));
  const y = 10 + Math.round(Math.sin((t % 3) * Math.PI * 2 / 3) * 0.5);
  const glow = Math.sin((t % 3) * Math.PI * 2 / 3) > 0 ? C.cyanBright : C.cyan;
  // A dotted hologram ring keeps Claude distinct from the code on the monitor.
  circle(s, x + 4, y + 2, 4, { char: '·', color: glow });
  // Gentle orbital marks, then the small assistant face.
  write(s, x, y - 1, '  ·  *  ·', C.cyan);
  write(s, x, y, ' .-====-.', C.orange);
  write(s, x - 1, y + 1, '<  o  o  >', glow);
  write(s, x, y + 2, ' |  __  |', C.orange);
  write(s, x, y + 3, ' `-.__.-`', C.orange);
  write(s, x + 1, y + 4, ' ╱|  |╲', C.cyan);
  write(s, x + 1, y + 5, '  ╱  ╲', C.cyan);
  write(s, x - 1, y + 6, 'CLAUDE', C.orange);
  // Floating tooltip appears during the guidance beat.
  if (local >= 10 && local < 18) {
    const opacityBeat = Math.sin((local - 10) * Math.PI / 8);
    box(s, 78, 12, 17, 5, opacityBeat > 0.45 ? C.cyanBright : C.cyan, 'rounded');
    write(s, 80, 13, 'SUGGESTION', C.cyanBright);
    write(s, 80, 14, 'Split this into', C.text);
    write(s, 80, 15, 'one clean step.', C.text);
  } else if (local >= 18 && local < 25) {
    box(s, 78, 12, 17, 5, C.orange, 'rounded');
    write(s, 80, 13, 'CLAUDE / CHECK', C.orange);
    write(s, 80, 14, 'Types look good.', C.text);
    write(s, 80, 15, 'Run the tests!', C.text);
  }
}

function drawAmbient(s, t) {
  const pulse = (Math.sin((t % 6) * Math.PI / 3) + 1) / 2;
  const neon = pulse > 0.55 ? C.pinkHot : C.pink;
  line(s, 4, 2, 22, 2, { char: '·', color: neon });
  line(s, 74, 2, 92, 2, { char: '·', color: pulse > 0.5 ? C.cyanBright : C.cyan });
  // Small drifting dust motes: deterministic, periodic, and sparse enough not to obscure the room.
  for (let i = 0; i < 14; i++) {
    const x = (i * 19 + Math.round(Math.sin((t % 6) * Math.PI / 3 + i) * 2) + W) % W;
    const y = 4 + ((i * 7 + Math.round(Math.cos((t % 6) * Math.PI / 3 + i) * 2) + 19) % 19);
    const glyph = ['·', '.', '+', '˙'][i % 4];
    if (Math.sin((t % 3) * Math.PI * 2 / 3 + i * 1.7) > -0.55) s.set(x, y, glyph, i % 3 === 0 ? C.cyan : C.pink);
  }
  // Slowly turning RGB fan in the PC tower.
  const fan = ['◌', '◍', '◎', '◉'][Math.floor((t % 2) * 2) % 4];
  write(s, 68, 22, fan, C.cyanBright);
  // A little status LED, regular breathing.
  write(s, 71, 20, pulse > 0.35 ? '●' : '○', C.green);
  // Occasional soft scan band around the room perimeter.
  const scan = 11 + Math.round(Math.sin((t % 6) * Math.PI / 3) * 7);
  write(s, 1, scan, '›', C.purple);
  write(s, 94, scan, '‹', C.blue);
}

const room = piece({
  name: 'JCVERSA neon developer bedroom',
  note: 'a neon bedroom, a coder and a small AI assistant',
  cols: W,
  rows: H,
  fps: FPS,
  loop: LOOP,
  still: 0,
  ground: '#0b0a19',
  palette,
}, (t, s) => {
  roomBase(s);
  drawAmbient(s, t);
  drawMonitor(s, t);
  drawDeveloper(s, t);
  drawClaude(s, t);
  // Scene captions change with the work session.
  const phase = t % LOOP;
  const caption = phase < 3 || phase >= 28 ? 'NIGHT SHIFT  /  FOCUS MODE'
    : phase < 10 ? 'JCVERSA  /  LIVE EDIT'
    : phase < 18 ? 'PAIR PROGRAMMING  /  CLAUDE ONLINE'
    : phase < 25 ? 'BUILD + TEST  /  WORK IN PROGRESS'
    : 'JCVERSA  /  BUILD COMPLETE';
  write(s, 27, 27, caption.padEnd(43, ' '), phase >= 25 && phase < 28 ? C.green : C.blueLight);
});

const output = svg(room, {
  seconds: LOOP,
  fps: FPS,
  scale: 9,
  label: 'JCVERSA working in a neon gaming bedroom, with a small Claude AI assistant guiding the coding session. A 30-second animated ASCII scene.',
  budget: false,
});

writeFileSync('../../jcv_room_scene.svg', output);
const sample = room.default();
const first = sample(0);
const middle = sample(12);
const end = sample(30);
if (first !== end) throw new Error('The 30-second scene does not return to its first frame cleanly.');
if (first === middle) throw new Error('The scene is not changing over time.');
if (!output.includes('animation:30s step-end infinite')) throw new Error('The SVG does not contain the expected 30-second loop.');
console.log(`Wrote ../../jcv_room_scene.svg (${Buffer.byteLength(output)} bytes, ${LOOP}s, ${FPS} fps, ${W}x${H})`);
console.log('Checks passed: changing frames, seamless 30-second loop, embedded CSS animation.');
