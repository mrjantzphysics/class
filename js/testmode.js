// Test mode for question sets (Riley 12-10): numbered question buttons, Previous/Next, flag for later,
// Submit at the end, then results above the questions and every question open for review.
// Same look as Test Prep / Practice a Mix in js/app.js (p.tnav, p.tbar classes in css/site.css).
// TESTMODE.attach({ host, pages, title, answered(i), submit() -> [right per page], results: element, onReset })
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window.addEventListener("message", () => window.TESTMODE._msg && window.TESTMODE._msg());
  window.TESTMODE = {
    attach(o) {
      const st = { i: 0, done: false, flags: o.pages.map(() => false), marks: null };
      const head = document.createElement("div"); head.className = "tmhead";
      const slot = document.createElement("div"); slot.className = "tmres";
      const bar = document.createElement("p"); bar.className = "tbar";
      bar.innerHTML = `<button type="button" data-t="prev">‹ Previous</button> <button type="button" data-t="flag"></button> <button type="button" data-t="next">Next ›</button>
        <span class="tsubw"></span>`;
      o.host.before(head); head.after(slot); o.host.after(bar);
      o.host.classList.add("tmpages");
      const n = o.pages.length;
      const subBtn = () => { const w = bar.querySelector(".tsubw"); w.innerHTML = `<button type="button" class="tsub">Submit</button>`; w.firstChild.onclick = () => submit(false); };
      function nav() {
        head.innerHTML = `<p class="ptmix"><b>${esc(o.title)}</b> · ${st.done ? "Submitted" : `Question ${st.i + 1} of ${n}`}</p>
          <p class="tnav" role="group" aria-label="Questions">${o.pages.map((_, k) => `<button type="button" data-q="${k}" class="${k === st.i ? "cur " : ""}${o.answered(k) ? "ans " : ""}${st.flags[k] ? "flag " : ""}${st.done ? (st.marks[k] ? "right" : "wrong") : ""}" aria-label="Question ${k + 1}${st.flags[k] ? ", flagged" : ""}">${k + 1}${st.flags[k] ? "<i>⚑</i>" : ""}</button>`).join("")}</p>`;
        head.querySelectorAll("[data-q]").forEach(b => b.onclick = () => go(+b.dataset.q));
      }
      function go(i, scroll) {
        st.i = Math.max(0, Math.min(n - 1, i));
        o.pages.forEach((el, k) => el.classList.toggle("tmhide", k !== st.i));
        nav();
        bar.querySelector('[data-t="prev"]').disabled = st.i === 0;
        bar.querySelector('[data-t="next"]').disabled = st.i === n - 1;
        const fl = bar.querySelector('[data-t="flag"]');
        fl.textContent = st.flags[st.i] ? "⚑ Unflag" : "⚑ Flag for later"; fl.classList.toggle("on", st.flags[st.i]); fl.hidden = st.done;
        if (!st.done && !bar.querySelector(".tsub")) subBtn();
        bar.querySelector(".tsubw").hidden = st.done;
        if (scroll !== false && head.getBoundingClientRect().top < 0) head.scrollIntoView();
      }
      function submit(sure) {
        const left = o.pages.filter((_, k) => !o.answered(k)).length, fl = st.flags.filter(Boolean).length;
        const w = bar.querySelector(".tsubw");
        if (!sure && (left || fl)) {
          w.innerHTML = `<span class="twarn">${[left ? `${left} unanswered` : "", fl ? `${fl} flagged` : ""].filter(Boolean).join(", ")}.</span> <button type="button" data-t="back">Keep working</button> <button type="button" class="tsub" data-t="sure">Submit anyway</button>`;
          w.querySelector("[data-t=back]").onclick = subBtn; w.querySelector("[data-t=sure]").onclick = () => submit(true);
          return;
        }
        st.done = true; st.marks = o.submit();
        o.host.closest("body").classList.add("tmdone");
        slot.innerHTML = ""; if (o.results) slot.append(o.results);
        slot.insertAdjacentHTML("beforeend", `<p class="tmtip">Click a question number to see what you missed and the answer.</p>`);
        go(0, false); head.scrollIntoView();
      }
      bar.querySelector('[data-t="prev"]').onclick = () => go(st.i - 1);
      bar.querySelector('[data-t="next"]').onclick = () => go(st.i + 1);
      bar.querySelector('[data-t="flag"]').onclick = () => { st.flags[st.i] = !st.flags[st.i]; go(st.i, false); };
      const refresh = () => { if (!st.done) setTimeout(nav, 0); };
      ["input", "change", "click", "keyup"].forEach(ev => o.host.addEventListener(ev, refresh));
      TESTMODE._msg = refresh;   // drawing tools post messages when a drawing is checked
      document.body.classList.remove("tmdone");
      go(0, false);
      return { go, state: st, refresh: nav };
    },
  };
})();
