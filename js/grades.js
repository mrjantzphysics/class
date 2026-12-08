// Grade calculator (students' idea, Riley 12-08). Everything stays in this browser (localStorage), nothing is sent anywhere.
// Year-long grade. Category weighting like the gradebook (Riley 12-08 honors: Test 60, Quiz 20, Lab 20): each category =
// total points earned / total points possible; overall = weighted average of the categories that have a score.
// Assignments listed here are pre-filled with their point values; students type what they earned and can add future ones.
// To add an assignment when it is graded: append [category, name, points] to the class list in ITEMS.
(function () {
  const CATS = [["test", "Tests"], ["quiz", "Quizzes"], ["lab", "Labs"]];
  const W = {
    honors: { test: 60, quiz: 20, lab: 20 },
    general: { test: 60, quiz: 20, lab: 20 }, // Riley 12-08: same weighting as honors
  };
  const ITEMS = {
    honors: [
      ["quiz", "Unit 0: Physics Skills Quiz", 20],
      ["quiz", "Quiz 1.1: Constant Velocity", 29],
      ["quiz", "Quiz 1.2: Kinematics #1", 18],
      ["quiz", "Quiz 1.3: Kinematics #2", 22],
      ["test", "Unit 1 Test: 1D Kinematics", 100],
      ["lab", "Unit 1 Labs", 50],
      ["quiz", "Quiz 2.1-2.3: Scalars, Vectors, Components", 32],
      ["quiz", "Quiz 2.4-2.6: Vectors and Relative Velocity", 18],
      ["test", "Unit 2 Test: 2D Kinematics", 100],
      ["lab", "Unit 2 Labs", 50],
      ["quiz", "Quiz 3.1: Forces and Free Body Diagrams", 34],
      ["quiz", "Quiz 3.2: Newton's Laws, Friction, Ramps", 28],
    ],
    general: [
      ["quiz", "Unit 0: Physics Skills Quiz", 20],
      ["quiz", "Unit 1.1 Quiz: Distance, Displacement, Speed, Vel.", 24],
      ["quiz", "Unit 1.2 Quiz: Kinematics", 24],
      ["test", "Unit 1 Test: 1D Kinematics", 100],
      ["lab", "Unit 1 Labs", 50],
      ["quiz", "Quiz 2.1-2.3: Vectors, Scalars, Components", 27],
      ["quiz", "Quiz 2.4-2.5: Resultants and Relative Velocity", 21],
      ["test", "Unit 2 Test: 2D Kinematics", 100],
      ["lab", "Unit 2 Labs", 50],
      ["quiz", "Quiz 3.1: Forces and Free Body Diagrams", 34],
      ["quiz", "Quiz 3.2-3.3: Newton's Laws, Friction, Ramps", 28],
    ],
  };
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const num = v => v === "" || v == null || isNaN(+v) ? null : +v;
  const pct = x => x == null ? "–" : `${(Math.round(x * 10) / 10).toFixed(1)}%`;

  window.GRADE_CLASSES = Object.keys(W); // honors + general only (AP and PS weights not given)
  window.GRADE_VIEW = function (app, c) {
    const KEY = `phys:grades2:${c.id}`;
    const w = W[c.id];
    const base = (ITEMS[c.id] || []).map(([cat, n, o], i) => ({ id: `b${i}:${n}`, cat, n, o }));
    let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    const init = () => { st.e = st.e || {}; st.c = st.c || {}; st.f = st.f || {}; st.x = st.x || {}; CATS.forEach(([k]) => { st.x[k] = st.x[k] || []; }); };
    init();
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
    document.title = `${c.name} · Grade Calculator`;

    const inp = (path, v, wd = 64, ph = "") => `<input class="gin" style="width:${wd}px" inputmode="decimal" data-p="${path}" value="${v == null ? "" : esc(v)}" placeholder="${ph}">`;
    // Corrections (Riley 12-08): half of the corrected points come back. "Points corrected" defaults to all missed points.
    const missed = (e, o) => num(e) == null || !num(o) ? null : Math.max(0, o - e);
    const eff = (e, o, cor, f) => { const m = missed(e, o); if (m == null) return null; if (!cor) return +e;
      const fx = num(f) == null ? m : Math.min(Math.max(0, +f), m); return +e + fx / 2; };
    const rowPct = (e, o, cor, f) => { const v = eff(e, o, cor, f); return v == null ? null : 100 * v / o; };
    const rows = cat => [
      ...base.filter(b => b.cat === cat).map(b => ({ name: esc(b.n), e: st.e[b.id], o: b.o, ep: `e.${b.id}`, op: null, cp: `c.${b.id}`, cor: !!st.c[b.id], fp: `f.${b.id}`, f: st.f[b.id] })),
      ...st.x[cat].map((r, i) => ({ name: inp(`x.${cat}.${i}.n`, r.n, 220, "Assignment"), e: r.e, o: r.o, ep: `x.${cat}.${i}.e`, op: `x.${cat}.${i}.o`, cp: `x.${cat}.${i}.c`, cor: !!r.c, fp: `x.${cat}.${i}.f`, f: r.f, del: `${cat}.${i}` })),
    ];
    function catPct(cat) {
      let e = 0, o = 0;
      rows(cat).forEach(r => { const v = eff(r.e, r.o, r.cor, r.f); if (v != null) { e += v; o += +r.o; } });
      return o ? 100 * e / o : null;
    }
    function totals() {
      const p = {}; let s = 0, ws = 0;
      CATS.forEach(([k]) => { p[k] = catPct(k); if (p[k] != null) { s += w[k] * p[k]; ws += w[k]; } });
      return { overall: ws ? s / ws : null, p };
    }
    const summary = t => CATS.map(([k, name]) => `${name} (${w[k]}%) ${pct(t.p[k])}`).join(" · ");

    function render() {
      const t = totals();
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › Grade Calculator</p>
        <h1>${esc(c.name)} · Grade Calculator</h1>
        <div class="gtot"><b>Overall: <span id="gtot">${pct(t.overall)}</span></b>
          <span class="small" id="gsum">${summary(t)}</span>
          <button class="gadd" id="greset">Clear all</button></div>
        ${CATS.map(([k, name]) => `<h2>${name} <span class="gp" data-cat="${k}">${pct(t.p[k])}</span></h2>
          <table class="seq gtab">${rows(k).map(r => `<tr><td>${r.name}</td><td class="nowrap">${inp(r.ep, r.e)} / ${r.op ? inp(r.op, r.o, 56, "pts") : `${r.o}`}</td><td><label class="gcor"><input type="checkbox" data-c="${r.cp}"${r.cor ? " checked" : ""}> Corrections</label>${r.cor ? `<div class="gfix">Points corrected: ${inp(r.fp, r.f, 48)} of <span class="gmiss">${missed(r.e, r.o) ?? "–"}</span> missed</div>` : ""}</td><td class="gp">${pct(rowPct(r.e, r.o, r.cor, r.f))}</td><td>${r.del ? `<button class="gx" data-del="${r.del}">✕</button>` : ""}</td></tr>`).join("")}
          <tr><td colspan="5"><button class="gadd" data-add="${k}">+ Add</button></td></tr></table>`).join("")}`;
      wire();
    }
    function setPath(path, v) {
      if (path.startsWith("e.")) { st.e[path.slice(2)] = v; return; }
      if (path.startsWith("f.")) { st.f[path.slice(2)] = v; return; }
      const [, cat, i, f] = path.split("."); st.x[cat][+i][f] = v;
    }
    function wire() {
      app.querySelectorAll("input.gin").forEach(el => el.oninput = () => { setPath(el.dataset.p, el.value.trim()); save(); refresh(); });
      app.querySelectorAll("input[data-c]").forEach(el => el.onchange = () => {
        const p = el.dataset.c; if (p.startsWith("c.")) st.c[p.slice(2)] = el.checked; else { const [, cat, i] = p.split("."); st.x[cat][+i].c = el.checked; }
        save(); render(); });
      app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { st.x[b.dataset.add].push({}); save(); render(); });
      app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { const [cat, i] = b.dataset.del.split("."); st.x[cat].splice(+i, 1); save(); render(); });
      const r = app.querySelector("#greset");
      r.onclick = () => { if (r.dataset.sure) { st = {}; init(); save(); render(); } else { r.dataset.sure = 1; r.textContent = "Click again to clear"; } };
    }
    // Update the numbers without re-rendering (keeps the cursor in the box).
    function refresh() {
      const t = totals();
      app.querySelector("#gtot").textContent = pct(t.overall);
      app.querySelector("#gsum").textContent = summary(t);
      app.querySelectorAll("h2 .gp").forEach(el => { el.textContent = pct(t.p[el.dataset.cat]); });
      app.querySelectorAll("tr").forEach(tr => {
        const e = tr.querySelector('input[data-p^="e."], input[data-p$=".e"]'), fi = tr.querySelector('input[data-p^="f."], input[data-p$=".f"]'), g = tr.querySelector("td.gp"); if (!e || !g) return;
        const o = tr.querySelector('input[data-p$=".o"]');
        const out = o ? o.value : (tr.children[1].textContent.split("/")[1] || "").trim();
        const cb = tr.querySelector("input[data-c]");
        g.textContent = pct(rowPct(e.value, out, cb && cb.checked, fi && fi.value));
        const ms = tr.querySelector(".gmiss"); if (ms) ms.textContent = missed(e.value, out) ?? "–";
      });
    }
    render();
  };
})();
