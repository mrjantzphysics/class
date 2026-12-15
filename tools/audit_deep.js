// Deep check (Riley 12-10, after the net-force bug): run every generator and MC template many times and flag
// answers that can't be right: negative sizes, duplicate or missing choices, sign slips in the text.
global.window = global; global.document = undefined; global.location = { hash: "" };
global.localStorage = { getItem: () => null, setItem: () => {} };
global.katex = require('../vendor/katex/katex.min.js');
const R = f => require('../js/' + f);
['diagrams.js','sol.js','practice.js','practice-forces.js','practice-1d.js','practice-0.js','practice-more.js','expr.js','practice-derive.js','practice-unitsets.js','split.js','mc-chains.js','hg-midterm-mc.js'].forEach(f => { try { R(f); } catch (e) { console.log('load', f, e.message); } });
const strip = h => String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const N = +process.argv[2] || 800, out = {};
const flag = (k, w, t) => { const key = k + ' | ' + w; if (!out[key]) out[key] = { n: 0, ex: t }; out[key].n++; };
const MAG = /speed|distance|time|tension|normal force|friction|magnitude|height|range|how far|how long|scale|weight|mass|size|length|resultant|coefficient/i;
const SIGNSLIP = /[−-]\s*[−-]\s*\d|\+\s*[−-]\s*\d|=\s*-\s*-|\(\s*-\s*-/;
for (const [k, p] of Object.entries(PRACTICE)) {
  for (let i = 0; i < N; i++) {
    let pr; try { pr = p.gen(); } catch (e) { flag(k, 'THROW ' + e.message, ''); break; }
    const text = strip([pr.intro, ...(pr.steps || []), ...pr.parts.map(pt => pt.ask)].join(' '));
    if (/NaN|undefined|Infinity/.test(text)) flag(k, 'NaN/undefined', text.match(/.{0,60}(NaN|undefined|Infinity).{0,30}/)[0]);
    if (SIGNSLIP.test(text)) flag(k, 'double sign', text.match(new RegExp('.{0,50}(' + SIGNSLIP.source + ').{0,30}'))[0]);
    for (const pt of pr.parts) {
      if (pt.type === 'num') {
        if (!isFinite(pt.value)) flag(k, 'bad value', pt.ask);
        else if (pt.value < 0 && MAG.test(pt.ask) && !/component|_x|_y|change|displacement|velocity/i.test(pt.ask + pt.sym)) flag(k, 'negative size: ' + pt.ask, strip(pr.intro).slice(0, 200) + ' => ' + pt.value);
        else if (pt.value === 0 && MAG.test(pt.ask)) flag(k, 'zero answer: ' + pt.ask, strip(pr.intro).slice(0, 160));
      }
      if (pt.type === 'choice') {
        if (pt.answer == null || pt.answer < 0 || pt.answer >= pt.options.length) flag(k, 'answer index', pt.ask);
        if (new Set(pt.options.map(strip)).size !== pt.options.length) flag(k, 'duplicate choices', strip(pt.ask) + ' ' + JSON.stringify(pt.options));
      }
    }
  }
}
const { BANK } = window.HG_MC_BANK;
for (const b of BANK) for (let i = 0; i < N; i++) {
  let r; try { r = b.make(); } catch (e) { flag('MC ' + b.id, 'THROW ' + e.message, ''); break; }
  if (!r) continue;
  for (const q of r.qs) {
    const ans = q.a != null ? q.a : 0, ch = q.ch.map(strip);
    if (new Set(ch).size !== ch.length) flag('MC ' + b.id, 'duplicate choices', q.q.slice(0, 100) + ' ' + JSON.stringify(ch));
    if (ans < 0 || ans >= ch.length) flag('MC ' + b.id, 'answer index', q.q);
    if (/NaN|undefined|Infinity/.test(ch.join() + q.q + q.why)) flag('MC ' + b.id, 'NaN', q.q.slice(0, 100));
    if (ch.some(c => /(^|\s)[-−]\d/.test(c) && /\b(N|m\/s|m|s|kg)\b/.test(c) && /to the|north|south|east|west|up|down|left|right/.test(c))) flag('MC ' + b.id, 'negative with a direction', q.q.slice(0, 120) + ' ' + JSON.stringify(ch));
    if (/^[-−]/.test(ch[ans]) ) flag('MC ' + b.id, 'negative answer', q.q.slice(0, 120) + ' => ' + ch[ans]);
    if (SIGNSLIP.test(q.q + ' ' + q.why)) flag('MC ' + b.id, 'double sign', (q.q + ' ' + q.why).slice(0, 200));
  }
}
const keys = Object.keys(out).sort();
keys.forEach(k => console.log(`${k}  (x${out[k].n})\n    ${String(out[k].ex).slice(0, 260)}`));
console.log('types', Object.keys(PRACTICE).length, 'MC templates', BANK.length, 'draws each', N, 'flags', keys.length);
