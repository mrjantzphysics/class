global.window = {}; global.localStorage = { getItem: () => null, setItem: () => {} };
require('../js/hg-midterm-mc.js');
const { BANK, buildTest } = window.HG_MC_BANK;
let bad = 0, n = 0;
for (let r = 0; r < 400; r++) for (const cls of ["honors", "general"]) for (const only of [0, 3]) {
  const gs = buildTest(cls, [], only || undefined);
  const qs = gs.flatMap(g => g.qs);
  const want = only ? 10 : 20;
  if (qs.length !== want) { bad++; if (bad < 5) console.log("count", cls, only, qs.length); }
  gs.forEach(g => g.qs.forEach(q => { n++;
    const s = JSON.stringify(q.ch);
    const prob = !q.q || !q.why || q.ch.length < 3 || new Set(q.ch).size !== q.ch.length || q.ans < 0 || q.ans >= q.ch.length || /NaN|undefined|Infinity|null/.test(s + q.q + q.why);
    if (prob && bad++ < 15) console.log("BAD", g.id, q.q.slice(0, 60), s.slice(0, 200), q.ans);
  }));
}
console.log("bank", BANK.length, "h", BANK.filter(b=>b.u).length, "general", BANK.filter(b => b.lv === "b").length, "questions checked", n, "bad", bad);
