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
    // Riley 12-13 (board style): S.col("x") / S.col("y") put the work that follows in the x (left) or y (right) column; S.col("end") ends them
    col: c => `<!--col:${c}-->`,
    // Riley 12-13: a guiding line that ends "Substitute $A = B$ and $C = D$:" -> the words on one line, each substitution
    // on its own equation line (like the printed keys), so long lines don't wrap in the middle of an equation
    kc: (t, eqLine, mid = "") => {
      const m = t.match(/^(.*?)\s*Substitute ((?:\$[^$]+\$(?:,? and |, )?)+)(?: and solve for \$[^$]+\$)?:\s*$/);
      const maths = m ? [...m[2].matchAll(/\$([^$]+)\$/g)].map(x => x[1]) : [];
      if (!m) return `<p class="kc">${t}</p>${mid}`;
      // Riley 12-13: substitutions are their own step, set apart from the main work (a shaded box beside the work)
      return `${m[1] ? `<p class="kc">${m[1].replace(/\.$/, mid ? ":" : ".")}</p>` : ""}${mid}<div class="ksub"><span class="ksubh">Substitute:</span>${maths.map(x => `<span class="ksubeq">$${x}$</span>`).join("")}</div>`;
    },
    // setup-table equation blocks: one line each, with the "(balanced forces, ...)" reason as normal text so it can wrap
    tableLines: h => h.replace(/\$\$\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}\$\$/g, (_, body) => body.split(/ \\\\(?:\[\d+pt\])? /).map(l => {
      l = l.replace(/&/g, "").trim();
      const r = l.match(/^(.*?)\\quad\{\\small\\text\{(\(.*?\))\}\}\s*$/);
      return `<div class="tl">$\\displaystyle ${r ? r[1] : l}$${r ? ` <span class="tr">${r[2]}</span>` : ""}</div>`;
    }).join("")),

    // Riley 12-12 "layout A" for every online practice solution: labeled steps stacked down the page, gray
    // comment lines, one equation per line (chains split), and the answer to each part boxed. Applied when the
    // solution is shown, so every generator gets it without its own changes.
    layout: (prob, opt = {}) => {   // opt.flat: no x | y columns (a slice of the parts is shown); opt.dd: setup + each part in dropdowns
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
      // Riley 12-13: look like the printed keys (Unit 3 review + test keys): the work for each part in a white box,
      // equations in red, guiding words in blue, the derived expression boxed, then "Substitute:" and the answer in bold.
      const symb = r => !/\d(?![a-zA-Z\\\d.])/.test(r.replace(/\\[td]?frac\{1\}\{2\}|_\{[^}]*\}|_\w|\^\{[^}]*\}|\^\w/g, ""));
      const blueWhy = l => l.replace(/\\quad\{\\small\\text\{(\(.*?\))\}\}/, (_, w) => `\\quad\\textcolor{#1f4e9c}{\\text{${w}}}`);
      const bold = l => `\\boldsymbol{${l.replace(/\\text\{\s*([^}]*)\}(\^\{?(-?\d)\}?)?/g, (_, u, e, d) => `\\ ${/\s/.test(u.trim()) ? `\\textbf{${u.trim()}}` : `\\mathbf{${u}}`}${d ? `^{\\mathbf{${d}}}` : ""}`)}}`;
      // a "(balanced forces, ...)" reason is text after the equation, so it can wrap in a narrow column
      const kline = t => { const r = t.match(/^(.*?)\\quad\{\\small\\text\{(\(.*?\))\}\}\s*$/);
        return r ? `<div class="kl">$\\displaystyle ${r[1]}$ <span class="kwhyi">${r[2]}</span></div>` : `<div class="kl">$\\displaystyle ${t}$</div>`; };
      // Riley 12-13: "Back to the x equation" is not enough: write the net force equation again (from setup step 3) before substituting
      const net = {};
      items.forEach(x => {
        const m = x.k === "O" && x.h.match(/<th>\d\. Net force[^<]*<\/th><td>[\s\S]*?\$\$\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}\$\$/);
        if (!m) return;
        const ls = m[1].split(/ \\\\(?:\[\d+pt\])? /).map(l => l.replace(/&/g, "").trim());
        ls.forEach(l => {
          const o = l.match(/^\\text\{([^:}]+): \}/);
          const key = o ? o[1].toLowerCase() : /^\\Sigma F_\{(\\text\{)?sys/.test(l) ? "system" : /^\\Sigma F_x/.test(l) ? "x" : /^\\Sigma F_y/.test(l) ? "y" : null;
          if (key && !net[key]) net[key] = l;
        });
        if (ls.length === 1) net.only = ls[0];
      });
      const netFor = t => { const w = t.replace(/\$[^$]*\$/g, "");
        const ck = (w.match(/^(?:Step \d+: )?Check with the (hanging|cart|block \d)/i) || [])[1];
        const k = ck ? ck.toLowerCase() : /system equation/.test(w) ? "system" : (w.match(/([A-Za-z]+(?: \d)?)'s equation/) || [])[1] ? w.match(/([A-Za-z]+(?: \d)?)'s equation/)[1].toLowerCase() : /\bx equation/.test(w) ? "x" : /\by equation/.test(w) ? "y" : /net force equation/.test(w) ? "only" : null;
        return k && net[k]; };
      const sf3 = v => { if (Math.abs(v) < 1e-12) return "0"; const t = v.toPrecision(3); return t.includes("e") ? String(Number(t)) : t; };
      const out = [], partOut = [];
      // Riley 12-13 "two columns everywhere": which world/equation a part works in (x, y, both or neither)
      const dirOf = seg => {
        if (seg.j < 0) return "-";
        const head = seg.head ? seg.head.h.replace(/<[^>]+>/g, "") : "";
        const t = head + " " + seg.it.map(x => x.k === "S" ? x.h : x.k === "E" ? x.lines.join(" ") : "").join(" ");
        if (seg.it.some(x => x.k === "O" && /^<!--col:/.test(x.h))) return "B";
        const X = /\bx[- ](equation|world)\b|\\Sigma F_x|x_f =|v_\{ix\}|[Hh]orizontal/.test(t), Y = /\by[- ](equation|world)\b|\\Sigma F_y|y_f =|v_\{[if]?y\}|[Vv]ertical/.test(t);
        return X && !Y ? "x" : Y && !X ? "y" : X && Y ? "B" : "-";
      };
      segs.forEach(seg => {
        const it = seg.it;
        // Riley 11-20 key rule: a part with two or more stages gets plain "Step 1:", "Step 2:" lead-ins (blue), counted within the part
        const intro = it.map((x, i) => x.k === "S" && it[i + 1] && it[i + 1].k === "E" && /:\s*(<\/p>)?$/.test(x.h) && !/^<p class="say">Substitute\b/.test(x.h));
        const nSt = seg.j >= 0 ? intro.filter(Boolean).length : 0; let st = 0;
        // a numeric answer: also box the last symbolic line for the same quantity before it (the derived expression)
        const lines = []; it.forEach((x, i) => x.k === "E" && x.lines.forEach((l, n) => lines.push({ x, n, l })));
        lines.forEach((r, i) => {
          if (!(r.x.box && r.x.box.has(r.n)) || !parts[seg.j] || parts[seg.j].type !== "num") return;
          r.ans = true;
          const sym = flat(parts[seg.j].sym);
          for (let k = i - 1; k >= 0; k--) {
            const e = lines[k].l.indexOf(" = "); if (e < 0) continue;
            if (flat(lines[k].l.slice(0, e)) !== sym) continue;
            if (symb(lines[k].l.slice(e + 3))) { lines[k].sym = true; if (k + 1 < i) lines[k + 1].subst = true; break; }
          }
        });
        let col = null; const blocks = [];
        const html = { push: h => blocks.push({ col, h }) };
        it.forEach(x => {
          const cm = x.k === "O" && x.h.match(/^<!--col:(x|y|end)-->$/);
          if (cm) { col = cm[1] === "end" ? null : cm[1]; return; }
          if (x.k === "E") {
            x.lines.forEach((l, n) => {
              const r = lines.find(z => z.x === x && z.n === n);
              if (r.subst) html.push(`<p class="kc">Substitute:</p>`);
              const t = l;
              html.push(r.ans || r.sym || (x.box && x.box.has(n)) ? `<div class="kl">$\\displaystyle ${r.ans ? `\\boxed{${bold(t)}}` : `\\boxed{${t}}`}$</div>` : kline(t));
            });
          } else if (x.k === "S") {
            const i = it.indexOf(x), nx = it[i + 1], ne = netFor(md(x.h));
            const seen = it.slice(0, i).some(y => y.k === "E" && y.lines.some(l => flat(l) === flat(nx && nx.lines ? nx.lines[0] : "")));
            const rew = ne && nx && nx.k === "E" && !seen && !/^\\Sigma|^\\text\{/.test(nx.lines[0]) ? kline(ne) : "";
            html.push(window.SOL.kc(`${intro[i] && nSt >= 2 ? `Step ${++st}: ` : ""}${md(x.h)}`, kline, rew));
          }
          else html.push(/class="setupt"/.test(x.h) ? window.SOL.tableLines(x.h) : x.h);
        });
        // an answer that only appears in a sentence gets its own bold line at the end of the box
        (noParts ? parts.map((_, j) => j) : seg.j >= 0 ? [seg.j] : []).forEach(j => {
          const pt = parts[j];
          if (pt && pt.type === "num" && !boxed.has(j) && pt.sym && isFinite(pt.value)) html.push(`<div class="kl">$\\displaystyle \\boxed{${bold(`${pt.sym} = ${sf3(pt.value)}${pt.unit || ""}`)}}$</div>`);
        });
        // consecutive x/y blocks become one two-column grid: x on the left, y on the right (how Riley writes it on the board)
        let work = "";
        for (let b = 0; b < blocks.length;) {
          if (!blocks[b].col) { work += blocks[b++].h; continue; }
          let L = "", R = "";
          while (b < blocks.length && blocks[b].col) { if (blocks[b].col === "x") L += blocks[b].h; else R += blocks[b].h; b++; }
          work += `<div class="kcols"><div class="kcol"><div class="kcolh">x equation</div>${L}</div><div class="kcol"><div class="kcolh">y equation</div>${R}</div></div>`;
        }
        if (seg.j < 0 && !noParts) {
          const pre = it.map(x => x.k === "E" ? x.lines.map(l => kline(l)).join("") : /class="setupt"/.test(x.h) ? window.SOL.tableLines(x.h) : x.h);
          // Riley 12-18 (opt.dd): the setup and each part sit in small dropdowns, closed until the student opens one
          if (opt.dd && pre.join("").trim()) out.push(`<details class="sdd ssetup"><summary>Setup</summary><div class="sddb">${pre.join("")}</div></details>`);
          else out.push(...pre);
          return;
        }
        // opt.ans(j): a non-number answer (choice, FBD, ranking) shown at the end of its own part's box; opt.covered collects those parts
        const ansL = opt.dd && opt.ans && seg.head ? (seg.js || []).map(j => { const a = opt.ans(j); if (a && opt.covered) opt.covered.add(j); return a; }).filter(Boolean) : [];
        if (ansL.length) work += `<p class="kans"><b>Answer:</b> ${ansL.join("; ")}</p>`;
        const kb = work ? `<div class="kbox${/kcols/.test(work) ? " kwide" : ""}">${work}</div>` : "";
        // the part's heading becomes the dropdown's label (it keeps class="spart" data-j, so SOL.pj still finds it)
        out.push(opt.dd && seg.head && kb ? `<details class="sdd">${seg.head.h.replace(/^\s*<p class="spart"/, '<summary class="spart"').replace(/<\/p>\s*$/, "</summary>")}${kb}</details>`
          : `${seg.head ? seg.head.h : ""}${kb}`);
        partOut.push({ j: seg.j, html: out[out.length - 1], dir: dirOf(seg) });
      });
      // parts that work in one direction go side by side: x on the left, y on the right, like Riley's board.
      // A part with no direction between two directional parts joins the column of the next one (friction goes with x).
      // Phones get the parts in their original order instead.
      const runs = [];
      for (let a = 0; a < partOut.length; a++) {
        if (!"xy".includes(partOut[a].dir)) continue;
        let b = a, last = a;
        while (b + 1 < partOut.length && "xy-".includes(partOut[b + 1].dir)) { b++; if (partOut[b].dir !== "-") last = b; }
        const run = partOut.slice(a, last + 1);
        if (run.some(p => p.dir === "x") && run.some(p => p.dir === "y")) runs.push([a, last]);
        a = last;
      }
      const all = items.map(x => x.k === "S" ? x.h : "").join(" ") + prob.steps.join(" ");
      // Riley 12-13: the two columns are for FORCES (x equation | y equation); kinematics keys stay stacked
      if (opt.flat || !runs.length || !/\\Sigma F_[xy]/.test(all)) return out;
      const lab = ["x equation", "y equation"];
      const first = out.length - partOut.length, res = out.slice(0, first);
      let k = 0;
      runs.forEach(([a, b]) => {
        for (; k < a; k++) res.push(partOut[k].html);
        const run = partOut.slice(a, b + 1);
        run.forEach((p, i) => { if (p.dir === "-") p.col = (run.slice(i).find(q => q.dir !== "-") || {}).dir; else p.col = p.dir; });
        const col = c => run.filter(p => p.col === c).map(p => p.html).join("");
        res.push(`<div class="pcols"><div class="pcol"><div class="kcolh">${lab[0]}</div>${col("x")}</div><div class="pcol"><div class="kcolh">${lab[1]}</div>${col("y")}</div></div><div class="pseq">${run.map(p => p.html).join("")}</div>`);
        k = b + 1;
      });
      for (; k < partOut.length; k++) res.push(partOut[k].html);
      return res;
    },
  };
})();
