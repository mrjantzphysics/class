// Lab Tools page (#honors-labtools, #general-labtools; Riley 12-18), linked from the top of each class's Calendar.
// A link to PASCO SparkVue and a stopwatch read to the thousandth of a second, started and stopped with the space bar.
// Each stop records a trial; trials are kept in this browser (localStorage) until the student clears them.
// Timing uses the key event's own timestamp (same clock as performance.now()), so the time is not delayed by drawing.
(function () {
  const SPARKVUE = "https://sparkvue.pasco.com/index.html#/landing-page";
  const fmt = ms => (ms / 1000).toFixed(3);
  let live = null;   // the running page's cleanup
  window.addEventListener("hashchange", () => { if (live) { live(); live = null; } });

  window.LAB_TOOLS_VIEW = function (app, c) {
    if (live) { live(); live = null; }
    document.title = `${c.name} · Lab Tools`;
    const key = `phys:labtools:${c.id}:trials`;
    let trials = [];
    try { trials = JSON.parse(localStorage.getItem(key) || "[]").filter(x => typeof x === "number"); } catch (e) { trials = []; }
    const save = () => { try { localStorage.setItem(key, JSON.stringify(trials)); } catch (e) { /* private mode: keep in memory */ } };

    app.innerHTML = `
      <p class="crumb"><a href="#${c.id}-calendar">Calendar</a> › Lab Tools</p>
      <h1>Lab Tools</h1>
      <h2>PASCO SparkVue</h2>
      <p><a href="${SPARKVUE}" target="_blank" rel="noopener">Open SparkVue</a> to connect a Smart Cart or other PASCO sensor and collect data.</p>
      <h2>Stopwatch</h2>
      <p class="small">Press the <b>space bar</b> to start, and press it again to stop. Each stop is saved as a trial below. Press <b>R</b> to reset the display to zero. On a phone or tablet, tap the big button.</p>
      <div class="sw">
        <div class="sw-time" aria-live="off"><span class="sw-num">0.000</span> <span class="sw-unit">s</span></div>
        <div class="sw-state small">Ready. Press the space bar to start.</div>
        <div class="sw-btns"><button type="button" class="sw-go">Start</button><button type="button" class="sw-reset">Reset</button></div>
      </div>
      <h2>Recorded times</h2>
      <div class="sw-trials"></div>`;

    const num = app.querySelector(".sw-num"), box = app.querySelector(".sw"), state = app.querySelector(".sw-state"),
      go = app.querySelector(".sw-go"), tlist = app.querySelector(".sw-trials");
    const st = { run: false, t0: 0, shown: 0, raf: 0 };

    function draw() {
      if (!st.run) return;
      num.textContent = fmt(performance.now() - st.t0);
      st.raf = requestAnimationFrame(draw);
    }
    function start(t) {
      st.run = true; st.t0 = t;
      box.classList.add("on"); go.textContent = "Stop";
      state.textContent = "Running. Press the space bar to stop.";
      st.raf = requestAnimationFrame(draw);
    }
    function stop(t) {
      st.run = false; cancelAnimationFrame(st.raf);
      const ms = Math.max(0, t - st.t0);
      st.shown = ms; num.textContent = fmt(ms);
      box.classList.remove("on"); go.textContent = "Start";
      trials.push(+fmt(ms)); save(); list();
      state.textContent = `Saved as Trial ${trials.length}. Press the space bar to time the next trial.`;
    }
    function toggle(t) { if (st.run) stop(t); else start(t); }
    function reset() {
      if (st.run) { st.run = false; cancelAnimationFrame(st.raf); box.classList.remove("on"); go.textContent = "Start"; }
      num.textContent = fmt(0); state.textContent = "Ready. Press the space bar to start.";
    }

    function list() {
      if (!trials.length) { tlist.innerHTML = `<p class="small">No trials yet.</p>`; return; }
      const avg = trials.reduce((a, b) => a + b, 0) / trials.length;
      tlist.innerHTML = `
        <table class="seq sw-tab"><tr><th>Trial</th><th>Time (s)</th><th></th></tr>
          ${trials.map((t, i) => `<tr><td>${i + 1}</td><td class="sw-n">${t.toFixed(3)}</td><td><button type="button" class="sw-del" data-i="${i}" aria-label="Delete trial ${i + 1}">Delete</button></td></tr>`).join("")}
          ${trials.length > 1 ? `<tr class="sw-avg"><td><b>Average</b></td><td class="sw-n"><b>${avg.toFixed(3)}</b></td><td></td></tr>` : ""}
        </table>
        <p class="sw-tbtns"><button type="button" class="sw-copy">Copy times</button> <button type="button" class="sw-clear">Clear all trials</button> <span class="small sw-msg"></span></p>`;
      tlist.querySelectorAll(".sw-del").forEach(b => b.onclick = () => { trials.splice(+b.dataset.i, 1); save(); list(); });
      tlist.querySelector(".sw-clear").onclick = () => { trials = []; save(); list(); };
      tlist.querySelector(".sw-copy").onclick = () => {
        const txt = trials.map(t => t.toFixed(3)).join("\n"), msg = tlist.querySelector(".sw-msg");
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
          .then(() => { msg.textContent = "Copied, one time per line. Paste into a data table or spreadsheet."; })
          .catch(() => { msg.textContent = "Copy didn't work in this browser. Select the times in the table instead."; });
      };
    }
    list();

    // Space starts/stops wherever focus is (except while typing in a box). It must never also "click" a focused button
    // or scroll the page, so the default is blocked on both keydown and keyup.
    const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable);
    const isSpace = e => e.code === "Space" || e.key === " ";
    const down = e => {
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      if (isSpace(e)) { e.preventDefault(); if (!e.repeat) toggle(e.timeStamp || performance.now()); }
      else if ((e.key === "r" || e.key === "R") && !e.repeat) { e.preventDefault(); reset(); }
    };
    const up = e => { if (isSpace(e) && !typing(e)) e.preventDefault(); };
    document.addEventListener("keydown", down);
    document.addEventListener("keyup", up);
    // Touch/mouse: start on press, not release, for the same reason.
    go.addEventListener("pointerdown", e => { e.preventDefault(); toggle(e.timeStamp || performance.now()); });
    go.addEventListener("click", e => { if (e.detail === 0) toggle(performance.now()); });   // keyboard Enter on the button
    app.querySelector(".sw-reset").onclick = reset;

    live = () => { st.run = false; cancelAnimationFrame(st.raf); document.removeEventListener("keydown", down); document.removeEventListener("keyup", up); };
  };
})();
