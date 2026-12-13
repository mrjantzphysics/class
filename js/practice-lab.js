// Midterm Part II lab practical PRACTICE, online (Riley 12-13: "lets mockup online practice for this as well").
// Same 4 station themes and problem types as the paper Lab Practical Practice (midterm/lab-practical-practice/).
// Riley 12-13: different experiments from the real stations, so students practice the moves, not the answers.
// Riley 12-13: "Are the kids able to actually interact with this and make the 'measurement' virtually?" -> every problem
// has a virtual experiment (js/labsim.js): students run the trials, take each reading themselves (stopwatch, photogate,
// zoomed meter stick, a SPARKvue-like graph) and type it into the table. Their own averages drive the answers and the
// worked solution (build(rows) below runs again when the table is full). Then they enter a prediction and run the check.
// Honors keys (...H) derive in symbols with typed expressions; general keys (...G) go one number at a time.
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
    d: vr("d", "d", [0, 1, 0], 0.5, 2), t: vr("t", "t", [0, 0, 1], 1, 5), T: vr("T", "T", [0, 0, 1], 3, 9), xi: vr("x_i", "x_i", [0, 1, 0], 0.1, 0.8, ["xi"]),
    x2: vr("x_2", "x_2", [0, 1, 0], 1.5, 3, ["x2"]), vA: vr("v_A", "v_A", [0, 1, -1], 0.2, 0.6, ["vA"]), vB: vr("v_B", "v_B", [0, 1, -1], 0.2, 0.6, ["vB"]), L: vr("L", "L", [0, 1, 0], 2, 4),
    t1: vr("t_1", "t_1", [0, 0, 1], 1, 2, ["t1"]), d1: vr("d_1", "d_1", [0, 1, 0], 0.5, 1, ["d1"]), d2: vr("d_2", "d_2", [0, 1, 0], 0.3, 1.6, ["d2"]),
    vg: vr("v_g", "v_g", [0, 1, -1], 1, 1.6, ["vg"]), v1: vr("v_1", "v_1", [0, 1, -1], 0.4, 0.9, ["v1"]), v2: vr("v_2", "v_2", [0, 1, -1], 1, 1.6, ["v2"]), a: vr("a", "a", [0, 1, -2], 0.5, 1.2),
    g: vr("g", "g", [0, 1, -2], 9.8, 9.8), h: vr("h", "h", [0, 1, 0], 0.8, 1.1), h2: vr("h_2", "h_2", [0, 1, 0], 0.3, 0.6, ["h2"]), hc: vr("h_c", "h_c", [0, 1, 0], 0.05, 0.3, ["hc"]),
    dx: vr("Δx", "\\Delta x", [0, 1, 0], 0.4, 1, ["dx", "Deltax"]), dx2: vr("Δx_2", "\\Delta x_2", [0, 1, 0], 0.6, 1.4, ["dx_2", "dx2", "Deltax2"]), vx: vr("v_x", "v_x", [0, 1, -1], 1.5, 2.8, ["vx"]),
    mc: vr("m_c", "m_c", [1, 0, 0], 0.25, 1, ["mc"]), mh: vr("m_h", "m_h", [1, 0, 0], 0.03, 0.15, ["mh"]), mX: vr("m_X", "m_X", [1, 0, 0], 0.2, 0.9, ["mX", "mx", "m_x"]),
  };

  // the experiment's true trial values (a little run-to-run scatter); the student measures these
  const trials = (avg, dp, jit) => { const k = Math.pow(10, dp), r = v => Math.round(v * k) / k; return [0, 1, 2].map(() => r(avg * (1 + (Math.random() * 2 - 1) * jit))); };
  // the student's 3 readings -> what they would write: the list and the average (to the same places)
  const avg = (vals, dp) => { const m = (vals[0] + vals[1] + vals[2]) / 3; return { list: vals.map(v => F(v, dp)), s: F(m, dp), v: +F(m, dp) }; };
  const avgLines = (sym, A, u) => S.lines([`${sym} = \\dfrac{${A.list.join(" + ")}}{3}`, `${sym} = ${A.s}${u}`]);
  const fig = (...figs) => `<div class="sfig">${figs.map(([s, cap]) => `<figure>${s}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;

  // prob + build(rows) -> { parts, steps }. With a data table, build runs on the true values first, then again on the
  // student's own readings (lab.update, from js/labsim.js); parts are updated in place so the page keeps working.
  function withLab(p, build, lab) {
    const r = build(lab.trials ? lab.trials.rows.map(x => x.vals) : []);
    p.parts = r.parts; p.steps = r.steps; p.lab = lab;
    if (lab.trials) lab.update = rows => { const q2 = build(rows); p.parts.forEach((pt, j) => Object.assign(pt, q2.parts[j])); p.steps = q2.steps; };
    return p;
  }

  // ---------- the check run (Riley's process step 5: ONE check run, how far off, physical reason for a miss) ----------
  // kind "pct": percent off; kind "cm": how far off in cm. reasons (pre-shuffled order) adds the physical-reason part.
  function checkRun({ j0, pred, actual, dpA, kind, limit, reasons, order }) {
    const off = kind === "pct" ? Math.abs(pred - actual) / actual * 100 : Math.abs(pred - actual) * 100;
    const hit = off <= limit, A = F(actual, dpA), P = sf(pred);
    const lim = kind === "pct" ? `within ${limit}%` : `within ${limit} cm`, u = kind === "pct" ? "%" : " cm";
    const parts = [kind === "pct" ? num("Calculate the percent off between your prediction and the check run", "\\text{Percent off}", U.pct, off, { abs: 0.4 })
      : num("Calculate how far off your prediction was", "\\text{How far off}", U.cm, off, { abs: 0.4 }),
      choice(`Did the prediction hit the target (${lim})?`, ["Yes", "No"], hit ? 0 : 1)];
    if (reasons) parts.push(choice("If it missed, give the best physical reason", order.map(i => reasons[i][0]), order.indexOf(0)));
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
        parts: [num("Calculate the average time", "t", U.s, A.v), num("Calculate the velocity", "v", U.ms, v), num("Calculate the position at time $T$", "x_f", U.m, xf)],
        steps: [S.part(0, "Average time"), avgLines("t", A, U.s), S.part(1, "Velocity"), S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"),
          S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`]),
          S.part(2, "Predict the position"), S.say("Same equation, new run. Substitute the velocity:"), S.lines([`x_f = vT + x_i`, `x_f = (${sf(v)})(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
      };
      return {
        parts: [expr("Derive an expression for the position ($x_f$) at time $T$ in terms of $d$, the average time ($t$), $T$, and $x_i$ only", "x_f", "\\dfrac{d}{t}T + x_i", [X.d, X.t, X.T, X.xi], x => x.d / x.t * x.T + x["x_i"], [0, 1, 0]),
          num("Solve for the position at time $T$", "x_f", U.m, xf)],
        steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_f = vT + x_i`]),
          S.say("The timed trials give the velocity. Substitute $v = \\dfrac{d}{t}$:"), S.lines([`x_f = \\dfrac{d}{t}T + x_i`]),
          S.part(1, "Solve"), S.say("Average your times first:"), avgLines("t", A, U.s), S.lines([`x_f = \\dfrac{${F(d, 2)}}{${A.s}}(${F(T, 1)}) + ${F(xi, 2)}`, `x_f = ${q(xf, U.m)}`])],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", len: Math.max(d, xfT) + 0.4, d,
      trials: { rows: [{ label: "Time to go <i>d</i> (s)", vals: trials(t, 2, 0.012) }] },
      check: { mode: "posAtT", xi, T, actual: +(xfT * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2), ask: `Where will it be at $T = ${F(T, 1)}\\text{ s}$? Your prediction:`, input: true, unit: "m" } });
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
        parts: [num("Calculate the buggy's velocity", "v", U.ms, v), num("Calculate the time to reach the target spot", "t_2", U.s, t2)],
        steps: [S.part(0, "Velocity"), S.say("Average your times first:"), avgLines("t", A, U.s),
          S.say("Start from the constant velocity equation. Over the timed run it goes the distance $d$:"), S.lines([`x_f = vt + x_i`, `d = vt`, `v = \\dfrac{d}{t}`, `v = \\dfrac{${F(d, 2)}}{${A.s}}`, `v = ${q(v, U.ms)}`]),
          S.part(1, "Predict the time"), S.say("Same equation for the new run. It ends at the target spot:"), S.lines([`x_2 = vt_2 + x_i`, `t_2 = \\dfrac{x_2 - x_i}{v}`, `t_2 = \\dfrac{${F(x2, 2)} - ${F(xi, 2)}}{${sf(v)}}`, `t_2 = ${q(t2, U.s)}`])],
      };
      return {
        parts: [expr("Derive an expression for the time to reach the target spot ($t_2$) in terms of $x_2$, $x_i$, $d$, and the average time ($t$) only", "t_2", "\\dfrac{t(x_2 - x_i)}{d}", [X.x2, X.xi, X.d, X.t], x => x.t * (x["x_2"] - x["x_i"]) / x.d, [0, 0, 1]),
          num("Solve for the time to reach the target spot", "t_2", U.s, t2)],
        steps: [S.part(0, "Derive"), S.say("Start from the constant velocity equation for the new run:"), S.lines([`x_2 = vt_2 + x_i`]),
          S.say("Substitute $v = \\dfrac{d}{t}$ from the timed trials, then solve for $t_2$:"), S.lines([`x_2 = \\dfrac{d}{t}t_2 + x_i`, `t_2 = \\dfrac{t(x_2 - x_i)}{d}`]),
          S.part(1, "Solve"), S.say("Average your times first:"), avgLines("t", A, U.s), S.lines([`t_2 = \\dfrac{(${A.s})(${F(x2, 2)} - ${F(xi, 2)})}{${F(d, 2)}}`, `t_2 = ${q(t2, U.s)}`])],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", len: x2 + 0.35, d,
      trials: { rows: [{ label: "Time to go <i>d</i> (s)", vals: trials(t, 2, 0.012) }] },
      check: { mode: "timeTo", xi, x2, actual: +(t2T * (1 + sgn() * rnd(0.003, 0.015, 3))).toFixed(2), ask: "How long will it take to reach the target? Your prediction:", input: true, unit: "s" } });
  }

  // 1C. Predict where two objects meet (check run: within 10 cm)
  function labMeet(H) {
    const L = pick([2.40, 2.60, 2.80]), d = 1.00, tA = rnd(2.2, 2.9, 2), tB = rnd(2.8, 3.8, 2), vA0 = d / tA, vB0 = d / tB;
    const xmT = vA0 * L / (vA0 + vB0), actual = +(xmT + sgn() * rnd(0.005, 0.04, 3)).toFixed(2);
    const p = { title: "Predict where two objects meet",
      intro: `Buggy A will start at $x = 0$ and drive in the + direction. At the same moment, Buggy B will start at $x = L = ${F(L, 2)}\\text{ m}$ and drive in the − direction. First, time each buggy over $d = ${F(d, 2)}\\text{ m}$ (3 trials each). The target for the check run: within 10 cm.` };
    const build = rows => {
      const A = avg(rows[0], 2), Bv = avg(rows[1], 2), vA = d / A.v, vB = d / Bv.v, t = L / (vA + vB), xm = vA * t;
      const chk = checkRun({ j0: 4, pred: xm, actual, dpA: 2, kind: "cm", limit: 10 });
      const speeds = [S.part(0, "Speed of buggy A"), S.say("Average A's times, then start from $x_f = vt + x_i$ over the distance $d$:"),
        avgLines("t_A", A, U.s), S.lines([`v_A = \\dfrac{d}{t_A}`, `v_A = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_A = ${q(vA, U.ms)}`]),
        S.part(1, "Speed of buggy B"), avgLines("t_B", Bv, U.s), S.lines([`v_B = \\dfrac{d}{t_B}`, `v_B = \\dfrac{${F(d, 2)}}{${Bv.s}}`, `v_B = ${q(vB, U.ms)}`])];
      const meetEq = [S.say("Write $x_f = vt + x_i$ for each buggy (B moves in the − direction). They meet when $x_A = x_B$:"), S.lines([`x_A = v_A t + 0`, `x_B = -v_B t + L`, `v_A t = -v_B t + L`, `t = \\dfrac{L}{v_A + v_B}`])];
      if (!H) return {
        parts: [num("Calculate buggy A's speed", "v_A", U.ms, vA), num("Calculate buggy B's speed", "v_B", U.ms, vB), num("Calculate when the buggies meet", "t", U.s, t), num("Calculate where the buggies meet", "x_{meet}", U.m, xm), ...chk.parts],
        steps: [...speeds, S.part(2, "When do they meet?"), ...meetEq, S.lines([`t = \\dfrac{${F(L, 2)}}{${sf(vA)} + ${sf(vB)}}`, `t = ${q(t, U.s)}`]),
          S.part(3, "Where do they meet?"), S.say("Put the time into buggy A's equation:"), S.lines([`x_{meet} = v_A t`, `x_{meet} = (${sf(vA)})(${sf(t)})`, `x_{meet} = ${q(xm, U.m)}`]), ...chk.steps],
      };
      return {
        parts: [num("Calculate buggy A's speed", "v_A", U.ms, vA), num("Calculate buggy B's speed", "v_B", U.ms, vB),
          expr("Derive an expression for where the buggies meet ($x_{meet}$) in terms of $v_A$, $v_B$, and $L$ only", "x_{meet}", "\\dfrac{v_A L}{v_A + v_B}", [X.vA, X.vB, X.L], x => x["v_A"] * x.L / (x["v_A"] + x["v_B"]), [0, 1, 0]),
          num("Solve for where the buggies meet", "x_{meet}", U.m, xm), ...chk.parts],
        steps: [...speeds, S.part(2, "Derive"), ...meetEq, S.say("Substitute the time into buggy A's equation:"), S.lines([`x_{meet} = v_A t`, `x_{meet} = \\dfrac{v_A L}{v_A + v_B}`]),
          S.part(3, "Solve"), S.lines([`x_{meet} = \\dfrac{(${sf(vA)})(${F(L, 2)})}{${sf(vA)} + ${sf(vB)}}`, `x_{meet} = ${q(xm, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "track", meas: "stopwatch", lanes: 2, len: L, d,
      trials: { rows: [{ label: "A: time to go <i>d</i> (s)", vals: trials(tA, 2, 0.012), lane: 0, btn: "Release buggy A" }, { label: "B: time to go <i>d</i> (s)", vals: trials(tB, 2, 0.012), lane: 1, btn: "Release buggy B" }] },
      check: { mode: "meet", vB: vB0, actual, ask: "Where will they meet? Your prediction:", input: true, unit: "m" } });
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
      const avgL = [S.say("Average your times:"), avgLines("t_1", A, U.s)];
      if (!H) return {
        parts: [num("Calculate the cart's acceleration", "a", U.ms2, a), num("Calculate the time to roll from rest to the $d_2$ mark", "t_2", U.s, t2), num("Calculate the cart's speed at the $d_2$ mark", "v_f", U.ms, vf)],
        steps: [S.part(0, "Acceleration"), ...avgL, ...aLines, S.lines([`a = \\dfrac{2(${F(d1, 2)})}{(${A.s})^2}`, `a = ${q(a, U.ms2)}`]),
          S.part(1, "Predict the time"), S.say("Same acceleration, from rest to the $d_2$ mark:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`, `t_2 = \\sqrt{\\dfrac{2(${F(d2, 2)})}{${sf(a)}}}`, `t_2 = ${q(t2, U.s)}`]),
          S.part(2, "Speed at the mark"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `v_f = (${sf(a)})(${sf(t2)}) + 0`, `v_f = ${q(vf, U.ms)}`])],
      };
      return {
        parts: [expr("Derive an expression for the time to the $d_2$ mark ($t_2$) in terms of $d_1$, $d_2$, and the average time ($t_1$) only", "t_2", "t_1\\sqrt{\\dfrac{d_2}{d_1}}", [X.t1, X.d1, X.d2], x => x["t_1"] * Math.sqrt(x["d_2"] / x["d_1"]), [0, 0, 1]),
          num("Solve for the time to the $d_2$ mark", "t_2", U.s, t2),
          expr("Derive an expression for the cart's speed at the $d_2$ mark ($v_f$) in terms of $d_1$, $d_2$, and $t_1$ only", "v_f", "\\dfrac{2\\sqrt{d_1 d_2}}{t_1}", [X.t1, X.d1, X.d2], x => 2 * Math.sqrt(x["d_1"] * x["d_2"]) / x["t_1"], [0, 1, -1]),
          num("Solve for the speed at the $d_2$ mark", "v_f", U.ms, vf)],
        steps: [S.part(0, "Derive"), ...aLines, S.say("Same acceleration on the run to $d_2$:"), S.lines([`d_2 = \\tfrac{1}{2}at_2^2`, `t_2 = \\sqrt{\\dfrac{2d_2}{a}}`]),
          S.say("Substitute $a = \\dfrac{2d_1}{t_1^2}$:"), S.lines([`t_2 = \\sqrt{\\dfrac{2d_2 t_1^2}{2d_1}}`, `t_2 = t_1\\sqrt{\\dfrac{d_2}{d_1}}`]),
          S.part(1, "Solve"), ...avgL, S.lines([`t_2 = (${A.s})\\sqrt{\\dfrac{${F(d2, 2)}}{${F(d1, 2)}}}`, `t_2 = ${q(t2, U.s)}`]),
          S.part(2, "Derive"), S.say("Start from the velocity equation, then substitute $a$ and $t_2$:"), S.lines([`v_f = at_2 + v_i`, `v_f = \\dfrac{2d_1}{t_1^2}\\cdot t_1\\sqrt{\\dfrac{d_2}{d_1}}`, `v_f = \\dfrac{2\\sqrt{d_1 d_2}}{t_1}`]),
          S.part(3, "Solve"), S.lines([`v_f = \\dfrac{2\\sqrt{(${F(d1, 2)})(${F(d2, 2)})}}{${A.s}}`, `v_f = ${q(vf, U.ms)}`])],
      };
    };
    return withLab(p, build, { kind: "ramp", meas: "stopwatch", mode: "time", len: d2 + 0.25, gate: d1, gateLabel: `d₁ mark`,
      trials: { rows: [{ label: "Time to the <i>d</i><sub>1</sub> mark (s)", vals: trials(t1, 2, 0.012) }] },
      check: { mode: "time", d2, actual: +(t2T * (1 + sgn() * rnd(0.003, 0.02, 3))).toFixed(2), ask: "How long to the $d_2$ mark? Your prediction:", input: true, unit: "s" } });
  }

  // 2B. Acceleration from a measured speed, then predict a new speed (check run: within 10%)
  function labGate(H) {
    const d = pick([1.00, 1.20, 1.40]), d2 = pick([0.40, 0.50, 0.60]), vg = rnd(1.0, 1.6, 2), v2T = vg * Math.sqrt(d2 / d);
    const actual = +(v2T * (1 + sgn() * rnd(0.01, 0.05, 3))).toFixed(2);
    const p = { title: "Calculate the acceleration from a measured speed, then predict a new speed",
      intro: `A cart rolls from rest a distance $d = ${F(d, 2)}\\text{ m}$ down a ramp and through a photogate. Run 3 trials and record the photogate's speed each time. For the check run, it will be released from rest $d_2 = ${F(d2, 2)}\\text{ m}$ above the gate. The target: within 10%.` };
    const build = rows => {
      const A = avg(rows[0], 2), a = A.v * A.v / (2 * d), v2 = A.v * Math.sqrt(d2 / d);
      const avgL = [S.say("Average your readings:"), avgLines("v_g", A, U.ms)];
      const chk = checkRun({ j0: 2, pred: v2, actual, dpA: 2, kind: "pct", limit: 10 });
      if (!H) return {
        parts: [num("Calculate the cart's acceleration", "a", U.ms2, a), num("Calculate the gate speed when it is released from $d_2$", "v_2", U.ms, v2), ...chk.parts],
        steps: [S.part(0, "Acceleration"), ...avgL, S.say("No time is given, so start from the $v^2$ equation. From rest:"),
          S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_g^2 = 0 + 2ad`, `a = \\dfrac{v_g^2}{2d}`, `a = \\dfrac{(${A.s})^2}{2(${F(d, 2)})}`, `a = ${q(a, U.ms2)}`]),
          S.part(1, "Predict the new gate speed"), S.say("Same ramp, same acceleration, new distance:"), S.lines([`v_2^2 = 0 + 2ad_2`, `v_2 = \\sqrt{2ad_2}`, `v_2 = \\sqrt{2(${sf(a)})(${F(d2, 2)})}`, `v_2 = ${q(v2, U.ms)}`]), ...chk.steps],
      };
      return {
        parts: [expr("Derive an expression for the new gate speed ($v_2$) in terms of the average gate speed ($v_g$), $d$, and $d_2$ only", "v_2", "v_g\\sqrt{\\dfrac{d_2}{d}}", [X.vg, X.d, X.d2], x => x["v_g"] * Math.sqrt(x["d_2"] / x.d), [0, 1, -1]),
          num("Solve for the new gate speed", "v_2", U.ms, v2), ...chk.parts],
        steps: [S.part(0, "Derive"), S.say("No time is given, so start from the $v^2$ equation. The first runs give $a$ (from rest):"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_g^2 = 2ad`, `a = \\dfrac{v_g^2}{2d}`]),
          S.say("Same acceleration on the check run. Substitute $a$:"), S.lines([`v_2^2 = 2ad_2`, `v_2^2 = \\dfrac{v_g^2 d_2}{d}`, `v_2 = v_g\\sqrt{\\dfrac{d_2}{d}}`]),
          S.part(1, "Solve"), ...avgL, S.lines([`v_2 = (${A.s})\\sqrt{\\dfrac{${F(d2, 2)}}{${F(d, 2)}}}`, `v_2 = ${q(v2, U.ms)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "ramp", meas: "photogate", mode: "speed", len: d + 0.25, gate: d,
      trials: { rows: [{ label: "Photogate speed (m/s)", vals: trials(vg, 2, 0.015) }] },
      check: { mode: "speed", d2, actual, ask: "What will the photogate read? Your prediction:", input: true, unit: "m/s" } });
  }

  // 2C. Speed and time between two points (not from rest)
  function labTwoGates(H) {
    const v1 = rnd(0.4, 0.8, 2), a = rnd(0.6, 1.2, 2), d = pick([0.80, 1.00]), v2 = Math.sqrt(v1 * v1 + 2 * a * d), t = 2 * d / (v1 + v2);
    const p = { title: "Calculate the speed and time between two points (not from rest)",
      intro: `A cart rolling down a ramp passes photogate 1 at $v_1 = ${F(v1, 2)}\\text{ m/s}$. The Smart Cart reads its acceleration, $a = ${F(a, 2)}\\text{ m/s}^2$. Photogate 2 is $d = ${F(d, 2)}\\text{ m}$ farther down the ramp. Predict photogate 2's reading, then run the check.` };
    const build = () => !H ? {
      parts: [num("Calculate the speed at photogate 2", "v_2", U.ms, v2), num("Calculate the time to go from photogate 1 to photogate 2", "t", U.s, t)],
      steps: [S.part(0, "Speed at photogate 2"), S.say("No time is given, so start from the $v^2$ equation. This time $v_i$ is not zero:"),
        S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_2^2 = v_1^2 + 2ad`, `v_2 = \\sqrt{v_1^2 + 2ad}`, `v_2 = \\sqrt{(${F(v1, 2)})^2 + 2(${F(a, 2)})(${F(d, 2)})}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(1, "Time between the gates"), S.say("Start from the velocity equation:"), S.lines([`v_f = at + v_i`, `t = \\dfrac{v_2 - v_1}{a}`, `t = \\dfrac{${sf(v2)} - ${F(v1, 2)}}{${F(a, 2)}}`, `t = ${q(t, U.s)}`])],
    } : {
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
    const s1 = v1 * v1 / (2 * a) + 0.08;
    return withLab(p, build, { kind: "ramp", len: s1 + d + 0.22,
      check: { mode: "twoGates", s1, d, v1, a, actual: +(v2 * (1 + sgn() * rnd(0.004, 0.02, 3))).toFixed(2), ask: "What will photogate 2 read? Your prediction:", input: true, unit: "m/s" } });
  }

  // =============== 3. Projectiles ===============
  // 3A. Launch speed from where a ball lands
  function labTable(H) {
    const h = pick([0.800, 0.850, 0.900, 0.950, 1.000]), vx0 = rnd(1.0, 1.6, 2), t = Math.sqrt(2 * h / G), dxT = vx0 * t;
    const h2 = pick([0.400, 0.450, 0.500, 0.550]), t2 = Math.sqrt(2 * h2 / G);
    const p = { title: "Calculate the launch speed from where a ball lands",
      intro: `A ball rolls off a table of height $h = ${F(h, 3)}\\text{ m}$. Run 3 trials. For each one, read where it landed off the meter stick (to the millimeter), measured from the spot on the floor right below the table edge. Then predict where it lands off a table $h_2 = ${F(h2, 3)}\\text{ m}$ high at the same speed.` };
    const build = rows => {
      const A = avg(rows[0], 3), vx = A.v / t, dx2 = vx * t2;
      const avgL = [S.say("Average your landing distances:"), avgLines("\\Delta x", A, U.m)];
      const yw = [S.say("Which world has three knowns? The y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$ (it rolls off horizontally), and $a_y = -g$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2h}{g}}`])];
      if (!H) return {
        parts: [num("Calculate the ball's fall time", "t", U.s, t), num("Calculate the launch speed", "v_x", U.ms, vx), num(`Calculate where it lands off the $${F(h2, 3)}\\text{ m}$ table`, "\\Delta x_2", U.m, dx2)],
        steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
          S.part(1, "Launch speed (x-world)"), ...avgL, S.say("No horizontal acceleration:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\dfrac{${A.s}}{${sf(t)}}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(2, "A lower table"), S.say("y-world with the new height:"), S.lines([`t_2 = \\sqrt{\\dfrac{2(${F(h2, 3)})}{9.8}}`, `t_2 = ${q(t2, U.s)}`]),
          S.say("x-world with the same launch speed:"), S.lines([`\\Delta x_2 = v_x t_2`, `\\Delta x_2 = (${sf(vx)})(${sf(t2)})`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
      };
      return {
        parts: [expr("Derive an expression for the launch speed ($v_x$) in terms of $\\Delta x$, $h$, and $g$ only", "v_x", "\\Delta x\\sqrt{\\dfrac{g}{2h}}", [X.dx, X.h, X.g], x => x["Δx"] * Math.sqrt(x.g / (2 * x.h)), [0, 1, -1]),
          num("Solve for the launch speed", "v_x", U.ms, vx),
          expr("Derive an expression for where it lands off the lower table ($\\Delta x_2$) in terms of $\\Delta x$, $h$, and $h_2$ only", "\\Delta x_2", "\\Delta x\\sqrt{\\dfrac{h_2}{h}}", [X.dx, X.h, X.h2], x => x["Δx"] * Math.sqrt(x["h_2"] / x.h), [0, 1, 0]),
          num(`Solve for $h_2 = ${F(h2, 3)}\\text{ m}$`, "\\Delta x_2", U.m, dx2)],
        steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time:"), S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `v_x = \\dfrac{\\Delta x}{t}`, `v_x = \\Delta x\\sqrt{\\dfrac{g}{2h}}`]),
          S.part(1, "Solve"), ...avgL, S.lines([`v_x = (${A.s})\\sqrt{\\dfrac{9.8}{2(${F(h, 3)})}}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(2, "Derive"), S.say("Same launch speed, new fall time. Substitute $v_x$ from (a); $g$ cancels:"), S.lines([`\\Delta x_2 = v_x\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{g}{2h}}\\sqrt{\\dfrac{2h_2}{g}}`, `\\Delta x_2 = \\Delta x\\sqrt{\\dfrac{h_2}{h}}`]),
          S.part(3, "Solve"), S.lines([`\\Delta x_2 = (${A.s})\\sqrt{\\dfrac{${F(h2, 3)}}{${F(h, 3)}}}`, `\\Delta x_2 = ${q(dx2, U.m)}`])],
      };
    };
    return withLab(p, build, { kind: "table", meas: "stick", h, hmax: h, xmax: Math.max(dxT * 1.08, 0.5) + 0.08,
      trials: { rows: [{ label: "Landing distance Δ<i>x</i> (m)", vals: trials(dxT, 3, 0.012) }] },
      check: { mode: "lower", h2, actual: +(vx0 * t2 * (1 + sgn() * rnd(0.004, 0.02, 3))).toFixed(3), ask: `The table is lowered to $h_2$. Where will it land? Your prediction:`, input: true, unit: "m" } });
  }

  // 3B. Predict where a ball lands on a raised target (check run: within 4 cm, in the cup)
  function labCup(H) {
    const h = pick([0.900, 0.950, 1.000]), hc = pick([0.100, 0.120, 0.150]), vx0 = rnd(1.6, 2.2, 2);
    const t = Math.sqrt(2 * (h - hc) / G), dxT = vx0 * t, miss = Math.random() < 0.4;
    const actual = +(dxT + (miss ? -rnd(0.055, 0.09, 3) : sgn() * rnd(0.004, 0.025, 3))).toFixed(3);
    const reasons = [["The launch speed in the check run was a little slower than the average", "Landing short means less horizontal distance in the same fall time, so the launch speed in the check run was a little slower than the average of the trials."],
      ["Human error", "Too vague: say what physically happened to the ball."], ["Gravity was stronger during the check run", "Gravity doesn't change between runs."]];
    const order = shuffle(3);
    const p = { title: "Predict where a ball lands on a raised target",
      intro: `A launcher at the table edge fires a ball horizontally from $h = ${F(h, 3)}\\text{ m}$. Run 3 trials and record the photogate's launch speed each time. Then put a cup ($h_c = ${F(hc, 3)}\\text{ m}$ tall) on the floor where you predict the ball will land in it. The target: within 4 cm, in the cup.` };
    const build = rows => {
      const A = avg(rows[0], 2), dx = A.v * t;
      const avgL = [S.say("Average your launch speeds:"), avgLines("v_x", A, U.ms)];
      const yw = [S.say("Which world has three knowns? The y-world. This time the ball stops falling at the cup's rim, so $y_f = h_c$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `h_c = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2(h - h_c)}{g}}`])];
      const chk = checkRun({ j0: 2, pred: dx, actual, dpA: 3, kind: "cm", limit: 4, reasons: miss ? reasons : null, order });
      if (!H) return {
        parts: [num("Calculate the time for the ball to fall to the cup's rim", "t", U.s, t), num("Calculate how far from the table to put the cup", "\\Delta x", U.m, dx), ...chk.parts],
        steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
          S.part(1, "Where to put the cup (x-world)"), ...avgL, S.lines([`x_f = v_x t + x_i`, `\\Delta x = v_x t`, `\\Delta x = (${A.s})(${sf(t)})`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
      };
      return {
        parts: [expr("Derive an expression for how far from the table to put the cup ($\\Delta x$) in terms of $v_x$, $h$, $h_c$, and $g$", "\\Delta x", "v_x\\sqrt{\\dfrac{2(h - h_c)}{g}}", [X.vx, X.h, X.hc, X.g], x => x["v_x"] * Math.sqrt(2 * (x.h - x["h_c"]) / x.g), [0, 1, 0]),
          num("Solve for how far from the table to put the cup", "\\Delta x", U.m, dx), ...chk.parts],
        steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time:"), S.lines([`\\Delta x = v_x t`, `\\Delta x = v_x\\sqrt{\\dfrac{2(h - h_c)}{g}}`]),
          S.part(1, "Solve"), ...avgL, S.lines([`\\Delta x = (${A.s})\\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `\\Delta x = ${q(dx, U.m)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "table", meas: "photogate", launcher: true, h, hmax: h, xmax: Math.max(vx0 * Math.sqrt(2 * h / G), dxT) * 1.1 + 0.1,
      trials: { rows: [{ label: "Launch speed <i>v<sub>x</sub></i> (m/s)", vals: trials(vx0, 2, 0.015) }] },
      check: { mode: "cup", hc, actual, ask: "Put the cup where you predict. Distance from the table:", input: true, unit: "m", btn: "Place the cup and launch", max: 2.5 } });
  }

  // 3C. Launch speed needed to hit a target
  function labSpeed(H) {
    const h = pick([0.900, 0.950, 1.000]), hc = pick([0.100, 0.120, 0.150]), dx2 = pick([0.80, 0.90, 1.00, 1.10]);
    const t = Math.sqrt(2 * (h - hc) / G), v2 = dx2 / t;
    const who = pick(["Mr. Vincenzo", "Mrs. Luksic", "Mr. Madigan"]);
    const p = { title: "Calculate the launch speed needed to hit a target",
      intro: `A launcher at the table edge fires a ball horizontally from $h = ${F(h, 3)}\\text{ m}$, and you can set its launch speed. ${who} sets a cup ($h_c = ${F(hc, 3)}\\text{ m}$ tall) on the floor $\\Delta x_2 = ${F(dx2, 2)}\\text{ m}$ from the table. What launch speed lands the ball in the cup? Calculate it, then test it.` };
    const yw = [S.say("Which world has three knowns? The y-world: it falls from $h$ to the cup's rim, $y_f = h_c$, from $v_{iy} = 0$:"),
      S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `h_c = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2(h - h_c)}{g}}`])];
    const build = () => !H ? {
      parts: [num("Calculate the time for the ball to fall to the cup's rim", "t", U.s, t), num("Calculate the launch speed the ball needs", "v_2", U.ms, v2)],
      steps: [S.part(0, "Fall time (y-world)"), ...yw, S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)} - ${F(hc, 3)})}{9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Launch speed (x-world)"), S.say("No horizontal acceleration:"), S.lines([`x_f = v_x t + x_i`, `${F(dx2, 2)} = v_2(${sf(t)}) + 0`, `v_2 = ${q(v2, U.ms)}`])],
    } : {
      parts: [expr("Derive an expression for the launch speed the ball needs ($v_2$) in terms of $\\Delta x_2$, $h$, $h_c$, and $g$ only", "v_2", "\\Delta x_2\\sqrt{\\dfrac{g}{2(h - h_c)}}", [X.dx2, X.h, X.hc, X.g], x => x["Δx_2"] * Math.sqrt(x.g / (2 * (x.h - x["h_c"]))), [0, 1, -1]),
        num("Solve for the launch speed", "v_2", U.ms, v2)],
      steps: [S.part(0, "Derive"), ...yw, S.say("x-world, no horizontal acceleration. Substitute the time and solve for $v_2$:"), S.lines([`\\Delta x_2 = v_2 t`, `\\Delta x_2 = v_2\\sqrt{\\dfrac{2(h - h_c)}{g}}`, `v_2 = \\Delta x_2\\sqrt{\\dfrac{g}{2(h - h_c)}}`]),
        S.part(1, "Solve"), S.lines([`v_2 = (${F(dx2, 2)})\\sqrt{\\dfrac{9.8}{2(${F(h, 3)} - ${F(hc, 3)})}}`, `v_2 = ${q(v2, U.ms)}`])],
    };
    return withLab(p, build, { kind: "table", launcher: true, h, hmax: h, xmax: dx2 + 0.5,
      check: { mode: "speedToCup", hc, dx2, ask: "Set the launch speed:", input: true, unit: "m/s", btn: "Launch", max: 6 } });
  }

  // =============== 4. Forces (a graphing screen like SPARKvue) ===============
  // least-squares line through [x, y] points
  const fitLine = pts => { const n = pts.length, sx = pts.reduce((s, p) => s + p[0], 0), sy = pts.reduce((s, p) => s + p[1], 0), sxx = pts.reduce((s, p) => s + p[0] * p[0], 0), sxy = pts.reduce((s, p) => s + p[0] * p[1], 0);
    const m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return { m, b: (sy - m * sx) / n }; };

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
        parts: [choice("What does the slope of the force vs. acceleration line tell you?", ["The total mass of the cart and X", "The mass of X alone", "The net force", "The acceleration"], 0),
          num("Use Linear Fit. What is the slope?", "\\text{slope}", U.kg, m, { tol: 0.01 }), num("Calculate the mystery mass", "m_X", U.kg, mXc, { tol: 0.02 }), ...chk.parts],
        steps: [setup, S.part(0, "What the slope means"), S.say("Start from the net force equation and solve for the total mass:"), S.lines([`F_{app} = (m_c + m_X)a`, `m_c + m_X = \\dfrac{F_{app}}{a}`]),
          S.say("Force divided by acceleration is rise over run on this graph, so the slope is the total mass of the cart and X."),
          S.part(1, "Slope"), ...slopeL, S.part(2, "Mystery mass"), S.lines([`\\text{slope} = m_c + m_X`, `m_X = \\text{slope} - m_c`, `m_X = ${F(m, 3)} - ${F(mc, 3)}`, `m_X = ${q(mXc, U.kg)}`]), ...chk.steps],
      };
      return {
        parts: [expr("Derive an expression for the slope of the force vs. acceleration line in terms of $m_c$ and $m_X$", "\\text{slope}", "m_c + m_X", [X.mc, X.mX], x => x["m_c"] + x["m_X"], [1, 0, 0]),
          num("Use Linear Fit, then calculate the mystery mass", "m_X", U.kg, mXc, { tol: 0.02 }), ...chk.parts],
        steps: [setup, S.part(0, "Derive"), S.say("Start from the net force equation. It has the form $y = mx$ with $F_{app}$ on the vertical axis and $a$ on the horizontal axis:"),
          S.lines([`F_{app} = (m_c + m_X)a`, `\\text{slope} = m_c + m_X`]), S.part(1, "Solve"), ...slopeL, S.lines([`m_X = \\text{slope} - m_c`, `m_X = ${F(m, 3)} - ${F(mc, 3)}`, `m_X = ${q(mXc, U.kg)}`]), ...chk.steps],
      };
    };
    return withLab(p, build, { kind: "sparkFA", pts, fit: { m, b: fit.b }, Fmax: Math.max(1, Math.ceil(m0 * 2.6 * 2) / 2),
      check: { actual, ask: "Put X on the balance.", btn: "Weigh X" } });
  }

  // 4B. Acceleration and tension for a cart pulled by a hanging mass (check run: the Smart Cart's v-t graph, within 10%)
  function labPulley(H) {
    const mc = pick([0.500, 0.750, 1.000]), mh = pick([0.050, 0.060, 0.080, 0.100]), d = pick([0.40, 0.50, 0.60]);
    const a = mh * G / (mc + mh), FT = mc * a, vf = Math.sqrt(2 * a * d);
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
      ["Plan", "Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object. Speed: kinematics."]]);
    const aDer = [S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"), S.lines([`m_h g = (m_c + m_h)a`, `a = \\dfrac{m_h g}{m_c + m_h}`])];
    const build = () => {
      const chkG = checkRun({ j0: 3, pred: a, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order });
      const chkH = checkRun({ j0: 4, pred: a, actual, dpA: 2, kind: "pct", limit: 10, reasons: miss ? reasons : null, order });
      if (!H) return {
        parts: [num("Calculate the acceleration", "a", U.ms2, a), num("Calculate the tension in the string", "F_T", U.N, FT), num(`Calculate the cart's speed after it rolls $${F(d, 2)}\\text{ m}$ from rest`, "v_f", U.ms, vf), ...chkG.parts],
        steps: [setup, S.part(0, "Acceleration (use the system)"), ...aDer, S.lines([`a = \\dfrac{(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `a = ${q(a, U.ms2)}`]),
          S.part(1, "Tension (use one object)"), S.say("Start from the cart's equation:"), S.lines([`F_T = m_c a`, `F_T = (${F(mc, 3)})(${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
          S.say("Check with the hanging mass (+ down):"), S.lines([`m_h g - F_T = m_h a`, `F_T = m_h(g - a)`, `F_T = (${F(mh, 3)})(9.8 - ${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
          S.part(2, "Kinematics"), S.say("No time is given, so start from the $v^2$ equation. From rest:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_f^2 = 0 + 2(${sf(a)})(${F(d, 2)})`, `v_f = ${q(vf, U.ms)}`]),
          S.say("For the check run, the Linear Fit slope of the velocity vs. time graph is the measured acceleration."), ...chkG.steps],
      };
      return {
        parts: [expr("Derive an expression for the tension in the string ($F_T$) in terms of $m_c$, $m_h$, and $g$ only", "F_T", "\\dfrac{m_c m_h g}{m_c + m_h}", [X.mc, X.mh, X.g], x => x["m_c"] * x["m_h"] * x.g / (x["m_c"] + x["m_h"]), [1, 1, -2]),
          num("Solve for the tension", "F_T", U.N, FT),
          expr("Derive an expression for the cart's speed ($v_f$) after it rolls a distance $d$ from rest in terms of $m_c$, $m_h$, $g$, and $d$ only", "v_f", "\\sqrt{\\dfrac{2m_h g d}{m_c + m_h}}", [X.mc, X.mh, X.g, X.d], x => Math.sqrt(2 * x["m_h"] * x.g * x.d / (x["m_c"] + x["m_h"])), [0, 1, -1]),
          num(`Solve for $d = ${F(d, 2)}\\text{ m}$`, "v_f", U.ms, vf), ...chkH.parts],
        steps: [setup, S.part(0, "Derive"), ...aDer, S.say("Use one object. Start from the cart's equation and substitute $a$:"), S.lines([`F_T = m_c a`, `F_T = \\dfrac{m_c m_h g}{m_c + m_h}`]),
          S.part(1, "Solve"), S.lines([`F_T = \\dfrac{(${F(mc, 3)})(${F(mh, 3)})(9.8)}{${F(mc, 3)} + ${F(mh, 3)}}`, `F_T = ${q(FT, U.N)}`]),
          S.say("Check with the hanging mass (+ down):"), S.lines([`F_T = m_h(g - a)`, `F_T = (${F(mh, 3)})(9.8 - ${sf(a)})`, `F_T = ${q(FT, U.N)}`]),
          S.part(2, "Derive"), S.say("No time is given, so start from the $v^2$ equation. From rest, then substitute $a$:"), S.lines([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v_f^2 = 2ad`, `v_f = \\sqrt{\\dfrac{2m_h g d}{m_c + m_h}}`]),
          S.part(3, "Solve"), S.lines([`v_f = \\sqrt{\\dfrac{2(${F(mh, 3)})(9.8)(${F(d, 2)})}{${F(mc, 3)} + ${F(mh, 3)}}}`, `v_f = ${q(vf, U.ms)}`]),
          S.say(`For the check run, the predicted acceleration is $a = \\dfrac{m_h g}{m_c + m_h} = ${q(a, U.ms2)}$, and the Linear Fit slope of the velocity vs. time graph is the measured one.`), ...chkH.steps],
      };
    };
    return withLab(p, build, { kind: "sparkVT", pts, fit, a: aAct, T: Tend, vmax: Math.max(0.5, Math.ceil(aAct * Tend * 1.15 * 5) / 5), FT: FTm,
      check: { ask: "Your predicted acceleration:", input: true, unit: "m/s²", btn: "Release the cart and record" } });
  }

  // themes and types, in the paper's order (Riley 12-13: constant velocity, constant acceleration, projectiles, forces)
  const TYPES = [
    ["Constant Velocity", [["Pos", labPos, "Velocity from Timing Data, Then Predict a Position", "Time a car with a stopwatch: its velocity, then where it is at a new time."],
      ["Time", labTime, "Predict the Time to Reach a Spot", "Time a buggy with a stopwatch: how long it takes to reach a target spot."],
      ["Meet", labMeet, "Predict Where Two Objects Meet", "Time two buggies, then predict where they meet driving toward each other."]]],
    ["Constant Acceleration", [["Ramp", labRamp, "Acceleration from Rest, Then Predict a New Time", "Time a cart from rest: its acceleration, then the time to a farther mark."],
      ["Gate", labGate, "Acceleration from a Measured Speed, Then Predict a New Speed", "Read a photogate: the acceleration, then the speed from a new start."],
      ["TwoGates", labTwoGates, "Speed and Time Between Two Points", "Two photogates: predict the second gate's reading, then test it."]]],
    ["Projectiles", [["Table", labTable, "Launch Speed from Where a Ball Lands", "Read landing marks off a meter stick: the launch speed, then a lower table."],
      ["Cup", labCup, "Predict Where a Ball Lands on a Raised Target", "Read the launch speed, then place a cup where the ball will land."],
      ["Speed", labSpeed, "Launch Speed Needed to Hit a Target", "Calculate the launch speed for a cup, then launch it."]]],
    ["Forces", [["Mass", labMass, "Mass from Force and Acceleration Data", "Record force vs. acceleration and use Linear Fit to find a mass."],
      ["Pulley", labPulley, "Cart Pulled by a Hanging Mass", "Predict the acceleration, then record the Smart Cart's velocity graph to check it."]]],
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
