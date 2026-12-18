// AP Physics C Unit 1 (Kinematics) online practice bank, part 3: variations of our printed practice (Riley 12-18):
// the Unit 1 Problem Set (AP Practice) and Skill Checks 1.1–1.5. (The Unit 1 FRQ Practice is an official AP Progress Check,
// so it is not varied here.) Loaded after practice-apc1.js.
(function () {
  const H = window.APC_PRACTICE1 && window.APC_PRACTICE1._h;
  if (!H) return;
  const { an, D2R, sf, S, pick, shuffle, U, q, num, choice, mc, L, G, cosd, sind, graph, svg, tx, ln, pv, atan, UU, K, quadRoot, vecFig, projFig } = H;
  const P = {};
  const psCredit = s => `<br><span class="small credit">Variation of the Unit 1 Problem Set, ${s}.</span>`;
  const scCredit = n => `<br><span class="small credit">Variation of Skill Check ${n}.</span>`;
  const nf = v => Number.isInteger(v) ? String(v) : sf(v);
  const vec = (a, b, u = "") => `(${nf(a)}\\hat{\\imath} ${b < 0 ? "-" : "+"} ${nf(Math.abs(b))}\\hat{\\jmath})${u}`;

  // ---------- 1.1 vectors ----------
  P.psVecDiff = () => {
    const a = pick([4, 6, 8, 10]), b = pick([4, 6, 8, 10]), t1 = pick([20, 30, 37, 45]), t2 = -pick([20, 30, 37, 45]);
    const Ax = a * cosd(t1), Ay = a * sind(t1), Bx = b * cosd(t2), By = b * sind(t2), Dx = Ax - Bx, Dy = Ay - By, D = Math.hypot(Dx, Dy);
    return { title: "Subtracting Two Vectors",
      intro: `$\\vec{A}$ has magnitude ${a} units and points ${t1}° above the $+x$-axis. $\\vec{B}$ has magnitude ${b} units and points ${-t2}° below the $+x$-axis. Calculate (a) the $x$-component of $\\vec{A} - \\vec{B}$, (b) its $y$-component and (c) its magnitude.` + psCredit("problem 1"),
      diagram: vecFig([{ x: Ax, y: Ay, label: "A" }, { x: Bx, y: By, label: "B" }]),
      parts: [num("(a) $x$-component", "D_x", "", Dx), num("(b) $y$-component", "D_y", "", Dy), num("(c) Magnitude", "|\\vec{A} - \\vec{B}|", "", D, { traps: [[Math.abs(a - b), "Magnitudes subtract only when the vectors point the same way. Subtract components."]] })],
      steps: [S.say("Vectors subtract by components: $\\vec{D} = \\vec{A} - \\vec{B}$ means $D_x = A_x - B_x$ and $D_y = A_y - B_y$. A vector below the axis has a negative $y$-component."),
        S.part(0, "x-component"), L([`D_x = A\\cos\\theta_A - B\\cos\\theta_B`, `D_x = (${a})\\cos ${t1}^\\circ - (${b})\\cos(${t2}^\\circ)`, `D_x = ${sf(Ax)} - ${sf(Bx)}`, `D_x = ${sf(Dx)}`]),
        S.part(1, "y-component"), L([`D_y = A\\sin\\theta_A - B\\sin\\theta_B`, `D_y = (${a})\\sin ${t1}^\\circ - (${b})\\sin(${t2}^\\circ)`, `D_y = ${sf(Ay)} - (${sf(By)})`, `D_y = ${sf(Dy)}`]),
        S.part(2, "Magnitude"), L([`|\\vec{D}| = \\sqrt{D_x^2 + D_y^2}`, `|\\vec{D}| = \\sqrt{(${sf(Dx)})^2 + (${sf(Dy)})^2}`, `|\\vec{D}| = ${sf(D)}\\text{ units}`])] };
  };

  P.psAvgVel2D = () => {
    let r1, r2; do { r1 = [pick([-3, -2, 1, 2, 4]), pick([-2, 1, 3])]; r2 = [pick([-4, -1, 3, 5]), pick([-3, 2, 5, 6])]; } while (r1[0] === r2[0] || r1[1] === r2[1]);
    const dt = pick([2, 4, 5]), vx = (r2[0] - r1[0]) / dt, vy = (r2[1] - r1[1]) / dt, v = Math.hypot(vx, vy);
    return { title: "Average Velocity in Two Dimensions",
      intro: `An object moves from $\\vec{r}_1 = ${vec(r1[0], r1[1])}$ m to $\\vec{r}_2 = ${vec(r2[0], r2[1])}$ m in ${dt} s. Calculate (a) the $x$-component, (b) the $y$-component and (c) the magnitude of its average velocity.` + psCredit("problem 4"),
      parts: [num("(a) $v_{avg,x}$", "v_{avg,x}", U.ms, vx), num("(b) $v_{avg,y}$", "v_{avg,y}", U.ms, vy), num("(c) Magnitude", "|\\vec{v}_{avg}|", U.ms, v)],
      steps: [S.say("Start from the definition: average velocity is displacement divided by time, done component by component."),
        S.part(0, "x-component"), L([`\\vec{v}_{avg} = \\dfrac{\\Delta\\vec{r}}{\\Delta t}`, `v_{avg,x} = \\dfrac{x_2 - x_1}{\\Delta t}`, `v_{avg,x} = \\dfrac{${r2[0]} - ${pv(r1[0])}}{${dt}}`, `v_{avg,x} = ${q(vx, U.ms)}`]),
        S.part(1, "y-component"), L([`v_{avg,y} = \\dfrac{y_2 - y_1}{\\Delta t}`, `v_{avg,y} = \\dfrac{${r2[1]} - ${pv(r1[1])}}{${dt}}`, `v_{avg,y} = ${q(vy, U.ms)}`]),
        S.part(2, "Magnitude"), L([`|\\vec{v}_{avg}| = \\sqrt{(${sf(vx)})^2 + (${sf(vy)})^2}`, `|\\vec{v}_{avg}| = ${q(v, U.ms)}`])] };
  };

  // ---------- 1.2 calculus kinematics ----------
  P.psRestTime = () => {
    const [al, be] = pick([[2, 6], [1, 12], [2, 24], [1, 3], [3, 9]]), tr = Math.sqrt(be / (3 * al)), xr = al * tr ** 3 - be * tr, ar = 6 * al * tr;
    return { title: "When Is the Object at Rest?",
      intro: `An object moves along the $x$-axis with $x(t) = \\alpha t^3 - \\beta t$, where $\\alpha = ${al}$ m/s³ and $\\beta = ${be}$ m/s, for $t \\ge 0$. Calculate (a) the time when it is momentarily at rest, (b) its position then and (c) its acceleration then.` + psCredit("problem 5"),
      parts: [num("(a) Time at rest", "t", U.s, tr), num("(b) Position", "x", U.m, xr), num("(c) Acceleration", "a", U.ms2, ar)],
      steps: [S.part(0, "Time at rest"), S.say("At rest means $v = 0$. Velocity is the derivative of position."), L([`v = \\dfrac{dx}{dt}`, `v = 3\\alpha t^2 - \\beta`, `0 = ${3 * al}t^2 - ${be}`, `t = \\sqrt{\\dfrac{${be}}{${3 * al}}}`, `t = ${q(tr, U.s)}`]),
        S.part(1, "Position"), L([`x = (${al})(${sf(tr)})^3 - (${be})(${sf(tr)})`, `x = ${q(xr, U.m)}`]),
        S.part(2, "Acceleration"), L([`a = \\dfrac{dv}{dt}`, `a = 6\\alpha t`, `a = 6(${al})(${sf(tr)})`, `a = ${q(ar, U.ms2)}`])] };
  };

  P.psIntegrateA = () => {
    const [ga, v0, T] = pick([[6, -3, 2], [6, -12, 3], [2, -4, 3], [4, -8, 3], [6, -6, 2]]);
    const v = t => v0 + ga * t * t / 2, x = t => v0 * t + ga * t ** 3 / 6, tz = Math.sqrt(-2 * v0 / ga), dist = Math.abs(x(tz)) + Math.abs(x(T) - x(tz));
    const c2 = ga / 2, c3 = ga / 6;
    return { title: "Position and Distance From a(t) = γt",
      intro: `An object moves along the $x$-axis with acceleration $a = \\gamma t$, where $\\gamma = ${ga}$ m/s³. At $t = 0$ it is at $x = 0$ with velocity ${v0} m/s. Calculate (a) its position at $t = ${T}$ s, (b) the time it turns around and (c) the total distance it travels from $t = 0$ to $t = ${T}$ s.` + psCredit("problems 6 and 7"),
      parts: [num(`(a) Position at ${T} s`, "x", U.m, x(T)), num("(b) Turnaround time", "t", U.s, tz), num("(c) Total distance", "d", U.m, dist, { traps: [[Math.abs(x(T)), "That is the size of the displacement. It moves backward first, so add the backward and forward distances."]] })],
      steps: [S.say("Integrate the acceleration to get velocity, then integrate velocity to get position. The starting values set the constants."),
        L([`v = v_i + \\displaystyle\\int_0^t a\\,dt`, `v = ${v0} + \\displaystyle\\int_0^t ${ga}t\\,dt`, `v = ${v0} + ${sf(c2)}t^2`, `x = x_i + \\displaystyle\\int_0^t v\\,dt`, `x = 0 + \\displaystyle\\int_0^t (${v0} + ${sf(c2)}t^2)\\,dt`, `x = ${v0}t + ${sf(c3)}t^3`]),
        S.part(0, "Position"), L([`x = ${v0}(${T}) + ${sf(c3)}(${T})^3`, `x = ${q(x(T), U.m)}`]),
        S.part(1, "Turnaround"), S.say("It turns around where $v = 0$."), L([`0 = ${v0} + ${sf(c2)}t^2`, `t = \\sqrt{\\dfrac{${-v0}}{${sf(c2)}}}`, `t = ${q(tz, U.s)}`]),
        S.part(2, "Distance"), S.say("Add the distance moving backward (to the turnaround) and the distance moving forward (after it)."), L([`x(${sf(tz)}) = ${v0}(${sf(tz)}) + ${sf(c3)}(${sf(tz)})^3 = ${q(x(tz), U.m)}`, `d = |${sf(x(tz))} - 0| + |${sf(x(T))} - (${sf(x(tz))})|`, `d = ${q(dist, U.m)}`])] };
  };

  P.psRoofThrow = () => {
    const [v, h, T] = pick([[20, 25, 5], [10, 15, 3], [15, 20, 4], [20, 60, 6], [10, 40, 4]]);
    return { title: "Thrown Up From a Roof",
      intro: `A ball is thrown straight up at ${v} m/s from the edge of a roof ${h} m above the ground. It misses the roof on the way down and lands on the ground. Calculate (a) its time in the air and (b) its velocity just before it lands (up is +).` + psCredit("problem 8"),
      diagram: projFig({ h, vx: 0.001, vy: v, label: `${v} m/s`, tLand: T }),
      parts: [num("(a) Time in the air", "t", U.s, T, { traps: [[2 * v / G, "That is when it comes back to the roof. It keeps falling " + h + " m more."]] }), num("(b) Velocity at landing", "v_f", U.ms, v - G * T)],
      steps: [S.say("Up is $+$, the ground is $y = 0$, so $y_i = " + h + "$ m and $a = -10$ m/s²."),
        S.part(0, "Time"), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + ${v}t + ${h}`, `5t^2 - ${v}t - ${h} = 0`, `t^2 - ${v / 5}t - ${h / 5} = 0`, `(t - ${T})(t + ${h / 5 / T}) = 0`, `t = ${q(T, U.s)}`]),
        S.say("The negative root is before the throw, so keep the positive one."),
        S.part(1, "Velocity"), L([K().vel, `v_f = (-10)(${T}) + ${v}`, `v_f = ${q(v - G * T, U.ms)}`])] };
  };

  P.psTurnAccel = () => {
    const [v1, v2] = pick([[15, 20], [6, 8], [12, 16], [9, 12], [20, 15]]), dt = pick([4, 5, 10]);
    const ax = v2 / dt, ay = -v1 / dt, a = Math.hypot(ax, ay), ang = atan(v1, v2);
    return { title: "Average Acceleration Around a Corner",
      intro: `A car drives north at ${v1} m/s. It turns a corner, and ${dt} s later it drives east at ${v2} m/s. Calculate (a) the magnitude of its average acceleration during the turn and (b) the direction of the average acceleration, as an angle south of east.` + psCredit("problem 9"),
      diagram: vecFig([{ x: 0, y: v1, label: "initial" }, { x: v2, y: 0, label: "final" }, { x: v2, y: -v1, label: "Δv", c: "#b03a1a" }]),
      parts: [num("(a) Magnitude", "|\\vec{a}_{avg}|", U.ms2, a, { traps: [[Math.abs(v2 - v1) / dt, "Velocity is a vector. Subtract the vectors, not the speeds."]] }), num("(b) Angle south of east", "\\theta", UU.deg, ang)],
      steps: [S.say("Start from the definition of average acceleration. Take east as $+x$ and north as $+y$."),
        L([`\\vec{a}_{avg} = \\dfrac{\\Delta\\vec{v}}{\\Delta t}`, `\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i`, `\\Delta\\vec{v} = ${v2}\\hat{\\imath} - ${v1}\\hat{\\jmath}`]),
        S.part(0, "Magnitude"), L([`|\\Delta\\vec{v}| = \\sqrt{(${v2})^2 + (-${v1})^2} = ${q(Math.hypot(v1, v2), U.ms)}`, `|\\vec{a}_{avg}| = \\dfrac{${sf(Math.hypot(v1, v2))}}{${dt}}`, `|\\vec{a}_{avg}| = ${q(a, U.ms2)}`]),
        S.part(1, "Direction"), L([`\\tan\\theta = \\dfrac{${v1}}{${v2}}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${v1}}{${v2}}\\right)`, `\\theta = ${q(ang, UU.deg)}`])] };
  };

  // ---------- 1.3 graphs ----------
  P.psVtFarthest = () => {
    const v1 = pick([2, 3, 4]), v2 = -pick([1, 2, 3]), tA = pick([2, 3, 4]), tB = 8;
    // v = v1 for 0..tA, then ramps linearly from v1 to v2 between tA and tA + 2, then v2 to 8 s
    const tC = tA + 2, tz = tA + 2 * v1 / (v1 - v2);
    const A1 = v1 * tA + 0.5 * (tz - tA) * v1, A2 = 0.5 * (tC - tz) * v2 + v2 * (tB - tC), disp = A1 + A2, dist = A1 + Math.abs(A2);
    return { title: "Farthest Point and Distance From a v–t Graph",
      intro: `The graph shows the velocity of an object moving along the $x$-axis. Calculate (a) the time when it is farthest from its start in the $+x$-direction, (b) its displacement from 0 to 8 s and (c) the total distance it travels from 0 to 8 s.` + psCredit("problems 10 and 11"),
      diagram: graph({ xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], ys: [-4, -3, -2, -1, 0, 1, 2, 3, 4], pts: [[0, v1], [tA, v1], [tC, v2], [tB, v2]], xLabel: "t (s)", yLabel: "v (m/s)" }),
      parts: [num("(a) Time farthest in $+x$", "t", U.s, tz), num("(b) Displacement", "\\Delta x", U.m, disp), num("(c) Distance", "d", U.m, dist, { traps: [[Math.abs(disp), "Distance counts the backward motion as positive too."]] })],
      steps: [S.say("Displacement is the area under the $v$–$t$ graph: area above the axis is $+$, below is $-$. Distance adds the sizes of the areas."),
        S.part(0, "Farthest point"), S.say("It moves in $+x$ while $v > 0$, so it is farthest where the graph crosses zero. The line falls " + sf(v1 - v2) + " m/s in 2 s."),
        L([`v = v_1 + \\text{slope}(t - ${tA})`, `0 = ${v1} + \\left(\\dfrac{${v2} - ${v1}}{2}\\right)(t - ${tA})`, `t = ${q(tz, U.s)}`]),
        S.part(1, "Displacement"), L([`\\Delta x = \\displaystyle\\int v\\,dt = \\text{area}`, `A_+ = (${tA})(${v1}) + \\tfrac{1}{2}(${sf(tz - tA)})(${v1}) = ${q(A1, U.m)}`, `A_- = \\tfrac{1}{2}(${sf(tC - tz)})(${v2}) + (${tB - tC})(${v2}) = ${q(A2, U.m)}`, `\\Delta x = ${sf(A1)} + (${sf(A2)})`, `\\Delta x = ${q(disp, U.m)}`]),
        S.part(2, "Distance"), L([`d = |A_+| + |A_-|`, `d = ${sf(A1)} + ${sf(Math.abs(A2))}`, `d = ${q(dist, U.m)}`])] };
  };

  P.psGraphShape = () => {
    const pool = shuffle([
      ["A cart's velocity is a linear function of time with a negative slope. It is positive at $t = 0$ and negative later. Which best describes the $x$–$t$ graph?", ["Concave down, with its peak where $v = 0$.", "Concave up, with its lowest point where $v = 0$.", "A straight line with negative slope.", "Concave down, with its peak at $t = 0$."], ["Correct: a constant negative acceleration makes the $x$–$t$ graph concave down, and its slope (the velocity) is zero at the peak.", "That would need a positive acceleration.", "A straight $x$–$t$ line means constant velocity.", "At $t = 0$ the velocity is positive, so the graph is still rising there."]],
      ["A cart's velocity is a linear function of time with a positive slope. It is negative at $t = 0$ and positive later. Which best describes the $x$–$t$ graph?", ["Concave up, with its lowest point where $v = 0$.", "Concave down, with its peak where $v = 0$.", "A straight line with positive slope.", "Concave up, with its lowest point at $t = 0$."], ["Correct: a constant positive acceleration makes the $x$–$t$ graph concave up, with zero slope where $v = 0$.", "That would need a negative acceleration.", "A straight $x$–$t$ line means constant velocity.", "At $t = 0$ the velocity is negative, so the graph is still falling there."]],
      ["An object's $x$–$t$ graph is a straight line with positive slope. Which best describes its $v$–$t$ graph?", ["A horizontal line above the axis.", "A straight line with positive slope.", "A horizontal line on the axis.", "A horizontal line below the axis."], ["Correct: constant positive slope means constant positive velocity.", "That would be an $x$–$t$ graph that curves upward.", "That would be an object at rest.", "That would mean negative velocity."]],
      ["An object's $v$–$t$ graph is a horizontal line below the axis. Which best describes its $a$–$t$ graph?", ["A horizontal line on the axis.", "A horizontal line below the axis.", "A horizontal line above the axis.", "A straight line with negative slope."], ["Correct: the velocity doesn't change, so the acceleration is zero.", "The velocity is negative, but it isn't changing.", "The velocity isn't changing at all.", "The slope of the $v$–$t$ graph is zero."]],
    ]).slice(0, 2);
    return { title: "Matching Motion Graphs",
      intro: "Answer each question." + psCredit("problem 12"),
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // ---------- 1.4 relative motion ----------
  P.psTrainWalk = () => {
    const vt = pick([15, 20, 25]), vp = pick([1.2, 1.5, 2]), back = pick([true, false]);
    const vpg = back ? vt - vp : vt + vp;
    return { title: "Walking on a Moving Train",
      intro: `A train moves east at ${vt} m/s relative to the ground. A passenger walks toward the ${back ? "back" : "front"} of the train at ${sf(vp)} m/s relative to the train. Calculate the passenger's velocity relative to the ground (east is +).` + psCredit("problem 14"),
      parts: [num("Velocity relative to the ground", "v_{PG}", U.ms, vpg, { traps: [[back ? vt + vp : vt - vp, back ? "Walking toward the back is westward relative to the train, so it is negative." : "Walking toward the front is the same direction as the train."], [back ? -vp : vp, "That is the velocity relative to the train."]] })],
      steps: [S.say("Start from the relative-velocity equation. Here A is the passenger (P), B is the train (T) and C is the ground (G)."),
        L([`\\vec{v}_{PG} = \\vec{v}_{PT} + \\vec{v}_{TG}`, `v_{PG} = ${back ? "-" : ""}${sf(vp)} + ${vt}`, `v_{PG} = ${q(vpg, U.ms)}`]),
        S.say(`Positive, so ${sf(Math.abs(vpg))} m/s east.`)] };
  };

  P.psFrames = () => {
    const pool = shuffle([
      ["A passenger in a van moving at a constant 15 m/s drops a ball. A person beside the road watches. Which correctly compares what they see?", ["Same acceleration; the passenger sees a straight line and the roadside person sees a parabola.", "Same acceleration; both see a parabola.", "Different accelerations; both see a straight line.", "Different accelerations; the passenger sees a straight line and the roadside person sees a parabola."], ["Correct: the frames differ by a constant velocity, so the acceleration is the same. Only the roadside person sees the ball's horizontal motion.", "In the van's frame the ball has no horizontal velocity, so it falls straight down.", "A constant relative velocity doesn't change acceleration, and the roadside view curves.", "A constant relative velocity doesn't change acceleration."]],
      ["A passenger on a train moving at a constant velocity tosses a ball straight up (as she sees it). Where does it come down?", ["Back in her hand.", "Behind her.", "In front of her.", "It depends on the train's speed."], ["Correct: the ball keeps the train's horizontal velocity, so it moves along with her.", "That would happen only if the train sped up.", "That would happen only if the train slowed down.", "At constant velocity the ball shares the train's speed, whatever it is."]],
      ["A truck moving at a constant velocity carries a ramp. A cart rolls down the ramp. Compared with an observer on the truck, an observer on the ground measures the cart's acceleration to be", ["the same.", "larger by the truck's speed.", "smaller by the truck's speed.", "zero."], ["Correct: the truck's constant velocity changes velocities, not accelerations.", "Adding a constant velocity doesn't change how fast the velocity changes.", "Adding a constant velocity doesn't change how fast the velocity changes.", "The cart still speeds up as seen from the ground."]],
    ]).slice(0, 2);
    return { title: "Comparing Reference Frames",
      intro: "Answer each question." + psCredit("problem 16"),
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // ---------- 1.5 two dimensions ----------
  P.psDropVsThrow = () => {
    const h = pick([5, 20, 45, 80]), v = pick([5, 10, 15, 20]);
    const t = Math.sqrt(2 * h / G), vA = G * t, vB = Math.hypot(v, vA);
    return { title: "Dropped vs. Thrown Horizontally",
      intro: `From ${h} m above the ground, ball A is dropped from rest at the same instant ball B is thrown horizontally at ${v} m/s. Calculate (a) the time for each to reach the ground, (b) ball A's speed just before landing and (c) ball B's speed just before landing.` + psCredit("problem 19"),
      parts: [num("(a) Time (both balls)", "t", U.s, t), num("(b) Speed of A", "v_A", U.ms, vA), num("(c) Speed of B", "v_B", U.ms, vB, { traps: [[v + vA, "The components are perpendicular, so they combine like the sides of a right triangle."]] })],
      steps: [S.say("Both balls start with zero vertical velocity and have the same vertical acceleration, so their y-worlds are identical. Up is $+$, ground at $y = 0$."),
        S.part(0, "Time"), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${h}`, `t = \\sqrt{\\dfrac{2(${h})}{10}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Ball A"), L([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (-10)(${sf(t)}) + 0 = ${q(-vA, U.ms)}`, `v_A = ${q(vA, U.ms)}`]),
        S.part(2, "Ball B"), S.say("Ball B has the same vertical component plus its unchanged horizontal component."), L([`v_B = \\sqrt{v_x^2 + v_{fy}^2}`, `v_B = \\sqrt{(${v})^2 + (${sf(vA)})^2}`, `v_B = ${q(vB, U.ms)}`])] };
  };

  P.psRVector = () => {
    const [al, be, ga, t] = pick([[3, 4, 2, 2], [4, 6, 1, 2], [6, 10, 2, 1], [5, 12, 3, 1], [8, 2, 1, 3]]);
    const vx = al, vy = be - 2 * ga * t, sp = Math.hypot(vx, vy);
    return { title: "Speed From a Position Vector",
      intro: `An object's position is $\\vec{r}(t) = \\alpha t\\,\\hat{\\imath} + (\\beta t - \\gamma t^2)\\hat{\\jmath}$, where $\\alpha = ${al}$ m/s, $\\beta = ${be}$ m/s and $\\gamma = ${ga}$ m/s². Calculate (a) $v_y$ at $t = ${t}$ s and (b) the object's speed at $t = ${t}$ s.` + psCredit("problem 20"),
      parts: [num("(a) $v_y$", "v_y", U.ms, vy), num("(b) Speed", "v", U.ms, sp)],
      steps: [S.say("Velocity is the derivative of position, one component at a time."),
        S.part(0, "y-component"), L([`\\vec{v} = \\dfrac{d\\vec{r}}{dt}`, `v_x = \\alpha = ${al}\\text{ m/s}`, `v_y = \\beta - 2\\gamma t`, `v_y = ${be} - 2(${ga})(${t})`, `v_y = ${q(vy, U.ms)}`]),
        S.part(1, "Speed"), L([`v = \\sqrt{v_x^2 + v_y^2}`, `v = \\sqrt{(${al})^2 + (${vy})^2}`, `v = ${q(sp, U.ms)}`])] };
  };

  // ---------- Free response variations ----------
  // FRQ 1: toy car with a = βt along a table, then off the edge
  P.psToyCar = () => {
    const [be, Lt] = pick([[6, 1], [48, 1], [12, 2], [3, 4], [6, 8]]), Hh = pick([0.45, 0.8, 1.25]);
    const t1 = Math.cbrt(6 * Lt / be), v1 = be * t1 * t1 / 2, tf = Math.sqrt(2 * Hh / G), xf = v1 * tf, vy = G * tf, sp = Math.hypot(v1, vy), ang = atan(vy, v1);
    return { title: "Toy Car Off the Edge of a Table",
      intro: `A toy car starts from rest at one end of a horizontal table ${Lt} m long. Its acceleration along the table is $a = \\beta t$, where $\\beta = ${be}$ m/s³. It reaches the far edge at time $t_1$, leaves moving horizontally, and lands on the floor ${sf(Hh)} m below the tabletop. Calculate (a) $t_1$, (b) its speed leaving the table, (c) the horizontal distance from the edge to where it lands and (d) the angle of its velocity below the horizontal just before it lands.` + psCredit("Free-Response Question 1"),
      diagram: projFig({ h: Hh, vx: v1, vy: 0, label: "", tLand: tf }),
      parts: [num("(a) Time to reach the edge", "t_1", U.s, t1), num("(b) Speed leaving the table", "v_1", U.ms, v1), num("(c) Horizontal distance", "x_f", U.m, xf), num("(d) Angle below the horizontal", "\\theta", UU.deg, ang)],
      steps: [S.say("On the table the acceleration changes with time, so integrate. Off the table it is a projectile launched horizontally."),
        S.part(0, "Time on the table"), L([`v = v_i + \\displaystyle\\int_0^t a\\,dt = 0 + \\int_0^t \\beta t\\,dt`, `v = \\tfrac{1}{2}\\beta t^2`, `x = x_i + \\displaystyle\\int_0^t v\\,dt = 0 + \\int_0^t \\tfrac{1}{2}\\beta t^2\\,dt`, `x = \\tfrac{1}{6}\\beta t^3`, `${Lt} = \\tfrac{1}{6}(${be})t_1^3`, `t_1 = \\sqrt[3]{\\dfrac{6(${Lt})}{${be}}}`, `t_1 = ${q(t1, U.s)}`]),
        S.part(1, "Speed leaving"), L([`v_1 = \\tfrac{1}{2}(${be})(${sf(t1)})^2`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(2, "Horizontal distance"), S.say("Now split into worlds. Vertically it starts with $v_{iy} = 0$ and falls " + sf(Hh) + " m; horizontally it keeps $v_1$."), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${sf(Hh)}`, `t = ${q(tf, U.s)}`, K("x").pos, `x_f = 0 + (${sf(v1)})(${sf(tf)}) + 0`, `x_f = ${q(xf, U.m)}`]),
        S.part(3, "Angle"), L([`v_{fy} = a_y t + v_{iy} = (-10)(${sf(tf)}) + 0 = ${q(-vy, U.ms)}`, `\\tan\\theta = \\dfrac{|v_{fy}|}{v_x}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${sf(v1)}}\\right)`, `\\theta = ${q(ang, UU.deg)}`])] };
  };

  // FRQ 2: a ball rolls off a sloped roof
  P.psSlopedRoof = () => {
    const th = pick([30, 37]), v0 = pick([4, 5, 6]), Hh = pick([5, 6, 8]);
    const vx = v0 * cosd(th), vy = -v0 * sind(th), t = quadRoot(-G / 2, vy, Hh), x = vx * t, vfy = vy - G * t, ang = atan(-vfy, vx);
    const tH = Math.sqrt(2 * Hh / G), xH = v0 * tH;
    return { title: "Rolling Off a Sloped Roof",
      intro: `A ball rolls down a roof that slopes at ${th}° below the horizontal and leaves the edge at ${v0} m/s, directed along the roof. The edge is ${Hh} m above level ground. Calculate (a) its time in the air, (b) the horizontal distance from the edge to where it lands, (c) the angle below the horizontal at which it hits the ground and (d) the landing distance if it had instead left the edge horizontally at the same speed.` + psCredit("Free-Response Question 2"),
      diagram: projFig({ h: Hh, vx, vy, label: `${v0} m/s`, tLand: t }),
      parts: [num("(a) Time in the air", "t", U.s, t), num("(b) Horizontal distance", "x_f", U.m, x), num("(c) Impact angle below the horizontal", "\\theta", UU.deg, ang), num("(d) Distance if launched horizontally", "x_f", U.m, xH)],
      steps: [S.say("Split into worlds, up is $+$, ground at $y = 0$. The velocity points " + th + "° below the horizontal, so its vertical component is negative."),
        L([`v_{ix} = (${v0})\\cos ${th}^\\circ = ${q(vx, U.ms)}`, `v_{iy} = -(${v0})\\sin ${th}^\\circ = ${q(vy, U.ms)}`]),
        S.part(0, "Time"), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + (${sf(vy)})t + ${Hh}`, `5t^2 + ${sf(-vy)}t - ${Hh} = 0`, `t = \\dfrac{-${sf(-vy)} + \\sqrt{(${sf(-vy)})^2 + 4(5)(${Hh})}}{2(5)}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Horizontal distance"), L([K("x").pos, `x_f = 0 + (${sf(vx)})(${sf(t)}) + 0`, `x_f = ${q(x, U.m)}`]),
        S.part(2, "Impact angle"), L([`v_{fy} = a_y t + v_{iy} = (-10)(${sf(t)}) + (${sf(vy)}) = ${q(vfy, U.ms)}`, `\\tan\\theta = \\dfrac{|v_{fy}|}{v_x}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(-vfy)}}{${sf(vx)}}\\right)`, `\\theta = ${q(ang, UU.deg)}`]),
        S.part(3, "Launched horizontally"), S.say("Now $v_{iy} = 0$ and $v_x = " + v0 + "$ m/s: it falls more slowly at first, so it stays up longer, and it moves sideways faster."), L([`0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${Hh}`, `t = ${q(tH, U.s)}`, `x_f = (${v0})(${sf(tH)})`, `x_f = ${q(xH, U.m)}`])] };
  };

  // FRQ 3: linearizing ramp data (d vs t²)
  P.psRampData = () => {
    const a = pick([0.6, 0.8, 1.0, 1.2]), ds = [0.20, 0.40, 0.60, 0.80, 1.00];
    const ts = ds.map(d => Math.sqrt(2 * d / a) * (1 + (Math.random() - 0.5) * 0.04)).map(t => Math.round(t * 100) / 100);
    const t2 = ts.map(t => t * t), slope = ds.reduce((s, d, i) => s + d * t2[i], 0) / t2.reduce((s, x) => s + x * x, 0), aExp = 2 * slope, dq = 1.5, vq = Math.sqrt(2 * aExp * dq);
    const table = `<table class="seq"><tr><th>$d$ (m)</th>${ds.map(d => `<td>${d.toFixed(2)}</td>`).join("")}</tr><tr><th>$t$ (s)</th>${ts.map(t => `<td>${t.toFixed(2)}</td>`).join("")}</tr></table>`;
    return { title: "Acceleration From Ramp Data",
      intro: `Students release a PASCO Smart Cart from rest at the top of a long ramp and record the time $t$ it takes to roll each distance $d$. The acceleration is constant.${table}(a) Which graph is a straight line through the origin? (b) Use its slope to calculate the acceleration. (c) Use your acceleration to calculate the cart's speed after it has rolled ${dq} m from rest.` + psCredit("Free-Response Question 3"),
      parts: [choice("(a) Straight-line graph", ["$d$ versus $t^2$", "$d$ versus $t$", "$d^2$ versus $t$", "$\\sqrt{d}$ versus $t^2$"], 0), num("(b) Acceleration", "a", U.ms2, aExp, { tol: 0.06 }), num(`(c) Speed after ${dq} m`, "v", U.ms, vq, { tol: 0.06 })],
      steps: [S.part(0, "Linearize"), S.say("Start from the position equation for a start from rest, and match it to $y = (\\text{slope})x$."), L([K().pos, `d = \\tfrac{1}{2}a t^2`, `\\text{slope of } d \\text{ vs } t^2 = \\tfrac{1}{2}a`]),
        S.part(1, "Slope"), S.say("Square each time and draw a best-fit line through the origin:"), L([`t^2 = ${t2.map(x => sf(x)).join(",\\ ")}\\text{ s}^2`, `\\text{slope} \\approx ${sf(slope)}\\text{ m/s}^2`, `a = 2(\\text{slope})`, `a \\approx ${q(aExp, U.ms2)}`]),
        S.say("Any answer within a few percent is fine; your best-fit line may differ a little."),
        S.part(2, "Speed"), S.say("Time isn't given, so use the equation without $t$."), L([K().vsq, `v_f^2 = 0 + 2(${sf(aExp)})(${dq} - 0)`, `v_f = ${q(vq, U.ms)}`])] };
  };

  // FRQ 4: round trips along vs. across a river
  P.psRiverTrips = () => {
    const [u, w] = pick([[5, 3], [10, 6], [5, 4], [13, 5], [10, 8]]), D = pick([100, 200, 300]);
    const T1 = D / (u + w) + D / (u - w), vac = Math.sqrt(u * u - w * w), T2 = 2 * D / vac;
    return { title: "Round Trips Along and Across a River",
      intro: `A river flows at ${w} m/s. Two boats each move at ${u} m/s relative to the water. Boat 1 goes ${D} m downstream along the bank and back. Boat 2 goes ${D} m straight across and back, heading upstream at an angle so that it moves straight across. Calculate (a) Boat 1's round-trip time $T_1$, (b) Boat 2's round-trip time $T_2$ and (c) decide which is longer.` + psCredit("Free-Response Question 4"),
      parts: [num("(a) $T_1$", "T_1", U.s, T1), num("(b) $T_2$", "T_2", U.s, T2, { traps: [[2 * D / u, "Part of Boat 2's velocity is spent canceling the current, so its speed across is less than " + u + " m/s."]] }), choice("(c) Compare", ["$T_1 > T_2$", "$T_1 < T_2$", "$T_1 = T_2$"], T1 > T2 ? 0 : T1 < T2 ? 1 : 2)],
      steps: [S.say("Start from the relative-velocity equation, $\\vec{v}_{BS} = \\vec{v}_{BW} + \\vec{v}_{WS}$ (boat, water, shore)."),
        S.part(0, "Along the river"), L([`v_{down} = ${u} + ${w} = ${u + w}\\text{ m/s}`, `v_{up} = ${u} - ${w} = ${u - w}\\text{ m/s}`, `T_1 = \\dfrac{D}{u + w} + \\dfrac{D}{u - w}`, `T_1 = \\dfrac{${D}}{${u + w}} + \\dfrac{${D}}{${u - w}}`, `T_1 = ${q(T1, U.s)}`]),
        S.part(1, "Across the river"), S.say("Boat 2's velocity relative to the shore points straight across, so the current's part is canceled and the speed across is the remaining leg of the right triangle."), L([`v_{across} = \\sqrt{u^2 - w^2}`, `v_{across} = \\sqrt{(${u})^2 - (${w})^2} = ${q(vac, U.ms)}`, `T_2 = \\dfrac{2D}{\\sqrt{u^2 - w^2}}`, `T_2 = \\dfrac{2(${D})}{${sf(vac)}}`, `T_2 = ${q(T2, U.s)}`]),
        S.part(2, "Compare"), S.say("$T_1 > T_2$. Boat 1 spends a long time crawling upstream at $u - w$, which costs more than it saves downstream. Boat 2's slowdown, from $u$ to $\\sqrt{u^2 - w^2}$, is smaller.")] };
  };

  // ---------- Skill Check drills (3 random one-step items each) ----------
  const drill = (n, title, pool) => () => {
    const items = shuffle(pool).slice(0, 3).map(f => f());
    return { title: `Skill Check ${n}: ${title}`, intro: "Quick one-step practice." + scCredit(n), parts: items.map(it => it.part), steps: items.flatMap((it, j) => [S.part(j, it.head), L(it.lines)]) };
  };
  const it = (ask, sym, unit, val, head, lines, extra) => ({ part: num(ask.replace(/\.$/, ""), sym, unit, val, extra), head, lines });

  P.sc11 = drill("1.1", "Vectors", [
    () => { const a = pick([15, 20, 25]), b = pick([40, 50, 60]); return it(`A runner goes ${a} m west, then ${b} m east. Calculate the displacement (east is +).`, "\\Delta x", U.m, b - a, "Displacement", [`\\Delta x = \\Delta x_1 + \\Delta x_2`, `\\Delta x = -${a} + ${b}`, `\\Delta x = ${q(b - a, U.m)}`]); },
    () => { const M = pick([10, 20, 8]), th = pick([30, 37, 53]); return it(`Calculate the $x$-component of ${an(M)} ${M} m displacement at ${th}° above the $+x$-axis.`, "\\Delta x", U.m, M * cosd(th), "Component", [`A_x = A\\cos\\theta`, `A_x = (${M})\\cos ${th}^\\circ`, `A_x = ${q(M * cosd(th), U.m)}`]); },
    () => { const [a, b] = pick([[6, 8], [5, 12], [8, 15], [9, 12]]); return it(`Calculate the magnitude of $(${a}\\hat{\\imath} + ${b}\\hat{\\jmath})$ m.`, "|\\vec{A}|", U.m, Math.hypot(a, b), "Magnitude", [`|\\vec{A}| = \\sqrt{A_x^2 + A_y^2}`, `|\\vec{A}| = \\sqrt{(${a})^2 + (${b})^2}`, `|\\vec{A}| = ${q(Math.hypot(a, b), U.m)}`]); },
    () => { const [a, b] = pick([[3, 4], [4, 3], [5, 12], [8, 6]]); return it(`Calculate the angle of $(-${a}\\hat{\\imath} - ${b}\\hat{\\jmath})$ m below the $-x$-axis.`, "\\theta", UU.deg, atan(b, a), "Direction", [`\\tan\\theta = \\dfrac{|A_y|}{|A_x|}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${b}}{${a}}\\right)`, `\\theta = ${q(atan(b, a), UU.deg)}`]); },
    () => { const [x, y, z] = pick([[2, -3, 6], [1, 4, 8], [2, 6, 9]]); return it(`Calculate the magnitude of $(${x}\\hat{\\imath} ${y < 0 ? "-" : "+"} ${Math.abs(y)}\\hat{\\jmath} + ${z}\\hat{k})$ m.`, "|\\vec{A}|", U.m, Math.sqrt(x * x + y * y + z * z), "3-D magnitude", [`|\\vec{A}| = \\sqrt{A_x^2 + A_y^2 + A_z^2}`, `|\\vec{A}| = \\sqrt{(${x})^2 + (${y})^2 + (${z})^2}`, `|\\vec{A}| = ${q(Math.sqrt(x * x + y * y + z * z), U.m)}`]); },
    () => { const F = pick([8, 10, 12]), th = pick([120, 135, 150]); return it(`Calculate the $x$-component of ${an(F)} ${F} N force at ${th}° counterclockwise from the $+x$-axis.`, "F_x", U.N, F * cosd(th), "Component", [`F_x = F\\cos\\theta`, `F_x = (${F})\\cos ${th}^\\circ`, `F_x = ${q(F * cosd(th), U.N)}`]); },
  ]);
  P.sc12 = drill("1.2", "Displacement, Velocity and Acceleration", [
    () => { const x1 = pick([12, 15, 20]), x2 = pick([2, 4, 6]), dt = pick([2, 4]); return it(`An object moves from $x = ${x1}$ m to $x = ${x2}$ m in ${dt} s. Calculate its average velocity.`, "v_{avg}", U.ms, (x2 - x1) / dt, "Average velocity", [`v_{avg} = \\dfrac{\\Delta x}{\\Delta t}`, `v_{avg} = \\dfrac{${x2} - ${x1}}{${dt}}`, `v_{avg} = ${q((x2 - x1) / dt, U.ms)}`]); },
    () => { const v1 = pick([4, 6, 10]), v2 = pick([16, 20, 22]), dt = pick([3, 4, 6]); return it(`A cart speeds up from ${v1} m/s to ${v2} m/s in ${dt} s. Calculate its average acceleration.`, "a_{avg}", U.ms2, (v2 - v1) / dt, "Average acceleration", [`a_{avg} = \\dfrac{\\Delta v}{\\Delta t}`, `a_{avg} = \\dfrac{${v2} - ${v1}}{${dt}}`, `a_{avg} = ${q((v2 - v1) / dt, U.ms2)}`]); },
    () => { const c = pick([2, 3, 5]), t = pick([2, 3]); return it(`$x = ${c}t^2$ (m, s). Calculate $v$ at $t = ${t}$ s.`, "v", U.ms, 2 * c * t, "Derivative", [`v = \\dfrac{dx}{dt}`, `v = ${2 * c}t`, `v = ${2 * c}(${t})`, `v = ${q(2 * c * t, U.ms)}`]); },
    () => { const [b, c] = pick([[8, 2], [12, 3], [20, 5]]); return it(`$x = 5 + ${b}t - ${c}t^2$ (m, s). Calculate when the object is at rest.`, "t", U.s, b / (2 * c), "At rest", [`v = \\dfrac{dx}{dt}`, `v = ${b} - ${2 * c}t`, `0 = ${b} - ${2 * c}t`, `t = ${q(b / (2 * c), U.s)}`]); },
    () => { const k = pick([4, 6]), t = pick([2, 3]); return it(`$a = ${k}t$ (m/s², s), starting from rest. Calculate $v$ at $t = ${t}$ s.`, "v", U.ms, k * t * t / 2, "Integral", [`v = v_i + \\displaystyle\\int_0^t a\\,dt`, `v = 0 + \\displaystyle\\int_0^{${t}} ${k}t\\,dt`, `v = ${k / 2}(${t})^2`, `v = ${q(k * t * t / 2, U.ms)}`]); },
    () => { const [v0, k, T] = pick([[20, 4, 5], [12, 2, 4], [30, 6, 5]]); return it(`$v = ${v0} - ${k}t$ (m/s, s). Calculate the displacement from $t = 0$ to $t = ${T}$ s.`, "\\Delta x", U.m, v0 * T - k * T * T / 2, "Integral", [`\\Delta x = \\displaystyle\\int_0^{t} v\\,dt`, `\\Delta x = \\displaystyle\\int_0^{${T}} (${v0} - ${k}t)\\,dt`, `\\Delta x = ${v0}(${T}) - ${k / 2}(${T})^2`, `\\Delta x = ${q(v0 * T - k * T * T / 2, U.m)}`]); },
  ]);
  P.sc13 = drill("1.3", "Constant Acceleration and Graphs", [
    () => { const a = pick([2, 3, 4]), t = pick([4, 5]); return it(`From rest, a car speeds up at ${a} m/s² for ${t} s. Calculate its final speed.`, "v_f", U.ms, a * t, "Velocity equation", [K().vel, `v_f = (${a})(${t}) + 0`, `v_f = ${q(a * t, U.ms)}`]); },
    () => { const v = pick([20, 25, 30]), a = pick([4, 5]); return it(`A car moving at ${v} m/s brakes at ${a} m/s². Calculate its stopping distance.`, "\\Delta x", U.m, v * v / (2 * a), "No time given", [K().vsq, `0 = (${v})^2 + 2(-${a})\\Delta x`, `\\Delta x = \\dfrac{(${v})^2}{2(${a})}`, `\\Delta x = ${q(v * v / (2 * a), U.m)}`]); },
    () => { const t = pick([2, 3]); return it(`A ball is dropped from rest. Calculate how far it falls in ${t} s.`, "\\Delta y", U.m, 5 * t * t, "Position equation", [K("y").pos, `y_f - y_i = \\tfrac{1}{2}(-10)(${t})^2 + 0`, `\\Delta y = ${-5 * t * t}\\text{ m}`, `\\text{distance} = ${q(5 * t * t, U.m)}`]); },
    () => { const v = pick([15, 20, 25]); return it(`A ball is thrown straight up at ${v} m/s. Calculate its maximum height.`, "h", U.m, v * v / 20, "Top of the flight", [K("y").vsq, `0 = (${v})^2 + 2(-10)h`, `h = \\dfrac{(${v})^2}{2(10)}`, `h = ${q(v * v / 20, U.m)}`]); },
    () => { const v = pick([60, 80]), a = pick([3, 4]); return it(`A jet starts from rest and needs ${v} m/s to take off, accelerating at ${a} m/s². Calculate the runway length.`, "\\Delta x", U.m, v * v / (2 * a), "Runway", [K().vsq, `(${v})^2 = 0 + 2(${a})\\Delta x`, `\\Delta x = \\dfrac{(${v})^2}{2(${a})}`, `\\Delta x = ${q(v * v / (2 * a), U.m)}`]); },
    () => { const v1 = pick([3, 4]), v2 = pick([7, 9]), t = pick([2, 4]); return it(`On a $v$–$t$ graph the line goes from ${v1} m/s at $t = 0$ to ${v2} m/s at $t = ${t}$ s. Calculate the displacement.`, "\\Delta x", U.m, (v1 + v2) * t / 2, "Area", [`\\Delta x = \\displaystyle\\int v\\,dt = \\text{area}`, `\\Delta x = \\tfrac{1}{2}(${v1} + ${v2})(${t})`, `\\Delta x = ${q((v1 + v2) * t / 2, U.m)}`]); },
  ]);
  P.sc14 = drill("1.4", "Relative Motion", [
    () => { const va = pick([25, 30]), vb = pick([18, 20]); return it(`Car A drives at ${va} m/s and car B at ${vb} m/s toward each other. Calculate the speed of A relative to B.`, "v_{AB}", U.ms, va + vb, "Head-on", [`\\vec{v}_{AG} = \\vec{v}_{AB} + \\vec{v}_{BG}`, `v_{AB} = v_{AG} - v_{BG}`, `v_{AB} = ${va} - (-${vb})`, `v_{AB} = ${q(va + vb, U.ms)}`]); },
    () => { const vp = pick([200, 250]), w = pick([30, 40]); return it(`A plane with airspeed ${vp} m/s flies into a ${w} m/s headwind. Calculate its ground speed.`, "v_{PG}", U.ms, vp - w, "Headwind", [`\\vec{v}_{PG} = \\vec{v}_{PA} + \\vec{v}_{AG}`, `v_{PG} = ${vp} + (-${w})`, `v_{PG} = ${q(vp - w, U.ms)}`]); },
    () => { const [u, c] = pick([[5, 1.2], [4, 3], [3, 4]]), w = pick([60, 100]); return it(`A boat heads straight across a ${w} m river at ${u} m/s relative to the water; the current is ${c} m/s. Calculate the crossing time.`, "t", U.s, w / u, "Across only", [`\\vec{v}_{BS} = \\vec{v}_{BW} + \\vec{v}_{WS}`, `v_y = ${u}\\text{ m/s (the current is along the river)}`, `t = \\dfrac{\\Delta y}{v_y} = \\dfrac{${w}}{${u}}`, `t = ${q(w / u, U.s)}`]); },
    () => { const [vr, vc] = pick([[8, 6], [12, 5], [4, 3]]); return it(`Rain falls straight down at ${vr} m/s and a car drives at ${vc} m/s. Calculate the rain's speed relative to the car.`, "v_{RC}", U.ms, Math.hypot(vr, vc), "Rain", [`\\vec{v}_{RC} = \\vec{v}_{RG} - \\vec{v}_{CG}`, `v_{RC} = \\sqrt{(${vr})^2 + (${vc})^2}`, `v_{RC} = ${q(Math.hypot(vr, vc), U.ms)}`]); },
    () => { const vs = pick([1.0, 1.5]), vw = pick([1.2, 1.5]); return it(`You walk at ${sf(vw)} m/s up an escalator that moves up at ${sf(vs)} m/s. Calculate your speed relative to the ground.`, "v_{YG}", U.ms, vs + vw, "Escalator", [`\\vec{v}_{YG} = \\vec{v}_{YE} + \\vec{v}_{EG}`, `v_{YG} = ${sf(vw)} + ${sf(vs)}`, `v_{YG} = ${q(vs + vw, U.ms)}`]); },
    () => { const vs = pick([1.5, 2.0]), c = pick([0.5, 1.0]), d = pick([60, 90]); return it(`A swimmer swims at ${sf(vs)} m/s relative to the water, upstream against a ${sf(c)} m/s current. Calculate the time to go ${d} m upstream.`, "t", U.s, d / (vs - c), "Upstream", [`\\vec{v}_{SG} = \\vec{v}_{SW} + \\vec{v}_{WG}`, `v_{SG} = ${sf(vs)} - ${sf(c)} = ${q(vs - c, U.ms)}`, `t = \\dfrac{${d}}{${sf(vs - c)}}`, `t = ${q(d / (vs - c), U.s)}`]); },
  ]);
  P.sc15 = drill("1.5", "Projectiles", [
    () => { const h = pick([1.25, 1.8, 0.8]), v = pick([3, 4, 5]); const t = Math.sqrt(2 * h / G); return it(`A ball rolls off a ${sf(h)} m high ledge at ${v} m/s. Calculate how far from the base it lands.`, "x_f", U.m, v * t, "Horizontal launch", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${sf(h)}`, `t = ${q(t, U.s)}`, `x_f = v_x t = (${v})(${sf(t)})`, `x_f = ${q(v * t, U.m)}`]); },
    () => { const v = pick([20, 25]), th = pick([37, 53]); return it(`Calculate the vertical component of a ${v} m/s launch at ${th}° above the horizontal.`, "v_{iy}", U.ms, v * sind(th), "Component", [`v_{iy} = v\\sin\\theta`, `v_{iy} = (${v})\\sin ${th}^\\circ`, `v_{iy} = ${q(v * sind(th), U.ms)}`]); },
    () => { const v = pick([15, 20, 25]), th = pick([37, 53]); const vy = v * sind(th); return it(`A ball is launched at ${v} m/s, ${th}° above level ground. Calculate its time in the air.`, "t", U.s, 2 * vy / G, "Time in the air", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + (${v}\\sin ${th}^\\circ)t + 0`, `t = \\dfrac{2(${sf(vy)})}{10}`, `t = ${q(2 * vy / G, U.s)}`]); },
    () => { const v = pick([20, 25]), th = pick([37, 53]); return it(`A ball is launched at ${v} m/s, ${th}° above the horizontal. Calculate its speed at the top of its path.`, "v", U.ms, v * cosd(th), "At the top", [`v_{x} = v\\cos\\theta\\;\\text{(constant)}`, `v_{y} = 0\\;\\text{at the top}`, `v = (${v})\\cos ${th}^\\circ`, `v = ${q(v * cosd(th), U.ms)}`]); },
    () => { const h = pick([45, 80, 125]), v = pick([40, 50]); const t = Math.sqrt(2 * h / G); return it(`A plane flying horizontally at ${v} m/s, ${h} m up, drops a package. Calculate how far ahead of the drop point it lands.`, "x_f", U.m, v * t, "Package drop", [K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${h}`, `t = ${q(t, U.s)}`, `x_f = (${v})(${sf(t)})`, `x_f = ${q(v * t, U.m)}`]); },
    () => { const [a, b, t] = pick([[2, 3, 2], [3, 4, 1], [1, 6, 3]]); return it(`$\\vec{r} = ${a}t^2\\hat{\\imath} + ${b}t\\,\\hat{\\jmath}$ (m, s). Calculate the speed at $t = ${t}$ s.`, "v", U.ms, Math.hypot(2 * a * t, b), "Derivative", [`\\vec{v} = \\dfrac{d\\vec{r}}{dt} = ${2 * a}t\\,\\hat{\\imath} + ${b}\\hat{\\jmath}`, `v = \\sqrt{(${2 * a * t})^2 + (${b})^2}`, `v = ${q(Math.hypot(2 * a * t, b), U.ms)}`]); },
  ]);

  window.APC_PRACTICE1 = window.APC_PRACTICE1 || {};
  Object.assign(window.APC_PRACTICE1, P);
})();
