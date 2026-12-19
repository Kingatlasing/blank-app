// Arena HUD: status bars, the guard dial (shows where your blade and shield are and where your foe is winding up),
// target panel, kill feed, floating hit text, cutscene letterbox and captions, standings tables, pause and
// final results. On touch screens it also draws the arena controls: a move stick on the left and a
// "blade pad" on the right (drag = move the weapon, swipe = cut from that side, tap = thrust).
import * as THREE from 'three';
import { CLASSES, SPECIALS } from './classes.js';
import { touchLikely } from '../touch.js';
import { keyName } from '../controls.js';

const _v = new THREE.Vector3();
const ord = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');

export class ArenaHUD {
  constructor(arena) {
    this.A = arena;
    this.touchMode = touchLikely();
    this.touch = { move: new THREE.Vector2(), aim: null, look: new THREE.Vector2(), block: false, sprint: false };
    const el = this.el = document.createElement('div');
    el.id = 'arena-hud'; if (this.touchMode) el.classList.add('touch');
    el.innerHTML = `
      <div class="ah-top"><div class="ah-event"></div><div class="ah-time"></div><div class="ah-alive"></div></div>
      <div class="ah-target hidden"><div class="ah-tname"></div><div class="bar"><i></i></div><div class="ah-warn"></div></div>
      <div class="ah-feed"></div>
      <div class="ah-status">
        <div class="ah-me"><b class="ah-cls"></b> <span class="ah-rank"></span></div>
        <div class="bar hp"><i></i><span></span></div>
        <div class="bar st"><i></i></div>
        <div class="ah-row"><span class="ah-bleed"></span><span class="ah-favor">Crowd <div class="fav"><i></i></div></span></div>
      </div>
      <canvas class="ah-dial" width="180" height="180"></canvas>
      <div class="ah-hint"></div>
      <div class="ah-toast"></div>
      <div class="ah-banner hidden"><h1></h1><p></p></div>
      <div class="ah-thumb hidden"></div>
      <div class="ah-hurt"></div>
      <div class="ah-lb top"></div><div class="ah-lb bot"></div>
      <div class="ah-caption hidden"><h2></h2><p></p></div>
      <button class="ah-skip hidden">Skip ▸</button>
      <div class="ah-floaters"></div>
      <div class="ah-panel ah-standings hidden"></div>
      <div class="ah-panel ah-bracket hidden"></div>
      <div class="ah-panel ah-pause hidden">
        <h2>Paused</h2>
        <button data-a="resume">Resume</button>
        <button data-a="view">Camera: <span class="vlabel"></span></button>
        <div class="ah-keys"></div>
        <button data-a="quit">Leave the Colosseum</button>
      </div>
      <div class="ah-panel ah-final hidden"></div>
      <div class="ah-touch hidden">
        <div class="t-stick"><div class="t-knob"></div></div>
        <div class="t-pad"><div class="t-cur"></div><div class="t-shield"></div><span>drag to aim · flick fast to slash · tap to thrust</span></div>
        <div class="t-btn" data-t="block">BLOCK</div>
        <div class="t-btn" data-t="cut">CUT</div>
        <div class="t-btn" data-t="thrust">THRUST</div>
        <div class="t-btn" data-t="dodge">DODGE</div>
        <div class="t-btn" data-t="bash">BASH</div>
        <div class="t-btn" data-t="special">SPECIAL</div>
        <div class="t-btn small" data-t="lock">LOCK</div>
        <div class="t-btn small" data-t="bind">BIND</div>
        <div class="t-btn small" data-t="taunt">TAUNT</div>
        <div class="t-btn small" data-t="view">VIEW</div>
        <div class="t-btn small" data-t="pause">❚❚</div>
      </div>`;
    document.body.appendChild(el);
    const $ = (s) => el.querySelector(s);
    this.$ = $;
    this.dial = $('.ah-dial').getContext('2d');
    $('.ah-skip').addEventListener('click', () => { this.touch.skipTap = true; });
    $('.ah-pause').addEventListener('click', (e) => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'resume') this.A.pause(false);
      if (a === 'view') { this.A.firstPerson = !this.A.firstPerson; this.renderPause(); }
      if (a === 'quit') this.A.opts.onExit?.();
    });
    this.floaters = [];
    if (this.touchMode) this.initTouch();
    this.lastFeed = 0;
  }

  // ---------- per frame ----------
  update(dt) {
    const A = this.A, f = A.player, $ = this.$;
    const fighting = A.state === 'fight' || A.state === 'missio';
    this.el.classList.toggle('fighting', fighting);
    $('.ah-touch').classList.toggle('hidden', !this.touchMode || A.state !== 'fight');
    if (A.ev) {
      $('.ah-event').textContent = `${A.ev.name} · ${A.ev.sub}`;
      const left = Math.max(0, (A.ev.kind === 'munera' && A.duelStart != null ? A.duelStart + A.ev.dur : A.ev.dur) - A.ev.t);
      $('.ah-time').textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
      const live = A.fighters.filter((x) => A.inEvent(x)).length, beasts = A.beasts.filter((b) => b.alive).length;
      $('.ah-alive').textContent = `${live} gladiators${beasts ? ` · ${beasts} beasts` : ''}${A.ev.kind === 'proelium' || A.ev.kind === 'naumachia' ? ` · Red ${A.fighters.filter((x) => A.inEvent(x) && x.team === 'red').length} v Blue ${A.fighters.filter((x) => A.inEvent(x) && x.team === 'blue').length}` : ''}`;
    }
    // status
    $('.ah-cls').textContent = `${CLASSES[f.clsId].name}${f.team ? ` · ${f.team.toUpperCase()} side` : ''}`;
    $('.ah-rank').textContent = f.rank ? `${ord(f.rank)} of ${A.fighters.length} · ${Math.round(f.score)} pts` : '';
    $('.hp i').style.width = `${Math.max(0, f.hp / f.maxHp) * 100}%`;
    $('.hp span').textContent = Math.max(0, Math.ceil(f.hp));
    $('.st i').style.width = `${Math.max(0, f.st / f.maxSt) * 100}%`;
    $('.st').classList.toggle('low', f.st < 15);
    const bl = f.bleeding;
    $('.ah-bleed').innerHTML = bl > 0 ? `🩸 Bleeding ×${f.wounds.length}${f.wounds.some((w) => w.worse) ? ' (worse!)' : ''} — <b>${this.key('bind')}</b> to bind` : '';
    $('.fav i').style.width = `${f.favor}%`;
    $('.fav').classList.toggle('hot', f.favor >= 60); $('.fav').classList.toggle('cold', f.favor < 40);
    // target
    const T = f.lock;
    $('.ah-target').classList.toggle('hidden', !T || !fighting);
    if (T) {
      $('.ah-tname').textContent = T.isBeast ? T.def.name : `${T.name} · ${CLASSES[T.clsId].name}`;
      $('.ah-target .bar i').style.width = `${Math.max(0, T.hp / T.maxHp) * 100}%`;
      const ta = T.act;
      const warn = T.isBeast ? (T.state === 'windup' || T.state === 'charge' ? (T.state === 'charge' ? 'CHARGING!' : 'ATTACKING!') : '')
        : ta && (ta.type === 'cut' || ta.type === 'thrust') && ta.phase !== 'recover' ? (ta.type === 'thrust' ? 'THRUST!' : `CUT from ${sideName(-ta.from.x, ta.from.y)}!`) : T.blocking ? 'guarding' : T.act?.type === 'stagger' ? 'OPEN!' : '';
      $('.ah-warn').textContent = warn;
      $('.ah-warn').className = 'ah-warn' + (/!$/.test(warn) && warn !== 'OPEN!' ? ' danger' : warn === 'OPEN!' ? ' open' : '');
    }
    this.drawDial(f);
    this.updateFloaters(dt);
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) $('.ah-toast').classList.remove('show'); }
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) $('.ah-banner').classList.add('hidden'); }
    if (this.thumbT > 0) { this.thumbT -= dt; if (this.thumbT <= 0) $('.ah-thumb').classList.add('hidden'); }
    this.hurtT = Math.max(0, (this.hurtT || 0) - dt); $('.ah-hurt').style.opacity = Math.min(0.7, this.hurtT * 1.5) + (f.hp < f.maxHp * 0.25 && f.alive ? 0.25 + Math.sin(A.time * 5) * 0.1 : 0);
    // standings while held
    const showTab = A.state === 'fight' && A.bound('standings');
    if (showTab && !this.tabOpen) { this.tabOpen = true; this.renderStandings(null, true); }
    if (!showTab && this.tabOpen) { this.tabOpen = false; $('.ah-standings').classList.add('hidden'); }
    if (A.state === 'fight' && !this.hintShown) { this.hintShown = true; $('.ah-hint').innerHTML = this.touchMode ? '' : this.controlsHint(true); }
    $('.ah-hint').classList.toggle('hidden', A.state !== 'fight' || this.touchMode);
    if (this.touchMode && A.state === 'fight') this.updateTouchVis();
  }
  key(a) { return keyName(this.A.binds[a]?.[0]); }
  controlsHint(short) {
    if (this.touchMode) return 'Left stick moves. Drag the blade pad to aim your weapon. Flick fast across it to slash that way, or drag your blade into theirs to parry. Tap to thrust. Hold BLOCK to move your shield instead.';
    const k = (a) => `<b>${this.key(a)}</b>`;
    if (short) return `Mouse aims blade · ${k('cut')} cut · ${k('thrust')} thrust · hold ${k('block')} block/shield · ${k('dodge')} dodge · ${k('bash')} bash · ${k('special')} special · ${k('lock')} target · ${k('bind')} bind wound · ${k('taunt')} taunt · ${k('view')} camera · hold ${k('standings')} standings`;
    return `Move the mouse to steer your weapon. Left click cuts from the side your blade is on; right click thrusts at the height you hold it. Hold Shift to move your shield (or parry) with the mouse. Space dodges, F bashes, E is your ${CLASSES[this.A.player.clsId].name}'s special.`.replace(/<[^>]+>/g, '');
  }

  // Guard dial: your blade (white), your shield (brown box), and the side your foe is coming from (red).
  drawDial(f) {
    const c = this.dial, W = 180, R = 70, cx = 90, cy = 90;
    c.clearRect(0, 0, W, W);
    if (this.touchMode) return;
    c.globalAlpha = 0.9;
    c.fillStyle = 'rgba(20,12,6,.45)'; c.beginPath(); c.arc(cx, cy, R + 12, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,240,210,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,240,210,.18)'; c.beginPath(); c.moveTo(cx - R, cy); c.lineTo(cx + R, cy); c.moveTo(cx, cy - R); c.lineTo(cx, cy + R); c.stroke();
    const T = f.lock;
    if (T && !T.isBeast) {
      const ta = T.act;
      // their guard, mirrored into your view (their right is your left)
      c.fillStyle = 'rgba(255,120,90,.55)'; c.beginPath(); c.arc(cx - T.g.x * R, cy - T.g.y * R, 6, 0, 7); c.fill();
      if (ta && (ta.type === 'cut' || ta.type === 'thrust') && ta.phase !== 'recover') {
        const a = ta.type === 'cut' ? Math.atan2(-ta.from.y, -ta.from.x) : null;
        c.strokeStyle = ta.phase === 'strike' ? '#ff3b2e' : '#ffb347'; c.lineWidth = 9;
        c.beginPath();
        if (a == null) c.arc(cx - ta.aimX * R, cy - ta.aimY * R, 16, 0, 7);
        else c.arc(cx, cy, R + 6, a - 0.5, a + 0.5);
        c.stroke();
      }
      if (T.shield && !T.isBeast) { c.fillStyle = 'rgba(160,110,60,.5)'; c.fillRect(cx + (T.sg.x + 0.4) * R * 0.6 - 14, cy - T.sg.y * R - 18, 28, 36); }
    }
    if (f.shield) { c.fillStyle = f.blocking ? 'rgba(220,170,90,.9)' : 'rgba(160,120,70,.55)'; c.fillRect(cx + (f.blocking ? f.sg.x : -0.6) * R - 13, cy - (f.blocking ? f.sg.y : -0.1) * R - 17, 26, 34); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(cx + f.g.x * R, cy - f.g.y * R, 7, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.arc(cx + f.gT.x * R, cy - f.gT.y * R, 10, 0, 7); c.stroke();
    if (f.act?.type === 'cut' && f.act.phase !== 'recover') { c.strokeStyle = '#9fe3ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + f.act.from.x * R, cy - f.act.from.y * R); c.lineTo(cx + f.act.to.x * R, cy - f.act.to.y * R); c.stroke(); }
  }

  // ---------- messages ----------
  toast(t, s = 3) { const e = this.$('.ah-toast'); e.textContent = t; e.classList.add('show'); this.toastT = s; }
  banner(title, text, s = 3) { const b = this.$('.ah-banner'); b.querySelector('h1').textContent = title; b.querySelector('p').textContent = text || ''; b.classList.remove('hidden'); this.bannerT = s; }
  thumb(up) { const t = this.$('.ah-thumb'); t.textContent = up ? '👍' : '👎'; t.className = 'ah-thumb ' + (up ? 'up' : 'down'); this.thumbT = 3; }
  hurt(n) { this.hurtT = Math.min(1.2, (this.hurtT || 0) + n / 25); }
  feed(text) {
    const f = this.$('.ah-feed'); const d = document.createElement('div'); d.textContent = text; f.prepend(d);
    while (f.children.length > 5) f.lastChild.remove();
    setTimeout(() => d.classList.add('fade'), 5000); setTimeout(() => d.remove(), 6500);
  }
  floater(o, text, color) {
    const d = document.createElement('div'); d.className = 'ah-float'; d.textContent = text; d.style.color = color;
    this.$('.ah-floaters').appendChild(d);
    this.floaters.push({ d, o, t: 0, y: o.isBeast ? o.height + 0.3 : 2.0, x: (Math.random() - 0.5) * 0.4 });
  }
  updateFloaters(dt) {
    const cam = this.A.camera;
    for (const f of this.floaters) {
      f.t += dt;
      _v.copy(f.o.pos); _v.y += f.y + f.t * 0.6; _v.x += f.x;
      _v.project(cam);
      const vis = _v.z < 1 && f.t < 1.1;
      f.d.style.display = vis ? 'block' : 'none';
      f.d.style.transform = `translate(${(_v.x * 0.5 + 0.5) * innerWidth}px, ${(-_v.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-50%)`;
      f.d.style.opacity = Math.min(1, (1.1 - f.t) * 3);
    }
    for (const f of this.floaters) if (f.t >= 1.1) f.d.remove();
    this.floaters = this.floaters.filter((f) => f.t < 1.1);
  }

  // ---------- cutscenes ----------
  letterbox(on) { this.el.classList.toggle('cine', on); this.$('.ah-skip').classList.toggle('hidden', !on); }
  caption(title, text) {
    const c = this.$('.ah-caption');
    if (!title) { c.classList.add('hidden'); return; }
    c.querySelector('h2').textContent = title; c.querySelector('p').textContent = text || '';
    c.classList.remove('hidden'); c.classList.remove('in'); void c.offsetWidth; c.classList.add('in');
  }

  // ---------- standings ----------
  showStandings(evIndex, onContinue) {
    this.A.input.unlock?.();
    this.renderStandings(evIndex, false, onContinue);
  }
  renderStandings(evIndex, peek, onContinue) {
    const A = this.A, list = A.rank(), me = A.player, el = this.$('.ah-standings');
    const ev = evIndex != null ? A.schedule[evIndex] : A.ev;
    const status = (f) => !f.alive ? '<span class="dead">† fallen</span>' : f.spared ? '<span class="spared">spared</span>' : f.out ? '<span class="spared">out</span>' : '<span class="ok">standing</span>';
    const mine = evIndex != null ? me.eventScores[evIndex] : null;
    el.innerHTML = `<h2>${peek ? 'Standings' : `After the ${ev.name}`}</h2>
      ${mine ? `<div class="mine">You are <b>${ord(me.rank)}</b> of ${list.length} · this event <b>+${mine.total}</b>
        <small>survival ${mine.survival} · health ${mine.health} · kills ${mine.kills} · beasts ${mine.beasts} · damage ${mine.damage} · defence ${mine.defence} · crowd ${mine.crowd}${mine.bonus ? ` · bonus ${mine.bonus}` : ''}</small></div>` : ''}
      <table><tr><th>#</th><th>Gladiator</th><th>Type</th><th>Status</th><th>Kills</th><th>Event</th><th>Total</th></tr>
      ${list.map((f, i) => `<tr class="${f === me ? 'me' : ''}"><td>${i + 1}</td><td>${f.name}</td><td>${CLASSES[f.clsId].name}</td><td>${status(f)}</td><td>${f.stats.kills + f.stats.beastKills}</td><td>${evIndex != null && f.eventScores[evIndex] ? '+' + f.eventScores[evIndex].total : ''}</td><td>${Math.round(f.score)}</td></tr>`).join('')}
      </table>
      ${onContinue ? `<button class="go">${evIndex + 1 < A.schedule.length ? `Next: ${A.schedule[evIndex + 1].name} ▸` : 'Finish ▸'}</button>` : ''}`;
    el.classList.remove('hidden');
    if (onContinue) el.querySelector('.go').onclick = () => { el.classList.add('hidden'); onContinue(); };
  }
  // Tournament chart: one column per round, you highlighted, losers struck through.
  showBracket(B, onContinue) {
    this.A.input.unlock?.();
    const me = this.A.player, el = this.$('.ah-bracket');
    const cols = [];
    for (let r = 0; r <= B.names.length; r++) {
      const R = B.rounds[r] || new Array(B.size >> r).fill(undefined), next = B.rounds[r + 1];
      const cell = (f, k) => {
        if (f === undefined) return '<div class="bk-cell tbd">?</div>';
        if (f === null) return '<div class="bk-cell bye">bye</div>';
        const lost = next && next[k >> 1] !== undefined && next[k >> 1] !== f;
        return `<div class="bk-cell${f === me ? ' me' : ''}${lost ? ' lost' : ''}">${f.name}<small>${CLASSES[f.clsId].name}${!f.alive ? ' †' : ''}</small></div>`;
      };
      const pairs = [];
      for (let k = 0; k < R.length; k += 2) pairs.push(`<div class="bk-pair">${cell(R[k], k)}${R.length > 1 ? cell(R[k + 1], k + 1) : ''}</div>`);
      cols.push(`<div class="bk-col"><h3>${r < B.names.length ? B.names[r] : 'Champion'}</h3>${pairs.join('')}</div>`);
    }
    const alive = B.rounds[B.round].includes(me);
    el.innerHTML = `<h2>The Bracket</h2><div class="bk">${cols.join('')}</div>
      <p>${alive ? `You go through to the <b>${B.names[B.round]}</b>.` : 'Your tournament is over.'}</p>
      <button class="go">${alive ? `Fight the ${B.names[B.round]} ▸` : 'Continue ▸'}</button>`;
    el.classList.remove('hidden');
    el.querySelector('.go').onclick = () => { el.classList.add('hidden'); this.A.input.lock?.(); onContinue(); };
  }
  showFinal({ list, place, champion, earned }) {
    const A = this.A, me = A.player, el = this.$('.ah-final');
    this.$('.ah-standings').classList.add('hidden');
    const champ = A.champ;
    el.innerHTML = `<h1>${champion ? '🏆 CHAMPION OF THE GAMES' : `You finished ${ord(place)} of ${list.length}`}</h1>
      <p>${champion ? 'You walk out with the palm and the wooden rudis. The crowd will remember your name.' : champ ? `${champ.name} the ${CLASSES[champ.clsId].name} was crowned champion.` : ''}</p>
      <p class="earn">+${earned} 🐚 shells</p>
      <table><tr><th>#</th><th>Gladiator</th><th>Type</th><th>Kills</th><th>Points</th></tr>
      ${list.map((f, i) => `<tr class="${f === me ? 'me' : ''}"><td>${i + 1}</td><td>${f.name}${f === champ ? ' 🏆' : ''}${!f.alive ? ' †' : ''}</td><td>${CLASSES[f.clsId].name}</td><td>${f.stats.kills + f.stats.beastKills}</td><td>${Math.round(f.score)}</td></tr>`).join('')}
      </table>
      <div class="row"><button data-a="again">Another day of games</button><button data-a="menu">Back to camp</button></div>`;
    el.classList.remove('hidden');
    el.querySelector('[data-a=again]').onclick = () => A.opts.onAgain?.();
    el.querySelector('[data-a=menu]').onclick = () => A.opts.onExit?.();
  }
  showPause(on) { this.$('.ah-pause').classList.toggle('hidden', !on); if (on) this.renderPause(); }
  renderPause() {
    const $ = this.$;
    $('.vlabel').textContent = this.A.firstPerson ? 'first person' : 'third person';
    const B = this.A.binds, rows = [['Aim weapon', 'Mouse'], ['Cut', B.cut], ['Thrust', B.thrust], ['Block / move shield', B.block], ['Dodge', B.dodge], ['Bash / kick', B.bash],
      ['Special: ' + SPECIALS[this.A.player.specialId], B.special], ['Target', B.lock], ['Bind wound', B.bind], ['Taunt the crowd', B.taunt], ['Camera view', B.view], ['Standings (hold)', B.standings], ['Sprint', B.sprint]];
    $('.ah-keys').innerHTML = rows.map(([n, k]) => `<div><span>${n}</span><b>${Array.isArray(k) ? k.filter(Boolean).map(keyName).join(' / ') : k}</b></div>`).join('');
  }

  // ---------- touch ----------
  initTouch() {
    const T = this.touch, root = this.$('.ah-touch');
    const stick = root.querySelector('.t-stick'), knob = root.querySelector('.t-knob'), pad = root.querySelector('.t-pad');
    const ids = new Map();
    const padPos = (e) => {
      const r = pad.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1, y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      const v = new THREE.Vector2(x, y); if (v.length() > 1) v.normalize(); return v;
    };
    root.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('.t-btn');
      if (btn) {
        const t = btn.dataset.t; btn.classList.add('on'); ids.set(e.pointerId, { kind: 'btn', t, btn });
        if (t === 'block') T.block = true;
        else if (t === 'pause') this.A.pause(true);
        else T[t + 'Tap'] = true;
        navigator.vibrate?.(8);
      } else if (e.target.closest('.t-pad')) {
        const p = padPos(e); ids.set(e.pointerId, { kind: 'pad', start: p.clone(), t0: performance.now(), at0: this.A.time, path: 0, last: p.clone() }); T.aim = p;
      } else if (e.clientX < innerWidth * 0.45) {
        ids.set(e.pointerId, { kind: 'stick', x0: e.clientX, y0: e.clientY }); stick.style.left = e.clientX + 'px'; stick.style.top = e.clientY + 'px'; stick.classList.add('on');
      } else {
        ids.set(e.pointerId, { kind: 'look', x: e.clientX, y: e.clientY });
      }
      root.setPointerCapture?.(e.pointerId);
      e.preventDefault();
    });
    root.addEventListener('pointermove', (e) => {
      const r = ids.get(e.pointerId); if (!r) return;
      if (r.kind === 'stick') {
        const dx = e.clientX - r.x0, dy = e.clientY - r.y0, R = 56, l = Math.hypot(dx, dy), k = Math.min(1, l / R);
        T.move.set(l ? (dx / l) * k : 0, l ? (-dy / l) * k : 0); T.sprint = l > R * 1.5;
        knob.style.transform = `translate(${l ? dx / l * Math.min(l, R) : 0}px, ${l ? dy / l * Math.min(l, R) : 0}px)`;
      } else if (r.kind === 'pad') {
        const p = padPos(e); r.path += p.distanceTo(r.last); r.last.copy(p); T.aim = p;
      } else if (r.kind === 'look') { T.look.x += e.clientX - r.x; T.look.y += e.clientY - r.y; r.x = e.clientX; r.y = e.clientY; }
    });
    const up = (e) => {
      const r = ids.get(e.pointerId); if (!r) return; ids.delete(e.pointerId);
      if (r.kind === 'btn') { r.btn.classList.remove('on'); if (r.t === 'block') T.block = false; }
      else if (r.kind === 'stick') { T.move.set(0, 0); T.sprint = false; knob.style.transform = ''; stick.classList.remove('on'); }
      else if (r.kind === 'pad') {
        const dt = performance.now() - r.t0;
        const end = r.last, travel = end.distanceTo(r.start);
        if (dt < 220 && r.path < 0.12) T.thrustTap = true; // tap
        else if (travel > 0.7 && dt < 450 && !((this.A.player.flickAt || -1) >= r.at0)) { T.swipeFrom = r.start.clone(); T.cutTap = true; } // swipe: cut from where the swipe began
        T.aim = null;
        this.A.player.gT.copy(end);
      }
    };
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
  }
  updateTouchVis() {
    const f = this.A.player, pad = this.$('.t-pad');
    pad.querySelector('.t-cur').style.transform = `translate(${f.g.x * 50}%, ${-f.g.y * 50}%)`;
    pad.querySelector('.t-cur').style.left = '50%'; pad.querySelector('.t-cur').style.top = '50%';
    const s = pad.querySelector('.t-shield'); s.style.display = f.shield ? 'block' : 'none';
    s.style.left = `${50 + (f.blocking ? f.sg.x : -0.6) * 50}%`; s.style.top = `${50 - (f.blocking ? f.sg.y : -0.1) * 50}%`;
    s.classList.toggle('on', f.blocking);
    const T = f.lock; pad.classList.toggle('danger', !!(T && !T.isBeast && T.act && (T.act.type === 'cut' || T.act.type === 'thrust') && T.act.phase !== 'recover'));
    this.$('[data-t=bind]').classList.toggle('dim', !f.wounds.length);
    this.$('[data-t=special]').textContent = { lunge: 'LUNGE', charge: 'CHARGE', feint: 'FEINT', throw: 'THROW', net: 'NET', double: 'DOUBLE' }[f.specialId] || 'SPECIAL';
  }

  dispose() { this.el.remove(); }
}

function sideName(x, y) {
  const h = x > 0.35 ? 'your right' : x < -0.35 ? 'your left' : '';
  const v = y > 0.35 ? 'high' : y < -0.35 ? 'low' : '';
  return [v, h].filter(Boolean).join(' ') || 'above';
}
