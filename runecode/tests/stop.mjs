import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://127.0.0.1:8765/runecode/index.html?all&debug', { waitUntil: 'load' });
await p.waitForFunction(() => window.__rc && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
const st = () => p.evaluate(() => ({ btn: document.querySelector('#runBtn').textContent, queue: window.__rc.grid.queue.length, modal: document.querySelector('#modal.on') ? 1 : 0 }));
await p.evaluate(() => { const r = window.__rc; r.P.d.speed = 1; r.openLesson(r.CATS[0], 1, 0); document.querySelector('#modal').classList.remove('on'); r.editor.set('for (let i = 0; i < 9; i++) {\n  hero.move();\n}'); });
await p.click('#runBtn'); await wait(800); console.log('running:', JSON.stringify(await st()));
await p.click('#runBtn'); await wait(800); console.log('after Stop:', JSON.stringify(await st()), (await p.$eval('#console', c => c.textContent)).slice(0, 60));
await wait(1500); console.log('still stopped (no win):', JSON.stringify(await st()));
await p.click('#runBtn'); await wait(500); await p.click('#resetBtn'); await wait(300); console.log('reset during run:', JSON.stringify(await st())); await p.evaluate(() => document.querySelector('#modal #no').click());
// re-run while running restarts cleanly
await p.click('#runBtn'); await wait(500); await p.evaluate(() => { document.querySelector('#runBtn').click(); document.querySelector('#runBtn').click(); }); await wait(300); console.log('stop+run quickly:', JSON.stringify(await st()));
await p.waitForSelector('#modal.on', { timeout: 60000 }); console.log('finished after restart:', JSON.stringify(await st()));
// magic animation can be stopped
await p.evaluate(() => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); r.openLesson(r.CATS[2], 1, 1); document.querySelector('#modal').classList.remove('on'); r.editor.set('const c = spawn("crystal", 0, 0);\nonFrame((dt) => { c.turn += 10 * dt; });'); });
await p.click('#runBtn'); await wait(3500); console.log('magic:', await p.$eval('#runBtn', b => b.textContent)); await p.click('#runBtn'); await wait(300);
const t1 = await p.evaluate(() => window.__rc.cur.world.things[0].turn); await wait(800); const t2 = await p.evaluate(() => window.__rc.cur.world.things[0].turn); console.log('magic stopped:', t1 === t2, await p.$eval('#runBtn', b => b.textContent));
console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
