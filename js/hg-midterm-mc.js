// Midterm Multiple Choice Practice Test (#honors-midterm-test, #general-midterm-test). Units 1-3.
// Riley 12-08: modeled on the midterm's multiple choice (last year's semester exams: mostly concepts and graph reading,
// a few one- and two-step calculations). Each test = 20 questions drawn from a large bank; taking it again gives
// questions the student has not seen yet (remembered in localStorage) and new numbers where the question has numbers.
// Bank entry: { id, u: unit, lv: "b" (both classes) | "h" (honors only), make() -> { fig, lead, qs: [q] } }.
// q = { q: stem (HTML, $math$ ok), ch: [choices, CORRECT FIRST], why: explanation, tail: n last choices stay last,
//       fixed: keep order (answer index in a), graphs: choices are SVG }.
(function () {
  const g = 9.8;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sf = (x, n = 3) => { if (Math.abs(x) < 1e-9) return "0"; const d = Math.floor(Math.log10(Math.abs(x))), p = Math.max(0, n - 1 - d); return (Math.round(x * 10 ** p) / 10 ** p).toFixed(p); };
  const P = x => x < 0 ? `(${x})` : `${x}`;   // wrap negatives in parentheses when substituting
  const nf = x => String(+sf(x));   // number in a stem: 3 sig figs, no trailing zeros
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const name = () => pick(["Mr. Jantz", "Mr. White", "Mr. Peck", "Dr. Shafer", "Mrs. Luksic", "Mrs. Kraus", "Mrs. Gordon", "Mr. Lehman", "Mr. Vincenzo", "Mrs. Codding", "Mr. Madigan", "Mrs. McCarthy", "Mr. Graham"]);
  // numeric choices: correct + wrong values, formatted, de-duplicated, sorted smallest to largest
  function nums(ans, wrongs, unit = "", o = {}) {
    const f = v => (o.fmt ? o.fmt(v) : sf(v)) + (unit ? " " + unit : "");
    const a = f(ans), seen = new Set([a]), list = [{ v: ans, s: a }];
    wrongs.forEach(v => { const s = f(v); if (!seen.has(s) && isFinite(v) && list.length < (o.n || 4)) { seen.add(s); list.push({ v, s }); } });
    list.sort((x, y) => x.v - y.v);
    return { ch: list.map(x => x.s), a: list.findIndex(x => x.s === a), fixed: true };
  }

  // ---------- small graphs (SVG) ----------
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 12}"${o.c ? ` fill="${o.c}"` : ""}${o.i ? ' font-style="italic"' : ""}>${s}</text>`;
  const COL = ["#1a4fb0", "#a23b16", "#2b7a2b"];
  // series: [{ pts: [[t, y]...], label }]; xt / yt: tick values; seg: letter each segment of series 0; marks: [{ t, label }]
  function graph({ series, yl, xl = "t (s)", xt = [], yt = [], seg = false, marks = [], small = false, nolabels = false }) {
    const W = small ? 200 : 300, H = small ? 125 : 205;
    const ox = small ? 22 : 44, top = small ? 16 : 20, bot = small ? 112 : 170, wpx = small ? 160 : 230;
    const all = series.flatMap(s => s.pts);
    const tMax = Math.max(...all.map(p => p[0]), ...xt);
    let lo = Math.min(0, ...all.map(p => p[1]), ...yt), hi = Math.max(0, ...all.map(p => p[1]), ...yt);
    if (hi - lo < 1e-9) hi = lo + 1;
    const pad = (hi - lo) * 0.08; hi += pad; if (lo < 0) lo -= pad;
    const X = t => ox + t / tMax * wpx, Y = v => top + (hi - v) / (hi - lo) * (bot - top), oy = Y(0);
    let s = "";
    xt.forEach(t => { if (t) s += `<line x1="${X(t)}" y1="${top}" x2="${X(t)}" y2="${bot}" stroke="#ccc" stroke-dasharray="3 3"/>`;
      if (!nolabels) s += T(X(t), bot + 14, t, { s: 11 }); });
    const shown = [];
    yt.slice().sort((p, q) => Math.abs(p) - Math.abs(q)).forEach(v => { if (!v) return;
      s += `<line x1="${ox}" y1="${Y(v)}" x2="${ox + wpx}" y2="${Y(v)}" stroke="#ccc" stroke-dasharray="3 3"/>`;
      if (!nolabels && !shown.some(w => Math.abs(Y(w) - Y(v)) < 12)) { shown.push(v); s += T(ox - 5, Y(v) + 4, v, { a: "end", s: 11 }); } });
    marks.forEach(m => { s += `<line x1="${X(m.t)}" y1="${top}" x2="${X(m.t)}" y2="${bot}" stroke="#999" stroke-dasharray="4 3"/>` + T(X(m.t), bot + 14, m.label, { s: 12, i: 1 }); });
    s += `<line x1="${ox}" y1="${top - 6}" x2="${ox}" y2="${bot}" stroke="#000" stroke-width="1.3"/><line x1="${ox}" y1="${oy}" x2="${ox + wpx + 10}" y2="${oy}" stroke="#000" stroke-width="1.3"/>`;
    s += `<polygon points="${ox + wpx + 14},${oy} ${ox + wpx + 6},${oy - 4} ${ox + wpx + 6},${oy + 4}"/><polygon points="${ox},${top - 10} ${ox - 4},${top - 2} ${ox + 4},${top - 2}"/>`;
    s += T(ox + wpx + 12, oy - 6, xl, { a: "end", s: small ? 10 : 11 }) + T(ox + 6, top - 4, yl, { a: "start", s: small ? 10 : 11 });
    series.forEach((sr, k) => {
      s += `<polyline points="${sr.pts.map(([t, v]) => `${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="${COL[k]}" stroke-width="${small ? 2.2 : 2.5}" stroke-linejoin="round"/>`;
      if (sr.label) { const [t, v] = sr.pts[sr.pts.length - 1]; s += T(X(t) + 4, Y(v) + (sr.dy || -6), sr.label, { a: "start", s: 12, c: COL[k] }); }
    });
    if (seg) series[0].pts.slice(1).forEach(([t, v], k) => { const [t0, v0] = series[0].pts[k];
      s += T((X(t0) + X(t)) / 2, Math.min(Y(v), Y(v0)) - 8, "ABCDEFG"[k], { s: 13, c: "#a23b16" }); });
    return `<svg class="mcg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Graph" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif">${s}</g></svg>`;
  }
  const curve = (f, t1 = 4, n = 24) => Array.from({ length: n + 1 }, (_, k) => [t1 * k / n, f(t1 * k / n)]);
  // motion shapes for picture-graph choices: [description, x(t), v(t)] on 0..4 s
  const SHAPES = {
    rest: ["at rest", t => 3, t => 0],
    cpos: ["moving in the positive direction at a constant velocity", t => 1 + t, t => 2.5],
    cneg: ["moving in the negative direction at a constant velocity", t => 5 - t, t => -2.5],
    supos: ["moving in the positive direction and speeding up", t => 0.3 * t * t, t => 0.8 + t],
    sdpos: ["moving in the positive direction and slowing down", t => 2 * t - 0.25 * t * t, t => 4.5 - t],
    suneg: ["moving in the negative direction and speeding up", t => 5 - 0.3 * t * t, t => -0.8 - t],
    sdneg: ["moving in the negative direction and slowing down", t => 5 - 2 * t + 0.25 * t * t, t => -4.5 + t],
    turn: ["changing from a positive velocity to a negative velocity", t => 1 + 2 * t - 0.5 * t * t, t => 2 - t],
  };
  const DIAG = () => window.DIAG;
  const sub = (a, b) => `${a}<tspan baseline-shift="sub" font-size="9">${b}</tspan>`;

  const BANK = [];
  const add = (id, u, lv, make) => BANK.push({ id, u, lv, make });

  // ===================== UNIT 1: 1D KINEMATICS =====================
  add("u1-xt-read", 1, "b", () => {   // position-time graph: velocity (slope), displacement, distance
    let ts, xs, ok = false;
    while (!ok) {
      ts = [0]; for (let k = 0; k < 3; k++) ts.push(ts[k] + pick([2, 3, 4]));
      xs = [rnd(0, 4)]; for (let k = 0; k < 3; k++) xs.push(Math.max(-6, Math.min(12, xs[k] + pick([-8, -6, -4, -3, 0, 3, 4, 6, 8]))));
      const d = xs.slice(1).map((x, k) => x - xs[k]);
      const u = [...new Set(xs)].sort((p, q) => p - q);
      ok = d.some(v => v > 0) && d.some(v => v < 0) && d.filter(v => v === 0).length <= 1 && xs[3] !== xs[0] && u.every((x, i) => !i || x - u[i - 1] >= 2);
    }
    const k = rnd(0, 2), dx = xs[k + 1] - xs[k], dt = ts[k + 1] - ts[k], v = dx / dt;
    const disp = xs[3] - xs[0], dist = xs.slice(1).reduce((s, x, i) => s + Math.abs(x - xs[i]), 0), T3 = ts[3];
    const fig = graph({ series: [{ pts: ts.map((t, i) => [t, xs[i]]) }], yl: "x (m)", xt: ts, yt: [...new Set(xs)] });
    const q1 = nums(v, [-v, dx, dx ? dt / dx : 2, xs[k + 1] / ts[k + 1], 0], "m/s");
    q1.ch.push("Unable to determine"); q1.why = `Velocity is the slope of a position vs. time graph: $v = \\dfrac{x_f - x_i}{t_f - t_i} = \\dfrac{${P(xs[k + 1])} - ${P(xs[k])}}{${ts[k + 1]} - ${ts[k]}} = ${sf(v)}$ m/s.`;
    q1.q = `What is the velocity of the object from ${ts[k]} s to ${ts[k + 1]} s?`;
    const q2 = nums(disp, [-disp, dist, -dist, xs[3]], "m"); q2.q = `What is the displacement of the object from 0 s to ${T3} s?`;
    q2.why = `Displacement only depends on the start and end positions: $x_f - x_i = ${P(xs[3])} - ${P(xs[0])} = ${disp}$ m.`;
    const q3 = nums(dist, [Math.abs(disp), Math.abs(xs[3]), dist + Math.abs(disp), 0], "m"); q3.q = `What distance does the object travel from 0 s to ${T3} s?`;
    q3.why = `Distance adds up every part of the trip, forward and backward, with no signs: ${xs.slice(1).map((x, i) => Math.abs(x - xs[i])).join(" + ")} = ${dist} m.`;
    return { fig, lead: "Use the position vs. time graph", qs: [q1, q2, q3] };
  });
  add("u1-vt-read", 1, "b", () => {   // velocity-time graph with lettered segments: slope, area, describe
    let ts, vs, ok = false;
    while (!ok) {
      ts = [0]; for (let k = 0; k < 4; k++) ts.push(ts[k] + pick([2, 2, 3, 4]));
      vs = [pick([0, 2, 4, -4])]; for (let k = 0; k < 4; k++) vs.push(pick([-6, -4, -2, 0, 2, 4, 6, 8]));
      const d = vs.slice(1).map((v, k) => v - vs[k]);
      ok = d.filter(x => x === 0).length === 1 && d.some(x => x > 0) && d.some(x => x < 0) && vs.some(v => v < 0) && vs.some(v => v > 0);
    }
    const segs = [0, 1, 2, 3], L = "ABCD";
    const sl = segs.filter(k => vs[k + 1] !== vs[k]), ka = pick(sl), a = (vs[ka + 1] - vs[ka]) / (ts[ka + 1] - ts[ka]);
    const tm = (ts[ka] + ts[ka + 1]) / 2;
    const q1 = nums(a, [-a, vs[ka + 1], (vs[ka + 1]) / ts[ka + 1], 0, a * 2], "m/s²");
    q1.q = `What is the acceleration of the object at ${tm} s?`;
    q1.why = `Acceleration is the slope of a velocity vs. time graph. At ${tm} s the object is in segment ${L[ka]}: $a = \\dfrac{v_f - v_i}{t_f - t_i} = \\dfrac{${P(vs[ka + 1])} - ${P(vs[ka])}}{${ts[ka + 1]} - ${ts[ka]}} = ${sf(a)}$ m/s².`;
    const kds = segs.filter(k => vs[k] * vs[k + 1] >= 0 && (vs[k] || vs[k + 1])), kss = kds; if (!kds.length) return null;
    const kd = pick(kds), dt = ts[kd + 1] - ts[kd], area = (vs[kd] + vs[kd + 1]) / 2 * dt;
    const q2 = nums(area, [-area, vs[kd + 1] * dt, vs[kd + 1] / dt, (vs[kd + 1] - vs[kd]) * dt, area * 2], "m");
    q2.q = `What is the displacement of the object during segment ${L[kd]} (from ${ts[kd]} s to ${ts[kd + 1]} s)?`;
    q2.why = `Displacement is the area between a velocity vs. time graph and the time axis (area below the axis is negative). Segment ${L[kd]}: area = ${sf(area)} m.`;
    const ks = pick(kss);
    const v0 = vs[ks], v1 = vs[ks + 1], neg = v0 + v1 < 0, desc = v0 === v1 ? (neg ? "cneg" : "cpos") : Math.abs(v1) > Math.abs(v0) ? (neg ? "suneg" : "supos") : (neg ? "sdneg" : "sdpos");
    const pool = ["cpos", "cneg", "supos", "sdpos", "suneg", "sdneg", "rest"].filter(x => x !== desc);
    const q3 = { q: `Describe the motion of the object during segment ${L[ks]}.`, ch: [desc, ...shuf(pool).slice(0, 3)].map(x => { const s = SHAPES[x][0]; return s[0].toUpperCase() + s.slice(1); }),
      why: `During segment ${L[ks]} the velocity is ${neg ? "negative (below the time axis)" : "positive (above the time axis)"} and its size is ${v0 === v1 ? "not changing" : Math.abs(v1) > Math.abs(v0) ? "getting bigger (moving away from the time axis), so it is speeding up" : "getting smaller (moving toward the time axis), so it is slowing down"}.` };
    return { fig: graph({ series: [{ pts: ts.map((t, i) => [t, vs[i]]) }], yl: "v (m/s)", xt: ts, yt: [...new Set(vs)], seg: true }), lead: "Use the velocity vs. time graph", qs: [q1, q2, q3] };
  });
  add("u1-rest-on-graph", 1, "b", () => {
    const xt = Math.random() < 0.5;
    return { qs: [{ q: `How would you use a ${xt ? "position" : "velocity"} vs. time graph to tell when the object is momentarily at rest (velocity is 0 m/s)?`,
      ch: xt ? ["Look for where the graph has a slope of zero.", "Look for where the graph crosses the time axis.", "Look for where the graph crosses the position axis.", "Look for where the graph is steepest."]
        : ["Look for where the graph crosses the time axis.", "Look for where the graph has a slope of zero.", "Look for where the graph crosses the velocity axis.", "Look for where the graph is steepest."],
      why: xt ? "On a position vs. time graph, velocity is the slope. Velocity is zero where the graph is flat (slope of zero). Crossing the time axis only means the object is at x = 0." : "On a velocity vs. time graph you read velocity straight off the vertical axis, so v = 0 where the graph touches or crosses the time axis. A slope of zero means the acceleration is zero." }] };
  });
  add("u1-slope-area", 1, "b", () => {
    const v = pick([
      ["the slope of a position vs. time graph", "Velocity", "Slope of position vs. time = $\\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{\\text{change in position}}{\\text{change in time}}$ = velocity."],
      ["the slope of a velocity vs. time graph", "Acceleration", "Slope of velocity vs. time = $\\dfrac{\\text{change in velocity}}{\\text{change in time}}$ = acceleration."],
      ["the area under a velocity vs. time graph", "Displacement", "Area under velocity vs. time = velocity × time = displacement."],
      ["the area under an acceleration vs. time graph", "Change in velocity", "Area under acceleration vs. time = acceleration × time = change in velocity."]]);
    const others = ["Velocity", "Acceleration", "Displacement", "Change in velocity", "Position"].filter(x => x !== v[1]);
    return { qs: [{ q: `What does ${v[0]} tell you?`, ch: [v[1], ...shuf(others).slice(0, 3)], why: v[2] }] };
  });
  add("u1-pick-xt", 1, "b", () => {
    const keys = Object.keys(SHAPES), k = pick(keys), wr = shuf(keys.filter(x => x !== k && !(k === "turn" && x === "sdpos"))).slice(0, 3);
    const svg = x => graph({ series: [{ pts: curve(SHAPES[x][1]) }], yl: "x", small: true, nolabels: true });
    return { qs: [{ q: `Which position vs. time graph shows an object ${SHAPES[k][0]}?`, graphs: true, ch: [k, ...wr].map(svg),
      why: `On a position vs. time graph, the slope is the velocity. ${{ rest: "At rest means a flat line (slope zero).", cpos: "Constant positive velocity is a straight line sloping up.", cneg: "Constant negative velocity is a straight line sloping down.", supos: "Speeding up in the positive direction: sloping up and getting steeper.", sdpos: "Slowing down in the positive direction: sloping up and getting flatter.", suneg: "Speeding up in the negative direction: sloping down and getting steeper.", sdneg: "Slowing down in the negative direction: sloping down and getting flatter.", turn: "Positive velocity then negative velocity: the slope starts upward, goes flat at the top, then slopes down." }[k]}` }] };
  });
  add("u1-pick-vt", 1, "b", () => {
    const keys = Object.keys(SHAPES), k = pick(keys), wr = shuf(keys.filter(x => x !== k)).slice(0, 3);
    const svg = x => graph({ series: [{ pts: curve(SHAPES[x][2], 4, 2) }], yl: "v", small: true, nolabels: true });
    return { qs: [{ q: `Which velocity vs. time graph shows an object ${SHAPES[k][0]}?`, graphs: true, ch: [k, ...wr].map(svg),
      why: `On a velocity vs. time graph you read the velocity off the vertical axis. Above the time axis is positive, below is negative; moving away from the axis is speeding up, moving toward it is slowing down. ${{ rest: "At rest: the line sits on the time axis (v = 0).", cpos: "Flat line above the axis.", cneg: "Flat line below the axis.", supos: "Above the axis and moving away from it.", sdpos: "Above the axis and moving toward it.", suneg: "Below the axis and moving away from it.", sdneg: "Below the axis and moving toward it.", turn: "Starts above the axis and crosses below it." }[k]}` }] };
  });
  add("u1-vector", 1, "b", () => {
    const V = ["38 m/s north", "9.8 m/s² downward", "40 N to the left", "12 m west", "3 m/s² east", "250 N up"], S = ["55 kg", "3.2 s", "18 m/s", "98 mL", "45 m walked", "75 cents", "21°C"];
    const askV = Math.random() < 0.6;
    return askV ? { qs: [{ q: "Which measurement is an example of a vector?", ch: [pick(V), ...shuf(S).slice(0, 3)], why: "A vector has a size and a direction. Only one choice gives a direction." }] }
      : { qs: [{ q: "Which measurement is an example of a scalar?", ch: [pick(S), ...shuf(V).slice(0, 3)], why: "A scalar has a size only, with no direction. The other choices all include a direction." }] };
  });
  add("u1-signs", 1, "b", () => {
    const [v, a] = pick([["negative", "positive"], ["positive", "negative"], ["negative", "negative"], ["positive", "positive"]]);
    const ans = v === "positive" ? (a === "positive" ? "Speeds up while moving in the positive direction" : "Slows down while moving in the positive direction") : (a === "negative" ? "Speeds up while moving in the negative direction" : "Slows down while moving in the negative direction");
    const all = ["Speeds up while moving in the positive direction", "Slows down while moving in the positive direction", "Speeds up while moving in the negative direction", "Slows down while moving in the negative direction"].filter(x => x !== ans);
    return { qs: [{ q: `A car's velocity is ${v} and its acceleration is ${a}. What is happening to the car's motion?`, ch: [ans, ...all, "Moves at a constant speed"], tail: 1,
      why: `The sign of the velocity gives the direction of motion (${v}). When velocity and acceleration have ${v === a ? "the same sign, the car speeds up" : "opposite signs, the car slows down"}.` }] };
  });
  add("u1-two-cars-vt", 1, "b", () => {
    const flip = Math.random() < 0.5, A = [[0, 6], [6, -3]], B = [[0, 1], [6, 7]];
    const rev = flip ? "B" : "A", S = flip ? [{ pts: B, label: "A" }, { pts: A, label: "B" }] : [{ pts: A, label: "A" }, { pts: B, label: "B" }];
    const tc = 5 / 2.5 * 1;   // lines cross where 6 - 1.5t = 1 + t -> t = 2
    return { fig: graph({ series: S, yl: "v (m/s)", xt: [0, 2, 4, 6], yt: [] }), lead: "The graph shows the velocity of two cars, A and B, on the same straight road. Use it",
      qs: [{ q: "Which car reverses direction?", ch: [`Car ${rev}`, `Car ${rev === "A" ? "B" : "A"}`, "Both cars", "Neither car"], tail: 2,
        why: `A car reverses when its velocity changes sign: the graph crosses the time axis. Car ${rev}'s line crosses from positive to negative.` },
      { q: `At ${tc} s, where the two lines cross, what do the cars have in common?`, ch: ["The same velocity", "The same position", "The same acceleration", "They have both stopped"],
        why: "These are velocity vs. time graphs, so where the lines cross the cars have the same velocity. The graph does not tell you their positions, and the slopes (accelerations) are different." }] };
  });
  add("u1-xt-segs", 1, "b", () => {   // position-time graph with lettered segments: which segment is at rest / negative / fastest
    let ts, xs, ok = false;
    while (!ok) {
      ts = [0]; for (let k = 0; k < 4; k++) ts.push(ts[k] + pick([2, 3]));
      xs = [rnd(0, 3)]; for (let k = 0; k < 4; k++) xs.push(Math.max(-6, Math.min(12, xs[k] + pick([-8, -6, -4, 0, 3, 5, 8]))));
      const d = xs.slice(1).map((x, k) => x - xs[k]), v = d.map((x, k) => Math.abs(x) / (ts[k + 1] - ts[k]));
      ok = d.filter(x => x === 0).length === 1 && d.filter(x => x < 0).length === 1 && v.filter(x => x === Math.max(...v)).length === 1;
    }
    const L = "ABCD", d = xs.slice(1).map((x, k) => x - xs[k]), sp = d.map((x, k) => Math.abs(x) / (ts[k + 1] - ts[k]));
    const rest = d.findIndex(x => x === 0), neg = d.findIndex(x => x < 0), fast = sp.indexOf(Math.max(...sp));
    const segQ = (q, k, why) => ({ q, ch: ["Segment A", "Segment B", "Segment C", "Segment D"], fixed: true, a: k, why });
    const all = [
      segQ("During which segment is the object at rest?", rest, `At rest means the position is not changing: the graph is flat (slope of zero) in segment ${L[rest]}.`),
      segQ("During which segment is the object moving in the negative direction?", neg, `Moving in the negative direction means negative velocity: the graph slopes down in segment ${L[neg]}.`),
      segQ("During which segment is the object moving fastest?", fast, `Speed is the size of the slope. Segment ${L[fast]} is the steepest (${sf(sp[fast])} m/s).`)];
    return { fig: graph({ series: [{ pts: ts.map((t, i) => [t, xs[i]]) }], yl: "x (m)", xt: ts, yt: [...new Set(xs)], seg: true }), lead: "Use the position vs. time graph", qs: shuf(all) };
  });
  add("u1-vt-turn", 1, "b", () => {   // straight v-t line crossing the time axis
    const tc = pick([2, 3, 4]), k = pick([1, 2, 3]), v0 = tc * k, tEnd = tc * 2, pts = [[0, v0], [tEnd, v0 - k * tEnd]];
    const tq = pick([...Array(tEnd).keys()].slice(1).filter(t => t !== tc));
    const before = tq < tc;
    return { fig: graph({ series: [{ pts }], yl: "v (m/s)", xt: [...Array(tEnd + 1).keys()], yt: [v0, -v0] }), lead: "Use the velocity vs. time graph",
      qs: [{ q: "At what time does the object change direction?", ...nums(tc, [0, tEnd, tc / 2, tc + 1], "s"), why: `The object changes direction when its velocity changes sign, where the graph crosses the time axis: ${tc} s.` },
        { q: `At ${tq} s, what is the object doing?`, ch: before ? ["Moving in the positive direction and slowing down", "Moving in the positive direction and speeding up", "Moving in the negative direction and speeding up", "At rest"]
          : ["Moving in the negative direction and speeding up", "Moving in the negative direction and slowing down", "Moving in the positive direction and slowing down", "At rest"],
          why: before ? `At ${tq} s the velocity is positive (above the axis) and getting closer to zero, so it is slowing down.` : `At ${tq} s the velocity is negative (below the axis) and getting farther from zero, so it is speeding up.` }] };
  });
  add("u1-two-lines-xt", 1, "b", () => {   // two straight position-time lines: which is faster
    const vA = pick([1, 2, 3, -1, -2]), vB = pick([1, 2, 3, -2, -3].filter(v => Math.abs(v) !== Math.abs(vA)));
    const A = [[0, vA > 0 ? 0 : 12], [4, (vA > 0 ? 0 : 12) + 4 * vA]], B = [[0, vB > 0 ? 2 : 18], [4, (vB > 0 ? 2 : 18) + 4 * vB]];
    const fast = Math.abs(vA) > Math.abs(vB) ? "A" : "B";
    return { fig: graph({ series: [{ pts: A, label: "A" }, { pts: B, label: "B", dy: 12 }], yl: "x (m)", xt: [0, 1, 2, 3, 4], yt: [0, 4, 8, 12, 16, 20] }),
      qs: [{ q: "The graph shows the position of two objects, A and B. Which object is moving faster?", ch: [`Object ${fast}`, `Object ${fast === "A" ? "B" : "A"}`, "They move at the same speed.", "Unable to determine"], tail: 2,
        why: `Speed is the size of the slope on a position vs. time graph (ignore the sign). A's slope is ${vA} m/s and B's is ${vB} m/s, so ${fast} is faster. Starting higher on the graph does not matter.` }] };
  });
  add("u3-fa-graph", 3, "b", () => {   // net force vs acceleration: slope = mass (Smart Cart)
    const m = pick([0.5, 0.75, 1.2, 1.5, 2, 2.5]), as = [0, 1, 2, 3, 4], F = as.map(a => +(m * a).toFixed(2));
    const fig = graph({ series: [{ pts: as.map((a, i) => [a, F[i]]) }], yl: "ΣF (N)", xl: "a (m/s²)", xt: as, yt: [F[2], F[4]] });
    return { fig, qs: [{ q: "A student pulls a cart with a force sensor and graphs the net force on the cart against its acceleration. What is the mass of the cart?", ...nums(m, [1 / m, F[4], m * 2, m / 2], "kg"),
      why: `$\\Sigma F = ma$, so on a force vs. acceleration graph the slope is the mass: $m = \\dfrac{${F[4]} - ${F[2]}}{4 - 2} = ${sf(m)}$ kg.` }] };
  });
  add("u1-two-xt", 1, "h", () => {
    const k = pick([2, 3]), tEnd = 2 * k + 1;
    const B = curve(t => 0.5 * t * t, tEnd, 30), A = [[0, 0], [tEnd, k * tEnd]];
    const xt = Array.from({ length: tEnd + 1 }, (_, i) => i);
    return { fig: graph({ series: [{ pts: A, label: "A", dy: 14 }, { pts: B, label: "B", dy: -4 }], yl: "x (m)", xt, yt: [] }), lead: "The graph shows the position of two objects, A and B, moving along a straight line. Use it",
      qs: [{ q: "At what time do the two objects have the same velocity?", ch: [`${k} s`, `${2 * k} s`, "0 s", "They never have the same velocity"], tail: 1,
        why: `Velocity is the slope of each graph. B's slope starts at zero and keeps getting steeper; at ${k} s it is exactly as steep as A's straight line (parallel). Where the graphs cross (${2 * k} s) they have the same position, not the same velocity.` },
      { q: "After 0 s, at what time are the two objects at the same position?", ch: [`${2 * k} s`, `${k} s`, `${tEnd} s`, "They are never at the same position again"], tail: 1,
        why: `Same position means the same x value: where the two graphs cross, at ${2 * k} s.` }] };
  });
  add("u1-freefall-def", 1, "b", () => ({ qs: [{ q: "Which must be true for an object to be in free fall?", ch: ["Gravity is the only force acting on it.", "It starts from rest.", "It is moving downward.", "Air resistance is acting on it."],
    why: "Free fall means only gravity acts on the object. It can be moving up, down, or sideways, and it does not have to start from rest." }] }));
  add("u1-top", 1, "b", () => {
    const w = pick(["velocity", "acceleration"]);
    return { qs: [{ q: `${name()} tosses a ball straight up. At the very top of its path, what is the ball's ${w}?`,
      ch: w === "velocity" ? ["0 m/s", "9.8 m/s upward", "9.8 m/s downward", "The same as when it was thrown"] : ["9.8 m/s² downward", "0 m/s²", "9.8 m/s² upward", "It changes direction at the top"],
      why: "At the top the ball stops for an instant, so v = 0. Gravity is still pulling it down the whole time, so the acceleration is 9.8 m/s² downward, even at the top." }] };
  });
  add("u1-accel-calc", 1, "b", () => {
    const vi = rnd(2, 12), t = rnd(3, 8), a = pick([1.5, 2, 2.5, 3, 4]), vf = vi + a * t, who = name();
    const r = nums(a, [vf / t, (vf - vi), vi / t, (vf + vi) / t], "m/s²");
    return { qs: [{ ...r, q: `${who} speeds up from ${vi} m/s to ${nf(vf)} m/s in ${t} s on a straight road. Calculate ${who}'s acceleration.`,
      why: `$a = \\dfrac{v_f - v_i}{t} = \\dfrac{${nf(vf)} - ${vi}}{${t}} = ${sf(a)}$ m/s².` }] };
  });
  add("u1-from-rest", 1, "b", () => {
    const a = pick([2, 2.5, 3, 3.5, 4, 5]), t = rnd(3, 8), d = 0.5 * a * t * t, ask = pick(["v", "x"]);
    if (ask === "v") { const r = nums(a * t, [0.5 * a * t, a * t * t, a / t, d], "m/s");
      return { qs: [{ ...r, q: `A car starts from rest and speeds up at ${a} m/s² for ${t} s. Calculate its final speed.`, why: `$v_f = at + v_i = (${a})(${t}) + 0 = ${sf(a * t)}$ m/s.` }] }; }
    const r = nums(d, [a * t * t, a * t, d / 2, 2 * d], "m");
    return { qs: [{ ...r, q: `A car starts from rest and speeds up at ${a} m/s² for ${t} s. Calculate how far it travels.`, why: `$x_f = \\tfrac{1}{2}at^2 + v_i t = \\tfrac{1}{2}(${a})(${t})^2 + 0 = ${sf(d)}$ m.` }] };
  });
  add("u1-drop-time", 1, "b", () => {
    const h = pick([5, 8, 10, 12, 15, 20, 25, 30, 45]), t = Math.sqrt(2 * h / g), who = name();
    const r = nums(t, [2 * h / g, h / g, Math.sqrt(h / g), Math.sqrt(2 * h * g) / g * 2], "s");
    return { qs: [{ ...r, q: `${who} drops a water balloon from rest from a height of ${h} m. Calculate how long it takes to reach the ground.`,
      why: `Start from $y_f = \\tfrac{1}{2}at^2 + v_i t + y_i$ with $v_i = 0$ and $a = -g$: $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s.` }] };
  });
  add("u1-drop-speed", 1, "b", () => {
    const t = pick([1.5, 2, 2.5, 3, 3.5]), v = g * t;
    const r = nums(v, [g / t, 0.5 * g * t, g * t * t, 0.5 * g * t * t], "m/s");
    return { qs: [{ ...r, q: `A rock falls from rest off a bridge and hits the water ${t} s later. Calculate the rock's speed just before it hits the water.`, why: `Down is negative: $v_f = at + v_i = (-9.8)(${t}) + 0 = -${sf(v)}$ m/s. Speed is the size, so ${sf(v)} m/s.` }] };
  });
  add("u1-avg-vel", 1, "b", () => {
    const d1 = pick([40, 50, 60, 80]), d2 = pick([10, 15, 20, 30]), t = pick([20, 25, 40, 50]), who = pick(["Mr. Peck", "Mrs. Gordon", "Phoebe", "Ivy"]);
    const ask = pick(["vel", "speed"]);
    const v = (d1 - d2) / t, s = (d1 + d2) / t;
    const r = ask === "vel" ? nums(v, [s, -v, (d1 - d2), d1 / t], "m/s") : nums(s, [v, (d1 + d2), d1 / t, d2 / t], "m/s");
    return { qs: [{ ...r, q: `${who} runs ${d1} m east, then turns around and runs ${d2} m west. The whole trip takes ${t} s. Calculate ${who}'s average ${ask === "vel" ? "velocity (east is positive)" : "speed"}.`,
      why: ask === "vel" ? `Average velocity uses displacement: $\\dfrac{${d1} - ${d2}}{${t}} = ${sf(v)}$ m/s east.` : `Average speed uses distance: $\\dfrac{${d1} + ${d2}}{${t}} = ${sf(s)}$ m/s.` }] };
  });
  add("u1-disp-vs-dist", 1, "b", () => ({ qs: [{ q: `${pick(["Mrs. Gordon", "Mr. Peck"])} runs exactly one lap around a 400 m track and stops at the starting line. Which is true?`,
    ch: ["Distance = 400 m, displacement = 0 m", "Distance = 0 m, displacement = 400 m", "Distance = 400 m, displacement = 400 m", "Distance = 0 m, displacement = 0 m"],
    why: "Distance counts the whole path (400 m). Displacement only compares start and end position, which are the same, so it is 0 m." }] }));
  add("u1-acc-meaning", 1, "b", () => {
    const a = pick([2, 3, 4, 5]);
    return { qs: [{ q: `A cart has a constant acceleration of +${a} m/s². What does this mean?`, ch: [`Its velocity increases by ${a} m/s every second.`, `It moves ${a} m every second.`, `Its velocity is always ${a} m/s.`, `It moves ${a} m farther each second than ${a} s before.`],
      why: `m/s² means (m/s) per second: every second, the velocity changes by ${a} m/s.` }] };
  });
  add("u1-double-speed", 1, "h", () => {
    const ask = pick(["stop", "drop"]);
    return ask === "stop" ? { qs: [{ q: "A car brakes to a stop with the same acceleration every time. If the car's starting speed is doubled, its stopping distance is multiplied by", ch: ["4", "2", "1 (it does not change)", "$\\sqrt{2}$"], fixed: true, a: 0,
      why: "Derive it: $0 = v_i^2 + 2ax_f$ gives $x_f = \\dfrac{-v_i^2}{2a}$. Distance depends on $v_i^2$, so doubling $v_i$ multiplies the distance by $2^2 = 4$." }] }
      : { qs: [{ q: "A ball is dropped from rest. If it is dropped from 4 times the height, the time it takes to fall is multiplied by", ch: ["2", "4", "16", "$\\dfrac{1}{2}$"], fixed: true, a: 0,
        why: "Derive it: $t = \\sqrt{\\dfrac{2h}{g}}$. Time depends on $\\sqrt{h}$, so 4 times the height gives $\\sqrt{4} = 2$ times the time." }] };
  });
  add("u1-max-height", 1, "h", () => {
    const v = pick([8, 10, 12, 14, 15, 18]), h = v * v / (2 * g), who = name();
    const r = nums(h, [v * v / g, v / g, v / (2 * g), 2 * h * 2], "m");
    return { qs: [{ ...r, q: `${who} throws a ball straight up at ${v} m/s. Calculate the maximum height above the release point.`,
      why: `At the top $v_f = 0$: $0 = v_i^2 + 2ay_{max}$ with $a = -g$, so $y_{max} = \\dfrac{v_i^2}{2g} = \\dfrac{(${v})^2}{2(9.8)} = ${sf(h)}$ m.` }] };
  });
  add("u1-skid", 1, "h", () => {
    const v = pick([15, 18, 20, 24, 25]), a = pick([5, 6, 7, 8]), d = v * v / (2 * a);
    const r = nums(d, [v * v / a, v / a, v / (2 * a) * v / 2, 2 * v * v / a], "m");
    return { qs: [{ ...r, q: `${pick(["Mr. White", "Mr. Graham", "Mr. Lehman"])} is driving at ${v} m/s and brakes with an acceleration of $-${a}$ m/s² until the car stops. Calculate the stopping distance.`,
      why: `$v_f^2 = v_i^2 + 2ax_f$ with $v_f = 0$: $x_f = \\dfrac{-v_i^2}{2a} = \\dfrac{-(${v})^2}{2(-${a})} = ${sf(d)}$ m.` }] };
  });
  add("u1-a-graph", 1, "b", () => {
    const k = pick(["supos", "sdpos", "cpos"]);
    const ans = { supos: "Positive", sdpos: "Negative", cpos: "Zero" }[k];
    return { fig: graph({ series: [{ pts: curve(SHAPES[k][2], 4, 2) }], yl: "v (m/s)", xt: [0, 1, 2, 3, 4], yt: [] }), qs: [{ q: "The velocity vs. time graph shows a cart's motion. What is the sign of the cart's acceleration?", ch: ["Positive", "Negative", "Zero", "It changes sign"], fixed: true, a: ["Positive", "Negative", "Zero"].indexOf(ans),
      why: `Acceleration is the slope of the velocity vs. time graph. The slope here is ${ans.toLowerCase()}.` }] };
  });

  // ===================== UNIT 2: VECTORS AND PROJECTILES =====================
  add("u2-comp", 2, "b", () => {
    const v = pick([10, 12, 15, 18, 20, 25, 30]), th = pick([25, 30, 35, 40, 50, 53, 60]), ax = pick(["x", "y"]), who = name();
    const c = v * Math.cos(rad(th)), s = v * Math.sin(rad(th)), ans = ax === "x" ? c : s;
    const r = nums(ans, [ax === "x" ? s : c, v, v / Math.cos(rad(th)), v * Math.tan(rad(th))], "m/s");
    return { fig: DIAG() ? DIAG().vector({ th, label: `${v} m/s` }) : "", qs: [{ ...r, q: `${who} kicks a ball at ${v} m/s at ${th}° above the horizontal. Calculate the ${ax === "x" ? "horizontal (x)" : "vertical (y)"} component of the initial velocity.`,
      why: `Split the vector: $v_{i${ax}} = v_i ${ax === "x" ? "\\cos" : "\\sin"}\\theta = (${v})${ax === "x" ? "\\cos" : "\\sin"}(${th}°) = ${sf(ans)}$ m/s. ${ax === "x" ? "Cosine goes with the side next to the angle." : "Sine goes with the side across from the angle."}` }] };
  });
  add("u2-resultant", 2, "b", () => {
    const vx = pick([3, 3.4, 4, 5, 6, 8]), vy = pick([4.5, 5.5, 6.7, 7, 9, 12]), v = Math.hypot(vx, vy), th = deg(Math.atan(vy / vx)), th2 = 90 - th;
    const M = x => sf(x), A = x => Math.round(x);
    const right = `${M(v)} m/s at ${A(th)}° below the horizontal`;
    const ch = [right, `${M(v)} m/s at ${A(th2)}° below the horizontal`, `${M(vx + vy)} m/s at ${A(th)}° below the horizontal`, `${M(v)} m/s at ${A(th)}° above the horizontal`, `${M(Math.abs(vy - vx))} m/s at ${A(th2)}° below the horizontal`];
    return { qs: [{ q: `A ball in flight has a horizontal velocity of ${vx} m/s and a vertical velocity of $-${vy}$ m/s. What are the size and direction of its velocity?`, ch,
      why: `Combine the components with the Pythagorean theorem: $v = \\sqrt{(${vx})^2 + (${vy})^2} = ${M(v)}$ m/s. Angle: $\\theta = \\tan^{-1}\\left(\\dfrac{${vy}}{${vx}}\\right) = ${A(th)}°$, below the horizontal because $v_y$ is negative.` }] };
  });
  add("u2-walk", 2, "b", () => {
    const [a, b] = pick([[30, 40], [6, 8], [12, 5], [9, 12], [15, 20], [24, 7]]), who = pick(["Mrs. Gordon", "Mr. Peck", "Phoebe", "Ivy", "Mrs. McCarthy"]);
    const R = Math.hypot(a, b), th = deg(Math.atan(b / a));
    const r = nums(R, [a + b, Math.abs(a - b), (a + b) / 2, R * 1.4], "m");
    return { fig: DIAG() ? DIAG().tipTail({ aLabel: `${a} m east`, bLabel: `${b} m north` }) : "", qs: [{ ...r, q: `${who} walks ${a} m east and then ${b} m north. Calculate the size of ${who}'s displacement.`,
      why: `The two legs are perpendicular, so add them tip to tail and use the Pythagorean theorem: $\\sqrt{(${a})^2 + (${b})^2} = ${sf(R)}$ m (at ${Math.round(th)}° north of east).` }] };
  });
  add("u2-1d-add", 2, "b", () => {
    const a = rnd(6, 15), b = rnd(2, 5), dir = pick([["north", "south"], ["east", "west"]]);
    return { qs: [{ q: `${pick(["Phoebe", "Ivy"])} walks ${a} m ${dir[0]} and then ${b} m ${dir[1]}. What is the displacement?`, ch: [`${a - b} m ${dir[0]}`, `${a + b} m ${dir[0]}`, `${a - b} m ${dir[1]}`, `${sf(Math.hypot(a, b))} m ${dir[0]}`],
      why: `The vectors point in opposite directions along one line, so subtract: ${a} − ${b} = ${a - b} m, in the direction of the bigger one (${dir[0]}).` }] };
  });
  add("u2-same-height", 2, "b", () => {
    const drop = Math.random() < 0.5;
    const lead = drop ? "From the same table height, ball A rolls off the edge horizontally at the same instant that ball B is dropped straight down. Ignore air resistance. Use this situation"
      : "Two identical balls, A and B, are launched horizontally off the edge of a table at the same time from the same height. Ball A leaves the table faster than ball B. Ignore air resistance. Use this situation";
    return { fig: DIAG() ? DIAG().twoTables({ drop }) : "", lead, qs: [{ q: "Which ball hits the floor first?", ch: ["They land at the same time.", "Ball A", "Ball B", "Unable to determine"], tail: 1,
      why: "Time in the air comes from the y-world only. Both balls start with $v_{iy} = 0$, fall the same height, and have the same acceleration (9.8 m/s² down), so they land together. Horizontal speed does not change the fall time." },
    { q: "Which ball lands farther from the base of the table?", ch: ["Ball A", "Ball B", "They land the same distance away.", "Unable to determine"], tail: 1,
      why: drop ? "Ball B has no horizontal velocity, so it lands right below the edge. Ball A keeps moving sideways the whole time it falls." : "They are in the air for the same time, and $x_f = v_{ix}t$, so the faster ball (A) goes farther." }] };
  });
  add("u2-plane-drop", 2, "b", () => {
    const v = Math.random() < 0.5;
    const fig = DIAG() ? DIAG().plane({ island: v }) : "";
    return v ? { fig, qs: [{ q: `A pilot flying horizontally at a constant speed drops a box of supplies onto an island. Ignore air resistance. When should the pilot release the box?`, ch: ["Before the plane is over the island", "When the plane is directly over the island", "After the plane passes the island", "It depends on the mass of the box"],
      why: "The box keeps the plane's horizontal velocity as it falls, so it travels forward while it falls. It must be released before the plane reaches the island." }] }
      : { fig, qs: [{ q: "A plane flying horizontally at a constant speed drops a package. Ignore air resistance. Where is the package compared to the plane while it falls?", ch: ["Directly below the plane", "Behind the plane", "In front of the plane", "It depends on how fast the plane is going"],
        why: "The package keeps the same horizontal velocity as the plane ($a_x = 0$), so it stays directly below the plane the whole way down." }] };
  });
  add("u2-top-of-flight", 2, "b", () => {
    const w = pick(["v", "a", "const"]);
    if (w === "const") return { qs: [{ q: `${pick(["Mr. Vincenzo shoots a basketball", "Mr. Madigan hits a baseball", "Mr. Graham hits a golf ball"])} at an angle above the horizontal. Ignore air resistance. Which stays the same during the whole flight?`, ch: ["The horizontal velocity", "The vertical velocity", "The speed", "The height"],
      why: "In the x-world there is no acceleration ($a_x = 0$), so the horizontal velocity never changes. The vertical velocity changes by 9.8 m/s every second." }] };
    return { qs: [{ q: `A ball is launched at an angle above the horizontal. Ignore air resistance. At the highest point, which describes its ${w === "v" ? "velocity" : "acceleration"}?`,
      ch: w === "v" ? ["Horizontal only; the vertical velocity is zero", "Zero", "Vertical only; the horizontal velocity is zero", "The same as the launch velocity"] : ["9.8 m/s² downward", "Zero", "9.8 m/s² upward", "Horizontal, in the direction of motion"],
      why: w === "v" ? "At the top $v_y = 0$ for an instant, but the ball is still moving sideways at $v_x$." : "Gravity acts the whole flight, so the acceleration is always 9.8 m/s² downward, even at the top." }] };
  });
  add("u2-three-knowns", 2, "b", () => {
    const h = pick([1.2, 5, 20, 45]), v = pick([3, 6, 8, 12]);
    return { fig: DIAG() ? DIAG().launch({ h, v }) : "", qs: [{ q: `A ball rolls off a ${h} m high ${h < 2 ? "table" : "cliff"} at ${v} m/s horizontally. To calculate the time in the air, which world has three knowns?`,
      ch: ["The y-world: $y_i = " + h + "$ m, $y_f = 0$, $v_{iy} = 0$", "The x-world: $v_{ix} = " + v + "$ m/s, $a_x = 0$", "Both worlds have three knowns", "Neither world has three knowns"], tail: 2,
      why: "In the x-world you only know $v_{ix}$ and $a_x = 0$: $x_f$ and $t$ are both missing. In the y-world you know $y_i$, $y_f = 0$ and $v_{iy} = 0$ (plus $a_y = -9.8$ m/s²), which is enough to solve for $t$." }] };
  });
  add("u2-horiz-time", 2, "b", () => {
    const h = pick([0.8, 1.0, 1.2, 1.5, 2.0, 5.0, 10]), v = pick([2, 3, 4, 5, 6]), t = Math.sqrt(2 * h / g);
    const ask = pick(["t", "x"]), fig = DIAG() ? DIAG().launch({ h, v }) : "";
    if (ask === "t") { const r = nums(t, [h / v, 2 * h / g, Math.sqrt(h / g), v / g], "s");
      return { fig, qs: [{ ...r, q: `A marble rolls off a ${h} m high table at ${v} m/s. Calculate how long it is in the air.`, why: `Use the y-world only ($v_{iy} = 0$): $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s. The ${v} m/s is not needed for the time.` }] }; }
    const x = v * t, r = nums(x, [v * 2 * h / g, h * v, v / t, x * 2], "m");
    return { fig, qs: [{ ...r, q: `A marble rolls off a ${h} m high table at ${v} m/s. Calculate how far from the base of the table it lands.`, why: `y-world: $t = \\sqrt{\\dfrac{2h}{g}} = ${sf(t)}$ s. x-world: $x_f = v_{ix}t = (${v})(${sf(t)}) = ${sf(x)}$ m.` }] };
  });
  add("u2-river", 2, "b", () => {
    const [b, c] = pick([[3, 4], [4, 3], [6, 8], [5, 12], [8, 6], [2, 1.5]]), who = pick(["Mrs. Luksic", "Mr. Lehman", "Dr. Shafer"]);
    const r = nums(Math.hypot(b, c), [b + c, Math.abs(b - c), b, c * 1.5], "m/s");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c }) : "", qs: [{ ...r, q: `${who} paddles a canoe at ${b} m/s straight across a river (relative to the water). The current flows downstream at ${c} m/s. Calculate the canoe's speed relative to the shore.`,
      why: `The two velocities are perpendicular, so $v = \\sqrt{(${b})^2 + (${c})^2} = ${sf(Math.hypot(b, c))}$ m/s.` }] };
  });
  add("u2-river-time", 2, "h", () => {
    const b = pick([2, 2.5, 3, 4]), c = pick([1, 1.5, 2, 3]), w = pick([40, 60, 80, 120]), t = w / b;
    const r = nums(t, [w / Math.hypot(b, c), w / c, w / (b + c), w / (b - c > 0 ? b - c : 0.5)], "s");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c, w }) : "", qs: [{ ...r, q: `A boat points straight across a ${w} m wide river and moves at ${b} m/s relative to the water. The current is ${c} m/s. Calculate the time to cross.`,
      why: `Only the across-the-river velocity gets the boat across: $t = \\dfrac{\\text{width}}{v_{\\text{across}}} = \\dfrac{${w}}{${b}} = ${sf(t)}$ s. The current only carries it downstream.` }] };
  });
  add("u2-current-faster", 2, "h", () => ({ fig: DIAG() ? DIAG().river({ vb: "", vr: "current" }) : "", qs: [{ q: "A boat points straight across a river. If the current gets faster, what happens to the time it takes to cross?", ch: ["It stays the same.", "It increases.", "It decreases.", "Unable to determine"], tail: 1,
    why: "The current is perpendicular to the boat's heading, so it only moves the boat downstream. The across velocity, and so the crossing time, does not change." }] }));
  add("u2-plane-wind", 2, "b", () => {
    const p = pick([150, 180, 200, 220, 250]), w = pick([20, 30, 40, 50]), tail = Math.random() < 0.5;
    const ans = tail ? p + w : p - w;
    return { qs: [{ q: `A plane flies north at ${p} km/h relative to the air. The wind blows ${tail ? "north" : "south"} at ${w} km/h. What is the plane's speed relative to the ground?`,
      ch: [`${ans} km/h`, `${tail ? p - w : p + w} km/h`, `${sf(Math.hypot(p, w))} km/h`, `${p} km/h`],
      why: tail ? `A tailwind points the same way, so add: ${p} + ${w} = ${p + w} km/h.` : `A headwind points the opposite way, so subtract: ${p} − ${w} = ${p - w} km/h.` }] };
  });
  add("u2-range-angle", 2, "b", () => {
    const a = pick([15, 20, 25, 35, 40]);
    return Math.random() < 0.5 ? { qs: [{ q: `On level ground and ignoring air resistance, a ball launched at ${a}° lands the same distance away as a ball launched with the same speed at`, ch: [`${90 - a}°`, `${2 * a}°`, `${90 - 2 * a}°`, "45°"],
      why: `Complementary angles (adding to 90°) give the same range on level ground: ${a}° + ${90 - a}° = 90°.` }] }
      : { qs: [{ q: "On level ground and ignoring air resistance, which launch angle gives the greatest range for the same launch speed?", ch: ["45°", "30°", "60°", "90°"], why: "45° splits the velocity evenly between the x-world and y-world, which gives the longest range on level ground." }] };
  });
  add("u2-time-to-top", 2, "h", () => {
    const v = pick([12, 15, 18, 20, 25]), th = pick([30, 40, 50, 60]), vy = v * Math.sin(rad(th)), t = vy / g;
    const r = nums(t, [v / g, v * Math.cos(rad(th)) / g, 2 * t, vy / (2 * g)], "s");
    return { fig: DIAG() ? DIAG().launch({ v, th }) : "", qs: [{ ...r, q: `A ball is launched at ${v} m/s at ${th}° above level ground. Calculate the time it takes to reach its highest point.`,
      why: `y-world: at the top $v_{fy} = 0$. $v_{fy} = at + v_{iy}$ gives $t = \\dfrac{v_i\\sin\\theta}{g} = \\dfrac{(${v})\\sin(${th}°)}{9.8} = ${sf(t)}$ s.` }] };
  });
  add("u2-land-speed", 2, "h", () => ({ qs: [{ q: "A ball is launched from level ground at an angle and lands back on level ground. Ignore air resistance. Compared to its launch speed, its landing speed is", ch: ["The same", "Greater", "Less", "Unable to determine"], tail: 1,
    why: "The x-world velocity never changes, and the y-world velocity comes back down to the same size (just pointing down), so the speed is the same." }] }));
  add("u2-vertical-shot", 2, "h", () => ({ fig: DIAG() ? DIAG().cartShot() : "", qs: [{ q: `${name()} rides a cart moving at a constant velocity and shoots a ball straight up (relative to the cart). Ignore air resistance. Where does the ball land?`, ch: ["Back in the cart", "Behind the cart", "In front of the cart", "It depends on the cart's speed"],
    why: "The ball keeps the cart's horizontal velocity while it is in the air, so it moves forward with the cart and lands back in it." }] }));

  add("u2-signs", 2, "b", () => {
    const d = pick([["northwest", "negative", "positive"], ["southwest", "negative", "negative"], ["southeast", "positive", "negative"], ["northeast", "positive", "positive"]]);
    return { qs: [{ q: `A displacement vector points ${d[0]}. With east and north as positive, what are the signs of its components?`, ch: [`x ${d[1]}, y ${d[2]}`, ...["x positive, y positive", "x negative, y positive", "x negative, y negative", "x positive, y negative"].filter(x => x !== `x ${d[1]}, y ${d[2]}`)],
      why: `East/west is the x-direction and north/south is the y-direction. ${d[0][0].toUpperCase() + d[0].slice(1)} means x is ${d[1]} and y is ${d[2]}.` }] };
  });
  add("u2-double-launch", 2, "b", () => {
    const w = pick(["t", "x"]);
    return { qs: [{ q: `A ball is launched horizontally off a table. If it is launched again from the same table at twice the speed, its ${w === "t" ? "time in the air" : "landing distance from the table"} is`, ch: w === "t" ? ["The same", "Doubled", "Halved", "Four times as long"] : ["Doubled", "The same", "Four times as far", "Halved"], fixed: true, a: 0,
      why: w === "t" ? "Time in the air comes from the y-world only (same height, $v_{iy} = 0$), so it does not change." : "Same time in the air, and $x_f = v_{ix}t$, so twice the speed gives twice the distance." }] };
  });
  add("u2-shared-t", 2, "b", () => ({ qs: [{ q: "For a projectile, which quantity is the same in the x-world and the y-world?", ch: ["Time", "Velocity", "Acceleration", "Displacement"],
    why: "The x-motion and y-motion happen at the same time, so $t$ is shared. That is why you solve for $t$ in one world and use it in the other." }] }));
  add("u2-angle-name", 2, "b", () => {
    const a = pick([3, 4, 5, 6, 8]), b = pick([3, 4, 5, 6, 8]), th = Math.round(deg(Math.atan(b / a)));
    return { fig: DIAG() ? DIAG().tipTail({ aLabel: `${a} m east`, bLabel: `${b} m north` }) : "", qs: [{ q: `${pick(["Phoebe", "Ivy"])} runs ${a} m east and then ${b} m north. What is the direction of the displacement?`, ch: [`${th}° north of east`, `${90 - th}° north of east`, `${th}° east of north`, `${th}° south of east`].filter((x, i, A) => A.indexOf(x) === i),
      why: `$\\theta = \\tan^{-1}\\left(\\dfrac{${b}}{${a}}\\right) = ${th}°$, measured from east toward north (north of east).` }] };
  });

  // ===================== UNIT 3: FORCES =====================
  add("u3-third-law", 3, "b", () => {
    const s = pick([
      ["A tractor pulls a heavy wagon forward, speeding up.", "the wagon on the tractor", "the tractor on the wagon"],
      ["A large truck collides with a small car.", "the car on the truck", "the truck on the car"],
      ["Mr. Jantz (big) and Margot (small) stand on ice skates and push off each other.", "Margot on Mr. Jantz", "Mr. Jantz on Margot"],
      ["A tractor pulls on a boulder that does not move.", "the boulder on the tractor", "the tractor on the boulder"],
      ["Mr. Madigan's bat hits a baseball.", "the ball on the bat", "the bat on the ball"]]);
    return { qs: [{ q: `${s[0]} How does the force exerted by ${s[1]} compare to the force exerted by ${s[2]}?`, ch: ["They are equal in size and opposite in direction.", `The force exerted by ${s[2]} is bigger.`, `The force exerted by ${s[1]} is bigger.`, "It depends on whether anything is moving."],
      why: "Newton's third law: the two forces in an interaction pair are always equal in size and opposite in direction, no matter the masses or the motion." }] };
  });
  add("u3-mosquito", 3, "b", () => {
    const w = pick(["force", "acc"]);
    return { qs: [{ q: `A mosquito hits the windshield of a moving car. ${w === "force" ? "Which experiences the greater force during the collision?" : "Why does the mosquito get smashed while the car keeps going?"}`,
      ch: w === "force" ? ["They experience forces of the same size.", "The mosquito", "The car", "Unable to determine"] : ["The forces are equal, but the mosquito has much less mass, so it has a much bigger acceleration.", "The mosquito experiences a bigger force because it has less mass.", "The car experiences a smaller force because it is moving.", "The mosquito has a bigger acceleration because the force on it is bigger."],
      tail: w === "force" ? 1 : 0,
      why: "Third law: the car and mosquito push on each other with equal forces. Second law: $a = \\dfrac{\\Sigma F}{m}$, so the tiny mass of the mosquito gives it a huge acceleration." }] };
  });
  add("u3-hang-accel", 3, "b", () => {
    const m = pick([2, 3, 4, 5]), T = pick([10, 15, 20, 30, 40, 50, 60]), a = (T - m * g) / m;
    if (Math.abs(a) < 0.3) return null;
    const dir = a > 0 ? "up" : "down", A = Math.abs(a);
    const fig = DIAG() ? DIAG().hang({ m, T }) : "";
    const ch = [`${sf(A)} m/s² ${dir}`, `${sf(A)} m/s² ${dir === "up" ? "down" : "up"}`, `${sf(T / m)} m/s² up`, `${sf((T + m * g) / m)} m/s² ${dir}`, "Zero"];
    return { fig, qs: [{ q: `A ${m} kg block hangs from a rope. The tension in the rope ($F_T$) is ${T} N. What is the block's acceleration?`, ch, tail: 1,
      why: `$\\Sigma F_y = F_T - F_g = ma$, so $a = \\dfrac{F_T - mg}{m} = \\dfrac{${T} - (${m})(9.8)}{${m}} = ${sf(a)}$ m/s², which is ${sf(A)} m/s² ${dir}.` }] };
  });
  add("u3-runner", 3, "b", () => {
    const s = pick([["A person runs forward on a track.", "the runner", "the ground on the runner", "the runner on the ground"], ["A car speeds up on a dry road.", "the car", "the road on the tires", "the tires on the road"], ["Ivy starts running across the yard.", "Ivy", "the ground on Ivy", "Ivy on the ground"]]);
    return { qs: [{ q: `${s[0]} Which force pushes ${s[1]} forward?`, ch: [`Static friction exerted by ${s[2]}`, `Static friction exerted by ${s[3]}`, `The normal force exerted by ${s[2]}`, `Kinetic friction exerted by ${s[2]}`],
      why: `The foot (or tire) pushes backward on the ground without slipping. By the third law, the ground pushes forward with static friction, and that is the force on ${s[1]}.` }] };
  });
  add("u3-balanced", 3, "b", () => {
    const yes = ["A car driving at a constant speed on a straight, level road", "A coffee cup sitting at rest on a table", "A skydiver falling at a constant speed", "A box pushed across the floor at a constant speed", "A lamp hanging at rest from the ceiling"];
    const no = ["A ball at the top of its path after being thrown up", "A car slowing down as it approaches a stop sign", "An elevator speeding up as it starts to rise", "A dropped water balloon falling", "A hockey puck slowing down on rough ice", "A runner speeding up at the start of a race"];
    return Math.random() < 0.6 ? { qs: [{ q: "Which object has balanced forces (net force of zero)?", ch: [pick(yes), ...shuf(no).slice(0, 3)], why: "Balanced forces means zero acceleration: the object is at rest or moving at a constant speed in a straight line. Every other choice is speeding up, slowing down, or has only gravity acting on it." }] }
      : { qs: [{ q: "Which object does NOT have balanced forces?", ch: [pick(no), ...shuf(yes).slice(0, 3)], why: "Forces are unbalanced when the object accelerates (speeds up, slows down, or changes direction). The other choices are at rest or moving at a constant speed in a straight line." }] };
  });
  add("u3-top-ball", 3, "b", () => ({ qs: [{ q: "A ball is thrown straight up. At the very top of its path, which is true about the forces on it? Ignore air resistance.", ch: ["Only gravity acts on it, so the forces are unbalanced.", "The forces are balanced because it is not moving.", "No forces act on it at the top.", "An upward force from the throw balances gravity."],
    why: "After it leaves the hand, the only force is gravity, even at the top. Being at rest for an instant does not mean balanced forces: its acceleration is still 9.8 m/s² down." }] }));
  add("u3-inertia", 3, "b", () => {
    const w = Math.random() < 0.5;
    if (w) return { qs: [{ q: "Which quantity is a measure of an object's inertia?", ch: ["Mass", "Velocity", "Acceleration", "Weight on the Moon"], why: "Inertia is how hard it is to change an object's motion, and it depends only on mass." }] };
    const [a, b] = shuf([["a 1200 kg car parked", 1200], ["a 60 kg student running at 6 m/s", 60], ["a 0.15 kg baseball moving at 40 m/s", 0.15], ["a 20 kg dog at rest", 20]]).slice(0, 2);
    const big = a[1] > b[1] ? a : b;
    return { qs: [{ q: `Which has more inertia: ${a[0]} or ${b[0]}?`, ch: [big === a ? "The first one" : "The second one", big === a ? "The second one" : "The first one", "They have the same inertia.", "The one that is moving faster"],
      why: `Inertia depends only on mass, not speed. ${big[0][0].toUpperCase() + big[0].slice(1)} has more mass.` }] };
  });
  add("u3-first-law", 3, "b", () => {
    const s = pick([
      ["A box sits in the back of a pickup truck. When the truck speeds up forward, the box slides toward the back of the truck bed.", "The box tends to keep its motion while the truck speeds up underneath it."],
      ["When Mr. White slams on the brakes, a water bottle on the seat slides forward.", "The bottle tends to keep moving forward while the car slows down."],
      ["Mrs. McCarthy quickly pulls a tablecloth out from under the dishes, and the dishes stay on the table.", "The dishes tend to stay at rest because no large force acts on them for long."],
      ["A hockey puck slides across frictionless ice and keeps moving in a straight line at a constant speed.", "No net force acts, so the puck keeps the same velocity."]]);
    return { qs: [{ q: `${s[0]} Which of Newton's laws explains this?`, ch: [`First law: ${s[1]}`, "Second law: the object accelerates because the net force on it is large.", "Third law: an equal and opposite reaction force pushes the object.", "None of Newton's laws explain this."],
      why: "First law (inertia): an object keeps its velocity unless a net force acts on it." }] };
  });
  add("u3-no-force", 3, "b", () => ({ qs: [{ q: "A puck slides across perfectly frictionless ice. What is needed to keep it moving at a constant speed in a straight line?", ch: ["Nothing; no net force is needed.", "A constant forward force", "A force that keeps increasing", "A force equal to its weight"],
    why: "Newton's first law: with no net force, an object moving at a constant velocity keeps that velocity." }] }));
  add("u3-spring-scale", 3, "b", () => {
    const W = pick([5, 10, 20]), wall = Math.random() < 0.4;
    return { fig: DIAG() ? DIAG().spring({ W, wall }) : "", qs: [{ q: wall ? `A spring scale is tied to a wall on one end. The other end is attached by a string over a pulley to a hanging ${W} N weight. Everything is at rest. What does the scale read?`
      : `A spring scale hangs between two strings. Each string goes over a pulley to a hanging ${W} N weight, one on each side. Everything is at rest. What does the scale read?`,
      ch: [`${W} N`, "0 N", `${2 * W} N`, `${W / 2} N`], fixed: true, a: 0,
      why: `The scale reads the tension in the string pulling on it. Each hanging weight is at rest, so $F_T = F_g = ${W}$ N. ${wall ? "The wall" : "The second weight"} just holds the other end; it does not add to the reading.` }] };
  });
  add("u3-xnet-eq", 3, "b", () => {
    const D = DIAG(); const fig = D ? D.fbd([[0, 75, sub("F", "A")], [180, 48, sub("F", "kf")], [90, 62, sub("F", "N")], [270, 62, sub("F", "g")]]) : "";
    return { fig, qs: [{ q: "A box of mass $m$ is pulled across a level floor with coefficient of kinetic friction $\\mu_k$. Its free-body diagram is shown. Which is the net force equation for the x-direction?",
      ch: ["$F_A - \\mu_k mg = ma_x$", "$F_N - \\mu_k mg = ma_x$", "$F_A + \\mu_k mg = ma_x$", "$F_g - \\mu_k mg = ma_x$"],
      why: "Only $F_A$ (right, +) and $F_{kf}$ (left, −) are along x. $F_{kf} = \\mu_k F_N$, and with no vertical acceleration $F_N = mg$: $F_A - \\mu_k mg = ma_x$." }] };
  });
  add("u3-xnet-angled", 3, "h", () => {
    const D = DIAG(); const fig = D ? D.fbd([[30, 78, sub("F", "A")], [180, 48, sub("F", "kf")], [90, 52, sub("F", "N")], [270, 66, sub("F", "g")]]) : "";
    return { fig, qs: [{ q: "A sled of mass $m$ is pulled by a rope at angle $\\theta$ above the horizontal across rough snow. Which is the net force equation for the y-direction (no vertical acceleration)?",
      ch: ["$F_N + F_A\\sin\\theta - mg = 0$", "$F_N - mg = 0$", "$F_N - F_A\\sin\\theta - mg = 0$", "$F_N + F_A\\cos\\theta - mg = 0$"],
      why: "Split $F_A$: its y-component $F_A\\sin\\theta$ points up. Up is +: $F_N + F_A\\sin\\theta - F_g = 0$. So the rope makes the normal force smaller than $mg$." }] };
  });
  add("u3-fn-angle", 3, "h", () => {
    const push = Math.random() < 0.5;
    return { fig: DIAG() ? DIAG().pull({ m: "box", th: 30, thl: "θ", push, sub: push ? "P" : "T" }) : "", qs: [{ q: `${pick(["Mrs. Codding", "Mr. Lehman", "Dr. Shafer"])} ${push ? "pushes a box across the floor with a force angled downward" : "pulls a box across the floor with a rope angled upward"}. Compared to $mg$, the normal force on the box is`, ch: [push ? "Greater than $mg$" : "Less than $mg$", push ? "Less than $mg$" : "Greater than $mg$", "Equal to $mg$", "Zero"],
      why: push ? "The push has a downward y-component, so the floor must push up harder: $F_N = mg + F_A\\sin\\theta$." : "The rope has an upward y-component that helps hold the box up: $F_N = mg - F_A\\sin\\theta$." }] };
  });
  add("u3-mass-friction", 3, "b", () => ({ qs: [{ q: "A crate slides across a level floor. If a heavier crate made of the same material slides across the same floor, how does the kinetic friction force ($F_{kf}$) change?", ch: ["It increases, because the normal force increases.", "It increases, because the coefficient of friction increases.", "It decreases, because there is more force of gravity.", "It does not change."],
    why: "$F_{kf} = \\mu_k F_N$. Same materials means the same $\\mu_k$, but more mass means a bigger normal force, so more friction." }] }));
  add("u3-elevator", 3, "b", () => {
    const s = pick([["starts moving upward (speeding up)", "more"], ["moves upward and slows to a stop", "less"], ["starts moving downward (speeding up)", "less"], ["moves downward and slows to a stop", "more"], ["moves upward at a constant speed", "the same"]]);
    return { fig: DIAG() ? DIAG().elevator({ moving: /upward/.test(s[0]) ? "up" : "down" }) : "", qs: [{ q: `${name()} stands on a bathroom scale in an elevator that ${s[0]}. Compared to standing still, the scale reads`, ch: ["More than their weight", "Less than their weight", "The same as their weight", "Zero"], fixed: true, a: ["more", "less", "the same"].indexOf(s[1]),
      why: `The scale reads the normal force. ${s[1] === "the same" ? "Constant speed means balanced forces, so $F_N = F_g$." : s[1] === "more" ? "The acceleration points up, so the net force is up: $F_N > F_g$." : "The acceleration points down, so the net force is down: $F_N < F_g$."}` }] };
  });
  add("u3-elevator-force", 3, "b", () => ({ fig: DIAG() ? DIAG().elevator({ acc: "up" }) : "", qs: [{ q: "You stand in an elevator that starts to accelerate upward. Which force on you is responsible for accelerating you upward?", ch: ["The normal force ($F_N$) from the floor", "The force of gravity ($F_g$)", "The tension in the elevator cable ($F_T$)", "There is no upward force on you."],
    why: "Only two forces act on you: gravity (down) and the normal force from the floor (up). For you to accelerate up, $F_N$ must be bigger than $F_g$. The cable pulls on the elevator, not on you." }] }));
  add("u3-elevator-calc", 3, "h", () => {
    const m = pick([50, 55, 60, 65, 70]), a = pick([1.5, 2, 2.5, 3]), up = Math.random() < 0.5, F = m * (g + (up ? a : -a));
    const r = nums(F, [m * g, m * (g + (up ? -a : a)), m * a, m * g + a], "N");
    return { fig: DIAG() ? DIAG().elevator({ m, acc: up ? "up" : "down" }) : "", qs: [{ ...r, q: `A ${m} kg student stands on a scale in an elevator that is accelerating ${up ? "upward" : "downward"} at ${a} m/s². Calculate the scale reading ($F_N$).`,
      why: `Up is +. $\\Sigma F_y = F_N - mg = ma$ with $a = ${up ? "+" : "-"}${a}$: $F_N = m(g ${up ? "+" : "-"} a) = (${m})(9.8 ${up ? "+" : "-"} ${a}) = ${sf(F)}$ N.` }] };
  });
  add("u3-newton2", 3, "b", () => {
    const F = pick([10, 12, 18, 20, 24, 30, 40]), m = pick([2, 3, 4, 5, 8]), a = F / m;
    const r = nums(a, [F * m, m / F, F / m / 2, F - m], "m/s²");
    return { qs: [{ ...r, q: `A net force of ${F} N acts on a ${m} kg cart. Calculate the cart's acceleration.`, why: `$\\Sigma F = ma$, so $a = \\dfrac{\\Sigma F}{m} = \\dfrac{${F}}{${m}} = ${sf(a)}$ m/s².` }] };
  });
  add("u3-net-dir", 3, "b", () => {
    // Riley 12-10 bug fix: the smaller force can be listed first, and either side can be bigger.
    let big = pick([30, 40, 50, 60, 80]), small = pick([10, 20, 25, 35]);
    while (small >= big) small = pick([10, 20, 25]);
    const m = pick([5, 10]), bigDir = pick(["right", "left"]), smallDir = bigDir === "right" ? "left" : "right";
    const list = pick([true, false]) ? `${big} N to the ${bigDir} and ${small} N to the ${smallDir}` : `${small} N to the ${smallDir} and ${big} N to the ${bigDir}`;
    const d = big - small, R = bigDir === "right" ? big : small, Lf = bigDir === "right" ? small : big;
    return { qs: [{ q: `Two forces act on a ${m} kg box on frictionless ice: ${list}. What is the net force?`, ch: [`${d} N to the ${bigDir}`, `${big + small} N to the ${bigDir}`, `${d} N to the ${smallDir}`, `${sf(Math.hypot(big, small))} N to the ${bigDir}`],
      why: `Right is +: $\\Sigma F = ${R} - ${Lf} = ${R - Lf}$ N, so ${d} N to the ${bigDir}.` }] };
  });
  add("u3-weight-moon", 3, "b", () => ({ qs: [{ q: "An astronaut travels from Earth to the Moon. Which is true?", ch: ["Her mass stays the same, but her weight is less.", "Her mass and weight both stay the same.", "Her mass is less, but her weight stays the same.", "Her mass and weight are both less."],
    why: "Mass is the amount of matter, so it does not change. Weight is $F_g = mg$, and $g$ is smaller on the Moon." }] }));
  add("u3-weight-calc", 3, "b", () => {
    // masses that fit the object (no 70 kg backpacks or 4 kg students)
    const [obj, m] = pick([["backpack", pick([4, 6.5, 8])], ["dog", pick([12, 25, 30])], ["box of yarn", pick([2.5, 4, 6.5])], ["student", pick([55, 62, 70])]]);
    const F = m * g, r = nums(F, [m, m / g, m * 10 * 2, g / m], "N");
    return { qs: [{ ...r, q: `Calculate the force of gravity ($F_g$) on a ${m} kg ${obj}.`, why: `$F_g = mg = (${m})(9.8) = ${sf(F)}$ N.` }] };
  });
  add("u3-ramp-gx", 3, "b", () => {
    const m = pick([3, 4.5, 5, 6.7, 8, 10]), th = pick([20, 25, 30, 35, 40]), F = m * g * Math.sin(rad(th));
    const D = DIAG(), fig = D ? D.ramp({ m, th }) : "";
    const r = nums(F, [m * g * Math.cos(rad(th)), m * g, m * Math.sin(rad(th)), m * g * Math.tan(rad(th))], "N");
    return { fig, lead: `A ${m} kg box is released from rest on a frictionless ramp tilted at ${th}°. Use this situation`,
      qs: [{ q: "Which force makes the box accelerate down the ramp?", ch: ["$F_{gx}$, the component of gravity along the ramp", "$F_{gy}$, the component of gravity into the ramp", "The normal force ($F_N$)", "The force of the ramp"],
        why: "Tilt the axes along the ramp. Only the x-component of gravity, $F_{gx} = mg\\sin\\theta$, points along the ramp. $F_N$ and $F_{gy}$ cancel." },
      { ...r, q: "Calculate the size of the force acting down the ramp.", why: `$F_{gx} = mg\\sin\\theta = (${m})(9.8)\\sin(${th}°) = ${sf(F)}$ N.` },
      { q: "If the ramp were made steeper, what would happen to the force acting down the ramp?", ch: ["It would increase.", "It would decrease.", "It would stay the same.", "Unable to determine"], tail: 1,
        why: "$F_{gx} = mg\\sin\\theta$, and $\\sin\\theta$ gets bigger as the angle gets bigger." }] };
  });
  add("u3-ramp-a", 3, "h", () => {
    const th = pick([15, 20, 25, 30, 35]), a = g * Math.sin(rad(th));
    const r = nums(a, [g * Math.cos(rad(th)), g, g * Math.tan(rad(th)), g * Math.sin(rad(th)) / 2], "m/s²");
    return { fig: DIAG() ? DIAG().ramp({ m: "cart", th }) : "", qs: [{ ...r, q: `A cart rolls down a frictionless ramp tilted at ${th}°. Calculate its acceleration.`, why: `$\\Sigma F_x = mg\\sin\\theta = ma$, so the mass cancels: $a = g\\sin\\theta = (9.8)\\sin(${th}°) = ${sf(a)}$ m/s².` }] };
  });
  add("u3-ramp-fn", 3, "h", () => {
    const steeper = Math.random() < 0.5;
    return { fig: DIAG() ? DIAG().ramp({ m: "box", th: 30, thl: "θ", nomu: true }) : "", qs: [{ q: `A box rests on a ramp. If the ramp is made ${steeper ? "steeper" : "less steep"}, what happens to the normal force on the box?`, ch: [steeper ? "It decreases." : "It increases.", steeper ? "It increases." : "It decreases.", "It stays the same.", "It becomes zero."],
      why: `With no acceleration into the ramp, $F_N = F_{gy} = mg\\cos\\theta$. $\\cos\\theta$ gets ${steeper ? "smaller" : "bigger"} as the angle gets ${steeper ? "bigger" : "smaller"}.` }] };
  });
  add("u3-ramp-mass", 3, "h", () => ({ fig: DIAG() ? DIAG().ramp({ m: "cart", th: 30, thl: "θ" }) : "", qs: [{ q: "Two carts, one with twice the mass of the other, roll down the same frictionless ramp. How do their accelerations compare?", ch: ["They are the same.", "The heavier cart's is twice as big.", "The lighter cart's is twice as big.", "Unable to determine"], tail: 1,
    why: "$a = g\\sin\\theta$: the mass cancels out of $mg\\sin\\theta = ma$." }] }));
  add("u3-hang-system", 3, "h", () => {
    const W1 = pick([5, 8, 10, 12]), W2 = pick([2, 3, 4]);
    const fig = `<svg class="mcg" viewBox="0 0 260 150" width="260" height="150" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">
      <rect x="10" y="60" width="200" height="10" fill="#ddd" stroke="#000"/><line x1="20" y1="70" x2="20" y2="145" stroke="#000" stroke-width="3"/>
      <rect x="70" y="28" width="56" height="32" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="98" y="49" text-anchor="middle">${W1} N</text>
      <line x1="126" y1="44" x2="212" y2="44" stroke="#000" stroke-width="1.5"/><circle cx="218" cy="52" r="8" fill="#fff" stroke="#000" stroke-width="1.5"/>
      <line x1="226" y1="52" x2="226" y2="95" stroke="#000" stroke-width="1.5"/><rect x="208" y="95" width="36" height="30" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="226" y="115" text-anchor="middle">${W2} N</text></g></svg>`;
    return { fig, lead: `A ${W1} N block sits on a table, tied by a string over a pulley to a hanging ${W2} N block. Neither block is moving. Use this situation`,
      qs: [{ q: `What force keeps the ${W1} N block from sliding, and how big is it?`, ch: [`Static friction, ${W2} N`, `Static friction, ${W1} N`, `Kinetic friction, ${W2} N`, `The normal force, ${W1} N`],
        why: `Start with the hanging block at rest: $F_T = ${W2}$ N. On the table block, balanced forces in x: $F_T - F_{sf} = 0$, so static friction is ${W2} N (not moving, so static).` },
      { q: `How does the tension pulling on the ${W1} N block compare to the tension pulling on the ${W2} N block?`, ch: ["They are the same.", `It is greater on the ${W1} N block.`, `It is greater on the ${W2} N block.`, "Unable to determine"], tail: 1,
        why: "It is one light string over a frictionless pulley, so the tension is the same everywhere in it." },
      { q: "Which change could get the blocks moving?", ch: [`Add mass to the hanging ${W2} N block`, `Add mass to the ${W1} N block`, "Use a rougher table surface", "Use a longer string"],
        why: "More hanging weight means more tension pulling the table block. If it gets bigger than the maximum static friction, $F_{sf,max} = \\mu_s F_N$, the blocks start to move. Adding mass to the table block or a rougher table increases the maximum friction instead." }] };
  });
  add("u3-atwood-max", 3, "h", () => ({ fig: DIAG() ? DIAG().cartHanger({ m1: "A", m2: "B" }).replace(/m₁ = A kg/, "A").replace(/m₂ = B kg/, "B") : "",
    lead: "Block A sits on a frictionless, level table and is tied by a light string over a pulley to hanging block B. Use this situation",
    qs: [{ q: "What is the greatest acceleration this system could possibly have, no matter what the masses are?", ch: ["9.8 m/s²", "19.6 m/s²", "4.9 m/s²", "There is no limit."], fixed: true, a: 0,
      why: "With the system: $m_B g = (m_A + m_B)a$, so $a = \\dfrac{m_B g}{m_A + m_B}$. This is always less than $g$ and gets close to 9.8 m/s² only when B is much heavier than A." },
    { q: "True or false: with no friction on the table, the system accelerates even if block B is much lighter than block A.", ch: ["True", "False", "Unable to determine"], fixed: true, a: 0,
      why: "With no friction, nothing in the x-direction opposes the tension, so any hanging weight gives a net force and an acceleration (it may be small)." }] }));
  add("u3-system-a", 3, "b", () => {
    const m1 = pick([2, 3, 4, 5]), m2 = pick([1, 2, 3]), F = pick([12, 15, 18, 20, 24, 30]), a = F / (m1 + m2), who = pick(["Mrs. Codding", "Mr. Peck", "Mrs. Kraus"]);
    const r = nums(a, [F / m1, F / m2, F * (m1 + m2), F / (m1 + m2) / 2], "m/s²");
    return { fig: DIAG() ? DIAG().train({ back: m2, front: m1, F, what: "sled", note: "frictionless ice" }) : "", qs: [{ ...r, q: `${who} pulls two sleds tied together across frictionless ice with a horizontal force of ${F} N. The sleds have masses of ${m1} kg and ${m2} kg. Calculate their acceleration.`,
      why: `Use the system: the tension between the sleds is an internal pair and cancels. $\\Sigma F_{sys} = m_{sys}a$: $a = \\dfrac{${F}}{${m1} + ${m2}} = ${sf(a)}$ m/s².` }] };
  });
  add("u3-system-T", 3, "h", () => {
    const m1 = pick([2, 3, 4]), m2 = pick([1, 2, 3, 5]), F = pick([12, 18, 24, 30]), a = F / (m1 + m2), T = m2 * a;
    const r = nums(T, [F, m1 * a, F / 2, F - m1], "N");
    return { fig: DIAG() ? DIAG().train({ back: m2, front: m1, F, what: "cart" }) : "", qs: [{ ...r, q: `A ${F} N horizontal force pulls a ${m1} kg cart, which pulls a ${m2} kg cart behind it by a light string. The floor is frictionless. Calculate the tension in the string between the carts.`,
      why: `System: $a = \\dfrac{${F}}{${m1 + m2}} = ${sf(a)}$ m/s². One object (the back cart, only the string pulls it): $F_T = m_2 a = (${m2})(${sf(a)}) = ${sf(T)}$ N.` }] };
  });
  add("u3-internal", 3, "b", () => ({ fig: DIAG() ? DIAG().train({ back: "block 1", front: "block 2", F: null, note: "" }) : "", qs: [{ q: "Two blocks tied together are pulled across the floor. When you write one net force equation for the whole system, why does the tension in the string between them cancel out?", ch: ["It pulls forward on one block and backward on the other with the same size (an internal pair).", "Tension is always zero between two blocks.", "Tension is balanced by friction.", "Tension only acts on the hanging block."],
    why: "The string pulls the back block forward and the front block backward with equal forces. Inside the system, those two cancel." }] }));
  add("u3-static-friction", 3, "b", () => {
    const m = pick([10, 15, 20, 25]), mu = pick([0.4, 0.5, 0.6]), max = mu * m * g, P = Math.round(max * pick([0.3, 0.5, 0.6]));
    return { fig: DIAG() ? DIAG().pull({ m, F: P, push: true, note: "at rest" }) : "", qs: [{ q: `${name()} pushes horizontally with ${P} N on a ${m} kg crate, but it does not move ($\\mu_s = ${mu}$). How big is the static friction force on the crate?`, ...nums(P, [max, m * g, 0, max - P], "N"),
      why: `The crate is at rest, so the forces are balanced: $F_{sf} = F_P = ${P}$ N. The maximum static friction, $\\mu_s F_N = ${sf(max)}$ N, is only the limit; friction only matches the push.` }] };
  });
  add("u3-kinetic-calc", 3, "b", () => {
    const m = pick([5, 8, 10, 12, 20]), mu = pick([0.15, 0.2, 0.25, 0.3, 0.4]), F = mu * m * g;
    const r = nums(F, [mu * m, m * g, m * g / mu, mu * g], "N");
    return { qs: [{ ...r, q: `A ${m} kg box slides across a level floor. The coefficient of kinetic friction is ${mu}. Calculate the kinetic friction force on the box.`, why: `No vertical acceleration, so $F_N = mg$. $F_{kf} = \\mu_k F_N = (${mu})(${m})(9.8) = ${sf(F)}$ N.` }] };
  });
  add("u3-const-speed", 3, "b", () => {
    const F = pick([25, 40, 60, 75, 90]), who = pick(["Mr. Lehman", "Mrs. Luksic", "Dr. Shafer"]);
    return { fig: DIAG() ? DIAG().pull({ m: "sled", F, sub: "A", note: "constant speed" }) : "", qs: [{ q: `${who} pulls a sled horizontally across the snow at a constant speed with a force of ${F} N. How big is the kinetic friction force on the sled?`, ch: [`${F} N`, `Less than ${F} N`, `More than ${F} N`, "Unable to determine without the mass"], fixed: true, a: 0,
      why: `Constant speed means balanced forces: $\\Sigma F_x = F_A - F_{kf} = 0$, so $F_{kf} = ${F}$ N.` }] };
  });
  add("u3-fbd-flight", 3, "b", () => {
    const up = Math.random() < 0.5;
    return { qs: [{ q: `${name()} throws a ball, which is now moving ${up ? "upward" : "downward"} through the air. Ignore air resistance. Which forces act on the ball?`, ch: ["Only gravity, downward", `Gravity downward and the force of the throw ${up ? "upward" : "forward"}`, "No forces; it is moving on its own", "Gravity downward and a normal force upward"],
      why: "Once the ball leaves the hand, nothing is touching it. The only force is gravity. The force of the throw only acted while the hand touched the ball." }] };
  });
  add("u3-fbd-count", 3, "b", () => {
    const s = pick([["A book rests on a level table.", "Gravity and the normal force", "Balanced: the table pushes up as hard as gravity pulls down."], ["A lamp hangs at rest from a cord.", "Gravity and tension", "Only the cord and Earth exert forces on the lamp."], ["A box is pushed across a rough floor at a constant speed.", "Gravity, the normal force, the push, and kinetic friction", "Two vertical forces and two horizontal forces, balanced in each direction."]]);
    const all = ["Gravity and the normal force", "Gravity and tension", "Gravity, the normal force, the push, and kinetic friction", "Gravity only", "Gravity, the normal force, and static friction"].filter(x => x !== s[1]);
    return { qs: [{ q: `${s[0]} Which list includes every force acting on it?`, ch: [s[1], ...shuf(all).slice(0, 3)], why: s[2] }] };
  });
  add("u3-friction-dir", 3, "b", () => ({ qs: [{ q: "A box slides to the right across the floor and slows down. Which way does the kinetic friction force on the box point?", ch: ["To the left", "To the right", "Up", "Down"], fixed: true, a: 0,
    why: "Kinetic friction always opposes the sliding motion. The box slides right, so friction points left (which is also why it slows down)." }] }));
  add("u3-net-zero-moving", 3, "b", () => ({ qs: [{ q: "The net force on a moving car is zero. What is the car doing?", ch: ["Moving at a constant speed in a straight line", "Slowing down to a stop", "Speeding up slowly", "It must be at rest."],
    why: "Zero net force means zero acceleration (first law). A moving car with zero acceleration keeps a constant velocity." }] }));
  add("u3-double-force", 3, "b", () => {
    const w = pick(["F", "m"]);
    return { qs: [{ q: w === "F" ? "The net force on a cart is doubled while its mass stays the same. Its acceleration is" : "The same net force acts on a cart, but the cart's mass is doubled. Its acceleration is", ch: w === "F" ? ["Doubled", "Halved", "Unchanged", "Four times as big"] : ["Halved", "Doubled", "Unchanged", "One fourth as big"],
      why: `$a = \\dfrac{\\Sigma F}{m}$. ${w === "F" ? "Doubling the top doubles a." : "Doubling the bottom halves a."}` }] };
  });
  add("u3-fn-scale", 3, "b", () => {
    const m = pick([2, 3, 4, 5]), down = Math.random() < 0.5;
    // a pull up has to be smaller than the weight, or the box would lift off (no negative normal force)
    let F = pick([10, 15, 20]); if (!down && F >= m * g - 3) F = 10;
    const FN = m * g + (down ? F : -F);
    const r = nums(FN, [m * g, m * g + (down ? -F : F), F, m * g * 2], "N");
    return { fig: DIAG() ? DIAG().normal({ m, F, dir: down ? "down" : "up" }) : "", qs: [{ ...r, q: `A ${m} kg box rests on a table. ${name()} ${down ? "pushes down" : "pulls up"} on it with a force of ${F} N, but the box stays at rest. Calculate the normal force on the box.`,
      why: `Balanced forces, up is +: $F_N ${down ? "- F_{hand}" : "+ F_{hand}"} - F_g = 0$, so $F_N = (${m})(9.8) ${down ? "+" : "-"} ${F} = ${sf(FN)}$ N.` }] };
  });

  // ----- quick Newton's-law concept questions (Riley 12-08: the Unit 3 practice should be short, quick, conceptual, few or no calculations) -----
  add("q-net-const", 3, "b", () => {
    const s = pick(["Mrs. Gordon jogs down a straight road at a constant velocity.", "An elevator rises at a steady 2 m/s.", "Mr. White's car cruises down the highway at a constant 30 m/s.", "A curling stone glides across frictionless ice at 1.5 m/s.", "A raindrop falls at a constant speed."]);
    return { qs: [{ q: `${s} What is the net force on it?`, ch: ["Zero", "A force in the direction it is moving", "A force equal to its weight", "A force that slowly decreases"],
      why: "Constant velocity means no acceleration, so the forces are balanced and the net force is zero. Moving does not need a net force." }] };
  });
  add("q-mass-ratio", 3, "b", () => {
    const k = pick([2, 3, 4]), who = pick(["Mr. Peck", "Mrs. Codding", "Dr. Shafer"]);
    const frac = { 2: "half", 3: "one-third", 4: "one-fourth" }[k];
    return { qs: [{ q: `${who} pushes two carts with the same net force. One cart has ${k} times the mass of the other. How does the heavier cart's acceleration compare?`,
      ch: [`It is ${frac} as large.`, `It is ${k} times as large.`, "It is the same.", `It is ${k * k} times as large.`],
      why: `$a = \\dfrac{\\Sigma F}{m}$. Same net force and ${k} times the mass gives ${frac} the acceleration.` }] };
  });
  add("q-both-change", 3, "h", () => {
    const [f, m] = pick([[2, 2], [2, 0.5], [3, 3], [0.5, 2], [4, 2]]), r = f / m;
    const word = x => x === 1 ? "It stays the same." : x > 1 ? `It becomes ${x} times as large.` : `It becomes ${x === 0.5 ? "half" : x === 0.25 ? "one-fourth" : sf(x)} as large.`;
    const fw = f >= 1 ? `multiplied by ${f}` : "cut in half", mw = m >= 1 ? `multiplied by ${m}` : "cut in half";
    const cands = [...new Set([r, f * m, f, 1 / r, 1].map(x => +x.toFixed(3)))];
    return { qs: [{ q: `The net force on a cart is ${fw}, and the cart's mass is ${mw}. What happens to its acceleration?`, ch: [word(r), ...cands.filter(x => x !== +r.toFixed(3)).slice(0, 3).map(word)],
      why: `$a = \\dfrac{\\Sigma F}{m}$: the new acceleration is $\\dfrac{${f}}{${m}} = ${sf(r)}$ times the old one.` }] };
  });
  add("q-top-net", 3, "h", () => ({ qs: [{ q: `${pick(["Mr. Vincenzo shoots a basketball", "Mrs. Luksic tosses a softball", "Margot throws a ball"])} straight up. At the highest point it is at rest for an instant. Ignore air resistance. What is the net force on it at that instant?`,
    ch: ["$mg$, downward", "Zero", "$mg$, upward", "Less than $mg$, downward"],
    why: "Gravity still acts at the top and nothing else does, so the net force is $mg$ down. Being at rest for an instant is not the same as balanced forces." }] }));
  add("q-terminal", 3, "b", () => {
    const s = pick(["Mr. Lehman skydives and reaches a constant (terminal) speed.", "A coffee filter falls at a constant speed.", "A raindrop reaches its terminal speed."]);
    return { qs: [{ q: `${s} How does the air resistance force compare with its weight ($F_g$)?`, ch: ["It is equal to $F_g$.", "It is less than $F_g$.", "It is greater than $F_g$.", "It is zero."],
      why: "Constant speed means balanced forces: air resistance up equals gravity down." }] };
  });
  add("q-earth-pair", 3, "b", () => {
    const F = pick([0.6, 1.4, 2.5, 5]), obj = pick(["a baseball", "an apple", "a softball", "a textbook"]);
    return { qs: [{ q: `${obj[0].toUpperCase() + obj.slice(1)} falls. Earth pulls down on it with a ${F} N force. What force does it exert on Earth?`,
      ch: [`${F} N, upward`, `${F} N, downward`, "None; it is too small to pull on Earth", `Much less than ${F} N, upward`],
      why: "Third law: Earth pulls the object down, so the object pulls Earth up with the same size force. Earth barely accelerates because its mass is huge." }] };
  });
  add("q-propel", 3, "b", () => {
    const s = pick([
      ["Mrs. Kraus swims forward by pushing water backward with her arms. Which force moves her forward?", "The water's forward push on her", "Her backward push on the water", "Her weight"],
      ["A rocket pushes hot gas downward out of its engine. Which force pushes the rocket up?", "The gas's upward push on the rocket", "The rocket's downward push on the gas", "The rocket's weight"],
      ["Mrs. Kraus jumps straight up off the gym floor. Which force pushes her up?", "The floor's upward push on her feet", "Her downward push on the floor", "Her weight"],
      ["Dr. Shafer rows a boat by pushing the oars backward against the water. Which force moves the boat forward?", "The water's forward push on the oars", "The oars' backward push on the water", "The boat's weight"]]);
    return { qs: [{ q: s[0], ch: [s[1], s[2], s[3], "Nothing; it moves on its own"],
      why: "To move forward (or up), something else must push on you. You push backward (or down), and by the third law it pushes you forward (or up) with an equal force." }] };
  });
  add("q-tension-ratio", 3, "h", () => {
    const [mb, mf, ans] = pick([["m", "m", "$\\dfrac{1}{2}F$"], ["2m", "m", "$\\dfrac{2}{3}F$"], ["m", "2m", "$\\dfrac{1}{3}F$"], ["m", "3m", "$\\dfrac{1}{4}F$"]]);
    const all = ["$\\dfrac{1}{2}F$", "$\\dfrac{2}{3}F$", "$\\dfrac{1}{3}F$", "$\\dfrac{1}{4}F$", "$F$", "$2F$", "Zero"].filter(x => x !== ans);
    return { fig: DIAG() ? DIAG().train({ back: mb, front: mf, F: "F", what: "sled", note: "frictionless ice" }) : "", qs: [{ q: `Mr. Peck pulls two sleds tied together across frictionless ice with a force $F$ on the front sled. The back sled has mass $${mb}$ and the front sled has mass $${mf}$. What is the tension in the rope between them?`,
      ch: [ans, "$F$", ...shuf(all.filter(x => x !== "$F$")).slice(0, 2)],
      why: `System: $a = \\dfrac{F}{m_{sys}}$. One object (the back sled, only the rope pulls it): $F_T = m_{back}\\,a$, which is the back sled's share of the total mass times $F$: ${ans}.` }] };
  });
  add("q-normal-rest", 3, "b", () => {
    const W = pick([20, 35, 50, 80]), ramp = Math.random() < 0.35;
    return ramp ? { fig: DIAG() ? DIAG().ramp({ m: `${W} N`, th: 25, thl: "θ", nomu: true }) : "", qs: [{ q: `A box that weighs ${W} N rests on a ramp. How does the normal force on the box compare with ${W} N?`, ch: [`Less than ${W} N`, `Equal to ${W} N`, `More than ${W} N`, "Zero"],
      why: "On a ramp, the normal force only balances the part of gravity into the ramp: $F_N = mg\\cos\\theta$, which is less than $mg$." }] }
      : { qs: [{ q: `A box that weighs ${W} N sits at rest on a level table. What is the normal force on the box?`, ch: [`${W} N, upward`, `${W} N, downward`, "0 N", `More than ${W} N, upward`],
        why: "At rest with balanced forces: the table pushes up exactly as hard as gravity pulls down." }] };
  });
  add("q-net-dir", 3, "b", () => {
    const s = pick([["A car moving east slows down.", "West"], ["A ball moving up slows down.", "Down"], ["A cart moving west speeds up.", "West"], ["An elevator moving down slows to a stop.", "Up"]]);
    const dirs = s[1] === "West" || s[1] === "East" ? ["West", "East", "There is no net force.", "Down"] : ["Up", "Down", "There is no net force.", "East"];
    return { qs: [{ q: `${s[0]} Which way does the net force on it point?`, ch: [s[1], ...dirs.filter(x => x !== s[1])].slice(0, 4),
      why: "The net force always points the same way as the acceleration. Slowing down means the acceleration points opposite the motion; speeding up means it points with the motion." }] };
  });
  add("q-same-fall", 3, "b", () => ({ qs: [{ q: `${pick(["Mr. Madigan", "Mrs. McCarthy", "Mr. Jantz"])} drops a 5 kg bowling ball and a 0.5 kg softball at the same time from the same height. Ignore air resistance. Which lands first?`,
    ch: ["They land at the same time.", "The bowling ball", "The softball", "Unable to determine"], tail: 1,
    why: "The bowling ball has 10 times the force of gravity but also 10 times the mass, so $a = \\dfrac{mg}{m} = g$ for both." }] }));
  add("q-static-kinetic", 3, "b", () => ({ qs: [{ q: "It takes a bigger push to get a heavy box started than to keep it sliding at a constant speed. What does this tell you?", ch: ["The maximum static friction is bigger than the kinetic friction.", "Kinetic friction is bigger than static friction.", "Friction disappears once the box moves.", "The box gets lighter when it moves."],
    why: "Before it slides, static friction can grow up to $\\mu_s F_N$. Once it slides, kinetic friction $\\mu_k F_N$ is usually smaller, because $\\mu_k < \\mu_s$." }] }));
  add("q-mass-weight-units", 3, "b", () => ({ qs: [{ q: "Which pair of units is correct?", ch: ["Mass in kilograms (kg), weight in newtons (N)", "Mass in newtons (N), weight in kilograms (kg)", "Mass and weight both in kilograms (kg)", "Mass and weight both in newtons (N)"],
    why: "Mass is an amount of matter (kg). Weight is a force, $F_g = mg$, so it is in newtons." }] }));
  add("q-rolling-slows", 3, "b", () => ({ qs: [{ q: `${pick(["Ivy", "Phoebe"])} nudges a ball, and it rolls across the floor and slowly stops. Why does it stop?`, ch: ["Friction acts opposite its motion.", "The force from the nudge runs out.", "Objects naturally come to rest.", "Gravity pulls it backward."],
    why: "Moving objects keep moving unless a force acts (first law). Friction from the floor opposes the motion and slows the ball." }] }));
  add("q-pull-angle", 3, "b", () => ({ qs: [{ q: `${pick(["Mr. White", "Mrs. Codding"])} pulls a wagon with a rope. Which rope direction gives the biggest forward (horizontal) force for the same tension?`, ch: ["Horizontal", "30° above the horizontal", "60° above the horizontal", "Straight up"],
    why: "The forward part of the tension is $F_T\\cos\\theta$, which is biggest when $\\theta = 0°$ (horizontal)." }] }));

  // ----- Riley 12-11: gaps from the Unit 3 test MC map (skills the online practice did not cover). New situations, never the test's own items. -----
  add("q-drag-trip", 3, "h", () => {
    const obj = pick(["Mr. Vincenzo tosses a beach ball", "Mrs. Luksic tosses a badminton shuttlecock", "Margot throws a foam ball", "Mr. Madigan tosses a wiffle ball"]);
    const w = pick(["Frise", "aFall", "time", "aRise"]);
    const lead = `${obj} straight up. Air resistance cannot be ignored.`;
    if (w === "Frise") return { qs: [{ q: `${lead} While it rises, how does the net force on it compare with its weight ($F_g$)?`,
      ch: ["It points down and is greater than $F_g$.", "It points down and equals $F_g$.", "It points down and is less than $F_g$.", "It points up and is less than $F_g$."], fixed: true, a: 0,
      why: "Rising: gravity points down and air resistance opposes the motion, so it also points down. Both add, so the net force is bigger than $F_g$." }] };
    if (w === "aRise") return { qs: [{ q: `${lead} While it rises, how does the size of its acceleration compare with $g$?`,
      ch: ["It is greater than $g$.", "It equals $g$.", "It is less than $g$.", "It is zero."], fixed: true, a: 0,
      why: "Rising: gravity and air resistance both point down, so the net force is more than $mg$ and $a = \\dfrac{\\Sigma F}{m}$ is more than $g$." }] };
    if (w === "aFall") return { qs: [{ q: `${lead} After the highest point, it falls back down and has not reached a constant speed yet. How does the size of its acceleration compare with $g$?`,
      ch: ["It is less than $g$.", "It equals $g$.", "It is greater than $g$.", "It is zero."], fixed: true, a: 0,
      why: "Falling: gravity points down but air resistance opposes the motion, so it points up. The net force is less than $mg$, so $a$ is less than $g$." }] };
    return { qs: [{ q: `${lead} How does the time it takes to rise to the highest point compare with the time it takes to fall back to the same height?`,
      ch: ["Falling takes longer.", "Rising takes longer.", "The times are equal.", "It depends on the mass."], fixed: true, a: 0,
      why: "Air resistance adds to gravity on the way up (bigger acceleration, quick stop) and subtracts on the way down (smaller acceleration), and it covers the same height both ways. The smaller acceleration on the way down takes longer." }] };
  });
  add("q-push-apart", 3, "b", () => {
    const [a, b, k] = pick([["Mr. Jantz (90 kg)", "Margot (30 kg)", 3], ["Mr. Graham (100 kg)", "Mrs. Gordon (50 kg)", 2], ["A 200 kg canoe", "a 50 kg canoe", 4], ["Mr. White (120 kg)", "Mr. Peck (40 kg)", 3]]);
    const where = /canoe/.test(a) ? "sit at rest side by side on a still lake. The paddlers shove the canoes apart." : "stand at rest on ice skates and push off each other.";
    const small = b.replace(/ \(.*\)/, "").replace(/^a /, "the "), big = a.replace(/ \(.*\)/, "").replace(/^A /, "the ");
    const times = { 2: "twice", 3: "3 times", 4: "4 times" }[k];
    if (Math.random() < 0.5) return { qs: [{ q: `${a} and ${b} ${where} While they push, how does the size of ${small}'s acceleration compare with ${big}'s?`,
      ch: [`It is ${times} as large.`, "It is the same.", `It is ${{ 2: "half", 3: "one-third", 4: "one-fourth" }[k]} as large.`, `It is ${k * k} times as large.`],
      why: `Third law: the pushes are equal in size. Second law: $a = \\dfrac{F}{m}$, so ${times} less mass gives ${times} the acceleration.` }] };
    return { qs: [{ q: `${a} and ${b} ${where} Which statement is true while they push?`,
      ch: [`The pushes are equal in size, and ${small} has the larger acceleration.`, `The pushes are equal in size, and the accelerations are equal.`, `${big[0].toUpperCase() + big.slice(1)} pushes harder, and the accelerations are equal.`, "The lighter one pushes harder, because it has less mass."],
      why: "Third law: the two pushes are an interaction pair, so they are equal in size. Second law: the same force on less mass gives a larger acceleration." }] };
  });
  add("q-rough-ramp-mass", 3, "h", () => {
    const s = pick([
      ["Mr. Jantz rides a sled down a snowy hill (coefficient of kinetic friction $\\mu_k$). Margot climbs on behind him, so the sled carries more mass.", "the sled's acceleration down the hill"],
      ["Mrs. Codding lets a box of yarn slide down a rough ramp. She repeats it with the same box holding 3 times as much yarn (3 times the mass).", "the box's acceleration down the ramp"],
      ["Mr. Madigan shoves a box of baseballs up a rough ramp, and it slides to a stop. He repeats it at the same speed after adding baseballs (twice the mass).", "the distance the box slides up the ramp"]]);
    const up = /distance/.test(s[1]);
    return { fig: DIAG() ? DIAG().ramp({ m: "m", th: 25, thl: "θ", nomu: true }) : "", qs: [{ q: `${s[0]} Nothing else changes. What happens to ${s[1]}?`,
      ch: ["It stays the same.", up ? "It increases, because there is more mass to stop." : "It increases, because a larger weight pulls it down the ramp.", "It decreases, because the friction force is larger.", "It decreases, because there is more mass to speed up."], fixed: true, a: 0,
      why: up ? "Up the ramp: $a = g(\\sin\\theta + \\mu_k\\cos\\theta)$, with no $m$ in it. Gravity and friction both grow with mass, and so does the inertia, so the mass cancels and the distance is the same."
        : "Down the ramp: $a = g\\sin\\theta - \\mu_k g\\cos\\theta$, with no $m$ in it. More mass means more gravity along the ramp AND more friction AND more inertia, so the mass cancels." }] };
  });
  add("q-flight-row", 3, "b", () => {
    const obj = pick(["Mr. Graham hits a golf ball at an angle above the horizontal", "Mr. Vincenzo shoots a basketball at an angle toward the hoop", "Mrs. Luksic throws a softball at an angle to first base"]);
    const R = (a, b, c) => `Rising: ${a} · Top: ${b} · Falling: ${c}`;
    return { qs: [{ q: `${obj}. Ignore air resistance. Which describes the net force on the ball while it rises, at its highest point, and while it falls?`,
      ch: [R("$mg$, down", "$mg$, down", "$mg$, down"), R("$mg$, down", "zero", "$mg$, down"), R("forward and up", "forward", "$mg$, down"), R("up", "zero", "down")], fixed: true, a: 0,
      why: "After it leaves the hand or club, nothing touches it, so the only force is gravity: $mg$ down the whole flight. At the top it still moves forward and still accelerates down." }] };
  });
  add("q-riding-friction", 3, "b", () => {
    const [who, what, under] = pick([["Mr. Peck", "a bag of dog food", "the bed of his pickup truck"], ["Mrs. McCarthy", "a model bridge", "a rolling cart"], ["Mr. White", "a bin of footballs", "a flatbed cart"], ["Mrs. Codding", "a box of glassware", "a wagon"]]);
    const slow = Math.random() < 0.4;
    const moving = /truck/.test(under) ? (slow ? "brakes and slows down" : "speeds up from a stop") : (slow ? "is rolling forward and slows down" : "starts rolling forward and speeds up");
    const who2 = /truck/.test(under) ? `${who}'s truck` : `${who}'s ${under.replace(/^an? /, "")}`;
    return { qs: [{ q: `${what[0].toUpperCase() + what.slice(1)} sits in ${under}. ${who2[0].toUpperCase() + who2.slice(1)} ${moving}, and ${what.replace(/^an? /, "the ")} does not slide. Which force changes the speed of ${what.replace(/^an? /, "the ")}?`,
      ch: [`Static friction from ${under.replace(/^(an?|the) /, "the ")}, pointing ${slow ? "backward" : "forward"}`, `Static friction from ${under.replace(/^(an?|the) /, "the ")}, pointing ${slow ? "forward" : "backward"}`, `No force; it ${slow ? "slows" : "speeds up"} because of inertia`, `Kinetic friction from ${under.replace(/^(an?|the) /, "the ")}, pointing ${slow ? "backward" : "forward"}`], fixed: true, a: 0,
      why: `Only ${under.replace(/^(an?|the) /, "the ")} touches it, and the only sideways force it can exert is friction. It does not slide, so the friction is static. It ${slow ? "slows down" : "speeds up"}, so the net force (static friction) points ${slow ? "backward" : "forward"}.` }] };
  });
  add("q-tension-compare", 3, "h", () => {
    const w = pick(["three", "push", "hanger"]);
    if (w === "three") return { qs: [{ q: "Mr. Peck pulls three sleds tied in a line (A in front, then B, then C) across frictionless ice with a force $F$ on sled A. They speed up together. How does the tension in the rope between A and B compare with the tension in the rope between B and C?",
        ch: ["The rope between A and B pulls harder.", "The tensions are equal.", "The rope between B and C pulls harder.", "Both tensions equal $F$."], fixed: true, a: 0,
        why: "Use one object at a time: the A–B rope speeds up sleds B and C, but the B–C rope only speeds up sled C. More mass to speed up takes a bigger force." }] };
    if (w === "push") return { qs: [{ q: `${pick(["Mrs. Kraus", "Mr. Graham", "Dr. Shafer"])} pushes block 1 with a horizontal force $F$, and block 1 pushes block 2 ahead of it across a frictionless floor. How does the force block 1 exerts on block 2 compare with $F$?`,
      ch: ["It is less than $F$.", "It equals $F$.", "It is greater than $F$.", "It is zero, because block 2 is in front."], fixed: true, a: 0,
      why: "System: $a = \\dfrac{F}{m_1 + m_2}$. One object (block 2, only block 1 pushes it): $F_{12} = m_2 a$, which is only block 2's share of $F$." }] };
    return { fig: DIAG() ? DIAG().cartHanger({ m1: "M", m2: "m" }).replace(/m₁ = M kg/, "M").replace(/m₂ = m kg/, "m") : "",
      qs: [{ q: "A cart on a frictionless track is pulled by a string over a pulley to a hanging mass. The hanging mass speeds up as it falls. How does the tension in the string compare with the hanging mass's weight ($mg$)?",
        ch: ["It is less than $mg$.", "It equals $mg$.", "It is greater than $mg$.", "It is zero."], fixed: true, a: 0,
        why: "One object (the hanging mass): it accelerates down, so the net force on it is down. Gravity must be bigger than the tension: $F_T < mg$." }] };
  });
  add("q-const-v-hang", 3, "b", () => {
    const s = pick([["A crane lowers a steel beam at a constant speed.", "the tension in the cable", "the beam's"], ["A hot-air balloon sinks at a steady 1.0 m/s.", "the upward lift force", "the balloon's"], ["A helicopter lifts a crate straight up at a constant 3.0 m/s.", "the tension in the cable", "the crate's"], ["Mr. Lehman's parachute brings him down at a constant 5.0 m/s.", "the air resistance on him", "his"]]);
    const down = /lowers|sinks|down/.test(s[0]);
    return { qs: [{ q: `${s[0]} How does ${s[1]} compare with ${s[2]} weight ($F_g$)?`,
      ch: ["It equals $F_g$.", down ? `It is less than $F_g$, because it moves down.` : `It is greater than $F_g$, because it moves up.`, down ? "It is greater than $F_g$." : "It is less than $F_g$.", "It is zero."], fixed: true, a: 0,
      why: "Constant velocity means no acceleration, so the forces balance: the upward force equals $F_g$, whichever way it moves." }] };
  });

  const BY_ID = Object.fromEntries(BANK.map(b => [b.id, b]));
  // Riley 12-10: results by SECTION ("3.2 Newton's Second Law"), each with a link to that section's online practice.
  // [honors section, general section, template ids (without the u1-/u2-/u3-/q- prefix)]
  const SECS = [
    ["1.1", "1.1", "acc-meaning avg-vel disp-vs-dist signs vector"], ["1.2", "1.2", "accel-calc double-speed from-rest skid"],
    ["1.3", "1.3", "a-graph pick-vt pick-xt rest-on-graph slope-area two-cars-vt two-lines-xt two-xt vt-read vt-turn xt-read xt-segs"],
    ["1.4", "1.4", "drop-speed drop-time freefall-def max-height top"],
    ["2.1", "2.1", "1d-add angle-name signs"], ["2.3", "2.3", "comp"], ["2.4", "2.4", "resultant walk"],
    ["2.5", "2.5", "river river-time current-faster"], ["2.6", "2.5", "plane-wind"],
    ["2.7", "2.6", "horiz-time plane-drop same-height shared-t"], ["2.9", "2.8", "land-speed"],
    ["2.10", "2.10", "double-launch range-angle time-to-top top-of-flight vertical-shot three-knowns"],
    ["3.1", "3.1", "first-law inertia no-force net-zero-moving const-speed balanced net-const rolling-slows weight-calc weight-moon mass-weight-units fbd-count fbd-flight const-v-hang"],
    ["3.2", "3.2", "newton2 double-force net-dir mass-ratio both-change fa-graph xnet-eq xnet-angled pull-angle top-ball top-net same-fall terminal fn-angle fn-scale elevator elevator-calc elevator-force normal-rest spring-scale friction-dir kinetic-calc mass-friction static-friction static-kinetic drag-trip flight-row"],
    ["3.3", "3.3", "ramp-a ramp-fn ramp-gx ramp-mass rough-ramp-mass"],
    ["3.4", "3.4", "third-law mosquito runner earth-pair propel atwood-max hang-accel hang-system internal system-a tension-ratio push-apart riding-friction tension-compare"],
  ];
  const secOf = (cls, id, u) => {
    const k = id.replace(/^(u\d|q)-/, ""), row = SECS.find(r => r[0][0] === String(u) && r[2].split(" ").includes(k));
    const want = row ? row[cls === "general" ? 1 : 0] : null;
    const C = (window.CLASSES || []).find(x => x.id === cls), unit = C && (C.units || []).find(x => x.num === u);
    const it = want && unit && unit.items.find(i => i.sec && (i.sec === want || i.sec.split("–")[0] === want));
    if (!it) return [`Unit ${u}`, `${cls}-midterm-u${u}`, u * 100, "", `${cls}-unit-${u}`];
    const [a, b] = it.sec.split("–")[0].split(".").map(Number), sl = `${cls}-${it.sec.replace(/[.–]/g, "-").replace(/-+/g, "-")}`;
    return [it.title, `${sl}-practice`, a * 100 + b, it.sec, sl];
  };
  // per-test unit mix, close to last year's exams (honors 15/5/20 of 40, general 12/5/12 of 29)
  const QUOTA = { honors: { 1: 9, 2: 5, 3: 11 }, general: { 1: 9, 2: 6, 3: 10 } }, TOTAL = 25;   // Riley 12-08: 25 questions, like the real midterm
  const GRAPH = new Set(["u1-xt-read", "u1-vt-read", "u1-pick-xt", "u1-pick-vt", "u1-two-cars-vt", "u1-two-xt", "u1-a-graph", "u1-xt-segs", "u1-vt-turn", "u1-two-lines-xt", "u3-fa-graph"]);
  const GMIN = { 1: 4, 3: 1 }, GMIN_ONLY = {};
  // calculation-heavy templates are left out of the one-unit (Unit 3 test) practice: Riley wants quick concept questions there
  const CALC = new Set(["u3-hang-accel", "u3-elevator-calc", "u3-newton2", "u3-weight-calc", "u3-ramp-gx", "u3-ramp-a", "u3-system-a", "u3-system-T", "u3-static-friction", "u3-kinetic-calc", "u3-fn-scale", "u3-fa-graph", "u3-xnet-eq", "u3-xnet-angled", "u3-hang-system", "u3-atwood-max"]);   // graph templates per test (most give 2 questions)
  const ONLY_N = 10;   // one-unit mode (#<cls>-midterm-test-u3, linked from the Unit 3 test): 10 questions

  function buildTest(cls, seen, only) {
    const quota = only ? { [only]: ONLY_N } : QUOTA[cls];
    const lv = cls === "honors" ? ["b", "h"] : ["b"];
    const groups = [];
    Object.keys(quota).map(Number).forEach(u => {
      const pool = BANK.filter(b => b.u === u && lv.includes(b.lv) && !(only && CALC.has(b.id)));
      const fresh = shuf(pool.filter(b => !seen.includes(b.id))), old = shuf(pool.filter(b => seen.includes(b.id)));
      // Riley 12-08: every test has real graph reading. Take GMIN graph templates first, then everything else.
      const order = [...fresh, ...old], gmin = (only ? GMIN_ONLY : GMIN)[u] || 0;
      const first = order.filter(b => GRAPH.has(b.id)).slice(0, gmin), list = [...first, ...order.filter(b => !first.includes(b))];
      let n = 0;
      for (const b of list) {
        if (n >= quota[u]) break;
        let made = null; for (let k = 0; k < 6 && !made; k++) made = b.make();
        if (!made) continue;
        const room = quota[u] - n;
        const cap = Math.min(room, 2);   // at most 2 questions from one figure per test, so a test covers more ideas
        if (made.qs.length > cap) { const keep = shuf(made.qs.map((_, i) => i)).slice(0, cap).sort((x, y) => x - y); made.qs = keep.map(i => made.qs[i]); }
        n += made.qs.length; groups.push({ ...made, id: b.id, u });
      }
    });
    const out = shuf(groups);
    // keep the order of choices sensible: shuffle unless fixed; tail choices stay last
    out.forEach(gp => gp.qs.forEach(q => {
      let oi = q.ch.map((_, i) => i);   // original index of each choice (for the misconception lines in js/mc-chains.js)
      if (!q.fixed) { const keep = q.ch.map((x, i) => i === 0 || (x !== q.ch[0] && q.ch.indexOf(x) === i)); oi = oi.filter(i => keep[i]); q.ch = q.ch.filter((_, i) => keep[i]); }   // never two identical choices
      if (q.fixed) { q.ans = q.a || 0; q.oi = oi; return; }
      const tail = q.tail || 0, body = q.ch.slice(0, q.ch.length - tail).map((c, i) => [c, i === 0, oi[i]]), sh = shuf(body);
      q.oi = [...sh.map(x => x[2]), ...oi.slice(oi.length - tail)];
      q.ch = [...sh.map(x => x[0]), ...q.ch.slice(q.ch.length - tail)]; q.ans = sh.findIndex(x => x[1]);
    }));
    return out;
  }

  // ---------- page ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const math = html => !window.katex ? html : html.replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false }));
  // Riley 12-10: concept questions explain with a train of logic (arrows), the misconception named, and one line on the wrong pick
  function chainHtml(q, picked) {
    const e = (window.MC_CHAINS || {})[q.id]; if (!e) return "";
    const steps = typeof e.chain === "function" ? e.chain(q) : e.chain; if (!steps) return "";
    let out = `<p class="chain">${steps.map(s => math(s)).join(' <span class="arr">→</span> ')}.</p>`;
    if (picked >= 0 && e.miss) {
      const oi = q.oi ? q.oi[picked] : picked, m = typeof e.miss === "function" ? e.miss(oi, q.ch[picked], q) : e.miss[oi];
      if (m) out += `<p class="miscon"><b>Misconception:</b> ${math(m[0])}</p><p class="misline">${math(m[1])}</p>`;
    }
    return out;
  }
  const KEY = cls => "phys:mcseen:" + cls;
  const getSeen = cls => { try { return JSON.parse(localStorage.getItem(KEY(cls))) || []; } catch (e) { return []; } };
  const setSeen = (cls, a) => { try { localStorage.setItem(KEY(cls), JSON.stringify(a)); } catch (e) { } };
  const UNIT_NAMES = { 1: "1D Kinematics", 2: "Vectors and Projectile Motion", 3: "Forces and Newton's Laws" };

  window.HG_MC_VIEW = function (app, c, only) {
    const N = only ? ONLY_N : TOTAL, title = only ? `Unit ${only} Multiple Choice Practice` : "Midterm Multiple Choice Practice";
    document.title = `${title} · ${c.name}`;
    let groups = [], flat = [];
    const draw = () => {
      const pool = BANK.filter(b => (c.id === "honors" || b.lv === "b") && (!only || (b.u === only && !CALC.has(b.id)))).map(b => b.id);
      const all = getSeen(c.id);
      let seen = all.filter(id => pool.includes(id));
      if (pool.length - seen.length < N) seen = [];   // used up the bank: start over
      groups = buildTest(c.id, seen, only);
      setSeen(c.id, [...new Set([...all.filter(id => !pool.includes(id)), ...seen, ...groups.map(gp => gp.id)])]);
      flat = []; groups.forEach(gp => gp.qs.forEach(q => flat.push({ ...q, u: gp.u, id: gp.id })));
      let n = 0;
      const qHtml = (q, i) => `<div class="part mc" data-i="${i}"><p class="mcstem"><b>${i + 1}.</b> ${math(q.q)}</p>
        <div class="opts${q.graphs ? " graphs" : q.ch.every(o => o.length <= 14) ? " row" : ""}">${q.ch.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span class="ltr">${"ABCDE"[k]}</span><span>${q.graphs ? o : math(o)}</span></label>`).join("")}</div>
        <div class="why" hidden></div></div>`;
      const body = groups.map(gp => {
        const first = n, html = gp.qs.map(q => qHtml(q, n++)).join("");
        const range = gp.qs.length > 1 ? `questions ${first + 1}-${n}` : `question ${first + 1}`;
        const lead = gp.lead ? `<p class="mclead">${esc(gp.lead)} for ${range}.</p>` : gp.fig && gp.qs.length > 1 ? `<p class="mclead">Use the figure for ${range}.</p>` : "";
        return gp.fig || gp.qs.length > 1 ? `<div class="mcgroup">${lead}<div class="mcbody"><div>${html}</div>${gp.fig ? `<div class="mcfig">${gp.fig}</div>` : ""}</div></div>` : html;
      }).join("");
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › ${only ? `<a href="#${c.id}-unit-${only}">Unit ${only}</a>` : `<a href="#${c.id}-midterm">Midterm Review</a>`} › Multiple Choice Practice</p>
        <h1>${title}</h1>
        <p class="sub">${only ? `${N} quick questions on Unit ${only}: ${UNIT_NAMES[only]}, like the multiple choice on the unit test.` : `${N} questions from Units 1 to 3, like the multiple choice on the midterm.`} Use your equation sheet and a calculator. Flag any question you want to come back to, and press Submit at the end. Take it again for new questions.</p>
        <div class="mctest prob">${body}</div>
        <div class="tmres-src tmpost"><p class="btns"><span class="score" aria-live="polite"></span> <button data-a="new">New test</button></p>
        <div class="unitscore"></div></div>`;
      app.querySelector('[data-a="new"]').onclick = () => { draw(); window.scrollTo(0, 0); };
      const res = app.querySelector(".tmres-src");
      window.TESTMODE.attach({ host: app.querySelector(".mctest"), pages: [...app.querySelectorAll(".part[data-i]")], title, results: res,
        answered: k => !!app.querySelector(`.part[data-i="${k}"] input:checked`), submit: check });
    };
    function check() {
      const by = {}; let ok = 0;
      const marks = [];
      flat.forEach((q, i) => {
        const box = app.querySelector(`.part[data-i="${i}"]`), pk = box.querySelector("input:checked"), good = pk && +pk.value === q.ans;
        marks.push(!!good);
        box.querySelectorAll(".opt").forEach((o, k) => { o.classList.toggle("right", k === q.ans); o.classList.toggle("wrong", !!pk && k === +pk.value && !good); });
        const w = box.querySelector(".why"); w.hidden = false;
        const head = `<b class="${good ? "ok" : "no"}">${good ? "✓ Correct." : pk ? `✗ Your answer: ${"ABCDE"[+pk.value]}. The answer is ${"ABCDE"[q.ans]}.` : `Not answered. The answer is ${"ABCDE"[q.ans]}.`}</b>`;
        w.innerHTML = head + " " + (chainHtml(q, pk && !good ? +pk.value : -1) || math(q.why || ""));
        const [cn, cl, ord, sec, sl] = secOf(c.id, q.id, q.u);
        const t = by[cn] = by[cn] || [0, 0, ord, cn, cl, sec, sl]; t[1]++; if (good) { t[0]++; ok++; }
      });
      app.querySelector(".score").textContent = `${ok} of ${flat.length} correct`;
      const rows = Object.values(by).sort((a, b) => a[2] - b[2]);
      app.querySelector(".unitscore").innerHTML = `<table class="uscore"><tr><th>Section</th><th>Correct</th><th></th></tr>${rows.map(([r, n, , cn, cl, sec, sl]) => `<tr><td>${sec ? `<a href="#${sl}">${sec}</a> ` : ""}${esc(cn)}</td><td class="nowrap">${r} of ${n}</td><td>${r < n ? `<a href="#${cl}">Practice</a>` : "✓"}</td></tr>`).join("")}</table>`;
      return marks;
    }
    draw();
  };
  window.HG_MC_BANK = { BANK, buildTest, QUOTA };
})();
