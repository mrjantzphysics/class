global.window = {}; global.localStorage = { getItem: () => null, setItem: () => {} };
require('../js/hg-midterm-mc.js');
const { BANK, buildTest } = window.HG_MC_BANK;
let bad = 0, n = 0;
for (let r = 0; r < 400; r++) for (const cls of ["honors", "general"]) for (const only of [0, 3]) {
  const gs = buildTest(cls, [], only || undefined);
  const qs = gs.flatMap(g => g.qs);
  const want = only ? 10 : 25;
  if (qs.length !== want) { bad++; if (bad < 5) console.log("count", cls, only, qs.length); }
  gs.forEach(g => g.qs.forEach(q => { n++;
    const s = JSON.stringify(q.ch);
    const prob = !q.q || !q.why || q.ch.length < 3 || new Set(q.ch).size !== q.ch.length || q.ans < 0 || q.ans >= q.ch.length || /NaN|undefined|Infinity|null/.test(s + q.q + q.why);
    if (prob && bad++ < 15) console.log("BAD", g.id, q.q.slice(0, 60), s.slice(0, 200), q.ans);
  }));
}
console.log("bank", BANK.length, "h", BANK.filter(b=>b.u).length, "general", BANK.filter(b => b.lv === "b").length, "questions checked", n, "bad", bad);
// Riley 12-12: every practice test mixes in challenge questions (harder than the real exam)
{ const { STRETCH } = { STRETCH: { honors: 6, general: 4 } }; let off = 0, seenIds = {};
  for (let r = 0; r < 300; r++) for (const cls of ["honors", "general"]) {
    const qs = buildTest(cls, []).flatMap(g => g.qs.map(q => ({ ...q, id: g.id })));
    const c = qs.filter(q => q.chal); if (c.length !== STRETCH[cls]) off++;
    if (c.some(q => BANK.find(b => b.id === q.id).lv !== (cls === "honors" ? "hs" : "gs"))) off++;   // Riley 12-15: some Advanced ids keep their old names
    c.forEach(q => { seenIds[q.id] = 1; });
  }
  console.log("challenge count/level problems", off, "challenge templates used", Object.keys(seenIds).length, "of", BANK.filter(b => /s$/.test(b.lv)).length);
}
// Riley 12-12: step-by-step answers render with no broken values
{ let badSol = 0, withSol = 0;
  for (let r = 0; r < 300; r++) for (const cls of ["honors", "general"]) buildTest(cls, []).forEach(g => g.qs.forEach(q => { if (!q.sol) return; withSol++;
    const s = q.sol.join(" "); if (/NaN|undefined|Infinity|null|\[object/.test(s) || !q.sol.some(l => l[0] === "!")) { if (badSol++ < 5) console.log("BAD SOL", g.id, s.slice(0, 200)); } }));
  console.log("step answers checked", withSol, "bad", badSol); }
// Riley 12-14: the "without Advanced" version (#<cls>-midterm-test-core) has 25 questions, none of them Advanced, and still 5+ graph questions
{ let off = 0;
  for (let r = 0; r < 300; r++) for (const cls of ["honors", "general"]) {
    const qs = buildTest(cls, [], 0, true).flatMap(g => g.qs.map(q => ({ ...q, id: g.id })));
    if (qs.length !== 25 || qs.some(q => q.chal || q.lvl === 3 || /s$/.test(BANK.find(b => b.id === q.id).lv))) { if (off++ < 5) console.log("CORE", cls, qs.length, qs.filter(q => q.lvl === 3).map(q => q.id)); }
  }
  console.log("core (no Advanced) problems", off);
}
