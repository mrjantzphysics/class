// Unit 1 (1D motion) practice generators, used on the Midterm Review pages. Loaded after practice.js.
// Course notation: x_f = ½at² + v_i t + x_i,  v_f = at + v_i,  v_f² = v_i² + 2a(x_f − x_i).
// Variable tables list initial and final separately. Up is positive in free fall, a = −9.8 m/s².
(function () {
  const G = 9.8;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const lines = arr => `$$\\begin{aligned}${arr.join(" \\\\[2pt] ")}\\end{aligned}$$`;
  const D = window.DIAG, S = window.SOL;
  const DERIVE = "Derive an expression for each quantity first, then solve.";
  const EQS = `<b>Kinematic equations</b> (on your equation sheet): $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$, $\\;v_f = at + v_i$, $\\;v_f^2 = v_i^2 + 2a(x_f - x_i)$.`;
  const EQY = EQS.replace(/x_f/g, "y_f").replace(/x_i/g, "y_i");
  // variable table. rows: [symbol, value, kind] kind: "a" always true, "q" from the question, "g" goal
  const table = (title, rows) => `<table class="xy"><thead><tr><th colspan="2">${title}</th></tr></thead><tbody>${rows.map(([s, v, k]) =>
    `<tr><td class="sym">$${s}$</td><td class="val ${k || ""}">${v ? "$" + v + "$" : ""}</td></tr>`).join("")}</tbody></table>
    <div class="xy-key"><span class="k a"></span>always true <span class="k q"></span>from the question <span class="k g"></span>goal</div>`;

  // ---------- describing motion: distance vs displacement ----------
  const WALK = ["Mr. Peck jogs", "Phoebe runs", "Mrs. Gordon runs", "Ivy chases a ball"];
  function outBack() {
    // Riley 12-07 (variety): sometimes the trip ends behind the start (negative displacement)
    const back = Math.random() < 0.4, who = pick(WALK), d1 = rnd(40, 120), d2 = back ? d1 + rnd(10, 60) : rnd(10, d1 - 10), t1 = rnd(10, 40), t2 = rnd(8, 30), T = t1 + t2;
    return {
      title: "Distance and displacement",
      intro: `${who} ${d1} m east in ${t1} s, then turns around and goes ${d2} m west in ${t2} s. Call east positive.`,
      parts: [num("Total distance traveled", "d", U.m, d1 + d2, { traps: [[d1 - d2, "That's the displacement. Distance adds up every leg of the trip, with no signs."], [Math.abs(d1 - d2), "That's the size of the displacement. Distance adds up every leg of the trip."]] }),
        num("Displacement", "\\Delta x", U.m, d1 - d2, { traps: [[d1 + d2, "That's the distance. Displacement is where it ends minus where it started, so the west leg subtracts."]] }),
        num("Average speed", "\\text{avg speed}", U.ms, (d1 + d2) / T, { traps: [[(d1 + d2) / t1, "Use the total time for the whole trip."], [Math.abs(d1 - d2) / T, "Average speed uses the distance, not the displacement."]] }),
        num("Average velocity", "v_{\\text{avg}}", U.ms, (d1 - d2) / T, { traps: [[(d1 + d2) / T, "That's the average speed. Average velocity uses the displacement."]] })],
      diagram: D.walk({ d1, d2 }),
      steps: [
        S.part(0, "Total distance"),
        S.say("Distance counts every meter, no matter the direction."),
        S.eqs([`d = ${d1} + ${d2}`, `d = ${d1 + d2}\\text{ m}`]),
        S.part(1, "Displacement"),
        S.say("Displacement is where you end up compared with where you started, with a sign. East is +, west is −."),
        S.eqs([`\\Delta x = (+${d1}) + (-${d2}) = ${d1 - d2}\\text{ m}`]),
        S.part(2, "Average speed"),
        S.say(`Total time: $t = ${t1} + ${t2} = ${T}\\text{ s}$.`),
        S.eqs([`\\text{avg speed} = \\dfrac{d}{t} = \\dfrac{${d1 + d2}}{${T}} = ${q((d1 + d2) / T, U.ms)}`]),
        S.part(3, "Average velocity"),
        S.eqs([`v_{\\text{avg}} = \\dfrac{\\Delta x}{t} = \\dfrac{${d1 - d2}}{${T}} = ${q((d1 - d2) / T, U.ms)}`]),
        S.say(`Average velocity is smaller than average speed because the trip doubled back. ${back ? "Negative means it ended up west of where it started." : "Positive means the net trip was east."}`),
      ],
    };
  }

  // the deck's 4-step setup: 1. Set up  2. List the knowns  3. Plan  4. Equations
  const KEQ = { pos: "x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", vel: "v_f = at + v_i", v2: "v_f^2 = v_i^2 + 2a(x_f - x_i)" };
  const YEQ = { pos: "y_f = \\tfrac{1}{2}at^2 + v_i t + y_i", vel: "v_f = at + v_i", v2: "v_f^2 = v_i^2 + 2a(y_f - y_i)" };
  const setup1 = (set, knowns, plan, eqs) => S.setup([["Set up", set], ["List the knowns", knowns], ["Plan", plan], ["Equations", S.lines(eqs) + S.say("From your equation sheet.")]]);

  // ---------- kinematic equations: speeding up / braking ----------
  const CARS = ["Mr. Lehman's motorcycle", "Mrs. McCarthy's car", "Mr. Graham's golf cart", "Mr. Jantz's car"];
  // Riley 12-07 (variety): speeding up, braking, working back from a skid, or moving in the negative direction
  function speedUp() {
    const who = pick(CARS), mode = pick(["up", "brake", "skid", "west"]);
    const ROAD = "Origin where the motion starts, forward is +.";
    if (mode === "up") {
      const vi = rnd(2, 12), vf = vi + rnd(6, 20), t = rnd(3, 9), a = (vf - vi) / t, dx = 0.5 * a * t * t + vi * t;
      return {
        title: "Kinematic equations: speeding up",
        intro: `${who} speeds up from $v_i = ${vi}\\text{ m/s}$ to $v_f = ${vf}\\text{ m/s}$ in $t = ${t}\\text{ s}$ with constant acceleration. ${DERIVE}`,
        parts: [num("Acceleration", "a", U.ms2, a), num("Displacement during the speed-up", "x_f", U.m, dx)],
        diagram: D.road({ vi: `${vi} m/s`, vf: `${vf} m/s`, tm: `${t} s`, dx: "Δx = ?" }),
        steps: [
          setup1(ROAD,
            table("Variables", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", `${vf}\\text{ m/s}`, "q"], ["a", "?", "g"], ["t", `${t}\\text{ s}`, "q"]]),
            "Three knowns: $v_i$, $v_f$, $t$. The velocity equation has no $x$, so it gives $a$ first. Then the position equation gives $x_f$.",
            [KEQ.vel, KEQ.pos]),
          S.part(0, "Acceleration"),
          S.say("Start from the velocity equation and solve for $a$:"),
          S.eqs([`v_f = at + v_i`, `a = \\dfrac{v_f - v_i}{t} = \\dfrac{${vf} - ${vi}}{${t}} = ${q(a, U.ms2)}`]),
          S.part(1, "Displacement"),
          S.say("Now $a$ is known. Use the position equation:"),
          S.eqs([`x_f = \\tfrac{1}{2}at^2 + v_i t`, `x_f = \\tfrac{1}{2}(${sf(a)})(${t})^2 + (${vi})(${t}) = ${q(dx, U.m)}`]),
        ],
      };
    }
    if (mode === "skid") {
      const a = -rnd(4, 8, 1), d = rnd(15, 60), vi = Math.sqrt(-2 * a * d), t = vi / -a;
      return {
        title: "Kinematic equations: working back from a skid",
        intro: `${who} skids to a stop. The skid marks are $${d}\\text{ m}$ long, and the acceleration while skidding is $a = ${a}\\text{ m/s}^2$. ${DERIVE}`,
        parts: [num("Speed when the skid started", "v_i", U.ms, vi), num("Time to stop", "t", U.s, t)],
        diagram: D.road({ vi: "?", vf: 0, a: `${a} m/s²`, dx: `${d} m` }),
        steps: [
          setup1("Origin where the skid starts, forward is +.",
            table("Variables", [["x_i", "0", "a"], ["x_f", `${d}\\text{ m}`, "q"], ["v_i", "?", "g"], ["v_f", "0", "q"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", "?", "g"]]),
            "Three knowns: the skid length, $v_f = 0$ (it stops), $a$. No time, so the v² equation gives $v_i$. Then the velocity equation gives $t$.",
            [KEQ.v2, KEQ.vel]),
          S.part(0, "Speed when the skid started"),
          S.say("Start from the v² equation with $v_f = 0$ and solve for $v_i$:"),
          S.eqs([`v_f^2 = v_i^2 + 2ax_f`, `0 = v_i^2 + 2ax_f`, `v_i = \\sqrt{-2ax_f} = \\sqrt{-2(${a})(${d})} = ${q(vi, U.ms)}`]),
          S.say("The minus sign under the root cancels with the negative $a$, so $v_i$ comes out positive."),
          S.part(1, "Time to stop"),
          S.say("Now $v_i$ is known. Use the velocity equation:"),
          S.eqs([`v_f = at + v_i`, `t = \\dfrac{v_f - v_i}{a} = \\dfrac{0 - ${sf(vi)}}{${a}} = ${q(t, U.s)}`]),
        ],
      };
    }
    if (mode === "west") {
      const vi = -rnd(2, 10), a = -rnd(1, 4, 1), t = rnd(3, 8), vf = a * t + vi, dx = 0.5 * a * t * t + vi * t;
      return {
        title: "Kinematic equations: moving in the negative direction",
        intro: `${who} is moving west at $${-vi}\\text{ m/s}$ and speeds up with an acceleration of $${-a}\\text{ m/s}^2$ west for $${t}\\text{ s}$. Call east positive. ${DERIVE}`,
        parts: [num("Final velocity (east is +)", "v_f", U.ms, vf), num("Displacement (east is +)", "x_f", U.m, dx)],
        diagram: D.road({ left: true, vi: `${-vi} m/s`, vf: "?", a: `${-a} m/s² west`, tm: `${t} s`, dx: "Δx = ?" }),
        steps: [
          setup1(`Origin where the motion starts, east is +. West is negative, so $v_i = ${vi}\\text{ m/s}$ and $a = ${a}\\text{ m/s}^2$.`,
            table("Variables (east is +)", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", `${t}\\text{ s}`, "q"]]),
            "Three knowns: $v_i$, $a$, $t$. The velocity equation gives $v_f$ and the position equation gives $x_f$. Same signs for $v$ and $a$ means it is speeding up.",
            [KEQ.vel, KEQ.pos]),
          S.part(0, "Final velocity"),
          S.say("Start from the velocity equation. Keep the signs:"),
          S.eqs([`v_f = at + v_i`, `v_f = (${a})(${t}) + (${vi}) = ${q(vf, U.ms)}`]),
          S.part(1, "Displacement"),
          S.say("Use the position equation:"),
          S.eqs([`x_f = \\tfrac{1}{2}at^2 + v_i t`, `x_f = \\tfrac{1}{2}(${a})(${t})^2 + (${vi})(${t}) = ${q(dx, U.m)}`]),
          S.say(`Both answers are negative: it ends up moving west, ${sf(-dx)} m west of where it started.`),
        ],
      };
    }
    const vi = rnd(12, 30), a = -rnd(3, 8, 1), d = vi * vi / (2 * -a), t = vi / -a;
    return {
      title: "Kinematic equations: braking to a stop",
      intro: `${who} is moving at $v_i = ${vi}\\text{ m/s}$ when the driver brakes. It slows with a constant acceleration of $a = ${a}\\text{ m/s}^2$ until it stops. ${DERIVE}`,
      parts: [num("Stopping distance", "x_f", U.m, d), num("Time to stop", "t", U.s, t)],
      diagram: D.road({ vi: `${vi} m/s`, vf: 0, a: `${a} m/s²`, dx: "Δx = ?" }),
      steps: [
        setup1("Origin where the braking starts, forward is +. The acceleration is negative because it points opposite the motion.",
          table("Variables", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "0", "q"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", "?", "g"]]),
          "Three knowns: $v_i$, $v_f = 0$ (it stops), $a$. No time given, so the v² equation gives the distance. Then the velocity equation gives $t$.",
          [KEQ.v2, KEQ.vel]),
        S.part(0, "Stopping distance"),
        S.say("Start from the v² equation with $v_f = 0$:"),
        S.eqs([`v_f^2 = v_i^2 + 2ax_f`, `0 = v_i^2 + 2ax_f`, `x_f = \\dfrac{-v_i^2}{2a} = \\dfrac{-(${vi})^2}{2(${a})} = ${q(d, U.m)}`]),
        S.part(1, "Time to stop"),
        S.say("Use the velocity equation:"),
        S.eqs([`v_f = at + v_i`, `t = \\dfrac{v_f - v_i}{a} = \\dfrac{0 - ${vi}}{${a}} = ${q(t, U.s)}`]),
      ],
    };
  }

  // graph routine (Riley 12-08): 1. Check the axis  2. Read, slope, or area?  3. Calculate
  const graph1 = (axis, how) => S.setup([["Check the axis", axis], ["Read, slope, or area?", how]]);

  // ---------- motion graphs: v-t graph ----------
  function vtGraph() {
    const r = Math.random();
    if (r < 0.35) return vtReverse();
    if (r < 0.65) return vtStartMoving();
    const t1 = rnd(2, 5), t2 = t1 + rnd(2, 5), t3 = t2 + rnd(2, 4), v = rnd(4, 16);
    const a1 = v / t1, a3 = -v / (t3 - t2), dx = 0.5 * t1 * v + (t2 - t1) * v + 0.5 * (t3 - t2) * v;
    return {
      title: "Motion graphs: velocity vs. time",
      intro: `Mrs. Codding's dog runs along a straight path. The graph shows its velocity. Use the graph.`,
      parts: [num(`Acceleration from 0 to ${t1} s`, "a", U.ms2, a1), num(`Acceleration from ${t2} to ${t3} s`, "a", U.ms2, a3), num(`Displacement from 0 to ${t3} s`, "\\Delta x", U.m, dx)],
      diagram: D.vt({ pts: [[0, 0], [t1, v], [t2, v], [t3, 0]] }),
      steps: [
        graph1("Velocity vs. time.", "Acceleration = slope. Displacement = area under the graph."),
        S.part(0, `Acceleration from 0 to ${t1} s`),
        S.eqs([`a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{${v} - 0}{${t1} - 0} = ${q(a1, U.ms2)}`]),
        S.part(1, `Acceleration from ${t2} to ${t3} s`),
        S.eqs([`a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{0 - ${v}}{${t3} - ${t2}} = ${q(a3, U.ms2)}`]),
        S.say("The graph slopes down, so the acceleration is negative while the dog is still moving forward."),
        S.part(2, "Displacement"),
        S.say("Split the area into a triangle, a rectangle and a triangle:"),
        S.eqs([`\\Delta x = \\tfrac{1}{2}(${t1})(${v}) + (${t2 - t1})(${v}) + \\tfrac{1}{2}(${t3 - t2})(${v})`, `\\Delta x = ${sf(0.5 * t1 * v)} + ${sf((t2 - t1) * v)} + ${sf(0.5 * (t3 - t2) * v)}`, `\\Delta x = ${q(dx, U.m)}`]),
      ],
    };
  }
  // Riley 12-07 (variety): the graph crosses the time axis, so the object turns around
  function vtReverse() {
    let v, w, t1, t2, tc;
    do { v = rnd(4, 12); w = rnd(2, 8); t1 = rnd(2, 5); t2 = t1 + rnd(3, 8); tc = t1 + (t2 - t1) * v / (v + w); } while (Math.abs(tc - Math.round(tc)) > 0.001);
    const a2 = -(v + w) / (t2 - t1), fwd = v * t1 + 0.5 * v * (tc - t1), backd = 0.5 * w * (t2 - tc);
    return {
      title: "Motion graphs: turning around",
      intro: `A cart rolls along a track. The graph shows its velocity (forward is +). Use the graph.`,
      parts: [num(`Acceleration from ${t1} to ${t2} s`, "a", U.ms2, a2), num("Time when the cart turns around", "t", U.s, tc),
        num(`Displacement from 0 to ${t2} s`, "\\Delta x", U.m, fwd - backd), num(`Distance traveled from 0 to ${t2} s`, "d", U.m, fwd + backd)],
      diagram: D.vt({ pts: [[0, v], [t1, v], [tc, 0], [t2, -w]] }),
      steps: [
        graph1("Velocity vs. time, forward is +.", "Acceleration = slope. Turning around = read where $v = 0$. Displacement = area (above the axis +, below −)."),
        S.part(0, "Acceleration"),
        S.eqs([`a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{${-w} - ${v}}{${t2} - ${t1}} = ${q(a2, U.ms2)}`]),
        S.part(1, "Turning around"),
        S.say(`It turns around where $v = 0$, where the graph crosses the time axis: $t = ${sf(tc)}\\text{ s}$.`),
        S.part(2, "Displacement"),
        S.say("Area above the axis is forward (+), area below is backward (−):"),
        S.eqs([`\\text{above} = (${t1})(${v}) + \\tfrac{1}{2}(${sf(tc - t1)})(${v}) = ${sf(fwd)}\\text{ m}`, `\\text{below} = \\tfrac{1}{2}(${sf(t2 - tc)})(${w}) = ${sf(backd)}\\text{ m}`,
          `\\Delta x = ${sf(fwd)} - ${sf(backd)} = ${q(fwd - backd, U.m)}`]),
        S.part(3, "Distance"),
        S.say("Distance adds every meter, so add both areas:"),
        S.eqs([`d = ${sf(fwd)} + ${sf(backd)} = ${q(fwd + backd, U.m)}`]),
      ],
    };
  }

  // ---------- free fall: dropped ----------
  const DROP = ["Mrs. Kraus drops a ball from a balcony", "Mr. Madigan drops a baseball from the top of the bleachers", "Mrs. McCarthy drops a model bridge piece from a window", "Mr. Lehman drops a pumpkin from a lift"];
  const GSET = "Origin on the ground, up is +. Free fall, so $a = -9.8\\text{ m/s}^2$.";
  function dropped() {
    if (Math.random() < 0.5) return thrownDown();
    const s = pick(DROP), h = rnd(5, 45), t = Math.sqrt(2 * h / G), vf = -G * t;
    return {
      title: "Free fall: dropped from rest",
      intro: `${s}, $h = ${h}\\text{ m}$ above the ground. Ignore air resistance. ${DERIVE}`,
      parts: [num("Time to reach the ground", "t", U.s, t), num("Velocity just before it hits (up is +)", "v_f", U.ms, vf)],
      stepwise: (() => {
        const V = { h: { n: "h", tex: "h", u: [0, 1, 0], al: ["y_i", "yi"], lo: 2, hi: 40 }, g: { n: "g", tex: "g", u: [0, 1, -2], lo: 9.8, hi: 9.8 }, t: { n: "t", tex: "t", u: [0, 0, 1], lo: 0.5, hi: 4 } };
        const ex = (ask, sym, tex, vars, f, u, hint) => ({ type: "expr", ask, sym, tex, vars, f, u, hint });
        return [
          { ...choice("You know $y_i$, $y_f$, $v_i$ and $a$. Which equation gives the time?", ["$y_f = \\tfrac{1}{2}at^2 + v_i t + y_i$", "$v_f = at + v_i$", "$v_f^2 = v_i^2 + 2a(y_f - y_i)$"], 0), math: true, step: "Plan",
            why: ["It has $t$, and every other quantity in it is known.", "That one needs $v_f$, which you don't know yet.", "That one has no $t$ in it."] },
          { ...ex("Derive an expression for the time to reach the ground in terms of $h$ and $g$", "t", "\\sqrt{\\dfrac{2h}{g}}", [V.h, V.g], x => Math.sqrt(2 * x.h / x.g), [0, 0, 1], "Not quite. Start from $0 = \\tfrac{1}{2}(-g)t^2 + h$ and solve for $t$."), step: "Time to reach the ground" },
          num("Solve for the time", "t", U.s, t),
          { ...ex("Derive an expression for the velocity just before it hits in terms of $g$ and $t$ (up is +)", "v_f", "-gt", [V.g, V.t], x => -x.g * x.t, [0, 1, -1], "Not quite. Use $v_f = at + v_i$ with $a = -g$ and $v_i = 0$."), step: "Velocity just before it hits" },
          num("Solve for the velocity (up is +)", "v_f", U.ms, vf),
        ];
      })(),
      diagram: D.vertical({ h }),
      steps: [
        setup1(GSET,
          table("Variables (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", "0", "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
          "Three knowns: $y_i = h$, $y_f = 0$, $v_i = 0$ (dropped). The position equation gives $t$. Then the velocity equation gives $v_f$.",
          [YEQ.pos, YEQ.vel]),
        S.part(0, "Time to reach the ground"),
        S.say("Start from the position equation with $v_i = 0$ and $y_f = 0$:"),
        S.eqs([`y_f = \\tfrac{1}{2}at^2 + v_i t + y_i`, `0 = \\tfrac{1}{2}(-g)t^2 + h`, `t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(${h})}{9.8}} = ${q(t, U.s)}`]),
        S.part(1, "Velocity just before it hits"),
        S.say("Now $t$ is known. Use the velocity equation:"),
        S.eqs([`v_f = at + v_i`, `v_f = -gt = -(9.8)(${sf(t)}) = ${q(vf, U.ms)}`]),
        S.say("$v_f$ is negative because the object is moving down."),
      ],
    };
  }

  // Riley 12-07 (variety): thrown straight down instead of dropped
  const DOWN = ["Mrs. Kraus throws a ball straight down from a balcony", "Mr. Madigan throws a baseball straight down from the bleachers", "Mr. Lehman throws a water balloon straight down from a lift"];
  function thrownDown() {
    const s = pick(DOWN), h = rnd(5, 40), v0 = rnd(2, 12), vf = -Math.sqrt(v0 * v0 + 2 * G * h), t = (vf + v0) / -G;
    return {
      title: "Free fall: thrown straight down",
      intro: `${s} at $${v0}\\text{ m/s}$, from $h = ${h}\\text{ m}$ above the ground. Ignore air resistance. ${DERIVE}`,
      parts: [num("Velocity just before it hits (up is +)", "v_f", U.ms, vf), num("Time to reach the ground", "t", U.s, t)],
      diagram: D.vertical({ h, down: true, v: v0 }),
      steps: [
        setup1(GSET + " Thrown down, so $v_i$ is negative.",
          table("Variables (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", `-${v0}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
          "Three knowns: $y_i$, $y_f$, $v_i$. The v² equation gives $v_f$ without $t$, which avoids a quadratic. Then the velocity equation gives $t$.",
          [YEQ.v2, YEQ.vel]),
        S.part(0, "Velocity just before it hits"),
        S.say("Start from the v² equation. Take the negative root because it is moving down:"),
        S.eqs([`v_f^2 = v_i^2 + 2a(y_f - y_i)`, `v_f^2 = v_i^2 + 2(-g)(0 - h) = v_i^2 + 2gh`, `v_f = -\\sqrt{v_i^2 + 2gh} = -\\sqrt{(${v0})^2 + 2(9.8)(${h})} = ${q(vf, U.ms)}`]),
        S.part(1, "Time to reach the ground"),
        S.say("Now $v_f$ is known. Use the velocity equation:"),
        S.eqs([`v_f = at + v_i`, `t = \\dfrac{v_f - v_i}{a} = \\dfrac{${sf(vf)} - (-${v0})}{-9.8} = ${q(t, U.s)}`]),
        S.say("It lands sooner than a dropped object would."),
      ],
    };
  }

  // ---------- free fall: thrown straight up ----------
  const TOSS = ["Mr. Vincenzo tosses a basketball", "Mrs. Luksic throws a softball", "Mr. Graham throws a football", "Margot tosses a beanbag"];
  function tossUp() {
    if (Math.random() < 0.5) return tossCliff();
    const s = pick(TOSS), vi = rnd(6, 25), tTop = vi / G, hMax = vi * vi / (2 * G);
    return {
      title: "Free fall: thrown straight up",
      intro: `${s} straight up at $v_i = ${vi}\\text{ m/s}$. Ignore air resistance and measure from the release point. ${DERIVE}`,
      parts: [num("Time to reach the top", "t", U.s, tTop, { traps: [[2 * tTop, "That's the whole trip up and back down. At the top, $v_{fy} = 0$."]] }),
        num("Maximum height above the release point", "y_{max}", U.m, hMax, { traps: [[vi * tTop, "It slows down on the way up, so it doesn't go $v_i t$. At the top $v_{fy} = 0$, so use $v_{fy}^2 = v_{iy}^2 + 2a_y y_{max}$."]] }),
        num("Total time until it comes back to the release point", "t", U.s, 2 * tTop, { traps: [[tTop, "That's only the trip up. Coming back down takes the same time again."]] })],
      diagram: D.vertical({ up: true, v: vi }),
      steps: [
        setup1("Origin at the release point, up is +. Use the trip up: at the top the ball stops for an instant, so $v_f = 0$.",
          table("Variables, release to top (up is +)", [["y_i", "0", "a"], ["y_f", "y_{max}", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "0", "a"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
          "Three knowns for the trip up: $v_i$, $v_f = 0$, $a$. The velocity equation gives the time to the top and the v² equation gives the height. Symmetry gives the total time.",
          [YEQ.vel, YEQ.v2]),
        S.part(0, "Time to the top"),
        S.say("Start from the velocity equation with $v_f = 0$:"),
        S.eqs([`v_f = at + v_i`, `0 = -gt + v_i`, `t = \\dfrac{v_i}{g} = \\dfrac{${vi}}{9.8} = ${q(tTop, U.s)}`]),
        S.part(1, "Maximum height"),
        S.say("Use the v² equation with $v_f = 0$, so the time isn't needed:"),
        S.eqs([`v_f^2 = v_i^2 + 2a(y_f - y_i)`, `0 = v_i^2 - 2g\\,y_{max}`, `y_{max} = \\dfrac{v_i^2}{2g} = \\dfrac{(${vi})^2}{2(9.8)} = ${q(hMax, U.m)}`]),
        S.part(2, "Total time"),
        S.say("The way down takes as long as the way up:"),
        S.eqs([`t = 2t_{\\text{top}} = 2(${sf(tTop)}) = ${q(2 * tTop, U.s)}`]),
      ],
    };
  }

  // Riley 12-07 (variety): thrown up from the edge of a cliff, lands on the ground below
  const CLIFF = ["Mr. Lehman throws a rock straight up from the edge of a cliff", "Mrs. Luksic throws a softball straight up from the top of a parking garage", "Mr. Vincenzo tosses a ball straight up from a stadium's top row"];
  function tossCliff() {
    const s = pick(CLIFF), h = rnd(10, 40), vi = rnd(5, 18), top = h + vi * vi / (2 * G), vf = -Math.sqrt(vi * vi + 2 * G * h), t = (vf - vi) / -G;
    return {
      title: "Free fall: thrown up, lands below",
      intro: `${s} at $v_i = ${vi}\\text{ m/s}$. It is released $h = ${h}\\text{ m}$ above the ground and misses the edge on the way down. Ignore air resistance. ${DERIVE}`,
      parts: [num("Maximum height above the ground", "y_{max}", U.m, top), num("Velocity just before it hits the ground (up is +)", "v_f", U.ms, vf), num("Total time in the air", "t", U.s, t)],
      diagram: D.vertical({ h, up: true, v: vi }),
      steps: [
        setup1(GSET + " The whole trip, up and down, is one free-fall motion.",
          table("Variables, release to ground (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
          "For the top, $v_f = 0$, so the v² equation gives $y_{max}$. For the landing, three knowns ($y_i$, $y_f$, $v_i$): the v² equation gives $v_f$, then the velocity equation gives $t$ without a quadratic.",
          [YEQ.v2, YEQ.vel]),
        S.part(0, "Maximum height"),
        S.say("Release point to the top. At the top $v_f = 0$:"),
        S.eqs([`v_f^2 = v_i^2 + 2a(y_f - y_i)`, `0 = v_i^2 + 2(-g)(y_{max} - h)`, `y_{max} = h + \\dfrac{v_i^2}{2g} = ${h} + \\dfrac{(${vi})^2}{2(9.8)} = ${q(top, U.m)}`]),
        S.part(1, "Velocity just before it hits"),
        S.say("Release point to the ground. Take the negative root because it is moving down at the end:"),
        S.eqs([`v_f^2 = v_i^2 + 2a(y_f - y_i) = v_i^2 + 2gh`, `v_f = -\\sqrt{(${vi})^2 + 2(9.8)(${h})} = ${q(vf, U.ms)}`]),
        S.part(2, "Total time"),
        S.say("Now $v_f$ is known. Use the velocity equation:"),
        S.eqs([`v_f = at + v_i`, `t = \\dfrac{v_f - v_i}{a} = \\dfrac{${sf(vf)} - ${vi}}{-9.8} = ${q(t, U.s)}`]),
        S.say(`The time is longer than the trip up and back to the release point, $\\dfrac{2v_i}{g} = ${q(2 * vi / G, U.s)}$.`),
      ],
    };
  }


  // Riley 12-08 (more motion graph variety): already moving at t = 0, speeds up, then cruises
  function vtStartMoving() {
    const v0 = rnd(2, 8), v1 = v0 + rnd(3, 12), t1 = rnd(2, 6), t2 = t1 + rnd(2, 6);
    const a = (v1 - v0) / t1, A1 = 0.5 * (v0 + v1) * t1, A2 = v1 * (t2 - t1), dx = A1 + A2;
    return {
      title: "Motion graphs: already moving",
      intro: `Mr. Lehman's motorcycle is already moving when the timer starts. The graph shows its velocity. Use the graph.`,
      parts: [num(`Acceleration from 0 to ${t1} s`, "a", U.ms2, a), num(`Displacement from 0 to ${t1} s`, "\\Delta x", U.m, A1),
        num(`Displacement from 0 to ${t2} s`, "\\Delta x", U.m, dx), num(`Average velocity from 0 to ${t2} s`, "v_{avg}", U.ms, dx / t2)],
      diagram: D.vt({ pts: [[0, v0], [t1, v1], [t2, v1]] }),
      steps: [
        graph1("Velocity vs. time. The graph does not start at zero: it was already moving at $t = 0$.", "Acceleration = slope. Displacement = area under the graph."),
        S.part(0, "Acceleration"),
        S.eqs([`a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{${v1} - ${v0}}{${t1} - 0} = ${q(a, U.ms2)}`]),
        S.part(1, `Displacement from 0 to ${t1} s`),
        S.say("The shape is a trapezoid: a rectangle under a triangle."),
        S.eqs([`\\Delta x = (${t1})(${v0}) + \\tfrac{1}{2}(${t1})(${v1 - v0}) = ${q(A1, U.m)}`]),
        S.part(2, `Displacement from 0 to ${t2} s`),
        S.say(`Add the rectangle from ${t1} to ${t2} s:`),
        S.eqs([`\\Delta x = ${sf(A1)} + (${t2 - t1})(${v1}) = ${q(dx, U.m)}`]),
        S.part(3, "Average velocity"),
        S.say("Total displacement over total time:"),
        S.eqs([`v_{avg} = \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{${sf(dx)}}{${t2}} = ${q(dx / t2, U.ms)}`]),
      ],
    };
  }

  // ---------- motion graphs: position vs. time ----------
  const XT = ["Ivy walks along the hallway", "Mr. Peck's runner warms up along a straight track", "A robot built by Mrs. McCarthy's class drives along a straight line", "Phoebe paces along the fence"];
  function xtGraph() {
    let ts, xs, vs;
    do {
      ts = [0]; for (let k = 0; k < 3; k++) ts.push(ts[k] + rnd(2, 6));
      xs = [rnd(0, 6) * 2];
      for (let k = 0; k < 3; k++) xs.push(Math.max(0, xs[k] + pick([0, 1, 1, -1]) * rnd(2, 10) * 2));
      vs = [0, 1, 2].map(k => (xs[k + 1] - xs[k]) / (ts[k + 1] - ts[k]));
    } while (!vs.some(v => v < 0) || !vs.some(v => v > 0) || Math.max(...xs) < 8);
    const pts = ts.map((tt, k) => [tt, xs[k]]), T = ts[3], dx = xs[3] - xs[0], dist = [0, 1, 2].reduce((a, k) => a + Math.abs(xs[k + 1] - xs[k]), 0);
    const seg = k => `${ts[k]} to ${ts[k + 1]} s`;
    return {
      title: "Motion graphs: position vs. time",
      intro: `${pick(XT)}. The graph shows its position (forward is +). Use the graph.`,
      parts: [num(`Velocity from ${seg(0)}`, "v", U.ms, vs[0], { abs: 0.01 }), num(`Velocity from ${seg(1)}`, "v", U.ms, vs[1], { abs: 0.01 }), num(`Velocity from ${seg(2)}`, "v", U.ms, vs[2], { abs: 0.01 }),
        num(`Displacement from 0 to ${T} s`, "\\Delta x", U.m, dx, { abs: 0.01 }), num(`Distance traveled from 0 to ${T} s`, "d", U.m, dist), num(`Average velocity from 0 to ${T} s`, "v_{avg}", U.ms, dx / T, { abs: 0.01 })],
      diagram: D.vt({ pts, ylab: "x (m)" }),
      steps: [
        graph1("Position vs. time. The height is where it is, not how fast it goes.", "Velocity = slope (flat means at rest, downhill means moving backward). Displacement = read the start and end."),
        ...[0, 1, 2].flatMap(k => [S.part(k, `Velocity from ${seg(k)}`), S.eqs([`v = \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{${xs[k + 1]} - ${xs[k]}}{${ts[k + 1]} - ${ts[k]}} = ${q(vs[k], U.ms)}`])]),
        S.part(3, "Displacement"),
        S.say("Displacement only needs the start and end:"),
        S.eqs([`\\Delta x = x_f - x_i = ${xs[3]} - ${xs[0]} = ${q(dx, U.m)}`]),
        S.part(4, "Distance"),
        S.say("Distance adds the size of every piece, forward or back:"),
        S.eqs([`d = ${[0, 1, 2].map(k => Math.abs(xs[k + 1] - xs[k])).join(" + ")} = ${q(dist, U.m)}`]),
        S.part(5, "Average velocity"),
        S.eqs([`v_{avg} = \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{${dx}}{${T}} = ${q(dx / T, U.ms)}`]),
      ],
    };
  }

  // ---------- motion model shared by the graph types (Riley 12-08: curved x-t graphs, combined graph practice) ----------
  // pieces of constant acceleration; v at the boundaries are even whole numbers and pieces last 2 or 4 s,
  // so every x at a boundary is a whole number and every a is a multiple of 0.5.
  const MOTION = ["At rest", "Constant velocity, forward", "Constant velocity, backward", "Speeding up", "Slowing down"];
  const ptype = (v0, v1) => v0 === v1 ? (v0 === 0 ? 0 : v0 > 0 ? 1 : 2) : Math.abs(v1) > Math.abs(v0) ? 3 : 4;
  function motion(n = 3, needCurve = true) {
    const VS = [-4, -2, 0, 2, 4, 6];
    for (;;) {
      const dts = Array.from({ length: n }, () => pick([2, 2, 4])), vs = [pick(VS)];
      for (let k = 0; k < n; k++) vs.push(pick(VS.filter(v => v * vs[k] >= 0)));
      const types = dts.map((_, k) => ptype(vs[k], vs[k + 1]));
      if (types.some((ty, k) => k && ty === types[k - 1])) continue;
      if (needCurve && !types.some(ty => ty >= 3)) continue;
      if (!types.some(ty => ty < 3)) continue;
      if (Math.max(...vs.map(Math.abs)) === 0) continue;
      const ts = [0]; dts.forEach((d, k) => ts.push(ts[k] + d));
      if (ts[n] > 12) continue;
      const as = dts.map((d, k) => (vs[k + 1] - vs[k]) / d);
      const rel = [0]; dts.forEach((d, k) => rel.push(rel[k] + (vs[k] + vs[k + 1]) / 2 * d));
      const x0 = Math.max(0, -Math.min(...rel)) + pick([0, 2, 4]);
      const xs = rel.map(r => r + x0);
      const xAt = tt => { let k = 0; while (k < n - 1 && tt > ts[k + 1]) k++; const d = Math.min(Math.max(tt - ts[k], 0), dts[k]); return xs[k] + vs[k] * d + 0.5 * as[k] * d * d; };
      const T = ts[n], xpts = []; for (let i = 0; i <= T * 10; i++) xpts.push([i / 10, xAt(i / 10)]);
      const vpts = ts.map((tt, k) => [tt, vs[k]]);
      const apts = []; dts.forEach((d, k) => { apts.push([ts[k], as[k]], [ts[k + 1], as[k]]); });
      return { n, dts, ts, vs, as, xs, types, T, xAt, xpts, vpts, apts, lo: Math.min(...xs, ...xpts.map(p => p[1])), hi: Math.max(...xs, ...xpts.map(p => p[1])) };
    }
  }
  const uniq = a => [...new Set(a)].sort((p, q) => p - q);

  // ---------- motion graphs: describe each piece (concept) ----------
  function readGraph() {
    const xt = Math.random() < 0.5;
    let pts, ans, m;
    if (xt) {
      m = motion(3, Math.random() < 0.8);
      ans = m.types; pts = m.xpts;
    } else {
      do {
        const ts = [0]; for (let k = 0; k < 3; k++) ts.push(ts[k] + rnd(2, 5));
        const vs = [pick([0, 4, 8, -4])];
        for (let k = 0; k < 3; k++) { const v = vs[k], opts = v > 0 ? [v, v + 4, Math.max(0, v - 4), 0] : v < 0 ? [v, v - 4, 0] : [0, 4, 8, -4]; vs.push(pick(opts)); }
        ans = [0, 1, 2].map(k => ptype(vs[k], vs[k + 1]));
        pts = ts.map((tt, k) => [tt, vs[k]]);
      } while (new Set(ans).size < 3 || ans[0] === ans[1] || ans[1] === ans[2]);
    }
    const why = xt
      ? ["flat: the position is not changing", "straight line going up: steady forward velocity", "straight line going down: steady backward velocity", "curved and getting steeper: the speed is growing", "curved and getting flatter: the speed is shrinking"]
      : ["on the time axis: $v = 0$", "flat above the axis: same positive velocity", "flat below the axis: same negative velocity", "moving away from the time axis: the speed is growing", "moving toward the time axis: the speed is shrinking"];
    const diagram = xt ? D.mg({ pts, ylab: "x (m)", ticks: m.ts }) : D.vt({ pts, ylab: "v (m/s)", seg: true });
    const lbl = xt ? diagram.replace("</g></svg>", m.ts.slice(1).map((tt, k) => { const tm = (m.ts[k] + tt) / 2, X = 45 + tm / m.T * 210; return `<text x="${X}" y="${185 - 8}" text-anchor="middle" font-size="13" fill="#a23b16">${"ABC"[k]}</text>`; }).join("") + "</g></svg>") : diagram;
    return {
      title: `Reading a ${xt ? "position" : "velocity"}-time graph`,
      intro: `The graph shows the ${xt ? "position" : "velocity"} of a cart on a straight track (forward is +). Describe the motion during each lettered piece.`,
      parts: ans.map((a, k) => ({ ...choice(`Piece ${"ABC"[k]}`, MOTION, a), why: MOTION.map((o, j) => j === a ? `Piece ${"ABC"[k]} is ${why[a]}.` : `"${o}" would be ${why[j]}. Piece ${"ABC"[k]} is ${why[a]}.`) })),
      diagram: lbl,
      steps: [
        xt ? `<b>On an x-t graph, the slope is the velocity.</b> Up is forward, down is backward, flat is at rest. A straight piece means constant velocity. A curve means the velocity is changing: getting steeper is speeding up, getting flatter is slowing down.`
          : `<b>On a v-t graph, read the height first.</b> Above the axis is moving forward, below is backward, on the axis is at rest. Then the slope: away from the axis is speeding up, toward the axis is slowing down.`,
        "<ul>" + ans.map((a, k) => `<li><b>Piece ${"ABC"[k]}:</b> ${MOTION[a].toLowerCase()} (${why[a]}).</li>`).join("") + "</ul>",
      ],
    };
  }

  // ---------- combined: match the x-t, v-t and a-t graphs ----------
  const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const flipT = (pts, T) => pts.map(([tt, v]) => [T - tt, v]).reverse();
  const neg = pts => pts.map(([tt, v]) => [tt, -v]);
  const rescale = (pts, lo, hi) => { const a = Math.min(...pts.map(p => p[1])), b = Math.max(...pts.map(p => p[1])); return pts.map(([tt, v]) => [tt, b === a ? lo : lo + (v - a) / (b - a) * (hi - lo)]); };
  function graphChoice(correct, wrongs, ylab, ticks) {
    const draw = p => D.mg({ pts: p, ylab, ticks, small: true });
    const opts = [draw(correct)];
    for (const w of wrongs) { const g = draw(w); if (!opts.includes(g) && opts.length < 4) opts.push(g); }
    for (let shift = 2; opts.length < 4; shift += 2) { const g = draw(correct.map(([a, b]) => [a, b + shift])); if (!opts.includes(g)) opts.push(g); }
    const order = shuffle([0, 1, 2, 3]);
    return { options: order.map(i => opts[i]), answer: order.indexOf(0) };
  }
  const MATCHWHO = ["A cart on a straight track", "Phoebe on a long, straight leash run", "Mr. Peck's runner on a straight track", "A robot built by Mrs. McCarthy's class"];
  function pieceTable(m) {
    const xs = ["flat", "straight, going up", "straight, going down", "curving, getting steeper", "curving, getting flatter"];
    const vt = ty => ty === 0 ? "on the axis" : ty < 3 ? "flat" : "sloped away from the axis";
    return `<table class="seq"><tr><th>Piece</th><th>Motion</th><th>x-t</th><th>v-t</th><th>a-t</th></tr>${m.types.map((ty, k) =>
      `<tr><td>${"ABC"[k]} (${m.ts[k]}–${m.ts[k + 1]} s)</td><td>${MOTION[ty]}${ty >= 3 ? (m.vs[k] + m.vs[k + 1] > 0 ? ", forward" : ", backward") : ""}</td><td>${xs[ty]}</td><td>${ty >= 3 ? (Math.abs(m.vs[k + 1]) > Math.abs(m.vs[k]) ? "sloped away from the axis" : "sloped toward the axis") : vt(ty)}</td><td>${m.as[k] === 0 ? "zero" : m.as[k] > 0 ? "above the axis" : "below the axis"}</td></tr>`).join("")}</table>`;
  }
  function matchGraphs() {
    const m = motion(3, true), given = pick(["x", "v"]), T = m.T, ticks = m.ts;
    const vChoice = graphChoice(m.vpts, [neg(m.vpts), rescale(m.xpts, Math.min(...m.vs), Math.max(...m.vs)), flipT(m.vpts, T)], "v (m/s)", ticks);
    const aChoice = graphChoice(m.apts, [neg(m.apts), rescale(m.vpts, -2, 2), flipT(m.apts, T)], "a (m/s²)", ticks);
    const xChoice = graphChoice(m.xpts, [rescale(neg(m.xpts), m.lo, m.hi), rescale(m.vpts, m.lo, m.hi), flipT(m.xpts, T)], "x (m)", ticks);
    const parts = given === "x"
      ? [{ ...choice("Matching velocity-time graph", [], 0), ...vChoice, graphs: true }, { ...choice("Matching acceleration-time graph", [], 0), ...aChoice, graphs: true }]
      : [{ ...choice("Matching position-time graph", [], 0), ...xChoice, graphs: true }, { ...choice("Matching acceleration-time graph", [], 0), ...aChoice, graphs: true }];
    return {
      title: "Matching motion graphs",
      intro: `${pick(MATCHWHO)} moves along a straight line (forward is +). The graph shows its ${given === "x" ? "position" : "velocity"}. Pick the graphs that show the same motion.`,
      parts,
      diagram: given === "x" ? D.mg({ pts: m.xpts, ylab: "x (m)", ticks }) : D.mg({ pts: m.vpts, ylab: "v (m/s)", ticks, yt: uniq(m.vs) }),
      steps: [
        `<b>Go piece by piece.</b> Slope of x-t = velocity. Slope of v-t = acceleration.`,
        pieceTable(m),
        fig3(m),
        `<b>Watch for.</b> A v-t graph is not a picture of the path, and it is not the x-t graph copied. Read each graph's slope to build the next one.`,
      ],
    };
  }
  const fig3 = m => `<div class="sfig">${[[m.xpts, "x (m)", []], [m.vpts, "v (m/s)", uniq(m.vs)], [m.apts, "a (m/s²)", uniq(m.as)]].map(([p, yl, yt]) => `<figure>${D.mg({ pts: p, ylab: yl, ticks: m.ts, yt, small: true })}</figure>`).join("")}</div>`;

  // ---------- combined: watch the motion, then draw the v-t and a-t predictions ----------
  function predictGraphs() {
    // Riley 12-08: shape only, no numbers on the graphs or in the check.
    const m = motion(3, true);
    return {
      title: "Predict the motion graphs",
      intro: `Press <b>Play</b> to watch the cart (a dot is left every half second). The graph shows its position (forward is +). Sketch the shape of the velocity-time and acceleration-time graphs: drag each point up or down, then press Check.`,
      anim: { T: m.T, xAt: m.xAt, lo: Math.min(0, Math.floor(m.lo / 2) * 2), hi: Math.ceil(m.hi / 2) * 2 + 2, noScale: true },
      parts: [
        { type: "sketch", kind: "v", shape: true, ask: "Velocity-time graph", times: m.ts, ans: m.vs, yr: [-6, 6], step: 1, ylab: "v" },
        { type: "sketch", kind: "a", shape: true, ask: "Acceleration-time graph", times: m.ts, ans: m.as, yr: [-3, 3], step: 0.5, ylab: "a" },
      ],
      diagram: D.mg({ pts: m.xpts, ylab: "x", ticks: m.ts, nolabels: true }),
      steps: [
        `<b>Velocity = slope of the x-t graph.</b> Going up is forward (+), going down is backward (−), flat is at rest. Getting steeper means the speed is growing; getting flatter means it is shrinking.`,
        `<b>Acceleration = slope of the v-t graph.</b> If the v-t graph rises, $a$ is above the axis; if it falls, $a$ is below; if it is flat, $a = 0$.`,
        pieceTable(m),
        `<div class="sfig">${[[m.xpts, "x"], [m.vpts, "v"], [m.apts, "a"]].map(([p, yl]) => `<figure>${D.mg({ pts: p, ylab: yl, ticks: m.ts, nolabels: true, small: true })}</figure>`).join("")}</div>`,
      ],
    };
  }


  // ---------- motion graphs: acceleration vs. time ----------
  function atGraph() {
    const v0 = pick([0, 0, rnd(2, 6)]), a1 = rnd(1, 4), a2 = -rnd(1, 3), t1 = rnd(2, 5), t2 = t1 + rnd(2, 5);
    const v1 = v0 + a1 * t1, v2 = v1 + a2 * (t2 - t1);
    return {
      title: "Motion graphs: acceleration vs. time",
      intro: `Mrs. Gordon's sprinter is moving at $v_i = ${v0}\\text{ m/s}$ at $t = 0$. The graph shows her acceleration. Use the graph.`,
      parts: [num(`Velocity at ${t1} s`, "v", U.ms, v1), num(`Velocity at ${t2} s`, "v", U.ms, v2, { abs: 0.01 })],
      diagram: D.vt({ pts: [[0, a1], [t1, a1], [t1, a2], [t2, a2]], ylab: "a (m/s²)" }),
      steps: [
        graph1("Acceleration vs. time.", "Change in velocity = area under the graph. Each piece is a rectangle, so this is $v_f = at + v_i$ one piece at a time."),
        S.part(0, `Velocity at ${t1} s`),
        S.eqs([`\\Delta v = (${a1})(${t1}) = ${sf(a1 * t1)}\\text{ m/s}`, `v = ${v0} + ${sf(a1 * t1)} = ${q(v1, U.ms)}`]),
        S.part(1, `Velocity at ${t2} s`),
        S.say("The second rectangle is below the axis, so its area is negative:"),
        S.eqs([`\\Delta v = (${a2})(${t2 - t1}) = ${sf(a2 * (t2 - t1))}\\text{ m/s}`, `v = ${sf(v1)} ${a2 * (t2 - t1) < 0 ? "-" : "+"} ${sf(Math.abs(a2 * (t2 - t1)))} = ${q(v2, U.ms)}`]),
        S.say(`Negative acceleration while moving forward means slowing down.${v2 < 0 ? " Her velocity ends up negative, so she turned around." : ""}`),
      ],
    };
  }

  Object.assign(window.PRACTICE, {
    outBack: { name: "Motion: Distance vs. Displacement", gen: outBack },
    speedUp: { name: "Motion: Speeding Up and Braking", gen: speedUp },
    xtGraph: { name: "Motion Graphs: Position-Time", gen: xtGraph },
    vtGraph: { name: "Motion Graphs: Velocity-Time", gen: vtGraph },
    atGraph: { name: "Motion Graphs: Acceleration-Time", gen: atGraph },
    readGraph: { name: "Motion Graphs: Read the Graph", gen: readGraph },
    matchGraphs: { name: "Motion Graphs: Match x-t, v-t, a-t", gen: matchGraphs },
    predictGraphs: { name: "Motion Graphs: Predict the Shapes", gen: predictGraphs },
    dropped: { name: "Free Fall: Dropped or Thrown Down", gen: dropped },
    tossUp: { name: "Free Fall: Thrown Up", gen: tossUp },
  });
})();
