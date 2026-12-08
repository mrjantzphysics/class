// Grade calculator (students' idea, Riley 12-08). Everything stays in this browser (localStorage), nothing is sent anywhere.
// Honors/General/Physical Science: every gradebook grade counts the same (syllabus): each unit test, each semester's
// quiz scale (total quiz points), each quarter's lab average, each exam. AP C: total points (tests 100, quizzes 10, labs 25).
(function () {
  const U = {
    honors: ["Math Skills", "1D Kinematics", "2D Kinematics", "Forces and Newton's Laws", "Uniform Circular Motion, Orbits, and Gravity",
      "Torque and Rotational Dynamics", "Momentum", "Energy and Work", "Fluids", "Oscillations", "Electric Fields and Forces", "Electric Circuits"],
    general: ["Math Skills", "1D Kinematics", "2D Kinematics", "Forces and Newton's Laws", "Uniform Circular Motion, Orbits, and Gravity",
      "Torque and Rotational Dynamics", "Momentum", "Energy and Work", "Electric Fields and Forces", "Electric Circuits"],
    ps: ["Measurement", "Atomic Structure", "Periodic Trends", "Bonding and Compounds", "Classification of Matter", "Properties of Matter",
      "States of Matter", "Reactions of Matter", "Data Analysis and Graphing", "Motion", "Forces", "Energy", "Electricity", "Waves"],
  };
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  const num = v => v === "" || v == null || isNaN(+v) ? null : +v;
  const pct = x => x == null ? "–" : `${(Math.round(x * 10) / 10).toFixed(1)}%`;
  const avg = a => { a = a.filter(x => x != null); return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null; };

  window.GRADE_VIEW = function (app, c) {
    const KEY = `phys:grades:${c.id}`;
    let st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
    const ap = c.id === "apc", units = U[c.ps ? "ps" : c.id] || [];
    st.tests = st.tests || {}; st.quiz = st.quiz || { s1: [], s2: [] }; st.labs = st.labs || { q1: [], q2: [], q3: [], q4: [] }; st.exams = st.exams || {};
    st.ap = st.ap || { tests: [], quizzes: [], labs: [] };
    document.title = `${c.name} · Grade Calculator`;

    const inp = (path, v, w = 64, ph = "") => `<input class="gin" style="width:${w}px" inputmode="decimal" data-p="${path}" value="${v == null ? "" : esc(v)}" placeholder="${ph}">`;
    const ptsRows = (path, rows, out) => `${rows.map((r, i) => `<tr><td>${inp(`${path}.${i}.n`, r.n, 150, "Name")}</td><td>${inp(`${path}.${i}.e`, r.e)} / ${inp(`${path}.${i}.o`, r.o == null ? out : r.o)}</td><td class="gp">${pct(num(r.e) != null && num(r.o == null ? out : r.o) ? 100 * r.e / (r.o == null ? out : r.o) : null)}</td><td><button class="gx" data-del="${path}.${i}">✕</button></td></tr>`).join("")}
      <tr><td colspan="4"><button class="gadd" data-add="${path}">+ Add</button></td></tr>`;
    const pctRows = (path, rows) => `${rows.map((r, i) => `<tr><td>${inp(`${path}.${i}.n`, r.n, 150, "Name")}</td><td>${inp(`${path}.${i}.v`, r.v)} %</td><td><button class="gx" data-del="${path}.${i}">✕</button></td></tr>`).join("")}
      <tr><td colspan="3"><button class="gadd" data-add="${path}">+ Add</button></td></tr>`;
    const quizScale = rows => { const e = rows.reduce((s, r) => s + (num(r.e) || 0), 0), o = rows.reduce((s, r) => s + (num(r.e) != null ? (num(r.o) || 0) : 0), 0); return o ? 100 * e / o : null; };

    function totals() {
      if (ap) {
        let e = 0, o = 0;
        [["tests", 100], ["quizzes", 10], ["labs", 25]].forEach(([k, out]) => st.ap[k].forEach(r => { if (num(r.e) != null) { e += +r.e; o += num(r.o) == null ? out : +r.o; } }));
        return { overall: o ? 100 * e / o : null, parts: [] };
      }
      const tests = units.map((u, i) => num(st.tests[i]));
      const quiz = c.ps ? [] : [quizScale(st.quiz.s1), quizScale(st.quiz.s2)];
      const labs = ["q1", "q2", "q3", "q4"].map(q => avg(st.labs[q].map(r => num(r.v))));
      const exams = [num(st.exams.s1), num(st.exams.s2)];
      const all = [...tests, ...quiz, ...labs, ...exams];
      return { overall: avg(all), n: all.filter(x => x != null).length, parts: { tests: avg(tests), quiz: avg(quiz), labs: avg(labs), exams: avg(exams) }, quiz, labs };
    }

    function render() {
      const t = totals();
      const body = ap ? `
        <h2>Unit Tests</h2><table class="seq gtab">${ptsRows("ap.tests", st.ap.tests, 100)}</table>
        <h2>Quizzes</h2><table class="seq gtab">${ptsRows("ap.quizzes", st.ap.quizzes, 10)}</table>
        <h2>Labs</h2><table class="seq gtab">${ptsRows("ap.labs", st.ap.labs, 25)}</table>` : `
        <h2>Unit ${c.ps ? "Grades" : "Tests"}</h2>
        <table class="seq gtab">${units.map((u, i) => `<tr><td class="nowrap">Unit ${i + (c.ps ? 1 : 0)}</td><td>${esc(u)}</td><td>${inp(`tests.${i}`, st.tests[i])} %</td></tr>`).join("")}</table>
        ${c.ps ? "" : `<h2>Quizzes</h2>
        <div class="gcols">${["s1", "s2"].map((s, k) => `<div><h3>Semester ${k + 1} <span class="gp">${pct(t.quiz[k])}</span></h3><table class="seq gtab">${ptsRows(`quiz.${s}`, st.quiz[s], "")}</table></div>`).join("")}</div>`}
        <h2>Labs</h2>
        <div class="gcols">${["q1", "q2", "q3", "q4"].map((q, k) => `<div><h3>Quarter ${k + 1} <span class="gp">${pct(t.labs[k])}</span></h3><table class="seq gtab">${pctRows(`labs.${q}`, st.labs[q])}</table></div>`).join("")}</div>
        <h2>Exams</h2>
        <table class="seq gtab"><tr><td>Semester Exam</td><td>${inp("exams.s1", st.exams.s1)} %</td></tr><tr><td>Final Exam</td><td>${inp("exams.s2", st.exams.s2)} %</td></tr></table>`;
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › Grade Calculator</p>
        <h1>${esc(c.name)} · Grade Calculator</h1>
        <div class="gtot"><b>Overall: <span id="gtot">${pct(t.overall)}</span></b>
          ${ap ? "" : `<span class="small">Unit ${c.ps ? "grades" : "tests"} ${pct(t.parts.tests)}${c.ps ? "" : ` · Quizzes ${pct(t.parts.quiz)}`} · Labs ${pct(t.parts.labs)} · Exams ${pct(t.parts.exams)}</span>`}
          <button class="gadd" id="greset">Clear all</button></div>
        ${body}`;
      wire();
    }
    function setPath(path, v) {
      const ks = path.split("."); let o = st;
      ks.slice(0, -1).forEach((k, i) => { if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[k]; });
      o[ks[ks.length - 1]] = v;
    }
    const getArr = path => path.split(".").reduce((o, k) => o[k], st);
    function wire() {
      app.querySelectorAll("input.gin").forEach(el => el.oninput = () => { setPath(el.dataset.p, el.value.trim()); save(); refresh(); });
      app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { getArr(b.dataset.add).push({}); save(); render(); });
      app.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { const p = b.dataset.del.split("."), i = +p.pop(); getArr(p.join(".")).splice(i, 1); save(); render(); });
      const r = app.querySelector("#greset"); if (r) r.onclick = () => { if (app.querySelector("#greset").dataset.sure) { st = {}; save(); window.GRADE_VIEW(app, c); } else { r.dataset.sure = 1; r.textContent = "Click again to clear"; } };
    }
    // Update the numbers without re-rendering (keeps the cursor in the box).
    function refresh() {
      const t = totals();
      app.querySelector("#gtot").textContent = pct(t.overall);
      const sm = app.querySelector(".gtot .small");
      if (sm && !ap) sm.textContent = `Unit ${c.ps ? "grades" : "tests"} ${pct(t.parts.tests)}${c.ps ? "" : ` · Quizzes ${pct(t.parts.quiz)}`} · Labs ${pct(t.parts.labs)} · Exams ${pct(t.parts.exams)}`;
      app.querySelectorAll("h3 .gp").forEach((el, i) => { const q = c.ps ? [] : t.quiz; const all = [...q, ...t.labs]; el.textContent = pct(all[i]); });
      app.querySelectorAll("tr").forEach(tr => { const e = tr.querySelector('input[data-p$=".e"]'), o = tr.querySelector('input[data-p$=".o"]'), g = tr.querySelector("td.gp");
        if (e && o && g) g.textContent = pct(num(e.value) != null && num(o.value) ? 100 * e.value / o.value : null); });
    }
    render();
  };
})();
