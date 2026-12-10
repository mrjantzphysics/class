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
      const slot = document.createElement("div"); slot.className = "tmres";
      const bar = document.createElement("div"); bar.className = "tmbar";
      document.querySelectorAll("a.tmup").forEach(a => a.remove());
      const up = document.createElement("a"); up.className = "tmup"; up.href = "#"; up.textContent = "↑ Question list";
      o.host.before(head); head.after(slot); o.host.after(bar); document.body.append(up);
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
      const qlinks = ks => ks.map(k => `<a href="#" data-j="${k}">${k + 1}</a>`).join(", ");
      function nav() {
        const fl = st.flags.map((f, k) => f ? k : -1).filter(k => k >= 0);
        head.innerHTML = `<p class="ptmix"><b>${esc(o.title)}</b> · ${st.done ? "Submitted" : `${n} question${n > 1 ? "s" : ""}`}${!st.done && fl.length ? ` · Flagged: ${qlinks(fl)}` : ""}</p>
          ${n > 1 ? `<p class="tnav tsm" role="group" aria-label="Jump to a question">${o.pages.map((_, k) => `<button type="button" data-q="${k}" class="${o.answered(k) ? "ans " : ""}${st.flags[k] ? "flag " : ""}${st.done ? (st.marks[k] ? "right" : "wrong") : ""}" aria-label="Question ${k + 1}${st.flags[k] ? ", flagged" : ""}">${k + 1}${st.flags[k] ? "<i>⚑</i>" : ""}</button>`).join("")}</p>` : ""}`;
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
        slot.innerHTML = ""; if (o.results) slot.append(o.results);
        if (n > 1) slot.insertAdjacentHTML("beforeend", `<p class="tmtip">Green = right, red = missed. Click a number to jump to that question.</p>`);
        bar.innerHTML = ""; nav(); head.scrollIntoView();
      }
      const refresh = () => { if (!st.done) setTimeout(nav, 0); };
      ["input", "change", "keyup"].forEach(ev => o.host.addEventListener(ev, refresh));
      o.host.addEventListener("click", e => { if (!e.target.closest(".tmflag")) refresh(); });
      TESTMODE._msg = refresh;
      document.body.classList.remove("tmdone");
      window.addEventListener("hashchange", () => up.remove(), { once: true });
      subBar(); nav();
      return { state: st, refresh: nav, jump };
    },
  };
})();
