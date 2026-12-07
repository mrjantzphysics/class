// Physical Science online practice (#ps-unit-N-practice, #ps-unit-N-practice-L2).
// Each unit/level is a short practice set laid out like the unit's Level 2-4 Assessment:
// numbered questions headed by the scale target, the same kinds of tables, typed answers.
// New questions every time ("New questions"); "Check my answers" marks each blank; "Show answers" fills them in.
// Content rules (from past audits): every wrong choice is a real term/item, and no wrong choice is also true.
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  // "Fe2(SO4)3" -> Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>; charges written as ^2+ -> superscript
  const chem = s => esc(s).replace(/\^([0-9]*[+−-])/g, "<sup>$1</sup>").replace(/([A-Za-z)])(\d+)/g, "$1<sub>$2</sub>");
  // answers are compared without case, spaces or hyphens: "Carbon Dioxide" = "carbon dioxide"
  const norm = s => String(s).toLowerCase().replace(/[−–]/g, "-").replace(/[\s\-]+/g, "").trim();

  // ---------- Unit 4 data ----------
  const PREFIX = ["", "mono", "di", "tri", "tetra", "penta", "hexa", "hepta", "octa", "nona", "deca"];
  const METALS = [ // symbol, name, charge (main group only for Levels 2-3)
    ["Li", "lithium", 1], ["Na", "sodium", 1], ["K", "potassium", 1], ["Rb", "rubidium", 1],
    ["Be", "beryllium", 2], ["Mg", "magnesium", 2], ["Ca", "calcium", 2], ["Sr", "strontium", 2], ["Ba", "barium", 2],
    ["Al", "aluminum", 3], ["Ga", "gallium", 3]];
  const ANIONS = [
    ["F", "fluoride", 1], ["Cl", "chloride", 1], ["Br", "bromide", 1], ["I", "iodide", 1],
    ["O", "oxide", 2], ["S", "sulfide", 2], ["Se", "selenide", 2], ["N", "nitride", 3], ["P", "phosphide", 3]];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function ionic(m, a) {
    const g = gcd(m[2], a[2]), nm = a[2] / g, na = m[2] / g;
    return { f: m[0] + (nm > 1 ? nm : "") + a[0] + (na > 1 ? na : ""), name: `${m[1]} ${a[1]}` };
  }
  const randIonic = () => ionic(pick(METALS), pick(ANIONS));
  // real covalent compounds: formula, [count1, element1], [count2, element2 root]
  const NONMETAL_NAME = { C: "carbon", N: "nitrogen", P: "phosphorus", S: "sulfur", Si: "silicon", B: "boron", Cl: "chlorine", Se: "selenium", H: "hydrogen", O: "oxygen", Xe: "xenon", I: "iodine", Br: "bromine" };
  const ROOT = { O: "oxide", F: "fluoride", Cl: "chloride", Br: "bromide", I: "iodide", S: "sulfide", H: "hydride", N: "nitride" };
  const COVALENT = [["CO", "C", 1, "O", 1], ["CO2", "C", 1, "O", 2], ["NO2", "N", 1, "O", 2], ["N2O", "N", 2, "O", 1], ["N2O3", "N", 2, "O", 3],
    ["N2O5", "N", 2, "O", 5], ["SO2", "S", 1, "O", 2], ["SO3", "S", 1, "O", 3], ["PCl3", "P", 1, "Cl", 3], ["PCl5", "P", 1, "Cl", 5],
    ["CCl4", "C", 1, "Cl", 4], ["SF6", "S", 1, "F", 6], ["P2O5", "P", 2, "O", 5], ["P4O10", "P", 4, "O", 10], ["SiO2", "Si", 1, "O", 2],
    ["CS2", "C", 1, "S", 2], ["BF3", "B", 1, "F", 3], ["NF3", "N", 1, "F", 3], ["Cl2O7", "Cl", 2, "O", 7], ["SiCl4", "Si", 1, "Cl", 4],
    ["PBr3", "P", 1, "Br", 3], ["SeO2", "Se", 1, "O", 2], ["S2Cl2", "S", 2, "Cl", 2], ["BCl3", "B", 1, "Cl", 3], ["N2F4", "N", 2, "F", 4],
    ["SiF4", "Si", 1, "F", 4], ["IF5", "I", 1, "F", 5], ["XeF4", "Xe", 1, "F", 4], ["P2S5", "P", 2, "S", 5], ["CBr4", "C", 1, "Br", 4],
    ["B2H6", "B", 2, "H", 6], ["N2O4", "N", 2, "O", 4], ["ClO2", "Cl", 1, "O", 2], ["SCl2", "S", 1, "Cl", 2], ["SeF6", "Se", 1, "F", 6]];
  function covName(c) {
    const [f, e1, n1, e2, n2] = c;
    const first = (n1 > 1 ? PREFIX[n1] : "") + NONMETAL_NAME[e1];
    const p = PREFIX[n2], root = ROOT[e2];
    // the a or o at the end of a prefix drops before "oxide" (monoxide, pentoxide); accept the full prefix too
    const vowel = root === "oxide" && /[ao]$/.test(p);
    const main = `${first} ${vowel ? p.slice(0, -1) : p}${root}`;
    const alt = vowel ? [`${first} ${p}${root}`] : [];
    return { f, name: main, alt };
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- question kinds ----------
  // match: { kind, bank: [terms], rows: [{ q, a }] } -> pick a term for each definition
  // pick:  { kind, options, items: [{ q, a }] }      -> pick one option under each item (like "Ionic or Covalent")
  // type:  { kind, head: [col1, col2], rows: [{ q, a, alt, hint }] } -> type the answer
  // Each section: { target, how, ...kind }

  const U4 = {
    1: () => [
      { target: "Recognize and recall specific terminology", how: "Match the terms provided below to their definitions.", kind: "match",
        bank: ["Ionic Bond", "Covalent Bond", "Metallic Bond", "Charge", "Valence Electron", "Lewis Dot Diagram"],
        rows: sample([
          { q: "An electron found in the outermost orbital of an atom", a: "Valence Electron" },
          { q: "A diagram that shows the number of valence electrons in each element", a: "Lewis Dot Diagram" },
          { q: "The result of electrons being added to or removed from an atom", a: "Charge" },
          { q: "A bond between a metal and a nonmetal, formed by the transfer of electrons", a: "Ionic Bond" },
          { q: "A bond between two or more nonmetals, formed by sharing electrons", a: "Covalent Bond" },
          { q: "A bond formed between metals", a: "Metallic Bond" }], 6) },
    ],
    2: () => {
      const ion = Array.from({ length: 30 }, randIonic).filter((x, i, a) => a.findIndex(y => y.f === x.f) === i);
      const cov = sample(COVALENT, 8).map(covName);
      const sort = shuffle([...ion.slice(0, 3).map(x => ({ q: x.f, a: "Ionic" })), ...cov.slice(0, 2).map(x => ({ q: x.f, a: "Covalent" }))]);
      return [
        { target: "Recognize and recall specific terminology", how: "Match the terms provided below to their definitions.", kind: "match",
          bank: ["Anion", "Cation", "Chemical Formula", "Polyatomic Ion", "Ionic Bond", "Valence Electron"],
          rows: shuffle([
            { q: "A negatively charged ion, usually a nonmetal", a: "Anion" },
            { q: "A positively charged ion, usually a metal", a: "Cation" },
            { q: "Gives the ratio of atoms in a molecule or ions in an ionic compound", a: "Chemical Formula" },
            { q: "A covalent compound that has a charge", a: "Polyatomic Ion" }]) },
        { target: "Given a chemical formula, identify the type of bonding that occurs", how: "Identify if the bonding in each compound is an Ionic or Covalent bond.",
          kind: "pick", options: ["Ionic", "Covalent"], items: sort, tip: "Ionic = metal + nonmetal. Covalent = nonmetal + nonmetal." },
        { target: "Given a list of prefixes, be able to name a covalent compound between two elements on the periodic table", how: "Give the correct name for each covalent compound listed below.",
          kind: "type", prefixes: true, head: ["Compound", "Name"], rows: cov.slice(2, 7).map(x => ({ q: x.f, a: x.name, alt: x.alt })) },
        { target: "Given the chemical formula of an ionic compound, identify its name", how: "Give the name of the ionic compounds below.",
          kind: "type", head: ["Compound", "Name"], rows: ion.slice(3, 7).map(x => ({ q: x.f, a: x.name })) },
      ];
    },
  };

  window.PS_PRACTICE = { 4: U4 };

  // ---------- page ----------
  const PREFIX_TABLE = `<table class="pfx"><tr><th>#</th>${PREFIX.slice(1).map((_, i) => `<td>${i + 1}</td>`).join("")}</tr>
    <tr><th>Prefix</th>${PREFIX.slice(1).map(p => `<td>${cap(p)}-</td>`).join("")}</tr></table>`;

  function sectionHTML(s, n) {
    let body = "";
    if (s.kind === "match") {
      body = `<p class="bank">${s.bank.map(esc).join(" &nbsp;·&nbsp; ")}</p>
        <table class="pq">${s.rows.map((r, i) => `<tr data-b><td class="ans"><select aria-label="Term"><option value="">choose a term</option>${s.bank.map(t => `<option>${esc(t)}</option>`).join("")}</select> <span class="fb"></span></td><td>${esc(r.q)}</td></tr>`).join("")}</table>`;
    } else if (s.kind === "pick") {
      body = `<table class="pq pgrid"><tr>${s.items.map(r => `<th>${chem(r.q)}</th>`).join("")}</tr>
        <tr>${s.items.map((r, i) => `<td data-b>${s.options.map(o => `<label><input type="radio" name="p${n}-${i}" value="${esc(o)}"> ${esc(o)}</label>`).join("<br>")} <span class="fb"></span></td>`).join("")}</tr></table>`;
    } else if (s.kind === "type") {
      body = `${s.prefixes ? PREFIX_TABLE : ""}<table class="pq"><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
        ${s.rows.map(r => `<tr data-b><td class="cmp">${chem(r.q)}</td><td><input type="text" autocomplete="off" spellcheck="false" aria-label="${esc(s.head[1])} for ${esc(r.q)}"> <span class="fb"></span></td></tr>`).join("")}</table>`;
    }
    return `<div class="psq" data-n="${n}"><p class="qh"><b>${n + 1}. ${esc(s.target)}.</b> <i>${esc(s.how)}</i></p>${body}${s.tip ? `<p class="tip hidden small">${esc(s.tip)}</p>` : ""}</div>`;
  }

  // every blank in order, with its correct answer(s)
  function blanks(s) {
    if (s.kind === "match") return s.rows.map(r => [r.a]);
    if (s.kind === "pick") return s.items.map(r => [r.a]);
    return s.rows.map(r => [r.a, ...(r.alt || [])]);
  }
  const valueOf = el => { const i = el.querySelector("select, input[type=text]"); if (i) return i.value;
    const r = el.querySelector("input:checked"); return r ? r.value : ""; };
  function setValue(el, v) { const i = el.querySelector("select, input[type=text]"); if (i) { i.value = v; return; }
    el.querySelectorAll("input[type=radio]").forEach(r => r.checked = r.value === v); }

  window.PS_PRACTICE_VIEW = function (app, c, u, lv) {
    const P = (window.PS_PRACTICE || {})[u.n] || {};
    const levels = [1, 2, 3, 4].filter(l => P[l]);
    if (!levels.includes(lv)) lv = levels[0];
    document.title = `Unit ${u.n} Online Practice · ${c.name}`;
    let set = [];
    const draw = () => {
      set = P[lv]();
      app.innerHTML = `
        <div class="ps psp">
          <p class="crumb"><a href="#${c.id}-unit-${u.n}">Unit ${u.n}: ${esc(u.name)}</a> › Online practice</p>
          <h2 class="first">Unit ${u.n} Online Practice: Level ${lv}</h2>
          <p class="lvnav">${[1, 2, 3, 4].map(l => l === lv ? `<b>Level ${l}</b>` : P[l] ? `<a href="#${c.id}-unit-${u.n}-practice-L${l}">Level ${l}</a>` : `<span class="gray">Level ${l}</span>`).join(" | ")}</p>
          <p class="small">These questions are set up like the Level ${lv} part of the unit assessment. Answer every blank, then check your answers. New questions gives you a fresh set.</p>
          ${set.map(sectionHTML).join("")}
          <p class="btns"><button data-a="check">Check my answers</button> <button data-a="show">Show answers</button> <button data-a="new">New questions</button>
            <span class="score" aria-live="polite"></span></p>
        </div>`;
      app.querySelector('[data-a="check"]').onclick = check;
      app.querySelector('[data-a="show"]').onclick = show;
      app.querySelector('[data-a="new"]').onclick = () => { draw(); window.scrollTo(0, 0); };
      app.querySelectorAll("input[type=text]").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") check(); }));
    };
    const each = f => set.forEach((s, n) => { const els = app.querySelectorAll(`.psq[data-n="${n}"] [data-b]`); blanks(s).forEach((ans, j) => f(els[j], ans, s)); });
    function check() {
      let right = 0, total = 0;
      each((el, ans) => {
        const v = valueOf(el), fb = el.querySelector(".fb"); total++;
        if (!v.trim()) { fb.className = "fb no"; fb.textContent = "(blank)"; return; }
        const ok = ans.some(a => norm(a) === norm(v));
        if (ok) right++;
        fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✓" : "✗";
      });
      app.querySelectorAll(".tip").forEach(t => t.classList.remove("hidden"));
      app.querySelector(".score").textContent = `${right} of ${total} correct`;
    }
    function show() {
      each((el, ans, s) => { setValue(el, s.kind === "type" ? cap(ans[0]) : ans[0]); const fb = el.querySelector(".fb"); fb.className = "fb"; fb.textContent = ""; });
      app.querySelectorAll(".tip").forEach(t => t.classList.remove("hidden"));
      app.querySelector(".score").textContent = "Answers filled in. Press New questions to try a fresh set.";
    }
    draw();
  };
})();
