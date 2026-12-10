// Midterm results (Midterm Review Quiz #ps-midterm-quiz and Practice Midterm #ps-midterm-test).
// Riley 12-10: students see which unit + level they missed, what to practice for each (online practice for that
// level, the notes for that level, the study guide pages), and send their results to Mr. Jantz through a Google Form
// (window.PS_RESULTS_FORM in js/ps.js: the Form's pre-filled link). The site is static: nothing is stored here.
// rs = [{ unit, lv, target, ok }] one per question/blank. first = rs from the student's first Check (kept for the teacher).
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const READY = 0.8; // 80% or better on a unit's level = ready (same bar as Level 1 checks)
  const DRIVE = { d: i => `https://docs.google.com/document/d/${i}/edit?usp=sharing`, s: i => `https://docs.google.com/presentation/d/${i}/edit?usp=sharing`, f: i => `https://drive.google.com/file/d/${i}/view?usp=sharing` };
  const tname = t => String(t || "").replace(/:.*$/, "").trim();

  function tally(rs) {
    const by = {};
    rs.forEach(r => {
      const k = r.unit + "-" + r.lv, t = by[k] = by[k] || { unit: r.unit, lv: r.lv, right: 0, tot: 0, missed: [], terms: [] };
      t.tot++; if (r.ok) t.right++;
      else if (r.term) { if (!t.terms.includes(r.term)) t.terms.push(r.term); }
      else if (!t.missed.includes(tname(r.target))) t.missed.push(tname(r.target));
    });
    return by;
  }
  const ready = t => t.tot && t.right / t.tot >= READY;

  // "U1 L1 4/4 L2 5/6 · U2 ..." for the teacher
  function line(by) {
    const units = [...new Set(Object.values(by).map(t => t.unit))].sort((a, b) => a - b);
    return units.map(u => `U${u} ` + [1, 2].filter(l => by[u + "-" + l]).map(l => `L${l} ${by[u + "-" + l].right}/${by[u + "-" + l].tot}`).join(" ")).join(" · ");
  }
  const total = rs => `${rs.filter(r => r.ok).length}/${rs.length}`;

  // the study guide pages for a unit (window.PS_MIDTERM.pages = { unit: first page, next unit's first page ... })
  function pages(u) {
    const P = (window.PS_MIDTERM || {}).pages || {}, a = P[u], b = P[u + 1];
    return a ? (b && b - 1 > a ? `pages ${a}-${b - 1}` : `page ${a}`) : "";
  }

  function planItem(c, t) {
    const U = (window.PS_UNITS || []).find(x => x.n === t.unit) || {};
    const notes = (U.notes || []).filter(x => !x.x && (!x.lv || x.lv.includes(t.lv)));
    const guide = ((window.PS_MIDTERM || {}).guide || [])[0], pg = pages(t.unit);
    return `<div class="rplan">
      <p class="rph"><b>Unit ${t.unit}: ${esc(U.name || "")}, Level ${t.lv}</b> <span class="small">(${t.right} of ${t.tot} right)</span></p>
      ${t.terms.length ? `<p class="small rmiss">Terms to learn: <b>${t.terms.map(esc).join(", ")}</b></p>` : ""}
      ${t.missed.length ? `<p class="small rmiss">You missed: ${t.missed.map(esc).join("; ")}</p>` : ""}
      <ol class="rsteps">
        <li><a href="#${c.id}-unit-${t.unit}-practice-L${t.lv}"><b>Online Practice: Unit ${t.unit} Level ${t.lv}</b></a></li>
        ${notes.length ? `<li>Notes: ${notes.map(x => `<a href="${DRIVE[x.k](x.i)}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join(" · ")}</li>` : ""}
        ${guide && pg ? `<li>Study guide: <a href="${DRIVE[guide.k](guide.i)}" target="_blank" rel="noopener">${esc(pg)}</a> (Unit ${t.unit})</li>` : ""}
      </ol></div>`;
  }

  // HTML for the results area. opt = { what: "Review Quiz", shown: answers were shown }
  window.PS_RESULTS_HTML = function (c, rs, first, opt) {
    const by = tally(rs), units = [...new Set(rs.map(r => r.unit))].sort((a, b) => a - b);
    const cellOf = t => !t ? `<td class="gray">—</td>` : `<td class="${ready(t) ? "rok" : "rno"}">${t.right} of ${t.tot} ${ready(t) ? "✓ Ready" : "✗ Practice"}</td>`;
    const weak = Object.values(by).filter(t => !ready(t)).sort((a, b) => a.right / a.tot - b.right / b.tot || a.unit - b.unit || a.lv - b.lv);
    const form = window.PS_RESULTS_FORM;
    const firstBy = tally(first || rs);
    const sendLine = `${opt.what} · first check ${total(first || rs)} · ${line(firstBy)}${first && total(first) !== total(rs) ? ` · latest ${total(rs)}` : ""}`;
    let send = "";
    if (form && form.url) {
      send = opt.shown
        ? `<div class="box rsend"><b class="t">Send my results to Mr. Jantz</b><p>You pressed Show answers, so these results can't be sent. Press <b>${opt.again || "New questions"}</b> to take a fresh ${opt.again ? "test" : "quiz"}, then send that one.</p></div>`
        : `<div class="box rsend"><b class="t">Send my results to Mr. Jantz</b>
          <p>This opens a short Google Form with your scores already filled in. Type your name and period, then press <b>Submit</b>.</p>
          <p><a class="btn" href="${esc(form.url + (form.url.includes("?") ? "&" : "?") + form.entry + "=" + encodeURIComponent(sendLine))}" target="_blank" rel="noopener">Send my results</a></p>
          <p class="small gray">Mr. Jantz sees your first check (${esc(total(first || rs))}), so fixing answers after you check won't change what he gets.</p></div>`;
    }
    return `<h3 class="first">Your results by unit and level</h3>
      <p class="small">Ready = 80% or better. Practice the ✗ ones first, starting at the top of your practice plan.</p>
      <table class="uscore rtab"><tr><th>Unit</th><th>Level 1 (vocabulary)</th><th>Level 2</th></tr>
        ${units.map(u => { const U = (window.PS_UNITS || []).find(x => x.n === u) || {}; return `<tr><td>Unit ${u}: ${esc(U.name || "")}</td>${cellOf(by[u + "-1"])}${cellOf(by[u + "-2"])}</tr>`; }).join("")}</table>
      ${send}
      <h3>Your practice plan</h3>
      ${weak.length ? weak.map(t => planItem(c, t)).join("") : `<p>You're ready on every unit and level. Try <a href="#${c.id}-midterm-test">the Practice Midterm</a> or press ${opt.again || "New questions"} for a fresh set.</p>`}`;
  };
  window.PS_RESULTS_LINE = (rs, what) => `${what} · ${total(rs)} · ${line(tally(rs))}`;
})();
