// Shared worked-solution format for the online practice (Riley 12-08: "make sure all the solutions to the online
// questions are good and match my examples and style"). Mirrors the notes decks:
//   forces:      setup table 1. Set up (FBD, + directions)  2. Split  3. Net force equations (symbols)  4. Plan
//   kinematics:  setup table 1. Set up (sketch)  2. Split, then fill the table  3. Plan ("Which world has three knowns?")  4. Equations
// then each part: "(a) ..." header, gray "Start from ... / Substitute ...:" lines, one equation per line, no arrows.
(function () {
  const L = "abcdefgh";
  window.SOL = {
    // every equation on its own line
    // every equation on its own line, left-aligned like the decks' derive-then-solve boxes
    lines: arr => `$$\\begin{aligned}${arr.map(l => "&" + l.replace(/&/g, "")).filter((l, i, a) => !i || l !== a[i - 1]).join(" \\\\[4pt] ")}\\end{aligned}$$`,
    // rows: [heading, body]; falsy rows are skipped and the rest renumbered
    setup: rows => `<table class="setupt">${rows.filter(Boolean).map(([h, b], i) => `<tr><th>${i + 1}. ${h}</th><td>${b}</td></tr>`).join("")}</table>`,
    part: (j, t) => `<p class="spart">(${L[j]}) ${t}</p>`,
    say: t => `<p class="say">${t}</p>`,
    // reason printed on a ΣF = 0 line
    bal: why => `\\quad{\\small\\text{(balanced forces, ${why})}}`,
    noSplit: "No angled forces, so there is nothing to split.",
  };
})();
