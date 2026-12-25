// RUNECODE: learn to code by casting JavaScript spells that drive a 3D world.
import * as THREE from 'three';
import { loadAll, Thing, kindOf } from './assets.js';
import { Stage } from './stage.js';
import { GridView, TILE } from './gridview.js';
import { judgeGrid } from './grid.js';
import { PATH } from './lessons/path.js';
import { LAB, judgeLab } from './lessons/lab.js';
import { MAGIC, World, judgeMagic } from './magic.js';
import { DUELS } from './lessons/duels.js';
import { BUILDS } from './lessons/builds.js';
import { ENGINES } from './games.js';
import { Editor, highlight } from './editor.js';
import { Profile, SKINS, BADGES, xpFor } from './profile.js';
import { initAudio, sfx, setSound } from './audio.js';
import { compile, countLines } from './runner.js';

const $ = s => document.querySelector(s);
const P = new Profile(); setSound(P.d.sound);
const params = new URLSearchParams(location.search); const OPEN_ALL = () => P.d.openAll || params.has('all');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const starsHtml = n => '★'.repeat(n) + `<i>${'★'.repeat(3 - n)}</i>`;

const CATS = [
  { id: 'path', name: 'Hero Path', desc: 'The basics: commands, loops, if/else, while, functions, variables', icon: 'hero', chapters: PATH },
  { id: 'lab', name: 'Code Lab', desc: 'Core JavaScript: values, functions, arrays, objects, map/filter', icon: 'chest', chapters: LAB, needs: 'p1', needsName: 'First Spells' },
  { id: 'magic', name: 'Scene Magic', desc: 'Code a 3D world: spawn models, use math, animate, react to taps', icon: 'crystal', chapters: MAGIC, needs: 'p2', needsName: 'Loop Spells' },
  { id: 'duel', name: 'Rune Duels', desc: 'Quick-fire quiz battles. Answer right to strike the monster', icon: 'yeti' },
  { id: 'build', name: 'Build a Classic', desc: 'Make 5 complete games step by step, from a whack game to a zombie shooter', icon: 'windmill', needs: 'p1', needsName: 'Hero Path: First Spells' },
];
for (const c of [PATH, LAB, MAGIC]) for (const ch of c) for (const L of ch.lessons) L.kind = c === PATH ? 'path' : c === LAB ? 'lab' : 'magic';

// ---------- boot ----------
let stage, grid, editor, icons = {};
const stageHost = $('#stageHost');
async function boot() {
  initAudio(); fitViewport();
  try { stage = new Stage(stageHost); } catch (e) { $('#load small').textContent = 'This device could not start 3D graphics.'; return; }
  stage.onError = e => console.warn(e);
  const failed = await loadAll(p => { $('#load .bar b').style.width = Math.round(p * 100) + '%'; });
  if (failed.length) console.warn('missing models', failed);
  grid = new GridView(stage); grid.bubble = bubbleOnHero;
  editor = new Editor($('#edHost')); editor.onChange = () => { if (cur && cur.L) { P.d.code[cur.codeKey] = editor.value; saveSoon(); } };
  icons = renderIcons();
  $('#load').classList.add('hidden');
  bindPanel(); home();
  if (params.has('debug')) window.__rc = { stage, P, grid, editor, openLesson, CATS, BUILDS, openStep, playBuild, startDuel, DUELS, get cur() { return cur; }, get game() { return game; }, home };
  requestAnimationFrame(labelLoop);
}
let saveT = 0; function saveSoon() { clearTimeout(saveT); saveT = setTimeout(() => P.save(), 400); }
// keep the app sized to the visible screen (iPhone keyboard shrinks it)
function fitViewport() {
  // no transforms and no fixed positioning around the editor: on iPhone those make the text cursor drift away from the text
  const vv = window.visualViewport; const typing = () => document.activeElement && document.activeElement.tagName === 'TEXTAREA';
  const touch = matchMedia('(pointer: coarse)').matches;
  const f = () => { const h = vv ? vv.height : innerHeight; document.documentElement.style.setProperty('--vh', h + 'px'); if (!typing()) document.documentElement.style.setProperty('--fullH', innerHeight + 'px'); if (window.scrollY || window.scrollX) window.scrollTo(0, 0); if (typing() && editor) editor.nudge(); };
  if (vv) { vv.addEventListener('resize', f); vv.addEventListener('scroll', f); } addEventListener('resize', f);
  // on a phone, make room for the keyboard the moment typing starts (before the keyboard moves anything), then re-place the cursor
  addEventListener('focusin', e => { if (e.target.tagName === 'TEXTAREA' && touch && !document.body.classList.contains('kb')) { document.body.classList.add('kb'); if (stage) stage.resize(); if (editor) { editor.nudge(); setTimeout(() => editor.nudge(), 120); setTimeout(() => editor.nudge(), 450); } } setTimeout(f, 60); });
  addEventListener('focusout', () => setTimeout(() => { if (!typing() && document.body.classList.contains('kb')) { document.body.classList.remove('kb'); if (stage) stage.resize(); } f(); }, 80));
  f();
}
// pictures for menus, rendered from the real models
function renderIcons() {
  const out = {}; const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(192, 192); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x554466, 1.6)); const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(2, 4, 3); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
  const kinds = ['hero', 'chest', 'crystal', 'yeti', 'windmill', 'slime', 'king', 'meteor', 'stag', 'zombie', 'imp', 'crab', 'bee', 'blob', 'dragon', 'skeleton', 'orc', ...SKINS.map(s => s.id)];
  for (const k of [...new Set(kinds)]) { try { const t = new Thing(k); t.update(0.3); sc.add(t.root); t.root.rotation.y = 0.5; t.root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(t.root, true); const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); const d = Math.max(s.x, s.y, s.z) * 2.1; cam.position.set(c.x + d * 0.35, c.y + d * 0.25, c.z + d); cam.lookAt(c); r.render(sc, cam); out[k] = r.domElement.toDataURL(); sc.remove(t.root); t.dispose(); } catch (e) { console.warn('icon', k, e); } }
  r.dispose(); r.forceContextLoss && r.forceContextLoss(); return out;
}
const img = k => icons[k] ? `<img src="${icons[k]}" alt="">` : '';

// ---------- speech bubbles over the hero ----------
const labels = []; function bubbleOnHero(text) { const el = document.createElement('div'); el.className = 'bubble'; el.textContent = text; $('#labels').appendChild(el); const obj = grid.hero && grid.hero.root; labels.push({ el, obj, t: 1.6, y: 1.35 }); logLine(text, 'say'); }
function bubbleAt(obj, text, y = 1.4) { const el = document.createElement('div'); el.className = 'bubble'; el.textContent = text; $('#labels').appendChild(el); labels.push({ el, obj, t: 2.5, y }); }
let lastL = performance.now();
function labelLoop(now) { requestAnimationFrame(labelLoop); const dt = (now - lastL) / 1000; lastL = now; if (!stage) return; const r = stage.canvas.getBoundingClientRect();
  for (const l of [...labels]) { l.t -= dt; if (l.t <= 0 || !l.obj) { l.el.remove(); labels.splice(labels.indexOf(l), 1); continue; } const p = new THREE.Vector3(); l.obj.getWorldPosition(p); p.y += l.y * (l.obj.scale.y || 1); p.project(stage.camera); l.el.style.left = (r.left + (p.x + 1) / 2 * r.width) + 'px'; l.el.style.top = (r.top + (1 - p.y) / 2 * r.height) + 'px'; l.el.style.display = p.z < 1 ? '' : 'none'; }
}
function clearLabels() { for (const l of labels) l.el.remove(); labels.length = 0; }

// ---------- modes ----------
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function mode(m) { if (m === 'menu') closeModal(); const kb = document.body.classList.contains('kb'); document.body.className = m + (IOS ? ' ios' : '') + (P.d.plainCode ? ' plain' : '') + (kb && m === 'lesson' ? ' kb' : ''); if (stage) stage.resize(); requestAnimationFrame(() => stage && stage.resize()); }
function toast(html, ms = 2200) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms); }
function modal(html) { const m = $('#modal'); m.innerHTML = `<div class="mbox">${html}</div>`; m.classList.add('on'); return m.firstChild; }
function closeModal() { $('#modal').classList.remove('on'); $('#modal').innerHTML = ''; }

// ---------- progress helpers ----------
const lessonDone = id => (P.d.stars[id] || 0) > 0;
const chapterDone = ch => ch.lessons.every(L => lessonDone(L.id));
const catUnlocked = c => OPEN_ALL() || !c.needs || P.d.chapters.includes(c.needs);
function catProgress(c) { if (c.id === 'duel') return [Object.keys(P.d.duels).length, DUELS.length]; if (c.id === 'build') { let d = 0, n = 0; for (const B of BUILDS) for (const s of B.steps) { n++; if (lessonDone(s.id)) d++; } return [d, n]; } let d = 0, n = 0; for (const ch of c.chapters) for (const L of ch.lessons) { n++; if (lessonDone(L.id)) d++; } return [d, n]; }
function chapterOpen(c, i) { if (OPEN_ALL()) return true; if (!catUnlocked(c)) return false; return i === 0 || chapterDone(c.chapters[i - 1]); }
function lessonOpen(c, ci, li) { if (OPEN_ALL()) return true; if (!chapterOpen(c, ci)) return false; const ch = c.chapters[ci]; return li === 0 || lessonDone(ch.lessons[li - 1].id); }

// ---------- home ----------
let menuScene = null;
function menuBackdrop() {
  stopGame(); clearLabels(); stage.newScene(['meadow', 'sunset', 'night'][new Date().getHours() < 7 || new Date().getHours() > 19 ? 2 : new Date().getHours() > 16 ? 1 : 0]); stage.input = null; stage.cam.mode = 'fixed'; stage.ground.position.y = -0.01;
  const hero = stage.add(P.d.skin, 0, 0); hero.play('idle'); const foes = [['slime', -2.2, -1.2], ['imp', 2.3, -1.6], ['dragon', 1.4, -3.4], ['deer', -3.2, -3.5]].map(([k, x, z]) => { const t = stage.add(k, x, z); t.root.rotation.y = Math.atan2(-x, -z); if (k === 'dragon') t.root.position.y = 1.2; return t; });
  const gems = [0, 1, 2, 3, 4].map(i => { const a = i / 5 * 6.28; const g = stage.add('crystal', Math.cos(a) * 1.4, Math.sin(a) * 1.4, { y: 1.6 }); g.glow(0x5ad8ff, 0.8); return g; });
  stage.decorate(0, 0, 5, 26, 70, ['tree', 'tree2', 'tree3', 'pine', 'bush', 'boulder', 'tree4', 'windmill', 'tower'], 11);
  stage.add('arch', 0, -5, { static: true }); stage.add('statue', -4, -6, { static: true }); stage.add('statue', 4, -6, { static: true, rot: Math.PI });
  stage.frameOn(0, -1, 6, { instant: true, yaw: 0.2, pitch: 0.32, dist: 9, y: 1 });
  let t = 0; const f = dt => { t += dt; stage.cam.yaw = 0.2 + Math.sin(t * 0.12) * 0.5; gems.forEach((g, i) => { const a = t * 0.8 + i / 5 * 6.28; g.root.position.set(Math.cos(a) * 1.3, 1.7 + Math.sin(t * 2 + i) * 0.12, Math.sin(a) * 1.3); g.root.rotation.y += dt * 2; }); if (Math.random() < dt * 0.3) { const k = foes[(Math.random() * foes.length) | 0]; k.play('cheer', { once: true, then: 'idle' }); } if (Math.random() < dt * 0.25) hero.play('cheer', { once: true, then: 'idle' }); };
  stage.updaters.add(f); menuScene = { hero };
}
function header() {
  const d = P.d; const p = Math.round(d.xp / xpFor(d.lvl) * 100);
  return `<div class="top"><div class="lvl"><div class="ring" style="--p:${p}"><b>${d.lvl}</b></div><div class="t"><b>${P.title}</b><small>${d.xp} / ${xpFor(d.lvl)} XP</small></div></div><span class="stat">💎 ${d.gems}</span><span class="stat" title="Day streak">🔥 ${d.streak}</span></div>`;
}
function home() {
  mode('menu'); menuBackdrop(); cur = null; const d = P.d;
  const daily = Math.min(100, Math.round(d.dayXp / d.goal * 100));
  $('#screen').innerHTML = header() + `<div class="logo">RUNECODE</div><div class="sub">Learn real JavaScript by casting spells that move a 3D world.</div>
  <div class="daily"><span>🎯</span><div style="flex:1"><div style="font-size:12.5px;font-weight:800;margin-bottom:4px">Daily goal: ${d.dayXp} / ${d.goal} XP ${daily >= 100 ? '✔' : ''}</div><div class="bar"><b style="width:${daily}%"></b></div></div>${d.combo > 1 ? `<span class="combo">Combo ×${d.combo}</span>` : ''}</div>
  <div class="cats">${CATS.map(c => { const [a, n] = catProgress(c); const ok = catUnlocked(c); return `<button class="cat ${ok ? '' : 'lock'}" data-cat="${c.id}">${img(c.icon)}<div style="flex:1;min-width:0"><b>${c.name}</b><small>${c.desc}</small>${ok ? `<div class="pbar"><i style="width:${n ? a / n * 100 : 0}%"></i></div><small style="margin:4px 0 0">${a} / ${n}</small>` : `<div class="lk">🔒 Finish ${c.needsName} to open</div>`}</div></button>`; }).join('')}</div>
  <div class="menuRow"><button class="btn" id="mHeroes">🧙 Heroes</button><button class="btn" id="mBadges">🏅 Badges</button><button class="btn" id="mSet">⚙️ Settings</button></div>`;
  $('#screen').scrollTop = 0;
  document.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { sfx('click', 0.5); const c = CATS.find(c => c.id === b.dataset.cat); if (!catUnlocked(c)) return toast(`🔒 Finish <b>${c.needsName}</b> first`); openCat(c); });
  $('#mHeroes').onclick = heroes; $('#mBadges').onclick = badges; $('#mSet').onclick = settings;
}
function openCat(c) {
  if (c.id === 'duel') return duelList(); if (c.id === 'build') return buildList();
  mode('menu');
  $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>${img(c.icon).replace('<img', '<img style="width:44px;height:44px"')}${c.name}</h2>` + c.chapters.map((ch, ci) => { const open = chapterOpen(c, ci); const done = ch.lessons.filter(L => lessonDone(L.id)).length;
    return `<div class="chap ${open ? '' : 'lock'}"><h3>${ci + 1}. ${ch.title} <small>${done}/${ch.lessons.length} · ${ch.blurb}</small></h3><div class="nodes">${ch.lessons.map((L, li) => { const o = lessonOpen(c, ci, li); const s = P.d.stars[L.id] || 0; const next = o && !s; return `<button class="node ${s ? 'done' : ''} ${next ? 'next' : ''} ${o ? '' : 'lock'} ${L.boss ? 'boss' : ''}" data-l="${ci},${li}"><span class="c">${s ? '✓' : o ? (L.boss ? '⚔' : li + 1) : '🔒'}</span><span class="stars">${s ? starsHtml(s) : ''}</span><small>${L.title}</small></button>`; }).join('')}</div></div>`; }).join('');
  $('#back').onclick = () => { sfx('click', 0.4); home(); };
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { const [ci, li] = b.dataset.l.split(',').map(Number); if (!lessonOpen(c, ci, li)) return toast('🔒 Finish the lesson before it first'); sfx('confirm', 0.5); openLesson(c, ci, li); });
  const nx = $('.node.next'); if (nx) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
}
function heroes() {
  mode('menu'); $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>Heroes</h2><p class="sub">Spend gems to unlock heroes. Your hero walks the boards and stars on the home screen.</p><div class="grid2">${SKINS.map(s => { const own = P.d.skins.includes(s.id); return `<button class="card ${P.d.skin === s.id ? 'on' : ''} ${own ? '' : 'lock'}" data-s="${s.id}">${img(s.id)}<b>${s.name}</b><small>${P.d.skin === s.id ? 'Chosen' : own ? 'Tap to choose' : '💎 ' + s.cost}</small></button>`; }).join('')}</div>`;
  $('#back').onclick = home;
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = SKINS.find(s => s.id === b.dataset.s); if (!P.d.skins.includes(s.id)) { if (!P.spend(s.cost)) return toast(`You need 💎 ${s.cost}. Earn gems by finishing lessons.`); P.d.skins.push(s.id); sfx('coins', 0.7); toast(`Unlocked ${s.name}!`); } P.d.skin = s.id; P.save(); menuBackdrop(); heroes(); });
}
function badges() { mode('menu'); $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>Badges ${P.d.badges.length}/${BADGES.length}</h2><div class="grid2">${BADGES.map(b => `<div class="card badge ${P.d.badges.includes(b.id) ? 'got' : ''}"><span class="medal">${P.d.badges.includes(b.id) ? '🏅' : '🔒'}</span><b>${b.name}</b><small>${b.desc}</small></div>`).join('')}</div><p class="sub" style="margin-top:14px">Best streak: ${P.d.best} days · Best combo: ×${P.d.bestCombo} · Lessons done: ${P.d.done}</p>`; $('#back').onclick = home; }
function settings() {
  mode('menu'); const d = P.d;
  $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>Settings</h2><div class="chap"><div class="mrow" style="justify-content:flex-start;flex-direction:column;align-items:stretch;gap:10px">
  <button class="btn" id="sSound">Sound: ${d.sound ? 'On' : 'Off'}</button>
  <button class="btn" id="sGoal">Daily goal: ${d.goal} XP</button>
  <button class="btn" id="sOpen">Open every lesson: ${d.openAll ? 'On' : 'Off'}</button>
  <button class="btn" id="sPlain">Code colours: ${d.plainCode ? 'Off (plain text)' : 'On'}</button>
  <button class="btn ghost" id="sReset" style="border-color:#7a3040;color:#ffb0b0">Reset all progress</button></div>
  <p class="sub" style="margin-top:12px;text-align:left">Models: Quaternius and Kenney (CC0). Sounds: CC0 packs. The language you learn here is real JavaScript, the language of the web.</p></div>`;
  $('#back').onclick = home; $('#sSound').onclick = () => { d.sound = !d.sound; setSound(d.sound); P.save(); settings(); };
  $('#sGoal').onclick = () => { const g = [150, 300, 500, 800]; d.goal = g[(g.indexOf(d.goal) + 1) % g.length]; P.save(); settings(); };
  $('#sOpen').onclick = () => { d.openAll = !d.openAll; P.save(); settings(); };
  $('#sPlain').onclick = () => { d.plainCode = !d.plainCode; P.save(); settings(); };
  $('#sReset').onclick = () => { const m = modal(`<h2>Reset everything?</h2><p>This clears your XP, gems, stars, heroes and saved code on this device.</p><div class="mrow"><button class="btn" id="no">Keep it</button><button class="btn" id="yes" style="background:#7a2030">Reset</button></div>`); m.querySelector('#no').onclick = closeModal; m.querySelector('#yes').onclick = () => { localStorage.removeItem('runecode.v1'); location.reload(); }; };
}

// ---------- lessons ----------
let cur = null; // { c, ci, li, L, kind, runs, hints, attempt, codeKey }
const SYMS = ['{', '}', '(', ')', ';', '"', '=', '+', '-', '<', '>', '!', '[', ']', '.', ',', '&&', '||', '===', '=>', '⇥'];
function openLesson(c, ci, li) {
  const L = c.chapters[ci].lessons[li]; closeModal(); clearLabels(); stopGame(); stopRun(false);
  cur = { c, ci, li, L, kind: L.kind, runs: 0, fails: 0, hints: P.d.hints[L.id] || 0, attempt: 0, codeKey: L.id };
  startLessonUI(L.title, L.goal, P.d.code[L.id] ?? L.starter, L.chips, L.concept);
  if (cur.kind === 'path') buildBoard(); else if (cur.kind === 'lab') buildForge(L.tests.length); else if (cur.kind === 'magic') buildMagic();
}
function startLessonUI(title, goal, code, chips, concept) {
  mode('lesson'); $('#vTitle').textContent = title; $('#goalBar .gt').innerHTML = `<b>Goal:</b> ${goal}`;
  editor.set(code || ''); renderChips(chips); $('#console').innerHTML = '<span class="dim">Press ▶ Run to cast your code.</span>';
  $('#vSpeed').textContent = (P.d.speed || 1) + '×'; $('#playBtn').classList.toggle('hidden', !cur.build); setRunning(false); $('#boardTag').classList.remove('on'); $('#coord').style.display = 'none';
  $('#hintBtn').classList.remove('pulse');
  if (concept && (!P.d.seenIntro[cur.codeKey] || !concept.text)) { if (concept.text) showConcept(concept); }
}
function renderChips(chips) {
  const list = (chips && chips.length ? chips : (cur.kind === 'magic' ? ['spawn("tree", 0, 0);', 'for (let i = 0; i < 5; i++) {\n  \n}', 'onFrame((dt, time) => {\n  \n});', 'random(-5, 5)', 'Math.cos()', 'Math.sin()', 'console.log();'] : ['console.log();', 'function name() {\n  \n}', 'return ', 'if () {\n  \n}', ' else {\n  \n}', 'for (let i = 0; i < 3; i++) {\n  \n}', 'let ', 'const '])).map(t => `<button class="chip" data-t="${esc(t)}">${esc(t.split('\n')[0].replace(/\s+$/, '') + (t.includes('\n') ? ' … }' : ''))}</button>`).join('');
  $('#chips').innerHTML = list + SYMS.map(s => `<button class="chip sym" data-t="${esc(s)}">${esc(s)}</button>`).join('');
  $('#chips').querySelectorAll('.chip').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { const t = b.dataset.t; sfx('click', 0.25); if (t === '⇥') editor.insertRaw('  '); else if (b.classList.contains('sym')) editor.insertRaw(t); else editor.insert(t); }; });
}
function showConcept(cn) {
  P.d.seenIntro[cur.codeKey] = 1; P.save();
  const m = modal(`<div class="kicker">${cur.L && cur.L.boss ? 'Trial' : 'New spell'}</div><h2>${cn.title}</h2><p>${cn.text}</p>${cn.example ? `<pre>${highlight(cn.example)}</pre>` : ''}<div class="mrow"><button class="btn gold" id="go">Let's go!</button></div>`);
  m.querySelector('#go').onclick = () => { sfx('confirm', 0.5); closeModal(); };
}
function logLine(text, cls = '') { const c = $('#console'); if (c.querySelector('.dim') && c.children.length === 1) c.innerHTML = ''; const d = document.createElement('div'); d.className = cls; d.innerHTML = text; c.appendChild(d); c.scrollTop = 1e6; }
function logClear() { $('#console').innerHTML = ''; }

function bindPanel() {
  $('#runBtn').onclick = () => { if (!cur) return; if (running) return stopRun(true); sfx('spell', 0.4); editor.ta.blur(); run(); };
  $('#hintBtn').onclick = () => cur && hint();
  $('#undoBtn').onclick = () => editor.undo();
  $('#resetBtn').onclick = () => { if (!cur) return; stopRun(false); const m = modal(`<h2>Start this code over?</h2><p>Your code goes back to how the lesson started.</p><div class="mrow"><button class="btn" id="no">Cancel</button><button class="btn gold" id="yes">Start over</button></div>`); m.querySelector('#no').onclick = closeModal; m.querySelector('#yes').onclick = () => { closeModal(); editor.set(cur.build ? stepStarter(cur.B, cur.si, true) : cur.L.starter || ''); P.d.code[cur.codeKey] = editor.value; P.save(); if (cur.kind === 'path') buildBoard(); if (cur.kind === 'magic') buildMagic(); }; };
  $('#infoBtn').onclick = () => cur && cur.L && cur.L.concept && showConcept(cur.L.concept);
  $('#playBtn').onclick = () => cur && cur.build && playBuild();
  $('#vBack').onclick = () => { sfx('click', 0.4); back(); };
  $('#vSpeed').onclick = () => { const s = [1, 2, 4]; P.d.speed = s[(s.indexOf(P.d.speed || 1) + 1) % s.length]; $('#vSpeed').textContent = P.d.speed + '×'; grid.speed = P.d.speed; P.save(); };
  $('#vCam').onclick = () => { if (cur && cur.kind === 'path' && grid.m) stage.frameOn(grid.cx, grid.cz, Math.max(grid.m.w, grid.m.h) * TILE, { yaw: 0.35, pitch: 0.95 }); else if (cur && cur.kind === 'magic') stage.frameOn(0, 0, 18, { yaw: 0.5, pitch: 0.85 }); };
  $('#vZin').onclick = () => stage.zoom(0.85); $('#vZout').onclick = () => stage.zoom(1.18);
  // taps on the 3D view: show coordinates in Scene Magic and send them to onTap
  let down = null; stage.canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  stage.canvas.addEventListener('pointerup', e => { if (!down || !cur || cur.kind !== 'magic') return; if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8 && performance.now() - down.t < 400) { const w = stage.toWorld(e.clientX, e.clientY); if (w) { const x = Math.round(w.x * 10) / 10, z = Math.round(w.z * 10) / 10; const c = $('#coord'); c.style.display = 'block'; c.textContent = `x: ${x}  z: ${z}`; if (cur.world && !cur.world.error) { cur.world.tap(x, z); if (cur.world.error) showError(cur.world.error); } } } down = null; });
}
function back() {
  stopRun(false);
  if (document.body.classList.contains('game')) { stopGame(); if (cur && cur.build) { mode('lesson'); openStep(cur.B, cur.si, true); } else buildList(); return; }
  if (cur && cur.duel) { duelStop(); return duelList(); }
  if (cur && cur.build) { stopGame(); return buildView(cur.B); }
  if (cur && cur.c) { const c = cur.c; stopGame(); return openCat(c); }
  home();
}
function hint() {
  const L = cur.L; const n = cur.hints; const hints = (L.hints || []).filter(Boolean); const cost = n === 0 ? 0 : n === 1 ? 5 : 10; const freeSol = cur.fails >= 3;
  const shown = hints.slice(0, n).map((h, i) => `<div class="hint"><b>Hint ${i + 1}:</b> ${esc(h)}</div>`).join('');
  const more = n < hints.length;
  const m = modal(`<h2>💡 Hints</h2>${shown || '<p>Stuck? A hint costs a little and makes this lesson a 2-star max.</p>'}<div class="mrow">${more ? `<button class="btn gold" id="next">Show hint ${n + 1}${cost ? ` · 💎 ${cost}` : ' (free)'}</button>` : ''}<button class="btn" id="sol">Show a solution${freeSol ? ' (free)' : ' · 💎 15'}</button><button class="btn ghost" id="close">Close</button></div>`);
  m.querySelector('#close').onclick = closeModal;
  if (more) m.querySelector('#next').onclick = () => { if (!cur) return closeModal(); if (cost && !P.spend(cost)) return toast(`You need 💎 ${cost}`); cur.hints++; P.d.hints[L.id] = cur.hints; P.save(); sfx('click', 0.5); hint(); };
  m.querySelector('#sol').onclick = () => { if (!cur) return closeModal(); if (!freeSol && !P.spend(15)) return toast('You need 💎 15'); cur.hints = Math.max(cur.hints, 3); P.d.hints[L.id] = cur.hints; P.save(); editor.set(cur.build ? stepSolution() : L.solution); P.d.code[cur.codeKey] = editor.value; closeModal(); toast('Here is one way to do it. Read it, then press Run!'); };
}
function showError(err, where) { logLine(`⚠️ ${esc(err.message)}${err.line ? ` <span class="dim">(line ${err.line})</span>` : ''}`, 'err'); if (err.line) editor.showError(err.line); sfx('impact', 0.4); }
function failedRun() { cur.fails++; cur.firstTry = false; if (cur.fails >= 2) $('#hintBtn').classList.add('pulse'); setRunning(false); }
function computeStars(extra = {}) {
  let s = 1; const L = cur.L;
  if (cur.kind === 'path') { if (!L.par || countLines(editor.value) <= L.par + 1) s++; }
  else if (cur.runs <= 3) s++;
  if (cur.hints === 0) s++;
  return Math.min(3, s);
}

// Hero Path
function buildBoard(rows) {
  const L = cur.L; const map = rows || (L.maps ? L.maps(cur.attempt)[0] : L.map);
  grid.build(map, { theme: cur.c.chapters[cur.ci].theme, rules: L.rules, skin: P.d.skin, keepCam: !!rows }); grid.speed = P.d.speed || 1; grid.bubble = bubbleOnHero;
  const tag = $('#boardTag'); if (L.maps) { tag.textContent = 'Random boards: your code is tested on 3'; tag.classList.add('on'); }
}
let runSeq = 0, running = false;
function setRunning(on) { running = on; const b = $('#runBtn'); b.disabled = false; b.innerHTML = on ? '■ Stop' : '▶ Run'; b.classList.toggle('gold', !on); b.classList.toggle('stop', on); }
// stop whatever is running: the hero's replay, the crystal checks, or a Scene Magic animation
function stopRun(manual) {
  runSeq++; const was = running; setRunning(false);
  if (grid) { grid.queue = []; grid.cur = null; grid.onDone = null; if (grid.hero) grid.hero.play('idle'); }
  if (cur && cur.world) cur.world.stopped = true;
  if (editor) editor.showLine(0);
  if (manual && was) { logLine('⏹ Stopped. Change your code and press Run when you are ready.', 'dim'); sfx('click', 0.5); }
}
function run() {
  stopRun(false); const token = runSeq; cur.token = token;
  cur.runs++; editor.clearMarks(); logClear(); clearLabels();
  if (cur.kind === 'path') return runPath(); if (cur.kind === 'lab' || cur.build) return runLab(); if (cur.kind === 'magic') return runMagic();
}
function runPath() {
  const L = cur.L; const lesson = L.maps ? { ...L, maps: () => L.maps(cur.attempt) } : L; const res = judgeGrid(lesson, editor.value); cur.attempt++;
  const s = res.show; if (s.result && s.result.kind === 'syntax') { showError({ message: s.result.msg, line: s.result.line }); return failedRun(); }
  setRunning(true); const token = runSeq; buildBoard(s.rows); grid.speed = P.d.speed || 1;
  if (L.maps) { const i = res.sims.indexOf(s); $('#boardTag').textContent = res.ok ? `Board 1 of ${res.total}: your code passed all ${res.total}` : `Board ${i + 1} of ${res.total}`; }
  grid.play(s.log, line => editor.showLine(line), () => {
    if (token !== runSeq) return; editor.showLine(0); setRunning(false);
    if (res.ok) { win(); return; }
    const r = s.result || { msg: 'Something went wrong.' };
    if (res.soft) { logLine(`🌟 ${esc(res.soft)}`, 'ok'); sfx('bell', 0.4); failedRun(); return; }
    logLine(`❌ ${esc(r.msg)}`, 'bad'); if (r.line) editor.showError(r.line); if (L.maps && res.passed) logLine(`<span class="dim">Passed ${res.passed} of ${res.total} boards.</span>`);
    sfx('lose', 0.35); failedRun();
  });
}

// Rune Forge: Code Lab and build steps
let forge = null;
function buildForge(n) {
  stage.newScene('dungeon'); stage.input = null; stage.cam.mode = 'orbit'; stage.ground.position.y = -0.01; stage.cam.minD = 4; stage.cam.maxD = 24;
  for (let x = -4; x <= 4; x++) for (let z = -3; z <= 2; z++) stage.add('floor', x, z, { static: true, rot: ((x + z) & 1) * Math.PI / 2 });
  for (let x = -4; x <= 4; x += 2) stage.add('column', x, -3.6, { static: true, scale: 0.8 }); stage.add('torch', -4.5, -1, { static: true }); stage.add('torch', 4.5, -1, { static: true });
  const hero = stage.add(P.d.skin, 0, 1.6); hero.root.rotation.y = Math.PI;
  const chest = stage.add('chest', 0, -2.4, { scale: 1.6 }); let lid = null; chest.root.traverse(o => { if (/Top/i.test(o.name)) lid = o; });
  const crystals = []; const w = Math.min(7, n * 1.3); for (let i = 0; i < n; i++) { const x = n === 1 ? 0 : -w / 2 + i * (w / (n - 1)); stage.add('pedestal', x, -0.6, { static: true }); const c = stage.add('crystal', x, -0.6, { y: 0.62 }); c.glow(0x5a5a8a, 0.2); crystals.push(c); }
  stage.frameOn(0, -0.5, 9, { instant: true, yaw: 0, pitch: 0.75, dist: 9 });
  let t = 0; const f = dt => { t += dt; crystals.forEach((c, i) => { c.root.rotation.y += dt * (c.lit ? 3 : 0.5); c.root.position.y = 0.62 + (c.lit ? Math.sin(t * 3 + i) * 0.06 : 0); }); if (forge && forge.open && lid) lid.rotation.x = Math.max(lid.rotation.x - dt * 3, -1.9); };
  stage.updaters.add(f); forge = { hero, chest, lid, crystals, open: false };
}
function lightForge(results, done) {
  const { crystals, hero } = forge; let i = 0;
  crystals.forEach(c => { c.lit = false; c.root.traverse(o => { if (o.isMesh) { o.material.emissive.set(0x5a5a8a); o.material.emissiveIntensity = 0.2; } }); });
  const token = runSeq; const stepF = () => { if (!cur || !forge || forge.crystals !== crystals || token !== runSeq) return; if (i >= results.length) return done(); const r = results[i]; const c = crystals[i]; if (c) { c.lit = r.ok; c.root.traverse(o => { if (o.isMesh) { o.material.emissive.set(r.ok ? 0x4affa0 : 0xff3a3a); o.material.emissiveIntensity = r.ok ? 1.1 : 0.8; } }); } sfx(r.ok ? 'coin' : 'impact', 0.45, 1 + i * 0.06); if (!r.ok) hero.play('hit', { once: true, then: 'idle' }); i++; setTimeout(stepF, 280 / Math.max(1, (P.d.speed || 1) * 0.7)); };
  stepF();
}
function runLab() {
  const L = cur.build ? cur.step : cur.L; const res = judgeLab(L, editor.value);
  if (res.error) { showError(res.error); for (const o of res.out || []) logLine(esc(typeof o === 'string' ? o : JSON.stringify(o))); return failedRun(); }
  for (const o of res.out) logLine(esc(typeof o === 'string' ? o : JSON.stringify(o)), 'say');
  setRunning(true);
  lightForge(res.results, () => {
    setRunning(false);
    for (const r of res.results) logLine(`${r.ok ? '✅' : '❌'} ${esc(r.label)}${r.ok ? '' : ` <span class="dim">→ got ${esc(String(r.got))}</span>`}`, r.ok ? 'ok' : 'bad');
    if (res.ok) { forge.open = true; forge.hero.play('cheer'); sfx('holy', 0.6); setTimeout(() => win(), 700); return; }
    if (res.soft) { logLine(`🌟 ${esc(res.soft)}`, 'ok'); }
    sfx('lose', 0.3); failedRun();
  });
}

// Scene Magic
function buildMagic() {
  stage.newScene('meadow'); stage.input = null; stage.cam.mode = 'orbit'; stage.ground.position.y = -0.01; stage.cam.minD = 5; stage.cam.maxD = 45;
  stage.decorate(0, 0, 16, 40, 60, ['tree', 'tree2', 'pine', 'bush', 'boulder', 'tree4'], 5);
  stage.add('pedestal', 0, 0, { static: true, scale: 0.4 });
  stage.frameOn(0, 0, 18, { instant: true, yaw: 0.5, pitch: 0.85 }); cur.world = null; cur.models = new Map();
  if (cur.magicTick) stage.updaters.delete(cur.magicTick);
  cur.magicTick = dt => { const W = cur && cur.world; if (!W) return; if (!W.error && !W.stopped) { W.step(dt); if (W.error) { showError(W.error); setRunning(false); } } syncWorld(W); };
  stage.updaters.add(cur.magicTick);
}
function syncWorld(W) {
  if (W.skyName && W._sky !== W.skyName) { W._sky = W.skyName; if (!stage.setSky(W.skyName)) logLine(`⚠️ sky("${esc(W.skyName)}") isn't a sky I know. Try meadow, sunset, night, snow or desert.`, 'err'); }
  for (const t of W.things) {
    let m = cur.models.get(t); if (t.gone) { if (m) { stage.remove(m); cur.models.delete(t); } continue; }
    if (!m) { m = stage.add(kindOf(t.kind), t.x, t.z); if (t.kind === 'crystal' || t.kind === 'gem') m.glow(0x5ad8ff, 0.6); cur.models.set(t, m); m.lastAnim = null; }
    m.root.position.set(+t.x || 0, +t.y || 0, +t.z || 0); m.root.rotation.y = (+t.turn || 0) * Math.PI / 180; const s = Math.max(0.05, Math.min(20, +t.size || 1)); m.root.scale.setScalar(s);
    if (m.lastAnim !== t.anim) { m.lastAnim = t.anim; m.play(t.anim); }
    if (t.speech && t.speechT > 2.4 && t._said !== t.speechT) { t._said = t.speechT; bubbleAt(m.root, t.speech, m.h * 1.1 + 0.2); }
  }
}
function runMagic() {
  const L = cur.L; const res = judgeMagic(L, editor.value);
  // the live world for watching (judged separately so random worlds still check fairly)
  for (const m of cur.models.values()) stage.remove(m); cur.models.clear(); stage.setSky('meadow');
  const W = new World().run(editor.value); cur.world = W;
  if (W.error || res.error) { showError(W.error || res.error); return failedRun(); }
  for (const o of W.out) logLine(esc(o), 'say');
  setRunning(true); const token = runSeq;
  setTimeout(() => {
    if (!cur || cur.world !== W || token !== runSeq) return; if (!W.frameFns.length) setRunning(false); // animations keep running until Stop or the next Run
    for (const o of W.out.slice(0)) void o;
    for (const r of res.results) logLine(`${r.ok ? '✅' : '❌'} ${esc(r.label)}`, r.ok ? 'ok' : 'bad');
    if (res.ok) { sfx('holy', 0.5); win(); return; }
    if (res.soft) logLine(`🌟 ${esc(res.soft)}`, 'ok'); sfx('lose', 0.3); failedRun(); if (W.frameFns.length && !W.error && !W.stopped) setRunning(true);
  }, Math.min(3500, (L.simSecs ? Math.min(L.simSecs, 3) * 1000 : 900)));
}

// rewards
function win() {
  const stars = computeStars(); const firstTry = cur.fails === 0; const id = cur.build ? cur.step.id : cur.L.id;
  const r = P.finish(id, stars, { firstTry, kind: cur.L && cur.L.boss ? 'boss' : 'lesson' });
  let chapterMsg = '';
  if (cur.c) { const ch = cur.c.chapters[cur.ci]; if (chapterDone(ch) && P.chapterDone(ch.id)) { chapterMsg = `<div class="lvup">🏆 Chapter complete: ${esc(ch.title)}!</div>`; P.checkBadges(); P.save(); } }
  if (cur.build && cur.si === cur.B.steps.length - 1 && !P.d.builds.includes(cur.B.id)) { P.d.builds.push(cur.B.id); P.checkBadges(); P.save(); chapterMsg = `<div class="lvup">🎮 You built ${esc(cur.B.title)}!</div>`; }
  sfx(r.levelUps ? 'level' : 'cheer', 0.6);
  const hasNext = !!nextLesson();
  const m = modal(`<div class="kicker">${cur.L && cur.L.boss ? 'Trial cleared' : 'Spell cast!'}</div><h2>${esc(cur.build ? cur.step.title : cur.L.title)}</h2>
    <div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}" style="animation-delay:${0.15 + i * 0.2}s">★</i>`).join('')}</div>
    <p style="text-align:center;font-size:13px;color:var(--dim);margin:0">★ solved · ★ ${cur.kind === 'path' && cur.L.par ? `${cur.L.par} lines or fewer` : '3 runs or fewer'} · ★ no hints</p>
    <div class="gains"><span>+${r.xp} XP</span>${r.gems ? `<span>+${r.gems} 💎</span>` : ''}${r.combo > 1 ? `<span class="combo">Combo ×${r.combo}</span>` : ''}${r.streakUp ? `<span>🔥 ${r.streak} day streak</span>` : ''}</div>
    ${r.levelUps ? `<div class="lvup">⬆️ Level ${P.d.lvl}! You are now a ${P.title}. +25 💎</div>` : ''}${chapterMsg}
    ${r.badges.map(b => `<div class="lvup" style="color:var(--gold)">🏅 New badge: ${esc(b.name)}</div>`).join('')}
    <div class="mrow"><button class="btn" id="again">Replay</button>${cur.build ? `<button class="btn mint" id="play">🎮 Play game</button>` : ''}${hasNext ? '<button class="btn gold" id="next">Next ›</button>' : '<button class="btn gold" id="map">Map</button>'}</div>`);
  m.querySelector('#again').onclick = () => { closeModal(); cur.runs = 0; cur.fails = 0; };
  const nb = m.querySelector('#next'); if (nb) nb.onclick = () => { closeModal(); const n = nextLesson(); n(); };
  const mb = m.querySelector('#map'); if (mb) mb.onclick = () => { closeModal(); back(); };
  const pb = m.querySelector('#play'); if (pb) pb.onclick = () => { closeModal(); playBuild(); };
}
function nextLesson() {
  if (cur.build) { const B = cur.B, i = cur.si + 1; if (i < B.steps.length) return () => openStep(B, i); return null; }
  const { c, ci, li } = cur; const ch = c.chapters[ci];
  if (li + 1 < ch.lessons.length) return () => openLesson(c, ci, li + 1);
  if (ci + 1 < c.chapters.length && chapterOpen(c, ci + 1)) return () => openLesson(c, ci + 1, 0);
  return null;
}

// ---------- duels ----------
function duelList() {
  mode('menu'); stopGame(); menuBackdrop(); const c = CATS[3];
  const open = d => OPEN_ALL() || !d.after || P.d.chapters.includes(d.after) || P.d.duels[d.after] || (d.after === 'p2' && P.d.chapters.includes('p2'));
  $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>${img(c.icon).replace('<img', '<img style="width:44px;height:44px"')}Rune Duels</h2><p class="sub">Answer right to strike. Wrong answers or running out of time let the monster hit back. You have 3 hearts.</p><div class="grid2">${DUELS.map(d => { const o = open(d); const w = P.d.duels[d.id]; return `<button class="card ${o ? '' : 'lock'}" data-d="${d.id}">${img(d.foe)}<b>${d.title}</b><small>${d.topic}</small><span class="stars">${w ? starsHtml(w) : ''}</span><small>${o ? (w ? 'Won · fight again' : 'Fight!') : '🔒 ' + lockName(d.after)}</small></button>`; }).join('')}</div>`;
  $('#back').onclick = home; document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const d = DUELS.find(x => x.id === b.dataset.d); if (!open(d)) return toast('🔒 Learn that topic first: ' + lockName(d.after)); sfx('confirm', 0.5); startDuel(d); });
}
function lockName(id) { for (const c of [PATH, LAB]) for (const ch of c) if (ch.id === id) return 'finish ' + ch.title; const d = DUELS.find(x => x.id === id); return d ? 'beat ' + d.title : ''; }
let duel = null;
function startDuel(D) {
  closeModal(); clearLabels(); cur = { duel: true, D }; mode('duel'); $('#vTitle').textContent = D.title;
  stage.newScene('dungeon'); stage.input = null; stage.cam.mode = 'orbit'; stage.ground.position.y = -0.01;
  for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) stage.add('floor', x, z, { static: true, rot: ((x + z) & 1) * Math.PI / 2 });
  for (const [x, z] of [[-3.6, -3.6], [3.6, -3.6], [-3.6, 3.6], [3.6, 3.6]]) { stage.add('column', x, z, { static: true }); stage.add('torch', x * 0.9, z * 0.9, { static: true }); }
  stage.decorate(0, 0, 7, 22, 26, ['boulder', 'spire', 'ore'], 9);
  const hero = stage.add(P.d.skin, 0, 1.8); hero.root.rotation.y = Math.PI; const foe = stage.add(D.foe, 0, -1.6, { scale: D.boss ? 1.5 : 1.6 }); if (D.foe === 'dragon' || D.foe === 'bee') foe.root.position.y = 0.5;
  stage.frameOn(0, 0, 6, { instant: true, yaw: 0.9, pitch: 0.4, dist: 8, y: 0.8 });
  const pool = D.qs.slice().sort(() => Math.random() - 0.5); const hp = D.hp || 6;
  duel = { D, hero, foe, pool, i: 0, hp, max: hp, hearts: 3, combo: 0, t: 0, limit: 25, locked: false, wrongs: 0 };
  if (cur.duelTick) stage.updaters.delete(cur.duelTick); cur.duelTick = dt => duelTick(dt); stage.updaters.add(cur.duelTick);
  nextQ();
}
function duelStop() { if (cur && cur.duelTick) stage.updaters.delete(cur.duelTick); duel = null; }
function duelTick(dt) { if (!duel || duel.locked || $('#modal').classList.contains('on')) return; duel.t += dt; const b = $('#duelPanel .timer b'); if (b) b.style.width = Math.max(0, 100 - duel.t / duel.limit * 100) + '%'; if (duel.t >= duel.limit) answer(-1); }
function nextQ() {
  const d = duel; if (!d) return; if (d.i >= d.pool.length) { d.pool = d.pool.concat(d.D.qs.slice().sort(() => Math.random() - 0.5)); }
  const q = d.pool[d.i]; d.cur = q; d.t = 0; d.locked = false;
  const order = q.opts.map((o, i) => i).sort(() => Math.random() - 0.5); d.order = order;
  $('#duelPanel').innerHTML = `<div class="dtop"><span class="hearts">${'♥'.repeat(d.hearts)}<span style="color:#3a2f63">${'♥'.repeat(3 - d.hearts)}</span></span><div class="foeHp"><b style="width:${d.hp / d.max * 100}%"></b></div><span>${d.combo > 1 ? `<span class="combo">×${d.combo}</span>` : ''}</span></div><div class="timer"><b style="width:100%"></b></div>
  <div class="qcard"><div class="q">${esc(q.q)}</div>${q.code ? `<pre>${highlight(q.code)}</pre>` : ''}</div><div class="opts">${order.map(i => `<button class="opt" data-i="${i}">${esc(q.opts[i])}</button>`).join('')}</div><div id="why" style="min-height:20px;font-size:13.5px;color:var(--dim)"></div>`;
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
}
function answer(i) {
  const d = duel; if (!d || d.locked) return; d.locked = true; const q = d.cur; const ok = i === q.a;
  document.querySelectorAll('.opt').forEach(b => { const k = +b.dataset.i; if (k === q.a) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); b.disabled = true; });
  $('#why').innerHTML = (ok ? '✅ ' : i < 0 ? '⌛ Too slow! ' : '❌ ') + esc(q.why);
  if (ok) { d.combo++; d.hp -= d.combo >= 3 ? 2 : 1; d.hero.play('attack', { once: true, then: 'idle' }); sfx('swing', 0.6); setTimeout(() => { if (!duel) return; d.foe.play('hit', { once: true, then: 'idle' }); sfx('hit', 0.7); }, 350); if (d.combo >= 3) toast(`Combo ×${d.combo}: double damage!`, 1200); }
  else { d.combo = 0; d.hearts--; d.wrongs++; d.foe.play('attack', { once: true, then: 'idle' }); sfx('swing', 0.5); setTimeout(() => { if (!duel) return; d.hero.play('hit', { once: true, then: 'idle' }); sfx('hurt', 0.7); }, 350); }
  d.i++;
  setTimeout(() => { if (!duel || duel !== d) return; if (d.hp <= 0) return duelEnd(true); if (d.hearts <= 0) return duelEnd(false); nextQ(); }, ok ? 1300 : 2600);
}
function duelEnd(won) {
  const d = duel; d.locked = true;
  if (won) { d.foe.play('die', { once: true }); d.hero.play('cheer'); sfx('bigkill', 0.6); const stars = d.hearts; const prev = P.d.duels[d.D.id] || 0; P.d.duels[d.D.id] = Math.max(prev, stars); const r = P.finish(d.D.id, stars, { firstTry: d.wrongs === 0, kind: d.D.boss ? 'boss' : 'lesson' });
    const m = modal(`<div class="kicker">Victory</div><h2>${esc(d.D.title)} defeated!</h2><div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}" style="animation-delay:${0.15 + i * 0.2}s">★</i>`).join('')}</div><p style="text-align:center;font-size:13px;color:var(--dim);margin:0">One star for each heart left</p><div class="gains"><span>+${r.xp} XP</span>${r.gems ? `<span>+${r.gems} 💎</span>` : ''}${r.streakUp ? `<span>🔥 ${r.streak}</span>` : ''}</div>${r.levelUps ? `<div class="lvup">⬆️ Level ${P.d.lvl}!</div>` : ''}${r.badges.map(b => `<div class="lvup" style="color:var(--gold)">🏅 ${esc(b.name)}</div>`).join('')}<div class="mrow"><button class="btn" id="again">Fight again</button><button class="btn gold" id="list">Duels</button></div>`);
    m.querySelector('#again').onclick = () => { closeModal(); startDuel(d.D); }; m.querySelector('#list').onclick = () => { closeModal(); duelStop(); duelList(); };
  } else { d.hero.play('die', { once: true }); sfx('lose', 0.6); const m = modal(`<h2>Defeated…</h2><p>The ${esc(d.D.title)} wins this time. Each wrong answer showed why; read them, then try again. Leaving a duel never costs you anything.</p><div class="mrow"><button class="btn gold" id="again">Try again</button><button class="btn" id="list">Duels</button></div>`); m.querySelector('#again').onclick = () => { closeModal(); startDuel(d.D); }; m.querySelector('#list').onclick = () => { closeModal(); duelStop(); duelList(); }; }
}

// ---------- builds ----------
function buildList() {
  mode('menu'); stopGame(); menuBackdrop(); const c = CATS[4];
  $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>${img(c.icon).replace('<img', '<img style="width:44px;height:44px"')}Build a Classic</h2><p class="sub">Each game is built one function at a time. Play it after every step and watch it come alive. These are original games in famous genres.</p><div class="grid2">${BUILDS.map(B => { const d = B.steps.filter(s => lessonDone(s.id)).length; return `<button class="card" data-b="${B.id}">${img(B.icon)}<b>${B.title}</b><small>${B.genre} · ${d}/${B.steps.length} steps</small><small>${P.d.builds.includes(B.id) ? '✅ Built!' : ''}</small></button>`; }).join('')}</div>`;
  $('#back').onclick = home; document.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { sfx('confirm', 0.5); buildView(BUILDS.find(x => x.id === b.dataset.b)); });
}
function buildView(B) {
  mode('menu'); stopGame(); cur = null; let sec = '';
  const open = i => OPEN_ALL() || i === 0 || lessonDone(B.steps[i - 1].id);
  $('#screen').innerHTML = header() + `<h2 class="hd"><button class="btn" id="back">‹</button>${img(B.icon).replace('<img', '<img style="width:44px;height:44px"')}${B.title}</h2><p class="sub">${esc(B.blurb)}</p><div class="menuRow" style="margin:0 auto 12px"><button class="btn mint" id="playNow">🎮 Play what you've built</button></div>` +
    `<div class="chap"><div class="nodes">${B.steps.map((s, i) => { const o = open(i); const st = P.d.stars[s.id] || 0; const head = s.section && s.section !== sec ? (sec = s.section, `<div style="flex-basis:100%;font-weight:900;color:var(--gold);margin-top:6px">${esc(s.section)}</div>`) : ''; return head + `<button class="node ${st ? 'done' : ''} ${o && !st ? 'next' : ''} ${o ? '' : 'lock'}" data-i="${i}"><span class="c">${st ? '✓' : o ? i + 1 : '🔒'}</span><span class="stars">${st ? starsHtml(st) : ''}</span><small>${esc(s.title)}</small></button>`; }).join('')}</div></div>`;
  $('#back').onclick = buildList;
  $('#playNow').onclick = () => { cur = { build: true, B, si: Math.max(0, B.steps.findIndex(s => !lessonDone(s.id))) }; if (cur.si < 0) cur.si = B.steps.length - 1; cur.fromMenu = true; playBuild(); };
  document.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!open(i)) return toast('🔒 Finish the step before it first'); sfx('confirm', 0.5); openStep(B, i); });
}
function stepStarter(B, i, fresh) {
  const key = 'build:' + B.id; const st = B.steps[i]; let code = P.d.code[key];
  const prevSol = () => B.steps.slice(0, i).map(k => k.solution).join('\n\n') + (i ? '\n\n' : '');
  if (code == null) code = prevSol();
  const re = new RegExp('function\\s+' + st.fn + '\\s*\\([^]*?\\n\\}\\n?');
  if (fresh) { code = re.test(code) ? code.replace(re, st.code) : prevSol() + st.code; return code; }
  if (st.fn && !new RegExp('function\\s+' + st.fn + '\\s*\\(').test(code)) code += (code && !code.endsWith('\n\n') ? (code.endsWith('\n') ? '\n' : '\n\n') : '') + st.code;
  return code;
}
function stepSolution() { const B = cur.B, i = cur.si; const s = B.steps[i]; const v = editor.value; const re = new RegExp('function\\s+' + s.fn + '\\s*\\([^]*?\\n\\}\\n?'); return re.test(v) ? v.replace(re, s.solution + '\n') : v + '\n' + s.solution + '\n'; }
function openStep(B, i, keep) {
  closeModal(); clearLabels(); stopGame(); stopRun(false); const s = B.steps[i];
  cur = { build: true, B, si: i, step: s, L: { title: s.title, concept: s.concept, hints: s.hints, solution: s.solution, starter: s.code }, kind: 'lab', runs: 0, fails: 0, hints: P.d.hints[s.id] || 0, codeKey: 'build:' + B.id };
  const code = stepStarter(B, i); P.d.code[cur.codeKey] = code; P.save();
  startLessonUI(`${B.title}: ${s.title}`, s.goal, code, [`function ${s.fn}() {\n  \n}`, 'return ', 'if () {\n  \n}', 'Math.floor()', 'Math.max()', 'Math.min()', 'Math.abs()', 'Math.hypot()', 'const '], s.concept);
  buildForge(s.tests.length);
  // put the cursor on this step's function
  setTimeout(() => { const at = editor.value.lastIndexOf('function ' + s.fn); if (at >= 0) { const line = editor.value.slice(0, at).split('\n').length; editor.scrollTo(line + 3); } }, 60);
}
let game = null;
function playBuild() {
  const B = cur.B; const code = P.d.code['build:' + B.id] ?? stepStarter(B, cur.si);
  const names = B.steps.map(s => s.fn);
  const ret = `\n;return {${names.map(n => `${JSON.stringify(n)}: (typeof ${n} === "undefined" ? undefined : ${n})`).join(',')}};`;
  const c = compile(code + ret, ['console', 'print']); const quiet = { log() {}, info() {}, warn() {}, error() {} };
  // broken code opens the step so it can be fixed right there
  if (c.error) { openStep(B, cur.si); showError(c.error); return; }
  let fns; try { fns = c.run([quiet, () => {}]) || {}; } catch (e) { openStep(B, cur.si); showError(e); return; }
  // only functions whose step is passed (or the current one) are used, so half-written code doesn't break the game
  for (const s of B.steps) if (!lessonDone(s.id) && s !== cur.step) fns[s.fn] = undefined;
  closeModal(); clearLabels(); mode('game'); $('#vTitle').textContent = B.title; $('#gameHud').innerHTML = '';
  const save = (P.d.gameSave = P.d.gameSave || {})[B.id] = (P.d.gameSave[B.id] || {});
  const E = ENGINES[B.engine]; game = new E({ stage, hud: $('#gameHud'), fns, G: c.G, save, persist: () => P.save(), onError: err => { toast('Your code hit a problem. Opening the code…', 2600); setTimeout(() => { stopGame(); const fnStep = B.steps.findIndex(s => err.message.includes(s.fn + '()')); openStep(B, fnStep >= 0 ? fnStep : cur.si); showError(err); }, 900); } });
  game.start(); sfx('confirm', 0.5);
}
function stopGame() { if (game) { game.stop(); game = null; } $('#gameHud').innerHTML = ''; if (stage) stage.input = null; }

boot();
