// Painted art generated with ChatGPT. Everything degrades gracefully to the code-drawn art if a file is missing.
export const ART = { devil: null, trinkets: null, ready: false };
function load(src) {
  return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}
export async function loadArt() {
  const [d, t] = await Promise.all([load('art/devil-moods.jpg'), load('art/trinkets.jpg')]);
  ART.devil = d; ART.trinkets = t; ART.ready = true;
  return ART;
}
const MOOD_IDX = { grin: 0, laugh: 1, angry: 2 };
// draw one Devil panel (3 panels side by side) into a box, cover-fit
export function drawDevilPanel(g, mood, x, y, w, h, zoom = 1) {
  const im = ART.devil; if (!im) return false;
  const pw = im.width / 3, ph = im.height, i = MOOD_IDX[mood] ?? 0;
  const s = Math.max(w / pw, h / ph) * zoom; const dw = pw * s, dh = ph * s;
  g.drawImage(im, i * pw, 0, pw, ph, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  return true;
}
const iconCache = {};
// trinket icon by index in the 7x4 sheet, returned as a canvas
export function trinketIcon(idx, size = 160) {
  if (!ART.trinkets || idx < 0 || idx >= 28) return null;
  const key = idx + ':' + size; if (iconCache[key]) return iconCache[key];
  const im = ART.trinkets, cw = im.width / 7, ch = im.height / 4;
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  g.drawImage(im, (idx % 7) * cw, Math.floor(idx / 7) * ch, cw, ch, 0, 0, size, size);
  // soft round vignette so icons float on dark UI
  const gr = g.createRadialGradient(size / 2, size / 2, size * 0.32, size / 2, size / 2, size * 0.52);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, 0, size, size); g.globalCompositeOperation = 'source-over';
  return (iconCache[key] = c);
}
export function trinketURL(idx, size = 120) { const c = trinketIcon(idx, size); return c ? c.toDataURL('image/png') : null; }
