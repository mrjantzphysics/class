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
  const lines = arr => `$$\\begin{aligned}${arr.join(" \\\\[2pt] ")}\\end{aligned}$$`;
  const D = window.DIAG;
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
      parts: [num("Total distance traveled", "d", U.m, d1 + d2), num("Displacement", "\\Delta x", U.m, d1 - d2),
        num("Average speed", "\\text{avg speed}", U.ms, (d1 + d2) / T), num("Average velocity", "v_{\\text{avg}}", U.ms, (d1 - d2) / T)],
      diagram: D.walk({ d1, d2 }),
      steps: [
        `<b>Distance</b> counts every meter, no matter the direction. <b>Displacement</b> is where you end up compared with where you started, with a sign.`,
        lines([`d &= ${d1} + ${d2} = ${d1 + d2}\\text{ m}`, `\\Delta x &= x_f - x_i = (+${d1}) + (-${d2}) = ${d1 - d2}\\text{ m}`]),
        `<b>Total time:</b> $t = ${t1} + ${t2} = ${T}\\text{ s}$.`,
        lines([`\\text{avg speed} &= \\dfrac{d}{t} = \\dfrac{${d1 + d2}}{${T}} = ${q((d1 + d2) / T, U.ms)}`, `v_{\\text{avg}} &= \\dfrac{\\Delta x}{t} = \\dfrac{${d1 - d2}}{${T}} = ${q((d1 - d2) / T, U.ms)}`]),
        `<b>Check.</b> Average velocity is smaller than average speed because the trip doubled back. ${back ? "Negative means it ended up west of where it started." : "Positive means the net trip was east."}`,
      ],
    };
  }

  // ---------- kinematic equations: speeding up / braking ----------
  const CARS = ["Mr. Lehman's motorcycle", "Mrs. McCarthy's car", "Mr. Graham's golf cart", "Mr. Jantz's car"];
  // Riley 12-07 (variety): speeding up, braking, working back from a skid, or moving in the negative direction
  function speedUp() {
    const who = pick(CARS), mode = pick(["up", "brake", "skid", "west"]);
    if (mode === "up") {
      const vi = rnd(2, 12), vf = vi + rnd(6, 20), t = rnd(3, 9), a = (vf - vi) / t, dx = 0.5 * a * t * t + vi * t;
      return {
        title: "Kinematic equations: speeding up",
        intro: `${who} speeds up from $v_i = ${vi}\\text{ m/s}$ to $v_f = ${vf}\\text{ m/s}$ in $t = ${t}\\text{ s}$ with constant acceleration. ${DERIVE}`,
        parts: [num("Acceleration", "a", U.ms2, a), num("Displacement during the speed-up", "\\Delta x", U.m, dx)],
        diagram: D.road({ vi: `${vi} m/s`, vf: `${vf} m/s`, tm: `${t} s`, dx: "Δx = ?" }),
        steps: [
          table("Variables", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", `${vf}\\text{ m/s}`, "q"], ["a", "?", "g"], ["t", `${t}\\text{ s}`, "q"]]),
          `<b>Plan.</b> Three knowns: $v_i$, $v_f$, $t$. The equation without $x$ gives $a$ first.`, EQS,
          lines([`v_f &= at + v_i`, `a &= \\dfrac{v_f - v_i}{t}`, `a &= \\dfrac{${vf} - ${vi}}{${t}} = ${q(a, U.ms2)}`]),
          `<b>Now four knowns.</b> Use the position equation with $x_i = 0$:`,
          lines([`x_f &= \\tfrac{1}{2}at^2 + v_i t + x_i`, `\\Delta x &= \\tfrac{1}{2}(${sf(a)})(${t})^2 + (${vi})(${t}) = ${q(dx, U.m)}`]),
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
          table("Variables", [["x_i", "0", "a"], ["x_f", `${d}\\text{ m}`, "q"], ["v_i", "?", "g"], ["v_f", "0", "q"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", "?", "g"]]),
          `<b>Plan.</b> Three knowns: the skid length, $v_f = 0$ (it stops), $a$. No time, so use the equation without $t$ and solve for $v_i$.`, EQS,
          lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `0 &= v_i^2 + 2a\\,\\Delta x`, `v_i &= \\sqrt{-2a\\,\\Delta x}`, `v_i &= \\sqrt{-2(${a})(${d})} = ${q(vi, U.ms)}`]),
          lines([`v_f &= at + v_i`, `t &= \\dfrac{v_f - v_i}{a} = \\dfrac{0 - ${sf(vi)}}{${a}} = ${q(t, U.s)}`]),
          `<b>Check.</b> The minus sign under the root cancels with the negative $a$, so $v_i$ comes out positive.`,
        ],
      };
    }
    if (mode === "west") {
      const vi = -rnd(2, 10), a = -rnd(1, 4, 1), t = rnd(3, 8), vf = a * t + vi, dx = 0.5 * a * t * t + vi * t;
      return {
        title: "Kinematic equations: moving in the negative direction",
        intro: `${who} is moving west at $${-vi}\\text{ m/s}$ and speeds up with an acceleration of $${-a}\\text{ m/s}^2$ west for $${t}\\text{ s}$. Call east positive. ${DERIVE}`,
        parts: [num("Final velocity (east is +)", "v_f", U.ms, vf), num("Displacement (east is +)", "\\Delta x", U.m, dx)],
        diagram: D.road({ left: true, vi: `${-vi} m/s`, vf: "?", a: `${-a} m/s² west`, tm: `${t} s`, dx: "Δx = ?" }),
        steps: [
          table("Variables (east is +)", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", `${t}\\text{ s}`, "q"]]),
          `<b>Signs first.</b> West is negative, so $v_i = ${vi}\\text{ m/s}$ and $a = ${a}\\text{ m/s}^2$. Same signs for $v$ and $a$ means it is speeding up.`, EQS,
          lines([`v_f &= at + v_i`, `v_f &= (${a})(${t}) + (${vi}) = ${q(vf, U.ms)}`]),
          lines([`x_f &= \\tfrac{1}{2}at^2 + v_i t + x_i`, `\\Delta x &= \\tfrac{1}{2}(${a})(${t})^2 + (${vi})(${t}) = ${q(dx, U.m)}`]),
          `<b>Check.</b> Both answers are negative: it ends up moving west, ${sf(-dx)} m west of where it started.`,
        ],
      };
    }
    const vi = rnd(12, 30), a = -rnd(3, 8, 1), d = vi * vi / (2 * -a), t = vi / -a;
    return {
      title: "Kinematic equations: braking to a stop",
      intro: `${who} is moving at $v_i = ${vi}\\text{ m/s}$ when the driver brakes. It slows with a constant acceleration of $a = ${a}\\text{ m/s}^2$ until it stops. ${DERIVE}`,
      parts: [num("Stopping distance", "\\Delta x", U.m, d), num("Time to stop", "t", U.s, t)],
      diagram: D.road({ vi: `${vi} m/s`, vf: 0, a: `${a} m/s²`, dx: "Δx = ?" }),
      steps: [
        table("Variables", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "0", "q"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", "?", "g"]]),
        `<b>Plan.</b> Three knowns: $v_i$, $v_f = 0$ (it stops), $a$. No time given, so use the equation without $t$ for the distance.`, EQS,
        lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `0 &= v_i^2 + 2a\\,\\Delta x`, `\\Delta x &= \\dfrac{-v_i^2}{2a}`, `\\Delta x &= \\dfrac{-(${vi})^2}{2(${a})} = ${q(d, U.m)}`]),
        lines([`v_f &= at + v_i`, `t &= \\dfrac{v_f - v_i}{a} = \\dfrac{0 - ${vi}}{${a}} = ${q(t, U.s)}`]),
        `<b>Check.</b> The acceleration is negative because it points opposite the motion. That is what slowing down means here.`,
      ],
    };
  }

  // ---------- motion graphs: v-t graph ----------
  function vtGraph() {
    if (Math.random() < 0.5) return vtReverse();
    const t1 = rnd(2, 5), t2 = t1 + rnd(2, 5), t3 = t2 + rnd(2, 4), v = rnd(4, 16);
    const a1 = v / t1, a3 = -v / (t3 - t2), dx = 0.5 * t1 * v + (t2 - t1) * v + 0.5 * (t3 - t2) * v;
    return {
      title: "Motion graphs: velocity vs. time",
      intro: `Mrs. Codding's dog runs along a straight path. The graph shows its velocity. Use the graph.`,
      parts: [num(`Acceleration from 0 to ${t1} s`, "a", U.ms2, a1), num(`Acceleration from ${t2} to ${t3} s`, "a", U.ms2, a3), num(`Displacement from 0 to ${t3} s`, "\\Delta x", U.m, dx)],
      diagram: D.vt({ pts: [[0, 0], [t1, v], [t2, v], [t3, 0]] }),
      steps: [
        `<b>Slope of a v-t graph = acceleration.</b>`,
        lines([`a &= \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{${v} - 0}{${t1} - 0} = ${q(a1, U.ms2)}`, `a &= \\dfrac{0 - ${v}}{${t3} - ${t2}} = ${q(a3, U.ms2)}`]),
        `<b>Area under a v-t graph = displacement.</b> Split it into a triangle, a rectangle and a triangle:`,
        lines([`\\Delta x &= \\tfrac{1}{2}(${t1})(${v}) + (${t2 - t1})(${v}) + \\tfrac{1}{2}(${t3 - t2})(${v})`, `\\Delta x &= ${sf(0.5 * t1 * v)} + ${sf((t2 - t1) * v)} + ${sf(0.5 * (t3 - t2) * v)} = ${q(dx, U.m)}`]),
        `<b>Check.</b> The flat part has zero acceleration (constant velocity). The last part slopes down, so the acceleration is negative while the dog is still moving forward.`,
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
        `<b>Slope = acceleration.</b>`,
        lines([`a &= \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{${-w} - ${v}}{${t2} - ${t1}} = ${q(a2, U.ms2)}`]),
        `<b>It turns around where $v = 0$</b>, where the graph crosses the time axis: $t = ${sf(tc)}\\text{ s}$.`,
        `<b>Area = displacement.</b> Area above the axis is forward (+), area below is backward (−):`,
        lines([`\\text{above} &= (${t1})(${v}) + \\tfrac{1}{2}(${sf(tc - t1)})(${v}) = ${sf(fwd)}\\text{ m}`, `\\text{below} &= \\tfrac{1}{2}(${sf(t2 - tc)})(${w}) = ${sf(backd)}\\text{ m}`,
          `\\Delta x &= ${sf(fwd)} - ${sf(backd)} = ${q(fwd - backd, U.m)}`, `d &= ${sf(fwd)} + ${sf(backd)} = ${q(fwd + backd, U.m)}`]),
        `<b>Check.</b> Distance adds every meter; displacement subtracts the trip back. The acceleration stays the same sign before and after the turn.`,
      ],
    };
  }

  // ---------- free fall: dropped ----------
  const DROP = ["Mrs. Kraus drops a ball from a balcony", "Mr. Madigan drops a baseball from the top of the bleachers", "Mrs. McCarthy drops a model bridge piece from a window", "Mr. Lehman drops a pumpkin from a lift"];
  function dropped() {
    if (Math.random() < 0.5) return thrownDown();
    const s = pick(DROP), h = rnd(5, 45), t = Math.sqrt(2 * h / G), vf = -G * t;
    return {
      title: "Free fall: dropped from rest",
      intro: `${s}, $h = ${h}\\text{ m}$ above the ground. Ignore air resistance. ${DERIVE}`,
      parts: [num("Time to reach the ground", "t", U.s, t), num("Velocity just before it hits (up is +)", "v_f", U.ms, vf)],
      diagram: D.vertical({ h }),
      steps: [
        table("Variables (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", "0", "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
        `<b>Plan.</b> Three knowns: $y_i = h$, $y_f = 0$, $v_i = 0$ (dropped), plus $a = -9.8\\text{ m/s}^2$ always. Use the position equation for $t$.`, EQY,
        lines([`y_f &= \\tfrac{1}{2}at^2 + v_i t + y_i`, `0 &= \\tfrac{1}{2}(-g)t^2 + h`, `t &= \\sqrt{\\dfrac{2h}{g}}`, `t &= \\sqrt{\\dfrac{2(${h})}{9.8}} = ${q(t, U.s)}`]),
        lines([`v_f &= at + v_i = -gt`, `v_f &= -(9.8)(${sf(t)}) = ${q(vf, U.ms)}`]),
        `<b>Check.</b> $v_f$ is negative because the object is moving down.`,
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
        table("Variables (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", `-${v0}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
        `<b>Plan.</b> Thrown down, so $v_i$ is negative. Three knowns: $y_i$, $y_f$, $v_i$ (plus $a$). Get $v_f$ first with the equation without $t$; that avoids a quadratic.`, EQY,
        lines([`v_f^2 &= v_i^2 + 2a(y_f - y_i)`, `v_f^2 &= v_i^2 + 2(-g)(0 - h) = v_i^2 + 2gh`, `v_f &= -\\sqrt{v_i^2 + 2gh}`, `v_f &= -\\sqrt{(${v0})^2 + 2(9.8)(${h})} = ${q(vf, U.ms)}`]),
        lines([`v_f &= at + v_i`, `t &= \\dfrac{v_f - v_i}{a} = \\dfrac{${sf(vf)} - (-${v0})}{-9.8} = ${q(t, U.s)}`]),
        `<b>Check.</b> Take the negative root because it is moving down. It lands sooner than a dropped object would.`,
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
      parts: [num("Time to reach the top", "t", U.s, tTop), num("Maximum height above the release point", "y_{max}", U.m, hMax), num("Total time until it comes back to the release point", "t", U.s, 2 * tTop)],
      diagram: D.vertical({ up: true, v: vi }),
      steps: [
        table("Variables, release to top (up is +)", [["y_i", "0", "a"], ["y_f", "y_{max}", "g"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "0", "a"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
        `<b>Plan.</b> At the top the ball stops for an instant, so $v_f = 0$. Three knowns: $v_i$, $v_f$, $a$.`, EQY,
        lines([`v_f &= at + v_i`, `0 &= -gt + v_i`, `t &= \\dfrac{v_i}{g} = \\dfrac{${vi}}{9.8} = ${q(tTop, U.s)}`]),
        lines([`v_f^2 &= v_i^2 + 2a(y_f - y_i)`, `0 &= v_i^2 - 2g\\,y_{max}`, `y_{max} &= \\dfrac{v_i^2}{2g} = \\dfrac{(${vi})^2}{2(9.8)} = ${q(hMax, U.m)}`]),
        `<b>Symmetry.</b> The way down takes as long as the way up, so the total time is $2t = ${q(2 * tTop, U.s)}$.`,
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
        table("Variables, release to ground (up is +)", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", `${vi}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
        `<b>Top.</b> At the top $v_f = 0$. Use the equation without $t$ from the release point to the top:`, EQY,
        lines([`0 &= v_i^2 + 2(-g)(y_{max} - h)`, `y_{max} &= h + \\dfrac{v_i^2}{2g} = ${h} + \\dfrac{(${vi})^2}{2(9.8)} = ${q(top, U.m)}`]),
        `<b>Landing.</b> Release to ground: three knowns $y_i$, $y_f$, $v_i$. Get $v_f$ first:`,
        lines([`v_f^2 &= v_i^2 + 2a(y_f - y_i) = v_i^2 + 2gh`, `v_f &= -\\sqrt{(${vi})^2 + 2(9.8)(${h})} = ${q(vf, U.ms)}`]),
        lines([`v_f &= at + v_i`, `t &= \\dfrac{v_f - v_i}{a} = \\dfrac{${sf(vf)} - ${vi}}{-9.8} = ${q(t, U.s)}`]),
        `<b>Check.</b> Negative root because it is moving down at the end. The time is longer than the trip up and back to the release point, $\\dfrac{2v_i}{g} = ${q(2 * vi / G, U.s)}$.`,
      ],
    };
  }

  Object.assign(window.PRACTICE, {
    outBack: { name: "Distance and displacement", gen: outBack },
    speedUp: { name: "Speeding up and braking", gen: speedUp },
    vtGraph: { name: "Velocity-time graphs", gen: vtGraph },
    dropped: { name: "Free fall: dropped or thrown down", gen: dropped },
    tossUp: { name: "Free fall: thrown up", gen: tossUp },
  });
})();
