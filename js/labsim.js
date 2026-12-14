// Virtual data collection for the lab practical practice. Riley 12-13: "Any way we can incorporate actual data collection
// simulation? Or practice in a sparkvue type setting?" and "Are the kids able to actually interact with this and make the
// 'measurement' virtually?" -> students take every measurement themselves and type it into the data table:
//   stopwatch: they start and stop it as the buggy or cart crosses the marks (their reaction time is in the data)
//   stick: they read the landing mark off a zoomed-in meter stick
//   fan:   a Smart Cart with a fan; SPARKvue-style velocity vs. time with Linear Fit, or the force sensor while it is held still
//   spark:     a graphing screen like SPARKvue (Record, live readouts, points fill in, Linear Fit)
// Their own averages go to prob.lab.update(rows), which recomputes the answers and the worked solution.
// A generator in js/practice-lab.js puts prob.lab; practicePanel draws LABSIM.html(prob.lab) and calls LABSIM.wire.
(function () {
  const B = "#1a4fb0", RED = "#c0392b", PUR = "#7a3fa0", G = 9.8;
  const F = (v, dp) => Number(v).toFixed(dp);
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 12}"${o.c ? ` fill="${o.c}"` : ""}${o.b ? ' font-weight="bold"' : ""}${o.i ? ' font-style="italic"' : ""}>${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}/>`;
  const sub = (b, s) => `${b}<tspan baseline-shift="sub" font-size="9">${s}</tspan>`;
  // Riley 12-13: label each variable on the drawing. A dimension line with arrowheads and an italic symbol.
  const ah = (x, y, dir, c) => `<path d="M${x},${y} l${-7 * dir},-3.5 l0,7 Z" fill="${c}"/>`;
  const dimH = (x1, x2, y, lab, o = {}) => { const c = o.c || "#1a4fb0";
    return ln(x1, y, x2, y, { c, w: 1.3 }) + ah(x2, y, 1, c) + (o.open ? "" : ah(x1, y, -1, c)) + (o.ends ? ln(x1, y - 6, x1, y + 6, { c, w: 1 }) + (o.open ? "" : ln(x2, y - 6, x2, y + 6, { c, w: 1 })) : "") +
      tx((x1 + x2) / 2, y - 6, lab, { s: 13, c, i: 1 }); };
  const av = (x, y, dir, c) => `<path d="M${x},${y} l-3.5,${-7 * dir} l7,0 Z" fill="${c}"/>`;
  const dimV = (x, y1, y2, lab, c = "#1a4fb0") => ln(x, y1, x, y2, { c, w: 1.3 }) + av(x, y1, -1, c) + av(x, y2, 1, c) + ln(x - 6, y1, x + 6, y1, { c, w: 1 }) + ln(x - 6, y2, x + 6, y2, { c, w: 1 }) +
    tx(x - 7, (y1 + y2) / 2 + 5, lab, { s: 14, c, i: 1, a: "end" });
  const km = h => window.katex ? h.replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false })) : h;
  // a digital readout like the PASCO displays
  const lcd = (x, y, label, val, w = 140) => `<g><rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="#1d2b22"/>${tx(x + w / 2, y + 13, label, { s: 10, c: "#a9e8b0" })}<g class="lval">${tx(x + w / 2, y + 33, val, { s: 17, c: "#d9ffd9", b: 1 })}</g></g>`;
  const DASH = "– – –";
  // play: dur in experiment seconds, at real speed times `speed`
  function play(el, dur, speed, frame, done) {
    const t0 = performance.now();
    const step = now => {
      if (!document.body.contains(el)) return;
      const t = Math.min((now - t0) / 1000 * speed, dur);
      frame(t);
      if (t < dur) requestAnimationFrame(step); else if (done) done();
    };
    frame(0);
    requestAnimationFrame(step);
  }
  const off = (p, a, kind) => kind === "cm" ? `${F(Math.abs(p - a) * 100, 1)} cm off` : `${F(Math.abs(p - a) / Math.abs(a) * 100, 1)}% off`;
  const SC = {};

  // ---------------- constant velocity: buggies on a track ----------------
  SC.track = (lab, api) => {
    const two = lab.lanes === 2, W = 640, H = two ? 205 : 170, x0 = 40, x1 = two ? 560 : 600, sc = (x1 - x0) / lab.len, X = m => x0 + m * sc;
    const lanes = two ? [96, 152] : [122];
    const ty = lanes[lanes.length - 1] + 24;
    let base = lanes.map(y => ln(6, y, W - 6, y, { w: 2 })).join("") + ln(x0, ty - 3, X(lab.len), ty - 3, { w: 1, c: "#777" });
    for (let k = 0; k <= Math.round(lab.len * 10); k++) base += ln(X(k / 10), ty - (k % 5 ? 5 : 8), X(k / 10), ty - 3, { w: 1, c: "#777" }) + (k % 5 ? "" : tx(X(k / 10), ty + 10, F(k / 10, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.len) + 6, ty + 10, "m", { s: 9, c: "#555", a: "start" }) + (two ? tx(14, lanes[0] - 22, "A", { s: 11, b: 1 }) + tx(14, lanes[1] - 22, "B", { s: 11, b: 1 }) : "");
    const buggy = (m, y, lb, blue) => { const x = Math.max(-30, Math.min(W + 30, X(m))); return `<g><rect x="${x - 17}" y="${y - 16}" width="34" height="13" rx="3" fill="${blue ? "#dfe9f7" : "#f2e6cf"}" stroke="#000" stroke-width="1.3"/><circle cx="${x - 9}" cy="${y - 2}" r="3.5" fill="#333"/><circle cx="${x + 9}" cy="${y - 2}" r="3.5" fill="#333"/>${tx(x, y - 6, lb || "", { s: 10 })}</g>`; };
    const tape = (m, y, label, c = PUR) => ln(X(m), y - 28, X(m), y + 3, { c, w: 2 }) + tx(X(m), y - 32, label, { s: 10, c });
    const flag = (m, y, c, label) => `<g>${ln(X(m), y + 4, X(m), y - 40, { c, w: 2 })}<path d="M${X(m)},${y - 40} l14,5 l-14,5 z" fill="${c}"/>${tx(X(m) + 3, y - 44, label, { s: 10, c })}</g>`;
    // two buggies (meet problem, Riley 12-13): A starts at 0 and drives +; B starts at L and drives −, so B's timing marks are L and L − d
    const marks = () => two ? tape(0, lanes[0], "start") + tape(lab.d, lanes[0], "d") + tape(lab.len, lanes[1], "start") + tape(lab.len - lab.d, lanes[1], "d")
      : tape(0, lanes[0], "start") + tape(lab.d, lanes[0], "d");
    const restA = () => buggy(-0.25, lanes[0], "A"), restB = () => buggy(lab.len + 0.25, lanes[1], "B", true);
    const rest = () => two ? restA() + restB() : buggy(-0.25, lanes[0]);
    return {
      W, H, base, idle: () => api.draw(marks() + rest()),
      trial(r, n, done) {   // the buggy rolls through at its steady speed; the student runs the stopwatch
        const row = lab.trials.rows[r], tt = +row.vals[n % 3], v = lab.d / tt, pre = 0.25, y = lanes[row.lane || 0], end = Math.min(lab.d + 0.35, lab.len + 0.2);
        const back = two && r === 1;   // buggy B drives in the − direction from L
        const other = two ? (r ? restA() : restB()) : "";
        play(api.el, (end + pre) / v, 1, t => api.draw(marks() + other + buggy(back ? lab.len + pre - v * t : -pre + v * t, y, two ? "AB"[r] : "", back)), done);
      },
      // Riley 12-13: both buggies start at the same time in the demo; it stops as the faster one passes its d mark, before they meet
      demo: two ? done => {
        const vA = lab.d / +lab.trials.rows[0].vals[0], vB = lab.d / +lab.trials.rows[1].vals[0], pre = 0.25;
        play(api.el, (pre + lab.d + 0.05) / Math.max(vA, vB), 1, t => api.draw(marks() + buggy(-pre + vA * t, lanes[0], "A") + buggy(lab.len + pre - vB * t, lanes[1], "B", true)), done);
      } : null,
      check(p, done) {
        const c = lab.check, y = lanes[0];
        if (c.mode === "posAtT") {   // where is it at time T?
          const v = (c.actual - c.xi) / c.T, pre = 0.2, dur = c.T + pre / v;
          play(api.el, dur, 1, t => { const clock = Math.max(t - pre / v, 0);
            api.draw(tape(c.xi, y, sub("x", "i")) + flag(p, y, B, "your prediction") + buggy(c.xi - pre + v * t, y) + lcd(W - 150, 6, "Stopwatch (s)", F(clock, 2)) +
              (clock >= c.T - 1e-9 ? ln(X(c.actual), y - 24, X(c.actual), y + 6, { c: RED, w: 3 }) : "")); },
          () => done(`At $T = ${F(c.T, 1)}\\text{ s}$ the buggy was at $${F(c.actual, 2)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
          return;
        }
        if (c.mode === "timeTo") {   // how long to reach the target spot?
          const v = (c.x2 - c.xi) / c.actual, pre = 0.2, dur = c.actual + (pre + 0.15) / v;
          play(api.el, dur, 1, t => api.draw(tape(c.xi, y, sub("x", "i")) + tape(c.x2, y, "target", RED) + buggy(c.xi - pre + v * t, y) +
            lcd(W - 150, 6, "Stopwatch (s)", F(Math.min(Math.max(t - pre / v, 0), c.actual), 2))),
          () => done(`It reached the target spot at $${F(c.actual, 2)}\\text{ s}$. Your prediction: $${p}\\text{ s}$ (${off(p, c.actual, "pct")}).`));
          return;
        }
        // meet: A from 0 in +, B from L in -, side by side lanes
        const t = (lab.len - c.actual) / c.vB, vA = c.actual / t;
        play(api.el, t, 1, tt => api.draw(tape(lab.len, lanes[1], sub("x", "B")) + flag(p, lanes[0], B, "your prediction") + buggy(vA * tt, lanes[0], "A") + buggy(lab.len - c.vB * tt, lanes[1], "B", true) +
          lcd(W - 150, 6, "Stopwatch (s)", F(tt, 2)) + (tt >= t - 1e-9 ? ln(X(c.actual), lanes[0] - 24, X(c.actual), lanes[1] + 6, { c: RED, w: 2.5, d: 1 }) : "")),
        () => done(`The buggies met at $${F(c.actual, 2)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
      },
      idleCheck() { if (lab.check.mode === "meet") api.draw(tape(lab.len, lanes[1], sub("x", "B")) + buggy(0, lanes[0], "A") + buggy(lab.len, lanes[1], "B", true)); },
    };
  };

  // ---------------- constant acceleration: a cart on a ramp (stopwatch only; Riley has no photogates) ----------------
  SC.ramp = (lab, api) => {
    const W = 640, H = 235, P0 = [40, 64], P1 = [600, 210], ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), deg = ang * 180 / Math.PI;
    const Lpx = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), sc = (Lpx - 40) / lab.len;
    const at = (s, o = 0) => { const d = 20 + s * sc; return [P0[0] + Math.cos(ang) * d + Math.sin(ang) * o, P0[1] + Math.sin(ang) * d - Math.cos(ang) * o]; };
    let base = `<polygon points="${P0[0]},${P0[1]} ${P1[0]},${P1[1]} ${P0[0]},${P1[1]}" fill="#eee" stroke="#000" stroke-width="1.5"/>`;
    const [bx, by] = at(lab.len + 0.02); base += `<g transform="rotate(${deg} ${bx} ${by})"><rect x="${bx}" y="${by - 16}" width="6" height="16" fill="#555"/></g>`;
    const cart = s => { const [x, y] = at(Math.min(s, lab.len - 0.07)); return `<g transform="rotate(${deg} ${x} ${y})"><rect x="${x - 17}" y="${y - 15}" width="34" height="11" rx="2" fill="#f2e6cf" stroke="#000" stroke-width="1.3"/><circle cx="${x - 10}" cy="${y - 3}" r="3" fill="#333"/><circle cx="${x + 10}" cy="${y - 3}" r="3" fill="#333"/></g>`; };
    const tape = (s, label, c = PUR) => { const [x, y] = at(s, 22); const [x2, y2] = at(s, -2); return ln(x, y, x2, y2, { c, w: 2 }) + tx(x + 2, y - 5, label, { s: 10, c }); };
    const run = (a, sEnd, frame, done) => { const dur = Math.sqrt(2 * sEnd / a); play(api.el, dur, 1, t => frame(t, 0.5 * a * t * t), done); };
    const sEnd = s => Math.min(s + 0.2, lab.len - 0.07);
    return {
      W, H, base, idle: () => api.draw(tape(lab.gate, lab.gateLabel) + cart(0)),
      trial(r, n, done) {   // released from rest when the stopwatch starts; the student stops it at the mark
        const t1 = +lab.trials.rows[0].vals[n % 3], a = 2 * lab.gate / (t1 * t1);
        run(a, sEnd(lab.gate), (t, s) => api.draw(tape(lab.gate, lab.gateLabel) + cart(s)), done);
      },
      idleCheck() { api.draw(tape(lab.check.d2, sub("d", "2") + " mark", RED) + cart(0)); },
      check(p, done) {
        const c = lab.check, a = 2 * c.d2 / (c.actual * c.actual);
        run(a, sEnd(c.d2), (t, s) => api.draw(tape(c.d2, sub("d", "2") + " mark", RED) + cart(s) + lcd(W - 150, 6, "Stopwatch (s)", F(Math.min(t, c.actual), 2))),
          () => done(`The cart reached the $d_2$ mark at $${F(c.actual, 2)}\\text{ s}$. Your prediction: $${p}\\text{ s}$ (${off(p, c.actual, "pct")}).`));
      },
    };
  };

  // ---------------- projectiles: a marble off a table ----------------
  // lab.roll = d: two tape marks d apart on the tabletop; the student times the marble between them (it rolls at a steady speed)
  // lab.stick: after each trial the landing mark shows on a zoomed-in meter stick (read to the millimeter)
  SC.table = (lab, api) => {
    const W = 640, H = 255, fy = 230, Lt = lab.roll ? lab.roll + 0.30 : 0;
    const sc = lab.roll ? Math.min(165 / lab.hmax, (W - 50) / (Lt + lab.xmax)) : Math.min(165 / lab.hmax, 450 / lab.xmax);
    const ex = lab.roll ? 20 + Lt * sc : 150, X = m => ex + m * sc, Y = m => fy - m * sc, TX = m => 20 + m * sc;
    const SLOW = 4, A0 = 0.10, x0 = 0.03;
    // Riley 12-13: the marble starts from the same spot on a small ramp, so every trial leaves at the same speed
    const rampAt = h => { const x1 = lab.roll ? TX(x0) + 2 : 42; return `<path d="M4,${Y(h)} L${x1},${Y(h)} L4,${Y(h) - 18} Z" fill="#e9dcc0" stroke="#000" stroke-width="1"/>`; };
    const tableAt = h => `<rect x="20" y="${Y(h)}" width="${ex - 20}" height="7" fill="#ddd" stroke="#000"/>${rampAt(h)}${ln(32, Y(h) + 7, 32, fy, { w: 3 })}${ln(ex - 12, Y(h) + 7, ex - 12, fy, { w: 3 })}` +
      (lab.roll ? [[A0, "start"], [A0 + lab.roll, "d"]].map(([m, lb]) => ln(TX(m), Y(h) - 12, TX(m), Y(h), { c: PUR, w: 2 }) + tx(TX(m), Y(h) - 15, lb, { s: 10, c: PUR })).join("") : "") +
      (lab.labels ? dimV(ex - 40, Y(h) + 7, fy, "h") : `<g stroke="#555" stroke-width="1.1"><line x1="${ex + 26}" y1="${Y(h)}" x2="${ex + 26}" y2="${fy}"/><line x1="${ex + 21}" y1="${Y(h)}" x2="${ex + 31}" y2="${Y(h)}"/><line x1="${ex + 21}" y1="${fy}" x2="${ex + 31}" y2="${fy}"/></g>`) +
      (lab.labels ? "" + (lab.roll ? dimH(TX(A0), TX(A0 + lab.roll), Y(h) - 30, "d", { ends: 1 }) : "")
        : lab.hideH ? tx(ex + 34, (Y(h) + fy) / 2, "h = ?", { s: 10, a: "start", c: "#555" }) : tx(ex + 34, (Y(h) + fy) / 2, `h = ${F(h, 3)} m`, { s: 10, a: "start", c: "#555" }));
    let base = ln(0, fy, W, fy, { w: 2 }) + `<rect x="${ex}" y="${fy}" width="${X(lab.xmax) - ex}" height="9" fill="#f6e7a8" stroke="#a08a3a" stroke-width="0.8"/>`;
    for (let k = 0; k <= Math.round(lab.xmax * 20); k++) base += ln(X(k / 20), fy, X(k / 20), fy + (k % 2 ? 4 : 7), { w: 1, c: "#6b5a1e" }) + (k % 4 ? "" : tx(X(k / 20), fy + 19, F(k / 20, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.xmax) + 8, fy + 19, "m", { s: 9, c: "#555" });
    if (lab.labels) base += dimH(X(0), X(lab.labels.dx || lab.xmax * 0.45), fy - 16, "Δx", { ends: 1, open: !lab.labels.dx });
    const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${RED}" stroke="#000"/>`;
    const start = h => ball(lab.roll ? TX(x0) : 40, Y(h) - 5);
    const cupAt = (m, hc) => `<path d="M${X(m - 0.045)},${Y(hc)} L${X(m - 0.035)},${fy} L${X(m + 0.035)},${fy} L${X(m + 0.045)},${Y(hc)}" fill="#fff" stroke="#000" stroke-width="1.5"/>`;
    const target = m => `<rect x="${X(m) - 16}" y="${fy - 4}" width="32" height="4" fill="${RED}" stroke="#000" stroke-width="0.8"/>${tx(X(m), fy - 9, "target", { s: 10, c: RED })}`;
    const dots = [];
    const dotSvg = () => `<g class="lval">${dots.map(m => `<circle cx="${X(m)}" cy="${fy + 3}" r="2.6" fill="#222"/>`).join("")}</g>`;
    // zoomed view of the meter stick around a landing mark, read to the millimeter
    const zoom = m => {
      const zx = W - 270, zy = 8, zw = 260, zh = 74, c = Math.round(m * 100) / 100, lo = c - 0.03, px = zw / 0.06, Z = v => zx + (v - lo) * px;
      let s = `<rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" fill="#fff" stroke="#333"/>${tx(zx + 6, zy + 13, "Zoom: meter stick at the mark", { s: 10, a: "start", c: "#555" })}` +
        `<rect x="${zx}" y="${zy + 30}" width="${zw}" height="30" fill="#f6e7a8"/>`;
      for (let k = 0; k <= 60; k++) { const v = lo + k / 1000, big = k % 10 === 0; s += ln(Z(v), zy + 30, Z(v), zy + 30 + (big ? 16 : k % 5 === 0 ? 11 : 6), { w: big ? 1.4 : 0.8, c: "#3a3010" }) + (big ? tx(Z(v), zy + 58, F(v, 2), { s: 10 }) : ""); }
      return `<g class="lval">${s}<circle cx="${Z(m)}" cy="${zy + 24}" r="4" fill="#222"/>${ln(Z(m), zy + 24, Z(m), zy + 30, { w: 1, c: "#222" })}</g>`;
    };
    // the marble rolls along the tabletop (real time, so the stopwatch works), then flies off the edge in slow motion
    const fly = (h, vx, extra, stopAt, done) => {
      const rollT = lab.roll ? (Lt - x0) / vx : 0.6, tr = Math.sqrt(2 * (h - (stopAt.y || 0)) / G), into = stopAt.cup != null && Math.abs(vx * tr - stopAt.cup) <= 0.04;
      const tEnd = Math.sqrt(2 * h / G), dur = rollT + tEnd * SLOW;
      let slow = false;
      play(api.el, dur, 1, t => {
        let x, y;
        if (t < rollT) { x = lab.roll ? TX(x0 + vx * t) : 40 + (ex - 40) * t / rollT; y = Y(h) - 5; }
        else { if (!slow) { slow = true; api.note("Slow motion in the air"); } const tt = (t - rollT) / SLOW; const xm = into && tt > tr ? stopAt.cup : vx * tt; x = X(xm); y = Math.min(Y(h - 0.5 * G * tt * tt) - 5, fy - 5); }
        api.draw(extra(t >= dur - 1e-9) + ball(x, y));
      }, () => done(into));
    };
    return {
      W, H, base, idle: () => api.draw(tableAt(lab.h) + start(lab.h)),
      trial(r, n, done) {
        const tf = Math.sqrt(2 * lab.h / G), R = lab.trials.rows;
        const vx = lab.roll ? lab.roll / +R[0].vals[n % 3] : +R[0].vals[n % 3] / tf;
        const land = lab.stick ? +R[lab.stickRow || 0].vals[n % 3] : vx * tf;
        api.note("");
        fly(lab.h, vx, end => tableAt(lab.h) + dotSvg() + (end && lab.stick ? zoom(land) : ""), {}, () => {
          dots.push(land);
          api.draw(tableAt(lab.h) + dotSvg() + (lab.stick ? zoom(land) : "") + ball(X(land), fy - 5));
          done();
        });
      },
      check(p, done) {
        const c = lab.check; api.note("");
        if (c.mode === "lower") {
          const tf = Math.sqrt(2 * c.h2 / G), vx = c.actual / tf;
          fly(c.h2, vx, end => tableAt(c.h2) + ln(X(p), fy - 14, X(p), fy + 2, { c: B, w: 3 }) + tx(X(p), fy - 18, "your mark", { s: 10, c: B }) + (end ? `<circle cx="${X(c.actual)}" cy="${fy + 3}" r="3" fill="#222"/>` : ""), {},
            () => done(`It landed at $${F(c.actual, 3)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        } else if (c.mode === "cup") {
          const tr = Math.sqrt(2 * (lab.h - c.hc) / G), vx = c.actual / tr;
          fly(lab.h, vx, () => tableAt(lab.h) + cupAt(p, c.hc), { y: c.hc, cup: p },
            into => done(`The marble reached the cup's rim height $${F(c.actual, 3)}\\text{ m}$ from the table${into ? ": it landed in the cup" : ": it missed the cup"}. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        } else if (c.mode === "floor") {   // general: a target taped on the floor
          const tf = Math.sqrt(2 * lab.h / G), vx = c.actual / tf, hit = Math.abs(p - c.actual) <= 0.04;
          fly(lab.h, vx, end => tableAt(lab.h) + target(p) + (end ? `<circle cx="${X(c.actual)}" cy="${fy + 3}" r="3" fill="#222"/>` : ""), {},
            () => done(`It landed at $${F(c.actual, 3)}\\text{ m}$${hit ? ", on the target" : ", off the target"}. Your target: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        } else {   // height: measure the table with a meter stick
          play(api.el, 1.2, 1, t => { const hh = c.actual * Math.min(t / 1.2, 1);
            api.draw(tableAt(lab.h) + start(lab.h) + (p < 2 ? ln(10, Y(p), ex + 60, Y(p), { c: B, w: 2, d: 1 }) + tx(ex + 64, Y(p) + 4, "your prediction", { s: 10, c: B, a: "start" }) : "") +
              `<rect x="6" y="${Y(hh)}" width="10" height="${fy - Y(hh)}" fill="#f6e7a8" stroke="#a08a3a"/>`); },
          () => done(`The meter stick reads $h = ${F(c.actual, 3)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        }
      },
    };
  };

  // ---------------- forces: a graphing screen like SPARKvue ----------------
  const graph = (gx, gy, gw, gh, xr, yr, xl, yl, step) => {
    const Xg = v => gx + (v - xr[0]) / (xr[1] - xr[0]) * gw, Yg = v => gy + gh - (v - yr[0]) / (yr[1] - yr[0]) * gh;
    let s = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#fff" stroke="#999"/>`;
    for (let k = Math.ceil(xr[0] / step[0] - 1e-9); k * step[0] <= xr[1] + 1e-9; k++) { const v = k * step[0]; s += ln(Xg(v), gy, Xg(v), gy + gh, { c: Math.abs(v) < 1e-9 ? "#444" : "#e6e6e6", w: 1 }) + tx(Xg(v), gy + gh + 12, +F(v, 2), { s: 9, c: "#555" }); }
    for (let k = Math.ceil(yr[0] / step[1] - 1e-9); k * step[1] <= yr[1] + 1e-9; k++) { const v = k * step[1]; s += ln(gx, Yg(v), gx + gw, Yg(v), { c: Math.abs(v) < 1e-9 ? "#444" : "#e6e6e6", w: 1 }) + tx(gx - 4, Yg(v) + 3, +F(v, 2), { s: 9, c: "#555", a: "end" }); }
    s += tx(gx + gw / 2, gy + gh + 26, xl, { s: 11 }) + `<text x="${gx - 32}" y="${gy + gh / 2}" text-anchor="middle" font-size="11" transform="rotate(-90 ${gx - 32} ${gy + gh / 2})">${yl}</text>`;
    return { s, Xg, Yg };
  };
  const fitBox = (x, y, m, b, mu, bu) => `<g><rect x="${x}" y="${y}" width="200" height="52" rx="4" fill="#fffbe6" stroke="#c9a400"/>${tx(x + 8, y + 15, "Linear Fit: y = mx + b", { s: 11, a: "start", b: 1 })}${tx(x + 8, y + 31, `m (Slope) = ${m} ${mu}`, { s: 11, a: "start" })}${tx(x + 8, y + 46, `b (Intercept) = ${b} ${bu}`, { s: 11, a: "start" })}</g>`;

  SC.sparkFA = (lab, api) => {
    const W = 660, H = 290, g = graph(340, 20, 300, 215, [-2.5, 2.5], [-lab.Fmax, lab.Fmax], "Acceleration (m/s²)", "Force (N)", [0.5, lab.Fmax > 2 ? 1 : 0.5]);
    const base = `<rect x="6" y="20" width="285" height="215" fill="#f7f7f7" stroke="#ccc"/>` + ln(16, 176, 282, 176, { w: 3 }) + g.s;
    const cart = x => `<g><rect x="${x - 40}" y="146" width="80" height="22" rx="3" fill="#3a6fb5" stroke="#000"/>${tx(x, 161, "Smart Cart", { s: 9, c: "#fff" })}<rect x="${x - 22}" y="124" width="44" height="22" fill="#f2e6cf" stroke="#000"/>${tx(x, 139, sub("m", "b"), { s: 12, i: 1 })}<circle cx="${x - 25}" cy="171" r="5" fill="#333"/><circle cx="${x + 25}" cy="171" r="5" fill="#333"/>${ln(x + 40, 156, x + 52, 156, { w: 2 })}<circle cx="${x + 56}" cy="156" r="4" fill="none" stroke="#000" stroke-width="2"/>${tx(x + 56, 196, "force sensor hook", { s: 9, c: "#555" })}</g>`;
    let shown = 0, fit = false, bal = null;
    const draw = (x, a, f) => api.draw(cart(x) + `<g class="lval">${lab.pts.slice(0, shown).map(([pa, pf]) => `<circle cx="${g.Xg(pa)}" cy="${g.Yg(pf)}" r="2.6" fill="${B}"/>`).join("")}` +
      (fit ? ln(g.Xg(-2.5), g.Yg(lab.fit.m * -2.5 + lab.fit.b), g.Xg(2.5), g.Yg(lab.fit.m * 2.5 + lab.fit.b), { c: RED, w: 2 }) + fitBox(346, 26, F(lab.fit.m, 3), F(lab.fit.b, 3), "N/(m/s²)", "N") : "") + "</g>" +
      lcd(14, 28, "Force (N)", f == null ? DASH : F(f, 2), 130) + lcd(152, 28, "Accel. (m/s²)", a == null ? DASH : F(a, 2), 130) +
      (bal != null ? `<g><rect x="30" y="206" width="110" height="24" rx="3" fill="#ddd" stroke="#000"/>${tx(85, 222, `balance: ${F(bal, 3)} kg`, { s: 11, b: 1 })}</g>` : ""));
    return {
      W, H, base, idle: () => draw(150),
      record(done) {   // push and pull the cart back and forth for 4 s
        fit = false; shown = 0; const dur = 4, N = lab.pts.length;
        play(api.el, dur, 1, t => { shown = Math.min(N, Math.floor(t / dur * N) + 1); const pt = lab.pts[shown - 1]; draw(150 + 60 * Math.sin(Math.PI * t * 1.5), pt[0], pt[1]); }, () => { shown = N; draw(150); done(); });
      },
      fit() { fit = true; draw(150); },
      check(p, done) { bal = lab.check.actual; draw(150); done(`The balance reads $${F(lab.check.actual, 3)}\\text{ kg}$ for the block.`); },
    };
  };

  SC.sparkVT = (lab, api) => {
    const W = 660, H = 290, Tend = lab.T, g = graph(340, 20, 300, 215, [0, Tend], [0, lab.vmax], "Time (s)", "Velocity (m/s)", [Tend > 1.2 ? 0.5 : 0.2, lab.vmax > 1.2 ? 0.5 : 0.2]);
    const base = `<rect x="6" y="20" width="300" height="215" fill="#f7f7f7" stroke="#ccc"/><rect x="14" y="156" width="252" height="7" fill="#ddd" stroke="#000"/>` + ln(26, 163, 26, 233, { w: 3 }) + ln(254, 163, 254, 233, { w: 3 }) +
      ln(264, 158, 272, 150, { w: 2.5 }) + `<circle cx="272" cy="150" r="7" fill="#fff" stroke="#000" stroke-width="1.5"/>` + g.s;
    const travel = 0.5 * lab.a * Tend * Tend, px = 150 / Math.max(travel, 0.01);
    let shown = 0, fit = false;
    const draw = (d, v, f) => { const cx = 40 + d * px, hy = 178 + d * px * 0.25;
      api.draw(`<rect x="${cx}" y="134" width="62" height="22" rx="3" fill="#3a6fb5" stroke="#000"/>${tx(cx + 31, 149, "Smart Cart", { s: 9, c: "#fff" })}<circle cx="${cx + 12}" cy="158" r="4" fill="#333"/><circle cx="${cx + 50}" cy="158" r="4" fill="#333"/>` +
        `<path d="M${cx + 62},143 L272,143 A7,7 0 0 1 279,150 L279,${hy}" fill="none" stroke="#000" stroke-width="1.3"/><rect x="266" y="${hy}" width="26" height="22" fill="#f2e6cf" stroke="#000"/>` +
        `<g class="lval">${lab.pts.slice(0, shown).map(([t, vv]) => `<circle cx="${g.Xg(t)}" cy="${g.Yg(vv)}" r="2.6" fill="${B}"/>`).join("")}` +
        (fit ? ln(g.Xg(0), g.Yg(lab.fit.b), g.Xg(Tend), g.Yg(lab.fit.m * Tend + lab.fit.b), { c: RED, w: 2 }) + fitBox(346, 26, F(lab.fit.m, 2), F(lab.fit.b, 3), "m/s²", "m/s") : "") + "</g>" +
        lcd(14, 28, "Velocity (m/s)", v == null ? DASH : F(v, 2), 140) + lcd(162, 28, "Force (N)", f == null ? DASH : F(f, 3), 140)); };
    let last = [0, null, null];
    return {
      W, H, base, idle: () => draw(0),
      record(done) {   // the cart is released when recording starts
        fit = false; shown = 0; const N = lab.pts.length;
        play(api.el, Tend, 0.5, t => { shown = lab.pts.filter(p => p[0] <= t + 1e-9).length; last = [0.5 * lab.a * t * t, shown ? lab.pts[shown - 1][1] : 0, t > 0 ? lab.FT : null]; draw(...last); }, () => { shown = N; draw(...last); done(); });
      },
      fit() { fit = true; draw(...last); },
    };
  };

  // ---------------- a Smart Cart with a fan on a level track (Riley 12-13: no photogates; Smart Carts and fans) ----------------
  // graphRuns: each trial records velocity vs. time; Linear Fit gives the slope (and intercept) the student types in.
  // hold: the fan runs while the cart is held still by its force sensor hook; the student reads the force.
  SC.fan = (lab, api) => {
    const W = 660, H = 290, T = lab.T, g = graph(350, 20, 290, 215, [0, T], [0, lab.vmax], "Time (s)", "Velocity (m/s)", [T > 2.4 ? 1 : 0.5, lab.vmax > 1.2 ? 0.5 : lab.vmax > 0.6 ? 0.2 : 0.1]);
    const x0 = 86, px = 205 / lab.len, XF = s => x0 + s * px;   // XF: the cart's front at position s
    const base = `<rect x="6" y="20" width="310" height="215" fill="#f7f7f7" stroke="#ccc"/><rect x="12" y="166" width="298" height="7" fill="#ddd" stroke="#000"/>` + ln(24, 173, 24, 233, { w: 3 }) + ln(298, 173, 298, 233, { w: 3 }) + g.s;
    const cart = (s, spin) => { const x = XF(s) - 62, k = spin ? (performance.now() / 40) % 6 : 0;
      return `<g><rect x="${x}" y="144" width="62" height="20" rx="3" fill="#3a6fb5" stroke="#000"/>${tx(x + 31, 158, "Smart Cart", { s: 9, c: "#fff" })}<circle cx="${x + 12}" cy="166" r="4" fill="#333"/><circle cx="${x + 50}" cy="166" r="4" fill="#333"/>` +
        `<rect x="${x + 6}" y="122" width="30" height="22" fill="#8a96a3" stroke="#000"/><circle cx="${x + 6}" cy="133" r="9" fill="#e8edf2" stroke="#000"/>${ln(x + 6, 124 + k, x + 6, 142 - k, { w: 2 })}` +
        (spin ? [0, 1, 2].map(i => ln(x - 6 - i * 3, 128 + i * 5, x - 18 - i * 3, 128 + i * 5, { c: "#7aa0c8", w: 1.2 })).join("") : "") + `</g>`; };
    const tape = (m, label, c = PUR) => ln(XF(m), 158, XF(m), 176, { c, w: 2 }) + tx(XF(m), 188, label, { s: 10, c });
    const post = s => `<rect x="${XF(s) + 14}" y="128" width="8" height="38" fill="#666"/>` + ln(XF(s), 152, XF(s) + 14, 152, { w: 2 }) + tx(XF(s) + 18, 122, "post", { s: 9, c: "#555" });
    let shown = 0, fit = false, cur = null, last = { s: 0, v: null, f: null, spin: false, extra: "" };
    const draw = o => { last = Object.assign(last, o);
      api.draw(last.extra + cart(last.s, last.spin) + (cur ? `<g class="lval">${cur.pts.slice(0, shown).map(([t, vv]) => `<circle cx="${g.Xg(t)}" cy="${g.Yg(vv)}" r="2.6" fill="${B}"/>`).join("")}` +
        (fit ? ln(g.Xg(0), g.Yg(cur.fit.b), g.Xg(T), g.Yg(cur.fit.m * T + cur.fit.b), { c: RED, w: 2 }) + fitBox(356, 26, F(cur.fit.m, 2), F(cur.fit.b, 3), "m/s²", "m/s") : "") + "</g>" : "") +
        lcd(14, 28, "Velocity (m/s)", last.v == null ? DASH : F(last.v, 2), 145) + lcd(166, 28, "Force (N)", last.f == null ? DASH : F(last.f, 2), 145)); };
    const runGraph = (run, done) => {   // the fan cart is released; velocity vs. time fills in
      fit = false; shown = 0; cur = run; const N = run.pts.length;
      play(api.el, T, 0.6, t => { shown = run.pts.filter(p => p[0] <= t + 1e-9).length; draw({ s: run.v0 * t + 0.5 * run.a * t * t, v: shown ? run.pts[shown - 1][1] : run.v0, f: null, spin: true }); },
        () => { shown = N; draw({ spin: false }); done(); });
    };
    return {
      W, H, base, idle: () => { cur = null; draw({ s: 0, v: null, f: null, spin: false, extra: lab.hold ? post(0) : "" }); },
      trial(r, n, done) {
        if (lab.hold) {   // held still by the force sensor hook; the fan pushes against it
          const f = +lab.trials.rows[0].vals[n % 3];
          play(api.el, 1.6, 1, t => draw({ s: 0, v: 0, f: t < 0.4 ? f * t / 0.4 : f, spin: true, extra: post(0) }), () => { draw({ spin: false }); done(); });
          return;
        }
        runGraph(lab.runs[n % 3], done);
      },
      fit() { fit = true; draw({}); },
      record(done) { runGraph(lab.check.run, done); },
      idleCheck() {
        const c = lab.check;
        if (c.mode === "fanTime") draw({ s: 0, extra: tape(c.D, "d mark", RED) });
        else if (c.mode === "fanBetween") draw({ s: 0, extra: tape(c.D1, sub("d", "1"), RED) + tape(c.D2, sub("d", "2"), RED) });
        else if (c.mode === "fanPush") draw({ s: 0, extra: tape(c.S0, "start") + tape(c.S0 + c.d, "d mark", RED) });
        else draw({ s: 0, extra: "" });
      },
      check(p, done) {
        const c = lab.check; cur = null;
        if (c.mode === "fanTime") {   // from rest: how long to the d mark?
          const a = 2 * c.D / (c.actual * c.actual), dur = Math.sqrt(2 * (c.D + 0.12) / a);
          play(api.el, dur, 1, t => draw({ s: 0.5 * a * t * t, v: a * t, spin: true, extra: tape(c.D, "d mark", RED) + lcd(W - 160, H - 48, "Stopwatch (s)", F(Math.min(t, c.actual), 2), 150) }),
            () => { draw({ spin: false }); done(`It reached the $d$ mark at $${F(c.actual, 2)}\\text{ s}$. Your prediction: $${p}\\text{ s}$ (${off(p, c.actual, "pct")}).`); });
        } else if (c.mode === "fanBetween") {   // from rest: the time between the D1 and D2 marks
          const a = c.a, t1 = Math.sqrt(2 * c.D1 / a), t2 = Math.sqrt(2 * c.D2 / a), dur = Math.sqrt(2 * (c.D2 + 0.12) / a);
          play(api.el, dur, 1, t => draw({ s: 0.5 * a * t * t, v: a * t, spin: true, extra: tape(c.D1, sub("d", "1"), RED) + tape(c.D2, sub("d", "2"), RED) + lcd(W - 160, H - 48, "Stopwatch (s)", F(Math.max(0, Math.min(t, t2) - t1), 2), 150) }),
            () => { draw({ spin: false }); done(`Between the marks: $${F(c.actual, 2)}\\text{ s}$. Your prediction: $${p}\\text{ s}$ (${off(p, c.actual, "pct")}).`); });
        } else {   // fanPush: pushed past the start mark at v1, then the fan speeds it up; the Smart Cart reads v at the d mark
          const a = (c.actual * c.actual - c.v1 * c.v1) / (2 * c.d), sIn = c.S0 - 0.06, vIn = Math.sqrt(Math.max(c.v1 * c.v1 - 2 * a * 0.06, 0.01));
          const sEnd = c.S0 + c.d + 0.1, dur = (-vIn + Math.sqrt(vIn * vIn + 2 * a * (sEnd - sIn))) / a;
          let held = null;
          play(api.el, dur, 1, t => { const s = sIn + vIn * t + 0.5 * a * t * t, v = vIn + a * t; if (held == null && s >= c.S0 + c.d) held = c.actual;
            draw({ s, v: held == null ? v : held, spin: true, extra: tape(c.S0, "start") + tape(c.S0 + c.d, "d mark", RED) }); },
            () => { draw({ spin: false, v: c.actual }); done(`At the $d$ mark the Smart Cart read $${F(c.actual, 2)}\\text{ m/s}$. Your prediction: $${p}\\text{ m/s}$ (${off(p, c.actual, "pct")}).`); });
        }
      },
    };
  };

  // ---------------- block + wiring ----------------
  // Riley 12-13: the order follows the real practical: watch a demo run, (honors) derive, collect the data, solve, check run.
  // Three blocks, each with its own drawing: the demo (top, readings hidden), Collect the data, and the Check run.
  const hasData = lab => !!lab.trials || lab.kind === "sparkFA";
  function demoHtml(lab) {
    return `<div class="lsim ldemo"><p class="lhead">Watch it<span class="lnote"></span></p><div class="lscene"></div>
      <p class="lctl"><button type="button" class="pb2 ldgo">▶ Watch a demo run</button></p><p class="lwarn" aria-live="polite"></p></div>`;
  }
  function html(lab) {   // Collect the data
    if (!hasData(lab)) return "";
    const T = lab.trials, sw = lab.meas === "stopwatch";
    // Riley 12-14 (as on the real practical): one run, timed by all 3 students on their own stopwatches = 3 trials
    const head = lab.oneRun ? `<th>Stopwatch</th><th>Yours</th><th>Partner 1</th><th>Partner 2</th>` : `<th>Trial</th><th>1</th><th>2</th><th>3</th>`;
    const table = T ? `<table class="ldata"><tr>${head}</tr>${T.rows.map((r, j) => `<tr><th>${r.label}</th>${[0, 1, 2].map(i => `<td><input type="text" inputmode="decimal" autocomplete="off" class="lcell" data-r="${j}" data-i="${i}" aria-label="${r.label.replace(/<[^>]+>/g, "")}, trial ${i + 1}"></td>`).join("")}</tr>`).join("")}</table>` : "";
    let ctl = "";
    if (lab.kind === "sparkFA" || lab.graphRuns) ctl = `<button type="button" class="pb1 lrec">● Record</button> <button type="button" class="pb2 lfit" disabled>Linear Fit</button>`;
    else if (T && sw && lab.release) ctl = `<button type="button" class="pb1 lsw">Stopwatch: Start (releases the cart)</button>`;
    else if (T) ctl = T.rows.filter(r => !r.manual).map(r => `<button type="button" class="pb1 lrun" data-r="${T.rows.indexOf(r)}">${r.btn || lab.runBtn || "Run a trial"}</button>`).join(" ") + (sw ? ` <button type="button" class="pb2 lsw">Stopwatch: Start</button>` : "");
    return `<div class="lsim lcollect"><p class="lhead">Collect the data<span class="lnote"></span></p><div class="lscene"></div>
      ${ctl ? `<p class="lctl">${ctl}</p>` : ""}${table}<p class="lwarn" aria-live="polite"></p></div>`;
  }
  function checkHtml(lab) {
    const C = lab.check;
    if (!C) return "";
    const own = lab.kind !== "sparkFA";   // the mystery mass is checked on a balance, in the Collect drawing
    return `<div class="lchk"><p class="lhead">Check run${lab.target ? ` <span class="ltgt">· Target: ${lab.target}</span>` : ""}<span class="lnote"></span></p>${own ? `<div class="lscene"></div>` : ""}<p>${km(C.ask)}${C.input ? ` <input type="text" inputmode="decimal" autocomplete="off" class="lin" aria-label="Your prediction"> ${km(C.unit)}` : ""}</p>
      <p class="lctl"><button type="button" class="pb1 lgo">${C.btn || "Run the check"}</button>${C.record ? ` <button type="button" class="pb2 lcfit" disabled>Linear Fit</button>` : ""}</p>
      <p class="lres" aria-live="polite"></p></div>`;
  }
  // one drawing: its own copy of the experiment, drawn into box's .lscene
  function scene(box, lab, overlay) {
    const sceneEl = box.querySelector(".lscene");
    let last = "", W = 640;
    const api = {
      el: box,
      draw: s => { last = s; const g = sceneEl.querySelector(".ldyn"); if (g) g.innerHTML = s + (overlay ? overlay(W) : ""); },
      redraw: () => api.draw(last),
      note: s => { const n = box.querySelector(".lnote"); if (n) n.textContent = s ? ` · ${s}` : ""; },
    };
    const sc = SC[lab.kind](lab, api);
    W = sc.W;
    sceneEl.innerHTML = `<svg viewBox="0 0 ${sc.W} ${sc.H}" width="${sc.W}" height="${sc.H}" role="img" aria-label="Experiment" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">${sc.base}<g class="ldyn"></g></g></svg>`;
    sc.idle();
    return { sc, api };
  }
  function wire(root, lab) {
    const demoEl = root && root.querySelector(".ldemo");
    if (!demoEl) return;
    const dataEl = root.querySelector(".lcollect"), chkEl = root.querySelector(".lchk"), sw = lab.meas === "stopwatch";
    let busy = false;
    // Riley 12-13: each step opens once the one before it is done (app.js lab steps); tell the page when this block finishes
    const state = () => { if (lab.onState) lab.onState(); };
    const lock = on => { busy = on; root.querySelectorAll(".lrun, .lrec, .lgo").forEach(b => b.disabled = on); };   // the stopwatch stays live
    // ----- the demo: the setup runs once; readings are hidden -----
    const Dm = scene(demoEl, lab), dBtn = demoEl.querySelector(".ldgo");
    if (lab.check && lab.check.mode === "meet" && Dm.sc.idleCheck) Dm.sc.idleCheck();
    dBtn.onclick = () => {
      dBtn.disabled = true; Dm.api.note("");
      const fin = () => { dBtn.disabled = false; dBtn.textContent = "▶ Watch it again"; demoEl.querySelector(".lwarn").textContent = ""; lab.demoed = true; state(); };
      if (Dm.sc.demo) Dm.sc.demo(fin);
      else if (lab.trials && !lab.hold) Dm.sc.trial(0, 0, () => lab.trials.rows.filter(r => !r.manual).length > 1 ? Dm.sc.trial(1, 0, fin) : fin());
      else if (Dm.sc.record) Dm.sc.record(fin);
      else Dm.sc.check(lab.check.demo || 1, fin);
    };
    // ----- Collect the data: the student's readings go in the table -----
    let swOn = false, swT0 = 0, swVal = 0, pending = null;
    const swNow = () => swOn ? (performance.now() - swT0) / 1000 : swVal;
    const cells = dataEl ? [...dataEl.querySelectorAll(".lcell")] : [];
    const rows = () => lab.trials.rows.map((r, j) => [0, 1, 2].map(i => parseFloat((dataEl.querySelector(`.lcell[data-r="${j}"][data-i="${i}"]`).value || "").replace(/[−–]/g, "-"))));
    const full = () => !lab.trials || rows().every(r => r.every(v => isFinite(v) && v > 0));
    // Show solution (Riley 12-13): every lab problem opens it only after the demo and, where there is data to collect, the student's own data
    lab.ready = () => !!lab.demoed && (!dataEl || (lab.trials ? full() : !!lab.got));
    const warn = dataEl ? dataEl.querySelector(".lwarn") : null;
    lab.warn = () => {   // says what to do first; returns the message so the page can show it by the button too
      if (!lab.demoed) { const w = demoEl.querySelector(".lwarn"); w.textContent = "Watch the demo run first."; w.scrollIntoView({ block: "nearest" }); return "Watch the demo run first."; }
      if (!dataEl) return "";
      if (dataEl.classList.contains("lk")) return "Finish the steps above first. The solution uses your data.";   // still on an earlier step (honors derivations)
      const m = lab.trials ? "Collect your 3 trials and fill in the table first. The answers and the solution use your data." : "Record your data and press Linear Fit first. The solution uses your data.";
      warn.textContent = m; warn.scrollIntoView({ block: "nearest" }); return m;
    };
    let Dc = null;
    if (dataEl) {
      Dc = scene(dataEl, lab, W => sw ? lcd(W - 150, 6, "Stopwatch (s)", F(swNow(), 2)) : "");
      const changed = () => { if (lab.trials && full()) { lab.update(rows()); warn.textContent = ""; lab.got = true; state(); } };
      cells.forEach(c => c.addEventListener("input", changed));
      const nextCell = r => cells.find(c => +c.dataset.r === r && !c.value.trim());
      const runs = {};
      const swB = dataEl.querySelector(".lsw");
      const swLoop = () => { if (!swOn || !document.body.contains(dataEl)) return; Dc.api.redraw(); requestAnimationFrame(swLoop); };
      const record = (r, v) => {
        if (lab.oneRun) {   // your stopwatch, then your two partners' stopwatches on the same run
          const n = (runs[r] || 1) - 1, real = +lab.trials.rows[r].vals[n % 3];
          const pv = [v, real + (Math.random() - 0.5) * 0.08, real + (Math.random() - 0.5) * 0.08];
          [0, 1, 2].forEach(i => { const c = dataEl.querySelector(`.lcell[data-r="${r}"][data-i="${i}"]`); c.value = F(Math.max(0.05, pv[i]), 2); c.classList.add("new"); setTimeout(() => c.classList.remove("new"), 800); });
          warn.textContent = "Your partners timed the same run on their own stopwatches. Time it again to redo all 3.";
          changed(); return;
        }
        const c = nextCell(r);
        if (!c) { warn.textContent = "All 3 trials are recorded. Clear a cell to redo that trial."; return; }
        c.value = F(v, 2); c.classList.add("new"); setTimeout(() => c.classList.remove("new"), 800); changed();
      };
      const runTrial = (r, after) => {
        if (busy) return;
        const n = runs[r] = (runs[r] || 0); runs[r]++;
        lock(true); warn.textContent = ""; pending = sw ? r : null;
        Dc.sc.trial(r, n, () => { lock(false); if (after) after(); });
      };
      dataEl.querySelectorAll(".lrun").forEach(b => b.onclick = () => runTrial(+b.dataset.r));
      if (swB) swB.onclick = () => {
        if (!swOn) {
          if (lab.release) { if (busy) return; runTrial(0); }
          swOn = true; swT0 = performance.now(); swB.textContent = "Stopwatch: Stop"; swLoop();
        } else {
          swOn = false; swVal = (performance.now() - swT0) / 1000; swB.textContent = lab.release ? "Stopwatch: Start (releases the cart)" : "Stopwatch: Start"; Dc.api.redraw();
          if (pending != null) { record(pending, swVal); pending = null; }
          else warn.textContent = lab.release ? "" : `${lab.runBtn || "Release it"}, then start and stop the stopwatch as it crosses the lines.`;
        }
      };
      const rec = dataEl.querySelector(".lrec"), fitB = dataEl.querySelector(".lfit");
      if (rec && lab.kind === "sparkFA") {
        rec.onclick = () => { if (busy) return; lock(true); fitB.disabled = true; Dc.sc.record(() => { lock(false); rec.textContent = "● Record again"; fitB.disabled = false; }); };
        fitB.onclick = () => { Dc.sc.fit(); lab.got = true; state(); };
      } else if (rec) {   // one graph per trial: Record, then Linear Fit, then type the slope into the table
        rec.onclick = () => { if (busy) return; fitB.disabled = true; runTrial(0, () => { fitB.disabled = false; rec.textContent = "● Record the next run"; }); };
        fitB.onclick = () => Dc.sc.fit();
      }
    }
    // ----- the check run -----
    if (!chkEl) return;
    const Ck = chkEl.querySelector(".lscene") ? scene(chkEl, lab) : Dc;
    if (Ck !== Dc && Ck.sc.idleCheck) Ck.sc.idleCheck();
    const res = chkEl.querySelector(".lres"), go = chkEl.querySelector(".lgo"), inp = chkEl.querySelector(".lin"), cfit = chkEl.querySelector(".lcfit");
    const show = h => { res.innerHTML = km(h); lab.ran = true; state(); };
    go.onclick = () => {
      if (busy) return;
      const C = lab.check;
      let p = null;
      if (C.input) { p = parseFloat((inp.value || "").replace(/[−–]/g, "-")); if (!isFinite(p) || p <= 0 || (C.max && p > C.max)) { res.textContent = "Enter your prediction first."; return; } }
      res.textContent = ""; swOn = false; pending = null;
      if (C.record) {   // record the run, then Linear Fit: the slope is the measured acceleration
        lock(true); cfit.disabled = true;
        Ck.sc.record(() => { lock(false); cfit.disabled = false; res.textContent = "Now click Linear Fit."; cfit.onclick = () => { Ck.sc.fit(); show(`The Linear Fit slope is the cart's acceleration: $${F(lab.fit.m, 2)}\\text{ m/s}^2$. Your prediction: $${p}\\text{ m/s}^2$ (${off(p, lab.fit.m, "pct")}).`); }; });
        return;
      }
      lock(true); Ck.sc.check(p, h => { lock(false); show(h); });
    };
    if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter") go.click(); });
  }
  window.LABSIM = { demoHtml, html, checkHtml, wire };
})();
