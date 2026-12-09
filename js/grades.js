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
  // Letter grade (students asked, 12-09). District cutoffs (Riley 12-09 gradebook screenshot).
  const CUTS = [[98, "A+"], [93, "A"], [90, "A-"], [87, "B+"], [83, "B"], [80, "B-"], [77, "C+"], [73, "C"], [70, "C-"], [67, "D+"], [63, "D"], [60, "D-"]];
  const letter = x => x == null ? "" : ` (${(CUTS.find(([m]) => Math.round(x * 10) / 10 >= m) || [0, "F"])[1]})`;

  window.GRADE_CLASSES = Object.keys(W); // honors + general only (AP and PS weights not given)
  window.GRADE_VIEW = function (app, c) {
    const KEY = `phys:grades2:${c.id}`;
    const w = W[c.id];
    const base = (ITEMS[c.id] || []).map(([cat, n, o], i) => ({ id: `b${i}:${n}`, cat, n, o }));
    let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    const init = () => { st.e = st.e || {}; st.x = st.x || {}; CATS.forEach(([k]) => { st.x[k] = st.x[k] || []; }); };
    init();
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
    document.title = `${c.name} · Grade Calculator`;

    const inp = (path, v, wd = 64, ph = "") => `<input class="gin" style="width:${wd}px" inputmode="decimal" data-p="${path}" value="${v == null ? "" : esc(v)}" placeholder="${ph}">`;
    const rowPct = (e, o) => num(e) != null && num(o) ? 100 * e / o : null;
    const rows = cat => [
      ...base.filter(b => b.cat === cat).map(b => ({ name: esc(b.n), e: st.e[b.id], o: b.o, ep: `e.${b.id}`, op: null })),
      ...st.x[cat].map((r, i) => ({ name: inp(`x.${cat}.${i}.n`, r.n, 220, "What-if assignment"), e: r.e, o: r.o, ep: `x.${cat}.${i}.e`, op: `x.${cat}.${i}.o`, wi: true, del: `${cat}.${i}` })),
    ];
    // Pre-filled gradebook rows = current grade; added rows = "what if" (Riley 12-08: shaded/italic, show both overalls).
    function catPct(cat, withX) {
      let e = 0, o = 0;
      rows(cat).filter(r => withX || !r.wi).forEach(r => { if (num(r.e) != null && num(r.o)) { e += +r.e; o += +r.o; } });
      return o ? 100 * e / o : null;
    }
    function weighted(withX) {
      const p = {}; let s = 0, ws = 0;
      CATS.forEach(([k]) => { p[k] = catPct(k, withX); if (p[k] != null) { s += w[k] * p[k]; ws += w[k]; } });
      return { overall: ws ? s / ws : null, p };
    }
    function totals() {
      const cur = weighted(false), wi = weighted(true);
      const any = CATS.some(([k]) => st.x[k].some(r => num(r.e) != null && num(r.o)));
      return { cur, wi: any ? wi : null };
    }
    const summary = t => CATS.map(([k, name]) => `${name} (${w[k]}%) ${pct(t.cur.p[k])}`).join(" · ");
    const wiCat = (t, k) => t.wi && t.wi.p[k] !== t.cur.p[k] ? ` <i class="gwi">what if ${pct(t.wi.p[k])}</i>` : "";
    const totHtml = t => `<b>Current overall: ${pct(t.cur.overall)}${letter(t.cur.overall)}</b>${t.wi ? ` <b class="gwi">What-if overall: ${pct(t.wi.overall)}${letter(t.wi.overall)}</b>` : ""}`;

    function render() {
      const t = totals();
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › Grade Calculator</p>
        <h1>${esc(c.name)} · Grade Calculator</h1>
        <div class="gtot"><span id="gtot">${totHtml(t)}</span>
          <span class="small" id="gsum">${summary(t)}</span>
          <button class="gadd" id="greset">Clear all</button></div>
        ${CATS.map(([k, name]) => `<h2>${name} <span class="gp" data-cat="${k}">${pct(t.cur.p[k])}${wiCat(t, k)}</span></h2>
          <table class="seq gtab">${rows(k).map(r => `<tr${r.wi ? ' class="gwhat"' : ""}><td>${r.name}</td><td class="nowrap">${inp(r.ep, r.e)} / ${r.op ? inp(r.op, r.o, 56, "pts") : `${r.o}`}</td><td class="gp">${pct(rowPct(r.e, r.o))}</td><td>${r.del ? `<button class="gx" data-del="${r.del}">✕</button>` : ""}</td></tr>`).join("")}
          <tr><td colspan="4"><button class="gadd" data-add="${k}">+ Add a what-if</button></td></tr></table>`).join("")}`;
      wire();
    }
    function setPath(path, v) {
      if (path.startsWith("e.")) { st.e[path.slice(2)] = v; return; }
      const [, cat, i, f] = path.split("."); st.x[cat][+i][f] = v;
    }
    function wire() {
      app.querySelectorAll("input.gin").forEach(el => el.oninput = () => { setPath(el.dataset.p, el.value.trim()); save(); refresh(); });
      app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { st.x[b.dataset.add].push({}); save(); render(); });
      app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { const [cat, i] = b.dataset.del.split("."); st.x[cat].splice(+i, 1); save(); render(); });
      const r = app.querySelector("#greset");
      r.onclick = () => { if (r.dataset.sure) { st = {}; init(); save(); render(); } else { r.dataset.sure = 1; r.textContent = "Click again to clear"; } };
    }
    // Update the numbers without re-rendering (keeps the cursor in the box).
    function refresh() {
      const t = totals();
      app.querySelector("#gtot").innerHTML = totHtml(t);
      app.querySelector("#gsum").textContent = summary(t);
      app.querySelectorAll("h2 .gp").forEach(el => { el.innerHTML = pct(t.cur.p[el.dataset.cat]) + wiCat(t, el.dataset.cat); });
      app.querySelectorAll("tr").forEach(tr => {
        const e = tr.querySelector('input[data-p^="e."], input[data-p$=".e"]'), g = tr.querySelector("td.gp"); if (!e || !g) return;
        const o = tr.querySelector('input[data-p$=".o"]');
        const out = o ? o.value : (tr.children[1].textContent.split("/")[1] || "").trim();
        g.textContent = pct(rowPct(e.value, out));
      });
    }
    render();
  };
})();
