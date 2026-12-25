// Taps on characters in the coloured code and checks the text cursor lands right there.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const wait = ms => new Promise(r => setTimeout(r, ms));
const land = process.argv[2] === 'landscape';
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage(); await p.setViewport(land ? { width: 932, height: 430, deviceScaleFactor: 3, isMobile: true, hasTouch: true } : { width: 430, height: 932, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await p.goto('http://127.0.0.1:8765/runecode/index.html?all&debug', { waitUntil: 'load' });
await p.waitForFunction(() => window.__rc && document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
await p.evaluate(() => { const r = window.__rc; r.openLesson(r.CATS[1], 2, 0); document.querySelector('#modal').classList.remove('on'); });
const long = 'const message = "this is a very long line of text that keeps going past the right edge of a phone screen";';
const code = ['function triple(n) {', '  return n * 3;', '}', long, ...Array.from({ length: 30 }, (_, i) => `console.log(${i} + "x" + ${i * 7});`), 'let last = 42;'].join('\n');
await p.evaluate(c => { const r = window.__rc; r.editor.set(c); }, code);
// index -> point on screen in the coloured layer
const pointFor = (i) => p.evaluate(i => { const pre = document.querySelector('.ed pre'); const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT); let n, k = 0; while ((n = walker.nextNode())) { if (k + n.length > i) { const rg = document.createRange(); rg.setStart(n, i - k); rg.setEnd(n, i - k + 1); const r = rg.getBoundingClientRect(); return { x: r.left + r.width * 0.25, y: r.top + r.height / 2, vis: r.width > 0 }; } k += n.length; } return null; }, i);
let bad = 0, n = 0;
async function check(label, idx) {
  const pt = await pointFor(idx); if (!pt) return;
  const ta = await p.evaluate(() => { const r = document.querySelector('.ed textarea').getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; });
  if (pt.x < ta.l || pt.x > ta.r - 4 || pt.y < ta.t || pt.y > ta.b - 4) return; // not on screen right now
  await p.touchscreen.tap(pt.x, pt.y); await wait(120);
  const got = await p.evaluate(() => document.querySelector('.ed textarea').selectionStart);
  n++; if (got !== idx) { bad++; console.log(`MISS ${label}: tapped char ${idx} (${JSON.stringify(code[idx])}), cursor went to ${got} (${JSON.stringify(code.slice(got, got + 6))})`); }
}
const at = s => code.indexOf(s);
await check('line 1 start', 0); await check('return', at('return')); await check('n * 3', at('3;')); await check('long line', at('very')); await check('line 10', at('console.log(5'));
// scroll down and across
await p.evaluate(() => { const ta = document.querySelector('.ed textarea'); ta.scrollTop = 300; ta.dispatchEvent(new Event('scroll')); }); await wait(150);
await check('after scroll', at('console.log(20')); await check('after scroll 2', at('+ 154'));
await p.evaluate(() => { const ta = document.querySelector('.ed textarea'); ta.scrollTop = 0; ta.scrollLeft = 260; ta.dispatchEvent(new Event('scroll')); }); await wait(150);
await check('scrolled right', at('edge')); await check('scrolled right 2', at('right edge') + 2);
// typing goes where the cursor is
await p.evaluate(() => { const ta = document.querySelector('.ed textarea'); ta.scrollLeft = 0; ta.scrollTop = 0; ta.dispatchEvent(new Event('scroll')); }); await wait(100);
const pt = await pointFor(at('3;')); await p.touchscreen.tap(pt.x, pt.y); await wait(100); await p.keyboard.type('9');
const line2 = await p.evaluate(() => window.__rc.editor.value.split('\n')[1]); console.log('after typing 9 at the 3:', JSON.stringify(line2));
const metrics = await p.evaluate(() => { const ta = document.querySelector('.ed textarea'), pre = document.querySelector('.ed pre'); const a = getComputedStyle(ta), c = getComputedStyle(pre); return ['fontSize', 'lineHeight', 'fontFamily', 'paddingLeft', 'paddingTop', 'letterSpacing'].map(k => `${k}: ${a[k]} | ${c[k]}`).join('\n'); });
console.log(metrics); console.log(`${n - bad}/${n} taps landed right`); await b.close();
