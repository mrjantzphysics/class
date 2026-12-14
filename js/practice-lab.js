// Midterm Part II lab practical PRACTICE, online (Riley 12-13: "lets mockup online practice for this as well").
// Riley 12-14 14:46: "the online though can more closely mirror the exact setups": one problem type per setup on the real
// practical (midterm/lab-practical/: Station 1 Projectile, Station 2 Ramp, Station 3 Quick Measurements), new numbers
// every time. (The printed practice, midterm/lab-practical-practice/, practices the skills on their own instead.)
// Students make every measurement themselves in a virtual setup (js/labsim.js) and type it into the table; their own
// readings drive the answers and the worked solution (build(rows) runs again when the table is full).
// Order, as on the station sheets: watch it, collect the data, (a), (b), (c), (d) Verify, (e) percent difference.
// Honors (...H): "Derive an expression ..., then solve" where the station sheet derives. General (...G): "Calculate".
// Equipment (Riley 12-13): no photogates; buggies, marbles (released from a small ramp on the tabletop), meter sticks,
// stopwatches, carbon paper, springs, Smart Carts with SPARKvue.
(function () {
  const G = 9.8, S = window.SOL;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 2) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const F = (v, dp) => Number(v).toFixed(dp);
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", Nm: "\\text{ N/m}", deg: "^\\circ", pct: "\\%" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, o = {}) => ({ type: "num", ask, sym, unit, value, ...o });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const expr = (ask, sym, tex, vars, f, u) => ({ type: "expr", ask, sym, tex, vars, f, u, hint: "Not quite. Check your equations and your algebra." });
  const shuffle = n => [...Array(n).keys()].sort(() => Math.random() - 0.5);
  const M = (v, dp = 2) => `$${F(v, dp)}\\text{ m}$`;

  // Riley 12-14: "the key needs to model the problem solving technique of table first, then solve. the table should be
  // filled with the variables, not numbers, where relevant" -> every key opens with the class setup table (the same
  // steps and tables as the Unit 1-3 online keys), knowns written as symbols, then the parts are solved.
  const DG = window.DIAG, sb = DG.sub;
  const fig = svg => `<div class="sfig"><figure>${svg}</figure></div>`;
  // Riley 12-14: "showing all the variables even if they're not used" -> the shared tables (js/practice.js) list the full set; blank = not needed
  const vtab = window.PRACTICE_UTIL.varTable, xytab = window.PRACTICE_UTIL.xyTable;
  const EQS = (...e) => S.lines(e) + S.say("From your equation sheet.");
  const KEQ = { pos: "x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", vel: "v_f = at + v_i", v2: "v_f^2 = v_i^2 + 2a(x_f - x_i)" };
  const YEQ = { pos: "y_f = \\tfrac{1}{2}at^2 + v_i t + y_i" };
  const setup1 = (set, knowns, plan, eqs) => [["Set up", set], ["List the knowns", knowns], ["Plan", plan], ["Equations", EQS(...eqs)]];

  // symbols students can type (n = name, u = [kg, m, s], lo/hi = test range for checking)
  const vr = (n, tex, u, lo, hi, al) => ({ n, tex, u, lo, hi, al });
  const X = {
    d: vr("d", "d", [0, 1, 0], 0.1, 2), g: vr("g", "g", [0, 1, -2], 9.8, 9.8), h: vr("h", "h", [0, 1, 0], 0.5, 1.1),
    vx: vr("v_x", "v_x", [0, 1, -1], 0.5, 1.6, ["vx"]), L: vr("L", "L", [0, 1, 0], 0.5, 1.5),
    th: vr("θ", "\\theta", [0, 0, 0], 0.05, 0.3, ["theta"]), m: vr("m", "m", [1, 0, 0], 0.1, 0.3), x: vr("x", "x", [0, 1, 0], 0.03, 0.2),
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
  const vTraps = (dd, tt) => [[tt / dd, "That's time divided by distance. Speed is distance divided by time."], [dd * tt, "That's distance times time. Speed is distance divided by time."]];
  const fallT = (h, a = "a_y", vi = "v_{iy}") => [[2 * h / G, "Take the square root at the end: you solved for $t^2$."], [Math.sqrt(h / G), `Check the $\\tfrac{1}{2}$ in $y_f = \\tfrac{1}{2}${a} t^2 + ${vi}t + y_i$. Did it carry through when you solved for $t$?`]];
  const avgLines = (sym, A, u) => S.lines([`${sym} = \\dfrac{${A.list.join(" + ")}}{3}`, `${sym} = ${A.s}${u}`]);

  // prob + build(rows, pv) -> { parts, steps }. build runs on the true values first, then again on the student's own
  // readings (lab.update, from js/labsim.js) and once more on the verify run (lab.onVerify: pv = the x_f where they
  // taped the paper); parts are updated in place so the page keeps working.
  function withLab(p, build, lab) {
    let rows = lab.trials ? lab.trials.rows.map(x => x.vals.map(Number)) : [], pv = null;
    const r = build(rows, pv);
    p.parts = r.parts; p.steps = r.steps; p.lab = lab;
    if (p.parts[0]) p.parts[0].labData = true;   // the Collect the data block goes right above the first part
    const re = () => { const q2 = build(rows, pv); p.parts.forEach((pt, j) => Object.assign(pt, q2.parts[j])); p.steps = q2.steps; };
    if (lab.trials) lab.update = rs => { rows = rs; re(); };
    if (lab.check) lab.onVerify = v => { pv = v; re(); };
    return p;
  }

  // ---------- the station sheet (Riley 12-14) ----------
  // avg / plain: unlettered (the average under the data table; a stretch from two readings). H: honors "Derive an
  // expression ..., then solve" (a typed expression, then Solve under the same letter). G: one input per letter.
  // verify: (d) Verify (the actual value, read off the verify run) and (e) the percent difference with a physical reason.
  const PCT = "\\%\\text{ difference}";
  function sheet() {
    const parts = [], steps = []; let n = 0;
    const L = () => String.fromCharCode(97 + n++);
    const me = {
      setup(rows) { steps.push(S.setup(rows)); return me; },
      avg(ask, sym, unit, A, head) { const j = parts.length; parts.push(Object.assign(avgNum(ask, sym, unit, A), { plain: true })); steps.push(S.partL(j, "", head), S.say("Add your three trials and divide by 3:"), avgLines(sym, A, unit)); return me; },
      plain(head, pt, st) { const j = parts.length; parts.push(Object.assign(pt, { plain: true })); steps.push(S.partL(j, "", head), ...st); return me; },
      H(head, x, s) {
        const j = parts.length, lb = L();
        parts.push(tg(expr(x.ask, x.sym, x.tex, x.vars, x.f, x.u), x.traps, x.guide),
          Object.assign(tg(num("Solve", x.sym, s.unit, s.value, s.o || {}), s.traps || [],
            [`Not quite. Substitute your numbers into your expression from (${lb}).`, `Check each substitution in your expression from (${lb}) one symbol at a time, and use your own measurements.`]), { join: true }));
        steps.push(S.partL([j, j + 1], lb, head), ...x.steps, S.say("Substitute your numbers:"), S.lines(s.lines));
        return me;
      },
      G(head, pt, st) { const j = parts.length; parts.push(pt); steps.push(S.partL(j, L(), head), ...st); return me; },
      verify({ actual, pred, unit, dpA, read, readG, readSay, what, mine, reasons, ans, ask, sameSay }) {
        // physics check 12-14: the worked line computes from the numbers it shows (the prediction to 3 sig figs), and a percent
        // difference worked from the student's own accepted prediction in the part before also counts (app.js: pt.from)
        const j = parts.length, pr = +(+pred).toPrecision(3), ac = +(+actual).toFixed(dpA), A = F(actual, dpA), P = sf(pred), diff = Math.abs(pr - ac), pct = diff / pr * 100;
        const from = { j: j - 1, f: y => Math.abs(y - ac) / y * 100 };
        parts.push(Object.assign(tg(num(read, "\\text{Actual}", unit, actual, { abs: dpA === 3 ? 0.0015 : 0.015, noPatterns: true }), [], readG), { labCheck: true }),
          tg(num(`Calculate the percent difference between your ${mine} and the actual ${what}`, PCT, U.pct, pct, { abs: 0.8, noPatterns: true, from }),
            [[pct / 100, "Multiply by 100 to make it a percent.", Math.max(pct / 100 * 0.05, 0.0005)], [diff / ac * 100, `Divide by the predicted value (your ${mine}), not the actual one.`],
              [diff, `That's the difference. Divide it by the predicted value (your ${mine}), then multiply by 100.`, Math.max(diff * 0.05, 0.0005)]],
            [`Not quite. $${PCT} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{predicted}} \\times 100\\%$.`,
              `The predicted value is your ${mine}. The actual value is your reading in (d). Subtract, ignore the sign, divide by the predicted value, then multiply by 100.`]),
          Object.assign(choice(ask || "Give the best physical reason they differ", reasons.map(r => r[0]), ans), { join: true, why: reasons.map((r, i) => i === ans ? r[1] : r[2]) }));
        const lv = L(), lp = L(), lt = ac < pr, same = Math.abs(ac - pr) < 0.5 * Math.pow(10, -dpA);
        steps.push(S.partL(j, lv, "Verify"), S.say(readSay), S.lines([`\\text{Actual} = ${A}${unit}`]),
          S.partL(j + 1, lp, "Percent difference"),
          S.say(`Compare your prediction with what happened. Use the predicted value (your ${mine}) and the actual value (your reading in (${lv})):`),
          S.lines([`${PCT} = \\dfrac{|\\text{predicted} - \\text{actual}|}{\\text{predicted}} \\times 100\\%`, `${PCT} = \\dfrac{|${P} - ${A}|}{${P}} \\times 100\\%`, `${PCT} = ${sf(pct)}\\%`]),
          S.partL(j + 2, "", "Physical reason"),
          S.say(same ? (sameSay || `The actual ${what} matches your ${mine}.`) : `The actual ${what} is ${lt ? "less" : "more"} than your ${mine}, so the reason has to make it come out ${lt ? "smaller" : "larger"} than predicted.`), S.say(reasons[ans][1]));
        return me;
      },
      done: () => ({ parts, steps }),
    };
    return me;
  }
  // the physical reasons for (e): [choice, why when it is the answer, why it is wrong]; [0] = it came up short, [1] = it went past
  const PROJ_WHY = [
    ["The marble slowed down a little on the tabletop after the second tape mark, so it left the edge slower than $v_x$",
      "Rolling friction and air resistance slow the marble a little after the timed section, so it leaves the edge slower than $v_x$ and lands short of $x_f$.",
      "That would make it land short of your $x_f$, but it landed past it."],
    ["Your stopwatch times were a little too long, so your $v_x$ came out too small and your $x_f$ too short",
      "If you stop the stopwatch a little late, your times are too long, so $v_x = \\dfrac{d}{t_d}$ comes out too small and your $x_f$ falls short of where the marble really lands.",
      "That would make your $x_f$ too short, so the marble would land past it. It landed short of your $x_f$."],
    ["A heavier marble falls faster, so it hit the floor sooner", "", "Every marble falls with the same acceleration, $g$, whatever its mass."],
    ["Human error", "", "Too vague. Name the specific cause: what happened to the marble, or which measurement was off and which way?"],
  ];
  const RAMP_WHY = [
    ["Friction in the wheels and axles (and air resistance) worked against the motion",
      "Friction and air resistance act up the ramp, so the net force is less than $mg\\sin\\theta$ and the cart speeds up less than predicted.",
      "That would make it slower than your $v_f$, but it was faster."],
    ["The cart got a small push when it was let go, so it didn't start from rest",
      "A push at the start gives it some speed at the start line, so it reaches the bottom faster than $v_f$.",
      "That would make it faster than your $v_f$, but it was slower."],
    ["A heavier cart speeds up less, so the cart's mass slowed it down", "", "The mass cancels: $a = g\\sin\\theta$ for any mass."],
    ["Human error", "", "Too vague. Give a physical reason: what happened to the cart?"],
  ];

  // =============== Station 1: Projectile (a marble off the table) ===============
  function labProj(H) {
    const h = pick([0.850, 0.880, 0.910, 0.940, 0.970]), d = pick([1.20, 1.50]), vx0 = rnd(0.62, 0.85, 2);
    const tf = Math.sqrt(2 * h / G), xT = vx0 * tf, actual = +(xT * (1 - rnd(0.035, 0.065, 3))).toFixed(3), order = shuffle(4);
    const p = { title: "Predict where the marble lands",
      intro: `A marble rolls down a small ramp, across the table at a steady speed, and off the edge onto the floor. You time how long it takes the marble ($t_d$) to roll between two tape marks ${M(d)} apart ($d$). The table is ${M(h, 3)} tall ($h$).` };
    const build = (rows, pv) => {
      const A = avg(rows[0], 2), vx = d / A.v, xf = vx * tf, pred = pv || xf;
      const s = sheet().setup([
          ["Set up", "Origin on the floor below the table edge, up is +. It rolls off horizontally, so $v_{iy} = 0$."],
          ["Split, then fill the table", S.say("It leaves horizontally, so there is nothing to split. It keeps its tabletop speed, $v_x$. Fill the table.") + xytab(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", "v_x", "q"], ["a_x", "0", "a"]],
            [["y_i", "h", "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-g", "a"]], ["?", "g"])],
          ["Plan", "First, $v_x$ from your timing on the tabletop. Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The goal $x_f$ needs that $t$."],
          ["Kinematic equations", EQS("\\text{x-world: } x_f = v_{ix}t + x_i", "\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i")],
        ]).avg("Average time between the tape marks", "t_d", U.s, A, "Average time")
        .G("Speed on the table", tg(num("Use your measurements to calculate the marble's speed on the table ($v_x$)", "v_x", U.ms, vx), vTraps(d, A.v),
          ["Not quite. On the tabletop it rolls at a steady speed. What distance did you time, and how long did it take?", "Steady speed: $x_f = v_x t + x_i$. It rolls $d$ in your average time, so $d = v_x t_d$."]),
        [S.say("Start from the position equation. Use $a = 0$: it rolls at a steady speed on the tabletop. It covers $d$ in your average time $t_d$:"), S.lines(["x_f = v_x t + x_i", "d = v_x t_d"]),
          S.say("Solve for $v_x$. Then substitute your numbers:"), S.lines(["v_x = \\dfrac{d}{t_d}", `v_x = \\dfrac{${F(d, 2)}}{${A.s}}`, `v_x = ${q(vx, U.ms)}`])]);
      const fallG = ["Not quite. The time in the air comes from the y-world. What are $y_i$, $y_f$, $v_{iy}$, and $a_y$?",
        "y-world: $y_i = h$, $y_f = 0$, $v_{iy} = 0$ (it rolls off horizontally), and $a_y = -g$. Put them into $y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i$ and solve for $t$."];
      const xG = ["Not quite. In the air it keeps its speed from the table. How long is it in the air?", "x-world, no horizontal acceleration: $x_f = v_x t$, with the time in the air from (b)."];
      const tTab = [A.v, "That's the time on the tabletop. The time in the air comes from the y-world."];
      if (H) s.H("Time in the air", { ask: "Derive an expression for the marble's time in the air ($t$) in terms of $h$ and $g$, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2h}{g}}", vars: [X.h, X.g], f: x => Math.sqrt(2 * x.h / x.g), u: [0, 0, 1],
          traps: [[x => 2 * x.h / x.g, "Take the square root at the end: you solved for $t^2$."], [x => Math.sqrt(x.h / x.g), "Check the $\\tfrac{1}{2}$."]], guide: fallG,
          steps: [S.say("Start from the y-world position equation. Use the table: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$:"), S.lines(["y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", "0 = \\tfrac{1}{2}(-g)t^2 + 0 + h"]),
            S.say("Solve for $t$. Then move the $t^2$ term to the other side, multiply by 2, divide by $g$, and take the square root:"), S.lines(["\\tfrac{1}{2}gt^2 = h", "t = \\sqrt{\\dfrac{2h}{g}}"])] },
        { unit: U.s, value: tf, traps: [tTab, ...fallT(h)], lines: [`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(tf, U.s)}`] })
        .H("Where it lands", { ask: "Derive an expression for where the marble lands, measured from the table edge ($x_f$), in terms of $v_x$, $h$, and $g$, then solve", sym: "x_f", tex: "v_x\\sqrt{\\dfrac{2h}{g}}", vars: [X.vx, X.h, X.g], f: x => x["v_x"] * Math.sqrt(2 * x.h / x.g), u: [0, 1, 0],
          traps: [[x => x["v_x"] * 2 * x.h / x.g, "Missing a square root: the time in the air is $\\sqrt{\\dfrac{2h}{g}}$."], [x => x["v_x"] / Math.sqrt(2 * x.h / x.g), "Multiply by the time in the air: $x_f = v_x t$."]], guide: xG,
          steps: [S.say("Now $t$ is known from (b). Use the x-world position equation: no horizontal acceleration, and $v_{ix} = v_x$:"), S.lines(["x_f = v_{ix}t + x_i", "x_f = v_x t"]),
            S.say("Substitute your expression for $t$ from (b):"), S.lines(["x_f = v_x\\sqrt{\\dfrac{2h}{g}}"])] },
        { unit: U.m, value: xf, traps: [[vx * A.v, "Use the time in the air from (b), not the tabletop time."]], lines: [`x_f = (${sf(vx)})\\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `x_f = ${q(xf, U.m)}`] });
      else s.G("Time in the air", tg(num("Calculate the marble's time in the air ($t$)", "t", U.s, tf), [tTab, ...fallT(h)], fallG),
          [S.say("Start from the y-world position equation. Use the table: $y_i = h$, $y_f = 0$, $v_{iy} = 0$, $a_y = -g$:"), S.lines(["y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i", `0 = \\tfrac{1}{2}(-9.8)t^2 + 0 + ${F(h, 3)}`]),
            S.say("Solve for $t$. Then move the $t^2$ term to the other side, multiply by 2, divide by 9.8, and take the square root:"), S.lines([`t = \\sqrt{\\dfrac{2(${F(h, 3)})}{9.8}}`, `t = ${q(tf, U.s)}`])])
        .G("Where it lands", tg(num("Calculate where the marble lands, measured from the table edge ($x_f$)", "x_f", U.m, xf), [[vx * A.v, "Use the time in the air from (b), not the tabletop time."], [vx / tf, "Multiply: $x_f = v_x t$."]], xG),
          [S.say("Now $t$ is known from (b). Use the x-world position equation: no horizontal acceleration, and $v_{ix} = v_x$:"), S.lines(["x_f = v_{ix}t + x_i", "x_f = v_x t"]),
            S.say("Substitute $v_x$ from (a) and $t$ from (b):"), S.lines([`x_f = (${sf(vx)})(${sf(tf)})`, `x_f = ${q(xf, U.m)}`])]);
      return s.verify({ actual, pred, unit: U.m, dpA: 3, what: "landing distance", mine: "$x_f$",
        read: "Record the actual landing distance, measured from the table edge",
        readG: ["Not quite. Read the meter stick where the marble landed, in the zoom.", "In the zoom, each labeled mark is a centimeter and each small mark is a millimeter (0.001 m). Count the small marks past the last labeled centimeter."],
        readSay: "Read the meter stick at the dot on the carbon paper:", reasons: order.map(i => PROJ_WHY[i]), ans: order.indexOf(+actual.toFixed(3) < +(+pred).toPrecision(3) ? 0 : 1), ask: "Give the best reason they differ",
        sameSay: "The actual landing distance matches your $x_f$. Friction always makes the marble land a little short of where its tabletop speed would take it, so a match means your $x_f$ came out a little short too." }).done();
    };
    return withLab(p, build, { kind: "table", roll: d, meas: "stopwatch", runBtn: "Release the marble", demoBtn: "Release the marble", h, hmax: h, xmax: xT * 1.12 + 0.12, labels: { xf: xT },
      trials: { rows: [{ label: "Time between the tape marks (s)", vals: trials(d / vx0, 2, 0.012) }] },
      check: { mode: "carbon", actual, input: true, unit: "m", max: 3, need: "Enter your $x_f$ first: that's where you tape the paper.",
        ask: "Tape the paper target on the floor at your $x_f$, measured from the table edge, with carbon paper on top:", btn: "Release the marble once" } });
  }

  // =============== Station 2: Ramp (a Smart Cart from rest; forces) ===============
  function labRampF(H) {
    const L = pick([0.80, 1.00, 1.20]), hT = rnd(0.100, 0.170, 3), vf0 = Math.sqrt(2 * G * hT);
    const actual = +(vf0 * (1 - rnd(0.04, 0.07, 3))).toFixed(2), order = shuffle(4);
    const p = { title: "Predict the cart's speed at the bottom of the ramp",
      intro: `A Smart Cart rolls from rest down a ramp, starting at the start line. The start line is ${M(L)} ($L$) up the ramp from the bottom. You measure how high the start line is above the tabletop ($h$). Ignore friction.` };
    const build = (rows, pv) => {
      const hh = rows[0][0], th = Math.asin(Math.min(hh / L, 0.95)), thD = th * 180 / Math.PI, a = G * Math.sin(th), vf = Math.sqrt(2 * a * L), D = sf(thD);
      const thG = ["Not quite. Picture the right triangle: which side is $h$, and which side is $L$?", "$h$ is opposite $\\theta$, and $L$ (along the ramp) is the hypotenuse: $\\sin\\theta = \\dfrac{h}{L}$."];
      const aG = ["Not quite. Which force pulls the cart down the ramp? Write the net force equation along the ramp.", "+ down the ramp: $\\Sigma F_x = mg\\sin\\theta = ma$. The mass cancels."];
      const vG = ["Not quite. It starts from rest and speeds up over the distance $L$. Which kinematics equation has no time in it?", "From rest: $v_f^2 = v_i^2 + 2a(x_f - x_i)$, with $v_i = 0$ and a distance of $L$."];
      const aTr = [[G * Math.cos(th), "That's $g\\cos\\theta$, the part of gravity into the ramp. Down the ramp it's $g\\sin\\theta$."], [G * Math.sin(thD), "Your calculator is in radians. Set it to degrees."]];
      const vTr = [[2 * a * L, "Take the square root at the end: you solved for $v_f^2$."], [Math.sqrt(a * L), "Check the 2 in $v_f^2 = v_i^2 + 2a(x_f - x_i)$."]];
      const fbd = fig(DG.fbd([[90 - thD, 70 * Math.cos(th), sb("F", "N")], [270, 70, sb("F", "g")], [-thD, Math.max(70 * Math.sin(th), 30), sb("F", "gx"), true], [270 - thD, 70 * Math.cos(th), sb("F", "gy"), true, 10]], { tilt: -thD, flipY: true, note: "Tilted axes: +x points down the ramp" }));
      const s = sheet().setup([
          ["Set up", fbd],
          ["Split", "Rotate the axes along the ramp. $F_{gx}$ is across from the angle $\\theta$: $F_{gx} = mg\\sin\\theta$ (down the ramp).<br>$F_{gy}$ is next to it: $F_{gy} = mg\\cos\\theta$ (into the ramp)."],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_{gx} = ma`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["List the knowns", vtab("Down the ramp", [["x_i", "0", "q"], ["x_f", "L", "q"], ["v_i", "0", "q"], ["v_f", "?", "g"], ["a", "\\text{from the x equation}", ""]])],
          ["Plan", "$\\theta$ from $h$ and $L$. The x equation gives $a$. Then kinematics: no time, so the $v^2$ equation gives $v_f$."],
          ["Equations", EQS(KEQ.v2)],
        ]).G("Angle of the ramp", tg(num("Use your measurements to calculate the angle of the ramp ($\\theta$)", "\\theta", U.deg, thD),
          [[th, "That's in radians. Set your calculator to degrees."], [Math.acos(hh / L) * 180 / Math.PI, "Use sine: $h$ is opposite $\\theta$, and $L$ is the hypotenuse."]], thG),
        [S.say("Picture the right triangle. Use sine: $h$ is across from $\\theta$, and $L$ (along the ramp) is the hypotenuse:"), S.lines(["\\sin\\theta = \\dfrac{h}{L}"]),
          S.say("Solve for $\\theta$ with inverse sine. Then substitute your numbers (calculator in degrees):"), S.lines(["\\theta = \\sin^{-1}\\left(\\dfrac{h}{L}\\right)", `\\theta = \\sin^{-1}\\left(\\dfrac{${F(hh, 3)}}{${F(L, 2)}}\\right)`, `\\theta = ${D}^\\circ`])]);
      if (H) s.H("Acceleration", { ask: "Derive an expression for the cart's acceleration ($a$) in terms of $g$ and $\\theta$, then solve", sym: "a", tex: "g\\sin\\theta", vars: [X.g, X.th], f: x => x.g * Math.sin(x["θ"]), u: [0, 1, -2],
          traps: [[x => x.g * Math.cos(x["θ"]), "That's the part of gravity into the ramp. Down the ramp it's $mg\\sin\\theta$."], [x => x.g, "Only part of gravity points down the ramp."]], guide: aG,
          steps: [S.say("Start from the x equation (down the ramp). Substitute $F_{gx} = mg\\sin\\theta$:"), S.lines(["F_{gx} = ma", "mg\\sin\\theta = ma"]),
            S.say("Solve for $a$. Then divide both sides by $m$, so the mass cancels:"), S.lines(["a = g\\sin\\theta"])] },
        { unit: U.ms2, value: a, traps: aTr, lines: [`a = (9.8)\\sin(${D}^\\circ)`, `a = ${q(a, U.ms2)}`] })
        .H("Speed at the bottom", { ask: "Use your expression from (b) to derive an expression for the cart's speed at the bottom ($v_f$) in terms of $g$, $\\theta$, and $L$, then solve", sym: "v_f", tex: "\\sqrt{2gL\\sin\\theta}", vars: [X.g, X.th, X.L], f: x => Math.sqrt(2 * x.g * x.L * Math.sin(x["θ"])), u: [0, 1, -1],
          traps: [[x => 2 * x.g * x.L * Math.sin(x["θ"]), "Take the square root at the end: you solved for $v_f^2$."], [x => Math.sqrt(x.g * x.L * Math.sin(x["θ"])), "Check the 2 in $v_f^2 = v_i^2 + 2a(x_f - x_i)$."]], guide: vG,
          steps: [S.say("Now $a$ is known from (b). Use the knowns table ($v_i = 0$, $x_f = L$). There's no time, so use the $v^2$ equation:"), S.lines([KEQ.v2, "v_f^2 = 0 + 2aL"]),
            S.say("Substitute your expression for $a$ from (b). Then take the square root:"), S.lines(["v_f^2 = 2gL\\sin\\theta", "v_f = \\sqrt{2gL\\sin\\theta}"])] },
        { unit: U.ms, value: vf, traps: vTr, lines: [`v_f = \\sqrt{2(9.8)(${F(L, 2)})\\sin(${D}^\\circ)}`, `v_f = ${q(vf, U.ms)}`] });
      else s.G("Acceleration", tg(num("Calculate the cart's acceleration ($a$)", "a", U.ms2, a), aTr, aG),
          [S.say("Start from the x equation (down the ramp). Substitute $F_{gx} = mg\\sin\\theta$:"), S.lines(["F_{gx} = ma", "mg\\sin\\theta = ma"]),
            S.say("Solve for $a$. Then divide both sides by $m$, so the mass cancels:"), S.lines(["a = g\\sin\\theta"]),
            S.say("Substitute $g$ and your angle from (a):"), S.lines([`a = (9.8)\\sin(${D}^\\circ)`, `a = ${q(a, U.ms2)}`])])
        .G("Speed at the bottom", tg(num("Calculate the cart's speed at the bottom ($v_f$)", "v_f", U.ms, vf), vTr, vG),
          [S.say("Now $a$ is known from (b). Use the knowns table ($v_i = 0$, $x_f = L$). There's no time, so use the $v^2$ equation:"), S.lines([KEQ.v2, "v_f^2 = 0 + 2aL"]),
            S.say("Substitute $a$ from (b) and $L$. Then take the square root:"), S.lines([`v_f^2 = 2(${sf(a)})(${F(L, 2)})`, `v_f = \\sqrt{2(${sf(a)})(${F(L, 2)})}`, `v_f = ${q(vf, U.ms)}`])]);
      return s.verify({ actual, pred: vf, unit: U.ms, dpA: 2, what: "speed", mine: "$v_f$",
        read: "Record the cart's actual speed at the bottom",
        readG: ["Not quite. Read the highest point on the velocity graph, just before the cart hits the stopper.", "The coordinates box at the highest point gives the time and the velocity there. The velocity is the speed at the bottom."],
        readSay: "Read the highest speed on the velocity graph, just before the cart hits the stopper:", reasons: order.map(i => RAMP_WHY[i]), ans: order.indexOf(actual < vf ? 0 : 1) }).done();
    };
    return withLab(p, build, { kind: "rampF", L, hT, demoBtn: "Let the cart go", aAct: actual * actual / (2 * L),
      trials: { one: true, rows: [{ label: "Height of the start line above the tabletop, <i>h</i> (m)", vals: [hT], dp: 3, max: L, btn: "Measure <i>h</i> with the meter stick" }] },
      check: { mode: "spark", actual, btn: "▶ Press Start and let the cart go" } });
  }

  // =============== Station 3: Quick Measurements ===============
  function labQBuggy() {
    const d = pick([1.20, 1.50, 2.00]), v0 = rnd(0.30, 0.50, 3);
    const p = { title: "Calculate the buggy's speed", intro: `A buggy drives at a steady speed between two tape marks ${M(d)} apart ($d$). You time it from the first mark to the second ($t$).` };
    const build = rows => { const tt = rows[0][0], v = d / tt;
      return sheet().setup(setup1("Origin at the first tape mark, forward is +. It drives at a steady speed, so $a = 0$.",
          vtab("Variables", [["x_i", "0", "q"], ["x_f", "d", "q"], ["v_i", "?", "g"], ["a", "0", "q"], ["t", "t", "q"]]),
          "Steady speed: the position equation with $a = 0$ gives $v$.", [KEQ.pos]))
        .G("Speed", tg(num("Calculate the buggy's speed ($v$)", "v", U.ms, v), vTraps(d, tt),
        ["Not quite. How far does it go, and how long does that take?", "Steady speed: $x_f = vt + x_i$. It goes $d$ in your time $t$, so $d = vt$."]),
        [S.say("Start from the position equation. Use the table: $x_f = d$, $a = 0$ at a steady speed, and the speed $v_i$ is $v$:"), S.lines([KEQ.pos, "d = vt"]),
          S.say("Solve for $v$. Then substitute your distance and time:"), S.lines(["v = \\dfrac{d}{t}", `v = \\dfrac{${F(d, 2)}}{${F(tt, 2)}}`, `v = ${q(v, U.ms)}`])]).done(); };
    return withLab(p, build, { kind: "track", d, len: d + 0.3, meas: "stopwatch", runBtn: "Start the buggy", demoBtn: "Start the buggy",
      trials: { one: true, rows: [{ label: "Time from the first mark to the second, <i>t</i> (s)", vals: [+(d / v0).toFixed(2)] }] } });
  }

  function labQRuler(H) {
    const p = { title: "Calculate your reaction time", intro: "Your partner drops a meter stick from rest, and you catch it. You read how far it falls before you catch it ($d$)." };
    const build = rows => {
      const dd = rows[0][0], t = Math.sqrt(2 * dd / G), s = sheet().setup(setup1("Origin where the meter stick's 0 mark ends up, up is +. The 0 mark starts at your fingers, $d$ above that, from rest.",
        vtab("Variables", [["y_i", "d", "q"], ["y_f", "0", "q"], ["v_i", "0", "q"], ["a", "-g", "a"], ["t", "?", "g"]]),
        "Three knowns and no final velocity, so the position equation gives $t$.", [YEQ.pos]));
      const tr = fallT(dd, "a"), gd = ["Not quite. The meter stick falls from rest. Which kinematics equation connects the distance and the time?", "Up is +: $y_i = d$, $y_f = 0$, $v_i = 0$, $a = -g$. Put them into $y_f = \\tfrac{1}{2}at^2 + v_i t + y_i$ and solve for $t$."];
      if (H) s.H("Reaction time", { ask: "Derive an expression for your reaction time ($t$) in terms of $d$ and $g$, then solve", sym: "t", tex: "\\sqrt{\\dfrac{2d}{g}}", vars: [X.d, X.g], f: x => Math.sqrt(2 * x.d / x.g), u: [0, 0, 1],
          traps: [[x => 2 * x.d / x.g, "Take the square root at the end: you solved for $t^2$."], [x => Math.sqrt(x.d / x.g), "Check the $\\tfrac{1}{2}$."]], guide: gd,
          steps: [S.say("Start from the position equation. Use the table: $y_i = d$, $y_f = 0$, $v_i = 0$, and $a = -g$:"), S.lines([YEQ.pos, "0 = \\tfrac{1}{2}(-g)t^2 + 0 + d"]),
            S.say("Solve for $t$. Move the $t^2$ term to the other side, multiply both sides by 2, divide by $g$, and take the square root:"), S.lines(["\\tfrac{1}{2}gt^2 = d", "t = \\sqrt{\\dfrac{2d}{g}}"])] },
        { unit: U.s, value: t, traps: tr, lines: [`t = \\sqrt{\\dfrac{2(${F(dd, 3)})}{9.8}}`, `t = ${q(t, U.s)}`] });
      else s.G("Reaction time", tg(num("Calculate your reaction time ($t$)", "t", U.s, t), tr, gd),
        [S.say("Start from the position equation. Use the table: $y_i = d$, $y_f = 0$, $v_i = 0$, and $a = -g$:"), S.lines([YEQ.pos, `0 = \\tfrac{1}{2}(-9.8)t^2 + 0 + ${F(dd, 3)}`]),
          S.say("Solve for $t$. Move the $t^2$ term to the other side, multiply both sides by 2, divide by 9.8, and take the square root:"), S.lines([`t = \\sqrt{\\dfrac{2(${F(dd, 3)})}{9.8}}`, `t = ${q(t, U.s)}`])]);
      return s.done();
    };
    return withLab(p, build, { kind: "ruler", demoBtn: "Drop the meter stick", trials: { one: true, rows: [{ label: "Distance it fell, <i>d</i> (m)", vals: [rnd(0.150, 0.220, 3)], dp: 3, max: 1, manual: true }] } });
  }

  function labQSpring(H) {
    const m = pick([0.100, 0.150, 0.200, 0.250]), k0 = rnd(12, 30, 1), L0 = rnd(0.120, 0.160, 3), L1 = +(L0 + m * G / k0).toFixed(3);
    const p = { title: "Calculate the spring constant", intro: `A $${F(m, 3)}\\text{ kg}$ mass ($m$) hangs at rest from a spring. You measure the spring's length without the mass and with it. The stretch ($x$) is the difference.` };
    const build = rows => {
      const a0 = rows[0][0], a1 = rows[1][0], x = a1 - a0, k = m * G / x, s = sheet().setup([
        ["Set up", fig(DG.fbd([[90, 60, sb("F", "s")], [270, 60, sb("F", "g")]], { note: "+ is up" }))],
        ["Split", S.noSplit],
        ["Net force equations", S.lines([`\\Sigma F_y &= F_s - F_g = 0 ${S.bal("hanging at rest")}`])],
        ["Plan", "The stretch $x$ is the length with the mass minus the length without it. Then $F_s = kx$ and $F_g = mg$, so the y equation gives $k$."],
      ]);
      s.plain("Stretch", tg(num("Calculate the stretch of the spring", "x", U.m, x, { abs: 0.0012, noPatterns: true }),
        [[a1, "That's the length with the mass. The stretch is how much longer it got: subtract the length without the mass."], [a0, "That's the length without the mass. Subtract it from the length with the mass."], [a1 + a0, "Subtract the two lengths; don't add them."]],
        ["Not quite. How much longer is the spring with the mass?", `Stretch = length with the mass − length without it: $${F(a1, 3)} - ${F(a0, 3)}$.`]),
      [S.say("The stretch is how much longer the spring got with the mass. Subtract the length without the mass from the length with the mass:"), S.lines([`x = ${F(a1, 3)} - ${F(a0, 3)}`, `x = ${q(x, U.m)}`])]);
      const tr = [[x / (m * G), "Upside down: $k = \\dfrac{mg}{x}$."], [m / x, "Use the weight, $mg$, not the mass."], [m * G / a1, "Use the stretch, not the spring's whole length."]];
      const gd = ["Not quite. The mass hangs at rest. Which two forces balance?", "At rest: $F_s = F_g$, so $kx = mg$. Solve for $k$."];
      if (H) s.H("Spring constant", { ask: "Derive an expression for the spring constant ($k$) in terms of $m$, $g$, and $x$, then solve", sym: "k", tex: "\\dfrac{mg}{x}", vars: [X.m, X.g, X.x], f: v => v.m * v.g / v.x, u: [1, 0, -2],
          traps: [[v => v.x / (v.m * v.g), "Upside down: solve $kx = mg$ for $k$."], [v => v.m / v.x, "Use the weight, $mg$, not the mass."]], guide: gd,
          steps: [S.say("Start from the y equation:"), S.lines(["F_s - F_g = 0"]),
            S.say("Substitute $F_s = kx$ and $F_g = mg$. Then solve for $k$:"), S.lines(["kx - mg = 0", "kx = mg", "k = \\dfrac{mg}{x}"])] },
        { unit: U.Nm, value: k, traps: tr, lines: [`k = \\dfrac{(${F(m, 3)})(9.8)}{${F(x, 3)}}`, `k = ${q(k, U.Nm)}`] });
      else s.G("Spring constant", tg(num("Calculate the spring constant ($k$)", "k", U.Nm, k), tr, gd),
        [S.say("Start from the y equation:"), S.lines(["F_s - F_g = 0"]),
          S.say("Substitute $F_s = kx$ and $F_g = mg$. Then solve for $k$:"), S.lines(["kx - mg = 0", "kx = mg", "k = \\dfrac{mg}{x}"]),
          S.say("Substitute $m$, $g$, and your stretch $x$:"), S.lines([`k = \\dfrac{(${F(m, 3)})(9.8)}{${F(x, 3)}}`, `k = ${q(k, U.Nm)}`])]);
      return s.done();
    };
    return withLab(p, build, { kind: "spring", m, L0, L1, demoBtn: "Release the mass",
      trials: { one: true, rows: [{ label: "Length without the mass (m)", vals: [L0], dp: 3, max: 1, btn: "Measure the spring" }, { label: "Length with the mass (m)", vals: [L1], dp: 3, max: 1, btn: "Hang the mass and measure" }] } });
  }

  // stations and types, in the real practical's order (Riley's whiteboard plan, 12-14). cls: which classes get it.
  const TYPES = [
    ["Projectile", [["Proj", labProj, "HG", "Predict Where the Marble Lands", "Time the marble across the table: its speed, its time in the air, where it lands, then verify it with carbon paper."]]],
    ["Ramp", [["RampF", labRampF, "HG", "Predict the Cart's Speed at the Bottom", "Measure the start line's height: the angle, the acceleration, the speed at the bottom, then verify it on the velocity graph."]]],
    ["Quick Measurements", [["QBuggy", labQBuggy, "HG", "Buggy Speed", "Time a buggy between two tape marks and calculate its speed."],
      ["QRuler", labQRuler, "HG", "Reaction Time (Ruler Drop)", "Catch a falling meter stick and calculate your reaction time."],
      ["QSpring", labQSpring, "HG", "Spring Constant", "Measure a spring with and without a mass and calculate its spring constant."]]],
  ];
  const reg = {}, groups = { honors: [], general: [] };
  TYPES.forEach(([theme, list, extra]) => {
    const keys = { honors: [], general: [] };
    list.forEach(([id, gen, cls, name, blurb]) => {
      const core = cls === "HG" && !extra;
      if (cls.includes("H")) { reg[`lab${id}H`] = { name: `${theme}: ${name}`, blurb, core, gen: () => gen(true) }; keys.honors.push(`lab${id}H`); }
      if (cls.includes("G")) { reg[`lab${id}G`] = { name: `${theme}: ${name}`, blurb, core, gen: () => gen(false) }; keys.general.push(`lab${id}G`); }
    });
    groups.honors.push([theme, keys.honors, !!extra]); groups.general.push([theme, keys.general, !!extra]);
  });
  Object.assign(window.PRACTICE, reg);
  window.LAB_PRACTICE = groups;   // #<cls>-midterm-lab lists these by station
})();
