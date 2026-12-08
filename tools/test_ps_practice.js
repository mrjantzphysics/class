// node tools/test_ps_practice.js — draws every Physical Science online practice set many times and checks that
// each blank has a valid answer (answer is among the choices, numbers are finite, tables line up).
global.window = { addEventListener() {} };
global.document = {};
const path = require("path");
require(path.join(__dirname, "../js/ps-practice.js"));
for (let u = 1; u <= 6; u++) require(path.join(__dirname, `../js/ps-practice-u${u}.js`));
let bad = 0, sets = 0;
const fail = (where, msg) => { bad++; if (bad < 30) console.log("FAIL", where, msg); };
for (const [u, U] of Object.entries(window.PS_PRACTICE)) for (const lv of [1, 2, 3, 4]) {
  if (!U[lv]) { fail(`U${u} L${lv}`, "missing level"); continue; }
  for (let k = 0; k < 300; k++) {
    let S; try { S = U[lv](); } catch (e) { fail(`U${u} L${lv}`, e.stack); break; }
    sets++;
    S.forEach((s, n) => {
      const w = `U${u} L${lv} #${n + 1}`;
      if (!s.target || !s.how) fail(w, "no target/how");
      const cell = c => {
        if (!c) return;
        if (c.opts && !c.opts.includes(c.a)) fail(w, `answer ${c.a} not in ${c.opts}`);
        if (c.opts && new Set(c.opts).size !== c.opts.length) fail(w, `duplicate options ${c.opts}`);
        if (c.num != null && !isFinite(c.num)) fail(w, `bad number ${c.num}`);
        if (c.charge != null && !Number.isInteger(c.charge)) fail(w, `bad charge ${c.charge}`);
        if (!c.opts && c.num == null && c.charge == null && !c.a) fail(w, `empty answer`);
      };
      if (s.kind === "match") s.rows.forEach(r => { if (!s.bank.includes(r.a)) fail(w, `${r.a} not in bank`); });
      if (s.kind === "pick") s.items.forEach(r => { if (!s.options.includes(r.a)) fail(w, `${r.a} not an option`); });
      if (s.kind === "table" || s.kind === "type") s.rows.forEach(r => { (r.cells || [{ a: r.a }]).forEach(cell); if (r.cells && s.head.length !== r.cells.length + 1) fail(w, "head/cells mismatch"); });
      if (s.kind === "grid") s.rows.forEach(r => { r.cells.forEach(cell); if (s.head.length !== r.cells.length) fail(w, "head/cells mismatch"); });
      if (s.kind === "sim" && (!s.items.length || s.items.some(x => !x))) fail(w, "sim items");
    });
  }
}
console.log(`${sets} sets drawn, ${bad} problems`);
process.exit(bad ? 1 : 0);
