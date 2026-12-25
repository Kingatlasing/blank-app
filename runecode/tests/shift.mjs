// plays Graveyard Shift from wave 1 to the end (hero kept alive) to prove the run can be finished
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const url = process.argv[2] || 'http://127.0.0.1:8765/runecode/index.html?all&debug';
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(url, { waitUntil: 'load' });
await p.waitForFunction(() => window.__rc && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
await p.evaluate(() => { const r = window.__rc; if (r.startShift) return r.startShift(); const B = r.BUILDS[4]; for (const s of B.steps) r.P.d.stars[s.id] = 3; r.P.d.code['build:' + B.id] = B.steps.map(s => s.solution).join('\n\n'); r.openStep(B, B.steps.length - 1); document.querySelector('#modal').classList.remove('on'); r.playBuild(); });
await new Promise(r => setTimeout(r, 1000));
const res = await p.evaluate(() => { const g = window.__rc.game; let ups = 0, maxWave = 0, boss = 0; for (let i = 0; i < 60000; i++) { if (g.over) break; g.S.hp = g.S.maxHp; g.S.power = Math.max(g.S.power, 40);
    const up = document.querySelector('.gpanel .up'); if (up) { up.click(); ups++; }
    // walk in a slow circle so the blaster keeps finding targets
    g.joy = null; g.tick(1 / 30); maxWave = Math.max(maxWave, g.S.wave); if (g.zs.some(z => z.type === 'boss')) boss = Math.max(boss, g.S.wave); }
  return { over: g.over, wave: g.S.wave, level: g.S.level, ups, score: g.S.score, boss, text: (document.querySelector('.gpanel h2') || {}).textContent }; });
console.log(JSON.stringify(res)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
