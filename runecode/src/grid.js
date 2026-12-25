// The Hero Path puzzle rules, with no graphics: the player's code drives the hero, and every step is recorded
// so the 3D view can replay it and light up the line that made it.
import { compile, Halt, CodeError, friendlyRuntime, analyse, lint, countLines } from './runner.js';

// map letters: . floor  # blocker  g gem  s slime (1 hit)  m imp (2 hits)  x spikes  F goal  ^>v< hero start  (space) nothing
export const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const START = { '^': 0, '>': 1, 'v': 2, '<': 3 };

export function parseMap(rows) {
  const lines = rows.map(r => r.replace(/\s+$/, '')); const h = lines.length, w = Math.max(...lines.map(l => l.length));
  const m = { w, h, tiles: [], gems: new Set(), foes: new Map(), spikes: new Set(), goal: null, hero: null };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = lines[y][x] || ' '; const k = x + ',' + y; let t = c === ' ' ? 0 : c === '#' ? 2 : 1;
    if (c === 'g') m.gems.add(k); if (c === 's') m.foes.set(k, { kind: 'slime', hp: 1 }); if (c === 'm') m.foes.set(k, { kind: 'imp', hp: 2 });
    if (c === 'x') m.spikes.add(k); if (c === 'F') m.goal = k; if (c in START) m.hero = { x, y, dir: START[c] };
    m.tiles.push(t);
  }
  return m;
}

export class GridSim {
  constructor(rows, rules = {}) {
    const m = parseMap(rows); Object.assign(this, m); this.rows = rows; this.rules = rules;
    this.start = { ...m.hero }; this.got = 0; this.totalGems = m.gems.size; this.totalFoes = m.foes.size;
    this.log = []; this.said = []; this.result = null; this.G = null; this.maxActions = rules.maxActions || 400;
  }
  tile(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.tiles[x + y * this.w]; }
  front(n = 1) { const [dx, dy] = DIRS[this.hero.dir]; return { x: this.hero.x + dx * n, y: this.hero.y + dy * n }; }
  key(p) { return p.x + ',' + p.y; }
  rec(a) { a.line = this.G ? this.G.l : 0; this.log.push(a); if (this.log.length > this.maxActions) this.fail('Your hero is worn out after ' + this.maxActions + ' moves. Is a loop running forever?', 'tired'); }
  fail(msg, kind) { this.result = { ok: false, msg, kind, line: this.G ? this.G.l : null }; this.log.push({ t: 'fail', kind, msg, line: this.G ? this.G.l : 0 }); throw new Halt(); }
  done() { return this.goal && this.key(this.hero) === this.goal && this.reqsMet(); }
  reqsMet() { return (!this.rules.allGems || this.gems.size === 0) && (!this.rules.allFoes || this.foes.size === 0); }
  api() {
    const S = this; const isWalkable = p => S.tile(p.x, p.y) === 1 && !S.foes.has(S.key(p));
    const hero = {
      move() { const p = S.front(), k = S.key(p); const t = S.tile(p.x, p.y);
        if (t === 0) { S.rec({ t: 'fall', x: p.x, y: p.y }); S.fail('Your hero walked off the edge! Check your turns and step counts.', 'fall'); }
        if (t === 2) { S.rec({ t: 'bonk' }); S.fail('Bonk! Your hero walked into something solid.', 'bonk'); }
        if (S.foes.has(k)) { S.rec({ t: 'bonk', foe: true }); S.fail('A monster blocks the way. Use hero.attack() on it first.', 'foe'); }
        S.hero.x = p.x; S.hero.y = p.y; S.rec({ t: 'move', x: p.x, y: p.y });
        if (S.spikes.has(k)) { S.rec({ t: 'ouch' }); S.fail('Ouch, spikes! Use hero.jump() to leap over them.', 'spikes'); }
        if (S.gems.has(k)) { S.gems.delete(k); S.got++; S.rec({ t: 'gem', k }); }
        if (!S.rules.stay && S.done()) { S.rec({ t: "win" }); S.result = { ok: true }; throw new Halt(); } },
      turnLeft() { S.hero.dir = (S.hero.dir + 3) % 4; S.rec({ t: 'turn', dir: S.hero.dir, side: -1 }); },
      turnRight() { S.hero.dir = (S.hero.dir + 1) % 4; S.rec({ t: 'turn', dir: S.hero.dir, side: 1 }); },
      jump() { const a = S.front(1), b = S.front(2), kb = S.key(b);
        if (S.tile(a.x, a.y) === 2 || S.foes.has(S.key(a))) { S.rec({ t: 'bonk' }); S.fail('You can only jump over spikes, gaps and gems, not over rocks or monsters.', 'bonk'); }
        const tb = S.tile(b.x, b.y);
        if (tb === 0) { S.rec({ t: 'jump', x: b.x, y: b.y, fall: true }); S.fail('Your hero jumped right off the edge!', 'fall'); }
        if (tb === 2 || S.foes.has(kb)) { S.rec({ t: 'bonk' }); S.fail('Something is in the way where you would land.', 'bonk'); }
        S.hero.x = b.x; S.hero.y = b.y; S.rec({ t: 'jump', x: b.x, y: b.y });
        if (S.spikes.has(kb)) { S.rec({ t: 'ouch' }); S.fail('You landed on spikes! Jump from right before them.', 'spikes'); }
        if (S.gems.has(kb)) { S.gems.delete(kb); S.got++; S.rec({ t: 'gem', k: kb }); }
        if (!S.rules.stay && S.done()) { S.rec({ t: "win" }); S.result = { ok: true }; throw new Halt(); } },
      attack() { const p = S.front(), k = S.key(p); const f = S.foes.get(k);
        if (f) { f.hp--; S.rec({ t: 'attack', k, hp: f.hp }); if (f.hp <= 0) S.foes.delete(k); } else S.rec({ t: 'attack', miss: true }); },
      say(v) { const s = typeof v === 'string' ? v : JSON.stringify(v); S.said.push(v); S.rec({ t: 'say', text: String(s).slice(0, 40) }); },
      isPathClear() { const p = S.front(); return isWalkable(p) && !S.spikes.has(S.key(p)); },
      isEnemyAhead() { return S.foes.has(S.key(S.front())); },
      isSpikesAhead() { return S.spikes.has(S.key(S.front())); },
      isGemAhead() { return S.gems.has(S.key(S.front())); },
      isGapAhead() { return S.tile(S.front().x, S.front().y) === 0; },
      isAtGoal() { return S.key(S.hero) === S.goal; },
      get gems() { return S.got; },
      get x() { return S.hero.x; }, get y() { return S.hero.y; },
    };
    hero.isHazardAhead = hero.isSpikesAhead; hero.isBlocked = () => !hero.isPathClear();
    const log = (...a) => { S.said.push(a.length === 1 ? a[0] : a.join(' ')); S.rec({ t: 'log', text: a.map(v => typeof v === 'string' ? v : JSON.stringify(v)).join(' ') }); };
    return { hero, console: { log, info: log, warn: log, error: log }, print: log };
  }
}

// run code on one map; returns the sim with its log and result
export function runGrid(code, rows, rules) {
  const S = new GridSim(rows, rules); const api = S.api(); const names = Object.keys(api);
  const c = compile(code, names); if (c.error) { S.result = { ok: false, msg: c.error.message, line: c.error.line, kind: 'syntax' }; return S; }
  const l = lint(c.ast); if (l) { S.result = { ok: false, msg: l.message, line: l.line, kind: 'syntax' }; return S; }
  S.G = c.G; S.ast = c.ast;
  try { c.run(names.map(n => api[n])); } catch (e) { if (!e.halt) { const msg = e instanceof CodeError ? e.message : friendlyRuntime(e); S.result = { ok: false, msg, line: e.line || c.G.l, kind: 'runtime' }; S.log.push({ t: 'fail', msg, line: c.G.l }); } }
  if (!S.result) {
    if (!S.goal && rules.goalSay) S.result = null; // checked by lesson
    else if (S.key(S.hero) !== S.goal) S.result = { ok: false, msg: 'Your code finished, but your hero isn\'t at the portal yet.', kind: 'short' };
    else if (!S.reqsMet()) S.result = { ok: false, msg: rules.allGems && S.gems.size ? `You reached the portal, but ${S.gems.size} gem${S.gems.size > 1 ? 's are' : ' is'} still left. The portal opens when all gems are collected.` : 'Defeat every monster first, then the portal opens.', kind: 'reqs' };
    else S.result = { ok: true };
  }
  return S;
}

// judge a lesson: run every map, then the lesson's extra goals (use a loop, say the right thing, etc.)
export function judgeGrid(lesson, code) {
  const maps = lesson.maps ? lesson.maps() : [lesson.map]; const sims = maps.map(m => runGrid(code, m, lesson.rules || {}));
  const first = sims[0]; const bad = sims.find(s => s.result && !s.result.ok);
  const out = { sims, show: bad || first, ok: !bad, passed: sims.filter(s => s.result && s.result.ok).length, total: sims.length };
  if (lesson.check) for (const s of sims) { if (!out.ok) break; const r = lesson.check(s, code); if (r !== true) { out.ok = false; out.show = s; s.result = { ok: false, msg: r, kind: 'goal' }; } }
  if (out.ok && lesson.needs && first.ast) { const a = analyse(first.ast); for (const [need, msg] of lesson.needs) if (!(Array.isArray(need) ? need.some(n => a.used.has(n)) : a.used.has(need))) { out.ok = false; out.show = first; first.result = { ok: true, msg }; out.soft = msg; break; } }
  out.lines = countLines(code);
  return out;
}
