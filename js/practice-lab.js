// Midterm Part II lab practical PRACTICE, online (Riley 12-13: "lets mockup online practice for this as well").
// Same 4 station themes and problem types as the paper Lab Practical Practice (midterm/lab-practical-practice/):
// a group's sample data (3 trials), derive, solve, then judge a check run. Riley 12-13: different experiments from the
// real stations, so students practice the moves, not the answers. Honors keys (...H) derive in symbols with typed
// expressions; general keys (...G) go one number at a time. Loaded after practice-derive.js; listed on #<cls>-midterm-lab.
(function () {
  const G = 9.8, S = window.SOL, D = window.DIAG, sb = D.sub;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 2) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const F = (v, dp) => Number(v).toFixed(dp);
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", N: "\\text{ N}", kg: "\\text{ kg}", cm: "\\text{ cm}", pct: "\\%" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, o = {}) => ({ type: "num", ask, sym, unit, value, ...o });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const expr = (ask, sym, tex, vars, f, u) => ({ type: "expr", ask, sym, tex, vars, f, u, hint: "Not quite. Check your equations and your algebra." });
  const B = "#1a4fb0";

  // symbols students can type (n = name, u = [kg, m, s], lo/hi = test range for checking)
  const vr = (n, tex, u, lo, hi, al) => ({ n, tex, u, lo, hi, al });
  const X = {
    d: vr("d", "d", [0, 1, 0], 0.5, 2), t: vr("t", "t", [0, 0, 1], 1, 5), T: vr("T", "T", [0, 0, 1], 3, 9), xi: vr("x_i", "x_i", [0, 1, 0], 0.1, 0.8, ["xi"]),
    x2: vr("x_2", "x_2", [0, 1, 0], 1.5, 3, ["x2"]), vA: vr("v_A", "v_A", [0, 1, -1], 0.2, 0.6, ["vA"]), vB: vr("v_B", "v_B", [0, 1, -1], 0.2, 0.6, ["vB"]), L: vr("L", "L", [0, 1, 0], 2, 4),
    t1: vr("t_1", "t_1", [0, 0, 1], 1, 2, ["t1"]), d1: vr("d_1", "d_1", [0, 1, 0], 0.5, 1, ["d1"]), d2: vr("d_2", "d_2", [0, 1, 0], 0.3, 1.6, ["d2"]),
    vg: vr("v_g", "v_g", [0, 1, -1], 1, 1.6, ["vg"]), v1: vr("v_1", "v_1", [0, 1, -1], 0.4, 0.9, ["v1"]), v2: vr("v_2", "v_2", [0, 1, -1], 1, 1.6, ["v2"]), a: vr("a", "a", [0, 1, -2], 0.5, 1.2),
    g: vr("g", "g", [0, 1, -2], 9.8, 9.8), h: vr("h", "h", [0, 1, 0], 0.8, 1.1), h2: vr("h_2", "h_2", [0, 1, 0], 0.3, 0.6, ["h2"]), hc: vr("h_c", "h_c", [0, 1, 0], 0.05, 0.3, ["hc"]),
    dx: vr("Δx", "\\Delta x", [0, 1, 0], 0.4, 1, ["dx", "Deltax"]), dx2: vr("Δx_2", "\\Delta x_2", [0, 1, 0], 0.6, 1.4, ["dx_2", "dx2", "Deltax2"]), vx: vr("v_x", "v_x", [0, 1, -1], 1.5, 2.8, ["vx"]),
    mc: vr("m_c", "m_c", [1, 0, 0], 0.25, 1, ["mc"]), mh: vr("m_h", "m_h", [1, 0, 0], 0.03, 0.15, ["mh"]), mX: vr("m_X", "m_X", [1, 0, 0], 0.2, 0.9, ["mX", "mx", "m_x"]),
  };

  // three trials whose average comes out exactly to avg (what a group would write down)
  const trials = (avg, dp, jit) => {
    const k = Math.pow(10, dp), r = v => Math.round(v * k) / k;
    const a = r(avg * (1 + (Math.random() * 2 - 1) * jit)), b = r(avg * (1 + (Math.random() * 2 - 1) * jit));
    const c = r(3 * avg - a - b);
    return [a, b, c].map(v => F(v, dp));
  };
  const dtable = rows => `<table class="ldata"><tr><th>Trial</th><th>1</th><th>2</th><th>3</th></tr>${rows.map(([lab, vals]) =>
    `<tr><th>${lab}</th>${vals.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</table>`;
  const avgLines = (sym, vals, avg, u) => S.lines([`${sym} = \\dfrac{${vals.join(" + ")}}{3}`, `${sym} = ${avg}${u}`]);

  // ---------- small svg helpers (same look as the other practice diagrams) ----------
  const svg = (body, w = 270, h = 150) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ahl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${B}"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.c ? ` fill="${o.c}"` : ""} font-size="${o.s || 12}"${o.i ? ' font-style="italic"' : ""}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ""}>${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.ar ? ' marker-end="url(#ahl)"' : ""}/>`;
  // Riley 12-10: a distance is a dimension line with end bars; arrows only for velocity, force, or + direction
  const dimL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 5, ny = (x2 - x1) / L * 5;
    return `<g stroke="#555" stroke-width="1.2"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}"/><line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}"/></g>`; };
  const sub = (b, s) => `${b}<tspan baseline-shift="sub" font-size="9">${s}</tspan>`;
  const buggy = (x, y, lab) => `<rect x="${x}" y="${y - 16}" width="34" height="13" rx="3" fill="#f2e6cf" stroke="#000" stroke-width="1.3"/><circle cx="${x + 8}" cy="${y - 2}" r="3.5" fill="#333"/><circle cx="${x + 26}" cy="${y - 2}" r="3.5" fill="#333"/>${tx(x + 17, y - 6, lab, { s: 10 })}`;
  // ramp from (20, 30) down to (250, 120); s = 0..1 along it
  const RA = [20, 32], RB = [250, 122], ang = Math.atan2(RB[1] - RA[1], RB[0] - RA[0]), deg = ang * 180 / Math.PI;
  const at = (s, off = 0) => [RA[0] + (RB[0] - RA[0]) * s + Math.sin(ang) * off, RA[1] + (RB[1] - RA[1]) * s - Math.cos(ang) * off];
  const ramp = () => `<polygon points="${RA[0]},${RA[1]} ${RB[0]},${RB[1]} ${RA[0]},${RB[1]}" fill="#eee" stroke="#000" stroke-width="1.5"/>`;
  const cartOn = s => { const [x, y] = at(s); return `<g transform="rotate(${deg} ${x} ${y})"><rect x="${x - 15}" y="${y - 15}" width="30" height="11" rx="2" fill="#f2e6cf" stroke="#000" stroke-width="1.3"/><circle cx="${x - 9}" cy="${y - 3}" r="3" fill="#333"/><circle cx="${x + 9}" cy="${y - 3}" r="3" fill="#333"/></g>`; };
  const gate = (s, lab) => { const [x, y] = at(s); return `<g transform="rotate(${deg} ${x} ${y})"><path d="M${x - 6},${y} L${x - 6},${y - 30} L${x + 6},${y - 30} L${x + 6},${y}" fill="none" stroke="#7a3fa0" stroke-width="2.5"/></g>${lab ? tx(x + 8, y - 34, lab, { s: 10, c: "#7a3fa0" }) : ""}`; };
  const rampDim = (s1, s2, lab, off = 18) => { const [x1, y1] = at(s1, -off), [x2, y2] = at(s2, -off); return dimL(x1, y1, x2, y2) + tx((x1 + x2) / 2 + 8, (y1 + y2) / 2 + 16, lab, { i: 1, s: 12 }); };
  const table = (h, legs = true) => `<rect x="10" y="${h}" width="100" height="7" fill="#ddd" stroke="#000"/>${legs ? ln(20, h + 7, 20, 140, { w: 3 }) + ln(100, h + 7, 100, 140, { w: 3 }) : ""}` + ln(5, 140, 265, 140, { w: 2 });
  const fig = (...figs) => `<div class="sfig">${figs.map(([s, cap]) => `<figure>${s}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;

  // ---------- the check run (Riley's process step 5: ONE check run, how far off, physical reason for a miss) ----------
  // kind "pct": percent off; kind "cm": how far off in cm. Returns { parts, steps } to add after the solve parts.
  function checkRun({ j0, pred, predTex, actual, unit, kind, limit, what, reasons }) {
    const off = kind === "pct" ? Math.abs(pred - actual) / actual * 100 : Math.abs(pred - actual) * 100;
    const hit = off <= limit;
    const lim = kind === "pct" ? `within ${limit}%` : `within ${limit} cm`;
    const parts = [kind === "pct" ? num(`Calculate the percent off between your prediction and the check run`, "\\text{Percent off}", U.pct, off, { abs: 0.4 })
      : num(`Calculate how far off your prediction was`, "\\text{How far off}", U.cm, off, { abs: 0.4 }),
      choice(`Did the prediction hit the target (${lim})?`, ["Yes", "No"], hit ? 0 : 1)];
    if (!hit) parts.push(choice("Give the best physical reason for the miss", reasons.map(r => r[0]), 0));
    const order = hit ? null : reasons.map((r, i) => i).sort(() => Math.random() - 0.5);
    if (order) { const pt = parts[2]; pt.options = order.map(i => reasons[i][0]); pt.answer = order.indexOf(0); }
    const steps = [S.part(j0, "Check run"),
      kind === "pct" ? S.say("Percent off compares the prediction with the measured value:") : S.say("How far off is the gap between the prediction and where it really went:"),
      kind === "pct" ? S.lines([`\\text{Percent off} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{actual}} \\times 100`, `\\text{Percent off} = \\dfrac{|${predTex} - ${actual}|}{${actual}} \\times 100`, `\\text{Percent off} = ${sf(off)}\\%`])
        : S.lines([`\\text{How far off} = |${predTex} - ${actual}|\\text{ m}`, `\\text{How far off} = ${sf(off)}\\text{ cm}`]),
      S.part(j0 + 1, "Hit the target?"),
      S.say(hit ? `${sf(off)}${kind === "pct" ? "%" : " cm"} is ${lim}, so yes, it hit the target.` : `${sf(off)}${kind === "pct" ? "%" : " cm"} is more than ${limit}${kind === "pct" ? "%" : " cm"}, so no, it missed.`)];
    if (!hit) steps.push(S.part(j0 + 2, "Physical reason"), S.say(reasons[0][1]));
    return { parts, steps, hit, off, what };
  }

  // =============== 1. Constant velocity ===============
  // 1A. Velocity from timing data, then predict a position
  function labPos(H) {
    const d = pick([1.00, 1.20, 1.50, 2.00]), t = rnd(2.5, 5, 2), v = d / t, xi = rnd(0.2, 0.8, 1), T = pick([4.0, 5.0, 6.0, 8.0]), xf = v * T + xi;
    if (xf > 4.5) return labPos(H);
    const tr = trials(t, 2, 0.012);
    const who = pick(["A toy car rolls", "Mr. Jantz's buggy drives", "Margot's wind-up car rolls"]);
    const intro = `${who} at a steady speed. A group timed it over a distance $d = ${F(d, 2)}\\text{ m}$ (3 trials, table). In a new run it starts at $x_i = ${F(xi, 2)}\\text{ m}$ when the stopwatch starts. Where is it at time $T = ${F(T, 1)}\\text{ s}$?`;
    const diagram = dtable([[`Time to go <i>d</i> (s)`, tr]]);
    const avg = [S.part(0, "Average time"), avgLines("t", tr, F(t, 2), U.s)];
    if (!H) return {
      title: "Calculate velocity from timing data, then predict a position", intro, diagram,
      parts: [num("Calculate the average time", "t", U.s, t), num("Calculate the velocity", "v", U.ms, v), num("Calculate the position at time $T$", "x_f", U.m, xf)],
      steps: [...avg, S.part(1, "Velocity"), S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"),
        S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${F(t, 2)}}`, `v = ${q(v, U.ms)}`]),
        S.part(2, "Predict the position"), S.say("Same equation, new run. Substitute the velocity:"),
        S.lines([`x_f = vT + x_i`, `x_f = (${sf(v)})(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
    };
    return {
      title: "Calculate velocity from timing data, then predict a position", intro, diagram,
      parts: [expr("Derive an expression for the position ($x_f$) at time $T$ in terms of $d$, the average time ($t$), $T$, and $x_i$ only", "x_f", "\\dfrac{d}{t}T + x_i", [X.d, X.t, X.T, X.xi], x => x.d / x.t * x.T + x["x_i"], [0, 1, 0]),
        num("Solve for the position at time $T$", "x_f", U.m, xf)],
      steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_f = vT + x_i`]),
        S.say("The timed trials give the velocity. Substitute $v = \\dfrac{d}{t}$:"), S.lines([`x_f = \\dfrac{d}{t}T + x_i`]),
        S.part(1, "Solve"), S.say("The average time first:"), S.lines([`t = \\dfrac{${tr.join(" + ")}}{3}`, `t = ${F(t, 2)}\\text{ s}`]),
        S.lines([`x_f = \\dfrac{${F(d, 2)}}{${F(t, 2)}}(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
    };
  }

  // 1B. Predict the time to reach a spot
  function labTime(H) {
    const d = pick([1.00, 1.50, 2.00]), t = rnd(3, 6, 2), v = d / t, xi = rnd(0.2, 0.6, 1), x2 = rnd(1.8, 3.2, 1), t2 = (x2 - xi) / v;
    if (t2 > 20) return labTime(H);
    const tr = trials(t, 2, 0.012);
    const intro = `A buggy was timed over a distance $d = ${F(d, 2)}\\text{ m}$ (3 trials, table). In a new run it starts at $x_i = ${F(xi, 2)}\\text{ m}$. How long does it take to reach the target spot, $x_2 = ${F(x2, 2)}\\text{ m}$?`;
    const diagram = dtable([[`Time to go <i>d</i> (s)`, tr]]);
    if (!H) return {
      title: "Predict the time to reach a spot", intro, diagram,
      parts: [num("Calculate the buggy's velocity", "v", U.ms, v), num("Calculate the time to reach the target spot", "t_2", U.s, t2)],
      steps: [S.part(0, "Velocity"), S.say("Average the trials first:"), S.lines([`t = \\dfrac{${tr.join(" + ")}}{3}`, `t = ${F(t, 2)}\\text{ s}`]),
        S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"),
        S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${F(t, 2)}}`, `v = ${q(v, U.ms)}`]),
        S.part(1, "Predict the time"), S.say("Same equation for the new run. It ends at the target spot:"),
        S.lines([`x_2 = vt_2 + x_i`, `t_2 = \\dfrac{x_2 - x_i}{v}`, `t_2 = \\dfrac{${F(x2, 2)} - ${F(xi, 2)}}{${sf(v)}}`, `t_2 = ${q(t2, U.s)}`])],
    };
    return {
      title: "Predict the time to reach a spot", intro, diagram,
      parts: [expr("Derive an expression for the time to reach the target spot ($t_2$) in terms of $x_2$, $x_i$, $d$, and the average time ($t$) only", "t_2", "\\dfrac{t(x_2 - x_i)}{d}", [X.x2, X.xi, X.d, X.t], x => x.t * (x["x_2"] - x["x_i"]) / x.d, [0, 0, 1]),
        num("Solve for the time to reach the target spot", "t_2", U.s, t2)],
      steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_2 = vt_2 + x_i`]),
        S.say("Substitute $v = \\dfrac{d}{t}$ from the timed trials, then solve for $t_2$:"), S.lines([`x_2 = \\dfrac{d}{t}t_2 + x_i`, `t_2 = \\dfrac{t(x_2 - x_i)}{d}`]),
        S.part(1, "Solve"), S.say("The average time first:"), S.lines([`t = \\dfrac{${tr.join(" + ")}}{3}`, `t = ${F(t, 2)}\\text{ s}`]),
        S.lines([`t_2 = \\dfrac{(${F(t, 2)})(${F(x2, 2)} - ${F(xi, 2)})}{${F(d, 2)}}`, `t_2 = ${q(t2, U.s)}`])],
    };
  }

  // 1C. Predict where two objects meet (check run: within 10 cm)
  function labMeet(H) {
    const L = pick([2.40, 2.80, 3.00, 3.20]), d = 1.00, tA = rnd(2.2, 3.0, 2), tB = rnd(2.8, 4.0, 2), vA = d / tA, vB = d / tB;
    const t = L / (vA + vB), xm = vA * t;
    const actual = +(xm + (Math.random() < 0.5 ? -1 : 1) * rnd(0.01, 0.07, 2)).toFixed(2);
    const trA = trials(tA, 2, 0.012), trB = trials(tB, 2, 0.012);
    const intro = `Buggy A starts at $x = 0$ and drives in the + direction. At the same moment, Buggy B starts at $x = L = ${F(L, 2)}\\text{ m}$ and drives in the − direction. A group timed each buggy over $d = ${F(d, 2)}\\text{ m}$ (3 trials, table). In the check run the buggies met at $${F(actual, 2)}\\text{ m}$. The target: within 10 cm.`;
    const diagram = svg(ln(10, 80, 260, 80, { w: 2 }) + buggy(20, 79, "A") + buggy(216, 79, "B") + ln(56, 58, 86, 58, { c: B, ar: 1, w: 2 }) + tx(71, 52, sub("v", "A"), { c: B, i: 1, s: 11 }) +
      ln(214, 58, 184, 58, { c: B, ar: 1, w: 2 }) + tx(199, 52, sub("v", "B"), { c: B, i: 1, s: 11 }) + dimL(37, 100, 233, 100) + tx(135, 116, "L", { i: 1 }) + tx(37, 132, "x = 0", { s: 10 }), 270, 140) +
      dtable([[`A: time to go <i>d</i> (s)`, trA], [`B: time to go <i>d</i> (s)`, trB]]);
    const speeds = [S.part(0, "Speed of buggy A"), S.say("Average A's trials, then start from $x_f = vt + x_i$ over the distance $d$:"),
      S.lines([`t_A = \\dfrac{${trA.join(" + ")}}{3}`, `t_A = ${F(tA, 2)}\\text{ s}`, `v_A = \\dfrac{d}{t_A}`, `v_A = \\dfrac{${F(d, 2)}}{${F(tA, 2)}}`, `v_A = ${q(vA, U.ms)}`]),
      S.part(1, "Speed of buggy B"), S.lines([`t_B = \\dfrac{${trB.join(" + ")}}{3}`, `t_B = ${F(tB, 2)}\\text{ s}`, `v_B = \\dfrac{d}{t_B}`, `v_B = \\dfrac{${F(d, 2)}}{${F(tB, 2)}}`, `v_B = ${q(vB, U.ms)}`])];
    const meetEq = [S.say("Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when $x_A = x_B$:"),
      S.lines([`x_A = v_A t + 0`, `x_B = -v_B t + L`, `v_A t = -v_B t + L`, `t = \\dfrac{L}{v_A + v_B}`])];
    const chk = checkRun({ j0: H ? 4 : 4, pred: xm, predTex: sf(xm), actual: F(actual, 2), kind: "cm", limit: 10 });
    if (!H) return {
      title: "Predict where two objects meet", intro, diagram,
      parts: [num("Calculate buggy A's speed", "v_A", U.ms, vA), num("Calculate buggy B's speed", "v_B", U.ms, vB), num("Calculate when the buggies meet", "t", U.s, t), num("Calculate where the buggies meet", "x_{meet}", U.m, xm), ...chk.parts],
      steps: [...speeds, S.part(2, "When do they meet?"), ...meetEq, S.lines([`t = \\dfrac{${F(L, 2)}}{${sf(vA)} + ${sf(vB)}}`, `t = ${q(t, U.s)}`]),
        S.part(3, "Where do they meet?"), S.say("Put the time into buggy A's equation:"), S.lines([`x_{meet} = v_A t`, `x_{meet} = (${sf(vA)})(${sf(t)})`, `x_{meet} = ${q(xm, U.m)}`]), ...chk.steps],
    };
    return {
      title: "Predict where two objects meet", intro, diagram,
      parts: [num("Calculate buggy A's speed", "v_A", U.ms, vA), num("Calculate buggy B's speed", "v_B", U.ms, vB),
        expr("Derive an expression for where the buggies meet ($x_{meet}$) in terms of $v_A$, $v_B$, and $L$ only", "x_{meet}", "\\dfrac{v_A L}{v_A + v_B}", [X.vA, X.vB, X.L], x => x["v_A"] * x.L / (x["v_A"] + x["v_B"]), [0, 1, 0]),
        num("Solve for where the buggies meet", "x_{meet}", U.m, xm), ...chk.parts],
      steps: [...speeds, S.part(2, "Derive"), ...meetEq, S.say("Substitute the time into buggy A's equation:"), S.lines([`x_{meet} = v_A t`, `x_{meet} = \\dfrac{v_A L}{v_A + v_B}`]),
        S.part(3, "Solve"), S.lines([`x_{meet} = \\dfrac{(${sf(vA)})(${F(L, 2)})}{${sf(vA)} + ${sf(vB)}}`, `x_{meet} = ${q(xm, U.m)}`]), ...chk.steps],
    };
  }

  // =============== 2. Constant acceleration ===============
  // 2A. Acceleration from rest using a distance and a time, then predict a new time
  function labRamp(H) {
    const d1 = pick([0.60, 0.80, 1.00]), d2 = pick([1.20, 1.40, 1.60]), t1 = rnd(1.2, 2.0, 2);
    const a = 2 * d1 / (t1 * t1), t2 = Math.sqrt(2 * d2 / a), vf = a * t2;
    const tr = trials(t1, 2, 0.015);
    const intro = `A cart is released from rest at the top of a ramp. A group timed it from release to the $d_1 = ${F(d1, 2)}\\text{ m}$ mark (3 trials, table). Predict the time to the $d_2 = ${F(d2, 2)}\\text{ m}$ mark.`;
    const diagram = svg(ramp() + cartOn(0.12) + rampDim(0.12, 0.12 + 0.8 * d1 / 1.7, sub("d", "1"), 16) + rampDim(0.12, 0.12 + 0.8 * d2 / 1.7, sub("d", "2"), 34), 270, 135) +
      dtable([[`Time to <i>d</i><sub>1</sub> (s)`, tr]]);
    const aLines = [S.say("Start from the position equation. From rest, so $v_i = 0$:"), S.lines([`x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `d_1 = \\tfrac{1}{2}at_1^2`, `a = \\dfrac{2d_1}{t_1^2}`])];
    const avg = [S.say("Average the trials:"), S.lines([`t_1 = \\dfrac{${tr.join(" + ")}}{3}`, `t_1 = ${F(t1, 2)}\\text{ s}`])];
    if (!H) return {
      title: "Calculate the acceleration from rest, then predict a new time", intro, diagram,
      parts: [num("Calculate the cart's acceleration", "a", U.ms2, a), num("Calculate the time to roll from rest to the $d_2$ mark", "t_2", U.s, t2), num("Calculate the cart's speed at the $d_2$ mark", "v_f", U.ms, vf)],
      steps: [S.part(0, "Acceleration"), ...avg, ...aLines, S.lines([`a = \\dfrac{2(${F(d1, 2)})}{(${F(t1, 2)})^2}`, `a = ${q(a, U.ms2)}`]),
        S.part(1, "Predict the time"), S.say("Same acceleration, from rest to the $d_2$ mark:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`, `t_2 = \\sqrt{\\dfrac{2(${F(d2, 2)})}{${sf(a)}}}`, `t_2 = ${q(t2, U.s)}`]),
        S.part(2, "Speed at the mark"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `v_f = (${sf(a)})(${sf(t2)}) + 0`, `v_f = ${q(vf, U.ms)}`])],
    };
    return {
      title: "Calculate the acceleration from rest, then predict a new time", intro, diagram,
      parts: [expr("Derive an expression for the time to the $d_2$ mark ($t_2$) in terms of $d_1$, $d_2$, and the average time ($t_1$) only", "t_2", "t_1\\sqrt{\\dfrac{d_2}{d_1}}", [X.t1, X.d1, X.d2], x => x["t_1"] * Math.sqrt(x["d_2"] / x["d_1"]), [0, 0, 1]),
        num("Solve for the time to the $d_2$ mark", "t_2", U.s, t2),
        expr("Derive an expression for the cart's speed at the $d_2$ mark ($v_f$) in terms of $d_1$, $d_2$, and $t_1$ only", "v_f", "\\dfrac{2\\sqrt{d_1 d_2}}{t_1}", [X.t1, X.d1, X.d2], x => 2 * Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], [0, 1, -1]),
        num("Solve for the speed at the $d_2$ mark", "v_f", U.ms, vf)],
      steps: [S.part(0, "Derive"), ...aLines, S.say("Same acceleration on the run to $d_2$:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`]),
        S.say("Substitute $a = \\dfrac{2d_1}{t_1^2}$:"), S.lines([`t_2 = \\sqrt{\\dfrac{2d_2 t_1^2}{2d_1}}`, `t_2 = t_1\\sqrt{\\dfrac{d_2}{d_1}}`]),
        S.part(1, "Solve"), ...avg, S.lines([`t_2 = (${F(t1, 2)})\\sqrt{\\dfrac{${F(d2, 2)}}{${F(d1, 2)}}}`, `t_2 = ${q(t2, U.s)}`]),
        S.part(2, "Derive"), S.say("Start from the velocity equation, then substitute $a$ and $t_2$:"), S.lines([`v_f = at_2 + v_i`, `v_f = \\dfrac{2d_1}{t_1^2}\\cdot t_1\\sqrt{\\dfrac{d_2}{d_1}}`, `v_f = \\dfrac{2\\sqrt{d_1 d_2}}{t_1}`]),
        S.part(3, "Solve"), S.lines([`v_f = \\dfrac{2\\sqrt{(${F(d1, 2)})(${F(d2, 2)})}}{${F(t1, 2)}}`, `v_f = ${q(vf, U.ms)}`])],
    };
  }

  // 2B. Acceleration from a measured speed, then predict a new speed (check run: within 10%)
  function labGate(H) {
    const d = pick([1.00, 1.20, 1.40]), d2 = pick([0.40, 0.50, 0.60]), vg = rnd(1.0, 1.6, 2), a = vg * vg / (2 * d), v2 = vg * Math.sqrt(d2 / d);
    const actual = +(v2 * (1 + (Math.random() < 0.5 ? -1 : 1) * rnd(0.01, 0.06, 3))).toFixed(2);
    const tr = trials(vg, 2, 0.015);
    const intro = `A cart rolls from rest a distance $d = ${F(d, 2)}\\text{ m}$ down a ramp and through a photogate, which reads its speed (3 trials, table). For the check run, it is released from rest $d_2 = ${F(d2, 2)}\\text{ m}$ above the gate instead, and the gate reads $${F(actual, 2)}\\text{ m/s}$. The target: within 10%.`;
    const diagram = svg(ramp() + cartOn(0.12) + gate(0.78, "photogate") + rampDim(0.12, 0.78, "d", 16), 270, 135) + dtable([[`Gate speed (m/s)`, tr]]);
    const avg = [S.say("Average the trials:"), S.lines([`v_g = \\dfrac{${tr.join(" + ")}}{3}`, `v_g = ${F(vg, 2)}\\text{ m/s}`])];
    const chk = checkRun({ j0: 2, pred: v2, predTex: sf(v2), actual: F(actual, 2), kind: "pct", limit: 10 });
    if (!H) return {
      title: "Calculate the acceleration from a measured speed, then predict a new speed", intro, diagram,
      parts: [num("Calculate the cart's acceleration", "a", U.ms2, a), num("Calculate the gate speed when it is released from $d_2$", "v_2", U.ms, v2), ...chk.parts],
      steps: [S.part(0, "Acceleration"), ...avg, S.say("No time is given, so start from the $v^2$ equation. From rest:"),
        S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_g^2 = 0 + 2ad`, `a = \\dfrac{v_g^2}{2d}`, `a = \\dfrac{(${F(vg, 2)})^2}{2(${F(d, 2)})}`, `a = ${q(a, U.ms2)}`]),
        S.part(1, "Predict the new gate speed"), S.say("Same ramp, same acceleration, new distance:"),
        S.lines([`v_2^2 = 0 + 2ad_2`, `v_2 = \\sqrt{2ad_2}`, `v_2 = \\sqrt{2(${sf(a)})(${F(d2, 2)})}`, `v_2 = ${q(v2, U.ms)}`]), ...chk.steps],
    };
    return {
      title: "Calculate the acceleration from a measured speed, then predict a new speed", intro, diagram,
      parts: [expr("Derive an expression for the new gate speed ($v_2$) in terms of the average gate speed ($v_g$), $d$, and $d_2$ only", "v_2", "v_g\\sqrt{\\dfrac{d_2}{d}}", [X.vg, X.d, X.d2], x => x["v_g"] * Math.sqrt(x["d_2"] / x.d), [0, 1, -1]),
        num("Solve for the new gate speed", "v_2", U.ms, v2), ...chk.parts],
      steps: [S.part(0, "Derive"), S.say("No time is given, so start from the $v^2$ equation. The first runs give $a$ (from rest):"),
        S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_g^2 = 2ad`, `a = \\dfrac{v_g^2}{2d}`]),
        S.say("Same acceleration on the check run. Substitute $a$:"), S.lines([`v_2^2 = 2ad_2`, `v_2^2 = \\dfrac{v_g^2 d_2}{d}`, `v_2 = v_g\\sqrt{\\dfrac{d_2}{d}}`]),
        S.part(1, "Solve"), ...avg, S.lines([`v_2 = (${F(vg, 2)})\\sqrt{\\dfrac{${F(d2, 2)}}{${F(d, 2)}}}`, `v_2 = ${q(v2, U.ms)}`]), ...chk.steps],
    };
  }

  // 2C. Speed and time between two points (not from rest)
  function labTwoGates(H) {
    const v1 = rnd(0.4, 0.9, 2), a = rnd(0.5, 1.2, 2), d = pick([0.80, 1.00, 1.20]), v2 = Math.sqrt(v1 * v1 + 2 * a * d), t = 2 * d / (v1 + v2);
    const intro = `A cart rolling down a ramp passes photogate 1 at $v_1 = ${F(v1, 2)}\\text{ m/s}$. The Smart Cart reads its acceleration, $a = ${F(a, 2)}\\text{ m/s}^2$. Photogate 2 is $d = ${F(d, 2)}\\text{ m}$ farther down the ramp.`;
    const diagram = svg(ramp() + cartOn(0.14) + gate(0.3, "1") + gate(0.82, "2") + rampDim(0.3, 0.82, "d", 16), 270, 135);
    if (!H) return {
      title: "Calculate the speed and time between two points (not from rest)", intro, diagram,
      parts: [num("Calculate the speed at photogate 2", "v_2", U.ms, v2), num("Calculate the time to go from photogate 1 to photogate 2", "t", U.s, t)],
      steps: [S.part(0, "Speed at photogate 2"), S.say("No time is given, so start from the $v^2$ equation. This time $v_i$ is not zero:"),
        S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_2^2 = v_1^2 + 2ad`, `v_2 = \\sqrt{v_1^2 + 2ad}`, `v_2 = \\sqrt{(${F(v1, 2)})^2 + 2(${F(a, 2)})(${F(d, 2)})}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(1, "Time between the gates"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `t = \\dfrac{v_2 - v_1}{a}`, `t = \\dfrac{${sf(v2)} - ${F(v1, 2)}}{${F(a, 2)}}`, `t = ${q(t, U.s)}`])],
    };
    return {
      title: "Calculate the speed and time between two points (not from rest)", intro, diagram,
      parts: [expr("Derive an expression for the speed at photogate 2 ($v_2$) in terms of $v_1$, $a$, and $d$", "v_2", "\\sqrt{v_1^2 + 2ad}", [X.v1, X.a, X.d], x => Math.sqrt(x["v_1"] * x["v_1"] + 2 * x.a * x.d), [0, 1, -1]),
        num("Solve for the speed at photogate 2", "v_2", U.ms, v2),
        expr("Derive an expression for the time between the gates ($t$) in terms of $v_1$, $v_2$, and $d$ only", "t", "\\dfrac{2d}{v_1 + v_2}", [X.v1, X.v2, X.d], x => 2 * x.d / (x["v_1"] + x["v_2"]), [0, 0, 1]),
        num("Solve for the time between the gates", "t", U.s, t)],
      steps: [S.part(0, "Derive"), S.say("No time is given, so start from the $v^2$ equation. This time $v_i$ is not zero:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_2^2 = v_1^2 + 2ad`, `v_2 = \\sqrt{v_1^2 + 2ad}`]),
        S.part(1, "Solve"), S.lines([`v_2 = \\sqrt{(${F(v1, 2)})^2 + 2(${F(a, 2)})(${F(d, 2)})}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(2, "Derive"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `t = \\dfrac{v_2 - v_1}{a}`]),
        S.say("Eliminate $a$ with (a): $a = \\dfrac{v_2^2 - v_1^2}{2d}$. Then factor $v_2^2 - v_1^2 = (v_2 - v_1)(v_2 + v_1)$:"), S.lines([`t = \\dfrac{2d(v_2 - v_1)}{v_2^2 - v_1^2}`, `t = \\dfrac{2d}{v_1 + v_2}`]),
        S.part(3, "Solve"), S.lines([`t = \\dfrac{2(${F(d, 2)})}{${F(v1, 2)} + ${sf(v2)}}`, `t = ${q(t, U.s)}`])],
    };
  }

  // =============== 3. Projectiles ===============
  const tableFig = (lab2, cup) => svg(table(40) + `<circle cx="104" cy="33" r="6" fill="#c0392b" stroke="#000"/>` + `<path d="M110,34 Q190,40 ${cup ? 222 : 232},${cup ? 112 : 138}" fill="none" stroke="#888" stroke-dasharray="4 3"/>` +
    dimL(128, 40, 128, 140) + tx(138, 95, "h", { i: 1, a: "start" }) +
    (cup ? `<path d="M210,112 L214,140 L232,140 L236,112 Z" fill="#fff" stroke="#000" stroke-width="1.5"/>` + dimL(250, 112, 250, 140) + tx(256, 130, sub("h", "c"), { i: 1, a: "start", s: 11 }) : "") +
    dimL(110, 148, cup ? 223 : 232, 148) + tx(cup ? 166 : 171, 146 + 16, lab2, { i: 1 }), 270, 168);

  // 3A. Launch speed from where a ball lands
  function labTable(H) {
    const h = pick([0.800, 0.850, 0.900, 0.950, 1.000]), vx0 = rnd(1.0, 1.8, 2), dx = +(vx0 * Math.sqrt(2 * h / G)).toFixed(3);
    const t = Math.sqrt(2 * h / G), vx = dx / t, h2 = pick([0.400, 0.450, 0.500, 0.550]), t2 = Math.sqrt(2 * h2 / G), dx2 = vx * t2;
    const tr = trials(dx, 3, 0.012);
    const intro = `A ball rolls off a table of height $h = ${F(h, 3)}\\text{ m}$. A group measured where it landed (3 trials, table), from the spot on the floor right below the table edge.`;
    const diagram = tableFig("Δx") + dtable([[`Landing distance Δ<i>x</i> (m)`, tr]]);
    const avg = [S.say("Average the trials:"), S.lines([`\\Delta x = \\dfrac{${tr.join(" + ")}}{3}`, `\\Delta x = ${F(dx, 3)}\\text{ m}`])];
    const yw = [S.say("Which world has three knowns? The y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$ (it rolls off horizontally), and $a_y = -g$:"),
      S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2h}{g}}`])];
    if (!H) return {
      title: "Calculate the launch speed from where a ball lands", intro, diagram,
      parts: [num("Calculate the ball's fall time", "t", U.s, t), num("Calculate the launch speed", "v_x", U.ms, vx), num(`The same ball rolls off a table of height $${F(h2, 3)}\\text{ m}$ at the same speed. Calculate where it lands`, "\\Delta x_2", U.m, dx2)],
      steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Launch speed (x-world)"), ...avg, S.say("No horizontal acceleration:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\dfrac{${F(dx, 3)}}{${sf(t)}}`, `v_x = ${q(vx, U.ms)}`]),
        S.part(2, "A lower table"), S.say("y-world with the new height:"), S.lines([`t_2 = \\sqrt{\\dfrac{2(${F(h2, 3)})}{9.8}}`, `t_2 = ${q(t2, U.s)}`]),
        S.say("x-world with the same launch speed:"), S.lines([`\\Delta x_2 = v_x t_2`, `\\Delta x_2 = (${sf(vx)})(${sf(t2)})`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
    };
    return {
      title: "Calculate the launch speed from where a ball lands", intro, diagram,
      parts: [expr("Derive an expression for the launch speed ($v_x$) in terms of $\\Delta x$, $h$, and $g$ only", "v_x", "\\Delta x\\sqrt{\\dfrac{g}{2h}}", [X.dx, X.h, X.g], x => x["Δx"] * Math.sqrt(x.g / (2 * x.h)), [0, 1, -1]),
        num("Solve for the launch speed", "v_x", U.ms, vx),
        expr(`The same ball rolls off a table of height $h_2$ at the same speed. Derive an expression for where it lands ($\\Delta x_2$) in terms of $\\Delta x$, $h$, and $h_2$ only`, "\\Delta x_2", "\\Delta x\\sqrt{\\dfrac{h_2}{h}}", [X.dx, X.h, X.h2], x => x["Δx"] * Math.sqrt(x["h_2"] / x.h), [0, 1, 0]),
        num(`Solve for $h_2 = ${F(h2, 3)}\\text{ m}$`, "\\Delta x_2", U.m, dx2)],
      steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\Delta x\\sqrt{\\dfrac{g}{2h}}`]),
        S.part(1, "Solve"), ...avg, S.lines([`v_x = (${F(dx, 3)})\\sqrt{\\dfrac{9.8}{2(${F(h, 3)})}}`, `v_x = ${q(vx, U.ms)}`]),
        S.part(2, "Derive"), S.say("Same launch speed, new fall time. Substitute $v_x$ from (a); $g$ cancels:"), S.lines([`\\Delta x_2 = v_x\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{g}{2h}}\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{h_2}{h}}`]),
        S.part(3, "Solve"), S.lines([`\\Delta x_2 = (${F(dx, 3)})\\sqrt{\\dfrac{${F(h2, 3)}}{${F(h, 3)}}}`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
    };
  }

  // 3B. Predict where a ball lands on a raised target (check run: within 4 cm, in the cup)
  function labCup(H) {
    const h = pick([0.900, 0.950, 1.000, 1.050]), hc = pick([0.100, 0.120, 0.150]), vx = rnd(1.8, 2.6, 2);
    const t = Math.sqrt(2 * (h - hc) / G), dx = vx * t;
    const miss = Math.random() < 0.4, actual = +(dx + (miss ? -rnd(0.055, 0.09, 3) : (Math.random() < 0.5 ? -1 : 1) * rnd(0.005, 0.03, 3))).toFixed(3);
    const tr = trials(vx, 2, 0.015);
    const intro = `A launcher at the table edge fires a ball horizontally from $h = ${F(h, 3)}\\text{ m}$, and a photogate reads its launch speed (3 trials, table). The cup on the floor is $h_c = ${F(hc, 3)}\\text{ m}$ tall. In the check run the ball landed $${F(actual, 3)}\\text{ m}$ from the table. The target: within 4 cm, in the cup.`;
    const diagram = tableFig("Δx", true) + dtable([[`Launch speed <i>v<sub>x</sub></i> (m/s)`, tr]]);
    const avg = [S.say("Average the trials:"), S.lines([`v_x = \\dfrac{${tr.join(" + ")}}{3}`, `v_x = ${F(vx, 2)}\\text{ m/s}`])];
    const yw = [S.say("Which world has three knowns? The y-world. This time the ball stops falling at the cup's rim, so $y_f = h_c$:"),
      S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `h_c = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2(h - h_c)}{g}}`])];
    const reasons = [["The launch speed in the check run was a little slower than the average", "Landing short means less horizontal distance in the same fall time, so the launch speed in the check run was a little slower than the average of the trials."],
      ["Human error", "Too vague: say what physically happened to the ball."], ["Gravity was stronger during the check run", "Gravity doesn't change between runs."]];
    const chk = checkRun({ j0: H ? 2 : 2, pred: dx, predTex: sf(dx), actual: F(actual, 3), kind: "cm", limit: 4, reasons });
    if (!H) return {
      title: "Predict where a ball lands on a raised target", intro, diagram,
      parts: [num("Calculate the time for the ball to fall to the cup's rim", "t", U.s, t), num("Calculate how far from the table to put the cup", "\\Delta x", U.m, dx), ...chk.parts],
      steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Where to put the cup (x-world)"), ...avg, S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `\\Delta x = (${F(vx, 2)})(${sf(t)})`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
    };
    return {
      title: "Predict where a ball lands on a raised target", intro, diagram,
      parts: [expr("Derive an expression for how far from the table to put the cup ($\\Delta x$) in terms of $v_x$, $h$, $h_c$, and $g$", "\\Delta x", "v_x\\sqrt{\\dfrac{2(h - h_c)}{g}}", [X.vx, X.h, X.hc, X.g], x => x["v_x"] * Math.sqrt(2 * (x.h - x["h_c"]) / x.g), [0, 1, 0]),
        num("Solve for how far from the table to put the cup", "\\Delta x", U.m, dx), ...chk.parts],
      steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time:"), S.lines([`\\Delta x = v_x t`, `\\Delta x = v_x\\sqrt{\\dfrac{2(h - h_c)}{g}}`]),
        S.part(1, "Solve"), ...avg, S.lines([`\\Delta x = (${F(vx, 2)})\\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
    };
  }

  // 3C. Launch speed needed to hit a target
  function labSpeed(H) {
    const h = pick([0.900, 0.950, 1.000, 1.050]), hc = pick([0.100, 0.120, 0.150]), dx2 = pick([0.90, 1.00, 1.10, 1.20]);
    const t = Math.sqrt(2 * (h - hc) / G), v2 = dx2 / t;
    const who = pick(["Mr. Vincenzo", "Mrs. Luksic", "Mr. Madigan"]);
    const intro = `A launcher at the table edge fires a ball horizontally from $h = ${F(h, 3)}\\text{ m}$. ${who} sets a cup ($h_c = ${F(hc, 3)}\\text{ m}$ tall) on the floor $\\Delta x_2 = ${F(dx2, 2)}\\text{ m}$ from the table. What launch speed does the ball need to land in the cup?`;
    const diagram = tableFig("Δx₂", true);
    const yw = [S.say("Which world has three knowns? The y-world: it falls from $h$ to the cup's rim, $y_f = h_c$, from $v_{iy} = 0$:"),
      S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `h_c = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2(h - h_c)}{g}}`])];
    if (!H) return {
      title: "Calculate the launch speed needed to hit a target", intro, diagram,
      parts: [num("Calculate the time for the ball to fall to the cup's rim", "t", U.s, t), num("Calculate the launch speed the ball needs", "v_2", U.ms, v2)],
      steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Launch speed (x-world)"), S.say("No horizontal acceleration:"), S.lines([`x_f = v_x t + x_i`, `${F(dx2, 2)} = v_2(${sf(t)}) + 0`, `v_2 = ${q(v2, U.ms)}`])],
    };
    return {
      title: "Calculate the launch speed needed to hit a target", intro, diagram,
      parts: [expr("Derive an expression for the launch speed the ball needs ($v_2$) in terms of $\\Delta x_2$, $h$, $h_c$, and $g$ only", "v_2", "\\Delta x_2\\sqrt{\\dfrac{g}{2(h - h_c)}}", [X.dx2, X.h, X.hc, X.g], x => x["Δx_2"] * Math.sqrt(x.g / (2 * (x.h - x["h_c"]))), [0, 1, -1]),
        num("Solve for the launch speed", "v_2", U.ms, v2)],
      steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time and solve for $v_2$:"), S.lines([`\\Delta x_2 = v_2 t`, `\\Delta x_2 = v_2\\sqrt{\\dfrac{2(h - h_c)}{g}}`, `v_2 = \\Delta x_2\\sqrt{\\dfrac{g}{2(h - h_c)}}`]),
        S.part(1, "Solve"), S.lines([`v_2 = (${F(dx2, 2)})\\sqrt{\\dfrac{9.8}{2(${F(h, 3)} - ${F(hc, 3)})}}`, `v_2 = ${q(v2, U.ms)}`])],
    };
  }

  // =============== 4. Forces ===============
  // 4A. Mass from force and acceleration data (SPARKvue F vs a graph; check on a balance, within 10%)
  function graphFig(m) {
    const W = 270, Hh = 190, ox = 135, oy = 95, sx = 46, Fmax = Math.max(1, Math.ceil(m * 2.5 * 2) / 2), sy = 80 / Fmax;
    const Xp = a => ox + a * sx, Yp = f => oy - f * sy;
    let b = "";
    for (let a = -2.5; a <= 2.51; a += 0.5) b += ln(Xp(a), Yp(Fmax), Xp(a), Yp(-Fmax), { c: Math.abs(a) < 1e-9 ? "#000" : "#e3e3e3", w: Math.abs(a) < 1e-9 ? 1.2 : 1 });
    for (let f = -Fmax; f <= Fmax + 1e-9; f += 0.5) b += ln(Xp(-2.5), Yp(f), Xp(2.5), Yp(f), { c: Math.abs(f) < 1e-9 ? "#000" : "#e3e3e3", w: Math.abs(f) < 1e-9 ? 1.2 : 1 });
    [-2, -1, 1, 2].forEach(a => { b += tx(Xp(a), oy + 13, a, { s: 9 }); });
    for (let f = -Fmax; f <= Fmax + 1e-9; f += 1) if (Math.abs(f) > 1e-9) b += tx(ox - 4, Yp(f) + 3, f, { s: 9, a: "end" });
    // data dots scattered around the line
    for (let a = -2.3; a <= 2.31; a += 0.35) { const f = m * a * (1 + (Math.random() - 0.5) * 0.06) + (Math.random() - 0.5) * 0.05; b += `<circle cx="${Xp(a)}" cy="${Yp(f)}" r="2.3" fill="#888"/>`; }
    b += ln(Xp(-2.5), Yp(-2.5 * m), Xp(2.5), Yp(2.5 * m), { c: "#c0392b", w: 2 });
    const P = [2, 2 * m];
    b += `<circle cx="${Xp(P[0])}" cy="${Yp(P[1])}" r="4" fill="#fff" stroke="#c0392b" stroke-width="2"/><circle cx="${Xp(-P[0])}" cy="${Yp(-P[1])}" r="4" fill="#fff" stroke="#c0392b" stroke-width="2"/>`;
    b += tx(Xp(P[0]) - 6, Yp(P[1]) - 8, `(2.00, ${F(P[1], 2)})`, { s: 10, a: "end" }) + tx(Xp(-P[0]) + 6, Yp(-P[1]) + 14, `(−2.00, −${F(P[1], 2)})`, { s: 10, a: "start" });
    b += tx(Xp(2.5), oy - 5, "a (m/s²)", { s: 10, a: "end", i: 1 }) + tx(ox + 4, Yp(Fmax) - 4, "F (N)", { s: 10, a: "start", i: 1 });
    return svg(b, W, Hh + 10);
  }
  function labMass(H) {
    const mc = pick([0.250, 0.250, 0.300]), mX = pick([0.300, 0.350, 0.400, 0.450, 0.500, 0.550, 0.600, 0.650, 0.700]), m = +(mc + mX).toFixed(3);
    const actual = +(mX * (1 + (Math.random() < 0.5 ? -1 : 1) * rnd(0.005, 0.05, 3))).toFixed(3);
    const off = Math.abs(mX - actual) / actual * 100;
    const intro = `A group put mystery mass X on a Smart Cart ($m_c = ${F(mc, 3)}\\text{ kg}$), then pushed and pulled the cart by its force sensor hook. SPARKvue graphed force vs. acceleration with a best-fit line. Ignore friction. On a balance, X reads $${F(actual, 3)}\\text{ kg}$. The target: within 10%.`;
    const diagram = graphFig(m);
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "app")], [90, 45, sb("F", "N")], [270, 45, sb("F", "g")]], { note: "Cart with X, + to the right" }), ""])],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_x = F_{app} = (m_c + m_X)a`, `\\Sigma F_y = F_N - F_g = 0 ${S.bal("no vertical acceleration")}`])],
      ["Plan", "$F_{app} = (m_c + m_X)a$ is a straight line through the origin on a force vs. acceleration graph, so its slope is the total mass."]]);
    const slopeL = [S.say("Use the two points marked on the line, far apart:"), S.lines([`\\text{slope} = \\dfrac{F_2 - F_1}{a_2 - a_1}`, `\\text{slope} = \\dfrac{${F(2 * m, 2)} - (-${F(2 * m, 2)})}{2.00 - (-2.00)}`, `\\text{slope} = ${q(m, U.kg)}`])];
    const chk = checkRun({ j0: H ? 2 : 3, pred: mX, predTex: sf(mX), actual: F(actual, 3), kind: "pct", limit: 10 });
    if (!H) return {
      title: "Calculate a mass from force and acceleration data", intro, diagram,
      parts: [choice("What does the slope of the force vs. acceleration line tell you?", ["The total mass of the cart and X", "The mass of X alone", "The net force", "The acceleration"], 0),
        num("Calculate the slope of the best-fit line", "\\text{slope}", U.kg, m, { tol: 0.03 }), num("Calculate the mystery mass", "m_X", U.kg, mX, { tol: 0.04 }), ...chk.parts],
      steps: [setup, S.part(0, "What the slope means"), S.say("Start from the net force equation and solve for the total mass:"), S.lines([`F_{app} = (m_c + m_X)a`, `m_c + m_X = \\dfrac{F_{app}}{a}`]),
        S.say("Force divided by acceleration is rise over run on this graph, so the slope is the total mass of the cart and X."),
        S.part(1, "Slope"), ...slopeL, S.part(2, "Mystery mass"), S.lines([`\\text{slope} = m_c + m_X`, `m_X = \\text{slope} - m_c`, `m_X = ${sf(m)} - ${F(mc, 3)}`, `m_X = ${q(mX, U.kg)}`]), ...chk.steps],
    };
    return {
      title: "Calculate a mass from force and acceleration data", intro, diagram,
      parts: [expr("Derive an expression for the slope of the force vs. acceleration line in terms of $m_c$ and $m_X$", "\\text{slope}", "m_c + m_X", [X.mc, X.mX], x => x["m_c"] + x["m_X"], [1, 0, 0]),
        num("Calculate the mystery mass", "m_X", U.kg, mX, { tol: 0.04 }), ...chk.parts],
      steps: [setup, S.part(0, "Derive"), S.say("Start from the net force equation. It has the form $y = mx$ with $F_{app}$ on the vertical axis and $a$ on the horizontal axis:"),
        S.lines([`F_{app} = (m_c + m_X)a`, `\\text{slope} = m_c + m_X`]), S.part(1, "Solve"), ...slopeL, S.lines([`m_X = \\text{slope} - m_c`, `m_X = ${sf(m)} - ${F(mc, 3)}`, `m_X = ${q(mX, U.kg)}`]), ...chk.steps],
    };
  }

  // 4B. Acceleration and tension for a cart pulled by a hanging mass (check run: Smart Cart reading, within 10%)
  function labPulley(H) {
    const mc = pick([0.500, 0.750, 1.000]), mh = pick([0.050, 0.060, 0.080, 0.100]), d = pick([0.40, 0.50, 0.60]);
    const a = mh * G / (mc + mh), FT = mc * a, vf = Math.sqrt(2 * a * d);
    const miss = Math.random() < 0.55, actual = +(a * (1 - (miss ? rnd(0.13, 0.2, 3) : rnd(0.02, 0.07, 3)))).toFixed(2);
    const intro = `A Smart Cart with a mass bar ($m_c = ${F(mc, 3)}\\text{ kg}$) on a level track is pulled by a light string over a pulley to a hanging mass ($m_h = ${F(mh, 3)}\\text{ kg}$). It starts from rest. In the check run, the Smart Cart reads $a = ${F(actual, 2)}\\text{ m/s}^2$. The target: within 10%.`;
    // Riley 12-10: a real table (top + two legs) and one unbroken string over the top of the pulley
    const diagram = svg(`<rect x="10" y="70" width="190" height="8" fill="#ddd" stroke="#000"/>` + ln(24, 78, 24, 160, { w: 3 }) + ln(186, 78, 186, 160, { w: 3 }) +
      `<rect x="60" y="45" width="60" height="25" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + tx(90, 62, sub("m", "c"), { i: 1 }) + ln(200, 72, 208, 64, { w: 2.5 }) +
      `<path d="M120,57 L208,57 A7,7 0 0 1 215,64 L215,110" fill="none" stroke="#000" stroke-width="1.5"/><circle cx="208" cy="64" r="7" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="208" cy="64" r="1.3" fill="#000"/>` +
      `<rect x="200" y="110" width="30" height="28" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` + tx(215, 128, sub("m", "h"), { i: 1 }), 260, 170);
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "c") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
        [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "h") + "g"]], { note: "Hanging mass (+ down)" }), ""]) + `<p class="small">Positive turns around the pulley: toward the pulley for the cart, down for the hanging mass.</p>`],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_{sys} = m_h g - \\cancel{F_T} + \\cancel{F_T} = (m_c + m_h)a`, `\\text{Cart: } \\Sigma F_x = F_T = m_c a`, `\\text{Hanging: } \\Sigma F_y = m_h g - F_T = m_h a`])],
      ["Plan", "Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object. Speed: kinematics."]]);
    const aDer = [S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"), S.lines([`m_h g = (m_c + m_h)a`, `a = \\dfrac{m_h g}{m_c + m_h}`])];
    const reasons = [["Friction in the wheels and the pulley made the net force smaller", "Friction in the wheels and the pulley pushes against the motion, so the net force, and the acceleration, are smaller than predicted."],
      ["Human error", "Too vague: say what physically changed the motion."], ["The tension pulled the cart harder than predicted", "A bigger pull would make the acceleration larger, not smaller."]];
    const chkG = checkRun({ j0: 3, pred: a, predTex: sf(a), actual: F(actual, 2), kind: "pct", limit: 10, reasons });
    const chkH = checkRun({ j0: 4, pred: a, predTex: sf(a), actual: F(actual, 2), kind: "pct", limit: 10, reasons });
    if (!H) return {
      title: "Predict the acceleration and tension for a cart pulled by a hanging mass", intro, diagram,
      parts: [num("Calculate the acceleration", "a", U.ms2, a), num("Calculate the tension in the string", "F_T", U.N, FT), num(`Calculate the cart's speed after it rolls $${F(d, 2)}\\text{ m}$ from rest`, "v_f", U.ms, vf), ...chkG.parts],
      steps: [setup, S.part(0, "Acceleration (use the system)"), ...aDer, S.lines([`a = \\dfrac{(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `a = ${q(a, U.ms2)}`]),
        S.part(1, "Tension (use one object)"), S.say("Start from the cart's equation:"), S.lines([`F_T = m_c a`, `F_T = (${F(mc, 3)})(${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
        S.say("Check with the hanging mass (+ down):"), S.lines([`m_h g - F_T = m_h a`, `F_T = m_h(g - a)`, `F_T = (${F(mh, 3)})(9.8 - ${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
        S.part(2, "Kinematics"), S.say("No time is given, so start from the $v^2$ equation. From rest:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_f^2 = 0 + 2(${sf(a)})(${F(d, 2)})`, `v_f = ${q(vf, U.ms)}`]), ...chkG.steps],
    };
    return {
      title: "Predict the acceleration and tension for a cart pulled by a hanging mass", intro, diagram,
      parts: [expr("Derive an expression for the tension in the string ($F_T$) in terms of $m_c$, $m_h$, and $g$ only", "F_T", "\\dfrac{m_c m_h g}{m_c + m_h}", [X.mc, X.mh, X.g], x => x["m_c"] * x["m_h"] * x.g / (x["m_c"] + x["m_h"]), [1, 1, -2]),
        num("Solve for the tension", "F_T", U.N, FT),
        expr("Derive an expression for the cart's speed ($v_f$) after it rolls a distance $d$ from rest in terms of $m_c$, $m_h$, $g$, and $d$ only", "v_f", "\\sqrt{\\dfrac{2m_h g d}{m_c + m_h}}", [X.mc, X.mh, X.g, X.d], x => Math.sqrt(2 * x["m_h"] * x.g * x.d / (x["m_c"] + x["m_h"])), [0, 1, -1]),
        num(`Solve for $d = ${F(d, 2)}\\text{ m}$`, "v_f", U.ms, vf), ...chkH.parts],
      steps: [setup, S.part(0, "Derive"), ...aDer, S.say("Use one object. Start from the cart's equation and substitute $a$:"), S.lines([`F_T = m_c a`, `F_T = \\dfrac{m_c m_h g}{m_c + m_h}`]),
        S.part(1, "Solve"), S.lines([`F_T = \\dfrac{(${F(mc, 3)})(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `F_T = ${q(FT, U.N)}`]),
        S.say("Check with the hanging mass (+ down):"), S.lines([`F_T = m_h(g - a)`, `F_T = (${F(mh, 3)})(9.8 - ${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
        S.part(2, "Derive"), S.say("No time is given, so start from the $v^2$ equation. From rest, then substitute $a$:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_f^2 = 2ad`, `v_f = \\sqrt{\\dfrac{2m_h g d}{m_c + m_h}}`]),
        S.part(3, "Solve"), S.lines([`v_f = \\sqrt{\\dfrac{2(${F(mh, 3)})(9.8)(${F(d, 2)})}{${F(mc, 3)} + ${F(mh, 3)}}}`, `v_f = ${q(vf, U.ms)}`]),
        S.say(`For the check run, the predicted acceleration is $a = \\dfrac{m_h g}{m_c + m_h} = ${q(a, U.ms2)}$.`), ...chkH.steps],
    };
  }

  // themes and types, in the paper's order (Riley 12-13: constant velocity, constant acceleration, projectiles, forces)
  const TYPES = [
    ["Constant Velocity", [["Pos", labPos, "Velocity from Timing Data, Then Predict a Position", "A car timed over a distance: its velocity, then where it is at a new time."], ["Time", labTime, "Predict the Time to Reach a Spot", "A buggy timed over a distance: how long it takes to reach a target spot."], ["Meet", labMeet, "Predict Where Two Objects Meet", "Two buggies drive toward each other: when and where they meet."]]],
    ["Constant Acceleration", [["Ramp", labRamp, "Acceleration from Rest, Then Predict a New Time", "A cart timed from rest: its acceleration, then the time to a farther mark."], ["Gate", labGate, "Acceleration from a Measured Speed, Then Predict a New Speed", "A photogate speed gives the acceleration, then the speed from a new start."], ["TwoGates", labTwoGates, "Speed and Time Between Two Points", "Two photogates: the speed at the second gate and the time between them."]]],
    ["Projectiles", [["Table", labTable, "Launch Speed from Where a Ball Lands", "Where a ball lands gives its launch speed, then where it lands off a lower table."], ["Cup", labCup, "Predict Where a Ball Lands on a Raised Target", "A measured launch speed: where to put a cup so the ball lands in it."], ["Speed", labSpeed, "Launch Speed Needed to Hit a Target", "A cup sits on the floor: the launch speed the ball needs to land in it."]]],
    ["Forces", [["Mass", labMass, "Mass from Force and Acceleration Data", "A force vs. acceleration graph: the slope gives the mass."], ["Pulley", labPulley, "Cart Pulled by a Hanging Mass", "A Smart Cart pulled by a hanging mass: acceleration, tension and speed."]]],
  ];
  const reg = {}, groups = { honors: [], general: [] };
  TYPES.forEach(([theme, list]) => {
    const keys = { honors: [], general: [] };
    list.forEach(([id, gen, name, blurb]) => {
      reg[`lab${id}H`] = { name: `${theme}: ${name}`, blurb, gen: () => gen(true) };
      reg[`lab${id}G`] = { name: `${theme}: ${name}`, blurb, gen: () => gen(false) };
      keys.honors.push(`lab${id}H`); keys.general.push(`lab${id}G`);
    });
    groups.honors.push([theme, keys.honors]); groups.general.push([theme, keys.general]);
  });
  Object.assign(window.PRACTICE, reg);
  window.LAB_PRACTICE = groups;   // #<cls>-midterm-lab lists these by station theme
})();
