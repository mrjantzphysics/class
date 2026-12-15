// Lists every online practice type (and each of its variant titles) that has no worked example in js/examples.js.
// Run: node tools/audit_examples.js   (exit code 1 when something is missing)
// Fix a gap: add an example slide to the deck, add its entry to tools/examples_src.json, run tools/build_examples.py.
const B = __dirname + "/../";
global.window = global;
global.document = { addEventListener() {}, querySelector() { return null; }, getElementById() { return null; }, createElement() { return { style: {}, appendChild() {} }; } };
global.localStorage = { getItem() { return null; }, setItem() {} }; global.location = { hash: "" }; global.navigator = { userAgent: "" };
const files = ["js/config.js", "vendor/katex/katex.min.js", "js/decks.js", "js/diagrams.js", "js/sol.js", "js/practice.js", "js/practice-forces.js",
  "js/practice-1d.js", "js/practice-0.js", "js/practice-more.js", "js/expr.js", "js/mathbox.js", "js/hints.js", "js/practice-derive.js",
  "js/practice-34.js", "js/practice-unitsets.js", "js/split.js", "js/content.js", "js/units/unit0.js", "js/units/unit1.js", "js/units/unit2.js",
  "js/units/early-calendar.js", "js/units/unit3.js", "js/examples.js"];
const fs = require("fs");
for (const f of files) if (fs.existsSync(B + f)) { try { require(B + f); } catch (e) { console.error("load", f, e.message); } }
let missing = 0;
for (const c of CLASSES.filter(c => c.id === "honors" || c.id === "general")) {
  const E = SITE.examples[c.id] || {}, seen = new Set();
  for (const u of c.units) for (const it of u.items || []) {
    if (it.kind !== "section" || !it.practice) continue;
    for (const k of it.practice) {
      if (seen.has(k) || !PRACTICE[k]) continue; seen.add(k);
      const titles = new Set();
      for (let i = 0; i < 300; i++) { try { titles.add(PRACTICE[k].gen(c.id).title); } catch (e) { break; } }
      const gaps = [...titles].filter(t => !(E[t] || E[k] || []).length);
      if (gaps.length) { missing += gaps.length; console.log(`${c.id}  ${it.sec}  ${k}: ${gaps.join(" | ")}`); }
    }
  }
}
console.log(missing ? `${missing} problem titles with no worked example` : "Every practice type has a worked example.");
process.exitCode = missing ? 1 : 0;
