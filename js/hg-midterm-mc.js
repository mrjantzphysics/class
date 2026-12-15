// Midterm Multiple Choice Practice Test (#honors-midterm-test, #general-midterm-test). Units 1-3.
// Riley 12-08: modeled on the midterm's multiple choice (last year's semester exams: mostly concepts and graph reading,
// a few one- and two-step calculations). Each test = 25 questions drawn from a large bank; taking it again gives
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
      sol: [`~$\\Sigma F = ma$, so on a force vs. acceleration graph the slope is the mass:`, `m = \\dfrac{\\Delta F}{\\Delta a}`, `m = \\dfrac{${F[4]} - ${F[2]}}{4 - 2}`, `!m = ${sf(m)}\\text{ kg}`], why: `$\\Sigma F = ma$, so on a force vs. acceleration graph the slope is the mass: $m = \\dfrac{${F[4]} - ${F[2]}}{4 - 2} = ${sf(m)}$ kg.` }] };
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
      sol: [`a = \\dfrac{v_f - v_i}{t}`, `a = \\dfrac{${nf(vf)} - ${vi}}{${t}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `$a = \\dfrac{v_f - v_i}{t} = \\dfrac{${nf(vf)} - ${vi}}{${t}} = ${sf(a)}$ m/s².` }] };
  });
  add("u1-from-rest", 1, "b", () => {
    const a = pick([2, 2.5, 3, 3.5, 4, 5]), t = rnd(3, 8), d = 0.5 * a * t * t, ask = pick(["v", "x"]);
    if (ask === "v") { const r = nums(a * t, [0.5 * a * t, a * t * t, a / t, d], "m/s");
      return { qs: [{ ...r, q: `A car starts from rest and speeds up at ${a} m/s² for ${t} s. Calculate its final speed.`, sol: [`~From rest, so $v_i = 0$:`, `v_f = at + v_i`, `v_f = (${a})(${t}) + 0`, `!v_f = ${sf(a * t)}\\text{ m/s}`], why: `$v_f = at + v_i = (${a})(${t}) + 0 = ${sf(a * t)}$ m/s.` }] }; }
    const r = nums(d, [a * t * t, a * t, d / 2, 2 * d], "m");
    return { qs: [{ ...r, q: `A car starts from rest and speeds up at ${a} m/s² for ${t} s. Calculate how far it travels.`, sol: [`~From rest, so $v_i = 0$:`, `x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `x_f = \\tfrac{1}{2}(${a})(${t})^2 + 0`, `!x_f = ${sf(d)}\\text{ m}`], why: `$x_f = \\tfrac{1}{2}at^2 + v_i t = \\tfrac{1}{2}(${a})(${t})^2 + 0 = ${sf(d)}$ m.` }] };
  });
  add("u1-drop-time", 1, "b", () => {
    const h = pick([5, 8, 10, 12, 15, 20, 25, 30, 45]), t = Math.sqrt(2 * h / g), who = name();
    const r = nums(t, [2 * h / g, h / g, Math.sqrt(h / g), Math.sqrt(2 * h * g) / g * 2], "s");
    return { qs: [{ ...r, q: `${who} drops a water balloon from rest from a height of ${h} m. Calculate how long it takes to reach the ground.`,
      sol: [`~Up is +, so $a = -g$. It starts from rest at $y_i = ${h}$ m and lands at $y_f = 0$:`, `y_f = \\tfrac{1}{2}at^2 + v_i t + y_i`, `0 = -\\tfrac{1}{2}gt^2 + h`, `~Solve for $t$:`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `!t = ${sf(t)}\\text{ s}`], why: `Start from $y_f = \\tfrac{1}{2}at^2 + v_i t + y_i$ with $v_i = 0$ and $a = -g$: $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s.` }] };
  });
  add("u1-drop-speed", 1, "b", () => {
    const t = pick([1.5, 2, 2.5, 3, 3.5]), v = g * t;
    const r = nums(v, [g / t, 0.5 * g * t, g * t * t, 0.5 * g * t * t], "m/s");
    return { qs: [{ ...r, q: `A rock falls from rest off a bridge and hits the water ${t} s later. Calculate the rock's speed just before it hits the water.`, sol: [`~Up is +, so $a = -g$. From rest, so $v_i = 0$:`, `v_f = at + v_i`, `v_f = (-9.8)(${t}) + 0`, `v_f = -${sf(v)}\\text{ m/s}`, `~Speed is the size of the velocity:`, `!\\text{speed} = ${sf(v)}\\text{ m/s}`], why: `Down is negative: $v_f = at + v_i = (-9.8)(${t}) + 0 = -${sf(v)}$ m/s. Speed is the size, so ${sf(v)} m/s.` }] };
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
  add("hs-u1-double-speed", 1, "hs", () => {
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
      sol: [`~Up is +, so $a = -g$. At the top $v_f = 0$. No time is given, so use:`, `v_f^2 = v_i^2 + 2a(y_f - y_i)`, `0 = v_i^2 - 2g\\,y_{max}`, `~Solve for $y_{max}$:`, `y_{max} = \\dfrac{v_i^2}{2g}`, `y_{max} = \\dfrac{(${v})^2}{2(9.8)}`, `!y_{max} = ${sf(h)}\\text{ m}`], why: `At the top $v_f = 0$: $0 = v_i^2 + 2ay_{max}$ with $a = -g$, so $y_{max} = \\dfrac{v_i^2}{2g} = \\dfrac{(${v})^2}{2(9.8)} = ${sf(h)}$ m.` }] };
  });
  add("u1-skid", 1, "h", () => {
    const v = pick([15, 18, 20, 24, 25]), a = pick([5, 6, 7, 8]), d = v * v / (2 * a);
    const r = nums(d, [v * v / a, v / a, v / (2 * a) * v / 2, 2 * v * v / a], "m");
    return { qs: [{ ...r, q: `${pick(["Mr. White", "Mr. Graham", "Mr. Lehman"])} is driving at ${v} m/s and brakes with an acceleration of $-${a}$ m/s² until the car stops. Calculate the stopping distance.`,
      sol: [`~It stops, so $v_f = 0$. No time is given, so use:`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = v_i^2 + 2a\\,x_f`, `~Solve for $x_f$:`, `x_f = \\dfrac{-v_i^2}{2a}`, `x_f = \\dfrac{-(${v})^2}{2(-${a})}`, `!x_f = ${sf(d)}\\text{ m}`], why: `$v_f^2 = v_i^2 + 2ax_f$ with $v_f = 0$: $x_f = \\dfrac{-v_i^2}{2a} = \\dfrac{-(${v})^2}{2(-${a})} = ${sf(d)}$ m.` }] };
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
      sol: [ax === "x" ? `~$v_{ix}$ is next to the ${th}° angle, so use cosine:` : `~$v_{iy}$ is across from the ${th}° angle, so use sine:`, `v_{i${ax}} = v_i${ax === "x" ? "\\cos" : "\\sin"}\\theta`, `v_{i${ax}} = (${v})${ax === "x" ? "\\cos" : "\\sin"} ${th}°`, `!v_{i${ax}} = ${sf(ans)}\\text{ m/s}`], why: `Split the vector: $v_{i${ax}} = v_i ${ax === "x" ? "\\cos" : "\\sin"}\\theta = (${v})${ax === "x" ? "\\cos" : "\\sin"}(${th}°) = ${sf(ans)}$ m/s. ${ax === "x" ? "Cosine goes with the side next to the angle." : "Sine goes with the side across from the angle."}` }] };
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
      sol: [`~The legs are perpendicular, so add them tip to tail and use the Pythagorean theorem:`, `R = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}`, `R = \\sqrt{(${a})^2 + (${b})^2}`, `!R = ${sf(R)}\\text{ m}`, `~Direction: $\\tan^{-1}\\left(\\dfrac{${b}}{${a}}\\right) = ${Math.round(th)}°$ north of east.`], why: `The two legs are perpendicular, so add them tip to tail and use the Pythagorean theorem: $\\sqrt{(${a})^2 + (${b})^2} = ${sf(R)}$ m (at ${Math.round(th)}° north of east).` }] };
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
      return { fig, qs: [{ ...r, q: `A marble rolls off a ${h} m high table at ${v} m/s. Calculate how long it is in the air.`, sol: [`#y-world gives the time|$v_{iy} = 0$, $a = -g$`, `y_f = \\tfrac{1}{2}at^2 + v_{iy}t + y_i`, `0 = -\\tfrac{1}{2}gt^2 + h`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `!t = ${sf(t)}\\text{ s}`, `~The ${v} m/s is horizontal, so it does not change the time.`], why: `Use the y-world only ($v_{iy} = 0$): $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s. The ${v} m/s is not needed for the time.` }] }; }
    const x = v * t, r = nums(x, [v * 2 * h / g, h * v, v / t, x * 2], "m");
    return { fig, qs: [{ ...r, q: `A marble rolls off a ${h} m high table at ${v} m/s. Calculate how far from the base of the table it lands.`, sol: [`#y-world gives the time|$v_{iy} = 0$, $a = -g$`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `t = ${sf(t)}\\text{ s}`, `#x-world gives the distance|no acceleration in x`, `x_f = v_{ix}t`, `x_f = (${v})(${sf(t)})`, `!x_f = ${sf(x)}\\text{ m}`], why: `y-world: $t = \\sqrt{\\dfrac{2h}{g}} = ${sf(t)}$ s. x-world: $x_f = v_{ix}t = (${v})(${sf(t)}) = ${sf(x)}$ m.` }] };
  });
  add("u2-river", 2, "b", () => {
    const [b, c] = pick([[3, 4], [4, 3], [6, 8], [5, 12], [8, 6], [2, 1.5]]), who = pick(["Mrs. Luksic", "Mr. Lehman", "Dr. Shafer"]);
    const r = nums(Math.hypot(b, c), [b + c, Math.abs(b - c), b, c * 1.5], "m/s");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c }) : "", qs: [{ ...r, q: `${who} paddles a canoe at ${b} m/s straight across a river (relative to the water). The current flows downstream at ${c} m/s. Calculate the canoe's speed relative to the shore.`,
      sol: [`~The two velocities are perpendicular, so use the Pythagorean theorem:`, `v = \\sqrt{v_{boat}^2 + v_{current}^2}`, `v = \\sqrt{(${b})^2 + (${c})^2}`, `!v = ${sf(Math.hypot(b, c))}\\text{ m/s}`], why: `The two velocities are perpendicular, so $v = \\sqrt{(${b})^2 + (${c})^2} = ${sf(Math.hypot(b, c))}$ m/s.` }] };
  });
  add("u2-river-time", 2, "h", () => {
    const b = pick([2, 2.5, 3, 4]), c = pick([1, 1.5, 2, 3]), w = pick([40, 60, 80, 120]), t = w / b;
    const r = nums(t, [w / Math.hypot(b, c), w / c, w / (b + c), w / (b - c > 0 ? b - c : 0.5)], "s");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c, w }) : "", qs: [{ ...r, q: `A boat points straight across a ${w} m wide river and moves at ${b} m/s relative to the water. The current is ${c} m/s. Calculate the time to cross.`,
      sol: [`~Only the across-the-river velocity gets the boat across. The current only carries it downstream.`, `t = \\dfrac{\\text{width}}{v_{across}}`, `t = \\dfrac{${w}}{${b}}`, `!t = ${sf(t)}\\text{ s}`], why: `Only the across-the-river velocity gets the boat across: $t = \\dfrac{\\text{width}}{v_{\\text{across}}} = \\dfrac{${w}}{${b}} = ${sf(t)}$ s. The current only carries it downstream.` }] };
  });
  add("u2-current-faster", 2, "h", () => ({ fig: DIAG() ? DIAG().river({ vb: "", vr: "current" }) : "", qs: [{ q: "A boat points straight across a river. If the current gets faster, what happens to the time it takes to cross?", ch: ["It stays the same.", "It increases.", "It decreases.", "Unable to determine"], tail: 1,
    why: "The current is perpendicular to the boat's heading, so it only moves the boat downstream. The across velocity, and so the crossing time, does not change." }] }));
  add("u2-plane-wind", 2, "gs", () => {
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
      sol: [`#y-world only|at the top $v_{fy} = 0$, $a = -g$`, `v_{fy} = at + v_{iy}`, `0 = -gt + v_i\\sin\\theta`, `~Solve for $t$:`, `t = \\dfrac{v_i\\sin\\theta}{g}`, `t = \\dfrac{(${v})\\sin ${th}°}{9.8}`, `!t = ${sf(t)}\\text{ s}`], why: `y-world: at the top $v_{fy} = 0$. $v_{fy} = at + v_{iy}$ gives $t = \\dfrac{v_i\\sin\\theta}{g} = \\dfrac{(${v})\\sin(${th}°)}{9.8} = ${sf(t)}$ s.` }] };
  });
  add("u2-land-speed", 2, "h", /* Riley 12-15: "this could be a midterm level", back to Target */ () => ({ qs: [{ q: "A ball is launched from level ground at an angle and lands back on level ground. Ignore air resistance. Compared to its launch speed, its landing speed is", ch: ["The same", "Greater", "Less", "Unable to determine"], tail: 1,
    why: "The x-world velocity never changes, and the y-world velocity comes back down to the same size (just pointing down), so the speed is the same." }] }));
  add("u2-vertical-shot", 2, "h", /* Riley 12-15: "this could also be a midterm question", back to Target */ () => ({ fig: DIAG() ? DIAG().cartShot() : "", qs: [{ q: `${name()} rides a cart moving at a constant velocity and shoots a ball straight up (relative to the cart). Ignore air resistance. Where does the ball land?`, ch: ["Back in the cart", "Behind the cart", "In front of the cart", "It depends on the cart's speed"],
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
      why: "Newton's third law: the two forces in a third law pair are always equal in size and opposite in direction, no matter the masses or the motion." }] };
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
      sol: [`~Up is +. Net force equation:`, `\\Sigma F_y = F_T - F_g = ma`, `~Substitute $F_g = mg$ and solve for $a$:`, `a = \\dfrac{F_T - mg}{m}`, `a = \\dfrac{${T} - (${m})(9.8)}{${m}}`, `!a = ${sf(a)}\\text{ m/s}^2`, `~The sign gives the direction: ${sf(A)} m/s² ${dir}.`], why: `$\\Sigma F_y = F_T - F_g = ma$, so $a = \\dfrac{F_T - mg}{m} = \\dfrac{${T} - (${m})(9.8)}{${m}} = ${sf(a)}$ m/s², which is ${sf(A)} m/s² ${dir}.` }] };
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
    // Riley 12-10: choices name the object ("The 60 kg student"), never "the first one" / "the second one"
    const [a, b] = shuf([["a 1200 kg car parked", 1200, "The 1200 kg car"], ["a 60 kg student running at 6 m/s", 60, "The 60 kg student"], ["a 0.15 kg baseball moving at 40 m/s", 0.15, "The 0.15 kg baseball"], ["a 20 kg dog at rest", 20, "The 20 kg dog"]]).slice(0, 2);
    const big = a[1] > b[1] ? a : b, small = big === a ? b : a;
    return { qs: [{ q: `Which has more inertia: ${a[0]} or ${b[0]}?`, ch: [big[2], small[2], "They have the same inertia.", "Unable to determine without their speeds"], tail: 1,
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
      why: `The scale reads the tension in the string pulling on it. Each hanging weight is at rest, so $F_T = F_g = ${W}$ N. ${wall ? "The wall" : "The weight on the other side"} just holds the other end; it does not add to the reading.` }] };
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
      sol: [`~Up is +, so $a = ${up ? "" : "-"}${a}$ m/s². Net force equation:`, `\\Sigma F_y = F_N - F_g = ma`, `~Substitute $F_g = mg$ and solve for $F_N$:`, `F_N = mg + ma`, `F_N = (${m})(9.8) + (${m})${P(up ? a : -a)}`, `!F_N = ${sf(F)}\\text{ N}`], why: `Up is +. $\\Sigma F_y = F_N - mg = ma$ with $a = ${up ? "+" : "-"}${a}$: $F_N = m(g ${up ? "+" : "-"} a) = (${m})(9.8 ${up ? "+" : "-"} ${a}) = ${sf(F)}$ N.` }] };
  });
  add("u3-newton2", 3, "b", () => {
    const F = pick([10, 12, 18, 20, 24, 30, 40]), m = pick([2, 3, 4, 5, 8]), a = F / m;
    const r = nums(a, [F * m, m / F, F / m / 2, F - m], "m/s²");
    return { qs: [{ ...r, q: `A net force of ${F} N acts on a ${m} kg cart. Calculate the cart's acceleration.`, sol: [`\\Sigma F = ma`, `a = \\dfrac{\\Sigma F}{m}`, `a = \\dfrac{${F}}{${m}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `$\\Sigma F = ma$, so $a = \\dfrac{\\Sigma F}{m} = \\dfrac{${F}}{${m}} = ${sf(a)}$ m/s².` }] };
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
    return { qs: [{ ...r, q: `Calculate the force of gravity ($F_g$) on a ${m} kg ${obj}.`, sol: [`F_g = mg`, `F_g = (${m})(9.8)`, `!F_g = ${sf(F)}\\text{ N}`], why: `$F_g = mg = (${m})(9.8) = ${sf(F)}$ N.` }] };
  });
  add("u3-ramp-gx", 3, "b", () => {
    const m = pick([3, 4.5, 5, 6.7, 8, 10]), th = pick([20, 25, 30, 35, 40]), F = m * g * Math.sin(rad(th));
    const D = DIAG(), fig = D ? D.ramp({ m, th }) : "";
    const r = nums(F, [m * g * Math.cos(rad(th)), m * g, m * Math.sin(rad(th)), m * g * Math.tan(rad(th))], "N");
    return { fig, lead: `A ${m} kg box is released from rest on a frictionless ramp tilted at ${th}°. Use this situation`,
      qs: [{ q: "Which force makes the box accelerate down the ramp?", ch: ["$F_{gx}$, the component of gravity along the ramp", "$F_{gy}$, the component of gravity into the ramp", "The normal force ($F_N$)", "The force of the ramp"],
        why: "Tilt the axes along the ramp. Only the x-component of gravity, $F_{gx} = mg\\sin\\theta$, points along the ramp. $F_N$ and $F_{gy}$ cancel." },
      { ...r, q: "Calculate the size of the force acting down the ramp.", sol: [`~$F_{gx}$ is across from the ${th}° angle, so use sine:`, `F_{gx} = mg\\sin\\theta`, `F_{gx} = (${m})(9.8)\\sin ${th}°`, `!F_{gx} = ${sf(F)}\\text{ N}`], why: `$F_{gx} = mg\\sin\\theta = (${m})(9.8)\\sin(${th}°) = ${sf(F)}$ N.` },
      { q: "If the ramp were made steeper, what would happen to the force acting down the ramp?", ch: ["It would increase.", "It would decrease.", "It would stay the same.", "Unable to determine"], tail: 1,
        why: "$F_{gx} = mg\\sin\\theta$, and $\\sin\\theta$ gets bigger as the angle gets bigger." }] };
  });
  add("u3-ramp-a", 3, "h", () => {
    const th = pick([15, 20, 25, 30, 35]), a = g * Math.sin(rad(th));
    const r = nums(a, [g * Math.cos(rad(th)), g, g * Math.tan(rad(th)), g * Math.sin(rad(th)) / 2], "m/s²");
    return { fig: DIAG() ? DIAG().ramp({ m: "cart", th }) : "", qs: [{ ...r, q: `A cart rolls down a frictionless ramp tilted at ${th}°. Calculate its acceleration.`, sol: [`~Tilt the axes along the ramp, + down the ramp. Net force equation:`, `\\Sigma F_x = F_{gx} = ma`, `~Substitute $F_{gx} = mg\\sin\\theta$:`, `mg\\sin\\theta = ma`, `~The mass cancels:`, `a = g\\sin\\theta`, `a = (9.8)\\sin ${th}°`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `$\\Sigma F_x = mg\\sin\\theta = ma$, so the mass cancels: $a = g\\sin\\theta = (9.8)\\sin(${th}°) = ${sf(a)}$ m/s².` }] };
  });
  add("u3-ramp-fn", 3, "h", () => {
    const steeper = Math.random() < 0.5;
    return { fig: DIAG() ? DIAG().ramp({ m: "box", th: 30, thl: "θ", nomu: true }) : "", qs: [{ q: `A box rests on a ramp. If the ramp is made ${steeper ? "steeper" : "less steep"}, what happens to the normal force on the box?`, ch: [steeper ? "It decreases." : "It increases.", steeper ? "It increases." : "It decreases.", "It stays the same.", "It becomes zero."],
      why: `With no acceleration into the ramp, $F_N = F_{gy} = mg\\cos\\theta$. $\\cos\\theta$ gets ${steeper ? "smaller" : "bigger"} as the angle gets ${steeper ? "bigger" : "smaller"}.` }] };
  });
  add("hs-u3-ramp-mass", 3, "hs", () => ({ fig: DIAG() ? DIAG().ramp({ m: "cart", th: 30, thl: "θ" }) : "", qs: [{ q: "Two carts, one with twice the mass of the other, roll down the same frictionless ramp. How do their accelerations compare?", ch: ["They are the same.", "The heavier cart's is twice as big.", "The lighter cart's is twice as big.", "Unable to determine"], tail: 1,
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
  add("hs-u3-atwood-max", 3, "hs", () => ({ fig: DIAG() ? DIAG().cartHanger({ m1: "A", m2: "B" }).replace(/m₁ = A kg/, "A").replace(/m₂ = B kg/, "B") : "",
    lead: "Block A sits on a frictionless, level table and is tied by a light string over a pulley to hanging block B. Use this situation",
    qs: [{ q: "What is the greatest acceleration this system could possibly have, no matter what the masses are?", ch: ["9.8 m/s²", "19.6 m/s²", "4.9 m/s²", "There is no limit."], fixed: true, a: 0,
      why: "With the system: $m_B g = (m_A + m_B)a$, so $a = \\dfrac{m_B g}{m_A + m_B}$. This is always less than $g$ and gets close to 9.8 m/s² only when B is much heavier than A." },
    { q: "True or false: with no friction on the table, the system accelerates even if block B is much lighter than block A.", ch: ["True", "False", "Unable to determine"], fixed: true, a: 0,
      why: "With no friction, nothing in the x-direction opposes the tension, so any hanging weight gives a net force and an acceleration (it may be small)." }] }));
  add("u3-system-a", 3, "gs", () => {
    const m1 = pick([2, 3, 4, 5]), m2 = pick([1, 2, 3]), F = pick([12, 15, 18, 20, 24, 30]), a = F / (m1 + m2), who = pick(["Mrs. Codding", "Mr. Peck", "Mrs. Kraus"]);
    const r = nums(a, [F / m1, F / m2, F * (m1 + m2), F / (m1 + m2) / 2], "m/s²");
    return { fig: DIAG() ? DIAG().train({ back: m2, front: m1, F, what: "sled", note: "frictionless ice" }) : "", qs: [{ ...r, q: `${who} pulls two sleds tied together across frictionless ice with a horizontal force of ${F} N. The sleds have masses of ${m1} kg and ${m2} kg. Calculate their acceleration.`,
      sol: [`~Use the system. The tension between the sleds is internal, so it cancels:`, `\\Sigma F_{sys} = F - \\cancel{F_T} + \\cancel{F_T} = (m_1 + m_2)a`, `~Solve for $a$:`, `a = \\dfrac{F}{m_1 + m_2}`, `a = \\dfrac{${F}}{${m1} + ${m2}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `Use the system: the tension between the sleds is an internal pair and cancels. $\\Sigma F_{sys} = m_{sys}a$: $a = \\dfrac{${F}}{${m1} + ${m2}} = ${sf(a)}$ m/s².` }] };
  });
  add("u3-system-T", 3, "h", () => {
    const m1 = pick([2, 3, 4]), m2 = pick([1, 2, 3, 5]), F = pick([12, 18, 24, 30]), a = F / (m1 + m2), T = m2 * a;
    const r = nums(T, [F, m1 * a, F / 2, F - m1], "N");
    return { fig: DIAG() ? DIAG().train({ back: m2, front: m1, F, what: "cart" }) : "", qs: [{ ...r, q: `A ${F} N horizontal force pulls a ${m1} kg cart, which pulls a ${m2} kg cart behind it by a light string. The floor is frictionless. Calculate the tension in the string between the carts.`,
      sol: [`#solve for $a$ with the system|$F_T$ is internal, so it cancels`, `\\Sigma F_{sys} = F - \\cancel{F_T} + \\cancel{F_T} = (m_1 + m_2)a`, `a = \\dfrac{F}{m_1 + m_2}`, `a = \\dfrac{${F}}{${m1} + ${m2}}`, `a = ${sf(a)}\\text{ m/s}^2`, `#solve for $F_T$ with one object|the back cart: only the string pulls it`, `\\Sigma F_x = F_T = m_2 a`, `F_T = (${m2})(${sf(a)})`, `!F_T = ${sf(T)}\\text{ N}`, `~Check with the front cart: $F - F_T = ${F} - ${sf(T)} = ${sf(m1 * a)}$ N, and $m_1 a = (${m1})(${sf(a)}) = ${sf(m1 * a)}$ N ✓`], why: `System: $a = \\dfrac{${F}}{${m1 + m2}} = ${sf(a)}$ m/s². One object (the back cart, only the string pulls it): $F_T = m_2 a = (${m2})(${sf(a)}) = ${sf(T)}$ N.` }] };
  });
  add("u3-internal", 3, "gs", () => ({ fig: DIAG() ? DIAG().train({ back: "block 1", front: "block 2", F: null, note: "" }) : "", qs: [{ q: "Two blocks tied together are pulled across the floor. When you write one net force equation for the whole system, why does the tension in the string between them cancel out?", ch: ["It pulls forward on one block and backward on the other with the same size (an internal pair).", "Tension is always zero between two blocks.", "Tension is balanced by friction.", "Tension only acts on the hanging block."],
    why: "The string pulls the back block forward and the front block backward with equal forces. Inside the system, those two cancel." }] }));
  add("u3-static-friction", 3, "b", () => {
    const m = pick([10, 15, 20, 25]), mu = pick([0.4, 0.5, 0.6]), max = mu * m * g, P = Math.round(max * pick([0.3, 0.5, 0.6]));
    return { fig: DIAG() ? DIAG().pull({ m, F: P, push: true, note: "at rest" }) : "", qs: [{ q: `${name()} pushes horizontally with ${P} N on a ${m} kg crate, but it does not move ($\\mu_s = ${mu}$). How big is the static friction force on the crate?`, ...nums(P, [max, m * g, 0, max - P], "N"),
      why: `The crate is at rest, so the forces are balanced: $F_{sf} = F_P = ${P}$ N. The maximum static friction, $\\mu_s F_N = ${sf(max)}$ N, is only the limit; friction only matches the push.` }] };
  });
  add("u3-kinetic-calc", 3, "b", () => {
    const m = pick([5, 8, 10, 12, 20]), mu = pick([0.15, 0.2, 0.25, 0.3, 0.4]), F = mu * m * g;
    const r = nums(F, [mu * m, m * g, m * g / mu, mu * g], "N");
    return { qs: [{ ...r, q: `A ${m} kg box slides across a level floor. The coefficient of kinetic friction is ${mu}. Calculate the kinetic friction force on the box.`, sol: [`~Friction depends on $F_N$, so find $F_N$ first:`, `\\Sigma F_y = F_N - F_g = 0\\quad{\\small\\text{(balanced forces, no vertical acceleration)}}`, `F_N = mg`, `~Substitute into the friction equation:`, `F_{kf} = \\mu_k mg`, `F_{kf} = (${mu})(${m})(9.8)`, `!F_{kf} = ${sf(F)}\\text{ N}`], why: `No vertical acceleration, so $F_N = mg$. $F_{kf} = \\mu_k F_N = (${mu})(${m})(9.8) = ${sf(F)}$ N.` }] };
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
      sol: [`~Up is +. The box stays at rest:`, `\\Sigma F_y = F_N ${down ? "- F_{hand}" : "+ F_{hand}"} - F_g = 0\\quad{\\small\\text{(balanced forces, at rest)}}`, `F_N = mg ${down ? "+" : "-"} F_{hand}`, `F_N = (${m})(9.8) ${down ? "+" : "-"} ${F}`, `!F_N = ${sf(FN)}\\text{ N}`], why: `Balanced forces, up is +: $F_N ${down ? "- F_{hand}" : "+ F_{hand}"} - F_g = 0$, so $F_N = (${m})(9.8) ${down ? "+" : "-"} ${F} = ${sf(FN)}$ N.` }] };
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
  add("hs-q-both-change", 3, "hs", () => {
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

  add("hs-q-tension-ratio", 3, "hs", () => {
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
  add("hs-q-drag-trip", 3, "hs", () => {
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
      why: "Third law: the two pushes are a third law pair, so they are equal in size. Second law: the same force on less mass gives a larger acceleration." }] };
  });
  add("hs-q-rough-ramp-mass", 3, "hs", () => {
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
  add("hs-q-tension-compare", 3, "hs", () => {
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

  // ===================== MORE HONORS-ONLY TARGET QUESTIONS (Riley 12-14) =====================
  // Riley: "I don't want to make honors too tough right now, but let's maybe add some more honors only ones that are at the
  // target level, but represent concepts general wouldn't see." Ideas from the honors-only parts of each unit: derive-style
  // symbolic answers, curved x-t graphs, free-fall symmetry, relative velocity with angles, the hunter and the monkey,
  // rough ramps (static friction, constant speed, up vs. down), stacked blocks, and two hanging masses.
  // lv "h" = Target (two dots), never Advanced.

  // ---------- Unit 1 ----------
  add("u1-derive-kin", 1, "h", () => {
    const w = pick(["stop", "height", "fall", "top"]);
    const S = {
      stop: { q: "A car moving at speed $v$ brakes to a stop with a constant acceleration of size $a$. Derive an equation for the car's stopping distance ($\\Delta x$) in terms of $v$ and $a$. Which is correct?",
        ch: ["$\\Delta x = \\dfrac{v^2}{2a}$", "$\\Delta x = \\dfrac{v^2}{a}$", "$\\Delta x = \\dfrac{v}{2a}$", "$\\Delta x = \\dfrac{2v^2}{a}$"],
        sol: ["#pick the equation|no time given or asked for", "v_f^2 = v_i^2 + 2a(x_f - x_i)", "~Substitute $v_f = 0$, $v_i = v$, and $-a$ (it slows down):", "0 = v^2 + 2(-a)\\Delta x", "~Solve for $\\Delta x$:", "!\\Delta x = \\dfrac{v^2}{2a}"],
        why: "No time, so use $v_f^2 = v_i^2 + 2a(x_f - x_i)$: $0 = v^2 - 2a\\Delta x$, so $\\Delta x = \\dfrac{v^2}{2a}$." },
      height: { q: "A ball is thrown straight up at speed $v$. Set the release point as $y_i = 0$. Derive an equation for its maximum height ($y_f$) in terms of $v$ and physical constants, as appropriate. Which is correct?",
        ch: ["$y_f = \\dfrac{v^2}{2g}$", "$y_f = \\dfrac{v^2}{g}$", "$y_f = \\dfrac{v}{2g}$", "$y_f = \\dfrac{2v^2}{g}$"],
        sol: ["#pick the equation|at the top $v_f = 0$; no time given or asked for", "v_f^2 = v_i^2 + 2a(y_f - y_i)", "~Substitute $v_f = 0$, $v_i = v$, $y_i = 0$, and $a = -g$:", "0 = v^2 + 2(-g)y_f", "~Solve for $y_f$:", "!y_f = \\dfrac{v^2}{2g}"],
        why: "At the top $v_f = 0$. No time, so $0 = v^2 - 2gy_f$, and $y_f = \\dfrac{v^2}{2g}$." },
      fall: { q: "A rock is dropped from rest from a height $h$. Derive an equation for the time ($t$) it takes to hit the ground in terms of $h$ and physical constants, as appropriate. Which is correct?",
        ch: ["$t = \\sqrt{\\dfrac{2h}{g}}$", "$t = \\dfrac{2h}{g}$", "$t = \\sqrt{\\dfrac{h}{2g}}$", "$t = \\sqrt{2gh}$"],
        sol: ["#pick the equation|three knowns: $y_i = h$, $y_f = 0$, $v_i = 0$; we don't care about $v_f$", "y_f = \\tfrac{1}{2}at^2 + v_i t + y_i", "~Substitute $y_f = 0$, $a = -g$, $v_i = 0$, $y_i = h$:", "0 = -\\tfrac{1}{2}gt^2 + h", "~Solve for $t$:", "!t = \\sqrt{\\dfrac{2h}{g}}"],
        why: "Position equation: $0 = -\\tfrac{1}{2}gt^2 + h$, so $t^2 = \\dfrac{2h}{g}$ and $t = \\sqrt{\\dfrac{2h}{g}}$." },
      top: { q: "A ball is thrown straight up at speed $v$. Derive an equation for the time ($t$) it takes to reach its highest point in terms of $v$ and physical constants, as appropriate. Which is correct?",
        ch: ["$t = \\dfrac{v}{g}$", "$t = \\dfrac{2v}{g}$", "$t = \\dfrac{v}{2g}$", "$t = \\dfrac{v^2}{2g}$"],
        sol: ["#pick the equation|at the top $v_f = 0$; we don't care about the height", "v_f = at + v_i", "~Substitute $v_f = 0$, $a = -g$, $v_i = v$:", "0 = -gt + v", "~Solve for $t$:", "!t = \\dfrac{v}{g}"],
        why: "At the top $v_f = 0$: $0 = -gt + v$, so $t = \\dfrac{v}{g}$. ($\\dfrac{2v}{g}$ is the time to go up AND come back down.)" },
    }[w];
    return { qs: [S] };
  });
  add("u1-xt-tangent", 1, "h", () => {   // Riley 12-15: "this could be a midterm question", back to Target
    // Riley 12-14: don't mention "tangent"; students estimate the velocity from the slope between two points on either side.
    const up = Math.random() < 0.5;   // speeding up (x = t²/2) or slowing down (x = 8t - t², stops at 4 s)
    const pts = curve(up ? t => 0.5 * t * t : t => 8 * t - t * t, 4, 32);
    const fig = graph({ series: [{ pts }], yl: "x (m)", xt: [], yt: [], marks: [{ t: 1, label: "A" }, { t: 2, label: "B" }, { t: 3, label: "C" }] });
    return { fig, lead: "The position vs. time graph of an object moving along a straight line is curved. Use it",
      qs: [{ q: "At which marked time is the object moving fastest?", ch: ["A", "B", "C", "It has the same speed at all three"], fixed: true, a: up ? 2 : 0,
        why: `Speed is the steepness (slope) of the x-t graph. The curve gets ${up ? "steeper, so the object is speeding up and is fastest at C" : "flatter, so the object is slowing down and is fastest at A"}.` },
      { q: "How could you estimate the object's velocity at time B?", ch: ["Find the slope between two points on the curve, one just before B and one just after B", "Divide the position at B by the time at B", "Read the position value at B", "Find the area under the curve from 0 to B"],
        why: "Velocity is the slope of the x-t graph, but on a curve the slope keeps changing. Pick two points close to B, one on each side, and find the slope between them: $\\dfrac{\\Delta x}{\\Delta t}$." }] };
  });
  add("hs-u1-up-down", 1, "hs", () => {
    const who = pick(["Mrs. Kraus", "Mr. Lehman", "Mr. Peck"]);
    return { lead: `${who} stands at the top of a cliff and throws ball A straight up at speed $v$, then throws ball B straight down at the same speed $v$. Ignore air resistance. Use this situation`,
      qs: [{ q: "How do the speeds of the two balls compare just before they hit the water below?", ch: ["They are the same.", "Ball A is faster.", "Ball B is faster.", "Unable to determine"], tail: 1,
        why: "Ball A goes up, stops, and falls back past the cliff top moving down at speed $v$, exactly like ball B. From there the two motions are the same, so they land at the same speed." },
      { q: "Which ball takes longer to reach the water?", ch: ["Ball A", "Ball B", "They take the same time.", "Unable to determine"], tail: 1,
        why: "Ball A spends extra time going up and coming back to the cliff top. After that it matches ball B, so A takes longer." }] };
  });
  add("hs-u1-drop-gap", 1, "hs", () => {
    const who = pick(["Mr. Jantz", "Mrs. McCarthy", "Mr. Graham"]);
    return { lead: `${who} drops ball 1 from rest off a tall bridge, then drops ball 2 from rest from the same spot 1 s later. Ignore air resistance. Use this situation`,
      qs: [{ q: "While both balls are falling, what happens to the distance between them?", ch: ["It increases.", "It decreases.", "It stays the same.", "It increases, then stays the same."],
        why: "Ball 1 is always moving faster than ball 2 (it has been falling 1 s longer), so it keeps pulling farther ahead." },
      { q: "While both balls are falling, what happens to the difference in their speeds?", ch: ["It stays the same.", "It increases.", "It decreases.", "It is zero."],
        why: "Both gain 9.8 m/s every second. Ball 1 started gaining 1 s earlier, so it is always 9.8 m/s faster: the difference stays the same." }] };
  });

  // ---------- Unit 2 ----------
  add("hs-u2-aim-upstream", 2, "hs", () => ({ lead: "A boat moves at speed $v_b$ relative to the water in a river whose current flows at speed $v_c$ (smaller than $v_b$). The driver wants to land directly across from the starting point. Use this situation",
    qs: [{ q: "Which way should the boat point?", ch: ["Angled upstream", "Straight across", "Angled downstream", "It cannot land directly across."],
      why: "Pointing straight across, the current carries the boat downstream. Angling upstream gives the boat a velocity component against the current that cancels it." },
    { q: "Which expression gives the angle $\\theta$ between the boat's heading and the straight-across direction?", ch: ["$\\theta = \\sin^{-1}\\left(\\dfrac{v_c}{v_b}\\right)$", "$\\theta = \\tan^{-1}\\left(\\dfrac{v_c}{v_b}\\right)$", "$\\theta = \\cos^{-1}\\left(\\dfrac{v_c}{v_b}\\right)$", "$\\theta = \\sin^{-1}\\left(\\dfrac{v_b}{v_c}\\right)$"],
      sol: ["#draw the triangle|$v_b$ is the hypotenuse (it points at an angle)", "~The upstream part of $v_b$ is across from $\\theta$, and it must cancel the current:", "v_b\\sin\\theta = v_c", "~Solve for $\\theta$:", "!\\theta = \\sin^{-1}\\left(\\dfrac{v_c}{v_b}\\right)"],
      why: "The boat's velocity $v_b$ is the hypotenuse. Its upstream component, $v_b\\sin\\theta$, must equal $v_c$, so $\\sin\\theta = \\dfrac{v_c}{v_b}$." },
    { q: "Compared to pointing straight across, how long does the crossing take?", ch: ["Longer", "Shorter", "The same", "Unable to determine"], tail: 1,
      why: "Only the across part of the boat's velocity, $v_b\\cos\\theta$, carries it across the river. That is less than $v_b$, so the crossing takes longer." }] }));

  // Riley 12-15: "make sure the multiple choice matches the difficulty presented in the printed midterm review packet" and
  // "we don't need to say derive then solve, just solve": these used to be symbol-only derive questions; now numbers + Calculate.
  add("u2-derive-launch", 2, "h", () => {
    const w = pick(["horiz", "flight", "height"]), who = name();
    if (w === "horiz") {
      const h = pick([0.8, 1.0, 1.2, 1.25, 1.5]), v = pick([2, 2.5, 3, 3.5, 4]), t = Math.sqrt(2 * h / g), x = v * t;
      const r = nums(x, [v * Math.sqrt(h / (2 * g)), 2 * v * h / g, v * h / g, v * 2 * t], "m");
      return { fig: DIAG() ? DIAG().launch({ h, v }) : "", qs: [{ ...r, q: `${who} rolls a marble off a ${h} m high table at ${v} m/s. Calculate how far from the base of the table it lands.`,
        sol: ["#solve for $t$|we don't care about $v_{fy}$; the y-world has three knowns, so use the position equation", "y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", "0 = -\\tfrac{1}{2}gt^2 + h", "t = \\sqrt{\\dfrac{2h}{g}}", `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `t = ${sf(t)}\\text{ s}`, "#solve for $x_f$|use your $t$", "x_f = v_x t + x_i", `x_f = (${v})(${sf(t)})`, `!x_f = ${sf(x)}\\text{ m}`],
        why: `y-world: $t = \\sqrt{\\dfrac{2h}{g}} = ${sf(t)}$ s. x-world: $x_f = v_x t = (${v})(${sf(t)}) = ${sf(x)}$ m.` }] };
    }
    const v = pick([12, 15, 18, 20, 25]), th = pick([30, 35, 40, 50, 55, 60]), vy = v * Math.sin(rad(th));
    const fig = DIAG() ? DIAG().launch({ v, th }) : "";
    if (w === "flight") {
      const t = 2 * vy / g, r = nums(t, [vy / g, 2 * v * Math.cos(rad(th)) / g, 2 * v / g, vy / (2 * g)], "s");
      return { fig, qs: [{ ...r, q: `${who} kicks a ball from level ground at ${v} m/s, ${th}° above the horizontal, and it lands at the same height. Calculate its time in the air.`,
        sol: ["#solve for $t$|we don't care about $v_{fy}$; the y-world has three knowns, so use the position equation", "y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", "~Substitute $y_f = y_i = 0$, $a_y = -g$, $v_{iy} = v_i\\sin\\theta$:", "0 = -\\tfrac{1}{2}gt^2 + v_i\\sin\\theta\\, t", "~Divide by $t$ (the other answer, $t = 0$, is the launch):", "t = \\dfrac{2v_i\\sin\\theta}{g}", `t = \\dfrac{2(${v})\\sin ${th}°}{9.8}`, `!t = ${sf(t)}\\text{ s}`],
        why: `$v_{iy} = (${v})\\sin ${th}° = ${sf(vy)}$ m/s. Position equation: $0 = -\\tfrac{1}{2}gt^2 + v_{iy}t$, so $t = \\dfrac{2v_{iy}}{g} = ${sf(t)}$ s. ($\\dfrac{v_{iy}}{g} = ${sf(vy / g)}$ s is only the time to the top.)` }] };
    }
    const H = vy * vy / (2 * g), r = nums(H, [v * v / (2 * g), Math.pow(v * Math.cos(rad(th)), 2) / (2 * g), vy * vy / g, vy / (2 * g) * 2], "m");
    return { fig, qs: [{ ...r, q: `${who} throws a ball from level ground at ${v} m/s, ${th}° above the horizontal. Calculate the ball's maximum height.`,
      sol: ["#pick the equation|at the top $v_{fy} = 0$; no time given or asked for", "v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)", "~Substitute $v_{fy} = 0$, $v_{iy} = v_i\\sin\\theta$, $y_i = 0$, $a_y = -g$:", "0 = (v_i\\sin\\theta)^2 + 2(-g)y_f", "y_f = \\dfrac{(v_i\\sin\\theta)^2}{2g}", `y_f = \\dfrac{((${v})\\sin ${th}°)^2}{2(9.8)}`, `!y_f = ${sf(H)}\\text{ m}`],
      why: `Only the y-world matters for height. $v_{iy} = (${v})\\sin ${th}° = ${sf(vy)}$ m/s. At the top $v_{fy} = 0$: $0 = v_{iy}^2 - 2gy_f$, so $y_f = \\dfrac{(${sf(vy)})^2}{2(9.8)} = ${sf(H)}$ m.` }] };
  });
  // Riley 12-15: "the tricky derive ones in symbols can be in the 3 dot problems. anything not in the packet goes to advanced"
  add("hs-u2-derive-launch", 2, "hs", () => {
    const w = pick(["horiz", "flight", "height"]);
    const S = {
      horiz: { q: "A ball rolls off a table of height $h$ with horizontal speed $v$. Derive an equation for how far from the table it lands ($\\Delta x$) in terms of $v$, $h$, and physical constants, as appropriate. Which is correct?",
        ch: ["$\\Delta x = v\\sqrt{\\dfrac{2h}{g}}$", "$\\Delta x = \\dfrac{2vh}{g}$", "$\\Delta x = v\\sqrt{\\dfrac{h}{2g}}$", "$\\Delta x = \\sqrt{\\dfrac{2hv}{g}}$"],
        sol: ["#solve for $t$|we don't care about $v_{fy}$; the y-world has three knowns, so use the position equation", "y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", "0 = -\\tfrac{1}{2}gt^2 + h", "t = \\sqrt{\\dfrac{2h}{g}}", "#solve for $\\Delta x$|use your expression for $t$", "x_f = v_x t + x_i", "~Substitute $v_x = v$ and $t$:", "!\\Delta x = v\\sqrt{\\dfrac{2h}{g}}"],
        why: "y-world: $0 = -\\tfrac{1}{2}gt^2 + h$, so $t = \\sqrt{\\dfrac{2h}{g}}$. x-world: $\\Delta x = vt = v\\sqrt{\\dfrac{2h}{g}}$." },
      flight: { q: "A ball is launched from level ground at speed $v$ and angle $\\theta$ above the horizontal, and lands at the same height. Derive an equation for its time in the air ($t$) in terms of $v$, $\\theta$, and physical constants, as appropriate. Which is correct?",
        ch: ["$t = \\dfrac{2v\\sin\\theta}{g}$", "$t = \\dfrac{v\\sin\\theta}{g}$", "$t = \\dfrac{2v\\cos\\theta}{g}$", "$t = \\dfrac{2v}{g}$"],
        sol: ["#solve for $t$|we don't care about $v_{fy}$; the y-world has three knowns, so use the position equation", "y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", "~Substitute $y_f = y_i = 0$, $a_y = -g$, $v_{iy} = v\\sin\\theta$:", "0 = -\\tfrac{1}{2}gt^2 + v\\sin\\theta\\, t", "~Divide by $t$ (the other answer, $t = 0$, is the launch):", "!t = \\dfrac{2v\\sin\\theta}{g}"],
        why: "$v_{iy} = v\\sin\\theta$. Position equation: $0 = -\\tfrac{1}{2}gt^2 + v\\sin\\theta\\,t$, so $t = \\dfrac{2v\\sin\\theta}{g}$. ($\\dfrac{v\\sin\\theta}{g}$ is only the time to the top.)" },
      height: { q: "A ball is launched from level ground at speed $v$ and angle $\\theta$ above the horizontal. Set the launch point as $y_i = 0$. Derive an equation for its maximum height ($y_f$) in terms of $v$, $\\theta$, and physical constants, as appropriate. Which is correct?",
        ch: ["$y_f = \\dfrac{v^2\\sin^2\\theta}{2g}$", "$y_f = \\dfrac{v^2}{2g}$", "$y_f = \\dfrac{v^2\\cos^2\\theta}{2g}$", "$y_f = \\dfrac{v\\sin\\theta}{2g}$"],
        sol: ["#pick the equation|at the top $v_{fy} = 0$; no time given or asked for", "v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)", "~Substitute $v_{fy} = 0$, $v_{iy} = v\\sin\\theta$, $y_i = 0$, $a_y = -g$:", "0 = (v\\sin\\theta)^2 + 2(-g)y_f", "~Solve for $y_f$:", "!y_f = \\dfrac{v^2\\sin^2\\theta}{2g}"],
        why: "Only the y-world matters for height. At the top $v_{fy} = 0$: $0 = (v\\sin\\theta)^2 - 2gy_f$, so $y_f = \\dfrac{v^2\\sin^2\\theta}{2g}$." },
    }[w];
    return { qs: [S] };
  });
  add("u2-roll-off-ratio", 2, "h", () => {
    const w = pick(["height", "speed", "both"]);
    const S = {
      height: ["rolls off a table four times as high, at the same speed", "2d", "Time in the air is $t = \\sqrt{\\dfrac{2h}{g}}$. Four times the height gives $\\sqrt{4} = 2$ times the time, and $\\Delta x = vt$, so it lands $2d$ away."],
      speed: ["rolls off the same table at twice the speed", "2d", "Same table, so the same time in the air. $\\Delta x = vt$ with twice the $v$: $2d$."],
      both: ["rolls off a table four times as high, at twice the speed", "4d", "Four times the height gives twice the time ($t = \\sqrt{\\dfrac{2h}{g}}$), and twice the speed doubles it again: $\\Delta x = vt$ gives $2 \\times 2 = 4$ times, so $4d$."],
    }[w];
    const list = ["d", "2d", "4d", "8d"];   // smallest to largest
    return { qs: [{ q: `A marble rolls off a table at a horizontal speed $v$ and lands a distance $d$ from the table. Ignore air resistance. A second marble ${S[0]}. How far from its table does it land?`,
      ch: list.map(x => `$${x}$`), fixed: true, a: list.indexOf(S[1]), why: S[2] }] };
  });
  add("hs-u2-monkey", 2, "hs", () => ({ qs: [{ q: "A zookeeper aims a dart gun directly at a monkey hanging from a branch. At the instant the dart leaves the gun, the monkey lets go and falls from rest. The dart is fast enough to reach the monkey before hitting the ground. Ignore air resistance. What happens?",
    ch: ["The dart hits the monkey.", "The dart passes above the monkey.", "The dart passes below the monkey.", "It depends on how fast the dart is."],
    why: "Without gravity, the dart would travel in a straight line right to the monkey. With gravity, the dart and the monkey both fall the same distance, $\\tfrac{1}{2}gt^2$, in the same time, so the dart still hits." }] }));

  // ---------- Unit 3 ----------
  add("u3-ramp-static", 3, "h", () => {
    const m = pick([4, 5, 6, 8, 10]), th = pick([15, 20, 25]), mu = pick([0.6, 0.7, 0.8]), F = m * g * Math.sin(rad(th));
    const r = nums(F, [mu * m * g * Math.cos(rad(th)), m * g * Math.cos(rad(th)), mu * m * g, m * g], "N");
    return { fig: DIAG() ? DIAG().ramp({ m, th, nomu: true }) : "", qs: [{ ...r, q: `A ${m} kg box sits at rest on a rough ramp tilted at ${th}°. The coefficient of static friction is ${mu}. Calculate the static friction force on the box.`,
      sol: ["#net force equation|+ is down the ramp; the box is at rest", "\\Sigma F_x = F_{gx} - F_{sf} = 0\\quad{\\small\\text{(balanced forces, at rest)}}", "F_{sf} = mg\\sin\\theta", `F_{sf} = (${m})(9.8)\\sin ${th}°`, `!F_{sf} = ${sf(F)}\\text{ N}`, `~Not $\\mu_s F_N$: that is only the most static friction can be. It holds the box with just as much as it needs.`],
      why: `The box is at rest, so the forces along the ramp balance: $F_{sf} = mg\\sin\\theta = (${m})(9.8)\\sin ${th}° = ${sf(F)}$ N. $\\mu_s F_N = ${sf(mu * m * g * Math.cos(rad(th)))}$ N is only the maximum.` }] };
  });

  add("hs-u3-ramp-const-v", 3, "hs", () => ({ fig: DIAG() ? DIAG().ramp({ m: "box", th: 30, thl: "θ", nomu: true }) : "", qs: [{ q: "A box slides down a rough ramp tilted at angle $\\theta$ at a constant speed. Derive an equation for the coefficient of kinetic friction ($\\mu_k$) in terms of $\\theta$. Which is correct?",
    ch: ["$\\mu_k = \\tan\\theta$", "$\\mu_k = \\sin\\theta$", "$\\mu_k = \\cos\\theta$", "$\\mu_k = \\dfrac{1}{\\tan\\theta}$"],
    sol: ["#net force equations|+ is down the ramp", "\\Sigma F_y = F_N - F_{gy} = 0\\quad{\\small\\text{(balanced forces, no acceleration into the ramp)}}", "F_N = mg\\cos\\theta", "\\Sigma F_x = F_{gx} - F_{kf} = 0\\quad{\\small\\text{(balanced forces, constant speed)}}", "#solve for $\\mu_k$", "~Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k mg\\cos\\theta$:", "mg\\sin\\theta - \\mu_k mg\\cos\\theta = 0", "~$mg$ cancels:", "\\mu_k = \\dfrac{\\sin\\theta}{\\cos\\theta}", "!\\mu_k = \\tan\\theta"],
    why: "Constant speed means balanced forces along the ramp: $mg\\sin\\theta = \\mu_k mg\\cos\\theta$. The $mg$ cancels, so $\\mu_k = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$." }] }));
  add("u3-ramp-up-down", 3, "h", () => ({ fig: DIAG() ? DIAG().ramp({ m: "box", th: 30, thl: "θ", nomu: true }) : "",
    lead: `${pick(["Mrs. Codding", "Mr. Madigan", "Dr. Shafer"])} gives a box a quick shove up a rough ramp. It slides up, stops, and then slides back down. Use this situation`,
    qs: [{ q: "While the box is sliding UP the ramp (after the shove), which way does the kinetic friction force on it point?", ch: ["Down the ramp", "Up the ramp", "Into the ramp", "There is no friction while it moves up."],
      why: "Kinetic friction always opposes the sliding. The box slides up, so friction points down the ramp." }] }));
  add("hs-u3-ramp-up-down", 3, "hs", () => ({ fig: DIAG() ? DIAG().ramp({ m: "box", th: 30, thl: "θ", nomu: true }) : "",   // Riley 12-15: not in the printed packet, so Advanced
    qs: [{ q: `${pick(["Mrs. Codding", "Mr. Madigan", "Dr. Shafer"])} gives a box a quick shove up a rough ramp. It slides up, stops, and then slides back down. How does the size of the box's acceleration while sliding up compare to its acceleration while sliding down?`, ch: ["It is bigger going up.", "It is bigger going down.", "It is the same both ways.", "Unable to determine"], tail: 1,
      why: "Going up, $F_{gx}$ and friction both point down the ramp: $a = g(\\sin\\theta + \\mu_k\\cos\\theta)$. Coming down, friction points up the ramp against $F_{gx}$: $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$. So it is bigger going up." }] }));
  add("u3-stacked", 3, "h", () => ({ fig: DIAG() ? DIAG().stacked() : "", lead: `A book sits on top of a box on a frictionless floor. ${pick(["Mr. Jantz", "Mrs. Luksic", "Mr. White"])} pulls the box to the right with a rope, and the box and book speed up together without the book sliding. Use this situation`,
    qs: [{ q: "Which force makes the book speed up to the right?", ch: ["Static friction from the box, pointing right", "Static friction from the box, pointing left", "The tension in the rope", "No force: the book's inertia carries it along"],
      why: "The rope pulls only on the box. The only horizontal force on the book is friction from the box, and the book speeds up to the right, so friction on it points right. It isn't sliding, so it is static friction." },
    { q: "What is the third-law partner of the friction force the box exerts on the book?", ch: ["The friction force the book exerts on the box, pointing left", "The force of gravity on the book", "The normal force the box exerts on the book", "The tension in the rope"],
      why: "Third-law pairs are the same type of force between the same two objects, in opposite directions: the book's friction on the box, pointing left." }] }));
  add("u3-table-hanger", 3, "h", () => {   // Riley 12-15: the packet's setup (#57-58) in place of two hanging blocks (u3-atwood-derive)
    const [mA, mB] = pick([[3, 1], [4, 2], [2, 1], [5, 2], [3, 2], [6, 2]]), A = mB * g / (mA + mB), T = mA * A;
    const ra = nums(A, [g, mB * g / mA, mA * g / (mA + mB), (mA - mB) * g / (mA + mB)], "m/s²"), rt = nums(T, [mB * g, mA * g, mB * A, (mA + mB) * A]);
    rt.ch = rt.ch.map(x => x + " N");
    return { fig: DIAG() ? DIAG().cartHanger({ m1: mA, m2: mB }) : "", lead: `Block 1 (${mA} kg) sits on a frictionless, level table. It is tied by a light string over a frictionless pulley to hanging block 2 (${mB} kg). The blocks are released from rest. Use this situation`,
      qs: [{ ...ra, q: "Calculate the acceleration of the blocks.",
        sol: ["#solve for $a$ with the system|+ is right for block 1, around the pulley, down for block 2; $F_T$ is internal, so it cancels", "\\Sigma F_{sys} = \\cancel{F_T} - \\cancel{F_T} + m_2 g = (m_1 + m_2)a", "a = \\dfrac{m_2 g}{m_1 + m_2}", `a = \\dfrac{(${mB})(9.8)}{${mA} + ${mB}}`, `!a = ${sf(A)}\\text{ m/s}^2`],
        why: `Use the system. The tensions are internal and cancel, and only the hanging block's weight drives it: $m_2 g = (m_1 + m_2)a$, so $a = \\dfrac{(${mB})(9.8)}{${mA} + ${mB}} = ${sf(A)}$ m/s².` },
      { ...rt, q: "Calculate the tension in the string.",
        sol: ["#solve for $F_T$|use one object: block 1 (only the string pulls it sideways)", "\\Sigma F_x = F_T = m_1 a", `F_T = (${mA})(${sf(A)})`, `!F_T = ${sf(T)}\\text{ N}`, `~Check with block 2: $m_2 g - F_T = m_2 a$ gives $(${mB})(9.8) - ${sf(T)} = ${sf(mB * A)}$ ✓. The tension is less than block 2's weight, so it speeds up downward.`],
        why: `Block 1: the only sideways force is the tension, so $F_T = m_1 a = (${mA})(${sf(A)}) = ${sf(T)}$ N. It is less than block 2's weight, ${sf(mB * g)} N, because block 2 speeds up downward.` }] };
  });
  // Riley 12-15: "the tricky derive ones in symbols can be in the 3 dot problems. anything not in the packet goes to advanced"
  add("hs-u3-atwood-derive", 3, "hs", () => {
    const fig = `<svg class="mcg" viewBox="0 0 200 170" width="200" height="170" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="13">
      <rect x="50" y="4" width="100" height="8" fill="#ddd" stroke="#000"/><line x1="100" y1="12" x2="100" y2="30" stroke="#000" stroke-width="2"/>
      <circle cx="100" cy="40" r="14" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="100" cy="40" r="2" fill="#000"/>
      <line x1="86" y1="40" x2="86" y2="110" stroke="#000" stroke-width="1.5"/><line x1="114" y1="40" x2="114" y2="80" stroke="#000" stroke-width="1.5"/>
      <rect x="68" y="110" width="36" height="40" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="86" y="135" text-anchor="middle" font-style="italic">m<tspan baseline-shift="sub" font-size="9">1</tspan></text>
      <rect x="100" y="80" width="28" height="28" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="114" y="99" text-anchor="middle" font-style="italic">m<tspan baseline-shift="sub" font-size="9">2</tspan></text></g></svg>`;
    return { fig, lead: "Two blocks hang from a light string over a frictionless pulley. Block 1 ($m_1$) is heavier than block 2 ($m_2$), and the blocks are released from rest. Use this situation",
      qs: [{ q: "Derive an equation for the acceleration of the blocks ($a$) in terms of $m_1$, $m_2$, and physical constants, as appropriate. Which is correct?",
        ch: ["$a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}$", "$a = \\dfrac{(m_1 - m_2)g}{m_2}$", "$a = \\dfrac{m_1 g}{m_1 + m_2}$", "$a = \\dfrac{(m_1 + m_2)g}{m_1 - m_2}$"],
        sol: ["#solve for $a$ with the system|+ is down for $m_1$, around the pulley, up for $m_2$; $F_T$ is internal, so it cancels", "\\Sigma F_{sys} = m_1 g - \\cancel{F_T} + \\cancel{F_T} - m_2 g = (m_1 + m_2)a", "~Solve for $a$:", "!a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}"],
        why: "Use the system (+ down for $m_1$, up for $m_2$). The tensions are internal and cancel: $m_1 g - m_2 g = (m_1 + m_2)a$, so $a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}$." },
      { q: "How does the tension in the string ($F_T$) compare with the weights of the two blocks?", ch: ["$m_2 g < F_T < m_1 g$", "$F_T = m_1 g$", "$F_T = m_2 g$", "$F_T = m_1 g + m_2 g$"], fixed: true, a: 0,
        why: "Block 1 speeds up downward, so its net force is down: $F_T < m_1 g$. Block 2 speeds up upward, so its net force is up: $F_T > m_2 g$." }] };
  });

  // ===================== HONORS VERSIONS OF THE SHARED QUESTIONS (Riley 12-14) =====================
  // Riley: "Go back through all the questions from all topics and just simply make honors only versions that are slight tweaks."
  // twin(base, make) adds "<base>-h": honors-only (lv "h"), same unit, same section and same difficulty dots as the shared
  // question it tweaks. Honors tests draw the -h version in place of the shared one; general is unchanged.
  const twin = (base, make) => { const b = BANK.find(x => x.id === base); BANK.push({ id: base + "-h", u: b.u, lv: "h", twin: base, make }); };
  const cap1 = s => s[0].toUpperCase() + s.slice(1);

  // ---------- Unit 1 ----------
  twin("u1-xt-read", () => {   // same graph, average velocity and average speed for the whole trip
    let ts, xs, ok = false;
    while (!ok) {
      ts = [0]; for (let k = 0; k < 3; k++) ts.push(ts[k] + pick([2, 3, 4]));
      xs = [rnd(0, 4)]; for (let k = 0; k < 3; k++) xs.push(Math.max(-6, Math.min(12, xs[k] + pick([-8, -6, -4, -3, 0, 3, 4, 6, 8]))));
      const d = xs.slice(1).map((x, k) => x - xs[k]);
      const u = [...new Set(xs)].sort((p, q) => p - q);
      ok = d.some(v => v > 0) && d.some(v => v < 0) && d.filter(v => v === 0).length <= 1 && xs[3] !== xs[0] && u.every((x, i) => !i || x - u[i - 1] >= 2);
    }
    const disp = xs[3] - xs[0], dist = xs.slice(1).reduce((s, x, i) => s + Math.abs(x - xs[i]), 0), T = ts[3];
    const fig = graph({ series: [{ pts: ts.map((t, i) => [t, xs[i]]) }], yl: "x (m)", xt: ts, yt: [...new Set(xs)] });
    const q1 = nums(disp / T, [dist / T, -disp / T, disp, xs[3] / T], "m/s"); q1.q = `What is the object's average velocity from 0 s to ${T} s?`;
    q1.why = `Average velocity uses displacement: $\\dfrac{x_f - x_i}{t} = \\dfrac{${P(xs[3])} - ${P(xs[0])}}{${T}} = ${sf(disp / T)}$ m/s.`;
    const q2 = nums(dist / T, [Math.abs(disp) / T, dist, dist / (T / 2)], "m/s"); q2.q = `What is the object's average speed from 0 s to ${T} s?`;
    q2.why = `Average speed uses the total distance (every part of the trip, no signs): $\\dfrac{${xs.slice(1).map((x, i) => Math.abs(x - xs[i])).join(" + ")}}{${T}} = \\dfrac{${dist}}{${T}} = ${sf(dist / T)}$ m/s.`;
    return { fig, lead: "Use the position vs. time graph", qs: [q1, q2] };
  });
  twin("u1-vt-read", () => {   // same graph, displacement over two segments (area above and below the axis)
    let ts, vs, ok = false;
    while (!ok) {
      ts = [0]; for (let k = 0; k < 4; k++) ts.push(ts[k] + pick([2, 2, 3, 4]));
      vs = [pick([0, 2, 4, -4])]; for (let k = 0; k < 4; k++) vs.push(pick([-6, -4, -2, 0, 2, 4, 6, 8]));
      const d = vs.slice(1).map((v, k) => v - vs[k]);
      ok = d.filter(x => x === 0).length === 1 && d.some(x => x > 0) && d.some(x => x < 0) && vs.some(v => v < 0) && vs.some(v => v > 0);
    }
    const L = "ABCD", k = rnd(0, 2), ar = j => (vs[j] + vs[j + 1]) / 2 * (ts[j + 1] - ts[j]), A1 = ar(k), A2 = ar(k + 1), D = A1 + A2;
    if (!D || !A1 || !A2) return null;
    const q1 = nums(D, [Math.abs(A1) + Math.abs(A2), -D, A1, A2, vs[k + 2] * (ts[k + 2] - ts[k]), 2 * D], "m");
    if (q1.ch.length < 4) return null;
    q1.q = `What is the object's displacement during segments ${L[k]} and ${L[k + 1]} together (from ${ts[k]} s to ${ts[k + 2]} s)?`;
    q1.why = `Displacement is the area between the graph and the time axis, and area below the axis counts as negative. Segment ${L[k]}: ${sf(A1)} m. Segment ${L[k + 1]}: ${sf(A2)} m. Total: ${sf(D)} m.`;
    const j = pick([0, 1, 2, 3].filter(i => vs[i + 1] !== vs[i])), a = (vs[j + 1] - vs[j]) / (ts[j + 1] - ts[j]);
    const q2 = nums(a, [-a, vs[j + 1] / ts[j + 1], 0, a * 2], "m/s²"); q2.q = `What is the object's acceleration during segment ${L[j]}?`;
    q2.why = `Acceleration is the slope of a velocity vs. time graph: $\\dfrac{${P(vs[j + 1])} - ${P(vs[j])}}{${ts[j + 1]} - ${ts[j]}} = ${sf(a)}$ m/s².`;
    return { fig: graph({ series: [{ pts: ts.map((t, i) => [t, vs[i]]) }], yl: "v (m/s)", xt: ts, yt: [...new Set(vs)], seg: true }), lead: "Use the velocity vs. time graph", qs: [q1, q2] };
  });
  twin("u1-rest-on-graph", () => {
    const vt = Math.random() < 0.5;
    return { qs: [{ q: vt ? "How would you use a velocity vs. time graph to tell when the object's acceleration is zero?" : "How would you use a position vs. time graph to tell when the object is at the starting point (x = 0)?",
      ch: ["Look for where the graph has a slope of zero.", "Look for where the graph crosses the time axis.", `Look for where the graph crosses the ${vt ? "velocity" : "position"} axis.`, "Look for where the graph is steepest."], fixed: true, a: vt ? 0 : 1,
      why: vt ? "Acceleration is the slope of a velocity vs. time graph, so it is zero where the graph is flat. Crossing the time axis means the velocity is zero, not the acceleration." : "You read position straight off the vertical axis, so x = 0 where the graph touches or crosses the time axis. A slope of zero means the velocity is zero." }] };
  });
  twin("u1-slope-area", () => {
    const v = pick([["velocity", "The slope of a position vs. time graph", "Velocity = $\\dfrac{\\text{change in position}}{\\text{change in time}}$, the slope of position vs. time."],
      ["acceleration", "The slope of a velocity vs. time graph", "Acceleration = $\\dfrac{\\text{change in velocity}}{\\text{change in time}}$, the slope of velocity vs. time."],
      ["displacement", "The area under a velocity vs. time graph", "Velocity × time = displacement, the area under velocity vs. time."],
      ["change in velocity", "The area under an acceleration vs. time graph", "Acceleration × time = change in velocity, the area under acceleration vs. time."]]);
    const all = ["The slope of a position vs. time graph", "The slope of a velocity vs. time graph", "The area under a velocity vs. time graph", "The area under an acceleration vs. time graph", "The area under a position vs. time graph"].filter(x => x !== v[1]);
    return { qs: [{ q: `Which feature of a graph gives the object's ${v[0]}?`, ch: [v[1], ...shuf(all).slice(0, 3)], why: v[2] }] };
  });
  const describe = (x, kind) => {   // one motion graph, choose the description
    const keys = Object.keys(SHAPES), k = x || pick(keys), wr = shuf(keys.filter(y => y !== k && !(kind === "x" && k === "turn" && y === "sdpos"))).slice(0, 3);
    return { fig: graph({ series: [{ pts: curve(SHAPES[k][kind === "x" ? 1 : 2], 4, kind === "x" ? 24 : 2) }], yl: kind === "x" ? "x (m)" : "v (m/s)", xt: [0, 1, 2, 3, 4], yt: [] }),
      qs: [{ q: `The ${kind === "x" ? "position" : "velocity"} vs. time graph shows an object's motion. Which describes it?`, ch: [k, ...wr].map(y => cap1(SHAPES[y][0])), k }] };
  };
  twin("u1-pick-xt", () => { const r = describe(null, "x"), k = r.qs[0].k;
    r.qs[0].why = `On a position vs. time graph the slope is the velocity: ${{ rest: "a flat line means at rest.", cpos: "a straight line sloping up means a constant positive velocity.", cneg: "a straight line sloping down means a constant negative velocity.", supos: "sloping up and getting steeper means moving positive and speeding up.", sdpos: "sloping up and getting flatter means moving positive and slowing down.", suneg: "sloping down and getting steeper means moving negative and speeding up.", sdneg: "sloping down and getting flatter means moving negative and slowing down.", turn: "the slope starts upward, goes flat at the top, then slopes down, so the velocity goes from positive to negative." }[k]}`; return r; });
  twin("u1-pick-vt", () => { const r = describe(null, "v"), k = r.qs[0].k;
    r.qs[0].why = `On a velocity vs. time graph you read the velocity off the vertical axis. ${{ rest: "On the time axis: v = 0, at rest.", cpos: "A flat line above the axis: constant positive velocity.", cneg: "A flat line below the axis: constant negative velocity.", supos: "Above the axis and moving away from it: positive and speeding up.", sdpos: "Above the axis and moving toward it: positive and slowing down.", suneg: "Below the axis and moving away from it: negative and speeding up.", sdneg: "Below the axis and moving toward it: negative and slowing down.", turn: "It starts above the axis and crosses below it: positive velocity, then negative." }[k]}`; return r; });
  twin("u1-vector", () => {
    const vec = Math.random() < 0.5;
    return { qs: [{ q: `Which list contains only ${vec ? "vectors" : "scalars"}?`, ch: vec ? ["Displacement, velocity, acceleration", "Distance, speed, time", "Displacement, speed, acceleration", "Distance, velocity, mass"] : ["Distance, speed, time", "Displacement, velocity, acceleration", "Distance, velocity, time", "Mass, speed, acceleration"],
      why: vec ? "Vectors have a direction: displacement, velocity and acceleration. Distance, speed, time and mass have no direction (scalars)." : "Scalars have a size only: distance, speed, time and mass. Displacement, velocity and acceleration all have a direction." }] };
  });
  twin("u1-signs", () => {
    const [dir, what] = pick([["positive", "speeds up"], ["positive", "slows down"], ["negative", "speeds up"], ["negative", "slows down"]]);
    const v = dir === "positive" ? "+" : "−", a = (what === "speeds up") === (dir === "positive") ? "+" : "−", ans = `Velocity ${v}, acceleration ${a}`;
    const all = ["Velocity +, acceleration +", "Velocity +, acceleration −", "Velocity −, acceleration +", "Velocity −, acceleration −"].filter(x => x !== ans);
    return { qs: [{ q: `A car moving in the ${dir} direction ${what}. What are the signs of its velocity and acceleration?`, ch: [ans, ...all],
      why: `The velocity's sign is the direction of motion (${v}). ${what === "speeds up" ? "Speeding up means the acceleration has the same sign as the velocity" : "Slowing down means the acceleration has the opposite sign from the velocity"}, so the acceleration is ${a}.` }] };
  });
  twin("u1-two-cars-vt", () => {
    const flip = Math.random() < 0.5, A = [[0, 6], [6, -3]], B = [[0, 1], [6, 7]];
    const S = flip ? [{ pts: B, label: "A" }, { pts: A, label: "B" }] : [{ pts: A, label: "A" }, { pts: B, label: "B" }];
    const steep = flip ? "B" : "A", other = steep === "A" ? "B" : "A";
    return { fig: graph({ series: S, yl: "v (m/s)", xt: [0, 2, 4, 6], yt: [] }), lead: "The graph shows the velocity of two cars, A and B, on the same straight road. Use it",
      qs: [{ q: "Which car has the bigger acceleration (in size)?", ch: [`Car ${steep}`, `Car ${other}`, "They have the same size acceleration.", "Unable to determine"], tail: 2,
        why: `Acceleration is the slope of a velocity vs. time graph. Car ${steep}'s line is steeper (it changes 9 m/s in 6 s, 1.5 m/s², versus 6 m/s in 6 s, 1 m/s²).` },
      { q: "Which car speeds up the whole time?", ch: [`Car ${other}`, `Car ${steep}`, "Both cars", "Neither car"], tail: 2,
        why: `Car ${other}'s velocity stays positive and keeps getting bigger. Car ${steep} slows down, stops, then speeds up in the negative direction.` }] };
  });
  twin("u1-xt-segs", () => {   // same graph, slowest moving segment and the segment with the biggest distance
    let ts, xs, ok = false, d, sp;
    for (let tries = 0; tries < 200 && !ok; tries++) {
      ts = [0]; for (let k = 0; k < 4; k++) ts.push(ts[k] + pick([2, 3]));
      xs = [rnd(0, 3)]; for (let k = 0; k < 4; k++) xs.push(Math.max(-6, Math.min(12, xs[k] + pick([-8, -6, -4, 0, 3, 5, 8]))));
      d = xs.slice(1).map((x, k) => x - xs[k]); sp = d.map((x, k) => Math.abs(x) / (ts[k + 1] - ts[k]));
      const mov = sp.filter(x => x > 0), far = d.map(Math.abs);
      ok = d.filter(x => x === 0).length === 1 && d.filter(x => x < 0).length === 1 && mov.filter(x => x === Math.min(...mov)).length === 1 && far.filter(x => x === Math.max(...far)).length === 1;
    }
    if (!ok) return null;
    const L = "ABCD", mov = sp.filter(x => x > 0), slow = sp.indexOf(Math.min(...mov)), far = d.map(Math.abs), big = far.indexOf(Math.max(...far));
    const segQ = (q, k, why) => ({ q, ch: ["Segment A", "Segment B", "Segment C", "Segment D"], fixed: true, a: k, why });
    return { fig: graph({ series: [{ pts: ts.map((t, i) => [t, xs[i]]) }], yl: "x (m)", xt: ts, yt: [...new Set(xs)], seg: true }), lead: "Use the position vs. time graph",
      qs: shuf([segQ("Of the segments where the object is moving, during which is it moving slowest?", slow, `Speed is the size of the slope. Of the sloped segments, ${L[slow]} is the least steep (${sf(sp[slow])} m/s).`),
        segQ("During which segment does the object travel the greatest distance?", big, `Distance in a segment is how much x changes (ignoring the sign). Segment ${L[big]} changes by ${far[big]} m, the most.`)]) };
  });
  twin("u1-vt-turn", () => {
    const tc = pick([2, 3, 4]), k = pick([1, 2, 3]), v0 = tc * k, tEnd = tc * 2, pts = [[0, v0], [tEnd, v0 - k * tEnd]], far = v0 * tc / 2;
    return { fig: graph({ series: [{ pts }], yl: "v (m/s)", xt: [...Array(tEnd + 1).keys()], yt: [v0, -v0] }), lead: "Use the velocity vs. time graph",
      qs: [{ q: "What is the object's acceleration?", ...nums(-k, [k, v0 / tEnd, 0, -v0], "m/s²"), why: `Acceleration is the slope: $\\dfrac{${-v0} - ${v0}}{${tEnd} - 0} = ${-k}$ m/s². It stays the same the whole time, even when the velocity crosses zero.` },
        { q: "How far does the object move before it changes direction?", ...nums(far, [v0 * tc, v0 / tc, 2 * far, 0], "m"), why: `It turns around at ${tc} s, where the graph crosses the time axis. The distance before that is the triangle's area: $\\tfrac{1}{2}(${tc})(${v0}) = ${sf(far)}$ m.` }] };
  });
  twin("u1-two-lines-xt", () => {
    const vA = pick([1, 2, 3, -1, -2]), vB = pick([1, 2, 3, -2, -3].filter(v => Math.abs(v) !== Math.abs(vA)));
    const A = [[0, vA > 0 ? 0 : 12], [4, (vA > 0 ? 0 : 12) + 4 * vA]], B = [[0, vB > 0 ? 2 : 18], [4, (vB > 0 ? 2 : 18) + 4 * vB]];
    const which = pick(["A", "B"]), v = which === "A" ? vA : vB, x0 = which === "A" ? A[0][1] : B[0][1];
    return { fig: graph({ series: [{ pts: A, label: "A" }, { pts: B, label: "B", dy: 12 }], yl: "x (m)", xt: [0, 1, 2, 3, 4], yt: [0, 4, 8, 12, 16, 20] }),
      qs: [{ q: `The graph shows the position of two objects, A and B. What is the velocity of object ${which}?`, ...nums(v, [-v, x0 + 4 * v, (x0 + 4 * v) / 4, 0], "m/s"),
        why: `Velocity is the slope: $\\dfrac{${x0 + 4 * v} - ${x0}}{4 - 0} = ${v}$ m/s${v < 0 ? " (negative: the line slopes down)" : ""}. Dividing the final position by the time ignores where it started.` }] };
  });
  twin("u3-fa-graph", () => {   // acceleration vs. net force: slope = 1/m
    const m = pick([0.5, 1, 2, 2.5, 4, 5]), Fs = [0, 2, 4, 6, 8], as = Fs.map(F => +(F / m).toFixed(2));
    const fig = graph({ series: [{ pts: Fs.map((F, i) => [F, as[i]]) }], yl: "a (m/s²)", xl: "ΣF (N)", xt: Fs, yt: [as[2], as[4]] });
    return { fig, qs: [{ q: "A student pulls a cart with a force sensor and graphs the cart's acceleration against the net force on it. What is the mass of the cart?", ...nums(m, [1 / m, as[4], 2 * m], "kg"),
      sol: ["~$a = \\dfrac{1}{m}\\Sigma F$, so on an acceleration vs. force graph the slope is $\\dfrac{1}{m}$:", "\\text{slope} = \\dfrac{\\Delta a}{\\Delta F}", `\\text{slope} = \\dfrac{${as[4]} - ${as[2]}}{8 - 4} = ${sf(1 / m)}`, "m = \\dfrac{1}{\\text{slope}}", `!m = ${sf(m)}\\text{ kg}`],
      why: `$a = \\dfrac{\\Sigma F}{m}$, so the slope of a vs. ΣF is $\\dfrac{1}{m}$. Slope $= ${sf(1 / m)}$, so $m = ${sf(m)}$ kg.` }] };
  });
  twin("u1-freefall-def", () => ({ qs: [{ q: "Ignoring air resistance, which object is in free fall?", ch: ["A ball moving upward after it leaves the thrower's hand", "A ball rolling down a ramp", "A skydiver falling at a constant speed with an open parachute", "A ball sitting on the floor"],
    why: "Free fall means gravity is the only force. Once the ball leaves the hand, only gravity acts, even on the way up. The ramp, the parachute's air resistance, and the floor all add other forces." }] }));
  twin("u1-top", () => {
    const up = Math.random() < 0.5;
    return { qs: [{ q: `${name()} tosses a ball straight up. While the ball is ${up ? "still rising" : "falling back down"}, which describes its velocity and acceleration?`,
      ch: up ? ["Velocity up, acceleration down", "Velocity up, acceleration up", "Velocity down, acceleration down", "Velocity up, acceleration zero"] : ["Velocity down, acceleration down", "Velocity down, acceleration up", "Velocity up, acceleration down", "Velocity down, acceleration zero"],
      why: `The velocity points the way the ball moves (${up ? "up" : "down"}). Gravity pulls down the whole time, so the acceleration is always 9.8 m/s² down${up ? ", which is why the ball slows down on the way up" : ""}.` }] };
  });
  twin("u1-accel-calc", () => {
    const vi = rnd(14, 28), t = rnd(3, 6), a = -pick([1.5, 2, 2.5, 3]), vf = vi + a * t, who = name();
    if (vf <= 1) return null;
    const r = nums(a, [-a, vf / t, vi / t, (vf + vi) / t], "m/s²");
    return { qs: [{ ...r, q: `${who} slows down from ${vi} m/s to ${nf(vf)} m/s in ${t} s on a straight road. Calculate ${who}'s acceleration.`,
      sol: ["a = \\dfrac{v_f - v_i}{t}", `a = \\dfrac{${nf(vf)} - ${vi}}{${t}}`, `!a = ${sf(a)}\\text{ m/s}^2`, "~Negative: the car is slowing down while moving in the positive direction."], why: `$a = \\dfrac{v_f - v_i}{t} = \\dfrac{${nf(vf)} - ${vi}}{${t}} = ${sf(a)}$ m/s². It is negative because the car slows down.` }] };
  });
  twin("u1-from-rest", () => {
    const vi = pick([4, 5, 6, 8, 10]), a = pick([1.5, 2, 2.5, 3]), t = rnd(3, 6), ask = pick(["v", "x"]);
    if (ask === "v") { const v = vi + a * t, r = nums(v, [a * t, vi * t, a * t * t + vi, vi + 0.5 * a * t], "m/s");
      return { qs: [{ ...r, q: `A car moving at ${vi} m/s speeds up at ${a} m/s² for ${t} s. Calculate its final speed.`, sol: ["v_f = at + v_i", `v_f = (${a})(${t}) + ${vi}`, `!v_f = ${sf(v)}\\text{ m/s}`], why: `$v_f = at + v_i = (${a})(${t}) + ${vi} = ${sf(v)}$ m/s.` }] }; }
    const x = 0.5 * a * t * t + vi * t, r = nums(x, [0.5 * a * t * t, a * t * t + vi * t, vi * t, x + vi * t], "m");
    return { qs: [{ ...r, q: `A car moving at ${vi} m/s speeds up at ${a} m/s² for ${t} s. Calculate how far it travels.`, sol: ["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", `x_f = \\tfrac{1}{2}(${a})(${t})^2 + (${vi})(${t}) + 0`, `!x_f = ${sf(x)}\\text{ m}`], why: `$x_f = \\tfrac{1}{2}at^2 + v_i t = \\tfrac{1}{2}(${a})(${t})^2 + (${vi})(${t}) = ${sf(x)}$ m.` }] };
  });
  twin("u1-drop-time", () => {
    const t = pick([1.5, 2, 2.5, 3, 3.5]), h = 0.5 * g * t * t, who = name();
    const r = nums(h, [g * t * t, 0.25 * g * t * t, g * t / 2, 2 * g * t * t, g / t], "m");
    return { qs: [{ ...r, q: `${who} drops a water balloon from rest off a balcony, and it hits the ground ${t} s later. Calculate the height of the balcony.`,
      sol: ["~Up is +, so $a = -g$. It starts from rest at $y_i = h$ and lands at $y_f = 0$:", "y_f = \\tfrac{1}{2}at^2 + v_i t + y_i", "0 = -\\tfrac{1}{2}gt^2 + h", "~Solve for $h$:", "h = \\tfrac{1}{2}gt^2", `h = \\tfrac{1}{2}(9.8)(${t})^2`, `!h = ${sf(h)}\\text{ m}`], why: `$0 = -\\tfrac{1}{2}gt^2 + h$, so $h = \\tfrac{1}{2}(9.8)(${t})^2 = ${sf(h)}$ m.` }] };
  });
  twin("u1-drop-speed", () => {
    const h = pick([5, 10, 15, 20, 30, 45]), v = Math.sqrt(2 * g * h);
    const r = nums(v, [2 * g * h, g * h, Math.sqrt(g * h), Math.sqrt(2 * h / g)], "m/s");
    return { qs: [{ ...r, q: `A rock falls from rest off a ${h} m high bridge. Calculate the rock's speed just before it hits the water.`,
      sol: ["~Up is +, so $a = -g$. No time is given, so use:", "v_f^2 = v_i^2 + 2a(y_f - y_i)", `v_f^2 = 0 + 2(-9.8)(0 - ${h})`, `v_f = \\sqrt{2(9.8)(${h})}`, `!v_f = ${sf(v)}\\text{ m/s}`], why: `No time, so $v_f^2 = v_i^2 + 2a(y_f - y_i) = 2(9.8)(${h})$, and $v_f = ${sf(v)}$ m/s.` }] };
  });
  twin("u1-avg-vel", () => {
    const d1 = pick([40, 50, 60]), d2 = pick([20, 30]), d3 = pick([10, 15, 20]), t = pick([25, 40, 50]), who = pick(["Mr. Peck", "Mrs. Gordon", "Phoebe", "Ivy"]);
    const ask = pick(["vel", "speed"]), v = (d1 - d2 + d3) / t, s = (d1 + d2 + d3) / t;
    const r = ask === "vel" ? nums(v, [s, (d1 - d2 - d3) / t, d1 - d2 + d3, (d1 + d3) / t], "m/s") : nums(s, [v, d1 + d2 + d3, (d1 + d3) / t], "m/s");
    return { qs: [{ ...r, q: `${who} runs ${d1} m east, ${d2} m west, and then ${d3} m east. The whole trip takes ${t} s. Calculate ${who}'s average ${ask === "vel" ? "velocity (east is positive)" : "speed"}.`,
      why: ask === "vel" ? `Average velocity uses displacement: $\\dfrac{${d1} - ${d2} + ${d3}}{${t}} = ${sf(v)}$ m/s east.` : `Average speed uses distance: $\\dfrac{${d1} + ${d2} + ${d3}}{${t}} = ${sf(s)}$ m/s.` }] };
  });
  twin("u1-disp-vs-dist", () => {
    const L = pick([50, 80, 100, 120]);
    return { qs: [{ q: `${pick(["Mr. Peck walks Phoebe", "Mrs. Gordon jogs", "Mrs. Codding walks Ivy"])} along three sides of a square block, ${L} m on each side, and stops at the third corner. Which is true?`,
      ch: [`Distance = ${3 * L} m, displacement = ${L} m`, `Distance = ${3 * L} m, displacement = ${3 * L} m`, `Distance = ${L} m, displacement = ${3 * L} m`, `Distance = ${3 * L} m, displacement = 0 m`],
      why: `Distance counts the whole path: 3 × ${L} = ${3 * L} m. Displacement goes straight from start to finish: three sides of a square ends one side away from the start, ${L} m.` }] };
  });
  twin("u1-acc-meaning", () => {
    const a = pick([2, 3, 4, 5]);
    return { qs: [{ q: `A cart moving in the positive direction has a constant acceleration of $-${a}$ m/s². What does this mean?`, ch: [`Its velocity decreases by ${a} m/s every second.`, `It moves ${a} m less every second.`, `It is moving in the negative direction.`, `Its velocity increases by ${a} m/s every second.`],
      why: `m/s² means (m/s) per second. A negative acceleration on a cart moving in the positive direction takes ${a} m/s away from its velocity every second: it slows down.` }] };
  });
  twin("u1-a-graph", () => {
    const k = pick(["suneg", "sdneg", "cneg"]), ans = { suneg: "Negative", sdneg: "Positive", cneg: "Zero" }[k];
    return { fig: graph({ series: [{ pts: curve(SHAPES[k][2], 4, 2) }], yl: "v (m/s)", xt: [0, 1, 2, 3, 4], yt: [] }), qs: [{ q: "The velocity vs. time graph shows a cart's motion. What is the sign of the cart's acceleration?", ch: ["Positive", "Negative", "Zero", "It changes sign"], fixed: true, a: ["Positive", "Negative", "Zero"].indexOf(ans),
      why: `Acceleration is the slope of the velocity vs. time graph, even when the velocity is negative. The slope here is ${ans.toLowerCase()}${k === "sdneg" ? ": the cart moves in the negative direction and slows down" : ""}.` }] };
  });

  // ---------- Unit 2 ----------
  twin("u2-comp", () => {
    const vx = pick([8, 10, 12, 15, 20]), th = pick([25, 30, 35, 40, 50, 60]), v = vx / Math.cos(rad(th)), who = name();
    const r = nums(v, [vx * Math.cos(rad(th)), vx / Math.sin(rad(th)), vx * Math.tan(rad(th)), vx + vx * Math.tan(rad(th))], "m/s");
    return { qs: [{ ...r, q: `${who} kicks a ball at ${th}° above the horizontal. The horizontal (x) component of its initial velocity is ${vx} m/s. Calculate the ball's launch speed.`,
      sol: [`~$v_{ix}$ is next to the ${th}° angle, so use cosine:`, "v_{ix} = v_i\\cos\\theta", "v_i = \\dfrac{v_{ix}}{\\cos\\theta}", `v_i = \\dfrac{${vx}}{\\cos ${th}°}`, `!v_i = ${sf(v)}\\text{ m/s}`], why: `$v_{ix} = v_i\\cos\\theta$, so $v_i = \\dfrac{${vx}}{\\cos ${th}°} = ${sf(v)}$ m/s. The launch speed is the hypotenuse, so it must be bigger than ${vx} m/s.` }] };
  });
  twin("u2-resultant", () => {
    const vx = pick([3, 4, 5, 6, 8]), vy = pick([2.5, 4.5, 7, 9]), v = Math.hypot(vx, vy), th = Math.round(deg(Math.atan(vy / vx))), M = x => sf(x);
    return { qs: [{ q: `A ball is still rising. Its horizontal velocity is ${vx} m/s and its vertical velocity is ${vy} m/s. What are the size and direction of its velocity?`,
      ch: [`${M(v)} m/s at ${th}° above the horizontal`, `${M(v)} m/s at ${90 - th}° above the horizontal`, `${M(vx + vy)} m/s at ${th}° above the horizontal`, `${M(v)} m/s at ${th}° below the horizontal`],
      why: `$v = \\sqrt{(${vx})^2 + (${vy})^2} = ${M(v)}$ m/s. Angle: $\\tan^{-1}\\left(\\dfrac{${vy}}{${vx}}\\right) = ${th}°$, above the horizontal because it is still rising ($v_y$ positive).` }] };
  });
  twin("u2-walk", () => {
    const [a, b, c] = pick([[10, 8, 4], [15, 12, 6], [20, 24, 13], [9, 12, 4], [11, 8, 5]]), who = pick(["Mrs. Gordon", "Mr. Peck", "Phoebe", "Ivy", "Mrs. McCarthy"]);
    const dx = a - c, R = Math.hypot(dx, b), r = nums(R, [a + b + c, Math.hypot(a, b), Math.hypot(a + c, b), a - c + b], "m");
    return { qs: [{ ...r, q: `${who} walks ${a} m east, ${b} m north, and then ${c} m west. Calculate the size of ${who}'s displacement.`,
      sol: ["#add each direction|east is +x, north is +y", `\\Delta x = ${a} - ${c} = ${dx}\\text{ m}`, `\\Delta y = ${b}\\text{ m}`, "#combine|the components are perpendicular", "R = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}", `R = \\sqrt{(${dx})^2 + (${b})^2}`, `!R = ${sf(R)}\\text{ m}`],
      why: `East-west: ${a} − ${c} = ${dx} m east. North: ${b} m. $R = \\sqrt{${dx}^2 + ${b}^2} = ${sf(R)}$ m.` }] };
  });
  twin("u2-1d-add", () => {
    const a = rnd(8, 15), b = rnd(10, 20), c = rnd(2, 6), dir = pick([["north", "south"], ["east", "west"]]), net = a - b + c;
    if (net === 0) return null;
    const D = n => `${Math.abs(n)} m ${n > 0 ? dir[0] : dir[1]}`;
    return { qs: [{ q: `${pick(["Phoebe", "Ivy"])} walks ${a} m ${dir[0]}, ${b} m ${dir[1]}, and then ${c} m ${dir[0]}. What is the displacement?`, ch: [D(net), D(-net), `${a + b + c} m ${dir[0]}`, D(a + b - c)],
      why: `${cap1(dir[0])} is +: ${a} − ${b} + ${c} = ${net} m, so ${D(net)}.` }] };
  });
  twin("u2-same-height", () => ({ lead: "Ball A rolls off a 1.0 m high table and ball B rolls off a 2.0 m high table at the same time, both at the same horizontal speed. Ignore air resistance. Use this situation",
    qs: [{ q: "Which ball hits the floor first?", ch: ["Ball A", "Ball B", "They land at the same time.", "Unable to determine"], tail: 1,
      why: "Time in the air comes from the y-world only. Both start with $v_{iy} = 0$, so the ball with less height to fall (A) lands first." },
    { q: "Which ball lands farther from the base of its table?", ch: ["Ball B", "Ball A", "They land the same distance away.", "Unable to determine"], tail: 1,
      why: "Same horizontal speed, and $x_f = v_{ix}t$. Ball B is in the air longer, so it goes farther (but not twice as far: $t = \\sqrt{\\dfrac{2h}{g}}$)." }] }));
  twin("u2-plane-drop", () => ({ fig: DIAG() ? DIAG().plane({ island: false }) : "", qs: [{ q: "A plane flying horizontally drops a package. Right after the drop, the pilot speeds up. Ignore air resistance. When the package lands, where is it compared to the plane?",
    ch: ["Behind the plane", "Directly below the plane", "In front of the plane", "It depends on the package's mass"],
    why: "The package keeps the plane's speed at the moment of release ($a_x = 0$). The plane then goes faster than that, so it pulls ahead and the package ends up behind it." }] }));
  twin("u2-top-of-flight", () => {
    const w = pick(["change", "speed"]);
    if (w === "change") return { qs: [{ q: `${pick(["Mr. Vincenzo shoots a basketball", "Mr. Madigan hits a baseball", "Mr. Graham hits a golf ball"])} at an angle above the horizontal. Ignore air resistance. Which changes during the flight?`, ch: ["The vertical velocity", "The horizontal velocity", "The acceleration", "Nothing changes"],
      why: "In the y-world the velocity changes by 9.8 m/s every second. In the x-world there is no acceleration, so $v_x$ stays the same, and the acceleration is 9.8 m/s² down the whole time." }] };
    return { qs: [{ q: "A ball is launched at an angle above level ground. Ignore air resistance. At the highest point, its speed is", ch: ["The smallest of the whole flight, but not zero", "Zero", "The same as at launch", "The largest of the whole flight"],
      why: "At the top $v_y = 0$, so only $v_x$ is left. That is the smallest the speed gets, but $v_x$ never changes, so the speed is not zero." }] };
  });
  twin("u2-three-knowns", () => {
    const v = pick([10, 12, 15, 20]), th = pick([30, 40, 50, 60]);
    return { fig: DIAG() ? DIAG().launch({ v, th }) : "", qs: [{ q: `A ball is launched from level ground at ${v} m/s, ${th}° above the horizontal, and lands at the same height. To calculate the time in the air, which world has three knowns?`,
      ch: [`The y-world: $y_i = 0$, $y_f = 0$, $v_{iy} = ${v}\\sin ${th}°$`, `The x-world: $x_i = 0$, $v_x = ${v}\\cos ${th}°$, $a_x = 0$`, `The y-world: $y_i = 0$, $y_f = 0$, $v_{iy} = ${v}$ m/s`, "Neither world has three knowns"], tail: 1,
      why: "In the x-world $x_f$ and $t$ are both missing. In the y-world you know $y_i = y_f = 0$ and $v_{iy} = v\\sin\\theta$ (plus $a_y = -9.8$ m/s²): enough for $t$. Use the y-part of the launch velocity, not the whole thing." }] };
  });
  twin("u2-horiz-time", () => {
    const h = pick([0.8, 1.0, 1.2, 1.5, 2.0]), v = pick([2, 2.5, 3, 4, 5]), t = Math.sqrt(2 * h / g), x = +(v * t).toFixed(2);
    const r = nums(v, [x * t, x / (2 * h / g), x / h, Math.sqrt(2 * g * h)], "m/s");
    return { fig: DIAG() ? DIAG().launch({ h, vLabel: "v = ?", x: `${x} m` }) : "", qs: [{ ...r, q: `A marble rolls off a ${h} m high table and lands ${x} m from the base of the table. Calculate how fast it was rolling when it left the table.`,
      sol: ["#solve for $t$|we don't care about $v_{fy}$; the y-world has three knowns, so use the position equation", "t = \\sqrt{\\dfrac{2h}{g}}", `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `t = ${sf(t)}\\text{ s}`, "#solve for $v_x$|use $t$ from the y-world", "x_f = v_x t + x_i", "v_x = \\dfrac{x_f}{t}", `v_x = \\dfrac{${x}}{${sf(t)}}`, `!v_x = ${sf(v)}\\text{ m/s}`],
      why: `y-world: $t = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s. x-world: $v_x = \\dfrac{${x}}{${sf(t)}} = ${sf(v)}$ m/s.` }] };
  });
  twin("u2-river", () => {
    const [b, c] = pick([[3, 4], [4, 3], [2, 1.5], [5, 2], [4, 1]]), w = pick([30, 40, 60, 80]), d = c * w / b, who = pick(["Mrs. Luksic", "Mr. Lehman", "Dr. Shafer"]);
    const r = nums(d, [w, b * w / c, Math.hypot(b, c) * w / b, c * w], "m");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c, w }) : "", qs: [{ ...r, q: `${who} paddles a canoe at ${b} m/s straight across a ${w} m wide river (relative to the water). The current flows at ${c} m/s. Calculate how far downstream the canoe lands.`,
      sol: ["#solve for $t$|only the across velocity gets the canoe across", "t = \\dfrac{\\text{width}}{v_{across}}", `t = \\dfrac{${w}}{${b}} = ${sf(w / b)}\\text{ s}`, "#solve for the drift|the current carries it downstream the whole time", "d = v_{current}\\,t", `d = (${c})(${sf(w / b)})`, `!d = ${sf(d)}\\text{ m}`],
      why: `Time to cross: $\\dfrac{${w}}{${b}} = ${sf(w / b)}$ s. Drift: $(${c})(${sf(w / b)}) = ${sf(d)}$ m downstream.` }] };
  });
  twin("u2-plane-wind", () => {
    const [p, w] = pick([[120, 50], [150, 80], [240, 70], [160, 120], [200, 90]]), v = Math.hypot(p, w);
    return { qs: [{ q: `A plane points north and flies at ${p} km/h relative to the air. The wind blows east at ${w} km/h. What is the plane's speed relative to the ground?`, ch: [`${sf(v)} km/h`, `${p + w} km/h`, `${p - w} km/h`, `${p} km/h`],
      why: `The two velocities are perpendicular, so use the Pythagorean theorem: $\\sqrt{${p}^2 + ${w}^2} = ${sf(v)}$ km/h.` }] };
  });
  twin("u2-range-angle", () => {
    const a = pick([15, 20, 25, 30, 35]), b = 90 - a, w = pick(["time", "height"]);
    return { qs: [{ q: `Two balls are launched from level ground at the same speed, one at ${a}° and one at ${b}°. Ignore air resistance. They land the same distance away. Which one ${w === "time" ? "stays in the air longer" : "goes higher"}?`,
      ch: [`The ${b}° ball`, `The ${a}° ball`, "They are the same.", "Unable to determine"], tail: 1,
      why: `The ${b}° ball has the bigger vertical part of its launch velocity ($v\\sin\\theta$), so it goes higher and stays up longer. It makes up the same range with a smaller $v_x$.` }] };
  });
  twin("u2-signs", () => {
    const d = pick([["northwest", "negative", "positive"], ["southwest", "negative", "negative"], ["southeast", "positive", "negative"], ["northeast", "positive", "positive"]]);
    return { qs: [{ q: `With east and north as positive, a displacement vector has an x-component that is ${d[1]} and a y-component that is ${d[2]}. Which way does it point?`, ch: [cap1(d[0]), ...["Northwest", "Southwest", "Southeast", "Northeast"].filter(x => x !== cap1(d[0]))],
      why: `Positive x is east and negative x is west; positive y is north and negative y is south. So it points ${d[0]}.` }] };
  });
  twin("u2-double-launch", () => {
    const w = pick(["t", "x"]);
    return { qs: [{ q: `A ball is launched horizontally off a table. If it is launched again from the same table at half the speed, its ${w === "t" ? "time in the air" : "landing distance from the table"} is`, ch: w === "t" ? ["The same", "Halved", "Doubled", "One-fourth as long"] : ["Halved", "The same", "One-fourth as far", "Doubled"],
      why: w === "t" ? "Time in the air comes from the y-world only (same height, $v_{iy} = 0$), so it does not change." : "Same time in the air, and $x_f = v_{ix}t$, so half the speed gives half the distance." }] };
  });
  twin("u2-shared-t", () => ({ qs: [{ q: "For a ball launched horizontally off a table, which two quantities are zero?", ch: ["$v_{iy}$ and $a_x$", "$v_{ix}$ and $a_y$", "$v_{iy}$ and $a_y$", "$t$ and $a_x$"],
    why: "Launched horizontally means no starting vertical velocity ($v_{iy} = 0$). Nothing pushes it sideways in the air, so $a_x = 0$. Gravity gives $a_y = -9.8$ m/s²." }] }));
  twin("u2-angle-name", () => {
    const a = pick([3, 4, 5, 6, 8]), b = pick([3, 4, 5, 6, 8].filter(x => x !== a)), th = Math.round(deg(Math.atan(a / b)));
    return { fig: DIAG() ? DIAG().tipTail({ aLabel: `${a} m east`, bLabel: `${b} m north` }) : "", qs: [{ q: `${pick(["Phoebe", "Ivy"])} runs ${a} m east and then ${b} m north. Measured from north, what is the direction of the displacement?`, ch: [`${th}° east of north`, `${90 - th}° east of north`, `${th}° north of east`, `${th}° west of north`],
      why: `Measured from north, the side across from the angle is the east leg: $\\tan^{-1}\\left(\\dfrac{${a}}{${b}}\\right) = ${th}°$ east of north.` }] };
  });

  // ---------- Unit 3 ----------
  twin("u3-third-law", () => {
    const [s, big, small] = pick([["A large truck collides with a small car.", "the truck", "the car"], ["Mr. Jantz (big) and Margot (small) stand on ice skates and push off each other.", "Mr. Jantz", "Margot"], ["A bowling ball rolls into a single pin.", "the bowling ball", "the pin"]]);
    return { qs: [{ q: `${s} Which statement is true during the interaction?`,
      ch: [`The forces on them are equal in size, and ${small} has the bigger acceleration.`, `The forces on them are equal in size, and they have the same acceleration.`, `${cap1(big)} exerts the bigger force, and ${small} has the bigger acceleration.`, `${cap1(big)} exerts the bigger force, and they have the same acceleration.`],
      why: `Third law: the forces are equal in size and opposite in direction. Second law: $a = \\dfrac{\\Sigma F}{m}$, so the same force gives ${small} (less mass) the bigger acceleration.` }] };
  });
  twin("u3-mosquito", () => ({ qs: [{ q: "A mosquito hits the windshield of a moving car. How do the changes in velocity of the mosquito and the car compare during the collision?", ch: ["The mosquito's change in velocity is much bigger.", "They are the same size.", "The car's change in velocity is much bigger.", "Neither one's velocity changes."],
    why: "Third law: equal forces, for the same time. Second law: the mosquito's tiny mass gives it a huge acceleration, so its velocity changes a lot. The car's barely changes." }] }));
  twin("u3-hang-accel", () => {
    const m = pick([2, 3, 4, 5]), a = pick([1.5, 2, 2.5, 3]), up = Math.random() < 0.5, T = m * (g + (up ? a : -a));
    const r = nums(T, [m * g, m * (g + (up ? -a : a)), m * a, m * g + a], "N");
    return { fig: DIAG() ? DIAG().hang({ m, T: "?" }) : "", qs: [{ ...r, q: `A ${m} kg block hangs from a rope and accelerates ${up ? "upward" : "downward"} at ${a} m/s². Calculate the tension in the rope ($F_T$).`,
      sol: [`~Up is +, so $a = ${up ? "" : "-"}${a}$ m/s². Net force equation:`, "\\Sigma F_y = F_T - F_g = ma", "~Substitute $F_g = mg$ and solve for $F_T$:", "F_T = mg + ma", `F_T = (${m})(9.8) + (${m})${P(up ? a : -a)}`, `!F_T = ${sf(T)}\\text{ N}`],
      why: `Up is +: $F_T - mg = ma$ with $a = ${up ? "+" : "-"}${a}$, so $F_T = ${sf(T)}$ N, ${up ? "more" : "less"} than the weight (${sf(m * g)} N).` }] };
  });
  twin("u3-runner", () => {
    const s = pick([["A car brakes and slows down without skidding.", "the car", "the road on the tires", "the tires on the road"], ["A runner slows down by planting her feet without slipping.", "the runner", "the ground on the runner", "the runner on the ground"], ["Ivy skids to a stop on the grass, sliding her paws.", "Ivy", "the ground on Ivy", "Ivy on the ground"]]);
    const slide = /skid|sliding/.test(s[0]) && /paws/.test(s[0]);
    return { qs: [{ q: `${s[0]} Which force slows ${s[1]} down?`, ch: [`${slide ? "Kinetic" : "Static"} friction exerted by ${s[2]}, pointing backward`, `${slide ? "Kinetic" : "Static"} friction exerted by ${s[3]}, pointing forward`, `${slide ? "Static" : "Kinetic"} friction exerted by ${s[2]}, pointing backward`, `The normal force exerted by ${s[2]}`],
      why: `${slide ? "The paws slide, so it is kinetic friction." : "Nothing slides against the ground, so it is static friction."} The force on ${s[1]} comes from ${s[2].replace(/ on .*/, "")}, and it points backward, against the motion.` }] };
  });
  twin("u3-balanced", () => {
    const yes = ["A car driving at a constant speed on a straight, level road", "A skydiver falling at a constant speed", "A lamp hanging at rest from the ceiling", "An elevator rising at a constant speed"];
    const no = ["A car driving around a curve at a constant speed", "A ball at the top of its path after being thrown up", "A box sliding to a stop on the floor"];
    return Math.random() < 0.5 ? { qs: [{ q: "Which object has balanced forces (net force of zero)?", ch: [pick(yes), ...shuf(no).slice(0, 3)], why: "Balanced forces means zero acceleration: constant speed in a STRAIGHT line (or at rest). Turning, stopping for an instant at the top, and slowing down all mean the velocity is changing." }] }
      : { qs: [{ q: "Which object does NOT have balanced forces?", ch: [pick(no), ...shuf(yes).slice(0, 3)], why: "Unbalanced forces means the velocity is changing: speeding up, slowing down, or changing direction (like going around a curve). The others move at a constant speed in a straight line or stay at rest." }] };
  });
  twin("u3-top-ball", () => ({ qs: [{ q: "A ball is thrown straight up. Ignore air resistance. At the very top of its path, what are its net force and acceleration?", ch: ["Net force $mg$ down; acceleration 9.8 m/s² down", "Net force zero; acceleration zero", "Net force zero; acceleration 9.8 m/s² down", "Net force $mg$ down; acceleration zero"], fixed: true, a: 0,
    why: "At the top only gravity acts, so the net force is $mg$ down, and $a = \\dfrac{\\Sigma F}{m} = g$ down. Stopped for an instant is not the same as zero acceleration." }] }));
  twin("u3-inertia", () => ({ qs: [{ q: "An astronaut floating in deep space (where everything is weightless) shakes a 50 kg box and a 5 kg box back and forth. Which is harder to shake?", ch: ["The 50 kg box, because it has more inertia", "They are equally hard, because both are weightless", "The 5 kg box, because it moves faster", "Neither; weightless objects have no inertia"],
    why: "Inertia depends on mass, not weight. Even with no weight, the 50 kg box has 10 times the mass, so it takes much more force to change its motion." }] }));
  twin("u3-first-law", () => {
    const s = pick([
      ["When the bus suddenly starts forward, the standing passengers lurch backward.", "The passengers tend to stay at rest while the bus speeds up underneath them."],
      ["Mr. Graham taps a ketchup bottle down hard and stops it suddenly, and the ketchup comes out.", "The ketchup tends to keep moving down when the bottle stops."],
      ["Mrs. Luksic stops running quickly, and her softball cap flies off forward.", "The cap tends to keep moving forward when she stops."],
      ["A coin sits on a card on top of a cup. The card is flicked away quickly, and the coin drops into the cup.", "The coin tends to stay at rest because no large force acts on it for long."]]);
    return { qs: [{ q: `${s[0]} Which of Newton's laws explains this?`, ch: [`First law: ${s[1]}`, "Second law: the object accelerates because the net force on it is large.", "Third law: an equal and opposite reaction force pushes the object.", "None of Newton's laws explain this."],
      why: "First law (inertia): an object keeps its velocity unless a net force acts on it." }] };
  });
  twin("u3-no-force", () => ({ qs: [{ q: "A space probe far from any planet or star coasts at 500 m/s with its engines off. What happens to its motion?", ch: ["It keeps moving at 500 m/s in a straight line.", "It slowly slows down and stops.", "It stops right away.", "It speeds up."],
    why: "Newton's first law: with no net force, the probe keeps its velocity forever. Nothing is needed to keep it moving." }] }));
  twin("u3-spring-scale", () => {
    const W = pick([5, 10, 20]);
    return { qs: [{ q: `Two light spring scales are hooked together end to end and hang from the ceiling. A ${W} N weight hangs from the bottom scale. Everything is at rest. What do the scales read?`,
      ch: [`Both read ${W} N.`, `Each reads ${W / 2} N.`, `The top reads ${2 * W} N and the bottom reads ${W} N.`, `The top reads ${W} N and the bottom reads 0 N.`], fixed: true, a: 0,
      why: `The bottom scale holds up the ${W} N weight, so it reads ${W} N. The top scale holds up the bottom scale plus the weight; the light scale adds nothing, so it also reads ${W} N.` }] };
  });
  twin("u3-xnet-eq", () => ({   // Riley 12-15 "let's use a diagram here": setup only (rope pull + sliding velocity), no friction arrow
    fig: DIAG() ? DIAG().pull({ m: "m", sub: "A", note: "rough floor" }).replace("</g></svg>", `<line x1="150" y1="84" x2="82" y2="84" stroke="#1a4fb0" stroke-width="2" marker-end="url(#ahb)"/><text x="116" y="76" text-anchor="middle" fill="#1a4fb0" font-size="12">sliding <tspan font-style="italic">v</tspan></text></g></svg>`) : "",
    qs: [{ q: "A box of mass $m$ slides to the LEFT across a level floor (coefficient of kinetic friction $\\mu_k$) while a rope pulls it to the RIGHT with force $F_A$, so it slows down. With right as +, which is the net force equation for the x-direction?",
    ch: ["$F_A + \\mu_k mg = ma_x$", "$F_A - \\mu_k mg = ma_x$", "$-F_A - \\mu_k mg = ma_x$", "$F_N + \\mu_k mg = ma_x$"],
    sol: ["#set up the FBD|right is +; kinetic friction opposes the sliding", "~The box slides LEFT, so $F_{kf}$ points RIGHT, the same way as $F_A$. Both are +.", "#net force equation for x", "\\Sigma F_x = F_A + F_{kf} = ma_x", "~No vertical acceleration, so $F_N = mg$ and $F_{kf} = \\mu_k F_N = \\mu_k mg$:", "!F_A + \\mu_k mg = ma_x", "~Friction points opposite the SLIDING (velocity), not opposite the pull."],
    why: "Kinetic friction opposes the sliding. The box slides left, so friction points right, the same way as $F_A$: both are +. With no vertical acceleration $F_N = mg$, so $F_{kf} = \\mu_k mg$." }] }));
  twin("u3-mass-friction", () => ({ qs: [{ q: "A crate slides across a level floor. If the same crate slides across the same floor twice as fast, how does the kinetic friction force ($F_{kf}$) change?", ch: ["It does not change.", "It doubles.", "It is cut in half.", "It increases four times."],
    why: "$F_{kf} = \\mu_k F_N$. Speed is not in it: same crate and floor means the same $\\mu_k$ and the same $F_N$, so the same friction." }] }));
  twin("u3-elevator", () => {
    const more = Math.random() < 0.5;
    return { fig: DIAG() ? DIAG().elevator({ moving: "up" }).replace(/moving up/, "moving ?") : "", qs: [{ q: `${name()} stands on a bathroom scale in an elevator. The scale reads ${more ? "MORE" : "LESS"} than their weight. What could the elevator be doing?`,
      ch: more ? ["Moving down and slowing to a stop", "Moving down and speeding up", "Moving up at a constant speed", "Moving up and slowing to a stop"] : ["Moving up and slowing to a stop", "Moving up and speeding up", "Moving down at a constant speed", "Moving down and slowing to a stop"],
      why: `The scale reads $F_N$. ${more ? "$F_N > F_g$ means the net force and the acceleration point up. Moving down and slowing down has an upward acceleration." : "$F_N < F_g$ means the net force and the acceleration point down. Moving up and slowing down has a downward acceleration."}` }] };
  });
  twin("u3-elevator-force", () => ({ fig: DIAG() ? DIAG().elevator({ moving: "down" }) : "", qs: [{ q: "You ride an elevator that is moving down and slowing to a stop. How does the normal force from the floor ($F_N$) compare with the force of gravity on you ($F_g$)?", ch: ["$F_N$ is greater than $F_g$.", "$F_N$ is less than $F_g$.", "$F_N$ equals $F_g$.", "$F_N$ is zero."],
    why: "Moving down and slowing down means the acceleration points up. So the net force is up, and the floor must push up harder than gravity pulls down." }] }));
  twin("u3-newton2", () => {
    const F = pick([12, 18, 20, 24, 30, 40]), a = pick([1.5, 2, 2.5, 4, 5, 6]), m = F / a;
    const r = nums(m, [F * a, a / F, F - a, F / a / 2], "kg");
    return { qs: [{ ...r, q: `A net force of ${F} N gives a cart an acceleration of ${a} m/s². Calculate the cart's mass.`, sol: ["\\Sigma F = ma", "m = \\dfrac{\\Sigma F}{a}", `m = \\dfrac{${F}}{${a}}`, `!m = ${sf(m)}\\text{ kg}`], why: `$\\Sigma F = ma$, so $m = \\dfrac{\\Sigma F}{a} = \\dfrac{${F}}{${a}} = ${sf(m)}$ kg.` }] };
  });
  twin("u3-net-dir", () => {
    const R1 = pick([20, 30, 40]), R2 = pick([10, 15, 25]), Lf = pick([30, 45, 60, 80]), net = R1 + R2 - Lf;
    if (net === 0) return null;
    const D = n => `${Math.abs(n)} N to the ${n > 0 ? "right" : "left"}`;
    return { qs: [{ q: `Three forces act on a box on frictionless ice: ${R1} N to the right, ${Lf} N to the left, and ${R2} N to the right. What is the net force?`, ch: [...new Set([D(net), D(-net), `${R1 + R2 + Lf} N to the right`, D(R1 - Lf), `${R1 + R2} N to the right`, `${R1 + R2 + Lf} N to the left`])].slice(0, 4),
      why: `Right is +: $\\Sigma F = ${R1} + ${R2} - ${Lf} = ${net}$ N, so ${D(net)}.` }] };
  });
  twin("u3-weight-moon", () => {
    const m = pick([60, 70, 80, 90]), W = m * 1.6;
    return { qs: [{ q: `An astronaut has a mass of ${m} kg on Earth. On the Moon, where $g = 1.6$ m/s², what are her mass and weight?`, ch: [`${m} kg and ${sf(W)} N`, `${sf(m * 1.6 / 9.8)} kg and ${sf(W)} N`, `${m} kg and ${sf(m * g)} N`, `${sf(W)} kg and ${m} N`],
      why: `Mass doesn't change: ${m} kg. Weight is $F_g = mg = (${m})(1.6) = ${sf(W)}$ N on the Moon.` }] };
  });
  twin("u3-weight-calc", () => {
    const [obj, m] = pick([["backpack", pick([4, 6.5, 8])], ["dog", pick([12, 25, 30])], ["box of yarn", pick([2.5, 4, 6.5])], ["student", pick([55, 62, 70])]]);
    const F = +(m * g).toFixed(1), r = nums(m, [F, F * g, g / F * 10], "kg");
    return { qs: [{ ...r, q: `The force of gravity on a ${obj} is ${F} N. Calculate the ${obj}'s mass.`, sol: ["F_g = mg", "m = \\dfrac{F_g}{g}", `m = \\dfrac{${F}}{9.8}`, `!m = ${sf(m)}\\text{ kg}`], why: `$F_g = mg$, so $m = \\dfrac{F_g}{g} = \\dfrac{${F}}{9.8} = ${sf(m)}$ kg.` }] };
  });
  twin("u3-ramp-gx", () => {
    const m = pick([3, 4.5, 5, 6.7, 8, 10]), th = pick([20, 25, 30, 35, 40]), F = m * g * Math.cos(rad(th));
    const r = nums(F, [m * g * Math.sin(rad(th)), m * g, m * Math.cos(rad(th)), m * g / Math.cos(rad(th))], "N");
    return { fig: DIAG() ? DIAG().ramp({ m, th }) : "", lead: `A ${m} kg box is released from rest on a frictionless ramp tilted at ${th}°. Use this situation`,
      qs: [{ q: "Which force balances $F_{gy}$, the part of gravity pushing into the ramp?", ch: ["The normal force ($F_N$)", "$F_{gx}$, the part of gravity along the ramp", "Friction", "Nothing; it is unbalanced"],
        why: "The box doesn't sink into the ramp or lift off it, so there is no acceleration perpendicular to the ramp: $F_N = F_{gy}$." },
      { ...r, q: "Calculate the normal force on the box.", sol: ["\\Sigma F_y = F_N - F_{gy} = 0\\quad{\\small\\text{(balanced forces, no acceleration into the ramp)}}", `~$F_{gy}$ is next to the ${th}° angle, so use cosine:`, "F_N = mg\\cos\\theta", `F_N = (${m})(9.8)\\cos ${th}°`, `!F_N = ${sf(F)}\\text{ N}`], why: `$F_N = F_{gy} = mg\\cos\\theta = (${m})(9.8)\\cos ${th}° = ${sf(F)}$ N.` },
      { q: "If the ramp were made less steep, what would happen to the force acting down the ramp ($F_{gx}$)?", ch: ["It would decrease.", "It would increase.", "It would stay the same.", "Unable to determine"], tail: 1,
        why: "$F_{gx} = mg\\sin\\theta$, and $\\sin\\theta$ gets smaller as the angle gets smaller." }] };
  });
  twin("u3-system-a", () => {
    const m1 = pick([2, 3, 4]), m2 = pick([1, 2, 3]), m3 = pick([1, 2]), F = pick([18, 24, 30, 36]), M = m1 + m2 + m3, a = F / M, who = pick(["Mrs. Codding", "Mr. Peck", "Mrs. Kraus"]);
    const r = nums(a, [F / m1, F / (m1 + m2), F * M, F / M / 3], "m/s²");
    return { qs: [{ ...r, q: `${who} pulls three sleds tied in a line across frictionless ice with a horizontal force of ${F} N. The sleds have masses of ${m1} kg, ${m2} kg, and ${m3} kg. Calculate their acceleration.`,
      sol: ["~Use the system. Both ropes between the sleds are internal, so their tensions cancel:", "\\Sigma F_{sys} = F = (m_1 + m_2 + m_3)a", "a = \\dfrac{F}{m_1 + m_2 + m_3}", `a = \\dfrac{${F}}{${m1} + ${m2} + ${m3}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `System: the tensions are internal pairs and cancel. $a = \\dfrac{${F}}{${M}} = ${sf(a)}$ m/s².` }] };
  });
  twin("u3-internal", () => ({ fig: DIAG() ? DIAG().train({ back: "block 1", front: "block 2", F: null, note: "" }) : "", qs: [{ q: "Two blocks tied together are pulled across the floor. If you write a net force equation for ONLY the back block, does the tension in the string between them show up?", ch: ["Yes: for the back block alone, the tension is an outside force pulling it forward.", "No: the tension is internal, so it always cancels.", "No: tension only acts on the front block.", "Yes, but it points backward on the back block."],
    why: "Tension cancels only when both blocks are in the system. For one block by itself, the string is something outside pulling on it, so $F_T$ goes in its equation. That's how you solve for the tension." }] }));
  twin("u3-static-friction", () => {
    const m = pick([10, 15, 20, 25]), mu = pick([0.4, 0.5, 0.6]), max = mu * m * g;
    return { fig: DIAG() ? DIAG().pull({ m, F: "?", push: true, note: "at rest" }) : "", qs: [{ q: `${name()} pushes horizontally on a ${m} kg crate that is at rest on a level floor ($\\mu_s = ${mu}$). Calculate the biggest push that will NOT move the crate.`, ...nums(max, [m * g, mu * m, max / 2, m * g / mu], "N"),
      sol: ["~The crate stays at rest until the push beats the maximum static friction:", "F_{sf,max} = \\mu_s F_N", "~No vertical acceleration, so $F_N = mg$:", "F_{sf,max} = \\mu_s mg", `F_{sf,max} = (${mu})(${m})(9.8)`, `!F_{sf,max} = ${sf(max)}\\text{ N}`],
      why: `Static friction can grow up to $\\mu_s F_N = (${mu})(${m})(9.8) = ${sf(max)}$ N. Any push up to that is matched, so the crate stays put.` }] };
  });
  twin("u3-kinetic-calc", () => {
    const m = pick([5, 8, 10, 12, 20]), mu = pick([0.15, 0.2, 0.25, 0.3, 0.4]), F = +(mu * m * g).toFixed(1);
    const r = nums(mu, [F / m, m * g / F, F / (m * g) * 2], "", { fmt: x => sf(x, 2) });
    return { qs: [{ ...r, q: `A ${m} kg box slides across a level floor, and the kinetic friction force on it is ${F} N. Calculate the coefficient of kinetic friction.`,
      sol: ["~Friction depends on $F_N$; with no vertical acceleration $F_N = mg$:", "F_{kf} = \\mu_k mg", "\\mu_k = \\dfrac{F_{kf}}{mg}", `\\mu_k = \\dfrac{${F}}{(${m})(9.8)}`, `!\\mu_k = ${sf(mu, 2)}`], why: `$\\mu_k = \\dfrac{F_{kf}}{F_N} = \\dfrac{${F}}{(${m})(9.8)} = ${sf(mu, 2)}$ (no units).` }] };
  });
  twin("u3-const-speed", () => {
    const F = pick([25, 40, 60, 75, 90]), who = pick(["Mr. Lehman", "Mrs. Luksic", "Dr. Shafer"]);
    return { fig: DIAG() ? DIAG().pull({ m: "sled", F, sub: "A", note: "constant speed" }) : "", qs: [{ q: `${who} pulls a sled horizontally across the snow at a constant speed with a force of ${F} N. Then ${who} pulls with ${2 * F} N. What is the net force on the sled now?`, ch: [`${F} N forward`, `${2 * F} N forward`, "Zero", `${3 * F} N forward`],
      why: `At constant speed, friction balanced the pull: $F_{kf} = ${F}$ N. Friction doesn't change with the pull, so now $\\Sigma F = ${2 * F} - ${F} = ${F}$ N forward, and the sled speeds up.` }] };
  });
  twin("u3-fbd-flight", () => ({ qs: [{ q: `${pick(["Phoebe", "Ivy"])} nudges a ball, and it rolls across a level, frictionless floor at a constant speed. Ignore air resistance. Which forces act on the ball while it rolls?`, ch: ["Gravity and the normal force", "Gravity, the normal force, and a forward force from the nudge", "Only a forward force from the nudge", "No forces"],
    why: "Only the floor (normal force) and Earth (gravity) touch or pull on it. The nudge ended when contact ended; constant speed needs no forward force." }] }));
  twin("u3-fbd-count", () => {
    const s = pick([["A box sits at rest on a rough ramp.", "Gravity, the normal force, and static friction", "The ramp pushes out (normal force) and holds the box from sliding (static friction); Earth pulls down."], ["A sled is pulled across snow by a rope at a constant speed.", "Gravity, the normal force, tension, and kinetic friction", "The rope pulls (tension), the snow pushes up and rubs against the sliding (normal force, kinetic friction), and Earth pulls down."], ["A ball hangs at rest from a string, touching nothing else.", "Gravity and tension", "Only the string and Earth act on it."]]);
    const all = ["Gravity, the normal force, and static friction", "Gravity, the normal force, tension, and kinetic friction", "Gravity and tension", "Gravity and the normal force", "Gravity, the normal force, and kinetic friction"].filter(x => x !== s[1]);
    return { qs: [{ q: `${s[0]} Which list includes every force acting on it?`, ch: [s[1], ...shuf(all).slice(0, 3)], why: s[2] }] };
  });
  twin("u3-friction-dir", () => ({ qs: [{ q: "A box is pushed to the right, but it does not move. Which way does the static friction force on the box point?", ch: ["To the left", "To the right", "There is no friction because it isn't moving.", "Down"], fixed: true, a: 0,
    why: "Static friction opposes the way the box WOULD slide. The push tries to slide it right, so friction points left and balances the push." }] }));
  twin("u3-net-zero-moving", () => ({ qs: [{ q: "The net force on a moving car is zero. Which must be true?", ch: ["Its speed and direction are both constant.", "Its speed is constant, but it could be turning.", "It is slowing down.", "It must be at rest."],
    why: "Zero net force means zero acceleration, so the velocity (speed AND direction) can't change. Turning needs a net force." }] }));
  twin("u3-double-force", () => {
    const w = pick(["both", "half"]);
    return { qs: [{ q: w === "both" ? "The net force on a cart is doubled and the cart's mass is also doubled. Its acceleration is" : "The net force on a cart is doubled, and the cart's mass is cut in half. Its acceleration is", ch: w === "both" ? ["Unchanged", "Doubled", "Halved", "Four times as big"] : ["Four times as big", "Doubled", "Unchanged", "Halved"],
      why: `$a = \\dfrac{\\Sigma F}{m}$. ${w === "both" ? "Doubling the top and the bottom cancels out." : "Doubling the top doubles $a$, and halving the bottom doubles it again: 4 times."}` }] };
  });
  twin("u3-fn-scale", () => {
    const m1 = pick([2, 3, 4, 5]), m2 = pick([1, 1.5, 2]), FN = (m1 + m2) * g;
    const r = nums(FN, [m1 * g, m2 * g, (m1 - m2) * g, m1 + m2], "N");
    return { qs: [{ ...r, q: `A ${m2} kg box sits on top of a ${m1} kg box, which sits on a table. Everything is at rest. Calculate the normal force the table exerts on the bottom box.`,
      sol: ["#use the system of both boxes|the push between the boxes is internal", "\\Sigma F_y = F_N - (m_1 + m_2)g = 0\\quad{\\small\\text{(balanced forces, at rest)}}", "F_N = (m_1 + m_2)g", `F_N = (${m1} + ${m2})(9.8)`, `!F_N = ${sf(FN)}\\text{ N}`],
      why: `The table holds up both boxes: $F_N = (m_1 + m_2)g = (${m1 + m2})(9.8) = ${sf(FN)}$ N.` }] };
  });
  twin("q-net-const", () => ({ qs: [{ q: `${pick(["A raindrop falls at a constant velocity.", "An elevator rises at a steady 2 m/s.", "A curling stone glides across frictionless ice at 1.5 m/s."])} Which is true about its acceleration and the net force on it?`,
    ch: ["Both are zero.", "Its acceleration is zero, but there is a net force in the direction it moves.", "There is no net force, but it still accelerates.", "Both point in the direction it moves."],
    why: "Constant velocity means zero acceleration, and $\\Sigma F = ma$ means zero net force. Moving doesn't need a net force." }] }));
  twin("q-mass-ratio", () => {
    const k = pick([2, 3, 4]), who = pick(["Mr. Peck", "Mrs. Codding", "Dr. Shafer"]);
    return { qs: [{ q: `${who} gives two carts the same acceleration. One cart has ${k} times the mass of the other. How does the net force on the heavier cart compare?`,
      ch: [`It is ${k} times as large.`, `It is ${{ 2: "half", 3: "one-third", 4: "one-fourth" }[k]} as large.`, "It is the same.", `It is ${k * k} times as large.`],
      why: `$\\Sigma F = ma$. Same acceleration and ${k} times the mass takes ${k} times the net force.` }] };
  });
  twin("q-earth-pair", () => {
    const obj = pick(["an apple", "a baseball", "a textbook"]);
    return { qs: [{ q: `${cap1(obj)} falls toward Earth. Compare the force Earth exerts on it with the force it exerts on Earth, and their accelerations.`,
      ch: [`Equal forces; ${obj.replace(/^an? /, "the ")} has the much bigger acceleration.`, "Equal forces; equal accelerations.", `Earth exerts the bigger force; ${obj.replace(/^an? /, "the ")} has the bigger acceleration.`, "Earth exerts the bigger force; equal accelerations."],
      why: "Third law: the forces are equal and opposite. Earth's mass is enormous, so the same force gives it a tiny acceleration ($a = \\dfrac{F}{m}$)." }] };
  });
  twin("q-propel", () => {
    const s = pick([["A swimmer pushes off the wall of the pool with her feet. Which force speeds her up?", "The wall's push on her feet", "Her feet's push on the wall", "The water's push on her"],
      ["Mr. White pushes off the boards while on ice skates. Which force sends him across the ice?", "The boards' push on him", "His push on the boards", "The ice's friction on his skates"],
      ["A car's tires push backward on the road. Which force speeds the car up?", "The road's forward push on the tires", "The tires' backward push on the road", "The engine's push on the car"]]);
    return { qs: [{ q: s[0], ch: [s[1], s[2], s[3], "Nothing; it moves on its own"], why: "Only forces ON the object can change its motion. It pushes on something else, and by the third law that thing pushes back on it: that reaction force is the one that accelerates it." }] };
  });
  twin("q-push-apart", () => {
    const [a, b, k] = pick([["Mr. Jantz (90 kg)", "Margot (30 kg)", 3], ["Mr. Graham (100 kg)", "Mrs. Gordon (50 kg)", 2], ["Mr. White (120 kg)", "Mr. Peck (40 kg)", 3]]);
    const small = b.replace(/ \(.*\)/, ""), big = a.replace(/ \(.*\)/, ""), times = { 2: "twice", 3: "3 times" }[k];
    return { qs: [{ q: `${a} and ${b} stand at rest on ice skates and push off each other. Just after they separate, how does ${small}'s speed compare with ${big}'s?`,
      ch: [`It is ${times} as large.`, "It is the same.", `It is ${{ 2: "half", 3: "one-third" }[k]} as large.`, `It is ${k * k} times as large.`],
      why: `Third law: equal forces for the same time. ${small} has 1/${k} the mass, so ${k} times the acceleration the whole push, and ends up ${times} as fast.` }] };
  });
  twin("q-riding-friction", () => {
    const [what, under] = pick([["a bag of dog food", "the bed of Mr. Peck's pickup truck"], ["a bin of footballs", "Mr. White's flatbed cart"], ["a box of glassware", "Mrs. Codding's wagon"]]);
    return { qs: [{ q: `${cap1(what)} sits in ${under}, which moves forward at a constant speed. The ${what.replace(/^an? /, "").split(" ")[0]} does not slide. What is the static friction force on it?`,
      ch: ["Zero", "Forward, to keep it moving", "Backward, against the motion", "Equal to its weight"],
      why: "Constant velocity means no acceleration, so no net force is needed. Nothing else pushes it sideways, so static friction is zero." }] };
  });
  twin("q-rolling-slows", () => ({ qs: [{ q: `${pick(["Ivy", "Phoebe"])} nudges a ball across a perfectly frictionless floor. Ignore air resistance. What happens to the ball after the nudge?`, ch: ["It keeps rolling at a constant speed.", "It slowly stops, because the nudge runs out.", "It speeds up.", "It stops right away."],
    why: "First law: with no friction there is no net force once the nudge ends, so the ball keeps its velocity." }] }));
  twin("q-same-fall", () => ({ qs: [{ q: "An astronaut on the Moon (no air) drops a hammer and a feather at the same time from the same height. Which lands first?", ch: ["They land at the same time.", "The hammer", "The feather", "Neither falls, because the Moon has no air."], tail: 1,
    why: "With no air resistance, gravity is the only force. The hammer has more weight but also more mass, so $a = \\dfrac{mg}{m} = g$ for both." }] }));
  twin("q-static-kinetic", () => ({ qs: [{ q: "Once a heavy box starts sliding, how does the push needed to keep it sliding at a constant speed compare with the push it took to get it started?", ch: ["Smaller, because kinetic friction is less than the maximum static friction", "Bigger, because it is moving", "The same, because the box is the same", "Zero, because it is already moving"],
    why: "To start it, the push has to beat $\\mu_s F_N$. Sliding at a constant speed, it only has to match kinetic friction, $\\mu_k F_N$, which is usually smaller because $\\mu_k < \\mu_s$." }] }));
  twin("q-terminal", () => {
    const s = pick([["Mr. Lehman opens his parachute and is slowing down.", "greater than", "Slowing down while falling means the net force points up: air resistance is bigger than $F_g$."],
      ["Mr. Lehman jumps out of the plane and is still speeding up.", "less than", "Speeding up downward means the net force points down: air resistance is smaller than $F_g$."]]);
    return { qs: [{ q: `${s[0]} How does the air resistance force compare with his weight ($F_g$)?`, ch: [`It is ${s[1]} $F_g$.`, `It is ${s[1] === "less than" ? "greater than" : "less than"} $F_g$.`, "It is equal to $F_g$.", "It is zero."], why: s[2] }] };
  });
  twin("q-flight-row", () => {
    const obj = pick(["Mr. Graham hits a golf ball at an angle above the horizontal", "Mr. Vincenzo shoots a basketball at an angle toward the hoop", "Mrs. Luksic throws a softball at an angle to first base"]);
    const R = (a, b, c) => `Rising: ${a} · Top: ${b} · Falling: ${c}`;
    return { qs: [{ q: `${obj}. Ignore air resistance. Which describes the ball's acceleration while it rises, at its highest point, and while it falls?`,
      ch: [R("9.8 m/s² down", "9.8 m/s² down", "9.8 m/s² down"), R("9.8 m/s² down", "zero", "9.8 m/s² down"), R("9.8 m/s² up", "zero", "9.8 m/s² down"), R("forward", "zero", "down")], fixed: true, a: 0,
      why: "Only gravity acts the whole flight, so $a = g$ = 9.8 m/s² down at every point, even at the top." }] };
  });
  twin("q-const-v-hang", () => {
    const s = pick([["A crane lifts a steel beam and is speeding it up.", "greater than", "Speeding up while rising: acceleration up, so the tension beats the weight."],
      ["A crane lowers a steel beam and is slowing it to a stop.", "greater than", "Slowing down while moving down: acceleration up, so the tension beats the weight."],
      ["A crane lifts a steel beam and is slowing it to a stop.", "less than", "Slowing down while rising: acceleration down, so the tension is less than the weight."]]);
    return { qs: [{ q: `${s[0]} How does the tension in the cable compare with the beam's weight ($F_g$)?`, ch: [`It is ${s[1]} $F_g$.`, `It is ${s[1] === "less than" ? "greater than" : "less than"} $F_g$.`, "It equals $F_g$.", "It is zero."], why: s[2] }] };
  });
  twin("q-mass-weight-units", () => {
    const m = pick([2, 5, 10, 15]);
    return { qs: [{ q: `What is the weight of a ${m} kg object on Earth?`, ch: [`${sf(m * g)} N`, `${m} kg`, `${sf(m * g)} kg`, `${m} N`], why: `Weight is a force: $F_g = mg = (${m})(9.8) = ${sf(m * g)}$ N. Kilograms measure mass, not weight.` }] };
  });
  twin("q-normal-rest", () => {
    const W = pick([30, 50, 80]), F = pick([10, 15, 20].filter(x => x < W));
    return { qs: [{ q: `A box that weighs ${W} N sits on a level table. ${name()} pulls straight up on it with a ${F} N force, but it stays on the table. What is the normal force on the box?`, ch: [`${W - F} N`, `${W} N`, `${W + F} N`, "0 N"],
      why: `At rest: $F_N + F_A - F_g = 0$, so $F_N = ${W} - ${F} = ${W - F}$ N. The pull holds up part of the weight, so the table pushes less.` }] };
  });
  twin("q-pull-angle", () => ({ qs: [{ q: `${pick(["Mr. White", "Mrs. Codding"])} pulls a wagon with a rope. For the same tension, which rope direction makes the normal force on the wagon the smallest?`, ch: ["60° above the horizontal", "30° above the horizontal", "Horizontal", "It is the same for every angle."], fixed: true, a: 0,
    why: "The rope's upward part, $F_T\\sin\\theta$, holds up some of the wagon, so $F_N = mg - F_T\\sin\\theta$. The steepest angle has the biggest upward part, so the smallest normal force." }] }));
  twin("q-net-dir", () => {
    const s = pick([["moving up", "down", "slowing down"], ["moving east", "east", "speeding up"], ["moving west", "east", "slowing down"], ["moving down", "down", "speeding up"]]);
    return { qs: [{ q: `A ball is ${s[0]}, and the net force on it points ${s[1]}. What is happening to its speed?`, ch: [cap1(s[2]), cap1(s[2] === "slowing down" ? "speeding up" : "slowing down"), "Staying the same", "It must be at rest."],
      why: "The acceleration points the same way as the net force. Acceleration along the motion speeds it up; against the motion slows it down." }] };
  });

  // Riley 12-15: "anything not in the packet goes to advanced" (the printed Midterm Practice + review guide).
  // These honors versions go beyond the packet, so they become Advanced, and honors gets the shared question back in their place.
  ["u3-spring-scale-h", "q-push-apart-h"].forEach(id => { const b = BANK.find(x => x.id === id); b.id = "hs-" + id.replace(/-h$/, ""); b.lv = "hs"; b.adv = b.twin; delete b.twin; });
  const BY_ID = Object.fromEntries(BANK.map(b => [b.id, b]));
  // Riley 12-10: results by SECTION ("3.2 Newton's Second Law"), each with a link to that section's online practice.
  // [honors section, general section, template ids (without the u1-/u2-/u3-/q- prefix)]
  const SECS = [
    ["1.1", "1.1", "acc-meaning avg-vel disp-vs-dist signs vector"], ["1.2", "1.2", "accel-calc double-speed from-rest skid derive-kin"],
    ["1.3", "1.3", "a-graph pick-vt pick-xt rest-on-graph slope-area two-cars-vt two-lines-xt two-xt vt-read vt-turn xt-read xt-segs xt-tangent"],
    ["1.4", "1.4", "drop-speed drop-time freefall-def max-height top up-down drop-gap"],
    ["2.1", "2.1", "1d-add angle-name signs"], ["2.3", "2.3", "comp"], ["2.4", "2.4", "resultant walk"],
    ["2.5", "2.5", "river river-time current-faster"], ["2.6", "2.5", "plane-wind aim-upstream"],
    ["2.7", "2.6", "horiz-time plane-drop same-height shared-t roll-off-ratio"], ["2.9", "2.8", "land-speed"],
    ["2.10", "2.10", "double-launch range-angle time-to-top top-of-flight vertical-shot three-knowns derive-launch monkey"],
    ["3.1", "3.1", "first-law inertia no-force net-zero-moving const-speed balanced net-const rolling-slows weight-calc weight-moon mass-weight-units fbd-count fbd-flight const-v-hang"],
    ["3.2", "3.2", "newton2 double-force net-dir mass-ratio both-change fa-graph xnet-eq xnet-angled pull-angle top-ball top-net same-fall terminal fn-angle fn-scale elevator elevator-calc elevator-force normal-rest spring-scale friction-dir kinetic-calc mass-friction static-friction static-kinetic drag-trip flight-row"],
    ["3.3", "3.3", "ramp-a ramp-fn ramp-gx ramp-mass rough-ramp-mass ramp-static ramp-const-v ramp-up-down"],
    ["3.4", "3.4", "third-law mosquito runner earth-pair propel atwood-max hang-accel hang-system internal system-a tension-ratio push-apart riding-friction tension-compare stacked atwood-derive table-hanger"],
  ];
  const secOf = (cls, id, u) => {
    const k = id.replace(/-h$/, "").replace(/^([hg]s-)?(u\d|q)-/, ""), row = SECS.find(r => r[0][0] === String(u) && r[2].split(" ").includes(k));
    const want = row ? row[cls === "general" ? 1 : 0] : null;
    const C = (window.CLASSES || []).find(x => x.id === cls), unit = C && (C.units || []).find(x => x.num === u);
    const it = want && unit && unit.items.find(i => i.sec && (i.olds || [i.sec]).some(s => s === want || s.split("–")[0] === want));   // Unit 2 sections merged 12-14 (i.olds)
    if (!it) return [`Unit ${u}`, `${cls}-midterm-u${u}`, u * 100, "", `${cls}-unit-${u}`];
    const [a, b] = it.sec.split("–")[0].split(".").map(Number), sl = `${cls}-${it.sec.replace(/[.–]/g, "-").replace(/-+/g, "-")}`;
    return [it.title, `${sl}-practice`, a * 100 + b, it.sec, sl];
  };
  // ===================== CHALLENGE QUESTIONS (Riley 12-12) =====================
  // Riley: "mix in some harder ones ... that won't appear on the exam, just so they are practicing harder questions and then the exam
  // seems a bit easier." Rule for EVERY practice exam. lv "hs" = honors challenge, "gs" = general challenge (honors harder than general).
  // Each test swaps STRETCH[cls][unit] regular questions for challenge ones; they are not tagged (Riley 12-12); one line at the top says a few are harder.
  // None of these repeat a Unit 3 test MC (hot-air balloon, cart + box, 2m/m ramp, slowing elevator, x3/x2, punt, softball drag, chair, skaters, cart train).

  // ---------- honors, Unit 1 ----------
  add("hs-u1-catchup", 1, "hs", () => {
    const v = pick([12, 14, 15, 16, 18, 20]), a = pick([2, 2.5, 3, 4]), t = 2 * v / a, who = pick(["Mr. Lehman", "Mrs. Gordon", "Mr. Graham"]);
    const r = nums(t, [v / a, v / (2 * a), Math.sqrt(2 * v / a), 4 * v / a], "s");
    return { qs: [{ ...r, q: `${who}'s car is stopped at a light. Just as the light turns green, a truck passes at a constant ${v} m/s. At that same instant, ${who} accelerates from rest at ${a} m/s². Calculate how long it takes ${who} to catch up to the truck.`,
      sol: [`#write each position|same start, same time`, `~Car (from rest):`, `x_{car} = \\tfrac{1}{2}at^2`, `~Truck (constant speed):`, `x_{truck} = vt`, `#set them equal and solve for $t$`, `\\tfrac{1}{2}at^2 = vt`, `t = \\dfrac{2v}{a}`, `t = \\dfrac{2(${v})}{${a}}`, `!t = ${sf(t)}\\text{ s}`, `~Not $\\dfrac{v}{a}$: that is when the car matches the truck's speed, while it is still behind.`], why: `Same start point and same time. Car: $x_f = \\tfrac{1}{2}at^2$. Truck: $x_f = vt$. Set them equal: $\\tfrac{1}{2}at^2 = vt$, so $t = \\dfrac{2v}{a} = \\dfrac{2(${v})}{${a}} = ${sf(t)}$ s. (The answer is not $\\dfrac{v}{a}$: that is when the car matches the truck's speed, while it is still behind.)` }] };
  });
  add("hs-u1-vt-return", 1, "hs", () => {   // graph: v crosses zero; when is the object back at the start?
    const v0 = pick([4, 6, 8]), a = pick([2, 4].filter(x => v0 % x === 0 && 2 * v0 / x <= 8)), tz = v0 / a, tb = 2 * tz, T1 = Math.max(tb + 2, 8);
    const fig = graph({ series: [{ pts: [[0, v0], [T1, v0 - a * T1]] }], yl: "v (m/s)", xt: Array.from({ length: T1 / 2 + 1 }, (_, k) => 2 * k).concat(tz % 2 ? [tz] : []).sort((p, q) => p - q), yt: [v0, -v0] });
    const r = nums(tb, [tz, tb + 2, tz / 2], "s", { n: 4 }); r.ch.push("It never returns to its starting position."); 
    return { fig, qs: [{ ...r, q: "The graph shows the velocity of an object that starts at $x = 0$. At what time is the object back at its starting position?",
      sol: [`~Displacement is the area between the graph and the time axis.`, `~From 0 to ${tz} s the area is positive (moving forward). After ${tz} s it is negative (moving back).`, `~The two triangles cancel when they are the same size:`, `!t = ${tb}\\text{ s}`, `~At ${tz} s the object only stops and turns around, at its farthest point.`], why: `Displacement is the area under the velocity graph. From 0 to ${tz} s the area is positive (moving forward); after ${tz} s it is negative (moving back). The two triangles cancel when they are the same size, at $t = ${tb}$ s. At ${tz} s the object has only stopped and turned around, at its farthest point.` }] };
  });
  add("hs-u1-xt-race", 1, "hs", () => {   // graph: parabola vs line, compare velocities where they cross
    const vB = pick([2, 3, 4]), tm = 4, a = 2 * vB / tm;
    const fig = graph({ series: [{ pts: curve(t => 0.5 * a * t * t, 5), label: "A", dy: -6 }, { pts: [[0, 0], [5, vB * 5]], label: "B", dy: 14 }], yl: "x (m)", xt: [2, 4], yt: [vB * tm] });
    return { fig, qs: [{ q: `The graph shows the positions of runners A and B. Runner A starts from rest and speeds up at a constant rate; runner B runs at a constant velocity. How do their velocities compare at $t = ${tm}$ s, where the lines cross?`,
      ch: ["A's velocity is twice B's.", "Their velocities are equal.", "A's velocity is half of B's.", "B's velocity is twice A's."], fixed: true, a: 0,
      why: `Same position at the same time means equal <i>average</i> velocities from 0 to ${tm} s. B's velocity is always ${vB} m/s, so A's average is ${vB} m/s. A speeds up steadily from 0, so its average is half its final velocity: $v_A = 2(${vB}) = ${2 * vB}$ m/s. On the graph, A's curve is steeper than B's line where they cross.` }] };
  });
  add("hs-u1-meet", 1, "hs", () => {
    const h = pick([20, 24, 30, 36, 40]), v = pick([15, 16, 20, 24]), t = h / v;
    if (0.5 * g * t * t >= h) return null;
    const r = nums(t, [Math.sqrt(2 * h / g), v / g, h / (2 * v), 2 * h / v], "s");
    return { qs: [{ ...r, q: `Mr. Jantz drops a water balloon from rest from a ${h} m high roof. At the same instant, Mr. Vincenzo, directly below, throws a ball straight up at ${v} m/s. Calculate when the balloon and the ball meet.`,
      sol: [`#write each height|up is +, ground is $y = 0$, $a = -g$ for both`, `~Balloon (from rest at ${h} m):`, `y_{balloon} = -\\tfrac{1}{2}gt^2 + h`, `~Ball (thrown up from the ground):`, `y_{ball} = -\\tfrac{1}{2}gt^2 + vt`, `#set them equal and solve for $t$`, `-\\tfrac{1}{2}gt^2 + h = -\\tfrac{1}{2}gt^2 + vt`, `~The $\\tfrac{1}{2}gt^2$ terms cancel:`, `h = vt`, `t = \\dfrac{h}{v}`, `t = \\dfrac{${h}}{${v}}`, `!t = ${sf(t)}\\text{ s}`], why: `Up is positive, ground is $y = 0$, $a = -g$ for both. Balloon: $y = h - \\tfrac{1}{2}gt^2$. Ball: $y = vt - \\tfrac{1}{2}gt^2$. Set them equal: the $\\tfrac{1}{2}gt^2$ terms cancel, so $h = vt$ and $t = \\dfrac{h}{v} = \\dfrac{${h}}{${v}} = ${sf(t)}$ s.` }] };
  });
  add("hs-u1-drop-ratio", 1, "hs", () => {
    const [k, s] = pick([[4, "2"], [9, "3"], [16, "4"]]);
    return { qs: [{ q: `A rock dropped from rest from a bridge takes a time $t$ to hit the water. From what height would it take $${s}t$ to fall?`, ch: [`${k} times the height of the bridge`, `${s} times the height of the bridge`, `${2 * k} times the height of the bridge`, `${+s + k} times the height of the bridge`],
      sol: [`~From rest:`, `h = \\tfrac{1}{2}gt^2`, `~Height grows with the time squared. With ${s} times the time:`, `h_{new} = \\tfrac{1}{2}g(${s}t)^2`, `h_{new} = ${k}\\left(\\tfrac{1}{2}gt^2\\right)`, `!h_{new} = ${k}h`], why: `From rest, $h = \\tfrac{1}{2}gt^2$, so the height grows with the time <i>squared</i>. ${s} times the time takes $${s}^2 = ${k}$ times the height.` }] };
  });
  add("hs-u1-avg-speed", 1, "hs", () => {
    const [v1, v2] = pick([[20, 30], [10, 30], [15, 30], [12, 24], [20, 60]]), avg = 2 * v1 * v2 / (v1 + v2), who = pick(["Mrs. Codding", "Mr. Madigan", "Mrs. McCarthy"]);
    const r = nums(avg, [(v1 + v2) / 2, Math.sqrt(v1 * v2) * 1.04, v2 - v1, (v1 + v2) / 2 + v1 / 2, v1 + v2], "m/s");
    return { qs: [{ ...r, q: `${who} drives the first half of the distance to school at ${v1} m/s and the second half at ${v2} m/s. Calculate the average speed for the whole trip.`,
      sol: [`#find each time|call each half $d$`, `t_1 = \\dfrac{d}{${v1}}`, `t_2 = \\dfrac{d}{${v2}}`, `#average speed is total distance over total time`, `\\text{avg speed} = \\dfrac{2d}{t_1 + t_2}`, `\\text{avg speed} = \\dfrac{2d}{\\dfrac{d}{${v1}} + \\dfrac{d}{${v2}}}`, `~The $d$ cancels:`, `!\\text{avg speed} = ${sf(avg)}\\text{ m/s}`, `~More time is spent at the slower speed, so it is less than the average of the two speeds.`], why: `It is NOT the average of the two speeds: more time is spent at the slower speed. Call each half $d$. Times: $\\dfrac{d}{${v1}}$ and $\\dfrac{d}{${v2}}$. Average speed $= \\dfrac{2d}{\\dfrac{d}{${v1}} + \\dfrac{d}{${v2}}} = ${sf(avg)}$ m/s (the $d$ cancels).` }] };
  });

  // ---------- honors, Unit 2 ----------
  add("hs-u2-same-height", 2, "hs", () => ({ qs: [{ q: "Ball A and ball B are launched from level ground and reach the same maximum height, but ball B lands twice as far away. Ignore air resistance. Which statement is true?",
    ch: ["They are in the air for the same time, and B was launched faster.", "B is in the air longer, and B was launched faster.", "They are in the air for the same time, and they were launched at the same speed.", "A is in the air longer, and A was launched faster."],
    why: "Time in the air depends only on the y-world: same maximum height means the same $v_{iy}$, so the same time. Same time but twice the range means B has twice the $v_{ix}$. Same $v_{iy}$ and bigger $v_{ix}$ means B's launch speed $\\sqrt{v_{ix}^2 + v_{iy}^2}$ is bigger." }] }));
  add("hs-u2-impact-angle", 2, "hs", () => {
    const h = pick([5, 10, 15, 20, 30]), v = pick([5, 8, 10, 12, 15]), vy = Math.sqrt(2 * g * h), th = deg(Math.atan(vy / v)), who = name();
    const r = nums(th, [deg(Math.atan(v / vy)), deg(Math.atan(h / v)), deg(Math.atan(Math.sqrt(2 * h / g) / v)) + 3], "", { fmt: x => sf(x, 3) + "°" });
    return { fig: DIAG() ? DIAG().launch({ h, v }) : "", qs: [{ ...r, q: `${who} throws a ball horizontally at ${v} m/s off a ${h} m high cliff. Calculate the angle of the ball's velocity below the horizontal just before it lands.`,
      sol: [`#x-world|no acceleration in x`, `v_x = ${v}\\text{ m/s}`, `#y-world|from rest vertically, $a = -g$`, `v_y^2 = v_{iy}^2 + 2a(y_f - y_i)`, `v_y = \\sqrt{2gh}`, `v_y = \\sqrt{2(9.8)(${h})}`, `v_y = ${sf(vy)}\\text{ m/s}`, `#combine the components|$v_y$ is across from the angle`, `\\theta = \\tan^{-1}\\left(\\dfrac{v_y}{v_x}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${v}}\\right)`, `!\\theta = ${sf(th)}°\\text{ below the horizontal}`], why: `x-world: $v_x = ${v}$ m/s the whole time. y-world from rest: $v_y = \\sqrt{2gh} = \\sqrt{2(9.8)(${h})} = ${sf(vy)}$ m/s. Angle: $\\theta = \\tan^{-1}\\left(\\dfrac{v_y}{v_x}\\right) = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${v}}\\right) = ${sf(th)}°$.` }] };
  });
  add("hs-u2-wall", 2, "hs", () => {
    let v, th, d, t, y, tries = 0;
    do { v = pick([15, 18, 20, 22, 25]); th = pick([30, 35, 40, 45, 50]); d = pick([10, 12, 15, 18, 20]); t = d / (v * Math.cos(rad(th))); y = v * Math.sin(rad(th)) * t - 0.5 * g * t * t; } while ((y < 1.5 || y > 12) && ++tries < 50);
    if (y < 1.5) return null;
    const r = nums(y, [v * Math.sin(rad(th)) * t, d * Math.tan(rad(th)), y + 0.5 * g * t * t / 2, Math.abs(v * Math.cos(rad(th)) * t - 0.5 * g * t * t)], "m");
    return { qs: [{ ...r, q: `Mr. Madigan hits a baseball from ground level at ${v} m/s, ${th}° above the horizontal, toward a wall ${d} m away. Calculate how high up the wall the ball hits.`,
      sol: [`#x-world gives the time|no acceleration in x`, `x_f = v_{ix}t`, `~Substitute $v_{ix} = v_i\\cos\\theta$ and solve for $t$:`, `t = \\dfrac{x_f}{v_i\\cos\\theta}`, `t = \\dfrac{${d}}{${v}\\cos ${th}°}`, `t = ${sf(t)}\\text{ s}`, `#y-world gives the height|up is +, so $a = -g$`, `y_f = \\tfrac{1}{2}at^2 + v_{iy}t`, `~Substitute $a = -g$ and $v_{iy} = v_i\\sin\\theta$:`, `y_f = -\\tfrac{1}{2}gt^2 + v_i\\sin\\theta\\, t`, `y_f = -\\tfrac{1}{2}(9.8)(${sf(t)})^2 + (${v}\\sin ${th}°)(${sf(t)})`, `!y_f = ${sf(y)}\\text{ m}`], why: `x-world gives the time: $t = \\dfrac{x_f}{v_i\\cos\\theta} = \\dfrac{${d}}{${v}\\cos(${th}°)} = ${sf(t)}$ s. y-world: $y_f = -\\tfrac{1}{2}gt^2 + v_i\\sin\\theta\\, t = -\\tfrac{1}{2}(9.8)(${sf(t)})^2 + ${v}\\sin(${th}°)(${sf(t)}) = ${sf(y)}$ m.` }] };
  });
  add("hs-u2-river-across", 2, "hs", () => {
    const [b, c] = pick([[5, 3], [2.5, 1.5], [5, 4], [3, 1.8], [4, 2.4]]), w = pick([40, 60, 80, 100, 120]), va = Math.sqrt(b * b - c * c), t = w / va, th = deg(Math.asin(c / b));
    const r = nums(t, [w / b, w / Math.hypot(b, c), w / (b - c), w / c], "s");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c, w }) : "", qs: [{ ...r, q: `A boat moves at ${b} m/s relative to the water. It aims upstream at an angle so it lands directly across a ${w} m wide river with a ${c} m/s current. Calculate the time to cross.`,
      sol: [`#find the across-the-river velocity|the upstream part cancels the current`, `v_{across} = \\sqrt{v_{boat}^2 - v_{current}^2}`, `v_{across} = \\sqrt{(${b})^2 - (${c})^2}`, `v_{across} = ${sf(va)}\\text{ m/s}`, `#time to cross`, `t = \\dfrac{\\text{width}}{v_{across}}`, `t = \\dfrac{${w}}{${sf(va)}}`, `!t = ${sf(t)}\\text{ s}`, `~The boat aims $\\sin^{-1}\\left(\\dfrac{${c}}{${b}}\\right) = ${sf(th)}°$ upstream. Aiming straight across would take only $\\dfrac{${w}}{${b}} = ${sf(w / b)}$ s, but it would land downstream.`], why: `To land straight across, the upstream part of the boat's velocity cancels the current, ${c} m/s. The rest gets it across: $v_{\\text{across}} = \\sqrt{${b}^2 - ${c}^2} = ${sf(va)}$ m/s (aimed $\\sin^{-1}\\left(\\dfrac{${c}}{${b}}\\right) = ${sf(th)}°$ upstream). $t = \\dfrac{${w}}{${sf(va)}} = ${sf(t)}$ s. Slower than aiming straight across, which takes $\\dfrac{${w}}{${b}} = ${sf(w / b)}$ s.` }] };
  });
  add("hs-u2-release", 2, "hs", () => {
    const h = pick([80, 125, 180, 245, 320]), v = pick([40, 50, 60, 70]), t = Math.sqrt(2 * h / g), x = v * t;
    const r = nums(x, [h, v * t / 2, v * Math.sqrt(h / g), v * 2 * h / g], "m");
    return { fig: DIAG() ? DIAG().plane({ island: true }) : "", qs: [{ ...r, q: `A plane flying horizontally at ${v} m/s, ${h} m above the water, drops a box of supplies to an island. Ignore air resistance. Calculate how far before the island (horizontally) the pilot must release the box.`,
      sol: [`#y-world gives the time|$v_{iy} = 0$, $a = -g$`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `t = ${sf(t)}\\text{ s}`, `#x-world gives the distance|the box keeps the plane's ${v} m/s`, `x_f = v_x t`, `x_f = (${v})(${sf(t)})`, `!x_f = ${sf(x)}\\text{ m}`], why: `y-world (from rest vertically): $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s. x-world: the box keeps the plane's ${v} m/s, so $x_f = v_x t = (${v})(${sf(t)}) = ${sf(x)}$ m.` }] };
  });
  add("hs-u2-compare-angles", 2, "hs", () => {
    const a = pick([20, 25, 30, 35]), b = 90 - a;
    return { qs: [{ q: `Two balls are launched from level ground with the same speed, one at ${a}° and one at ${b}°. Ignore air resistance. Which statement is true?`,
      ch: [`They land at the same spot, and the ${b}° ball is in the air longer.`, "They land at the same spot and are in the air for the same time.", `The ${b}° ball lands farther away and is in the air longer.`, `The ${a}° ball lands farther away, and they are in the air for the same time.`],
      why: `Complementary angles (${a}° + ${b}° = 90°) give the same range. Time in the air depends on $v_{iy} = v_i\\sin\\theta$, which is bigger at ${b}°, so that ball goes higher and stays up longer. It makes up for its smaller $v_{ix}$.` }] };
  });

  // ---------- honors, Unit 3 ----------
  add("hs-u3-push-blocks", 3, "hs", () => {
    const m1 = pick([2, 3, 4, 5]), m2 = pick([1, 2, 3]), F = pick([18, 24, 30, 36]), mu = pick([0.1, 0.2, 0.25]), a = F / (m1 + m2) - mu * g;
    if (a <= 0.3) return null;
    const P = m2 * F / (m1 + m2);
    const r = nums(P, [F, m1 * F / (m1 + m2), m2 * a, F - mu * m1 * g], "N");
    const fig = `<svg class="mcg" viewBox="0 0 280 120" width="280" height="120" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">
      <line x1="10" y1="95" x2="270" y2="95" stroke="#000" stroke-width="1.5"/><rect x="100" y="45" width="70" height="50" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="135" y="74" text-anchor="middle">${m1} kg</text>
      <rect x="170" y="60" width="50" height="35" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="195" y="82" text-anchor="middle">${m2} kg</text>
      <line x1="40" y1="70" x2="96" y2="70" stroke="#000" stroke-width="2"/><polygon points="99,70 90,65 90,75"/><text x="62" y="62" text-anchor="middle">${F} N</text>
      <text x="160" y="112" text-anchor="middle"><tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu} under both blocks</text></g></svg>`;
    return { fig, qs: [{ ...r, q: `Dr. Shafer pushes horizontally with ${F} N on a ${m1} kg block, which pushes a ${m2} kg block in front of it. Both slide on a floor with $\\mu_k = ${mu}$. Calculate the force the ${m1} kg block exerts on the ${m2} kg block.`,
      sol: [`#solve for $a$ with the system|the contact pair is internal, so it cancels`, `\\Sigma F_{sys} = F - \\cancel{F_{21}} + \\cancel{F_{12}} - \\mu_k(m_1 + m_2)g = (m_1 + m_2)a`, `a = \\dfrac{F}{m_1 + m_2} - \\mu_k g`, `a = \\dfrac{${F}}{${m1} + ${m2}} - (${mu})(9.8)`, `a = ${sf(a)}\\text{ m/s}^2`, `#solve for the contact force with one object|the ${m2} kg block: only the ${m1} kg block pushes it forward`, `\\Sigma F_x = F_{12} - \\mu_k m_2 g = m_2 a`, `F_{12} = m_2(a + \\mu_k g)`, `F_{12} = (${m2})(${sf(a)} + (${mu})(9.8))`, `!F_{12} = ${sf(P)}\\text{ N}`, `~Friction drops out of the answer: $F_{12} = \\dfrac{m_2}{m_1 + m_2}F$.`], why: `System (contact pair cancels): $F - \\mu_k(m_1 + m_2)g = (m_1 + m_2)a$, so $a = \\dfrac{F}{m_1 + m_2} - \\mu_k g = ${sf(a)}$ m/s². One object, the ${m2} kg block: $F_P - \\mu_k m_2 g = m_2 a$, so $F_P = m_2(a + \\mu_k g) = \\dfrac{m_2 F}{m_1 + m_2} = ${sf(P)}$ N. Friction drops out of the answer!` }] };
  });
  add("hs-u3-angled-pull", 3, "hs", () => {
    const m = pick([10, 12, 15, 20]), F = pick([60, 70, 80, 100]), th = pick([25, 30, 35, 40]), mu = pick([0.2, 0.25, 0.3]);
    const FN = m * g - F * Math.sin(rad(th)), a = (F * Math.cos(rad(th)) - mu * FN) / m;
    if (FN <= 0 || a <= 0.2) return null;
    const r = nums(a, [(F * Math.cos(rad(th)) - mu * m * g) / m, (F - mu * m * g) / m, (F * Math.cos(rad(th)) - mu * (m * g + F * Math.sin(rad(th)))) / m, F * Math.cos(rad(th)) / m], "m/s²");
    return { fig: DIAG() ? DIAG().pull({ m, F, th, mu }) : "", qs: [{ ...r, q: `Mrs. Luksic pulls a ${m} kg equipment bag with a rope at ${th}° above the horizontal. The tension is ${F} N and $\\mu_k = ${mu}$. Calculate the bag's acceleration.`,
      sol: [`#net force equations|+ is forward and up`, `\\Sigma F_x = F_{Tx} - F_{kf} = ma`, `\\Sigma F_y = F_N + F_{Ty} - F_g = 0\\quad{\\small\\text{(balanced forces, no vertical acceleration)}}`, `#friction depends on $F_N$, so find $F_N$|$F_{Ty}$ is across from the ${th}° angle`, `F_N = mg - F_T\\sin\\theta`, `F_N = (${m})(9.8) - (${F})\\sin ${th}°`, `F_N = ${sf(FN)}\\text{ N}`, `~$F_N$ is less than $mg$ because the rope pulls partly up.`, `#back to the x equation|$F_{Tx}$ is next to the angle`, `F_T\\cos\\theta - \\mu_k F_N = ma`, `a = \\dfrac{F_T\\cos\\theta - \\mu_k F_N}{m}`, `a = \\dfrac{(${F})\\cos ${th}° - (${mu})(${sf(FN)})}{${m}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `y (no vertical acceleration): $F_N + F_T\\sin\\theta - mg = 0$, so $F_N = mg - F_T\\sin\\theta = ${sf(FN)}$ N (less than $mg$: the rope lifts a little). x: $F_T\\cos\\theta - \\mu_k F_N = ma$, so $a = \\dfrac{F_T\\cos\\theta - \\mu_k(mg - F_T\\sin\\theta)}{m} = ${sf(a)}$ m/s².` }] };
  });
  add("hs-u3-rough-slide", 3, "hs", () => {
    const th = pick([30, 35, 40]), mu = pick([0.2, 0.25, 0.3]), d = pick([2, 3, 4, 5]), a = g * (Math.sin(rad(th)) - mu * Math.cos(rad(th))), v = Math.sqrt(2 * a * d);
    const r = nums(v, [Math.sqrt(2 * g * Math.sin(rad(th)) * d), Math.sqrt(2 * g * (Math.sin(rad(th)) + mu * Math.cos(rad(th))) * d), a * d, Math.sqrt(2 * g * (Math.sin(rad(th)) - mu) * d)], "m/s");
    return { fig: DIAG() ? DIAG().ramp({ m: "box", th, mu, d }) : "", qs: [{ ...r, q: `A box starts from rest and slides ${d} m down a ${th}° ramp with $\\mu_k = ${mu}$. Calculate its speed at the bottom.`,
      sol: [`#net force equations|+ is down the ramp`, `\\Sigma F_y = F_N - F_{gy} = 0\\quad{\\small\\text{(balanced forces, no acceleration into the ramp)}}`, `F_N = mg\\cos\\theta`, `\\Sigma F_x = F_{gx} - F_{kf} = ma`, `~Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k mg\\cos\\theta$:`, `mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a = g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a = 9.8(\\sin ${th}° - ${mu}\\cos ${th}°)`, `a = ${sf(a)}\\text{ m/s}^2`, `#kinematics for the speed|no time given, from rest`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_f = \\sqrt{2a(x_f - x_i)}`, `v_f = \\sqrt{2(${sf(a)})(${d})}`, `!v_f = ${sf(v)}\\text{ m/s}`], why: `y: $F_N = mg\\cos\\theta$. x (down the ramp +): $mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma$, so $a = g(\\sin\\theta - \\mu_k\\cos\\theta) = ${sf(a)}$ m/s². Kinematics (no time given): $v_f^2 = v_i^2 + 2a(x_f - x_i)$, so $v_f = \\sqrt{2(${sf(a)})(${d})} = ${sf(v)}$ m/s.` }] };
  });
  add("hs-u3-atwood-T", 3, "hs", () => {
    const m1 = pick([2, 3, 4, 5]), m2 = m1 + pick([1, 2, 3]), a = (m2 - m1) * g / (m1 + m2), T = 2 * m1 * m2 * g / (m1 + m2);
    const r = nums(T, [m1 * g, m2 * g, (m2 - m1) * g, (m1 + m2) * g / 2], "N");
    const fig = `<svg class="mcg" viewBox="0 0 200 175" width="200" height="175" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="12">
      <line x1="40" y1="8" x2="160" y2="8" stroke="#000" stroke-width="3"/><line x1="100" y1="8" x2="100" y2="22" stroke="#000" stroke-width="1.5"/>
      <circle cx="100" cy="44" r="22" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="100" cy="44" r="1.5"/>
      <line x1="78" y1="44" x2="78" y2="110" stroke="#000" stroke-width="1.5"/><line x1="122" y1="44" x2="122" y2="85" stroke="#000" stroke-width="1.5"/>
      <rect x="58" y="110" width="40" height="34" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="78" y="131" text-anchor="middle">${m1} kg</text>
      <rect x="102" y="85" width="40" height="40" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/><text x="122" y="109" text-anchor="middle">${m2} kg</text>
      <text x="100" y="166" text-anchor="middle" font-size="11">released from rest</text></g></svg>`;
    return { fig, qs: [{ ...r, q: `A ${m1} kg mass and a ${m2} kg mass hang from a light string over a frictionless pulley and are released from rest. Calculate the tension in the string.`,
      sol: [`#solve for $a$ with the system|+ is down on the ${m2} kg side`, `\\Sigma F_{sys} = m_2 g - \\cancel{F_T} + \\cancel{F_T} - m_1 g = (m_1 + m_2)a`, `a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2}`, `a = \\dfrac{(${m2} - ${m1})(9.8)}{${m1} + ${m2}}`, `a = ${sf(a)}\\text{ m/s}^2`, `#solve for $F_T$ with one object|the ${m1} kg mass accelerates up`, `\\Sigma F_y = F_T - m_1 g = m_1 a`, `F_T = m_1(g + a)`, `F_T = (${m1})(9.8 + ${sf(a)})`, `!F_T = ${sf(T)}\\text{ N}`, `~Check with the ${m2} kg mass: $m_2(g - a) = ${sf(m2 * (g - a))}$ N ✓`], why: `System (the ${m2} kg side goes down, +): $m_2 g - m_1 g = (m_1 + m_2)a$, so $a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2} = ${sf(a)}$ m/s². One object, the ${m1} kg mass (accelerates up): $F_T - m_1 g = m_1 a$, so $F_T = m_1(g + a) = ${sf(T)}$ N. Check with the ${m2} kg mass: $m_2(g - a) = ${sf(m2 * (g - a))}$ N. Tension is between the two weights.` }] };
  });
  add("hs-u3-scale-accel", 3, "hs", () => {
    const W = pick([588, 637, 686, 735]), m = W / g, a = pick([1.2, 1.5, 2, 2.5]), up = Math.random() < 0.5, R = Math.round(m * (g + (up ? a : -a)));
    const aa = Math.abs(R - W) / m, dir = R > W ? "upward" : "downward", opp = R > W ? "downward" : "upward";
    const ch = [`${sf(aa)} m/s² ${dir}`, `${sf(aa)} m/s² ${opp}`, `${sf(R / m)} m/s² ${dir}`, `${sf(Math.abs(R - W) / g)} m/s² ${dir}`];
    return { qs: [{ q: `Dr. Shafer's bathroom scale reads ${W} N when the elevator is at rest. While the elevator is moving, it reads ${R} N. Calculate the elevator's acceleration.`, ch,
      sol: [`#find the mass from the reading at rest|at rest, $F_N = mg$`, `m = \\dfrac{F_g}{g}`, `m = \\dfrac{${W}}{9.8}`, `m = ${sf(m)}\\text{ kg}`, `#net force equation while moving|up is +`, `\\Sigma F_y = F_N - F_g = ma`, `a = \\dfrac{F_N - F_g}{m}`, `a = \\dfrac{${R} - ${W}}{${sf(m)}}`, `!a = ${R > W ? "" : "-"}${sf(aa)}\\text{ m/s}^2`, `~The sign says ${dir}. The elevator could be moving either way; the scale only tells the acceleration.`], why: `At rest the scale reads $mg$, so $m = \\dfrac{${W}}{9.8} = ${sf(m)}$ kg. Moving: $F_N - mg = ma$, so $a = \\dfrac{F_N - mg}{m} = \\dfrac{${R} - ${W}}{${sf(m)}} = ${R > W ? "" : "-"}${sf(aa)}$ m/s², ${dir}. (The elevator could be moving either way; the scale only tells the acceleration.)` }] };
  });
  add("hs-u3-hanger-friction", 3, "hs", () => {
    const m1 = pick([3, 4, 5, 6]), m2 = pick([2, 3, 4]), mu = pick([0.2, 0.25, 0.3]), a = (m2 - mu * m1) * g / (m1 + m2);
    if (a <= 0.3) return null;
    const r = nums(a, [m2 * g / (m1 + m2), (m2 - mu * m1) * g / m1, (m2 - mu * m1) * g / m2, (m2 + mu * m1) * g / (m1 + m2)], "m/s²");
    const fig = DIAG() ? DIAG().cartHanger({ m1, m2 }).replace(">frictionless<", `><tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu}<`) : "";
    return { fig, qs: [{ ...r, q: `A ${m1} kg block on a rough table ($\\mu_k = ${mu}$) is tied by a string over a pulley to a hanging ${m2} kg mass. Calculate the acceleration of the blocks.`,
      sol: [`#net force equations|+ is toward the pulley, then down`, `~Table block, y:`, `F_N - m_1 g = 0\\quad{\\small\\text{(balanced forces, no vertical acceleration)}}`, `F_N = m_1 g`, `~System, along the string. $F_T$ is internal, so it cancels:`, `\\Sigma F_{sys} = m_2 g - \\cancel{F_T} + \\cancel{F_T} - F_{kf} = (m_1 + m_2)a`, `#solve for $a$`, `~Substitute $F_{kf} = \\mu_k F_N = \\mu_k m_1 g$:`, `m_2 g - \\mu_k m_1 g = (m_1 + m_2)a`, `a = \\dfrac{(m_2 - \\mu_k m_1)g}{m_1 + m_2}`, `a = \\dfrac{(${m2} - ${mu}(${m1}))(9.8)}{${m1} + ${m2}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `System (tension pair cancels, + toward the pulley and down): $m_2 g - \\mu_k m_1 g = (m_1 + m_2)a$, so $a = \\dfrac{(m_2 - \\mu_k m_1)g}{m_1 + m_2} = \\dfrac{(${m2} - ${mu}(${m1}))(9.8)}{${m1 + m2}} = ${sf(a)}$ m/s². Friction only acts on the block on the table.` }] };
  });

  // ---------- general, Unit 1 ----------
  add("gs-u1-two-stage", 1, "gs", () => {
    const a = pick([2, 2.5, 3, 4]), t1 = pick([3, 4, 5, 6]), t2 = pick([5, 8, 10]), v = a * t1, d = 0.5 * a * t1 * t1 + v * t2, who = name();
    const r = nums(d, [0.5 * a * (t1 + t2) ** 2, v * (t1 + t2), 0.5 * a * t1 * t1, v * t2], "m");
    return { qs: [{ ...r, q: `${who} starts from rest and speeds up at ${a} m/s² for ${t1} s, then rides at a constant speed for ${t2} more seconds. Calculate the total distance traveled.`,
      sol: [`#Section 1, speeding up|starts from rest`, `x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `x_f = \\tfrac{1}{2}(${a})(${t1})^2`, `x_f = ${sf(0.5 * a * t1 * t1)}\\text{ m}`, `~Speed at the end of Section 1 (it carries into Section 2):`, `v_f = at + v_i`, `v_f = (${a})(${t1}) = ${v}\\text{ m/s}`, `#Section 2, constant speed|$a = 0$`, `x_f = vt`, `x_f = (${v})(${t2}) = ${v * t2}\\text{ m}`, `#add the sections`, `!${sf(0.5 * a * t1 * t1)} + ${v * t2} = ${sf(d)}\\text{ m}`], why: `Part 1 (speeding up): $x_f = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}(${a})(${t1})^2 = ${sf(0.5 * a * t1 * t1)}$ m, and $v_f = at = ${v}$ m/s. Part 2 (constant speed): $x = vt = (${v})(${t2}) = ${v * t2}$ m. Total: ${sf(d)} m.` }] };
  });
  add("gs-u1-vt-total", 1, "gs", () => {   // graph: trapezoid, total displacement
    const v = pick([4, 6, 8]), t1 = pick([2, 4]), t2 = t1 + pick([2, 4]), t3 = t2 + pick([2, 4]), d = 0.5 * v * t1 + v * (t2 - t1) + 0.5 * v * (t3 - t2);
    const fig = graph({ series: [{ pts: [[0, 0], [t1, v], [t2, v], [t3, 0]] }], yl: "v (m/s)", xt: [t1, t2, t3], yt: [v] });
    const r = nums(d, [v * t3, v * (t2 - t1), v / t3, v * t2], "m");
    return { fig, qs: [{ ...r, q: `The graph shows a cart's velocity. Calculate the total distance the cart travels from 0 to ${t3} s.`,
      sol: [`~Displacement is the area under a velocity vs. time graph. Split it into shapes:`, `\\text{triangle: } \\tfrac{1}{2}(${t1})(${v}) = ${sf(0.5 * v * t1)}\\text{ m}`, `\\text{rectangle: } (${t2 - t1})(${v}) = ${v * (t2 - t1)}\\text{ m}`, `\\text{triangle: } \\tfrac{1}{2}(${t3 - t2})(${v}) = ${sf(0.5 * v * (t3 - t2))}\\text{ m}`, `~Add the areas:`, `!x = ${sf(d)}\\text{ m}`], why: `Displacement is the area under a velocity vs. time graph. Triangle: $\\tfrac{1}{2}(${t1})(${v}) = ${sf(0.5 * v * t1)}$ m. Rectangle: $(${t2 - t1})(${v}) = ${v * (t2 - t1)}$ m. Triangle: $\\tfrac{1}{2}(${t3 - t2})(${v}) = ${sf(0.5 * v * (t3 - t2))}$ m. Total: ${sf(d)} m.` }] };
  });
  add("gs-u1-round-trip", 1, "gs", () => {
    const v = pick([6, 8, 10, 12, 15]), t = 2 * v / g, who = name();
    const r = nums(t, [v / g, v / (2 * g), v * v / (2 * g), 4 * v / g], "s");
    return { qs: [{ ...r, q: `${who} throws a ball straight up at ${v} m/s and catches it at the same height. Calculate how long the ball is in the air.`,
      sol: [`~Up is +, so $a = -g$. It comes back to the same height at the same speed, moving down, so $v_f = -${v}$ m/s:`, `v_f = at + v_i`, `-${v} = -9.8t + ${v}`, `~Solve for $t$:`, `t = \\dfrac{2v_i}{g}`, `t = \\dfrac{2(${v})}{9.8}`, `!t = ${sf(t)}\\text{ s}`], why: `Up is +, $a = -g$. The ball comes back to the same height, so it comes down at ${v} m/s: $v_f = -${v}$ m/s. $v_f = at + v_i$: $-${v} = -9.8t + ${v}$, so $t = \\dfrac{2v_i}{g} = ${sf(t)}$ s. (Up takes $\\dfrac{v_i}{g}$ and down takes the same.)` }] };
  });
  add("gs-u1-double-height", 1, "gs", () => ({ qs: [{ q: "A ball dropped from rest takes 1.0 s to fall from a shelf. If it is dropped from a shelf twice as high, the fall takes",
    ch: ["more than 1.0 s but less than 2.0 s", "exactly 2.0 s", "more than 2.0 s", "exactly 1.0 s"],
    why: "The ball speeds up as it falls, so the second half of the trip goes faster than the first. From rest, $h = \\tfrac{1}{2}gt^2$: twice the height takes $\\sqrt{2} \\approx 1.4$ times the time, about 1.4 s." }] }));

  // ---------- general, Unit 2 ----------
  add("gs-u2-max-height", 2, "gs", () => {
    const v = pick([12, 15, 18, 20, 25]), th = pick([30, 40, 50, 60]), vy = v * Math.sin(rad(th)), h = vy * vy / (2 * g), who = name();
    const r = nums(h, [v * v / (2 * g), (v * Math.cos(rad(th))) ** 2 / (2 * g), vy / g, vy * vy / g], "m");
    return { fig: DIAG() ? DIAG().launch({ v, th }) : "", qs: [{ ...r, q: `${who} kicks a ball from the ground at ${v} m/s, ${th}° above the horizontal. Calculate the ball's maximum height.`,
      sol: [`#split the launch velocity|$v_{iy}$ is across from the angle`, `v_{iy} = v_i\\sin\\theta`, `v_{iy} = ${v}\\sin ${th}°`, `v_{iy} = ${sf(vy)}\\text{ m/s}`, `#y-world gives the height|at the top $v_{fy} = 0$, $a = -g$`, `v_{fy}^2 = v_{iy}^2 + 2a(y_f - y_i)`, `0 = v_{iy}^2 - 2g\\,y_{max}`, `y_{max} = \\dfrac{v_{iy}^2}{2g}`, `y_{max} = \\dfrac{(${sf(vy)})^2}{2(9.8)}`, `!y_{max} = ${sf(h)}\\text{ m}`], why: `Only the y-world matters for height: $v_{iy} = v_i\\sin\\theta = ${v}\\sin(${th}°) = ${sf(vy)}$ m/s. At the top $v_{fy} = 0$: $0 = v_{iy}^2 - 2gy_{max}$, so $y_{max} = \\dfrac{v_{iy}^2}{2g} = ${sf(h)}$ m.` }] };
  });
  add("gs-u2-range", 2, "gs", () => {
    const v = pick([10, 12, 15, 18, 20]), th = pick([30, 35, 40, 50, 60]), vx = v * Math.cos(rad(th)), vy = v * Math.sin(rad(th)), t = 2 * vy / g, x = vx * t, who = name();
    const r = nums(x, [vx * vy / g, v * t, vy * t, v * v / g], "m");
    return { fig: DIAG() ? DIAG().launch({ v, th }) : "", qs: [{ ...r, q: `${who} launches a ball from level ground at ${v} m/s, ${th}° above the horizontal. Calculate how far away it lands.`,
      sol: [`#split the launch velocity`, `v_{ix} = v_i\\cos\\theta = ${v}\\cos ${th}°`, `v_{ix} = ${sf(vx)}\\text{ m/s}`, `v_{iy} = v_i\\sin\\theta = ${v}\\sin ${th}°`, `v_{iy} = ${sf(vy)}\\text{ m/s}`, `#y-world gives the time|up and back down to the ground`, `y_f = \\tfrac{1}{2}at^2 + v_{iy}t + y_i`, `0 = -\\tfrac{1}{2}gt^2 + v_{iy}t`, `t = \\dfrac{2v_{iy}}{g}`, `t = \\dfrac{2(${sf(vy)})}{9.8}`, `t = ${sf(t)}\\text{ s}`, `#x-world gives the distance|no acceleration in x`, `x_f = v_{ix}t`, `x_f = (${sf(vx)})(${sf(t)})`, `!x_f = ${sf(x)}\\text{ m}`], why: `Split: $v_{ix} = ${v}\\cos(${th}°) = ${sf(vx)}$ m/s, $v_{iy} = ${v}\\sin(${th}°) = ${sf(vy)}$ m/s. y-world time (up and back down): $t = \\dfrac{2v_{iy}}{g} = ${sf(t)}$ s. x-world: $x_f = v_{ix}t = ${sf(x)}$ m.` }] };
  });
  add("gs-u2-speed-needed", 2, "gs", () => {
    const h = pick([0.8, 1.0, 1.2, 1.5]), x = pick([1.0, 1.2, 1.5, 2.0]), t = Math.sqrt(2 * h / g), v = x / t;
    const r = nums(v, [x / h, x * t, x / (2 * h / g), Math.sqrt(2 * g * h)], "m/s");
    return { fig: DIAG() ? DIAG().launch({ h, v: "?", vLabel: "v = ?", x: `${x} m` }) : "", qs: [{ ...r, q: `Mrs. Codding wants a marble to roll off a ${h} m high table and land in a cup on the floor ${x} m from the table. Calculate the speed the marble needs as it leaves the table.`,
      sol: [`#y-world gives the time|$v_{iy} = 0$, $a = -g$`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{9.8}}`, `t = ${sf(t)}\\text{ s}`, `#x-world gives the speed|no acceleration in x`, `x_f = v_x t`, `v_x = \\dfrac{x_f}{t}`, `v_x = \\dfrac{${x}}{${sf(t)}}`, `!v_x = ${sf(v)}\\text{ m/s}`], why: `y-world first ($v_{iy} = 0$): $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${sf(t)}$ s. x-world: $v_x = \\dfrac{x_f}{t} = \\dfrac{${x}}{${sf(t)}} = ${sf(v)}$ m/s.` }] };
  });
  add("gs-u2-downstream", 2, "gs", () => {
    const b = pick([2, 3, 4, 5]), c = pick([1, 1.5, 2]), w = pick([30, 40, 60, 80]), t = w / b, x = c * t;
    const r = nums(x, [w * b / c, w, c * w / Math.hypot(b, c), w / c], "m");
    return { fig: DIAG() ? DIAG().river({ vb: b, vr: c, w }) : "", qs: [{ ...r, q: `A boat aims straight across a ${w} m wide river at ${b} m/s relative to the water. The current is ${c} m/s. Calculate how far downstream the boat lands.`,
      sol: [`#time to cross|only the boat's velocity gets it across`, `t = \\dfrac{\\text{width}}{v_{boat}}`, `t = \\dfrac{${w}}{${b}}`, `t = ${sf(t)}\\text{ s}`, `#distance downstream|the current carries it the whole time`, `x = v_{current}t`, `x = (${c})(${sf(t)})`, `!x = ${sf(x)}\\text{ m}`], why: `Across: $t = \\dfrac{${w}}{${b}} = ${sf(t)}$ s. Downstream, the current carries it the whole time: $x = (${c})(${sf(t)}) = ${sf(x)}$ m.` }] };
  });

  // ---------- general, Unit 3 ----------
  add("gs-u3-push-friction", 3, "gs", () => {
    const m = pick([10, 15, 20, 25]), mu = pick([0.2, 0.25, 0.3]), F = pick([80, 90, 100, 120]), a = (F - mu * m * g) / m, who = name();
    if (a <= 0.3) return null;
    const r = nums(a, [F / m, (F - mu * m) / m, mu * g, (F + mu * m * g) / m], "m/s²");
    return { fig: DIAG() ? DIAG().pull({ m, F, push: true, mu }) : "", qs: [{ ...r, q: `${who} pushes a ${m} kg crate across the floor with a horizontal force of ${F} N. The coefficient of kinetic friction is ${mu}. Calculate the crate's acceleration.`,
      sol: [`#net force equations|+ is the direction of the push`, `\\Sigma F_x = F_P - F_{kf} = ma`, `~Friction depends on $F_N$, so find $F_N$:`, `\\Sigma F_y = F_N - F_g = 0\\quad{\\small\\text{(balanced forces, no vertical acceleration)}}`, `F_N = mg`, `#back to the x equation`, `~Substitute $F_{kf} = \\mu_k mg$ and solve for $a$:`, `a = \\dfrac{F_P - \\mu_k mg}{m}`, `a = \\dfrac{${F} - (${mu})(${m})(9.8)}{${m}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `y: no vertical acceleration, so $F_N = mg = ${sf(m * g)}$ N. x: $F_P - \\mu_k F_N = ma$, so $a = \\dfrac{${F} - ${mu}(${sf(m * g)})}{${m}} = ${sf(a)}$ m/s².` }] };
  });
  add("gs-u3-puck-stop", 3, "gs", () => {
    const v = pick([3, 4, 5, 6]), mu = pick([0.1, 0.15, 0.2]), a = mu * g, d = v * v / (2 * a);
    const r = nums(d, [v * v / (2 * g), v / a, v * v / a, mu * v * v / 2], "m");
    return { qs: [{ ...r, q: `Mr. Lehman slides a shuffleboard puck at ${v} m/s across a level court. The coefficient of kinetic friction is ${mu}. Calculate how far the puck slides before it stops.`,
      sol: [`#forces give the acceleration|+ is the direction it slides`, `\\Sigma F_x = -F_{kf} = ma`, `~Substitute $F_{kf} = \\mu_k F_N = \\mu_k mg$. The mass cancels:`, `a = -\\mu_k g`, `a = -(${mu})(9.8)`, `a = -${sf(a)}\\text{ m/s}^2`, `#kinematics for the distance|it stops, so $v_f = 0$; no time given`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `x_f = \\dfrac{-v_i^2}{2a}`, `x_f = \\dfrac{-(${v})^2}{2(-${sf(a)})}`, `!x_f = ${sf(d)}\\text{ m}`], why: `Forces first: friction is the only horizontal force, $-\\mu_k mg = ma$, so $a = -\\mu_k g = -${sf(a)}$ m/s² (mass cancels). Kinematics: $0 = v_i^2 + 2a(x_f - x_i)$, so $x_f = \\dfrac{v_i^2}{2\\mu_k g} = ${sf(d)}$ m.` }] };
  });
  add("gs-u3-elevator", 3, "gs", () => {
    const m = pick([50, 55, 60, 65, 70]), a = pick([1.5, 2, 2.5]), up = Math.random() < 0.5, F = m * (g + (up ? a : -a));
    const r = nums(F, [m * g, m * (g + (up ? -a : a)), m * a, m * g + (up ? a : -a)], "N");
    return { fig: DIAG() ? DIAG().elevator({ m, acc: up ? "up" : "down" }) : "", qs: [{ ...r, q: `Dr. Shafer (${m} kg) stands on a scale in an elevator that is accelerating ${up ? "upward" : "downward"} at ${a} m/s². Calculate the scale reading ($F_N$).`,
      sol: [`~Up is +, so $a = ${up ? "" : "-"}${a}$ m/s². Net force equation:`, `\\Sigma F_y = F_N - F_g = ma`, `~Substitute $F_g = mg$ and solve for $F_N$:`, `F_N = mg + ma`, `F_N = (${m})(9.8) + (${m})${P(up ? a : -a)}`, `!F_N = ${sf(F)}\\text{ N}`], why: `Up is +. $F_N - mg = ma$ with $a = ${up ? "" : "-"}${a}$ m/s², so $F_N = m(g ${up ? "+" : "-"} ${a}) = ${sf(F)}$ N. ${up ? "More" : "Less"} than $mg = ${sf(m * g)}$ N.` }] };
  });
  add("gs-u3-rough-ramp", 3, "gs", () => {
    const th = pick([30, 35, 40]), mu = pick([0.15, 0.2, 0.25]), a = g * (Math.sin(rad(th)) - mu * Math.cos(rad(th)));
    const r = nums(a, [g * Math.sin(rad(th)), g * (Math.sin(rad(th)) + mu * Math.cos(rad(th))), g * (Math.sin(rad(th)) - mu), g * (Math.cos(rad(th)) - mu * Math.sin(rad(th)))], "m/s²");
    return { fig: DIAG() ? DIAG().ramp({ m: "box", th, mu }) : "", qs: [{ ...r, q: `A box slides down a ${th}° ramp. The coefficient of kinetic friction is ${mu}. Calculate the box's acceleration.`,
      sol: [`#net force equations|+ is down the ramp`, `\\Sigma F_y = F_N - F_{gy} = 0\\quad{\\small\\text{(balanced forces, no acceleration into the ramp)}}`, `F_N = mg\\cos\\theta`, `\\Sigma F_x = F_{gx} - F_{kf} = ma`, `#solve for $a$`, `~Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k mg\\cos\\theta$:`, `mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `~The mass cancels:`, `a = g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a = 9.8(\\sin ${th}° - ${mu}\\cos ${th}°)`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `y: $F_N = mg\\cos\\theta$. x (down the ramp +): $mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma$. Mass cancels: $a = g(\\sin\\theta - \\mu_k\\cos\\theta) = 9.8(\\sin ${th}° - ${mu}\\cos ${th}°) = ${sf(a)}$ m/s².` }] };
  });
  add("gs-u3-tug", 3, "gs", () => {
    const F1 = pick([120, 150, 180]), F2 = pick([60, 80, 100]), m = pick([20, 30, 40]), mu = pick([0.1, 0.15, 0.2]), a = (F1 - F2 - mu * m * g) / m;
    if (a <= 0.2) return null;
    const r = nums(a, [(F1 - F2) / m, (F1 + F2 - mu * m * g) / m, (F1 - mu * m * g) / m, (F1 - F2 + mu * m * g) / m], "m/s²");
    return { qs: [{ ...r, q: `Mr. White pulls a ${m} kg sled to the right with ${F1} N while Mr. Vincenzo pulls it to the left with ${F2} N. The sled slides to the right, and the coefficient of kinetic friction is ${mu}. Calculate the sled's acceleration.`,
      sol: [`#net force equation|right is +; friction points left, against the sliding`, `\\Sigma F_x = F_1 - F_2 - F_{kf} = ma`, `~$F_1$ is Mr. White's pull and $F_2$ is Mr. Vincenzo's. Friction depends on $F_N$, and with no vertical acceleration $F_N = mg$.`, `#solve for $a$`, `~Substitute $F_{kf} = \\mu_k mg$:`, `a = \\dfrac{F_1 - F_2 - \\mu_k mg}{m}`, `a = \\dfrac{${F1} - ${F2} - (${mu})(${m})(9.8)}{${m}}`, `!a = ${sf(a)}\\text{ m/s}^2`], why: `$F_N = mg = ${sf(m * g)}$ N, so $F_{kf} = \\mu_k F_N = ${sf(mu * m * g)}$ N, pointing left (against the motion). Right +: $${F1} - ${F2} - ${sf(mu * m * g)} = ${m}a$, so $a = ${sf(a)}$ m/s².` }] };
  });

  // per-test unit mix, close to last year's exams (honors 15/5/20 of 40, general 12/5/12 of 29)
  const QUOTA = { honors: { 1: 9, 2: 5, 3: 11 }, general: { 1: 9, 2: 6, 3: 10 } }, TOTAL = 25;   // Riley 12-08: 25 questions, like the real midterm
  const GRAPH = new Set(["hs-u1-vt-return", "hs-u1-xt-race", "gs-u1-vt-total", "u1-xt-read", "u1-vt-read", "u1-pick-xt", "u1-pick-vt", "u1-two-cars-vt", "u1-two-xt", "u1-a-graph", "u1-xt-segs", "u1-vt-turn", "u1-two-lines-xt", "u3-fa-graph", "u1-xt-tangent"]);
  const GMIN = { 1: 4, 3: 1 }, GMIN_ONLY = {};
  // Riley 12-14: honors tests lean on honors-only ideas. At least HMIN honors-only templates per unit (graph ones count).
  const SHARED_MAX = { 1: 1, 2: 1, 3: 2 };   // honors: at most this many shared (general) questions per unit, 0 to max each test
  const HMIN = { 1: 3, 2: 2, 3: 5 };   // Riley 12-14 "let's up the minimum honors questions" (was 2/1/3)
  // calculation-heavy templates are left out of the one-unit (Unit 3 test) practice: Riley wants quick concept questions there
  const CALC = new Set(["u3-hang-accel", "u3-elevator-calc", "u3-newton2", "u3-weight-calc", "u3-ramp-gx", "u3-ramp-a", "u3-system-a", "u3-system-T", "u3-static-friction", "u3-kinetic-calc", "u3-fn-scale", "u3-fa-graph", "u3-xnet-eq", "u3-xnet-angled", "u3-hang-system", "hs-u3-atwood-max", "u3-table-hanger"]);   // graph templates per test (most give 2 questions)
  const ONLY_N = 10;
  // Riley 12-12 (rule for every practice exam): some questions are harder than the real exam. Challenge questions per unit in each test.
  const STRETCH = { honors: { 1: 2, 2: 2, 3: 2 }, general: { 1: 1, 2: 1, 3: 2 } }, STRETCH_ONLY = 2;
  // Riley 12-12: every question shows a difficulty rating (1-3), on the rulebook's three levels:
  // 1 = Basic (recall or one step), 2 = Target (two or more steps, reading a graph, honors-only), 3 = Advanced (challenge, harder than the midterm).
  const TARGET_B = new Set(["u1-xt-read", "u1-vt-read", "u1-two-cars-vt", "u1-xt-segs", "u1-vt-turn", "u1-two-lines-xt", "u3-fa-graph", "u1-avg-vel", "u2-resultant", "u2-river", "u2-plane-wind", "u2-horiz-time", "u2-three-knowns", "u2-shared-t", "u3-hang-accel", "u3-system-a", "u3-static-friction", "u3-elevator", "u3-spring-scale", "u3-runner", "u3-fn-scale", "q-push-apart", "q-riding-friction", "u3-ramp-gx", "u3-net-zero-moving"]);
  // honors versions of shared questions (b.twin) keep the shared question's level, graph and calculation tags
  const BID = b => b.twin || b.id, TWINNED = new Set(BANK.filter(b => b.twin).map(b => b.twin));
  const LEVEL = b => /s$/.test(b.lv) ? 3 : b.twin ? (TARGET_B.has(b.twin) ? 2 : 1) : b.lv === "h" || TARGET_B.has(b.id) ? 2 : 1;
  const inPool = (cls, b) => !(cls === "honors" && TWINNED.has(b.id));   // Riley 12-14: honors gets the honors version in place of the shared one
  const LEVEL_NAME = ["", "Basic", "Target", "Advanced"];
  const mark = n => `<span class="lvl" title="${LEVEL_NAME[n]}: ${["", "like the easier midterm questions", "like the harder midterm questions", "harder than the midterm"][n]}" aria-label="Difficulty ${n} of 3, ${LEVEL_NAME[n]}">${"●".repeat(n)}<span class="off">${"●".repeat(3 - n)}</span></span>`;   // Riley 12-12 picked dots
  const SLV = cls => cls === "honors" ? "hs" : "gs";   // one-unit mode (#<cls>-midterm-test-u3, linked from the Unit 3 test): 10 questions

  function orderQ(q) {
    let oi = q.ch.map((_, i) => i);   // original index of each choice (for the misconception lines in js/mc-chains.js)
    if (!q.fixed) { const keep = q.ch.map((x, i) => i === 0 || (x !== q.ch[0] && q.ch.indexOf(x) === i)); oi = oi.filter(i => keep[i]); q.ch = q.ch.filter((_, i) => keep[i]); }   // never two identical choices
    if (q.fixed) { q.ans = q.a || 0; q.oi = oi; return q; }
    const tail = q.tail || 0, body = q.ch.slice(0, q.ch.length - tail).map((c, i) => [c, i === 0, oi[i]]), sh = shuf(body);
    q.oi = [...sh.map(x => x[2]), ...oi.slice(oi.length - tail)];
    q.ch = [...sh.map(x => x[0]), ...q.ch.slice(q.ch.length - tail)]; q.ans = sh.findIndex(x => x[1]); return q;
  }

  function buildTest(cls, seen, only, core) {   // core (Riley 12-14): no Advanced questions, Basic and Target only
    const quota = only ? { [only]: ONLY_N } : QUOTA[cls];
    const lv = cls === "honors" ? ["b", "h"] : ["b"];
    const groups = [];
    const take = (list, want, u, chal, one) => {   // add groups from list until want questions; returns how many were added (one: Set of templates that give 1 question)
      let n = 0;
      for (const b of list) {
        if (n >= want) break;
        let made = null; for (let k = 0; k < 6 && !made; k++) made = b.make();
        if (!made) continue;
        const cap = Math.min(want - n, one && one.has(b) ? 1 : 2);   // at most 2 questions from one figure per test, so a test covers more ideas
        made.qs.forEach((q, i) => { q.qi = i; });
        if (made.qs.length > cap) { const keep = shuf(made.qs.map((_, i) => i)).slice(0, cap).sort((x, y) => x - y); made.qs = keep.map(i => made.qs[i]); }
        if (chal) made.qs.forEach(q => { q.chal = true; });
        made.qs.forEach(q => { q.lvl = LEVEL(b); });
        n += made.qs.length; groups.push({ ...made, id: b.id, u });
      }
      return n;
    };
    Object.keys(quota).map(Number).forEach(u => {
      // challenge questions first (fresh ones before ones already seen)
      const cpool = BANK.filter(b => b.u === u && b.lv === SLV(cls));
      const cwant = core ? 0 : only ? STRETCH_ONLY : STRETCH[cls][u] || 0;
      const cgot = take([...shuf(cpool.filter(b => !seen.includes(b.id))), ...shuf(cpool.filter(b => seen.includes(b.id)))], cwant, u, true);
      const pool = BANK.filter(b => b.u === u && lv.includes(b.lv) && inPool(cls, b) && !(only && CALC.has(BID(b))));
      const fresh = shuf(pool.filter(b => !seen.includes(b.id))), old = shuf(pool.filter(b => seen.includes(b.id)));
      // Riley 12-08: every test has real graph reading. Take GMIN graph templates first, then everything else.
      const order = [...fresh, ...old], gmin = (only ? GMIN_ONLY : GMIN)[u] || 0;
      const first = order.filter(b => GRAPH.has(BID(b))).slice(0, gmin);
      const HO = b => b.lv === "h" && !b.twin;   // honors-only ideas (not the honors versions of shared questions)
      const hmin = cls === "honors" ? Math.max(0, (HMIN[u] || 0) - first.filter(HO).length) : 0;
      const firstH = order.filter(b => HO(b) && !first.includes(b)).slice(0, hmin);
      let list = [...first, ...firstH, ...order.filter(b => !first.includes(b) && !firstH.includes(b))];
      // Riley 12-14: "General questions still could pop up, but just shouldn't be a majority or many." Honors mixes in up to
      // SHARED_MAX[u] shared questions per unit (1 question each, never alongside its own honors version), dropped into a random spot.
      const one = new Set(cls === "honors" ? first : []);
      if (cls === "honors") {
        const req = new Set([...first, ...firstH].map(x => x.id)), start = first.length + firstH.length;
        const sh = shuf(BANK.filter(b => b.u === u && b.lv === "b" && TWINNED.has(b.id) && !req.has(b.id + "-h") && !(only && CALC.has(b.id)) && !seen.includes(b.id))).slice(0, rnd(0, SHARED_MAX[u]));
        sh.forEach(b => { list = list.filter(x => x.id !== b.id + "-h"); list.splice(rnd(start, Math.min(list.length, start + 3)), 0, b); one.add(b); });
      }
      // honors: the required graph templates give 1 question each, so the graph minimum doesn't crowd out the rest of Unit 1
      take(list, quota[u] - cgot, u, false, cls === "honors" ? one : null);
    });
    const out = shuf(groups);
    // keep the order of choices sensible: shuffle unless fixed; tail choices stay last
    out.forEach(gp => gp.qs.forEach(orderQ));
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
  // Riley 12-12 (picked layout A): calculation answers as labeled steps, one equation per line, symbols first, then numbers, boxed answer.
  // q.sol lines: "#title|why" = step heading (numbered when there are 2+), "~text" = gray comment ($math$ ok), "!tex" = boxed answer, else one equation (TeX).
  const tex = t => !window.katex ? t : katex.renderToString(t, { throwOnError: false });
  // Riley 12-13: look like the printed keys (Unit 3 review + test keys): white box, red equations, blue guiding words,
  // the derived expression boxed, "Substitute:", then the answer in bold.
  function solHtml(sol) {
    const lhs = l => (l.match(/^(.*?) = /) || [])[1], symb = r => !/\d(?![a-zA-Z\\\d.])/.test(r.replace(/\\[td]?frac\{1\}\{2\}|_\{[^}]*\}|_\w|\^\{[^}]*\}|\^\w/g, ""));
    const ai = sol.findIndex(l => l[0] === "!"), boxAt = new Set(), nst = sol.filter(l => l[0] === "#").length; let n = 0;
    if (ai > 0) { const L = lhs(sol[ai].slice(1)); for (let k = ai - 1; k >= 0; k--) { const l = sol[k]; if (/^[#~!]/.test(l)) break; if (L && lhs(l) === L && symb(l.slice(L.length + 3))) { boxAt.add(k); break; } } }
    const bold = l => `\\boldsymbol{${l.replace(/\\text\{\s*([^}]*)\}(\^\{?(-?\d)\}?)?/g, (_, u, e, d) => `\\ ${/\s/.test(u.trim()) ? `\\textbf{${u.trim()}}` : `\\mathbf{${u}}`}${d ? `^{\\mathbf{${d}}}` : ""}`)}}`;
    const blueWhy = l => l.replace(/\\quad\{\\small\\text\{(\(.*?\))\}\}/, (_, w) => `\\quad\\textcolor{#1f4e9c}{\\text{${w}}}`);
    const whyLine = l => { const r = l.match(/^(.*?)\\quad\{\\small\\text\{(\(.*?\))\}\}\s*$/);
      return r ? `<div class="kl">${tex("\\displaystyle " + r[1])} <span class="kwhyi">${r[2]}</span></div>` : `<div class="kl">${tex("\\displaystyle " + l)}</div>`; };
    const html = sol.map((l, k) => {
      if (l[0] === "#") { const [t, w] = l.slice(1).split("|"); return `<p class="kc">${nst > 1 ? `Step ${++n}: ` : ""}${math(t.charAt(0).toUpperCase() + t.slice(1))}${w ? ` (${math(w)})` : ""}:</p>`; }
      if (l[0] === "~") return window.SOL && window.SOL.kc ? math(window.SOL.kc(l.slice(1), x => `<div class="kl">${tex("\\displaystyle " + x)}</div>`)) : `<p class="kc">${math(l.slice(1))}</p>`;
      if (l[0] === "!") return `<div class="kl">${tex("\\displaystyle \\boxed{" + bold(l.slice(1)) + "}")}</div>`;
      return boxAt.has(k) ? `<div class="kl">${tex("\\displaystyle \\boxed{" + l + "}")}</div>${k + 1 < ai ? `<p class="kc">Substitute:</p>` : ""}` : whyLine(l);
    });
    // Riley 12-13 "two columns everywhere": blocks of x work on the left, y work on the right (her board layout).
    // A block starts at each step heading, and at a ΣF_x / ΣF_y line (taking the comment line just before it along).
    const blocks = []; let cur = null;
    sol.forEach((l, k) => {
      const sf = /^\\Sigma F_[xy]\b/.test(l);
      if (l[0] === "#" || !cur || sf) {   // a step heading over both ΣF lines stays full width above the columns
        const carry = sf && cur && cur.lines.length && sol[cur.lines[cur.lines.length - 1]][0] === "~" && cur.lines.length > 1 ? [cur.lines.pop()] : [];
        cur = { lines: [...carry] }; blocks.push(cur);
      }
      cur.lines.push(k);
    });
    blocks.forEach(b => {
      const t = b.lines.map(k => sol[k]).join(" ");
      // Riley 12-13: two columns only for FORCES (x equation | y equation); kinematics (x-world/y-world) stays stacked
      const X = /x equation|\\Sigma F_x/.test(t), Y = /y equation|\\Sigma F_y/.test(t);
      b.dir = X && !Y ? "x" : Y && !X ? "y" : "-"; b.html = b.lines.map(k => html[k]).join("");
    });
    let out = "";
    for (let i = 0; i < blocks.length; i++) {
      let j = i, last = -1;
      if ("xy".includes(blocks[i].dir)) { last = i; while (j + 1 < blocks.length && "xy".includes(blocks[j + 1].dir)) last = ++j; }
      const run = last >= 0 ? blocks.slice(i, last + 1) : [];
      if (run.some(b => b.dir === "x") && run.some(b => b.dir === "y")) {
        const w = ["x equation", "y equation"];
        out += `<div class="kcols"><div class="kcol"><div class="kcolh">${w[0]}</div>${run.filter(b => b.dir === "x").map(b => b.html).join("")}</div><div class="kcol"><div class="kcolh">${w[1]}</div>${run.filter(b => b.dir === "y").map(b => b.html).join("")}</div></div>`;
        i = last;
      } else out += blocks[i].html;
    }
    return `<div class="wsol kbox${/kcols/.test(out) ? " kwide" : ""}">${out}</div>`;
  }
  const KEY = cls => "phys:mcseen:" + cls;
  const getSeen = cls => { try { return JSON.parse(localStorage.getItem(KEY(cls))) || []; } catch (e) { return []; } };
  const setSeen = (cls, a) => { try { localStorage.setItem(KEY(cls), JSON.stringify(a)); } catch (e) { } };
  const UNIT_NAMES = { 1: "1D Kinematics", 2: "Vectors and Projectile Motion", 3: "Forces and Newton's Laws" };

  window.HG_MC_VIEW = function (app, c, only, core) {   // core: #<cls>-midterm-test-core, no Advanced questions (Riley 12-14)
    const N = only ? ONLY_N : TOTAL, title = only ? `Unit ${only} Multiple Choice Practice` : core ? "Midterm Multiple Choice Practice: Midterm Level" : "Midterm Multiple Choice Practice";
    document.title = `${title} · ${c.name}`;
    let groups = [], flat = [];
    const draw = () => {
      const pool = BANK.filter(b => (c.id === "honors" ? ["b", "h", ...(core ? [] : ["hs"])] : ["b", ...(core ? [] : ["gs"])]).includes(b.lv) && inPool(c.id, b) && (!only || (b.u === only && !CALC.has(BID(b))))).map(b => b.id);
      const all = getSeen(c.id);
      let seen = all.filter(id => pool.includes(id));
      if (pool.length - seen.length < N) seen = [];   // used up the bank: start over
      groups = buildTest(c.id, seen, only, core);
      setSeen(c.id, [...new Set([...all.filter(id => !pool.includes(id)), ...seen, ...groups.map(gp => gp.id)])]);
      flat = []; groups.forEach(gp => gp.qs.forEach(q => flat.push({ ...q, u: gp.u, id: gp.id })));
      let n = 0;
      const qHtml = (q, i) => `<div class="part mc" data-i="${i}"><p class="mcstem"><b>${i + 1}.</b> ${mark(q.lvl)} ${math(q.q)}</p>
        <div class="opts${q.graphs ? " graphs" : q.ch.every(o => o.length <= 14) ? " row" : ""}">${q.ch.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span class="ltr">${"ABCDE"[k]}</span><span>${q.graphs ? o : math(o)}</span></label>`).join("")}</div>
        <div class="why" hidden></div></div>`;
      const body = groups.map(gp => {
        const first = n, html = gp.qs.map(q => qHtml(q, n++)).join("");
        const range = gp.qs.length > 1 ? `questions ${first + 1}-${n}` : `question ${first + 1}`;
        const lead = gp.lead ? `<p class="mclead">${math(esc(gp.lead))} for ${range}.</p>` : gp.fig && gp.qs.length > 1 ? `<p class="mclead">Use the figure for ${range}.</p>` : "";
        return gp.fig || gp.qs.length > 1 ? `<div class="mcgroup">${lead}<div class="mcbody"><div>${html}</div>${gp.fig ? `<div class="mcfig">${gp.fig}</div>` : ""}</div></div>` : html;
      }).join("");
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › ${only ? `<a href="#${c.id}-unit-${only}">Unit ${only}</a>` : `<a href="#${c.id}-midterm">Midterm Review</a>`} › Multiple Choice Practice</p>
        <h1>${title}</h1>
        <p class="sub">${only ? `${N} quick questions on Unit ${only}: ${UNIT_NAMES[only]}, like the multiple choice on the unit test.` : `${N} questions from Units 1 to 3, like the multiple choice on the midterm.`} ${core ? `Each question shows its difficulty: ${mark(1)} Basic or ${mark(2)} Target. This version leaves out the ${mark(3)} Advanced questions, so every question is at the level of the real midterm. Ready for more? Try the <a href="#${c.id}-midterm-test">version with Advanced questions</a>.` : `Each question shows its difficulty: ${mark(1)} Basic, ${mark(2)} Target, ${mark(3)} Advanced. Advanced questions are harder than the real ${only ? "test" : "midterm"} on purpose, like warming up with a weighted bat, so the real one feels easier.${only ? "" : ` Want only midterm-level questions? Try the <a href="#${c.id}-midterm-test-core">Midterm Level version</a>.`}`} Use your equation sheet and a calculator. Flag any question you want to come back to, and press Submit at the end. Take it again for new questions.</p>
        <div class="ptimer"></div>
        <div class="mctest prob">${body}</div>
        <div class="tmres-src tmpost"><p class="btns"><span class="score" aria-live="polite"></span> <button data-a="new">New test</button></p>
        <div class="pttime-slot"></div><div class="unitscore"></div></div>`;
      app.querySelector('[data-a="new"]').onclick = () => { draw(); window.scrollTo(0, 0); };
      const res = app.querySelector(".tmres-src");
      window.TESTMODE.attach({ nolist: true, host: app.querySelector(".mctest"), pages: [...app.querySelectorAll(".part[data-i]")], title, results: res,
        answered: k => !!app.querySelector(`.part[data-i="${k}"] input:checked`), submit: check });
      // Riley 12-15: optional timer, so students see how the time limit affects them. At time-up we keep a copy of their
      // answers; at Submit the results show the score they would have had if they had stopped there.
      snap = null;
      const picks = () => flat.map((q, i) => { const pk = app.querySelector(`.part[data-i="${i}"] input:checked`); return pk ? +pk.value : null; });
      timer = window.PTIMER ? PTIMER.mount(app.querySelector(".ptimer"), { mode: "test", minutes: only ? [15, 18, 20] : [40, 45], def: only ? 18 : 45,
        real: only ? "About 18 minutes for 10 questions, the same pace as the real midterm." : "The real midterm gives about 40 to 45 minutes for the 25 multiple choice questions.",
        progress: () => [picks().filter(v => v !== null).length, flat.length], onTimeUp: () => { snap = picks(); } }) : null;
    };
    let timer = null, snap = null;
    function moreLike(host, q0) {
      const tpl = BANK.find(b => b.id === q0.id); let m = null;
      for (let k = 0; k < 8 && !m; k++) m = tpl.make();
      if (!m) return;
      const q = orderQ({ ...(m.qs[q0.qi] || m.qs[0]) }); q.id = q0.id;
      const nm = "mlt" + Math.random().toString(36).slice(2, 8);
      host.innerHTML = `<div class="mltq">${m.fig ? `<div class="mltfig">${m.fig}</div>` : ""}${m.lead ? `<p class="mclead">${math(esc(m.lead))}.</p>` : ""}<p class="mcstem">${math(q.q)}</p>
        <div class="opts${q.graphs ? " graphs" : q.ch.every(o => o.length <= 14) ? " row" : ""}">${q.ch.map((o, k) => `<label class="opt"><input type="radio" name="${nm}" value="${k}"><span class="ltr">${"ABCDE"[k]}</span><span>${q.graphs ? o : math(o)}</span></label>`).join("")}</div>
        <p class="morebtns"><button type="button" class="chk">Check</button></p><div class="why" hidden></div></div>`;
      host.querySelector(".chk").onclick = () => {
        const pk = host.querySelector("input:checked"); if (!pk) return;
        const good = +pk.value === q.ans, w = host.querySelector(".why"); w.hidden = false;
        host.querySelectorAll(".opt").forEach((o, k) => { o.classList.toggle("right", k === q.ans); o.classList.toggle("wrong", k === +pk.value && !good); });
        w.innerHTML = `<b class="${good ? "ok" : "no"}">${good ? "✓ Correct." : `✗ Your answer: ${"ABCDE"[+pk.value]}. The answer is ${"ABCDE"[q.ans]}.`}</b> ` + (q.sol ? solHtml(q.sol) : chainHtml(q, good ? -1 : +pk.value) || math(q.why || "")) +
          `<p class="morebtns"><button type="button" class="more">Another one</button></p>`;
        w.querySelector(".more").onclick = () => moreLike(host, q0);
      };
    }
    function check() {
      const by = {}; let ok = 0;
      const marks = [];
      flat.forEach((q, i) => {
        const box = app.querySelector(`.part[data-i="${i}"]`), pk = box.querySelector("input:checked"), good = pk && +pk.value === q.ans;
        marks.push(!!good);
        box.querySelectorAll(".opt").forEach((o, k) => { o.classList.toggle("right", k === q.ans); o.classList.toggle("wrong", !!pk && k === +pk.value && !good); });
        const w = box.querySelector(".why"); w.hidden = false;
        const head = `<b class="${good ? "ok" : "no"}">${good ? "✓ Correct." : pk ? `✗ Your answer: ${"ABCDE"[+pk.value]}. The answer is ${"ABCDE"[q.ans]}.` : `Not answered. The answer is ${"ABCDE"[q.ans]}.`}</b>`;
        w.innerHTML = head + " " + (q.sol ? solHtml(q.sol) : chainHtml(q, pk && !good ? +pk.value : -1) || math(q.why || ""));
        const [cn, cl, ord, sec, sl] = secOf(c.id, q.id, q.u);
        // Riley 12-12: "practice more like this" right under the answer: a fresh question of the same kind, checked on the spot
        w.insertAdjacentHTML("beforeend", `<p class="morebtns"><button type="button" class="more">More like this</button> <a href="#${cl}">${sec ? `${esc(sec)} practice` : "Unit practice"} ›</a></p><div class="mlt"></div>`);
        w.querySelector("button.more").onclick = () => moreLike(w.querySelector(".mlt"), q);
        const t = by[cn] = by[cn] || [0, 0, ord, cn, cl, sec, sl]; t[1]++; if (good) { t[0]++; ok++; }
      });
      app.querySelector(".score").textContent = `${ok} of ${flat.length} correct`;
      if (timer) app.querySelector(".pttime-slot").innerHTML = timer.submit(() => [snap ? flat.filter((q, i) => snap[i] === q.ans).length : 0, ok]);
      const rows = Object.values(by).sort((a, b) => a[2] - b[2]);
      app.querySelector(".unitscore").innerHTML = `<table class="uscore"><tr><th>Section</th><th>Correct</th><th></th></tr>${rows.map(([r, n, , cn, cl, sec, sl]) => `<tr><td>${sec ? `<a href="#${sl}">${sec}</a> ` : ""}${esc(cn)}</td><td class="nowrap">${r} of ${n}</td><td>${r < n ? `<a href="#${cl}">Practice</a>` : "✓"}</td></tr>`).join("")}</table>`;
      return marks;
    }
    draw();
  };
  window.HG_MC_BANK = { BANK, buildTest, QUOTA, solHtml };
})();
