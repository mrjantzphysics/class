// Unit 2 Atomic Structure online practice (engine: js/ps-practice.js). Bohr models use sims/bohr-model.html, Lewis dots sims/lewis-dots.html.
(function () {
  const { esc, pick, shuffle, sample, rint, nuc, EL } = window.PSP;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const L1 = [["Atom", "The smallest particle of matter that has its own physical and chemical properties"],
    ["Electron", "A negatively charged subatomic particle located in the orbitals, with a mass of about zero"],
    ["Proton", "A positively charged subatomic particle located in the nucleus, with a mass of 1 amu"],
    ["Neutron", "An uncharged subatomic particle located in the nucleus, with a mass of 1 amu"],
    ["Atomic Number", "The number of protons in the nucleus; it determines the identity of the element"],
    ["Mass Number", "The total number of protons and neutrons in the nucleus"],
    ["Periodic Table", "A table of chemical elements arranged by atomic number"],
    ["Nucleus", "The center of the atom that contains most of its mass"],
    ["Orbital", "The regions of space around the nucleus where electrons can be found"]];
  const L2 = [["Isotope", "An atom of an element with the same number of protons and a different number of neutrons (different mass)"],
    ["Ion", "An electrically charged particle formed by an atom gaining or losing electrons"],
    ["Valence Electron", "An electron that is found in the outermost orbital of an atom"],
    ["Nuclear Symbol", "A symbol for an element showing the number of protons, the mass, and the charge"],
    ["Ion Charge", "The result of electrons being added to or removed from an atom"],
    ["Octet Rule", "Atoms tend to gain or lose electrons so that they have eight valence electrons"]];
  const match = (list, n, t) => { const rows = sample(list, n); return { target: t || "Recognize or recall terms", how: "Match the terms provided below to their definitions.", kind: "match",
    bank: list.map(x => x[0]), rows: rows.map(([a, q]) => ({ q, a })) }; };
  const mass = e => Math.round(e.mass);
  const pickEl = (lo, hi) => { let e; do { e = EL[rint(lo, hi)]; } while (e.sym === "Tc"); return e; };
  // elements whose rounded average mass is also the most abundant isotope
  const ABUND = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 33, 36, 37, 38, 39];
  // common ion charge by group (main group only)
  const ION = { 1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1 };
  const qtext = q => q === 0 ? "" : `${Math.abs(q) === 1 ? "" : Math.abs(q)}${q > 0 ? "+" : "−"}`;
  const MAIN = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

  // atom picture: nucleus with protons (+) and neutrons, electrons on orbitals
  function atomParts() {
    let s = `<svg class="fig" viewBox="0 0 300 220" width="390" height="286" role="img" aria-label="atom with labels">`;
    s += `<circle cx="130" cy="110" r="90" fill="none" stroke="#000"/><circle cx="130" cy="110" r="55" fill="none" stroke="#000"/><circle cx="130" cy="110" r="24" fill="none" stroke="#000" stroke-dasharray="3 3"/>`;
    [[122, 102, 1], [138, 102, 1], [122, 118, 0], [138, 118, 0], [130, 110, 1]].forEach(([x, y, p]) => s += `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#000"/>${p ? `<text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle">+</text>` : ""}`);
    [[130, 55], [185, 110], [130, 165], [75, 110], [130, 20], [220, 110]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="6" fill="#000"/><text x="${x}" y="${y + 3.5}" font-size="10" fill="#fff" text-anchor="middle">−</text>`);
    const lab = shuffle(["A", "B", "C", "D", "E"]);
    const pts = { Proton: [138, 102], Neutron: [122, 118], Electron: [185, 110], Nucleus: [113, 93], Orbital: [194, 175] };
    const at = { Proton: [270, 30], Neutron: [20, 200], Electron: [270, 110], Nucleus: [20, 30], Orbital: [270, 200] };
    const ans = {};
    Object.keys(pts).forEach((k, i) => { const [x1, y1] = pts[k], [x2, y2] = at[k]; ans[lab[i]] = k;
      s += `<line x1="${x1}" y1="${y1}" x2="${x2 + (x2 > 150 ? -10 : 10)}" y2="${y2 - 4}" stroke="#000"/><text x="${x2}" y="${y2}" font-size="16" font-weight="bold" text-anchor="middle">${lab[i]}</text>`; });
    return { svg: s + `</svg>`, ans };
  }
  // atom or ion picture for "identify the charge"
  function chargePic(z, n, e) {
    let s = `<svg class="fig" viewBox="0 0 220 220" width="190" height="190" role="img" aria-label="atom picture">`;
    s += `<circle cx="110" cy="110" r="28" fill="#fff" stroke="#000" stroke-width="2"/><text x="110" y="106" font-size="13" text-anchor="middle">${z} p⁺</text><text x="110" y="122" font-size="13" text-anchor="middle">${n} n</text>`;
    let left = e; [44, 62, 80, 98].forEach((r, i) => { const k = Math.min(left, i === 0 ? 2 : i === 3 ? 2 : 8); left -= k; if (!k && i) return;
      s += `<circle cx="110" cy="110" r="${r}" fill="none" stroke="#000"/>`;
      for (let j = 0; j < k; j++) { const a = -Math.PI / 2 + j * 2 * Math.PI / k; s += `<circle cx="${110 + r * Math.cos(a)}" cy="${110 + r * Math.sin(a)}" r="5" fill="#000"/>`; } });
    return s + `</svg>`;
  }
  const MODELS = ["Dalton", "Thomson", "Rutherford", "Bohr", "Modern (electron cloud)"];
  const DESC = [["Atoms are tiny, solid spheres that cannot be divided", "Dalton"], ["Negative electrons are scattered through a ball of positive charge, like plum pudding", "Thomson"],
    ["A tiny, dense, positive nucleus in the center, and the rest of the atom is mostly empty space", "Rutherford"], ["Electrons travel in set orbits (energy levels) around the nucleus", "Bohr"],
    ["Electrons are found in a cloud of likely locations; their exact paths can't be known", "Modern (electron cloud)"]];
  const WEAK = [["Weakness: it had no subatomic particles at all", "Dalton"], ["Weakness: it spread the positive charge through the whole atom instead of putting it in a nucleus", "Thomson"],
    ["Weakness: it didn't explain where the electrons are or why they don't fall into the nucleus", "Rutherford"],
    ["Weakness: real electrons don't move in fixed circular paths; it only worked well for hydrogen", "Bohr"],
    ["Strength: it is the model that best matches today's experiments", "Modern (electron cloud)"],
    ["Strength: it was the first to show the atom has negative particles inside it", "Thomson"],
    ["Strength: its gold foil experiment discovered the nucleus", "Rutherford"],
    ["Strength: it was the first to explain why atoms give off only certain colors of light (energy levels)", "Bohr"]];

  window.PSP.add(2, {
    1: () => { const a = atomParts(); return [
      match(L1, 6),
      { target: "Identify the different subatomic parts of an atom given a picture", how: "Name each labeled part of the atom.", intro: a.svg,
        kind: "table", head: ["Label", "Part"], rows: Object.keys(a.ans).sort().map(k => ({ q: k, cells: [{ opts: ["Proton", "Neutron", "Electron", "Nucleus", "Orbital"], a: a.ans[k] }] })) },
    ]; },
    2: () => {
      const t1 = Array.from({ length: 3 }, () => pickEl(1, 56)), t2 = Array.from({ length: 3 }, () => pickEl(1, 56));
      const pics = Array.from({ length: 2 }, () => { const e = EL[pick(MAIN)], q = Math.random() < 0.3 ? 0 : ION[e.group] || 0; return { e, q, n: mass(e) - e.z }; });
      return [
        match(L2, 6),
        { target: "Given the mass and atomic number, determine the number of protons, electrons, and neutrons", how: "Use your periodic table to fill in the table (neutral atoms).",
          kind: "grid", head: ["Element", "Atomic mass", "Atomic #", "Protons", "Neutrons", "Electrons"],
          rows: t1.map(e => ({ q: [`${cap(e.name)} (${e.sym})`, mass(e)], cells: [null, null, { num: e.z, abs: 0 }, { num: e.z, abs: 0 }, { num: mass(e) - e.z, abs: 0 }, { num: e.z, abs: 0 }] })),
          tip: "Protons = atomic number. Neutrons = atomic mass − atomic number. In a neutral atom, electrons = protons." },
        { target: "Given the number of protons and neutrons, determine the atomic number, atomic mass, and charge", how: "Fill in the table (neutral atoms).",
          kind: "grid", head: ["Protons", "Neutrons", "Element", "Atomic #", "Atomic mass", "Electrons"],
          rows: t2.map(e => ({ q: [e.z, mass(e) - e.z], cells: [null, null, { a: e.name, alt: [e.sym] }, { num: e.z, abs: 0 }, { num: mass(e), abs: 0 }, { num: e.z, abs: 0 }] })) },
        { target: "Identify the charge of an atom given a picture", how: "Count the protons and electrons. Write the charge (write 0 for a neutral atom).",
          kind: "table", head: ["Picture", "Charge"], rows: pics.map(p => ({ qh: chargePic(p.e.z, p.n, p.e.z - p.q), cells: [{ charge: p.q }] })),
          tip: "Charge = protons − electrons. More electrons than protons gives a negative charge." },
      ];
    },
    3: () => {
      const bohr = sample([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 2).map(z => `${EL[z].sym}-${mass(EL[z])}`);
      const dots = sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 3).map(z => EL[z].sym);
      const ns = Array.from({ length: 3 }, () => { const e = EL[pick(MAIN)], q = Math.random() < 0.3 ? 0 : ION[e.group] || 0; return { e, q, A: mass(e) + pick([0, 0, 1, 2]) }; });
      const mk = Array.from({ length: 3 }, () => { const e = EL[pick(MAIN.concat([35, 53, 34, 37, 38]))], q = Math.random() < 0.25 ? 0 : ION[e.group] || 0; return { e, q, A: mass(e) }; });
      const ab = sample(ABUND, 3).map(z => EL[z]);
      return [
        { target: "Create a Bohr model", how: "Build the Bohr model for each atom: protons and neutrons in the nucleus, electrons in each orbital.",
          kind: "sim", sim: "bohr-model.html", items: bohr, what: "Atom", label: t => esc(EL.find(e => e && e.sym === t.split("-")[0]).name.replace(/^./, c => c.toUpperCase()) + "-" + t.split("-")[1]) },
        { target: "Create a Lewis dot diagram", how: "Draw the Lewis dot diagram for each atom.", kind: "sim", sim: "lewis-dots.html", items: dots, what: "Atom",
          label: t => esc(EL.find(e => e && e.sym === t).name.replace(/^./, c => c.toUpperCase())) },
        { target: "Given the nuclear symbol of an atom or ion, determine the number of protons, electrons, neutrons, and the charge", how: "Fill in the table from each nuclear symbol.",
          kind: "table", head: ["Nuclear symbol", "Charge", "Atomic mass", "Atomic #", "Protons", "Neutrons", "Electrons"],
          rows: ns.map(x => ({ qh: nuc(x.A, x.e.z, x.e.sym, qtext(x.q)), cells: [{ charge: x.q }, { num: x.A, abs: 0 }, { num: x.e.z, abs: 0 }, { num: x.e.z, abs: 0 }, { num: x.A - x.e.z, abs: 0 }, { num: x.e.z - x.q, abs: 0 }] })),
          tip: "A positive ion lost electrons (fewer electrons than protons); a negative ion gained them." },
        { target: "Given the number of subatomic particles for an atom or ion, create the nuclear symbol", how: "Write the parts of each nuclear symbol.",
          kind: "grid", head: ["Protons", "Neutrons", "Electrons", "Mass number (top)", "Atomic # (bottom)", "Symbol", "Charge"],
          rows: mk.map(x => ({ q: [x.e.z, x.A - x.e.z, x.e.z - x.q], cells: [null, null, null, { num: x.A, abs: 0 }, { num: x.e.z, abs: 0 }, { a: x.e.sym, exact: 1 }, { charge: x.q }] })),
          tip: "Write 0 for the charge of a neutral atom." },
        { target: "Determine the most abundant isotope by looking at the atom's average atomic mass", how: "Fill in the average atomic mass from your periodic table, then predict the most abundant isotope (like Carbon-12).",
          kind: "table", head: ["Element", "Atomic mass", "Most abundant isotope"],
          rows: ab.map(e => ({ q: `${cap(e.name)} (${e.sym})`, cells: [{ num: e.mass, abs: 0.06 }, { a: `${cap(e.name)}-${mass(e)}`, alt: [`${e.sym}-${mass(e)}`, `${e.sym}${mass(e)}`] }] })),
          tip: "Round the average atomic mass to the nearest whole number. That isotope is the most common one." },
      ];
    },
    4: () => {
      // two or three isotopes; percentages add to 100
      const base = rint(10, 70), k = pick([2, 3]), iso = Array.from({ length: k }, (_, i) => Number((base + i + (rint(-3, 3) / 100)).toFixed(2)));
      let pct = k === 2 ? [rint(55, 92) + rint(0, 99) / 100] : [rint(55, 85) + rint(0, 99) / 100, rint(4, 12) + rint(0, 99) / 100];
      pct = pct.map(p => Number(p.toFixed(2))); pct.push(Number((100 - pct.reduce((a, b) => a + b, 0)).toFixed(2)));
      const avg = iso.reduce((t, m, i) => t + m * pct[i] / 100, 0);
      return [
        { target: "Calculate the average atomic mass of an element given the masses and abundance of its isotopes", how: "Average atomic mass = f₁M₁ + f₂M₂ + … (change each percent to a decimal first). Round to 2 decimal places.",
          intro: `<table class="pq"><tr><th>Mass of isotope</th><th>Percent abundance</th></tr>${iso.map((m, i) => `<tr><td>${m.toFixed(2)} amu</td><td>${pct[i].toFixed(2)} %</td></tr>`).join("")}</table>`,
          kind: "table", head: ["", "Answer"], rows: [{ q: "Average atomic mass", cells: [{ num: Number(avg.toFixed(2)), abs: 0.02, unit: "amu", show: avg.toFixed(2) }] }] },
        { target: "Compare and contrast different atomic models", how: "Match each description to its atomic model.", kind: "match", bank: MODELS, rows: shuffle(DESC).map(([q, a]) => ({ q, a })) },
        { target: "Identify the weaknesses and limitations of different atomic models", how: "Match each strength or weakness to its atomic model.", kind: "match", bank: MODELS,
          rows: shuffle([...sample(WEAK.slice(0, 5), 3), ...sample(WEAK.slice(5), 2)]).map(([q, a]) => ({ q, a })) },
      ];
    },
  });
})();
