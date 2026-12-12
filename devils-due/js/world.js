// Builds the rooms: the crash site (intro + duel) and the Brimstone casino in Hell.
import * as THREE from 'three';
import { brickTex, metalTex, floorTex, wetGroundTex, neonTex, drawDevilHead, CRT, textTex } from './textures.js';

export const ALLEY_X = 200;

export function makeDevil() {
  const g = new THREE.Group();
  const suit = new THREE.MeshStandardMaterial({ color: 0x070404, roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xb8261a, roughness: 0.45 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.75, 16), suit); torso.position.y = 1.2; g.add(torso);
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), suit); shoulders.scale.set(1.25, 0.45, 0.8); shoulders.position.y = 1.55; g.add(shoulders);
  const shirt = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.4), new THREE.MeshStandardMaterial({ color: 0x8a0c08 })); shirt.position.set(0, 1.38, 0.205); g.add(shirt);
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.85, 12), suit); legs.position.y = 0.42; g.add(legs);
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.62, 8), suit); arm.position.set(sx * 0.34, 1.25, 0.08); arm.rotation.x = -0.6; arm.rotation.z = sx * 0.15; g.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), skin); hand.position.set(sx * 0.37, 1.02, 0.32); g.add(hand);
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 8), skin); neck.position.y = 1.62; g.add(neck);
  // face: a puppet-like curved plate with the painted face
  const c = document.createElement('canvas'); c.width = 512; c.height = 640; const cg = c.getContext('2d');
  drawDevilHead(cg, 256, 380, 200, 'grin', 0);
  const ft = new THREE.CanvasTexture(c); ft.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.85, 24, 1, true, -0.75, 1.5), new THREE.MeshStandardMaterial({ map: ft, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.5 }));
  face.position.set(0, 1.85, -0.12); g.add(face);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), skin); skull.position.set(0, 1.86, 0); skull.scale.set(1, 1.15, 0.9); g.add(skull);
  // glowing eyes
  const eyeM = new THREE.MeshBasicMaterial({ color: 0xffd34d });
  const eyes = []; for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), eyeM); e.position.set(sx * 0.065, 1.92, 0.205); g.add(e); eyes.push(e); }
  g.userData.oldHead = [face, skull, neck, shoulders, ...eyes];
  const light = new THREE.PointLight(0xff3a1a, 2.5, 4, 2); light.position.set(0, 1.9, 0.6); g.add(light);
  g.userData.face = face; g.userData.faceCanvas = c; g.userData.faceTex = ft; g.userData.light = light;
  g.userData.setMood = (mood, mouth = 0) => { cg.clearRect(0, 0, 512, 640); drawDevilHead(cg, 256, 380, 200, mood, mouth); ft.needsUpdate = true; };
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function chain(len, mat) {
  const g = new THREE.Group(); const geo = new THREE.TorusGeometry(0.05, 0.014, 6, 12);
  for (let i = 0; i < len; i++) { const l = new THREE.Mesh(geo, mat); l.position.y = -i * 0.085; l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.scale.y = 1.4; g.add(l); }
  return g;
}

export function buildHell(G) {
  const hell = new THREE.Group(); G.scene.add(hell); G.hell = hell;
  const brick = brickTex(), metal = metalTex('#3b3d33');
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshStandardMaterial({ map: floorTex(), roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; hell.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ map: brick, roughness: 0.9 });
  const walls = [[0, 3.5, -9.5, 0], [0, 3.5, 12, Math.PI], [-10, 3.5, 1, Math.PI / 2], [10, 3.5, 1, -Math.PI / 2]];
  walls.forEach(([x, y, z, r]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(26, 7), wallM); w.position.set(x, y, z); w.rotation.y = r; hell.add(w); });
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshStandardMaterial({ color: 0x0a0605 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = 7; hell.add(ceil);
  // pipes
  const pipeM = new THREE.MeshStandardMaterial({ map: metal, metalness: 0.6, roughness: 0.5 });
  for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 20, 10), pipeM); p.rotation.z = Math.PI / 2; p.position.set(0, 5.6 + i * 0.32, -9.25 + (i % 2) * 0.1); hell.add(p); }
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 7, 8), pipeM); p.position.set(-9.7, 3.5, -6 + i * 4); hell.add(p); const q = p.clone(); q.position.x = 9.7; hell.add(q); }

  // lights
  hell.add(new THREE.AmbientLight(0x5a3a30, 1.3));
  hell.add(new THREE.HemisphereLight(0x7a3a2a, 0x100404, 0.6));
  const key = new THREE.DirectionalLight(0xffb08a, 0.7); key.position.set(3, 10, 6); hell.add(key);

  // CRT with the Devil
  G.crt = new CRT(512, 384);
  const crtG = new THREE.Group(); crtG.position.set(0, 4.3, -8.4); hell.add(crtG);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 1.2), new THREE.MeshStandardMaterial({ map: metalTex('#33352c'), metalness: 0.5, roughness: 0.6 }));
  crtG.add(frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.17), new THREE.MeshBasicMaterial({ map: G.crt.tex }));
  screen.position.z = 0.61; crtG.add(screen);
  const hazard = textTex(['////////////////'], { w: 512, h: 64, bg: '#1a1a12', color: '#e9b949', font: '700 60px Oswald', scan: false });
  const hz = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.15), new THREE.MeshBasicMaterial({ map: hazard.tex })); hz.position.set(0, -1.18, 0.61); crtG.add(hz);
  const chainM = new THREE.MeshStandardMaterial({ color: 0x55554a, metalness: 0.9, roughness: 0.4 });
  for (const x of [-1.2, 1.2]) { const ch = chain(18, chainM); ch.position.set(x, 2.7, 0); crtG.add(ch); }
  const crtLight = new THREE.PointLight(0xff4a2a, 6, 9, 1.6); crtLight.position.set(0, 4, -6.8); hell.add(crtLight); G.crtLight = crtLight;

  // The Coffer (tithe machine)
  const coffer = new THREE.Group(); coffer.position.set(0, 0, -7.4); hell.add(coffer); G.coffer = coffer;
  const cbody = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 0.9), new THREE.MeshStandardMaterial({ map: metalTex('#3a3c32'), metalness: 0.5, roughness: 0.6 }));
  cbody.position.y = 0.8; coffer.add(cbody);
  G.cofferPanel = textTex(['TITHE', '0 / 0'], { w: 512, h: 256 });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({ map: G.cofferPanel.tex })); panel.position.set(0, 1.18, 0.46); coffer.add(panel);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 0.12), new THREE.MeshStandardMaterial({ map: textTex(['▼  PAY  ▼'], { w: 512, h: 128, bg: '#2a2410', color: '#e9b949', font: '700 70px Oswald', scan: false }).tex }));
  slot.position.set(0, 0.55, 0.48); coffer.add(slot);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.02), new THREE.MeshBasicMaterial({ color: 0xff3a1a })); mouth.position.set(0, 0.74, 0.47); coffer.add(mouth);
  G.cofferHit = cbody; G.cofferView = { pos: new THREE.Vector3(0, 1.9, -4.9), look: new THREE.Vector3(0, 1.2, -7.4) };

  // The Pawn (market)
  const pawn = new THREE.Group(); pawn.position.set(-7.6, 0, -6.4); pawn.rotation.y = Math.PI / 4; hell.add(pawn); G.pawn = pawn;
  const wood = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.8 });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3, 1.1, 0.7), wood); counter.position.set(0, 0.55, 0.5); pawn.add(counter);
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 0.3), wood); back.position.set(0, 1.8, -0.6); pawn.add(back);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.3, 1.6), wood); roof.position.set(0, 3.5, 0); pawn.add(roof);
  for (const x of [-1.55, 1.55]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.4, 0.15), wood); p.position.set(x, 1.7, 0.75); pawn.add(p); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshBasicMaterial({ map: neonTex("MAMMON'S PAWN", '#ffcf3a'), transparent: true }));
  sign.position.set(0, 3.95, 0.3); pawn.add(sign);
  const bulbM = new THREE.MeshBasicMaterial({ color: 0xffd68a });
  for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), bulbM); b.position.set(-1.6 + i * 0.246, 3.66, 0.82); pawn.add(b); }
  G.pawnCages = [];
  const glassM = new THREE.MeshStandardMaterial({ color: 0x9fc8c0, transparent: true, opacity: 0.18, roughness: 0.05 });
  for (let i = 0; i < 4; i++) {
    const cg = new THREE.Group(); cg.position.set(-1.05 + i * 0.7, 2.25, -0.1); pawn.add(cg);
    const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 12, 1, true), glassM); cg.add(cage);
    const capT = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 12), chainM); capT.position.y = 0.27; cg.add(capT);
    const capB = capT.clone(); capB.position.y = -0.27; cg.add(capB);
    const ch = chain(6, chainM); ch.position.y = 0.8; cg.add(ch);
    const item = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffffff })); item.scale.setScalar(0.32); cg.add(item);
    G.pawnCages.push(item);
  }
  const pl = new THREE.PointLight(0x4ad8ff, 3, 5); pl.position.set(0, 2.6, 0.8); pawn.add(pl);
  G.pawnHit = counter; G.pawnHit2 = back;
  const pv = new THREE.Vector3(0, 2.0, 3.0), pt = new THREE.Vector3(0, 1.8, -0.2);
  G.pawnView = { pos: pawn.localToWorld(pv.clone()), look: pawn.localToWorld(pt.clone()) };

  // NO EXIT neon
  const ne = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ map: neonTex('NO EXIT', '#ff3a22'), transparent: true }));
  ne.position.set(9.9, 4.2, -2); ne.rotation.y = -Math.PI / 2; hell.add(ne);
  const neL = new THREE.PointLight(0xff3a22, 3, 7); neL.position.set(9, 4.2, -2); hell.add(neL);

  // braziers
  G.flames = [];
  for (const [x, z] of [[-8.5, 4], [8.5, 4], [-8.5, -3], [8.5, -6.5], [-3, 9], [3, 9]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); hell.add(b);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 1.2, 8), pipeM); stand.position.y = 0.6; b.add(stand);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.25, 0.3, 12), pipeM); bowl.position.y = 1.3; b.add(bowl);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    fl.position.y = 1.85; b.add(fl);
    const fl2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe05a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    fl2.position.y = 1.7; b.add(fl2);
    const l = new THREE.PointLight(0xff6a2a, 4, 8, 1.8); l.position.y = 2.1; b.add(l);
    G.flames.push({ fl, fl2, l, ph: Math.random() * 10 });
  }
  // embers
  const n = 260, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 20; pos[i * 3 + 1] = Math.random() * 7; pos[i * 3 + 2] = (Math.random() - 0.5) * 20; }
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  G.embers = new THREE.Points(eg, new THREE.PointsMaterial({ color: 0xff7a2a, size: 0.05, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  hell.add(G.embers);
  hell.visible = false;
  return hell;
}

export function addTableLight(G, x, z) {
  const s = new THREE.SpotLight(0xffd2a8, 18, 9, 0.55, 0.6, 1.4); s.position.set(x, 5.5, z); s.target.position.set(x, 0.9, z);
  G.hell.add(s); G.hell.add(s.target);
  const lamp = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.35, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2a24, side: THREE.DoubleSide, metalness: 0.6 }));
  lamp.position.set(x, 5.6, z); G.hell.add(lamp);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe8c0 })); bulb.position.set(x, 5.45, z); G.hell.add(bulb);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.4), new THREE.MeshBasicMaterial({ color: 0x111111 })); cord.position.set(x, 6.4, z); G.hell.add(cord);
  return s;
}

export function buildAlley(G) {
  const a = new THREE.Group(); a.position.x = ALLEY_X; G.scene.add(a); G.alley = a;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ map: wetGroundTex(), roughness: 0.25, metalness: 0.5 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; a.add(ground);
  const wm = new THREE.MeshStandardMaterial({ map: brickTex(), roughness: 0.9, color: 0x8a8a9a });
  for (const x of [-3.5, 3.5]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), wm); w.position.set(x, 4, -2); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; a.add(w); }
  a.add(new THREE.AmbientLight(0x2a3040, 0.7));
  // streetlight
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5, 8), new THREE.MeshStandardMaterial({ color: 0x222226, metalness: 0.7 })); pole.position.set(2.6, 2.5, -2.5); a.add(pole);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4), pole.material); arm.rotation.z = Math.PI / 2; arm.position.set(2.0, 4.95, -2.5); a.add(arm);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.25), pole.material); head.position.set(1.4, 4.9, -2.5); a.add(head);
  const bulb = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.18), new THREE.MeshBasicMaterial({ color: 0xffd9a0 })); bulb.rotation.x = Math.PI / 2; bulb.position.set(1.4, 4.83, -2.5); a.add(bulb);
  const sl = new THREE.SpotLight(0xffc890, 30, 12, 0.7, 0.5, 1.2); sl.position.set(1.4, 4.8, -2.5); sl.target.position.set(0.4, 0, -0.5); sl.castShadow = true; sl.shadow.mapSize.set(1024, 1024);
  a.add(sl); a.add(sl.target); G.streetLight = sl; G.streetBulb = bulb;
  // wrecked car (upside down)
  const carM = new THREE.MeshStandardMaterial({ color: 0x2a3a5a, metalness: 0.6, roughness: 0.4 });
  const car = new THREE.Group(); car.position.set(-1.6, 0, -4.5); car.rotation.set(Math.PI, 0.4, 0.1); a.add(car);
  const cb = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.6, 4), carM); cb.position.y = -0.55; car.add(cb);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 2), new THREE.MeshStandardMaterial({ color: 0x111418, metalness: 0.4, roughness: 0.2 })); cab.position.set(0, -0.1, -0.2); car.add(cab);
  for (const [x, z] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0x0a0a0a })); w.rotation.z = Math.PI / 2; w.position.set(x, -0.95, z); car.add(w); }
  const smoke = new THREE.PointLight(0xff4a1a, 3, 5); smoke.position.set(-1.6, 0.6, -3); a.add(smoke); G.carFire = smoke;
  // siren glow far away
  G.siren = new THREE.PointLight(0xff0000, 0, 30); G.siren.position.set(0, 3, -16); a.add(G.siren);
  // crate (duel table)
  const crate = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.1), new THREE.MeshStandardMaterial({ map: metalTex('#4a3420', false), roughness: 0.9 }));
  crate.position.set(0, 0.3, -0.35); a.add(crate); crate.receiveShadow = true;
  // rain
  const n = 1400, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 12; pos[i * 3 + 1] = Math.random() * 9; pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  G.rain = new THREE.Points(rg, new THREE.PointsMaterial({ color: 0x9ab0d0, size: 0.03, transparent: true, opacity: 0.6, depthWrite: false })); a.add(G.rain);
  // the devil
  G.devil = makeDevil(); G.devil.position.set(0, 0, -1.45); G.devil.visible = false; a.add(G.devil);
  G.match = new THREE.PointLight(0xffa040, 0, 4); G.match.position.set(0.3, 1.5, -1.0); a.add(G.match);
  a.visible = false;
  return a;
}
