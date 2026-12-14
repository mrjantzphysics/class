// Midterm Part II lab practical PRACTICE, online (Riley 12-13: "lets mockup online practice for this as well").
// Same 4 station themes as the paper Lab Practical Practice (midterm/lab-practical-practice/), with different experiments
// from the real stations so students practice the moves, not the answers.
// Riley 12-13: students make every measurement themselves in a virtual setup (js/labsim.js) and type it into the table;
// their own averages drive the answers and the worked solution (build(rows) runs again when the table is full).
// Riley 12-13: the order follows the real practical: watch a demo run, derive (honors), collect the data, solve, check run.
// Honors (...H): derive in symbols first (typed expressions, intermediates eliminated), then solve with their data.
// General (...G): no derivations and no "start from" hints; small Calculate steps; easier setups than honors.
// Equipment (Riley 12-13): no photogates and no launchers; buggies, ramps, marbles, meter sticks, stopwatches,
// Smart Carts (SPARKvue graphs, Linear Fit, force sensor) and fans for the carts.
(function () {
  const G = 9.8, S = window.SOL, D = window.DIAG, sb = D.sub;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 2) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const sgn = () => Math.random() < 0.5 ? -1 : 1;
  const F = (v, dp) => Number(v).toFixed(dp);
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", N: "\\text{ N}", kg: "\\text{ kg}", cm: "\\text{ cm}", pct: "\\%" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, o = {}) => ({ type: "num", ask, sym, unit, value, ...o });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const expr = (ask, sym, tex, vars, f, u) => ({ type: "expr", ask, sym, tex, vars, f, u, hint: "Not quite. Check your equations and your algebra." });

  // symbols students can type (n = name, u = [kg, m, s], lo/hi = test range for checking)
  const vr = (n, tex, u, lo, hi, al) => ({ n, tex, u, lo, hi, al });
  const X = {
    d: vr("d", "d", [0, 1, 0], 0.5, 2), t: vr("t", "t", [0, 0, 1], 0.3, 9), td: vr("t_d", "t_d", [0, 0, 1], 1, 5, ["td"]),
    v: vr("v", "v", [0, 1, -1], 0.2, 1), xi: vr("x_i", "x_i", [0, 1, 0], 0.1, 0.8, ["xi"]), x2: vr("x_2", "x_2", [0, 1, 0], 1.5, 3, ["x2"]),
    xB: vr("x_B", "x_B", [0, 1, 0], 2, 4, ["xB"]), tA: vr("t_A", "t_A", [0, 0, 1], 2, 3, ["tA"]), tB: vr("t_B", "t_B", [0, 0, 1], 2.5, 4, ["tB"]),
    t1: vr("t_1", "t_1", [0, 0, 1], 1, 2, ["t1"]), d1: vr("d_1", "d_1", [0, 1, 0], 0.2, 1, ["d1"]), d2: vr("d_2", "d_2", [0, 1, 0], 1.2, 1.6, ["d2"]),
    v1: vr("v_1", "v_1", [0, 1, -1], 0.2, 0.5, ["v1"]), v2: vr("v_2", "v_2", [0, 1, -1], 0.6, 1, ["v2"]), a: vr("a", "a", [0, 1, -2], 0.3, 1.2),
    g: vr("g", "g", [0, 1, -2], 9.8, 9.8), h: vr("h", "h", [0, 1, 0], 0.8, 1.1), h2: vr("h_2", "h_2", [0, 1, 0], 0.3, 0.6, ["h2"]), hc: vr("h_c", "h_c", [0, 1, 0], 0.05, 0.3, ["hc"]),
    dx: vr("Δx", "\\Delta x", [0, 1, 0], 0.3, 1, ["dx", "Deltax"]), vx: vr("v_x", "v_x", [0, 1, -1], 0.6, 1.6, ["vx"]),
    F: vr("F", "F", [1, 1, -2], 1, 3), m: vr("m", "m", [1, 0, 0], 0.5, 1.5),
    mc: vr("m_c", "m_c", [1, 0, 0], 0.25, 1, ["mc"]), mh: vr("m_h", "m_h", [1, 0, 0], 0.03, 0.15, ["mh"]), mX: vr("m_X", "m_X", [1, 0, 0], 0.2, 0.9, ["mX", "mx", "m_x"]),
  };

  // the experiment's true trial values (a little run-to-run scatter); the student measures these
  const trials = (avg, dp, jit) => { const k = Math.pow(10, dp), r = v => Math.round(v * k) / k; return [0, 1, 2].map(() => r(avg * (1 + (Math.random() * 2 - 1) * jit))); };
  // the student's 3 readings -> what they would write: the list and the average (to the same places)
  const avg = (vals, dp) => { const m = (vals[0] + vals[1] + vals[2]) / 3; return { list: vals.map(v => F(v, dp)), s: F(m, dp), v: +F(m, dp), raw: vals, dp }; };
  // Riley 12-13: students check each step before the next one opens (app.js). A wrong answer names the likely mistake
  // (traps: [value or f(vars), message]); otherwise a guiding hint that gets more specific on the next miss (guide),
  // then "Show this step". tg() adds both to a part.
  const tg = (pt, traps, guide) => {   // a number trap that lands next to the right answer would only mislead, so it is left out
    const near = v => pt.type === "num" && Math.abs(v - pt.value) <= Math.max(Math.abs(pt.value) * (pt.tol || 0.02) * 2, (pt.abs || 0) * 2);
    return Object.assign(pt, { traps: (pt.traps || []).concat((traps || []).filter(([v]) => !near(v))), guide });
  };
  // an average of the 3 trials, checked closely (one trial is near the average, so it gets its own message)
  const avgNum = (ask, sym, unit, A) => {
    const e = 0.6 * Math.pow(10, -A.dp), sum = A.raw[0] + A.raw[1] + A.raw[2];
    return num(ask, sym, unit, A.v, { tol: 0.002, abs: e, noPatterns: true,
      traps: [[sum, "That's the total of your 3 trials. Divide it by 3 to get the average."], [sum / 2, "Divide by 3, not 2: there are 3 trials."],
        ...A.raw.map(v => [v, "That's one trial. Add all 3 trials from your table, then divide by 3.", e])],
      guide: ["Not quite. Add the 3 trials from your table, then divide by 3.", `Add your 3 trials (${A.list.join(" + ")}), then divide by 3.`] });
  };
  const vTraps = (dd, tt) => [[tt / dd, "That's time divided by distance. Velocity is distance divided by time."], [dd * tt, "Velocity is distance divided by time, not times."]];
  const vGuide = (what, sym) => [`Not quite. ${what ? what + " " : ""}What distance did you time it over, and how long did that take?`, `Steady speed: $x_f = vt + x_i$. It goes $d$ in your average time, so $${sym} = \\dfrac{d}{${sym === "v" ? "t" : "t_d"}}$.`];
  const vfG = L => ["Not quite. Which equation gives the velocity from the acceleration and the time?", `Use $v_f = at + v_i$ with $v_i = 0$ and the time from (${L}).`];
  // honors "Solve" parts: the mistake is usually a substitution
  const solveG = L => [`Not quite. Substitute your average and the givens into your expression from (${L}).`,
    `Check each substitution in your expression from (${L}) one symbol at a time, and use the average from your table, not one trial.`];
  // the two most common kinematics slips, as traps for a time from rest: t = sqrt(2D/a)
  const tRest = (D, a) => [[2 * D / a, "Take the square root at the end: you solved for $t^2$."], [Math.sqrt(D / a), "Check the $\\tfrac{1}{2}$ in $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$. Did it carry through when you solved for $t$?"]];
  const fallT = h => [[2 * h / G, "Take the square root at the end: you solved for $t^2$."], [Math.sqrt(h / G), "Check the $\\tfrac{1}{2}$ in $y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i$. Did it carry through when you solved for $t$?"]];
  const fallG = hs => ["Not quite. The fall time comes from the y-world. What are $y_i$, $y_f$, $v_{iy}$, and $a_y$?",
    `y-world: $y_i = ${hs}$, $y_f = 0$, $v_{iy} = 0$ (it rolls off horizontally), and $a_y = -g$. Put them into $y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i$ and solve for $t$.`];
  const avgLines = (sym, A, u) => S.lines([`${sym} = \\dfrac{${A.list.join(" + ")}}{3}`, `${sym} = ${A.s}${u}`]);
  const fig = (...figs) => `<div class="sfig">${figs.map(([s, cap]) => `<figure>${s}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  // least-squares line through [x, y] points
  const fitLine = pts => { const n = pts.length, sx = pts.reduce((s, p) => s + p[0], 0), sy = pts.reduce((s, p) => s + p[1], 0), sxx = pts.reduce((s, p) => s + p[0] * p[0], 0), sxy = pts.reduce((s, p) => s + p[0] * p[1], 0);
    const m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return { m, b: (sy - m * sx) / n }; };
  // one Smart Cart run: velocity vs. time from v0 with acceleration a, sampled every dt, with sensor noise
  const vtRun = (a, v0, T, noise = 0.008, dt = 0.1) => { const pts = []; for (let k = 1; k * dt <= T + 1e-9; k++) { const tt = +(k * dt).toFixed(2); pts.push([tt, +(v0 + a * tt + (Math.random() - 0.5) * noise).toFixed(3)]); } return { a, v0, pts, fit: fitLine(pts) }; };

  // prob + build(rows) -> { parts, steps }. With a data table, build runs on the true values first, then again on the
  // student's own readings (lab.update, from js/labsim.js); parts are updated in place so the page keeps working.
  // Riley 12-14 (approved station sheets): the data comes first, as on the real practical: watch the demo, time ONE run
  // (all 3 group members' stopwatches = 3 trials), the average, then (a), (b), (c), then ONE check run.
  function withLab(p, build, lab) {
    const r = build(lab.trials ? lab.trials.rows.map(x => x.vals) : []);
    p.parts = r.parts; p.steps = r.steps; p.lab = lab;
    if (p.parts[0]) p.parts[0].labData = true;   // the Collect the data block goes right above the first part
    if (lab.trials) lab.update = rows => { const q2 = build(rows); p.parts.forEach((pt, j) => Object.assign(pt, q2.parts[j])); p.steps = q2.steps; };
    return p;
  }
  // the card values, as on the station card: "Card: d = 1.20 m, x_i = 0.30 m"
  const card = vals => `<br><b>Card:</b> ${vals.map(([s, v]) => `$${s} = ${v}$`).join(", ")}`;
  const mU = (v, dp = 2) => `${F(v, dp)}\\text{ m}`, sU = (v, dp = 1) => `${F(v, dp)}\\text{ s}`, kgU = v => `${F(v, 3)}\\text{ kg}`;

  // ---------- the check run (Riley's process: ONE check run, how far off, physical reason for a miss) ----------
  // kind "pct": percent off; kind "cm": how far off in cm. reasons (pre-shuffled order) adds the physical-reason part.
  // Riley 12-14: unlettered, like the check-run box on the station sheet.
  function checkRun({ j0, pred, actual, dpA, kind, limit, reasons, order }) {
    const off = kind === "pct" ? Math.abs(pred - actual) / actual * 100 : Math.abs(pred - actual) * 100;
    const hit = off <= limit, A = F(actual, dpA), P = sf(pred);
    const lim = kind === "pct" ? `within ${limit}%` : `within ${limit} cm`, u = kind === "pct" ? "%" : " cm";
    const diff = Math.abs(pred - actual), tt = Math.max(0.002, off / 100 * 0.05);
    const parts = [kind === "pct" ? tg(num("Calculate the percent off between your prediction and the check run", "\\text{Percent off}", U.pct, off, { abs: 0.4 }),
        [[off / 100, "Multiply by 100 to make it a percent.", tt], [diff / pred * 100, "Divide by the actual value from the check run, not by your prediction."], [diff, "That's the difference. Divide it by the actual value, then multiply by 100.", Math.max(0.002, diff * 0.05)]],
        ["Not quite. Use your prediction and the check run: $\\text{Percent off} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{actual}} \\times 100$.", "The actual value is what the check run measured. Subtract, ignore the sign, divide by the actual value, then multiply by 100."])
      : tg(num("Calculate how far off your prediction was", "\\text{How far off}", U.cm, off, { abs: 0.4 }), [[off / 100, "Give it in centimeters: 1 m = 100 cm.", tt]],
        ["Not quite. How far off is the gap between your prediction and where it really went. Both are in meters; give the answer in centimeters.", "Subtract your prediction and the check run result, ignore the sign, then multiply by 100 for centimeters."]),
      Object.assign(choice(`Did the prediction hit the target (${lim})?`, ["Yes", "No"], hit ? 0 : 1), { why: hit ? [null, `Compare your answer above with the target: ${lim}.`] : [`Compare your answer above with the target: ${lim}.`, null] })];
    if (reasons) parts.push(Object.assign(choice("If it missed, give the best physical reason", order.map(i => reasons[i][0]), order.indexOf(0)), { why: order.map(i => i ? reasons[i][1] : null) }));
    parts.forEach(pt => { pt.plain = true; });
    parts[0].labCheck = true;   // the check-run block goes right above this part (js/labsim.js)
    const steps = [S.partL(parts.map((_, i) => j0 + i), "", "Check run"),
      kind === "pct" ? S.say("Percent off compares your prediction with the check run:") : S.say("How far off is the gap between your prediction and where it really went:"),
      kind === "pct" ? S.lines([`\\text{Percent off} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{actual}} \\times 100`, `\\text{Percent off} = \\dfrac{|${P} - ${A}|}{${A}} \\times 100`, `\\text{Percent off} = ${sf(off)}\\%`])
        : S.lines([`\\text{How far off} = |${P} - ${A}|\\text{ m}`, `\\text{How far off} = ${sf(off)}\\text{ cm}`]),
      S.say(hit ? `${sf(off)}${u} is ${lim}, so yes, it hit the target.` : `${sf(off)}${u} is more than ${limit}${u}, so no, it missed.`)];
    if (reasons) steps.push(S.say(`Physical reason: ${reasons[0][1]}`));
    return { parts, steps };
  }
  const shuffle = n => [...Array(n).keys()].sort(() => Math.random() - 0.5);

  // ---------- the station sheet (Riley 12-14) ----------
  // avg: the unlettered average under the data table. H: honors (a), (b), (c): derive a typed expression, then Solve under
  // the same letter. G: one input per letter (general Calculate steps; also the free-body diagram). check: the check run.
  function sheet() {
    const parts = [], steps = []; let n = 0;
    const me = {
      pre(...st) { steps.push(...st); return me; },
      avg(ask, sym, unit, A, head) { const j = parts.length; parts.push(Object.assign(avgNum(ask, sym, unit, A), { plain: true })); steps.push(S.partL(j, "", head), avgLines(sym, A, unit)); return me; },
      H(head, x, s) {
        const j = parts.length, L = String.fromCharCode(97 + n++);
        parts.push(tg(expr(x.ask, x.sym, x.tex, x.vars, x.f, x.u), x.traps, x.guide),
          Object.assign(tg(num("Solve", x.sym, s.unit, s.value, s.o || {}), s.traps || [], solveG(L)), { join: true }));
        steps.push(S.partL([j, j + 1], L, head), ...x.steps, S.say("Substitute your numbers:"), S.lines(s.lines));
        return me;
      },
      G(head, pt, st) { const j = parts.length, L = String.fromCharCode(97 + n++); parts.push(pt); steps.push(S.partL(j, L, head), ...st); return me; },
      check(o) { const c = checkRun({ ...o, j0: parts.length }); parts.push(...c.parts); steps.push(...c.steps); return me; },
      done: () => ({ parts, steps }),
    };
    return me;
  }
  const vxG = ["Not quite. In the timed run, how far does it go, and how long does that take?", "Start from $x_f = vt + x_i$. In the timed run it goes $d$ in the time $t_d$."];

  // =============== 1. Constant velocity ===============
  // 1A. Speed from the timed run, then predict a position (the moves of real station 1, Riley 12-14)
  function labPos(H) {
    const d = pick([1.00, 1.20, 1.50]), t0 = rnd(2.4, 4.0, 2), xi = rnd(0.2, 0.6, 1), T = pick([4.0, 5.0, 6.0]), xfT = d / t0 * T + xi;
    if (xfT > 3.6) return labPos(H);
    const actual = +(xfT * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2);
    const who = pick(["A toy car rolls", "Mr. Jantz's buggy drives", "Margot's wind-up car rolls"]);
    const p = { title: "Calculate the speed, then predict a position",
      intro: `${who} at a steady speed. You time how long it takes to travel a distance ($d$). In a new run, it starts at a position ($x_i$) and moves for a time ($t$).${card([["d", mU(d)], ["x_i", mU(xi)], ["t", sU(T)]])}`,
      target: "within 10 cm" };
    const build = rows => {
      const A = avg(rows[0], 2), v = d / A.v, dx = v * T, xf = dx + xi, s = sheet().avg("Average time to travel $d$", "t_d", U.s, A, "Average time");
      if (H) s.H("Speed", { ask: "Derive an expression for the speed ($v$) in terms of $d$ and $t_d$, then solve", sym: "v", tex: "\\dfrac{d}{t_d}", vars: [X.d, X.td], f: x => x.d / x["t_d"], u: [0, 1, -1],
          traps: [[x => x["t_d"] / x.d, "Upside down: speed is distance divided by time."], [x => x.d * x["t_d"], "Divide the distance by the time; don't multiply."]], guide: vxG,
          steps: [S.say("Start from the constant velocity equation. In the timed run it goes $d$ in the time $t_d$:"), S.lines(["x_f = vt + x_i", "d = vt_d", "v = \\dfrac{d}{t_d}"])] },
        { unit: U.ms, value: v, traps: vTraps(d, A.v), lines: [`v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`] })
        .H("How far it moves", { ask: "Derive an expression for how far it moves ($\\Delta x$) in the time $t$ in terms of $v$ and $t$, then solve", sym: "\\Delta x", tex: "vt", vars: [X.v, X.t], f: x => x.v * x.t, u: [0, 1, 0],
          traps: [[x => x.v / x.t, "Multiply the speed by the time; don't divide."], [x => x.t / x.v, "Multiply the speed by the time."]], guide: ["Not quite. At a steady speed, how far does it go in the time $t$?", "Steady speed: $\\Delta x = vt$."],
          steps: [S.say("Steady speed:"), S.lines(["x_f = vt + x_i", "\\Delta x = vt"])] },
        { unit: U.m, value: dx, traps: [[v * A.v, "Use the new run's time $t$, not $t_d$."], [v / T, "Multiply the speed by the time; don't divide."]], lines: [`\\Delta x = (${sf(v)})(${F(T, 1)})`, `\\Delta x = ${q(dx, U.m)}`] })
        .H("Where it is", { ask: "Use your expressions from (a) and (b) to derive an expression for where it is ($x_f$) at the time $t$ in terms of $d$, $t_d$, $t$, and $x_i$ only, then solve", sym: "x_f", tex: "\\dfrac{d}{t_d}t + x_i", vars: [X.d, X.td, X.t, X.xi], f: x => x.d / x["t_d"] * x.t + x["x_i"], u: [0, 1, 0],
          traps: [[x => x.d / x["t_d"] * x.t, "That's how far it moves. It starts at $x_i$, so add $x_i$."], [x => x["t_d"] / x.d * x.t + x["x_i"], "Check the speed from (a): $v = \\dfrac{d}{t_d}$."]],
          guide: ["Not quite. Where does it start, and how far does it move in the time $t$?", "Start from $x_f = vt + x_i$. $vt$ is (b); then replace $v$ with your expression from (a)."],
          steps: [S.say("Start from the constant velocity equation for the new run. $vt$ is (b), and $v$ comes from (a):"), S.lines(["x_f = vt + x_i", "x_f = \\dfrac{d}{t_d}t + x_i"])] },
        { unit: U.m, value: xf, traps: [[dx, "That's how far it moves. Add where it starts, $x_i$."]], lines: [`x_f = \\dfrac{${F(d, 2)}}{${A.s}}(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`] });
      else s.G("Speed", tg(num("Calculate the speed ($v$)", "v", U.ms, v), vTraps(d, A.v), vGuide("", "v")),
          [S.say("Start from the constant velocity equation. In the timed run it goes $d$ in the time $t_d$:"), S.lines(["x_f = vt + x_i", "d = vt_d", `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`])])
        .G("How far it moves", tg(num("Calculate how far it moves ($\\Delta x$) in the time $t$", "\\Delta x", U.m, dx), [[v * A.v, "Use the new run's time $t$, not $t_d$."], [v / T, "Multiply the speed by the time; don't divide."]],
            ["Not quite. At a steady speed, how far does it go in the time $t$?", "Steady speed: $\\Delta x = vt$, with $v$ from (a)."]),
          [S.say("Steady speed:"), S.lines(["\\Delta x = vt", `\\Delta x = (${sf(v)})(${F(T, 1)})`, `\\Delta x = ${q(dx, U.m)}`])])
        .G("Where it is", tg(num("Calculate where it is ($x_f$) at the time $t$", "x_f", U.m, xf), [[dx, "That's how far it moves. It starts at $x_i$, so add $x_i$."], [dx - xi, "It moves in the + direction, so add $x_i$."]],
            ["Not quite. Where does it start, and how far does it move?", "Start from $x_f = vt + x_i$: your answer to (b) plus $x_i$."]),
          [S.say("Start from the constant velocity equation for the new run:"), S.lines(["x_f = vt + x_i", `x_f = ${sf(dx)} + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])]);
      return s.check({ pred: xf, actual, dpA: 2, kind: "cm", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", oneRun: true, runBtn: "Release it", len: Math.max(d, xfT) + 0.4, d,
      trials: { rows: [{ label: "Time to travel <i>d</i> (s)", vals: trials(t0, 2, 0.012) }] },
      check: { mode: "posAtT", xi, T, actual, ask: `Where will it be at $t = ${F(T, 1)}\\text{ s}$? Your prediction:`, input: true, unit: "m" } });
  }

  // 1B. Predict the time to reach a spot
  function labTime(H) {
    const d = pick([1.00, 1.20, 1.50]), t0 = rnd(2.4, 4.0, 2), v0 = d / t0, xi = rnd(0.2, 0.5, 1), x2 = rnd(1.8, 3.0, 1), t2T = (x2 - xi) / v0;
    if (t2T > 12) return labTime(H);
    const actual = +(t2T * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2);
    const p = { title: "Predict the time to reach a spot",
      intro: `A buggy drives at a steady speed. You time how long it takes to travel a distance ($d$). In a new run, it starts at a position ($x_i$). How long does it take to reach a target spot ($x_2$)?${card([["d", mU(d)], ["x_i", mU(xi)], ["x_2", mU(x2)]])}`,
      target: "within 10%" };
    const build = rows => {
      const A = avg(rows[0], 2), v = d / A.v, gap = x2 - xi, t2 = gap / v, s = sheet().avg("Average time to travel $d$", "t_d", U.s, A, "Average time");
      if (H) s.H("Speed", { ask: "Derive an expression for the speed ($v$) in terms of $d$ and $t_d$, then solve", sym: "v", tex: "\\dfrac{d}{t_d}", vars: [X.d, X.td], f: x => x.d / x["t_d"], u: [0, 1, -1],
          traps: [[x => x["t_d"] / x.d, "Upside down: speed is distance divided by time."]], guide: vxG,
          steps: [S.say("Start from the constant velocity equation. In the timed run it goes $d$ in the time $t_d$:"), S.lines(["x_f = vt + x_i", "d = vt_d", "v = \\dfrac{d}{t_d}"])] },
        { unit: U.ms, value: v, traps: vTraps(d, A.v), lines: [`v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`] })
        .H("How far it travels", { ask: "Derive an expression for how far it travels to reach the target ($\\Delta x$) in terms of $x_i$ and $x_2$, then solve", sym: "\\Delta x", tex: "x_2 - x_i", vars: [X.xi, X.x2], f: x => x["x_2"] - x["x_i"], u: [0, 1, 0],
          traps: [[x => x["x_2"] + x["x_i"], "It travels the gap between where it starts and the target: subtract."], [x => x["x_i"] - x["x_2"], "Final minus initial: $x_2 - x_i$."]], guide: ["Not quite. Where does it start, and where does it stop?", "$\\Delta x = x_f - x_i$, with $x_f = x_2$."],
          steps: [S.say("Displacement is final position minus initial position:"), S.lines(["\\Delta x = x_2 - x_i"])] },
        { unit: U.m, value: gap, traps: [[x2, "It doesn't start at 0. Subtract $x_i$."]], lines: [`\\Delta x = ${F(x2, 2)} - ${F(xi, 2)}`, `\\Delta x = ${q(gap, U.m)}`] })
        .H("Time to the target", { ask: "Use your expressions from (a) and (b) to derive an expression for the time to reach the target ($t_2$) in terms of $d$, $t_d$, $x_i$, and $x_2$ only, then solve", sym: "t_2", tex: "\\dfrac{t_d(x_2 - x_i)}{d}", vars: [X.d, X.td, X.xi, X.x2], f: x => x["t_d"] * (x["x_2"] - x["x_i"]) / x.d, u: [0, 0, 1],
          traps: [[x => x["t_d"] * x["x_2"] / x.d, "It doesn't start at 0. It only travels $x_2 - x_i$."], [x => x.d * (x["x_2"] - x["x_i"]) / x["t_d"], "Time is distance divided by speed: $t_2 = \\dfrac{\\Delta x}{v}$."]],
          guide: ["Not quite. At a steady speed, how long does it take to travel $\\Delta x$?", "$\\Delta x = vt_2$, so $t_2 = \\dfrac{\\Delta x}{v}$. Replace $\\Delta x$ with (b) and $v$ with (a)."],
          steps: [S.say("Steady speed. Solve for the time, then use (a) and (b):"), S.lines(["\\Delta x = vt_2", "t_2 = \\dfrac{\\Delta x}{v}", "t_2 = \\dfrac{t_d(x_2 - x_i)}{d}"])] },
        { unit: U.s, value: t2, traps: [[A.v * x2 / d, "It doesn't start at 0. It only travels $x_2 - x_i$."]], lines: [`t_2 = \\dfrac{(${A.s})(${F(x2, 2)} - ${F(xi, 2)})}{${F(d, 2)}}`, `t_2 = ${q(t2, U.s)}`] });
      else s.G("Speed", tg(num("Calculate the speed ($v$)", "v", U.ms, v), vTraps(d, A.v), vGuide("", "v")),
          [S.say("Start from the constant velocity equation. In the timed run it goes $d$ in the time $t_d$:"), S.lines(["x_f = vt + x_i", "d = vt_d", `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`])])
        .G("How far it travels", tg(num("Calculate how far it travels to reach the target ($\\Delta x$)", "\\Delta x", U.m, gap), [[x2, "It doesn't start at 0. Subtract where it starts, $x_i$."], [x2 + xi, "Subtract: $\\Delta x = x_2 - x_i$."]],
            ["Not quite. Where does it start, and where does it stop?", "$\\Delta x = x_2 - x_i$."]), [S.say("Final position minus initial position:"), S.lines(["\\Delta x = x_2 - x_i", `\\Delta x = ${F(x2, 2)} - ${F(xi, 2)}`, `\\Delta x = ${q(gap, U.m)}`])])
        .G("Time to the target", tg(num("Calculate the time to reach the target ($t_2$)", "t_2", U.s, t2), [[x2 / v, "It only travels $\\Delta x$ from (b)."], [v * gap, "Solve $\\Delta x = vt_2$ for $t_2$: divide by $v$."]],
            ["Not quite. At a steady speed, how long does it take to travel $\\Delta x$?", "Start from $\\Delta x = vt_2$ and solve for $t_2$."]),
          [S.say("Steady speed. Solve for the time:"), S.lines(["\\Delta x = vt_2", "t_2 = \\dfrac{\\Delta x}{v}", `t_2 = \\dfrac{${sf(gap)}}{${sf(v)}}`, `t_2 = ${q(t2, U.s)}`])]);
      return s.check({ pred: t2, actual, dpA: 2, kind: "pct", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", oneRun: true, runBtn: "Release the buggy", len: x2 + 0.35, d,
      trials: { rows: [{ label: "Time to travel <i>d</i> (s)", vals: trials(t0, 2, 0.012) }] },
      check: { mode: "timeTo", xi, x2, actual, ask: "How long will it take to reach the target? Your prediction:", input: true, unit: "s" } });
  }

  // 1C. Predict where two buggies meet (honors; check run: within 10 cm)
  function labMeet(H) {
    const L = pick([2.40, 2.60, 2.80]), d = 1.00, tA = rnd(2.2, 2.9, 2), tB = rnd(2.8, 3.8, 2), vA0 = d / tA, vB0 = d / tB;
    const xmT = vA0 * L / (vA0 + vB0), actual = +(xmT + sgn() * rnd(0.005, 0.04, 3)).toFixed(2);
    const p = { title: "Predict where two buggies meet",
      intro: `Buggy A starts at $x = 0$ and drives in the + direction. At the same moment, buggy B starts at a position ($x_B$) and drives in the − direction. You time how long each buggy takes to travel a distance ($d$).${card([["d", mU(d)], ["x_B", mU(L)]])}`,
      target: "within 10 cm" };
    const build = rows => {
      const A = avg(rows[0], 2), Bv = avg(rows[1], 2), vA = d / A.v, vB = d / Bv.v, xm = L * Bv.v / (A.v + Bv.v);
      return sheet().avg("Buggy A's average time to travel $d$", "t_A", U.s, A, "Average time, buggy A").avg("Buggy B's average time to travel $d$", "t_B", U.s, Bv, "Average time, buggy B")
        .H("Buggy A's speed", { ask: "Derive an expression for buggy A's speed ($v_A$) in terms of $d$ and $t_A$, then solve", sym: "v_A", tex: "\\dfrac{d}{t_A}", vars: [X.d, X.tA], f: x => x.d / x["t_A"], u: [0, 1, -1],
          traps: [[x => x["t_A"] / x.d, "Upside down: speed is distance divided by time."]], guide: ["Not quite. How far does buggy A go in the time $t_A$?", "Steady speed: $d = v_A t_A$."],
          steps: [S.say("Steady speed. Buggy A goes $d$ in the time $t_A$:"), S.lines(["d = v_A t_A", "v_A = \\dfrac{d}{t_A}"])] },
        { unit: U.ms, value: vA, traps: vTraps(d, A.v), lines: [`v_A = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_A = ${q(vA, U.ms)}`] })
        .H("Buggy B's speed", { ask: "Derive an expression for buggy B's speed ($v_B$) in terms of $d$ and $t_B$, then solve", sym: "v_B", tex: "\\dfrac{d}{t_B}", vars: [X.d, X.tB], f: x => x.d / x["t_B"], u: [0, 1, -1],
          traps: [[x => x["t_B"] / x.d, "Upside down: speed is distance divided by time."]], guide: ["Not quite. How far does buggy B go in the time $t_B$?", "Steady speed: $d = v_B t_B$."],
          steps: [S.say("Same for buggy B:"), S.lines(["v_B = \\dfrac{d}{t_B}"])] },
        { unit: U.ms, value: vB, traps: vTraps(d, Bv.v), lines: [`v_B = \\dfrac{${F(d, 2)}}{${Bv.s}}`, `v_B = ${q(vB, U.ms)}`] })
        .H("Where they meet", { ask: "Use your expressions from (a) and (b) to derive an expression for where the buggies meet ($x_{meet}$) in terms of $x_B$, $t_A$, and $t_B$ only, then solve", sym: "x_{meet}", tex: "\\dfrac{x_B t_B}{t_A + t_B}", vars: [X.xB, X.tA, X.tB], f: x => x["x_B"] * x["t_B"] / (x["t_A"] + x["t_B"]), u: [0, 1, 0],
          traps: [[x => x["x_B"] * x["t_A"] / (x["t_A"] + x["t_B"]), "That's how far buggy B travels. $x_{meet}$ is measured from buggy A's start, at $x = 0$."], [x => x["x_B"] / 2, "They only meet in the middle if their speeds are the same."]],
          guide: ["Not quite. Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when $x_A = x_B$.", "Solve for the meeting time first: $t = \\dfrac{x_B}{v_A + v_B}$. Then $x_{meet} = v_A t$, and use (a) and (b)."],
          steps: [S.say("Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when their positions are equal:"), S.lines(["v_A t = -v_B t + x_B", "t = \\dfrac{x_B}{v_A + v_B}", "x_{meet} = v_A t", "x_{meet} = \\dfrac{v_A x_B}{v_A + v_B}"]),
            S.say("Use (a) and (b); $d$ cancels:"), S.lines(["x_{meet} = \\dfrac{\\dfrac{d}{t_A}x_B}{\\dfrac{d}{t_A} + \\dfrac{d}{t_B}}", "x_{meet} = \\dfrac{x_B t_B}{t_A + t_B}"])] },
        { unit: U.m, value: xm, traps: [[L * A.v / (A.v + Bv.v), "That's how far buggy B travels. Measure from buggy A's start."], [L / 2, "They only meet in the middle if their speeds are the same."]], lines: [`x_{meet} = \\dfrac{(${F(L, 2)})(${Bv.s})}{${A.s} + ${Bv.s}}`, `x_{meet} = ${q(xm, U.m)}`] })
        .check({ pred: xm, actual, dpA: 2, kind: "cm", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", oneRun: true, lanes: 2, len: L, d,
      trials: { rows: [{ label: "Buggy A: time to travel <i>d</i> (s)", vals: trials(tA, 2, 0.012), lane: 0, btn: "Release buggy A" }, { label: "Buggy B: time to travel <i>d</i> (s)", vals: trials(tB, 2, 0.012), lane: 1, btn: "Release buggy B" }] },
      check: { mode: "meet", vB: vB0, actual, ask: "Where will they meet? Your prediction:", input: true, unit: "m" } });
  }

  // =============== 2. Constant acceleration ===============
  // 2A. Acceleration from rest, then predict a new time (the moves of real station 2)
  function labRamp(H) {
    const d1 = pick([0.60, 0.80, 1.00]), d2 = pick([1.20, 1.40, 1.60]), t1 = rnd(1.3, 2.0, 2), a0 = 2 * d1 / (t1 * t1), t2T = Math.sqrt(2 * d2 / a0);
    const actual = +(t2T * (1 + sgn() * rnd(0.003, 0.02, 3))).toFixed(2);
    const p = { title: "Calculate the acceleration from rest, then predict a new time",
      intro: `A cart rolls from rest down a ramp. You time how long it takes to roll from the start line to the first mark, a distance ($d_1$) down the ramp. The check mark is a distance ($d_2$) from the start line.${card([["d_1", mU(d1)], ["d_2", mU(d2)]])}`,
      target: "within 10%" };
    const build = rows => {
      const A = avg(rows[0], 2), a = 2 * d1 / (A.v * A.v), t2 = Math.sqrt(2 * d2 / a), vf = a * t2, s = sheet().avg("Average time from the start line to the $d_1$ mark", "t_1", U.s, A, "Average time");
      const aSteps = [S.say("Start from the position equation. From rest, so $v_i = 0$:"), S.lines(["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", "d_1 = \\tfrac{1}{2}at_1^2", "a = \\dfrac{2d_1}{t_1^2}"])];
      const aTraps = [[d1 / (A.v * A.v), "Check the $\\tfrac{1}{2}$ in $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$. Did it carry through when you solved for $a$?"], [2 * d1 / A.v, "Square the time: $t^2$."], [d1 / A.v, "That's the average velocity, not the acceleration. It starts from rest and speeds up."]];
      if (H) s.H("Acceleration", { ask: "Derive an expression for the cart's acceleration ($a$) in terms of $d_1$ and $t_1$, then solve", sym: "a", tex: "\\dfrac{2d_1}{t_1^2}", vars: [X.d1, X.t1], f: x => 2 * x["d_1"] / (x["t_1"] * x["t_1"]), u: [0, 1, -2],
          traps: [[x => x["d_1"] / (x["t_1"] * x["t_1"]), "Check the $\\tfrac{1}{2}$ in $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$."], [x => 2 * x["d_1"] / x["t_1"], "Square the time."]],
          guide: ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "Start from $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$ with $v_i = 0$ and $x_f = d_1$."], steps: aSteps },
        { unit: U.ms2, value: a, traps: aTraps, lines: [`a = \\dfrac{2(${F(d1, 2)})}{(${A.s})^2}`, `a = ${q(a, U.ms2)}`] })
        .H("Time to the check mark", { ask: "Derive an expression for the time to roll from rest to the $d_2$ mark ($t_2$) in terms of $d_2$ and $a$, then solve. This is your prediction for the check run", sym: "t_2", tex: "\\sqrt{\\dfrac{2d_2}{a}}", vars: [X.d2, X.a], f: x => Math.sqrt(2 * x["d_2"] / x.a), u: [0, 0, 1],
          traps: [[x => 2 * x["d_2"] / x.a, "Take the square root at the end: you solved for $t_2^2$."], [x => Math.sqrt(x["d_2"] / x.a), "Check the $\\tfrac{1}{2}$."]],
          guide: ["Not quite. Same acceleration, from rest to the $d_2$ mark. Which equation links distance and time?", "$d_2 = \\tfrac{1}{2}at_2^2$. Solve for $t_2$."],
          steps: [S.say("Same acceleration, from rest to the $d_2$ mark:"), S.lines(["d_2 = \\tfrac{1}{2}at_2^2", "t_2 = \\sqrt{\\dfrac{2d_2}{a}}"])] },
        { unit: U.s, value: t2, traps: [...tRest(d2, a), [A.v * d2 / d1, "It speeds up, so the time doesn't grow in step with the distance."]], lines: [`t_2 = \\sqrt{\\dfrac{2(${F(d2, 2)})}{${sf(a)}}}`, `t_2 = ${q(t2, U.s)}`] })
        .H("Speed at the check mark", { ask: "Use your expressions from (a) and (b) to derive an expression for the cart's speed at the $d_2$ mark ($v_f$) in terms of $d_1$, $d_2$, and $t_1$ only, then solve", sym: "v_f", tex: "\\dfrac{2\\sqrt{d_1 d_2}}{t_1}", vars: [X.t1, X.d1, X.d2], f: x => 2 * Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], u: [0, 1, -1],
          traps: [[x => Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], "That's the average velocity. It speeds up from rest, so use $v_f = at_2 + v_i$."], [x => 2 * x["d_1"] / x["t_1"], "That's the speed at the $d_1$ mark. You need the speed at the $d_2$ mark."]],
          guide: ["Not quite. Start from $v_f = at + v_i$ at the $d_2$ mark, then replace $a$ and $t_2$.", "Use $a$ from (a) and $t_2$ from (b). Multiply them and simplify."],
          steps: [S.say("Start from the velocity equation at the $d_2$ mark. Use (a) and (b), then simplify:"), S.lines(["v_f = at_2 + v_i", "v_f = \\dfrac{2d_1}{t_1^2}\\sqrt{\\dfrac{2d_2 t_1^2}{2d_1}}", "v_f = \\dfrac{2\\sqrt{d_1 d_2}}{t_1}"])] },
        { unit: U.ms, value: vf, traps: [[Math.sqrt(d1 * d2) / A.v, "That's the average velocity. Check the 2."]], lines: [`v_f = \\dfrac{2\\sqrt{(${F(d1, 2)})(${F(d2, 2)})}}{${A.s}}`, `v_f = ${q(vf, U.ms)}`] });
      else s.G("Acceleration", tg(num("Calculate the cart's acceleration ($a$)", "a", U.ms2, a), aTraps,
            ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "Start from $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$ with $v_i = 0$ and $x_f = d_1$, then solve for $a$."]),
          [S.say("Start from the position equation. From rest, so $v_i = 0$:"), S.lines(["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", `${F(d1, 2)} = \\tfrac{1}{2}a(${A.s})^2`, `a = \\dfrac{2(${F(d1, 2)})}{(${A.s})^2}`, `a = ${q(a, U.ms2)}`])])
        .G("Time to the check mark", tg(num("Calculate the time to roll from rest to the $d_2$ mark ($t_2$). This is your prediction for the check run", "t_2", U.s, t2), [...tRest(d2, a), [A.v * d2 / d1, "It speeds up, so the time doesn't grow in step with the distance. Use your acceleration."]],
            ["Not quite. Same acceleration, from rest to the $d_2$ mark. Which equation links distance and time?", "Use $d_2 = \\tfrac{1}{2}at_2^2$ and solve for $t_2$ (take the square root at the end)."]),
          [S.say("Same acceleration, from rest to the $d_2$ mark:"), S.lines([`${F(d2, 2)} = \\tfrac{1}{2}(${sf(a)})t_2^2`, `t_2 = \\sqrt{\\dfrac{2(${F(d2, 2)})}{${sf(a)}}}`, `t_2 = ${q(t2, U.s)}`])])
        .G("Speed at the check mark", tg(num("Calculate the cart's speed at the $d_2$ mark ($v_f$)", "v_f", U.ms, vf), [[a * A.v, "Use the time to the $d_2$ mark from (b), not $t_1$."], [d2 / t2, "That's the average velocity. It speeds up from rest, so the final speed is bigger."]], vfG("b")),
          [S.say("Start from the velocity equation:"), S.lines(["v_f = at + v_i", `v_f = (${sf(a)})(${sf(t2)}) + 0`, `v_f = ${q(vf, U.ms)}`])]);
      return s.check({ pred: t2, actual, dpA: 2, kind: "pct", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "ramp", meas: "stopwatch", oneRun: true, release: true, len: d2 + 0.25, gate: d1, gateLabel: "d₁ mark",
      trials: { rows: [{ label: "Time from the start line to the <i>d</i><sub>1</sub> mark (s)", vals: trials(t1, 2, 0.012) }] },
      check: { mode: "time", d2, actual, ask: "How long to the $d_2$ mark? Your prediction:", input: true, unit: "s" } });
  }

  // fan cart runs for the data table: 3 velocity vs. time graphs from rest; the student types each Linear Fit slope
  const fanRuns = a0 => { const T = Math.min(2.6, Math.sqrt(2 * 0.95 / a0)), runs = [0, 1, 2].map(() => vtRun(a0 * (1 + (Math.random() * 2 - 1) * 0.025), 0, T));
    return { T, runs, vals: runs.map(r => +F(r.fit.m, 2)), vmax: Math.max(0.4, Math.ceil(a0 * T * 1.15 * 10) / 10) }; };
  const fanIntro = "A Smart Cart with a fan starts from rest on a level track. You record its velocity graph 3 times and use Linear Fit; each slope is its acceleration.";

  // 2B. Fan cart: acceleration from a velocity graph, then the time between two marks
  function labFan(H) {
    const a0 = rnd(0.30, 0.60, 2), R = fanRuns(a0), aAct = a0 * (1 + sgn() * rnd(0.004, 0.025, 3));
    const D1 = pick([0.20, 0.25, 0.30]), D2 = pick([0.90, 1.00]), actual = +(Math.sqrt(2 * D2 / aAct) - Math.sqrt(2 * D1 / aAct)).toFixed(2);
    const p = { title: "Fan cart: calculate the time between two marks",
      intro: `${fanIntro} Predict how long it takes to go from the first mark, a distance ($d_1$) from the start, to the second mark, a distance ($d_2$) from the start.${card([["d_1", mU(D1)], ["d_2", mU(D2)]])}`,
      target: "within 10%" };
    const build = rows => {
      const A = avg(rows[0], 2), a = A.v, t1 = Math.sqrt(2 * D1 / a), t2 = Math.sqrt(2 * D2 / a), dt = t2 - t1, s = sheet().avg("Average acceleration", "a", U.ms2, A, "Average acceleration");
      const tSteps = k => [S.say(`Start from the position equation. From rest at the start, so $v_i = 0$:`), S.lines(["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", `d_${k} = \\tfrac{1}{2}at_${k}^2`, `t_${k} = \\sqrt{\\dfrac{2d_${k}}{a}}`])];
      const tG = k => ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", `Use $d_${k} = \\tfrac{1}{2}at_${k}^2$ and solve for $t_${k}$ (take the square root at the end).`];
      if (H) s.H("Time to the first mark", { ask: "Derive an expression for the time from the start to the $d_1$ mark ($t_1$) in terms of $d_1$ and $a$, then solve", sym: "t_1", tex: "\\sqrt{\\dfrac{2d_1}{a}}", vars: [X.d1, X.a], f: x => Math.sqrt(2 * x["d_1"] / x.a), u: [0, 0, 1],
          traps: [[x => 2 * x["d_1"] / x.a, "Take the square root at the end."], [x => Math.sqrt(x["d_1"] / x.a), "Check the $\\tfrac{1}{2}$."]], guide: tG(1), steps: tSteps(1) },
        { unit: U.s, value: t1, traps: tRest(D1, a), lines: [`t_1 = \\sqrt{\\dfrac{2(${F(D1, 2)})}{${A.s}}}`, `t_1 = ${q(t1, U.s)}`] })
        .H("Time to the second mark", { ask: "Derive an expression for the time from the start to the $d_2$ mark ($t_2$) in terms of $d_2$ and $a$, then solve", sym: "t_2", tex: "\\sqrt{\\dfrac{2d_2}{a}}", vars: [X.d2, X.a], f: x => Math.sqrt(2 * x["d_2"] / x.a), u: [0, 0, 1],
          traps: [[x => 2 * x["d_2"] / x.a, "Take the square root at the end."], [x => Math.sqrt(x["d_2"] / x.a), "Check the $\\tfrac{1}{2}$."]], guide: tG(2), steps: tSteps(2) },
        { unit: U.s, value: t2, traps: tRest(D2, a), lines: [`t_2 = \\sqrt{\\dfrac{2(${F(D2, 2)})}{${A.s}}}`, `t_2 = ${q(t2, U.s)}`] })
        .H("Time between the marks", { ask: "Use your expressions from (a) and (b) to derive an expression for the time between the marks ($\\Delta t$) in terms of $d_1$, $d_2$, and $a$ only, then solve", sym: "\\Delta t", tex: "\\sqrt{\\dfrac{2d_2}{a}} - \\sqrt{\\dfrac{2d_1}{a}}", vars: [X.d1, X.d2, X.a], f: x => Math.sqrt(2 * x["d_2"] / x.a) - Math.sqrt(2 * x["d_1"] / x.a), u: [0, 0, 1],
          traps: [[x => Math.sqrt(2 * (x["d_2"] - x["d_1"]) / x.a), "That would be right only if it started from rest at the $d_1$ mark. It's already moving there. Subtract (a) from (b)."], [x => Math.sqrt(2 * x["d_1"] / x.a) - Math.sqrt(2 * x["d_2"] / x.a), "Later minus earlier: $t_2 - t_1$."]],
          guide: ["Not quite. You have the time to reach each mark. How do you get the time between them?", "$\\Delta t = t_2 - t_1$: (b) minus (a)."], steps: [S.say("The time between the marks is the difference, (b) minus (a):"), S.lines(["\\Delta t = t_2 - t_1", "\\Delta t = \\sqrt{\\dfrac{2d_2}{a}} - \\sqrt{\\dfrac{2d_1}{a}}"])] },
        { unit: U.s, value: dt, traps: [[Math.sqrt(2 * (D2 - D1) / a), "It's already moving at the $d_1$ mark. Use (b) minus (a)."], [t2, "That's the time to the $d_2$ mark. Subtract the time to the $d_1$ mark."]], lines: [`\\Delta t = ${sf(t2)} - ${sf(t1)}`, `\\Delta t = ${q(dt, U.s)}`] });
      else s.G("Time to the first mark", tg(num("Calculate the time from the start to the $d_1$ mark ($t_1$)", "t_1", U.s, t1), tRest(D1, a), tG(1)),
          [S.say("Start from the position equation. From rest, so $v_i = 0$:"), S.lines(["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", `${F(D1, 2)} = \\tfrac{1}{2}(${A.s})t_1^2`, `t_1 = \\sqrt{\\dfrac{2(${F(D1, 2)})}{${A.s}}}`, `t_1 = ${q(t1, U.s)}`])])
        .G("Time to the second mark", tg(num("Calculate the time from the start to the $d_2$ mark ($t_2$)", "t_2", U.s, t2), tRest(D2, a), tG(2)),
          [S.say("Same equation, to the $d_2$ mark:"), S.lines([`${F(D2, 2)} = \\tfrac{1}{2}(${A.s})t_2^2`, `t_2 = \\sqrt{\\dfrac{2(${F(D2, 2)})}{${A.s}}}`, `t_2 = ${q(t2, U.s)}`])])
        .G("Time between the marks", tg(num("Calculate the time between the marks ($\\Delta t$)", "\\Delta t", U.s, dt), [[Math.sqrt(2 * (D2 - D1) / a), "It's already moving at the $d_1$ mark. Subtract (a) from (b)."], [t2 + t1, "Subtract: $\\Delta t = t_2 - t_1$."]],
            ["Not quite. You have the time to reach each mark. How do you get the time between them?", "$\\Delta t = t_2 - t_1$: (b) minus (a)."]), [S.say("(b) minus (a):"), S.lines(["\\Delta t = t_2 - t_1", `\\Delta t = ${sf(t2)} - ${sf(t1)}`, `\\Delta t = ${q(dt, U.s)}`])]);
      return s.check({ pred: dt, actual, dpA: 2, kind: "pct", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "fan", graphRuns: true, runs: R.runs, T: R.T, vmax: R.vmax, len: D2 + 0.2,
      trials: { rows: [{ label: "Linear Fit slope (m/s²)", vals: R.vals }] },
      check: { mode: "fanBetween", D1, D2, a: aAct, actual, ask: "How long from $d_1$ to $d_2$? Your prediction:", input: true, unit: "s" } });
  }

  // 2C. Fan cart launched with a speed: speed and time between two points (honors)
  function labFanPush(H) {
    const a0 = rnd(0.30, 0.60, 2), R = fanRuns(a0), aAct = a0 * (1 + sgn() * rnd(0.004, 0.02, 3));
    const v1 = rnd(0.25, 0.45, 2), dd = pick([0.50, 0.60, 0.70]), S0 = 0.30, actual = +Math.sqrt(v1 * v1 + 2 * aAct * dd).toFixed(2);
    const p = { title: "Fan cart: calculate the speed and time between two points (not from rest)",
      intro: `${fanIntro} In the check run, the cart's spring launcher gives it a speed ($v_1$) at the start mark. The second mark is a distance ($d$) past the start mark.${card([["v_1", `${F(v1, 2)}\\text{ m/s}`], ["d", mU(dd)]])}`,
      target: "within 10%" };
    const build = rows => {
      const A = avg(rows[0], 2), a = A.v, v2 = Math.sqrt(v1 * v1 + 2 * a * dd), tt = (v2 - v1) / a;
      return sheet().avg("Average acceleration", "a", U.ms2, A, "Average acceleration")
        .H("Speed at the second mark", { ask: "Derive an expression for the speed at the second mark ($v_2$) in terms of $v_1$, $a$, and $d$, then solve. This is your prediction for the check run", sym: "v_2", tex: "\\sqrt{v_1^2 + 2ad}", vars: [X.v1, X.a, X.d], f: x => Math.sqrt(x["v_1"] * x["v_1"] + 2 * x.a * x.d), u: [0, 1, -1],
          traps: [[x => Math.sqrt(2 * x.a * x.d), "That's from rest. The cart already has $v_1$ at the start mark."], [x => x["v_1"] * x["v_1"] + 2 * x.a * x.d, "Take the square root at the end."], [x => x["v_1"] + Math.sqrt(2 * x.a * x.d), "Keep $v_1^2$ inside the square root."]],
          guide: ["Not quite. No time is given. Which kinematic equation doesn't need the time?", "Start from $v_f^2 = v_i^2 + 2a(x_f - x_i)$ with $v_i = v_1$ and $x_f - x_i = d$."],
          steps: [S.say("No time is given, so start from the $v^2$ equation. This time $v_i$ is not zero:"), S.lines(["v_f^2 = v_i^2 + 2a(x_f - x_i)", "v_2^2 = v_1^2 + 2ad", "v_2 = \\sqrt{v_1^2 + 2ad}"])] },
        { unit: U.ms, value: v2, traps: [[Math.sqrt(2 * a * dd), "That's from rest. Include $v_1$."], [v1 * v1 + 2 * a * dd, "Take the square root at the end."]], lines: [`v_2 = \\sqrt{(${F(v1, 2)})^2 + 2(${A.s})(${F(dd, 2)})}`, `v_2 = ${q(v2, U.ms)}`] })
        .H("Time between the marks", { ask: "Use your expression from (a) to derive an expression for the time between the marks ($t$) in terms of $v_1$, $a$, and $d$ only, then solve", sym: "t", tex: "\\dfrac{\\sqrt{v_1^2 + 2ad} - v_1}{a}", vars: [X.v1, X.a, X.d], f: x => (Math.sqrt(x["v_1"] * x["v_1"] + 2 * x.a * x.d) - x["v_1"]) / x.a, u: [0, 0, 1],
          traps: [[x => Math.sqrt(x["v_1"] * x["v_1"] + 2 * x.a * x.d) / x.a, "It doesn't start from rest. Subtract $v_1$: $t = \\dfrac{v_2 - v_1}{a}$."], [x => Math.sqrt(2 * x.d / x.a), "That's from rest. The cart already has $v_1$."]],
          guide: ["Not quite. Which equation links the two speeds, the acceleration, and the time?", "Start from $v_f = at + v_i$, solve for $t$, then replace $v_2$ with (a)."],
          steps: [S.say("Start from the velocity equation, solve for $t$, then use (a):"), S.lines(["v_f = at + v_i", "t = \\dfrac{v_2 - v_1}{a}", "t = \\dfrac{\\sqrt{v_1^2 + 2ad} - v_1}{a}"])] },
        { unit: U.s, value: tt, traps: [[v2 / a, "Subtract $v_1$ first."], [dd / v2, "It speeds up, so it isn't going $v_2$ the whole way."]], lines: [`t = \\dfrac{${sf(v2)} - ${F(v1, 2)}}{${A.s}}`, `t = ${q(tt, U.s)}`] })
        .check({ pred: v2, actual, dpA: 2, kind: "pct", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "fan", graphRuns: true, runs: R.runs, T: R.T, vmax: R.vmax, len: S0 + dd + 0.25,
      trials: { rows: [{ label: "Linear Fit slope (m/s²)", vals: R.vals }] },
      check: { mode: "fanPush", S0, d: dd, v1, actual, ask: "What will the Smart Cart read at the second mark? Your prediction:", input: true, unit: "m/s" } });
  }

  // =============== 3. Projectiles (a marble off a table) ===============
  const yLines = (yf, hs) => [S.say(`y-world: $y_i = ${hs}$, $y_f = ${yf}$, $v_{iy} = 0$ (it rolls off horizontally), $a_y = -g$:`),
    S.lines(["y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", `${yf} = \\tfrac{1}{2}(-g)t^2 + 0 + ${hs}`, yf === "0" ? `t = \\sqrt{\\dfrac{2${hs}}{g}}` : `t = \\sqrt{\\dfrac{2(${hs} - ${yf})}{g}}`])];
  const missReasons = [["The marble rolled a little slower in the check run than in the timed run", "Landing short means less horizontal distance in the same fall time, so the marble left the table a little slower than in your timed run."],
    ["Human error", "Too vague: say what physically happened to the marble."], ["Gravity was stronger during the check run", "Gravity doesn't change between runs."]];
  const rollStem = "A marble rolls down a small ramp, across the table at a steady speed, and off the edge onto the floor. You time how long it takes to roll between two tape marks a distance ($d$) apart.";

  // 3A. Predict where a marble lands on a floor target (the moves of real station 3)
  function labFloor(H) {
    const h = pick([0.800, 0.850, 0.900, 0.950, 1.000]), d = pick([1.00, 1.20, 1.40]), vx0 = rnd(0.55, 0.80, 2);
    const t = Math.sqrt(2 * h / G), dxT = vx0 * t, miss = Math.random() < 0.4, order = shuffle(3);
    const actual = +(dxT + (miss ? -rnd(0.06, 0.09, 3) : sgn() * rnd(0.004, 0.025, 3))).toFixed(3);
    const p = { title: "Predict where a marble lands",
      intro: `${rollStem} The table has a height ($h$).${card([["d", mU(d)], ["h", mU(h, 3)]])}`, target: "within 5 cm" };
    const build = rows => {
      const A = avg(rows[0], 2), vx = d / A.v, dx = vx * t, s = sheet().avg("Average time to travel $d$", "t_d", U.s, A, "Average time");
      if (H) s.H("Launch speed", { ask: "Derive an expression for the launch speed ($v_x$) in terms of $d$ and $t_d$, then solve", sym: "v_x", tex: "\\dfrac{d}{t_d}", vars: [X.d, X.td], f: x => x.d / x["t_d"], u: [0, 1, -1],
          traps: [[x => x["t_d"] / x.d, "Upside down: speed is distance divided by time."]], guide: vxG,
          steps: [S.say("On the tabletop it rolls at a steady speed:"), S.lines(["x_f = v_x t + x_i", "d = v_x t_d", "v_x = \\dfrac{d}{t_d}"])] },
        { unit: U.ms, value: vx, traps: vTraps(d, A.v), lines: [`v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`] })
        .H("Fall time", { ask: "Derive an expression for the fall time ($t$) in terms of $h$ and $g$, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2h}{g}}", vars: [X.h, X.g], f: x => Math.sqrt(2 * x.h / x.g), u: [0, 0, 1],
          traps: [[x => 2 * x.h / x.g, "Take the square root at the end."], [x => Math.sqrt(x.h / x.g), "Check the $\\tfrac{1}{2}$."]], guide: fallG("h"), steps: yLines("0", "h") },
        { unit: U.s, value: t, traps: [[A.v, "That's the time on the tabletop. The fall time comes from the y-world."], ...fallT(h)], lines: [`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`] })
        .H("Where it lands", { ask: "Use your expressions from (a) and (b) to derive an expression for where it lands ($\\Delta x$) in terms of $d$, $t_d$, $h$, and $g$ only, then solve. This is your prediction for the check run", sym: "\\Delta x", tex: "\\dfrac{d}{t_d}\\sqrt{\\dfrac{2h}{g}}", vars: [X.d, X.td, X.h, X.g], f: x => x.d / x["t_d"] * Math.sqrt(2 * x.h / x.g), u: [0, 1, 0],
          traps: [[x => x["t_d"] / x.d * Math.sqrt(2 * x.h / x.g), "Check the launch speed from (a)."], [x => x.d / x["t_d"] * x["t_d"], "Use the fall time from (b), not the tabletop time."]],
          guide: ["Not quite. In the air it keeps its launch speed. How long is it in the air?", "x-world: $\\Delta x = v_x t$. Replace $v_x$ with (a) and $t$ with (b)."],
          steps: [S.say("x-world, no horizontal acceleration. Use (a) and (b):"), S.lines(["\\Delta x = v_x t", "\\Delta x = \\dfrac{d}{t_d}\\sqrt{\\dfrac{2h}{g}}"])] },
        { unit: U.m, value: dx, traps: [[vx * A.v, "Use the fall time from (b), not the tabletop time."]], lines: [`\\Delta x = \\dfrac{${F(d, 2)}}{${A.s}}\\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `\\Delta x = ${q(dx, U.m)}`] });
      else s.G("Launch speed", tg(num("Calculate the marble's launch speed ($v_x$)", "v_x", U.ms, vx), vTraps(d, A.v), vGuide("On the tabletop it rolls at a steady speed.", "v_x")),
          [S.say("On the tabletop it rolls at a steady speed:"), S.lines(["x_f = v_x t + x_i", "d = v_x t_d", `v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`])])
        .G("Fall time", tg(num("Calculate the marble's fall time ($t$) from the table edge to the floor", "t", U.s, t), [[A.v, "That's the time on the tabletop. The fall time comes from the y-world."], ...fallT(h)], fallG("h")),
          [S.say(`y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$:`), S.lines(["y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", `0 = \\tfrac{1}{2}(-9.8)t^2 + 0 + ${F(h, 3)}`, `t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`])])
        .G("Where it lands", tg(num("Calculate where it lands ($\\Delta x$). This is your prediction for the check run", "\\Delta x", U.m, dx), [[vx * A.v, "Use the fall time from (b), not the tabletop time."], [vx / t, "Multiply: $\\Delta x = v_x t$."]],
            ["Not quite. In the air it keeps its launch speed. How long is it in the air?", "x-world: $\\Delta x = v_x t$, with $v_x$ from (a) and the fall time from (b)."]),
          [S.say("x-world, no horizontal acceleration:"), S.lines(["\\Delta x = v_x t", `\\Delta x = (${sf(vx)})(${sf(t)})`, `\\Delta x = ${q(dx, U.m)}`])]);
      return s.check({ pred: dx, actual, dpA: 3, kind: "cm", limit: 5, reasons: miss ? missReasons : null, order }).done();
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", oneRun: true, labels: { dx: dxT }, runBtn: "Release the marble", h, hmax: h, xmax: dxT * 1.15 + 0.08,
      trials: { rows: [{ label: "Time to travel <i>d</i> (s)", vals: trials(d / vx0, 2, 0.012) }] },
      check: { mode: "floor", actual, ask: "Tape the target where you predict. Distance from the table:", input: true, unit: "m", btn: "Release the marble", max: 2.5 } });
  }

  // 3B. Launch speed from where a marble lands (meter stick), then a lower table
  function labTable(H) {
    const h = pick([0.800, 0.850, 0.900, 0.950, 1.000]), vx0 = rnd(1.0, 1.6, 2), t = Math.sqrt(2 * h / G), dxT = vx0 * t;
    const h2 = pick([0.400, 0.450, 0.500, 0.550]), t2 = Math.sqrt(2 * h2 / G), actual = +(vx0 * t2 * (1 + sgn() * rnd(0.004, 0.02, 3))).toFixed(3);
    const p = { title: "Calculate the launch speed from where a marble lands",
      intro: `A marble rolls off a table with a height ($h$) and lands on the floor. You roll it 3 times from the same spot and read each landing distance ($\\Delta x$) off the meter stick. Then the marble rolls off a lower table with a height ($h_2$) at the same speed.${card([["h", mU(h, 3)], ["h_2", mU(h2, 3)]])}`,
      target: "within 5 cm" };
    const build = rows => {
      const A = avg(rows[0], 3), vx = A.v / t, dx2 = vx * t2, s = sheet().avg("Average landing distance", "\\Delta x", U.m, A, "Average landing distance");
      if (H) s.H("Fall time", { ask: "Derive an expression for the fall time ($t$) in terms of $h$ and $g$, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2h}{g}}", vars: [X.h, X.g], f: x => Math.sqrt(2 * x.h / x.g), u: [0, 0, 1],
          traps: [[x => 2 * x.h / x.g, "Take the square root at the end."], [x => Math.sqrt(x.h / x.g), "Check the $\\tfrac{1}{2}$."]], guide: fallG("h"), steps: yLines("0", "h") },
        { unit: U.s, value: t, traps: fallT(h), lines: [`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`] })
        .H("Launch speed", { ask: "Derive an expression for the launch speed ($v_x$) in terms of $\\Delta x$ and $t$, then solve", sym: "v_x", tex: "\\dfrac{\\Delta x}{t}", vars: [X.dx, X.t], f: x => x["Δx"] / x.t, u: [0, 1, -1],
          traps: [[x => x.t / x["Δx"], "Upside down: $v_x = \\dfrac{\\Delta x}{t}$."], [x => x["Δx"] * x.t, "Divide by the fall time; don't multiply."]], guide: ["Not quite. In the x-world there's no acceleration. Which distance and which time go together?", "x-world: $\\Delta x = v_x t$."],
          steps: [S.say("x-world, no horizontal acceleration:"), S.lines(["\\Delta x = v_x t", "v_x = \\dfrac{\\Delta x}{t}"])] },
        { unit: U.ms, value: vx, traps: [[A.v * t, "Divide by the fall time; don't multiply."]], lines: [`v_x = \\dfrac{${A.s}}{${sf(t)}}`, `v_x = ${q(vx, U.ms)}`] })
        .H("The lower table", { ask: "Use your expressions from (a) and (b) to derive an expression for where it lands off the lower table ($\\Delta x_2$) in terms of $\\Delta x$, $h$, and $h_2$ only, then solve", sym: "\\Delta x_2", tex: "\\Delta x\\sqrt{\\dfrac{h_2}{h}}", vars: [X.dx, X.h, X.h2], f: x => x["Δx"] * Math.sqrt(x["h_2"] / x.h), u: [0, 1, 0],
          traps: [[x => x["Δx"] * x["h_2"] / x.h, "Missing a square root: the fall time goes as $\\sqrt{h}$."], [x => x["Δx"] * Math.sqrt(x.h / x["h_2"]), "Upside down: a lower table means less time in the air, so it lands closer."]],
          guide: ["Not quite. Same launch speed, new fall time. Write $\\Delta x_2 = v_x t_2$, then substitute.", "Use $v_x$ from (b), with $t$ from (a), and $t_2 = \\sqrt{\\dfrac{2h_2}{g}}$. The $g$ and the 2 cancel."],
          steps: [S.say("Same launch speed, new fall time $t_2 = \\sqrt{\\dfrac{2h_2}{g}}$. Use (a) and (b); $g$ cancels:"), S.lines(["\\Delta x_2 = v_x t_2", "\\Delta x_2 = \\dfrac{\\Delta x}{\\sqrt{\\dfrac{2h}{g}}}\\sqrt{\\dfrac{2h_2}{g}}", "\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{h_2}{h}}"])] },
        { unit: U.m, value: dx2, traps: [[A.v * h2 / h, "Missing the square root."], [A.v * Math.sqrt(h / h2), "Upside down: it lands closer off the lower table."]], lines: [`\\Delta x_2 = (${A.s})\\sqrt{\\dfrac{${F(h2, 3)}}{${F(h, 3)}}}`, `\\Delta x_2 = ${q(dx2, U.m)}`] });
      else s.G("Fall time", tg(num("Calculate the fall time ($t$) from the table", "t", U.s, t), fallT(h), fallG("h")),
          [S.say("y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$:"), S.lines(["y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", `0 = \\tfrac{1}{2}(-9.8)t^2 + 0 + ${F(h, 3)}`, `t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`])])
        .G("Launch speed", tg(num("Calculate the launch speed ($v_x$)", "v_x", U.ms, vx), [[t / A.v, "Upside down: $v_x = \\dfrac{\\Delta x}{t}$."], [A.v * t, "Divide by the fall time; don't multiply."]],
            ["Not quite. In the x-world there's no acceleration. Which distance and which time go together?", "x-world: $\\Delta x = v_x t$, with your average landing distance and the fall time from (a)."]),
          [S.say("x-world, no horizontal acceleration:"), S.lines(["\\Delta x = v_x t", `v_x = \\dfrac{${A.s}}{${sf(t)}}`, `v_x = ${q(vx, U.ms)}`])])
        .G("Fall time, lower table", tg(num("Calculate the fall time from the lower table ($t_2$)", "t_2", U.s, t2), [[t, "That's the fall time from the first table. The lower table has a new fall time."], ...fallT(h2)], fallG("h_2")),
          [S.say("y-world again, now from $h_2$:"), S.lines([`0 = \\tfrac{1}{2}(-9.8)t_2^2 + 0 + ${F(h2, 3)}`, `t_2 = \\sqrt{\\dfrac{2(${F(h2, 3)})}{9.8}}`, `t_2 = ${q(t2, U.s)}`])])
        .G("Where it lands", tg(num("Calculate where it lands off the lower table ($\\Delta x_2$)", "\\Delta x_2", U.m, dx2), [[vx * t, "Use the new fall time from (c)."], [A.v, "Same launch speed but less time in the air, so it lands closer."]],
            ["Not quite. Same launch speed as before. How long is it in the air now?", "x-world: $\\Delta x_2 = v_x t_2$, with $v_x$ from (b) and $t_2$ from (c)."]),
          [S.say("Same launch speed:"), S.lines(["\\Delta x_2 = v_x t_2", `\\Delta x_2 = (${sf(vx)})(${sf(t2)})`, `\\Delta x_2 = ${q(dx2, U.m)}`])]);
      return s.check({ pred: dx2, actual, dpA: 3, kind: "cm", limit: 5 }).done();
    };
    return withLab(p, build, { kind: "table", stick: true, runBtn: "Release the marble", h, hmax: h, xmax: Math.max(dxT * 1.08, 0.5) + 0.08,
      trials: { rows: [{ label: "Landing distance Δ<i>x</i> (m)", vals: trials(dxT, 3, 0.012) }] },
      check: { mode: "lower", h2, actual, ask: "The marble rolls off the lower table. Where will it land? Your prediction:", input: true, unit: "m" } });
  }

  // 3C. Predict where a marble lands in a cup (honors; target within 4 cm)
  function labCup(H) {
    const h = pick([0.900, 0.950, 1.000]), hc = pick([0.100, 0.120, 0.150]), d = pick([1.00, 1.20]), vx0 = rnd(0.55, 0.80, 2);
    const t = Math.sqrt(2 * (h - hc) / G), dxT = vx0 * t, miss = Math.random() < 0.4, order = shuffle(3);
    const actual = +(dxT + (miss ? -rnd(0.05, 0.08, 3) : sgn() * rnd(0.004, 0.02, 3))).toFixed(3);
    const p = { title: "Predict where a marble lands in a cup",
      intro: `${rollStem} The table has a height ($h$). A cup with a height ($h_c$) sits on the floor where you predict the marble will land in it.${card([["d", mU(d)], ["h", mU(h, 3)], ["h_c", mU(hc, 3)]])}`, target: "within 4 cm, in the cup" };
    const build = rows => {
      const A = avg(rows[0], 2), vx = d / A.v, dx = vx * t;
      return sheet().avg("Average time to travel $d$", "t_d", U.s, A, "Average time")
        .H("Launch speed", { ask: "Derive an expression for the launch speed ($v_x$) in terms of $d$ and $t_d$, then solve", sym: "v_x", tex: "\\dfrac{d}{t_d}", vars: [X.d, X.td], f: x => x.d / x["t_d"], u: [0, 1, -1],
          traps: [[x => x["t_d"] / x.d, "Upside down: speed is distance divided by time."]], guide: vxG,
          steps: [S.say("On the tabletop it rolls at a steady speed:"), S.lines(["d = v_x t_d", "v_x = \\dfrac{d}{t_d}"])] },
        { unit: U.ms, value: vx, traps: vTraps(d, A.v), lines: [`v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`] })
        .H("Fall time to the cup", { ask: "Derive an expression for the fall time to the cup's rim ($t$) in terms of $h$, $h_c$, and $g$, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2(h - h_c)}{g}}", vars: [X.h, X.hc, X.g], f: x => Math.sqrt(2 * (x.h - x["h_c"]) / x.g), u: [0, 0, 1],
          traps: [[x => Math.sqrt(2 * x.h / x.g), "That's the fall time to the floor. It's caught at the cup's rim, $h_c$ above the floor, so $y_f = h_c$."], [x => Math.sqrt(2 * (x.h + x["h_c"]) / x.g), "It falls from $h$ down to $h_c$: that's $h - h_c$."]],
          guide: ["Not quite. The fall time comes from the y-world. Where does the fall end?", "y-world: $y_i = h$, $y_f = h_c$, $v_{iy} = 0$, $a_y = -g$."], steps: yLines("h_c", "h") },
        { unit: U.s, value: t, traps: [[Math.sqrt(2 * h / G), "That's the fall time to the floor. It stops falling at the cup's rim."]], lines: [`t = \\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `t = ${q(t, U.s)}`] })
        .H("Where to put the cup", { ask: "Use your expressions from (a) and (b) to derive an expression for how far from the table to put the cup ($\\Delta x$) in terms of $d$, $t_d$, $h$, $h_c$, and $g$ only, then solve", sym: "\\Delta x", tex: "\\dfrac{d}{t_d}\\sqrt{\\dfrac{2(h - h_c)}{g}}", vars: [X.d, X.td, X.h, X.hc, X.g], f: x => x.d / x["t_d"] * Math.sqrt(2 * (x.h - x["h_c"]) / x.g), u: [0, 1, 0],
          traps: [[x => x.d / x["t_d"] * Math.sqrt(2 * x.h / x.g), "That's where it would hit the floor. Use the fall time to the cup's rim from (b)."]],
          guide: ["Not quite. In the air it keeps its launch speed. How long is it in the air?", "x-world: $\\Delta x = v_x t$. Replace $v_x$ with (a) and $t$ with (b)."],
          steps: [S.say("x-world, no horizontal acceleration. Use (a) and (b):"), S.lines(["\\Delta x = v_x t", "\\Delta x = \\dfrac{d}{t_d}\\sqrt{\\dfrac{2(h - h_c)}{g}}"])] },
        { unit: U.m, value: dx, traps: [[vx * Math.sqrt(2 * h / G), "That's where it would hit the floor. It's caught at the cup's rim."]], lines: [`\\Delta x = \\dfrac{${F(d, 2)}}{${A.s}}\\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `\\Delta x = ${q(dx, U.m)}`] })
        .check({ pred: dx, actual, dpA: 3, kind: "cm", limit: 4, reasons: miss ? missReasons : null, order }).done();
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", oneRun: true, runBtn: "Release the marble", h, hmax: h, xmax: Math.max(vx0 * Math.sqrt(2 * h / G), dxT) * 1.15 + 0.08,
      trials: { rows: [{ label: "Time to travel <i>d</i> (s)", vals: trials(d / vx0, 2, 0.012) }] },
      check: { mode: "cup", hc, actual, ask: "Put the cup where you predict. Distance from the table:", input: true, unit: "m", btn: "Place the cup and release", max: 2.5 } });
  }

  // 3D. Calculate the table's height (honors): time across the tabletop + landing distance, then check with a meter stick
  function labHeight(H) {
    const h = rnd(0.780, 1.050, 3), d = pick([1.00, 1.20]), vx0 = rnd(0.55, 0.80, 2), tf = Math.sqrt(2 * h / G);
    const ts = trials(d / vx0, 2, 0.012), lands = ts.map(tt => +(d / tt * tf * (1 + (Math.random() - 0.5) * 0.008)).toFixed(3));
    const p = { title: "Calculate the height of the table",
      intro: `${rollStem} For 3 runs, you time how long it takes to travel $d$ and read where it lands ($\\Delta x$) off the meter stick. Calculate the table's height ($h$), then check it with a meter stick.${card([["d", mU(d)]])}`,
      target: "within 5%" };
    const build = rows => {
      const A = avg(rows[0], 2), Dx = avg(rows[1], 3), vx = d / A.v, tt = Dx.v / vx, hc = 0.5 * G * tt * tt;
      return sheet().avg("Average time to travel $d$", "t_d", U.s, A, "Average time").avg("Average landing distance", "\\Delta x", U.m, Dx, "Average landing distance")
        .H("Launch speed", { ask: "Derive an expression for the launch speed ($v_x$) in terms of $d$ and $t_d$, then solve", sym: "v_x", tex: "\\dfrac{d}{t_d}", vars: [X.d, X.td], f: x => x.d / x["t_d"], u: [0, 1, -1],
          traps: [[x => x["t_d"] / x.d, "Upside down: speed is distance divided by time."]], guide: vxG,
          steps: [S.say("On the tabletop it rolls at a steady speed:"), S.lines(["d = v_x t_d", "v_x = \\dfrac{d}{t_d}"])] },
        { unit: U.ms, value: vx, traps: vTraps(d, A.v), lines: [`v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`] })
        .H("Fall time", { ask: "Derive an expression for the fall time ($t$) in terms of $\\Delta x$ and $v_x$, then solve", sym: "t", tex: "\\dfrac{\\Delta x}{v_x}", vars: [X.dx, X.vx], f: x => x["Δx"] / x["v_x"], u: [0, 0, 1],
          traps: [[x => x["v_x"] / x["Δx"], "Upside down: $t = \\dfrac{\\Delta x}{v_x}$."]], guide: ["Not quite. In the air it keeps its launch speed. How long does it take to travel $\\Delta x$?", "x-world: $\\Delta x = v_x t$. Solve for $t$."],
          steps: [S.say("x-world, no horizontal acceleration. The landing distance gives the fall time:"), S.lines(["\\Delta x = v_x t", "t = \\dfrac{\\Delta x}{v_x}"])] },
        { unit: U.s, value: tt, traps: [[A.v, "That's the tabletop time. The fall time comes from the landing distance."]], lines: [`t = \\dfrac{${Dx.s}}{${sf(vx)}}`, `t = ${q(tt, U.s)}`] })
        .H("Height of the table", { ask: "Use your expressions from (a) and (b) to derive an expression for the height of the table ($h$) in terms of $d$, $t_d$, $\\Delta x$, and $g$ only, then solve", sym: "h", tex: "\\dfrac{g\\,\\Delta x^2 t_d^2}{2d^2}", vars: [X.d, X.td, X.dx, X.g], f: x => x.g * x["Δx"] * x["Δx"] * x["t_d"] * x["t_d"] / (2 * x.d * x.d), u: [0, 1, 0],
          traps: [[x => x.g * x["t_d"] * x["t_d"] / 2, "That uses the tabletop time as the fall time. Use (b)."], [x => x.g * x["Δx"] * x["t_d"] / (2 * x.d), "Square the fall time: $h = \\tfrac{1}{2}gt^2$."]],
          guide: ["Not quite. Which world gives the height from the fall time?", "y-world: $0 = \\tfrac{1}{2}(-g)t^2 + 0 + h$, so $h = \\tfrac{1}{2}gt^2$. Then $t = \\dfrac{\\Delta x}{v_x}$ from (b) and $v_x$ from (a)."],
          steps: [S.say("y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$. Solve for $h$, then use (a) and (b):"), S.lines(["0 = \\tfrac{1}{2}(-g)t^2 + 0 + h", "h = \\tfrac{1}{2}gt^2", "t = \\dfrac{\\Delta x}{v_x} = \\dfrac{\\Delta x\\,t_d}{d}", "h = \\dfrac{g\\,\\Delta x^2 t_d^2}{2d^2}"])] },
        { unit: U.m, value: hc, traps: [[0.5 * G * A.v * A.v, "That uses the tabletop time as the fall time."]], lines: [`h = \\dfrac{(9.8)(${Dx.s})^2(${A.s})^2}{2(${F(d, 2)})^2}`, `h = ${q(hc, U.m)}`] })
        .check({ pred: hc, actual: h, dpA: 3, kind: "pct", limit: 5 }).done();
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", stick: true, stickRow: 1, hideH: true, labels: { dx: vx0 * tf }, runBtn: "Release the marble", h, hmax: h, xmax: vx0 * tf * 1.15 + 0.08,
      trials: { rows: [{ label: "Time to travel <i>d</i> (s)", vals: ts }, { label: "Landing distance Δ<i>x</i> (m)", vals: lands, manual: true }] },
      check: { mode: "height", actual: h, ask: "Your calculated height:", input: true, unit: "m", btn: "Measure the table", max: 3 } });
  }

  // =============== 4. Forces (Smart Carts; a graphing screen like SPARKvue) ===============
  const FB = { Ffan: ["F", "fan"], FN: ["F", "N"], Fg: ["F", "g"], FT: ["F", "T"], Fkf: ["F", "kf"], FP: ["F", "P"] };
  const fbdPart = (ask, forces) => ({ type: "fbd", ask, forces, palette: Object.keys(FB), labels: FB });

  // 4A. Fan cart: read the fan's force, predict the acceleration and the time to a mark (the moves of real station 4)
  function labFanForce(H) {
    const m = pick([0.550, 0.600, 0.650, 0.700, 0.750]), F0 = rnd(0.22, 0.40, 2), a = F0 / m, D = pick([0.80, 0.90, 1.00]);
    const miss = Math.random() < 0.4, aAct = a * (1 - (miss ? rnd(0.14, 0.2, 3) : rnd(0.01, 0.05, 3)));
    const T = Math.min(2.4, Math.sqrt(2 * 0.95 / aAct)), run = vtRun(aAct, 0, T), actual = +Math.sqrt(2 * D / aAct).toFixed(2);
    const reasons = [["Friction in the wheels made the net force smaller", "Friction pushes against the motion, so the net force and the acceleration are smaller than predicted, and the cart takes longer."],
      ["Human error", "Too vague: say what physically changed the motion."], ["The cart's mass got smaller", "The mass didn't change between runs."]];
    const order = shuffle(3);
    const p = { title: "Fan cart: predict the acceleration from the force",
      intro: `A Smart Cart with a fan has a mass ($m$, fan included) on a level track. With the fan on, you hold the cart still and read the force sensor 3 times ($F$). Then the cart starts from rest and rolls to a mark a distance ($d$) away. Ignore friction.${card([["m", kgU(m)], ["d", mU(D)]])}`,
      target: "within 10%" };
    const build = rows => {
      const A = avg(rows[0], 2), ap = A.v / m, tp = Math.sqrt(2 * D / ap), s = sheet().avg("Average force", "F", U.N, A, "Average force")
        .G("Free-body diagram", fbdPart("Draw a free-body diagram for the cart after you let go", { Ffan: 0, FN: 90, Fg: 270 }),
          [S.say("After you let go: the fan pushes forward ($F_{fan}$), the track pushes up ($F_N$), and Earth pulls down ($F_g$). No vertical acceleration, so $F_N$ and $F_g$ balance; $F_{fan}$ is the net force.")]);
      const aSt = [S.say("Start from the net force equation. After you let go, the fan's push is the net force:"), S.lines(["\\Sigma F_x = ma", "F = ma", "a = \\dfrac{F}{m}"])];
      if (H) s.H("Acceleration", { ask: "Derive an expression for the acceleration ($a$) after you let go in terms of $F$ and $m$, then solve", sym: "a", tex: "\\dfrac{F}{m}", vars: [X.F, X.m], f: x => x.F / x.m, u: [0, 1, -2],
          traps: [[x => x.F * x.m, "Solve $\\Sigma F = ma$ for $a$: divide by the mass."], [x => x.m / x.F, "Upside down: $a = \\dfrac{F}{m}$."]], guide: ["Not quite. After you let go, the fan's push is the net force. Which equation links net force, mass, and acceleration?", "$\\Sigma F_x = F = ma$. Solve for $a$."], steps: aSt },
        { unit: U.ms2, value: ap, traps: [[A.v * m, "Divide by the mass."]], lines: [`a = \\dfrac{${A.s}}{${F(m, 3)}}`, `a = ${q(ap, U.ms2)}`] })
        .H("Time to the mark", { ask: "Use your expression from (b) to derive an expression for the time to reach the mark from rest ($t$) in terms of $d$, $F$, and $m$ only, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2dm}{F}}", vars: [X.d, X.F, X.m], f: x => Math.sqrt(2 * x.d * x.m / x.F), u: [0, 0, 1],
          traps: [[x => Math.sqrt(2 * x.d * x.F / x.m), "Check (b): $a = \\dfrac{F}{m}$, so $\\dfrac{2d}{a} = \\dfrac{2dm}{F}$."], [x => 2 * x.d * x.m / x.F, "Take the square root at the end."]],
          guide: ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "$d = \\tfrac{1}{2}at^2$, so $t = \\sqrt{\\dfrac{2d}{a}}$. Then replace $a$ with (b)."],
          steps: [S.say("From rest, so $v_i = 0$. Solve for $t$, then use (b):"), S.lines(["d = \\tfrac{1}{2}at^2", "t = \\sqrt{\\dfrac{2d}{a}}", "t = \\sqrt{\\dfrac{2dm}{F}}"])] },
        { unit: U.s, value: tp, traps: tRest(D, ap), lines: [`t = \\sqrt{\\dfrac{2(${F(D, 2)})(${F(m, 3)})}{${A.s}}}`, `t = ${q(tp, U.s)}`] });
      else s.G("Acceleration", tg(num("Calculate the acceleration ($a$) after you let go", "a", U.ms2, ap), [[A.v * m, "Solve $\\Sigma F = ma$ for $a$: divide by the mass."], [m / A.v, "Upside down: $a = \\dfrac{F}{m}$."]],
            ["Not quite. After you let go, the fan's push is the net force. Which equation links net force, mass, and acceleration?", "Start from $\\Sigma F_x = F = ma$ and solve for $a$."]),
          [...aSt.slice(0, 1), S.lines(["\\Sigma F_x = ma", `${A.s} = (${F(m, 3)})a`, `a = \\dfrac{${A.s}}{${F(m, 3)}}`, `a = ${q(ap, U.ms2)}`])])
        .G("Time to the mark", tg(num("Calculate the time to reach the mark from rest ($t$)", "t", U.s, tp), tRest(D, ap), ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "Use $d = \\tfrac{1}{2}at^2$ with $a$ from (b), and solve for $t$."]),
          [S.say("From rest, so $v_i = 0$:"), S.lines(["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", `${F(D, 2)} = \\tfrac{1}{2}(${sf(ap)})t^2`, `t = \\sqrt{\\dfrac{2(${F(D, 2)})}{${sf(ap)}}}`, `t = ${q(tp, U.s)}`])]);
      return s.check({ pred: tp, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order }).done();
    };
    return withLab(p, build, { kind: "fan", hold: true, runBtn: "Turn on the fan (hold the cart)", T, vmax: Math.max(0.4, Math.ceil(aAct * T * 1.15 * 10) / 10), len: D + 0.2, fit: run.fit,
      trials: { rows: [{ label: "Force sensor, cart held still (N)", vals: trials(F0, 2, 0.02) }] },
      check: { mode: "fanTime", D, actual, run, ask: "How long to the mark? Your prediction:", input: true, unit: "s" } });
  }

  // 4B. Mass from force and acceleration data (check on a balance, within 10%)
  function labMass(H) {
    const mc = pick([0.250, 0.250, 0.300]), mX = pick([0.300, 0.350, 0.400, 0.450, 0.500, 0.550, 0.600, 0.650]), m0 = mc + mX;
    const pts = []; for (let k = 0; k < 34; k++) { const a = 2.3 * Math.sin(k / 34 * Math.PI * 6 + 0.3) * (0.55 + 0.45 * Math.random()); pts.push([+a.toFixed(3), +(m0 * a * (1 + (Math.random() - 0.5) * 0.06) + (Math.random() - 0.5) * 0.04).toFixed(3)]); }
    const fit = fitLine(pts), m = +F(fit.m, 3), mXc = m - mc;
    const actual = +(mX * (1 + sgn() * rnd(0.005, 0.04, 3))).toFixed(3);
    const p = { title: "Calculate a mass from force and acceleration data",
      intro: `Mystery mass X sits on a Smart Cart with a mass ($m_c$). You record a graph of force vs. acceleration while the group pushes and pulls the cart by its force sensor hook, then use Linear Fit. Ignore friction.${card([["m_c", kgU(mc)]])}`,
      target: "within 10%" };
    const build = () => {
      const s = sheet().pre(S.say("Net force on the cart with X (+ in the direction of the push): $\\Sigma F_x = F = (m_c + m_X)a$. On a force vs. acceleration graph, that is a straight line through the origin."));
      if (H) s.H("The slope", { ask: "Derive an expression for the slope of the force vs. acceleration line in terms of $m_c$ and $m_X$, then use Linear Fit to solve", sym: "\\text{slope}", tex: "m_c + m_X", vars: [X.mc, X.mX], f: x => x["m_c"] + x["m_X"], u: [1, 0, 0],
          traps: [[x => x["m_X"], "The push accelerates the cart and X together, so the slope is the total mass."], [x => 1 / (x["m_c"] + x["m_X"]), "Upside down: force is on the vertical axis, so the slope is force divided by acceleration."]],
          guide: ["Not quite. Start from the net force equation for the cart with X on it.", "$F = (m_c + m_X)a$ has the form $y = mx$, with force on the vertical axis and acceleration on the horizontal axis."],
          steps: [S.say("Start from the net force equation. It has the form $y = mx$ with $F$ on the vertical axis and $a$ on the horizontal axis:"), S.lines(["F = (m_c + m_X)a", "\\text{slope} = m_c + m_X"])] },
        { unit: U.kg, value: m, o: { tol: 0.01 }, traps: [[1 / m, "Upside down: the slope is rise over run, force divided by acceleration."]], lines: [`\\text{slope} = ${q(m, U.kg)}`] });
      else s.G("What the slope means", Object.assign(choice("What does the slope of the force vs. acceleration line tell you?", ["The total mass of the cart and X", "The mass of X alone", "The net force", "The acceleration"], 0),
            { why: [null, "The cart moves too. The push accelerates the cart and X together.", "Force is on the vertical axis. The slope is rise over run: force divided by acceleration.", "Acceleration is on the horizontal axis. The slope is rise over run: force divided by acceleration."] }),
          [S.say("Start from the net force equation and solve for the total mass:"), S.lines(["F = (m_c + m_X)a", "m_c + m_X = \\dfrac{F}{a}"]), S.say("Force divided by acceleration is rise over run on this graph, so the slope is the total mass of the cart and X.")])
        .G("The slope", tg(num("Use Linear Fit. What is the slope?", "\\text{slope}", U.kg, m, { tol: 0.01 }), [[1 / m, "Upside down: the slope is rise over run, force divided by acceleration."]], ["Not quite. Click Linear Fit and read the slope from its box.", "The slope is the m value in the Linear Fit box."]),
          [S.say("Linear Fit gives the slope of the force vs. acceleration line:"), S.lines([`\\text{slope} = ${q(m, U.kg)}`])]);
      s.G("Mystery mass", tg(num("Calculate the mystery mass ($m_X$)", "m_X", U.kg, mXc, { tol: 0.02 }), [[m, "That's the total mass of the cart and X. Subtract the cart's mass."], [m + mc, "The slope already includes the cart. Subtract the cart's mass; don't add it."]],
          ["Not quite. The slope is the total mass. Which part of it is X?", "$\\text{slope} = m_c + m_X$, so $m_X = \\text{slope} - m_c$."]),
        [S.lines(["\\text{slope} = m_c + m_X", "m_X = \\text{slope} - m_c", `m_X = ${F(m, 3)} - ${F(mc, 3)}`, `m_X = ${q(mXc, U.kg)}`])]);
      return s.check({ pred: mXc, actual, dpA: 3, kind: "pct", limit: 10 }).done();
    };
    return withLab(p, build, { kind: "sparkFA", pts, fit: { m, b: fit.b }, Fmax: Math.max(1, Math.ceil(m0 * 2.6 * 2) / 2),
      check: { actual, ask: "Put X on the balance.", btn: "Weigh X" } });
  }

  // 4C. Acceleration and tension for a cart pulled by a hanging mass (honors; check run: the Smart Cart's v-t graph, within 10%)
  function labPulley(H) {
    const mc = pick([0.500, 0.750, 1.000]), mh = pick([0.050, 0.060, 0.080, 0.100]);
    const a = mh * G / (mc + mh), FT = mc * a;
    const miss = Math.random() < 0.55, aAct = a * (1 - (miss ? rnd(0.14, 0.2, 3) : rnd(0.02, 0.06, 3)));
    const Tend = Math.min(1.6, Math.sqrt(2 * 0.7 / aAct)), pts = [];
    for (let k = 1; k * 0.05 <= Tend + 1e-9; k++) { const tt = +(k * 0.05).toFixed(2); pts.push([tt, +(aAct * tt + (Math.random() - 0.5) * 0.012).toFixed(3)]); }
    const fit = fitLine(pts), actual = +F(fit.m, 2), FTm = mh * (G - aAct);
    const reasons = [["Friction in the wheels and the pulley made the net force smaller", "Friction in the wheels and the pulley pushes against the motion, so the net force, and the acceleration, are smaller than predicted."],
      ["Human error", "Too vague: say what physically changed the motion."], ["The tension pulled the cart harder than predicted", "A bigger pull would make the acceleration larger, not smaller."]];
    const order = shuffle(3);
    const p = { title: "Predict the acceleration and tension for a cart pulled by a hanging mass",
      intro: `A Smart Cart with a mass bar has a mass ($m_c$) on a level track. A light string over a pulley connects it to a hanging mass ($m_h$). It starts from rest. In the check run, the Smart Cart records its velocity and you use Linear Fit.${card([["m_c", kgU(mc)], ["m_h", kgU(mh)]])}`,
      target: "within 10%" };
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "c") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
        [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "h") + "g"]], { note: "Hanging mass (+ down)" }), ""]) + `<p class="small">Positive turns around the pulley: toward the pulley for the cart, down for the hanging mass.</p>`],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_{sys} = m_h g - \\cancel{F_T} + \\cancel{F_T} = (m_c + m_h)a`, `\\text{Cart: } \\Sigma F_x = F_T = m_c a`, `\\text{Hanging: } \\Sigma F_y = m_h g - F_T = m_h a`])],
      ["Plan", "Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object."]]);
    const build = () => sheet().pre(setup)
      .H("Acceleration", { ask: "Derive an expression for the acceleration ($a$) in terms of $m_c$, $m_h$, and $g$, then solve. This is your prediction for the check run", sym: "a", tex: "\\dfrac{m_h g}{m_c + m_h}", vars: [X.mc, X.mh, X.g], f: x => x["m_h"] * x.g / (x["m_c"] + x["m_h"]), u: [0, 1, -2],
        traps: [[x => x["m_h"] * x.g / x["m_c"], "The hanging mass speeds up too. Divide by the mass of the whole system."], [x => x.g, "The hanging mass's weight has to accelerate the whole system, so $a$ is less than $g$."]],
        guide: ["Not quite. Use the system: which force drives it, and how much mass does it accelerate?", "System: $m_h g = (m_c + m_h)a$ (the tension is internal and cancels). Solve for $a$."],
        steps: [S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"), S.lines(["m_h g = (m_c + m_h)a", "a = \\dfrac{m_h g}{m_c + m_h}"])] },
      { unit: U.ms2, value: a, traps: [[mh * G / mc, "Divide by the whole system's mass, $m_c + m_h$."]], lines: [`a = \\dfrac{(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `a = ${q(a, U.ms2)}`] })
      .H("Tension", { ask: "Use your expression from (a) to derive an expression for the tension in the string ($F_T$) in terms of $m_c$, $m_h$, and $g$ only, then solve", sym: "F_T", tex: "\\dfrac{m_c m_h g}{m_c + m_h}", vars: [X.mc, X.mh, X.g], f: x => x["m_c"] * x["m_h"] * x.g / (x["m_c"] + x["m_h"]), u: [1, 1, -2],
        traps: [[x => x["m_h"] * x.g, "That's the hanging mass's weight. The tension is less than that, because the hanging mass accelerates down."]],
        guide: ["Not quite. Use one object. Which object has only the tension pulling it along the track?", "Cart: $\\Sigma F_x = F_T = m_c a$. Substitute $a$ from (a)."],
        steps: [S.say("Use one object. Start from the cart's equation and use (a):"), S.lines(["F_T = m_c a", "F_T = \\dfrac{m_c m_h g}{m_c + m_h}"])] },
      { unit: U.N, value: FT, traps: [[mh * G, "That's the hanging mass's weight. The tension is less."]], lines: [`F_T = \\dfrac{(${F(mc, 3)})(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `F_T = ${q(FT, U.N)}`] })
      .check({ pred: a, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order }).done();
    return withLab(p, build, { kind: "sparkVT", pts, fit, a: aAct, T: Tend, vmax: Math.max(0.5, Math.ceil(aAct * Tend * 1.15 * 5) / 5), FT: FTm,
      check: { record: true, ask: "Your predicted acceleration:", input: true, unit: "m/s²", btn: "Release the cart and record" } });
  }

  // themes and types (Riley 12-13: constant velocity, constant acceleration, projectiles, forces). cls: which classes get it.
  // Riley 12-14: both classes practice the same setups as the station sheets (honors derive, general calculate);
  // "One of Each Station" draws from the types both classes share (core); honors-only types are extra practice.
  const TYPES = [
    ["Constant Velocity", [["Pos", labPos, "HG", "Speed, Then Predict a Position", "Time one run: the speed, how far it moves, then where it is at a new time."],
      ["Time", labTime, "HG", "Predict the Time to Reach a Spot", "Time one run: the speed, how far it travels, then the time to reach a target."],
      ["Meet", labMeet, "H", "Predict Where Two Buggies Meet", "Time two buggies, then predict where they meet driving toward each other."]]],
    ["Constant Acceleration", [["Ramp", labRamp, "HG", "Acceleration from Rest, Then Predict a New Time", "Time a cart from rest down a ramp: its acceleration, the time to a farther mark, then its speed there."],
      ["Fan", labFan, "HG", "Fan Cart: Time Between Two Marks", "Use Linear Fit for the acceleration, then the time to each mark and between them."],
      ["FanPush", labFanPush, "H", "Fan Cart: Speed and Time Between Two Points (Not from Rest)", "Measure a fan cart's acceleration, then predict its speed and time after a launch."]]],
    ["Projectiles", [["Floor", labFloor, "HG", "Predict Where a Marble Lands", "Time the marble across the table: the launch speed, the fall time, then where it lands."],
      ["Table", labTable, "HG", "Launch Speed from Where a Marble Lands", "Read landing marks off a meter stick: the fall time, the launch speed, then a lower table."],
      ["Cup", labCup, "H", "Predict Where a Marble Lands in a Cup", "Time the marble across the table, then place a cup where it will land."],
      ["Height", labHeight, "H", "Calculate the Height of the Table", "Time the marble and read where it lands, then calculate the table's height."]]],
    ["Forces", [["FanForce", labFanForce, "HG", "Fan Cart: Predict the Acceleration from the Force", "Read the fan's force: a free-body diagram, the acceleration, then the time to a mark."],
      ["Mass", labMass, "HG", "Mass from Force and Acceleration Data", "Record force vs. acceleration and use Linear Fit to calculate a mass."],
      ["Pulley", labPulley, "H", "Cart Pulled by a Hanging Mass", "Predict the acceleration and tension, then record the Smart Cart's velocity graph to check it."]]],
  ];
  const reg = {}, groups = { honors: [], general: [] };
  TYPES.forEach(([theme, list]) => {
    const keys = { honors: [], general: [] };
    list.forEach(([id, gen, cls, name, blurb]) => {
      const core = cls === "HG";
      if (cls.includes("H")) { reg[`lab${id}H`] = { name: `${theme}: ${name}`, blurb, core, gen: () => gen(true) }; keys.honors.push(`lab${id}H`); }
      if (cls.includes("G")) { reg[`lab${id}G`] = { name: `${theme}: ${name}`, blurb, core, gen: () => gen(false) }; keys.general.push(`lab${id}G`); }
    });
    groups.honors.push([theme, keys.honors]); groups.general.push([theme, keys.general]);
  });
  Object.assign(window.PRACTICE, reg);
  window.LAB_PRACTICE = groups;   // #<cls>-midterm-lab lists these by station theme
})();
