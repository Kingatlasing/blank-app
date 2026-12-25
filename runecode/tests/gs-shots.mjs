import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
for (const land of [false, true]) {
  const p = await b.newPage(); await p.setViewport(land ? { width: 932, height: 430, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 430, height: 932, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://127.0.0.1:8765/graveyard-shift/index.html?debug', { waitUntil: 'load' });
  await p.waitForFunction(() => window.__gs && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
  const t = land ? 'L' : 'P'; await wait(1200); await p.screenshot({ path: `/tmp/shots/gs-${t}-title.png` });
  await p.click('#play'); await wait(7000);
  const c = await p.evaluate(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.width * 0.35, y: r.height * 0.7 }; });
  await p.touchscreen.touchStart(c.x, c.y); for (let i = 1; i <= 8; i++) { await p.touchscreen.touchMove(c.x + i * 6, c.y - i * 4); await wait(60); } await wait(300);
  await p.screenshot({ path: `/tmp/shots/gs-${t}-game.png` }); await p.touchscreen.touchEnd();
  await p.evaluate(() => { const g = window.__gs.game; g.S.coins = 300; g.shop(() => {}); }); await wait(300); await p.screenshot({ path: `/tmp/shots/gs-${t}-shop.png` });
  await p.evaluate(() => { const g = window.__gs.game; g.panel(''); g.paused = false; g.S.night = 2; g.spawn('king', { x: 0, z: -4 }); }); await wait(1500); await p.screenshot({ path: `/tmp/shots/gs-${t}-boss.png` });
  console.log(t, errs.length ? errs.join('\n') : 'no errors');
}
await b.close();
