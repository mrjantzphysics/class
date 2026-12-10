// Audit for the 12-10 practice upgrades: hints (traps + automatic trig traps), choice explanations, step-by-step parts,
// and solution/answer consistency. Run: node tools/audit_hints.js
global.window = global; global.document = undefined;
global.katex = require('../vendor/katex/katex.min.js');
const R = f => require('../js/' + f);
['diagrams.js', 'sol.js', 'practice.js', 'practice-forces.js', 'practice-1d.js', 'practice-0.js', 'practice-more.js', 'expr.js', 'hints.js', 'practice-derive.js'].forEach(R);
try { R('practice-34.js'); } catch (e) { /* only on branches that have it */ }
const sf = PRACTICE_UTIL.sf;
const strip = h => String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const issues = new Map();
const flag = (k, what, txt) => { const key = k + ': ' + what; if (!issues.has(key)) issues.set(key, String(txt).slice(0, 220)); };
const mathOK = (k, where, s) => {
  for (const m of String(s).matchAll(/\$\$?([^$]+?)\$\$?/g)) {
    try { katex.renderToString(m[1], { throwOnError: true }); } catch (e) { flag(k, `katex in ${where}`, m[1]); }
    if (/[\w})\]]\s*\/\s*[\w({\\]/.test(m[1]) && !/m\/s|km\/h|N\/m|kg\/m/.test(m[1])) flag(k, `slash fraction in ${where}`, m[1]);
  }
  if (/\b[Ff]ind\b/.test(s)) flag(k, `"Find" in ${where}`, s);
  if (/equilibrium/i.test(s)) flag(k, `"equilibrium" in ${where}`, s);
  if (/sig(nificant)? ?fig/i.test(s)) flag(k, `sig figs in ${where}`, s);
};
for (const [k, P] of Object.entries(PRACTICE)) {
  for (let i = 0; i < 150; i++) {
    let p; try { p = HINTS.auto(P.gen); } catch (e) { flag(k, 'THROW', e.stack); break; }
    const sol = (p.steps || []).map(strip).join(' ');
    p.parts.forEach((pt, j) => {
      if (pt.type === 'num') {
        // the worked solution should show the answer (same rounding as the Answers line)
        const s = sf(pt.value), alt = sf(Math.abs(pt.value));
        const cands = [s, alt, String(+s), String(+alt), s.replace('-', '−')];
        if (!/^prop|^sciNotation/.test(k) && !cands.some(c => sol.includes(c))) flag(k, `answer not in solution (part ${j})`, `${pt.ask} = ${s}`);
        for (const [v, msg] of pt.traps || []) {
          mathOK(k, 'hint', msg);
          if (!isFinite(v)) flag(k, 'trap not finite', msg);
        }
      }
      if (pt.why) { if (pt.why.length !== pt.options.length) flag(k, 'why length', pt.ask); pt.why.forEach(w => mathOK(k, 'explanation', w)); }
    });
    if (p.stepwise) {
      p.stepwise.forEach((pt, j) => {
        mathOK(k, 'step', pt.ask);
        (pt.why || []).forEach(w => mathOK(k, 'step explanation', w));
        (pt.traps || []).forEach(([, m]) => mathOK(k, 'step hint', m));
        if (pt.hint) mathOK(k, 'step hint', pt.hint);
        if (pt.type === 'num' && !p.parts.some(b => b.type === 'num' && Math.abs(b.value - pt.value) <= 1e-9 * Math.max(1, Math.abs(b.value))))
          flag(k, 'step number not one of the answers', `${pt.ask} = ${pt.value}`);
        if (pt.type === 'expr') {
          const vals = {}; pt.vars.forEach(v => { vals[v.n] = (v.lo + v.hi) / 2; });
          if (!isFinite(pt.f(vals))) flag(k, 'step expression not finite', pt.ask);
          try { katex.renderToString(pt.tex, { throwOnError: true }); } catch (e) { flag(k, 'step tex', pt.tex); }
        }
      });
    }
  }
}
// general hint messages
const gen = [HINTS.num({ value: 10 }, 98, 0.1), HINTS.num({ value: 10 }, 100, 0.1), HINTS.num({ value: 10 }, 20, 0.1), HINTS.num({ value: 10 }, 14.14, 0.1), HINTS.num({ value: 10 }, -20, 0.1)];
gen.forEach(m => mathOK('generic', 'hint', m));
console.log([...issues].map(([k, v]) => `${k}  ::  ${v}`).join('\n') || 'no issues');
console.log('types', Object.keys(PRACTICE).length, 'issues', issues.size);
