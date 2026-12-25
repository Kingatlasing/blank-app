// A phone-friendly code editor: coloured code, line numbers, the running line lit up, and a chip bar that types for you.
const KW = /\b(let|const|var|function|return|if|else|for|while|do|of|in|new|class|this|true|false|null|undefined|break|continue|try|catch|finally|throw|typeof|constructor)\b/;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function highlight(code) {
  const re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|\b(\d+(?:\.\d+)?)\b|\b(let|const|var|function|return|if|else|for|while|do|of|in|new|class|this|true|false|null|undefined|break|continue|try|catch|finally|throw|typeof|constructor)\b|\b(hero|console|Math|spawn|onFrame|onTap|random|sky|JSON)\b|(\w+)(?=\s*\()/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) { out += esc(code.slice(last, m.index)); const t = esc(m[0]); out += m[1] ? `<i class="c">${t}</i>` : m[2] ? `<i class="s">${t}</i>` : m[3] ? `<i class="n">${t}</i>` : m[4] ? `<i class="k">${t}</i>` : m[5] ? `<i class="o">${t}</i>` : `<i class="f">${t}</i>`; last = m.index + m[0].length; }
  return out + esc(code.slice(last)) + '\n';
}
export class Editor {
  constructor(host) {
    host.innerHTML = `<div class="ed"><div class="gut"></div><div class="edin"><pre class="hl" aria-hidden="true"></pre><div class="lineHi"></div><div class="errHi"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" inputmode="text"></textarea></div></div>`;
    this.el = host.querySelector('.ed'); this.ta = host.querySelector('textarea'); this.hl = host.querySelector('.hl'); this.gut = host.querySelector('.gut');
    this.lineHi = host.querySelector('.lineHi'); this.errHi = host.querySelector('.errHi'); this.history = []; this.onChange = null;
    this.ta.addEventListener('input', () => { this.render(); this.clearMarks(); this.onChange && this.onChange(); });
    this.ta.addEventListener('scroll', () => this.sync());
    this.ta.addEventListener('keydown', e => this.key(e));
    this.ta.addEventListener('beforeinput', () => this.snap());
  }
  snap() { const v = this.ta.value; if (this.history[this.history.length - 1] !== v) { this.history.push(v); if (this.history.length > 80) this.history.shift(); } }
  undo() { if (!this.history.length) return; let v = this.history.pop(); if (v === this.ta.value && this.history.length) v = this.history.pop(); this.set(v, true); }
  get value() { return this.ta.value; }
  set(code, keepHistory) { if (!keepHistory) this.history = []; this.ta.value = code; this.render(); this.clearMarks(); }
  render() { this.hl.innerHTML = highlight(this.ta.value); const n = this.ta.value.split('\n').length; let g = ''; for (let i = 1; i <= n; i++) g += i + '\n'; this.gut.textContent = g; this.sync(); }
  sync() { this.hl.style.transform = `translate(${-this.ta.scrollLeft}px, ${-this.ta.scrollTop}px)`; this.gut.style.transform = `translateY(${-this.ta.scrollTop}px)`; this.lineHi.style.transform = this.errHi.style.transform = `translateY(${-this.ta.scrollTop}px)`; }
  lh() { return parseFloat(getComputedStyle(this.ta).lineHeight) || 24; }
  showLine(n) { if (!n) { this.lineHi.style.display = 'none'; return; } this.lineHi.style.display = 'block'; this.lineHi.style.top = (8 + (n - 1) * this.lh()) + 'px'; this.scrollTo(n); }
  showError(n) { if (!n) { this.errHi.style.display = 'none'; return; } this.errHi.style.display = 'block'; this.errHi.style.top = (8 + (n - 1) * this.lh()) + 'px'; this.scrollTo(n); }
  scrollTo(n) { const y = (n - 1) * this.lh(); const h = this.ta.clientHeight; if (y < this.ta.scrollTop || y > this.ta.scrollTop + h - 2 * this.lh()) { this.ta.scrollTop = Math.max(0, y - h / 3); this.sync(); } }
  clearMarks() { this.showLine(0); this.showError(0); }
  // insert text at the cursor; "|" inside a snippet would be awkward, so the cursor goes to the first empty spot
  insert(text) {
    this.snap(); const ta = this.ta; const s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    const lineStart = v.lastIndexOf('\n', s - 1) + 1; const indent = (v.slice(lineStart, s).match(/^\s*/) || [''])[0];
    let t = text; const block = t.includes('\n'); if (block) t = t.replace(/\n/g, '\n' + indent);
    // whole-line snippets go on their own line
    const onlySpaces = /^\s*$/.test(v.slice(lineStart, s)); const statement = /;$|\}$/.test(text.trim()) || block;
    let pre = ''; if (statement && !onlySpaces) { pre = '\n' + indent; }
    let after = ''; if (statement && v[e] !== '\n' && v.slice(e).trim()) after = '\n' + indent;
    const ins = pre + t + after; ta.value = v.slice(0, s) + ins + v.slice(e);
    let caret = s + ins.length - after.length;
    const hole = ins.search(/\(\)(?=\s*\{)|\(\s*\)$|\(\);?$/); // empty () to fill in
    if (/^(if|while|else if| else if)/.test(text.trim()) || /^\s*else if/.test(text)) { const p = ins.indexOf('()'); if (p >= 0) caret = s + p + 1; }
    else if (block) { const p = ins.indexOf('\n' + indent + '  \n'); if (p >= 0) caret = s + p + indent.length + 3; }
    else if (/\(\);?$/.test(text) && /say|log|walk/.test(text)) { const p = ins.lastIndexOf('()'); caret = s + p + 1; }
    void hole; ta.setSelectionRange(caret, caret); this.render(); this.clearMarks(); this.onChange && this.onChange();
  }
  key(e) {
    const ta = this.ta; const s = ta.selectionStart, v = ta.value;
    if (e.key === 'Tab') { e.preventDefault(); this.insertRaw('  '); return; }
    if (e.key === 'Enter') { e.preventDefault(); const ls = v.lastIndexOf('\n', s - 1) + 1; let ind = (v.slice(ls, s).match(/^\s*/) || [''])[0]; const prev = v[s - 1]; if (prev === '{') { const next = v[ta.selectionEnd]; if (next === '}') { this.insertRaw('\n' + ind + '  \n' + ind, ind.length + 3); return; } ind += '  '; } this.insertRaw('\n' + ind); return; }
    if (e.key === '}' ) { const ls = v.lastIndexOf('\n', s - 1) + 1; if (/^\s+$/.test(v.slice(ls, s)) && v.slice(ls, s).length >= 2) { e.preventDefault(); this.snap(); ta.value = v.slice(0, s - 2) + '}' + v.slice(ta.selectionEnd); ta.setSelectionRange(s - 1, s - 1); this.render(); this.onChange && this.onChange(); } }
  }
  insertRaw(t, caretFromStart) { this.snap(); const ta = this.ta; const s = ta.selectionStart, e = ta.selectionEnd; ta.value = ta.value.slice(0, s) + t + ta.value.slice(e); const c = s + (caretFromStart ?? t.length); ta.setSelectionRange(c, c); this.render(); this.clearMarks(); this.onChange && this.onChange(); }
  // iPhone keeps drawing the cursor where the box used to be after the layout moves; setting the selection again redraws it in the right place
  nudge() { const ta = this.ta; if (document.activeElement !== ta) return; const s = ta.selectionStart, e = ta.selectionEnd, top = ta.scrollTop, left = ta.scrollLeft, dir = ta.selectionDirection; try { ta.setSelectionRange(s === 0 ? 1 : s - 1, s === 0 ? 1 : s - 1); ta.setSelectionRange(s, e, dir); } catch (x) {} ta.scrollTop = top; ta.scrollLeft = left; this.sync(); }
  focus() { this.ta.focus(); }
}
