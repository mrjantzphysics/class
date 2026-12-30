// AP Physics C Unit 1 (Kinematics) online practice bank, part 2: Sections 1.4–1.5 (Riley 12-18).
// Our own versions of end-of-chapter questions in Knight, Physics for Scientists and Engineers, Ch. 4 "Kinematics in Two
// Dimensions" (relative motion, projectiles, vector kinematics); the book is credited by question number only.
// Conventions: g = 10 m/s², every solution starts from a fundamental equation. Loaded after practice-apc1.js.
(function () {
  const H = window.APC_PRACTICE1 && window.APC_PRACTICE1._h;
  if (!H) return;
  const { an, D2R, sf, S, pick, shuffle, U, q, num, choice, mc, L, G, credit, cosd, sind, svg, tx, ln, pv, atan, UU, K, quadRoot, vecFig, projFig, riverFig } = H;
  const P = {};
  const rel = "\\vec{v}_{AC} = \\vec{v}_{AB} + \\vec{v}_{BC}";
  const relSay = "Start from the relative-velocity equation: the velocity of A relative to C is the velocity of A relative to B plus the velocity of B relative to C.";

  // tip-to-tail: vector a from the origin, b from a's tip, and their sum from the origin
  function triFig(a, b, la, lb, ls) {
    const s = [a[0] + b[0], a[1] + b[1]], pts = [[0, 0], a, s], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1), k = 140 / span;
    const cx = 140 - k * (Math.max(...xs) + Math.min(...xs)) / 2, cy = 104 + k * (Math.max(...ys) + Math.min(...ys)) / 2, X = x => cx + k * x, Y = y => cy - k * y;
    const arrow = (p, q, c, lab, dx, dy, al) => { const mx = (X(p[0]) + X(q[0])) / 2, my = (Y(p[1]) + Y(q[1])) / 2;
      return ln(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), { c, ar: 1, w: 2.2 }) + tx(mx + dx, my + dy, lab, { s: 11, c, a: al }); };
    return svg(arrow([0, 0], a, "#1a4fb0", la, -8, 4, "end") + arrow(a, s, "#555", lb, 0, -8, "middle") + arrow([0, 0], s, "#b03a1a", ls, 8, 4, "start"), 280, 200);
  }
  // =====================================================================
  // 1.4 Reference frames and relative motion
  // =====================================================================

  // Ch. 4 Ex. 18: a round trip up and down a river vs. the same trip in still water
  P.riverRoundTrip = () => {
    const u = pick([4, 5, 6]), c = pick([1, 2]), D = pick([600, 900, 1200]);
    const tUp = D / (u - c), tDown = D / (u + c), T = tUp + tDown, T0 = 2 * D / u;
    return { title: "Round Trip on a River",
      intro: `A boat moves at ${u} m/s relative to the water. The river's current is ${c} m/s. The boat goes ${D} m upstream and then ${D} m back downstream. Calculate (a) the time for the round trip and (b) how much longer it takes than the same round trip on still water.` + credit(4, "Exercise 18"),
      parts: [num("(a) Round-trip time", "T", U.s, T, { traps: [[T0, "That is the still-water time. The current slows the trip upstream more than it speeds the trip downstream."]] }), num("(b) Extra time", "\\Delta T", U.s, T - T0)],
      steps: [S.say(relSay + " Here A is the boat, B is the water and C is the shore. Along the river the vectors line up, so the speeds add or subtract."),
        S.part(0, "Round trip"), L([rel, `v_{up} = ${u} - ${c} = ${u - c}\\text{ m/s}`, `v_{down} = ${u} + ${c} = ${u + c}\\text{ m/s}`, `\\Delta t = \\dfrac{\\Delta x}{v}`, `T = \\dfrac{${D}}{${u - c}} + \\dfrac{${D}}{${u + c}}`, `T = ${sf(tUp)} + ${sf(tDown)}`, `T = ${q(T, U.s)}`]),
        S.part(1, "Compare with still water"), L([`T_0 = \\dfrac{2(${D})}{${u}} = ${q(T0, U.s)}`, `\\Delta T = ${sf(T)} - ${sf(T0)}`, `\\Delta T = ${q(T - T0, U.s)}`]),
        S.say("The boat spends more time going slowly upstream than it saves going quickly downstream, so the current always makes the round trip longer.")] };
  };

  // Ch. 4 Ex. 19: walking on a moving walkway
  P.walkway = () => {
    const [t1, t2] = pick([[60, 40], [90, 60], [60, 30], [120, 40], [45, 30]]), Lw = pick([60, 90, 120]);
    const vs = Lw / t1, vw = Lw / t2, t3 = Lw / (vs + vw);
    return { title: "Walking on a Moving Walkway",
      intro: `An airport walkway is ${Lw} m long. Standing still on it, Mrs. Gordon rides from end to end in ${t1} s. Walking on the floor beside it, she covers the same distance in ${t2} s. Calculate (a) the walkway's speed, (b) her walking speed and (c) the time to cover the length if she walks at the same pace on the moving walkway.` + credit(4, "Exercise 19"),
      parts: [num("(a) Walkway speed", "v_{WG}", U.ms, vs), num("(b) Walking speed", "v_{PW}", U.ms, vw), num("(c) Time walking on the walkway", "t", U.s, t3, { traps: [[(t1 + t2) / 2, "Times don't average. Add the velocities, then divide the length by the total speed."]] })],
      steps: [S.part(0, "Walkway"), L([`v = \\dfrac{\\Delta x}{\\Delta t}`, `v_{WG} = \\dfrac{${Lw}}{${t1}}`, `v_{WG} = ${q(vs, U.ms)}`]),
        S.part(1, "Walking"), L([`v_{PW} = \\dfrac{${Lw}}{${t2}}`, `v_{PW} = ${q(vw, U.ms)}`]),
        S.part(2, "Walking on the walkway"), S.say(relSay + " Here A is Mrs. Gordon (P), B is the walkway (W) and C is the ground (G). Both velocities point the same way, so they add."),
        L([`\\vec{v}_{PG} = \\vec{v}_{PW} + \\vec{v}_{WG}`, `v_{PG} = ${sf(vw)} + ${sf(vs)} = ${q(vs + vw, U.ms)}`, `t = \\dfrac{\\Delta x}{v_{PG}}`, `t = \\dfrac{${Lw}}{${sf(vs + vw)}}`, `t = ${q(t3, U.s)}`])] };
  };

  // Ch. 4 Ex. 20 and 21: a boat aimed straight across a river drifts downstream
  P.rowerAcross = () => {
    const u = pick([2, 3, 4, 5]), c = pick([1, 1.5, 2]), w = pick([60, 80, 100, 120]);
    const t = w / u, drift = c * t, sp = Math.hypot(u, c);
    return { title: "Aimed Straight Across a River",
      intro: `Mr. Peck rows a boat at ${u} m/s relative to the water, always pointing straight across a river ${w} m wide. The current flows at ${c} m/s. Calculate (a) the time to cross, (b) how far downstream he lands and (c) his speed relative to the shore.` + credit(4, "Exercises 20 and 21"),
      diagram: riverFig({ w: `${w} m`, cur: `${c} m/s`, head: 0, label: `${u} m/s` }),
      parts: [num("(a) Time to cross", "t", U.s, t, { traps: [[w / sp, "Only the across part of the velocity carries him across. The current doesn't help or hurt that."]] }), num("(b) Distance downstream", "x", U.m, drift), num("(c) Speed relative to the shore", "v_{BS}", U.ms, sp)],
      steps: [S.say(relSay + " Here A is the boat (B), B is the water (W) and C is the shore (S). Take $x$ downstream and $y$ straight across."),
        L([`\\vec{v}_{BS} = \\vec{v}_{BW} + \\vec{v}_{WS}`, `\\vec{v}_{BS} = (${sf(c)}\\hat{\\imath} + ${u}\\hat{\\jmath})\\text{ m/s}`]),
        S.part(0, "Crossing time"), S.say("The motion across depends only on the $y$-component."), L([`\\Delta y = v_y t`, `t = \\dfrac{${w}}{${u}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Downstream drift"), L([`\\Delta x = v_x t`, `\\Delta x = (${sf(c)})(${sf(t)})`, `\\Delta x = ${q(drift, U.m)}`]),
        S.part(2, "Speed"), L([`v_{BS} = \\sqrt{v_x^2 + v_y^2}`, `v_{BS} = \\sqrt{(${sf(c)})^2 + (${u})^2}`, `v_{BS} = ${q(sp, U.ms)}`])] };
  };

  // Ch. 4 Ex. 21, P 42 and Challenge 85: aiming upstream to land directly across
  P.headingAcross = () => {
    const [u, c] = pick([[5, 3], [10, 6], [5, 4], [10, 8], [2.5, 1.5]]), w = pick([40, 60, 80, 120]);
    const th = Math.asin(c / u) / D2R, vy = Math.sqrt(u * u - c * c), t = w / vy;
    const who = pick([["A duck", "swims"], ["A kayaker", "paddles"], ["A swimmer", "swims"]]);
    return { title: "Aiming Upstream to Go Straight Across",
      intro: `${who[0]} ${who[1]} at ${sf(u)} m/s relative to the water in a river ${w} m wide with ${an(sf(c))} ${sf(c)} m/s current. To land directly across from the start, it must head partly upstream. Calculate (a) the angle of its heading measured upstream from straight across and (b) the time to cross.` + credit(4, "Exercise 21, Problem 42 and Challenge Problem 85"),
      diagram: riverFig({ w: `${w} m`, cur: `${sf(c)} m/s`, head: Math.round(th), label: `${sf(u)} m/s` }),
      parts: [num("(a) Heading upstream from straight across", "\\theta", UU.deg, th, { traps: [[atan(c, u), "The water-relative velocity is the hypotenuse, so use $\\sin\\theta$, not $\\tan\\theta$."]] }), num("(b) Time to cross", "t", U.s, t, { traps: [[w / u, "Part of the velocity is spent canceling the current, so the speed across is less than " + sf(u) + " m/s."]] })],
      steps: [S.say(relSay + " Take $x$ downstream and $y$ straight across. The swimmer's velocity relative to the shore must point straight across, so its $x$-component is zero."),
        S.part(0, "Heading"), L([`\\vec{v}_{AS} = \\vec{v}_{AW} + \\vec{v}_{WS}`, `x:\\; 0 = -${sf(u)}\\sin\\theta + ${sf(c)}`, `\\sin\\theta = \\dfrac{${sf(c)}}{${sf(u)}}`, `\\theta = \\sin^{-1}\\left(\\dfrac{${sf(c)}}{${sf(u)}}\\right)`, `\\theta = ${q(th, UU.deg)}`]),
        S.part(1, "Time"), L([`y:\\; v_y = ${sf(u)}\\cos\\theta`, `v_y = ${sf(u)}\\cos ${sf(th)}^\\circ = ${q(vy, U.ms)}`, `t = \\dfrac{\\Delta y}{v_y}`, `t = \\dfrac{${w}}{${sf(vy)}}`, `t = ${q(t, U.s)}`])] };
  };

  // Ch. 4 Ex. 22, P 61: velocity of one car relative to another at a right angle
  P.perpendicularCars = () => {
    const vA = pick([15, 20, 25]), vB = pick([20, 25, 30].filter(v => v !== vA));
    const vr = Math.hypot(vA, vB), ang = atan(vA, vB);
    return { title: "Velocity of One Car Relative to Another",
      intro: `Car A drives east at ${vA} m/s. Car B drives north at ${vB} m/s. Calculate (a) the speed of car B as seen by the driver of car A and (b) the direction of that velocity as an angle west of north.` + credit(4, "Exercise 22 and Problem 61"),
      diagram: vecFig([{ x: vA, y: 0, label: "car A" }, { x: 0, y: vB, label: "car B" }, { x: -vA, y: vB, label: "B rel. A", c: "#b03a1a" }]),
      parts: [num("(a) Speed of B relative to A", "v_{BA}", U.ms, vr, { traps: [[vB - vA, "The velocities are perpendicular, so they combine like the sides of a right triangle."], [vA + vB, "The velocities are perpendicular, so they combine like the sides of a right triangle."]] }),
        num("(b) Angle west of north", "\\theta", UU.deg, ang, { traps: [[90 - ang, "That angle is measured from the east–west line. Measure from north."]] })],
      steps: [S.say(relSay + " Here A is car B, B is car A and C is the ground. Solve for the velocity of B relative to A. Take east as $+x$ and north as $+y$."),
        L([`\\vec{v}_{BG} = \\vec{v}_{BA} + \\vec{v}_{AG}`, `\\vec{v}_{BA} = \\vec{v}_{BG} - \\vec{v}_{AG}`, `\\vec{v}_{BA} = ${vB}\\hat{\\jmath} - ${vA}\\hat{\\imath}`]),
        S.part(0, "Speed"), L([`v_{BA} = \\sqrt{(-${vA})^2 + (${vB})^2}`, `v_{BA} = ${q(vr, U.ms)}`]),
        S.part(1, "Direction"), S.say("The $x$-component points west and the $y$-component points north. Measured from north, the west part is opposite the angle."),
        L([`\\tan\\theta = \\dfrac{${vA}}{${vB}}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${vA}}{${vB}}\\right)`, `\\theta = ${q(ang, UU.deg)}`])] };
  };

  // Ch. 4 P 62: rain streaks on a car's side window
  P.rainAngle = () => {
    const vc = pick([10, 12, 15, 20]), th = pick([30, 37, 45, 53, 60]);
    const vr = vc / Math.tan(th * D2R), vrel = vc / Math.sin(th * D2R);
    return { title: "Rain Streaks on a Moving Car",
      intro: `Rain falls straight down. Mrs. McCarthy drives at ${vc} m/s and sees the raindrops streak across her side window at ${th}° from the vertical. Calculate (a) the speed of the rain relative to the ground and (b) the speed of the rain relative to the car.` + credit(4, "Problem 62") + `<br><span class="small credit">Also a variation of the Unit 1 Problem Set, problem 15.</span>`,
      parts: [num("(a) Rain speed relative to the ground", "v_{RG}", U.ms, vr, { traps: [[vc * Math.tan(th * D2R), "The angle is measured from the vertical, so the car's speed is opposite it: $\\tan\\theta = \\dfrac{v_{CG}}{v_{RG}}$."]] }), num("(b) Rain speed relative to the car", "v_{RC}", U.ms, vrel)],
      steps: [S.say(relSay + " Here A is the rain (R), B is the car (C) and C is the ground (G). Solve for the rain's velocity relative to the car. Take the car's motion as $+x$ and up as $+y$."),
        L([`\\vec{v}_{RG} = \\vec{v}_{RC} + \\vec{v}_{CG}`, `\\vec{v}_{RC} = \\vec{v}_{RG} - \\vec{v}_{CG}`, `\\vec{v}_{RC} = -v_{RG}\\hat{\\jmath} - ${vc}\\hat{\\imath}`]),
        S.say("Relative to the car, the rain moves backward at the car's speed and down at the rain's speed. The streak's angle from the vertical has the backward part opposite it."),
        S.part(0, "Rain speed"), L([`\\tan\\theta = \\dfrac{v_{CG}}{v_{RG}}`, `v_{RG} = \\dfrac{${vc}}{\\tan ${th}^\\circ}`, `v_{RG} = ${q(vr, U.ms)}`]),
        S.part(1, "Relative to the car"), L([`v_{RC} = \\sqrt{v_{CG}^2 + v_{RG}^2}`, `v_{RC} = \\sqrt{(${vc})^2 + (${sf(vr)})^2}`, `v_{RC} = ${q(vrel, U.ms)}`])] };
  };

  // Ch. 4 P 61 and 63 style: a plane in a crosswind
  P.planeWind = () => {
    const [va, w] = pick([[200, 40], [250, 50], [150, 30], [180, 60], [100, 20]]), D = pick([300, 450, 600]) * 1000;
    const th = Math.asin(w / va) / D2R, vg = Math.sqrt(va * va - w * w), t = D / vg;
    return { title: "Flying Due North in a Crosswind",
      intro: `A small plane flies at ${va} m/s relative to the air. A wind blows from west to east at ${w} m/s. The pilot wants to travel due north to a city ${D / 1000} km away. Calculate (a) the heading, as an angle west of north, (b) the plane's speed relative to the ground and (c) the flight time in minutes.` + credit(4, "Problems 61 and 63"),
      diagram: triFig([-w, Math.sqrt(va * va - w * w)], [w, 0], "plane rel. air", "wind", "plane rel. ground"),
      parts: [num("(a) Heading west of north", "\\theta", UU.deg, th), num("(b) Ground speed", "v_{PG}", U.ms, vg, { traps: [[va, "Part of the airspeed is spent canceling the wind."], [Math.hypot(va, w), "The ground velocity points due north; it's the leg of the triangle, not the hypotenuse."]] }), num("(c) Flight time", "t", "\\text{ min}", t / 60)],
      steps: [S.say(relSay + " Here A is the plane (P), B is the air (A) and C is the ground (G). Take east as $+x$ and north as $+y$. The ground velocity must point due north, so its $x$-component is zero."),
        S.part(0, "Heading"), L([`\\vec{v}_{PG} = \\vec{v}_{PA} + \\vec{v}_{AG}`, `x:\\; 0 = -${va}\\sin\\theta + ${w}`, `\\sin\\theta = \\dfrac{${w}}{${va}}`, `\\theta = ${q(th, UU.deg)}`]),
        S.part(1, "Ground speed"), L([`y:\\; v_{PG} = ${va}\\cos\\theta`, `v_{PG} = ${va}\\cos ${sf(th)}^\\circ`, `v_{PG} = ${q(vg, U.ms)}`]),
        S.part(2, "Time"), L([`t = \\dfrac{\\Delta y}{v_{PG}}`, `t = \\dfrac{${D}}{${sf(vg)}} = ${q(t, U.s)}`, `t = ${sf(t / 60)}\\text{ min}`])] };
  };

  // Ch. 4 CQ 6, 9–11: reference-frame ideas
  P.frameIdeas = () => {
    const pool = shuffle([
      ["A passenger on a train moving at constant velocity drops a ball. Where does it land, as seen by the passenger?", ["Directly below where it was dropped.", "Behind the point below where it was dropped.", "In front of the point below where it was dropped.", "It depends on the train's speed."], ["Correct: the ball keeps the train's horizontal velocity, so relative to the train it falls straight down.", "That would happen only if the train sped up while the ball fell.", "That would happen only if the train slowed down while the ball fell.", "At constant velocity the train's speed doesn't matter: the ball shares it."]],
      ["The same ball dropped on the moving train is watched by someone standing on the ground. What path does that person see?", ["A parabola curving down.", "A straight vertical line.", "A straight slanted line.", "A circle."], ["Correct: the ball has the train's horizontal velocity and speeds up vertically, the shape of a projectile's path.", "That is the passenger's view, not the ground's.", "Its vertical speed keeps growing, so the path curves.", "Nothing pulls it toward a center."]],
      ["Two observers move at constant velocity relative to each other. How do the accelerations they measure for the same object compare?", ["They are the same.", "They differ by the relative velocity.", "They are opposite.", "They depend on which observer is moving."], ["Correct: the relative velocity is constant, so it adds nothing to the change in velocity.", "The relative velocity changes velocities, not accelerations.", "Only the velocities shift; the change in velocity is the same.", "Neither frame is special when the relative velocity is constant."]],
      ["Car A passes car B on a highway. Both drive north, A at 30 m/s and B at 25 m/s. What is the velocity of B relative to A?", ["5 m/s south.", "5 m/s north.", "55 m/s south.", "25 m/s north."], ["Correct: $v_{BA} = v_B - v_A = 25 - 30 = -5$ m/s, and negative is south.", "From A, B falls behind, so it moves backward (south).", "The velocities point the same way, so they subtract.", "That is B's velocity relative to the ground."]],
      ["A boat heads straight across a river with a current. Compared with crossing still water, the time to cross is", ["the same.", "longer.", "shorter.", "longer or shorter, depending on the current's direction."], ["Correct: the current only adds a downstream component; the across component is unchanged.", "The current is perpendicular to the heading, so it doesn't slow the crossing.", "The current adds no velocity across the river.", "Either current direction is along the river, so neither changes the across motion."]],
    ]).slice(0, 3);
    return { title: "Reference Frame Ideas",
      intro: "Answer each question." + credit(4, "Conceptual Questions 6, 9, 10 and 11"),
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // =====================================================================
  // 1.5 Vectors and motion in two dimensions
  // =====================================================================
  const xyWorlds = "Split the motion into two worlds. Horizontally there is no acceleration; vertically the acceleration is $-g$. Both worlds share the same time.";

  // Ch. 4 Ex. 11, 13, 14, 17 and P 54: launched horizontally
  P.horizontalLaunch = () => {
    const ctx = pick([["A ball rolls off a lab table", [0.8, 1.25, 1.8]], ["Mr. Lehman's motorcycle leaves a horizontal ramp on top of a wall", [5, 7.2, 11.25]], ["A stone is thrown horizontally from a cliff", [20, 45, 80]]]);
    const h = pick(ctx[1]), v = pick(h < 2 ? [1.5, 2, 3] : h < 15 ? [10, 15, 20] : [8, 12, 15]);
    const t = Math.sqrt(2 * h / G), x = v * t, vy = G * t, sp = Math.hypot(v, vy), ang = atan(vy, v);
    return { title: "Launched Horizontally",
      intro: `${ctx[0]} at ${v} m/s, ${sf(h)} m above the ground. Calculate (a) the time it is in the air, (b) the horizontal distance it travels before landing, (c) its speed just before landing and (d) the angle of its velocity below the horizontal just before landing.` + credit(4, "Exercises 11, 13, 14 and 17, and Problem 54"),
      diagram: projFig({ h, vx: v, vy: 0, label: `${v} m/s`, tLand: t }),
      parts: [num("(a) Time in the air", "t", U.s, t), num("(b) Horizontal distance", "x_f", U.m, x), num("(c) Landing speed", "v", U.ms, sp, { traps: [[vy, "That is only the vertical part. Combine it with the horizontal part."]] }), num("(d) Angle below the horizontal", "\\theta", UU.deg, ang)],
      steps: [S.say(xyWorlds + ` Put the origin on the ground below the launch point, up is $+$. Launched horizontally means $v_{iy} = 0$.`),
        S.part(0, "Time"), S.say("The y-world has three knowns ($y_i$, $y_f$, $v_{iy}$), so use the position equation."), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${sf(h)}`, `t = \\sqrt{\\dfrac{2(${sf(h)})}{10}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Horizontal distance"), L([K("x").pos, `x_f = 0 + (${v})(${sf(t)}) + 0`, `x_f = ${q(x, U.m)}`]),
        S.part(2, "Landing speed"), L([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (-10)(${sf(t)}) + 0 = ${q(-vy, U.ms)}`, `v = \\sqrt{v_x^2 + v_{fy}^2}`, `v = \\sqrt{(${v})^2 + (${sf(-vy)})^2}`, `v = ${q(sp, U.ms)}`]),
        S.part(3, "Angle"), L([`\\tan\\theta = \\dfrac{|v_{fy}|}{v_x}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${v}}\\right)`, `\\theta = ${q(ang, UU.deg)}`])] };
  };

  // Ch. 4 P 47 and 49: launched at an angle over level ground
  P.angledLevel = () => {
    const v = pick([15, 20, 25, 30]), th = pick([30, 37, 45, 53, 60]);
    const vx = v * cosd(th), vy = v * sind(th), T = 2 * vy / G, R = vx * T, H = vy * vy / (2 * G);
    const who = pick(["Mr. Madigan hits a baseball", "Mrs. Luksic throws a softball", "Mr. Graham kicks a football", "A water balloon is launched"]);
    return { title: "Launched at an Angle Over Level Ground",
      intro: `${who} from ground level at ${v} m/s, ${th}° above the horizontal. Air resistance is negligible. Calculate (a) its time in the air, (b) its range and (c) its maximum height.` + credit(4, "Problems 47 and 49"),
      diagram: projFig({ h: 0, vx, vy, label: `${v} m/s, ${th}°`, tLand: T }),
      parts: [num("(a) Time in the air", "t", U.s, T, { traps: [[T / 2, "That is the time to the top. The trip down takes just as long."]] }), num("(b) Range", "x_f", U.m, R), num("(c) Maximum height", "y_{max}", U.m, H)],
      steps: [S.say(xyWorlds + " Put the origin at the launch point, up is $+$."), L([`v_{ix} = v\\cos\\theta = (${v})\\cos ${th}^\\circ = ${q(vx, U.ms)}`, `v_{iy} = v\\sin\\theta = (${v})\\sin ${th}^\\circ = ${q(vy, U.ms)}`]),
        S.part(0, "Time in the air"), S.say("It lands at the same height it started, so $y_f = 0$. Factor out $t$; the root $t = 0$ is the launch."), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + ${sf(vy)}t + 0`, `0 = t(${sf(vy)} - 5t)`, `t = \\dfrac{${sf(vy)}}{5}`, `t = ${q(T, U.s)}`]),
        S.part(1, "Range"), L([K("x").pos, `x_f = 0 + (${sf(vx)})(${sf(T)}) + 0`, `x_f = ${q(R, U.m)}`]),
        S.part(2, "Maximum height"), S.say("At the top the vertical velocity is zero for an instant. Time isn't needed, so use the equation without $t$."), L([`v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)`, `0 = (${sf(vy)})^2 + 2(-10)(y_{max} - 0)`, `y_{max} = \\dfrac{(${sf(vy)})^2}{2(10)}`, `y_{max} = ${q(H, U.m)}`])] };
  };

  // Ch. 4 Ex. 15, P 56 and 57: launched upward at an angle from a height, lands lower
  P.offHeight = () => {
    const v = pick([10, 15, 20]), th = pick([30, 37, 53]), h = pick([10, 15, 20, 25]);
    const vx = v * cosd(th), vy = v * sind(th), t = quadRoot(-G / 2, vy, h), x = vx * t, vfy = vy - G * t, sp = Math.hypot(vx, vfy);
    const who = pick(["A rock is thrown from the top of a cliff", "Mrs. Kraus throws a ball from the roof of the school", "A ball is kicked off the edge of a bleacher deck"]);
    return { title: "Launched at an Angle From a Height",
      intro: `${who}, ${h} m above the ground, at ${v} m/s and ${th}° above the horizontal. Calculate (a) the time it is in the air, (b) how far from the base it lands and (c) its speed just before landing.` + credit(4, "Exercise 15 and Problems 56 and 57"),
      diagram: projFig({ h, vx, vy, label: `${v} m/s, ${th}°`, tLand: t }),
      parts: [num("(a) Time in the air", "t", U.s, t, { traps: [[2 * vy / G, "That is when it returns to the launch height. It keeps falling another " + h + " m."]] }), num("(b) Horizontal distance", "x_f", U.m, x), num("(c) Landing speed", "v", U.ms, sp)],
      steps: [S.say(xyWorlds + " Put the origin on the ground below the launch point, up is $+$."), L([`v_{ix} = (${v})\\cos ${th}^\\circ = ${q(vx, U.ms)}`, `v_{iy} = (${v})\\sin ${th}^\\circ = ${q(vy, U.ms)}`]),
        S.part(0, "Time"), L([K("y").pos, `0 = \\tfrac{1}{2}(-10)t^2 + ${sf(vy)}t + ${h}`, `5t^2 - ${sf(vy)}t - ${h} = 0`]),
        S.say("Use the quadratic formula and keep the positive root (the negative root is before the launch)."), L([`t = \\dfrac{${sf(vy)} + \\sqrt{(${sf(vy)})^2 + 4(5)(${h})}}{2(5)}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Horizontal distance"), L([K("x").pos, `x_f = 0 + (${sf(vx)})(${sf(t)}) + 0`, `x_f = ${q(x, U.m)}`]),
        S.part(2, "Landing speed"), L([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (-10)(${sf(t)}) + ${sf(vy)} = ${q(vfy, U.ms)}`, `v = \\sqrt{v_x^2 + v_{fy}^2}`, `v = \\sqrt{(${sf(vx)})^2 + (${sf(vfy)})^2}`, `v = ${q(sp, U.ms)}`])] };
  };

  // Ch. 4 P 50: thrown from the ground, lands on a higher roof on the way down
  P.onRoof = () => {
    let v, th, Hr, vx, vy, t;
    do { v = pick([20, 25, 30]); th = pick([45, 53, 60]); Hr = pick([8, 10, 12, 15]); vx = v * cosd(th); vy = v * sind(th); } while (vy * vy / (2 * G) < Hr + 3);
    t = quadRoot(-G / 2, vy, -Hr); const x = vx * t;
    return { title: "Landing on a Roof",
      intro: `A ball is thrown from the ground at ${v} m/s, ${th}° above the horizontal. It lands on a flat roof ${Hr} m high on its way down. Calculate (a) the time it is in the air and (b) the horizontal distance from the throw to where it lands.` + credit(4, "Problem 50"),
      diagram: projFig({ h: 0, vx, vy, label: `${v} m/s, ${th}°`, top: Hr, tLand: t }),
      parts: [num("(a) Time in the air", "t", U.s, t, { traps: [[quadRoot(-G / 2, vy, -Hr, false), "That smaller root is when the ball passes roof height on the way up. It lands on the way down."]] }), num("(b) Horizontal distance", "x_f", U.m, x)],
      steps: [S.say(xyWorlds + " Put the origin at the throw, up is $+$. The landing point is at $y_f = " + Hr + "$ m."), L([`v_{ix} = (${v})\\cos ${th}^\\circ = ${q(vx, U.ms)}`, `v_{iy} = (${v})\\sin ${th}^\\circ = ${q(vy, U.ms)}`]),
        S.part(0, "Time"), L([K("y").pos, `${Hr} = \\tfrac{1}{2}(-10)t^2 + ${sf(vy)}t + 0`, `5t^2 - ${sf(vy)}t + ${Hr} = 0`]),
        S.say("Both roots are positive: the smaller is when the ball rises past roof height, the larger is when it comes down onto the roof. Keep the larger."), L([`t = \\dfrac{${sf(vy)} + \\sqrt{(${sf(vy)})^2 - 4(5)(${Hr})}}{2(5)}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Horizontal distance"), L([K("x").pos, `x_f = 0 + (${sf(vx)})(${sf(t)}) + 0`, `x_f = ${q(x, U.m)}`])] };
  };

  // Ch. 4 P 51: does a ball hit horizontally clear the net?
  P.clearNet = () => {
    const h = pick([2.0, 2.2, 2.4, 2.5]), v = pick([20, 22, 25]), d = pick([11, 12]), hn = 0.9;
    const t = d / v, y = h - 0.5 * G * t * t, clear = y - hn;
    const tL = Math.sqrt(2 * h / G), xL = v * tL;
    return { title: "Does the Serve Clear the Net?",
      intro: `Mr. White serves a tennis ball horizontally at ${v} m/s from a height of ${sf(h)} m. The net is ${d} m away and ${hn} m high. Calculate (a) the ball's height as it reaches the net, (b) by how much it clears the net (negative if it hits the net) and (c) how far beyond the server it lands.` + credit(4, "Problem 51"),
      diagram: projFig({ h, vx: v, vy: 0, label: `${v} m/s`, tLand: tL, ledge: false }),
      parts: [num("(a) Height at the net", "y", U.m, y), num("(b) Clearance (negative if it hits)", "\\Delta y", U.m, clear), num("(c) Landing distance", "x_f", U.m, xL)],
      steps: [S.say(xyWorlds + " Put the origin on the ground below the serve, up is $+$, and $v_{iy} = 0$."),
        S.part(0, "Height at the net"), S.say("First use the x-world to find when the ball reaches the net, then the y-world for its height at that time."), L([K("x").pos, `${d} = 0 + ${v}t + 0`, `t = \\dfrac{${d}}{${v}} = ${q(t, U.s)}`, K("y").pos, `y = \\tfrac{1}{2}(-10)(${sf(t)})^2 + 0 + ${sf(h)}`, `y = ${q(y, U.m)}`]),
        S.part(1, "Clearance"), L([`\\Delta y = ${sf(y)} - ${hn}`, `\\Delta y = ${q(clear, U.m)}`]), S.say(clear > 0 ? "Positive: the ball clears the net." : "Negative: the ball hits the net."),
        S.part(2, "Landing"), L([`0 = \\tfrac{1}{2}(-10)t^2 + 0 + ${sf(h)}`, `t = \\sqrt{\\dfrac{2(${sf(h)})}{10}} = ${q(tL, U.s)}`, `x_f = (${v})(${sf(tL)})`, `x_f = ${q(xL, U.m)}`])] };
  };

  // Ch. 4 Ex. 16: the same launch on the Moon
  P.moonGolf = () => {
    const v = pick([20, 30, 40]), th = pick([30, 37, 45, 53]), gm = 1.6;
    const vx = v * cosd(th), vy = v * sind(th), Te = 2 * vy / G, Re = vx * Te, Tm = 2 * vy / gm, Rm = vx * Tm;
    return { title: "The Same Launch on the Moon",
      intro: `An astronaut hits a golf ball at ${v} m/s, ${th}° above the horizontal, on level ground on the Moon, where $g = 1.6$ m/s². Calculate (a) the range on the Moon, (b) the range of the same shot on Earth and (c) the ratio of the Moon range to the Earth range.` + credit(4, "Exercise 16"),
      parts: [num("(a) Range on the Moon", "x_M", U.m, Rm), num("(b) Range on Earth", "x_E", U.m, Re), num("(c) Ratio", "\\dfrac{x_M}{x_E}", "", Rm / Re, { traps: [[Re / Rm, "That is Earth over Moon. The Moon range is the bigger one."]] })],
      steps: [S.say(xyWorlds + " Here the vertical acceleration is $-g$ for whichever world the ball is on. Solve in symbols first."),
        L([K("y").pos, `0 = -\\tfrac{1}{2}g t^2 + v\\sin\\theta\\, t`, `t = \\dfrac{2v\\sin\\theta}{g}`, K("x").pos, `x_f = v\\cos\\theta\\, t`, `x_f = \\dfrac{2v^2\\sin\\theta\\cos\\theta}{g}`]),
        S.part(0, "Moon"), L([`x_M = \\dfrac{2(${v})^2\\sin ${th}^\\circ\\cos ${th}^\\circ}{1.6}`, `x_M = ${q(Rm, U.m)}`]),
        S.part(1, "Earth"), L([`x_E = \\dfrac{2(${v})^2\\sin ${th}^\\circ\\cos ${th}^\\circ}{10}`, `x_E = ${q(Re, U.m)}`]),
        S.part(2, "Ratio"), S.say("Everything but $g$ cancels, so the range is inversely proportional to $g$."), L([`\\dfrac{x_M}{x_E} = \\dfrac{g_E}{g_M}`, `\\dfrac{x_M}{x_E} = \\dfrac{10}{1.6}`, `\\dfrac{x_M}{x_E} = ${sf(Rm / Re)}`])] };
  };

  // Ch. 4 Ex. 8–10 and Ch. 3 P 23: velocity and acceleration from a position vector r(t)
  P.rOfT = () => {
    const A = pick([1, 2, 3]), [B, C] = pick([[1, 3], [1, 12], [2, 6], [1, 27]]), t1 = pick([1, 2, 3]);
    const tz = Math.sqrt(C / (3 * B)), vx = 2 * A * t1, vy = 3 * B * t1 * t1 - C, sp = Math.hypot(vx, vy), ax = 2 * A, ay = 6 * B * t1, am = Math.hypot(ax, ay);
    const co = (k, s) => `${k === 1 ? "" : k}${s}`;
    return { title: "Velocity and Acceleration From a Position Vector",
      intro: `A particle's position is $\\vec{r} = (${co(A, "t^2")})\\hat{\\imath} + (${co(B, "t^3")} - ${C}t)\\hat{\\jmath}$, with $\\vec{r}$ in meters and $t$ in seconds. Calculate (a) its speed at $t = ${t1}$ s, (b) the magnitude of its acceleration at $t = ${t1}$ s and (c) the time after $t = 0$ when it moves only in the $x$-direction.` + credit(4, "Exercises 8, 9 and 10") + `<br><span class="small credit">Also Ch. 3, Problem 23.</span>`,
      parts: [num(`(a) Speed at ${t1} s`, "v", U.ms, sp), num(`(b) Acceleration at ${t1} s`, "a", U.ms2, am), num("(c) Time moving only in $x$", "t", U.s, tz)],
      steps: [S.say("Velocity is the derivative of position, and acceleration is the derivative of velocity. Take the derivative of each component separately."),
        S.part(0, "Speed"), L([`\\vec{v} = \\dfrac{d\\vec{r}}{dt}`, `\\vec{v} = (${2 * A}t)\\hat{\\imath} + (${3 * B}t^2 - ${C})\\hat{\\jmath}`, `\\vec{v} = (${vx})\\hat{\\imath} + (${vy})\\hat{\\jmath}\\text{ m/s}`, `v = \\sqrt{(${vx})^2 + (${vy})^2}`, `v = ${q(sp, U.ms)}`]),
        S.part(1, "Acceleration"), L([`\\vec{a} = \\dfrac{d\\vec{v}}{dt}`, `\\vec{a} = (${2 * A})\\hat{\\imath} + (${6 * B}t)\\hat{\\jmath}`, `\\vec{a} = (${ax})\\hat{\\imath} + (${ay})\\hat{\\jmath}\\text{ m/s}^2`, `a = \\sqrt{(${ax})^2 + (${ay})^2}`, `a = ${q(am, U.ms2)}`]),
        S.part(2, "Moving only in x"), S.say("It moves only in the $x$-direction when $v_y = 0$ (and $v_x \\ne 0$)."), L([`0 = ${3 * B}t^2 - ${C}`, `t^2 = \\dfrac{${C}}{${3 * B}}`, `t = ${q(tz, U.s)}`])] };
  };

  // Ch. 4 Ex. 6–7 and P 44: constant acceleration in vector form
  P.constAccel2D = () => {
    const vix = pick([2, 3, 4]), viy = pick([0, -2, 2]), ax = pick([0, 1]), ay = pick([1, 2, 3]), t = pick([2, 3, 4]);
    const x = vix * t + 0.5 * ax * t * t, y = viy * t + 0.5 * ay * t * t, vx = vix + ax * t, vy = viy + ay * t, d = Math.hypot(x, y), sp = Math.hypot(vx, vy);
    const vec = (a, b) => `${a}\\hat{\\imath} ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\hat{\\jmath}`;
    return { title: "Constant Acceleration in Two Dimensions",
      intro: `An air-hockey puck starts at the origin with velocity $\\vec{v}_i = (${vec(vix, viy)})$ m/s. A steady air jet gives it acceleration $\\vec{a} = (${vec(ax, ay)})$ m/s². Calculate (a) its distance from the origin at $t = ${t}$ s and (b) its speed at that time.` + credit(4, "Exercises 6 and 7 and Problem 44"),
      parts: [num("(a) Distance from the origin", "|\\vec{r}|", U.m, d), num("(b) Speed", "v", U.ms, sp)],
      steps: [S.say("Each direction is its own constant-acceleration world, so use the kinematics equations once for $x$ and once for $y$ with the same $t$."),
        S.part(0, "Position"), L([K("x").pos, `x_f = \\tfrac{1}{2}(${ax})(${t})^2 + (${vix})(${t}) + 0 = ${q(x, U.m)}`, K("y").pos, `y_f = \\tfrac{1}{2}(${ay})(${t})^2 + (${viy})(${t}) + 0 = ${q(y, U.m)}`, `|\\vec{r}| = \\sqrt{x_f^2 + y_f^2}`, `|\\vec{r}| = \\sqrt{(${sf(x)})^2 + (${sf(y)})^2}`, `|\\vec{r}| = ${q(d, U.m)}`]),
        S.part(1, "Speed"), L([K().vel, `v_{fx} = (${ax})(${t}) + ${vix} = ${q(vx, U.ms)}`, `v_{fy} = (${ay})(${t}) + ${pv(viy)} = ${q(vy, U.ms)}`, `v = \\sqrt{(${sf(vx)})^2 + (${sf(vy)})^2}`, `v = ${q(sp, U.ms)}`])] };
  };

  // Ch. 4 P 60: an ink drop deflected between plates
  P.inkDeflect = () => {
    const v = pick([16, 20, 25]), Lp = pick([0.016, 0.02]), a = pick([4000, 5000, 8000]);
    const t = Lp / v, y = 0.5 * a * t * t, vy = a * t, ang = atan(vy, v);
    return { title: "Steering an Ink Drop",
      intro: `In an inkjet printer, a charged ink drop enters the gap between two plates moving horizontally at ${v} m/s. The plates are ${sf(Lp * 100)} cm long, and between them the drop has a constant sideways acceleration of ${a} m/s² (gravity is negligible by comparison). Calculate (a) the time it spends between the plates, (b) its sideways deflection when it leaves the plates, in mm, and (c) the angle of its velocity from its original direction as it leaves.` + credit(4, "Problem 60"),
      parts: [num("(a) Time between the plates", "t", U.s, t), num("(b) Deflection", "y", "\\text{ mm}", y * 1000), num("(c) Angle", "\\theta", UU.deg, ang)],
      steps: [S.say("This is projectile motion turned sideways: constant velocity along the plates, constant acceleration across them. Both worlds share the time."),
        S.part(0, "Time"), L([K("x").pos, `${Lp} = 0 + ${v}t + 0`, `t = \\dfrac{${Lp}}{${v}}`, `t = ${sf(t * 1000)}\\times 10^{-3}\\text{ s}`]),
        S.part(1, "Deflection"), L([K("y").pos, `y_f = \\tfrac{1}{2}(${a})(${sf(t * 1000)}\\times 10^{-3})^2 + 0 + 0`, `y_f = ${sf(y)}\\text{ m}`, `y_f = ${sf(y * 1000)}\\text{ mm}`]),
        S.part(2, "Angle"), L([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (${a})(${sf(t * 1000)}\\times 10^{-3}) + 0 = ${q(vy, U.ms)}`, `\\tan\\theta = \\dfrac{v_{fy}}{v_x}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${v}}\\right)`, `\\theta = ${q(ang, UU.deg)}`])] };
  };

  // Ch. 4 CQ 1, 2, 4, 5, 7 and Ex. 3–5: projectile ideas
  P.projIdeas = () => {
    const pool = shuffle([
      ["A ball is thrown at an angle. At the top of its path, which is true?", ["Its velocity is horizontal and its acceleration is $g$ downward.", "Its velocity is zero and its acceleration is zero.", "Its velocity is zero and its acceleration is $g$ downward.", "Its velocity is horizontal and its acceleration is zero."], ["Correct: only the vertical part of the velocity is zero at the top, and gravity still acts.", "Both are nonzero: the ball still moves sideways and gravity still pulls.", "The horizontal part of the velocity never changes, so the velocity isn't zero.", "Gravity acts the whole time, so $a = g$ down."]],
      ["One ball is dropped and another is thrown horizontally from the same height at the same instant. Which lands first?", ["They land at the same time.", "The dropped ball.", "The thrown ball.", "It depends on how fast the second ball is thrown."], ["Correct: both start with zero vertical velocity and fall with the same acceleration.", "The horizontal motion doesn't change the vertical motion.", "Its horizontal speed doesn't slow its fall or speed it up.", "The horizontal speed only changes where it lands, not when."]],
      ["During a projectile's flight (air resistance negligible), which quantity stays constant?", ["The horizontal component of velocity.", "The speed.", "The vertical component of velocity.", "The direction of the velocity."], ["Correct: there is no horizontal acceleration.", "The speed changes as the vertical component changes.", "Gravity changes the vertical component.", "The path curves, so the direction changes."]],
      ["On level ground, which launch angle gives the same range as a launch at 30° with the same speed?", ["60°", "45°", "15°", "90°"], ["Correct: the range depends on $\\sin\\theta\\cos\\theta$, which is the same for complementary angles.", "45° gives the largest range, more than 30°.", "15° gives a shorter range.", "Straight up gives zero range."]],
      ["Two balls are launched from level ground at the same speed, one at 30° and one at 60°. Which stays in the air longer?", ["The 60° ball.", "The 30° ball.", "They land at the same time.", "It can't be told."], ["Correct: the 60° ball has the larger vertical component, and the time in the air is $\\tfrac{2v\\sin\\theta}{g}$.", "Its vertical component is smaller, so it comes down sooner.", "They have the same range, not the same time.", "The vertical components decide it."]],
    ]).slice(0, 3);
    return { title: "Projectile Ideas",
      intro: "Answer each question." + credit(4, "Conceptual Questions 1, 2, 4, 5 and 7"),
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  window.APC_PRACTICE1 = window.APC_PRACTICE1 || {};
  Object.assign(window.APC_PRACTICE1, P);
})();
