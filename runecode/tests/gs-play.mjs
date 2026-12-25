// plays the whole Graveyard Shift campaign (hero kept alive) to check it runs from night 1 to dawn
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/graveyard-shift/index.html?debug', { waitUntil: 'load' });
await p.waitForFunction(() => window.__gs && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
await p.click('#play'); await new Promise(r => setTimeout(r, 800));
const res = await p.evaluate(async () => { const log = []; let bought = 0;
  for (let i = 0; i < 120000; i++) { const g = window.__gs.game; if (!g) break; const S = g.S; S.hp = S.maxHp; S.power = Math.max(S.power, 6);
    const panel = document.querySelector('.gpanel');
    if (panel) { const h = panel.querySelector('h2').textContent; if (/Dawn/.test(h)) { log.push('WIN ' + JSON.stringify({ score: S.score, kills: S.kills, lvl: S.level, owned: S.owned })); break; }
      const shopBtn = [...panel.querySelectorAll('.shopItem:not([disabled])')].find(b => b.dataset.id.startsWith('gun:')); if (shopBtn) { shopBtn.click(); bought++; continue; }
      const btn = panel.querySelector('#go, .up'); if (btn) { if (/survived/.test(h)) log.push(h); btn.click(); continue; } }
    if (g.boss && !log.includes(g.boss.boss)) log.push(g.boss.boss);
    if (i % 200 === 0) g.swap(); if (i % 300 === 0) g.dash();
    g.tick(1 / 30); if (i % 2000 === 0) await new Promise(r => setTimeout(r, 0)); }
  return { log, bought, wave: window.__gs.game && window.__gs.game.S.wave, night: window.__gs.game && window.__gs.game.S.night }; });
console.log(JSON.stringify(res, null, 1)); console.log(errs.length ? [...new Set(errs)].join('\n') : 'no errors'); await b.close();
