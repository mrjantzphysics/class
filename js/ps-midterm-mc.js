// Physical Science 100-question multiple-choice practice midterm (#ps-midterm-test).
// Built from each unit's Level 1 and Level 2 online practice (js/ps-practice-uN.js): every blank in those sets
// becomes one question. Wrong choices come from the same section (other terms, other rows' answers, the other
// dropdown choices) or, for numbers and charges, from nearby values, so every wrong choice is really wrong.
(function () {
  const { esc, shuffle, sample, chem, cap } = window.PSP;
  const norm = s => String(s).toLowerCase().replace(/[−–]/g, "-").replace(/[\s\-]+/g, "");
  const chargeText = n => n === 0 ? "0 (neutral)" : `${Math.abs(n)}${n > 0 ? "+" : "−"}`;
  const QUOTA = { 1: 16, 2: 17, 3: 17, 4: 17, 5: 17, 6: 16 };
  const PER_SECTION = 7; // no more than this many questions from one kind of section in a unit
  // directions written for a whole table, reworded for one question
  const thisify = s => s.replace(/^Part [AB]: /, "").replace(/ (The answers may not be even|Capital letters count|Spelling counts|Round to 3 significant figures)\./g, "")
    .replace(/^Pick the equation you need, solve, and pick the units\.?/, "").replace(/^Read each measurement, then name the tool and the unit\./, "Look at the measuring tool.")
    .replace(/the ionic compounds below/, "this ionic compound").replace(/ listed below/, "")
    .replace(/^Use your periodic table to fill in the table \(neutral atoms\)\./, "Use your periodic table. This is a neutral atom.")
    .replace(/^Fill in the table \(neutral atoms\)\./, "This is a neutral atom.").replace(/^Fill in the table from each nuclear symbol\./, "Use the nuclear symbol.")
    .replace(/^Pick the tool and a unit for each quantity\./, "Think about how you would measure this quantity.").replace(/ Write the charge \(write 0 for a neutral atom\)\./, "")
    .replace(/\beach\b/, "this").replace(/\bEach\b/, "This").trim().replace(/^[a-z]/, x => x.toUpperCase());
  // the question under a figure, written as a question ("How many protons?", "What is the unit?")
  const askFor = (col, unit) => {
    const c = col.replace(/\?$/, "").trim(), lc = c.toLowerCase();
    if (/^(answer|final answer)$/i.test(c)) return `What is the answer${unit ? ` in ${unit}` : ""}?`;
    if (/^units?$/i.test(c)) return "What are the units?";
    if (/^equation used$/i.test(c)) return "Which equation do you use?";
    if (/^(protons|neutrons|electrons)$/i.test(c)) return `How many ${lc}?`;
    if (/^part$/i.test(c)) return "What is this part called?";
    if (/ or |,/.test(c)) return c + "?";
    if (/^atomic #$/i.test(c)) return "What is the atomic number?";
    return `What is the ${/^[A-Z][a-z]/.test(c) ? lc : c}${unit ? ` (${unit})` : ""}?`;
  };
  const cell = (v, isH) => v == null || v === "" ? "—" : isH ? v : chem(String(v));

  // numbers: nearby wrong values that are clearly outside the answer's tolerance
  function numChoices(b) {
    const a = b.num, out = [], add = v => { const t = b.abs != null ? b.abs : Math.abs(a) * (b.tol != null ? b.tol : 0.02);
      if (v >= 0 && Math.abs(v - a) > t * 3 + 1e-9 && !out.some(x => Math.abs(x - v) < 1e-9)) out.push(v); };
    if (Number.isInteger(a) && a < 1000) { shuffle([1, -1, 2, -2, 3, 4]).forEach(d => add(a + d)); if (a > 1) add(a * 2); }
    else { [10, 0.1, 2, 0.5, 100].forEach(k => add(Number((a * k).toPrecision(3)))); }
    const fmt = v => b.show && v === a ? b.show : String(Number(v.toPrecision(6)));
    return { a: fmt(a), wrong: sample(out, 3).map(fmt) };
  }
  function chargeChoices(q) {
    const c = [q + 1, q - 1, -q, q + 2, q - 2].filter(v => v !== q && Math.abs(v) <= 3);
    return { a: chargeText(q), wrong: sample([...new Set(c)], 3).map(chargeText) };
  }

  // one practice set -> raw questions (stem, answer, a pool key for wrong choices)
  function fromSet(n, set, lv) {
    const qs = [];
    set.forEach(s => {
      const how = thisify(s.how || ""), key = n + "|" + s.target + "|" + s.kind;
      if (s.kind === "type") { s.kind = "table"; s.rows = s.rows.map(r => ({ q: r.q, qh: r.qh, cells: [{ a: r.a, alt: r.alt }] })); s.head = s.head || ["", "Answer"]; }
      if (s.kind === "sim") return;
      const T = { lv, target: s.target };
      const pre = (s.intro || "") + (s.ref ? `<table class="pfx ref"><tr>${s.ref.map(r => `<td>${chem(r[0])}</td>`).join("")}</tr><tr>${s.ref.map(r => `<td>${esc(r[1])}</td>`).join("")}</tr></table>` : "");
      if (s.kind === "match") s.rows.forEach(r => qs.push({ ...T, term: r.a, n, key, stem: `Which term matches this definition? <i>${esc(r.q)}</i>`, a: r.a, opts: s.bank }));
      else if (s.kind === "pick") s.items.forEach(r => qs.push({ ...T, n, key: key + r.q, stem: `${esc(how)}<div class="mcfig">${r.qh != null ? r.qh : `<b>${chem(r.q)}</b>`}</div>`, a: r.a, opts: s.options }));
      else s.rows.forEach(r => r.cells.forEach((c, k) => {
        if (!c) return;
        const col = s.kind === "grid" ? s.head[k] : s.head[k + 1] || "Answer";
        if (/^units?\??$/i.test(col) && r.cells.filter(Boolean).length > 1) return; // the unit is given away by the problem
        let label;
        if (s.kind === "grid") label = r.q.map((v, j) => r.cells[j] ? null : `${esc(s.head[j] || "")}: ${cell(v, r.qh)}`).filter(x => x && !/: —$/.test(x)).join(" · ");
        else label = r.qh != null ? r.qh : `<b>${chem(r.q)}</b>`;
        const stem = `${esc(how)}<div class="mcfig">${label}</div><p class="ask">${esc(askFor(col, c.unit))}</p>`;
        const q = { ...T, n, key: key + "|" + col, row: key + "|" + JSON.stringify(r.q), capOpt: /^element$/i.test(col), stem, pre: s.intro || s.ref ? pre : "" };
        if (c.opts) Object.assign(q, { a: c.a, opts: c.opts });
        else if (c.charge != null) Object.assign(q, chargeChoices(c.charge), { fixed: 1 });
        else if (c.num != null) Object.assign(q, numChoices(c), { fixed: 1 });
        else Object.assign(q, { a: c.a, alt: c.alt || [], pool: 1 });
        qs.push(q);
      }));
    });
    return qs;
  }

  window.PS_MC_TEST = function () {
    const out = [], pools = {};
    Object.keys(QUOTA).forEach(ns => {
      const n = +ns, P = window.PS_PRACTICE[n]; if (!P) return;
      const got = [], seen = new Set(), perKey = {}, rows = new Set();
      // first pass: one question per table row; second pass (only if the unit is still short): rows may repeat
      for (let tries = 0; tries < 60 && got.length < QUOTA[n]; tries++) {
        const oneRow = tries < 40;
        const raw = shuffle([...(P[1] ? fromSet(n, P[1](), 1) : []), ...(P[2] ? fromSet(n, P[2](), 2) : [])]);
        raw.forEach(q => { if (q.pool) (pools[q.key] = pools[q.key] || new Set()).add(q.a); });
        raw.forEach(q => {
          const sig = q.stem + "|" + q.a, k = q.key.split("|").slice(0, 2).join("|");
          const cap2 = (q.opts && q.opts.length === 2) ? 3 : PER_SECTION;
          if (got.length >= QUOTA[n] || seen.has(sig) || (oneRow && q.row && rows.has(q.row)) || (perKey[k] || 0) >= cap2) return;
          seen.add(sig); if (q.row) rows.add(q.row); perKey[k] = (perKey[k] || 0) + 1; got.push(q);
        });
      }
      out.push(...got);
    });
    // build the four choices
    const ready = out.map(q => {
      let wrong;
      if (q.fixed) wrong = q.wrong;
      else {
        const ok = [q.a, ...(q.alt || [])].map(norm);
        const from = q.pool ? [...(pools[q.key] || [])] : q.opts;
        wrong = sample([...new Set(from)].filter(x => !ok.includes(norm(x))), 3);
      }
      if (wrong.length < 1) return null;
      const up = x => q.capOpt ? cap(String(x)) : x;
      return { ...q, a: up(q.a), choices: shuffle([q.a, ...wrong]).map(up) };
    }).filter(Boolean);
    // keep units together, in order
    return [1, 2, 3, 4, 5, 6].flatMap(n => ready.filter(q => q.n === n));
  };

  const L = "ABCD";
  window.PS_MC_VIEW = function (app, c) {
    document.title = `Practice Midterm · ${c.name}`;
    let qs = [], first = null, shownAns = false;
    // Riley 12-14: progress saves on this Chromebook as students work (no login), so an unfinished test picks up where it stopped.
    // Saved: the same questions, picked answers and flags. Cleared on Submit or Start over.
    const KEY = "ps-midterm-test-v1";
    const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); return d && Array.isArray(d.qs) && d.qs.length ? d : null; } catch (e) { return null; } };
    const clear = () => { try { localStorage.removeItem(KEY); } catch (e) {} };
    // Riley 12-14: the last submitted results stay on the Chromebook so a student can come back and send them.
    const LAST = "ps-midterm-test-last-v1";
    const lastRes = () => { try { const d = JSON.parse(localStorage.getItem(LAST) || "null"); return d && Array.isArray(d.rs) && d.rs.length ? d : null; } catch (e) { return null; } };
    const lastBox = () => {
      const d = lastRes(); if (!d) return "";
      const when = new Date(d.at), right = d.rs.filter(r => r.ok).length;
      return `<details class="mclast"><summary><b>Your last Practice Midterm</b> (${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][when.getDay()]} ${when.getMonth() + 1}/${when.getDate()}, ${when.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}): ${right} of ${d.rs.length} right. <span class="small">Click to see your results${window.PS_RESULTS_FORM && window.PS_RESULTS_FORM.url ? " and send them to Mr. Jantz" : ""}.</span></summary>
        <div class="mclastbody">${window.PS_RESULTS_HTML(c, d.rs, d.rs, { what: "Practice Midterm", again: "New test" })}</div></details>`;
    };
    let tm = null, saveOk = true;
    const picks = () => qs.map((_, i) => { const r = app.querySelector(`input[name="mc${i}"]:checked`); return r ? +r.value : -1; });
    const savedLine = () => {
      const el = app.querySelector(".mcsave"); if (!el) return;
      const n = picks().filter(k => k >= 0).length;
      el.innerHTML = !saveOk ? "⚠ Your answers could not be saved on this computer. Try to finish before you leave."
        : n ? `✓ Saved on this Chromebook at ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} · ${n} of ${qs.length} answered. If you don't finish, open this page again on the same Chromebook to pick up where you left off.`
        : "Your answers save on this Chromebook as you go. If you don't finish, open this page again on the same Chromebook to pick up where you left off.";
    };
    const save = () => {
      if (shownAns || (tm && tm.state.done)) return;
      try { localStorage.setItem(KEY, JSON.stringify({ qs, picks: picks(), flags: tm ? tm.state.flags : [], at: Date.now() })); saveOk = true; } catch (e) { saveOk = false; }
      savedLine();
    };
    const draw = (resume) => {
      qs = resume ? resume.qs : window.PS_MC_TEST(); first = null; shownAns = false;
      if (!resume) clear();
      let last = 0;
      app.innerHTML = `<div class="ps psp mc">
        <p class="crumb"><a href="#${c.id}-midterm">Midterm Review</a> › Practice midterm</p>
        <h2 class="first">Practice Midterm (${qs.length} questions)</h2>
        <p>Multiple choice, Level 1 and Level 2 material from Units 1-6, like the real midterm. Use your periodic table. Flag any question you want to come back to, and press Submit at the end to see your score for each unit. New test gives you a different set of questions.</p>
        ${resume ? `<div class="mcresume"><p><b>Welcome back!</b> Your saved test is below with your ${resume.picks.filter(k => k >= 0).length} answers filled in.${resume.picks.indexOf(-1) >= 0 ? ` <a href="#" data-a="goon">Go to question ${resume.picks.indexOf(-1) + 1}</a> (the first one you haven't answered).` : ""}</p>
          <p class="small">Want a fresh test instead? <a href="#" data-a="over">Start over with new questions</a> (this erases your saved answers).</p></div>` : ""}
        ${resume ? "" : lastBox()}
        <p class="mcsave small" aria-live="polite"></p>
        <div class="tmq">${qs.map((q, i) => {
          const head = q.n !== last ? `<h3 class="qunit">Unit ${q.n}: ${esc(((window.PS_UNITS || []).find(u => u.n === q.n) || {}).name || "")}</h3>` : ""; last = q.n;
          return `${head}<div class="mcq" data-i="${i}">${q.pre ? `<div class="intro">${q.pre}</div>` : ""}<div class="stem"><b>${i + 1}.</b> ${q.stem}</div>
            <div class="mco${q.choices.every(o => String(o).length <= 16) ? " row" : ""}">${q.choices.map((o, k) => `<label><input type="radio" name="mc${i}" value="${k}"> ${L[k]}. ${chem(String(o))}</label>`).join("")}</div><span class="fb"></span></div>`;
        }).join("")}</div>
        <div class="tmpost tmr"><p class="btns pbtns"><span class="score" aria-live="polite"></span> <button class="pb2" data-a="show">Show answers</button><span class="pbgap"></span><button class="pb3" data-a="new">↻ New test</button></p>
        <div class="unitscore"></div></div></div>`;
      tm = window.TESTMODE.attach({ host: app.querySelector(".tmq"), pages: [...app.querySelectorAll(".mcq")], title: `Practice Midterm`, results: app.querySelector(".tmr"),
        answered: k => !!app.querySelector(`input[name="mc${k}"]:checked`), submit: () => { check(); clear(); app.querySelector(".mcsave").textContent = ""; const rb = app.querySelector(".mcresume"); if (rb) rb.remove(); return qs.map((q, i) => !!right(q, i)); } });
      if (resume) {
        (resume.picks || []).forEach((k, i) => { const r = k >= 0 && app.querySelector(`input[name="mc${i}"][value="${k}"]`); if (r) r.checked = true; });
        (resume.flags || []).forEach((f, i) => { const b = f && app.querySelector(`.mcq[data-i="${i}"] .tmflag`); if (b) b.click(); });
        tm.refresh();
        const go = app.querySelector('[data-a="goon"]'); if (go) go.onclick = e => { e.preventDefault(); tm.jump(resume.picks.indexOf(-1)); };
        app.querySelector('[data-a="over"]').onclick = e => { e.preventDefault(); draw(); window.scrollTo(0, 0); };
      }
      const host = app.querySelector(".tmq");
      host.addEventListener("change", save);
      host.addEventListener("click", e => { if (e.target.closest(".tmflag")) setTimeout(save, 0); });
      if (resume) save(); else savedLine();
      app.querySelector('[data-a="show"]').onclick = show;
      app.querySelector('[data-a="new"]').onclick = () => { draw(); window.scrollTo(0, 0); };
    };
    const right = (q, i) => { const r = app.querySelector(`input[name="mc${i}"]:checked`); return r && q.choices[+r.value] === q.a; };
    function check() {
      const by = {}; let ok = 0;
      qs.forEach((q, i) => {
        const el = app.querySelector(`.mcq[data-i="${i}"] .fb`), picked = app.querySelector(`input[name="mc${i}"]:checked`), good = right(q, i);
        el.className = "fb " + (good ? "ok" : "no"); el.textContent = good ? "✓" : picked ? `✗ (answer: ${L[q.choices.indexOf(q.a)]})` : "(blank)";
        const t = by[q.n] = by[q.n] || [0, 0]; t[1]++; if (good) { t[0]++; ok++; }
      });
      app.querySelector(".score").textContent = `${ok} of ${qs.length} correct`;
      const rs = qs.map((q, i) => ({ unit: q.n, lv: q.lv, target: q.target, term: q.term || "", ok: right(q, i) }));
      if (!first && !shownAns) { first = rs; try { localStorage.setItem(LAST, JSON.stringify({ rs, at: Date.now() })); } catch (e) {} }
      app.querySelector(".unitscore").innerHTML = window.PS_RESULTS_HTML(c, rs, first, { what: "Practice Midterm", shown: shownAns, again: "New test" });
    }
    function show() {
      shownAns = true;
      qs.forEach((q, i) => { const k = q.choices.indexOf(q.a); app.querySelectorAll(`input[name="mc${i}"]`).forEach(r => r.checked = +r.value === k);
        const el = app.querySelector(`.mcq[data-i="${i}"] .fb`); el.className = "fb"; el.textContent = ""; });
      app.querySelector(".score").textContent = "Answers filled in. Press New test for a different set.";
    }
    draw(load());
  };
})();
