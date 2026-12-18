// AP Physics C Unit 2 online practice bank, part 2: Sections 2.6–2.9 (Riley 12-18). Our own versions of end-of-chapter
// questions in Knight, Physics for Scientists and Engineers, Ch. 6 "Dynamics I: Motion Along a Line" and Ch. 13
// "Newton's Theory of Gravity"; the book is credited by question number only. Every solution starts from a fundamental
// equation. g = 10 m/s² near Earth's surface, F_N, "negligible friction".
(function () {
  const H = window.APC_PRACTICE3._h;
  const { D2R, sf, S, pick, shuffle, U, q, num, choice, mc, L, G, credit, cosd, sind, graph, curve, incline, svg, tx, ln, box, ball, floor } = H;
  const P = {};
  const FIG = window.APC2_FIG;
  const Gc = 6.67e-11;
  const sci = (x, d = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${sf(m, d)}\\times 10^{${e}}`; };
  const an = n => /^(8|11|18|80|8\d|800|8\d\d)(\D|$)/.test(String(n)) ? "an" : "a";
  const rLead = m => Math.cbrt(3 * m / (4 * Math.PI * 11300));   // radius of a solid lead sphere of mass m (kg)
  const eNote = "<br><span class=\"small\">Enter very large or small numbers in e-notation, for example 6.7e-11.</span>";

  // =====================================================================
  // 2.6 Gravitational force
  // =====================================================================

  // Ch. 13 Ex. 3, 4; CQ 2, 3: force between two masses and how it scales
  P.gravPair = () => {
    let m1, m2, r;   // the lead balls must not overlap: r > sum of their radii
    do { m1 = pick([10, 20, 50, 100]); m2 = pick([0.10, 0.50, 1.0, 2.0]); r = pick([0.10, 0.20, 0.30, 0.50]); } while (r < 1.1 * (rLead(m1) + rLead(m2)));
    const F = Gc * m1 * m2 / (r * r), kM = pick([2, 3]), kR = pick([2, 3]);
    return { title: "Gravitational Force Between Two Objects", diagram: FIG.twoSpheres(`${m1} kg`, `${sf(m2)} kg`, `${sf(r * 100)} cm`),
      intro: `(a) A ${m1} kg lead ball and a ${sf(m2)} kg lead ball have their centers ${sf(r * 100)} cm apart. Calculate the gravitational force between them.<br>(b) Calculate the ratio of that force to the weight of the ${sf(m2)} kg ball.<br>(c) Both masses are multiplied by ${kM} and the distance by ${kR}. By what factor does the force change?` + credit(13, "Exercises 3, 4 and Conceptual Questions 2, 3") + eNote,
      parts: [num("(a) Gravitational force", "F_g", U.N, F), num("(b) Force divided by weight", "F_g/(mg)", "", F / (m2 * G)), num("(c) Factor", "F_2/F_1", "", kM * kM / (kR * kR), { traps: [[kM * kM / kR, "Distance is squared in the denominator."], [kM / (kR * kR), "Both masses are multiplied, so the factor is squared on top too."]] })],
      steps: [S.part(0, "Newton's law of gravitation"), L([`F_g = \\dfrac{Gm_1m_2}{r^2}`, `F_g = \\dfrac{(6.67\\times 10^{-11})(${m1})(${sf(m2)})}{(${sf(r)})^2}`, `F_g = ${sci(F)}\\text{ N}`]),
        S.part(1, "Compare with the weight"), L([`\\dfrac{F_g}{mg} = \\dfrac{${sci(F)}}{(${sf(m2)})(10)} = ${sci(F / (m2 * G))}`]),
        S.part(2, "Scaling"), L([`F_2 = \\dfrac{G(${kM}m_1)(${kM}m_2)}{(${kR}r)^2} = \\dfrac{${kM * kM}}{${kR * kR}}\\left(\\dfrac{Gm_1m_2}{r^2}\\right)`, `\\dfrac{F_2}{F_1} = ${sf(kM * kM / (kR * kR))}`])] };
  };

  // Ch. 13 Ex. 12–14; CQ 6: surface gravity of another planet
  P.planetG = () => {
    const kM = pick([2, 3, 5, 8]), kR = pick([2, 3]), D = pick([8000, 10000, 12000]), gZ = pick([6.0, 8.0, 12.0]), hZ = D / 2 * pick([1, 0.5]);
    const R = D / 2 * 1000, Mz = gZ * R * R / Gc, gh = gZ * (R / (R + hZ * 1000)) ** 2;
    return { title: "Gravity: Surface Gravity on Other Planets", diagram: FIG.planetHeight(`${hZ.toLocaleString()} km`),
      intro: `(a) A planet has ${kM} times Earth's mass and ${kR} times Earth's radius. Calculate the free-fall acceleration at its surface. Use $g = 10$ m/s² at Earth's surface.<br>(b) Planet Z has a diameter of ${D.toLocaleString()} km, and the free-fall acceleration at its surface is ${sf(gZ)} m/s². Calculate its mass.<br>(c) Calculate the free-fall acceleration ${hZ.toLocaleString()} km above the surface of planet Z.` + credit(13, "Exercises 12–14 and Conceptual Question 6") + eNote,
      parts: [num("(a) Surface free-fall acceleration", "g_p", U.ms2, G * kM / (kR * kR), { traps: [[G * kM / kR, "The radius is squared."]] }), num("(b) Mass of planet Z", "M", U.kg, Mz), num("(c) Free-fall acceleration above Z", "g", U.ms2, gh, { traps: [[gZ * (R / (R + hZ * 1000)), "The distance from the center is squared."]] })],
      steps: [S.say("At a planet's surface, gravity on an object is its weight:"), L([`F_g = \\dfrac{GMm}{r^2} = mg`, `g = \\dfrac{GM}{r^2}`]),
        S.part(0, "Ratio to Earth"), L([`\\dfrac{g_p}{g_E} = \\dfrac{M_p/R_p^2}{M_E/R_E^2} = \\dfrac{${kM}}{${kR}^2}`, `g_p = \\dfrac{${kM}}{${kR * kR}}(10) = ${q(G * kM / (kR * kR), U.ms2)}`]),
        S.part(1, "Mass of planet Z"), L([`R = \\dfrac{D}{2} = ${sci(R, 2)}\\text{ m}`, `M = \\dfrac{gR^2}{G} = \\dfrac{(${sf(gZ)})(${sci(R, 2)})^2}{6.67\\times 10^{-11}}`, `M = ${sci(Mz)}\\text{ kg}`]),
        S.part(2, "Above planet Z"), L([`r = R + h = ${sci(R + hZ * 1000, 3)}\\text{ m}`, `g = \\dfrac{GM}{r^2} = g_{surface}\\left(\\dfrac{R}{r}\\right)^2`, `g = (${sf(gZ)})\\left(\\dfrac{${sf(R / 1e6)}}{${sf((R + hZ * 1000) / 1e6)}}\\right)^2 = ${q(gh, U.ms2)}`])] };
  };

  // Ch. 13 Ex. 10, 32a; P 49: height where g is a fraction of its surface value
  P.gFraction = () => {
    const f = pick([0.5, 0.25, 0.10, 1 / 9, 0.64]), kh = 1 / Math.sqrt(f) - 1, RE = 6.37e6;
    const fs = f === 1 / 9 ? "one-ninth" : f === 0.25 ? "one-fourth" : f === 0.5 ? "half" : `${sf(f * 100)}%`;
    return { title: "Gravity: Where Is g Smaller?", diagram: FIG.planetHeight("h = ?"),
      intro: `A spacecraft is at a height where the free-fall acceleration is ${fs} of its value at the surface of the planet below. Calculate its height above the surface (a) as a multiple of the planet's radius $R$, and (b) in km if the planet is Earth ($R = 6370$ km).` + credit(13, "Exercises 10, 32 and Problem 49"),
      parts: [num("(a) Height as a multiple of $R$", "h/R", "", kh, { traps: [[1 / Math.sqrt(f), "That is the distance from the center; subtract $R$ for the height above the surface."], [1 / f - 1, "$g$ falls off as $1/r^2$, so take a square root."]] }), num("(b) Height above Earth", "h", "\\text{ km}", kh * 6370)],
      steps: [S.say("The free-fall acceleration at distance $r$ from the center is set by the gravitational force on an object there:"), L([`F_g = \\dfrac{GMm}{r^2} = mg`, `g = \\dfrac{GM}{r^2}`, `\\dfrac{g_h}{g_s} = \\dfrac{R^2}{r^2} = ${sf(f)}`]),
        S.say("Take the square root of both sides and solve for $r$:"), L([`r = \\dfrac{R}{\\sqrt{${sf(f)}}} = ${sf(1 / Math.sqrt(f))}R`, `h = r - R = ${sf(kh)}R`, `h = ${sf(kh)}(6370\\text{ km}) = ${sf(kh * 6370)}\\text{ km}`])] };
  };

  // Ch. 13 Ex. 7; P 41: where the net gravitational force is zero
  P.zeroForcePoint = () => {
    const [m1, m2] = pick([[20, 5], [40, 10], [36, 4], [16, 1], [90, 10], [50, 2]]), d = pick([0.20, 0.30, 0.60, 1.0]);
    const x = d / (1 + Math.sqrt(m2 / m1));
    return { title: "Gravity: Where the Pulls Cancel", diagram: FIG.line([[40, 16, `${m1} kg`], [240, 9, `${m2} kg`], [165, 4, FIG.it("m")]], [[40, 165, FIG.it("x"), 112], [165, 240, `${FIG.it("d")} − ${FIG.it("x")}`, 112], [40, 240, `${FIG.it("d")} = ${sf(d * 100)} cm`, 138]]),
      intro: `A ${m1} kg sphere is at $x = 0$ and a ${m2} kg sphere is at $x = ${sf(d * 100)}$ cm. Ignore all other objects. Where between them could a small mass be placed so that the net gravitational force on it is zero?` + credit(13, "Exercise 7 and Problem 41"),
      parts: [num("Position", "x", "\\text{ cm}", x * 100, { traps: [[d * 100 * m1 / (m1 + m2), "Gravity depends on $1/r^2$, so the distances go as the square roots of the masses."], [d * 100 / 2, "The heavier sphere pulls harder, so the point is closer to the lighter one."]] })],
      steps: [S.say(`Put a small mass $m$ a distance $x$ from the ${m1} kg sphere. The spheres are $d = ${sf(d * 100)}$ cm apart, so the small mass is $d - x$ from the ${m2} kg sphere. The two pulls point in opposite directions, so for zero net force they must have equal magnitude:`), L([`F_g = \\dfrac{Gm_1m_2}{r^2}`, `\\dfrac{G(${m1})m}{x^2} = \\dfrac{G(${m2})m}{(d - x)^2}`, `\\dfrac{d - x}{x} = \\sqrt{\\dfrac{${m2}}{${m1}}} = ${sf(Math.sqrt(m2 / m1))}`, `d = x(1 + ${sf(Math.sqrt(m2 / m1))})`, `x = \\dfrac{${sf(d * 100)}\\text{ cm}}{${sf(1 + Math.sqrt(m2 / m1))}} = ${sf(x * 100)}\\text{ cm}`])] };
  };

  // Ch. 13 P 35, 36: net gravitational force in two dimensions
  P.netGrav2D = () => {
    const mA = pick([10, 20]), mB = pick([5, 10]), mC = pick([10, 20]), a = pick([0.20, 0.30, 0.40]), b = pick([0.20, 0.30, 0.40]);
    const Fy = Gc * mA * mB / (a * a), Fx = Gc * mA * mC / (b * b), F = Math.hypot(Fx, Fy), th = Math.atan2(Fy, Fx) / D2R;
    // drawn to scale: positions and lead-sphere radii use one scale (px per m)
    const ox = 90, oy = 150, sc = Math.min(145 / b, 110 / a, 280), R = m => Math.max(6, rLead(m) * sc), yB = oy - a * sc, xC = ox + b * sc;
    const dia = svg(ln(ox - 24, oy, 268, oy, { w: 1, ar: 1 }) + ln(ox, oy + 26, ox, 12, { w: 1, ar: 1 }) + tx(270, oy + 16, "x", { i: 1 }) + tx(ox + 10, 18, "y", { i: 1 }) + ball(ox, oy, R(mA), "A") + ball(ox, yB, R(mB), "B") + ball(xC, oy, R(mC), "C") +
      tx(ox - Math.max(R(mA), R(mB)) - 6, (oy + yB) / 2 + 4, `${sf(a * 100)} cm`, { a: "end", s: 11 }) + tx((ox + xC) / 2, oy + Math.max(R(mA), R(mC)) + 14, `${sf(b * 100)} cm`, { s: 11 }), 280, 195);
    return { title: "Gravity: Net Force in Two Dimensions",
      intro: `Three solid lead spheres lie in a horizontal plane. Sphere A (${mA} kg) is at the origin. Sphere B (${mB} kg) is ${sf(a * 100)} cm away on the $+y$-axis and sphere C (${mC} kg) is ${sf(b * 100)} cm away on the $+x$-axis. Calculate the magnitude and direction of the net gravitational force on A.` + credit(13, "Problems 35 and 36") + eNote,
      diagram: dia,
      parts: [num("Magnitude", "F_{net}", U.N, F, { traps: [[Fx + Fy, "Add the forces as vectors."]] }), num("Angle above the $+x$-axis", "\\theta", U.deg, th)],
      steps: [S.say("Each sphere pulls A toward itself: B pulls in $+y$ and C pulls in $+x$."), L([`F_g = \\dfrac{Gm_1m_2}{r^2}`, `F_{B} = \\dfrac{(6.67\\times 10^{-11})(${mA})(${mB})}{(${sf(a)})^2} = ${sci(Fy)}\\text{ N}`, `F_{C} = \\dfrac{(6.67\\times 10^{-11})(${mA})(${mC})}{(${sf(b)})^2} = ${sci(Fx)}\\text{ N}`]),
        S.say("Add the two forces as vectors:"), L([`\\Sigma F_x = F_C`, `\\Sigma F_y = F_B`, `F_{net} = \\sqrt{(\\Sigma F_x)^2 + (\\Sigma F_y)^2} = ${sci(F)}\\text{ N}`, `\\theta = \\tan^{-1}\\left(\\dfrac{\\Sigma F_y}{\\Sigma F_x}\\right) = ${q(th, U.deg)}`])] };
  };

  // Ch. 13 P 44: a planet's mass from a dropped rock
  P.planetFromDrop = () => {
    let R, h, t, g, M;   // keep the planet's average density realistic (rock and ice: 1500–6000 kg/m³)
    do { R = pick([3.0, 5.0, 7.0]) * 1e6; h = pick([50, 80, 100, 120]); t = pick([4, 5, 6, 8]); g = 2 * h / (t * t); M = g * R * R / Gc; } while (!(M / (4 / 3 * Math.PI * R ** 3) >= 1500 && M / (4 / 3 * Math.PI * R ** 3) <= 6000));
    return { title: "Gravity: Weighing a Planet With a Dropped Rock",
      intro: `On a planet of radius $${sci(R, 2)}$ m, an astronaut drops a rock from rest into ${an(h)} ${h} m deep crevasse. It hits the bottom ${t} s later. Ignore air resistance. Calculate the free-fall acceleration and the planet's mass.` + credit(13, "Problem 44") + eNote,
      parts: [num("Free-fall acceleration", "g", U.ms2, g), num("Mass of the planet", "M", U.kg, M)],
      steps: [S.say("Kinematics, from rest:"), L([`y_f = \\tfrac{1}{2}at^2 + v_i t + y_i`, `h = \\tfrac{1}{2}gt^2`, `g = \\dfrac{2h}{t^2} = \\dfrac{2(${h})}{${t}^2} = ${q(g, U.ms2)}`]),
        S.say("At the surface, the rock's weight is the gravitational force from the planet:"), L([`F_g = \\dfrac{GMm}{R^2} = mg`, `M = \\dfrac{gR^2}{G} = \\dfrac{(${sf(g)})(${sci(R, 2)})^2}{6.67\\times 10^{-11}}`, `M = ${sci(M)}\\text{ kg}`])] };
  };

  // =====================================================================
  // 2.7 Friction
  // =====================================================================

  // Ch. 6 CQ 13; Ex. 25, 27, 29: does it move? what is friction?
  P.frictionCheck = () => {
    const m = pick([20, 30, 50]), mus = pick([0.5, 0.6, 0.8]), muk = mus - pick([0.2, 0.3]), P0 = m * G * mus, push = Math.round(P0 * pick([0.6, 0.8, 1.2, 1.4]) / 10) * 10;
    const moves = push > P0, f = moves ? muk * m * G : push, a = moves ? (push - f) / m : 0;
    return { title: "Friction: Does It Move?", diagram: FIG.pull(`${m} kg`, `${push} N`, null, FIG.mu2(sf(mus), sf(muk))),
      intro: `A ${m} kg cabinet sits on a level floor with $\\mu_s = ${sf(mus)}$ and $\\mu_k = ${sf(muk)}$. You push horizontally with ${push} N, starting from rest. Calculate the friction force on the cabinet and its acceleration.` + credit(6, "Exercises 25, 27, 29 and Conceptual Question 13"),
      parts: [num("Friction force", "f", U.N, f, { traps: moves ? [[mus * m * G, "Once it slides, friction is kinetic: $\\mu_k F_N$."]] : [[mus * m * G, "Static friction is only as large as it needs to be; $\\mu_s F_N$ is its maximum."]] }), num("Acceleration", "a", U.ms2, a)],
      steps: [S.say("No vertical acceleration, so the normal force balances gravity. Compare the push with the largest static friction."), L([`\\Sigma F_y = F_N - mg = 0`, `F_N = (${m})(10) = ${m * G}\\text{ N}`, `f_{s,max} = \\mu_s F_N = (${sf(mus)})(${m * G}) = ${sf(P0)}\\text{ N}`]),
        ...(moves ? [S.say(`${push} N > ${sf(P0)} N, so the cabinet slides and friction is kinetic.`), L([`f_k = \\mu_k F_N = (${sf(muk)})(${m * G}) = ${q(f, U.N)}`, `\\Sigma F_x = ma`, `P - f_k = ma`, `a = \\dfrac{${push} - ${sf(f)}}{${m}} = ${q(a, U.ms2)}`])]
          : [S.say(`${push} N < ${sf(P0)} N, so the cabinet stays at rest and static friction balances the push.`), L([`\\Sigma F_x = P - f_s = 0`, `f_s = ${q(push, U.N)}`, `a = 0`])])] };
  };

  // Ch. 6 Ex. 30, 31; CQ 15: skid marks
  P.skidSpeed = () => {
    const mu = pick([0.50, 0.60, 0.70, 0.80]), d = pick([30, 40, 50, 65]), v = Math.sqrt(2 * mu * G * d);
    return { title: "Friction: Speed From Skid Marks", diagram: FIG.skid(`${d} m`),
      intro: `A car locks its brakes and leaves skid marks ${d} m long on a level road. The coefficient of kinetic friction between the tires and the road is ${sf(mu)}.<br>(a) Calculate the car's speed when it started skidding.<br>(b) A car of twice the mass skids from the same speed. Calculate its skid distance.` + credit(6, "Exercises 30, 31 and Conceptual Question 15"),
      parts: [num("(a) Initial speed", "v_i", U.ms, v), num("(b) Skid distance of the heavier car", "d", U.m, d, { traps: [[2 * d, "Friction and inertia both double, so the deceleration is the same."], [d / 2, "Friction and inertia both double, so the deceleration is the same."]] })],
      steps: [S.part(0, "Deceleration from friction"), L([`\\Sigma F_y = F_N - mg = 0`, `\\Sigma F_x = -\\mu_k F_N = ma`, `a = -\\mu_k g = -(${sf(mu)})(10) = ${q(-mu * G, U.ms2)}`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = v_i^2 - 2\\mu_k g d`, `v_i = \\sqrt{2\\mu_k g d} = \\sqrt{2(${sf(mu)})(10)(${d})} = ${q(v, U.ms)}`]),
        S.part(1, "Twice the mass"), S.say("$a = -\\mu_k g$ does not depend on the mass, so the skid distance is the same: " + d + " m.")] };
  };

  // Ch. 6 Ex. 32; P 48: sliding down a rough roof
  P.roofSlide = () => {
    const th = pick([15, 20, 25]), muk = +(Math.tan(th * D2R) + pick([0.08, 0.12, 0.15])).toFixed(2), d = pick([3, 4, 5]);
    const a = G * (sind(th) - muk * cosd(th)), v = Math.sqrt(-2 * a * d);
    return { title: "Friction: Sliding Down a Rough Roof",
      intro: `A box is pushed down a roof tilted ${th}° and then let go. It slides ${d} m down the roof and comes to rest right at the edge. The coefficient of kinetic friction is ${sf(muk)}. Calculate the box's speed when it was let go.` + credit(6, "Exercise 32 and Problem 48"),
      diagram: incline(th, { label: "m" }),
      parts: [num("Acceleration (down the roof is +)", "a", U.ms2, a), num("Initial speed", "v_i", U.ms, v)],
      steps: [S.say("Tilt the axes: $x$ down the roof, $y$ perpendicular to it. No acceleration perpendicular to the roof."), L([`\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `F_N = mg\\cos\\theta`, `\\Sigma F_x = mg\\sin\\theta - \\mu_k F_N = ma`, `a = g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a = (10)(\\sin ${th}^\\circ - ${sf(muk)}\\cos ${th}^\\circ) = ${q(a, U.ms2)}`]),
        S.say("Negative: the box slows down. Kinematics to the stop:"), L([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = v_i^2 + 2(${sf(a)})(${d})`, `v_i = ${q(v, U.ms)}`])] };
  };

  // Ch. 6 P 51: launched up a rough ramp
  P.rampUpBack = () => {
    const th = pick([30, 37, 40]), mus = pick([0.40, 0.50]), muk = pick([0.15, 0.20, 0.25]), v0 = pick([6, 8, 10]);
    const aUp = G * (sind(th) + muk * cosd(th)), d = v0 * v0 / (2 * aUp), h = d * sind(th), aDn = G * (sind(th) - muk * cosd(th)), vb = Math.sqrt(2 * aDn * d);
    return { title: "Friction: Up a Rough Ramp and Back",
      intro: `A block is launched up a ${th}° ramp at ${v0} m/s. Between the block and the ramp, $\\mu_s = ${sf(mus)}$ and $\\mu_k = ${sf(muk)}$.<br>(a) Calculate the vertical height it reaches.<br>(b) Does it slide back down? (c) If so, calculate its speed when it returns to the starting point.` + credit(6, "Problem 51"),
      diagram: incline(th, { label: "m" }),
      parts: [num("(a) Vertical height", "h", U.m, h), choice("(b) Does it slide back down?", ["Yes", "No"], 0), num("(c) Speed back at the start", "v", U.ms, vb, { traps: [[v0, "Friction removes speed on the way up and on the way down."]] })],
      steps: [S.part(0, "Going up"), S.say("Axes along the ramp, up the ramp +. Kinetic friction points down the ramp while it slides up."), L([`\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `\\Sigma F_x = -mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a = -g(\\sin\\theta + \\mu_k\\cos\\theta) = ${q(-aUp, U.ms2)}`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `d = \\dfrac{v_0^2}{2g(\\sin\\theta + \\mu_k\\cos\\theta)} = ${q(d, U.m)}`, `h = d\\sin\\theta = ${q(h, U.m)}`]),
        S.part(1, "Does it stay?"), S.say("At the top, static friction would have to balance $mg\\sin\\theta$. Its largest value is $\\mu_s mg\\cos\\theta$."), L([`\\tan ${th}^\\circ = ${sf(Math.tan(th * D2R))} > \\mu_s = ${sf(mus)}`]), S.say("Gravity's pull along the ramp beats the largest static friction, so it slides back down."),
        S.part(2, "Coming down"), S.say("Now friction points up the ramp. Down the ramp is +."), L([`\\Sigma F_x = mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a = g(\\sin\\theta - \\mu_k\\cos\\theta) = ${q(aDn, U.ms2)}`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `v = \\sqrt{2(${sf(aDn)})(${sf(d)})} = ${q(vb, U.ms)}`])] };
  };

  // Ch. 6 Ex. 26; P 55; Ch. 7 P 29: cargo that must not slide
  P.cargoSlide = () => {
    let mus, v, d, need, max;   // never a tie between the needed deceleration and the largest one
    do { mus = pick([0.40, 0.50, 0.60]); v = pick([20, 25]); d = pick([40, 55, 70, 90]); need = v * v / (2 * d); max = mus * G; } while (Math.abs(need - max) < 0.3);
    const slides = need > max;
    return { title: "Friction: Will the Cargo Slide?", diagram: FIG.truckCrate(`${d} m`),
      intro: `A truck carries a crate in its bed. The coefficient of static friction between the crate and the bed is ${sf(mus)}.<br>(a) Calculate the largest acceleration the truck can have without the crate sliding.<br>(b) The truck is moving at ${v} m/s when the driver sees a hazard ${d} m ahead. Calculate the smallest constant deceleration that stops the truck in time.<br>(c) Can the truck stop in time without the crate sliding?` + credit(6, "Exercise 26 and Problem 55; Ch. 7, Problem 29"),
      parts: [num("(a) Largest acceleration", "a_{max}", U.ms2, max), num("(b) Deceleration needed", "a", U.ms2, need), choice("(c) Can it stop without the crate sliding?", ["Yes", "No"], slides ? 1 : 0)],
      steps: [S.part(0, "Crate alone"), S.say("Static friction is the only horizontal force on the crate, so it must supply the crate's acceleration."), L([`\\Sigma F_y = F_N - mg = 0`, `\\Sigma F_x = f_s = ma`, `f_s \\le \\mu_s F_N = \\mu_s mg`, `ma_{max} = \\mu_s mg`, `a_{max} = \\mu_s g = ${q(max, U.ms2)}`]),
        S.part(1, "Truck"), L([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = (${v})^2 - 2a(${d})`, `a = \\dfrac{${v}^2}{2(${d})} = ${q(need, U.ms2)}`]),
        S.part(2, "Compare"), S.say(slides ? `${sf(need)} m/s² is more than ${sf(max)} m/s², so stopping in time makes the crate slide.` : `${sf(need)} m/s² is less than ${sf(max)} m/s², so the truck can stop in time without the crate sliding.`)] };
  };

  // Ch. 6 P 52; Ex. 24: pulled at an angle at steady speed
  P.sledAngle = () => {
    const m = pick([40, 50, 60]), T = pick([75, 100, 120]), th = pick([20, 30, 37]);
    const FN = m * G - T * sind(th), mu = T * cosd(th) / FN;
    return { title: "Friction: Pulled at an Angle at Steady Speed", diagram: FIG.sled(`${m} kg`, `${T} N`, th),
      intro: `A child pulls a ${m} kg sled across level snow at constant speed with a rope at ${th}° above the horizontal. The tension is ${T} N. Calculate the normal force and the coefficient of kinetic friction.` + credit(6, "Problem 52 and Exercise 24"),
      parts: [num("Normal force", "F_N", U.N, FN, { traps: [[m * G, "The rope pulls partly upward, so $F_N < mg$."]] }), num("Coefficient of kinetic friction", "\\mu_k", "", mu, { traps: [[T * cosd(th) / (m * G), "Use the normal force, which is less than $mg$ here."]] })],
      steps: [S.say("Constant speed means balanced forces. Split the tension into components."), L([`\\Sigma F_y = F_N + T\\sin\\theta - mg = 0`, `F_N = (${m})(10) - (${T})\\sin ${th}^\\circ = ${q(FN, U.N)}`, `\\Sigma F_x = T\\cos\\theta - \\mu_k F_N = 0`, `\\mu_k = \\dfrac{T\\cos\\theta}{F_N} = \\dfrac{(${T})\\cos ${th}^\\circ}{${sf(FN)}} = ${sf(mu)}`])] };
  };

  // Ch. 6 P 53, 54; Ch. 7 Ex. 24: the top box must not slip
  P.stackedPull = () => {
    const m = pick([2, 3, 5]), M = pick([8, 10, 15]), mus = pick([0.30, 0.40, 0.50]);
    const a = mus * G, T = (M + m) * a;
    return { title: "Friction: Keeping the Top Box From Slipping", diagram: FIG.stacked(`${m} kg`, `${M} kg`),
      intro: `A ${m} kg box sits on ${an(M)} ${M} kg box on a floor with negligible friction. The coefficient of static friction between the boxes is ${sf(mus)}. A rope pulls the bottom box horizontally. Calculate the largest acceleration and the largest tension for which the top box does not slip.` + credit(6, "Problems 53, 54; Ch. 7, Exercise 24"),
      parts: [num("Largest acceleration", "a_{max}", U.ms2, a), num("Largest tension", "T_{max}", U.N, T, { traps: [[mus * m * G, "That is the friction on the top box; the rope must accelerate both boxes."]] })],
      steps: [S.say("Top box alone: static friction from the bottom box is the only horizontal force on it."), L([`\\Sigma F_y = F_N - mg = 0`, `\\Sigma F_x = f_s = ma`, `\\mu_s mg = ma_{max}`, `a_{max} = \\mu_s g = ${q(a, U.ms2)}`]),
        S.say("Both boxes as one system: the friction between them is internal."), L([`\\Sigma F_x = (M + m)a`, `T_{max} = (${M + m})(${sf(a)}) = ${q(T, U.N)}`])] };
  };

  // Ch. 6 P 56–58: holding something against a wall or between fingers
  P.wallHold = () => {
    const F = pick([5, 6, 8]), mus = pick([0.6, 0.8]), m = pick([1, 2, 3]), muw = pick([0.4, 0.5]);
    const mMax = 2 * mus * F / G, P0 = m * G / muw;
    return { title: "Friction: Pinched and Pressed", diagram: FIG.pinch(`${F} N`, "book"),
      intro: `(a) You pinch a book between your thumb and fingers with ${an(F)} ${F} N squeeze on each side. The coefficient of static friction between skin and book is ${sf(mus)}. Calculate the largest mass of book you can hold this way.<br>(b) A ${m} kg block is pressed against a vertical wall by a horizontal push. The coefficient of static friction is ${sf(muw)}. Calculate the smallest push that keeps it from sliding.` + credit(6, "Problems 56–58"),
      parts: [num("(a) Largest mass", "m", U.kg, mMax, { traps: [[mus * F / G, "Both sides of the book have friction."]] }), num("(b) Smallest push", "P", U.N, P0)],
      steps: [S.part(0, "Book"), S.say("Each side has normal force $F$ and can supply static friction up to $\\mu_s F$. Two sides hold the weight."), L([`\\Sigma F_y = 2f_s - mg = 0`, `2\\mu_s F = m_{max} g`, `m_{max} = \\dfrac{2\\mu_s F}{g} = \\dfrac{2(${sf(mus)})(${F})}{10} = ${q(mMax, U.kg)}`]),
        S.part(1, "Block on the wall"), S.say("The wall's normal force balances the push, and static friction holds the weight."), L([`\\Sigma F_x = P - F_N = 0`, `\\Sigma F_y = f_s - mg = 0`, `\\mu_s P \\ge mg`, `P_{min} = \\dfrac{mg}{\\mu_s} = \\dfrac{(${m})(10)}{${sf(muw)}} = ${q(P0, U.N)}`])] };
  };

  // Ch. 6 CP 73: friction that changes with position (a = v dv/dx)
  P.frictionVsX = () => {
    const v0 = pick([2, 3, 4, 5]), c = pick([0.05, 0.10, 0.20, 0.25]);
    const xs = v0 / Math.sqrt(c * G);
    return { title: "Friction: A Coefficient That Grows With Distance", diagram: FIG.strip(`${v0} m/s`),
      intro: `A puck slides at ${v0} m/s onto a rough strip at $x = 0$. On the strip, the coefficient of kinetic friction is $\\mu_k = ${sf(c)}x$ ($x$ in m). Calculate how far it slides on the strip.` + credit(6, "Challenge Problem 73"),
      parts: [num("Stopping distance", "x", U.m, xs, { traps: [[v0 * v0 / (2 * c * G), "The coefficient isn't constant: integrate with $a = v\\,dv/dx$."]] })],
      steps: [S.say("Start from Newton's second law. No vertical acceleration, so $F_N = mg$, and kinetic friction is the only horizontal force:"), L([`\\Sigma F_y = F_N - mg = 0`, `\\Sigma F_x = -\\mu_k mg = ma`, `a = -${sf(c)}gx`]),
        S.say("The acceleration depends on position, not time, so use the chain rule to write $a$ in terms of $x$: $a = \\dfrac{dv}{dt} = \\dfrac{dv}{dx}\\dfrac{dx}{dt} = v\\dfrac{dv}{dx}$."), L([`v\\dfrac{dv}{dx} = -${sf(c)}gx`]),
        S.say("Separate the variables and integrate: the speed goes from $v_0$ to 0 while $x$ goes from 0 to the stopping point $x_s$:"), L([`\\displaystyle\\int_{v_0}^{0} v\\,dv = -${sf(c)}g\\int_0^{x_s} x\\,dx`, `-\\tfrac{1}{2}v_0^2 = -\\tfrac{1}{2}(${sf(c)})g x_s^2`]),
        S.say("Solve for $x_s$:"), L([`x_s = \\dfrac{v_0}{\\sqrt{${sf(c)}g}} = \\dfrac{${v0}}{\\sqrt{${sf(c * G)}}} = ${q(xs, U.m)}`])] };
  };

  // =====================================================================
  // 2.8–2.9 Springs and resistive forces
  // =====================================================================

  // Ch. 6 CP 74: a spring launcher with a = v dv/dx
  P.springBarrel = () => {
    const m = pick([0.02, 0.05, 0.10]), k = pick([50, 80, 200, 500]), Lc = pick([0.05, 0.10, 0.20]);
    const v = Lc * Math.sqrt(k / m);
    return { title: "Springs: Launch Speed With a = v dv/dx", diagram: FIG.barrel(`${sf(Lc * 100)} cm`),
      intro: `A ${sf(m * 1000)} g ball is pushed into a horizontal launcher barrel, compressing a spring ($k = ${k}$ N/m) by ${sf(Lc * 100)} cm, and released. Friction in the barrel is negligible. Using Newton's second law, calculate the ball's speed when the spring reaches its natural length.` + credit(6, "Challenge Problem 74"),
      parts: [num("Launch speed", "v", U.ms, v)],
      steps: [S.say("Let $x$ be the spring's compression. Start from Newton's second law with Hooke's law. The spring pushes the ball out of the barrel, the direction in which $x$ gets smaller:"), L([`F_s = k\\Delta x`, `\\Sigma F = ma`, `kx = ma`]),
        S.say("The force depends on position, so use the chain rule, $a = v\\dfrac{dv}{ds}$, where $s$ is the distance moved. Each step $ds$ forward makes the compression smaller by the same amount, so $ds = -dx$:"), L([`kx = mv\\dfrac{dv}{ds} = -mv\\dfrac{dv}{dx}`]),
        S.say("Separate the variables and integrate: the speed goes from 0 to $v$ while the compression goes from $L$ to 0:"), L([`\\displaystyle\\int_0^{v} m\\,v\\,dv = -\\int_{L}^{0} kx\\,dx`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}kL^2`]),
        S.say("Solve for $v$:"), L([`v = L\\sqrt{\\dfrac{k}{m}} = (${sf(Lc)})\\sqrt{\\dfrac{${k}}{${sf(m)}}} = ${q(v, U.ms)}`])] };
  };

  // Ch. 6 Ex. 35, 36; CQ 17: terminal speed with drag proportional to v²
  P.terminalSpeed = () => {
    const m = pick([60, 75, 90]), c = pick([0.20, 0.25, 0.30]), vT = Math.sqrt(m * G / c), vb = pick([20, 26, 30]), cb = pick([0.0010, 0.0012, 0.0015]);
    const mb = cb * vb * vb / G;
    return { title: "Resistive Forces: Terminal Speed",
      intro: `Air drag on a fast-moving object can be modeled as $F_D = cv^2$.<br>(a) A ${m} kg skydiver has $c = ${sf(c)}$ kg/m. Calculate the terminal speed.<br>(b) A ball with $c = ${sf(cb)}$ kg/m has a terminal speed of ${vb} m/s. Calculate its mass.` + credit(6, "Exercises 35, 36 and Conceptual Question 17"),
      parts: [num("(a) Terminal speed", "v_T", U.ms, vT), num("(b) Mass of the ball", "m", U.kg, mb)],
      steps: [S.say("At terminal speed the object falls at constant velocity, so the forces balance (down +):"), L([`\\Sigma F = mg - cv_T^2 = 0`, `v_T = \\sqrt{\\dfrac{mg}{c}}`]),
        S.part(0, "Skydiver"), L([`v_T = \\sqrt{\\dfrac{(${m})(10)}{${sf(c)}}} = ${q(vT, U.ms)}`]), S.part(1, "Ball"), L([`m = \\dfrac{cv_T^2}{g} = \\dfrac{(${sf(cb)})(${vb})^2}{10} = ${q(mb, U.kg)}`])] };
  };

  // Ch. 6 P 65, 67; CP 76, 77: linear drag, v(t) and stopping distance
  P.linearDragCoast = () => {
    const m = pick([0.5, 1.0, 2.0]), b = pick([0.2, 0.5, 1.0]), v0 = pick([4, 6, 8, 10]);
    const tau = m / b, th = tau * Math.log(2), xs = m * v0 / b;
    return { title: "Resistive Forces: Coasting With Linear Drag",
      intro: `A ${sf(m)} kg object moves horizontally at ${v0} m/s at $t = 0$. The only horizontal force on it is a resistive force $F_r = -bv$, with $b = ${sf(b)}$ kg/s.<br>(a) Calculate the time for its speed to drop to half.<br>(b) Calculate the total distance it travels.` + credit(6, "Problems 65, 67 and Challenge Problems 76, 77"),
      parts: [num("(a) Time to half speed", "t_{1/2}", U.s, th, { traps: [[tau, "That is the time to drop to $1/e$ of the speed, not half."]] }), num("(b) Total distance", "x", U.m, xs)],
      steps: [S.part(0, "Velocity as a function of time"), S.say("Start from Newton's second law. The only horizontal force is the resistive force, and $a = \\dfrac{dv}{dt}$:"), L([`\\Sigma F = ma`, `-bv = m\\dfrac{dv}{dt}`]),
        S.say("Separate the variables: put everything with $v$ on one side and everything with $t$ on the other. Then integrate each side, from $v_0$ at $t = 0$ to $v$ at time $t$:"), L([`\\dfrac{dv}{v} = -\\dfrac{b}{m}\\,dt`, `\\displaystyle\\int_{v_0}^{v}\\dfrac{dv}{v} = -\\dfrac{b}{m}\\int_0^t dt`]),
        S.say("The integral of $\\dfrac{1}{v}$ is $\\ln v$, so the left side is $\\ln v - \\ln v_0 = \\ln\\dfrac{v}{v_0}$:"), L([`\\ln\\dfrac{v}{v_0} = -\\dfrac{b}{m}t`]),
        S.say("Undo the natural log by raising $e$ to each side:"), L([`v = v_0 e^{-bt/m}`]),
        S.say("Half speed means $v = \\tfrac{1}{2}v_0$. Divide by $v_0$, then take the natural log of both sides ($\\ln\\tfrac{1}{2} = -\\ln 2$):"), L([`\\tfrac{1}{2} = e^{-bt/m}`, `-\\ln 2 = -\\dfrac{b}{m}t_{1/2}`, `t_{1/2} = \\dfrac{m}{b}\\ln 2`, `t_{1/2} = \\dfrac{${sf(m)}}{${sf(b)}}\\ln 2 = ${q(th, U.s)}`]),
        S.part(1, "Distance"), S.say("Velocity is $\\dfrac{dx}{dt}$, so the distance is the integral of $v(t)$. The object never quite stops, so integrate from $t = 0$ to $t = \\infty$:"), L([`x = \\displaystyle\\int_0^\\infty v_0 e^{-bt/m}\\,dt`, `x = v_0\\left[-\\dfrac{m}{b}e^{-bt/m}\\right]_0^\\infty`]),
        S.say("At $t = \\infty$ the exponential is 0, and at $t = 0$ it is 1:"), L([`x = v_0\\left(0 + \\dfrac{m}{b}\\right) = \\dfrac{mv_0}{b}`, `x = \\dfrac{(${sf(m)})(${v0})}{${sf(b)}} = ${q(xs, U.m)}`])] };
  };

  // Ch. 6 P 67: dropped with linear drag
  P.linearDragFall = () => {
    const m = pick([0.1, 0.2, 0.5]), b = pick([0.1, 0.2, 0.25]), frac = pick([0.5, 0.9, 0.95]);
    const vT = m * G / b, tau = m / b, t = -tau * Math.log(1 - frac);
    return { title: "Resistive Forces: Falling With Linear Drag",
      intro: `A ${sf(m)} kg object is released from rest. Air exerts a resistive force $F_r = -bv$ on it, with $b = ${sf(b)}$ kg/s.<br>(a) Calculate its terminal speed.<br>(b) Calculate the time for it to reach ${sf(frac * 100)}% of the terminal speed.` + credit(6, "Problem 67"),
      parts: [num("(a) Terminal speed", "v_T", U.ms, vT), num(`(b) Time to reach ${sf(frac * 100)}% of $v_T$`, "t", U.s, t)],
      steps: [S.say("Down is +. Gravity pulls down and the resistive force pushes up, against the motion:"), L([`\\Sigma F = ma`, `mg - bv = m\\dfrac{dv}{dt}`]),
        S.part(0, "Terminal speed"), S.say("At terminal speed the velocity stops changing, so $\\dfrac{dv}{dt} = 0$ and the forces balance:"), L([`mg - bv_T = 0`, `v_T = \\dfrac{mg}{b} = \\dfrac{(${sf(m)})(10)}{${sf(b)}} = ${q(vT, U.ms)}`]),
        S.part(1, "Velocity as a function of time"), S.say("Divide the second-law equation by $b$ and use $v_T = \\dfrac{mg}{b}$ to write it more simply:"), L([`\\dfrac{m}{b}\\dfrac{dv}{dt} = v_T - v`]),
        S.say("Separate the variables ($v$ on the left, $t$ on the right) and integrate from rest ($v = 0$ at $t = 0$):"), L([`\\displaystyle\\int_0^{v}\\dfrac{dv}{v_T - v} = \\dfrac{b}{m}\\int_0^t dt`]),
        S.say("The integral of $\\dfrac{1}{v_T - v}$ is $-\\ln(v_T - v)$. Evaluate it at both limits:"), L([`-\\ln(v_T - v) + \\ln v_T = \\dfrac{b}{m}t`, `-\\ln\\left(1 - \\dfrac{v}{v_T}\\right) = \\dfrac{b}{m}t`]),
        S.say("Raise $e$ to each side and solve for $v$:"), L([`1 - \\dfrac{v}{v_T} = e^{-bt/m}`, `v = v_T\\left(1 - e^{-bt/m}\\right)`]),
        S.say(`Now set $v = ${sf(frac)}v_T$ and solve for $t$ by taking the natural log:`), L([`${sf(frac)} = 1 - e^{-bt/m}`, `e^{-bt/m} = ${sf(1 - frac)}`, `t = -\\dfrac{m}{b}\\ln(${sf(1 - frac)}) = ${q(t, U.s)}`])] };
  };

  // Ch. 6 P 59; CQ 17: acceleration with drag, moving up versus down
  P.dragUpDown = () => {
    let n, vT;   // a hand throw stays at or below about 30 m/s
    do { n = pick([2, 3, 4]); vT = pick([5, 6, 8, 10]); } while (n * vT > 30);
    return { title: "Resistive Forces: Thrown Faster Than Terminal Speed",
      intro: `A light plastic ball has a terminal speed of ${vT} m/s. Air resistance is modeled as $F_r = -bv$.<br>(a) The ball is thrown straight up at ${n * vT} m/s. Calculate the magnitude of its acceleration just after it leaves your hand.<br>(b) The ball is thrown straight down at ${n * vT} m/s. Calculate the magnitude of its acceleration just after it leaves your hand.` + credit(6, "Problem 59 and Conceptual Question 17"),
      parts: [num("(a) Thrown up", "a", U.ms2, G * (1 + n), { traps: [[G, "Drag also points down while the ball rises."]] }), choice("(b) Direction of the acceleration when thrown down", ["Up", "Down"], 0), num("(b) Thrown down (magnitude)", "a", U.ms2, G * (n - 1))],
      steps: [S.say("At terminal speed drag balances gravity, which gives $b$ in terms of $v_T$:"), L([`mg - bv_T = 0`, `b = \\dfrac{mg}{v_T}`]),
        S.part(0, "Moving up"), S.say("Gravity and drag both point down. Down is +."), L([`\\Sigma F = ma`, `mg + bv = ma`, `a = g + \\dfrac{g}{v_T}v = g\\left(1 + \\dfrac{v}{v_T}\\right)`, `a = 10(1 + ${n}) = ${q(G * (1 + n), U.ms2)}`]),
        S.part(1, "Moving down"), S.say("Drag points up and is bigger than gravity, so the ball slows down. Up is +."), L([`\\Sigma F = ma`, `bv - mg = ma`, `a = g\\left(\\dfrac{v}{v_T} - 1\\right) = 10(${n} - 1) = ${q(G * (n - 1), U.ms2)}`])] };
  };

  window.APC_PRACTICE2 = window.APC_PRACTICE2 || {};
  Object.assign(window.APC_PRACTICE2, P);
})();
