// Rattletrap Run — parts and levels
'use strict';

// Every part sits in one grid cell (1 m).
// frame: weldable block. wheel: spins on an axle bolted to neighbours. balloon: tied on a rope.
const PARTS = {
  pod:      { name: 'Nubbin Pod', kind: 'frame', density: 1.3, str: 720, desc: 'Nubbin rides here. Get it to the flag!' },
  crate:    { name: 'Crate',      kind: 'frame', density: 0.9, str: 420, desc: 'Light and cheap. Snaps on big hits.' },
  steel:    { name: 'Steel Frame',kind: 'frame', density: 2.6, str: 1050, desc: 'Heavy and tough.' },
  motor:    { name: 'Motor',      kind: 'frame', density: 2.0, str: 720, desc: 'Powers every wheel bolted to its chassis.' },
  wheel:    { name: 'Wheel',      kind: 'wheel', density: 0.9, r: 0.56, speed: 13, str: 1, desc: 'Grippy little wheel.' },
  bigwheel: { name: 'Big Wheel',  kind: 'wheel', density: 0.55, r: 0.72, speed: 11.5, str: 1, desc: 'Rolls over anything. Faster top speed.' },
  rocket:   { name: 'Rocket',     kind: 'frame', density: 0.8, str: 580, rot: true, thrust: 62, fuel: 3.2, desc: 'Hold BOOST. Limited fuel. Tap again to turn.' },
  fan:      { name: 'Fan',        kind: 'frame', density: 0.6, str: 420, rot: true, thrust: 15, desc: 'Gentle push that never runs out. Tap again to turn.' },
  balloon:  { name: 'Balloon',    kind: 'balloon', density: 0.03, lift: 16, desc: 'Floats up. Tap POP to burst one at a time.' },
};
const PART_ORDER = ['pod', 'crate', 'steel', 'wheel', 'bigwheel', 'motor', 'rocket', 'fan', 'balloon'];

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
  };
  return api;
}

const WORLDS = [
  { name: 'Scrapyard Hills', theme: 'hills' },
  { name: 'Rust Canyon',     theme: 'canyon' },
  { name: 'Cloudtop Heights',theme: 'sky' },
];

// Level fields: ground (array of polylines), start {x}, finish x, grid {cols, rows}, parts {type: count},
// gear {x,y}, star3 {type: time|intact|parts, v}, plus optional spikes, lava, boxes, seesaws, platforms, tip.
const LEVELS = [
  // ---------------- World 1: Scrapyard Hills ----------------
  {
    id: '1-1', name: 'First Roll', world: 0,
    tip: 'Bolt wheels next to the pod and let the hill do the work.',
    ground: [G(-16, 9).to(-15, 7).f(8).s(27, -7).c(4, 0, 2).f(30).to(52, 4).pts],
    start: { x: -4 }, finish: 42,
    grid: { cols: 4, rows: 2 },
    parts: { pod: 1, crate: 3, wheel: 2 },
    preset: [[0, 0, 0, 0], [0, 'wheel', 'pod', 'wheel']],
    gear: { x: 30, y: 1.1 },
    star3: { type: 'parts', v: 4 },
  },
  {
    id: '1-2', name: 'Engine Trouble', world: 0,
    tip: 'A motor powers every wheel attached to the same chassis. Hold ▶ to drive.',
    ground: [G(-14, 6).to(-13, 0).f(23).c(12, 2.2).f(6).c(10, -2.2).f(38).to(77, 5).pts],
    start: { x: -2 }, finish: 68,
    grid: { cols: 5, rows: 2 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1 },
    gear: { x: 25, y: 3.3 },
    star3: { type: 'time', v: 14 },
  },
  {
    id: '1-3', name: 'Bumpy Road', world: 0,
    tip: 'Big wheels roll over bumps. Steel keeps the frame in one piece.',
    ground: [G(-14, 6).to(-13, 0).f(21).b(5, 6, 0.55).f(36).to(77, 5).pts],
    start: { x: -2 }, finish: 66,
    grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 2 },
    boxes: [{ x: 42, y: 0.5, w: 1, h: 1 }, { x: 42, y: 1.5, w: 1, h: 1 }, { x: 43.1, y: 0.5, w: 1, h: 1 }],
    gear: { x: 23, y: 2 },
    star3: { type: 'intact' },
  },
  {
    id: '1-4', name: 'Hilltop Haul', world: 0,
    tip: 'Steep! More motors = more torque.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(16, 5.5, 14).f(4).c(12, -5.5, 12).f(36).to(72, 5).pts],
    start: { x: -2 }, finish: 62,
    grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3 },
    gear: { x: 24, y: 6.8 },
    star3: { type: 'time', v: 17 },
  },
  {
    id: '1-5', name: 'Mind the Gap', world: 0,
    tip: 'Hit the ramp fast. Only Nubbin has to land!',
    ground: [G(-14, 6).to(-13, 0).f(19).c(10, 2.4, 8).to(16.3, -5).pts, G(22, -2).to(22.5, 0.6).s(4, -0.6).f(34).to(64, 5).pts],
    start: { x: -2 }, finish: 54,
    grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3 },
    gear: { x: 19, y: 4.6 },
    star3: { type: 'intact' },
  },
  // ---------------- World 2: Rust Canyon ----------------
  {
    id: '2-1', name: 'Rocket Science', world: 1,
    tip: 'Point a rocket and hold BOOST. Rockets run out of fuel, so time it.',
    ground: [G(-14, 6).to(-13, 0).f(17).c(6, 2.2, 6).to(10.3, -5).pts, G(21.5, -3).to(21.9, 0).f(42).to(66, 5).pts],
    start: { x: -2 }, finish: 56,
    grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 2, rocket: 2 },
    gear: { x: 15.5, y: 4.2 },
    star3: { type: 'parts', v: 7 },
  },
  {
    id: '2-2', name: 'Spike Alley', world: 1,
    tip: 'Spikes shred whatever touches them — and Nubbin hates them. Jump the whole strip.',
    ground: [G(-14, 6).to(-13, 0).f(21).c(7, 2.2, 7).to(15.2, 0).f(12).f(40).to(69, 5).pts],
    spikes: [{ x1: 15.4, x2: 27, y: 0 }],
    start: { x: -2 }, finish: 58,
    grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, rocket: 3 },
    gear: { x: 21, y: 4.2 },
    star3: { type: 'time', v: 9 },
  },
  {
    id: '2-3', name: 'Canyon Climb', world: 1,
    tip: 'Too steep to drive. Rockets pointing up can hop you onto the ledge.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(6, 1.5, 6).f(1).to(13.3, 4.6).f(46).to(61, 9).pts],
    start: { x: -2 }, finish: 50,
    grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 4, motor: 3, rocket: 4 },
    gear: { x: 14.5, y: 6 },
    star3: { type: 'time', v: 15 },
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
    start: { x: -2 }, finish: 54,
    grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 4, wheel: 4, bigwheel: 2, motor: 4, rocket: 2 },
    gear: { x: 27, y: 0.8 },
    star3: { type: 'time', v: 13 },
  },
  {
    id: '2-5', name: 'Lava Leap', world: 1,
    tip: 'Bounce off the stepping stone or fly straight over.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2, 8).to(14.2, -4).pts, G(26.6, -4).to(26.9, -0.6).f(31).to(62, 5).pts],
    platforms: [{ x: 20.8, y: 0.6, w: 3, h: 0.6 }],
    lava: [{ x1: 14, x2: 26.8, y: -3.2 }],
    start: { x: -2 }, finish: 52,
    grid: { cols: 6, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 3, rocket: 3 },
    gear: { x: 20.8, y: 2.6 },
    star3: { type: 'parts', v: 8 },
  },
  // ---------------- World 3: Cloudtop Heights ----------------
  {
    id: '3-1', name: 'Up, Up, Away', world: 2,
    tip: 'Balloons lift. Fans push. Tap POP to burst one at a time and come down.',
    ground: [G(-14, 6).to(-13, 0).f(25).to(12.3, 7).f(40).to(53, 12).pts],
    start: { x: -2 }, finish: 42,
    grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1, fan: 2, balloon: 6 },
    gear: { x: 9, y: 9.5 },
    star3: { type: 'time', v: 20 },
  },
  {
    id: '3-2', name: 'Sky Bridge', world: 2,
    tip: 'Balance lift and weight, then fan your way across.',
    ground: [G(-12, -6).to(-11.5, 0).f(19.5).to(8.5, -6).pts, G(16, -6).to(16.4, 1).f(7.2).to(24, -6).pts,
             G(32, -6).to(32.4, 0).f(7.2).to(40, -6).pts, G(48, -6).to(48.4, 0).f(20).to(70, 5).pts],
    start: { x: -2 }, finish: 60,
    grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 2, fan: 3, balloon: 6, rocket: 2 },
    gear: { x: 28, y: 3.5 },
    star3: { type: 'intact' },
  },
  {
    id: '3-3', name: 'Drop Zone', world: 2,
    tip: 'A long way down onto spikes. Glide! Pop your balloons over the landing pad.',
    ground: [G(-12, 4).to(-11.5, 12).f(18.5).to(7.3, 0).f(31).to(38.6, 2.4).f(30).to(71, 7).pts],
    spikes: [{ x1: 7.6, x2: 38.4, y: 0 }],
    start: { x: -2 }, finish: 58,
    grid: { cols: 5, rows: 4 },
    parts: { pod: 1, crate: 4, wheel: 4, motor: 1, fan: 3, balloon: 6 },
    gear: { x: 22, y: 9 },
    star3: { type: 'parts', v: 9 },
  },
  {
    id: '3-4', name: 'Seesaw Peaks', world: 2,
    tip: 'Seesaws tip as you cross. Keep moving!',
    ground: [G(-12, -6).to(-11.5, 0).f(19.5).to(8.5, -6).pts, G(21, -6).to(21.5, 0).f(6).to(28, -6).pts,
             G(41, -6).to(41.5, 0).f(28).to(71, 5).pts],
    seesaws: [{ x: 14.75, y: -0.3, len: 13 }, { x: 34.5, y: -0.3, len: 13 }],
    start: { x: -2 }, finish: 60,
    grid: { cols: 5, rows: 3 },
    parts: { pod: 1, crate: 6, steel: 2, wheel: 4, bigwheel: 2, motor: 2, fan: 2, balloon: 4 },
    gear: { x: 24.5, y: 1.2 },
    star3: { type: 'time', v: 16 },
  },
  {
    id: '3-5', name: 'Grand Finale', world: 2,
    tip: 'Everything at once. Build something wild.',
    ground: [G(-14, 6).to(-13, 0).f(19).c(8, 2.4, 8).to(14.3, -5).pts,
             G(20, -5).to(20.3, -0.3).f(23.7).c(8, 3.5, 8).f(10).to(62.3, 0.5).f(38).to(102, 8).pts],
    spikes: [{ x1: 62.5, x2: 72, y: 0.5 }],
    boxes: [{ x: 32, y: 0.2, w: 1, h: 1 }, { x: 33.05, y: 0.2, w: 1, h: 1 }],
    start: { x: -2 }, finish: 90,
    grid: { cols: 6, rows: 4 },
    parts: { pod: 1, crate: 8, steel: 4, wheel: 4, bigwheel: 4, motor: 4, rocket: 4, fan: 2, balloon: 4 },
    gear: { x: 57, y: 5.4 },
    star3: { type: 'time', v: 30 },
  },
];

// Sandbox: endless-ish procedural course, unlimited parts.
function makeSandbox() {
  const g = G(-16, 8).to(-15, 0).f(25);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const boxes = [];
  for (let i = 0; i < 26; i++) {
    const k = Math.floor(rnd() * 5);
    if (k === 0) g.b(3, 4 + rnd() * 3, 0.5 + rnd() * 0.8);
    else if (k === 1) g.c(10, 2 + rnd() * 3).f(4).c(10, -(2 + rnd() * 3));
    else if (k === 2) { g.c(7, 2.2, 7); g.f(0.1); g.s(1, -2.2); g.f(12); }
    else if (k === 3) { const x = g.pts[g.pts.length - 1][0] + 6, y = g.pts[g.pts.length - 1][1]; for (let s = 0; s < 4; s++) boxes.push({ x: x + (s % 2) * 1.05, y: y + 0.5 + Math.floor(s / 2), w: 1, h: 1 }); g.f(14); }
    else g.f(8 + rnd() * 10);
  }
  const end = g.pts[g.pts.length - 1];
  g.f(30).to(end[0] + 31, end[1] + 6);
  return {
    id: 'sandbox', name: 'Sandbox', world: 0, sandbox: true,
    tip: 'Unlimited parts. Go as far as you can!',
    ground: [[[g.pts[0][0], -40], ...g.pts, [g.pts[g.pts.length - 1][0], -40]]], boxes,
    start: { x: -2 }, finish: end[0] + 20,
    grid: { cols: 9, rows: 6 },
    parts: Object.fromEntries(PART_ORDER.map(p => [p, p === 'pod' ? 1 : 99])),
    star3: { type: 'none' },
  };
}

// Every terrain piece reaches deep underground so nothing can slip beneath an island.
for (const L of LEVELS) L.ground = L.ground.map(p => [[p[0][0], -40], ...p, [p[p.length - 1][0], -40]]);
