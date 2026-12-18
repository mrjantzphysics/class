// Figures for the AP Unit 2 online practice (Riley 12-18: "add some diagrams where it could be helpful").
// Setup only, never an answer. Forces given in the problem are black arrows; velocity and + directions are blue.
// Loaded after practice-apc3.js (its helpers) and before js/practice-apc2*.js, which call window.APC2_FIG.
(function () {
  const H = window.APC_PRACTICE3 && window.APC_PRACTICE3._h;
  if (!H) return;
  const { svg, tx, ln, box, ball, floor, D2R } = H;
  const F = {};
  const BL = "#1a4fb0";
  const arrow = (x1, y1, x2, y2, o = {}) => ln(x1, y1, x2, y2, { ar: 1, w: 2, ...o });
  const it = s => `<tspan font-style="italic">${s}</tspan>`;
  const sub = (a, b) => `${it(a)}<tspan baseline-shift="sub" font-size="9">${b}</tspan>`;
  // a distance: a dimension line with end bars (no arrowheads), label above or beside it
  const dim = (x1, y1, x2, y2, label, o = {}) => {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 5, ny = (x2 - x1) / L * 5;
    return `<g stroke="#555" stroke-width="1.2"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}"/><line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}"/></g>` +
      (label ? tx(o.lx != null ? o.lx : (x1 + x2) / 2, o.ly != null ? o.ly : (y1 + y2) / 2 - 7, label, { s: 12, a: o.a || "middle" }) : "");
  };
  const ceiling = (x1, x2, y) => ln(x1, y, x2, y, { w: 2 }) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => ln(x1 + k * 12, y, x1 + 6 + k * 12, y - 6, { w: 1 })).join("");
  const wall = (x, y1, y2) => ln(x, y1, x, y2, { w: 3 }) + Array.from({ length: Math.floor((y2 - y1) / 12) }, (_, k) => ln(x, y1 + 6 + k * 12, x - 8, y1 + k * 12, { w: 1 })).join("");
  const pulley = (cx, cy, r = 9) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="1.8" fill="#000"/>`;
  const spring = (x1, y1, x2, y2, n = 7, o = {}) => {   // zigzag spring between two points (o.d = dashed outline, o.c = color)
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, px = -uy * 6, py = ux * 6, lead = 8;
    let d = `M${x1},${y1} L${x1 + ux * lead},${y1 + uy * lead}`;
    for (let k = 0; k < n; k++) { const s = lead + (L - 2 * lead) * (k + 0.5) / n, sg = k % 2 ? -1 : 1; d += ` L${x1 + ux * s + sg * px},${y1 + uy * s + sg * py}`; }
    d += ` L${x2 - ux * lead},${y2 - uy * lead} L${x2},${y2}`;
    return `<path d="${d}" fill="none" stroke="${o.c || "#000"}" stroke-width="${o.d ? 1.1 : 1.4}"${o.d ? ' stroke-dasharray="4 3"' : ""}/>`;
  };
  const table = (x, w, y) => `<rect x="${x}" y="${y}" width="${w}" height="9" fill="#ddd" stroke="#000"/>` + ln(x + 12, y + 9, x + 12, 178, { w: 3 }) + ln(x + w - 12, y + 9, x + w - 12, 178, { w: 3 });
  const note = s => s ? tx(140, 174, s, { s: 11 }) : "";
  F.dim = dim;
  F.ceiling = ceiling;
  F.it = it;
  F.mu = (v, k = "k") => `<tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">${k}</tspan> = ${v}`;
  F.mu2 = (s_, k_) => `${F.mu(s_, "s")},  ${F.mu(k_, "k")}`;

  // blocks in a row on the floor, pushed from the left (or pulled from the right)
  F.row = (labels, { push, pull, note: nt = "negligible friction" } = {}) => {
    const w = 56, x0 = push ? 70 : 30;
    let g = floor(10, 270, 130);
    labels.forEach((l, i) => { g += box(x0 + i * w, 90, w, 40, l); });
    if (push) g += arrow(18, 110, 66, 110) + tx(40, 100, push, { s: 12 });
    if (pull) { const xe = x0 + labels.length * w; g += arrow(xe + 2, 110, xe + 52, 110) + tx(xe + 28, 100, pull, { s: 12 }); }
    return svg(g + tx(140, 160, nt, { s: 11 }), 280, 175);
  };
  // two objects tied by a rope or string, pulled on the front one
  F.tied = (back, front, { pull = "F", rope = "string", note: nt = "negligible friction", ropes } = {}) => {
    let g = floor(10, 270, 130) + box(20, 92, 70, 38, back) + ln(90, 111, 150, 111) + box(150, 92, 70, 38, front) + ln(220, 111, 236, 111) + arrow(236, 111, 270, 111);
    g += tx(120, 104, ropes ? ropes[0] : rope, { s: 11 }) + tx(250, 101, ropes ? ropes[1] : pull, { s: 11 });
    return svg(g + tx(140, 160, nt, { s: 11 }), 280, 175);
  };
  // block on a table, string over a pulley at the edge to a hanging block
  F.tablePulley = (m1, m2, mu) => svg(table(20, 200, 80) + box(60, 50, 70, 30, m1) + ln(130, 65, 229, 65) +
    `<path d="M229,65 A8,8 0 0 1 237,73" fill="none" stroke="#000" stroke-width="1.5"/>` + ln(237, 73, 237, 118) + ln(220, 82, 229, 73, { w: 2.5 }) + pulley(229, 73, 8) +
    box(217, 118, 40, 34, "") + tx(268, 172, m2, { a: "end", s: 12 }) + (mu ? tx(95, 42, mu, { s: 12 }) : ""), 280, 180);
  // two blocks hanging over a pulley; optional h = height of the right block above the floor
  F.atwood = (m1, m2, h) => {
    let g = ceiling(100, 180, 14) + ln(140, 14, 140, 34) + pulley(140, 44, 14) + ln(126, 44, 126, 120) + ln(154, 44, 154, 80) + box(106, 120, 40, 32, "") + box(134, 80, 40, 32, "") +
      tx(100, 140, m1, { a: "end", s: 12 }) + tx(180, 100, m2, { a: "start", s: 12 });
    if (h) g += floor(60, 240, 170) + dim(200, 112, 200, 170, h, { lx: 206, ly: 145, a: "start" });
    return svg(g, 280, 182);
  };
  // block on a ramp (angle th), string up the slope over a pulley at the top to a hanging block
  F.rampPulley = (th, m1, m2, mu) => {
    const r = th * D2R, x0 = 20, y0 = 162, Ls = Math.min(185 / Math.cos(r), 118 / Math.sin(r)), xt = x0 + Ls * Math.cos(r), yt = y0 - Ls * Math.sin(r);
    const ux = Math.cos(r), uy = -Math.sin(r), nx = -Math.sin(r), ny = -Math.cos(r);   // along the slope (up) and its outward normal
    const pr = 9, pc = [xt + 12 * ux + 4 * nx, yt + 12 * uy + 4 * ny];               // pulley just past the top corner
    const bpos = Ls * 0.42, s0 = [x0 + (bpos + 34) * ux + 13 * nx, y0 + (bpos + 34) * uy + 13 * ny], tp = [pc[0] + pr * nx, pc[1] + pr * ny];
    const hx = pc[0] + pr, hy = pc[1] + 58, lab = [x0 + (bpos + 17) * ux + 44 * nx, y0 + (bpos + 17) * uy + 44 * ny];
    return svg(`<path d="M${x0},${y0} L${xt},${y0} L${xt},${yt} z" fill="#eee" stroke="#000" stroke-width="1.5"/>` +
      `<g transform="rotate(${-th} ${x0} ${y0})"><rect x="${x0 + bpos}" y="${y0 - 26}" width="34" height="26" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/></g>` +
      ln(s0[0], s0[1], tp[0], tp[1]) + ln(xt, yt, pc[0], pc[1], { w: 2.5 }) + pulley(pc[0], pc[1], pr) + ln(hx, pc[1], hx, hy) + box(hx - 12, hy, 36, 30, "") + tx(Math.min(hx + 6, 248), hy + 46, m2, { s: 12 }) +
      tx(lab[0], lab[1], m1, { s: 12 }) +
      `<path d="M${x0 + 34} ${y0} A 34 34 0 0 0 ${x0 + 34 * Math.cos(r)} ${y0 - 34 * Math.sin(r)}" fill="none" stroke="#000"/>` + tx(x0 + 46, y0 - 6, `${th}°`, { s: 11, a: "start" }) +
      (mu ? tx(Math.min(xt - 40, 170), y0 + 15, mu, { s: 11 }) : ""), 280, 182);
  };
  // a sign or mass hanging from two cables, each at th to the horizontal
  F.twoCables = (m, th) => {
    const r = th * D2R, half = Math.min(110, Math.max(72, 80 / Math.tan(r))), dy = half * Math.tan(r);
    return svg(ceiling(20, 260, 18) + ln(140 - half, 18, 140, 18 + dy) + ln(140 + half, 18, 140, 18 + dy) + box(110, 18 + dy, 60, 30, m) +
      ln(140 - half, 18, 140 - half + 46, 18, { d: 1, w: 1 }) + `<path d="M${140 - half + 30} 18 A 30 30 0 0 1 ${140 - half + 30 * Math.cos(r)} ${18 + 30 * Math.sin(r)}" fill="none" stroke="#000"/>` + (th < 30 ? tx(140 - half + 50 * Math.cos(r + 0.21), 22 + 50 * Math.sin(r + 0.21), `${th}°`, { s: 11 }) : tx(140 - half + 36, 34, `${th}°`, { s: 11, a: "start" })) +
      ln(140 + half, 18, 140 + half - 46, 18, { d: 1, w: 1 }) + `<path d="M${140 + half - 30} 18 A 30 30 0 0 0 ${140 + half - 30 * Math.cos(r)} ${18 + 30 * Math.sin(r)}" fill="none" stroke="#000"/>` + (th < 30 ? tx(140 + half - 50 * Math.cos(r + 0.21), 22 + 50 * Math.sin(r + 0.21), `${th}°`, { s: 11 }) : tx(140 + half - 36, 34, `${th}°`, { s: 11, a: "end" })), 280, 60 + dy);
  };
  // box pulled by a rope at angle th above horizontal (or pushed horizontally from the left when th is null)
  F.pull = (m, label, th, nt) => {
    let g = floor(10, 270, 140) + box(70, 92, 90, 48, m);
    if (th == null) g += arrow(14, 116, 66, 116) + tx(38, 106, label, { s: 12 });
    else { const r = th * D2R, x0 = 160, y0 = 108, x1 = x0 + 85 * Math.cos(r), y1 = y0 - 85 * Math.sin(r);
      g += ln(x0, y0, x1 - 30 * Math.cos(r), y1 + 30 * Math.sin(r)) + arrow(x1 - 30 * Math.cos(r), y1 + 30 * Math.sin(r), x1, y1) + tx(Math.min(x1, 240), y1 - 8, label, { s: 12 }) +
        ln(x0, y0, x0 + 70, y0, { d: 1, w: 1 }) + `<path d="M${x0 + 32} ${y0} A 32 32 0 0 0 ${x0 + 32 * Math.cos(r)} ${y0 - 32 * Math.sin(r)}" fill="none" stroke="#000"/>` + tx(x0 + 50, y0 - 5, `${th}°`, { s: 11, a: "start" }); }
    return svg(g + note(nt), 280, 182);
  };
  // person on a scale in an elevator, acceleration (or velocity) arrow in blue
  F.elevator = (m, dir = "up", what = "a") => svg(`<rect x="80" y="12" width="120" height="158" fill="#f7f7f7" stroke="#000" stroke-width="2"/>` + ln(140, 0, 140, 12, { w: 2 }) +
    `<rect x="110" y="152" width="60" height="10" fill="#ccc" stroke="#000"/>` + tx(174, 161, "scale", { a: "start", s: 11 }) +
    `<circle cx="140" cy="62" r="11" fill="none" stroke="#000" stroke-width="1.5"/>` + ln(140, 73, 140, 118) + ln(140, 118, 128, 150) + ln(140, 118, 152, 150) + ln(140, 88, 122, 105) + ln(140, 88, 158, 105) +
    (m ? tx(140, 38, m, { s: 12 }) : "") + (dir ? (dir === "up" ? arrow(235, 120, 235, 50, { c: BL }) : arrow(235, 50, 235, 120, { c: BL })) + tx(250, 90, what, { i: 1, c: BL }) : ""), 280, 175);
  // a mass hanging from a vertical spring (or two side by side, or two in a chain)
  F.hangSpring = (m, kind = "one", { elevator, a } = {}) => {
    let g = elevator ? `<rect x="70" y="8" width="140" height="166" fill="#f7f7f7" stroke="#000" stroke-width="2"/>` + ln(140, 0, 140, 8, { w: 2 }) : ceiling(80, 200, 14);
    const top = elevator ? 8 : 14;
    if (kind === "one") g += spring(140, top, 140, 110) + box(115, 110, 50, 34, m);
    if (kind === "two") g += spring(122, top, 122, 110) + spring(158, top, 158, 110) + ln(110, 110, 170, 110, { w: 2 }) + box(115, 110, 50, 34, m);
    if (kind === "chain") g += spring(140, top, 140, 62) + tx(150, 40, sub("k", "1"), { a: "start", s: 12 }) + `<circle cx="140" cy="64" r="2.5" fill="#000"/>` + spring(140, 64, 140, 114) + tx(150, 92, sub("k", "2"), { a: "start", s: 12 }) + box(115, 114, 50, 34, m);
    if (elevator && a) g += (a > 0 ? arrow(245, 120, 245, 50, { c: BL }) : arrow(245, 50, 245, 120, { c: BL })) + tx(258, 90, "a", { i: 1, c: BL });
    return svg(g, 280, 178);
  };
  // springs in series and in parallel (side view, horizontal)
  F.springCombo = n => {
    let g = wall(30, 20, 70) + spring(30, 45, 30 + 60 * n, 45, 5 * n) + box(30 + 60 * n, 32, 30, 26, "") +
      (70 + 60 * n + 40 <= 272 ? tx(70 + 60 * n, 50, "series", { s: 11, a: "start" }) : tx(45 + 60 * n, 25, "series", { s: 11 }));
    g += wall(30, 95, 170);
    for (let i = 0; i < n; i++) { const y = 112 + i * 22 - (n - 2) * 8; g += spring(30, y, 150, y, 6); }
    g += ln(150, 104 - (n - 2) * 8, 150, 120 + (n - 1) * 22 - (n - 2) * 8, { w: 2 }) + box(150, 110, 30, 26, "") + tx(190, 128, "parallel", { s: 11, a: "start" });
    return svg(g, 280, 178);
  };
  // two blocks stacked; rope pulls the bottom one (or the top one)
  F.stacked = (top, bottom, { rope = "rope", pullTop = false, nt = "negligible friction with the floor" } = {}) => {
    let g = floor(10, 270, 140) + box(50, 92, 130, 48, bottom) + box(80, 64, 70, 28, top);
    g += pullTop ? ln(150, 78, 210, 78) + arrow(210, 78, 250, 78) + tx(230, 68, rope, { s: 11 }) : ln(180, 116, 220, 116) + arrow(220, 116, 260, 116) + tx(240, 106, rope, { s: 11 });
    return svg(g + note(nt), 280, 182);
  };
  // block pressed against a wall by a push at angle th above horizontal (0 = horizontal)
  F.wallPush = (m, push, th = 0) => {
    const r = th * D2R, xe = 186, ye = 95, L = 70, xs = xe + L * Math.cos(r), ys = ye + L * Math.sin(r);
    return svg(wall(140, 20, 170) + box(141, 72, 44, 46, m) + arrow(xs, ys, xe + 2, ye + (th ? 1 : 0)) + tx(xs + 4, ys + 14, push, { s: 12, a: "start" }) +
      (th ? ln(xs, ys, xs - 50, ys, { d: 1, w: 1 }) + tx(xs - 44, ys - 4, `${th}°`, { s: 11 }) : ""), 280, 180);
  };
  // book pinched between thumb and fingers
  F.pinch = (Fs, m) => svg(`<rect x="118" y="40" width="44" height="110" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + tx(140, 100, m, { s: 12 }) +
    arrow(60, 80, 114, 80) + tx(80, 70, Fs, { s: 12 }) + arrow(220, 80, 166, 80) + tx(200, 70, Fs, { s: 12 }), 280, 170);
  // masses on a line: [x position px, radius, label]; dims: [[x1, x2, label, y]]
  F.line = (objs, dims = []) => {
    let g = ln(14, 90, 266, 90, { w: 1, c: "#999" });
    objs.forEach(([x, r, l]) => { g += ball(x, 90, r) + tx(x, 90 - r - 8, l, { s: 12 }); });
    dims.forEach(([x1, x2, l, y]) => { g += dim(x1, y, x2, y, l, { ly: y + 18 }); });
    return svg(g, 280, 160);
  };
  // two spheres a distance apart
  F.twoSpheres = (a, b, r) => svg(ball(80, 80, 30, "") + tx(80, 40, a, { s: 12 }) + ball(210, 80, 14, "") + tx(210, 56, b, { s: 12 }) + ln(80, 80, 210, 80, { d: 1, w: 1 }) + dim(80, 128, 210, 128, r, { ly: 146 }), 280, 160);
  // a planet and a point at height h above its surface
  F.planetHeight = (hLabel, RLabel = "R") => svg(`<circle cx="90" cy="100" r="60" fill="#dfe8f5" stroke="#000" stroke-width="1.5"/>` + `<circle cx="90" cy="100" r="2" fill="#000"/>` +
    ln(90, 100, 150, 100) + tx(120, 94, RLabel, { s: 12, i: 1 }) + `<rect x="226" y="93" width="14" height="14" fill="#f2e6cf" stroke="#000" stroke-width="1.2"/>` + dim(150, 120, 233, 120, hLabel, { ly: 138 }), 280, 175);
  // a straight tunnel through the planet's center with an object at fraction f of R from the center
  F.tunnel = f => svg(`<circle cx="140" cy="88" r="72" fill="#dfe8f5" stroke="#000" stroke-width="1.5"/>` + `<rect x="68" y="84" width="144" height="8" fill="#fff" stroke="#000" stroke-width="1"/>` +
    ball(140 + 72 * f, 88, 6) + `<circle cx="140" cy="88" r="2" fill="#000"/>` + dim(140, 112, 140 + 72 * f, 112, it("r"), { ly: 128 }) + dim(140, 172, 212, 172, it("R"), { ly: 166 }), 280, 182);
  // ring held by ropes or vector arrows from a dot (top view): list of [angle deg, length px, label]
  F.vectors = (list, nt) => {
    let g = `<circle cx="140" cy="90" r="5" fill="#000"/>`;
    list.forEach(([a, L, l]) => { const r = a * D2R, x = 140 + L * Math.cos(r), y = 90 - L * Math.sin(r); g += arrow(140, 90, x, y) + tx(x + 14 * Math.cos(r), y - 14 * Math.sin(r) + 4, l, { s: 12 }); });
    return svg(g + note(nt), 280, 182);
  };
  // a car (or truck) with skid marks of length d
  const car = (x, y, w = 70, lab = "") => `<path d="M${x},${y} L${x},${y - 18} L${x + w * 0.22},${y - 18} L${x + w * 0.32},${y - 32} L${x + w * 0.72},${y - 32} L${x + w * 0.85},${y - 18} L${x + w},${y - 18} L${x + w},${y} z" fill="#e8eef8" stroke="#000" stroke-width="1.5"/><circle cx="${x + w * 0.22}" cy="${y}" r="7" fill="#000"/><circle cx="${x + w * 0.8}" cy="${y}" r="7" fill="#000"/>` + (lab ? tx(x + w / 2, y - 6, lab, { s: 11 }) : "");
  const truck = (x, y, lab = "") => `<rect x="${x}" y="${y - 40}" width="100" height="34" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><path d="M${x + 100},${y - 6} L${x + 100},${y - 32} L${x + 122},${y - 32} L${x + 134},${y - 18} L${x + 134},${y - 6} z" fill="#e8eef8" stroke="#000" stroke-width="1.5"/><circle cx="${x + 22}" cy="${y - 6}" r="8" fill="#000"/><circle cx="${x + 112}" cy="${y - 6}" r="8" fill="#000"/>` + (lab ? tx(x + 50, y - 18, lab, { s: 11 }) : "");
  F.skid = d => svg(floor(10, 270, 120) + `<g stroke="#555" stroke-width="3">${ln(30, 117, 190, 117, { w: 3, c: "#777" })}</g>` + car(190, 113) + dim(30, 145, 200, 145, d, { ly: 162 }), 280, 172);
  F.carTruck = (mc, mt, Fl) => svg(floor(10, 270, 130) + car(40, 123, 80) + truck(122, 128) + tx(80, 152, `car, ${mc}`, { s: 11 }) + tx(190, 152, `truck, ${mt}`, { s: 11 }) + tx(140, 172, Fl, { s: 11 }), 280, 180);
  F.truckCrate = (dLabel) => svg(floor(10, 270, 130) + `<rect x="50" y="72" width="22" height="20" fill="#c9a96e" stroke="#000" stroke-width="1.2"/>` + truck(20, 128) +
    arrow(40, 40, 100, 40, { c: BL }) + tx(70, 32, "v", { i: 1, c: BL }) + `<rect x="250" y="100" width="12" height="30" fill="#c33" stroke="#000"/>` + tx(256, 94, "hazard", { s: 10 }) + dim(154, 150, 256, 150, dLabel, { ly: 166 }), 280, 172);
  // sled pulled by a rope at an angle
  F.sled = (m, label, th) => { const r = th * D2R, x0 = 170, y0 = 118, x1 = x0 + 80 * Math.cos(r), y1 = y0 - 80 * Math.sin(r);
    return svg(floor(10, 270, 140) + `<path d="M60,134 L170,134 Q180,134 182,124" fill="none" stroke="#000" stroke-width="2"/><rect x="66" y="100" width="100" height="30" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + tx(116, 120, m, { s: 12 }) +
      ln(x0, y0, x1 - 26 * Math.cos(r), y1 + 26 * Math.sin(r)) + arrow(x1 - 26 * Math.cos(r), y1 + 26 * Math.sin(r), x1, y1) + tx(Math.min(x1, 248), y1 - 8, label, { s: 12 }) +
      ln(x0, y0, x0 + 66, y0, { d: 1, w: 1 }) + `<path d="M${x0 + 30} ${y0} A 30 30 0 0 0 ${x0 + 30 * Math.cos(r)} ${y0 - 30 * Math.sin(r)}" fill="none" stroke="#000"/>` + tx(x0 + 46, y0 - 4, `${th}°`, { s: 11, a: "start" }), 280, 160); };
  // astronaut pushing a satellite
  F.astronaut = (ma, ms) => svg(`<circle cx="70" cy="70" r="12" fill="none" stroke="#000" stroke-width="1.5"/>` + ln(70, 82, 70, 125) + ln(70, 125, 58, 160) + ln(70, 125, 82, 160) + ln(70, 95, 120, 92) + ln(70, 100, 120, 100) + tx(40, 70, ma, { s: 12, a: "end" }) +
    `<rect x="122" y="70" width="70" height="50" fill="#dde3ea" stroke="#000" stroke-width="1.5"/>` + `<rect x="192" y="88" width="60" height="14" fill="#9cb3d1" stroke="#000"/>` + tx(157, 135, ms, { s: 12 }), 280, 170);
  // rope (thick) pulling a block across a floor
  F.cableBlock = (mb, Fl, cable = "cable") => svg(floor(10, 270, 130) + box(30, 90, 70, 40, mb) + `<line x1="100" y1="112" x2="220" y2="112" stroke="#555" stroke-width="5"/>` + tx(160, 100, cable, { s: 11 }) + arrow(220, 112, 270, 112) + tx(246, 102, Fl, { s: 12 }) + tx(140, 160, "negligible friction", { s: 11 }), 280, 172);
  // hanging chain: rope A, block 1, rope B, block 2, pulled up by the hand
  F.ropeChain = (b1, b2) => svg(arrow(140, 40, 140, 6) + tx(150, 22, it("F"), { a: "start", s: 12 }) + `<line x1="140" y1="40" x2="140" y2="78" stroke="#555" stroke-width="4"/>` + tx(150, 62, "rope A", { a: "start", s: 11 }) + box(115, 78, 50, 30, b1) +
    `<line x1="140" y1="108" x2="140" y2="138" stroke="#555" stroke-width="4"/>` + tx(150, 126, "rope B", { a: "start", s: 11 }) + box(115, 138, 50, 30, b2) + arrow(230, 130, 230, 70, { c: BL }) + tx(242, 104, "a", { i: 1, c: BL }), 280, 176);
  // block on a wedge face, horizontal push on the wedge. The face rises to the left, so the normal force on the block points
  // up and to the right: the wedge (and block) must accelerate to the right, so the push is on the wedge's left (vertical) side.
  F.wedge = (th, m1, m2) => { const r = th * D2R, xL = 70, xR = 220, y0 = 140, w = xR - xL, h = Math.min(w * Math.tan(r), 110), xt = xR - h / Math.tan(r);
    const bp = 0.5, bx = xR - bp * (xR - xt), by = y0 - bp * h;
    return svg(floor(10, 270, 140) + `<path d="M${xL},${y0} L${xR},${y0} L${xt},${y0 - h} L${xL},${y0 - h} z" fill="#eee" stroke="#000" stroke-width="1.5"/>` +
      `<g transform="translate(${bx},${by}) rotate(${th})"><rect x="-14" y="-24" width="28" height="24" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/></g>` + tx(bx + 30, by - 14, m1, { s: 12, a: "start" }) + tx(xL + 30, y0 - 14, m2, { s: 12 }) +
      arrow(14, y0 - 20, xL - 2, y0 - 20) + tx(38, y0 - 28, it("F"), { s: 12 }) + `<path d="M${xR - 28} ${y0} A 28 28 0 0 1 ${xR - 28 * Math.cos(r)} ${y0 - 28 * Math.sin(r)}" fill="none" stroke="#000"/>` + tx(xR - 40, y0 - 3, `${th}°`, { s: 11, a: "end" }), 280, 165); };
  // puck sliding onto a rough strip that starts at x = 0
  F.strip = v => svg(`<rect x="110" y="110" width="160" height="12" fill="#c9b79c" stroke="none"/>` + ln(10, 110, 270, 110) + ln(110, 104, 110, 130, { w: 1 }) + tx(110, 144, it("x") + " = 0", { s: 12 }) + tx(190, 140, "rough strip", { s: 11 }) +
    `<ellipse cx="70" cy="102" rx="20" ry="7" fill="#333"/>` + arrow(60, 80, 110, 80, { c: BL }) + tx(85, 72, v, { s: 12, c: BL }) + arrow(120, 160, 180, 160, { w: 1.2 }) + tx(190, 164, it("x"), { s: 12, a: "start" }), 280, 175);
  // launcher barrel with a compressed spring and a ball. A dashed outline above the barrel shows the spring at its natural
  // length; the dimension L marks only the compression (natural length minus compressed length).
  F.barrel = (L) => { const xs = 110, xn = 170;   // compressed end, natural-length end
    return svg(tx(xn + 6, 38, "natural length", { s: 11, a: "start" }) + ln(30, 26, 30, 46, { w: 2, c: "#888" }) + spring(30, 36, xn, 36, 8, { d: 1, c: "#666" }) +
      `<rect x="30" y="70" width="210" height="40" fill="#f4f4f4" stroke="#000" stroke-width="1.5"/>` + ln(30, 70, 30, 110, { w: 4 }) + spring(30, 90, xs, 90, 8) + ball(xs + 14, 90, 13) +
      tx(30, 64, "compressed spring", { s: 11, a: "start" }) +
      ln(xn, 40, xn, 140, { d: 1, w: 1, c: "#666" }) + ln(xs, 92, xs, 140, { d: 1, w: 1, c: "#666" }) + dim(xs, 134, xn, 134, L, { ly: 152 }), 280, 165); };
  // boat with a person who walks forward
  F.boat = (m, M, d) => svg(`<path d="M20,110 L260,110" stroke="#7aa6d6" stroke-width="2"/><path d="M40,100 L240,100 L220,125 L60,125 z" fill="#c9a96e" stroke="#000" stroke-width="1.5"/>` + tx(150, 118, M, { s: 11 }) +
    `<circle cx="70" cy="62" r="8" fill="none" stroke="#000" stroke-width="1.5"/>` + ln(70, 70, 70, 88) + ln(70, 88, 62, 100) + ln(70, 88, 78, 100) + tx(70, 46, m, { s: 11 }) + dim(70, 30, 70 + 140, 30, d, { ly: 22 }) + tx(232, 80, "front", { s: 11 }), 280, 140);
  // nonuniform rod along x
  F.rod = (Lr, lam) => svg(`<defs><linearGradient id="rodg"><stop offset="0" stop-color="#f2e6cf"/><stop offset="1" stop-color="#a07a3c"/></linearGradient></defs><rect x="40" y="70" width="200" height="16" fill="url(#rodg)" stroke="#000" stroke-width="1.5"/>` +
    tx(40, 110, "0", { s: 12 }) + tx(240, 110, `${Lr} m`, { s: 12 }) + tx(140, 58, lam, { s: 12 }) + arrow(40, 130, 260, 130, { w: 1.2 }) + tx(266, 134, it("x"), { s: 12, a: "start" }), 280, 150);
  // point masses on an x-y grid: [x, y, label] in m; ext = axis extent
  F.points = (pts, ext) => { const X = x => 50 + x / (ext + 1) * 200, Y = y => 140 - y / (ext + 1) * 115;
    let g = arrow(50, 140, 262, 140, { w: 1.2 }) + arrow(50, 140, 50, 18, { w: 1.2 }) + tx(270, 158, it("x") + " (m)", { s: 11, a: "end" }) + tx(58, 22, it("y") + " (m)", { s: 11, a: "start" });
    for (let k = 1; k <= ext; k++) g += ln(X(k), 137, X(k), 143, { w: 1 }) + tx(X(k), 156, k, { s: 10 }) + ln(47, Y(k), 53, Y(k), { w: 1 }) + tx(37, Y(k) + 4, k, { s: 10, a: "end" });
    pts.forEach(([x, y, l]) => { g += ball(X(x), Y(y), 7) + tx(X(x) + 11, Y(y) - (y ? -4 : 10), l, { s: 11, a: "start" }); });
    return svg(g, 280, 165); };
  // force-time graph for a force that fades linearly to zero
  F.fadeGraph = H.graph;

  window.APC2_FIG = F;
})();
