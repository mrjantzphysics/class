// Optional practice timer (Riley 12-15: "add a timer option to the lab practical and multiple choice as an option
// so the kids can see how the time will affect things"). Off until a student turns it on.
// PTIMER.mount(host, { mode: "test" | "station", minutes: [choices], def, real, progress() -> [done, total], onTimeUp() })
//   test:    one countdown for the whole test (midterm MC). summaryHtml() tells how the time limit changed the score.
//   station: one countdown per problem, like rotating stations at the lab practical. Call next(label) for each new problem
//            and leave() just before a problem is replaced, finish() at the end; a small log lists each station's time and how much was done when time ran out.
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clock = ms => { const s = Math.round(Math.abs(ms) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  let live = null;   // only one timer runs at a time (a new page stops the old one)
  window.addEventListener("hashchange", () => { if (live) live.kill(); });
  window.PTIMER = {
    clock,
    mount(host, o) {
      if (live) live.kill();
      const key = `phys:timer:${o.mode}`;
      let mins = +(localStorage.getItem(key) || o.def);
      if (!o.minutes.includes(mins)) mins = o.def;
      // st: on (timer chosen), run (ticking), t0 (start of this countdown), used (ms counted before a pause), up (time ran out)
      const st = { on: false, run: false, t0: 0, used: 0, up: false, atUp: null, log: [], label: "", tick: null };
      const pill = document.createElement("div"); pill.className = "ptpill"; pill.hidden = true;
      document.body.append(pill);
      const el = () => st.used + (st.run ? Date.now() - st.t0 : 0);
      const left = () => mins * 60000 - el();
      const unit = o.mode === "test" ? "" : " a station";
      function bar() {
        if (!st.on) {
          host.innerHTML = `<div class="ptbar"><button type="button" class="pt-on">⏱ Time yourself</button>
            <span class="small">Optional. ${esc(o.real)}</span></div>`;
          host.querySelector(".pt-on").onclick = () => { st.on = true; bar(); };
          pill.hidden = true; return;
        }
        if (!st.t0) {   // choosing the time (or a station set just finished)
          host.innerHTML = `<div class="ptbar"><label>⏱ <select class="pt-min" aria-label="Minutes">${o.minutes.map(m => `<option value="${m}"${m === mins ? " selected" : ""}>${m} minutes${unit}</option>`).join("")}</select></label>
            <button type="button" class="pt-go">Start</button> <button type="button" class="pt-off linkish">No timer</button>
            <span class="small">${esc(o.real)}</span></div>${logHtml()}`;
          host.querySelector(".pt-min").onchange = e => { mins = +e.target.value; localStorage.setItem(key, mins); };
          host.querySelector(".pt-go").onclick = start;
          host.querySelector(".pt-off").onclick = () => { st.on = false; bar(); };
          pill.hidden = true; return;
        }
        host.innerHTML = `<div class="ptbar">⏱ <b>Timer on:</b> ${mins} minutes${unit}. The clock stays in the corner.
          <button type="button" class="pt-stop linkish">Turn it off</button></div>${logHtml()}`;
        host.querySelector(".pt-stop").onclick = () => { stop(); st.on = st.armed = false; st.t0 = 0; st.log = []; bar(); };
        pill.hidden = false; draw();
      }
      function start() {
        st.armed = true; st.run = true; st.t0 = Date.now(); st.used = 0; st.up = false; st.atUp = null;
        clearInterval(st.tick); st.tick = setInterval(draw, 250); bar();
      }
      function stop() { if (st.run) { st.used = el(); st.run = false; } clearInterval(st.tick); pill.hidden = true; }
      function draw() {
        const l = left(), pr = o.progress ? o.progress() : null;
        if (l <= 0 && !st.up) { st.up = true; st.atUp = pr; if (o.onTimeUp) o.onTimeUp(); }
        let pace = "";
        if (pr && pr[1] && !st.up && o.mode === "test") {   // where they should be by now if they keep the real pace
          const due = Math.floor(el() / (mins * 60000) * pr[1]);
          pace = `<span class="ptpace${pr[0] + 1 < due ? " behind" : ""}" title="${pr[0]} of ${pr[1]} answered; about ${due} by now keeps the real pace">${pr[0]}/${pr[1]} · ${pr[0] + 1 < due ? "behind" : "on pace"}</span>`;
        }
        pill.className = `ptpill${st.up ? " up" : l < 60000 ? " low" : l < 5 * 60000 ? " warn" : ""}${st.run ? "" : " paused"}`;
        pill.innerHTML = `<span class="ptlbl">${st.label ? esc(st.label) + " · " : ""}${st.up ? "Time's up" : "Time left"}</span>
          <span class="pttime" title="${st.label ? esc(st.label) + ": " : ""}${st.up ? "time's up" : "time left"}">⏱ ${st.up ? "+" + clock(l) + " over" : clock(l)}</span>${pace}
          <span class="ptbtns"><button type="button" class="pt-p" aria-label="${st.run ? "Pause" : "Resume"}">${st.run ? "❚❚" : "▶"}</button></span>`;
        pill.querySelector(".pt-p").onclick = () => { if (st.run) { st.used = el(); st.run = false; clearInterval(st.tick); } else { st.t0 = Date.now(); st.run = true; st.tick = setInterval(draw, 250); } draw(); };
        if (st.up && !pill.dataset.said) {
          pill.dataset.said = "1";
          const say = o.mode === "test" ? "On the real midterm you would hand it in now. Keep going if you like: when you submit, you will see the score you would have had." : "At the real practical you would rotate to the next station now. Finish if you like: the clock shows how far over you are.";
          host.insertAdjacentHTML("beforeend", `<p class="ptup" role="status"><b>Time's up.</b> ${say}</p>`);
        }
      }
      // station mode
      function logHtml() {
        if (o.mode !== "station" || !st.log.length) return "";
        return `<table class="seq ptlog"><tr><th>Problem</th><th>Time</th><th>Parts right</th></tr>${st.log.map(r => `<tr><td>${esc(r.label)}</td>
          <td class="nowrap">${clock(r.ms)}${r.ms > mins * 60000 ? ` <span class="no">(${clock(r.ms - mins * 60000)} over)</span>` : ` <span class="ok">✓ in time</span>`}</td>
          <td>${r.pr ? `${r.atUp ? `${r.atUp[0]} of ${r.atUp[1]} when time ran out, ` : ""}${r.pr[0]} of ${r.pr[1]}${r.atUp ? " in the end" : ""}` : ""}</td></tr>`).join("")}</table>`;
      }
      function record() {
        if (!st.t0 || !st.label) return;
        st.log.push({ label: st.label, ms: el(), pr: o.progress ? o.progress() : null, atUp: st.atUp });
      }
      const api = {
        // station mode: a new problem starts its own countdown (records the one before it)
        next(label) {
          if (o.mode !== "station") return;
          if (st.on && st.armed) { delete pill.dataset.said; st.label = label; start(); host.querySelectorAll(".ptup").forEach(p => p.remove()); }
          else st.label = label;
        },
        leave() { if (st.on && st.t0) record(); },   // station mode: log the problem that is ending (before the page changes)
        finish() { if (st.on && st.t0) { stop(); st.label = ""; st.t0 = 0; st.armed = false; } if (st.on) bar(); },
        // test mode: call at Submit. Stops the clock and returns the time line for the results.
        submit(score) {
          if (!st.on || !st.t0) { stop(); host.innerHTML = ""; return ""; }
          const ms = el(), lim = mins * 60000; stop(); host.innerHTML = "";
          if (ms <= lim) return `<p class="pttime-res">⏱ Finished in <b>${clock(ms)}</b> with ${clock(lim - ms)} to spare (${mins}-minute limit).</p>`;
          const a = st.atUp, b = score && score();
          return `<p class="pttime-res">⏱ Took <b>${clock(ms)}</b>, ${clock(ms - lim)} over the ${mins}-minute limit.${a && b ? ` When time ran out you had answered <b>${a[0]} of ${a[1]}</b>. Counting only those answers, ${b[0] === b[1] ? `your score would have been the same, <b>${b[0]} of ${a[1]}</b>: the questions you answered after time ran out did not add any points.` : `your score would have been <b>${b[0]} of ${a[1]}</b> instead of ${b[1]} of ${a[1]}.`}` : ""}</p>`;
        },
        kill() { clearInterval(st.tick); pill.remove(); if (live === api) live = null; },
      };
      live = api;
      bar();
      return api;
    },
  };
})();
