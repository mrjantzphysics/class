// Shared worked-solution format for the online practice (Riley 12-08: "make sure all the solutions to the online
// questions are good and match my examples and style"). Mirrors the notes decks:
//   forces:      setup table 1. Set up (FBD, + directions)  2. Split  3. Net force equations (symbols)  4. Plan
//   kinematics:  setup table 1. Set up (sketch)  2. Split, then fill the table  3. Plan ("Which world has three knowns?")  4. Equations
// then each part: "(a) ..." header, gray "Start from ... / Substitute ...:" lines, one equation per line, no arrows.
(function () {
  const L = "abcdefgh";
  window.SOL = {
    // every equation on its own line, left-aligned like the decks' derive-then-solve boxes
    lines: arr => `$$\\begin{aligned}${arr.map(l => "&" + l.replace(/&/g, "")).filter((l, i, a) => !i || l !== a[i - 1]).join(" \\\\[4pt] ")}\\end{aligned}$$`,
    // like lines, but a chain "t = A = B = 3.2 s" becomes "t = A", "t = B", "t = 3.2 s" (split on top-level " = ")
    eqs: arr => window.SOL.lines(arr.flatMap(l => {
      const segs = [], t = l.replace(/&/g, ""); let d = 0, last = 0;
      for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (c === "{") d++; else if (c === "}") d--;
        else if (d === 0 && t.startsWith(" = ", i)) { segs.push(t.slice(last, i)); last = i + 3; i += 2; }
      }
      segs.push(t.slice(last));
      return segs.length < 3 ? [t] : segs.slice(1).map(x => `${segs[0].trim()} = ${x.trim()}`);
    })),
    // rows: [heading, body]; falsy rows are skipped and the rest renumbered
    // Riley 12-10: every Split row links to the Splitting into Components page (not when there is nothing to split)
    setup: rows => `<table class="setupt">${rows.filter(Boolean).map(([h, b], i) => `<tr><th>${i + 1}. ${h}</th><td>${b}${/^Split/.test(h) && !/nothing to split/.test(b) ? window.SOL.splitLink() : ""}</td></tr>`).join("")}</table>`,
    splitLink: () => { const cls = (location.hash.slice(1).match(/^(honors|general)/) || [])[1];
      return cls && !/-split(-|$|\.)/.test(location.hash) ? ` <a class="splithelp" href="#${cls}-split">Help with splitting ›</a>` : ""; },
    part: (j, t) => `<p class="spart" data-j="${j}">(${L[j]}) ${t}</p>`,
    // Riley 12-14 (lab practice matches the station sheets): one solution block for several parts under one label
    // (honors (a) = derive + solve), or none ("Average", "Check run"). data-j lists the parts it covers.
    partL: (js, lbl, t) => `<p class="spart" data-j="${[].concat(js).join(" ")}">${lbl ? `(${lbl}) ` : ""}${t}</p>`,
    pj: h => { const m = String(h).match(/class="spart" data-j="([\d ]+)"/); return m ? m[1].split(" ").map(Number) : null; },
    say: t => `<p class="say">${t}</p>`,
    // reason printed on a ΣF = 0 line
    bal: why => `\\quad{\\small\\text{(balanced forces, ${why})}}`,
    noSplit: "No angled forces, so there is nothing to split.",

    // Riley 12-12 "layout A" for every online practice solution: labeled steps stacked down the page, gray
    // comment lines, one equation per line (chains split), and the answer to each part boxed. Applied when the
    // solution is shown, so every generator gets it without its own changes.
    layout: prob => {
      const SPLIT = " \\\\[4pt] ";
      const isEq = h => /^\s*\$\$\\begin\{aligned\}/.test(h), isPart = h => /class="spart"/.test(h), isSay = h => /class="say"/.test(h);
      const chain = t => {   // "a = A = B = 3.2" -> ["a = A", "a = B", "a = 3.2"] (top-level " = " only)
        const segs = []; let d = 0, last = 0;
        for (let i = 0; i < t.length; i++) {
          const c = t[i];
          if (c === "{" || c === "(" || c === "[") d++; else if (c === "}" || c === ")" || c === "]") d--;
          else if (d === 0 && t.startsWith(" = ", i)) { segs.push(t.slice(last, i)); last = i + 3; i += 2; }
        }
        segs.push(t.slice(last));
        return segs.length < 3 || /\\(Rightarrow|text\{ and)/.test(t) ? [t] : segs.slice(1).map(x => `${segs[0].trim()} = ${x.trim()}`);
      };
      const eqLines = h => h.trim().replace(/^\$\$\\begin\{aligned\}/, "").replace(/\\end\{aligned\}\$\$$/, "").split(/ \\\\(?:\[4pt\])? /).map(l => l.replace(/^&/, "").replace(/&/g, "").trim());
      const items = prob.steps.map(h => isEq(h) ? { k: "E", lines: eqLines(h).flatMap(chain) } : isPart(h) ? { k: "P", h } : isSay(h) ? { k: "S", h } : { k: "O", h });
      // answers to box, by part letter
      const flat = t => String(t).replace(/\\left|\\right|\\,|\;|\\!|\s+/g, "").replace(/\\dfrac|\\tfrac/g, "\\frac");
      const num = t => { const m = String(t).replace(/\s+/g, "").replace(/\\text\{[^}]*\}(\^\{?-?\d\}?)?|\^\\circ|°/g, "").trim().match(/(-?\d[\d.]*)(?:\\times10\^\{?(-?\d+)\}?)?$/); return m ? +m[1] * (m[2] ? Math.pow(10, +m[2]) : 1) : NaN; };
      const near = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 0.006);
      const hits = (pt, line, loose) => {
        if (!pt || (!pt.sym && !loose)) return false;
        const i = loose ? line.lastIndexOf(" = ") : line.indexOf(" = "); if (i < 0) return false;
        const lhs = flat(line.slice(0, i)), rhs = line.slice(i + 3);
        if (!loose && lhs !== flat(pt.sym) && !lhs.endsWith(flat(pt.sym))) return false;
        if (loose && pt.type !== "num") return false;
        if (pt.type === "num") return /\d/.test(rhs) && !/[a-zA-Z]\b(?![^{]*\})/.test(rhs.replace(/\\text\{[^}]*\}|\\times|\\circ/g, "")) && near(num(rhs), pt.value);
        if (pt.type === "expr" && pt.tex) return flat(rhs) === flat(pt.tex);
        return false;
      };
      // segments: [pre, part a, part b, ...]
      const segs = [{ j: -1, it: [] }];
      items.forEach(x => { if (x.k === "P") { const js = window.SOL.pj(x.h) || []; segs.push({ j: js.length ? js[0] : -1, js, head: x, it: [] }); } else segs[segs.length - 1].it.push(x); });
      const parts = prob.parts || [], boxed = new Set();
      const box = (seg, list) => {
        for (const j of list) {
          if (boxed.has(j)) continue;
          outer: for (const loose of [false, true]) for (const x of seg.it) if (x.k === "E") for (let n = 0; n < x.lines.length; n++) if (hits(parts[j], x.lines[n], loose)) { x.box = x.box || new Set(); x.box.add(n); boxed.add(j); break outer; }
        }
      };
      segs.forEach(seg => { if (seg.j >= 0) box(seg, seg.js); });
      const noParts = segs.length === 1;
      segs.forEach(seg => box(seg, noParts ? parts.map((_, j) => j) : []));
      const md = t => t.replace(/^<p class="say">|<\/p>$/g, "");
      const out = [];
      segs.forEach(seg => {
        if (seg.head) out.push(seg.head.h);
        const it = seg.it;
        // a stage = a comment line that introduces equations; label stages "Step 1:", "Step 2:" when a part has two or more
        const intro = it.map((x, i) => x.k === "S" && it[i + 1] && it[i + 1].k === "E" && /:\s*(<\/p>)?$/.test(x.h));
        const nSt = seg.j >= 0 ? intro.filter(Boolean).length : 0;
        let st = 0;
        it.forEach((x, i) => {
          if (x.k === "E") {
            const ls = x.lines.map((l, n) => x.box && x.box.has(n) ? `\\boxed{${l}}` : l);
            out.push(`<div class="seq">$$\\begin{aligned}${ls.map(l => "&" + l).join(SPLIT)}\\end{aligned}$$</div>`);
          } else if (x.k === "S" && intro[i] && nSt >= 2) {
            st++;
            const t = md(x.h), m = t.match(/^(.*?[.:])\s+((?:Substitute|Solve|Put|Plug|Then|Use)\b.*)$/);
            out.push(m ? `<p class="sstep">Step ${st}: ${m[1].replace(/\.$/, "")}</p><p class="say">${m[2]}</p>` : `<p class="sstep">Step ${st}: ${t}</p>`);
          } else if (x.k === "S" && !intro[i] && seg.j >= 0 && it.slice(0, i).some(y => y.k === "E")) {
            out.push(`<p class="say snote">${md(x.h)}</p>`);
          } else out.push(x.h);
        });
      });
      return out;
    },
  };
})();
