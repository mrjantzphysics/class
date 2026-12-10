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
    part: (j, t) => `<p class="spart">(${L[j]}) ${t}</p>`,
    say: t => `<p class="say">${t}</p>`,
    // reason printed on a ΣF = 0 line
    bal: why => `\\quad{\\small\\text{(balanced forces, ${why})}}`,
    noSplit: "No angled forces, so there is nothing to split.",
  };
})();
