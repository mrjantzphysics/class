// AP Physics C Unit 1 online practice: AP-style multiple choice (Riley 12-18), one mix per section.
// New items written for online practice (NOT the test-only MC bank, never official practice-exam items).
// One random item per page. Numbers change every time; every wrong choice is a named mistake,
// and every solution starts from a fundamental equation.
(function () {
  const H = window.APC_PRACTICE1 && window.APC_PRACTICE1._h;
  if (!H) return;
  const { sf, S, pick, shuffle, U, q, L, G, cosd, sind, D2R, UU, K, atan } = H;
  const $ = s => `$${s}$`;
  const mcq = (ask, opts) => {
    let a = opts.map((o, k) => ({ h: o[0], w: o[1], v: o[2], k }));
    a = a.every(o => typeof o.v === "number") ? a.sort((x, y) => x.v - y.v) : shuffle(a);
    return { type: "choice", ask, options: a.map(o => o.h), answer: a.findIndex(o => o.k === 0), why: a.map(o => o.w) };
  };
  const distinct = opts => new Set(opts.map(o => o[0])).size === opts.length;
  const it = (ask, opts, head, lines) => ({ ask, opts, head, lines });
  const say = t => ({ say: t });
  const body = lines => { const out = []; let buf = [];
    for (const l of lines) { if (typeof l === "string") buf.push(l); else { if (buf.length) out.push(L(buf)); buf = []; out.push(S.say(l.say)); } }
    if (buf.length) out.push(L(buf)); return out; };
  const set = (title, pool) => () => {
    let x = null;
    for (let round = 0; !x; round++) {
      if (round > 50) throw new Error(`MC set "${title}": no draw with distinct options`);
      for (const f of shuffle(pool)) { for (let t = 0; t < 20; t++) { const r = f(); if (distinct(r.opts)) { x = r; break; } } if (x) break; }
    }
    return { title: `AP-Style Multiple Choice: ${title}`, intro: `Choose the best answer. Use $g = 10$ m/s².`,
      parts: [mcq(x.ask, x.opts)], steps: [S.part(0, x.head), ...body(x.lines)] };
  };
  const nv = (v, u, why) => [$(q(v, u)), why, v];
  const tv = (html, why) => [html, why];
  const OK = "Correct.";

  // ---------------- 1.1 Vectors ----------------
  const mc11 = set("Scalars and Vectors", [
    () => { const a = pick([4, 6, 8]), th = pick([30, 37, 53]), D = 2 * a * sind(th);
      return it(`Vector $\\vec{A}$ has magnitude ${a} units and points ${th}° above the $+x$-axis. Vector $\\vec{B}$ has magnitude ${a} units and points ${th}° below the $+x$-axis. What is the magnitude of $\\vec{A} - \\vec{B}$?`,
        [nv(D, "\\text{ units}", OK), nv(0, "\\text{ units}", "Equal magnitudes don't cancel unless the vectors point the same way."), nv(2 * a * cosd(th), "\\text{ units}", "That is the magnitude of $\\vec{A} + \\vec{B}$: the $y$-components cancel in the sum, not the difference."), nv(2 * a, "\\text{ units}", "That would need the vectors to point exactly opposite ways.")],
        "Subtract components", [`D_x = A_x - B_x = ${a}\\cos ${th}^\\circ - ${a}\\cos(-${th}^\\circ) = 0`, `D_y = A_y - B_y = ${a}\\sin ${th}^\\circ - ${a}\\sin(-${th}^\\circ)`, `D_y = 2(${a})\\sin ${th}^\\circ`, `|\\vec{A} - \\vec{B}| = ${sf(D)}\\text{ units}`]); },
    () => { const [x, y] = pick([[3, 4], [6, 8], [5, 12], [8, 6]]), M = Math.hypot(x, y), th = atan(y, x);
      return it(`An object's displacement is $\\Delta\\vec{r} = (${x}\\hat{\\imath} - ${y}\\hat{\\jmath})$ m. Which correctly describes it?`,
        [tv(`${sf(M)} m, ${sf(th)}° below the $+x$-axis`, OK), tv(`${sf(M)} m, ${sf(90 - th)}° below the $+x$-axis`, "That angle is measured from the $y$-axis: $\\tan\\theta = |A_y|/|A_x|$ gives the angle from the $x$-axis."), tv(`${x + y} m, ${sf(th)}° below the $+x$-axis`, "Components add like the sides of a right triangle, not like numbers."), tv(`${sf(M)} m, ${sf(th)}° above the $+x$-axis`, "The $y$-component is negative, so it points below the axis.")],
        "Magnitude and direction", [`|\\Delta\\vec{r}| = \\sqrt{\\Delta x^2 + \\Delta y^2} = \\sqrt{(${x})^2 + (-${y})^2} = ${q(M, U.m)}`, `\\tan\\theta = \\dfrac{|\\Delta y|}{|\\Delta x|}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${y}}{${x}}\\right) = ${sf(th)}^\\circ`, say("The $y$-component is negative and the $x$-component positive, so the vector points below the $+x$-axis.")]); },
    () => { const [a, b] = pick([[3, 5], [4, 7], [2, 6], [5, 8]]);
      return it(`Two vectors have magnitudes ${a} units and ${b} units. Which of the following could NOT be the magnitude of their sum?`,
        [tv(`${a + b + 1} units`, OK), tv(`${b - a} units`, `That happens when they point opposite ways: ${b} − ${a} = ${b - a}.`), tv(`${b} units`, `Any value from ${b - a} to ${a + b} is possible, so ${b} works for some angle.`), tv(`${a + b} units`, `That happens when they point the same way.`)],
        "Range of the sum", [say(`The sum is largest when the vectors point the same way and smallest when they point opposite ways.`), `|\\vec{A} + \\vec{B}|_{max} = ${a} + ${b} = ${a + b}`, `|\\vec{A} + \\vec{B}|_{min} = ${b} - ${a} = ${b - a}`, say(`${a + b + 1} units is outside that range.`)]); },
    () => { const F = pick([10, 20, 40]), th = pick([120, 135, 150]), Fx = F * cosd(th);
      return it(`A ${F} N force points ${th}° counterclockwise from the $+x$-axis. What is its $x$-component?`,
        [nv(Fx, U.N, OK), nv(-Fx, U.N, "The force points into the second quadrant, so its $x$-component is negative."), nv(F * sind(th), U.N, "That is the $y$-component: the $x$-component uses $\\cos\\theta$."), nv(F, U.N, "A component is never larger than the vector, and here only part of the force points along $x$.")],
        "Component", [`F_x = F\\cos\\theta`, `F_x = (${F})\\cos ${th}^\\circ`, `F_x = ${q(Fx, U.N)}`]); },
    () => { const [x, y, z] = pick([[2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7]]), M = Math.sqrt(x * x + y * y + z * z);
      return it(`A drone's displacement is $(${x}\\hat{\\imath} - ${y}\\hat{\\jmath} + ${z}\\hat{k})$ m. What is its magnitude?`,
        [nv(M, U.m, OK), nv(x - y + z, U.m, "Components don't add like numbers."), nv(Math.hypot(x, z), U.m, "Include the $y$-component too, even though it's negative: it's squared."), nv(x + y + z, U.m, "Components combine as a square root of the sum of squares.")],
        "Magnitude", [`|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}`, `|\\vec{r}| = \\sqrt{(${x})^2 + (-${y})^2 + (${z})^2}`, `|\\vec{r}| = ${q(M, U.m)}`]); },
    () => { const [a, b, c, d] = [pick([2, 3]), pick([1, 4]), pick([-1, 1]), pick([2, 3])], Rx = 2 * a - c, Ry = 2 * b - d, M = Math.hypot(Rx, Ry);
      return it(`$\\vec{A} = (${a}\\hat{\\imath} + ${b}\\hat{\\jmath})$ m and $\\vec{B} = (${c}\\hat{\\imath} + ${d}\\hat{\\jmath})$ m. What is the magnitude of $2\\vec{A} - \\vec{B}$?`,
        [nv(M, U.m, OK), nv(Math.hypot(2 * a + c, 2 * b + d), U.m, "That is $2\\vec{A} + \\vec{B}$."), nv(Math.hypot(a - c, b - d), U.m, "Multiply $\\vec{A}$ by 2 first."), nv(Math.abs(Rx) + Math.abs(Ry), U.m, "Combine the components with the Pythagorean theorem.")],
        "Combine components", [`R_x = 2A_x - B_x = 2(${a}) - (${c}) = ${Rx}`, `R_y = 2A_y - B_y = 2(${b}) - ${d} = ${Ry}`, `|\\vec{R}| = \\sqrt{(${Rx})^2 + (${Ry})^2}`, `|\\vec{R}| = ${q(M, U.m)}`]); },
  ]);

  // ---------------- 1.2 Displacement, velocity, acceleration ----------------
  const mc12 = set("Displacement, Velocity, and Acceleration", [
    () => { const [al, be] = pick([[2, 6], [1, 12], [2, 24], [3, 9]]), t = Math.sqrt(be / (3 * al));
      return it(`An object moves along the $x$-axis with $x(t) = \\alpha t^3 - \\beta t$, where $\\alpha = ${al}$ m/s³ and $\\beta = ${be}$ m/s. At what time $t > 0$ is it momentarily at rest?`,
        [nv(t, U.s, OK), nv(Math.sqrt(be / al), U.s, "That is when $x = 0$, not when $v = 0$."), nv(be / (3 * al), U.s, "Take the square root: $t^2 = \\beta/(3\\alpha)$."), nv(Math.sqrt(be / (2 * al)), U.s, "The derivative of $\\alpha t^3$ is $3\\alpha t^2$, not $2\\alpha t^2$.")],
        "At rest", [`v = \\dfrac{dx}{dt}`, `v = 3\\alpha t^2 - \\beta`, `0 = ${3 * al}t^2 - ${be}`, `t = \\sqrt{\\dfrac{${be}}{${3 * al}}}`, `t = ${q(t, U.s)}`]); },
    () => { const [ga, v0, T] = pick([[6, -3, 2], [6, -12, 3], [4, -8, 3], [2, -4, 3]]), x = v0 * T + ga * T ** 3 / 6;
      return it(`An object moves along the $x$-axis with $a = \\gamma t$, where $\\gamma = ${ga}$ m/s³. At $t = 0$ it is at $x = 0$ with velocity ${v0} m/s. What is its position at $t = ${T}$ s?`,
        [nv(x, U.m, OK), nv(ga * T ** 3 / 6, U.m, "Include the starting velocity's contribution, $v_iT$."), nv(v0 * T + ga * T ** 3 / 2, U.m, "Integrate twice: $\\int \\tfrac{1}{2}\\gamma t^2\\,dt = \\tfrac{1}{6}\\gamma t^3$."), nv(v0 * T + ga * T * T / 2, U.m, "The acceleration isn't constant, so $\\tfrac{1}{2}at^2$ doesn't apply.")],
        "Integrate twice", [`v = v_i + \\displaystyle\\int_0^t a\\,dt = ${v0} + ${ga / 2}t^2`, `x = x_i + \\displaystyle\\int_0^t v\\,dt = ${v0}t + ${sf(ga / 6)}t^3`, `x = ${v0}(${T}) + ${sf(ga / 6)}(${T})^3`, `x = ${q(x, U.m)}`]); },
    () => { const [v1, v2] = pick([[15, 20], [6, 8], [12, 16], [9, 12]]), dt = pick([2, 4, 5]), a = Math.hypot(v1, v2) / dt;
      return it(`A car drives north at ${v1} m/s. ${dt} s later it drives east at ${v2} m/s. What is the magnitude of its average acceleration?`,
        [nv(a, U.ms2, OK), nv((v2 - v1) / dt, U.ms2, "Velocity is a vector; subtract the vectors, not the speeds."), nv((v1 + v2) / dt, U.ms2, "The velocities are perpendicular, so $|\\Delta\\vec{v}|$ comes from the Pythagorean theorem."), nv(v2 / dt, U.ms2, "Subtract the initial velocity too.")],
        "Average acceleration", [`\\vec{a}_{avg} = \\dfrac{\\Delta\\vec{v}}{\\Delta t} = \\dfrac{\\vec{v}_f - \\vec{v}_i}{\\Delta t}`, `|\\Delta\\vec{v}| = \\sqrt{(${v2})^2 + (${v1})^2} = ${q(Math.hypot(v1, v2), U.ms)}`, `|\\vec{a}_{avg}| = \\dfrac{${sf(Math.hypot(v1, v2))}}{${dt}}`, `|\\vec{a}_{avg}| = ${q(a, U.ms2)}`]); },
    () => { const [v, h, T] = pick([[20, 25, 5], [10, 15, 3], [15, 20, 4], [10, 40, 4]]);
      return it(`A ball is thrown straight up at ${v} m/s from the edge of a roof ${h} m above the ground. It misses the roof on the way down. How long is it in the air?`,
        [nv(T, U.s, OK), nv(2 * v / G, U.s, "That is when it returns to roof height; it still has to fall to the ground."), nv(v / G, U.s, "That is the time to the top."), nv(Math.sqrt(2 * h / G), U.s, "That would be a ball dropped from rest.")],
        "Position equation", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + ${v}t + ${h}`, `t^2 - ${v / 5}t - ${h / 5} = 0`, `(t - ${T})(t + ${h / 5 / T}) = 0`, `t = ${q(T, U.s)}`]); },
    () => { const v = pick([20, 25, 30]), a = pick([4, 5, 6]), tr = pick([0.5, 0.8, 1.0]), d = v * tr + v * v / (2 * a);
      return it(`A driver moving at ${v} m/s sees a hazard, reacts after ${sf(tr)} s, then brakes at ${a} m/s². How far does the car travel from seeing the hazard until it stops?`,
        [nv(d, U.m, OK), nv(v * v / (2 * a), U.m, "Add the distance covered at full speed during the reaction time."), nv(v * tr + v * v / a, U.m, "The braking distance is $\\tfrac{v^2}{2a}$; you dropped the 2."), nv(v * tr, U.m, "That is only the reaction distance.")],
        "Two stages", [`x_r = v t_r = (${v})(${sf(tr)}) = ${q(v * tr, U.m)}`, K().vsq, `0 = (${v})^2 + 2(-${a})x_b`, `x_b = ${q(v * v / (2 * a), U.m)}`, `x = ${sf(v * tr)} + ${sf(v * v / (2 * a))} = ${q(d, U.m)}`]); },
    () => { const [v0, k, T] = pick([[20, 4, 5], [12, 2, 4], [30, 6, 5], [16, 4, 4]]), dx = v0 * T - k * T * T / 2;
      return it(`An object's velocity is $v = ${v0} - ${k}t$ (m/s, with $t$ in s). What is its displacement from $t = 0$ to $t = ${T}$ s?`,
        [nv(dx, U.m, OK), nv(v0 * T - k * T * T, U.m, "The integral of $${k}t$ is $${k / 2}t^2$."), nv((v0 - k * T) * T, U.m, "That uses the final velocity for the whole time; the velocity changes."), nv(v0 * T, U.m, "Include the effect of the acceleration.")],
        "Integrate", [`\\Delta x = \\displaystyle\\int_0^{${T}} v\\,dt = \\int_0^{${T}} (${v0} - ${k}t)\\,dt`, `\\Delta x = ${v0}(${T}) - ${k / 2}(${T})^2`, `\\Delta x = ${q(dx, U.m)}`]); },
  ]);

  // ---------------- 1.3 Representing motion ----------------
  const mc13 = set("Representing Motion", [
    () => { const v1 = pick([2, 3, 4]), t1 = pick([2, 3]), v2 = -pick([2, 3]), t2 = pick([2, 3]), A1 = v1 * t1, A2 = v2 * t2;
      return it(`An object's velocity is ${v1} m/s for ${t1} s, then ${v2} m/s for the next ${t2} s. What total distance does it travel?`,
        [nv(A1 - A2, U.m, OK), nv(A1 + A2, U.m, "That is the displacement. Distance counts the backward motion as positive too."), nv((v1 - v2) * (t1 + t2) / 2, U.m, "Find each area separately; don't average the velocities."), nv(A1, U.m, "Include the motion in the second interval.")],
        "Areas", [`\\Delta x = \\displaystyle\\int v\\,dt = \\text{area}`, `A_1 = (${v1})(${t1}) = ${A1}\\text{ m}`, `A_2 = (${v2})(${t2}) = ${A2}\\text{ m}`, `d = |A_1| + |A_2| = ${q(A1 - A2, U.m)}`]); },
    () => { const a1 = pick([2, 3, 4]), t1 = 2, a2 = -pick([1, 2]), t2 = 2, dv = a1 * t1 + a2 * t2;
      return it(`An object starts from rest. Its acceleration is ${a1} m/s² for ${t1} s, then ${a2} m/s² for the next ${t2} s. What is its speed at $t = ${t1 + t2}$ s?`,
        [nv(dv, U.ms, OK), nv(a1 * t1 - a2 * t2, U.ms, "The area below the axis is negative: it reduces the velocity."), nv(a1 * t1, U.ms, "Include the change during the second interval."), nv(a1 * (t1 + t2), U.ms, "Each interval has its own acceleration; the second one is negative.")],
        "Area under a–t", [`\\Delta v = \\displaystyle\\int a\\,dt = \\text{area}`, `\\Delta v = (${a1})(${t1}) + (${a2})(${t2})`, `\\Delta v = ${q(dv, U.ms)}`, `v_f = v_i + \\Delta v = 0 + ${dv} = ${q(dv, U.ms)}`]); },
    () => it("A cart's velocity is a linear function of time with a negative slope. It is positive at $t = 0$ and negative later. Which describes its $x$–$t$ graph?",
        [tv("Concave down, with its highest point where $v = 0$", OK), tv("Concave up, with its lowest point where $v = 0$", "That shape needs a positive acceleration."), tv("A straight line with negative slope", "A straight $x$–$t$ line means constant velocity, but the velocity changes."), tv("Concave down, with its highest point at $t = 0$", "At $t = 0$ the velocity is positive, so $x$ is still increasing.")],
        "Slopes", [say("The slope of the $x$–$t$ graph is the velocity. A constant negative acceleration means the slope keeps decreasing, so the graph is concave down. The slope is zero, at the peak, where $v = 0$.")]),
    () => { const x1 = pick([10, 20]), x2 = pick([40, 50]), t1 = pick([2, 4]), t2 = t1 + pick([2, 3]), v = (x2 - x1) / (t2 - t1);
      return it(`An $x$–$t$ graph is a straight line from $(${t1}\\text{ s}, ${x1}\\text{ m})$ to $(${t2}\\text{ s}, ${x2}\\text{ m})$. What is the velocity during this interval?`,
        [nv(v, U.ms, OK), nv(x2 / t2, U.ms, "Use the changes in $x$ and $t$, not the values at one point."), nv((x2 - x1) * (t2 - t1) / 2, U.ms, "Velocity is the slope of an $x$–$t$ graph, not the area."), nv((x2 + x1) / (t2 + t1), U.ms, "Subtract, don't add, to find the changes.")],
        "Slope", [`v = \\dfrac{dx}{dt} = \\dfrac{\\Delta x}{\\Delta t}`, `v = \\dfrac{${x2} - ${x1}}{${t2} - ${t1}}`, `v = ${q(v, U.ms)}`]); },
    () => it("An object's $x$–$t$ graph is concave up and lies below the time axis, with a negative slope that is getting closer to zero. Which describes the motion?",
        [tv("Moving in $-x$ and slowing down", OK), tv("Moving in $-x$ and speeding up", "The slope is getting closer to zero, so the speed is decreasing."), tv("Moving in $+x$ and slowing down", "A negative slope means negative velocity."), tv("At rest", "The slope isn't zero.")],
        "Read the slope", [say("The slope (velocity) is negative, so it moves in $-x$. The slope's size is shrinking, so the speed is decreasing. Being below the axis only tells where it is, not how it moves.")]),
    () => { const g = pick([3.2, 3.7, 1.6]), slope = g / 2;
      return it(`Students drop a ball on another planet from several heights $h$ and time each fall $t$. A graph of $h$ versus $t^2$ is a straight line with slope ${sf(slope)} m/s². What is the free-fall acceleration on that planet?`,
        [nv(g, U.ms2, OK), nv(slope, U.ms2, "The slope is $\\tfrac{1}{2}g$, so double it."), nv(slope / 2, U.ms2, "The slope is $\\tfrac{1}{2}g$; multiply by 2, don't divide."), nv(Math.sqrt(2 * slope), U.ms2, "The graph is already linear in $t^2$; no square root is needed.")],
        "Linearize", [K("y").pos, `h = \\tfrac{1}{2}g t^2`, `\\text{slope} = \\tfrac{1}{2}g`, `g = 2(${sf(slope)})`, `g = ${q(g, U.ms2)}`]); },
  ]);

  // ---------------- 1.4 Relative motion ----------------
  const mc14 = set("Reference Frames and Relative Motion", [
    () => { const vt = pick([15, 20, 25]), vp = pick([1.5, 2]);
      return it(`A train moves east at ${vt} m/s. A passenger walks toward the back of the train at ${sf(vp)} m/s relative to the train. What is the passenger's velocity relative to the ground?`,
        [tv(`${sf(vt - vp)} m/s east`, OK), tv(`${sf(vt + vp)} m/s east`, "Walking toward the back is opposite the train's motion, so subtract."), tv(`${sf(vp)} m/s west`, "That is the velocity relative to the train."), tv(`${vt} m/s east`, "That is the train's velocity; add the passenger's walking.")],
        "Relative velocity", [`\\vec{v}_{PG} = \\vec{v}_{PT} + \\vec{v}_{TG}`, `v_{PG} = -${sf(vp)} + ${vt}`, `v_{PG} = ${sf(vt - vp)}\\text{ m/s (east)}`]); },
    () => { const [vr, vc] = pick([[8, 6], [4, 3], [12, 5]]), th = atan(vc, vr);
      return it(`Rain falls straight down at ${vr} m/s. A car drives at ${vc} m/s. Which describes the streaks on a side window?`,
        [tv(`Toward the back of the car, ${sf(th)}° from vertical`, OK), tv(`Toward the front of the car, ${sf(th)}° from vertical`, "Relative to the car, the rain moves backward."), tv(`Toward the back of the car, ${sf(90 - th)}° from vertical`, "That angle is from the horizontal."), tv("Straight down", "The car's motion adds a backward part to the rain's velocity relative to the car.")],
        "Rain relative to the car", [`\\vec{v}_{RC} = \\vec{v}_{RG} - \\vec{v}_{CG}`, say(`Relative to the car the rain moves down at ${vr} m/s and backward at ${vc} m/s.`), `\\tan\\theta = \\dfrac{${vc}}{${vr}}`, `\\theta = ${sf(th)}^\\circ\\text{ from vertical}`]); },
    () => { const [u, c] = pick([[5, 3], [10, 6], [5, 4]]), w = pick([60, 100, 120]), t = w / Math.sqrt(u * u - c * c);
      return it(`A boat moves at ${u} m/s relative to the water in a river ${w} m wide with a ${c} m/s current. It heads upstream at an angle so that it travels straight across. How long does the crossing take?`,
        [nv(t, U.s, OK), nv(w / u, U.s, "Part of the boat's velocity cancels the current, so it crosses slower than " + u + " m/s."), nv(w / Math.hypot(u, c), U.s, "The water-relative velocity is the hypotenuse, so the across part is $\\sqrt{u^2 - c^2}$."), nv(w / (u - c), U.s, "The current is perpendicular to the crossing, so the speeds don't simply subtract.")],
        "Across", [`\\vec{v}_{BS} = \\vec{v}_{BW} + \\vec{v}_{WS}`, `v_{across} = \\sqrt{u^2 - c^2} = \\sqrt{(${u})^2 - (${c})^2} = ${q(Math.sqrt(u * u - c * c), U.ms)}`, `t = \\dfrac{${w}}{${sf(Math.sqrt(u * u - c * c))}}`, `t = ${q(t, U.s)}`]); },
    () => it("A passenger in a van moving at a constant velocity drops a ball. Which correctly compares the passenger's view with the view of a person standing beside the road?",
        [tv("Same acceleration; the passenger sees a straight line, the roadside person sees a parabola", OK), tv("Same acceleration; both see a parabola", "In the van's frame the ball has no horizontal velocity."), tv("Different accelerations; both see a straight line", "A constant relative velocity doesn't change accelerations."), tv("Different accelerations; the passenger sees a straight line, the roadside person sees a parabola", "A constant relative velocity doesn't change accelerations.")],
        "Frames", [say("The frames differ by a constant velocity, so they measure the same acceleration ($g$ down). The passenger sees no horizontal motion, so the path is a straight vertical line; the roadside person sees the van's horizontal velocity too, giving a parabola.")]),
    () => { const vA = pick([20, 25]), vB = pick([15, 30].filter(v => v !== vA)), r = Math.hypot(vA, vB);
      return it(`Car A drives east at ${vA} m/s and car B drives north at ${vB} m/s. What is the speed of car B relative to car A?`,
        [nv(r, U.ms, OK), nv(Math.abs(vB - vA), U.ms, "The velocities are perpendicular, so they don't simply subtract."), nv(vA + vB, U.ms, "The velocities are perpendicular, so they don't simply add."), nv(vB, U.ms, "That is B's speed relative to the ground.")],
        "Relative velocity", [`\\vec{v}_{BA} = \\vec{v}_{BG} - \\vec{v}_{AG} = ${vB}\\hat{\\jmath} - ${vA}\\hat{\\imath}`, `v_{BA} = \\sqrt{(${vA})^2 + (${vB})^2}`, `v_{BA} = ${q(r, U.ms)}`]); },
    () => { const u = pick([4, 5, 6]), c = pick([1, 2]), D = pick([600, 1200]), T = D / (u - c) + D / (u + c);
      return it(`A boat moves at ${u} m/s relative to the water on a river with a ${c} m/s current. How long does it take to go ${D} m upstream and back?`,
        [nv(T, U.s, OK), nv(2 * D / u, U.s, "That is the still-water time; the current slows the upstream trip more than it speeds the downstream trip."), nv(2 * D / (u - c), U.s, "The trip back goes with the current, at $u + c$."), nv(2 * D / (u + c), U.s, "The trip upstream goes against the current, at $u - c$.")],
        "Each leg", [`\\vec{v}_{BS} = \\vec{v}_{BW} + \\vec{v}_{WS}`, `T = \\dfrac{${D}}{${u} - ${c}} + \\dfrac{${D}}{${u} + ${c}}`, `T = ${q(T, U.s)}`]); },
  ]);

  // ---------------- 1.5 Two dimensions ----------------
  const mc15 = set("Vectors and Motion in Two Dimensions", [
    () => { const v = pick([20, 30]), th = pick([30, 37, 53]), H = (v * sind(th)) ** 2 / (2 * G);
      return it(`A ball is launched from level ground at ${v} m/s, ${th}° above the horizontal. What is its maximum height?`,
        [nv(H, U.m, OK), nv(v * v / (2 * G), U.m, "Only the vertical component matters for the height."), nv((v * cosd(th)) ** 2 / (2 * G), U.m, "The vertical component uses $\\sin\\theta$."), nv((v * sind(th)) ** 2 / G, U.m, "The equation has $2a$ in it; you dropped the 2.")],
        "Top of the path", [K("y").vsq, `0 = (${v}\\sin ${th}^\\circ)^2 + 2(-10)y_{max}`, `y_{max} = \\dfrac{(${sf(v * sind(th))})^2}{2(10)}`, `y_{max} = ${q(H, U.m)}`]); },
    () => it("From the same height, ball A is dropped at the same instant ball B is thrown horizontally. Which correctly compares their times $t_A$, $t_B$ to reach the ground and their landing speeds $v_A$, $v_B$?",
        [tv("$t_A = t_B$ and $v_A < v_B$", OK), tv("$t_A = t_B$ and $v_A = v_B$", "B also has its horizontal velocity, so it lands faster."), tv("$t_A < t_B$ and $v_A < v_B$", "Horizontal motion doesn't change the fall time."), tv("$t_A = t_B$ and $v_A > v_B$", "B has the same vertical part plus a horizontal part.")],
        "Two worlds", [say("Both start with $v_{iy} = 0$ and the same vertical acceleration, so their y-worlds are identical and they land together with the same vertical speed. Ball B also keeps its horizontal velocity, so its landing speed $\\sqrt{v_x^2 + v_y^2}$ is larger.")]),
    () => { const [al, be, ga, t] = pick([[3, 4, 2, 2], [4, 6, 1, 2], [6, 10, 2, 1], [5, 12, 3, 1]]), vy = be - 2 * ga * t, sp = Math.hypot(al, vy);
      return it(`An object's position is $\\vec{r} = \\alpha t\\,\\hat{\\imath} + (\\beta t - \\gamma t^2)\\hat{\\jmath}$, with $\\alpha = ${al}$ m/s, $\\beta = ${be}$ m/s, $\\gamma = ${ga}$ m/s². What is its speed at $t = ${t}$ s?`,
        [nv(sp, U.ms, OK), nv(Math.hypot(al, be - ga * t), U.ms, "The derivative of $\\gamma t^2$ is $2\\gamma t$."), nv(Math.abs(vy), U.ms, "Include the $x$-component of the velocity."), nv(Math.hypot(al * t, be * t - ga * t * t) / t, U.ms, "That is the average velocity's magnitude; take the derivative for the instantaneous speed.")],
        "Derivative", [`\\vec{v} = \\dfrac{d\\vec{r}}{dt} = \\alpha\\hat{\\imath} + (\\beta - 2\\gamma t)\\hat{\\jmath}`, `v_x = ${al},\\quad v_y = ${be} - 2(${ga})(${t}) = ${vy}`, `v = \\sqrt{(${al})^2 + (${vy})^2}`, `v = ${q(sp, U.ms)}`]); },
    () => { const h = pick([5, 20, 45]), v = pick([4, 6, 8]), t = Math.sqrt(2 * h / G);
      return it(`A ball rolls off a horizontal ledge ${h} m above the ground at ${v} m/s. How far from the base of the ledge does it land?`,
        [nv(v * t, U.m, OK), nv(v * t / 2, U.m, "The horizontal velocity is constant, so $x = v_xt$ with no $\\tfrac{1}{2}$."), nv(v * h / G, U.m, "Find the fall time from the y-world first."), nv(v * Math.sqrt(h / G), U.m, "The fall time is $\\sqrt{2h/g}$.")],
        "Two worlds", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${h}`, `t = ${q(t, U.s)}`, K("x").pos, `x_f = (${v})(${sf(t)})`, `x_f = ${q(v * t, U.m)}`]); },
    () => it("A ball is launched at an angle above the horizontal. Which describes its velocity and acceleration at the highest point?",
        [tv("Velocity horizontal; acceleration downward", OK), tv("Velocity zero; acceleration zero", "It still moves sideways, and gravity still acts."), tv("Velocity zero; acceleration downward", "Only the vertical part of the velocity is zero at the top."), tv("Velocity horizontal; acceleration zero", "Gravity acts the whole time.")],
        "At the top", [say("At the top $v_y = 0$ for an instant, but $v_x$ never changes, so the velocity is horizontal. The only acceleration is $g$, downward, the whole time.")]),
    () => { const v = pick([20, 25, 30]), th = pick([30, 37, 53, 60]), R = 2 * v * v * sind(th) * cosd(th) / G;
      return it(`A ball is launched from level ground at ${v} m/s, ${th}° above the horizontal. What is its range?`,
        [nv(R, U.m, OK), nv(R / 2, U.m, "That is the horizontal distance to the top; it takes as long to come down."), nv(v * v / G, U.m, "That is the range only at 45°."), nv(2 * v * v * sind(th) * sind(th) / G, U.m, "The horizontal component uses $\\cos\\theta$.")],
        "Two worlds", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + (${v}\\sin ${th}^\\circ)t`, `t = \\dfrac{2(${sf(v * sind(th))})}{10} = ${q(2 * v * sind(th) / G, U.s)}`, K("x").pos, `x_f = (${v}\\cos ${th}^\\circ)(${sf(2 * v * sind(th) / G)})`, `x_f = ${q(R, U.m)}`]); },
  ]);

  window.APC_PRACTICE1 = window.APC_PRACTICE1 || {};
  Object.assign(window.APC_PRACTICE1, { mc11, mc12, mc13, mc14, mc15 });
})();
