// headless phone-size check: node tests/ui.mjs [portrait|landscape]
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const land = process.argv[2] === 'landscape';
const b = await puppeteer.launch({ args: [...chromium.args, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], executablePath: await chromium.executablePath(), headless: true });
const p = await b.newPage();
await p.setViewport(land ? { width: 932, height: 430, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 430, height: 932, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errs = []; p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ' ' + m.text()); });
await p.goto('http://127.0.0.1:8765/runecode/index.html?all&debug', { waitUntil: 'load' });
await p.waitForFunction(() => document.querySelector('#load').classList.contains('hidden'), { timeout: 90000 });
const tag = land ? 'L' : 'P'; const shot = async n => p.screenshot({ path: `/tmp/shots/${tag}-${n}.png` });
await new Promise(r => setTimeout(r, 1500)); await shot('home');
globalThis.__p = p; globalThis.__shot = shot; globalThis.__errs = errs;
const steps = (await import('./ui-steps.mjs')).default; await steps(p, shot);
console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
