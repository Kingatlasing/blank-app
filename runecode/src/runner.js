// Runs the player's JavaScript safely: friendly syntax errors with line numbers, a guard so loops can't run forever,
// and a marker on every statement so the editor can light up the line that is running.
import * as acorn from 'acorn';

export class CodeError extends Error { constructor(msg, line, kind = 'error') { super(msg); this.line = line; this.kind = kind; } }
export class Halt extends Error { constructor() { super('halt'); this.halt = true; } }

export function parse(code) {
  try { return { ast: acorn.parse(code, { ecmaVersion: 2022, locations: true, sourceType: 'script', allowReturnOutsideFunction: true }) }; }
  catch (e) { return { error: new CodeError(friendlySyntax(e, code), e.loc ? e.loc.line : null, 'syntax') }; }
}

function friendlySyntax(e, code) {
  const m = e.message.replace(/\s*\(\d+:\d+\)$/, ''); const line = e.loc ? code.split('\n')[e.loc.line - 1] || '' : '';
  if (/Unterminated string/.test(m)) return 'This text is missing its closing quote. Every " needs a partner ".';
  if (/Unterminated template/.test(m)) return 'This template text is missing its closing backtick `.';
  if (/Unexpected token \)/.test(m) || /Unexpected token/.test(m) && /\)/.test(line)) return 'Something is out of place near here. Count your ( and ) brackets: each ( needs a ).';
  if (/Unexpected token \}/.test(m)) return 'A } is out of place here. Each { needs exactly one }.';
  if (/Unexpected end of input/.test(m)) return 'The code ends too early. A { or ( was opened but never closed.';
  if (/Unexpected token/.test(m) && /\bfor\s*\(/.test(line)) return 'A for loop needs three parts split by ; like for (let i = 0; i < 5; i++)';
  if (/Unexpected token/.test(m)) return 'Something is out of place on this line. Check for a missing ( ) { } , or ;';
  if (/Assigning to rvalue|Invalid left-hand/.test(m)) return 'You can only put a value into a variable. Did you mean === to compare?';
  if (/has already been declared/.test(m)) return m.replace(/Identifier '(.+)' has already been declared/, "The name '$1' is already used. Use a new name, or drop let/const to change it.");
  if (/Unexpected keyword/.test(m)) return 'A keyword is in the wrong place here.';
  if (/Unexpected character/.test(m)) return 'There is a character JavaScript does not understand on this line. Use straight quotes " and plain symbols.';
  return m;
}

export function friendlyRuntime(e) {
  const m = String(e && e.message || e);
  let r;
  if ((r = /^(\w+) is not defined/.exec(m))) return `JavaScript doesn't know the word '${r[1]}'. Check the spelling: capital letters matter, and variables need let or const first.`;
  if ((r = /(\S+) is not a function/.exec(m))) return `'${r[1]}' isn't a command you can call with (). Check the spelling.`;
  if ((r = /Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(.+)'\))?/.exec(m))) return `You tried to use .${r[2] || 'something'} on ${r[1]}. That value is empty here.`;
  if (/Cannot access '(.+)' before initialization/.test(m)) return m.replace(/Cannot access '(.+)' before initialization/, "'$1' is used before the line that creates it. Move the let/const line up.");
  if (/Assignment to constant/.test(m)) return 'A const can\'t change. Use let if the value needs to change.';
  if (/Maximum call stack/.test(m)) return 'A function kept calling itself forever. Add a stop condition.';
  return m;
}

// walk every node
function walk(node, fn, parent) { if (!node || typeof node.type !== 'string') return; fn(node, parent); for (const k in node) { if (k === 'loc') continue; const v = node[k]; if (Array.isArray(v)) v.forEach(c => c && typeof c.type === 'string' && walk(c, fn, node)); else if (v && typeof v.type === 'string') walk(v, fn, node); } }
export { walk };

const LOOPS = new Set(['ForStatement', 'WhileStatement', 'DoWhileStatement', 'ForOfStatement', 'ForInStatement']);
const MARKABLE = new Set(['ExpressionStatement', 'VariableDeclaration', 'IfStatement', 'ReturnStatement', 'ForStatement', 'WhileStatement', 'DoWhileStatement', 'ForOfStatement', 'ForInStatement', 'BreakStatement', 'ContinueStatement', 'ThrowStatement', 'SwitchStatement']);

export function instrument(code, ast) {
  const edits = []; // {pos, text, end?}
  const mark = n => `__G.l=${n.loc.start.line};`;
  const guard = `if(++__G.n>__G.max)__G.tooLong();`;
  const wrapBody = (body, extra = '') => { if (!body) return; if (body.type === 'BlockStatement') { edits.push({ pos: body.start + 1, text: extra }); } else { edits.push({ pos: body.start, text: '{' + extra + (MARKABLE.has(body.type) ? mark(body) : '') }); edits.push({ pos: body.end, text: '}', after: true }); } };
  walk(ast, (n, parent) => {
    if ((n.type === 'Program' || n.type === 'BlockStatement' || n.type === 'StaticBlock') && n.body) for (const s of n.body) if (MARKABLE.has(s.type)) edits.push({ pos: s.start, text: mark(s) });
    if (n.type === 'SwitchCase') for (const s of n.consequent) if (MARKABLE.has(s.type)) edits.push({ pos: s.start, text: mark(s) });
    if (LOOPS.has(n.type)) wrapBody(n.body, guard);
    if (n.type === 'IfStatement') { if (n.consequent.type !== 'BlockStatement') wrapBody(n.consequent); if (n.alternate && n.alternate.type !== 'BlockStatement' && n.alternate.type !== 'IfStatement') wrapBody(n.alternate); }
    if ((n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') && n.body.type === 'BlockStatement') edits.push({ pos: n.body.start + 1, text: 'if(++__G.d>__G.maxD)__G.tooDeep();try{', fn: true }) && edits.push({ pos: n.body.end - 1, text: '}finally{__G.d--}', after: true });
  });
  // apply from the end so positions stay right; at one position, closing text goes before opening text
  edits.sort((a, b) => b.pos - a.pos || (a.after ? 1 : 0) - (b.after ? 1 : 0));
  let out = code; for (const e of edits) out = out.slice(0, e.pos) + e.text + out.slice(e.pos);
  return out;
}

// compile into a function taking the lesson's API names; returns { run(values), G } or { error }
export function compile(code, names) {
  const p = parse(code); if (p.error) return { error: p.error };
  const G = { l: 0, n: 0, max: 250000, d: 0, maxD: 400, tooLong() { throw new CodeError('A loop ran too many times, so I stopped it. Does your loop have a way to end?', G.l, 'loop'); }, tooDeep() { throw new CodeError('A function kept calling itself too deep. Add a stop condition.', G.l, 'loop'); } };
  let fn; try { fn = new Function('__G', ...names, '"use strict";\n' + instrument(code, p.ast)); } catch (e) { return { error: new CodeError(friendlySyntax(e, code), null, 'syntax') }; }
  return { ast: p.ast, G, run(values) { G.n = 0; G.d = 0; return fn(G, ...values); } };
}

// call a function the player wrote, with the same guards; errors become CodeError with a line
export function guardCall(G, f, args) { G.n = 0; G.d = 0; try { return f(...args); } catch (e) { if (e instanceof CodeError || e.halt) throw e; throw new CodeError(friendlyRuntime(e), G.l); } }

// what the code uses, for goals like "use a for loop" and for star par
export function analyse(ast) {
  const used = new Set(); let statements = 0;
  walk(ast, n => {
    used.add(n.type); if (/Statement$|Declaration$/.test(n.type) && n.type !== 'BlockStatement' && n.type !== 'EmptyStatement') statements++;
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name) used.add('call:' + n.callee.property.name);
    if (n.type === 'CallExpression' && n.callee.type === 'Identifier') used.add('call:' + n.callee.name);
    if (n.type === 'BinaryExpression' || n.type === 'LogicalExpression') used.add('op:' + n.operator);
    if (n.type === 'UpdateExpression') used.add('op:' + n.operator);
    if (n.type === 'TemplateLiteral' && n.expressions.length) used.add('template');
    if (n.type === 'MemberExpression' && n.computed) used.add('index');
  });
  return { used, statements };
}
export const countLines = code => code.split('\n').filter(l => l.trim() && !/^\s*\/\//.test(l) && !/^\s*[{}]\s*$/.test(l)).length;

// a bare hero.move without () does nothing; catch it with a clear message
export function lint(ast) {
  let msg = null;
  walk(ast, n => { if (msg) return; if (n.type === 'ExpressionStatement' && n.expression.type === 'MemberExpression') msg = new CodeError('This line names a command but never runs it. Add () at the end, like hero.move();', n.loc.start.line); if (n.type === 'ExpressionStatement' && n.expression.type === 'Identifier') msg = new CodeError(`'${n.expression.name}' on its own does nothing. Did you mean to call it with ()?`, n.loc.start.line); });
  return msg;
}
