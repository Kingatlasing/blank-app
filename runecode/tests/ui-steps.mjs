const wait = ms => new Promise(r => setTimeout(r, ms));
const setCode = (p, code) => p.evaluate(c => { const ta = document.querySelector('textarea'); ta.value = c; ta.dispatchEvent(new Event('input')); }, code);
export default async function (p, shot) {
  await p.evaluate(() => { window.__rc.P.d.speed = 4; });
  const only = process.env.ONLY || 'path,lab,magic,duel,build';
  if (only.includes('path')) {
    await p.click('[data-cat="path"]'); await wait(500); await shot('path');
    await p.click('[data-l="0,0"]'); await wait(800); await shot('intro');
    await p.click('#go'); await wait(400); await shot('lesson');
    await setCode(p, 'hero.move();\nhero.move();\nhero.move();\nhero.move();');
    await p.click('#runBtn'); await p.waitForSelector('#modal.on', { timeout: 30000 }); await wait(800); await shot('win');
    await p.evaluate(() => { document.querySelector('#modal #next').click(); }); await wait(600); await p.click('#go'); await wait(300);
    await setCode(p, 'hero.move();\nhero.turnLeft();\nhero.move();'); await p.click('#runBtn'); await wait(3500); await shot('fail');
    // a random-board lesson mid-run
    await p.evaluate(() => { const r = window.__rc; r.openLesson(r.CATS[0], 3, 2); }); await wait(700); await p.click('#go'); await wait(300); await shot('maze');
    await setCode(p, 'while (!hero.isAtGoal()) {\n  if (hero.isPathClear()) {\n    hero.move();\n  } else {\n    hero.turnLeft();\n    if (!hero.isPathClear()) {\n      hero.turnRight();\n      hero.turnRight();\n    }\n  }\n}');
    await p.click('#runBtn'); await wait(3000); await shot('maze-run');
  }
  if (only.includes('lab')) {
    await p.evaluate(() => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); r.openLesson(r.CATS[1], 2, 0); }); await wait(700); await p.click('#go'); await wait(300); await shot('lab');
    await setCode(p, 'function triple(n) {\n  return n * 2;\n}'); await p.click('#runBtn'); await wait(2500); await shot('lab-fail');
  }
  if (only.includes('magic')) {
    await p.evaluate(() => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); r.openLesson(r.CATS[2], 0, 5); }); await wait(700); await p.click('#go'); await wait(300);
    await setCode(p, 'for (let i = 0; i < 12; i++) {\n  const a = i / 12 * Math.PI * 2;\n  spawn("boulder", Math.cos(a) * 5, Math.sin(a) * 5);\n}\nconst d = spawn("dragon", 0, 0);\nd.say("Hi!");\nonFrame((dt, t) => { d.y = 1 + Math.sin(t * 2); });'); await p.click('#runBtn'); await wait(2500); await shot('magic');
  }
  if (only.includes('duel')) {
    await p.evaluate(() => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); r.startDuel(r.DUELS[2]); }); await wait(1200); await shot('duel');
    await p.click('.opt'); await wait(1500); await shot('duel-ans');
  }
  if (only.includes('build')) {
    for (let bi = 0; bi < 5; bi++) {
      await p.evaluate(bi => { const r = window.__rc; document.querySelector('#modal').classList.remove('on'); const B = r.BUILDS[bi]; for (const s of B.steps) r.P.d.stars[s.id] = 3; r.P.d.code['build:' + B.id] = B.steps.map(s => s.solution).join('\n\n'); r.openStep(B, B.steps.length - 1); }, bi); await wait(600);
      if (bi === 0) await shot('build-step');
      await p.evaluate(() => { document.querySelector('#modal').classList.remove('on'); window.__rc.playBuild(); }); await wait(2500);
      // poke the game a bit
      const box = await p.evaluate(() => { const r = document.querySelector('canvas.stage').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      await p.mouse.move(box.x, box.y); await p.mouse.down(); await p.mouse.move(box.x + 60, box.y + 10, { steps: 5 }); await wait(400); await p.mouse.up(); await wait(2500);
      await shot('game' + bi);
    }
  }
}
