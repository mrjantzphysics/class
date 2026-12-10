global.window = global; global.document = undefined;
global.katex = require('../vendor/katex/katex.min.js');
const R = f => require('../js/' + f);
['diagrams.js','sol.js','practice.js','practice-forces.js','practice-1d.js','practice-0.js','practice-more.js','expr.js','practice-derive.js'].forEach(R);
const fs = require('fs');
const strip = h => String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, '[svg]').replace(/<table[\s\S]*?<\/table>/g, m => '[table: ' + m.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() + ']').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g,' ').replace(/\s+/g, ' ').trim();
const issues = []; let out = '';
const flag = (k, what, txt) => issues.push(`${k}: ${what}: ${txt.slice(0, 160)}`);
for (const [k, p] of Object.entries(PRACTICE)) {
  out += `\n\n######## ${k} — ${p.name}\n`;
  const seen = {};
  for (let i = 0; i < 200; i++) {
    let pr; try { pr = p.gen(); } catch (e) { flag(k, 'THROW', e.message); break; }
    const stem = strip(pr.intro), steps = (pr.steps || []).map(strip).join(' | ');
    const parts = pr.parts.map(pt => `[${pt.type}] ${strip(pt.ask)}${pt.type==='num' ? ` => ${pt.sym} = ${pt.value} ${pt.unit||''}` : pt.type==='choice' ? ` {${(pt.options||[]).map((o,j)=>(j===pt.answer?'*':'')+strip(o)).join(' / ')}}` : pt.type==='expr' ? ` => ${pt.sym} = ${pt.tex}`: ''}`).join('\n   ');
    const all = stem + ' ' + parts + ' ' + steps;
    const once = (w, c) => { if (!seen[w]) { seen[w] = 1; flag(k, w, c); } };
    if (/NaN|undefined|Infinity|null\b/.test(all)) once('NaN/undefined', all.match(/.{0,60}(NaN|undefined|Infinity|null\b).{0,30}/)[0]);
    if (/\b[Ff]ind\b/.test(stem + parts)) once('uses Find', (stem + parts).match(/.{0,60}\b[Ff]ind\b.{0,40}/)[0]);
    if (/equilibrium/i.test(all)) once('equilibrium', all.match(/.{0,60}equilibrium.{0,30}/i)[0]);
    if (/(Phoebe|Ivy) the dog/.test(all)) once('the dog', all);
    for (const pt of pr.parts) if (pt.type === 'num' && !isFinite(pt.value)) once('bad value', pt.ask);
    for (const pt of pr.parts) if (pt.type === 'choice' && (pt.answer == null || pt.answer < 0 || pt.answer >= pt.options.length || new Set(pt.options).size !== pt.options.length)) once('bad choice', strip(pt.ask) + JSON.stringify(pt.options));
    const raw = [pr.intro, ...(pr.steps||[]), ...pr.parts.map(pt => pt.ask)].join(' ');
    const maths = [...raw.matchAll(/\$\$?([^$]+?)\$\$?/g)].map(m => m[1]);
    for (const m of maths) {
      if (/[\w})\]]\s*\/\s*[\w({\\]/.test(m) && !/\\text\{[^}]*\/[^}]*\}|m\/s|km\/h|N\/m|kg\/m/.test(m)) once('slash fraction', m);
      try { katex.renderToString(m, { throwOnError: true }); } catch (e) { once('katex', m.slice(0, 80)); }
    }
    if (/\b9\.8\b/.test(stem)) once('g in stem', stem.match(/.{0,50}9\.8.{0,30}/)[0]);
    if (i < 1) out += `--- sample ${i + 1}\nSTEM: ${stem}\n   ${parts}\nSOL: ${steps.slice(0, 1300)}\n`;
  }
}
fs.writeFileSync(require('path').join(__dirname, 'audit_dump.txt'), out); console.log(issues.join('\n')); console.log('types', Object.keys(PRACTICE).length, 'issues', issues.length);
