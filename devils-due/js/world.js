// Builds the rooms: the crash site (intro + duel) and the Brimstone casino in Hell.
import * as THREE from 'three';
import { brickTex, metalTex, floorTex, wetGroundTex, neonTex, drawDevilHead, CRT, textTex } from './textures.js';

export const ALLEY_X = 0, ALLEY_Y = 60; // the crash site sits directly above the casino: you fall straight down into it

export function makeDevil() {
  const g = new THREE.Group();
  const suit = new THREE.MeshBasicMaterial({ color: 0x040202 });
  const skin = new THREE.MeshStandardMaterial({ color: 0x5a0c08, roughness: 0.6 });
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

// One room, Trust Your Gut style: you sit at a single machine. The Devil deals from across the table,
// his TV hangs behind him, the trinket wall + bell is on your left and the Coffer on your right.
export function buildHell(G) {
  const hell = new THREE.Group(); G.scene.add(hell); G.hell = hell;
  const brick = brickTex(), metal = metalTex('#3b3d33');
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: floorTex(), roughness: 0.85 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = -1; floor.receiveShadow = true; hell.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ map: brick, roughness: 0.9 });
  [[0, 3.5, -5.6, 0, 10], [0, 3.5, 4.2, Math.PI, 10], [-4.6, 3.5, -0.7, Math.PI / 2, 10], [4.6, 3.5, -0.7, -Math.PI / 2, 10]].forEach(([x, y, z, r, w]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 7), wallM); m.position.set(x, y, z); m.rotation.y = r; hell.add(m);
  });
  // ceiling only visible from below (so the camera can fall in through it)
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ color: 0x0a0605, side: THREE.BackSide }));
  ceil.rotation.x = -Math.PI / 2; ceil.position.set(0, 7, -0.7); hell.add(ceil);
  const pipeM = new THREE.MeshStandardMaterial({ map: metal, metalness: 0.6, roughness: 0.5 });
  for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 9.2, 10), pipeM); p.rotation.z = Math.PI / 2; p.position.set(0, 5.8 + i * 0.28, -5.4 + (i % 2) * 0.08); hell.add(p); }
  for (const x of [-4.45, 4.45]) for (const z of [-4, 2.5]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 7, 8), pipeM); p.position.set(x, 3.5, z); hell.add(p); }

  hell.add(new THREE.AmbientLight(0x5a3a30, 1.1));
  hell.add(new THREE.HemisphereLight(0x7a3a2a, 0x100404, 0.5));
  const key = new THREE.SpotLight(0xffd2a8, 28, 10, 0.6, 0.5, 1.3); key.position.set(0, 5.5, 0.4); key.target.position.set(0, 0.9, 0); hell.add(key); hell.add(key.target);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0005;
  const lamp = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.4, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2a24, side: THREE.DoubleSide, metalness: 0.6 }));
  lamp.position.set(0, 5.65, 0.4); hell.add(lamp);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.2), new THREE.MeshBasicMaterial({ color: 0x111111 })); cord.position.set(0, 6.4, 0.4); hell.add(cord);

  // the Devil's TV, behind the dealer
  G.crt = new CRT(512, 384);
  const crtG = new THREE.Group(); crtG.position.set(0, 4.1, -5.0); hell.add(crtG);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.3, 1.0), new THREE.MeshStandardMaterial({ map: metalTex('#33352c'), metalness: 0.5, roughness: 0.6 }));
  crtG.add(frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.95), new THREE.MeshBasicMaterial({ map: G.crt.tex })); screen.position.z = 0.51; crtG.add(screen);
  const chainM = new THREE.MeshStandardMaterial({ color: 0x55554a, metalness: 0.9, roughness: 0.4 });
  for (const x of [-1.1, 1.1]) { const ch = chain(14, chainM); ch.position.set(x, 2.4, 0); crtG.add(ch); }
  const crtLight = new THREE.PointLight(0xff4a2a, 5, 8, 1.6); crtLight.position.set(0, 3.8, -3.6); hell.add(crtLight); G.crtLight = crtLight;
  G.vaultPanel = textTex(['HOUSE VAULT', '50,000,000'], { w: 512, h: 128, bg: '#1a0805', color: '#ffb02a', font: '700 44px Oswald' });
  const vp = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), new THREE.MeshBasicMaterial({ map: G.vaultPanel.tex })); vp.position.set(3.0, 4.6, -5.5); hell.add(vp);

  // dealer spot (the Devil stands here)
  G.dealerSpot = new THREE.Vector3(0, 0, -1.7);
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0x1a0c08, roughness: 0.7 })); dais.position.set(0, 0.06, -1.8); hell.add(dais);

  // The Coffer, on your right
  const coffer = new THREE.Group(); coffer.position.set(3.7, 0, -0.2); coffer.rotation.y = -Math.PI / 2; hell.add(coffer); G.coffer = coffer;
  const cbody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 0.9), new THREE.MeshStandardMaterial({ map: metalTex('#3a3c32'), metalness: 0.5, roughness: 0.6 }));
  cbody.position.y = 0.8; coffer.add(cbody);
  G.cofferPanel = textTex(['TITHE', '0 / 0'], { w: 512, h: 256 });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({ map: G.cofferPanel.tex })); panel.position.set(0, 1.18, 0.46); coffer.add(panel);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 0.12), new THREE.MeshStandardMaterial({ map: textTex(['▼  PAY  ▼'], { w: 512, h: 128, bg: '#2a2410', color: '#e9b949', font: '700 70px Oswald', scan: false }).tex }));
  slot.position.set(0, 0.55, 0.48); coffer.add(slot);
  G.cofferHit = cbody;
  G.cofferView = { pos: new THREE.Vector3(1.3, 1.75, 0.9), look: new THREE.Vector3(3.7, 1.05, -0.2) };

  // The trinket wall + bell, on your left
  const wall = new THREE.Group(); wall.position.set(-4.5, 0, -0.6); wall.rotation.y = Math.PI / 2; hell.add(wall); G.trinketWall = wall;
  { const wl = new THREE.PointLight(0xffd0a0, 6, 6, 1.6); wl.position.set(0, 2.2, 1.6); wall.add(wl); const wl2 = new THREE.PointLight(0xff8060, 3, 5, 1.6); wl2.position.set(0, 0.9, 1.4); wall.add(wl2); }
  const board = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.3, 0.08), new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.85 }));
  board.position.set(0, 2.35, 0.05); wall.add(board);
  const holeM = new THREE.MeshBasicMaterial({ color: 0x120a06 });
  for (let i = 0; i < 16; i++) for (let j = 0; j < 10; j++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.012, 6), holeM); h.position.set(-1.6 + i * 0.213, 1.3 + j * 0.22, 0.095); wall.add(h); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.6), new THREE.MeshBasicMaterial({ map: neonTex("MAMMON'S WALL", '#ffcf3a'), transparent: true }));
  sign.position.set(0, 3.8, 0.12); wall.add(sign);
  G.wallSlots = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const p = new THREE.Vector3(-1.2 + c * 0.8, 2.95 - r * 1.05, 0.12);
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), chainM); hook.position.copy(p).add(new THREE.Vector3(0, 0.33, 0)); hook.rotation.z = Math.PI; wall.add(hook);
    G.wallSlots.push({ pos: p, group: null });
  }
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 0.7), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.8 }));
  counter.position.set(0, 0.5, 0.55); wall.add(counter);
  G.bellSpot = { parent: wall, pos: new THREE.Vector3(0.75, 1.0, 0.6) };
  G.servicesSpot = { parent: wall, pos: new THREE.Vector3(-0.6, 1.0, 0.6) };
  const wl = new THREE.PointLight(0xffd68a, 3, 4); wl.position.set(-3.2, 3.2, -0.6); hell.add(wl);
  G.wallView = { pos: new THREE.Vector3(-1.5, 2.0, 0.9), look: new THREE.Vector3(-4.5, 1.95, -0.6) };
  G.devilView = { pos: new THREE.Vector3(0, 1.75, 1.2), look: new THREE.Vector3(0, 2.05, -2.5) };

  // NO EXIT neon on the back wall
  const ne = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: neonTex('NO EXIT', '#ff3a22'), transparent: true }));
  ne.position.set(-3.0, 4.6, -5.55); hell.add(ne);
  const neL = new THREE.PointLight(0xff3a22, 3, 6); neL.position.set(-3, 4.4, -5); hell.add(neL);

  // braziers
  G.flames = [];
  for (const [x, z] of [[-3.6, -4.6], [3.6, -4.6], [-3.9, 3.2], [3.9, 3.2]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); hell.add(b);
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 1.2, 8), pipeM); stand.position.y = 0.6; b.add(stand);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.25, 0.3, 12), pipeM); bowl.position.y = 1.3; b.add(bowl);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    fl.position.y = 1.85; b.add(fl);
    const fl2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe05a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    fl2.position.y = 1.7; b.add(fl2);
    const l = new THREE.PointLight(0xff6a2a, 3.5, 7, 1.8); l.position.y = 2.1; b.add(l);
    G.flames.push({ fl, fl2, l, ph: Math.random() * 10 });
  }
  // embers (also fill the shaft you fall down)
  const n = 360, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 9; pos[i * 3 + 1] = Math.random() * 60; pos[i * 3 + 2] = (Math.random() - 0.5) * 9 - 0.7; }
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  G.embers = new THREE.Points(eg, new THREE.PointsMaterial({ color: 0xff7a2a, size: 0.05, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  hell.add(G.embers);
  return hell;
}

export function buildAlley(G) {
  const a = new THREE.Group(); a.position.set(ALLEY_X, ALLEY_Y, 0); G.scene.add(a); G.alley = a;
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
  G.match = new THREE.PointLight(0xffa040, 0, 4); G.match.position.set(0.3, 1.5, -1.0); a.add(G.match);
  a.visible = false;
  return a;
}
