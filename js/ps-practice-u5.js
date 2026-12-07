// Unit 5 Classification of Matter online practice (engine: js/ps-practice.js).
(function () {
  const { esc, pick, shuffle, sample, rint, chem, EL } = window.PSP;
  const L1 = [["Mixture", "Two or more substances physically combined (not chemically combined)"],
    ["Element", "A substance that cannot be broken down into simpler substances by chemical means"],
    ["Compound", "Two or more elements chemically bonded"],
    ["Atom", "The smallest particle of matter that has its own physical and chemical properties"],
    ["Molecule", "Multiple atoms (same or different) chemically bonded"],
    ["Homogeneous Mixture", "A mixture with a uniform composition"],
    ["Heterogeneous Mixture", "A mixture in which the composition is not uniform"],
    ["Matter", "Any substance that has mass and volume"]];
  const L2 = [["Solution", "A homogeneous mixture made up of a solute and a solvent"],
    ["Pure Substance", "Matter that is either an element or compound with definite chemical and physical properties"],
    ["Solvent", "The part of the solution that dissolves the solute"],
    ["Solute", "The part of the solution that dissolves in the solvent"],
    ["Solubility", "The ability of one substance to dissolve in another at a given temperature and pressure"],
    ["Saturated", "A solution that can no longer dissolve any more solute"],
    ["Unsaturated", "A solution that can still dissolve more solute"],
    ["Supersaturated", "A solution that holds more dissolved solute than it normally could at that temperature"],
    ["Dilute", "To make a solution less concentrated by adding more solvent"],
    ["Concentrated", "To make a solution more saturated by adding more solute"],
    ["Alloy", "A substance that combines more than one metal, or a metal and a nonmetal"]];
  const match = (list, n, bankAll) => { const rows = sample(list, n); return { target: "Recognize and recall specific terminology", how: "Match the terms provided below to their definitions.", kind: "match",
    bank: bankAll ? list.map(x => x[0]) : rows.map(x => x[0]).sort(), rows: rows.map(([a, q]) => ({ q, a })) }; };
  // mixtures everyone agrees on (milk is left out on purpose)
  const HOMO = ["Salt water", "Air", "Sweet tea", "Vinegar", "Black coffee", "Gasoline", "Brass", "Apple juice", "Stainless steel", "Rubbing alcohol", "Coffee with creamer stirred in", "Kool-Aid"];
  const HETERO = ["Pizza", "Trail mix", "Salad", "Chocolate chip cookie", "Granite", "Sand and water", "Cereal with milk", "Chicken noodle soup", "Dirt", "Wood", "Oreo Blizzard", "Pile of garbage"];
  const ELEMENTS = ["Oxygen (O2)", "Calcium (Ca)", "Iron (Fe)", "Gold (Au)", "Nitrogen (N2)", "Helium (He)", "Copper (Cu)", "Aluminum (Al)", "Sodium (Na)", "Silver (Ag)", "Krypton (Kr)", "Hydrogen (H2)"];
  const COMPOUNDS = ["Water (H2O)", "Salt (NaCl)", "Carbon dioxide (CO2)", "Sugar (C6H12O6)", "Ammonia (NH3)", "Methane (CH4)", "Baking soda (NaHCO3)", "Rust (Fe2O3)", "Sulfuric acid (H2SO4)", "Ice (H2O)"];
  const SCEN = [
    ["To make Kool-Aid, you stir sugar and drink powder into water.", [["sugar", "Solute"], ["drink powder", "Solute"], ["water", "Solvent"]], "Kool-Aid"],
    ["Sweet tea is made by stirring sugar into brewed tea (mostly water).", [["sugar", "Solute"], ["water", "Solvent"]], "sweet tea"],
    ["Soda is made by dissolving carbon dioxide gas and flavor syrup into water.", [["carbon dioxide", "Solute"], ["flavor syrup", "Solute"], ["water", "Solvent"]], "soda"],
    ["Brass is made by melting a small amount of zinc into a larger amount of copper.", [["zinc", "Solute"], ["copper", "Solvent"]], "brass"],
    ["Air is mostly nitrogen, with oxygen and a little argon mixed in.", [["oxygen", "Solute"], ["argon", "Solute"], ["nitrogen", "Solvent"]], "air"],
    ["Lemonade is made by stirring lemon juice and sugar into water.", [["lemon juice", "Solute"], ["sugar", "Solute"], ["water", "Solvent"]], "lemonade"],
    ["Saline for contact lenses is a small amount of salt dissolved in water.", [["salt", "Solute"], ["water", "Solvent"]], "saline"],
    ["Hot cocoa is made by stirring cocoa powder and sugar into hot water.", [["cocoa powder", "Solute"], ["sugar", "Solute"], ["hot water", "Solvent"]], "hot cocoa"]];
  const CLASSES = ["Element", "Compound", "Homogeneous Mixture", "Heterogeneous Mixture"];
  const L4Q = [["Heating water makes most solids, like sugar, ___ soluble.", "More"],
    ["Heating water makes gases, like carbon dioxide, ___ soluble.", "Less"],
    ["Raising the pressure of a gas above a liquid makes the gas ___ soluble.", "More"],
    ["Opening a soda lowers the pressure above it, so carbon dioxide becomes ___ soluble and bubbles out.", "Less"],
    ["A warm soda goes flat faster than a cold one because gases are ___ soluble at higher temperatures.", "Less"],
    ["You can dissolve ___ sugar in hot tea than in iced tea.", "More"],
    ["Fish can struggle in warm water because oxygen is ___ soluble in warm water.", "Less"],
    ["A scuba diver deep underwater breathes air at high pressure, so ___ nitrogen dissolves in their blood.", "More"],
    ["Cooling a hot, saturated sugar solution makes the sugar ___ soluble, so sugar crystals can form.", "Less"],
    ["Sealing a soda bottle under high pressure at the factory lets ___ carbon dioxide dissolve.", "More"]];
  // solubility in g per 100 g water (class curve values)
  const CURVE = { "potassium nitrate (KNO3)": [13, 21, 32, 46, 64, 85, 106, 138, 169], "sodium chloride (NaCl)": [36, 36, 36, 36, 37, 37, 37, 38, 38],
    "potassium chloride (KCl)": [28, 31, 34, 37, 40, 43, 46, 48, 51] };
  function curveSVG() {
    const W = 420, H = 300, x = t => 50 + t * 4.3, y = g => 260 - g * 1.4;
    let s = `<svg class="fig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Solubility curves">`;
    for (let t = 0; t <= 80; t += 10) s += `<line x1="${x(t)}" y1="${y(0)}" x2="${x(t)}" y2="${y(170)}" stroke="#ccc"/><text x="${x(t)}" y="${y(0) + 16}" font-size="12" text-anchor="middle">${t}</text>`;
    for (let g = 0; g <= 170; g += 10) s += `<line x1="${x(0)}" y1="${y(g)}" x2="${x(80)}" y2="${y(g)}" stroke="${g % 50 ? "#eee" : "#ccc"}"/>${g % 20 ? "" : `<text x="${x(0) - 6}" y="${y(g) + 4}" font-size="12" text-anchor="end">${g}</text>`}`;
    const dash = ["", "6 4", "2 3"];
    Object.entries(CURVE).forEach(([n, v], i) => {
      s += `<polyline fill="none" stroke="#000" stroke-width="2" ${dash[i] ? `stroke-dasharray="${dash[i]}"` : ""} points="${v.map((g, k) => `${x(k * 10)},${y(g)}`).join(" ")}"/>`;
      const ly = y(165) + i * 18;
      s += `<rect x="${x(1)}" y="${ly - 10}" width="150" height="16" fill="#fff"/><line x1="${x(2)}" y1="${ly - 3}" x2="${x(8)}" y2="${ly - 3}" stroke="#000" stroke-width="2" ${dash[i] ? `stroke-dasharray="${dash[i]}"` : ""}/><text x="${x(9)}" y="${ly + 1}" font-size="12">${n.split(" (")[1].replace(")", "").replace(/(\d)/g, "<tspan font-size='9' dy='3'>$1</tspan>")}</text>`;
    });
    s += `<text x="${x(40)}" y="${H - 4}" font-size="13" text-anchor="middle">Temperature (°C)</text><text x="12" y="${y(85)}" font-size="13" transform="rotate(-90 12 ${y(85)})" text-anchor="middle">Grams dissolved in 100 g water</text></svg>`;
    return s;
  }

  window.PSP.add(5, {
    1: () => [match(L1, 7, true)],
    2: () => {
      const z = sample(Array.from({ length: 20 }, (_, i) => i + 1), 10);
      return [
        match(L2, 8),
        { target: "Distinguish between a homogeneous and heterogeneous mixture", how: "Identify each mixture as Homogeneous or Heterogeneous.", kind: "pick", cols: 4, options: ["Homogeneous", "Heterogeneous"],
          items: shuffle([...sample(HOMO, 2), ...sample(HETERO, 2)]).map(q => ({ q, a: HOMO.includes(q) ? "Homogeneous" : "Heterogeneous" })),
          tip: "Homogeneous: the same all the way through (you can't see separate parts). Heterogeneous: you can see different parts." },
        { target: "Distinguish between an element and a compound", how: "Determine if each is an element or a compound.", kind: "pick", cols: 4, options: ["Element", "Compound"],
          items: shuffle([...sample(ELEMENTS, 2), ...sample(COMPOUNDS, 2)]).map(q => ({ q, a: ELEMENTS.includes(q) ? "Element" : "Compound" })) },
        { target: "Know the names and symbols of the elements with atomic number 1-20", how: "Part A: give the symbol for each element name. Capital letters count.",
          kind: "table", head: ["Name", "Symbol"], rows: z.slice(0, 5).map(i => ({ q: EL[i].name[0].toUpperCase() + EL[i].name.slice(1), cells: [{ a: EL[i].sym, exact: 1 }] })) },
        { target: "Know the names and symbols of the elements with atomic number 1-20", how: "Part B: give the name for each symbol. Spelling counts.",
          kind: "table", head: ["Symbol", "Name"], rows: z.slice(5).map(i => ({ q: EL[i].sym, cells: [{ a: EL[i].name }] })) },
      ];
    },
    3: () => {
      const sc = sample(SCEN, 2);
      const sub = shuffle([...sample(ELEMENTS, 2).map(q => [q, "Element"]), ...sample(COMPOUNDS, 2).map(q => [q, "Compound"]),
        ...sample(HOMO, 2).map(q => [q, "Homogeneous Mixture"]), ...sample(HETERO, 2).map(q => [q, "Heterogeneous Mixture"])]);
      return [
        { target: "Classify a substance as an element, compound, homogeneous mixture or heterogeneous mixture", how: "Classify each substance.",
          kind: "table", head: ["Substance", "Classification"], rows: sub.map(([q, a]) => ({ q, cells: [{ opts: CLASSES, a }] })) },
        ...sc.map(([story, parts, sol], k) => ({ target: "Identify the solute and solvent in a solution", how: k ? "Another one." : "Read the scenario. Identify each part as a solute or the solvent, then name the solution.",
          intro: `<p>${esc(story)}</p>`, kind: "table", head: ["Part", "Answer"],
          rows: [...parts.map(([q, a]) => ({ q, cells: [{ opts: ["Solute", "Solvent"], a }] })), { qh: "<b>The solution is</b>", cells: [{ opts: shuffle([...parts.map(p => p[0]), sol]), a: sol }] }],
          tip: "The solvent is the part there is the most of (it does the dissolving). The solute(s) dissolve in it." })),
      ];
    },
    4: () => {
      const names = Object.keys(CURVE), n = pick(names), t = rint(1, 7) * 10, g = CURVE[n][t / 10];
      const n2 = pick(names.filter(x => x !== n)), t2 = rint(1, 7) * 10, g2 = CURVE[n2][t2 / 10];
      const amt = Math.random() < 0.5 ? Math.max(5, g2 - rint(8, 15)) : g2 + rint(8, 15);
      return [
        { target: "Understand how the temperature of a solvent affects the solubility of a solute, and how the pressure of a gas above a liquid affects its solubility",
          how: "Fill in each blank with More or Less.", kind: "table", head: ["Statement", "More or Less?"], rows: sample(L4Q, 5).map(([q, a]) => ({ q, cells: [{ opts: ["More", "Less"], a }] })) },
        { target: "Understand how the temperature of a solvent affects the solubility of a solute", how: "Use the solubility curves to answer.",
          intro: curveSVG(), kind: "table", head: ["Question", "Answer"], rows: [
            { q: `How many grams of ${n} dissolve in 100 g of water at ${t}°C?`, cells: [{ num: g, abs: 3, unit: "g" }] },
            { q: `${amt} g of ${n2} is stirred into 100 g of water at ${t2}°C. The solution is…`, cells: [{ opts: ["Unsaturated", "Saturated, with extra solid left over"], a: amt < g2 ? "Unsaturated" : "Saturated, with extra solid left over" }] },
            { q: `Which substance's solubility changes the most as the water warms up?`, cells: [{ opts: names, a: names[0] }] }] },
      ];
    },
  });
})();
