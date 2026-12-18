// AP Physics C Unit 3 online practice bank, part 2: Sections 3.5–3.9 (potential energy, energy graphs, conservation, power).
// Our own versions of Knight, Physics for Scientists and Engineers, Ch. 9 and Ch. 10 questions, credited by number (Riley 12-18).
// Loaded after practice-apc3.js.
(function () {
  const { D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, L, pv, svg, tx, ln, box, ball, floor, G, credit, UU, cosd, sind, graph, curve, incline, an } = window.APC_PRACTICE3._h;
  const lerpX = (x0, u0, x1, u1, u) => x0 + (u - u0) / (u1 - u0) * (x1 - x0);

  // energy bar chart: bars = [[label, value or null for "?"], ...]; "|" entries draw the = sign
  // opts.min: lowest grid line (default −2 J); with min 0 the axis stops at 0 and the labels sit below the bars on clear space
  function barChart(bars, top = 4, opts = {}) {
    const ox = 30, base = 120, unit = 80 / top, w = 26, gap = 12, min = opts.min == null ? -2 : opts.min;
    let x = ox + 10, g = ln(ox, base, ox + 250, base, { w: 1.2 }) + ln(ox, 30, ox, min < 0 ? base + 40 : base, { w: 1.2 });
    for (let k = min; k <= top; k++) g += k ? ln(ox - 3, base - k * unit, ox + 250, base - k * unit, { w: 0.4, c: "#ccc" }) + tx(ox - 6, base - k * unit + 4, String(k).replace("-", "−"), { a: "end", s: 10 }) : tx(ox - 6, base + 4, "0", { a: "end", s: 10 });
    for (const b of bars) {
      if (b === "|") { g += tx(x + 2, base + 30, "=", { s: 14 }); x += 12; continue; }
      const [lab, v] = b;
      if (v == null) g += tx(x + w / 2, base - 6, "?", { s: 13 });
      else if (v) g += `<rect x="${x}" y="${v > 0 ? base - v * unit : base}" width="${w}" height="${Math.abs(v) * unit}" fill="#9aa9d8" stroke="#000" stroke-width="1"/>`;
      g += tx(x + w / 2, base + 30, lab, { s: 11 }); x += w + gap;
    }
    return svg(tx(ox + 4, 20, "E (J)", { a: "start", s: 11 }) + g, 300, 170);
  }

  // =====================================================================
  // 3.5 Potential energy
  // =====================================================================

  // Ch. 10 Ex. 3, 5; CQ 2: gravitational potential energy near Earth
  function ugNearEarth() {
    const m = pick([55, 60, 65, 70]), d = pick([60, 85, 100]), H = pick([3200, 4420, 2500]);
    const dU = m * G * (H + d);
    const mb = pick([0.10, 0.15, 0.20]), h0 = pick([1.2, 1.5, 1.8]), roof = pick([8.0, 10, 12]);
    const v0 = Math.sqrt(2 * G * (roof - h0)), vg = Math.sqrt(2 * G * roof);
    return {
      title: "Potential Energy: Near Earth's Surface",
      intro: `(a) A ${m} kg hiker walks from a valley floor ${d} m below sea level to a summit ${H} m above sea level. Calculate the change in the gravitational potential energy of the hiker–Earth system.<br>(b) A ${sf(mb * 1000)} g ball is tossed straight up from ${sf(h0)} m above the floor of a gym whose ceiling is ${sf(roof)} m high. Calculate the least launch speed for the ball to just touch the ceiling, and its speed when it later hits the floor. Ignore air resistance.` + credit(10, "Exercises 3 and 5, Conceptual Question 2"),
      parts: [
        num("(a) Change in potential energy", "\\Delta U_g", U.J, dU, { traps: [[m * G * (H - d), "Below sea level is negative: $\\Delta y = " + H + " - (-" + d + ")$."]] }),
        num("(b) Least launch speed", "v_0", U.ms, v0, { traps: [[vg, "The ball starts " + sf(h0) + " m above the floor."]] }),
        num("(b) Speed hitting the floor", "v", U.ms, vg),
      ],
      steps: [
        S.part(0, "Hiker"), S.say("Only the change in height matters, wherever $U = 0$ is placed:"),
        L([`\\Delta U_g = mg(y_f - y_i) = (${m})(10)(${H} - (-${d}))`, `\\Delta U_g = ${q(dU, U.J)}`]),
        S.part(1, "Least launch speed"), S.say("At the ceiling the ball just stops. Ball–Earth system, no outside work:"),
        L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_0^2 + mgy_0 = mgy_{top}`, `v_0 = \\sqrt{2g(y_{top} - y_0)} = \\sqrt{2(10)(${sf(roof - h0)})}`, `v_0 = ${q(v0, U.ms)}`]),
        S.partL(2, "b", "Hitting the floor"), S.say("It falls from rest at the ceiling all the way to the floor:"), L([`K_i + U_i = K_f + U_f`, `mgy_{top} = \\tfrac{1}{2}mv^2`, `v = \\sqrt{2gy_{top}} = \\sqrt{2(10)(${sf(roof)})}`, `v = ${q(vg, U.ms)}`]),
      ],
    };
  }

  // Ch. 10 Ex. 15–21; CQ 5, 6, 7: spring potential energy
  function springEnergy() {
    const v = pick(["store", "factor", "book", "jet"]);
    if (v === "store") {
      const k = pick([500, 800, 1000, 1200]), E = pick([100, 150, 200, 250]);
      const x = Math.sqrt(2 * E / k);
      return {
        title: "Spring Energy: Store a Given Amount",
        intro: `How far must you stretch a spring with $k = ${k}$ N/m to store ${E} J? Then calculate the energy stored if you stretch it half that far.` + credit(10, "Exercise 15, Conceptual Questions 5 and 6"),
        parts: [num("Stretch", "x", U.m, x), num("Energy at half the stretch", "U_s", U.J, E / 4, { traps: [[E / 2, "Spring energy depends on $x^2$."]] })],
        steps: [L([`U_s = \\tfrac{1}{2}kx^2`, `x = \\sqrt{\\dfrac{2U_s}{k}} = \\sqrt{\\dfrac{2(${E})}{${k}}}`, `x = ${q(x, U.m)}`]), S.say("Half the stretch gives $(\\tfrac{1}{2})^2 = \\tfrac{1}{4}$ of the energy:"), L([`U_s = \\tfrac{1}{4}(${E}) = ${q(E / 4, U.J)}`])],
      };
    }
    if (v === "factor") {
      const E = pick([1.5, 2.0, 3.0]), n = pick([2, 3, 4]), v0 = pick([2.0, 3.0, 4.0]), c = pick([2, 3]);
      return {
        title: "Spring Energy: Factors of Change",
        intro: `(a) A stretched spring stores ${sf(E)} J. Calculate the energy stored when it is stretched ${n} times as far.<br>(b) A spring gun launches a ball at ${sf(v0)} m/s. Calculate the launch speed when the spring is compressed ${c} times as far. Ignore friction.` + credit(10, "Exercises 16 and 18, Conceptual Question 7"),
        parts: [num("(a) Energy stored", "U_s", U.J, E * n * n, { traps: [[E * n, "Spring energy depends on $x^2$."]] }), num("(b) Launch speed", "v", U.ms, v0 * c, { traps: [[v0 * c * c, "Kinetic energy is $c^2$ times as big, so the speed is $c$ times as big."], [v0 * Math.sqrt(c), "The energy depends on $x^2$, so $v$ is proportional to $x$."]] })],
        steps: [S.part(0, "Stretched " + n + " times as far"), L([`U_s = \\tfrac{1}{2}k(${n}x)^2 = ${n * n}\\left(\\tfrac{1}{2}kx^2\\right) = ${n * n}(${sf(E)})`, `U_s = ${q(E * n * n, U.J)}`]),
          S.part(1, "Compressed " + c + " times as far"), S.say("Ball–spring system, no outside work: all the spring energy becomes kinetic energy."),
          L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}kx^2 = \\tfrac{1}{2}mv^2`, `v = x\\sqrt{\\dfrac{k}{m}}`]),
          S.say(`The speed is proportional to $x$, so ${c} times the compression gives ${c} times the speed:`),
          L([`v_2 = ${c}v_1`, `v_2 = ${c}(${sf(v0)})`, `v_2 = ${q(v0 * c, U.ms)}`])],
      };
    }
    if (v === "book") {
      const m = pick([0.40, 0.50, 0.60]), k = pick([1000, 1250, 1500]), x = pick([0.030, 0.040, 0.050]);
      const vv = x * Math.sqrt(k / m);
      return {
        title: "Spring Energy: Launch a Book",
        intro: `A student pushes a ${sf(m * 1000)} g book against a spring ($k = ${k}$ N/m) on a table with negligible friction, compressing it ${sf(x * 100)} cm, and releases it. Calculate the book's speed as it leaves the spring.` + credit(10, "Exercise 17"),
        parts: [num("Speed", "v", U.ms, vv)],
        steps: [S.say("Book–spring system, no outside work:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}kx^2 = \\tfrac{1}{2}mv^2`, `v = x\\sqrt{\\dfrac{k}{m}} = (${sf(x)})\\sqrt{\\dfrac{${k}}{${sf(m)}}}`, `v = ${q(vv, U.ms)}`])],
      };
    }
    const m = pick([12000, 15000, 18000]), k = pick([50000, 60000, 75000]), x = pick([25, 30, 35]);
    const vv = x * Math.sqrt(k / m);
    return {
      title: "Spring Energy: Arresting Cable",
      intro: `As ${an(m.toLocaleString())} ${m.toLocaleString()} kg jet lands on an aircraft carrier, its tail hook catches a cable attached to a spring-like system with $k = ${k.toLocaleString()}$ N/m. The system stretches ${x} m as it stops the jet. Ignoring friction, calculate the jet's landing speed.` + credit(10, "Exercises 19 and 20"),
      parts: [num("Landing speed", "v", U.ms, vv)],
      steps: [L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}kx^2`, `v = x\\sqrt{\\dfrac{k}{m}} = (${x})\\sqrt{\\dfrac{${k}}{${m}}}`, `v = ${q(vv, U.ms)}`])],
    };
  }

  // Ch. 10 Ex. 22, 23: two identical springs side by side or end to end
  function twoSprings() {
    const v0 = pick([2.0, 3.0, 4.0, 5.0]), par = Math.random() < 0.5;
    const ans = par ? v0 * Math.SQRT2 : v0 / Math.SQRT2;
    return {
      title: "Spring Energy: Two Springs",
      intro: `A spring compressed by $\\Delta x$ launches a block across a surface with negligible friction at ${sf(v0)} m/s. Two springs identical to it are now placed ${par ? "side by side, and both are compressed by the same $\\Delta x$" : "end to end, and the pair is compressed by the same total $\\Delta x$"}. They launch the same block. Calculate the block's new launch speed.` + credit(10, "Exercises 22 and 23"),
      parts: [num("New launch speed", "v", U.ms, ans, { traps: [[par ? 2 * v0 : v0 / 2, "Speed goes as the square root of the stored energy."], [par ? v0 / Math.SQRT2 : v0 * Math.SQRT2, par ? "Side by side, each spring stores the full energy." : "End to end, each spring is compressed only half as far."]] })],
      steps: par
        ? [S.say("Side by side, each spring is compressed $\\Delta x$ and stores $\\tfrac{1}{2}k\\Delta x^2$, so the stored energy doubles:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = 2\\left(\\tfrac{1}{2}k\\Delta x^2\\right) = 2\\left(\\tfrac{1}{2}mv_0^2\\right)`, `v = \\sqrt{2}\\,v_0 = ${q(ans, U.ms)}`])]
        : [S.say("End to end, each spring is compressed only $\\Delta x/2$:"), L([`U = 2\\cdot\\tfrac{1}{2}k\\left(\\dfrac{\\Delta x}{2}\\right)^2 = \\tfrac{1}{2}\\left(\\tfrac{1}{2}k\\Delta x^2\\right)`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}\\left(\\tfrac{1}{2}mv_0^2\\right)`, `v = \\dfrac{v_0}{\\sqrt{2}} = ${q(ans, U.ms)}`])],
    };
  }

  // Ch. 10 Ex. 30–33; Problems 61, 62: force from potential energy and potential energy from force
  function forceFromU() {
    const v = pick(["cube", "inv", "fromF", "graph"]);
    if (v === "cube") {
      const c = pick([2, 3, 4, 5]), y = pick([1, 2, 3]);
      return {
        title: "Potential Energy: Force From U(y)",
        intro: `A particle moves along the $y$-axis in a system with potential energy $U = ${c}y^3$, with $U$ in joules and $y$ in meters. Calculate the $y$-component of the force on the particle at $y = ${y}$ m.` + credit(10, "Exercise 32"),
        parts: [num(`$F_y$ at $y = ${y}$ m`, "F_y", U.N, -3 * c * y * y, { traps: [[3 * c * y * y, "Force is the negative slope: $F_y = -dU/dy$."], [-c * y ** 3, "Take the derivative of $U$."]] })],
        steps: [L([`F_y = -\\dfrac{dU}{dy} = -${3 * c}y^2`, `F_y = -${3 * c}(${y})^2 = ${q(-3 * c * y * y, U.N)}`]), S.say("The minus sign means the force points toward $-y$, toward lower potential energy.")],
      };
    }
    if (v === "inv") {
      const c = pick([10, 20, 40]), x = pick([2, 4, 5]);
      return {
        title: "Potential Energy: Force From U(x)",
        intro: `A particle moves along the $x$-axis in a system with potential energy $U = \\dfrac{${c}}{x}$, with $U$ in joules and $x$ in meters ($x > 0$). Calculate the $x$-component of the force on it at $x = ${x}$ m.` + credit(10, "Exercise 33"),
        parts: [num(`$F_x$ at $x = ${x}$ m`, "F_x", U.N, c / (x * x), { traps: [[-c / (x * x), "$\\dfrac{d}{dx}\\left(\\dfrac{c}{x}\\right) = -\\dfrac{c}{x^2}$, and $F_x$ is the negative of that."]] })],
        steps: [L([`F_x = -\\dfrac{dU}{dx} = -\\left(-\\dfrac{${c}}{x^2}\\right) = \\dfrac{${c}}{x^2}`, `F_x = \\dfrac{${c}}{(${x})^2} = ${q(c / (x * x), U.N)}`]), S.say("Positive: the force pushes the particle toward $+x$, where $U$ is lower.")],
      };
    }
    if (v === "fromF") {
      const a = pick([3, 6, 9]), b = pick([2, 4, 5]), x = pick([1, 2, 3]);
      const Ux = -(a / 3 * x ** 3 - b / 2 * x * x);
      return {
        title: "Potential Energy: U From a Force",
        intro: `A particle on the $x$-axis feels a conservative force $F_x = (${a}x^2 - ${b}x)$ N, with $x$ in meters. Derive the potential energy with $U = 0$ at $x = 0$, and calculate $U$ at $x = ${x}$ m.` + credit(10, "Problem 62"),
        parts: [num(`$U$ at $x = ${x}$ m`, "U", U.J, Ux, { traps: [[-Ux, "$\\Delta U = -\\int F\\,dx$: don't forget the minus sign."]] })],
        steps: [L([`U(x) = -\\displaystyle\\int_0^x F_x\\,dx = -\\int_0^x (${a}x^2 - ${b}x)\\,dx`, `U(x) = -${sf(a / 3)}x^3 + ${sf(b / 2)}x^2`, `U(${x}) = -${sf(a / 3)}(${x})^3 + ${sf(b / 2)}(${x})^2 = ${q(Ux, U.J)}`])],
      };
    }
    const U0 = pick([10, 20, 30]), x1 = pick([10, 20]), x2 = x1 + 10, x3 = 40, xq = pick([x1 / 2, x1 + 5, (x2 + x3) / 2]);
    const pts = [[0, U0], [x1, 0], [x2, 0], [x3, U0]];
    const F = xq < x1 ? U0 / (x1 / 100) : xq < x2 ? 0 : -U0 / ((x3 - x2) / 100);
    return {
      title: "Potential Energy: Force From a U Graph",
      diagram: graph({ xs: [0, 10, 20, 30, 40], ys: [0, U0 / 2, U0], pts, xLabel: "x (cm)", yLabel: "U (J)" }),
      intro: `The graph shows the potential energy of a system in which one particle moves along the $x$-axis. Calculate the $x$-component of the force on the particle at $x = ${xq}$ cm.` + credit(10, "Exercises 30, 31 and 34"),
      parts: [num(`$F_x$ at $x = ${xq}$ cm`, "F_x", U.N, F, { traps: [[-F, "$F_x$ is the NEGATIVE slope of the U graph."], [F / 100, "Convert cm to m before finding the slope."]] })],
      steps: [S.say("The force is the negative of the slope of the U–x graph at that point. Use meters:"),
        L(xq < x1 ? [`F_x = -\\dfrac{dU}{dx} = -\\text{slope}`, `\\text{slope} = \\dfrac{0 - ${U0}}{${sf(x1 / 100)} - 0} = ${sf(-U0 / (x1 / 100))}\\text{ J/m}`, `F_x = -\\text{slope} = ${q(F, U.N)}`] : xq < x2 ? [`F_x = -\\dfrac{dU}{dx} = -\\text{slope}`, `\\text{The graph is flat here: slope} = 0`, `F_x = 0`] : [`\\text{slope} = \\dfrac{${U0} - 0}{${sf(x3 / 100)} - ${sf(x2 / 100)}} = ${sf(U0 / ((x3 - x2) / 100))}\\text{ J/m}`, `F_x = -\\text{slope} = ${q(F, U.N)}`])],
    };
  }

  // Ch. 10 Problem 59: potential energy from a force graph, then a turning point
  function uFromFgraph() {
    const F0 = pick([10, 20]), x1 = pick([2, 3]), x2 = x1 + 1, m = 0.10;
    const Uat = x => x <= x1 ? F0 * x : F0 * x1 + F0 * (x - x1) - F0 * (x - x1) ** 2 / 2;
    const xa = 1, Ua = Uat(xa), Umax = Uat(x2);
    let v0; do { v0 = pick([5, 10, 15, 20, 25]); } while (0.5 * m * v0 * v0 + Ua >= Umax - 1 || 0.5 * m * v0 * v0 < 1);
    const E = 0.5 * m * v0 * v0 + Ua, inFlat = E <= F0 * x1, xt = inFlat ? E / F0 : x1 + 1 - Math.sqrt(1 - 2 * (E - F0 * x1) / F0);
    const xq = pick([...Array(x2 + 1).keys()].slice(1));
    return {
      title: "Potential Energy: From a Force Graph",
      diagram: graph({ xs: [0, 1, 2, 3, 4, 5], ys: [-F0, -F0 / 2, 0], pts: [[0, -F0], [x1, -F0], [x2, 0], [5, 0]], xLabel: "x (m)", yLabel: "F (N)" }),
      intro: `A ${m * 1000} g particle feels the one-dimensional conservative force shown, and no other forces. Take $U = 0$ at $x = 0$.<br>(a) Calculate the potential energy at $x = ${xq}$ m.<br>(b) The particle is shot to the right from $x = ${xa}$ m at ${v0} m/s. Calculate the position of its turning point.` + credit(10, "Problem 59"),
      parts: [num(`(a) $U$ at $x = ${xq}$ m`, "U", U.J, Uat(xq), { traps: [[-Uat(xq), "$U = -\\int F\\,dx$: a negative force gives increasing U."]] }), num("(b) Turning point", "x", U.m, xt)],
      steps: [
        S.part(0, "Potential energy"), S.say("$U(x) = -\\int_0^x F\\,dx$ is minus the signed area under the F–x graph. The area is negative here, so $U$ increases:"),
        L([`U(${xq}) = -(\\text{area from 0 to } ${xq}) = ${q(Uat(xq), U.J)}`]),
        S.part(1, "Turning point"), S.say("The total energy stays constant. The particle turns around where $U = E$:"),
        L([`E = \\tfrac{1}{2}mv^2 + U(${xa}) = \\tfrac{1}{2}(${m})(${v0})^2 + ${Ua} = ${q(E, U.J)}`, ...(inFlat ? [`U(x) = ${F0}x = ${sf(E)}`] : [`s = x - ${x1}`, `U(x) = ${F0 * x1} + ${F0}s - ${sf(F0 / 2)}s^2 = ${sf(E)}`, `s = 1 - \\sqrt{1 - \\dfrac{2(${sf(E - F0 * x1)})}{${F0}}} = ${sf(xt - x1)}\\text{ m}`]), `x = ${q(xt, U.m)}`]),
      ],
    };
  }

  // =====================================================================
  // 3.7 Energy graphs and equilibrium
  // =====================================================================

  // Ch. 10 Ex. 24–29; CQ 8: speeds and turning points from a U(x) graph
  function uGraphMotion() {
    let Us;
    do { Us = [pick([5, 6]), pick([2, 3]), pick([0, 1]), pick([3, 4]), pick([1, 2]), pick([2, 3, 4]), 7]; } while (Us[3] >= Us[0] || Us[4] >= Us[3] || Us[5] >= Us[0] || Us[4] === Us[2]);
    const m = pick([0.020, 0.10, 0.50]), E = Us[0], umin = Math.min(...Us), xmin = Us.indexOf(umin);
    const vmax = Math.sqrt(2 * (E - umin) / m), vh = Math.sqrt(2 * (E - Us[3]) / m), xt = lerpX(5, Us[5], 6, Us[6], E);
    return {
      title: "Energy Graphs: Speed and Turning Points",
      diagram: graph({ xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2, 3, 4, 5, 6, 7], pts: Us.map((u, x) => [x, u]), xLabel: "x (m)", yLabel: "U (J)" }),
      intro: `The graph shows the potential energy of a system in which a ${sf(m * 1000)} g particle moves along the $x$-axis. The particle is released from rest at $x = 0$. No other forces do work.` + credit(10, "Exercises 24 to 29, Conceptual Question 8"),
      parts: [
        num("Greatest speed", "v_{max}", U.ms, vmax), num("Where it is fastest", "x", U.m, xmin),
        num("Speed at $x = 3$ m", "v", U.ms, vh), num("Turning point on the right", "x", U.m, xt),
      ],
      steps: [
        S.say(`Released from rest, the total energy is $E = U(0) = ${E}$ J. Kinetic energy is the gap between the energy line and the U curve: $K = E - U$.`),
        S.part(0, "Greatest speed"), S.say(`$K$ is largest where $U$ is lowest, at $x = ${xmin}$ m ($U = ${umin}$ J):`),
        L([`E = K + U`, `\\tfrac{1}{2}mv^2 = ${E} - ${umin}`, `v = \\sqrt{\\dfrac{2(${E - umin})}{${sf(m)}}} = ${q(vmax, U.ms)}`]),
        S.part(2, "Speed at the hump"), L([`E = K + U`, `\\tfrac{1}{2}mv^2 = ${E} - ${Us[3]}`, `v = \\sqrt{\\dfrac{2(${E - Us[3]})}{${sf(m)}}} = ${q(vh, U.ms)}`]),
        S.part(3, "Turning point"), S.say(`The hump (${Us[3]} J) is below $E$, so the particle gets over it. It turns around where $U = E = ${E}$ J, on the steep line between $x = 5$ m and 6 m:`),
        L([`x = 5 + \\dfrac{${E} - ${Us[5]}}{${Us[6]} - ${Us[5]}}(1\\text{ m}) = ${q(xt, U.m)}`]),
      ],
    };
  }

  // Ch. 10 Problems 57, 58; CQ 13: equilibrium from a U(x) function
  function equilibria() {
    if (Math.random() < 0.5) {
      const A = pick([2, 4, 6, 8]), B = pick([2, 4, 8]);
      const x0 = 2 * A / B;
      return {
        title: "Energy Graphs: Equilibrium From U(x)",
        intro: `A particle moves along the $x$-axis ($x > 0$) in a system with potential energy $U = \\dfrac{${A}}{x^2} - \\dfrac{${B}}{x}$, with $U$ in joules and $x$ in meters. Determine the equilibrium position and whether it is stable or unstable.` + credit(10, "Problem 58"),
        parts: [num("Equilibrium position", "x_0", U.m, x0, { traps: [[A / B, "Set $dU/dx = 0$: $-2A/x^3 + B/x^2 = 0$."]] }), choice("This equilibrium is", ["stable", "unstable"], 0)],
        steps: [L([`F_x = -\\dfrac{dU}{dx} = 0\\;\\text{(equilibrium)}`, `\\dfrac{dU}{dx} = -\\dfrac{${2 * A}}{x^3} + \\dfrac{${B}}{x^2} = 0`, `x_0 = \\dfrac{${2 * A}}{${B}} = ${q(x0, U.m)}`]),
          S.say("Check the curvature:"), L([`\\dfrac{d^2U}{dx^2} = \\dfrac{${6 * A}}{x^4} - \\dfrac{${2 * B}}{x^3} = \\dfrac{${6 * A}}{x_0^4} - \\dfrac{${2 * B}}{x_0^3} = ${sf(6 * A / x0 ** 4 - 2 * B / x0 ** 3)}`]),
          S.say("Positive: $U$ is a minimum (a valley), so the equilibrium is stable. A small push away creates a force back toward $x_0$.")],
      };
    }
    const c = pick([1, 2]);   // U = x + c sin(2x) needs c ≥ 1/2
    const x1 = Math.acos(-1 / (2 * c)) / 2, x2 = Math.PI - x1;
    return {
      title: "Energy Graphs: Equilibrium From U(x)",
      intro: `A system has potential energy $U(x) = x + ${c === 1 ? "" : c}\\sin\\left((2\\text{ rad/m})x\\right)$, in joules with $x$ in meters, as a particle moves over $0 \\le x \\le \\pi$ m. Determine the two equilibrium positions in this range and whether each is stable or unstable.` + credit(10, "Problem 57"),
      parts: [num("Smaller equilibrium position", "x_1", U.m, x1), choice("Equilibrium at $x_1$ is", ["stable", "unstable"], 1), num("Larger equilibrium position", "x_2", U.m, x2), choice("Equilibrium at $x_2$ is", ["stable", "unstable"], 0)],
      steps: [L([`F_x = -\\dfrac{dU}{dx} = 0\\;\\text{(equilibrium)}`, `\\dfrac{dU}{dx} = 1 + ${2 * c}\\cos(2x) = 0`, `\\cos(2x) = -\\dfrac{1}{${2 * c}}`, `2x = ${sf(2 * x1)} \\text{ or } ${sf(2 * x2)}\\text{ rad}`, `x_1 = ${q(x1, U.m)}`, `x_2 = ${q(x2, U.m)}`]),
        S.say("Curvature: $\\dfrac{d^2U}{dx^2} = -" + 4 * c + "\\sin(2x)$."), L([`x_1:\\; -${4 * c}\\sin(${sf(2 * x1)}) = ${sf(-4 * c * Math.sin(2 * x1))} < 0 \\Rightarrow \\text{hill: unstable}`, `x_2:\\; -${4 * c}\\sin(${sf(2 * x2)}) = ${sf(-4 * c * Math.sin(2 * x2))} > 0 \\Rightarrow \\text{valley: stable}`])],
    };
  }

  // =====================================================================
  // 3.8 Conservation of energy
  // =====================================================================

  // Ch. 10 Ex. 6–11; CQ 3: slides, ramps and pendulums with negligible friction
  function frictionless() {
    const v = pick(["slide", "pipe", "ramp", "pend", "valley"]);
    if (v === "slide") {
      const m = pick([25, 30, 35]), vv = pick([4.0, 4.5, 5.0, 6.0]), n = pick([2, 3]);
      const h = vv * vv / (2 * G);
      return { title: "Conservation: Playground Slide", intro: `How tall must a playground slide with negligible friction be for a ${m} kg child starting from rest to reach the bottom at ${sf(vv)} m/s? How tall must it be for the child to go ${n} times as fast?` + credit(10, "Exercise 6, Conceptual Question 3"),
        parts: [num("Height", "h", U.m, h), num(`Height for ${n} times the speed`, "h'", U.m, h * n * n, { traps: [[h * n, "Speed depends on $\\sqrt{h}$: the height must grow by $" + n + "^2$."]] })],
        steps: [L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv^2`, `h = \\dfrac{v^2}{2g} = \\dfrac{(${sf(vv)})^2}{2(10)} = ${q(h, U.m)}`]), S.say(`The mass cancels. $h \\propto v^2$, so ${n} times the speed needs ${n * n} times the height: ${sf(h * n * n)} m.`)] };
    }
    if (v === "pipe") {
      const R = pick([2.5, 3.0, 3.5]), m = pick([50, 55, 60]);
      const vv = Math.sqrt(2 * G * R);
      return { title: "Conservation: Quarter-Pipe", intro: `A ${m} kg skateboarder rolls toward a quarter-pipe ramp (a quarter circle of radius ${sf(R)} m). Ignoring friction, what speed at the bottom will just get them to the top edge?` + credit(10, "Exercise 7"),
        parts: [num("Speed at the bottom", "v", U.ms, vv)], steps: [S.say(`The top edge is one radius, ${sf(R)} m, above the bottom. Skater–Earth system:`), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = mgR`, `v = \\sqrt{2gR} = \\sqrt{2(10)(${sf(R)})} = ${q(vv, U.ms)}`])] };
    }
    if (v === "ramp") {
      const Lr = pick([2.0, 3.0, 4.0]), th = pick([15, 20, 30]), m = pick([100, 150]);
      const vv = Math.sqrt(2 * G * Lr * sind(th));
      return { title: "Conservation: Up a Ramp", intro: `What minimum speed does a ${m} g puck need to reach the top of a ${sf(Lr)}-m-long ramp inclined at ${th}°, with negligible friction?` + credit(10, "Exercise 8"),
        parts: [num("Minimum speed", "v", U.ms, vv, { traps: [[Math.sqrt(2 * G * Lr), "The puck rises $L\\sin\\theta$, not $L$."]] })],
        steps: [S.say("Puck–Earth system, no outside work. The puck just reaches the top with zero speed:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 + 0 = 0 + mgh`]),
          S.say("Going $L$ along the ramp, the puck rises $h = L\\sin\\theta$:"), L([`\\tfrac{1}{2}mv^2 = mgL\\sin\\theta`, `v = \\sqrt{2gL\\sin\\theta}`, `v = \\sqrt{2(10)(${sf(Lr)})\\sin ${th}^\\circ}`, `v = ${q(vv, U.ms)}`])] };
    }
    if (v === "pend") {
      const Ls = pick([0.75, 1.5, 3.0]), th = pick([30, 45, 60]);
      const vv = Math.sqrt(2 * G * Ls * (1 - cosd(th)));
      return { title: "Conservation: Pendulum or Swing", intro: `A pendulum of length ${sf(Ls)} m is pulled ${th}° to one side and released from rest. Calculate its speed at the lowest point.` + credit(10, "Exercises 9 and 10"),
        parts: [num("Speed at the bottom", "v", U.ms, vv, { traps: [[Math.sqrt(2 * G * Ls * sind(th)), "The height drop is $L(1 - \\cos\\theta)$."]] })],
        steps: [S.say("Ball–Earth system: the string does no work (it is perpendicular to the motion). Put $U_g = 0$ at the lowest point:"), L([`K_i + U_i = K_f + U_f`, `0 + mgh = \\tfrac{1}{2}mv^2 + 0`]),
          S.say("The ball starts $L\\cos\\theta$ below the pivot and ends $L$ below it, so it drops $h = L - L\\cos\\theta$:"),
          L([`h = L(1 - \\cos\\theta)`, `h = ${sf(Ls)}(1 - \\cos ${th}^\\circ)`, `h = ${sf(Ls * (1 - cosd(th)))}\\text{ m}`, `v = \\sqrt{2gh} = \\sqrt{2(10)(${sf(Ls * (1 - cosd(th)))})}`, `v = ${q(vv, U.ms)}`])] };
    }
    const vi = pick([12, 14, 16]), h1 = pick([10, 12]), h2 = pick([13, 15, 16]);
    const vv = Math.sqrt(vi * vi - 2 * G * (h2 - h1));
    return { title: "Conservation: Coast Through a Valley", intro: `A car moving at ${vi} m/s runs out of gas ${h1} m above the bottom of a valley and coasts, with negligible friction, down and up the other side to a gas station ${h2} m above the bottom. Calculate its speed at the gas station.` + credit(10, "Exercise 11"),
      parts: [num("Speed at the station", "v", U.ms, vv)],
      steps: [S.say("Only the start and end heights matter, not the valley's shape:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_i^2 + mgh_1 = \\tfrac{1}{2}mv^2 + mgh_2`, `v = \\sqrt{v_i^2 - 2g(h_2 - h_1)} = \\sqrt{${vi}^2 - 2(10)(${h2 - h1})}`, `v = ${q(vv, U.ms)}`])] };
  }

  // Ch. 10 Ex. 13; CQ 4: projectiles and energy
  function projectileEnergy() {
    const v0 = pick([40, 60, 80]), th = pick([20, 30, 45]), h = pick([10, 15, 20]);
    const vv = Math.sqrt(v0 * v0 + 2 * G * h);
    return {
      title: "Conservation: Projectile Speed",
      intro: `A cannon on top of a ${h}-m-high wall fires a ball at ${v0} m/s at ${th}° above the horizontal. Ignoring air resistance, calculate the ball's speed when it hits the level ground below.` + credit(10, "Exercise 13, Conceptual Question 4"),
      parts: [num("Impact speed", "v", U.ms, vv),
        mc("A second ball is fired at the same speed straight down. Compared with the first ball, it hits the ground", ["at the same speed", "faster", "slower", "at a speed that depends on its mass"], ["Same starting kinetic energy, same drop: same final kinetic energy. Direction doesn't matter.", "Its velocity points down, but energy doesn't care about direction.", "Both start with the same kinetic energy.", "The mass cancels."])],
      steps: [S.say("Ball–Earth system with no outside work. The launch angle doesn't matter:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_0^2 + mgh = \\tfrac{1}{2}mv^2`, `v = \\sqrt{v_0^2 + 2gh} = \\sqrt{${v0}^2 + 2(10)(${h})}`, `v = ${q(vv, U.ms)}`])],
    };
  }

  // Ch. 10 Problems 41, 45; Challenge 74: vertical circles
  function verticalCircle() {
    const v = pick(["pipe", "loop", "dome"]);
    if (v === "pipe") {
      let d, vb;   // keep v_top² ≥ g r (r = d/2) so the cube stays on the wall all the way over the top
      do { d = pick([0.20, 0.30, 0.40]); vb = pick([3.0, 3.5, 4.0]); } while (vb * vb - 2 * G * d < G * d / 2);
      const vt = Math.sqrt(vb * vb - 2 * G * d);
      return { title: "Conservation: Around a Vertical Pipe", intro: `An ice cube slides without friction around the inside of a vertical circular pipe ${sf(d * 100)} cm in diameter. Its speed at the bottom is ${sf(vb)} m/s. Calculate its speed at the top.` + credit(10, "Problem 41"),
        parts: [num("Speed at the top", "v_{top}", U.ms, vt, { traps: [[Math.sqrt(vb * vb - G * d), "The top is a full diameter above the bottom."]] })],
        steps: [L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_b^2 = \\tfrac{1}{2}mv_{top}^2 + mg(2r)`, `v_{top} = \\sqrt{(${sf(vb)})^2 - 2(10)(${sf(d)})}`, `v_{top} = ${q(vt, U.ms)}`])] };
    }
    if (v === "loop") {
      const R = pick([0.20, 0.30, 0.50, 1.0]);
      return { title: "Conservation: Loop-the-Loop", intro: `A block slides down a track with negligible friction into a vertical loop of radius ${sf(R)} m. From what minimum height above the bottom of the loop must it start from rest to go around without leaving the track?` + credit(10, "Problem 45"),
        parts: [num("Minimum starting height", "h", U.m, 2.5 * R, { traps: [[2 * R, "At the top the block still needs speed: $v^2 = gR$."]] })],
        steps: [S.say("At the top, the least speed is when gravity alone supplies the centripetal force (Unit 2): $mg = mv^2/R$, so $v^2 = gR$."), L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv^2 + mg(2R)`, `gh = \\tfrac{1}{2}gR + 2gR`, `h = \\tfrac{5}{2}R = ${q(2.5 * R, U.m)}`])] };
    }
    const R = pick([5, 8, 10]);
    const ph = Math.acos(2 / 3) / D2R, vv = Math.sqrt(G * R * 2 / 3);
    return { title: "Conservation: Sled on a Dome", intro: `A sled starts from rest at the top of a hemispherical hill with negligible friction of radius ${R} m and slides down. At what angle from the top does it leave the surface, and how fast is it moving then?` + credit(10, "Challenge Problem 74"),
      parts: [num("Angle from vertical", "\\phi", U.deg, ph), num("Speed", "v", U.ms, vv)],
      steps: [S.say("Energy: after turning through $\\phi$ the sled has dropped $R(1 - \\cos\\phi)$, so $v^2 = 2gR(1 - \\cos\\phi)$."),
        S.say("Forces (Unit 2): it leaves when $F_N = 0$, so the radial part of gravity alone supplies the centripetal force: $mg\\cos\\phi = mv^2/R$."),
        L([`g R\\cos\\phi = 2gR(1 - \\cos\\phi)`, `\\cos\\phi = \\tfrac{2}{3}`, `\\phi = ${q(ph, U.deg)}`, `v = \\sqrt{gR\\cos\\phi} = \\sqrt{(10)(${R})(\\tfrac{2}{3})} = ${q(vv, U.ms)}`])] };
  }

  // Ch. 10 Problem 46; Challenge 71, 72: falling onto springs (quadratic in the compression)
  function springCatch() {
    const v = pick(["safe", "ramp", "bungee"]);
    if (v === "safe") {
      const m = pick([500, 1000, 1500]), h = pick([1.0, 2.0, 3.0]), x = pick([0.40, 0.50, 0.60]);
      const k = 2 * m * G * (h + x) / (x * x);
      return { title: "Conservation: Safe Falls on a Spring", intro: `A ${m} kg safe falls from rest ${sf(h)} m above the top of a heavy-duty spring. It compresses the spring ${sf(x * 100)} cm before stopping. Calculate the spring constant.` + credit(10, "Problem 46"),
        parts: [num("Spring constant", "k", UU.Nm, k, { traps: [[2 * m * G * h / (x * x), "The safe keeps falling while it compresses the spring: it drops $h + x$ in all."]] })],
        steps: [S.say("Safe–spring–Earth system, from release to the lowest point (both at rest). Put $U_g = 0$ at the lowest point:"), L([`K_i + U_i = K_f + U_f`, `mg(h + x) = \\tfrac{1}{2}kx^2`, `k = \\dfrac{2mg(h + x)}{x^2} = \\dfrac{2(${m})(10)(${sf(h + x)})}{(${sf(x)})^2}`, `k = ${q(k, UU.Nm)}`])] };
    }
    if (v === "ramp") {
      const m = pick([5, 10]), d = pick([2.0, 4.0]), th = 30, k = pick([250, 400, 500]);
      const a = 0.5 * k, b = -m * G * sind(th), c = -m * G * sind(th) * d;
      const x = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a), xv = m * G * sind(th) / k;
      return { title: "Conservation: Box Slides Into a Spring", diagram: incline(th, { label: "m", spring: 0.28 }),
        intro: `A ${m} kg box starts from rest and slides ${sf(d)} m down a ${th}° ramp with negligible friction before it hits a spring ($k = ${k}$ N/m) lying along the ramp.` + credit(10, "Challenge Problem 72"),
        parts: [num("Maximum compression", "x", U.m, x), num("Compression when the box is fastest", "x", U.m, xv, { traps: [[0, "The box keeps speeding up after it touches the spring, until the net force is zero."]] })],
        steps: [S.part(0, "Maximum compression"), S.say("From release to the lowest point the box drops $(d + x)\\sin\\theta$:"),
          L([`K_i + U_i = K_f + U_f`, `mg(d + x)\\sin\\theta = \\tfrac{1}{2}kx^2`, `${sf(a)}x^2 - ${sf(-b)}x - ${sf(-c)} = 0`, `x = ${q(x, U.m)}`]),
          S.part(1, "Fastest"), S.say("It speeds up while the spring force is less than the component of gravity down the ramp, and is fastest where they balance:"), L([`kx = mg\\sin\\theta`, `x = \\dfrac{(${m})(10)\\sin 30^\\circ}{${k}} = ${q(xv, U.m)}`])] };
    }
    let H, Lc, k, m, a, b, c, x;
    do {   // the lowest point must stay well above the water (at least 5 m)
      H = pick([60, 80, 100]); Lc = pick([20, 30]); k = pick([40, 50, 60]); m = pick([60, 70, 80]);
      a = 0.5 * k; b = -m * G; c = -m * G * Lc; x = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
    } while (H - Lc - x < 5);
    return { title: "Conservation: Bungee Jump", intro: `You step off a bridge ${H} m above a river with a ${Lc}-m-long bungee cord that acts like a spring with $k = ${k}$ N/m. Your mass is ${m} kg. Calculate how far above the water you are at the lowest point.` + credit(10, "Challenge Problem 71"),
      parts: [num("Height above the water", "y", U.m, H - Lc - x)],
      steps: [S.say(`You fall freely for ${Lc} m, then the cord stretches by $x$. From rest to rest:`), L([`K_i + U_i = K_f + U_f`, `mg(${Lc} + x) = \\tfrac{1}{2}kx^2`, `${sf(a)}x^2 - ${sf(-b)}x - ${sf(-c)} = 0`, `x = ${sf(x)}\\text{ m}`, `y = H - L - x`, `y = ${H} - ${Lc} - ${sf(x)}`, `y = ${q(H - Lc - x, U.m)}`])] };
  }

  // Ch. 10 Problems 42, 51, 53, 54: spring launches up a slope, with and without friction
  function springSlope() {
    const m = pick([0.050, 0.10, 2.0]), k = m < 1 ? pick([25, 40]) : pick([400, 500]), x = m < 1 ? pick([0.10, 0.08]) : pick([0.30, 0.25]), th = pick([20, 30]), mu = pick([0.15, 0.20]);
    const Us = 0.5 * k * x * x, d0 = Us / (m * G * sind(th)), d1 = Us / (m * G * (sind(th) + mu * cosd(th)));
    const mass = m < 1 ? `a ${sf(m * 1000)} g` : `a ${sf(m)} kg`;   // 2.0 kg, not "2000 g"
    return {
      title: "Conservation: Spring Launch Up a Slope",
      diagram: incline(th, { label: "", spring: 0.368 }),
      intro: `A spring ($k = ${k}$ N/m) at the bottom of a ${th}° slope is compressed ${sf(x * 100)} cm and launches ${mass} cube up the slope. Measure distances along the slope from the release point, and treat the spring as fully extended right at release.<br>(a) With negligible friction, how far up the slope does the cube go?<br>(b) A different ${mass} cube has $\\mu_k = ${sf(mu)}$ with the slope. How far does it go?` + credit(10, "Problems 42, 51, 53 and 54"),
      parts: [num("(a) Distance along the slope", "d", U.m, d0), num("(b) Distance with friction", "d", U.m, d1, { traps: [[Us / (m * G * (sind(th) + mu)), "Friction is $\\mu_k F_N$ with $F_N = mg\\cos\\theta$."]] })],
      steps: [
        S.part(0, "No friction"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}kx^2 = mgd\\sin\\theta`, `d = \\dfrac{${sf(Us)}}{(${sf(m)})(10)\\sin ${th}^\\circ} = ${q(d0, U.m)}`]),
        S.part(1, "With friction"), S.say("Friction takes $\\mu_k mg\\cos\\theta\\,d$ out of the system as thermal energy:"),
        L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}kx^2 = mgd\\sin\\theta + \\mu_k mg\\cos\\theta\\,d`, `d = \\dfrac{${sf(Us)}}{(${sf(m)})(10)(\\sin ${th}^\\circ + ${sf(mu)}\\cos ${th}^\\circ)} = ${q(d1, U.m)}`]),
      ],
    };
  }

  // Ch. 10 Problems 48, 49, 50, 56; Ex. 40: energy with friction and other outside forces
  function energyFriction() {
    const v = pick(["rough", "truck", "wind", "calc", "cable"]);
    if (v === "rough") {
      const k = pick([100, 200]), x = pick([0.20, 0.30]), m = pick([2.0, 2.5]), mu = pick([0.10, 0.15]);
      const d = 0.5 * k * x * x / (mu * m * G);
      return { title: "Energy: Spring Then a Rough Patch", intro: `A spring ($k = ${k}$ N/m) compressed ${sf(x * 100)} cm launches a ${sf(m)} kg box across a floor with negligible friction. Farther on, the floor becomes rough ($\\mu_k = ${sf(mu)}$). How far does the box slide on the rough part?` + credit(10, "Problem 49"),
        parts: [num("Distance on the rough floor", "d", U.m, d)], steps: [L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}kx^2 - \\mu_k mgd = 0`, `d = \\dfrac{\\tfrac{1}{2}(${k})(${sf(x)})^2}{(${sf(mu)})(${sf(m)})(10)} = ${q(d, U.m)}`])] };
    }
    if (v === "truck") {
      const th = pick([5, 6, 8]), mu = pick([0.30, 0.40]), vv = pick([30, 35]);
      const d = vv * vv / (2 * G * (sind(th) + mu * cosd(th)));
      return { title: "Energy: Runaway Truck Ramp", intro: `A gravel ramp slopes upward at ${th}°, and the rolling friction coefficient in the gravel is ${sf(mu)}. A truck with failed brakes enters it at ${vv} m/s. How long must the ramp be to stop the truck?` + credit(10, "Problem 50"),
        parts: [num("Ramp length", "d", U.m, d)], steps: [S.say("Gravity and friction both take kinetic energy away as the truck climbs $d$ along the ramp. The mass cancels:"), L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}mv^2 = mgd\\sin\\theta + \\mu mg\\cos\\theta\\,d`, `d = \\dfrac{v^2}{2g(\\sin\\theta + \\mu\\cos\\theta)} = \\dfrac{${vv}^2}{2(10)(\\sin ${th}^\\circ + ${sf(mu)}\\cos ${th}^\\circ)}`, `d = ${q(d, U.m)}`])] };
    }
    if (v === "wind") {
      const m = pick([60, 75]), h = pick([30, 50]), th = pick([20, 25]), F = pick([100, 150, 200]);
      const W = -F * h / Math.tan(th * D2R), vv = Math.sqrt(2 * (m * G * h + W) / m);
      return { title: "Energy: Skier in a Headwind", intro: `Mr. White (${m} kg) skis from rest down a ${h}-m-high, ${th}° slope with negligible friction. A headwind pushes on him with a horizontal force of ${F} N. Using work and energy, calculate his speed at the bottom.` + credit(10, "Problem 48"),
        parts: [num("Work done by the wind", "W_{wind}", U.J, W), num("Speed at the bottom", "v", U.ms, vv)],
        steps: [S.say("The slope's horizontal length is $h/\\tan\\theta$, and the wind pushes opposite that horizontal motion:"), L([`W_{wind} = -F\\dfrac{h}{\\tan\\theta} = -(${F})\\dfrac{${h}}{\\tan ${th}^\\circ} = ${q(W, U.J)}`]),
          L([`K_i + U_i + W_{ext} = K_f + U_f`, `mgh + W_{wind} = \\tfrac{1}{2}mv^2`, `(${m})(10)(${h}) ${sf(W)} = \\tfrac{1}{2}(${m})v^2`, `v = ${q(vv, U.ms)}`])] };
    }
    if (v === "calc") {
      const m = pick([2.0, 2.6]), a = pick([20, 24]), b = pick([4, 5]), mu = pick([0.20, 0.25]), x = 4.0;
      const W = a * x - b * x * x / 2 - mu * m * G * x, vv = Math.sqrt(2 * W / m);
      return { title: "Energy: Variable Pull With Friction", intro: `A ${sf(m)} kg block starts at rest at $x = 0$ on a rough floor ($\\mu_k = ${sf(mu)}$). A horizontal rope pulls it with $F = (${a} - ${b}x)$ N, with $x$ in meters. Calculate its speed at $x = 4.0$ m.` + credit(10, "Problem 56"),
        parts: [num("Speed at $x = 4.0$ m", "v", U.ms, vv)],
        steps: [S.say("Work–energy theorem for the block. Gravity and the normal force do no work:"), L([`W_{net} = \\Delta K`, `W_{rope} + W_f = \\tfrac{1}{2}mv^2 - 0`]),
          S.say("The rope's force changes with $x$, so integrate:"), L([`W_{rope} = \\displaystyle\\int_0^{4} (${a} - ${b}x)\\,dx`, `W_{rope} = ${a}(4) - \\tfrac{${b}}{2}(4)^2`, `W_{rope} = ${sf(a * 4 - b * 8)}\\text{ J}`]),
          S.say("The floor is level, so $F_N = mg$ and friction is constant:"), L([`W_f = -\\mu_k F_N x = -\\mu_k mgx`, `W_f = -(${sf(mu)})(${sf(m)})(10)(4.0)`, `W_f = ${sf(-mu * m * G * 4)}\\text{ J}`]),
          L([`\\tfrac{1}{2}(${sf(m)})v^2 = ${sf(a * 4 - b * 8)} ${sf(-mu * m * G * 4).replace("-", "- ")}`, `v = \\sqrt{\\dfrac{2(${sf(W)})}{${sf(m)}}}`, `v = ${q(vv, U.ms)}`])] };
    }
    const T = pick([20, 24, 30]), m = pick([1.5, 2.0]), h = pick([2.0, 3.0]);
    const vv = Math.sqrt(2 * (T - m * G) * h / m);
    return { title: "Energy: Cable Lifts a Block", intro: `A cable with ${T} N of tension pulls straight up on a ${sf(m)} kg block that starts at rest. Using work and energy, calculate the block's speed after it has risen ${sf(h)} m.` + credit(10, "Exercise 40"),
      parts: [num("Speed", "v", U.ms, vv)], steps: [S.say("Block–Earth system: the cable does outside work $Th$, and the system gains kinetic and potential energy:"), L([`K_i + U_i + W_{ext} = K_f + U_f`, `Th = \\tfrac{1}{2}mv^2 + mgh`, `v = \\sqrt{\\dfrac{2(T - mg)h}{m}} = ${q(vv, U.ms)}`])] };
  }

  // Ch. 10 Problem 52: block on a table pulled by a hanging mass
  function tableHanging() {
    const M = pick([2.0, 3.0, 4.0]), m = pick([1.0, 1.5, 2.0]), h = pick([0.50, 0.80, 1.0]), mu = pick([0, 0.20, 0.25]);
    const vv = Math.sqrt(2 * G * h * (m - mu * M) / (M + m));
    if (!(m - mu * M > 0.2)) return tableHanging();
    return {
      title: "Conservation: Hanging Mass Pulls a Block",
      intro: `A ${sf(M)} kg block on a table is tied by a string over a light pulley with negligible friction to a ${sf(m)} kg hanging mass. ${mu ? `The coefficient of kinetic friction between the block and the table is ${sf(mu)}.` : "Friction on the table is negligible."} The system starts at rest with the hanging mass ${sf(h)} m above the floor. Using work and energy, calculate its speed just before it hits the floor.` + credit(10, "Problem 52"),
      parts: [num("Speed", "v", U.ms, vv, { traps: [[Math.sqrt(2 * G * h * (m - mu * M) / m), "Both objects move, so both have kinetic energy."]] })],
      steps: [S.say("Take both blocks, the string and Earth as the system. Only the hanging mass changes height; friction turns energy into thermal energy:"),
        L([`K_i + U_i - W_f = K_f + U_f`, `mgh = \\tfrac{1}{2}(M + m)v^2 + \\mu_k Mgh`, `v = \\sqrt{\\dfrac{2gh(m - \\mu_k M)}{M + m}} = \\sqrt{\\dfrac{2(10)(${sf(h)})(${sf(m)} - ${sf(mu)}(${sf(M)}))}{${sf(M + m)}}}`, `v = ${q(vv, U.ms)}`])],
    };
  }

  // Ch. 10 Problem 43: design a spring-launched coaster
  function coasterSpring() {
    const hill = pick([10, 12]), drop = pick([15, 18]), x = pick([2.0, 2.5]), M = pick([400, 450]), mlight = pick([300, 350]);
    const kmin = 2 * M * G * hill / (x * x), k = 1.1 * kmin;
    const vmax = Math.sqrt((k * x * x + 2 * mlight * G * (drop - hill)) / mlight);
    return {
      title: "Conservation: Spring-Launched Coaster",
      intro: `A coaster car is launched from rest at ground level by a spring compressed ${sf(x)} m. It climbs a ${hill}-m-high hill, then drops to the track's lowest point, ${drop} m below the top of the hill. A loaded car has a mass of at most ${M} kg. For safety, the spring constant is 10% larger than the least value that just gets a loaded car over the top. Ignore friction.` + credit(10, "Problem 43"),
      parts: [num("Spring constant to specify", "k", UU.Nm, k, { traps: [[kmin, "Add the 10% safety margin."]] }), num(`Greatest speed of a ${mlight} kg car`, "v_{max}", U.ms, vmax)],
      steps: [S.part(0, "Spring constant"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}k_{min}x^2 = Mg(${hill})`, `k_{min} = \\dfrac{2(${M})(10)(${hill})}{(${sf(x)})^2} = ${sf(kmin)}\\text{ N/m}`, `k = 1.1k_{min} = ${q(k, UU.Nm)}`]),
        S.part(1, "Greatest speed"), S.say(`The car is fastest at the lowest point, ${drop - hill} m below ground level:`), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}kx^2 + mg(${drop - hill}) = \\tfrac{1}{2}mv^2`, `v = ${q(vmax, U.ms)}`])],
    };
  }

  // Ch. 10 CQ 9–12; Ex. 1, 2, 37, 38, 39: energy bar charts and systems
  function barCharts() {
    let Ki, Ui, Kf, Uf, Eth, W;
    do { Ki = pick([0, 1, 2]); Ui = pick([0, 1, 2, 3]); Kf = pick([0, 1, 2, 3]); Uf = pick([0, 1, 2]); Eth = pick([0, 1, 2]); W = Kf + Uf + Eth - Ki - Ui; } while (Math.abs(W) > 2 || W === 0);
    const sub = (a, b) => `${a}<tspan dy="3" font-size="8">${b}</tspan>`;   // SVG text: real subscripts, all labels alike
    const bars = [[sub("K", "i"), Ki], [sub("U", "i"), Ui], ["W", null], "|", [sub("K", "f"), Kf], [sub("U", "f"), Uf], [sub("ΔE", "th"), Eth]];
    const cq = pick([
      ["A system's potential energy decreases while the system does work on its environment. Its kinetic energy", "can't tell without more information", ["increases", "decreases", "stays the same"], "Energy leaves as work ($W < 0$) while $U$ drops: the change in $K$ is $-\\Delta U + W$, which can have either sign."],
      ["A system's potential energy increases while its environment does positive work on it. Its kinetic energy", "can't tell without more information", ["increases", "decreases", "stays the same"], "Both changes are 'in' to the system's bookkeeping in opposite ways: $\\Delta K = W - \\Delta U$ can have either sign."],
      ["A compressed spring launches a block up an incline. Which system makes an energy analysis simplest?", "block, spring and Earth", ["block only", "block and spring", "block and Earth"], "Including the spring and Earth turns both forces into potential energies inside the system, so there is no outside work to calculate."],
    ]);
    return {
      title: "Energy Bar Charts and Systems",
      diagram: barChart(bars, 3, { min: 0 }),
      intro: `The energy bar chart shows a process for a system ($K_i + U_i + W = K_f + U_f + \\Delta E_{th}$). Each grid line is 1 J.` + credit(10, "Exercises 37, 38 and 39, Conceptual Questions 9 to 12"),
      parts: [num("Work done on the system by its environment", "W", U.J, W, { traps: [[-W, "W is positive when the environment puts energy into the system."]] }),
        choice(`Is energy transferred into the system or out of it?`, ["Into the system", "Out of the system"], W > 0 ? 0 : 1),
        mc(cq[0], [cq[1], ...cq[2]], [cq[3], "Not enough information is given to decide.", "Not enough information is given to decide.", "Not enough information is given to decide."].map((s, i) => i ? (cq[1].startsWith("block") ? "With the spring or Earth outside the system, their forces do outside work you must calculate." : s) : s))],
      steps: [S.part(0, "Read the bars"), L([`${Ki} + ${Ui} + W = ${Kf} + ${Uf} + ${Eth}`, `W = ${q(W, U.J)}`]),
        S.part(1, W > 0 ? "Into the system" : "Out of the system"), S.say(W > 0 ? "Positive work: the environment adds energy to the system." : "Negative work: the system gives energy to its environment."),
        S.part(2, cq[1]), S.say(cq[3])],
    };
  }

  // Ch. 10 Problem 47: experiment, find a mass from a linearized graph (spring launches a ball upward)
  function springLab() {
    const k = pick([800, 950, 1000]), m = pick([0.030, 0.040, 0.050, 0.060]);
    const xs = [2.0, 3.0, 4.0, 5.0], hs = xs.map(x => Math.round(k * (x / 100) ** 2 / (2 * m * G) * 100 * (1 + rnd(-0.04, 0.04, 3))));
    const X = xs.map(x => (x / 100) ** 2), Y = hs.map(h => h / 100), mx = X.reduce((a, b) => a + b) / 4, my = Y.reduce((a, b) => a + b) / 4;
    const slope = X.reduce((s, x, i) => s + (x - mx) * (Y[i] - my), 0) / X.reduce((s, x) => s + (x - mx) ** 2, 0), mfit = k / (2 * G * slope);
    return {
      title: "Lab: Mass From a Spring Launch",
      intro: `A spring with $k = ${k}$ N/m launches a ball straight up. Students vary the compression $x$ and measure the greatest height $h$ above the launch point:<br>&emsp;$x$ (cm): ${xs.map(x => sf(x)).join(", ")}<br>&emsp;$h$ (cm): ${hs.join(", ")}<br>Graph $h$ against $x^2$ (in SI units), draw a best-fit line, and use its slope to calculate the ball's mass.` + credit(10, "Problem 47"),
      parts: [num("Slope of $h$ vs. $x^2$", "\\text{slope}", "\\text{ m}^{-1}", slope, { tol: 0.08 }), num("Mass of the ball", "m", U.kg, mfit, { tol: 0.08 })],
      steps: [S.say("Energy: $\\tfrac{1}{2}kx^2 = mgh$, so $h = \\left(\\dfrac{k}{2mg}\\right)x^2$. A graph of $h$ vs. $x^2$ is a line through the origin with slope $\\dfrac{k}{2mg}$."),
        L([`x^2\\;(\\text{m}^2): ${X.map(x => sf(x)).join(",\\; ")}`, `h\\;(\\text{m}): ${Y.map(y => sf(y)).join(",\\; ")}`, `\\text{slope} \\approx ${sf(slope)}\\text{ m}^{-1}`, `m = \\dfrac{k}{2g(\\text{slope})} = \\dfrac{${k}}{2(10)(${sf(slope)})}`, `m = ${q(mfit, U.kg)}`]),
        S.say("Your slope can differ a little depending on your best-fit line; answers within about 8% count.")],
    };
  }

  // =====================================================================
  // 3.9 Power
  // =====================================================================

  // Ch. 9 Ex. 36, 38, 39, 41; Problem 60: average power and energy
  function powerAvg() {
    const v = pick(["elev", "dryer", "sprint", "climb"]);
    if (v === "elev") {
      const m = pick([800, 1000, 1200]), h = pick([50, 80, 100]), t = pick([40, 50, 60]);
      return { title: "Power: Lift an Elevator", intro: `A motor lifts ${an(m)} ${m} kg elevator ${h} m at constant speed in ${t} s. Calculate the work it does and its average power.` + credit(9, "Exercise 36"),
        parts: [num("Work done by the motor", "W", U.J, m * G * h), num("Average power", "P", UU.W, m * G * h / t)], steps: [L([`P_{avg} = \\dfrac{W}{\\Delta t}`, `W = mgh = (${m})(10)(${h}) = ${q(m * G * h, U.J)}`, `P = \\dfrac{W}{\\Delta t} = \\dfrac{${sf(m * G * h)}}{${t}} = ${q(m * G * h / t, UU.W)}`])] };
    }
    if (v === "dryer") {
      const P1 = pick([1.2, 1.5, 1.8]), t1 = pick([10, 15, 20]), P2 = pick([5, 10]), t2 = 24;
      const E1 = P1 * 1000 * t1 * 60, E2 = P2 * t2 * 3600;
      return { title: "Power: Which Uses More Energy?", intro: `A ${sf(P1)} kW hair dryer runs for ${t1} minutes. A ${P2} W night light runs for ${t2} hours. Calculate the energy each uses.` + credit(9, "Exercise 38"),
        parts: [num("Hair dryer", "E_1", U.J, E1), num("Night light", "E_2", U.J, E2), choice("Which uses more energy?", ["Hair dryer", "Night light"], E1 > E2 ? 0 : 1)],
        steps: [L([`E_1 = P\\Delta t = (${P1 * 1000})(${t1 * 60}) = ${q(E1, U.J)}`, `E_2 = (${P2})(${t2 * 3600}) = ${q(E2, U.J)}`])] };
    }
    if (v === "sprint") {
      const m1 = pick([60, 70]), v1 = pick([8, 10]), t1 = pick([2.5, 3.0]), m2 = pick([25, 30]), v2 = pick([18, 20]), t2 = pick([2.5, 3.0]);
      const P1 = 0.5 * m1 * v1 * v1 / t1, P2 = 0.5 * m2 * v2 * v2 / t2;
      return { title: "Power: Runner vs. Greyhound", intro: `A ${m1} kg sprinter goes from rest to ${v1} m/s in ${sf(t1)} s. A ${m2} kg greyhound goes from rest to ${v2} m/s in ${sf(t2)} s. Calculate the average power each delivers to its own kinetic energy.` + credit(9, "Exercise 41"),
        parts: [num("Sprinter", "P_1", UU.W, P1), num("Greyhound", "P_2", UU.W, P2)], steps: [L([`P_1 = \\dfrac{\\Delta K}{\\Delta t} = \\dfrac{\\tfrac{1}{2}(${m1})(${v1})^2}{${sf(t1)}} = ${q(P1, UU.W)}`, `P_2 = \\dfrac{\\tfrac{1}{2}(${m2})(${v2})^2}{${sf(t2)}} = ${q(P2, UU.W)}`])] };
    }
    const m = pick([90, 100]), mp = pick([30, 40]), h = pick([15, 20]), t = pick([45, 55, 60]);
    const P = (m + mp) * G * h / t;
    return { title: "Power: Climb With a Pack", intro: `Mr. Lehman (${m} kg) climbs a ${h}-m-high ladder carrying a ${mp} kg pack in ${t} s. Calculate the average power he delivers to raise himself and the pack.` + credit(9, "Problem 60"),
      parts: [num("Average power", "P", UU.W, P, { traps: [[m * G * h / t, "He lifts the pack too."]] })], steps: [S.say("He starts and ends at rest, so all the work he does goes into the gravitational energy of him, the pack and Earth:"),
        L([`K_i + U_i + W = K_f + U_f`, `W = (m + m_p)gh`, `W = (${m + mp})(10)(${h})`, `W = ${q((m + mp) * G * h, U.J)}`, `P_{avg} = \\dfrac{W}{\\Delta t}`, `P_{avg} = \\dfrac{${sf((m + mp) * G * h)}}{${t}}`, `P_{avg} = ${q(P, UU.W)}`])] };
  }

  // Ch. 9 Ex. 40; Problems 63, 66, 71: P = Fv
  function powerFv() {
    const v = pick(["sprint", "bale", "sled"]);
    if (v === "sprint") {
      // realistic start: the first 15–20 m of a race in 3–4 s, reaching 8–10 m/s (not 12–17 m/s)
      const m = pick([50, 60, 70]), [d, T] = pick([[15, 3.0], [16, 4.0], [18, 4.0], [20, 4.0]]), tq = pick([1.0, 2.0, 3.0]);
      const a = 2 * d / (T * T), F = m * a, P = F * a * tq;
      return { title: "Power: Accelerating Sprinter", intro: `A ${m} kg sprinter starts from rest and runs the first ${d} m of a race in ${sf(T)} s with constant acceleration. Calculate the net force on the sprinter and the power delivered at $t = ${sf(tq)}$ s.` + credit(9, "Exercise 40"),
        parts: [num("Net force", "F", U.N, F), num(`Power at $t = ${sf(tq)}$ s`, "P", UU.W, P, { traps: [[F * d / T, "That's the average power. Instantaneous power is $Fv$ at that moment."]] })],
        steps: [S.part(0, "Net force"), S.say("Starting from rest at $x_i = 0$:"), L([`x_f = \\tfrac{1}{2}at^2 + v_it + x_i`, `d = \\tfrac{1}{2}aT^2`, `a = \\dfrac{2d}{T^2}`, `a = \\dfrac{2(${d})}{(${sf(T)})^2}`, `a = ${sf(a)}\\text{ m/s}^2`, `\\Sigma F = ma`, `F = (${m})(${sf(a)})`, `F = ${q(F, U.N)}`]),
          S.part(1, "Power"), L([`v_f = at + v_i`, `v = (${sf(a)})(${sf(tq)})`, `v = ${sf(a * tq)}\\text{ m/s}`, `P = \\vec F\\cdot\\vec v = Fv`, `P = (${sf(F)})(${sf(a * tq)})`, `P = ${q(P, UU.W)}`]), S.say("With a constant force, the power grows as the speed grows.")] };
    }
    if (v === "bale") {
      const m = pick([150, 200]), th = pick([10, 15]), mu = pick([0.40, 0.45]), vk = pick([5.0, 6.0]);
      const vv = vk / 3.6, F = m * G * (sind(th) + mu * cosd(th)), P = F * vv;
      return { title: "Power: Drag a Bale Up a Hill", intro: `A tractor pulls a ${m} kg hay bale at a steady ${sf(vk)} km/h up a ${th}° slope. The rope is parallel to the slope, and $\\mu_k = ${sf(mu)}$. Calculate the power the tractor delivers to the bale.` + credit(9, "Problem 63"),
        parts: [num("Rope tension", "T", U.N, F), num("Power", "P", UU.W, P, { traps: [[F * vk, "Convert km/h to m/s."]] })],
        steps: [S.part(0, "Rope tension"), S.say("Constant speed, so the forces balance both across and along the slope:"),
          L([`\\Sigma F_\\perp = F_N - mg\\cos\\theta = 0`, `F_N = mg\\cos\\theta`, `\\Sigma F_\\parallel = T - mg\\sin\\theta - \\mu_k F_N = 0`, `T = mg\\sin\\theta + \\mu_k mg\\cos\\theta`, `T = (${m})(10)\\sin ${th}^\\circ + (${sf(mu)})(${m})(10)\\cos ${th}^\\circ`, `T = ${q(F, U.N)}`]),
          S.part(1, "Power"), L([`v = \\dfrac{${sf(vk)}}{3.6}`, `v = ${sf(vv)}\\text{ m/s}`, `P = \\vec F\\cdot\\vec v = Tv`, `P = (${sf(F)})(${sf(vv)})`, `P = ${q(P, UU.W)}`])] };
    }
    const m = pick([200, 220, 250]), mu = pick([0.08, 0.10]), vk = pick([12, 15]);
    const vv = vk / 3.6, P = mu * m * G * vv;
    return { title: "Power: Dog Sled at Cruising Speed", intro: `Phoebe and Ivy pull a ${m} kg sled at a steady ${vk} km/h across level snow. The coefficient of kinetic friction is ${sf(mu)}. Calculate the power the dogs deliver.` + credit(9, "Problem 66"),
      parts: [num("Power", "P", UU.W, P)], steps: [L([`\\Sigma F_x = F - \\mu_k mg = 0\\;\\text{(constant speed)}`, `F = \\mu_k mg = (${sf(mu)})(${m})(10) = ${sf(mu * m * G)}\\text{ N}`, `P = \\vec F\\cdot\\vec v = Fv`, `P = (${sf(mu * m * G)})(${sf(vv)}) = ${q(P, UU.W)}`])] };
  }

  // Ch. 10 Ex. 14; Ch. 9 Problem 61: hydroelectric power
  function hydro() {
    const h = pick([20, 25, 40]), eff = pick([0.75, 0.80, 0.90]), P = pick([20, 50, 80]);
    const rate = P * 1e6 / (eff * G * h);
    return {
      title: "Power: Hydroelectric Dam",
      intro: `At a dam, water falls ${h} m and turns a turbine. (a) Calculate the change in gravitational potential energy of 1.0 kg of water. (b) The dam converts ${sf(eff * 100)}% of the water's potential energy to electrical energy. How many kilograms of water must pass through the turbines each second to produce ${P} MW?` + credit("9 and 10", "Ch. 10 Exercise 14, Ch. 9 Problem 61"),
      parts: [num("(a) $\\Delta U_g$ for 1.0 kg", "\\Delta U_g", U.J, -G * h), num("(b) Mass per second", "\\dfrac{m}{t}", U.kgs, rate, { traps: [[P * 1e6 / (G * h), "Only " + sf(eff * 100) + "% of the energy becomes electricity."]] })],
      steps: [S.part(0, "One kilogram"), L([`\\Delta U_g = -mgh = -(1.0)(10)(${h}) = ${q(-G * h, U.J)}`]),
        S.part(1, "Mass flow"), L([`P = \\eta\\,\\dfrac{m}{t}\\,gh`, `\\dfrac{m}{t} = \\dfrac{${P}\\times 10^6}{(${sf(eff)})(10)(${h})} = ${q(rate, U.kgs)}`])],
    };
  }

  Object.assign(window.APC_PRACTICE3, {
    ugNearEarth, springEnergy, twoSprings, forceFromU, uFromFgraph, uGraphMotion, equilibria,
    frictionless, projectileEnergy, verticalCircle, springCatch, springSlope, energyFriction, tableHanging, coasterSpring, barCharts, springLab,
    powerAvg, powerFv, hydro,
  });
  window.APC_PRACTICE3._h.barChart = barChart;
})();
