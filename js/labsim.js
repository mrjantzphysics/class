// Virtual data collection for the lab practical practice (js/practice-lab.js). Riley 12-13: "Any way we can incorporate
// actual data collection simulation?" and "Are the kids able to actually interact with this and make the 'measurement'
// virtually?" -> students take every measurement themselves and type it into the data table:
//   stopwatch:   they start and stop it as the marble or buggy crosses the tape marks (their reaction time is in the data)
//   meter stick: they read a zoomed-in meter stick (the start line's height, the spring, the ruler at their fingers,
//                the dot on the carbon paper), to the millimeter
//   ruler drop:  the meter stick drops without warning and they press Catch!; their real reaction time sets the distance
//   SPARKvue:    the velocity graph fills in as the Smart Cart rolls; a coordinates box marks the highest point
// Their own readings go to prob.lab.update(rows), which recomputes the answers and the worked solution.
// Riley 12-14 (whiteboard plan): three blocks, each with its own drawing: Watch it (the setup runs once), Collect the
// data, and Verify (one run, then the percent difference). practicePanel draws them and calls LABSIM.wire.
(function () {
  const BL = "#1a4fb0", RED = "#c0392b", PUR = "#7a3fa0", G = 9.8;
  const F = (v, dp) => Number(v).toFixed(dp);
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 12}"${o.c ? ` fill="${o.c}"` : ""}${o.b ? ' font-weight="bold"' : ""}${o.i ? ' font-style="italic"' : ""}>${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}/>`;
  const sub = (b, s) => `${b}<tspan baseline-shift="sub" font-size="9">${s}</tspan>`;
  // Riley 12-13: label each variable on the drawing. A dimension line with arrowheads and an italic symbol.
  const head = (x, y, ang, c) => { const cs = Math.cos(ang), sn = Math.sin(ang), bx = x - 7 * cs, by = y - 7 * sn;
    return `<path d="M${x},${y} L${bx - 3.5 * sn},${by + 3.5 * cs} L${bx + 3.5 * sn},${by - 3.5 * cs} Z" fill="${c}"/>`; };
  const dimA = (x1, y1, x2, y2, lab, lx, ly, c = BL) => { const ang = Math.atan2(y2 - y1, x2 - x1);
    return ln(x1, y1, x2, y2, { c, w: 1.3 }) + head(x2, y2, ang, c) + head(x1, y1, ang + Math.PI, c) + tx(lx, ly, lab, { s: 14, c, i: 1 }); };
  const dimH = (x1, x2, y, lab, c = BL) => dimA(x1, y, x2, y, lab, (x1 + x2) / 2, y - 6, c) + ln(x1, y - 6, x1, y + 6, { c, w: 1 }) + ln(x2, y - 6, x2, y + 6, { c, w: 1 });
  const dimV = (x, y1, y2, lab, c = BL) => dimA(x, y1, x, y2, lab, x - 7, (y1 + y2) / 2 + 5, c).replace('text-anchor="middle" font-size="14"', 'text-anchor="end" font-size="14"') +
    ln(x - 6, y1, x + 6, y1, { c, w: 1 }) + ln(x - 6, y2, x + 6, y2, { c, w: 1 });
  const km = h => window.katex ? h.replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false })) : h;
  // a digital readout like the PASCO displays
  const lcd = (x, y, label, val, w = 140) => `<g><rect x="${x}" y="${y}" width="${w}" height="40" rx="5" fill="#1d2b22"/>${tx(x + w / 2, y + 13, label, { s: 10, c: "#a9e8b0" })}<g class="lval">${tx(x + w / 2, y + 33, val, { s: 17, c: "#d9ffd9", b: 1 })}</g></g>`;
  const DASH = "– – –";
  const tv = (row, n) => +row.vals[n % row.vals.length];   // the true value of a row's trial n
  // play: dur in experiment seconds, at real speed times `speed`
  function play(el, dur, speed, frame, done) {
    const t0 = performance.now();
    const step = now => {
      if (!document.body.contains(el)) return;
      const t = Math.max(0, Math.min((now - t0) / 1000 * speed, dur));
      frame(t);
      if (t < dur) requestAnimationFrame(step); else if (done) done();
    };
    frame(0);
    requestAnimationFrame(step);
  }
  // a zoomed-in meter stick, read to the millimeter. zoomH: lying along the floor (values grow to the right), with a dot
  // at the reading. zoomV: standing up, values grow upward (up = 1) or downward (up = -1: hanging, 0 at the top), with a
  // line across it at the reading.
  const zoomH = (m, x, y, w, title) => {
    const c = Math.round(m * 100) / 100, lo = c - 0.03, pxm = w / 0.06, Z = v => x + (v - lo) * pxm;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="74" fill="#fff" stroke="#333"/>${tx(x + 6, y + 13, title, { s: 10, a: "start", c: "#555" })}<rect x="${x}" y="${y + 30}" width="${w}" height="30" fill="#f6e7a8"/>`;
    for (let k = 0; k <= 60; k++) { const v = lo + k / 1000, big = k % 10 === 0; s += ln(Z(v), y + 30, Z(v), y + 30 + (big ? 16 : k % 5 === 0 ? 11 : 6), { w: big ? 1.4 : 0.8, c: "#3a3010" }) + (big ? tx(Z(v), y + 58, F(v, 2), { s: 10 }) : ""); }
    return `<g class="lval">${s}<circle cx="${Z(m)}" cy="${y + 24}" r="4" fill="#222"/>${ln(Z(m), y + 24, Z(m), y + 30, { w: 1, c: "#222" })}</g>`;
  };
  const zoomV = (m, x, y, hgt, title, mark, up = 1) => {
    const c = Math.round(m * 100) / 100, lo = c - 0.03, top = y + 22, span = hgt - 30, pxm = span / 0.06, sx = x + 52;
    const Z = v => up > 0 ? top + span - (v - lo) * pxm : top + (v - lo) * pxm;
    let s = `<rect x="${x}" y="${y}" width="232" height="${hgt}" fill="#fff" stroke="#333"/>${tx(x + 6, y + 14, title, { s: 10, a: "start", c: "#555" })}<rect x="${sx}" y="${top}" width="36" height="${span}" fill="#f6e7a8"/>`;
    for (let k = 0; k <= 60; k++) { const v = lo + k / 1000, big = k % 10 === 0; s += ln(sx, Z(v), sx + (big ? 20 : k % 5 === 0 ? 13 : 7), Z(v), { w: big ? 1.4 : 0.8, c: "#3a3010" }) + (big ? tx(sx - 6, Z(v) + 4, F(v, 2), { s: 10, a: "end" }) : ""); }
    return `<g class="lval">${s}${ln(sx - 3, Z(m), sx + 66, Z(m), { c: RED, w: 2 })}${tx(sx + 70, Z(m) + 4, mark, { s: 10, c: RED, a: "start" })}</g>`;
  };
  const SC = {};

  // ---------------- Quick measurements: a buggy at a steady speed between two tape marks ----------------
  SC.track = (lab, api) => {
    const W = 640, H = 150, x0 = 40, x1 = 600, sc = (x1 - x0) / lab.len, X = m => x0 + m * sc, y = 100, ty = y + 24;
    let base = ln(6, y, W - 6, y, { w: 2 }) + ln(x0, ty - 3, X(lab.len), ty - 3, { w: 1, c: "#777" });
    for (let k = 0; k <= Math.round(lab.len * 10); k++) base += ln(X(k / 10), ty - (k % 5 ? 5 : 8), X(k / 10), ty - 3, { w: 1, c: "#777" }) + (k % 5 ? "" : tx(X(k / 10), ty + 10, F(k / 10, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.len) + 6, ty + 10, "m", { s: 9, c: "#555", a: "start" }) + [0, lab.d].map(m => ln(X(m), y - 28, X(m), y + 3, { c: PUR, w: 2 })).join("") + dimH(X(0), X(lab.d), y - 42, "d");
    const buggy = m => { const x = Math.max(-30, Math.min(W + 30, X(m))); return `<g><rect x="${x - 17}" y="${y - 16}" width="34" height="13" rx="3" fill="#f2e6cf" stroke="#000" stroke-width="1.3"/><circle cx="${x - 9}" cy="${y - 2}" r="3.5" fill="#333"/><circle cx="${x + 9}" cy="${y - 2}" r="3.5" fill="#333"/></g>`; };
    return {
      W, H, base, idle: () => api.draw(buggy(-0.25)),
      trial(r, n, done) {   // the buggy drives through at its steady speed; the student runs the stopwatch
        const v = lab.d / tv(lab.trials.rows[r], n), pre = 0.25, end = Math.min(lab.d + 0.35, lab.len + 0.2);
        play(api.el, (end + pre) / v, 1, t => api.draw(buggy(-pre + v * t)), done);
      },
    };
  };

  // ---------------- Station 1: a marble off a table ----------------
  // lab.roll = d: two tape marks d apart on the tabletop; the student times the marble between them (it rolls at a steady speed).
  // Verify (Riley's station sheet): tape the paper at your x_f with carbon paper on top, release once, read the dot.
  SC.table = (lab, api) => {
    // Riley 12-14: a bigger ramp at the left end of the table; the marble starts at its top and rolls down it, then has room
    // on the tabletop before the first tape mark, so there's time to press Release and then start the stopwatch
    const RW = 0.45, RH = 0.20, A0 = RW + 0.90, W = 640, H = 255, fy = 230, Lt = A0 + lab.roll + 0.20;
    const sc = Math.min(165 / lab.hmax, (W - 50) / (Lt + lab.xmax));
    const ex = 20 + Lt * sc, X = m => ex + m * sc, Y = m => fy - m * sc, TX = m => 20 + m * sc;
    const T0 = lab.trials.rows[0].vals, v0 = lab.roll / (T0.reduce((a, b) => a + b, 0) / T0.length);   // the marble's true tabletop speed
    const SLOW = 4, h = lab.h, rr = 5, Ls = Math.hypot(RW, RH), sx0 = Math.max(0.02, Ls - 0.7 * v0 * v0 / G * Ls / RH);   // sx0: the start spot, measured down the slope from the top
    const keep = lab.keep || (lab.check && lab.check.actual ? lab.check.actual / (v0 * Math.sqrt(2 * lab.h / G)) : 1);   // the speed kept after friction on the last stretch of tabletop
    const onRamp = sl => { const f = sl / Ls, cs = RW / Ls, sn = RH / Ls;   // the marble's center a distance sl down the slope
      return [TX(f * RW) + rr * sn, Y(h) - (1 - f) * RH * sc - rr * cs]; };
    // Riley 12-13: the marble starts from the same spot on the small ramp, so every trial leaves at the same speed
    const table = `<rect x="20" y="${Y(h)}" width="${ex - 20}" height="7" fill="#ddd" stroke="#000"/><path d="M${TX(0)},${Y(h)} L${TX(RW)},${Y(h)} L${TX(0)},${Y(h) - RH * sc} Z" fill="#e9dcc0" stroke="#000" stroke-width="1"/>` +
      ln(32, Y(h) + 7, 32, fy, { w: 3 }) + ln(ex - 12, Y(h) + 7, ex - 12, fy, { w: 3 }) +
      [A0, A0 + lab.roll].map(m => ln(TX(m), Y(h) - 12, TX(m), Y(h), { c: PUR, w: 2 })).join("") + dimV(ex - 40, Y(h) + 7, fy, "h") + dimH(TX(A0), TX(A0 + lab.roll), Y(h) - 30, "d");
    let base = ln(0, fy, W, fy, { w: 2 }) + `<rect x="${ex}" y="${fy}" width="${X(lab.xmax) - ex}" height="9" fill="#f6e7a8" stroke="#a08a3a" stroke-width="0.8"/>` + table;
    for (let k = 0; k <= Math.round(lab.xmax * 20); k++) base += ln(X(k / 20), fy, X(k / 20), fy + (k % 2 ? 4 : 7), { w: 1, c: "#6b5a1e" }) + (k % 4 ? "" : tx(X(k / 20), fy + 19, F(k / 20, 1), { s: 9, c: "#555" }));
    base += tx(X(lab.xmax) + 8, fy + 19, "m", { s: 9, c: "#555" });
    if (api.role !== "check") base += dimH(X(0), X(lab.labels.xf), fy - 16, sub("x", "f"));
    // Riley 12-14 (more practice): the landing spot read every trial off a long strip of carbon paper along the floor
    const strip = lab.land ? `<rect x="${X(lab.labels.xf - 0.25)}" y="${fy - 4}" width="${0.5 * sc}" height="4" fill="#fff" stroke="#000" stroke-width="0.8"/>` : "";
    const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${RED}" stroke="#000"/>`;
    const start = () => ball(...onRamp(sx0));
    // the marble rolls down the small ramp and along the tabletop (real time, so the stopwatch works), then flies off the edge in slow motion
    const fly = (vx, extra, done) => {
      const ve = vx * keep, x2 = A0 + lab.roll, tDec = 2 * (Lt - x2) / (vx + ve), ad = (vx - ve) / tDec;
      const rampT = 2 * (Ls - sx0) / vx, t2 = rampT + (x2 - RW) / vx, rollT = t2 + tDec, tEnd = Math.sqrt(2 * h / G), dur = rollT + tEnd * SLOW;
      let slow = false;
      play(api.el, dur, 1, t => {
        let x, y;
        if (t < rampT) [x, y] = onRamp(sx0 + 0.5 * (vx / rampT) * t * t);   // speeding up down the slope, from rest to v_x
        else if (t < t2) { x = TX(RW + vx * (t - rampT)); y = Y(h) - rr; }
        else if (t < rollT) { const u = t - t2; x = TX(x2 + vx * u - 0.5 * ad * u * u); y = Y(h) - rr; }
        else { if (!slow) { slow = true; api.note("Slow motion in the air"); } const tt = (t - rollT) / SLOW; x = X(ve * tt); y = Math.min(Y(h - 0.5 * G * tt * tt) - 5, fy - 5); }
        api.draw(extra(t >= dur - 1e-9) + ball(x, y));
      }, done);
    };
    const tf = Math.sqrt(2 * h / G);
    return {
      W, H, base, idle: () => api.draw(start()),
      trial(r, n, done) {
        api.note("");
        if (!lab.land) { fly(lab.roll / tv(lab.trials.rows[0], n), () => "", () => { api.draw(""); done(); }); return; }
        const xl = tv(lab.trials.rows[1], n), dot = `<circle cx="${X(xl)}" cy="${fy - 4}" r="2.6" fill="#222"/>`;
        fly(lab.roll / tv(lab.trials.rows[0], n), end => strip + (end ? dot : ""), () => {
          api.draw(strip + dot + zoomH(xl, 70, fy - 112, 260, "Zoom: meter stick at this trial's dot"));
          api.note("Read the dot, then type it in the table"); done(); });
      },
      check(p, done) {
        if (lab.check.mode === "stick") {   // measure the table's height: a meter stick stands on the floor at the table edge
          const x = ex + 8, stick = f => { const top = fy - 1.0 * sc * f; let st = `<rect x="${x}" y="${top}" width="10" height="${fy - top}" fill="#f6e7a8" stroke="#a08a3a"/>`;
            if (f >= 1) for (let k = 0; k <= 20; k++) { const yy = fy - k / 20 * sc; st += ln(x, yy, x + (k % 2 ? 4 : 7), yy, { w: 0.8, c: "#3a3010" }); } return st; };
          play(api.el, 0.6, 1, t => api.draw(stick(t / 0.6)), () => {
            api.draw(stick(1) + ln(ex - 12, Y(h), x + 14, Y(h), { c: PUR, w: 1.2, d: 1 }) + zoomV(h, 300, 4, 200, "Zoom: meter stick at the tabletop", "tabletop", 1));
            done("Read the meter stick at the tabletop (zoomed in), then record it in (d)."); });
          return;
        }
        const c = lab.check, on = Math.abs(p - c.actual) <= 0.13;
        const paper = `<rect x="${X(p - 0.14)}" y="${fy - 4}" width="${0.28 * sc}" height="4" fill="#fff" stroke="#000" stroke-width="0.8"/>${ln(X(p - 0.14), fy - 4, X(p + 0.14), fy - 4, { w: 2, c: "#333" })}` + tx(X(p), fy - 10, "paper", { s: 10, c: "#333" });
        // off the paper, it still lands somewhere: mark it, so the student can read it and see how far off the prediction was
        const dot = on ? `<circle cx="${X(c.actual)}" cy="${fy - 4}" r="2.6" fill="#222"/>` : `<path d="M${X(c.actual) - 4} ${fy - 8} l8 8 M${X(c.actual) + 4} ${fy - 8} l-8 8" stroke="${RED}" stroke-width="2"/>`;
        api.note("");
        fly(v0, end => paper + (end ? dot : ""), () => {
          api.draw(paper + dot + zoomH(c.actual, 70, fy - 112, 260, on ? "Zoom: meter stick at the dot" : "Zoom: meter stick where it landed"));
          done(on ? "The marble left a dot on the paper. Read the meter stick at the dot (zoomed in), then record it in (d)."
            : "The marble missed the paper and landed at the ×. Read the meter stick where it landed (zoomed in), then record it in (d).");
        });
      },
    };
  };

  // ---------------- Station 2: a Smart Cart rolls from rest down a ramp ----------------
  // Collect: measure the start line's height h with a meter stick (zoomed in). Verify: the SPARKvue velocity graph; the
  // highest speed, just before the cart hits the stopper, is its actual speed at the bottom (coordinates box).
  const graph = (gx, gy, gw, gh, xr, yr, xl, yl, step) => {
    const Xg = v => gx + (v - xr[0]) / (xr[1] - xr[0]) * gw, Yg = v => gy + gh - (v - yr[0]) / (yr[1] - yr[0]) * gh;
    let s = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#fff" stroke="#999"/>`;
    for (let k = Math.ceil(xr[0] / step[0] - 1e-9); k * step[0] <= xr[1] + 1e-9; k++) { const v = k * step[0]; s += ln(Xg(v), gy, Xg(v), gy + gh, { c: Math.abs(v) < 1e-9 ? "#444" : "#e6e6e6", w: 1 }) + tx(Xg(v), gy + gh + 12, +F(v, 2), { s: 9, c: "#555" }); }
    for (let k = Math.ceil(yr[0] / step[1] - 1e-9); k * step[1] <= yr[1] + 1e-9; k++) { const v = k * step[1]; s += ln(gx, Yg(v), gx + gw, Yg(v), { c: Math.abs(v) < 1e-9 ? "#444" : "#e6e6e6", w: 1 }) + tx(gx - 4, Yg(v) + 3, +F(v, 2), { s: 9, c: "#555", a: "end" }); }
    s += tx(gx + gw / 2, gy + gh + 25, xl, { s: 11 }) + `<text x="${gx - 30}" y="${gy + gh / 2}" text-anchor="middle" font-size="11" transform="rotate(-90 ${gx - 30} ${gy + gh / 2})">${yl}</text>`;
    return { s, Xg, Yg };
  };
  SC.rampF = (lab, api) => {
    const W = 680, H = 300, TY = 284, th = Math.asin(lab.hT / lab.L), deg = th * 180 / Math.PI, cs = Math.cos(th), sn = Math.sin(th);
    const ext = 0.16, px = 560 / ((lab.L + ext) * cs), B = [628, TY];
    const Q = (s, o = 0) => [B[0] - s * px * cs + o * sn, B[1] - s * px * sn - o * cs];
    const [qx, qy] = Q(lab.L), [ex, ey] = Q(lab.L + ext), a = lab.aAct, tb = Math.sqrt(2 * lab.L / a);
    let base = ln(6, TY, W - 6, TY, { w: 2 }) + `<rect x="${ex - 30}" y="${ey + 2}" width="38" height="${TY - ey - 2}" fill="#c9d6e8" stroke="#000" stroke-width="1"/>${ln(ex - 30, (ey + TY) / 2, ex + 8, (ey + TY) / 2, { w: 1 })}` +
      ln(...Q(0), ex, ey, { w: 5, c: "#8a6d3b" }) + `<rect x="${B[0] + 4}" y="${TY - 18}" width="7" height="18" fill="#555"/>` + tx(B[0] + 8, TY - 23, "stopper", { s: 9, c: "#555" }) +
      ln(...Q(lab.L, -3), ...Q(lab.L, 26), { c: PUR, w: 2 }) + tx(Q(lab.L, 30)[0] - 4, Q(lab.L, 30)[1] - 4, "start line", { s: 10, c: PUR, a: "end" });
    // the variables on the drawing (Riley 12-13): h, L along the ramp, and θ
    base += dimV(qx - 14, qy, TY, "h") + dimA(...Q(0, 40), ...Q(lab.L, 40), "L", ...Q(lab.L / 2, 52)) +
      `<path d="M${B[0] - 80},${TY} A80,80 0 0 1 ${B[0] - 80 * cs},${TY - 80 * sn}" fill="none" stroke="${BL}" stroke-width="1.3"/>` + tx(B[0] - 92, TY - 4, "θ", { s: 14, c: BL, i: 1 });
    const cart = sf => { const [cx, cy] = Q(sf + 23 / px, 11);
      return `<g transform="rotate(${deg} ${cx} ${cy})"><rect x="${cx - 23}" y="${cy - 7}" width="46" height="13" rx="2" fill="#3a6fb5" stroke="#000" stroke-width="1"/>${tx(cx, cy + 3, "Smart Cart", { s: 7, c: "#fff" })}<circle cx="${cx - 14}" cy="${cy + 7}" r="4" fill="#333"/><circle cx="${cx + 14}" cy="${cy + 7}" r="4" fill="#333"/></g>`; };
    const sAt = t => t < tb ? lab.L - 0.5 * a * t * t : 0;   // the cart's front, t after it is let go
    const stickH = rise => { const top = TY - 0.32 * px * rise, x = qx + 6; let s = `<rect x="${x}" y="${top}" width="12" height="${TY - top}" fill="#f6e7a8" stroke="#a08a3a"/>`;
      if (rise >= 1) for (let k = 0; k <= 32; k++) { const yy = TY - k / 100 * px; s += ln(x, yy, x + (k % 10 ? (k % 5 ? 4 : 7) : 12), yy, { w: 0.8, c: "#3a3010" }); }
      return s; };
    // the check run: SPARKvue samples the velocity 20 times a second; the release is timed so one sample lands right at the stopper
    const dt = 0.05, tH = Math.ceil((0.35 + tb) / dt) * dt, t0 = tH - tb, T = tH + 0.6, act = a * tb;
    const vAt = t => t < t0 ? 0 : t <= tH + 1e-9 ? a * (t - t0) : t <= tH + dt + 1e-9 ? -0.12 : 0;
    const pts = []; for (let k = 0; k * dt <= T + 1e-9; k++) pts.push([k * dt, vAt(k * dt)]);
    const vmax = Math.max(0.6, Math.ceil(act * 1.25 * 5) / 5), g = graph(410, 14, 250, 150, [0, T], [-0.2, vmax], "Time (s)", "Velocity (m/s)", [0.5, vmax > 1.2 ? 0.5 : 0.2]);
    const gRole = lab.swap ? "data" : "check";   // lab.swap: the velocity graph is the data, and the meter stick verifies
    if (api.role === gRole) base += g.s;
    const dotsSvg = n => `<g class="lval">${pts.slice(0, n).map(([t, v]) => `<circle cx="${g.Xg(t)}" cy="${g.Yg(v)}" r="2.2" fill="${BL}"/>`).join("")}</g>`;
    const callout = () => { const x = g.Xg(tH), y = g.Yg(act), bx = x - 156 < 412 ? x + 10 : x - 156;
      return `<g class="lval"><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${RED}" stroke-width="2"/><rect x="${bx}" y="${y + 6}" width="146" height="34" rx="3" fill="#fffbe6" stroke="#c9a400"/>${tx(bx + 6, y + 19, "Coordinates", { s: 10, a: "start", b: 1 })}${tx(bx + 6, y + 34, `${F(tH, 2)} s, ${F(act, 2)} m/s`, { s: 11, a: "start" })}</g>`; };
    return {
      W, H, base, top: role => role === "demo" ? Math.max(0, Math.floor(ey - 70)) : 0,
      idle: () => api.draw(cart(lab.L) + (api.role === gRole ? lcd(14, 10, "Velocity (m/s)", DASH) : "")),
      demo(fin) { play(api.el, tb + 0.4, 1, t => api.draw(cart(sAt(t))), fin); },
      trial(r, n, done) {   // stand the meter stick on the tabletop at the start line, then read it (zoomed in)
        if (lab.swap) { this.spark(() => { api.note("Read the highest point, then type it in the table"); done(); }); return; }
        play(api.el, 0.6, 1, t => api.draw(stickH(t / 0.6) + cart(lab.L)), () => {
          api.draw(stickH(1) + cart(lab.L) + ln(qx, qy, qx + 22, qy, { c: PUR, w: 1.2, d: 1 }) + zoomV(lab.hT, 436, 6, 200, "Zoom: meter stick at the start line", "start line", 1));
          done(); });
      },
      spark(fin) {
        play(api.el, T, 0.6, t => { const n = pts.filter(q => q[0] <= t + 1e-9).length;
          api.draw(cart(t < t0 ? lab.L : sAt(t - t0)) + dotsSvg(n) + lcd(14, 10, "Velocity (m/s)", F(n ? Math.max(0, pts[n - 1][1]) : 0, 2))); },
        () => { api.draw(cart(0) + dotsSvg(pts.length) + callout() + lcd(14, 10, "Velocity (m/s)", F(0, 2))); fin(); });
      },
      check(p, done) {
        if (lab.swap) {
          play(api.el, 0.6, 1, t => api.draw(stickH(t / 0.6) + cart(lab.L)), () => {
            api.draw(stickH(1) + cart(lab.L) + ln(qx, qy, qx + 22, qy, { c: PUR, w: 1.2, d: 1 }) + zoomV(lab.hT, 436, 6, 200, "Zoom: meter stick at the start line", "start line", 1));
            done("Read the meter stick at the start line (zoomed in), then record it in (d)."); });
          return;
        }
        this.spark(() => done("The highest point is the cart's speed just before it hit the stopper. Read it in the coordinates box, then record it in (d)."));
      },
    };
  };

  // ---------------- Quick measurements: ruler-drop reaction time ----------------
  // Your partner holds a meter stick with its 0 end between your open fingers. Get ready: it drops 1 to 3 s later, without
  // warning, and you press Catch! The distance it fell, d = ½gt², comes from your own reaction time.
  SC.ruler = (lab, api) => {
    const W = 640, H = 300, sx = 170, fy = 212, px = 190;   // sx: the stick's center; fy: your fingers; px per meter
    const stick = drop => {
      const yb = fy + drop * px, yt = yb - px;
      let s = `<rect x="${sx - 9}" y="${yt}" width="18" height="${px}" fill="#f6e7a8" stroke="#a08a3a"/>`;
      for (let k = 0; k <= 20; k++) { const yy = yb - k / 20 * px; s += ln(sx - 9, yy, sx - 9 + (k % 2 ? 5 : 10), yy, { w: 0.8, c: "#3a3010" }) + (k % 2 || !k ? "" : tx(sx + 4, yy + 3, F(k / 20, 1), { s: 7, a: "start" })); }
      return s;
    };
    const hand = drop => `<rect x="${sx - 17}" y="${drop ? 6 : fy - px - 12}" width="34" height="${drop ? 14 : 22}" rx="7" fill="#f1c9a5" stroke="#9c6b44"/>` + tx(sx - 24, fy - px + 4, "partner's hand", { s: 10, a: "end", c: "#555" });
    const fingers = shut => { const g = shut ? 0 : 9; return `<rect x="${sx - 9 - g - 18}" y="${fy - 6}" width="18" height="12" rx="5" fill="#f1c9a5" stroke="#9c6b44"/><rect x="${sx + 9 + g}" y="${fy - 6}" width="18" height="12" rx="5" fill="#f1c9a5" stroke="#9c6b44"/>` + tx(sx - 40, fy + 4, "your fingers", { s: 10, a: "end", c: "#555" }); };
    const draw = (drop, shut, extra = "") => api.draw(stick(drop) + hand(drop) + fingers(shut) + extra);
    return {
      W, H, base: "", idle: () => draw(0, false),
      demo(fin) { setTimeout(() => play(api.el, 0.19, 1, t => draw(0.5 * G * t * t, false), () => { draw(0.5 * G * 0.19 * 0.19, true); setTimeout(fin, 500); }), 500); },
      drop(cb) {   // Get ready: it drops 1 to 3 s later
        let state = "wait", t0 = 0, raf = 0;
        draw(0, false);
        const tm = setTimeout(() => {
          state = "fall"; t0 = performance.now();
          const step = now => {
            if (state !== "fall" || !document.body.contains(api.el)) return;
            const dd = 0.5 * G * Math.pow((now - t0) / 1000, 2);
            if (dd >= 1.05) { state = "done"; draw(1.6, true); cb({ ok: false, msg: "Missed it: it fell past your fingers. Get ready and try again." }); return; }
            draw(dd, false); raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, 1000 + Math.random() * 2000);
        return {
          catch() {
            if (state === "wait") { clearTimeout(tm); state = "done"; draw(0, true); cb({ ok: false, msg: "Too early: you closed your fingers before it dropped. Get ready and try again." }); }
            else if (state === "fall") {
              state = "done"; cancelAnimationFrame(raf);
              const dd = Math.round(0.5 * G * Math.pow((performance.now() - t0) / 1000, 2) * 1000) / 1000;
              if (dd >= 1) { draw(1.6, true); cb({ ok: false, msg: "Missed it: it fell past your fingers. Get ready and try again." }); return; }
              draw(dd, true, zoomV(dd, 380, 30, 220, "Zoom: meter stick at your fingers", "your fingers", 1));
              cb({ ok: true, msg: "Caught it! Read how far it fell ($d$) at your fingers on the zoomed-in meter stick, then type it in the table." });
            }
          },
        };
      },
    };
  };

  // ---------------- Quick measurements: a spring, with and without a hanging mass ----------------
  // The meter stick hangs beside the spring with its 0 at the top of the spring; the student reads the bottom of the spring.
  SC.spring = (lab, api) => {
    const W = 640, H = 300, top = 40, hx = 210, px = 560, sx = hx + 40;   // the spring hangs from (hx, top); px per meter
    let base = `<rect x="40" y="286" width="150" height="8" fill="#777"/>` + ln(80, 286, 80, 24, { w: 5, c: "#666" }) + `<rect x="80" y="24" width="${hx - 74}" height="7" fill="#666"/>` + ln(hx, 31, hx, top, { w: 1.6, c: "#333" }) +
      `<rect x="${sx}" y="${top}" width="16" height="${0.42 * px}" fill="#f6e7a8" stroke="#a08a3a"/>`;
    for (let k = 0; k <= 42; k++) { const yy = top + k / 100 * px; base += ln(sx, yy, sx + (k % 10 ? (k % 5 ? 4 : 7) : 11), yy, { w: 0.8, c: "#3a3010" }) + (k % 10 ? "" : tx(sx + 19, yy + 4, F(k / 100, 1), { s: 8, a: "start" })); }
    const spring = len => { const yb = top + len * px, n = 12, zl = (yb - top - 16) / n; let d = `M${hx},${top} L${hx},${top + 8}`;
      for (let i = 0; i < n; i++) d += ` L${hx + (i % 2 ? -8 : 8)},${(top + 8 + (i + 0.5) * zl).toFixed(1)}`;
      return `<path d="${d} L${hx},${yb - 8} L${hx},${yb}" fill="none" stroke="#333" stroke-width="1.6"/>`; };
    const mass = len => { const yb = top + len * px; return ln(hx, yb, hx, yb + 6, { w: 1.4 }) + `<rect x="${hx - 17}" y="${yb + 6}" width="34" height="30" rx="2" fill="#9aa5b1" stroke="#000"/>` + tx(hx, yb + 26, "m", { s: 13, i: 1, c: "#fff" }) + tx(hx - 24, yb + 26, `${F(lab.m, 3)} kg`, { s: 10, a: "end", c: "#555" }); };
    const osc = t => lab.L1 - (lab.L1 - lab.L0) * Math.exp(-2.2 * t) * Math.cos(Math.sqrt(G / (lab.L1 - lab.L0)) * t);
    const draw = (len, hung, read) => api.draw(spring(len) + (hung ? mass(len) : "") + (read ? ln(hx + 2, top + len * px, sx, top + len * px, { c: RED, w: 1.2, d: 1 }) + zoomV(len, 380, 30, 220, "Zoom: meter stick at the bottom of the spring", "bottom of the spring", -1) : ""));
    return {
      W, H, base, idle: () => draw(lab.L0, false, false),
      demo(fin) { play(api.el, 2.6, 1, t => t < 0.5 ? draw(lab.L0, false, false) : draw(osc(t - 0.5), true, false), fin); },
      trial(r, n, done) {
        if (r === 0) { play(api.el, 0.5, 1, () => draw(lab.L0, false, false), () => { draw(lab.L0, false, true); done(); }); return; }
        play(api.el, 2.2, 1, t => draw(osc(t), true, false), () => { draw(lab.L1, true, true); done(); });
      },
    };
  };

  // ---------------- Quick measurements: pull a block at a steady speed with a spring scale (friction) ----------------
  // A zoomed-in spring scale, read to 0.05 N, while the block slides at a steady speed.
  const zoomN = (f, x, y, w, title) => {
    const c = Math.round(f * 10) / 10, lo = c - 0.5, pxn = w / 1.0, Z = v => x + (v - lo) * pxn;
    let z = `<rect x="${x}" y="${y}" width="${w}" height="86" fill="#fff" stroke="#333"/>${tx(x + 6, y + 13, title, { s: 10, a: "start", c: "#555" })}<rect x="${x}" y="${y + 30}" width="${w}" height="30" fill="#e8eef7"/>`;
    for (let k = 0; k <= 20; k++) { const v = lo + k * 0.05, big = k % 2 === 0; z += ln(Z(v), y + 30, Z(v), y + 30 + (big ? 15 : 8), { w: big ? 1.4 : 0.8, c: "#1d2b4a" }) + (big ? tx(Z(v), y + 58, F(v, 1), { s: 10 }) : ""); }
    return `<g class="lval">${z}${ln(Z(f), y + 26, Z(f), y + 50, { c: RED, w: 2.4 })}${tx(Z(f), y + 79, "pointer", { s: 9, c: RED })}</g>`;
  };
  SC.pull = (lab, api) => {
    const W = 640, H = 220, ty = 190, px = 160;
    const base = `<rect x="20" y="${ty}" width="600" height="10" fill="#c8a777" stroke="#000"/>` + tx(320, ty + 24, "tabletop", { s: 10, c: "#555" });
    const scene = (m, read) => { const bx = 60 + m * px, sx = bx + 70;
      return `<rect x="${bx}" y="${ty - 36}" width="64" height="36" fill="#9aa5b1" stroke="#000"/>` + tx(bx + 32, ty - 14, `${F(lab.m, 3)} kg`, { s: 10, c: "#fff" }) +
        ln(bx + 64, ty - 18, sx, ty - 18, { w: 1.2 }) + `<rect x="${sx}" y="${ty - 25}" width="70" height="14" rx="3" fill="#e8eef7" stroke="#1d2b4a"/>` + tx(sx + 35, ty - 31, "spring scale", { s: 9, c: "#555" }) +
        ln(sx + 70, ty - 18, sx + 92, ty - 18, { w: 1.2 }) + `<rect x="${sx + 92}" y="${ty - 30}" width="16" height="24" rx="6" fill="#f1c9a5" stroke="#9c6b44"/>` +
        (read ? zoomN(lab.F, 300, 14, 300, "Zoom: the spring scale while the block slides at a steady speed") : ""); };
    return {
      W, H, base, idle: () => api.draw(scene(0, false)),
      demo(fin) { play(api.el, 2.2, 1, t => api.draw(scene(t < 0.4 ? 0 : 0.6 * (t - 0.4), false)), fin); },
      trial(r, n, done) { play(api.el, 2.2, 1, t => api.draw(scene(t < 0.4 ? 0 : 0.6 * (t - 0.4), t > 0.9)), () => { api.draw(scene(1.08, true)); done(); }); },
    };
  };

  // ---------------- Quick measurements: time a dropped ball (g) ----------------
  // The ball is let go from rest d above the floor after a big 3, 2, 1, Drop! countdown on a steady beat (Riley 12-14: "tough to get times", so the start is predictable);
  // the student starts the stopwatch on Drop! and stops it when the ball lands.
  SC.drop = (lab, api) => {
    const W = 640, H = 300, fy = 280, px = 240 / lab.d, bx = 250, Yb = m => fy - m * px;
    let base = ln(6, fy, W - 6, fy, { w: 2 }) + `<rect x="${bx + 40}" y="${Yb(lab.d) - 6}" width="12" height="${lab.d * px + 6}" fill="#f6e7a8" stroke="#a08a3a"/>` +
      ln(bx - 30, Yb(lab.d), bx + 56, Yb(lab.d), { c: PUR, w: 1.5, d: 1 }) + dimV(bx - 40, Yb(lab.d), fy, "d");
    const ball = (y, hand) => (hand ? `<rect x="${bx - 14}" y="${Yb(lab.d) - 26}" width="28" height="12" rx="6" fill="#f1c9a5" stroke="#9c6b44"/>` : "") + `<circle cx="${bx}" cy="${y}" r="8" fill="${RED}" stroke="#000"/>`;
    const top = Yb(lab.d) - 8;
    const big = (s, c) => tx(470, 170, s, { s: 64, b: 1, c });
    const fall = (extra, done) => play(api.el, Math.sqrt(2 * lab.d / G) + 0.4, 1, t => api.draw(ball(Math.min(top + 0.5 * G * t * t * px, fy - 8), false) + extra(t)), done);
    return {
      W, H, base, idle: () => api.draw(ball(top, true)),
      demo(fin) { fall(() => "", fin); },
      trial(r, n, done) {   // 3, 2, 1 one beat apart, then Drop! on the next beat: start the stopwatch on Drop!
        const BEAT = 800, cnt = ["3", "2", "1"];
        api.note("Start the stopwatch on Drop!");
        cnt.forEach((c, k) => setTimeout(() => { if (document.body.contains(api.el)) api.draw(ball(top, true) + big(c, "#2b4c9b")); }, k * BEAT));
        setTimeout(() => { if (!document.body.contains(api.el)) return;
          fall(t => big("Drop!", RED), () => { api.note(""); api.draw(ball(fy - 8, false)); done(); }); }, cnt.length * BEAT);
      },
    };
  };

  // ---------------- Quick measurements: walk two legs and measure each with a measuring wheel (vectors) ----------------
  SC.walk = (lab, api) => {
    const W = 640, H = 300, px = 200 / Math.max(lab.E, lab.N), ox = 120, oy = 270, P = (e, nn) => [ox + e * px, oy - nn * px];
    let base = `<rect x="20" y="10" width="600" height="280" fill="#f7f7f2" stroke="#bbb"/>`;
    for (let k = 1; k < 30; k++) base += ln(20 + k * 20, 10, 20 + k * 20, 290, { c: "#e4e4dc", w: 1 }) + (k < 14 ? ln(20, 10 + k * 20, 620, 10 + k * 20, { c: "#e4e4dc", w: 1 }) : "");
    base += `<g>${ln(560, 60, 560, 26, { w: 1.5 })}${head(560, 26, -Math.PI / 2, "#000")}${tx(560, 74, "N", { s: 12, b: 1 })}</g>` + `<circle cx="${ox}" cy="${oy}" r="4" fill="#000"/>` + tx(ox, oy + 16, "start", { s: 10 });
    const at = (r, f) => r === 0 ? P(lab.E * f, 0) : P(lab.E, lab.N * f);
    const legs = (r, f) => (r === 0 ? ln(...P(0, 0), ...at(0, f), { c: BL, w: 2.5 }) : ln(...P(0, 0), ...P(lab.E, 0), { c: BL, w: 2.5 }) + ln(...P(lab.E, 0), ...at(1, f), { c: BL, w: 2.5 }));
    const walker = ([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f1c9a5" stroke="#9c6b44"/>`;
    const wheel = (r, f, final) => lcd(430, 210, "Measuring wheel (m)", F((r === 0 ? lab.E : lab.N) * f, 2), 170);
    return {
      W, H, base, idle: () => api.draw(walker(P(0, 0))),
      demo(fin) { play(api.el, 3, 1, t => { const r = t < 1.5 ? 0 : 1, f = Math.min(1, (t - r * 1.5) / 1.4); api.draw(legs(r, f) + walker(at(r, f))); }, fin); },
      trial(r, n, done) {   // walk one leg; the measuring wheel counts the distance
        play(api.el, 2.2, 1, t => { const f = Math.min(1, t / 2); api.draw(legs(r, f) + walker(at(r, f)) + wheel(r, f)); }, () => { api.draw(legs(r, 1) + walker(at(r, 1)) + wheel(r, 1)); done(); });
      },
    };
  };

  // ---------------- the three blocks ----------------
  function demoHtml(lab) {
    return `<div class="lsim ldemo"><p class="lhead">Watch it<span class="lnote"></span></p><div class="lscene"></div>
      <p class="lctl"><button type="button" class="pb2 ldgo">▶ ${lab.demoBtn || "Watch a demo run"}</button></p><p class="lwarn" aria-live="polite"></p></div>`;
  }
  const nCells = lab => lab.trials && lab.trials.one ? 1 : 3;
  function html(lab) {   // Watch it, then Collect the data, in one box
    const T = lab.trials;
    if (!T) return "";
    const sw = lab.meas === "stopwatch", nc = nCells(lab), one = nc === 1;
    const headRow = one ? `<th>Measurement</th><th>Your reading</th>` : `<th>Trial</th><th>1</th><th>2</th><th>3</th>`;
    const table = `<table class="ldata${one ? " lone" : ""}"><tr>${headRow}</tr>${T.rows.map((r, j) => `<tr><th>${r.label}</th>${[...Array(nc).keys()].map(i => `<td><input type="text" inputmode="decimal" autocomplete="off" class="lcell" data-r="${j}" data-i="${i}" aria-label="${r.label.replace(/<[^>]+>/g, "")}${one ? "" : `, trial ${i + 1}`}"></td>`).join("")}</tr>`).join("")}</table>`;
    const ctl = lab.kind === "ruler" ? `<button type="button" class="pb1 lready">Get ready</button> <button type="button" class="pb1 lcatch" disabled>Catch!</button>`
      : T.rows.filter(r => !r.manual).map(r => `<button type="button" class="pb1 lrun" data-r="${T.rows.indexOf(r)}">${r.btn || lab.runBtn || "Run a trial"}</button>`).join(" ") + (sw ? ` <button type="button" class="pb2 lsw">Stopwatch: Start</button>` : "");
    // Riley 12-14: "why does the demo appear twice?" One picture: it plays the demo once (readings hidden), then the same box collects the data.
    return `<div class="lsim lcollect lwatch" data-demo="1"><p class="lhead"><span class="lttl">Watch it</span><span class="lnote"></span></p><div class="lscene"></div>
      <p class="lctl lctl-demo"><button type="button" class="pb2 ldgo">▶ ${lab.demoBtn || "Watch a demo run"}</button></p>
      <p class="lctl lctl-data">${ctl}</p>${table}<p class="lwarn" aria-live="polite"></p></div>`;
  }
  function checkHtml(lab) {   // Verify: one run, as on the station sheet (Riley 12-14)
    const C = lab.check;
    if (!C) return "";
    return `<div class="lchk"><p class="lhead">Verify<span class="lnote"></span></p><div class="lscene"></div>${C.ask ? `<p>${km(C.ask)}${C.input ? ` <input type="text" inputmode="decimal" autocomplete="off" class="lin" aria-label="Where you tape the paper"> ${km(C.unit)}` : ""}</p>` : ""}
      <p class="lctl"><button type="button" class="pb1 lgo">${C.btn || "Run it"}</button></p>
      <p class="lres" aria-live="polite"></p></div>`;
  }
  // one drawing: its own copy of the experiment, drawn into box's .lscene. role: "demo", "data", or "check"
  function scene(box, lab, role, overlay) {
    const sceneEl = box.querySelector(".lscene");
    let last = "", W = 640;
    const api = {
      el: box, role,
      draw: s => { last = s; const g = sceneEl.querySelector(".ldyn"); if (g) g.innerHTML = s + (overlay ? overlay(W) : ""); },
      redraw: () => api.draw(last),
      note: s => { const n = box.querySelector(".lnote"); if (n) n.textContent = s ? ` · ${s}` : ""; },
    };
    const sc = SC[lab.kind](lab, api);
    W = sc.W;
    const top = sc.top ? sc.top(role) : 0;   // a scene can skip empty space at the top in one role (the ramp's demo has no zoom or graph)
    sceneEl.innerHTML = `<svg viewBox="0 ${top} ${sc.W} ${sc.H - top}" width="${sc.W}" height="${sc.H - top}" role="img" aria-label="Experiment" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">${sc.base}<g class="ldyn"></g></g></svg>`;
    sc.idle();
    return { sc, api };
  }
  function wire(root, lab) {
    const demoEl = root && (root.querySelector(".ldemo") || root.querySelector(".lcollect[data-demo]"));
    if (!demoEl) return;
    const dataEl = root.querySelector(".lcollect"), merged = demoEl === dataEl, chkEl = root.querySelector(".lchk"), sw = lab.meas === "stopwatch", nc = nCells(lab);
    let busy = false;
    // tell the page when the demo, the data or the verify run changes (an open solution uses the student's data)
    const state = () => { if (lab.onState) lab.onState(); };
    const lock = on => { busy = on; root.querySelectorAll(".lrun, .lgo, .lready").forEach(b => b.disabled = on); };   // the stopwatch stays live
    // ----- the demo: the setup runs once; readings are hidden. In the practice it plays in the data box itself, which then
    // turns into Collect the data; the worked example keeps a separate demo box above its sample data.
    let Dc = null;
    const Dm = merged ? null : scene(demoEl, lab, "demo"), dBtn = demoEl.querySelector(".ldgo");
    dBtn.onclick = () => {
      const D = Dm || Dc;
      if (busy) return;
      dBtn.disabled = true; D.api.note("");
      const fin = () => {
        dBtn.disabled = false; demoEl.querySelector(".lwarn").textContent = ""; lab.demoed = true;
        if (merged) { demoEl.classList.remove("lwatch"); demoEl.querySelector(".lttl").textContent = "Collect the data"; D.api.note(""); D.sc.idle(); }
        else dBtn.textContent = `▶ ${lab.demoBtn ? lab.demoBtn + " again" : "Watch it again"}`;
        state();
      };
      if (D.sc.demo) D.sc.demo(fin); else D.sc.trial(0, 0, fin);
    };
    // ----- Collect the data: the student's readings go in the table -----
    let swOn = false, swT0 = 0, swVal = 0, pending = null;
    const swNow = () => swOn ? (performance.now() - swT0) / 1000 : swVal;
    const cellAt = (r, i) => dataEl.querySelector(`.lcell[data-r="${r}"][data-i="${i}"]`);
    const cells = dataEl ? [...dataEl.querySelectorAll(".lcell")] : [];
    const rows = () => lab.trials.rows.map((r, j) => [...Array(nc).keys()].map(i => parseFloat((cellAt(j, i).value || "").replace(/[−–]/g, "-"))));
    // physics check 12-14: a length typed in centimeters (16.5 for 0.165 m) is caught instead of giving an impossible answer
    const tooBig = () => !!lab.trials && rows().some((r, j) => lab.trials.rows[j].max && r.some(v => isFinite(v) && v > lab.trials.rows[j].max));
    const METERS = "Enter lengths in meters: for example, 16.5 cm is 0.165 m.";
    const full = () => !lab.trials || (!tooBig() && rows().every(r => r.every(v => isFinite(v) && v > 0)));
    // Show solution (Riley 12-13): every lab problem opens it only after the demo and the student's own data
    lab.ready = () => !!lab.demoed && (!dataEl || full());
    const warn = dataEl ? dataEl.querySelector(".lwarn") : null;
    lab.warn = quiet => {   // says what to do first; returns the message so the page can show it by the button too (quiet: no scrolling)
      if (!lab.demoed) { const w = demoEl.querySelector(".lwarn"); w.textContent = "Watch the demo run first."; if (!quiet) w.scrollIntoView({ block: "nearest" }); return "Watch the demo run first."; }
      if (!dataEl) return "";
      const m = tooBig() ? METERS : nc === 1 ? "Take your measurements and fill in the table first. The answers and the solution use your data." : "Collect your 3 trials and fill in the table first. The answers and the solution use your data.";
      warn.textContent = m; if (!quiet) warn.scrollIntoView({ block: "nearest" }); return m;
    };
    if (dataEl) {
      Dc = scene(dataEl, lab, "data", W => sw ? `<g class="lswg">${lcd(W - 150, 6, "Stopwatch (s)", F(swNow(), 2))}</g>` : "");
      const changed = () => { if (full()) { lab.update(rows()); warn.textContent = ""; lab.got = true; state(); } else if (tooBig()) warn.textContent = METERS; };
      cells.forEach(c => c.addEventListener("input", changed));
      const flash = c => { c.classList.add("new"); setTimeout(() => c.classList.remove("new"), 800); };
      const runs = {};
      const swB = dataEl.querySelector(".lsw");
      const swLoop = () => { if (!swOn || !document.body.contains(dataEl)) return; Dc.api.redraw(); requestAnimationFrame(swLoop); };
      const record = (r, v) => {   // a stopwatch reading goes in the next empty trial (one-reading tables: it replaces the reading)
        const c = nc === 1 ? cellAt(r, 0) : cells.find(x => +x.dataset.r === r && !x.value.trim());
        if (!c) { warn.textContent = "All 3 trials are recorded. Clear a cell to redo that trial."; return; }
        c.value = F(v, 2); flash(c); changed();
        if (nc === 1) warn.textContent = "Time it again to replace your reading.";
      };
      const runTrial = r => {
        if (busy) return;
        const n = runs[r] = (runs[r] || 0); runs[r]++;
        lock(true); warn.textContent = ""; pending = sw ? r : null;
        if (swB) swB.focus({ preventScroll: true });   // Space or Enter then works the stopwatch
        Dc.sc.trial(r, n, () => { lock(false); if (!sw && cellAt(r, 0) && !cellAt(r, 0).value) cellAt(r, 0).focus({ preventScroll: true }); });
      };
      dataEl.querySelectorAll(".lrun").forEach(b => b.onclick = () => runTrial(+b.dataset.r));
      if (swB) swB.onclick = () => {
        if (!swOn) { swOn = true; swT0 = performance.now(); swB.textContent = "Stopwatch: Stop"; swLoop(); }
        else {
          swOn = false; swVal = (performance.now() - swT0) / 1000; swB.textContent = "Stopwatch: Start"; Dc.api.redraw();
          if (pending != null) { record(pending, swVal); pending = null; }
          else warn.textContent = `${(lab.runBtn || "Start it").replace(/<[^>]+>/g, "")}, then start and stop the stopwatch as it crosses the tape marks.`;
        }
      };
      // the ruler drop: Get ready, then Catch! (Space or Enter works too, since Catch! has the focus)
      const rdy = dataEl.querySelector(".lready"), cat = dataEl.querySelector(".lcatch");
      if (rdy) {
        let go = null;
        rdy.onclick = () => {
          if (go) return;
          rdy.disabled = true; cat.disabled = false; cat.focus({ preventScroll: true }); warn.textContent = "Watch the meter stick. Press Catch! as soon as it drops.";
          go = Dc.sc.drop(res => { go = null; cat.disabled = true; rdy.disabled = false; rdy.textContent = "Get ready again"; warn.innerHTML = km(res.msg); if (res.ok) cellAt(0, 0).focus({ preventScroll: true }); });
        };
        cat.onclick = () => { if (go) go.catch(); };
      }
    }
    // ----- Verify: one run -----
    if (!chkEl) return;
    const Ck = scene(chkEl, lab, "check");
    const res = chkEl.querySelector(".lres"), goB = chkEl.querySelector(".lgo"), inp = chkEl.querySelector(".lin");
    goB.onclick = () => {
      if (busy) return;
      const C = lab.check;
      let p = null;
      if (C.input) { p = parseFloat((inp.value || "").replace(/[−–]/g, "-")); if (!isFinite(p) || p <= 0 || (C.max && p > C.max)) { res.innerHTML = km(C.need || "Enter a value first."); return; } }
      res.textContent = ""; swOn = false; pending = null;
      lock(true);
      Ck.sc.check(p, (h, ok = true) => { lock(false); res.innerHTML = km(h); if (ok) { lab.ran = true; if (lab.onVerify) lab.onVerify(p); } state(); });
    };
    if (inp) inp.addEventListener("keydown", e => { if (e.key === "Enter") goB.click(); });
  }
  // the worked example's sample data shows where each reading comes from (Riley 12-14): the zoomed-in meter stick at each
  // sample reading. Stopwatch times come straight off the stopwatch, so those stay a table.
  const ZOOMS = {
    spring: ["Zoom: meter stick at the bottom of the spring", "bottom of the spring", -1, ["Without the mass", "With the mass"]],
    rampF: ["Zoom: meter stick at the start line", "start line", 1, ["Height of the start line"]],
    ruler: ["Zoom: meter stick at your fingers", "your fingers", 1, ["Where you caught it"]],
  };
  function sampleHtml(lab) {
    const Z = ZOOMS[lab.kind], R = lab.trials && lab.trials.rows;
    if (!Z || !R || lab.swap) return "";
    const [title, mark, up, caps] = Z;
    return `<div class="lzooms">${R.map((r, i) => { const v = +r.vals[0], cap = `${caps[i]}: ${F(v, 3)} m`;
      return `<figure><svg viewBox="-1 -1 234 222" width="234" height="222" role="img" aria-label="${cap}" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">${zoomV(v, 0, 0, 220, title, mark, up)}</g></svg><figcaption>${cap}</figcaption></figure>`; }).join("")}</div>`;
  }
  window.LABSIM = { demoHtml, html, checkHtml, wire, sampleHtml };
})();
