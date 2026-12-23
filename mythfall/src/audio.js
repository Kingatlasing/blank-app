// Sound for Mythfall: recorded CC0 sound effects, battle music and recorded voices from free packs (see CREDITS.md).
// Falls back to small synthesized beeps until the recordings have loaded.
let moodGain = null, moodLP = null, moodNow = 0; let ctx = null, master = null, sfxBus = null, musicBus = null, music = null; const last = {}, buf = {};
const SET = (() => { try { return Object.assign({ sound: true, music: true, voice: true, tts: false }, JSON.parse(localStorage.getItem('mf_audio') || '{}')); } catch { return { sound: true, music: true, voice: true }; } })();
export const audioSettings = SET;
export function saveAudio() { try { localStorage.setItem('mf_audio', JSON.stringify(SET)); } catch {} if (sfxBus) sfxBus.gain.value = SET.sound ? 1 : 0; if (musicBus) musicBus.gain.value = SET.music ? 0.22 : 0; if (!SET.voice || !SET.tts) window.speechSynthesis?.cancel?.(); }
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
const VOX = {"ann_start":["ann_prepare_yourself","ann_begin","ann_fight"],"ann_win":["ann_you_win","ann_winner","ann_congratulations"],"ann_flawless":["ann_flawless_victory"],"ann_lose":["ann_you_lose","ann_game_over"],"ann_objective":["ann_objective_achieved"],"ann_mdone":["ann_mission_completed"],"ann_mfail":["ann_mission_failed"],"ann_age":["ann_level_up"],"ann_level":["ann_level_up"],"ann_attack":["ann_war_look_out","ann_war_call_for_backup"],"ann_hurry":["ann_hurry_up"],"ann_final":["ann_final_round","ann_sudden_death"],"ann_destroyed":["ann_war_target_destroyed"],"ann_power":["ann_power_up"],"ann_time":["ann_time_over"],"ann_go":["ann_war_go_go_go","ann_go"],"sel_s":["sol_unitselection_1","sol_unitselection_2","sol_unitselection_3","sol_unitselection_4","sol_unitselection_5","sol_unitselection_6","sol_unitselection_7","sol_unitselection_8","sol_unitselection_9","sol_unitselection_10","sol_unitselection_11","sol_unitselection_12","sol_unitselection_13","sol_unitselection_14","sol_unitselection_15","sol_unitselection_16","sol_unitselection_17","sol_unitselection_18","sol_unitselection_19","sol_unitselection_20"],"ok_s":["sol_aknowledgement_1","sol_aknowledgement_2","sol_aknowledgement_3","sol_aknowledgement_4","sol_aknowledgement_5","sol_aknowledgement_6","sol_aknowledgement_7","sol_aknowledgement_8","sol_aknowledgement_9","sol_aknowledgement_10","sol_aknowledgement_11","sol_aknowledgement_12"],"atk_s":["sol_battlecries_1","sol_battlecries_2","sol_battlecries_3","sol_battlecries_4","sol_battlecries_5","sol_battlecries_6","sol_battlecries_7","ann_war_go_go_go","ann_war_target_engaged"],"hurt_s":["sol_wounded_1","sol_wounded_2"],"sel_f":["fem_mylord","fem_sire","fem_hello","fem_sirknight"],"ok_f":["fem_letmehelp","fem_together","fem_standfast"],"atk_f":["fem_takethis","fem_comeandgetme","fem_fire","fem_takeaim"],"hurt_f":["fem_oww","fem_gah"],"die_f":["fem_dramaticno"],"sel_h":["cq_i_will_fightcalm","cq_listentome","cq_understand","cq_high_level"],"ok_h":["cq_understand","cq_goingfriend","cq_i_will_fight"],"atk_h":["cq_preparetodie","cq_i_wilfightyell","cq_ikill","cq_yourblood","cq_bloodspilled"],"hurt_h":["cq_lowhealth"],"beast":["orc_orc_growl","orc_orc_growl_2","orc_orc_grunt_1","orc_orc_grunt_2","orc_orc_grunt_3","beast_mino"],"foe_start":["orc_battle_has_just_begun","orc_orcs_we_march"],"foe_charge":["orc_keep_charging","orc_leave_no_survivors","orc_mercy_is_for_the_weak","orc_die_human_scum"],"foe_win":["orc_the_victory_is_ours"],"foe_lose":["orc_orcs_retreat","orc_i_expected_better","orc_tomorrow_is_a_new_day"],"foe_taunt":["orc_is_that_all_you_have","orc_orc_laugh"],"cast_fire":["spell_fire","spell_hellstorm","spell_burn"],"cast_heal":["spell_heal","spell_cure"],"cast_ice":["spell_ice","spell_blizzard","spell_freeze"],"cast_curse":["spell_curse","spell_hex"],"cast_wind":["spell_wind","spell_tornado"],"cast_water":["spell_water"],"cast_bolt":["spell_attack1","spell_attack2","spell_attack3"],"_talk_male_standard":["talk_male_standard_1","talk_male_standard_2","talk_male_standard_3","talk_male_standard_4"],"_talk_male_deep":["talk_male_deep_1","talk_male_deep_2","talk_male_deep_3","talk_male_deep_4"],"_talk_female_standard":["talk_female_standard_1","talk_female_standard_2","talk_female_standard_3","talk_female_standard_4"],"_talk_demon":["talk_demon_1","talk_demon_2","talk_demon_3","talk_demon_4"]};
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
const TALK = { narrator: ['talk_male_deep', 0.9], male: ['talk_male_standard', 1], soldier: ['talk_male_standard', 0.95], villager: ['talk_male_standard', 1.1], female: ['talk_female_standard', 1], enemy: ['talk_demon', 0.85], hero: ['talk_male_deep', 1] };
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

const FEMALE = new Set(['brenna', 'scout_mira']); const HERO = new Set(['hero', 'champ', 'aric', 'doran', 'tharos']); const BEAST = new Set(['minotaur', 'giant', 'whelp', 'dragon', 'titan', 'sprite', 'beast', 'hound', 'leviathan']);
// a unit answers when picked or ordered: villagers chatter, soldiers and heroes speak recorded lines, beasts growl
export function voice(kind, unit, opts = {}) {
  if (!ctx) return; const cls = unit === 'gatherer' ? 'v' : FEMALE.has(unit) || opts.female ? 'f' : HERO.has(unit) || opts.hero ? 'h' : BEAST.has(unit) || opts.beast ? 'm' : 's';
  if (cls === 'm') { if (kind === 'select' || kind === 'attack') vo('beast', { vol: 0.8, rate: 0.9 + Math.random() * 0.2 }); return; }
  if (cls === 'v') { if (['select', 'ok', 'move'].includes(kind) && ctx.currentTime >= voiceEnd) talk(Math.random() < 0.5 ? 'villager' : 'female', 'xxxxxxxxxxxxxxxxxxxx'); return; }
  const g = { select: 'sel_', ok: 'ok_', move: 'ok_', attack: 'atk_', hurt: 'hurt_', die: 'die_' }[kind]; if (g) { vo(g + cls); return; }
  if (kind === 'underAttack') announce('attack'); else if (kind === 'age') announce('age'); else if (kind === 'favor') announce('power');
}

// music that reacts: soft and muffled while you build, full and bright while a fight is on (0 = calm, 1 = battle)
export function musicMood(k) { if (!ctx || !moodGain) return; k = Math.max(0, Math.min(1, k)); moodNow += (k - moodNow) * 0.04; const t = ctx.currentTime; moodGain.gain.setTargetAtTime(0.4 + 0.55 * moodNow, t, 0.3); moodLP.frequency.setTargetAtTime(900 + 17000 * moodNow * moodNow, t, 0.3); }
