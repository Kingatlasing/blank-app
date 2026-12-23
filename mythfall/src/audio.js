// Sound for Mythfall: recorded CC0 sound effects and battle music (see CREDITS.md), plus spoken lines from the device's own voice.
// Falls back to small synthesized beeps until the recordings have loaded.
let moodGain = null, moodLP = null, moodNow = 0; let ctx = null, master = null, sfxBus = null, musicBus = null, music = null; const last = {}, buf = {};
const SET = (() => { try { return Object.assign({ sound: true, music: true, voice: true }, JSON.parse(localStorage.getItem('mf_audio') || '{}')); } catch { return { sound: true, music: true, voice: true }; } })();
export const audioSettings = SET;
export function saveAudio() { try { localStorage.setItem('mf_audio', JSON.stringify(SET)); } catch {} if (sfxBus) sfxBus.gain.value = SET.sound ? 1 : 0; if (musicBus) musicBus.gain.value = SET.music ? 0.22 : 0; if (!SET.voice) window.speechSynthesis?.cancel?.(); }
const FILES = ['hit', 'impact', 'die', 'coin', 'level', 'click', 'confirm', 'shoot', 'dash', 'hurt', 'revive', 'bigkill', 'boss', 'step', 'land', 'boom', 'thunder', 'horn', 'slam', 'spell', 'holy', 'arrow', 'swing', 'chop', 'build', 'crash', 'mine', 'cheer', 'lose', 'coins', 'bell'];
// what each game sound plays: [file, volume, pitch spread]
const MAP = { click: ['click', 0.5], hit: ['hit', 0.45, 0.15], die: ['die', 0.5, 0.1], coin: ['coin', 0.35, 0.1], level: ['level', 0.7], win: ['cheer', 0.8], lose: ['lose', 0.8], boom: ['boom', 0.8, 0.1], spell: ['spell', 0.6, 0.1], zap: ['thunder', 0.8], holy: ['holy', 0.6], arrow: ['arrow', 0.35, 0.2], shoot: ['shoot', 0.4, 0.2], swing: ['swing', 0.35, 0.2], chop: ['chop', 0.4, 0.2], mine: ['mine', 0.35, 0.2], build: ['build', 0.5, 0.1], built: ['confirm', 0.6], crash: ['crash', 0.7, 0.1], horn: ['horn', 0.8], bell: ['bell', 0.7], spawn: ['confirm', 0.45, 0.1], revive: ['revive', 0.6], roar: ['boss', 0.6, 0.15], slam: ['slam', 0.8], dash: ['dash', 0.5], hurt: ['hurt', 0.5, 0.15], coins: ['coins', 0.5], bigkill: ['bigkill', 0.6], drop: ['land', 0.5], grab: ['click', 0.4], trap: ['impact', 0.6], slap: ['hit', 0.6] };
export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); sfxBus = ctx.createGain(); sfxBus.connect(master); musicBus = ctx.createGain(); moodGain = ctx.createGain(); moodGain.gain.value = 0.45; moodLP = ctx.createBiquadFilter(); moodLP.type = 'lowpass'; moodLP.frequency.value = 1100; musicBus.connect(moodGain); moodGain.connect(moodLP); moodLP.connect(master); saveAudio(); } catch { return; }
  const base = new URL('assets/sfx/', document.baseURI).href;
  for (const f of FILES) fetch(base + f + '.mp3').then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { buf[f] = b; }).catch(() => {});
  fetch(base + 'music.mp3').then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { music = ctx.createBufferSource(); music.buffer = b; music.loop = true; music.connect(musicBus); music.start(); }).catch(() => {});
}
function play(f, vol = 0.5, spread = 0) { const b = buf[f]; if (!b) return false; const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = 1 + (Math.random() - 0.5) * 2 * spread; const g = ctx.createGain(); g.gain.value = vol; s.connect(g); g.connect(sfxBus); s.start(); return true; }
function tone(f, d, type = 'square', vol = 0.3, slide = 0, delay = 0) { const t = ctx.currentTime + delay; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + d + 0.02); }
export function sfx(k, vol = 1) {
  if (!ctx || !SET.sound) return; const now = ctx.currentTime; if (last[k] && now - last[k] < 0.06) return; last[k] = now;
  const m = MAP[k]; if (m && play(m[0], m[1] * vol, m[2] || 0)) return;
  tone(k === 'coin' ? 990 : k === 'hit' ? 180 : 660, 0.06, 'square', 0.06); // until the recordings load
}
// ---- spoken lines, using the phone's or computer's own voice ----
const LINES = {
  select_v: ['Yes?', 'Ready to work.', 'What is it?', 'At your service.'], select_s: ['Ready!', 'Orders?', 'For the gods!', 'Awaiting command.'], select_h: ['I am here.', 'Point the way.'], select_m: [],
  ok: ['Right away.', 'Off to work.', 'Yes, chief.', 'As you wish.'], move: ['On our way.', 'Moving out.', 'As you say.', 'Marching.'], attack: ['Attack!', 'To battle!', 'Charge!', 'For glory!'],
  underAttack: ['We are under attack!', 'Enemies at the gates!'], idle: ['A villager is idle.'], built: ['Building complete.', 'Construction finished.'], age: ['A new age has begun!'], trained: ['Unit ready.'], lowPop: ['Build more houses.'], favor: ['The gods are pleased.'],
};
let voices = []; const loadVoices = () => { voices = (window.speechSynthesis?.getVoices?.() || []).filter(v => /^en/i.test(v.lang)); }; if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
let lastVoice = 0;
export function say(text, who = 'narrator', force = false) {
  if (!SET.voice || !window.speechSynthesis || !text) return; const now = performance.now(); if (!force && (speechSynthesis.speaking || now - lastVoice < 900)) return; lastVoice = now; if (force) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); const pick = (re) => voices.find(v => re.test(v.name)); u.voice = (who === 'female' && pick(/female|samantha|victoria|karen|moira|zira|google uk english female/i)) || (who !== 'female' && pick(/daniel|arthur|alex|fred|male|google uk english male/i)) || voices[0] || null;
  u.rate = who === 'narrator' ? 0.95 : who === 'villager' ? 1.05 : 1.0; u.pitch = who === 'narrator' ? 0.85 : who === 'villager' ? 1.1 : who === 'enemy' ? 0.6 : 0.95; u.volume = 0.9; speechSynthesis.speak(u);
}
export function voice(kind, unit) {
  const cls = unit === 'gatherer' ? 'v' : ['hero', 'champ'].includes(unit) ? 'h' : ['minotaur', 'giant', 'whelp', 'dragon', 'titan', 'sprite'].includes(unit) ? 'm' : 's';
  if (kind === 'select' && cls === 'm') return sfx('roar', 0.6);
  const list = LINES[kind === 'select' ? 'select_' + cls : kind]; if (!list?.length) return; say(list[Math.floor(Math.random() * list.length)], cls === 'v' ? 'villager' : 'soldier');
}

// music that reacts: soft and muffled while you build, full and bright while a fight is on (0 = calm, 1 = battle)
export function musicMood(k) { if (!ctx || !moodGain) return; k = Math.max(0, Math.min(1, k)); moodNow += (k - moodNow) * 0.04; const t = ctx.currentTime; moodGain.gain.setTargetAtTime(0.4 + 0.55 * moodNow, t, 0.3); moodLP.frequency.setTargetAtTime(900 + 17000 * moodNow * moodNow, t, 0.3); }
