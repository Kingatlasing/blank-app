import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://127.0.0.1:8765/runecode/index.html?debug', { waitUntil: 'load' });
await p.waitForFunction(() => window.__rc && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
// locks
await p.click('[data-cat="lab"]'); await wait(300); console.log('lock toast:', await p.$eval('#toast', e => e.textContent));
// chip inserts
await p.evaluate(() => { const r = window.__rc; r.openLesson(r.CATS[0], 1, 0); document.querySelector('#modal').classList.remove('on'); r.editor.set(''); });
const chip = async t => p.evaluate(t => { const c = [...document.querySelectorAll('#chips .chip')].find(c => c.dataset.t.startsWith(t)); c.click(); }, t);
await chip('for'); await chip('hero.move'); await chip('hero.move');
console.log('after chips:\n' + await p.evaluate(() => window.__rc.editor.value) + '\n---caret ' + await p.evaluate(() => window.__rc.editor.ta.selectionStart));
await p.evaluate(() => { const r = window.__rc; r.editor.set('hero.move();'); r.editor.ta.setSelectionRange(12, 12); });
await chip('hero.move'); console.log('append:\n' + await p.evaluate(() => window.__rc.editor.value));
// hint flow
await p.click('#hintBtn'); await wait(200); await p.click('#next'); await wait(200); console.log('hint shown:', await p.$$eval('.hint', h => h.length)); await p.click('#close');
// duel win
await p.evaluate(() => { const r = window.__rc; r.startDuel(r.DUELS[0]); });
for (let i = 0; i < 8; i++) { const done = await p.evaluate(() => { const q = window.__rc.cur && document.querySelector('.qcard'); if (document.querySelector('#modal.on')) return true; const opts = [...document.querySelectorAll('.opt')]; if (!opts.length) return false; return false; }); if (done) break;
  // answer correctly using the hidden question data
  await p.evaluate(() => { const D = window.__rc.DUELS[0]; const qtext = document.querySelector('.qcard .q').textContent; const code = (document.querySelector('.qcard pre') || {}).textContent || ''; const q = D.qs.find(q => q.q === qtext && (q.code || '') + '\n' === (code || '\n') || q.q === qtext && code.startsWith(q.code.split('\n')[0])); const btn = [...document.querySelectorAll('.opt')].find(b => +b.dataset.i === q.a); btn.click(); }); await wait(1600); }
await wait(800); console.log('duel result:', await p.$eval('#modal', m => m.textContent.slice(0, 60)));
// build error routing
await p.evaluate(() => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); const B = r.BUILDS[1]; for (const s of B.steps) r.P.d.stars[s.id] = 3; r.P.d.code['build:' + B.id] = B.steps.map(s => s.solution).join('\n\n').replace('return { x: head.x, y: head.y - 1 };', 'return 5;'); r.openStep(B, 5); document.querySelector('#modal').classList.remove('on'); r.playBuild(); window.__rc.game.turn('up'); });
await wait(4000); console.log('after error body:', await p.evaluate(() => document.body.className), '|', await p.$eval('#console', c => c.textContent.slice(0, 160)));
console.log(errs.length ? errs.join('\n') : 'no page errors'); await b.close();
