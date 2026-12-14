// Rattletrap Run — parts, worlds and levels
'use strict';

// Every part sits in one grid cell (1 m).
// kind  frame: a block welded to its neighbours   wheel: spins on an axle bolted to frames
//       balloon / sandbag: hangs on a rope        spring: a soft, bouncy weld
// power: engine power units (Spark 1, Piston 3, V8 5). powered: uses engine power.
// act:   which control button triggers it.
const PARTS = {
  pod:      { name: 'Nubbin Pod',   kind: 'frame', density: 1.3, str: 720, desc: 'Nubbin rides here. Get it to the flag!' },
  crate:    { name: 'Crate',        kind: 'frame', density: 0.9, str: 420, desc: 'Light and cheap. Snaps on big hits.' },
  steel:    { name: 'Steel Frame',  kind: 'frame', density: 2.6, str: 1050, desc: 'Heavy and tough. Rarely breaks.' },
  wheel:    { name: 'Wheel',        kind: 'wheel', density: 0.9, r: 0.56, speed: 13, powered: true, fric: 1.6, desc: 'Grippy rubber wheel. Engines drive it.' },
  bigwheel: { name: 'Big Wheel',    kind: 'wheel', density: 0.55, r: 0.72, speed: 11.5, powered: true, fric: 1.6, desc: 'Rolls over anything. Faster top speed.' },
  caster:   { name: 'Caster',       kind: 'wheel', density: 0.5, r: 0.4, speed: 0, fric: 0.5, desc: 'Free-rolling little wheel. Never powered, very light.' },
  suction:  { name: 'Sucker Wheel', kind: 'wheel', density: 1.1, r: 0.56, speed: 9, powered: true, fric: 3.2, stick: 26, desc: 'Sticks to the ground. Climbs steep slopes, but slower.' },
  motor:    { name: 'Spark Motor',  kind: 'frame', density: 1.6, str: 720, power: 1, desc: 'Weak little electric motor. 1 power.' },
  engine:   { name: 'Piston Engine',kind: 'frame', density: 2.6, str: 800, power: 3, desc: 'Solid workhorse. 3 power, heavier.' },
  v8:       { name: 'Thunder V8',   kind: 'frame', density: 3.6, str: 900, power: 5, desc: 'Monster power: 5. Very heavy.' },
  gearbox:  { name: 'Gearbox',      kind: 'frame', density: 1.4, str: 720, act: 'gear', desc: 'Adds a ⇄ button so engines can run backwards.' },
  fan:      { name: 'Fan',          kind: 'frame', density: 0.6, str: 420, rot: true, powered: true, thrust: 24, desc: 'Engine-powered push. Tap again to turn.' },
  propeller:{ name: 'Propeller',    kind: 'frame', density: 0.7, str: 460, rot: true, powered: true, thrust: 46, desc: 'Strong engine-powered thrust for planes. Tap to turn.' },
  rotor:    { name: 'Rotor',        kind: 'frame', density: 0.8, str: 460, powered: true, lift: 40, desc: 'Engine-powered lift straight up. Helicopter time!' },
  bellows:  { name: 'Puffer',       kind: 'frame', density: 0.5, str: 380, rot: true, act: 'puff', impulse: 11, desc: 'Tap PUFF for a quick blast of air. Tap to turn.' },
  bottle:   { name: 'Fizz Bottle',  kind: 'frame', density: 0.5, str: 380, rot: true, act: 'fizz', thrust: 72, burn: 0.95, desc: 'Tap FIZZ: one huge burst, single use. Tap to turn.' },
  rocket:   { name: 'Sky Rocket',   kind: 'frame', density: 0.8, str: 580, rot: true, act: 'boost', thrust: 62, fuel: 3.2, desc: 'Hold BOOST. Limited fuel. Tap to turn.' },
  balloon:  { name: 'Balloon',      kind: 'balloon', density: 0.03, lift: 16, act: 'pop', desc: 'Floats up. Tap POP to burst one at a time.' },
  sandbag:  { name: 'Sandbag',      kind: 'sandbag', density: 5, act: 'drop', desc: 'Heavy ballast on a rope. Tap DROP to cut one loose.' },
  umbrella: { name: 'Brolly',       kind: 'frame', density: 0.5, str: 420, act: 'brolly', drag: 9, desc: 'Tap BROLLY to open: floats you down gently.' },
  spring:   { name: 'Spring',       kind: 'spring', density: 0.6, str: 1e9, desc: 'Bouncy joint. Great suspension between wheels and frame.' },
  wing:     { name: 'Glider Wing',  kind: 'frame', density: 0.5, str: 460, wing: 1.25, desc: 'Gives lift when moving fast. Glides!' },
  tail:     { name: 'Tail Fin',     kind: 'frame', density: 0.4, str: 420, wing: 0.5, tail: true, desc: 'Keeps you pointed straight in the air.' },
  tnt:      { name: 'Boom Crate',   kind: 'frame', density: 1.0, str: 420, act: 'boom', desc: 'Tap BOOM to blow it up. Smashes things — launches you too.' },
  glove:    { name: 'Bop Glove',    kind: 'frame', density: 0.8, str: 520, rot: true, act: 'punch', desc: 'Tap PUNCH to bop whatever is in front. Tap to turn.' },
  clamp:    { name: 'Snap Clamp',   kind: 'frame', density: 1.2, str: 720, act: 'snap', desc: 'Tap SNAP to let go of everything attached to it.' },
  lamp:     { name: 'Lamp',         kind: 'frame', density: 0.7, str: 420, desc: 'Lights up the dark mines.' },
};
const PART_ORDER = ['pod', 'crate', 'steel', 'wheel', 'bigwheel', 'caster', 'suction', 'motor', 'engine', 'v8', 'gearbox',
  'spring', 'fan', 'propeller', 'rotor', 'bellows', 'bottle', 'rocket', 'balloon', 'sandbag', 'umbrella', 'wing', 'tail',
  'tnt', 'glove', 'clamp', 'lamp'];

// blueprint letters (used for Mechanic solutions): a letter, then the facing digit 0-3
const BP = { P: 'pod', C: 'crate', S: 'steel', w: 'wheel', W: 'bigwheel', c: 'caster', u: 'suction', M: 'motor', E: 'engine',
  V: 'v8', g: 'gearbox', s: 'spring', F: 'fan', p: 'propeller', H: 'rotor', b: 'bellows', Z: 'bottle', R: 'rocket', B: 'balloon',
  K: 'sandbag', Y: 'umbrella', A: 'wing', t: 'tail', T: 'tnt', X: 'glove', k: 'clamp', L: 'lamp' };
// rows like 'P0 C0 w0 ..'
function bp(rows) {
  return rows.map(r => r.trim().split(/\s+/).map(tok => tok === '..' ? null : { t: BP[tok[0]], d: +(tok[1] || 0) }));
}

// ---- terrain helper: chainable path builder ----
function G(x, y) {
  const pts = [[x, y]];
  const last = () => pts[pts.length - 1];
  const api = {
    pts,
    to(nx, ny) { pts.push([nx, ny]); return api; },
    f(l) { const [a, b] = last(); pts.push([a + l, b]); return api; },              // flat
    s(l, dy) { const [a, b] = last(); pts.push([a + l, b + dy]); return api; },     // straight slope
    c(l, dy, n = 10) {                                                              // smooth (eased) slope
      const [a, b] = last();
      for (let i = 1; i <= n; i++) { const t = i / n; pts.push([a + l * t, b + dy * (0.5 - 0.5 * Math.cos(Math.PI * t))]); }
      return api;
    },
    b(n, w, h, seg = 8) {                                                           // n bumps
      const [a, b0] = last();
      for (let k = 0; k < n; k++) for (let i = 1; i <= seg; i++) {
        const t = i / seg; pts.push([a + k * w + w * t, b0 + h * Math.sin(Math.PI * t)]);
      }
      return api;
    },
    r(n, w, h) {                                                                    // jagged rocks
      const [a, b0] = last();
      for (let k = 0; k < n; k++) { pts.push([a + k * w + w * 0.35, b0 + h * (0.6 + 0.4 * ((k * 7) % 3) / 2)]); pts.push([a + k * w + w, b0]); }
      return api;
    },
  };
  return api;
}

const WORLDS = [
  { name: 'Scrapyard Hills',  theme: 'hills',  blurb: 'Wheels, motors and the basics.' },
  { name: 'Rust Canyon',      theme: 'canyon', blurb: 'Rockets, fizz, boom and bop.' },
  { name: 'Cloudtop Heights', theme: 'sky',    blurb: 'Balloons, props, rotors and wings.' },
  { name: 'Moonlit Mines',    theme: 'mine',   blurb: 'Dark tunnels. Bring a lamp.' },
];

// Level fields:
//  ground / ceilings: polylines   start {x}   finish x (left of start = drive backwards)
//  grid {cols, rows}   parts {type: count}   crates [{x,y}] star crates   hubcap {x,y} secret
//  star3 {type: time|intact|parts|without, v}   spikes lava boxes rubble seesaws platforms
//  night: true   blueprint: the Mechanic's solution
const LEVELS = [
  // ---------------- World 1: Scrapyard Hills ----------------
  {
    id: '1-1', name: 'First Roll', world: 0,
    tip: 'Bolt wheels next to the pod and let the hill do the work.',
    ground: [G(-16, 9).to(-15, 7).f(8).s(27, -7).c(4, 0, 2).f(30).to(52, 4).pts],
    start: { x: -4 }, finish: 42, grid: { cols: 4, rows: 2 },
    parts: { pod: 1, crate: 3, wheel: 2, caster: 2 },
    preset: [[0, 0, 0, 0], [0, 'wheel', 'pod', 'wheel']],
    crates: [{ x: 30, y: 1.1 }], star3: { type: 'parts', v: 4 },
    blueprint: ['.. .. .. ..', '.. w0 P0 w0'],
  },
  {
    id: '1-2', name: 'Engine Trouble', world: 0,
    tip: 'Engines power every wheel on the same chassis. Tap ENGINE to start and stop.',
    ground: [G(-14, 6).to(-13, 0).f(23).c(12, 2.2).f(6).c(10, -2.2).f(38).to(77, 5).pts],
    start: { x: -2 }, finish: 68, grid: { cols: 5, rows: 2 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1 },
    crates: [{ x: 25, y: 3.3 }], star3: { type: 'time', v: 14 },
    hubcap: { x: 33.5, y: 5.2 },
    blueprint: ['.. .. .. .. ..', '.. w0 P0 M0 w0'],
  },
  {
    id: '1-3', name: 'Bumpy Road', world: 0,
    tip: 'Big wheels roll over bumps. Steel keeps the frame in one piece.',
    ground: [G(-14, 6).to(-13, 0).f(21).b(5, 6, 0.55).f(36).to(77, 5).pts],
    start: { x: -2 }, finish: 66, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 2 },
    boxes: [{ x: 42, y: 0.5, w: 1, h: 1 }, { x: 42, y: 1.5, w: 1, h: 1 }, { x: 43.1, y: 0.5, w: 1, h: 1 }],
    crates: [{ x: 23, y: 2 }], star3: { type: 'intact' },
    blueprint: ['.. .. .. .. ..', '.. .. P0 .. ..', '.. W0 M0 W0 ..'],
  },
  {
    id: '1-4', name: 'Hilltop Haul', world: 0,
    tip: 'Steep! A Piston Engine has the power of three Spark Motors.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(16, 5.5, 14).f(4).c(12, -5.5, 12).f(36).to(72, 5).pts],
    start: { x: -2 }, finish: 62, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, engine: 1 },
    crates: [{ x: 24, y: 6.8 }], star3: { type: 'time', v: 17 },
    blueprint: ['.. .. .. .. ..', '.. .. P0 .. ..', 'W0 M0 M0 M0 W0'],
  },
  {
    id: '1-5', name: 'Mind the Gap', world: 0,
    tip: 'Hit the ramp fast. Only Nubbin has to land!',
    ground: [G(-14, 6).to(-13, 0).f(19).c(10, 2.4, 8).to(16.3, -5).pts, G(22, -2).to(22.5, 0.6).s(4, -0.6).f(34).to(64, 5).pts],
    start: { x: -2 }, finish: 54, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, engine: 1 },
    crates: [{ x: 19, y: 4.6 }], star3: { type: 'intact' },
    blueprint: ['.. .. .. .. ..', '.. .. P0 .. ..', 'W0 M0 M0 M0 W0'],
  },
  {
    id: '1-6', name: 'Back It Up', world: 0,
    tip: 'The flag is BEHIND you! A Gearbox adds ⇄ so the engine can run in reverse.',
    ground: [G(-74, 6).to(-73, 0).f(60).c(8, 1.2).f(4).c(8, -1.2).f(10).to(18, 9).pts],
    start: { x: 6 }, finish: -60, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 5, wheel: 4, motor: 2, gearbox: 1, caster: 2 },
    crates: [{ x: -30, y: 1.2 }], star3: { type: 'time', v: 16 },
    hubcap: { x: 14.5, y: 3 },
    blueprint: ['.. .. .. .. ..', '.. g0 P0 .. ..', '.. w0 M0 w0 ..'],
  },
  {
    id: '1-7', name: 'Rock Garden', world: 0,
    tip: 'Rocks rattle rigid frames apart. Springs between wheels and chassis soak up the hits.',
    ground: [G(-14, 6).to(-13, 0).f(19).r(12, 3, 0.4).f(34).to(76, 5).pts],
    start: { x: -2 }, finish: 66, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, spring: 4 },
    crates: [{ x: 26, y: 2.4 }], star3: { type: 'intact' },
    blueprint: ['.. .. P0 .. ..', '.. s0 M0 s0 ..', '.. W0 .. W0 ..'],
  },
  {
    id: '1-8', name: 'Sticky Climb', world: 0,
    tip: 'A wall-steep hill! Sucker Wheels grip where rubber slides.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(9, 6.2, 12).f(14).c(6, -2, 6).f(34).to(76, 9).pts],
    start: { x: -2 }, finish: 62, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, suction: 4, motor: 2, engine: 1 },
    crates: [{ x: 12.5, y: 7.6 }], star3: { type: 'without', v: 'engine' },
    blueprint: ['.. .. .. .. ..', '.. .. P0 .. ..', '.. u0 M0 u0 ..'],
  },
  // ---------------- World 2: Rust Canyon ----------------
  {
    id: '2-1', name: 'Rocket Science', world: 1,
    tip: 'Point a Sky Rocket and hold BOOST. Rockets run out of fuel, so time it.',
    ground: [G(-14, 6).to(-13, 0).f(17).c(6, 2.2, 6).to(10.3, -5).pts, G(21.5, -3).to(21.9, 0).f(42).to(66, 5).pts],
    start: { x: -2 }, finish: 56, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 2, rocket: 2 },
    crates: [{ x: 15.5, y: 4.2 }], star3: { type: 'parts', v: 7 },
    blueprint: ['.. .. .. .. ..', '.. R1 P0 R0 ..', '.. W0 M0 W0 ..'],
  },
  {
    id: '2-2', name: 'Spike Alley', world: 1,
    tip: 'Spikes shred whatever touches them — and Nubbin hates them. Jump the whole strip.',
    ground: [G(-14, 6).to(-13, 0).f(21).c(7, 2.2, 7).to(15.2, 0).f(12).f(40).to(69, 5).pts],
    spikes: [{ x1: 15.4, x2: 27, y: 0 }],
    start: { x: -2 }, finish: 58, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, rocket: 3 },
    crates: [{ x: 21, y: 4.2 }], star3: { type: 'time', v: 9 },
    hubcap: { x: 25, y: 7.5 },
    blueprint: ['.. .. .. .. .. ..', '.. .. R1 P0 R0 ..', '.. W0 M0 M0 W0 ..'],
  },
  {
    id: '2-3', name: 'Canyon Climb', world: 1,
    tip: 'Too steep to drive. Rockets pointing up can hop you onto the ledge.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(6, 1.5, 6).f(1).to(13.3, 4.6).f(46).to(61, 9).pts],
    start: { x: -2 }, finish: 50, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 4, motor: 3, rocket: 4 },
    crates: [{ x: 14.5, y: 6 }], star3: { type: 'time', v: 15 },
    blueprint: ['.. .. .. .. .. ..', '.. R1 C0 P0 C0 ..', '.. W0 M0 M0 W0 ..'],
  },
  {
    id: '2-4', name: 'Crate Smash', world: 1,
    tip: 'Heavy and powerful beats a wall of crates.',
    ground: [G(-14, 6).to(-13, 0).f(77).to(65, 5).pts],
    boxes: [
      { x: 18, y: 0.5, w: 1, h: 1 }, { x: 18, y: 1.5, w: 1, h: 1 }, { x: 18, y: 2.5, w: 1, h: 1 },
      { x: 19.05, y: 0.5, w: 1, h: 1 }, { x: 19.05, y: 1.5, w: 1, h: 1 }, { x: 19.05, y: 2.5, w: 1, h: 1 },
      { x: 34, y: 0.5, w: 1, h: 1 }, { x: 34, y: 1.5, w: 1, h: 1 }, { x: 34, y: 2.5, w: 1, h: 1 }, { x: 34, y: 3.5, w: 1, h: 1 },
      { x: 35.05, y: 0.5, w: 1, h: 1 }, { x: 35.05, y: 1.5, w: 1, h: 1 }, { x: 35.05, y: 2.5, w: 1, h: 1 },
    ],
    start: { x: -2 }, finish: 54, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 4, wheel: 4, bigwheel: 2, motor: 4, engine: 1, rocket: 2 },
    crates: [{ x: 27, y: 0.8 }], star3: { type: 'time', v: 13 },
    blueprint: ['.. .. .. .. .. ..', '.. S0 S0 P0 S0 ..', '.. W0 M0 M0 M0 W0'],
  },
  {
    id: '2-5', name: 'Lava Leap', world: 1,
    tip: 'Bounce off the stepping stone or fly straight over.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2, 8).to(14.2, -4).pts, G(26.6, -4).to(26.9, -0.6).f(31).to(62, 5).pts],
    platforms: [{ x: 20.8, y: 0.6, w: 3, h: 0.6 }],
    lava: [{ x1: 14, x2: 26.8, y: -3.2 }],
    start: { x: -2 }, finish: 52, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, rocket: 3 },
    crates: [{ x: 20.8, y: 2.6 }], star3: { type: 'parts', v: 8 },
    blueprint: ['.. .. .. .. .. ..', '.. .. R1 P0 R0 ..', '.. .. W0 M0 W0 ..'],
  },
  {
    id: '2-6', name: 'Fizz Pop', world: 1,
    tip: 'Fizz Bottles fire one giant burst each. Tap FIZZ right at the lip!',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2.4, 8).to(14.3, -5).pts, G(23.5, -5).to(23.8, 1.4).s(9, -1.8).f(30).to(66, 5).pts],
    start: { x: -2 }, finish: 56, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, bottle: 3 },
    crates: [{ x: 21, y: 6 }], star3: { type: 'parts', v: 7 },
    blueprint: ['.. .. .. .. ..', '.. Z1 P0 Z0 ..', '.. W0 M0 W0 ..'],
  },
  {
    id: '2-7', name: 'Boom Town', world: 1,
    tip: 'A heavy rubble wall blocks the road. Park a Boom Crate against it and tap BOOM.',
    ground: [G(-14, 6).to(-13, 0).f(73).to(61, 5).pts],
    rubble: [{ x: 16, y: 0, cols: 2, rows: 4 }],
    start: { x: -2 }, finish: 50, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 3, wheel: 4, bigwheel: 2, motor: 3, tnt: 2 },
    crates: [{ x: 28, y: 1 }], star3: { type: 'intact' },
    blueprint: ['.. .. .. .. .. ..', '.. S0 P0 M0 M0 S0', '.. W0 .. .. W0 T0'],
  },
  {
    id: '2-8', name: 'Knock Knock', world: 1,
    tip: 'A boulder sits on the narrow ledge. Bop it off with the glove, or puff past it.',
    ground: [G(-14, 6).to(-13, 0).f(17).c(5, 2.5, 5).f(16).to(25.3, -5).pts, G(31, -5).to(31.3, 2.5).f(30).to(64, 7).pts],
    boulders: [{ x: 15, y: 3.3, r: 0.75 }],
    spikes: [{ x1: 25.6, x2: 31, y: -5 }],
    start: { x: -2 }, finish: 54, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, glove: 2, bellows: 3, rocket: 2 },
    crates: [{ x: 28.5, y: 5 }], star3: { type: 'time', v: 12 },
    hubcap: { x: 9, y: 6.5 },
    blueprint: ['.. .. .. .. .. ..', '.. R1 P0 R0 .. ..', '.. W0 M0 M0 W0 ..'],
  },
  // ---------------- World 3: Cloudtop Heights ----------------
  {
    id: '3-1', name: 'Up, Up, Away', world: 2,
    tip: 'Balloons lift. Engines spin fans. Tap POP to burst one at a time and come down.',
    ground: [G(-14, 6).to(-13, 0).f(25).to(12.3, 7).f(40).to(53, 12).pts],
    start: { x: -2 }, finish: 42, grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1, fan: 2, balloon: 6 },
    crates: [{ x: 9, y: 9.5 }], star3: { type: 'time', v: 20 },
    blueprint: ['.. .. .. .. ..', '.. B0 B0 B0 ..', 'B0 C0 P0 F0 B0', '.. w0 M0 w0 ..'],
  },
  {
    id: '3-2', name: 'Sky Bridge', world: 2,
    tip: 'Balance lift and weight, then fan your way across.',
    ground: [G(-12, -6).to(-11.5, 0).f(19.5).to(8.5, -6).pts, G(16, -6).to(16.4, 1).f(7.2).to(24, -6).pts,
             G(32, -6).to(32.4, 0).f(7.2).to(40, -6).pts, G(48, -6).to(48.4, 0).f(20).to(70, 5).pts],
    start: { x: -2 }, finish: 60, grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 2, fan: 3, balloon: 6, rocket: 2, sandbag: 2 },
    crates: [{ x: 28, y: 3.5 }], star3: { type: 'intact' },
    hubcap: { x: 36, y: 8.5 },
    blueprint: ['.. .. .. .. ..', '.. B0 B0 B0 ..', '.. B0 P0 F0 ..', '.. w0 M0 w0 ..'],
  },
  {
    id: '3-3', name: 'Drop Zone', world: 2,
    tip: 'A long way down onto spikes. Glide! Pop your balloons over the landing pad.',
    ground: [G(-12, 4).to(-11.5, 12).f(18.5).to(7.3, 0).f(31).to(38.6, 2.4).f(30).to(71, 7).pts],
    spikes: [{ x1: 7.6, x2: 38.4, y: 0 }],
    start: { x: -2 }, finish: 58, grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1, fan: 3, balloon: 6, umbrella: 2, wing: 2 },
    crates: [{ x: 22, y: 9 }], star3: { type: 'parts', v: 9 },
    blueprint: ['.. .. .. .. ..', '.. .. B0 B0 ..', '.. F0 P0 F0 ..', '.. w0 M0 w0 ..'],
  },
  {
    id: '3-4', name: 'Seesaw Peaks', world: 2,
    tip: 'Seesaws tip as you cross. Keep moving!',
    ground: [G(-12, -6).to(-11.5, 0).f(19.5).to(8.5, -6).pts, G(21, -6).to(21.5, 0).f(6).to(28, -6).pts,
             G(41, -6).to(41.5, 0).f(28).to(71, 5).pts],
    seesaws: [{ x: 14.75, y: -0.3, len: 13 }, { x: 34.5, y: -0.3, len: 13 }],
    start: { x: -2 }, finish: 60, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, fan: 2, balloon: 4 },
    crates: [{ x: 24.5, y: 1.2 }], star3: { type: 'time', v: 16 },
    blueprint: ['.. .. .. .. ..', '.. .. P0 .. ..', 'W0 M0 M0 M0 W0'],
  },
  {
    id: '3-5', name: 'Grand Finale', world: 2,
    tip: 'Everything at once. Build something wild.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2.4, 8).to(14.3, -5).pts,
             G(20, -5).to(20.3, -0.3).f(23.7).c(8, 3.5, 8).f(10).to(62.3, 0.5).f(38).to(102, 8).pts],
    spikes: [{ x1: 62.5, x2: 72, y: 0.5 }],
    boxes: [{ x: 32, y: 0.2, w: 1, h: 1 }, { x: 33.05, y: 0.2, w: 1, h: 1 }],
    start: { x: -2 }, finish: 90, grid: { cols: 6, rows: 4 },
    parts: { pod: 1, crate: 8, steel: 4, wheel: 4, bigwheel: 4, motor: 4, engine: 1, rocket: 4, fan: 2, balloon: 4 },
    crates: [{ x: 57, y: 5.4 }], star3: { type: 'time', v: 30 },
    blueprint: ['.. .. .. .. .. ..', '.. .. .. .. .. ..', '.. R1 P0 R0 R1 ..', 'W0 M0 M0 M0 M0 W0'],
  },
  {
    id: '3-6', name: 'Prop Plane', world: 2,
    tip: 'A Propeller pulls hard and Glider Wings hold you up. Fly the big gap!',
    ground: [G(-14, 6).to(-13, 0).f(23).c(6, 1.5, 6).to(16.3, -6).pts, G(44, -6).to(44.3, 0).f(26).to(72, 6).pts],
    start: { x: -2 }, finish: 62, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, wheel: 4, motor: 2, engine: 1, propeller: 2, wing: 4, tail: 2, rocket: 2 },
    crates: [{ x: 30, y: 2.5 }], star3: { type: 'without', v: 'rocket' },
    hubcap: { x: 52, y: 6 },
    blueprint: ['.. .. .. .. .. ..', 't0 A0 A0 A0 A0 ..', '.. w0 P0 E0 w0 p0'],
  },
  {
    id: '3-7', name: 'Chopper Cliff', world: 2,
    tip: 'A sheer cliff. Rotors lift you straight up when the engine runs.',
    ground: [G(-14, 6).to(-13, 0).f(37).to(24.2, 11).f(40).to(66, 16).pts],
    start: { x: -2 }, finish: 54, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 4, steel: 2, wheel: 4, motor: 2, engine: 2, rotor: 2, fan: 2, balloon: 2 },
    crates: [{ x: 20, y: 12.5 }], star3: { type: 'without', v: 'balloon' },
    blueprint: ['.. H0 .. H0 ..', '.. C0 P0 E0 F0', '.. w0 .. w0 ..'],
  },
  {
    id: '3-8', name: 'Brolly Drop', world: 2,
    tip: 'Huge drop onto spikes. Open the BROLLY to float, then PUFF (nozzle facing back) to drift onto the far ledge.',
    ground: [G(-12, 4).to(-11.5, 24).f(15.5).to(4.3, 0).f(18).to(22.6, 2).f(43).to(68, 6).pts],
    spikes: [{ x1: 4.6, x2: 22.4, y: 0 }],
    start: { x: -2 }, finish: 58, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1, umbrella: 2, bellows: 3, sandbag: 2 },
    crates: [{ x: 25, y: 3.0 }], star3: { type: 'parts', v: 8 },
    blueprint: ['.. Y0 .. Y0 ..', '.. b2 P0 C0 ..', '.. w0 M0 w0 ..'],
  },
  // ---------------- World 4: Moonlit Mines (night) ----------------
  {
    id: '4-1', name: 'Lights Out', world: 3, night: true,
    tip: 'It is dark down here. A Lamp lights the way.',
    ground: [G(-14, 6).to(-13, 0).f(19).b(3, 6, 0.5).c(10, -2).f(30).to(68, 6).pts],
    ceilings: [G(-14, 9).f(82).pts],
    start: { x: -2 }, finish: 58, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 5, steel: 2, wheel: 4, motor: 2, lamp: 2 },
    crates: [{ x: 21.5, y: 1.6 }], star3: { type: 'time', v: 15 },
    blueprint: ['.. .. .. .. ..', '.. .. P0 L0 ..', '.. w0 M0 w0 ..'],
  },
  {
    id: '4-2', name: 'Low Bridge', world: 3, night: true,
    tip: 'The tunnel squeezes down. Build long and low.',
    ground: [G(-14, 6).to(-13, 0).f(73).to(61, 6).pts],
    ceilings: [G(-14, 9).f(26).s(3, -6).f(14).s(3, 6).f(30).pts],
    start: { x: -2 }, finish: 52, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, lamp: 2 },
    crates: [{ x: 21, y: 1 }], star3: { type: 'parts', v: 6 },
    blueprint: ['.. .. .. .. .. ..', '.. .. .. .. .. ..', 'w0 L0 P0 M0 M0 w0'],
  },
  {
    id: '4-3', name: 'Mine Cart Plunge', world: 3, night: true,
    tip: 'Down the shaft and over the pit. Speed is your friend.',
    ground: [G(-14, 12).to(-13, 8).f(11).c(14, -8, 14).f(2).c(6, 1.5, 6).to(20.3, -6).pts, G(25.5, -6).to(25.8, 0).f(37).to(65, 6).pts],
    ceilings: [G(-14, 16).f(26).s(12, -6).f(68).pts],
    start: { x: -6 }, finish: 55, grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 5, steel: 2, wheel: 4, bigwheel: 2, motor: 3, lamp: 1, rocket: 2 },
    crates: [{ x: 23.5, y: 3 }], star3: { type: 'without', v: 'rocket' },
    hubcap: { x: -11, y: 9.5 },
    blueprint: ['.. .. .. .. ..', '.. .. P0 L0 ..', 'W0 M0 M0 M0 W0'],
  },
  {
    id: '4-4', name: 'Cave-In', world: 3, night: true,
    tip: 'Rubble blocks the tunnel. Blast it with a Boom Crate or bop it apart.',
    ground: [G(-14, 6).to(-13, 0).f(73).to(61, 6).pts],
    ceilings: [G(-14, 6.5).f(76).pts],
    rubble: [{ x: 14, y: 0, cols: 2, rows: 4 }, { x: 15, y: 4, cols: 1, rows: 2 }],
    boxes: [{ x: 31, y: 0.5, w: 1, h: 1 }, { x: 31, y: 1.5, w: 1, h: 1 }],
    start: { x: -2 }, finish: 50, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 3, wheel: 4, bigwheel: 2, motor: 3, tnt: 3, glove: 2, lamp: 1 },
    crates: [{ x: 23, y: 1 }], star3: { type: 'time', v: 12 },
    blueprint: ['.. .. .. .. .. ..', '.. S0 P0 M0 M0 S0', '.. W0 .. .. W0 T0'],
  },
  {
    id: '4-5', name: 'Elevator Shaft', world: 3, night: true,
    tip: 'Up the cliff in the dark! Balloons or rotors lift you; POP or SNAP to come back down on the ledge.',
    ground: [G(-12, 6).to(-11.5, 0).f(17.5).to(6, 9).f(44).to(51, 14).pts],
    ceilings: [G(-12, 16).f(10).to(-1, 16).pts, G(-1, 20).f(52).pts],
    start: { x: -5 }, finish: 40, grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 2, engine: 1, balloon: 6, rotor: 2, clamp: 2, lamp: 1, fan: 2 },
    crates: [{ x: 3, y: 12.5 }], star3: { type: 'without', v: 'rotor' },
    blueprint: ['.. .. .. .. ..', '.. B0 B0 B0 ..', 'B0 L0 P0 F0 B0', '.. w0 M0 w0 ..'],
  },
  {
    id: '4-6', name: 'Spike Mine', world: 3, night: true,
    tip: 'Spikes on the floor, seesaw over the pit. Watch where you land.',
    ground: [G(-14, 6).to(-13, 0).f(17).c(5, 1.8, 5).to(9.3, 0).f(10).to(19.6, 0).pts,
             G(19.8, -6).to(20, 0).f(4).to(24, -6).pts, G(37, -6).to(37.3, 0).f(30).to(69, 6).pts],
    ceilings: [G(-14, 11).f(85).pts],
    spikes: [{ x1: 9.4, x2: 19.4, y: 0 }],
    seesaws: [{ x: 30.5, y: -0.3, len: 13 }],
    start: { x: -2 }, finish: 58, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, engine: 1, rocket: 3, bottle: 2, lamp: 1 },
    crates: [{ x: 22, y: 1.2 }], star3: { type: 'time', v: 14 },
    blueprint: ['.. .. .. .. .. ..', '.. .. R1 P0 R0 ..', '.. W0 M0 M0 W0 ..'],
  },
  {
    id: '4-7', name: 'Magma Cavern', world: 3, night: true,
    tip: 'Glowing lava lights the cave. Hop the stepping stones.',
    ground: [G(-14, 6).to(-13, 0).f(17).c(6, 1.6, 6).to(10.2, -4).pts, G(31, -4).to(31.3, -0.4).f(31).to(65, 6).pts],
    ceilings: [G(-14, 12).f(81).pts],
    platforms: [{ x: 16.5, y: 0.2, w: 3, h: 0.6 }, { x: 25.5, y: 0.6, w: 3, h: 0.6 }],
    lava: [{ x1: 10, x2: 31.2, y: -3.2 }],
    start: { x: -2 }, finish: 55, grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, engine: 1, rocket: 3, bottle: 2, lamp: 1 },
    crates: [{ x: 25.5, y: 2.6 }], star3: { type: 'parts', v: 8 },
    hubcap: { x: 16.5, y: 8 },
    blueprint: ['.. .. .. .. .. ..', '.. .. R1 P0 R0 ..', '.. .. W0 M0 W0 ..'],
  },
  {
    id: '4-8', name: 'Daybreak', world: 3, night: true,
    tip: 'The last run out of the mines. Everything you have learned.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2.4, 8).to(14.3, -5).pts,
             G(20, -5).to(20.3, -0.3).f(14).r(6, 2.6, 0.45).f(6).c(8, 3.2, 8).f(8).to(66.3, 0.5).f(40).to(108, 8).pts],
    ceilings: [G(-14, 12).f(124).pts],
    spikes: [{ x1: 66.5, x2: 76, y: 0.5 }],
    rubble: [{ x: 84, y: 0.5, cols: 2, rows: 3 }],
    start: { x: -2 }, finish: 96, grid: { cols: 6, rows: 4 },
    parts: { pod: 1, crate: 8, steel: 4, wheel: 4, bigwheel: 4, motor: 4, engine: 1, v8: 1, rocket: 4, spring: 4, tnt: 2, lamp: 2 },
    crates: [{ x: 61, y: 5.6 }, { x: 89, y: 1.3 }], star3: { type: 'time', v: 32 },
    hubcap: { x: 104, y: 4 },
    blueprint: ['.. .. .. .. .. ..', '.. .. .. .. .. ..', '.. R1 P0 R0 R1 T0', 'W0 M0 M0 M0 M0 W0'],
  },
];

// ---------------- Sandboxes ----------------
function makeSandbox(id, name, seed0, opts = {}) {
  const g = G(-16, 8).to(-15, 0).f(25);
  let seed = seed0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const boxes = [], crates = [];
  const N = opts.segments || 26;
  for (let i = 0; i < N; i++) {
    const k = Math.floor(rnd() * (opts.wild ? 7 : 5));
    const [lx, ly] = g.pts[g.pts.length - 1];
    if (k === 0) g.b(3, 4 + rnd() * 3, 0.4 + rnd() * 0.5);
    else if (k === 1) { g.c(10, 2 + rnd() * 3).f(4); crates.push({ x: lx + 12, y: g.pts[g.pts.length - 1][1] + 4 + rnd() * 3 }); g.c(10, -(2 + rnd() * 3)); }
    else if (k === 2) { g.c(7, 2.2, 7); g.f(0.1); g.s(1, -2.2); g.f(12); crates.push({ x: lx + 11, y: ly + 5.5 }); }
    else if (k === 3) { for (let s = 0; s < 4; s++) boxes.push({ x: lx + 6 + (s % 2) * 1.05, y: ly + 0.5 + Math.floor(s / 2), w: 1, h: 1 }); g.f(14); }
    else if (k === 5) { g.c(12, 6, 12).f(6); crates.push({ x: lx + 14, y: ly + 12 }); g.c(14, -6, 12); }
    else if (k === 6) { g.f(4); crates.push({ x: lx + 2, y: ly + 9 + rnd() * 6 }); g.f(6); }
    else g.f(8 + rnd() * 10);
  }
  const end = g.pts[g.pts.length - 1];
  g.f(30).to(end[0] + 31, end[1] + 6);
  const pts = g.pts;
  return {
    id, name, world: opts.world || 0, sandbox: true,
    tip: 'Unlimited parts. Grab star crates and go as far as you can!',
    ground: [[[pts[0][0], -40], ...pts, [pts[pts.length - 1][0], -40]]], boxes, crates,
    start: { x: -2 }, finish: end[0] + 20,
    grid: { cols: 9, rows: 7 },
    parts: Object.fromEntries(PART_ORDER.map(p => [p, p === 'pod' ? 1 : 99])),
    star3: { type: 'none' },
  };
}
const SANDBOXES = [
  makeSandbox('sandbox', 'Scrap Sandbox', 7),
  makeSandbox('sandbox2', 'Junk Jungle', 4242, { wild: true, segments: 30, world: 2 }),
];
const HUBCAPS_NEEDED = LEVELS.filter(l => l.hubcap).length;

// Every terrain piece reaches deep underground (or high overhead) so nothing slips past an island.
for (const L of LEVELS) {
  L.ground = L.ground.map(p => [[p[0][0], -40], ...p, [p[p.length - 1][0], -40]]);
  if (L.ceilings) L.ceilings = L.ceilings.map(p => [[p[0][0], 70], ...p, [p[p.length - 1][0], 70]]);
  if (L.blueprint) L.blueprint = bp(L.blueprint);
}
