// Virtual data collection for the lab practical practice. Riley 12-13: "Any way we can incorporate actual data collection
// simulation? Or practice in a sparkvue type setting?" and "Are the kids able to actually interact with this and make the
// 'measurement' virtually?" -> students take every measurement themselves and type it into the data table:
//   stopwatch: they start and stop it as the buggy or cart crosses the marks (their reaction time is in the data)
//   photogate: they read the display      stick: they read the landing mark off a zoomed-in meter stick
//   spark:     a graphing screen like SPARKvue (Record, live readouts, points fill in, Linear Fit)
// Their own averages go to prob.lab.update(rows), which recomputes the answers and the worked solution.
// A generator in js/practice-lab.js puts prob.lab; practicePanel draws LABSIM.html(prob.lab) and calls LABSIM.wire.
(function () {
  const B = "#1a4fb0", RED = "#c0392b", PUR = "#7a3fa0", G = 9.8;
  const F = (v, dp) => Number(v).toFixed(dp);
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 12}"${o.c ? ` fill="${o.c}"` : ""}${o.b ? ' font-weight="bold"' : ""}${o.i ? ' font-style="italic"' : ""}>${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}/>`;
  const sub = (b, s) => `${b}<tspan baseline-shift="sub" font-size="9">${s}</tspan>`;
  const km = h => window.katex ? h.replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false })) : h;
  // a digital readout like the PASCO displays
  const lcd = (x, y, label, val, w = 140) => `<g><rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="#1d2b22"/>${tx(x + w / 2, y + 13, label, { s: 10, c: "#a9e8b0" })}${tx(x + w / 2, y + 33, val, { s: 17, c: "#d9ffd9", b: 1 })}</g>`;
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
    const two = lab.lanes === 2, W = 640, H = two ? 205 : 170, x0 = 40, x1 = 600, sc = (x1 - x0) / lab.len, X = m => x0 + m * sc;
    const lanes = two ? [96, 152] : [122];
    const ty = lanes[lanes.length - 1] + 24;
    let base = lanes.map(y => ln(6, y, W - 6, y, { w: 2 })).join("") + ln(x0, ty - 3, X(lab.len), ty - 3, { w: 1, c: "#777" });
    for (let k = 0; k <= Math.round(lab.len * 10); k++) base += ln(X(k / 10), ty - (k % 5 ? 5 : 8), X(k / 10), ty - 3, { w: 1, c: "#777" }) + (k % 5 ? "" : tx(X(k / 10), ty + 10, F(k / 10, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.len) + 6, ty + 10, "m", { s: 9, c: "#555", a: "start" }) + (two ? tx(14, lanes[0] - 22, "A", { s: 11, b: 1 }) + tx(14, lanes[1] - 22, "B", { s: 11, b: 1 }) : "");
    const buggy = (m, y, lb, blue) => { const x = Math.max(-30, Math.min(W + 30, X(m))); return `<g><rect x="${x - 17}" y="${y - 16}" width="34" height="13" rx="3" fill="${blue ? "#dfe9f7" : "#f2e6cf"}" stroke="#000" stroke-width="1.3"/><circle cx="${x - 9}" cy="${y - 2}" r="3.5" fill="#333"/><circle cx="${x + 9}" cy="${y - 2}" r="3.5" fill="#333"/>${tx(x, y - 6, lb || "", { s: 10 })}</g>`; };
    const tape = (m, y, label, c = PUR) => ln(X(m), y - 28, X(m), y + 3, { c, w: 2 }) + tx(X(m), y - 32, label, { s: 10, c });
    const flag = (m, y, c, label) => `<g>${ln(X(m), y + 4, X(m), y - 40, { c, w: 2 })}<path d="M${X(m)},${y - 40} l14,5 l-14,5 z" fill="${c}"/>${tx(X(m) + 3, y - 44, label, { s: 10, c })}</g>`;
    const marks = () => lanes.map(y => tape(0, y, "start") + tape(lab.d, y, "d")).join("");
    const rest = () => two ? buggy(-0.25, lanes[0], "A") + buggy(-0.25, lanes[1], "B", true) : buggy(-0.25, lanes[0]);
    return {
      W, H, base, idle: () => api.draw(marks() + rest()),
      trial(r, n, done) {   // the buggy rolls through at its steady speed; the student runs the stopwatch
        const row = lab.trials.rows[r], tt = +row.vals[n % 3], v = lab.d / tt, pre = 0.25, y = lanes[row.lane || 0], end = Math.min(lab.d + 0.35, lab.len + 0.2);
        const other = two ? (r ? buggy(-0.25, lanes[0], "A") : buggy(-0.25, lanes[1], "B", true)) : "";
        play(api.el, (end + pre) / v, 1, t => api.draw(marks() + other + buggy(-pre + v * t, y, two ? "AB"[r] : "", two && r === 1)), done);
      },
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
        play(api.el, t, 1, tt => api.draw(tape(lab.len, lanes[1], "L") + flag(p, lanes[0], B, "your prediction") + buggy(vA * tt, lanes[0], "A") + buggy(lab.len - c.vB * tt, lanes[1], "B", true) +
          lcd(W - 150, 6, "Stopwatch (s)", F(tt, 2)) + (tt >= t - 1e-9 ? ln(X(c.actual), lanes[0] - 24, X(c.actual), lanes[1] + 6, { c: RED, w: 2.5, d: 1 }) : "")),
        () => done(`The buggies met at $${F(c.actual, 2)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
      },
      idleCheck() { if (lab.check.mode === "meet") api.draw(tape(lab.len, lanes[1], "L") + buggy(0, lanes[0], "A") + buggy(lab.len, lanes[1], "B", true)); },
    };
  };

  // ---------------- constant acceleration: a cart on a ramp ----------------
  SC.ramp = (lab, api) => {
    const W = 640, H = 235, P0 = [40, 64], P1 = [600, 210], ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), deg = ang * 180 / Math.PI;
    const Lpx = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), sc = (Lpx - 40) / lab.len;
    const at = (s, o = 0) => { const d = 20 + s * sc; return [P0[0] + Math.cos(ang) * d + Math.sin(ang) * o, P0[1] + Math.sin(ang) * d - Math.cos(ang) * o]; };
    let base = `<polygon points="${P0[0]},${P0[1]} ${P1[0]},${P1[1]} ${P0[0]},${P1[1]}" fill="#eee" stroke="#000" stroke-width="1.5"/>`;
    const [bx, by] = at(lab.len + 0.02); base += `<g transform="rotate(${deg} ${bx} ${by})"><rect x="${bx}" y="${by - 16}" width="6" height="16" fill="#555"/></g>`;
    const cart = s => { const [x, y] = at(Math.min(s, lab.len - 0.07)); return `<g transform="rotate(${deg} ${x} ${y})"><rect x="${x - 17}" y="${y - 15}" width="34" height="11" rx="2" fill="#f2e6cf" stroke="#000" stroke-width="1.3"/><circle cx="${x - 10}" cy="${y - 3}" r="3" fill="#333"/><circle cx="${x + 10}" cy="${y - 3}" r="3" fill="#333"/></g>`; };
    const gate = (s, label) => { const [x, y] = at(s); return `<g transform="rotate(${deg} ${x} ${y})"><path d="M${x - 5},${y} L${x - 5},${y - 34} L${x + 5},${y - 34} L${x + 5},${y}" fill="none" stroke="${PUR}" stroke-width="3"/></g>${tx(x + 4, y - 40, label, { s: 10, c: PUR })}`; };
    const tape = (s, label, c = PUR) => { const [x, y] = at(s, 22); const [x2, y2] = at(s, -2); return ln(x, y, x2, y2, { c, w: 2 }) + tx(x + 2, y - 5, label, { s: 10, c }); };
    const run = (s0, a, sEnd, frame, done) => { const dur = Math.sqrt(2 * (sEnd - s0) / a); play(api.el, dur, 1, t => frame(t, s0 + 0.5 * a * t * t), done); };
    const sEnd = s => Math.min(s + 0.2, lab.len - 0.07);
    const marks = () => lab.mode === "time" ? tape(lab.gate, lab.gateLabel) : gate(lab.gate, "photogate");
    let reading = null;   // what the photogate shows (it holds its last reading)
    const pg = () => lcd(W - 150, 6, "Photogate (m/s)", reading == null ? DASH : F(reading, 2));
    return {
      W, H, base, idle: () => api.draw(lab.gate ? marks() + cart(0) + (lab.mode === "speed" ? pg() : "") : cart(0)),
      trial(r, n, done) {
        const v = +lab.trials.rows[0].vals[n % 3];
        if (lab.mode === "time") {   // released from rest when the stopwatch starts; the student stops it at the mark
          const a = 2 * lab.gate / (v * v);
          run(0, a, sEnd(lab.gate), (t, s) => api.draw(marks() + cart(s)), done);
        } else {   // the photogate reads the speed after it rolls d from rest
          const a = v * v / (2 * lab.gate); reading = null;
          run(0, a, sEnd(lab.gate), (t, s) => { if (s >= lab.gate) reading = v; api.draw(marks() + cart(s) + pg()); }, done);
        }
      },
      check(p, done) {
        const c = lab.check;
        if (c.mode === "time") {
          const a = 2 * c.d2 / (c.actual * c.actual);
          run(0, a, sEnd(c.d2), (t, s) => api.draw(tape(c.d2, sub("d", "2") + " mark", RED) + cart(s) + lcd(W - 150, 6, "Stopwatch (s)", F(Math.min(t, c.actual), 2))),
            () => done(`The cart reached the $d_2$ mark at $${F(c.actual, 2)}\\text{ s}$. Your prediction: $${p}\\text{ s}$ (${off(p, c.actual, "pct")}).`));
        } else if (c.mode === "speed") {
          const s0 = lab.gate - c.d2, a = c.actual * c.actual / (2 * c.d2); reading = null;
          run(s0, a, sEnd(lab.gate), (t, s) => { if (s >= lab.gate) reading = c.actual; api.draw(tape(s0, "release", RED) + gate(lab.gate, "photogate") + cart(s) + pg()); },
            () => done(`The photogate read $${F(c.actual, 2)}\\text{ m/s}$. Your prediction: $${p}\\text{ m/s}$ (${off(p, c.actual, "pct")}).`));
        } else {   // two gates: v1 at gate 1, the Smart Cart reads a, gate 2 reads the check value
          const s1 = c.s1, s2 = c.s1 + c.d, s0 = s1 - c.v1 * c.v1 / (2 * c.a), a2 = (c.actual * c.actual - c.v1 * c.v1) / (2 * c.d);
          const t1 = c.v1 / c.a, tg = 2 * c.d / (c.v1 + c.actual), se = sEnd(s2), t3 = t1 + (-c.v1 + Math.sqrt(c.v1 * c.v1 + 2 * a2 * (se - s1))) / a2;
          play(api.el, t3, 1, t => { const s = t < t1 ? s0 + 0.5 * c.a * t * t : s1 + c.v1 * (t - t1) + 0.5 * a2 * (t - t1) * (t - t1);
            api.draw(gate(s1, "gate 1") + gate(s2, "gate 2") + cart(s) + lcd(W - 450, 6, "Gate 1 (m/s)", s >= s1 ? F(c.v1, 2) : DASH, 130) + lcd(W - 310, 6, "Smart Cart a (m/s²)", F(c.a, 2), 150) +
              lcd(W - 150, 6, "Gate 2 (m/s)", s >= s2 ? F(c.actual, 2) : DASH)); },
          () => done(`Gate 2 read $${F(c.actual, 2)}\\text{ m/s}$, and the cart took $${F(tg, 2)}\\text{ s}$ between the gates. Your prediction: $${p}\\text{ m/s}$ (${off(p, c.actual, "pct")}).`));
        }
      },
      idleCheck() { const c = lab.check; if (c.mode === "twoGates") api.draw(gate(c.s1, "gate 1") + gate(c.s1 + c.d, "gate 2") + cart(c.s1 - c.v1 * c.v1 / (2 * c.a))); },
    };
  };

  // ---------------- projectiles: a ball off a table ----------------
  SC.table = (lab, api) => {
    const W = 640, H = 255, fy = 230, ex = 150, sc = Math.min(165 / lab.hmax, 450 / lab.xmax), X = m => ex + m * sc, Y = m => fy - m * sc;
    const SLOW = 4;
    const tableAt = h => `<rect x="20" y="${Y(h)}" width="${ex - 20}" height="7" fill="#ddd" stroke="#000"/>${ln(32, Y(h) + 7, 32, fy, { w: 3 })}${ln(ex - 12, Y(h) + 7, ex - 12, fy, { w: 3 })}` +
      (lab.launcher ? `<rect x="${ex - 34}" y="${Y(h) - 14}" width="30" height="14" fill="#7d8b99" stroke="#000"/><path d="M${ex + 4},${Y(h) + 2} L${ex + 4},${Y(h) - 26} L${ex + 14},${Y(h) - 26} L${ex + 14},${Y(h) + 2}" fill="none" stroke="${PUR}" stroke-width="2.5"/>` : "") +
      `<g stroke="#555" stroke-width="1.1"><line x1="${ex + 26}" y1="${Y(h)}" x2="${ex + 26}" y2="${fy}"/><line x1="${ex + 21}" y1="${Y(h)}" x2="${ex + 31}" y2="${Y(h)}"/><line x1="${ex + 21}" y1="${fy}" x2="${ex + 31}" y2="${fy}"/></g>` + tx(ex + 34, (Y(h) + fy) / 2, `h = ${F(h, 3)} m`, { s: 10, a: "start", c: "#555" });
    let base = ln(0, fy, W, fy, { w: 2 }) + `<rect x="${ex}" y="${fy}" width="${X(lab.xmax) - ex}" height="9" fill="#f6e7a8" stroke="#a08a3a" stroke-width="0.8"/>`;
    for (let k = 0; k <= Math.round(lab.xmax * 20); k++) base += ln(X(k / 20), fy, X(k / 20), fy + (k % 2 ? 4 : 7), { w: 1, c: "#6b5a1e" }) + (k % 4 ? "" : tx(X(k / 20), fy + 19, F(k / 20, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.xmax) + 8, fy + 19, "m", { s: 9, c: "#555" });
    const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${RED}" stroke="#000"/>`;
    const cupAt = (m, hc) => `<path d="M${X(m - 0.045)},${Y(hc)} L${X(m - 0.035)},${fy} L${X(m + 0.035)},${fy} L${X(m + 0.045)},${Y(hc)}" fill="#fff" stroke="#000" stroke-width="1.5"/>`;
    const dots = [];
    const dotSvg = () => dots.map(m => `<circle cx="${X(m)}" cy="${fy + 3}" r="2.6" fill="#222"/>`).join("");
    // zoomed view of the meter stick around a landing mark, read to the millimeter
    const zoom = m => {
      const zx = W - 270, zy = 8, zw = 260, zh = 74, c = Math.round(m * 100) / 100, lo = c - 0.03, px = zw / 0.06, Z = v => zx + (v - lo) * px;
      let s = `<rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" fill="#fff" stroke="#333"/>${tx(zx + 6, zy + 13, "Zoom: meter stick at the mark", { s: 10, a: "start", c: "#555" })}` +
        `<rect x="${zx}" y="${zy + 30}" width="${zw}" height="30" fill="#f6e7a8"/>`;
      for (let k = 0; k <= 60; k++) { const v = lo + k / 1000, big = k % 10 === 0; s += ln(Z(v), zy + 30, Z(v), zy + 30 + (big ? 16 : k % 5 === 0 ? 11 : 6), { w: big ? 1.4 : 0.8, c: "#3a3010" }) + (big ? tx(Z(v), zy + 58, F(v, 2), { s: 10 }) : ""); }
      return s + `<circle cx="${Z(m)}" cy="${zy + 24}" r="4" fill="#222"/>` + ln(Z(m), zy + 24, Z(m), zy + 30, { w: 1, c: "#222" });
    };
    let pgRead = null;
    const pg = () => lab.launcher ? lcd(W - 150, 6, "Photogate (m/s)", pgRead == null ? DASH : F(pgRead, 2)) : "";
    // flight: leaves the edge at speed vx from height h; stops at the floor, or falls into a cup
    const fly = (h, vx, extra, stopAt, done) => {
      const roll = lab.launcher ? 0.25 : 0.6, tr = Math.sqrt(2 * (h - (stopAt.y || 0)) / G), into = stopAt.cup != null && Math.abs(vx * tr - stopAt.cup) <= 0.04;
      const tEnd = Math.sqrt(2 * h / G), dur = roll + tEnd * SLOW;
      play(api.el, dur, 1, t => {
        let x, y;
        if (t < roll) { x = lab.launcher ? ex - 6 : 40 + (ex - 40) * t / roll; y = Y(h) - 5; }
        else { const tt = (t - roll) / SLOW; const xm = into && tt > tr ? stopAt.cup : vx * tt; x = X(xm); y = Math.min(Y(h - 0.5 * G * tt * tt) - 5, fy - 5); if (lab.launcher && xm > 0.02) pgRead = pgRead == null ? vx : pgRead; }
        api.draw(extra(t >= dur - 1e-9) + ball(x, y) + pg());
      }, () => done(into));
    };
    return {
      W, H, base, idle: () => api.draw(tableAt(lab.h) + ball(lab.launcher ? ex - 6 : 40, Y(lab.h) - 5) + pg()),
      trial(r, n, done) {
        const v = +lab.trials.rows[0].vals[n % 3], tf = Math.sqrt(2 * lab.h / G), vx = lab.meas === "stick" ? v / tf : v;
        api.note("Slow motion"); pgRead = null;
        fly(lab.h, vx, end => tableAt(lab.h) + dotSvg() + (end && lab.meas === "stick" ? zoom(v) : ""), {}, () => {
          dots.push(vx * tf);
          if (lab.meas === "stick") api.draw(tableAt(lab.h) + dotSvg() + zoom(v)); else api.draw(tableAt(lab.h) + dotSvg() + pg());
          done();
        });
      },
      check(p, done) {
        const c = lab.check; api.note("Slow motion"); pgRead = null;
        if (c.mode === "lower") {
          const tf = Math.sqrt(2 * c.h2 / G), vx = c.actual / tf;
          fly(c.h2, vx, end => tableAt(c.h2) + ln(X(p), fy - 14, X(p), fy + 2, { c: B, w: 3 }) + tx(X(p), fy - 18, "your mark", { s: 10, c: B }) + (end ? `<circle cx="${X(c.actual)}" cy="${fy + 3}" r="3" fill="#222"/>` : ""), {},
            () => done(`It landed at $${F(c.actual, 3)}\\text{ m}$. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        } else if (c.mode === "cup") {
          const tr = Math.sqrt(2 * (lab.h - c.hc) / G), vx = c.actual / tr;
          fly(lab.h, vx, () => tableAt(lab.h) + cupAt(p, c.hc), { y: c.hc, cup: p },
            into => done(`The ball reached the cup's rim height $${F(c.actual, 3)}\\text{ m}$ from the table${into ? ": it landed in the cup" : ": it missed the cup"}. Your prediction: $${p}\\text{ m}$ (${off(p, c.actual, "cm")}).`));
        } else {   // the launch speed the student picked, to hit a cup at dx2
          const tr = Math.sqrt(2 * (lab.h - c.hc) / G), land = p * tr;
          fly(lab.h, p, () => tableAt(lab.h) + cupAt(c.dx2, c.hc), { y: c.hc, cup: c.dx2 },
            into => done(`At $${p}\\text{ m/s}$ the ball reached the rim height $${F(land, 3)}\\text{ m}$ from the table${into ? ": it landed in the cup" : ": it missed the cup"}. The cup is at $${F(c.dx2, 2)}\\text{ m}$.`));
        }
      },
      idleCheck() { const c = lab.check; if (c.mode === "speedToCup") api.draw(tableAt(lab.h) + cupAt(c.dx2, c.hc) + ball(ex - 6, Y(lab.h) - 5) + pg()); },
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
    const cart = x => `<g><rect x="${x - 40}" y="146" width="80" height="22" rx="3" fill="#3a6fb5" stroke="#000"/>${tx(x, 161, "Smart Cart", { s: 9, c: "#fff" })}<rect x="${x - 22}" y="124" width="44" height="22" fill="#f2e6cf" stroke="#000"/>${tx(x, 139, "X", { s: 12, i: 1 })}<circle cx="${x - 25}" cy="171" r="5" fill="#333"/><circle cx="${x + 25}" cy="171" r="5" fill="#333"/>${ln(x + 40, 156, x + 52, 156, { w: 2 })}<circle cx="${x + 56}" cy="156" r="4" fill="none" stroke="#000" stroke-width="2"/>${tx(x + 56, 196, "force sensor hook", { s: 9, c: "#555" })}</g>`;
    let shown = 0, fit = false, bal = null;
    const draw = (x, a, f) => api.draw(cart(x) + lab.pts.slice(0, shown).map(([pa, pf]) => `<circle cx="${g.Xg(pa)}" cy="${g.Yg(pf)}" r="2.6" fill="${B}"/>`).join("") +
      (fit ? ln(g.Xg(-2.5), g.Yg(lab.fit.m * -2.5 + lab.fit.b), g.Xg(2.5), g.Yg(lab.fit.m * 2.5 + lab.fit.b), { c: RED, w: 2 }) + fitBox(346, 26, F(lab.fit.m, 3), F(lab.fit.b, 3), "N/(m/s²)", "N") : "") +
      lcd(14, 28, "Force (N)", f == null ? DASH : F(f, 2), 130) + lcd(152, 28, "Accel. (m/s²)", a == null ? DASH : F(a, 2), 130) +
      (bal != null ? `<g><rect x="30" y="206" width="110" height="24" rx="3" fill="#ddd" stroke="#000"/>${tx(85, 222, `balance: ${F(bal, 3)} kg`, { s: 11, b: 1 })}</g>` : ""));
    return {
      W, H, base, idle: () => draw(150),
      record(done) {   // push and pull the cart back and forth for 4 s
        fit = false; shown = 0; const dur = 4, N = lab.pts.length;
        play(api.el, dur, 1, t => { shown = Math.min(N, Math.floor(t / dur * N) + 1); const pt = lab.pts[shown - 1]; draw(150 + 60 * Math.sin(Math.PI * t * 1.5), pt[0], pt[1]); }, () => { shown = N; draw(150); done(); });
      },
      fit() { fit = true; draw(150); },
      check(p, done) { bal = lab.check.actual; draw(150); done(`The balance reads $${F(lab.check.actual, 3)}\\text{ kg}$ for X.`); },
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
        lab.pts.slice(0, shown).map(([t, vv]) => `<circle cx="${g.Xg(t)}" cy="${g.Yg(vv)}" r="2.6" fill="${B}"/>`).join("") +
        (fit ? ln(g.Xg(0), g.Yg(lab.fit.b), g.Xg(Tend), g.Yg(lab.fit.m * Tend + lab.fit.b), { c: RED, w: 2 }) + fitBox(346, 26, F(lab.fit.m, 2), F(lab.fit.b, 3), "m/s²", "m/s") : "") +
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

  // ---------------- block + wiring ----------------
  function html(lab) {
    const T = lab.trials, C = lab.check, sw = lab.meas === "stopwatch";
    const table = T ? `<table class="ldata"><tr><th>Trial</th><th>1</th><th>2</th><th>3</th></tr>${T.rows.map((r, j) => `<tr><th>${r.label}</th>${[0, 1, 2].map(i => `<td><input type="text" inputmode="decimal" autocomplete="off" class="lcell" data-r="${j}" data-i="${i}" aria-label="${r.label.replace(/<[^>]+>/g, "")}, trial ${i + 1}"></td>`).join("")}</tr>`).join("")}</table>` : "";
    let ctl = "";
    if (lab.kind === "sparkFA") ctl = `<button type="button" class="pb1 lrec">● Record</button> <button type="button" class="pb2 lfit" disabled>Linear Fit</button>`;
    else if (T && sw && lab.kind === "ramp") ctl = `<button type="button" class="pb1 lsw">Stopwatch: Start (releases the cart)</button>`;
    else if (T) ctl = T.rows.map((r, j) => `<button type="button" class="pb1 lrun" data-r="${j}">${r.btn || (sw ? "Release the buggy" : "Run a trial")}</button>`).join(" ") + (sw ? ` <button type="button" class="pb2 lsw">Stopwatch: Start</button>` : "");
    const how = T ? (lab.how || "") : "";
    return `<div class="lsim${/^spark/.test(lab.kind) ? " spark" : ""}"><p class="lhead">${T || lab.kind === "sparkFA" ? "Collect the data" : "The experiment"}<span class="lnote"></span></p>
      <div class="lscene"></div><p class="lout" aria-live="polite"></p>${ctl ? `<p class="lctl">${ctl}</p>` : ""}${how ? `<p class="lhow">${km(how)}</p>` : ""}${table}<p class="lwarn" aria-live="polite"></p></div>`;
  }
  // the check run sits after the calculations (measure, calculate, predict, then check), Riley 12-13
  function checkHtml(lab) {
    const C = lab.check;
    if (!C) return "";
    return `<div class="lchk"><p class="lhead">Check run</p><p>${km(C.ask)}${C.input ? ` <input type="text" inputmode="decimal" autocomplete="off" class="lin" aria-label="Your prediction"> ${km(C.unit)}` : ""}</p>
      <p class="lctl"><button type="button" class="pb1 lgo">${C.btn || "Run the check"}</button>${lab.kind === "sparkVT" ? ` <button type="button" class="pb2 lfit" disabled>Linear Fit</button>` : ""}</p>
      <p class="lres" aria-live="polite"></p></div>`;
  }
  function wire(root, lab) {
    const el = root && root.querySelector(".lsim");
    if (!el) return;
    const sceneEl = el.querySelector(".lscene"), sw = lab.meas === "stopwatch";
    let last = "", inCheck = false, swOn = false, swT0 = 0, swVal = 0, pending = null, busy = false;
    const swNow = () => swOn ? (performance.now() - swT0) / 1000 : swVal;
    let W = 640;
    const api = {
      el,
      draw: s => { last = s; const g = sceneEl.querySelector(".ldyn"); if (g) g.innerHTML = s + (sw && !inCheck ? lcd(W - 150, 6, "Stopwatch (s)", F(swNow(), 2)) : ""); },
      note: s => { el.querySelector(".lnote").textContent = s ? ` · ${s}` : ""; },
    };
    const sc = SC[lab.kind](lab, api);
    W = sc.W;
    sceneEl.innerHTML = `<svg viewBox="0 0 ${sc.W} ${sc.H}" width="${sc.W}" height="${sc.H}" role="img" aria-label="Experiment" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">${sc.base}<g class="ldyn"></g></g></svg>`;
    sc.idle();
    if (!lab.trials && sc.idleCheck) sc.idleCheck();
    const warn = el.querySelector(".lwarn");
    // ----- the data table: the student's readings -----
    const cells = [...el.querySelectorAll(".lcell")];
    const rows = () => lab.trials.rows.map((r, j) => [0, 1, 2].map(i => parseFloat((el.querySelector(`.lcell[data-r="${j}"][data-i="${i}"]`).value || "").replace(/[−–]/g, "-"))));
    const full = () => lab.trials && rows().every(r => r.every(v => isFinite(v) && v > 0));
    lab.ready = () => !lab.trials || full();
    const changed = () => { if (full()) { lab.update(rows()); warn.textContent = ""; } };
    cells.forEach(c => c.addEventListener("input", changed));
    const nextCell = r => cells.find(c => +c.dataset.r === r && !c.value.trim());
    const runs = {};
    // ----- buttons -----
    const lock = on => { busy = on; root.querySelectorAll(".lrun, .lgo, .lrec").forEach(b => b.disabled = on); };
    const swB = el.querySelector(".lsw");
    const swLoop = () => { if (!swOn || !document.body.contains(el)) return; api.draw(last); requestAnimationFrame(swLoop); };
    const record = (r, v) => {
      const c = nextCell(r);
      if (!c) { warn.textContent = "All 3 trials are recorded. Clear a cell to redo that trial."; return; }
      c.value = F(v, 2); c.classList.add("new"); setTimeout(() => c.classList.remove("new"), 800); changed();
    };
    const runTrial = r => {
      if (busy) return;
      const n = runs[r] = (runs[r] || 0); runs[r]++;
      lock(true); warn.textContent = ""; pending = sw ? r : null; inCheck = false;
      sc.trial(r, n, () => { lock(false); if (lab.kind === "table" || !sw) api.note(""); });
    };
    el.querySelectorAll(".lrun").forEach(b => b.onclick = () => runTrial(+b.dataset.r));
    if (swB) swB.onclick = () => {
      if (!swOn) {
        if (lab.kind === "ramp") { if (busy) return; runTrial(0); }
        swOn = true; swT0 = performance.now(); swB.textContent = "Stopwatch: Stop"; swLoop();
      } else {
        swOn = false; swVal = (performance.now() - swT0) / 1000; swB.textContent = lab.kind === "ramp" ? "Stopwatch: Start (releases the cart)" : "Stopwatch: Start"; api.draw(last);
        if (pending != null) { record(pending, swVal); pending = null; }
        else warn.textContent = sw && lab.kind !== "ramp" ? "Release the buggy, then start and stop the stopwatch as it crosses the lines." : "";
      }
    };
    const rec = el.querySelector(".lrec"), fitB = root.querySelector(".lfit");
    if (rec) rec.onclick = () => { if (busy) return; lock(true); fitB.disabled = true; sc.record(() => { lock(false); rec.textContent = "● Record again"; fitB.disabled = false; }); };
    if (fitB && lab.kind === "sparkFA") fitB.onclick = () => sc.fit();
    // ----- the check run -----
    const res = root.querySelector(".lres"), go = root.querySelector(".lgo"), inp = root.querySelector(".lin"), out = el.querySelector(".lout");
    const show = h => { res.innerHTML = out.innerHTML = km(h); };
    if (go) go.onclick = () => {
      if (busy) return;
      const C = lab.check;
      let p = null;
      if (C.input) { p = parseFloat((inp.value || "").replace(/[−–]/g, "-")); if (!isFinite(p) || p <= 0 || (C.max && p > C.max)) { res.textContent = "Enter your prediction first."; return; } }
      res.textContent = out.textContent = ""; inCheck = true; swOn = false; pending = null;
      sceneEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (lab.kind === "sparkVT") {
        lock(true); fitB.disabled = true;
        sc.record(() => { lock(false); fitB.disabled = false; res.textContent = out.textContent = "Now click Linear Fit."; fitB.onclick = () => { sc.fit(); show(`The Linear Fit slope is the cart's acceleration: $${F(lab.fit.m, 2)}\\text{ m/s}^2$. Your prediction: $${p}\\text{ m/s}^2$ (${off(p, lab.fit.m, "pct")}).`); }; });
        return;
      }
      lock(true); sc.check(p, h => { lock(false); show(h); });
    };
    if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter") go.click(); });
    // nothing is marked until the data are in (Riley: they make the measurements)
    lab.warn = () => { warn.textContent = "Collect your 3 trials and fill in the table first. The answers and the solution use your data."; warn.scrollIntoView({ block: "nearest" }); };
  }
  window.LABSIM = { html, checkHtml, wire };
})();
