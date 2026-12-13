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
  const expr = (ask, sym, tex, vars, f, u) => ({ type: "expr", ask, sym, tex, vars, f, u, hint: "Not quite. Check your equations and your algebra.", preData: true });

  // symbols students can type (n = name, u = [kg, m, s], lo/hi = test range for checking)
  const vr = (n, tex, u, lo, hi, al) => ({ n, tex, u, lo, hi, al });
  const X = {
    d: vr("d", "d", [0, 1, 0], 0.5, 2), t: vr("t", "t", [0, 0, 1], 1, 5), T: vr("T", "T", [0, 0, 1], 3, 9), xi: vr("x_i", "x_i", [0, 1, 0], 0.1, 0.8, ["xi"]),
    x2: vr("x_2", "x_2", [0, 1, 0], 1.5, 3, ["x2"]), L: vr("L", "L", [0, 1, 0], 2, 4),
    tA: vr("t_A", "t_A", [0, 0, 1], 2, 3, ["tA"]), tB: vr("t_B", "t_B", [0, 0, 1], 2.5, 4, ["tB"]),
    t1: vr("t_1", "t_1", [0, 0, 1], 1, 2, ["t1"]), d1: vr("d_1", "d_1", [0, 1, 0], 0.5, 1, ["d1"]), d2: vr("d_2", "d_2", [0, 1, 0], 0.3, 1.6, ["d2"]),
    D1: vr("D_1", "D_1", [0, 1, 0], 0.2, 0.5, ["D1"]), D2: vr("D_2", "D_2", [0, 1, 0], 0.8, 1.2, ["D2"]),
    v1: vr("v_1", "v_1", [0, 1, -1], 0.2, 0.5, ["v1"]), v2: vr("v_2", "v_2", [0, 1, -1], 0.6, 1, ["v2"]), a: vr("a", "a", [0, 1, -2], 0.3, 1.2),
    g: vr("g", "g", [0, 1, -2], 9.8, 9.8), h: vr("h", "h", [0, 1, 0], 0.8, 1.1), h2: vr("h_2", "h_2", [0, 1, 0], 0.3, 0.6, ["h2"]), hc: vr("h_c", "h_c", [0, 1, 0], 0.05, 0.3, ["hc"]),
    dx: vr("Δx", "\\Delta x", [0, 1, 0], 0.3, 1, ["dx", "Deltax"]), vx: vr("v_x", "v_x", [0, 1, -1], 0.6, 1.6, ["vx"]),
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
  // Layout marks (app.js): derivations (preData) come before the Collect the data block (labData on the first part after).
  function mark(parts, H) {
    const k = parts.findIndex(pt => !pt.preData);
    if (k >= 0) { parts[k].labData = true; parts[k].sec = H ? "Solve" : "Calculate"; }
    if (H && parts[0] && parts[0].preData) parts[0].sec = "Derive";
    return parts;
  }
  function withLab(p, build, lab, H) {
    const r = build(lab.trials ? lab.trials.rows.map(x => x.vals) : []);
    p.parts = mark(r.parts, H); p.steps = r.steps; p.lab = lab;
    if (lab.trials) lab.update = rows => { const q2 = build(rows); p.parts.forEach((pt, j) => Object.assign(pt, q2.parts[j])); p.steps = q2.steps; };
    return p;
  }

  // ---------- the check run (Riley's process: ONE check run, how far off, physical reason for a miss) ----------
  // kind "pct": percent off; kind "cm": how far off in cm. reasons (pre-shuffled order) adds the physical-reason part.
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
    parts[0].labCheck = true;   // the check-run block goes right above this part (js/labsim.js)
    const steps = [S.part(j0, "Check run"),
      kind === "pct" ? S.say("Percent off compares your prediction with the check run:") : S.say("How far off is the gap between your prediction and where it really went:"),
      kind === "pct" ? S.lines([`\\text{Percent off} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{actual}} \\times 100`, `\\text{Percent off} = \\dfrac{|${P} - ${A}|}{${A}} \\times 100`, `\\text{Percent off} = ${sf(off)}\\%`])
        : S.lines([`\\text{How far off} = |${P} - ${A}|\\text{ m}`, `\\text{How far off} = ${sf(off)}\\text{ cm}`]),
      S.part(j0 + 1, "Hit the target?"),
      S.say(hit ? `${sf(off)}${u} is ${lim}, so yes, it hit the target.` : `${sf(off)}${u} is more than ${limit}${u}, so no, it missed.`)];
    if (reasons) steps.push(S.part(j0 + 2, "Physical reason"), S.say(reasons[0][1]));
    return { parts, steps };
  }
  const shuffle = n => [...Array(n).keys()].sort(() => Math.random() - 0.5);

  // =============== 1. Constant velocity ===============
  // 1A. Velocity from timing data, then predict a position
  function labPos(H) {
    const d = pick([1.00, 1.20, 1.50]), t = rnd(2.4, 4.0, 2), xi = rnd(0.2, 0.6, 1), T = pick([4.0, 5.0, 6.0]), xfT = d / t * T + xi;
    if (xfT > 3.6) return labPos(H);
    const who = pick(["A toy car rolls", "Mr. Jantz's buggy drives", "Margot's wind-up car rolls"]);
    const p = { title: "Calculate velocity from timing data, then predict a position",
      intro: `${who} at a steady speed. Time it over the distance $d = ${F(d, 2)}\\text{ m}$ (3 trials): start the stopwatch as it crosses the start line and stop it at the $d$ line. In a new run it starts at $x_i = ${F(xi, 2)}\\text{ m}$ when the stopwatch starts. Where is it at time $T = ${F(T, 1)}\\text{ s}$?` };
    const build = rows => {
      const A = avg(rows[0], 2), v = d / A.v, xf = v * T + xi;
      if (!H) return {
        parts: [avgNum("Calculate the average time", "t", U.s, A), tg(num("Calculate the velocity", "v", U.ms, v), vTraps(d, A.v), vGuide("", "v")),
          tg(num("Calculate the position at time $T$", "x_f", U.m, xf), [[v * T, "That's how far it moves in time $T$. It doesn't start at 0, so add where it starts, $x_i$."], [v * T - xi, "It starts at $x_i$ and moves in the + direction, so add $x_i$."], [v * A.v + xi, "Use the new run's time $T$, not your timed trial."]],
            ["Not quite. Where does it start, and how far does it go in time $T$?", "Start from $x_f = vt + x_i$ with $t = T$ and your velocity from (b)."])],
        steps: [S.part(0, "Average time"), avgLines("t", A, U.s), S.part(1, "Velocity"), S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"),
          S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`]),
          S.part(2, "Predict the position"), S.say("Same equation, new run. Substitute the velocity:"), S.lines([`x_f = vT + x_i`, `x_f = (${sf(v)})(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
      };
      return {
        parts: [tg(expr("Derive an expression for the position ($x_f$) at time $T$ in terms of $d$, the average time ($t$), $T$, and $x_i$ only", "x_f", "\\dfrac{d}{t}T + x_i", [X.d, X.t, X.T, X.xi], x => x.d / x.t * x.T + x["x_i"], [0, 1, 0]),
            [[x => x.d / x.t * x.T, "That's how far it moves in time $T$. It starts at $x_i$, so add $x_i$."], [x => x.t / x.d * x.T + x["x_i"], "Check the velocity: from the timed trials, $v = \\dfrac{d}{t}$."]],
            ["Not quite. Which equation describes the new run, and what do the timed trials tell you about $v$?", "Start from $x_f = vT + x_i$ and replace $v$ with $\\dfrac{d}{t}$ from the timed trials."]),
          tg(num("Solve for the position at time $T$", "x_f", U.m, xf), [[d / A.v * T, "That's how far it moves. Add where it starts, $x_i$."]], solveG("a"))],
        steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_f = vT + x_i`]),
          S.say("The timed trials give the velocity. Substitute $v = \\dfrac{d}{t}$:"), S.lines([`x_f = \\dfrac{d}{t}T + x_i`]),
          S.part(1, "Solve"), S.say("Average your times first:"), avgLines("t", A, U.s), S.lines([`x_f = \\dfrac{${F(d, 2)}}{${A.s}}(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", runBtn: "Release the buggy", len: Math.max(d, xfT) + 0.4, d,
      trials: { rows: [{ label: "Time to go <i>d</i> (s)", vals: trials(t, 2, 0.012) }] },
      check: { mode: "posAtT", xi, T, actual: +(xfT * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2), ask: `Where will it be at $T = ${F(T, 1)}\\text{ s}$? Your prediction:`, input: true, unit: "m" } }, H);
  }

  // 1B. Predict the time to reach a spot
  function labTime(H) {
    const d = pick([1.00, 1.20, 1.50]), t = rnd(2.4, 4.0, 2), v0 = d / t, xi = rnd(0.2, 0.5, 1), x2 = rnd(1.8, 3.0, 1), t2T = (x2 - xi) / v0;
    if (t2T > 12) return labTime(H);
    const p = { title: "Predict the time to reach a spot",
      intro: `Time a buggy over the distance $d = ${F(d, 2)}\\text{ m}$ (3 trials): start the stopwatch as it crosses the start line and stop it at the $d$ line. In a new run it starts at $x_i = ${F(xi, 2)}\\text{ m}$. How long does it take to reach the target spot, $x_2 = ${F(x2, 2)}\\text{ m}$?` };
    const build = rows => {
      const A = avg(rows[0], 2), v = d / A.v, t2 = (x2 - xi) / v;
      if (!H) return {
        parts: [avgNum("Calculate the average time", "t", U.s, A), tg(num("Calculate the buggy's velocity", "v", U.ms, v), vTraps(d, A.v), vGuide("", "v")),
          tg(num("Calculate the time to reach the target spot", "t_2", U.s, t2), [[x2 / v, "It doesn't start at 0. It only travels from $x_i$ to $x_2$."], [(x2 + xi) / v, "It travels the gap between where it starts and the target: $x_2 - x_i$."], [v * (x2 - xi), "Solve $x_2 = vt_2 + x_i$ for $t_2$: divide by $v$."]],
            ["Not quite. How far does the buggy actually travel in the new run?", "Start from $x_f = vt + x_i$ with $x_f = x_2$, and solve for $t$."])],
        steps: [S.part(0, "Average time"), avgLines("t", A, U.s),
          S.part(1, "Velocity"), S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"), S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`]),
          S.part(2, "Predict the time"), S.say("Same equation for the new run. It ends at the target spot:"), S.lines([`x_2 = vt_2 + x_i`, `t_2 = \\dfrac{x_2 - x_i}{v}`, `t_2 = \\dfrac{${F(x2, 2)} - ${F(xi, 2)}}{${sf(v)}}`, `t_2 = ${q(t2, U.s)}`])],
      };
      return {
        parts: [tg(expr("Derive an expression for the time to reach the target spot ($t_2$) in terms of $x_2$, $x_i$, $d$, and the average time ($t$) only", "t_2", "\\dfrac{t(x_2 - x_i)}{d}", [X.x2, X.xi, X.d, X.t], x => x.t * (x["x_2"] - x["x_i"]) / x.d, [0, 0, 1]),
            [[x => x.t * x["x_2"] / x.d, "It doesn't start at 0. It only travels $x_2 - x_i$."], [x => x.d * (x["x_2"] - x["x_i"]) / x.t, "Check the velocity: from the timed trials, $v = \\dfrac{d}{t}$. Then $t_2 = \\dfrac{x_2 - x_i}{v}$."]],
            ["Not quite. Which equation describes the new run, and what do the timed trials tell you about $v$?", "Start from $x_2 = vt_2 + x_i$, replace $v$ with $\\dfrac{d}{t}$, then solve for $t_2$."]),
          tg(num("Solve for the time to reach the target spot", "t_2", U.s, t2), [[A.v * x2 / d, "It doesn't start at 0. It only travels $x_2 - x_i$."]], solveG("a"))],
        steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_2 = vt_2 + x_i`]),
          S.say("Substitute $v = \\dfrac{d}{t}$ from the timed trials, then solve for $t_2$:"), S.lines([`x_2 = \\dfrac{d}{t}t_2 + x_i`, `t_2 = \\dfrac{t(x_2 - x_i)}{d}`]),
          S.part(1, "Solve"), S.say("Average your times first:"), avgLines("t", A, U.s), S.lines([`t_2 = \\dfrac{(${A.s})(${F(x2, 2)} - ${F(xi, 2)})}{${F(d, 2)}}`, `t_2 = ${q(t2, U.s)}`])],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", runBtn: "Release the buggy", len: x2 + 0.35, d,
      trials: { rows: [{ label: "Time to go <i>d</i> (s)", vals: trials(t, 2, 0.012) }] },
      check: { mode: "timeTo", xi, x2, actual: +(t2T * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2), ask: "How long will it take to reach the target? Your prediction:", input: true, unit: "s" } }, H);
  }

  // 1C. Predict where two objects meet (honors; check run: within 10 cm)
  function labMeet(H) {
    const L = pick([2.40, 2.60, 2.80]), d = 1.00, tA = rnd(2.2, 2.9, 2), tB = rnd(2.8, 3.8, 2), vA0 = d / tA, vB0 = d / tB;
    const xmT = vA0 * L / (vA0 + vB0), actual = +(xmT + sgn() * rnd(0.005, 0.04, 3)).toFixed(2);
    const p = { title: "Predict where two objects meet",
      intro: `Buggy A will start at $x = 0$ and drive in the + direction. At the same moment, Buggy B will start at $x = L = ${F(L, 2)}\\text{ m}$ and drive in the − direction. Time each buggy over $d = ${F(d, 2)}\\text{ m}$ (3 trials each): $t_A$ is buggy A's average time to go $d$, and $t_B$ is buggy B's. The target for the check run: within 10 cm.` };
    const build = rows => {
      const A = avg(rows[0], 2), Bv = avg(rows[1], 2), xm = L * Bv.v / (A.v + Bv.v);
      const chk = checkRun({ j0: 2, pred: xm, actual, dpA: 2, kind: "cm", limit: 10 });
      return {
        parts: [tg(expr("Derive an expression for where the buggies meet ($x_{meet}$) in terms of $L$ and each buggy's average time to go $d$ ($t_A$ for buggy A, $t_B$ for buggy B) only", "x_{meet}", "\\dfrac{L t_B}{t_A + t_B}", [X.L, X.tA, X.tB], x => x.L * x["t_B"] / (x["t_A"] + x["t_B"]), [0, 1, 0]),
            [[x => x.L * x["t_A"] / (x["t_A"] + x["t_B"]), "That's how far buggy B travels. $x_{meet}$ is measured from buggy A's start, at $x = 0$."], [x => x.L / 2, "They only meet in the middle if their speeds are the same."]],
            ["Not quite. Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when $x_A = x_B$.", "Solve for the meeting time first: $t = \\dfrac{L}{v_A + v_B}$. Then $x_{meet} = v_A t$, with $v = \\dfrac{d}{t}$ for each buggy."]),
          tg(num("Solve for where the buggies meet", "x_{meet}", U.m, xm), [[L * A.v / (A.v + Bv.v), "That's how far buggy B travels. Measure from buggy A's start, at $x = 0$."], [L / 2, "They only meet in the middle if their speeds are the same."]], solveG("a")), ...chk.parts],
        steps: [S.part(0, "Derive"), S.say("Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when $x_A = x_B$:"), S.lines([`x_A = v_A t + 0`, `x_B = -v_B t + L`, `v_A t = -v_B t + L`, `t = \\dfrac{L}{v_A + v_B}`]),
          S.say("Put the time into buggy A's equation:"), S.lines([`x_{meet} = v_A t`, `x_{meet} = \\dfrac{v_A L}{v_A + v_B}`]),
          S.say("The timed trials give $v_A = \\dfrac{d}{t_A}$ and $v_B = \\dfrac{d}{t_B}$. Substitute; $d$ cancels:"), S.lines([`x_{meet} = \\dfrac{\\dfrac{d}{t_A}L}{\\dfrac{d}{t_A} + \\dfrac{d}{t_B}}`, `x_{meet} = \\dfrac{L t_B}{t_A + t_B}`]),
          S.part(1, "Solve"), S.say("Average each buggy's times:"), avgLines("t_A", A, U.s), avgLines("t_B", Bv, U.s), S.lines([`x_{meet} = \\dfrac{(${F(L, 2)})(${Bv.s})}{${A.s} + ${Bv.s}}`, `x_{meet} = ${q(xm, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", lanes: 2, len: L, d,
      trials: { rows: [{ label: "Buggy A: time to go <i>d</i>, <i>t</i><sub>A</sub> (s)", vals: trials(tA, 2, 0.012), lane: 0, btn: "Release buggy A" }, { label: "Buggy B: time to go <i>d</i>, <i>t</i><sub>B</sub> (s)", vals: trials(tB, 2, 0.012), lane: 1, btn: "Release buggy B" }] },
      check: { mode: "meet", vB: vB0, actual, ask: "Where will they meet? Your prediction:", input: true, unit: "m" } }, H);
  }

  // =============== 2. Constant acceleration ===============
  // 2A. Acceleration from rest using a distance and a time, then predict a new time
  function labRamp(H) {
    const d1 = pick([0.60, 0.80, 1.00]), d2 = pick([1.20, 1.40, 1.60]), t1 = rnd(1.3, 2.0, 2), a0 = 2 * d1 / (t1 * t1), t2T = Math.sqrt(2 * d2 / a0);
    const p = { title: "Calculate the acceleration from rest, then predict a new time",
      intro: `A cart is released from rest at the top of a ramp. Time it from release to the $d_1 = ${F(d1, 2)}\\text{ m}$ mark (3 trials): starting the stopwatch releases the cart; stop it when the cart reaches the mark. Predict the time to the $d_2 = ${F(d2, 2)}\\text{ m}$ mark.` };
    const build = rows => {
      const A = avg(rows[0], 2), t1m = A.v, a = 2 * d1 / (t1m * t1m), t2 = Math.sqrt(2 * d2 / a), vf = a * t2;
      const aLines = [S.say("Start from the position equation. From rest, so $v_i = 0$:"), S.lines([`x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `d_1 = \\tfrac{1}{2}at_1^2`, `a = \\dfrac{2d_1}{t_1^2}`])];
      if (!H) return {
        parts: [avgNum("Calculate the average time to the $d_1$ mark", "t_1", U.s, A),
          tg(num("Calculate the cart's acceleration", "a", U.ms2, a), [[d1 / (A.v * A.v), "Check the $\\tfrac{1}{2}$ in $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$. Did it carry through when you solved for $a$?"], [2 * d1 / A.v, "Square the time: $t^2$."], [d1 / A.v, "That's the average velocity, not the acceleration. It starts from rest and speeds up."]],
            ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "Start from $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$ with $v_i = 0$ and $x_f = d_1$, then solve for $a$."]),
          tg(num("Calculate the time to roll from rest to the $d_2$ mark", "t_2", U.s, t2), [...tRest(d2, a), [A.v * d2 / d1, "It speeds up, so the time doesn't grow in step with the distance. Use your acceleration."]],
            ["Not quite. Same acceleration, from rest to the $d_2$ mark. Which equation links distance and time?", "Use $d_2 = \\tfrac{1}{2}at_2^2$ and solve for $t_2$ (take the square root at the end)."]),
          tg(num("Calculate the cart's speed at the $d_2$ mark", "v_f", U.ms, vf), [[a * A.v, "Use the time to the $d_2$ mark from (c), not $t_1$."], [d2 / t2, "That's the average velocity. It speeds up from rest, so the final speed is bigger."]], vfG("c"))],
        steps: [S.part(0, "Average time"), avgLines("t_1", A, U.s), S.part(1, "Acceleration"), ...aLines, S.lines([`a = \\dfrac{2(${F(d1, 2)})}{(${A.s})^2}`, `a = ${q(a, U.ms2)}`]),
          S.part(2, "Predict the time"), S.say("Same acceleration, from rest to the $d_2$ mark:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`, `t_2 = \\sqrt{\\dfrac{2(${F(d2, 2)})}{${sf(a)}}}`, `t_2 = ${q(t2, U.s)}`]),
          S.part(3, "Speed at the mark"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `v_f = (${sf(a)})(${sf(t2)}) + 0`, `v_f = ${q(vf, U.ms)}`])],
      };
      return {
        parts: [tg(expr("Derive an expression for the time to the $d_2$ mark ($t_2$) in terms of $d_1$, $d_2$, and the average time ($t_1$) only", "t_2", "t_1\\sqrt{\\dfrac{d_2}{d_1}}", [X.t1, X.d1, X.d2], x => x["t_1"] * Math.sqrt(x["d_2"] / x["d_1"]), [0, 0, 1]),
            [[x => x["t_1"] * x["d_2"] / x["d_1"], "Missing a square root. From rest, $d = \\tfrac{1}{2}at^2$, so the time goes as the square root of the distance."], [x => x["t_1"] * Math.sqrt(x["d_1"] / x["d_2"]), "Upside down: the farther mark takes longer, so $d_2$ goes on top."]],
            ["Not quite. Write $d = \\tfrac{1}{2}at^2$ for both marks, then eliminate $a$.", "From the $d_1$ mark, $a = \\dfrac{2d_1}{t_1^2}$. Put that into $t_2 = \\sqrt{\\dfrac{2d_2}{a}}$ and simplify."]),
          tg(expr("Derive an expression for the cart's speed at the $d_2$ mark ($v_f$) in terms of $d_1$, $d_2$, and $t_1$ only", "v_f", "\\dfrac{2\\sqrt{d_1 d_2}}{t_1}", [X.t1, X.d1, X.d2], x => 2 * Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], [0, 1, -1]),
            [[x => Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], "That's the average velocity on the way to the $d_2$ mark. It speeds up from rest, so use $v_f = at_2 + v_i$."], [x => 2 * x["d_2"] / x["t_1"], "Use the time to the $d_2$ mark, not $t_1$. Write $t_2$ with your answer to (a)."], [x => 2 * x["d_1"] / x["t_1"], "That's the speed at the $d_1$ mark. You need the speed at the $d_2$ mark."]],
            ["Not quite. Start from $v_f = at + v_i$ at the $d_2$ mark, then replace $a$ and $t_2$.", "Use $a = \\dfrac{2d_1}{t_1^2}$ and $t_2$ from (a). Multiply them and simplify."]),
          tg(num("Solve for the time to the $d_2$ mark", "t_2", U.s, t2), [[A.v * d2 / d1, "Missing the square root from (a)."], [A.v * Math.sqrt(d1 / d2), "Upside down: $d_2$ goes on top."]], solveG("a")),
          tg(num("Solve for the speed at the $d_2$ mark", "v_f", U.ms, vf), [[Math.sqrt(d1 * d2) / A.v, "That's the average velocity. Check the 2 in your expression from (b)."]], solveG("b"))],
        steps: [S.part(0, "Derive"), ...aLines, S.say("Same acceleration on the run to $d_2$:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`]),
          S.say("Substitute $a = \\dfrac{2d_1}{t_1^2}$:"), S.lines([`t_2 = \\sqrt{\\dfrac{2d_2 t_1^2}{2d_1}}`, `t_2 = t_1\\sqrt{\\dfrac{d_2}{d_1}}`]),
          S.part(1, "Derive"), S.say("Start from the velocity equation, then substitute $a$ and $t_2$:"), S.lines([`v_f = at_2 + v_i`, `v_f = \\dfrac{2d_1}{t_1^2}\\cdot t_1\\sqrt{\\dfrac{d_2}{d_1}}`, `v_f = \\dfrac{2\\sqrt{d_1 d_2}}{t_1}`]),
          S.part(2, "Solve"), S.say("Average your times:"), avgLines("t_1", A, U.s), S.lines([`t_2 = (${A.s})\\sqrt{\\dfrac{${F(d2, 2)}}{${F(d1, 2)}}}`, `t_2 = ${q(t2, U.s)}`]),
          S.part(3, "Solve"), S.lines([`v_f = \\dfrac{2\\sqrt{(${F(d1, 2)})(${F(d2, 2)})}}{${A.s}}`, `v_f = ${q(vf, U.ms)}`])],
      };
    };
    return withLab(p, build, { kind: "ramp", meas: "stopwatch", release: true, len: d2 + 0.25, gate: d1, gateLabel: `d₁ mark`,
      trials: { rows: [{ label: "Time to the <i>d</i><sub>1</sub> mark (s)", vals: trials(t1, 2, 0.012) }] },
      check: { mode: "time", d2, actual: +(t2T * (1 + sgn() * rnd(0.003, 0.02, 3))).toFixed(2), ask: "How long to the $d_2$ mark? Your prediction:", input: true, unit: "s" } }, H);
  }

  // fan cart runs for the data table: 3 velocity vs. time graphs from rest; the student types each Linear Fit slope
  const fanRuns = a0 => { const T = Math.min(2.6, Math.sqrt(2 * 0.95 / a0)), runs = [0, 1, 2].map(() => vtRun(a0 * (1 + (Math.random() * 2 - 1) * 0.025), 0, T));
    return { T, runs, vals: runs.map(r => +F(r.fit.m, 2)), vmax: Math.max(0.4, Math.ceil(a0 * T * 1.15 * 10) / 10) }; };
  const fanIntro = "A Smart Cart with a fan sits on a level track. Release it from rest and record velocity vs. time (3 runs). Use Linear Fit each time and write down the slope.";

  // 2B. Fan cart: acceleration from a velocity graph, then predict a time
  function labFan(H) {
    const a0 = rnd(0.30, 0.60, 2), R = fanRuns(a0), aAct = a0 * (1 + sgn() * rnd(0.004, 0.025, 3));
    const D = pick([0.80, 0.90, 1.00]), D1 = pick([0.20, 0.25, 0.30]), D2 = pick([0.90, 1.00]);
    const p = { title: H ? "Fan cart: calculate the time between two marks" : "Fan cart: calculate the time to reach a mark",
      intro: H ? `${fanIntro} Then predict how long it takes to go from the $D_1 = ${F(D1, 2)}\\text{ m}$ mark to the $D_2 = ${F(D2, 2)}\\text{ m}$ mark when it is released from rest at $x = 0$.`
        : `${fanIntro} Then predict how long it takes to reach the $D = ${F(D, 2)}\\text{ m}$ mark from rest.` };
    const build = rows => {
      const A = avg(rows[0], 2), a = A.v, tD = Math.sqrt(2 * D / a), vD = a * tD, dt = Math.sqrt(2 * D2 / a) - Math.sqrt(2 * D1 / a);
      const avgL = [S.say("The slope of velocity vs. time is the acceleration. Average your Linear Fit slopes:"), avgLines("a", A, U.ms2)];
      if (!H) return {
        parts: [avgNum("Calculate the average acceleration", "a", U.ms2, A),
          tg(num("Calculate the time to reach the $D$ mark from rest", "t", U.s, tD), tRest(D, a), ["Not quite. It starts from rest. Which kinematic equation links distance, time, and acceleration?", "Use $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$ with $v_i = 0$ and $x_f = D$, and solve for $t$."]),
          tg(num("Calculate the cart's speed at the $D$ mark", "v_f", U.ms, vD), [[D / tD, "That's the average velocity. It speeds up from rest, so the final speed is bigger."]], vfG("b"))],
        steps: [S.part(0, "Acceleration"), ...avgL, S.part(1, "Time to the mark"), S.say("Start from the position equation. From rest, so $v_i = 0$:"),
          S.lines([`x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `D = \\tfrac{1}{2}at^2`, `t = \\sqrt{\\dfrac{2D}{a}}`, `t = \\sqrt{\\dfrac{2(${F(D, 2)})}{${A.s}}}`, `t = ${q(tD, U.s)}`]),
          S.part(2, "Speed at the mark"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `v_f = (${A.s})(${sf(tD)}) + 0`, `v_f = ${q(vD, U.ms)}`])],
      };
      return {
        parts: [tg(expr("Derive an expression for the time to go from the $D_1$ mark to the $D_2$ mark ($\\Delta t$) in terms of $D_1$, $D_2$, and the acceleration ($a$) only", "\\Delta t", "\\sqrt{\\dfrac{2D_2}{a}} - \\sqrt{\\dfrac{2D_1}{a}}", [X.D1, X.D2, X.a], x => Math.sqrt(2 * x["D_2"] / x.a) - Math.sqrt(2 * x["D_1"] / x.a), [0, 0, 1]),
            [[x => Math.sqrt(2 * (x["D_2"] - x["D_1"]) / x.a), "That would be right only if it started from rest at the $D_1$ mark. It's already moving there. Get the time to each mark from the release, then subtract."], [x => Math.sqrt(2 * x["D_2"] / x.a), "That's the time from the release to the $D_2$ mark. Subtract the time to reach the $D_1$ mark."], [x => Math.sqrt(x["D_2"] / x.a) - Math.sqrt(x["D_1"] / x.a), "Check the $\\tfrac{1}{2}$: $D = \\tfrac{1}{2}at^2$."]],
            ["Not quite. It starts from rest at $x = 0$. How long does it take to reach each mark?", "Use $D = \\tfrac{1}{2}at^2$ for the time to each mark, then subtract: $\\Delta t = t_2 - t_1$."]),
          tg(num("Solve for the time between the marks", "\\Delta t", U.s, dt), [[Math.sqrt(2 * (D2 - D1) / a), "It's already moving at the $D_1$ mark. Use your expression from (a)."], [Math.sqrt(2 * D2 / a), "That's the time to the $D_2$ mark. Subtract the time to the $D_1$ mark."]], solveG("a"))],
        steps: [S.part(0, "Derive"), S.say("Start from the position equation. From rest at $x = 0$, so the time to reach any mark $D$ is:"), S.lines([`x_f = \\tfrac{1}{2}at^2 + v_i t + x_i`, `D = \\tfrac{1}{2}at^2`, `t = \\sqrt{\\dfrac{2D}{a}}`]),
          S.say("The time between the marks is the difference:"), S.lines([`\\Delta t = t_2 - t_1`, `\\Delta t = \\sqrt{\\dfrac{2D_2}{a}} - \\sqrt{\\dfrac{2D_1}{a}}`]),
          S.part(1, "Solve"), ...avgL, S.lines([`\\Delta t = \\sqrt{\\dfrac{2(${F(D2, 2)})}{${A.s}}} - \\sqrt{\\dfrac{2(${F(D1, 2)})}{${A.s}}}`, `\\Delta t = ${q(dt, U.s)}`])],
      };
    };
    const check = H ? { mode: "fanBetween", D1, D2, a: aAct, actual: +(Math.sqrt(2 * D2 / aAct) - Math.sqrt(2 * D1 / aAct)).toFixed(2), ask: "How long from $D_1$ to $D_2$? Your prediction:", input: true, unit: "s" }
      : { mode: "fanTime", D, actual: +Math.sqrt(2 * D / aAct).toFixed(2), ask: "How long to the $D$ mark? Your prediction:", input: true, unit: "s" };
    return withLab(p, build, { kind: "fan", graphRuns: true, runs: R.runs, T: R.T, vmax: R.vmax, len: (H ? D2 : D) + 0.2,
      trials: { rows: [{ label: "Linear Fit slope (m/s²)", vals: R.vals }] }, check }, H);
  }

  // 2C. Fan cart given a push: speed and time between two points, not from rest (honors)
  function labFanPush(H) {
    const a0 = rnd(0.30, 0.60, 2), R = fanRuns(a0), aAct = a0 * (1 + sgn() * rnd(0.004, 0.02, 3));
    const v1 = rnd(0.25, 0.45, 2), dd = pick([0.50, 0.60, 0.70]), S0 = 0.30;
    const p = { title: "Fan cart: calculate the speed and time between two points (not from rest)",
      intro: `${fanIntro} In the check run the cart's spring launcher (the plunger) launches it from behind the start mark. The Smart Cart reads $v_1 = ${F(v1, 2)}\\text{ m/s}$ as it passes the start mark. Predict its speed at the $d = ${F(dd, 2)}\\text{ m}$ mark past the start, and the time between the marks.` };
    const build = rows => {
      const A = avg(rows[0], 2), a = A.v, v2 = Math.sqrt(v1 * v1 + 2 * a * dd), tt = 2 * dd / (v1 + v2);
      return {
        parts: [tg(expr("Derive an expression for the speed at the $d$ mark ($v_2$) in terms of $v_1$, $a$, and $d$", "v_2", "\\sqrt{v_1^2 + 2ad}", [X.v1, X.a, X.d], x => Math.sqrt(x["v_1"] * x["v_1"] + 2 * x.a * x.d), [0, 1, -1]),
            [[x => Math.sqrt(2 * x.a * x.d), "That's from rest. The cart already has $v_1$ at the start mark."], [x => x["v_1"] * x["v_1"] + 2 * x.a * x.d, "Take the square root at the end: you solved for $v_2^2$."], [x => Math.sqrt(x["v_1"] * x["v_1"] + x.a * x.d), "Check the 2 in $v_f^2 = v_i^2 + 2a(x_f - x_i)$."], [x => x["v_1"] + Math.sqrt(2 * x.a * x.d), "Keep $v_1^2$ inside the square root. You can't take the square root one term at a time."]],
            ["Not quite. No time is given. Which kinematic equation doesn't need the time?", "Start from $v_f^2 = v_i^2 + 2a(x_f - x_i)$ with $v_i = v_1$ and $x_f - x_i = d$."]),
          tg(expr("Derive an expression for the time between the marks ($t$) in terms of $v_1$, $v_2$, and $d$ only", "t", "\\dfrac{2d}{v_1 + v_2}", [X.v1, X.v2, X.d], x => 2 * x.d / (x["v_1"] + x["v_2"]), [0, 0, 1]),
            [[x => x.d / (x["v_1"] + x["v_2"]), "Check the 2: the average velocity is $\\dfrac{v_1 + v_2}{2}$."], [x => x.d / x["v_2"], "It speeds up, so it isn't going $v_2$ the whole way."], [x => x.d / x["v_1"], "It speeds up, so it isn't going $v_1$ the whole way."], [x => 2 * x.d / (x["v_2"] - x["v_1"]), "Check the factoring: $v_2^2 - v_1^2 = (v_2 - v_1)(v_2 + v_1)$."]],
            ["Not quite. Start from $v_f = at + v_i$, solve for $t$, then use (a) to eliminate $a$.", "$t = \\dfrac{v_2 - v_1}{a}$ and, from (a), $a = \\dfrac{v_2^2 - v_1^2}{2d}$. Factor $v_2^2 - v_1^2 = (v_2 - v_1)(v_2 + v_1)$."]),
          tg(num("Solve for the speed at the $d$ mark", "v_2", U.ms, v2), [[Math.sqrt(2 * a * dd), "That's from rest. Include $v_1$."], [v1 * v1 + 2 * a * dd, "Take the square root at the end."]], solveG("a")),
          tg(num("Solve for the time between the marks", "t", U.s, tt), [[dd / (v1 + v2), "Check the 2 in your expression from (b)."], [dd / v2, "It speeds up, so it isn't going $v_2$ the whole way."]], solveG("b"))],
        steps: [S.part(0, "Derive"), S.say("No time is given, so start from the $v^2$ equation. This time $v_i$ is not zero:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_2^2 = v_1^2 + 2ad`, `v_2 = \\sqrt{v_1^2 + 2ad}`]),
          S.part(1, "Derive"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `t = \\dfrac{v_2 - v_1}{a}`]),
          S.say("Eliminate $a$ with (a): $a = \\dfrac{v_2^2 - v_1^2}{2d}$. Then factor $v_2^2 - v_1^2 = (v_2 - v_1)(v_2 + v_1)$:"), S.lines([`t = \\dfrac{2d(v_2 - v_1)}{v_2^2 - v_1^2}`, `t = \\dfrac{2d}{v_1 + v_2}`]),
          S.part(2, "Solve"), S.say("The slope of velocity vs. time is the acceleration. Average your Linear Fit slopes:"), avgLines("a", A, U.ms2),
          S.lines([`v_2 = \\sqrt{(${F(v1, 2)})^2 + 2(${A.s})(${F(dd, 2)})}`, `v_2 = ${q(v2, U.ms)}`]),
          S.part(3, "Solve"), S.lines([`t = \\dfrac{2(${F(dd, 2)})}{${F(v1, 2)} + ${sf(v2)}}`, `t = ${q(tt, U.s)}`])],
      };
    };
    const v2T = Math.sqrt(v1 * v1 + 2 * aAct * dd);
    return withLab(p, build, { kind: "fan", graphRuns: true, runs: R.runs, T: R.T, vmax: R.vmax, len: S0 + dd + 0.25,
      trials: { rows: [{ label: "Linear Fit slope (m/s²)", vals: R.vals }] },
      check: { mode: "fanPush", S0, d: dd, v1, actual: +v2T.toFixed(2), ask: "What will the Smart Cart read at the $d$ mark? Your prediction:", input: true, unit: "m/s" } }, H);
  }

  // =============== 3. Projectiles (a marble off a table) ===============
  const yWorld = (yf, why) => [S.say(`Which world has three knowns? The y-world: $y_i = h$, $y_f = ${yf}$, $v_{iy} = 0$ (it rolls off horizontally), and $a_y = -g$${why || ""}:`),
    S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `${yf} = \\tfrac{1}{2}(-g)t^2 + 0 + h`, yf === "0" ? `t = \\sqrt{\\dfrac{2h}{g}}` : `t = \\sqrt{\\dfrac{2(h - ${yf})}{g}}`])];

  // 3A. Launch speed from where a marble lands (meter stick), then a lower table
  function labTable(H) {
    const h = pick([0.800, 0.850, 0.900, 0.950, 1.000]), vx0 = rnd(1.0, 1.6, 2), t = Math.sqrt(2 * h / G), dxT = vx0 * t;
    const h2 = pick([0.400, 0.450, 0.500, 0.550]), t2 = Math.sqrt(2 * h2 / G);
    const p = { title: "Calculate the launch speed from where a marble lands",
      intro: `A marble is released from the same spot on a small ramp and rolls off a table of height $h = ${F(h, 3)}\\text{ m}$. Run 3 trials. For each one, read where it landed off the meter stick (to the millimeter), measured from the spot on the floor right below the table edge. Then predict where it lands off a table $h_2 = ${F(h2, 3)}\\text{ m}$ high at the same speed.` };
    const build = rows => {
      const A = avg(rows[0], 3), vx = A.v / t, dx2 = vx * t2;
      const avgL = [S.say("Average your landing distances:"), avgLines("\\Delta x", A, U.m)];
      if (!H) return {
        parts: [avgNum("Calculate the average landing distance", "\\Delta x", U.m, A), tg(num("Calculate the marble's fall time", "t", U.s, t), fallT(h), fallG("h")),
          tg(num("Calculate the launch speed", "v_x", U.ms, vx), [[t / A.v, "Upside down: $v_x = \\dfrac{\\Delta x}{t}$."], [A.v * t, "Divide by the fall time; don't multiply."]],
            ["Not quite. In the x-world there's no acceleration. Which distance and which time go together?", "x-world: $\\Delta x = v_x t$, with your average landing distance and the fall time from (b)."]),
          tg(num(`Calculate the fall time from the $${F(h2, 3)}\\text{ m}$ table`, "t_2", U.s, t2), [[t, "That's the fall time from the first table. The lower table has a new fall time."], ...fallT(h2)], fallG("h_2")),
          tg(num(`Calculate where it lands off the $${F(h2, 3)}\\text{ m}$ table`, "\\Delta x_2", U.m, dx2), [[vx * t, "Use the new fall time from (d)."], [A.v, "Same launch speed but less time in the air, so it lands closer."], [A.v * h2 / h, "The landing distance doesn't scale directly with the height. Use $v_x$ and the new fall time."]],
            ["Not quite. Same launch speed as before. How long is it in the air now?", "x-world: $\\Delta x_2 = v_x t_2$, with $v_x$ from (c) and $t_2$ from (d)."])],
        steps: [S.part(0, "Average landing distance"), avgLines("\\Delta x", A, U.m),
          S.part(1, "Fall time (y-world)"), ...yWorld("0"), S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
          S.part(2, "Launch speed (x-world)"), S.say("No horizontal acceleration:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\dfrac{${A.s}}{${sf(t)}}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(3, "A lower table (y-world)"), S.lines([`t_2 = \\sqrt{\\dfrac{2h_2}{g}}`, `t_2 = \\sqrt{\\dfrac{2(${F(h2, 3)})}{9.8}}`, `t_2 = ${q(t2, U.s)}`]),
          S.part(4, "Where it lands (x-world)"), S.say("Same launch speed:"), S.lines([`\\Delta x_2 = v_x t_2`, `\\Delta x_2 = (${sf(vx)})(${sf(t2)})`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
      };
      return {
        parts: [tg(expr("Derive an expression for the launch speed ($v_x$) in terms of the average landing distance ($\\Delta x$), $h$, and $g$ only", "v_x", "\\Delta x\\sqrt{\\dfrac{g}{2h}}", [X.dx, X.h, X.g], x => x["Δx"] * Math.sqrt(x.g / (2 * x.h)), [0, 1, -1]),
            [[x => x["Δx"] * Math.sqrt(2 * x.h / x.g), "That's $\\Delta x$ times the fall time. Divide by the fall time: $v_x = \\dfrac{\\Delta x}{t}$."], [x => x["Δx"] * Math.sqrt(x.g / x.h), "Check the $\\tfrac{1}{2}$ in the y-world equation."], [x => x["Δx"] * x.g / (2 * x.h), "The fall time has a square root: $t = \\sqrt{\\dfrac{2h}{g}}$."]],
            ["Not quite. Get the fall time from the y-world, then use the x-world: $\\Delta x = v_x t$.", "y-world: $t = \\sqrt{\\dfrac{2h}{g}}$. x-world: $v_x = \\dfrac{\\Delta x}{t}$. Dividing by the square root of a fraction flips the fraction."]),
          tg(expr("Derive an expression for where it lands off the lower table ($\\Delta x_2$) in terms of $\\Delta x$, $h$, and $h_2$ only", "\\Delta x_2", "\\Delta x\\sqrt{\\dfrac{h_2}{h}}", [X.dx, X.h, X.h2], x => x["Δx"] * Math.sqrt(x["h_2"] / x.h), [0, 1, 0]),
            [[x => x["Δx"] * x["h_2"] / x.h, "Missing a square root: the fall time goes as $\\sqrt{h}$."], [x => x["Δx"] * Math.sqrt(x.h / x["h_2"]), "Upside down: a lower table means less time in the air, so it lands closer."]],
            ["Not quite. Same launch speed, new fall time. Write $\\Delta x_2 = v_x t_2$, then substitute.", "Use $v_x$ from (a) and $t_2 = \\sqrt{\\dfrac{2h_2}{g}}$. The $g$ and the 2 cancel."]),
          tg(num("Solve for the launch speed", "v_x", U.ms, vx), [[A.v * t, "Divide by the fall time; don't multiply."]], solveG("a")),
          tg(num(`Solve for where it lands off the $${F(h2, 3)}\\text{ m}$ table`, "\\Delta x_2", U.m, dx2), [[A.v * h2 / h, "Missing the square root from (b)."], [A.v * Math.sqrt(h / h2), "Upside down: it lands closer off the lower table."]], solveG("b"))],
        steps: [S.part(0, "Derive"), ...yWorld("0"), S.say("x-world, no horizontal acceleration. Substitute the time:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\Delta x\\sqrt{\\dfrac{g}{2h}}`]),
          S.part(1, "Derive"), S.say("Same launch speed, new fall time. Substitute $v_x$ from (a); $g$ cancels:"), S.lines([`\\Delta x_2 = v_x\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{g}{2h}}\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{h_2}{h}}`]),
          S.part(2, "Solve"), ...avgL, S.lines([`v_x = (${A.s})\\sqrt{\\dfrac{9.8}{2(${F(h, 3)})}}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(3, "Solve"), S.lines([`\\Delta x_2 = (${A.s})\\sqrt{\\dfrac{${F(h2, 3)}}{${F(h, 3)}}}`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
      };
    };
    return withLab(p, build, { kind: "table", stick: true, runBtn: "Release the marble", h, hmax: h, xmax: Math.max(dxT * 1.08, 0.5) + 0.08,
      trials: { rows: [{ label: "Landing distance Δ<i>x</i> (m)", vals: trials(dxT, 3, 0.012) }] },
      check: { mode: "lower", h2, actual: +(vx0 * t2 * (1 + sgn() * rnd(0.004, 0.02, 3))).toFixed(3), ask: `The table is lowered to $h_2$. Where will it land? Your prediction:`, input: true, unit: "m" } }, H);
  }

  // marble timed between two tape marks on the tabletop (it rolls at a steady speed), then off the edge
  const rollIntro = d => `Time it between two tape marks $d = ${F(d, 2)}\\text{ m}$ apart on the tabletop (3 trials): start the stopwatch as it crosses the start mark and stop it at the $d$ mark.`;
  const missReasons = [["The marble rolled a little slower in the check run than in the timed trials", "Landing short means less horizontal distance in the same fall time, so the marble left the table a little slower than in your timed trials."],
    ["Human error", "Too vague: say what physically happened to the marble."], ["Gravity was stronger during the check run", "Gravity doesn't change between runs."]];

  // 3B. Predict where a marble lands in a cup (honors; check run: within 4 cm, in the cup)
  function labCup(H) {
    const h = pick([0.900, 0.950, 1.000]), hc = pick([0.100, 0.120, 0.150]), d = 1.00, vx0 = rnd(0.75, 1.10, 2);
    const t = Math.sqrt(2 * (h - hc) / G), dxT = vx0 * t, miss = Math.random() < 0.4, order = shuffle(3);
    const actual = +(dxT + (miss ? -rnd(0.05, 0.08, 3) : sgn() * rnd(0.004, 0.02, 3))).toFixed(3);
    const p = { title: "Predict where a marble lands in a cup",
      intro: `A marble is released from the same spot on a small ramp, rolls along a table at a steady speed, and goes off the edge, $h = ${F(h, 3)}\\text{ m}$ above the floor. ${rollIntro(d)} Then put a cup ($h_c = ${F(hc, 3)}\\text{ m}$ tall) on the floor where you predict the marble will land in it. The target: within 4 cm, in the cup.` };
    const build = rows => {
      const A = avg(rows[0], 2), vx = d / A.v, dx = vx * t;
      const chk = checkRun({ j0: 2, pred: dx, actual, dpA: 3, kind: "cm", limit: 4, reasons: miss ? missReasons : null, order });
      return {
        parts: [tg(expr("Derive an expression for how far from the table to put the cup ($\\Delta x$) in terms of $d$, the average time ($t_d$), $h$, $h_c$, and $g$ only", "\\Delta x", "\\dfrac{d}{t_d}\\sqrt{\\dfrac{2(h - h_c)}{g}}", [X.d, { ...X.t, n: "t_d", tex: "t_d", al: ["td"] }, X.h, X.hc, X.g], x => x.d / x["t_d"] * Math.sqrt(2 * (x.h - x["h_c"]) / x.g), [0, 1, 0]),
            [[x => x.d / x["t_d"] * Math.sqrt(2 * x.h / x.g), "That's where it would hit the floor. It's caught at the cup's rim, $h_c$ above the floor, so $y_f = h_c$."], [x => x.d / x["t_d"] * Math.sqrt(2 * (x.h + x["h_c"]) / x.g), "It falls from $h$ down to $h_c$: that's $h - h_c$."], [x => x["t_d"] / x.d * Math.sqrt(2 * (x.h - x["h_c"]) / x.g), "Check the launch speed: on the tabletop $v_x = \\dfrac{d}{t_d}$."]],
            ["Not quite. You need the launch speed (from the tabletop) and the fall time (y-world). Where does the fall end?", "$v_x = \\dfrac{d}{t_d}$. y-world: $y_i = h$ and $y_f = h_c$, so $t = \\sqrt{\\dfrac{2(h - h_c)}{g}}$. Then $\\Delta x = v_x t$."]),
          tg(num("Solve for how far from the table to put the cup", "\\Delta x", U.m, dx), [[d / A.v * Math.sqrt(2 * h / G), "That's where it would hit the floor. It's caught at the cup's rim, $h_c$ up."]], solveG("a")), ...chk.parts],
        steps: [S.part(0, "Derive"), S.say("On the tabletop it rolls at a steady speed, so the timed trials give the launch speed:"), S.lines([`x_f = v_x t + x_i`, `d = v_x t_d`, `v_x = \\dfrac{d}{t_d}`]),
          ...yWorld("h_c", ". This time it stops falling at the cup's rim, so $y_f = h_c$"), S.say("x-world, no horizontal acceleration. Substitute $v_x$ and the fall time:"),
          S.lines([`\\Delta x = v_x t`, `\\Delta x = \\dfrac{d}{t_d}\\sqrt{\\dfrac{2(h - h_c)}{g}}`]),
          S.part(1, "Solve"), S.say("Average your times:"), avgLines("t_d", A, U.s), S.lines([`\\Delta x = \\dfrac{${F(d, 2)}}{${A.s}}\\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", runBtn: "Release the marble", h, hmax: h, xmax: Math.max(vx0 * Math.sqrt(2 * h / G), dxT) * 1.15 + 0.08,
      trials: { rows: [{ label: "Time between the marks (s)", vals: trials(d / vx0, 2, 0.012) }] },
      check: { mode: "cup", hc, actual, ask: "Put the cup where you predict. Distance from the table:", input: true, unit: "m", btn: "Place the cup and release", max: 2.5 } }, H);
  }

  // 3B (general). Predict where a marble lands on a floor target (check run: within 4 cm)
  function labFloor(H) {
    const h = pick([0.800, 0.900, 1.000]), d = 1.00, vx0 = rnd(0.75, 1.10, 2);
    const t = Math.sqrt(2 * h / G), dxT = vx0 * t, miss = Math.random() < 0.4, order = shuffle(3);
    const actual = +(dxT + (miss ? -rnd(0.05, 0.08, 3) : sgn() * rnd(0.004, 0.02, 3))).toFixed(3);
    const p = { title: "Predict where a marble lands",
      intro: `A marble is released from the same spot on a small ramp, rolls along a table at a steady speed, and goes off the edge, $h = ${F(h, 3)}\\text{ m}$ above the floor. ${rollIntro(d)} Then tape a target on the floor where you predict it will land. The target: within 4 cm.` };
    const build = rows => {
      const A = avg(rows[0], 2), vx = d / A.v, dx = vx * t;
      const chk = checkRun({ j0: 4, pred: dx, actual, dpA: 3, kind: "cm", limit: 4, reasons: miss ? missReasons : null, order });
      return {
        parts: [avgNum("Calculate the average time between the marks", "t_d", U.s, A), tg(num("Calculate the launch speed", "v_x", U.ms, vx), vTraps(d, A.v), vGuide("On the tabletop it rolls at a steady speed.", "v_x")),
          tg(num("Calculate the marble's fall time", "t", U.s, t), [[A.v, "That's the time on the tabletop. The fall time comes from the y-world."], ...fallT(h)], fallG("h")),
          tg(num("Calculate where it lands, measured from the table", "\\Delta x", U.m, dx), [[vx * A.v, "Use the fall time from (c), not the tabletop time."], [vx / t, "Multiply: $\\Delta x = v_x t$."]],
            ["Not quite. In the air it keeps its launch speed. How long is it in the air?", "x-world: $\\Delta x = v_x t$, with $v_x$ from (b) and the fall time from (c)."]), ...chk.parts],
        steps: [S.part(0, "Average time"), avgLines("t_d", A, U.s),
          S.part(1, "Launch speed"), S.say("On the tabletop it rolls at a steady speed:"), S.lines([`x_f = v_x t + x_i`, `d = v_x t_d`, `v_x = \\dfrac{d}{t_d}`, `v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(2, "Fall time (y-world)"), ...yWorld("0"), S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
          S.part(3, "Where it lands (x-world)"), S.say("No horizontal acceleration:"), S.lines([`\\Delta x = v_x t`, `\\Delta x = (${sf(vx)})(${sf(t)})`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", runBtn: "Release the marble", h, hmax: h, xmax: dxT * 1.15 + 0.08,
      trials: { rows: [{ label: "Time between the marks (s)", vals: trials(d / vx0, 2, 0.012) }] },
      check: { mode: "floor", actual, ask: "Tape the target where you predict. Distance from the table:", input: true, unit: "m", btn: "Release the marble", max: 2.5 } }, H);
  }

  // 3C. Calculate the table's height (honors): time across the tabletop + landing distance, then check with a meter stick
  function labHeight(H) {
    const h = rnd(0.780, 1.050, 3), d = 1.00, vx0 = rnd(0.75, 1.10, 2), tf = Math.sqrt(2 * h / G);
    const ts = trials(d / vx0, 2, 0.012), lands = ts.map(tt => +(d / tt * tf * (1 + (Math.random() - 0.5) * 0.008)).toFixed(3));
    const p = { title: "Calculate the height of the table",
      intro: "A marble rolls down a small ramp, across the table at a steady speed, and off the edge. For 3 trials, time it between the two tape marks and read where it lands on the meter stick. Calculate the table's height, then check it with a meter stick.",
      vars: [["d", "distance between the two tape marks on the tabletop", `$${F(d, 2)}\\text{ m}$`],
        ["t_d", "average time to roll from the start mark to the $d$ mark", "you measure (3 trials)"],
        ["\\Delta x", "average landing distance, along the floor from the spot right below the table edge", "you measure (3 trials)"],
        ["g", "acceleration due to gravity", "$9.8\\text{ m/s}^2$"],
        ["h", "height of the table", "you calculate"]],
      target: "within 5%" };
    const build = rows => {
      const A = avg(rows[0], 2), Dx = avg(rows[1], 3), vx = d / A.v, tt = Dx.v / vx, hc = 0.5 * G * tt * tt;
      const chk = checkRun({ j0: 2, pred: hc, actual: h, dpA: 3, kind: "pct", limit: 5 });
      return {
        parts: [tg(expr("Derive an expression for $h$ in terms of $d$, $t_d$, $\\Delta x$, and $g$ only", "h", "\\dfrac{g\\,\\Delta x^2 t_d^2}{2d^2}", [X.d, { ...X.t, n: "t_d", tex: "t_d", al: ["td"] }, X.dx, X.g], x => x.g * x["Δx"] * x["Δx"] * x["t_d"] * x["t_d"] / (2 * x.d * x.d), [0, 1, 0]),
            [[x => x.g * x["t_d"] * x["t_d"] / 2, "That uses the tabletop time as the fall time. Get the fall time from the landing distance: $t = \\dfrac{\\Delta x}{v_x}$."], [x => x.g * x.d * x.d * x["t_d"] * x["t_d"] / (2 * x["Δx"] * x["Δx"]), "Check the fall time: $t = \\dfrac{\\Delta x}{v_x}$ and $v_x = \\dfrac{d}{t_d}$, so $t = \\dfrac{\\Delta x\\,t_d}{d}$."], [x => x.g * x["Δx"] * x["t_d"] / (2 * x.d), "Square the fall time: $h = \\tfrac{1}{2}gt^2$."]],
            ["Not quite. Work backward: the launch speed from the tabletop, then the fall time from the x-world, then the height from the y-world.", "$v_x = \\dfrac{d}{t_d}$, then $t = \\dfrac{\\Delta x}{v_x}$, then $h = \\tfrac{1}{2}gt^2$."]),
          tg(num("Solve for the table's height", "h", U.m, hc), [[0.5 * G * A.v * A.v, "That uses the tabletop time as the fall time. Use your expression from (a)."]], solveG("a")), ...chk.parts],
        steps: [S.part(0, "Derive"), S.say("On the tabletop it rolls at a steady speed, so the timed trials give the launch speed:"), S.lines([`d = v_x t_d`, `v_x = \\dfrac{d}{t_d}`]),
          S.say("x-world, no horizontal acceleration. The landing distance gives the fall time:"), S.lines([`\\Delta x = v_x t`, `t = \\dfrac{\\Delta x}{v_x}`, `t = \\dfrac{\\Delta x\\,t_d}{d}`]),
          S.say("y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$. Solve for $h$ and substitute the fall time:"), S.lines([`0 = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `h = \\tfrac{1}{2}gt^2`, `h = \\dfrac{g\\,\\Delta x^2 t_d^2}{2d^2}`]),
          S.part(1, "Solve"), S.say("Average your times and your landing distances:"), avgLines("t_d", A, U.s), avgLines("\\Delta x", Dx, U.m),
          S.lines([`h = \\dfrac{(9.8)(${Dx.s})^2(${A.s})^2}{2(${F(d, 2)})^2}`, `h = ${q(hc, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", stick: true, stickRow: 1, hideH: true, labels: { dx: vx0 * tf }, runBtn: "Release the marble", h, hmax: h, xmax: vx0 * tf * 1.15 + 0.08,
      trials: { rows: [{ label: "Time between the marks (s)", vals: ts }, { label: "Landing distance Δ<i>x</i> (m)", vals: lands, manual: true }] },
      check: { mode: "height", actual: h, ask: "Your calculated height:", input: true, unit: "m", btn: "Measure the table", max: 3 } }, H);
  }

  // =============== 4. Forces (Smart Carts; a graphing screen like SPARKvue) ===============
  // 4A. Mass from force and acceleration data (check on a balance, within 10%)
  function labMass(H) {
    const mc = pick([0.250, 0.250, 0.300]), mX = pick([0.300, 0.350, 0.400, 0.450, 0.500, 0.550, 0.600, 0.650]), m0 = mc + mX;
    const pts = []; for (let k = 0; k < 34; k++) { const a = 2.3 * Math.sin(k / 34 * Math.PI * 6 + 0.3) * (0.55 + 0.45 * Math.random()); pts.push([+a.toFixed(3), +(m0 * a * (1 + (Math.random() - 0.5) * 0.06) + (Math.random() - 0.5) * 0.04).toFixed(3)]); }
    const fit = fitLine(pts), m = +F(fit.m, 3), mXc = m - mc;
    const actual = +(mX * (1 + sgn() * rnd(0.005, 0.04, 3))).toFixed(3);
    const p = { title: "Calculate a mass from force and acceleration data",
      intro: `Mystery mass X sits on a Smart Cart ($m_c = ${F(mc, 3)}\\text{ kg}$). Click Record and the group pushes and pulls the cart by its force sensor hook while the graph of force vs. acceleration fills in. Then use Linear Fit. Ignore friction. The target: within 10% of the balance reading for X.` };
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "app")], [90, 45, sb("F", "N")], [270, 45, sb("F", "g")]], { note: "Cart with X, + to the right" }), ""])],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_x = F_{app} = (m_c + m_X)a`, `\\Sigma F_y = F_N - F_g = 0 ${S.bal("no vertical acceleration")}`])],
      ["Plan", "$F_{app} = (m_c + m_X)a$ is a straight line through the origin on a force vs. acceleration graph, so its slope is the total mass."]]);
    const slopeL = [S.say("Linear Fit gives the slope of the force vs. acceleration line:"), S.lines([`\\text{slope} = ${q(m, U.kg)}`]), S.say("Newtons per (m/s²) is kilograms.")];
    const build = () => {
      const chk = checkRun({ j0: H ? 2 : 3, pred: mXc, actual, dpA: 3, kind: "pct", limit: 10 });
      if (!H) return {
        parts: [Object.assign(choice("What does the slope of the force vs. acceleration line tell you?", ["The total mass of the cart and X", "The mass of X alone", "The net force", "The acceleration"], 0),
            { why: [null, "The cart moves too. The push accelerates the cart and X together.", "Force is on the vertical axis. The slope is rise over run: force divided by acceleration.", "Acceleration is on the horizontal axis. The slope is rise over run: force divided by acceleration."] }),
          tg(num("Use Linear Fit. What is the slope?", "\\text{slope}", U.kg, m, { tol: 0.01 }), [[1 / m, "Upside down: the slope is rise over run, force divided by acceleration."]], ["Not quite. Click Linear Fit and read the slope from its box.", "The slope is the m value in the Linear Fit box."]),
          tg(num("Calculate the mystery mass", "m_X", U.kg, mXc, { tol: 0.02 }), [[m, "That's the total mass of the cart and X. Subtract the cart's mass."], [m + mc, "The slope already includes the cart. Subtract the cart's mass; don't add it."]],
            ["Not quite. The slope is the total mass. Which part of it is X?", "$\\text{slope} = m_c + m_X$, so $m_X = \\text{slope} - m_c$."]), ...chk.parts],
        steps: [setup, S.part(0, "What the slope means"), S.say("Start from the net force equation and solve for the total mass:"), S.lines([`F_{app} = (m_c + m_X)a`, `m_c + m_X = \\dfrac{F_{app}}{a}`]),
          S.say("Force divided by acceleration is rise over run on this graph, so the slope is the total mass of the cart and X."),
          S.part(1, "Slope"), ...slopeL, S.part(2, "Mystery mass"), S.lines([`\\text{slope} = m_c + m_X`, `m_X = \\text{slope} - m_c`, `m_X = ${F(m, 3)} - ${F(mc, 3)}`, `m_X = ${q(mXc, U.kg)}`]), ...chk.steps],
      };
      return {
        parts: [tg(expr("Derive an expression for the slope of the force vs. acceleration line in terms of $m_c$ and $m_X$", "\\text{slope}", "m_c + m_X", [X.mc, X.mX], x => x["m_c"] + x["m_X"], [1, 0, 0]),
            [[x => x["m_X"], "The push accelerates the cart and X together, so the slope is the total mass."], [x => 1 / (x["m_c"] + x["m_X"]), "Upside down: force is on the vertical axis, so the slope is force divided by acceleration."]],
            ["Not quite. Start from the net force equation for the cart with X on it.", "$F_{app} = (m_c + m_X)a$ has the form $y = mx$, with force on the vertical axis and acceleration on the horizontal axis."]),
          tg(num("Use Linear Fit, then calculate the mystery mass", "m_X", U.kg, mXc, { tol: 0.02 }), [[m, "That's the slope, the total mass. Subtract the cart's mass."], [m + mc, "Subtract the cart's mass; don't add it."]],
            ["Not quite. Read the slope from Linear Fit. The slope is the total mass of the cart and X.", "$m_X = \\text{slope} - m_c$."]), ...chk.parts],
        steps: [setup, S.part(0, "Derive"), S.say("Start from the net force equation. It has the form $y = mx$ with $F_{app}$ on the vertical axis and $a$ on the horizontal axis:"),
          S.lines([`F_{app} = (m_c + m_X)a`, `\\text{slope} = m_c + m_X`]), S.part(1, "Solve"), ...slopeL, S.lines([`m_X = \\text{slope} - m_c`, `m_X = ${F(m, 3)} - ${F(mc, 3)}`, `m_X = ${q(mXc, U.kg)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "sparkFA", pts, fit: { m, b: fit.b }, Fmax: Math.max(1, Math.ceil(m0 * 2.6 * 2) / 2),
      check: { actual, ask: "Put X on the balance.", btn: "Weigh X" } }, H);
  }

  // 4B. Acceleration and tension for a cart pulled by a hanging mass (honors; check run: the Smart Cart's v-t graph, within 10%)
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
      intro: `A Smart Cart with a mass bar ($m_c = ${F(mc, 3)}\\text{ kg}$) on a level track is pulled by a light string over a pulley to a hanging mass ($m_h = ${F(mh, 3)}\\text{ kg}$). It starts from rest. Predict the acceleration, then run the check: release the cart while the Smart Cart records its velocity, and use Linear Fit. The target: within 10%.` };
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "c") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
        [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "h") + "g"]], { note: "Hanging mass (+ down)" }), ""]) + `<p class="small">Positive turns around the pulley: toward the pulley for the cart, down for the hanging mass.</p>`],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_{sys} = m_h g - \\cancel{F_T} + \\cancel{F_T} = (m_c + m_h)a`, `\\text{Cart: } \\Sigma F_x = F_T = m_c a`, `\\text{Hanging: } \\Sigma F_y = m_h g - F_T = m_h a`])],
      ["Plan", "Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object."]]);
    const build = () => {
      const chk = checkRun({ j0: 4, pred: a, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order });
      return {
        parts: [tg(expr("Derive an expression for the acceleration ($a$) in terms of $m_c$, $m_h$, and $g$", "a", "\\dfrac{m_h g}{m_c + m_h}", [X.mc, X.mh, X.g], x => x["m_h"] * x.g / (x["m_c"] + x["m_h"]), [0, 1, -2]),
            [[x => x["m_h"] * x.g / x["m_c"], "The hanging mass speeds up too. Divide by the mass of the whole system."], [x => x.g, "The hanging mass's weight has to accelerate the whole system, so $a$ is less than $g$."], [x => x["m_c"] * x.g / (x["m_c"] + x["m_h"]), "The cart's weight is balanced by the normal force. The hanging mass's weight drives the system."]],
            ["Not quite. Use the system: which force drives it, and how much mass does it accelerate?", "System: $m_h g = (m_c + m_h)a$ (the tension is internal and cancels). Solve for $a$."]),
          tg(expr("Derive an expression for the tension in the string ($F_T$) in terms of $m_c$, $m_h$, and $g$ only", "F_T", "\\dfrac{m_c m_h g}{m_c + m_h}", [X.mc, X.mh, X.g], x => x["m_c"] * x["m_h"] * x.g / (x["m_c"] + x["m_h"]), [1, 1, -2]),
            [[x => x["m_h"] * x.g, "That's the hanging mass's weight. The tension is less than that, because the hanging mass accelerates down."], [x => x["m_h"] * x["m_h"] * x.g / (x["m_c"] + x["m_h"]), "Use the cart's equation, $F_T = m_c a$. Check which mass multiplies $a$."]],
            ["Not quite. Use one object. Which object has only the tension pulling it along the track?", "Cart: $\\Sigma F_x = F_T = m_c a$. Substitute $a$ from (a)."]),
          tg(num("Solve for the acceleration", "a", U.ms2, a), [[mh * G / mc, "Divide by the whole system's mass, $m_c + m_h$."], [mc * G / (mc + mh), "The hanging mass's weight drives the system, not the cart's."]], solveG("a")),
          tg(num("Solve for the tension", "F_T", U.N, FT), [[mh * G, "That's the hanging mass's weight. The tension is less."]], solveG("b")), ...chk.parts],
        steps: [setup, S.part(0, "Derive"), S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"), S.lines([`m_h g = (m_c + m_h)a`, `a = \\dfrac{m_h g}{m_c + m_h}`]),
          S.part(1, "Derive"), S.say("Use one object. Start from the cart's equation and substitute $a$:"), S.lines([`F_T = m_c a`, `F_T = \\dfrac{m_c m_h g}{m_c + m_h}`]),
          S.part(2, "Solve"), S.lines([`a = \\dfrac{(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `a = ${q(a, U.ms2)}`]),
          S.part(3, "Solve"), S.lines([`F_T = \\dfrac{(${F(mc, 3)})(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `F_T = ${q(FT, U.N)}`]),
          S.say("Check with the hanging mass (+ down):"), S.lines([`F_T = m_h(g - a)`, `F_T = (${F(mh, 3)})(9.8 - ${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
          S.say("For the check run, the Linear Fit slope of the velocity vs. time graph is the measured acceleration."), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "sparkVT", pts, fit, a: aAct, T: Tend, vmax: Math.max(0.5, Math.ceil(aAct * Tend * 1.15 * 5) / 5), FT: FTm,
      check: { record: true, ask: "Your predicted acceleration:", input: true, unit: "m/s²", btn: "Release the cart and record" } }, H);
  }

  // 4B (general). Fan cart: read the fan's force on the force sensor, then predict the acceleration (check: Linear Fit, within 10%)
  function labFanForce(H) {
    const m = pick([0.550, 0.600, 0.650, 0.700, 0.750]), F0 = rnd(0.22, 0.40, 2), a = F0 / m;
    const miss = Math.random() < 0.4, aAct = a * (1 - (miss ? rnd(0.14, 0.2, 3) : rnd(0.01, 0.05, 3)));
    const T = Math.min(2.4, Math.sqrt(2 * 0.95 / aAct)), run = vtRun(aAct, 0, T), actual = +F(run.fit.m, 2);
    const reasons = [["Friction in the wheels made the net force smaller", "Friction pushes against the motion, so the net force, and the acceleration, are smaller than predicted."],
      ["Human error", "Too vague: say what physically changed the motion."], ["The cart's mass got smaller", "The mass didn't change between runs."]];
    const order = shuffle(3);
    const p = { title: "Fan cart: predict the acceleration from the force",
      intro: `A Smart Cart with a fan ($m = ${F(m, 3)}\\text{ kg}$, fan included) sits on a level track. Turn on the fan while you hold the cart still by its force sensor hook against a post (3 trials) and read the force sensor each time. Predict the acceleration when you let go, then run the check: release the cart while the Smart Cart records its velocity, and use Linear Fit. Ignore friction. The target: within 10%.` };
    const setup = S.setup([["Set up", fig([D.fbd([[0, 60, sb("F", "fan")], [90, 45, sb("F", "N")], [270, 45, sb("F", "g")]], { note: "Fan cart after release, + to the right" }), ""])],
      ["Split", "No angled forces, so there is nothing to split."],
      ["Net force equations", S.lines([`\\Sigma F_x = F_{fan} = ma`, `\\Sigma F_y = F_N - F_g = 0 ${S.bal("no vertical acceleration")}`])],
      ["Plan", "The force sensor reads the fan's push while the cart is held still. After release, the fan's push is the net force."]]);
    const build = rows => {
      const A = avg(rows[0], 2), ap = A.v / m;
      const chk = checkRun({ j0: 2, pred: ap, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order });
      return {
        parts: [avgNum("Calculate the average force of the fan", "F_{fan}", U.N, A),
          tg(num("Calculate the acceleration after you let go", "a", U.ms2, ap), [[A.v * m, "Solve $\\Sigma F = ma$ for $a$: divide by the mass."], [m / A.v, "Upside down: $a = \\dfrac{F_{fan}}{m}$."]],
            ["Not quite. After you let go, the fan's push is the net force. Which equation links net force, mass, and acceleration?", "Start from $\\Sigma F_x = F_{fan} = ma$ and solve for $a$."]), ...chk.parts],
        steps: [setup, S.part(0, "Average force"), avgLines("F_{fan}", A, U.N),
          S.part(1, "Acceleration"), S.say("Start from the net force equation:"), S.lines([`F_{fan} = ma`, `a = \\dfrac{F_{fan}}{m}`, `a = \\dfrac{${A.s}}{${F(m, 3)}}`, `a = ${q(ap, U.ms2)}`]),
          S.say("For the check run, the Linear Fit slope of the velocity vs. time graph is the measured acceleration."), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "fan", hold: true, runBtn: "Turn on the fan (hold the cart)", T, vmax: Math.max(0.4, Math.ceil(aAct * T * 1.15 * 10) / 10), len: 1.15, fit: run.fit,
      trials: { rows: [{ label: "Force sensor (N)", vals: trials(F0, 2, 0.02) }] },
      check: { record: true, run, ask: "Your predicted acceleration:", input: true, unit: "m/s²", btn: "Release the cart and record" } }, H);
  }

  // themes and types (Riley 12-13: constant velocity, constant acceleration, projectiles, forces). cls: which classes get it.
  // General gets easier setups (Riley 12-13): one buggy, carts from rest, a floor target, a one-cart fan force problem.
  const TYPES = [
    ["Constant Velocity", [["Pos", labPos, "HG", "Velocity from Timing Data, Then Predict a Position", "Time a buggy with a stopwatch: its velocity, then where it is at a new time."],
      ["Time", labTime, "HG", "Predict the Time to Reach a Spot", "Time a buggy with a stopwatch: how long it takes to reach a target spot."],
      ["Meet", labMeet, "H", "Predict Where Two Objects Meet", "Time two buggies, then predict where they meet driving toward each other."]]],
    ["Constant Acceleration", [["Ramp", labRamp, "HG", "Acceleration from Rest, Then Predict a New Time", "Time a cart from rest down a ramp: its acceleration, then the time to a farther mark."],
      ["Fan", labFan, "HG", ["Fan Cart: Time Between Two Marks", "Fan Cart: Time to Reach a Mark"], ["Record a fan cart's velocity graph and use Linear Fit, then predict the time between two marks.", "Record a fan cart's velocity graph and use Linear Fit, then predict the time to reach a mark."]],
      ["FanPush", labFanPush, "H", "Fan Cart: Speed and Time Between Two Points (Not from Rest)", "Measure a fan cart's acceleration, then predict its speed after a push."]]],
    ["Projectiles", [["Table", labTable, "HG", "Launch Speed from Where a Marble Lands", "Read landing marks off a meter stick: the launch speed, then a lower table."],
      ["Cup", labCup, "H", "Predict Where a Marble Lands in a Cup", "Time the marble across the table, then place a cup where it will land."],
      ["Floor", labFloor, "G", "Predict Where a Marble Lands", "Time the marble across the table, then tape a target where it will land."],
      ["Height", labHeight, "H", "Calculate the Height of the Table", "Time the marble and read where it lands, then calculate the table's height."]]],
    ["Forces", [["Mass", labMass, "HG", "Mass from Force and Acceleration Data", "Record force vs. acceleration and use Linear Fit to find a mass."],
      ["Pulley", labPulley, "H", "Cart Pulled by a Hanging Mass", "Predict the acceleration, then record the Smart Cart's velocity graph to check it."],
      ["FanForce", labFanForce, "G", "Fan Cart: Predict the Acceleration from the Force", "Read the fan's force on the force sensor, then predict the acceleration and check it."]]],
  ];
  const reg = {}, groups = { honors: [], general: [] };
  TYPES.forEach(([theme, list]) => {
    const keys = { honors: [], general: [] };
    list.forEach(([id, gen, cls, name, blurb]) => {
      const nm = k => Array.isArray(name) ? name[k] : name, bl = k => Array.isArray(blurb) ? blurb[k] : blurb;
      if (cls.includes("H")) { reg[`lab${id}H`] = { name: `${theme}: ${nm(0)}`, blurb: bl(0), gen: () => gen(true) }; keys.honors.push(`lab${id}H`); }
      if (cls.includes("G")) { reg[`lab${id}G`] = { name: `${theme}: ${nm(1)}`, blurb: bl(1), gen: () => gen(false) }; keys.general.push(`lab${id}G`); }
    });
    groups.honors.push([theme, keys.honors]); groups.general.push([theme, keys.general]);
  });
  Object.assign(window.PRACTICE, reg);
  window.LAB_PRACTICE = groups;   // #<cls>-midterm-lab lists these by station theme
})();
