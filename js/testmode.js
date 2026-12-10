// Test mode for question sets (Riley 12-10), same look as Test Prep / Practice a Mix in js/app.js (p.tnav classes).
// Riley 12-10 (later): for the larger tests, one question per page was too clunky -> every question stays on the page.
// Each question has a flag; the number list at the top jumps to a question; Submit first lists the flagged and
// unanswered questions to check; after Submit the results sit at the top and the numbers (green/red) jump to each question.
// TESTMODE.attach({ host, pages, title, answered(i), submit() -> [right per page], results })
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window.addEventListener("message", () => window.TESTMODE._msg && window.TESTMODE._msg());
  window.TESTMODE = {
    attach(o) {
      const n = o.pages.length, st = { done: false, flags: o.pages.map(() => false), marks: null };
      const head = document.createElement("div"); head.className = "tmhead";
      const bar = document.createElement("div"); bar.className = "tmbar";
      document.querySelectorAll("a.tmup").forEach(a => a.remove());
      const up = document.createElement("a"); up.className = "tmup"; up.href = "#"; up.textContent = "↑ Question list";
      // Riley 12-10: after Submit the results sit in a right-hand column (same as Test Prep), questions on the left
      const wrap = document.createElement("div"); wrap.className = "tmwrap";
      const main = document.createElement("div"); main.className = "tmmain";
      const side = document.createElement("aside"); side.className = "tmside";
      o.host.before(wrap); main.append(head, o.host, bar); wrap.append(main, side); if (n <= 25) document.body.append(up);   // no question list on long tests, so no "↑ Question list" link
      o.host.classList.add("tmpages", "tmscroll");
      up.onclick = e => { e.preventDefault(); head.scrollIntoView({ behavior: "smooth" }); };
      // a flag on every question
      o.pages.forEach((pg, k) => {
        pg.classList.add("tmq1"); pg.id = pg.id || `tmq-${k + 1}`;
        pg.insertAdjacentHTML("afterbegin", `<button type="button" class="tmflag" aria-pressed="false">⚑ Flag</button>`);
        pg.querySelector(".tmflag").onclick = () => { st.flags[k] = !st.flags[k]; flagBtn(k); nav(); };
      });
      const flagBtn = k => { const b = o.pages[k].querySelector(".tmflag"); b.classList.toggle("on", st.flags[k]); b.setAttribute("aria-pressed", st.flags[k]); b.textContent = st.flags[k] ? "⚑ Flagged" : "⚑ Flag"; };
      const jump = k => { const pg = o.pages[k]; pg.scrollIntoView({ behavior: "smooth", block: "start" }); pg.classList.remove("tmhi"); void pg.offsetWidth; pg.classList.add("tmhi"); };
      // Riley 12-10: more than 25 questions -> no number list at all (too much); the flagged links and the Submit check still work
      const topicOf = pg => { let e = pg; while (e && e !== o.host) { let p = e.previousElementSibling; while (p) { if (p.matches && p.matches("h3.qunit")) return p.textContent.trim(); p = p.previousElementSibling; } e = e.parentElement; } return null; };
      const groups = (() => { if (n <= 25) return null; const t = o.pages.map(topicOf); const by = t.every(Boolean) ? t : o.pages.map((_, k) => `${Math.floor(k / 10) * 10 + 1}–${Math.min(n, Math.floor(k / 10) * 10 + 10)}`);
        const out = []; by.forEach((g, k) => { if (!out.length || out[out.length - 1].g !== g) out.push({ g, ks: [] }); out[out.length - 1].ks.push(k); }); return out; })();
      const qlinks = ks => ks.map(k => `<a href="#" data-j="${k}">${k + 1}</a>`).join(", ");
      function nav() {
        const btn = k => `<button type="button" data-q="${k}" class="${o.answered(k) ? "ans " : ""}${st.flags[k] ? "flag " : ""}${st.done ? (st.marks[k] ? "right" : "wrong") : ""}" aria-label="Question ${k + 1}${st.flags[k] ? ", flagged" : ""}">${k + 1}${st.flags[k] ? "<i>⚑</i>" : ""}</button>`;
        const fl = st.flags.map((f, k) => f ? k : -1).filter(k => k >= 0);
        head.innerHTML = `<p class="ptmix"><b>${esc(o.title)}</b> · ${st.done ? "Submitted" : `${n} question${n > 1 ? "s" : ""}`}${!st.done && fl.length ? ` · Flagged: ${qlinks(fl)}` : ""}</p>
          ${n > 1 && !groups ? (false ? `<div class="tmgroups">${groups.map(G => `<div class="tmgrow"><span class="tmgl">${esc(G.g)}</span><p class="tnav tsm" role="group" aria-label="${esc(G.g)}">${G.ks.map(k => btn(k)).join("")}</p></div>`).join("")}</div>` : `<p class="tnav tsm" role="group" aria-label="Jump to a question">${o.pages.map((_, k) => btn(k)).join("")}</p>`) : ""}`;
        head.querySelectorAll("[data-q]").forEach(b => b.onclick = () => jump(+b.dataset.q));
        head.querySelectorAll("[data-j]").forEach(a => a.onclick = e => { e.preventDefault(); jump(+a.dataset.j); });
      }
      function subBar() {
        bar.innerHTML = `<p class="tbar"><span class="tsubw"><button type="button" class="tsub">Submit</button></span></p>`;
        bar.querySelector(".tsub").onclick = () => submit(false);
      }
      function submit(sure) {
        const left = o.pages.map((_, k) => k).filter(k => !o.answered(k)), fl = st.flags.map((f, k) => f ? k : -1).filter(k => k >= 0);
        if (!sure && (left.length || fl.length)) {
          bar.innerHTML = `<div class="tmcheck"><p><b>Before you submit, check these:</b></p>
            ${fl.length ? `<p>Flagged: ${qlinks(fl)}</p>` : ""}${left.length ? `<p>Not answered: ${qlinks(left)}</p>` : ""}
            <p><button type="button" data-t="back">Keep working</button> <button type="button" class="tsub" data-t="sure">Submit anyway</button></p></div>`;
          bar.querySelectorAll("[data-j]").forEach(a => a.onclick = e => { e.preventDefault(); jump(+a.dataset.j); });
          bar.querySelector("[data-t=back]").onclick = subBar; bar.querySelector("[data-t=sure]").onclick = () => submit(true);
          return;
        }
        st.done = true; st.marks = o.submit();
        document.body.classList.add("tmdone");
        o.pages.forEach((pg, k) => pg.classList.add(st.marks[k] ? "tmright" : "tmwrong"));
        const right = st.marks.filter(Boolean).length;
        side.innerHTML = `<div class="prob setsum tmbox"><h2>Results</h2><p class="tscore"><b>${right} of ${n}</b> questions right</p>
          ${n > 1 && n <= 25 ? `<p class="tnav tsm tmgrid">${o.pages.map((_, k) => `<button type="button" data-q="${k}" class="${st.marks[k] ? "right" : "wrong"}" aria-label="Question ${k + 1}, ${st.marks[k] ? "right" : "missed"}">${k + 1}</button>`).join("")}</p>
          <p class="small">Green = right, red = missed. Click a number to see that question.</p>` : n > 25 ? `<p class="small">Missed questions are marked in red below.</p>` : ""}</div>`;
        const box = side.querySelector(".tmbox");
        if (o.results) box.append(o.results);
        side.querySelectorAll("[data-q]").forEach(b => b.onclick = () => jump(+b.dataset.q));
        bar.innerHTML = ""; nav(); head.scrollIntoView();
      }
      const refresh = () => { if (!st.done) setTimeout(nav, 0); };
      ["input", "change", "keyup"].forEach(ev => o.host.addEventListener(ev, refresh));
      o.host.addEventListener("click", e => { if (!e.target.closest(".tmflag")) refresh(); });
      TESTMODE._msg = refresh;
      document.body.classList.remove("tmdone"); side.innerHTML = "";
      window.addEventListener("hashchange", () => up.remove(), { once: true });
      subBar(); nav();
      return { state: st, refresh: nav, jump };
    },
  };
})();
