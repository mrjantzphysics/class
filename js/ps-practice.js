// Physical Science online practice (#ps-unit-N-practice, #ps-unit-N-practice-L2). Engine + page.
// Each unit file (js/ps-practice-uN.js) registers PSP.add(N, { 1: () => sections, 2: ..., 3: ..., 4: ... }).
// A set is laid out like the unit's Level 2-4 Assessment: numbered questions headed by the scale target (bold)
// and the test's directions (italic), the same kinds of tables, typed answers.
// "New questions" draws a fresh set; "Check my answers" marks every blank; "Show answers" fills them in.
// Content rules (from past audits): every wrong choice is a real term/item, and no wrong choice is also true.
//
// Section kinds:
//   match { bank, rows: [{ q, a }] }                 pick a term for each definition
//   pick  { options, items: [{ q | qh, a }] }         choose one option under each item (qh = HTML, e.g. a picture)
//   table { head, rows: [{ q | qh, cells: [cell] }] } first column given, one blank per cell
//   grid  { head, rows: [{ q: [..], cells: [cell | null] }] }  null cell = given (q[k] shown)
//   sim   { sim, items }                             drawing tool (sims/<sim>?id=&f=item,item) embedded; results counted
// cell: { a, alt } typed text (no case/space/hyphen) · { a, exact: 1 } typed exactly (formulas)
//       { opts, a } dropdown · { num: value, tol | abs, unit } number (tol = fraction, abs = plus/minus)
// Optional on a section: intro (HTML above the table), ref [[a, b]] (two-row reference table), tip (shown after checking).
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const rint = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  // "Fe2(SO4)3" -> subscripts; "^2+" -> superscript charge
  const chem = s => esc(s).replace(/\^([0-9]*[+−-])/g, "<sup>$1</sup>").replace(/([A-Za-z)])(\d+)/g, "$1<sub>$2</sub>");
  // nuclear symbol: mass number over atomic number, left of the symbol; charge upper right
  const nuc = (A, Z, X, q) => `<span class="nuc"><span class="nz"><span>${A}</span><span>${Z}</span></span>${esc(X)}${q ? `<sup>${esc(q)}</sup>` : ""}</span>`;
  // answers are compared without case, spaces or hyphens: "Carbon Dioxide" = "carbon dioxide"
  const norm = s => String(s).toLowerCase().replace(/[−–]/g, "-").replace(/[\s\-]+/g, "").trim();
  const PREFIX = ["", "mono", "di", "tri", "tetra", "penta", "hexa", "hepta", "octa", "nona", "deca"];
  // elements 1-56: [symbol, name, average atomic mass, group, type] (type m metal, n nonmetal, d metalloid)
  const EL = [null, ...`H hydrogen 1.008 1 n|He helium 4.003 18 n|Li lithium 6.94 1 m|Be beryllium 9.012 2 m|B boron 10.81 13 d|C carbon 12.011 14 n|N nitrogen 14.007 15 n|O oxygen 15.999 16 n|F fluorine 18.998 17 n|Ne neon 20.180 18 n|Na sodium 22.990 1 m|Mg magnesium 24.305 2 m|Al aluminum 26.982 13 m|Si silicon 28.086 14 d|P phosphorus 30.974 15 n|S sulfur 32.06 16 n|Cl chlorine 35.45 17 n|Ar argon 39.948 18 n|K potassium 39.098 1 m|Ca calcium 40.078 2 m|Sc scandium 44.956 3 m|Ti titanium 47.867 4 m|V vanadium 50.942 5 m|Cr chromium 51.996 6 m|Mn manganese 54.938 7 m|Fe iron 55.845 8 m|Co cobalt 58.933 9 m|Ni nickel 58.693 10 m|Cu copper 63.546 11 m|Zn zinc 65.38 12 m|Ga gallium 69.723 13 m|Ge germanium 72.630 14 d|As arsenic 74.922 15 d|Se selenium 78.971 16 n|Br bromine 79.904 17 n|Kr krypton 83.798 18 n|Rb rubidium 85.468 1 m|Sr strontium 87.62 2 m|Y yttrium 88.906 3 m|Zr zirconium 91.224 4 m|Nb niobium 92.906 5 m|Mo molybdenum 95.95 6 m|Tc technetium 98 7 m|Ru ruthenium 101.07 8 m|Rh rhodium 102.91 9 m|Pd palladium 106.42 10 m|Ag silver 107.87 11 m|Cd cadmium 112.41 12 m|In indium 114.82 13 m|Sn tin 118.71 14 m|Sb antimony 121.76 15 d|Te tellurium 127.60 16 d|I iodine 126.90 17 n|Xe xenon 131.29 18 n|Cs cesium 132.91 1 m|Ba barium 137.33 2 m`
    .split("|").map((r, i) => { const [sym, name, mass, group, type] = r.split(" "); return { z: i + 1, sym, name, mass: +mass, group: +group, type }; })];
  const period = z => z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : 6;
  const valence = e => e.group <= 2 ? e.group : e.group >= 13 ? (e.z === 2 ? 2 : e.group - 10) : null;
  window.PS_PRACTICE = window.PS_PRACTICE || {};
  window.PSP = { esc, pick, shuffle, sample, rint, cap, chem, nuc, EL, period, valence, add: (n, U) => { window.PS_PRACTICE[n] = U; } };

  // ---------- page ----------
  const PREFIX_TABLE = `<table class="pfx"><tr><th>#</th>${PREFIX.slice(1).map((_, i) => `<td>${i + 1}</td>`).join("")}</tr>
    <tr><th>Prefix</th>${PREFIX.slice(1).map(p => `<td>${cap(p)}-</td>`).join("")}</tr></table>`;
  const qcell = r => r.qh != null ? r.qh : chem(r.q);
  const input = (c, label) => c.opts
    ? `<select aria-label="${esc(label)}"><option value="">choose</option>${c.opts.map(o => `<option>${esc(o)}</option>`).join("")}</select>`
    : `<input type="text" autocomplete="off" spellcheck="false" ${c.num != null || c.charge != null ? `class="nm"` : c.exact ? `class="fx"` : c.short ? `class="sh"` : ""} aria-label="${esc(label)}">${c.unit ? ` ${esc(c.unit)}` : ""}`;
  let simSeq = 0;

  function sectionHTML(s, n) {
    let body = "";
    if (s.kind === "match") {
      body = `<p class="bank">${s.bank.map(esc).join(" &nbsp;·&nbsp; ")}</p>
        <table class="pq">${s.rows.map(r => `<tr data-b><td class="ans"><select aria-label="Term"><option value="">choose a term</option>${s.bank.map(t => `<option>${esc(t)}</option>`).join("")}</select> <span class="fb"></span></td><td>${esc(r.q)}</td></tr>`).join("")}</table>`;
    } else if (s.kind === "pick") {
      const cols = s.cols || 5;
      const rows = []; for (let i = 0; i < s.items.length; i += cols) rows.push(s.items.slice(i, i + cols).map((r, k) => [r, i + k]));
      body = rows.map(row => `<table class="pq pgrid"><tr>${row.map(([r]) => `<th>${qcell(r)}</th>`).join("")}</tr>
        <tr>${row.map(([r, i]) => `<td data-b>${s.options.map(o => `<label><input type="radio" name="p${n}-${i}" value="${esc(o)}"> ${esc(o)}</label>`).join("<br>")} <span class="fb"></span></td>`).join("")}</tr></table>`).join("");
    } else if (s.kind === "table") {
      body = `<table class="pq"><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
        ${s.rows.map(r => `<tr><td class="cmp">${qcell(r)}</td>${r.cells.map((c, k) => `<td data-b>${input(c, (s.head[k + 1] || "Answer") + " for " + (r.q || ""))} <span class="fb"></span></td>`).join("")}</tr>`).join("")}</table>`;
    } else if (s.kind === "grid") {
      body = `<table class="pq"><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
        ${s.rows.map(r => `<tr>${r.cells.map((c, k) => c ? `<td data-b>${input(c, s.head[k])} <span class="fb"></span></td>` : `<td class="cmp">${r.q[k] == null || r.q[k] === "" ? "—" : r.qh ? r.q[k] : chem(String(r.q[k]))}</td>`).join("")}</tr>`).join("")}</table>`;
    } else if (s.kind === "sim") {
      s.id = "sim" + (++simSeq);
      const label = s.label || (f => chem(f));
      body = `<div class="simbox"><iframe class="psim" src="sims/${s.sim}?id=${s.id}&f=${encodeURIComponent(s.items.join(","))}" title="Drawing tool" data-sim="${s.id}"></iframe></div>
        <table class="pq"><tr><th>${esc(s.what || "Compound")}</th>${s.items.map(f => `<td class="cmp">${label(f)}</td>`).join("")}</tr>
        <tr><th>Your drawing</th>${s.items.map((f, i) => `<td data-b data-simi="${i}"><span class="st">not checked yet</span> <span class="fb"></span></td>`).join("")}</tr></table>`;
    }
    if (s.prefixes) body = PREFIX_TABLE + body;
    if (s.ref) body = `<p class="small">${esc(s.refTitle || "Reference")}:</p><table class="pfx ref"><tr>${s.ref.map(r => `<td>${chem(r[0])}</td>`).join("")}</tr><tr>${s.ref.map(r => `<td>${esc(r[1])}</td>`).join("")}</tr></table>` + body;
    if (s.intro) body = `<div class="intro">${s.intro}</div>` + body;
    const tip = s.tip || help("hints", s.target), ex = help("examples", s.target);
    return `<div class="psq" data-n="${n}"><p class="qh"><b>${n + 1}. ${esc(s.target)}.</b> <i>${esc(s.how)}</i></p>${ex ? `<details class="ex"><summary>See a worked example</summary>${ex}</details>` : ""}${body}${tip ? `<p class="tip hidden small"><b>Hint:</b> ${esc(tip)}</p>` : ""}</div>`;
  }

  // hints + worked examples by target (js/ps-help.js); first entry whose key starts the target wins
  const help = (k, t) => { const H = (window.PS_HELP || {})[k] || [], hit = H.find(([key]) => String(t || "").startsWith(key)); return hit ? hit[1] : ""; };
  // the targets a level practices, from its sections ("Recognize or recall terms: accuracy..." counts as "Recognize or recall terms")
  const levelTargets = (n, l) => {
    const P = (window.PS_PRACTICE || {})[n]; if (!P || !P[l]) return [];
    const all = [];
    for (let k = 0; k < 6; k++) P[l]().forEach(s => { const t = String(s.target || "").replace(/:.*$/, ""); if (t && !all.includes(t)) all.push(t); });
    return all.filter(t => !all.some(o => o !== t && o.startsWith(t)));
  };
  window.PS_LEVEL_TARGETS = levelTargets;
  const targetBox = (n, l) => { const ts = levelTargets(n, l); return ts.length ? `<div class="lvt"><b>Level ${l}: you should be able to</b><ul>${ts.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""; };

  // every blank in order
  function blanks(s) {
    if (s.kind === "match") return s.rows.map(r => ({ ans: [r.a] }));
    if (s.kind === "pick") return s.items.map(r => ({ ans: [r.a] }));
    if (s.kind === "sim") return s.items.map((f, i) => ({ sim: i }));
    return s.rows.flatMap(r => r.cells.filter(Boolean).map(c => c.charge != null ? { charge: c.charge } : c.num != null ? { num: c.num, tol: c.tol, abs: c.abs, dp: c.dp, show: c.show }
      : { ans: [c.a, ...(c.alt || [])], exact: c.exact, opts: !!c.opts }));
  }
  const valueOf = el => { const i = el.querySelector("select, input[type=text]"); if (i) return i.value;
    const r = el.querySelector("input:checked"); return r ? r.value : ""; };
  function setValue(el, v) { const i = el.querySelector("select, input[type=text]"); if (i) { i.value = v; return; }
    el.querySelectorAll("input[type=radio]").forEach(r => r.checked = r.value === v); }
  // "2+", "+2", "2−", "-2", "+", "0", "none", "neutral" -> number
  function charge(v) {
    v = v.trim().toLowerCase().replace(/[−–]/g, "-").replace(/\s/g, "");
    if (/^(0|none|neutral|nocharge)$/.test(v)) return 0;
    const m = v.match(/^([+-]?)(\d*)([+-]?)$/); if (!m || (!m[1] && !m[3]) || (m[1] && m[3])) return NaN;
    return (m[1] || m[3]) === "-" ? -(+(m[2] || 1)) : +(m[2] || 1);
  }
  const chargeText = n => n === 0 ? "0" : `${Math.abs(n)}${n > 0 ? "+" : "−"}`;
  function same(b, v) {
    if (b.charge != null) return charge(v) === b.charge;
    if (b.num != null) {
      if (b.dp != null && ((v.split(".")[1] || "").replace(/\D/g, "").length !== b.dp)) return false;
      const x = parseFloat(v.replace(/[−–]/g, "-").replace(/,/g, "").replace(/\s/g, ""));
      if (isNaN(x)) return false;
      const tol = b.abs != null ? b.abs : Math.abs(b.num) * (b.tol != null ? b.tol : 0.02);
      return Math.abs(x - b.num) <= tol + 1e-9;
    }
    if (b.exact) return b.ans.some(a => a.replace(/\s/g, "") === v.replace(/\s/g, "").replace(/[−–]/g, "-"));
    return b.ans.some(a => norm(a) === norm(v));
  }
  const shown = b => b.charge != null ? chargeText(b.charge) : b.num != null ? (b.show || String(b.num)) : b.ans[0];

  // results posted by the embedded drawing tools
  const simRes = {};
  window.addEventListener("message", e => {
    const d = e.data || {};
    if (d.type === "psim-h" && d.id) { const f = document.querySelector(`iframe[data-sim="${d.id}"]`); if (f) f.style.height = Math.max(300, d.h + 8) + "px"; return; }
    if (d.type !== "psim" || !d.id) return;
    (simRes[d.id] = simRes[d.id] || {})[d.i] = d.ok;
    const st = document.querySelector(`.psq iframe[data-sim="${d.id}"]`)?.closest(".psq").querySelector(`[data-simi="${d.i}"] .st`);
    if (st) st.textContent = d.ok ? "✓ drawn correctly" : "not correct yet";
  });

  // the same level's printed practice (from js/ps.js PS_UNITS), so students can switch between online and printed
  const DRIVE = { d: i => `https://docs.google.com/document/d/${i}/edit?usp=sharing`, s: i => `https://docs.google.com/presentation/d/${i}/edit?usp=sharing`, f: i => `https://drive.google.com/file/d/${i}/view?usp=sharing` };
  function printed(u, lv) {
    const xs = (u.notes || []).filter(x => !x.x && (!x.lv || x.lv.includes(lv)));
    return `<div class="box prt"><b class="t">Notes for Level ${lv}</b>${xs.length ? xs.map(x => `<a href="${DRIVE[x.k](x.i)}" target="_blank" rel="noopener">${esc(x.t)}</a>${x.lv ? ` <span class="small">(Level${x.lv.length > 1 ? "s" : ""} ${x.lv.join(", ")})</span>` : ""}`).join("<br>") : `<span class="gray">None yet</span>`}
      <br><a href="#ps-unit-${u.n}">All Unit ${u.n} notes and practice</a></div>`;
  }

  // Midterm review quiz: Level 1 vocabulary + two Level 2 sections from each unit, a few rows of each.
  const trim = (s, k) => {
    const key = s.kind === "pick" ? "items" : "rows";
    if (s[key] && s[key].length > k) { const keep = sample(s[key].map((_, i) => i), k).sort((a, b) => a - b); s[key] = keep.map(i => s[key][i]); }
    return s;
  };
  window.PS_QUIZ_SET = function (units) {
    const out = [];
    units.forEach(n => {
      const P = window.PS_PRACTICE[n]; if (!P) return;
      const name = ((window.PS_UNITS || []).find(u => u.n === n) || {}).name || "";
      // Riley 12-10 "more questions": 6 vocabulary rows + 3 Level 2 sections of 4 rows (grids 2) per unit, about 110 blanks
      const l1 = (P[1] ? P[1]() : []).filter(s => s.kind === "match").slice(0, 1).map(s => trim(s, 6));
      const l2 = sample((P[2] ? P[2]() : []).filter(s => s.kind !== "sim"), 3).map(s => trim(s, s.kind === "grid" ? 2 : 4));
      l1.forEach(s => { s.lv = 1; }); l2.forEach(s => { s.lv = 2; });
      [...l1, ...l2].forEach((s, i) => { s.unit = n; if (!i) s.unitHead = `Unit ${n}: ${name}`; out.push(s); });
    });
    return out;
  };

  window.PS_PRACTICE_VIEW = function (app, c, u, lv, opt) {
    const P = u ? (window.PS_PRACTICE[u.n] || {}) : {};
    const levels = [1, 2, 3, 4].filter(l => P[l]);
    if (!opt && !levels.includes(lv)) lv = levels[0];
    document.title = opt ? `${opt.title} · ${c.name}` : `Unit ${u.n} Online Practice · ${c.name}`;
    let set = [], first = null, shownAns = false, saved = false;   // saved: this set's first check is in PROG (Riley 12-30)
    const draw = () => {
      set = opt ? opt.gen() : P[lv](); first = null; shownAns = false; saved = false;
      set.forEach(s => { if (s.kind === "type") { s.kind = "table"; s.rows = s.rows.map(r => ({ q: r.q, qh: r.qh, cells: [{ a: r.a, alt: r.alt }] })); } });
      app.innerHTML = `
        <div class="ps psp">
          ${opt ? opt.head : `<p class="crumb"><a href="#${c.id}-unit-${u.n}">Unit ${u.n}: ${esc(u.name)}</a> › Online practice</p>
          <h2 class="first">Unit ${u.n} Online Practice: Level ${lv}</h2>
          <p class="lvnav">${[1, 2, 3, 4].map(l => (l === lv ? `<b>Level ${l}</b>` : P[l] ? `<a href="#${c.id}-unit-${u.n}-practice-L${l}">Level ${l}</a>` : `<span class="gray">Level ${l}</span>`) + (P[l] && window.PROG ? " " + PROG.psBadge(`ps:${u.n}-L${l}`) : "")).join(" | ")}</p>
          ${targetBox(u.n, lv)}
          ${printed(u, lv)}
          <p class="small">${lv === 1 ? "Level 1 is the unit's vocabulary." : `These questions are set up like the Level ${lv} part of the unit assessment.`} Flag any question you want to come back to, and press Submit at the end. New questions gives you a fresh set.</p>`}
          <div class="tmq">${set.map((s, n) => (s.unitHead ? `<h3 class="qunit">${esc(s.unitHead)}</h3>` : "") + sectionHTML(s, n)).join("")}</div>
          <div class="tmr"><p class="btns pbtns"><span class="tmpost"><span class="score" aria-live="polite"></span> <button class="pb1" data-a="check">Check again</button> <button class="pb2" data-a="show">Show answers</button></span><span class="pbgap"></span><button class="pb3" data-a="new">↻ New questions</button></p>
          <div class="unitscore"></div></div>
        </div>`;
      app.querySelector('[data-a="check"]').onclick = check;
      app.querySelector('[data-a="show"]').onclick = show;
      app.querySelector('[data-a="new"]').onclick = () => { draw(); window.scrollTo(0, 0); };
      // Riley 12-10: test mode (numbers, flags, Submit at the end) everywhere, Physical Science included
      const pgs = [...app.querySelectorAll(".psq")];
      tm = window.TESTMODE.attach({ host: app.querySelector(".tmq"), pages: pgs, title: opt ? opt.title : `Unit ${u.n} Level ${lv}`, results: app.querySelector(".tmr"),
        answered: k => [...pgs[k].querySelectorAll("[data-b]")].some(el => valueOf(el).trim() || (el.querySelector(".st") && el.querySelector(".st").textContent !== "not checked yet")),
        submit: () => { check(); return pgs.map(pg => !pg.querySelector(".fb.no") && !!pg.querySelector(".fb.ok")); } });
      app.querySelectorAll("input[type=text]").forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter" && tm.state.done) check(); }));
    };
    let tm = null;
    const each = f => set.forEach((s, n) => { const els = app.querySelectorAll(`.psq[data-n="${n}"] [data-b]`); blanks(s).forEach((b, j) => f(els[j], b, s)); });
    function check() {
      let right = 0, total = 0;
      each((el, b, s) => {
        const fb = el.querySelector(".fb"); total++;
        if (b.sim != null) { const ok = (simRes[s.id] || {})[b.sim] === true; if (ok) right++;
          fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✓" : "✗"; return; }
        const v = valueOf(el);
        if (!v.trim()) { fb.className = "fb no"; fb.textContent = "(blank)"; return; }
        const ok = same(b, v);
        if (ok) right++;
        fb.className = "fb " + (ok ? "ok" : "no"); fb.textContent = ok ? "✓" : "✗";
      });
      app.querySelectorAll(".psq").forEach(q => { const t = q.querySelector(".tip"); if (t) t.classList.toggle("hidden", !q.querySelector(".fb.no")); });
      app.querySelector(".score").textContent = `${right} of ${total} correct`;
      if (!saved && !shownAns && window.PROG) { saved = true; PROG.set(opt ? `ps:${opt.title}` : `ps:${u.n}-L${lv}`, right, total); }   // first check of each set
      if (set.some(s => s.unit)) {
        const rs = []; each((el, b, s) => rs.push({ unit: s.unit, lv: s.lv, target: s.target, term: s.kind === "match" ? b.ans[0] : "", ok: !!el.querySelector(".fb.ok") }));
        if (!first && !shownAns) first = rs;
        app.querySelector(".unitscore").innerHTML = window.PS_RESULTS_HTML(c, rs, first, { what: (opt && opt.title) || "Quiz", shown: shownAns });
      }
    }
    function show() {
      shownAns = true;
      each((el, b, s) => {
        const fb = el.querySelector(".fb"); fb.className = "fb"; fb.textContent = "";
        if (b.sim != null) { const st = el.querySelector(".st"); if (st) st.textContent = "answer shown"; (simRes[s.id] = simRes[s.id] || {})[b.sim] = false; return; }
        const v = shown(b);
        setValue(el, el.querySelector("input[type=text]") && !b.exact && b.num == null && b.charge == null ? cap(v) : v);
      });
      app.querySelectorAll("iframe.psim").forEach(f => f.contentWindow && f.contentWindow.postMessage({ type: "psim-show" }, "*"));
      app.querySelectorAll(".tip").forEach(t => t.classList.remove("hidden"));
      app.querySelector(".score").textContent = "Answers filled in. Press New questions to try a fresh set.";
    }
    draw();
  };
})();
