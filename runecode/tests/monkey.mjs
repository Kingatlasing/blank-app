// taps random visible buttons at phone size and reports errors and dead ends
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport({ width: 430, height: 932, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('response', r => r.status() >= 400 && errs.push('HTTP ' + r.status() + ' ' + r.url()));
await p.goto('http://127.0.0.1:8765/runecode/index.html?all&debug', { waitUntil: 'load' });
await p.waitForFunction(() => window.__rc && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
let stuck = 0;
for (let i = 0; i < +(process.argv[2] || 250); i++) {
  const n = await p.evaluate(() => { const vis = [...document.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); const st = getComputedStyle(b); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && st.visibility !== 'hidden' && !b.disabled && !b.closest('.hidden') && b.offsetParent; }); const skip = vis.filter(b => !['sReset', 'yes'].includes(b.id)); if (!skip.length) return 0; const b = skip[(Math.random() * skip.length) | 0]; b.click(); return skip.length; });
  if (!n) { stuck++; if (stuck > 5) { errs.push('no buttons at step ' + i + ' body=' + await p.evaluate(() => document.body.className)); break; } } else stuck = 0;
  await new Promise(r => setTimeout(r, 120));
}
console.log(errs.length ? [...new Set(errs)].join('\n') : 'monkey: no errors'); await b.close();
