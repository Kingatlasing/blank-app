// Sound for Delvewar: recorded CC0 sound effects, battle music and recorded voices from free packs (see CREDITS.md).
// Falls back to small synthesized beeps until the recordings have loaded.
let moodGain = null, moodLP = null, moodNow = 0; let ctx = null, master = null, sfxBus = null, musicBus = null, music = null; const last = {}, buf = {};
const SET = (() => { try { return Object.assign({ sound: true, music: true, voice: true, tts: false }, JSON.parse(localStorage.getItem('dw_audio') || '{}')); } catch { return { sound: true, music: true, voice: true }; } })();
export const audioSettings = SET;
export function saveAudio() { try { localStorage.setItem('dw_audio', JSON.stringify(SET)); } catch {} if (sfxBus) sfxBus.gain.value = SET.sound ? 1 : 0; if (musicBus) musicBus.gain.value = SET.music ? 0.22 : 0; if (!SET.voice || !SET.tts) window.speechSynthesis?.cancel?.(); }
const FILES = ['hit', 'impact', 'die', 'coin', 'level', 'click', 'confirm', 'shoot', 'dash', 'hurt', 'revive', 'bigkill', 'boss', 'step', 'land', 'boom', 'thunder', 'horn', 'slam', 'spell', 'holy', 'arrow', 'swing', 'chop', 'build', 'crash', 'mine', 'cheer', 'lose', 'coins', 'bell'];
// what each game sound plays: [file, volume, pitch spread]
const MAP = { click: ['click', 0.5], hit: ['hit', 0.45, 0.15], die: ['die', 0.5, 0.1], coin: ['coin', 0.35, 0.1], level: ['level', 0.7], win: ['cheer', 0.8], lose: ['lose', 0.8], boom: ['boom', 0.8, 0.1], spell: ['spell', 0.6, 0.1], zap: ['thunder', 0.8], holy: ['holy', 0.6], arrow: ['arrow', 0.35, 0.2], shoot: ['shoot', 0.4, 0.2], swing: ['swing', 0.35, 0.2], chop: ['chop', 0.4, 0.2], mine: ['mine', 0.35, 0.2], build: ['build', 0.5, 0.1], built: ['confirm', 0.6], crash: ['crash', 0.7, 0.1], horn: ['horn', 0.8], bell: ['bell', 0.7], spawn: ['confirm', 0.45, 0.1], revive: ['revive', 0.6], roar: ['boss', 0.6, 0.15], slam: ['slam', 0.8], dash: ['dash', 0.5], hurt: ['hurt', 0.5, 0.15], coins: ['coins', 0.5], bigkill: ['bigkill', 0.6], drop: ['land', 0.5], grab: ['click', 0.4], trap: ['impact', 0.6], slap: ['hit', 0.6] };
export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); sfxBus = ctx.createGain(); sfxBus.connect(master); musicBus = ctx.createGain(); moodGain = ctx.createGain(); moodGain.gain.value = 0.45; moodLP = ctx.createBiquadFilter(); moodLP.type = 'lowpass'; moodLP.frequency.value = 1100; musicBus.connect(moodGain); moodGain.connect(moodLP); moodLP.connect(master); saveAudio(); } catch { return; }
  const base = new URL('assets/sfx/', document.baseURI).href;
  for (const f of FILES) fetch(base + f + '.mp3').then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { buf[f] = b; }).catch(() => {});
  setTimeout(loadVox, 1500);
  fetch(base + 'music.mp3').then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { music = ctx.createBufferSource(); music.buffer = b; music.loop = true; music.connect(musicBus); music.start(); }).catch(() => {});
}
function play(f, vol = 0.5, spread = 0) { const b = buf[f]; if (!b) return false; const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = 1 + (Math.random() - 0.5) * 2 * spread; const g = ctx.createGain(); g.gain.value = vol; s.connect(g); g.connect(sfxBus); s.start(); return true; }
function tone(f, d, type = 'square', vol = 0.3, slide = 0, delay = 0) { const t = ctx.currentTime + delay; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + d + 0.02); }
export function sfx(k, vol = 1) {
  if (!ctx || !SET.sound) return; const now = ctx.currentTime; if (last[k] && now - last[k] < 0.06) return; last[k] = now;
  const m = MAP[k]; if (m && play(m[0], m[1] * vol, m[2] || 0)) return;
  tone(k === 'coin' ? 990 : k === 'hit' ? 180 : 660, 0.06, 'square', 0.06); // until the recordings load
}
const VOX = {"ann_start":["ann_prepare_yourself","ann_begin"],"ann_clash":["ann_fight","ann_war_go_go_go"],"ann_final":["ann_final_round","ann_sudden_death"],"ann_win":["ann_you_win","ann_winner","ann_congratulations"],"ann_flawless":["ann_flawless_victory"],"ann_lose":["ann_you_lose","ann_game_over"],"ann_mdone":["ann_mission_completed","ann_objective_achieved"],"ann_mfail":["ann_mission_failed"],"ann_attack":["ann_war_look_out","ann_war_call_for_backup"],"ann_destroyed":["ann_war_target_destroyed"],"ann_level":["ann_level_up"],"ann_power":["ann_power_up"],"ann_time":["ann_time_over"],"rv_start":["dl_welcome_to_hell","dl_visitor","dl_not_welcome","dl_wrong_place_wrong_time"],"rv_clash":["dl_nowhere_to_run","dl_be_afraid","dl_search_all_dungens","dl_search_all_caverns"],"rv_stole":["dl_eat_your_soul","dl_feed_you_to_my_pets","dl_demon_snigger_1"],"rv_hurt":["dl_demon_growl_1","dl_demon_snarl_1","dl_mercy","dl_demon_growl_2"],"rv_win":["dl_game_over","dl_evil_absolute","dl_demon_moohaaa_laugh","dl_demon_laughs"],"rv_lose":["dl_demon_dies","dl_they_ve_escaped","dl_you_fools_let_them_escape"],"rv_taunt":["dl_feeble_humans","dl_weapons_are_useless","dl_no_gods_only_demons","dl_nothing_to_fear","dl_silence","dl_time_is_up"],"rv_counter":["dl_nowhere_to_run","dl_eat_your_soul","dl_feed_you_to_my_pets"],"sel_brute":["orc_orc_growl","orc_orc_growl_2","orc_orc_grunt_1","orc_orc_grunt_2","orc_orc_grunt_3","beast_mino"],"atk_brute":["orc_orc_fight","orc_orc_fight_2","orc_keep_charging"],"sel_caster":["dl_demon_snigger_1","dl_demon_growl_2","cq_throaty","cq_laugh"],"atk_caster":["spell_curse","spell_hex","spell_fire","spell_ice"],"sel_fighter":["cq_i_will_fightcalm","cq_understand","cq_listentome","cq_high_level"],"atk_fighter":["cq_preparetodie","cq_i_wilfightyell","cq_ikill","cq_yourblood","cq_worthless"],"sel_boss":["dl_demon_growl_1","dl_demon_snarl_1","dl_evil_absolute"],"hero_atk":["sol_battlecries_1","sol_battlecries_2","sol_battlecries_3","sol_battlecries_4","sol_battlecries_5","sol_battlecries_6","sol_battlecries_7","fem_whatfoulbeing","fem_protectourliege","fem_arrestthosepeople","fem_stayback","fem_takeaim"],"hero_die":["fem_dramaticno","orc_orc_dies"],"slap":["fem_oww","fem_gah","cq_dont_you_dare","orc_orc_grunt_2"],"_talk_male_standard":["talk_male_standard_1","talk_male_standard_2","talk_male_standard_3","talk_male_standard_4"],"_talk_male_deep":["talk_male_deep_1","talk_male_deep_2","talk_male_deep_3","talk_male_deep_4"],"_talk_female_standard":["talk_female_standard_1","talk_female_standard_2","talk_female_standard_3","talk_female_standard_4"],"_talk_demon":["talk_demon_1","talk_demon_2","talk_demon_3","talk_demon_4"],"_talk_quick":["talk_quick_1","talk_quick_2","talk_quick_3","talk_quick_4"]};
// ---- recorded voices: real voice actors from free CC0 and CC-BY packs (see CREDITS.md) ----
// Units, heroes, the rival and the announcer play recorded lines. Story text shows on screen with short recorded voice sounds,
// the way classic strategy games do; reading it aloud with the device's own voice is an option that starts off.
const vbuf = {}; let voxStarted = false, voiceEnd = 0, talkTok = 0; let live = [];
function clipsOf(g) { return VOX[g] || []; }
function loadVox() { if (voxStarted || !ctx) return; voxStarted = true; const base = new URL('assets/vox/', document.baseURI).href; const all = [...new Set(Object.values(VOX).flat())];
  let i = 0; const next = () => { const batch = all.slice(i, i + 6); i += 6; if (!batch.length) return; Promise.all(batch.map(n => fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(a => ctx.decodeAudioData(a)).then(b => { vbuf[n] = b; }).catch(() => {}))).then(next); }; next(); }
function playVox(n, vol = 0.9, rate = 1, when = 0) { const b = vbuf[n]; if (!b) return 0; const s = ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; const g = ctx.createGain(); g.gain.value = vol; s.connect(g); g.connect(sfxBus); s.start(ctx.currentTime + when); live.push(s); s.onended = () => { live = live.filter(x => x !== s); }; return b.duration / rate; }
// one line from a group; won't talk over another line unless forced
export function vo(group, { force = false, vol = 0.9, rate = 1 } = {}) {
  if (!ctx || !SET.sound || !SET.voice) return false; loadVox(); const list = clipsOf(group).filter(n => vbuf[n]); if (!list.length) return false; const now = ctx.currentTime;
  if (!force && now < voiceEnd) return false; const d = playVox(list[Math.floor(Math.random() * list.length)], vol, rate); voiceEnd = now + d + 0.15; return true; }
export function announce(key) { return vo('ann_' + key, { force: true, vol: 1 }); }
const TALK = { narrator: ['talk_male_deep', 0.9], male: ['talk_male_standard', 1], soldier: ['talk_male_standard', 0.95], villager: ['talk_male_standard', 1.1], female: ['talk_female_standard', 1], enemy: ['talk_demon', 0.85], hero: ['talk_male_deep', 1], imp: ['talk_quick', 1.25] };
// recorded voice sounds while a story line shows on screen
function talk(who, text) { const [stem, base] = TALK[who] || TALK.male; const parts = [1, 2, 3, 4].map(k => stem + '_' + k).filter(n => vbuf[n]); if (!parts.length) return;
  const tok = ++talkTok; const n = Math.max(3, Math.min(14, Math.round(text.length / 7))); let t = 0;
  for (let i = 0; i < n; i++) { if (tok !== talkTok) break; t += playVox(parts[Math.floor(Math.random() * parts.length)], 0.55, base * (0.92 + Math.random() * 0.16), t) * 0.85 + 0.03; if (i % 5 === 4) t += 0.12; }
  voiceEnd = ctx.currentTime + t; }
let voices = []; const loadVoices = () => { voices = (window.speechSynthesis?.getVoices?.() || []).filter(v => /^en/i.test(v.lang)); }; if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
export function say(text, who = 'narrator', force = false) {
  if (!SET.voice || !text) return; if (ctx) loadVox();
  if (!SET.tts) { if (ctx && SET.sound && (force || ctx.currentTime >= voiceEnd)) talk(who, text); return; }
  if (!window.speechSynthesis) return; if (!force && speechSynthesis.speaking) return; if (force) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); const pick = (re) => voices.find(v => re.test(v.name)); u.voice = (who === 'female' && pick(/female|samantha|victoria|karen|moira|zira|google uk english female/i)) || (who !== 'female' && pick(/daniel|arthur|alex|fred|male|google uk english male/i)) || voices[0] || null;
  u.rate = who === 'narrator' ? 0.95 : 1.0; u.pitch = who === 'narrator' ? 0.85 : who === 'enemy' ? 0.6 : 0.95; u.volume = 0.9; speechSynthesis.speak(u);
}
export function stopVoice() { talkTok++; voiceEnd = 0; for (const x of live) { try { x.stop(); } catch {} } live = []; window.speechSynthesis?.cancel?.(); }

// creatures answer when you pick them up, in recorded voices by role: imps chatter, brutes grunt, casters cackle, fighters speak, bosses roar
export function voice(kind, role) {
  if (!ctx) return; if (role === 'imp') { if (ctx.currentTime >= voiceEnd) talk('imp', 'xxxxxxxxxxxxxxxxxxxxx'); return; }
  const r = ['brute', 'caster', 'fighter', 'boss'].includes(role) ? role : 'fighter';
  if (kind === 'select') vo('sel_' + r, { vol: 0.85 }); else if (kind === 'attack') vo((r === 'boss' ? 'sel_' : 'atk_') + r, { vol: 0.8 }); else if (kind === 'slap') vo('slap', { vol: 0.7 });
}

// music that reacts: soft and muffled while you build, full and bright while a fight is on (0 = calm, 1 = battle)
export function musicMood(k) { if (!ctx || !moodGain) return; k = Math.max(0, Math.min(1, k)); moodNow += (k - moodNow) * 0.04; const t = ctx.currentTime; moodGain.gain.setTargetAtTime(0.4 + 0.55 * moodNow, t, 0.3); moodLP.frequency.setTargetAtTime(900 + 17000 * moodNow * moodNow, t, 0.3); }
