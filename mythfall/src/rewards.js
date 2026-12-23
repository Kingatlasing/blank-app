// Achievements and the daily login reward. Kept in the saved profile on this device.
const dayKey = (d = new Date()) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
export const LOGIN_GEMS = [30, 40, 50, 60, 80, 100, 150];
// call when the menu opens: gives today's reward once, and says what it was (or null)
export function dailyLogin(p) {
  const today = dayKey(); p.login ||= { day: '', streak: 0 }; if (p.login.day === today) return null;
  const y = new Date(); y.setDate(y.getDate() - 1); p.login.streak = p.login.day === dayKey(y) ? (p.login.streak % 7) + 1 : 1; p.login.day = today;
  const g = LOGIN_GEMS[p.login.streak - 1]; p.gems = (p.gems || 0) + g; return { day: p.login.streak, gems: g };
}
// list: [id, name, how, gems, test(stats, p)]; stats are this match's numbers plus lifetime totals in p.life
export function checkAchievements(p, list, stats) {
  p.ach ||= {}; p.life ||= {}; for (const [k, v] of Object.entries(stats)) if (typeof v === 'number') p.life[k] = (p.life[k] || 0) + v; else if (v === true) p.life[k] = (p.life[k] || 0) + 1;
  const got = []; for (const [id, name, how, gems, test] of list) { if (p.ach[id]) continue; let ok = false; try { ok = !!test(stats, p.life, p); } catch { ok = false; } if (ok) { p.ach[id] = Date.now(); p.gems = (p.gems || 0) + gems; got.push({ name, gems }); } }
  return got;
}
export function achScreen(root, p, list, { onBack }) {
  p.ach ||= {}; const n = list.filter(a => p.ach[a[0]]).length;
  root.innerHTML = `<div class="mm"><div class="row"><button class="btn small" id="aBack">← Back</button><h3 style="margin:0">🏅 Achievements · ${n} of ${list.length}</h3></div>
    <p class="tag">Daily reward: day ${p.login?.streak || 1} of 7. Come back tomorrow for ${LOGIN_GEMS[(p.login?.streak || 0) % 7]} 💎.</p>
    <div class="list">${list.map(([id, name, how, gems]) => `<div class="ar"><b style="width:28px">${p.ach[id] ? '✓' : '○'}</b><div class="nm">${name}<br><small>${how}</small></div><span>${gems} 💎</span></div>`).join('')}</div></div>`;
  root.querySelector('#aBack').onclick = onBack;
}
