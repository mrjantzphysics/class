// Unit 3 Periodic Trends online practice (engine: js/ps-practice.js). Uses sims/lewis-dots.html and sims/bohr-model.html.
(function () {
  const { esc, pick, shuffle, sample, rint, EL, period, valence } = window.PSP;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const nm = e => `${cap(e.name)} (${e.sym})`;
  const L1 = [["Group", "A column on the periodic table (up and down), 1-18"], ["Period", "A row on the periodic table (across), 1-7"],
    ["Metal", "Found on the left side of the stair-step on the periodic table; the most common kind of element"],
    ["Nonmetal", "Found on the right side of the stair-step on the periodic table; most are gases at room temperature"],
    ["Metalloid", "Found along the stair-step on the periodic table"], ["Lewis Dot Diagram", "A diagram that shows the number of valence electrons in an element"]];
  const L2 = [["Periodic Law", "Similar properties repeat periodically when elements are arranged by atomic number"],
    ["Alkali Metals", "A group of very reactive metals in group 1 (1A)"], ["Alkaline Earth Metals", "The second most reactive metals, in group 2 (2A)"],
    ["Transition Metals", "The middle block of metals in groups 3-12, with varying properties"], ["Halogens", "A group of very reactive nonmetals in group 17 (7A)"],
    ["Noble Gases", "A group of stable (nonreactive) nonmetals in group 18 (8A)"]];
  const match = (list, n) => ({ target: "Recognize and recall specific terminology", how: "Match the terms provided below to their definitions.", kind: "match",
    bank: list.map(x => x[0]), rows: sample(list, n).map(([a, q]) => ({ q, a })) });
  const FAM = { "Alkali Metals": (g, p) => g === 1 && p > 1, "Alkaline Earth Metals": (g, p) => g === 2 && p > 1, "Transition Metals": (g, p) => g >= 3 && g <= 12,
    "Halogens": (g, p) => g === 17 && p > 1 && p < 7, "Noble Gases": (g, p) => g === 18 && p < 7 };
  function ptable(fam) {
    const c = 13, x = g => 4 + (g - 1) * c, y = p => 4 + (p - 1) * c;
    let s = `<svg class="fig" viewBox="0 0 ${18 * c + 8} ${7 * c + 8}" width="${(18 * c + 8) * 1.1}" height="${(7 * c + 8) * 1.1}" role="img" aria-label="periodic table with one family shaded">`;
    for (let p = 1; p <= 7; p++) for (let g = 1; g <= 18; g++) {
      if (p === 1 && g > 1 && g < 18) continue; if (p <= 3 && g > 2 && g < 13) continue;
      s += `<rect x="${x(g)}" y="${y(p)}" width="${c - 1}" height="${c - 1}" fill="${FAM[fam](g, p) ? "#000" : "#fff"}" stroke="#777" stroke-width="0.8"/>`;
    }
    return s + `</svg>`;
  }
  const PROP = [["Good conductor of electricity", "Metal"], ["Thermally conductive", "Metal"], ["Malleable", "Metal"], ["Ductile", "Metal"], ["Luster (shiny)", "Metal"],
    ["Forms a positively charged ion", "Metal"], ["Good insulator of electricity", "Nonmetal"], ["Thermally insulating", "Nonmetal"], ["Dull", "Nonmetal"],
    ["Forms a negatively charged ion", "Nonmetal"], ["Many are gases at room temperature", "Nonmetal"], ["Variable conductivity (a semiconductor)", "Metalloid"]];
  const TYPE = { m: "Metal", n: "Nonmetal", d: "Metalloid" };
  const ION = { 1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1, 18: 0 };
  const REACT = { 1: "Very reactive", 2: "Reactive", 17: "Very reactive", 18: "Not reactive" };
  const DESCS = { Metal: ["Shiny, malleable, and conducts heat well", "A good conductor of electricity that can be pulled into wires", "Lustrous and a good conductor of heat"],
    Nonmetal: ["Dull, brittle, and does not conduct heat", "A gas at room temperature that does not conduct electricity", "Not malleable and cannot conduct heat"],
    Metalloid: ["Shiny but brittle, and conducts electricity only somewhat", "Lustrous but a poor conductor of heat", "Brittle and a fair conductor of electricity (a semiconductor)"] };
  const els = (lo, hi, f) => EL.filter(e => e && e.z >= lo && e.z <= hi && e.sym !== "Tc" && (!f || f(e)));
  // a riddle that names exactly one element
  function riddle() {
    const k = rint(0, 3);
    if (k === 0) { const p = rint(2, 5), a = EL.find(e => e && e.group === 1 && period(e.z) === p), o = pick(els(1, 56, e => period(e.z) === p && e.group > 1 && e.group !== 18));
      return [`This element is very reactive, forms a 1+ charge, and is in the same period as ${o.name}.`, a]; }
    if (k === 1) { const p = rint(1, 5), a = EL.find(e => e && e.group === 18 && period(e.z) === p); return [`This element is completely nonreactive and has ${p} shell${p > 1 ? "s" : ""} of electrons.`, a]; }
    if (k === 2) { const p = rint(2, 5), a = EL.find(e => e && e.group === 2 && period(e.z) === p); return [`This element forms a 2+ charge and has ${p} shells of electrons.`, a]; }
    const a = pick(els(5, 36, e => e.group >= 13 && e.group <= 17)), v = valence(a), p = period(a.z);
    return [`This element has ${v} valence electrons and ${p} shells of electrons.`, a];
  }
  const WHY = ["It has more electron shells, so its valence electrons are farther from the nucleus", "Its valence electrons are closer to the nucleus, so they are held more tightly", "It has fewer valence electrons"];

  window.PSP.add(3, {
    1: () => [match(L1, 6)],
    2: () => {
      const fams = shuffle(Object.keys(FAM));
      const pm = shuffle([...sample(PROP.filter(p => p[1] === "Metal"), 3), ...sample(PROP.filter(p => p[1] === "Nonmetal"), 2), ...sample(PROP.filter(p => p[1] === "Metalloid"), 1)]);
      return [
        match(L2, 6),
        { target: "Identify the location on the periodic table of the families of elements", how: "Name the family shaded on each periodic table.",
          kind: "table", head: ["Periodic table", "Family"], rows: fams.map(f => ({ qh: ptable(f), cells: [{ opts: Object.keys(FAM), a: f }] })) },
        { target: "Recall the properties associated with metals, nonmetals, and metalloids", how: "Which kind of element has each property?",
          kind: "table", head: ["Property", "Metal, nonmetal, or metalloid?"], rows: pm.map(([q, a]) => ({ q, cells: [{ opts: ["Metal", "Nonmetal", "Metalloid"], a }] })) },
      ];
    },
    3: () => {
      const tbl = sample(els(1, 56, e => [1, 2, 17, 18].includes(e.group) && e.z > 2), 3);
      const rid = []; while (rid.length < 3) { const r = riddle(); if (!rid.some(x => x[1] === r[1])) rid.push(r); }
      const sh = sample(els(1, 56), 5), ch = sample(els(1, 56, e => ION[e.group] != null && e.z > 2), 5);
      const ds = shuffle(["Metal", "Nonmetal", "Metalloid", pick(["Metal", "Nonmetal", "Metalloid"])]).map(t => [pick(DESCS[t]), t]);
      return [
        { target: "Explain how valence electrons relate to the chemical properties of the element (charge, reactivity)", how: "Using your periodic table, fill in the charge, valence electrons, and reactivity of each element.",
          kind: "table", head: ["Element", "Charge", "# of valence e−", "Reactivity"], rows: tbl.map(e => ({ q: nm(e), cells: [{ charge: ION[e.group] }, { num: valence(e), abs: 0 }, { opts: ["Very reactive", "Reactive", "Not reactive"], a: REACT[e.group] }] })),
          tip: "Elements with 1 or 7 valence electrons react the most; a full outer shell (8) doesn't react." },
        { target: "Explain how valence electrons relate to the chemical properties of the element", how: "Name the element each description fits (name or symbol).",
          kind: "table", head: ["Description", "Element"], rows: rid.map(([q, e]) => ({ q, cells: [{ a: e.name, alt: [e.sym] }] })) },
        { target: "Explain how the modern periodic table is arranged", how: "Answer each question.", kind: "table", head: ["Question", "Answer"], rows: [
          { q: "For groups 1, 2, and 13-18, what does the group number tell you about an element?", cells: [{ opts: ["The number of valence electrons (dots on its Lewis dot diagram)", "The number of electron shells", "The number of protons", "Its atomic mass"], a: "The number of valence electrons (dots on its Lewis dot diagram)" }] },
          { q: "What does the period (row) number tell you about an element?", cells: [{ opts: ["The number of valence electrons", "The number of electron shells", "The number of neutrons", "Its charge"], a: "The number of electron shells" }] },
          { q: "How is the modern periodic table arranged?", cells: [{ opts: ["By atomic number", "By atomic mass", "By date of discovery", "Alphabetically"], a: "By atomic number" }] }] },
        { target: "Predict the number of electron shells an element has by its location", how: "Write the number of electron shells for each element.",
          kind: "table", head: ["Element", "# of shells"], rows: sh.map(e => ({ q: e.sym, cells: [{ num: period(e.z), abs: 0 }] })) },
        { target: "Predict the charge of an ion based on its location on the periodic table", how: "Write the charge (+ or − and the number; 0 for a noble gas).",
          kind: "table", head: ["Element", "Charge"], rows: ch.map(e => ({ q: e.sym, cells: [{ charge: ION[e.group] }] })) },
        { target: "Predict if an element is a metal, metalloid, or nonmetal given a list of properties", how: "Identify the type of element from each description.",
          kind: "table", head: ["Description", "Type"], rows: ds.map(([q, a]) => ({ q: `An unknown element: ${q.toLowerCase()}.`, cells: [{ opts: ["Metal", "Nonmetal", "Metalloid"], a }] })) },
      ];
    },
    4: () => {
      const pool = els(3, 20, e => ION[e.group] != null && e.group !== 18);
      const e1 = pick(pool.filter(e => e.type === "m")), e2 = pick(pool.filter(e => e !== e1)), e3 = pick(pool.filter(e => e !== e1 && e !== e2 && e.group !== e2.group));
      const E = [e1, e2, e3], cond = { m: "Yes", n: "No", d: "Sometimes" };
      const row = (label, val, given) => ({ q: [label, ...E.map((e, i) => given[i] ? val(e) : "")], cells: [null, ...E.map((e, i) => given[i] ? null : cellFor(label, e))] });
      function cellFor(label, e) {
        if (label === "Name") return { a: e.name, alt: [e.sym] };
        if (label === "# of valence electrons") return { num: valence(e), abs: 0 };
        if (label === "Charge of ion") return { charge: ION[e.group] };
        if (label === "Type of element") return { opts: ["Metal", "Nonmetal", "Metalloid"], a: TYPE[e.type] };
        if (label === "Electrical conductor?") return { opts: ["Yes", "No", "Sometimes"], a: cond[e.type] };
        return { num: period(e.z), abs: 0 };
      }
      const g = pick([1, 2, 13, 15, 16, 17]), pair = shuffle(els(3, 20, e => e.group === g).slice(0, 2));
      const [big, small] = period(pair[0].z) > period(pair[1].z) ? pair : [pair[1], pair[0]];
      return [
        { target: "Construct the Lewis dot diagram of an atom, and describe its properties", how: "Use the clues to complete the table. Element #1's name is given.",
          kind: "grid", head: ["", "Element #1", "Element #2", "Element #3"], rows: [
            row("Name", e => cap(e.name), [1, 0, 0]),
            row("# of valence electrons", e => valence(e), [0, 1, 0]),
            row("Charge of ion", e => { const q = ION[e.group]; return q === 0 ? "0" : `${Math.abs(q)}${q > 0 ? "+" : "−"}`; }, [0, 0, 1]),
            row("Type of element", e => TYPE[e.type], [0, 0, 0]),
            row("Electrical conductor?", e => cond[e.type], [0, 0, 0]),
            row("Number of electron shells", e => period(e.z), [0, 1, 1])] },
        { target: "Construct the Lewis dot diagram of an atom", how: "Draw the Lewis dot diagram for Element #1 and two more elements.", kind: "sim", sim: "lewis-dots.html",
          items: [e1, ...sample(els(3, 20, e => !E.includes(e)), 2)].map(e => e.sym), what: "Element", label: f => esc(cap(EL.find(e => e && e.sym === f).name)) },
        { target: "Explain periodic trends such as atomic radius and ionization energy in relationship to the Bohr model", how: `Draw the Bohr models for ${cap(pair[0].name)} and ${cap(pair[1].name)}, then answer the questions.`,
          kind: "sim", sim: "bohr-model.html", items: pair.map(e => `${e.sym}-${Math.round(e.mass)}`), what: "Atom", label: f => esc(cap(EL.find(e => e && e.sym === f.split("-")[0]).name) + "-" + f.split("-")[1]) },
        { target: "Explain periodic trends", how: "Use your Bohr models.", kind: "table", head: ["Question", "Answer"], rows: [
          { q: "Which atom has a larger atomic radius?", cells: [{ opts: pair.map(e => cap(e.name)), a: cap(big.name) }] },
          { q: "Why?", cells: [{ opts: WHY, a: WHY[0] }] },
          { q: "Which atom has a larger ionization energy?", cells: [{ opts: pair.map(e => cap(e.name)), a: cap(small.name) }] },
          { q: "Why?", cells: [{ opts: WHY, a: WHY[1] }] }] },
      ];
    },
  });
})();
