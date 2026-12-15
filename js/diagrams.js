// Small labeled SVG diagrams for the practice problems. Each returns an SVG string.
// Shown to the right of the problem statement. Diagrams show the setup only, never an answer.
(function () {
  const W = 280, H = 180;
  const svg = (body, w = W, h = H) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker>
    <marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1a4fb0"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000" stroke-linecap="round">${body}</g></svg>`;
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.i ? ' font-style="italic"' : ""}${o.c ? ` fill="${o.c}"` : ""}${o.s ? ` font-size="${o.s}"` : ""}>${s}</text>`;
  const line = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.arrow ? ` marker-end="url(#${o.c ? "ahb" : "ah"})"` : ""}/>`;
  const arrow = (x1, y1, x2, y2, o = {}) => line(x1, y1, x2, y2, { ...o, arrow: true, w: o.w || 2 });
  // Riley 12-10: a distance is a dimension line (end bars, no arrowheads); arrows mean velocity or force
  const dim = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 6, ny = (x2 - x1) / L * 6;
    return `<g stroke="#555" stroke-width="1.2"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}"/><line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}"/></g>`; };
  const box = (x, y, w, h, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>${label ? t(x + w / 2, y + h / 2 + 4, label, { s: 12 }) : ""}`;
  const ground = (x1, x2, y) => line(x1, y, x2, y) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => line(x1 + 6 + k * 12, y, x1 + k * 12, y + 6, { w: 1 })).join("");
  const arc = (cx, cy, r, a0, a1) => {   // angles in degrees, counterclockwise from +x (screen y flipped)
    const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `<path d="M${x0},${y0} A${r},${r} 0 0 0 ${x1},${y1}" fill="none" stroke="#000" stroke-width="1.2"/>`;
  };
  const ang = th => `<tspan font-style="italic">θ</tspan> = ${th}°`;

  const D = {};
  const kg = m => typeof m === "number" ? `${m} kg` : m;   // a number is a mass; a string ("box", "35 N") is shown as is
  const fl = (sub, F) => `F<tspan baseline-shift="sub" font-size="9">${sub}</tspan>${F == null ? "" : F === "?" ? " = ?" : ` = ${F} N`}`;

  // object at rest on a table, a hand pushing down or pulling up
  D.normal = ({ m, F, dir, scale, m2, wall }) => {
    const hl = `F<tspan baseline-shift="sub" font-size="9">hand</tspan>${F === "?" ? "" : ` = ${F} N`}`;
    if (wall) return svg(line(220, 20, 220, 170, { w: 3 }) + Array.from({ length: 12 }, (_, k) => line(220, 26 + k * 12, 228, 20 + k * 12, { w: 1 })).join("") +
      box(196, 70, 24, 60, "") + t(190, 145, kg(m), { s: 12, a: "end" }) + arrow(110, 100, 194, 100) + t(150, 90, `F<tspan baseline-shift="sub" font-size="9">P</tspan> = ${F} N`) + t(150, 172, "at rest", { s: 12 }));
    if (m2) return svg(ground(20, 260, 150) + box(95, 100, 90, 50, kg(m)) + box(115, 72, 50, 28, kg(m2)) + t(140, 172, "at rest", { s: 12 }));
    const base = scale ? `<rect x="85" y="140" width="110" height="14" fill="#ccc" stroke="#000"/>` + t(140, 172, "scale", { s: 11 }) + ground(20, 260, 154)
      : line(40, 140, 240, 140, { w: 3 }) + line(60, 140, 60, 175, { w: 3 }) + line(220, 140, 220, 175, { w: 3 }) + t(140, 165, "at rest", { s: 12 });
    return svg(base + box(105, 95, 70, 45, kg(m)) +
      (dir === "down" ? arrow(140, 40, 140, 92) + t(158, 60, hl, { a: "start" }) : dir === "up" ? arrow(140, 94, 140, 40) + t(158, 55, hl, { a: "start" }) : ""));
  };

  // box pulled by a rope, horizontal (th = 0) or at an angle above the horizontal
  D.pull = ({ m, F, th = 0, mu, push = false, sub, thl, note }) => {
    const muT = mu == null ? (note ? t(115, 172, note, { s: 12 }) : "") : t(115, 172, `<tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu}`);
    if (push) {   // handle pushing on the back of the box, angled th below the horizontal
      const r = th * Math.PI / 180, xe = 70, ye = th ? 112 : 125, L = th ? 68 : 55, xs = xe - L * Math.cos(r), ys = ye - L * Math.sin(r);
      return svg(ground(10, 270, 150) + box(70, 100, 90, 50, kg(m)) +
        arrow(xs, ys, xe - 1, ye - (th ? 1 : 0)) + t(Math.max(xs, 40), ys - 8, fl(sub || "P", F)) +
        (th ? line(xe, ye, xe - 70, ye, { d: 1, w: 1 }) + arc(xe, ye, 30, 180 - th, 180) + t(xe - 46, ye - 4, thl || `${th}°`, { s: 11 }) : "") + muT);
    }
    const x0 = 160, y0 = th ? 112 : 125, len = 85, r = th * Math.PI / 180;
    const x1 = x0 + len * Math.cos(r), y1 = y0 - len * Math.sin(r);
    return svg(ground(10, 270, 150) + box(70, 100, 90, 50, kg(m)) +
      line(x0, y0, x1, y1) + arrow(x1 - 30 * Math.cos(r), y1 + 30 * Math.sin(r), x1 + 2 * Math.cos(r), y1 - 2 * Math.sin(r)) +
      t(Math.min(x1, 230), y1 - 10, fl(sub || "T", F)) +
      (th ? line(x0, y0, x0 + 70, y0, { d: 1, w: 1 }) + arc(x0, y0, 32, 0, th) + t(x0 + 52, y0 - 6, thl || `${th}°`, { s: 12 }) : "") + muT);
  };

  // person on a scale in an elevator; v shows which way it moves
  D.elevator = ({ m, moving, acc }) => svg(
    `<rect x="80" y="15" width="120" height="155" fill="#f7f7f7" stroke="#000" stroke-width="2"/>` + line(140, 0, 140, 15, { w: 2 }) +
    `<rect x="110" y="152" width="60" height="10" fill="#ccc" stroke="#000"/>` + t(174, 161, "scale", { a: "start", s: 11 }) +
    `<circle cx="140" cy="62" r="11" fill="none" stroke="#000" stroke-width="1.5"/>` + line(140, 73, 140, 118) + line(140, 118, 128, 150) + line(140, 118, 152, 150) + line(140, 88, 122, 105) + line(140, 88, 158, 105) +
    (m != null ? t(140, 40, kg(m), { s: 12 }) : "") +
    ((acc || moving) === "up" ? arrow(235, 120, 235, 50, { c: "#1a4fb0" }) : arrow(235, 50, 235, 120, { c: "#1a4fb0" })) + t(250, 90, acc ? "a" : "v", { i: 1, c: "#1a4fb0" }) +
    (acc ? t(240, 140, "accelerating", { s: 11, c: "#1a4fb0" }) + t(240, 153, acc, { s: 11, c: "#1a4fb0" }) : t(235, 145, `moving ${moving}`, { s: 11, c: "#1a4fb0" })));

  // ramp at angle th with a block near the top; d along the slope; optional mu
  D.ramp = ({ m, th, d, mu, vi = 0, up = false, thl, nomu = false, push }) => {
    const r = th * Math.PI / 180, x0 = 25, y0 = 155;
    const Ls = Math.min(240 / Math.cos(r), 130 / Math.sin(r));   // slope length that fits
    const xt = x0 + Ls * Math.cos(r), yt = y0 - Ls * Math.sin(r);
    // block and distance arrow are drawn on a flat line, then rotated up to the slope
    const bpos = up ? Math.min(Math.max(Ls * 0.42, (vi ? 42 : 0) / Math.sin(r) - 17), Ls - 100) : Ls - 75;   // room under the block for the v_i arrow
    // Riley 12-10: v_i goes under the block (inside the ramp); on very shallow or steep ramps there is no room, so it goes above the block
    const vb = vi && th <= 50 && (bpos + 17) * Math.sin(r) >= 40, va = vi && !vb, dg = va ? 10 : 4, dy = va ? 58 : 34;
    const onSlope = `<g transform="rotate(${-th} ${x0} ${y0})">
      <rect x="${x0 + bpos}" y="${y0 - 26}" width="34" height="26" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>
      ${d ? (up ? dim(x0 + bpos + 34 + dg, y0 - dy, x0 + Ls - 10, y0 - dy) + `<text x="${x0 + (bpos + 34 + dg + Ls - 10) / 2}" y="${y0 - dy - 6}" text-anchor="middle" font-size="12">${typeof d === "string" ? d : d + " m"}</text>`
        : dim(x0 + bpos - dg, y0 - dy, x0 + bpos - 90, y0 - dy) + `<text x="${x0 + bpos - 47}" y="${y0 - dy - 6}" text-anchor="middle" font-size="12">${typeof d === "string" ? d : d + " m"}</text>`) : ""}
      ${push ? arrow(x0 + bpos - 48, y0 - 13, x0 + bpos - 2, y0 - 13) + `<text x="${x0 + bpos - 25}" y="${y0 - 19}" text-anchor="middle" font-size="12">${push}</text>` : ""}
      <!-- Riley 12-10: velocity arrow sits under the block (inside the ramp), blue, so it is not read as a force -->
      ${vi ? (() => { const ya = vb ? y0 + 13 : y0 - 36, yl = vb ? y0 + 29 : y0 - 43;
        const e0 = vb ? -5 : 1, e1 = vb ? 39 : 33, fs = vb ? 11 : 10;   // above the block: a shorter arrow and smaller label so it stays clear of the mass label
        return (up ? arrow(x0 + bpos + e0, ya, x0 + bpos + e1, ya, { c: "#1a4fb0" }) : arrow(x0 + bpos + e1, ya, x0 + bpos + e0, ya, { c: "#1a4fb0" })) + `<text x="${x0 + bpos + 17}" y="${yl}" text-anchor="middle" font-size="${fs}" fill="#1a4fb0">v<tspan baseline-shift="sub" font-size="8">i</tspan> = ${vi} m/s</text>`; })() : ""}
    </g>`;
    const mx = x0 + (bpos + 17) * Math.cos(r) - (va ? 64 : 40) * Math.sin(r), my = y0 - (bpos + 17) * Math.sin(r) - (va ? 64 : 40) * Math.cos(r);
    const lx = Math.max(50, 18 / Math.tan(r));   // angle label clear of the slope on shallow ramps
    return svg(`<path d="M${x0},${y0} L${xt},${y0} L${xt},${yt} z" fill="#eee" stroke="#000" stroke-width="1.5"/>` + onSlope +
      arc(x0, y0, 36, 0, th) + t(x0 + lx, y0 - 5, thl || `${th}°`, { a: "start", s: 12 }) + t(mx, my, kg(m), { s: 12 }) +
      t(xt - 40, y0 + 18, nomu ? "" : mu ? `<tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu}` : "no friction", { s: 12 }), W, 180);
  };

  // cart on a level track, string over a pulley to a hanging mass
  D.cartHanger = ({ m1, m2 }) => svg(
    // Riley 12-10: a real table (top + two legs) and one unbroken string over the top of the pulley
    `<rect x="20" y="80" width="200" height="9" fill="#ddd" stroke="#000"/>` + line(34, 89, 34, 175, { w: 3 }) + line(186, 89, 186, 175, { w: 3 }) +
    box(60, 50, 70, 30, `m₁ = ${m1} kg`) +
    line(220, 82, 229, 73, { w: 2.5 }) + `<path d="M130,65 L229,65 A8,8 0 0 1 237,73 L237,118" fill="none" stroke="#000" stroke-width="1.5"/>` +
    `<circle cx="229" cy="73" r="8" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="229" cy="73" r="1.5" fill="#000"/>` +
    box(217, 118, 40, 34, "") + t(268, 172, `m₂ = ${m2} kg`, { a: "end", s: 12 }) +
    arrow(70, 30, 120, 30, { c: "#1a4fb0" }) + t(95, 22, "+", { c: "#1a4fb0" }) + arrow(270, 110, 270, 150, { c: "#1a4fb0" }) + t(270, 102, "+", { c: "#1a4fb0" }) +
    t(150, 110, "frictionless", { s: 11 }));

  // ---------- Unit 2 ----------
  // launch from a height h with speed v at angle th (0 = horizontal); landing marked "?" unless given
  D.launch = ({ h = 0, hl = null, v, th = 0, x = null, vLabel = null }) => {
    const gx = h ? 90 : 30, gy = 160, top = h ? Math.max(40, gy - Math.min(110, 30 + h * 2.5)) : gy;
    const r = th * Math.PI / 180;
    let path = "";
    for (let k = 0; k <= 30; k++) {   // schematic parabola from the launch point to the ground
      const s = k / 30, X = gx + s * 170, Y = top - (th ? 4 * 55 * Math.sin(r) * s * (1 - s) * (h ? 0.7 : 1) : 0) + (gy - top) * (h ? s * s : 0);
      path += `${k ? "L" : "M"}${X.toFixed(1)},${Math.min(gy, Y).toFixed(1)} `;
    }
    return svg((h ? `<rect x="10" y="${top}" width="${gx - 10}" height="${gy - top}" fill="#e6e6e6" stroke="#000" stroke-width="1.5"/>` +
        arrow(22, top + 4, 22, gy - 2, { w: 1.2 }) + arrow(22, gy - 4, 22, top + 2, { w: 1.2 }) + t(40, (top + gy) / 2 + 4, hl === "?" ? "h = ?" : `${hl || h} m`, { a: "start", s: 12 }) : "") +
      ground(0, 280, gy) + `<path d="${path}" fill="none" stroke="#888" stroke-width="1.3" stroke-dasharray="5 4"/>` +
      `<circle cx="${gx}" cy="${top}" r="5" fill="#000"/>` +
      arrow(gx, top, gx + 50 * Math.cos(r), top - 50 * Math.sin(r), { c: "#1a4fb0" }) +
      (th < 0 ? t(gx + 50 * Math.cos(r) - 2, top - 50 * Math.sin(r) + 18, vLabel || `${v} m/s`, { a: "end", c: "#1a4fb0", s: 12 }) : t(gx + 55 * Math.cos(r) + 6, top - 50 * Math.sin(r) - 6, vLabel || `${v} m/s`, { a: "start", c: "#1a4fb0", s: 12 })) +
      (th ? line(gx, top, gx + (th < 0 ? 58 : 45), top, { d: 1, w: 1 }) + (th < 0 ? arc(gx, top, 24, th, 0) + t(gx + 61, top + 4, `${-th}°`, { a: "start", s: 11 }) : arc(gx, top, 24, 0, th) + t(gx + 38, top - 4, `${th}°`, { s: 11 })) : "") +
      (x !== null ? arrow(gx, gy + 14, gx + 170, gy + 14, { w: 1.2 }) + t(gx + 85, gy + 28, x, { s: 12 }) : t(gx + 170, gy - 8, "?", { s: 14 })), W, 195);
  };

  // two perpendicular displacement / velocity vectors tip to tail, resultant dashed
  D.tipTail = ({ a, b, aLabel, bLabel, aDir = "E", bDir = "N" }) => {
    const sx = 40, sy = 150, A = 150, B = 100;
    const ex = { E: 1, W: -1 }[aDir] || 1, ny = { N: -1, S: 1 }[bDir] || -1;
    const x0 = aDir === "W" ? 220 : sx, y0 = bDir === "S" ? 40 : sy;
    return svg(arrow(x0, y0, x0 + ex * A, y0) + t(x0 + ex * A / 2, y0 + (bDir === "S" ? -8 : 18), aLabel, { s: 12 }) +
      arrow(x0 + ex * A, y0, x0 + ex * A, y0 + ny * B) + t(x0 + ex * A + ex * 10, y0 + ny * B / 2, bLabel, { a: ex > 0 ? "start" : "end", s: 12 }) +
      line(x0, y0, x0 + ex * A, y0 + ny * B, { d: 1, c: "#1a4fb0" }) + t(x0 + ex * A / 2 - ex * 16, y0 + ny * B / 2 - 6, "R = ?", { c: "#1a4fb0", s: 12 }));
  };

  // one vector at an angle from the +x axis with its dashed components
  D.vector = ({ mag, th, label }) => {
    const ox = 60, oy = th < 0 ? 45 : 150, L = 150, r = th * Math.PI / 180, x = ox + L * Math.cos(r), y = oy - L * Math.sin(r);
    return svg(arrow(ox - 20, oy, 260, oy, { w: 1 }) + (th < 0 ? arrow(ox, 175, ox, 15, { w: 1 }) : arrow(ox, oy + 15, ox, 15, { w: 1 })) + t(266, oy + 4, "x", { a: "start", i: 1 }) + t(ox, 12, "y", { i: 1 }) +
      arrow(ox, oy, x, y, { w: 2.5 }) + line(x, oy, x, y, { d: 1, c: "#1a4fb0" }) + line(ox, oy, x, oy, { d: 1, c: "#1a4fb0" }) +
      (th < 0 ? arc(ox, oy, 30, th, 0) + t(ox + 40, oy - 6, `${-th}°`, { s: 12 }) : arc(ox, oy, 30, 0, th) + t(ox + 44, oy - 8, `${th}°`, { s: 12 })) + (th < 0 ? t((ox + x) / 2 - 6, (oy + y) / 2 + 24, label || `${mag}`, { a: "end", s: 12 }) : t((ox + x) / 2 - 10, (oy + y) / 2 - 10, label || `${mag}`, { a: "end", s: 12 })));
  };

  // river crossing: boat heading straight across, current downstream
  D.river = ({ vb, vr, w }) => svg(
    `<rect x="0" y="40" width="280" height="100" fill="#dcecf7"/>` + line(0, 40, 280, 40, { w: 2 }) + line(0, 140, 280, 140, { w: 2 }) +
    arrow(80, 132, 80, 60) + t(88, 96, typeof vb === "number" ? `${vb} m/s` : vb, { a: "start", s: 12 }) + t(88, 110, "boat", { a: "start", s: 11 }) +
    arrow(170, 90, 250, 90, { c: "#1a4fb0" }) + t(210, 82, vr === "?" ? "current = ?" : typeof vr === "number" ? `${vr} m/s current` : vr, { c: "#1a4fb0", s: 12 }) +
    (w ? arrow(20, 138, 20, 42, { w: 1 }) + arrow(20, 42, 20, 138, { w: 1 }) + t(30, 30, `${w} m wide`, { a: "start", s: 12 }) : ""));


  // ---------- Unit 1 (1D motion) ----------
  // car or runner on a straight road: start and end positions, v_i arrow, a arrow
  D.road = ({ who = "car", vi = null, vf = null, a = null, dx = null, tm = null, left = false }) => {
    const car = x => `<rect x="${x - 22}" y="98" width="44" height="18" rx="4" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><circle cx="${x - 12}" cy="118" r="5" fill="#000"/><circle cx="${x + 12}" cy="118" r="5" fill="#000"/>`;
    const S = left ? 235 : 45, E = left ? 45 : 235, dir = left ? -1 : 1;
    return svg(line(0, 123, 280, 123, { w: 2 }) + car(45) + car(235) + t(S, 140, "start", { s: 11 }) + t(E, 140, "end", { s: 11 }) +
      (vi !== null ? arrow(S, 80, S + dir * 50, 80, { c: "#1a4fb0" }) + t(S, 70, `v<tspan baseline-shift="sub" font-size="9">i</tspan> = ${vi}`, { a: left ? "end" : "start", c: "#1a4fb0", s: 12 }) : "") +
      (vf !== null ? arrow(E, 80, vf === 0 ? E + dir : E + dir * 40, 80, { c: "#1a4fb0" }) + t(left ? 10 : 270, 70, `v<tspan baseline-shift="sub" font-size="9">f</tspan> = ${vf}`, { a: left ? "start" : "end", c: "#1a4fb0", s: 12 }) : "") +
      (a !== null ? t(140, 40, `a = ${a}`, { s: 12 }) : "") + (tm !== null ? t(140, 60, `t = ${tm}`, { s: 12 }) : "") +
      (left ? arrow(250, 32, 270, 32, { w: 1.2 }) + t(244, 36, "+", { a: "end", s: 13 }) : "") +
      (dx !== null ? arrow(45, 158, 235, 158, { w: 1.2 }) + arrow(235, 158, 45, 158, { w: 1.2 }) + t(140, 175, dx, { s: 12 }) : ""), W, 185);
  };
  // dropped (v = 0) or thrown straight up from a height; up is +
  D.vertical = ({ h = 0, v = null, up = false, down = false, label = null }) => {
    const gy = 165, top = h ? 45 : 120;
    return svg(ground(0, 280, gy) + (h ? `<rect x="20" y="${top + 6}" width="80" height="${gy - top - 6}" fill="#e6e6e6" stroke="#000" stroke-width="1.5"/>` +
        arrow(110, top + 6, 110, gy - 2, { w: 1.2 }) + arrow(110, gy - 2, 110, top + 8, { w: 1.2 }) + t(118, (top + gy) / 2 + 4, `${h} m`, { a: "start", s: 12 }) : "") +
      `<circle cx="${h ? 70 : 140}" cy="${top}" r="6" fill="#000"/>` +
      (up ? arrow(h ? 70 : 140, top - 8, h ? 70 : 140, top - 42, { c: "#1a4fb0" }) + t((h ? 70 : 140) + 10, top - 28, label || `${v} m/s`, { a: "start", c: "#1a4fb0", s: 12 })
          : down ? arrow(h ? 70 : 140, top + 8, h ? 70 : 140, top + 40, { c: "#1a4fb0" }) + t((h ? 70 : 140) - 8, top + 30, label || `${v} m/s`, { a: "end", c: "#1a4fb0", s: 12 })
          : t((h ? 70 : 140) + 12, top - 6, label || "dropped from rest", { a: "start", s: 11 })) +
      arrow(250, 60, 250, 25, { w: 1.2 }) + t(258, 40, "+", { a: "start", s: 13 }), W, 185);
  };
  // velocity-time graph through the points pts [[t, v], ...]
  // any straight-segment motion graph. ylab: axis label (default v), seg: letter each segment A, B, C...
  D.vt = ({ pts, ylab = "v (m/s)", seg = false }) => {
    const tMax = pts[pts.length - 1][0], vMax = Math.max(1, ...pts.map(p => p[1])), vMin = Math.min(0, ...pts.map(p => p[1]));
    const ox = 45, top = 22, bot = 160, wpx = 210, oy = top + (bot - top) * vMax / (vMax - vMin);
    const X = tt => ox + tt / tMax * wpx, Y = v => oy - v / (vMax - vMin) * (bot - top);
    const grid = pts.map(([tt, v], k) => (k && pts[k - 1][0] === tt ? "" : tt ? line(X(tt), vMin < 0 ? bot + 4 : oy, X(tt), Y(v), { d: 1, w: 0.8, c: "#999" }) + t(X(tt), vMin < 0 ? bot + 16 : oy + 15, tt, { s: 11 }) : t(X(tt), vMin < 0 ? bot + 16 : oy + 15, 0, { s: 11 })) +
      (v ? line(ox, Y(v), X(tt), Y(v), { d: 1, w: 0.8, c: "#999" }) + t(ox - 6, Y(v) + 4, v, { a: "end", s: 11 }) : "")).join("");
    return svg(grid + arrow(ox, oy, ox + wpx + 15, oy, { w: 1.2 }) + line(ox, bot + 4, ox, oy) + arrow(ox, oy, ox, 12, { w: 1.2 }) +
      `<polyline points="${pts.map(([tt, v]) => `${X(tt)},${Y(v)}`).join(" ")}" fill="none" stroke="#1a4fb0" stroke-width="2.5"/>` +
      (seg ? pts.slice(1).map(([tt, v], k) => { const [t0, v0] = pts[k], my = Math.min(Y(v), Y(v0)); const dx = Y(v) < Y(v0) - 1 ? -12 : Y(v) > Y(v0) + 1 ? 12 : 0; return t((X(t0) + X(tt)) / 2 + dx, (Y(v) + Y(v0)) / 2 + (!dx && Y(v) < top + 14 ? 17 : -8), "ABCDEFG"[k], { s: 13, c: "#a23b16" }); }).join("") : "") +
      t(ox + wpx + 14, oy - 6, "t (s)", { a: "end", s: 11 }) + t(ox + 6, 12, ylab, { a: "start", s: 11 }), W, 185);
  };
  // general motion graph (Riley 12-08: curved x-t graphs). pts may be dense samples; tick labels only at ticks (times) and yt (values).
  // small: thumbnail for answer choices.
  D.mg = ({ pts, ylab, ticks = [], yt = [], small = false, color = "#1a4fb0", yr, nolabels = false }) => {
    const tMax = pts[pts.length - 1][0];
    let lo = Math.min(0, ...pts.map(p => p[1]), ...yt), hi = Math.max(1, ...pts.map(p => p[1]), ...yt);
    if (yr) [lo, hi] = yr;
    if (hi - lo < 2) hi = lo + 2;
    const ox = small ? 34 : 45, top = small ? 16 : 22, bot = small ? 112 : 160, wpx = small ? 160 : 210, oy = top + (bot - top) * hi / (hi - lo);
    const X = tt => ox + tt / tMax * wpx, Y = v => oy - v / (hi - lo) * (bot - top), fs = small ? 10 : 11;
    const g = ticks.map(tt => (tt ? line(X(tt), top, X(tt), bot, { d: 1, w: 0.7, c: "#bbb" }) : "") + (nolabels ? "" : t(X(tt), (lo < 0 ? bot : oy) + 13, tt, { s: fs }))).join("") +
      yt.filter(v => v).map(v => line(ox, Y(v), ox + wpx, Y(v), { d: 1, w: 0.7, c: "#bbb" }) + t(ox - 5, Y(v) + 4, v, { a: "end", s: fs })).join("");
    return svg(g + arrow(ox, oy, ox + wpx + 12, oy, { w: 1.2 }) + line(ox, bot + 2, ox, oy) + arrow(ox, oy, ox, top - 8, { w: 1.2 }) +
      `<polyline points="${pts.map(([tt, v]) => `${X(tt).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
      t(ox + wpx + 12, oy - 6, "t (s)", { a: "end", s: fs }) + t(ox + 6, top - 6, ylab, { a: "start", s: fs }), small ? 215 : W, small ? 130 : 185);
  };
  // out-and-back trip on a number line: east d1, then west d2
  D.walk = ({ d1, d2 }) => {
    const span = Math.max(d1, d2), s = 200 / span, x0 = 40 + Math.max(0, d2 - d1) * s, xa = x0 + d1 * s, xb = xa - d2 * s;
    return svg(arrow(10, 140, 275, 140, { w: 1.2 }) + t(272, 158, "+ (east)", { a: "end", s: 11 }) + line(x0, 134, x0, 146) + t(x0, 160, "start", { s: 11 }) +
      arrow(x0, 90, xa, 90) + t((x0 + xa) / 2, 80, `${d1} m east`, { s: 12 }) +
      arrow(xa, 115, xb, 115, { c: "#1a4fb0" }) + t((xa + xb) / 2, 108, `${d2} m west`, { c: "#1a4fb0", s: 12 }), W, 175);
  };

  // compass axes with one vector; the angle arc runs from the reference direction (E/N/W/S) to the vector
  D.compass = ({ std, ref, label, th }) => {
    const cx = 140, cy = 100, L = 75, r = std * Math.PI / 180, x = cx + L * Math.cos(r), y = cy - L * Math.sin(r);
    const refA = { E: 0, N: 90, W: 180, S: 270 }[ref];
    let a0 = refA, a1 = std; if (((a1 - a0 + 360) % 360) > 180) [a0, a1] = [a1, a0];
    const mid = (a0 + ((a1 - a0 + 360) % 360) / 2) * Math.PI / 180;
    return svg(line(cx - 95, cy, cx + 95, cy, { w: 1 }) + line(cx, cy - 85, cx, cy + 85, { w: 1 }) +
      t(cx + 104, cy + 4, "E", { s: 12 }) + t(cx - 104, cy + 4, "W", { s: 12 }) + t(cx, cy - 89, "N", { s: 12 }) + t(cx, cy + 97, "S", { s: 12 }) +
      line(x, cy, x, y, { d: 1, c: "#1a4fb0" }) + line(cx, cy, x, cy, { d: 1, c: "#1a4fb0" }) + arrow(cx, cy, x, y, { w: 2.5 }) +
      arc(cx, cy, 28, a0, a0 + ((a1 - a0 + 360) % 360)) + t(cx + 42 * Math.cos(mid), cy - 42 * Math.sin(mid) + 4, `${th}°`, { s: 11 }) +
      t(x + (Math.cos(r) > 0 ? 6 : -6), y + (Math.sin(r) > 0 ? -6 : 14), label, { a: Math.cos(r) > 0 ? "start" : "end", s: 12 }), W, 200);
  };


  // ---------- setups for the multiple choice practice (Riley 12-08: hard-to-picture setups get a diagram) ----------
  const ceiling = (x1, x2, y) => line(x1, y, x2, y, { w: 2 }) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => line(x1 + k * 12, y, x1 + 6 + k * 12, y - 6, { w: 1 })).join("");
  const wallL = (x, y1, y2) => line(x, y1, x, y2, { w: 3 }) + Array.from({ length: Math.floor((y2 - y1) / 12) }, (_, k) => line(x, y1 + 6 + k * 12, x - 8, y1 + k * 12, { w: 1 })).join("");
  const pulley = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="1.8" fill="#000"/>`;
  const scaleBox = (x, y) => `<rect x="${x}" y="${y - 10}" width="46" height="20" rx="3" fill="#e8eef8" stroke="#000" stroke-width="1.5"/>` + line(x + 10, y, x + 36, y, { w: 1 }) + t(x + 23, y - 15, "scale", { s: 11 });
  const weight = (cx, y, lab) => `<rect x="${cx - 18}" y="${y}" width="36" height="30" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + t(cx, y + 20, lab, { s: 12 });
  // block hanging from a rope tied to the ceiling
  D.hang = ({ m, T }) => svg(ceiling(90, 190, 20) + line(140, 20, 140, 95) + box(110, 95, 60, 40, kg(m)) + (T != null ? t(150, 62, fl("T", T), { a: "start", s: 12 }) : "") +
    arrow(240, 120, 240, 80, { w: 1.2, c: "#1a4fb0" }) + t(248, 104, "+", { a: "start", c: "#1a4fb0" }), W, 160);
  // spring scale: wall on the left (wall) or a second hanging weight, string over a pulley at the table edge
  D.spring = ({ W: w, wall = true }) => {
    const tbl = `<rect x="${wall ? 30 : 40}" y="70" width="${wall ? 200 : 200}" height="10" fill="#ddd" stroke="#000"/>`;
    if (wall) return svg(wallL(20, 20, 175) + tbl + line(20, 55, 112, 55) + scaleBox(112, 55) + line(158, 55, 236, 55) + pulley(236, 64) +
      line(245, 64, 245, 110) + weight(245, 110, `${w} N`), W, 180);
    return svg(tbl + pulley(34, 64) + pulley(246, 64) + line(34, 55, 117, 55) + scaleBox(117, 55) + line(163, 55, 246, 55) +
      line(25, 64, 25, 110) + weight(25, 110, `${w} N`) + line(255, 64, 255, 110) + weight(255, 110, `${w} N`), W, 180);
  };
  // two objects tied by a string on a level surface, pulled to the right on the front one
  D.train = ({ back, front, F, what = "block", note = "frictionless" }) => {
    const obj = (x, lab) => what === "cart" ? `<rect x="${x}" y="104" width="74" height="30" rx="3" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><circle cx="${x + 16}" cy="140" r="6" fill="#000"/><circle cx="${x + 58}" cy="140" r="6" fill="#000"/>` + t(x + 37, 124, lab, { s: 12 })
      : what === "sled" ? `<path d="M${x},134 L${x + 78},134 Q${x + 86},134 ${x + 86},126" fill="none" stroke="#000" stroke-width="2"/><rect x="${x + 4}" y="104" width="70" height="26" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + t(x + 39, 122, lab, { s: 12 })
      : box(x, 100, 74, 46, lab);
    return svg(ground(5, 275, 146) + obj(20, kg(back)) + line(96, 118, 140, 118) + obj(140, kg(front)) + arrow(216, 118, 268, 118) + t(242, 106, F == null ? "F" : F === "F" ? "<tspan font-style=\"italic\">F</tspan>" : `${F} N`, { s: 12 }) +
      t(118, 110, "string", { s: 10 }) + (note ? t(140, 170, note, { s: 12 }) : ""), W, 180);
  };
  // book on top of a box, rope pulls the box right on a frictionless floor (setup only: no friction arrows)
  D.stacked = () => svg(ground(5, 275, 146) + box(50, 96, 120, 50, "box") + box(78, 70, 64, 26, "book") +
    line(170, 121, 228, 121) + arrow(228, 121, 266, 121) + t(214, 112, "rope", { s: 11 }) +
    arrow(60, 40, 120, 40, { c: "#1a4fb0" }) + t(132, 44, "a", { i: 1, c: "#1a4fb0", a: "start" }) + t(140, 170, "frictionless floor", { s: 12 }), W, 180);
  // two identical tables: A rolls off at vA, B rolls off slower (or is dropped from rest)
  D.twoTables = ({ drop = false }) => {
    const tbl = (x, lab) => `<rect x="${x}" y="60" width="70" height="10" fill="#ddd" stroke="#000"/>` + line(x + 8, 70, x + 8, 160, { w: 3 }) + line(x + 62, 70, x + 62, 160, { w: 3 }) + `<circle cx="${x + 64}" cy="53" r="6" fill="#000"/>` + t(x + 30, 48, lab, { s: 13 });
    return svg(ground(0, 280, 160) + tbl(10, "A") + arrow(80, 53, 122, 53, { c: "#1a4fb0" }) + (drop ? "" : t(102, 44, "fast", { s: 11, c: "#1a4fb0" })) +
      tbl(150, "B") + (drop ? t(222, 36, "dropped", { s: 11 }) : arrow(220, 53, 240, 53, { c: "#1a4fb0" }) + t(232, 44, "slow", { s: 11, c: "#1a4fb0" })) + t(140, 178, "same height", { s: 11 }), W, 185);
  };
  // plane flying right with a package just released below it; optional island ahead
  D.plane = ({ island = false }) => svg(
    `<path d="M40,50 L150,50 Q165,50 165,58 Q165,64 150,64 L40,64 Z" fill="#e8eef8" stroke="#000" stroke-width="1.5"/><path d="M40,50 L30,32 L48,32 L62,50" fill="#e8eef8" stroke="#000" stroke-width="1.5"/><path d="M90,58 L70,82 L86,82 L112,58" fill="#e8eef8" stroke="#000" stroke-width="1.5"/>` +
    arrow(175, 57, 230, 57, { c: "#1a4fb0" }) + t(202, 47, "v", { i: 1, c: "#1a4fb0" }) + `<rect x="94" y="88" width="16" height="14" fill="#f2e6cf" stroke="#000" stroke-width="1.2"/>` + t(118, 100, "package", { a: "start", s: 11 }) +
    `<rect x="0" y="160" width="280" height="20" fill="#dcecf7"/>` + (island ? `<path d="M190,160 Q215,140 240,160 Z" fill="#e8dcb0" stroke="#000" stroke-width="1.2"/>` + t(215, 135, "island", { s: 11 }) : ""), W, 180);
  // cart moving right at constant velocity, ball shot straight up from it
  D.cartShot = () => svg(ground(0, 280, 150) + `<rect x="90" y="110" width="90" height="28" rx="3" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><circle cx="108" cy="144" r="6" fill="#000"/><circle cx="162" cy="144" r="6" fill="#000"/>` +
    `<circle cx="135" cy="100" r="6" fill="#000"/>` + arrow(135, 92, 135, 45) + t(143, 62, "shot straight up", { a: "start", s: 11 }) +
    arrow(190, 124, 245, 124, { c: "#1a4fb0" }) + t(218, 116, "constant v", { s: 11, c: "#1a4fb0" }), W, 165);


  // aim upstream / into the wind so the resultant goes straight across (or due north)
  D.aim = ({ plane = false, v, vc, w }) => {
    const top = 40, bot = 150, x0 = 150;
    const head = arrow(x0, bot - 4, x0 - 45, top + 20) + line(x0, bot - 4, x0, top + 10, { d: 1, c: "#1a4fb0" }) + arc(x0, bot - 4, 36, 90, 90 + 20) + t(x0 - 12, bot - 50, "θ", { i: 1, s: 12 });
    if (plane) return svg(head + t(x0 - 50, top + 14, `${v} km/h`, { a: "end", s: 12 }) + t(x0 - 50, top + 28, "(heading)", { a: "end", s: 10 }) + t(x0 + 6, top + 4, `airport (${w} km north)`, { a: "start", s: 11 }) +
      arrow(190, 110, 250, 110, { c: "#1a4fb0" }) + t(220, 102, `wind ${vc} km/h`, { c: "#1a4fb0", s: 11 }) + arrow(30, 40, 30, 15, { w: 1 }) + t(30, 52, "N", { s: 11 }), W, 170);
    return svg(`<rect x="0" y="${top}" width="280" height="${bot - top}" fill="#dcecf7"/>` + line(0, top, 280, top, { w: 2 }) + line(0, bot, 280, bot, { w: 2 }) + head +
      t(x0 - 50, top + 30, `${v} m/s`, { a: "end", s: 12 }) + t(x0 - 50, top + 44, "(boat)", { a: "end", s: 10 }) + `<circle cx="${x0}" cy="${top + 8}" r="3" fill="#1a4fb0"/>` + t(x0 + 6, top - 6, "land here", { a: "start", s: 11, c: "#1a4fb0" }) +
      arrow(190, 100, 255, 100, { c: "#1a4fb0" }) + t(222, 92, `${vc} m/s current`, { c: "#1a4fb0", s: 11 }) +
      arrow(16, bot - 2, 16, top + 2, { w: 1 }) + arrow(16, top + 2, 16, bot - 2, { w: 1 }) + t(22, bot + 16, `${w} m wide`, { a: "start", s: 11 }), W, 175);
  };

  // free-body diagram: dot with force arrows. forces: [angle deg (0 = right, 90 = up), length px, label, dashed?]
  // axes: optional tilt (deg) to draw tilted dashed x/y axes with + marks (ramps).
  D.fbd = (forces, o = {}) => {
    const cx = 140, cy = 100;
    const ax = o.tilt != null ? (() => { const r = o.tilt * Math.PI / 180, L = 92;
      const xr = [Math.cos(r), -Math.sin(r)], yr = o.flipY ? [-Math.sin(r), -Math.cos(r)] : [Math.sin(r), Math.cos(r)];   // +y is 90° clockwise from +x
      return line(cx - xr[0] * L, cy - xr[1] * L, cx + xr[0] * L, cy + xr[1] * L, { d: 1, w: 1, c: "#1a4fb0" }) + t(cx + xr[0] * (L + 12), cy + xr[1] * (L + 12) + 4, "+x", { c: "#1a4fb0", s: 11 }) +
        line(cx - yr[0] * L, cy - yr[1] * L, cx + yr[0] * L, cy + yr[1] * L, { d: 1, w: 1, c: "#1a4fb0" }) + t(cx + yr[0] * (L + 12), cy + yr[1] * (L + 12) + 4, "+y", { c: "#1a4fb0", s: 11 }); })() : "";
    const arrows = forces.map(([a, len, label, dash, dx = 0]) => {
      // dx = sideways offset for forces that share a line: shifted perpendicular to the force (to the right for a vertical force), starting inside a bigger dot
      const r = a * Math.PI / 180; let px = Math.sin(r), py = Math.cos(r); if (px < -1e-6 || (Math.abs(px) < 1e-6 && py < 0)) { px = -px; py = -py; }
      const sx = 140 + dx * px, sy = cy + dx * py, x = sx + len * Math.cos(r), y = sy - len * Math.sin(r);
      const lx = sx + (len + 16) * Math.cos(r) + (dx ? Math.sign(dx) * 8 * px : 0), ly = sy - (len + 16) * Math.sin(r) + 4 + (dx ? Math.sign(dx) * 8 * py : 0);
      return (dash ? line(sx, sy, x, y, { d: 1, w: 1.3 }) + `<polygon points="${x},${y} ${x - 7 * Math.cos(r) + 3 * Math.sin(r)},${y + 7 * Math.sin(r) + 3 * Math.cos(r)} ${x - 7 * Math.cos(r) - 3 * Math.sin(r)},${y + 7 * Math.sin(r) - 3 * Math.cos(r)}" fill="#555"/>` : arrow(sx, sy, x, y)) +
        t(lx, ly, label, { a: dx > 0 ? "start" : dx < 0 ? "end" : Math.cos(r) > 0.3 ? "start" : Math.cos(r) < -0.3 ? "end" : "middle", s: 12, c: dash ? "#555" : "#000" });
    }).join("");
    const boxBg = forces.some(f => f[4]) && D.fbdStyle === "box" ? (() => { const h = Math.max(...forces.map(f => Math.abs(f[4] || 0))) + 7; return `<rect x="${cx - h}" y="${cy - h}" width="${2 * h}" height="${2 * h}" fill="#f2e6cf" stroke="#000" stroke-width="1.5" transform="rotate(${-((o.tilt || 0) % 90)} ${cx} ${cy})"/>`; })() : "";
    return svg(ax + boxBg + arrows + `${(() => { const off = forces.some(f => f[4]), st = D.fbdStyle || "bar";   // Riley 12-10: no big dot
      if (off && st === "box") return "";
      if (off && st === "bar") return forces.filter(f => f[4]).map(f => { const r = f[0] * Math.PI / 180; let px = Math.sin(r), py = Math.cos(r); if (px < -1e-6 || (Math.abs(px) < 1e-6 && py < 0)) { px = -px; py = -py; } return line(cx, cy, cx + f[4] * px, cy + f[4] * py, { w: 2 }); }).join("") + `<circle cx="${cx}" cy="${cy}" r="5" fill="#000"/>`;
      if (off && st === "big") return `<circle cx="${cx}" cy="${cy}" r="${Math.max(...forces.map(f => Math.abs(f[4] || 0))) + 4}" fill="#000"/>`;
      return `<circle cx="${cx}" cy="${cy}" r="5" fill="#000"/>`; })()}` + (o.note ? t(140, 212, o.note, { s: 11 }) : ""), 280, 220);
  };
  const sub = (a, b) => `${a}<tspan baseline-shift="sub" font-size="9">${b}</tspan>`;
  D.sub = sub;

  window.DIAG = D;
})();
