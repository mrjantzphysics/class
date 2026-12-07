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
    const who = pick(WALK), d1 = rnd(40, 120), d2 = rnd(10, d1 - 10), t1 = rnd(10, 40), t2 = rnd(8, 30), T = t1 + t2;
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
        `<b>Check.</b> Average velocity is smaller than average speed because the trip doubled back. Positive means the net trip was east.`,
      ],
    };
  }

  // ---------- kinematic equations: speeding up / braking ----------
  const CARS = ["Mr. Lehman's motorcycle", "Mrs. McCarthy's car", "Mr. Graham's golf cart", "Mr. Jantz's car"];
  function speedUp() {
    const who = pick(CARS);
    if (Math.random() < 0.5) {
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

  // ---------- free fall: dropped ----------
  const DROP = ["Mrs. Kraus drops a ball from a balcony", "Mr. Madigan drops a baseball from the top of the bleachers", "Mrs. McCarthy drops a model bridge piece from a window", "Mr. Lehman drops a pumpkin from a lift"];
  function dropped() {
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

  // ---------- free fall: thrown straight up ----------
  const TOSS = ["Mr. Vincenzo tosses a basketball", "Mrs. Luksic throws a softball", "Mr. Graham throws a football", "Margot tosses a beanbag"];
  function tossUp() {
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

  Object.assign(window.PRACTICE, {
    outBack: { name: "Distance and displacement", gen: outBack },
    speedUp: { name: "Speeding up and braking", gen: speedUp },
    vtGraph: { name: "Velocity-time graphs", gen: vtGraph },
    dropped: { name: "Free fall: dropped", gen: dropped },
    tossUp: { name: "Free fall: thrown up", gen: tossUp },
  });
})();
