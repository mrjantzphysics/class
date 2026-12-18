// AP Physics C Unit 2 (Force and Translational Dynamics) online practice bank, part 3: variations of our printed practice
// (Riley 12-18): Problem Sets 2.1–2.9 and Skill Checks 2.1–2.9. Reuses the Unit 3 helpers (js/practice-apc3.js).
(function () {
  const { D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, L, pv, svg, tx, ln, G, UU, cosd, sind, graph, incline } = window.APC_PRACTICE3._h;
  // "2.1 #2 and #3" -> "Problem Set 2.1, problems 2 and 3"; "2.2 #5" -> "Problem Set 2.2, problem 5"
  const psCredit = n => { const str = String(n), sp = str.indexOf(" "), list = str.slice(sp + 1).replace(/#/g, "");
    return `<br><span class="small credit">Variation of Problem Set ${str.slice(0, sp)}, problem${/,| and /.test(list) ? "s" : ""} ${list}.</span>`; };
  const an = n => /^(8|11|18|80|8\d|800|8\d\d)(\D|$)/.test(String(n)) ? "an" : "a";
  const An = n => an(n) === "an" ? "An" : "A";
  const scCredit = n => `<br><span class="small credit">Variation of Skill Check ${n}.</span>`;
  const Gc = 6.67e-11, ME = 5.97e24, RE = 6.37e6, GM = 3.98e14;
  const sci = (x, d = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${sf(m, d)}\\times 10^{${e}}`; };
  const P = {};
  const FIG = window.APC2_FIG;

  // ---------- 2.1 Systems and center of mass ----------
  P.psCmPoints = () => {
    const ms = [pick([1, 2]), pick([2, 3]), pick([3, 4])], xs = [0, pick([2, 3]), pick([4, 5])];
    const M = ms[0] + ms[1] + ms[2], xc = ms.reduce((s, m, i) => s + m * xs[i], 0) / M;
    const m1 = pick([2, 3]), m2 = 1, m3 = 1, a = pick([3, 4]), b = pick([4, 6]);
    const xc2 = m2 * a / (m1 + m2 + m3), yc2 = m3 * b / (m1 + m2 + m3);
    return { title: "Center of Mass: Point Masses", diagram: FIG.points([[0, 0, `${m1} kg`], [a, 0, "1 kg"], [0, b, "1 kg"]], Math.max(a, b)),
      intro: `(a) Masses of ${ms.join(" kg, ")} kg sit on the $x$-axis at $x = ${xs.join("$, $")}$ m. Calculate the center of mass.<br>(b) ${m1} kg sits at (0, 0), 1 kg at (${a} m, 0) and 1 kg at (0, ${b} m). Calculate the center of mass.` + psCredit("2.1 #2 and #3"),
      parts: [num("(a) Center of mass", "x_{cm}", U.m, xc), num("(b) $x$-coordinate", "x_{cm}", U.m, xc2), num("(b) $y$-coordinate", "y_{cm}", U.m, yc2)],
      steps: [L([`x_{cm} = \\dfrac{\\Sigma m_i x_i}{\\Sigma m_i} = \\dfrac{${ms.map((m, i) => `(${m})(${xs[i]})`).join(" + ")}}{${M}} = ${q(xc, U.m)}`]),
        L([`x_{cm} = \\dfrac{(${m1})(0) + (1)(${a}) + (1)(0)}{${m1 + 2}} = ${q(xc2, U.m)}`, `y_{cm} = \\dfrac{(${m1})(0) + (1)(0) + (1)(${b})}{${m1 + 2}} = ${q(yc2, U.m)}`])] };
  };
  P.psCmRod = () => {
    const a = pick([2, 3]), b = pick([1, 2]), Lr = pick([1, 2]);
    const M = a * Lr + b * Lr * Lr / 2, mom = a * Lr * Lr / 2 + b * Lr ** 3 / 3, xc = mom / M;
    const bx = b === 1 ? "" : b, lam = `${a} + ${bx}x`;
    const cf = (n, d) => n % d === 0 ? (n / d === 1 ? "" : `${n / d}`) : `\\tfrac{${n}}{${d}}`;   // coefficient n/d, simplified
    return { title: "Center of Mass: Nonuniform Rod", diagram: FIG.rod(Lr, `λ = ${a} + ${bx}x`),
      intro: `A rod lies along the $x$-axis from $x = 0$ to $x = ${Lr}$ m. Its linear mass density is $\\lambda = ${lam}$ (kg/m, with $x$ in m). Calculate its mass and its center of mass.` + psCredit("2.1 #4 and #5"),
      parts: [num("Mass", "M", U.kg, M), num("Center of mass", "x_{cm}", U.m, xc, { traps: [[Lr / 2, "The rod is denser at larger $x$, so the center of mass is past the middle."]] })],
      steps: [S.say("A small piece of length $dx$ has mass $dm = \\lambda\\,dx$. Add up the pieces from $x = 0$ to the end:"),
        L([`M = \\displaystyle\\int dm = \\int_0^{${Lr}} (${lam})\\,dx`, `M = \\left[${a}x + ${cf(b, 2)}x^2\\right]_0^{${Lr}}`, `M = ${a}(${Lr}) + ${cf(b, 2)}(${Lr})^2 = ${q(M, U.kg)}`]),
        S.say("Center of mass: weight each piece by its position $x$:"),
        L([`x_{cm} = \\dfrac{1}{M}\\displaystyle\\int x\\,dm = \\dfrac{1}{M}\\int_0^{${Lr}} x(${lam})\\,dx`, `\\displaystyle\\int_0^{${Lr}} (${a}x + ${bx}x^2)\\,dx = \\left[${cf(a, 2)}x^2 + ${cf(b, 3)}x^3\\right]_0^{${Lr}}`, `\\displaystyle\\int_0^{${Lr}} (${a}x + ${bx}x^2)\\,dx = ${cf(a, 2)}(${Lr})^2 + ${cf(b, 3)}(${Lr})^3 = ${sf(mom)}\\text{ kg}\\cdot\\text{m}`, `x_{cm} = \\dfrac{${sf(mom)}}{${sf(M)}} = ${q(xc, U.m)}`])] };
  };

  // ---------- 2.2 Forces and free-body diagrams ----------
  P.psNetForce = () => {
    const [a, b] = pick([[3, 4], [6, 8], [30, 40], [12, 5], [5, 12], [8, 6], [20, 15], [9, 12]]);
    const F = Math.hypot(a, b), th = Math.atan2(b, a) / D2R, sc = 66 / Math.max(a, b);   // arrows drawn to scale (66 px keeps the north label inside the figure)
    return { title: "Forces: Net Force of Perpendicular Forces", diagram: FIG.vectors([[0, a * sc, `${a} N`], [90, b * sc, `${b} N`]], "top view"),
      intro: `Two horizontal forces act on a puck: ${a} N east and ${b} N north. Calculate the magnitude and direction of the net force.` + psCredit("2.2 #5"),
      parts: [num("Magnitude", "F_{net}", U.N, F), num("Angle north of east", "\\theta", U.deg, th)],
      steps: [S.say("Add the two forces as vectors, east as $+x$ and north as $+y$:"), L([`\\Sigma F_x = ${a}\\text{ N}`, `\\Sigma F_y = ${b}\\text{ N}`, `F_{net} = \\sqrt{(\\Sigma F_x)^2 + (\\Sigma F_y)^2}`, `F_{net} = \\sqrt{${a}^2 + ${b}^2}`, `F_{net} = ${q(F, U.N)}`, `\\theta = \\tan^{-1}\\left(\\dfrac{\\Sigma F_y}{\\Sigma F_x}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${b}}{${a}}\\right) = ${q(th, U.deg)}`])] };
  };
  P.psFbdIdeas = () => {
    // [question, correct, [[wrong option, what that mistake is], ...], explanation]
    const bank = [
      ["A ball is thrown straight up. At the top of its path, which forces act on it? (Ignore air resistance.)", "Gravity only", [
        ["Gravity and an upward force from the throw", "The hand's push ends the moment the ball leaves the hand. Nothing touches the ball after that."],
        ["No forces, because it is momentarily at rest", "Zero velocity for an instant doesn't switch off gravity. The ball still accelerates downward at $g$."],
        ["Gravity and a force of motion", "There is no \"force of motion\": every force needs an agent, and nothing pushes the ball along its path."]],
        "Once the ball leaves the hand only Earth pulls on it. Being at rest for an instant doesn't remove gravity."],
      ["A puck slides across rough ice. Which force does NOT belong on its free-body diagram?", "A forward \"force of motion\"", [
        ["Gravity", "Earth pulls down on the puck, so gravity belongs on the diagram."],
        ["The normal force", "The ice pushes up on the puck where they touch, so the normal force belongs on the diagram."],
        ["Kinetic friction", "The puck slides on rough ice, so kinetic friction acts on it, opposite its motion."]],
        "Every force needs an agent. Nothing pushes the puck forward; it keeps moving by inertia."],
      ["You sit still in a chair. Which statement is correct?", "Two balanced forces act on you: gravity and the normal force", [
        ["No forces act on you", "At rest means zero net force, not zero forces: Earth still pulls you down and the chair still pushes up."],
        ["Only gravity acts on you", "With gravity alone you would accelerate downward. The chair's normal force balances it."],
        ["The normal force is larger than gravity", "Then the net force would point up and you would accelerate upward. At rest, the two are equal."]],
        "At rest means zero net force, not zero forces."],
      ["A crate rides on a truck that is speeding up to the right without slipping. Friction on the crate points", "to the right", [
        ["to the left", "Friction opposes slipping between the surfaces. Without it the crate would slide back (left) relative to the bed, so friction points right."],
        ["there is no friction", "The crate accelerates to the right, so a horizontal force must act on it, and friction is the only one."],
        ["down", "Friction acts along the contact surface, which is horizontal here."]],
        "Static friction is the only horizontal force on the crate, and the crate accelerates to the right."],
    ];
    const pk = shuffle(bank).slice(0, 3);
    return { title: "Forces: Free-Body Diagram Check", intro: "Choose the best answer to each question." + psCredit("2.2 #1, #2 and #4"),
      parts: pk.map(([qq, a, w, why]) => mc(qq, [a, ...w.map(x => x[0])], [why, ...w.map(x => x[1])])),
      steps: pk.flatMap(([qq, a, w, why], j) => [S.part(j, a), S.say(why)]) };
  };

  // ---------- 2.3 Newton's third law ----------
  P.psContactBlocks = () => {
    const F = pick([12, 24, 30]), mA = pick([1, 2, 3]), mB = pick([4, 5, 6]);
    const a = F / (mA + mB);
    return { title: "Third Law: Blocks Pushing Each Other", diagram: FIG.row([`A: ${mA} kg`, `B: ${mB} kg`], { push: `${F} N` }),
      intro: `A ${F} N horizontal push acts on block A (${mA} kg), which pushes block B (${mB} kg) across a floor with negligible friction. Then the same push is applied to B instead, so B pushes A.` + psCredit("2.3 #3"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Force of A on B (push on A)", "F_{AB}", U.N, mB * a, { traps: [[F, "A's push is shared: B only needs enough force to give B the acceleration."]] }), num("Force of B on A (push on B)", "F_{BA}", U.N, mA * a)],
      steps: [S.say("Solve for acceleration: use the system. The contact forces are internal and cancel."), L([`\\Sigma F_x = (m_A + m_B)a`, `F = (m_A + m_B)a`, `a = \\dfrac{F}{m_A + m_B} = \\dfrac{${F}}{${mA + mB}}`, `a = ${q(a, U.ms2)}`]), S.say("Solve for the contact force: use B alone. The only horizontal force on B is A's push."), L([`\\Sigma F_x = m_B a`, `F_{AB} = m_B a = (${mB})(${sf(a)}) = ${q(mB * a, U.N)}`]), S.say("Pushing B instead, A alone is pushed only by B:"), L([`\\Sigma F_x = m_A a`, `F_{BA} = m_A a = (${mA})(${sf(a)}) = ${q(mA * a, U.N)}`])] };
  };
  P.psHeavyRope = () => {
    const mr = pick([1, 2]), mb = pick([6, 8]), F = pick([40, 50, 60]);
    const a = F / (mr + mb);
    return { title: "Third Law: Rope With Mass", diagram: FIG.cableBlock(`${mb} kg`, `${F} N`, `rope, ${mr} kg`),
      intro: `A ${mr} kg rope pulls ${an(mb)} ${mb} kg block across a floor with negligible friction. A ${F} N horizontal force pulls the front end of the rope.` + psCredit("2.3 #4"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Tension where the rope meets the block", "T", U.N, mb * a), num("Tension at the rope's midpoint", "T", U.N, (mb + mr / 2) * a)],
      steps: [S.say("Solve for acceleration: use the rope and block as one system."), L([`\\Sigma F_x = (m_r + m_b)a`, `a = \\dfrac{F}{m_r + m_b} = \\dfrac{${F}}{${mr + mb}}`, `a = ${q(a, U.ms2)}`]), S.say("Block alone: the rope's pull is the only horizontal force."), L([`\\Sigma F_x = m_b a`, `T_{block} = m_b a = ${q(mb * a, U.N)}`]), S.say("At the midpoint the rope pulls the block plus the back half of the rope:"), L([`\\Sigma F_x = \\left(m_b + \\tfrac{1}{2}m_r\\right)a`, `T_{mid} = \\left(m_b + \\tfrac{1}{2}m_r\\right)a = ${q((mb + mr / 2) * a, U.N)}`])] };
  };
  P.psBoatWalk = () => {
    const m = pick([50, 60, 70]), M = pick([120, 140, 180]), d = pick([3, 4, 5]);
    const x = m * d / (m + M);
    return { title: "Center of Mass: Walking in a Boat", diagram: FIG.boat(`${m} kg`, `${M} kg`, `${d} m`),
      intro: `A ${m} kg student walks ${d} m toward the front of a ${M} kg boat floating at rest. Ignore water resistance. How far does the boat move relative to the water?` + psCredit("2.3 #5"),
      parts: [num("Distance the boat moves (backward)", "\\Delta x_B", U.m, x, { traps: [[m * d / M, "The student moves $d - \\Delta x_B$ relative to the water, not $d$."]] })],
      steps: [S.say("No external horizontal force, so the center of mass stays put. The student moves forward $d - x$ relative to the water while the boat moves back $x$:"), L([`x_{cm} = \\dfrac{\\Sigma m_i x_i}{\\Sigma m_i}\\;\\text{stays the same}`, `m\\Delta x_s + M\\Delta x_b = 0`, `m(d - x) - Mx = 0`, `m(d - x) = Mx`, `x = \\dfrac{md}{m + M} = \\dfrac{(${m})(${d})}{${m + M}} = ${q(x, U.m)}`])] };
  };

  // ---------- 2.4 Newton's first law ----------
  P.psTwoCables = () => {
    const m = pick([2, 10, 20]), th = pick([15, 30, 40, 60]);
    const T = m * G / (2 * sind(th));
    return { title: "First Law: Sign on Two Cables", diagram: FIG.twoCables(`${m} kg`, th),
      intro: `A ${m} kg sign hangs at rest from two cables, each making ${th}° with the horizontal. Calculate the tension in each cable.` + psCredit("2.4 #3 and #6"),
      parts: [num("Tension", "T", U.N, T, { traps: [[m * G / (2 * cosd(th)), "The vertical part of each tension is $T\\sin\\theta$ when $\\theta$ is from the horizontal."], [m * G / 2, "Only the vertical parts hold up the sign."]] })],
      steps: [S.say("At rest, so the vertical forces balance. By symmetry both tensions are equal:"), L([`2T\\sin\\theta - mg = 0`, `T = \\dfrac{mg}{2\\sin\\theta} = \\dfrac{(${m})(10)}{2\\sin ${th}^\\circ} = ${q(T, U.N)}`]), S.say("As $\\theta \\to 0$, $\\sin\\theta \\to 0$ and $T$ grows without bound: the cables can never be pulled perfectly horizontal.")] };
  };
  P.psPullConstV = () => {
    const m = pick([8, 10, 12]), T = pick([30, 40, 50]), th = pick([20, 25, 37]);
    const f = T * cosd(th), FN = m * G - T * sind(th);
    return { title: "First Law: Pulled at Constant Velocity", diagram: FIG.pull(`${m} kg`, `${T} N`, th, "constant velocity"),
      intro: `${An(m)} ${m} kg box is pulled across a rough floor at constant velocity by a rope at ${th}° above the horizontal. The tension is ${T} N. Calculate the friction force and the normal force.` + psCredit("2.4 #4"),
      parts: [num("Friction force", "f", U.N, f), num("Normal force", "F_N", U.N, FN, { traps: [[m * G, "The rope pulls partly up, so $F_N < mg$."]] }), num("Coefficient of kinetic friction", "\\mu_k", "", f / FN)],
      steps: [S.say("Constant velocity: balanced forces in both directions."), L([`T\\cos\\theta - f = 0 \\Rightarrow f = ${q(f, U.N)}`, `F_N + T\\sin\\theta - mg = 0 \\Rightarrow F_N = ${q(FN, U.N)}`, `\\mu_k = \\dfrac{f}{F_N} = ${sf(f / FN)}`])] };
  };
  P.psInclineHoriz = () => {
    const m = pick([2, 5, 8]), th = pick([20, 30, 37]);
    const F = m * G * Math.tan(th * D2R), FN = m * G / cosd(th);
    return { title: "First Law: Held on a Ramp by a Horizontal Push", diagram: incline(th, { push: "h", label: "m" }),
      intro: `${An(m)} ${m} kg block is held at rest on a ${th}° incline with negligible friction by a horizontal force $F$. Calculate $F$ and the normal force.` + psCredit("2.4 #5"),
      parts: [num("Horizontal force", "F", U.N, F), num("Normal force", "F_N", U.N, FN, { traps: [[m * G * cosd(th), "The horizontal push also presses the block into the ramp."]] })],
      steps: [S.say("Use axes along ($x$, up the ramp) and perpendicular to ($y$) the ramp. The block is at rest, so the forces balance. The horizontal push has a part $F\\cos\\theta$ up the ramp and a part $F\\sin\\theta$ into the ramp."),
        L([`\\Sigma F_x = F\\cos\\theta - mg\\sin\\theta = 0`, `F = mg\\tan\\theta`, `F = (${m})(10)\\tan ${th}^\\circ = ${q(F, U.N)}`]),
        S.say("Perpendicular to the ramp, the normal force balances both gravity's part and the push's part into the ramp:"),
        L([`\\Sigma F_y = F_N - mg\\cos\\theta - F\\sin\\theta = 0`, `F_N = mg\\cos\\theta + F\\sin\\theta`, `F_N = (${m * G})\\cos ${th}^\\circ + (${sf(F)})\\sin ${th}^\\circ = ${q(FN, U.N)}`]),
        S.say("Check: with $F = mg\\tan\\theta$ this is $mg\\cos\\theta + \\dfrac{mg\\sin^2\\theta}{\\cos\\theta} = \\dfrac{mg}{\\cos\\theta}$, more than $mg$.")] };
  };

  // ---------- 2.5 Newton's second law ----------
  P.psElevator = () => {
    const m = pick([50, 60, 70]), a = pick([1.5, 2.0, 2.5]) * pick([1, -1]);
    const FN = m * (G + a);
    return { title: "Second Law: Scale in an Elevator", diagram: FIG.elevator(`${m} kg`, null),
      intro: `A ${m} kg student stands on a scale in an elevator. The scale reads ${sf(FN)} N. Calculate the elevator's acceleration (+ up).` + psCredit("2.5 #6"),
      parts: [num("Acceleration (+ up)", "a", U.ms2, a), choice("Which motion matches this reading?", a > 0 ? ["Moving up and speeding up", "Moving up and slowing down", "Moving at constant velocity"] : ["Moving up and slowing down", "Moving up and speeding up", "Moving at constant velocity"], 0)],
      steps: [L([`F_N - mg = ma`, `a = \\dfrac{${sf(FN)} - ${m * G}}{${m}} = ${q(a, U.ms2)}`]), S.say(a > 0 ? "Up acceleration: moving up and speeding up, or moving down and slowing down." : "Down acceleration: moving down and speeding up, or moving up and slowing down.")] };
  };
  P.psAtwood = () => {
    const m1 = pick([2, 3, 4]), m2 = pick([5, 6, 8]);
    const a = (m2 - m1) * G / (m1 + m2), T = m1 * (G + a);
    return { title: "Second Law: Two Hanging Blocks", diagram: FIG.atwood(`${m1} kg`, `${m2} kg`),
      intro: `Blocks of ${m1} kg and ${m2} kg hang from opposite ends of a light string over an ideal pulley and are released.` + psCredit("2.5 #4"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Tension", "T", U.N, T)],
      steps: [S.say("Whole system: gravity on the heavier block minus gravity on the lighter one; the tensions are internal."), L([`\\Sigma F = (m_1 + m_2)a`, `m_2 g - m_1 g = (m_1 + m_2)a`, `a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2} = \\dfrac{(${m2 - m1})(10)}{${m1 + m2}}`, `a = ${q(a, U.ms2)}`]), S.say("Lighter block alone (accelerates up):"), L([`T - m_1 g = m_1 a`, `T = ${q(T, U.N)}`])] };
  };
  P.psTableHanging = () => {
    let m1, m2, mu; do { m1 = pick([3, 4, 5]); m2 = pick([1, 2, 3]); mu = pick([0.10, 0.20, 0.25]); } while (m2 <= mu * m1 + 0.3);
    const a = (m2 - mu * m1) * G / (m1 + m2), T = m2 * (G - a);
    return { title: "Second Law: Block on a Table, Block Hanging", diagram: FIG.tablePulley(`1: ${m1} kg`, `2: ${m2} kg`, FIG.mu(sf(mu))),
      intro: `Block 1 (${m1} kg) on a table with $\\mu_k = ${sf(mu)}$ is tied over an ideal pulley to hanging block 2 (${m2} kg), which falls.` + psCredit("2.5 #5"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Tension", "T", U.N, T)],
      steps: [S.say("Solve for acceleration: use the system. Table block: $F_N = m_1 g$ (no vertical acceleration), so $f_k = \\mu_k m_1 g$. Tensions are internal."), L([`\\Sigma F = (m_1 + m_2)a`, `m_2 g - \\mu_k m_1 g = (m_1 + m_2)a`, `a = \\dfrac{(m_2 - \\mu_k m_1)g}{m_1 + m_2} = \\dfrac{(${m2} - ${sf(mu * m1)})(10)}{${m1 + m2}}`, `a = ${q(a, U.ms2)}`]), S.say("Hanging block alone (down +):"), L([`m_2 g - T = m_2 a`, `T = ${q(T, U.N)}`])] };
  };
  P.psForceTime = () => {
    const m = pick([1, 2, 4]), c = pick([4, 6, 8]), t = pick([2, 3]);
    const v = c * t * t / (2 * m), x = c * t ** 3 / (6 * m);
    return { title: "Second Law: Force That Grows With Time",
      intro: `A ${m} kg object starts from rest on a surface with negligible friction. A horizontal force $F = ${c}t$ (N, $t$ in s) acts on it. Calculate its speed and position at $t = ${t}$ s.` + psCredit("2.5 #8"),
      parts: [num("Speed", "v", U.ms, v), num("Position", "x", U.m, x)],
      steps: [S.say("Start from Newton's second law to get the acceleration as a function of time:"), L([`\\Sigma F = ma`, `a = \\dfrac{F}{m} = ${sf(c / m)}t`]),
        S.say("Acceleration is $\\dfrac{dv}{dt}$, so the velocity is the integral of $a(t)$. It starts from rest, so integrate from 0:"), L([`v = \\displaystyle\\int_0^t ${sf(c / m)}t\\,dt = ${sf(c / (2 * m))}t^2`, `v(${t}) = ${sf(c / (2 * m))}(${t})^2 = ${q(v, U.ms)}`]),
        S.say("Velocity is $\\dfrac{dx}{dt}$, so the position is the integral of $v(t)$:"), L([`x = \\displaystyle\\int_0^t ${sf(c / (2 * m))}t^2\\,dt = ${sf(c / (6 * m))}t^3`, `x(${t}) = ${sf(c / (6 * m))}(${t})^3 = ${q(x, U.m)}`])] };
  };
  P.psStringPull = () => {
    const mH = pick([4, 6, 8]), mL = pick([1, 2]), F = pick([12, 18, 24]);
    return { title: "Second Law: Which Pull Gives More Tension?", diagram: FIG.tied(`H: ${mH} kg`, `L: ${mL} kg`, { pull: `${F} N` }),
      intro: `Heavy block H (${mH} kg) and light block L (${mL} kg) on a floor with negligible friction are tied by a light string. ${An(F)} ${F} N force pulls one of them.` + psCredit("2.5 #9"),
      parts: [num("Tension when the force pulls L", "T", U.N, mH * F / (mH + mL)), num("Tension when the force pulls H", "T", U.N, mL * F / (mH + mL)), choice("Larger tension when the force pulls", ["L", "H", "same either way"], 0)],
      steps: [S.say("Solve for acceleration: use the system. The string's pulls are internal."), L([`\\Sigma F = (m_H + m_L)a`, `a = \\dfrac{F}{m_H + m_L} = \\dfrac{${F}}{${mH + mL}}`, `a = ${sf(F / (mH + mL))}\\text{ m/s}^2`]), S.say("The string pulls the block that is NOT pulled by F, so it must accelerate that block:"), L([`\\Sigma F = ma\\;\\text{(the block the string pulls)}`, `T = m_H a = ${q(mH * F / (mH + mL), U.N)}\\;\\text{(pulling L)}`, `T = m_L a = ${q(mL * F / (mH + mL), U.N)}\\;\\text{(pulling H)}`])] };
  };

  // ---------- 2.6 Gravitational force ----------
  P.psGravSurface = () => {
    const pl = pick([["Mars", 6.42e23, 3.39e6], ["the Moon", 7.35e22, 1.74e6], ["Mercury", 3.30e23, 2.44e6]]), m = pick([50, 60, 70]);
    const g = Gc * pl[1] / pl[2] ** 2;
    return { title: "Gravity: Field at a Planet's Surface",
      intro: `${pl[0][0].toUpperCase() + pl[0].slice(1)} has mass $${sci(pl[1])}$ kg and radius $${sci(pl[2])}$ m. Calculate the gravitational field strength at its surface and the weight of a ${m} kg student there. ($G = 6.67\\times 10^{-11}\\text{ N·m}^2/\\text{kg}^2$)` + psCredit("2.6 #2"),
      parts: [num("Field strength", "g", "\\text{ N/kg}", g), num("Weight", "F_g", U.N, m * g)],
      steps: [L([`mg = \\dfrac{GMm}{R^2}\\;\\text{(weight is the gravitational force)}`, `g = \\dfrac{GM}{R^2}`, `g = \\dfrac{(6.67\\times 10^{-11})(${sci(pl[1])})}{(${sci(pl[2])})^2} = ${sf(g)}\\text{ N/kg}`, `F_g = mg = ${q(m * g, U.N)}`])] };
  };
  P.psGHeight = () => {
    const f = pick([[2, "half"], [4, "one-fourth"], [9, "one-ninth"]]);
    const h = (Math.sqrt(f[0]) - 1) * RE;
    return { title: "Gravity: Where Is g Smaller?", diagram: FIG.planetHeight("h = ?", `R<tspan baseline-shift="sub" font-size="9">E</tspan>`),
      intro: `At what height above Earth's surface is $g$ ${f[1]} of its surface value? ($R_E = 6.37\\times 10^6$ m)` + psCredit("2.6 #3"),
      parts: [num("Height", "h", U.m, h, { traps: [[Math.sqrt(f[0]) * RE, "That's the distance from Earth's center. Subtract $R_E$."]] })],
      steps: [L([`g = \\dfrac{GM_E}{r^2}`, `\\dfrac{g_{surface}}{g} = \\dfrac{r^2}{R_E^2} = ${f[0]}`, `r = \\sqrt{${f[0]}}\\,R_E = ${sf(Math.sqrt(f[0]))}R_E`, `h = r - R_E = ${sf(Math.sqrt(f[0]) - 1)}R_E = ${sci(h)}\\text{ m}`])] };
  };
  P.psApparentWeight = () => {
    const m = pick([50, 60]), a = pick([1.5, 2.0]), n = pick([2, 3]);
    return { title: "Gravity: Apparent Weight",
      intro: `(a) A ${m} kg student is in an elevator moving up but slowing down at ${sf(a)} m/s². Calculate the scale reading.<br>(b) A ${m} kg astronaut accelerates upward at ${n}g near Earth's surface. Calculate the normal force from the seat as a multiple of the true weight.` + psCredit("2.6 #4 and #5"),
      parts: [num("(a) Scale reading", "F_N", U.N, m * (G - a), { traps: [[m * (G + a), "Slowing down while moving up means the acceleration points down."]] }), num("(b) Normal force ÷ weight", "F_N/mg", "", n + 1, { traps: [[n, "The seat must support the weight AND supply the acceleration."]] })],
      steps: [L([`F_N - mg = m(-${sf(a)}) \\Rightarrow F_N = ${q(m * (G - a), U.N)}`, `F_N - mg = m(${n}g) \\Rightarrow F_N = ${n + 1}mg`]), S.say("After the engines cut off, the astronaut is in free fall and the apparent weight is zero.")] };
  };
  P.psTunnel = () => {
    const m = pick([5, 10, 20]), f = pick([0.25, 0.5, 0.75]);
    return { title: "Gravity: Inside a Uniform Earth", diagram: FIG.tunnel(f),
      intro: `Imagine a tunnel through the center of a uniform-density Earth. Earth's radius is $R$. Calculate the gravitational force on a ${m} kg object at $r = ${f}R$ from the center. (Use $g = 10$ N/kg at the surface.)` + psCredit("2.6 #6"),
      parts: [num("Force", "F_g", U.N, m * G * f, { traps: [[m * G / (f * f), "Inside a uniform sphere only the mass closer to the center pulls, so $F \\propto r$, not $1/r^2$."]] })],
      steps: [S.say("By the shell theorem, only the mass inside radius $r$ pulls, and that mass grows as $r^3$, so inside Earth $F_g \\propto r$:"), L([`F_g = \\dfrac{GM_{inside}m}{r^2}`, `M_{inside} = M_E\\dfrac{r^3}{R^3}`, `F_g = \\dfrac{GM_E m}{R^2}\\cdot\\dfrac{r}{R}`]), S.say("At the surface, $\\dfrac{GM_E m}{R^2} = mg$, so:"), L([`F_g = mg\\dfrac{r}{R}`, `F_g = (${m})(10)(${f}) = ${q(m * G * f, U.N)}`])] };
  };
  P.psNeutral = () => {
    const ratio = pick([81, 64, 49]), D = pick([3.84e8, 4.0e8]);
    const x = D * Math.sqrt(ratio) / (Math.sqrt(ratio) + 1);
    const xs = 40 + 200 * x / D;   // spacecraft drawn at its true fraction of D
    return { title: "Gravity: Where the Pulls Cancel", diagram: FIG.line([[40, 22, "planet"], [240, 8, "moon"], [xs, 4, ""]], [[40, xs, FIG.it("x"), 112], [xs, 240, `${FIG.it("D")} − ${FIG.it("x")}`, 112]]),
      intro: `A planet has ${ratio} times the mass of its moon, and their centers are $${sci(D)}$ m apart. How far from the planet's center is the net gravitational force on a spacecraft zero?` + psCredit("2.6 #7"),
      parts: [num("Distance from the planet", "x", U.m, x)],
      steps: [S.say("Let $x$ be the spacecraft's distance from the planet's center. The centers are $D$ apart, so the spacecraft is $D - x$ from the moon's center. The two pulls point in opposite directions, so for zero net force they must have equal magnitude:"), L([`F_g = \\dfrac{Gm_1m_2}{r^2}`, `\\dfrac{GMm}{x^2} = \\dfrac{G\\left(\\dfrac{M}{${ratio}}\\right)m}{(D - x)^2}`, `\\dfrac{(D - x)^2}{x^2} = \\dfrac{1}{${ratio}}`]), S.say("Take the square root of both sides (both distances are positive), then solve for $x$:"), L([`\\dfrac{D - x}{x} = \\dfrac{1}{${Math.sqrt(ratio)}}`, `${Math.sqrt(ratio)}(D - x) = x`, `x = \\dfrac{${Math.sqrt(ratio)}D}{${Math.sqrt(ratio) + 1}} = ${sci(x)}\\text{ m}`])] };
  };

  // ---------- 2.7 Friction ----------
  P.psStaticKinetic = () => {
    let m, ms, mk, F, fsmax;   // the push is never equal (or nearly equal) to the largest static friction
    do { m = pick([20, 25, 30]); ms = pick([0.40, 0.50]); mk = pick([0.30, 0.35]); F = pick([60, 80, 120, 150]); fsmax = ms * m * G; } while (Math.abs(F - fsmax) < 10);
    const moves = F > fsmax, f = moves ? mk * m * G : F, a = moves ? (F - f) / m : 0;
    return { title: "Friction: Does It Move?", diagram: FIG.pull(`${m} kg`, `${F} N`, null, FIG.mu2(sf(ms), sf(mk))),
      intro: `A ${m} kg box rests on a floor with $\\mu_s = ${sf(ms)}$ and $\\mu_k = ${sf(mk)}$. You push horizontally with ${F} N. Calculate the friction force and the acceleration.` + psCredit("2.7 #1"),
      parts: [num("Friction force", "f", U.N, f, { traps: [[fsmax, "Static friction only matches the push, up to its maximum."]] }), num("Acceleration", "a", U.ms2, a)],
      steps: [L([`\\Sigma F_y = F_N - mg = 0\\;\\text{(no vertical acceleration)}`, `f_{s,max} = \\mu_s F_N = \\mu_s mg`, `f_{s,max} = ${sf(fsmax)}\\text{ N}`]), S.say(moves ? `The push (${F} N) is larger, so the box slides and kinetic friction acts:` : `The push (${F} N) is smaller, so the box stays put and static friction just matches the push.`),
        L(moves ? [`f_k = \\mu_k F_N = \\mu_k mg = ${q(f, U.N)}`, `\\Sigma F_x = F - f_k = ma`, `a = \\dfrac{${F} - ${sf(f)}}{${m}} = ${q(a, U.ms2)}`] : [`\\Sigma F_x = F - f_s = 0`, `f_s = ${F}\\text{ N}`, `a = 0`])] };
  };
  P.psSledRope = () => {
    const m = pick([30, 40]), T = pick([120, 150]), th = pick([20, 30]), mu = pick([0.10, 0.15]);
    const FN = m * G - T * sind(th), a = (T * cosd(th) - mu * FN) / m;
    return { title: "Friction: Sled Pulled at an Angle", diagram: FIG.sled(`${m} kg`, `${T} N`, th),
      intro: `A child pulls a ${m} kg sled with a rope at ${th}° above the horizontal. The tension is ${T} N and $\\mu_k = ${sf(mu)}$.` + psCredit("2.7 #2"),
      parts: [num("Normal force", "F_N", U.N, FN), num("Acceleration", "a", U.ms2, a)],
      steps: [L([`F_N + T\\sin\\theta - mg = 0 \\Rightarrow F_N = ${q(FN, U.N)}`, `T\\cos\\theta - \\mu_k F_N = ma`, `a = \\dfrac{${sf(T * cosd(th))} - ${sf(mu * FN)}}{${m}} = ${q(a, U.ms2)}`])] };
  };
  P.psRoughIncline = () => {
    const th = pick([30, 37, 45]), mu = pick([0.10, 0.20, 0.30]);
    const a = G * (sind(th) - mu * cosd(th));
    return { title: "Friction: Sliding Down a Rough Ramp", diagram: incline(th, { label: "m" }),
      intro: `A block slides down a ${th}° incline with $\\mu_k = ${sf(mu)}$. Derive its acceleration, then calculate it.` + psCredit("2.7 #3"),
      parts: [num("Acceleration", "a", U.ms2, a)],
      steps: [S.say("Tilt the axes: $x$ down the ramp, $y$ perpendicular to it. There is no acceleration perpendicular to the ramp."), L([`\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `F_N = mg\\cos\\theta`, `\\Sigma F_x = mg\\sin\\theta - \\mu_k F_N = ma`, `mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a = g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a = 10(\\sin ${th}^\\circ - ${sf(mu)}\\cos ${th}^\\circ) = ${q(a, U.ms2)}`])] };
  };
  P.psStacked = () => {
    const mt = pick([1, 2, 3]), mb = pick([4, 5, 6]), mu = pick([0.20, 0.30, 0.40]);
    const F = mu * G * (mt + mb);
    return { title: "Friction: Stacked Blocks", diagram: FIG.stacked(`${mt} kg`, `${mb} kg`),
      intro: `A ${mt} kg block sits on a ${mb} kg block on a floor with negligible friction. $\\mu_s = ${sf(mu)}$ between the blocks. A horizontal force pulls the bottom block. Calculate the largest force for which the top block does not slip.` + psCredit("2.7 #5"),
      parts: [num("Largest force", "F", U.N, F, { traps: [[mu * mt * G, "That's the most friction can do for the top block; the whole stack must accelerate at that rate."]] })],
      steps: [S.say("Static friction from the bottom block is the only horizontal force on the top block, so the top block's acceleration is at most:"), L([`\\Sigma F_x = m_t a\\;\\text{(top block)}`, `\\mu_s m_t g = m_t a_{max}`, `a_{max} = \\mu_s g = ${sf(mu * G)}\\text{ m/s}^2`]), S.say("Both blocks move together, so use the system:"), L([`\\Sigma F_x = (m_t + m_b)a`, `F = (m_t + m_b)a_{max}`, `F = ${q(F, U.N)}`])] };
  };
  P.psInclinePulley = () => {
    let m1, m2, th, mu, a; do { m1 = pick([2, 4]); m2 = pick([3, 4, 5]); th = pick([30, 37]); mu = pick([0.10, 0.20]); a = (m2 - m1 * (sind(th) + mu * cosd(th))) * G / (m1 + m2); } while (a < 0.3);
    return { title: "Friction: Incline and Hanging Block", diagram: FIG.rampPulley(th, `1: ${m1} kg`, `2: ${m2} kg`, FIG.mu(sf(mu))),
      intro: `Block 1 (${m1} kg) sits on a ${th}° incline with $\\mu_k = ${sf(mu)}$. A string runs up the slope, over an ideal pulley, to hanging block 2 (${m2} kg). Block 2 falls and block 1 slides up the incline.` + psCredit("2.7 #9"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Tension", "T", U.N, m2 * (G - a))],
      steps: [S.say("Solve for acceleration: use the system. On the ramp, $F_N = m_1 g\\cos\\theta$ (no acceleration off the ramp), so $f_k = \\mu_k m_1 g\\cos\\theta$. Tensions are internal."), L([`\\Sigma F = (m_1 + m_2)a`, `m_2 g - m_1 g\\sin\\theta - \\mu_k m_1 g\\cos\\theta = (m_1 + m_2)a`, `a = \\dfrac{\\left[m_2 - m_1(\\sin\\theta + \\mu_k\\cos\\theta)\\right]g}{m_1 + m_2}`, `a = ${q(a, U.ms2)}`]), S.say("Solve for tension: use the hanging block alone (down +)."), L([`\\Sigma F = m_2 a`, `m_2 g - T = m_2 a`, `T = m_2(g - a)`, `T = ${q(m2 * (G - a), U.N)}`])] };
  };

  // ---------- 2.8 Springs ----------
  P.psSpringCombo = () => {
    const k = pick([100, 150, 200]), n = pick([2, 3]);
    return { title: "Springs: Series and Parallel", diagram: FIG.springCombo(n),
      intro: `${n === 2 ? "Two" : "Three"} identical springs each have $k = ${k}$ N/m. Calculate the equivalent spring constant in series and in parallel. Then calculate the spring constant of half of one spring cut in two.` + psCredit("2.8 #2 and #3"),
      parts: [num("Series", "k_s", UU.Nm, k / n), num("Parallel", "k_p", UU.Nm, k * n), num("Half a spring", "k_{half}", UU.Nm, 2 * k, { traps: [[k / 2, "A shorter spring is stiffer: the two halves in series give back $k$."]] })],
      steps: [S.say("Start from Hooke's law, $F_s = k\\Delta x$. In series every spring carries the same force and the stretches add, so the stretch is $n$ times bigger. In parallel the springs share the force, so $n$ times the force gives the same stretch."), L([`\\dfrac{1}{k_s} = ${n}\\cdot\\dfrac{1}{${k}} \\Rightarrow k_s = ${q(k / n, UU.Nm)}`, `k_p = ${n}(${k}) = ${q(k * n, UU.Nm)}`, `\\dfrac{1}{k} = \\dfrac{2}{k_{half}} \\Rightarrow k_{half} = 2k = ${q(2 * k, UU.Nm)}`])] };
  };
  P.psSpringSeries = () => {
    const m = pick([0.8, 1.0, 2.0]), k1 = pick([100, 200]), k2 = pick([300, 400]);
    const F = m * G;
    return { title: "Springs: Two Springs in a Chain", diagram: FIG.hangSpring(`${sf(m)} kg`, "chain"),
      intro: `A ${sf(m)} kg mass hangs at rest from two springs in series: $k_1 = ${k1}$ N/m on top and $k_2 = ${k2}$ N/m below. Calculate the stretch of each spring and the total stretch.` + psCredit("2.8 #5"),
      parts: [num("Top spring stretch", "x_1", U.m, F / k1), num("Bottom spring stretch", "x_2", U.m, F / k2), num("Total stretch", "x", U.m, F / k1 + F / k2)],
      steps: [S.say("In series each spring carries the full weight:"), L([`\\Sigma F_y = F_s - mg = 0\\;\\text{(balanced forces)}`, `F_s = mg = ${sf(F)}\\text{ N}`, `F_s = k\\Delta x`, `\\Delta x = \\dfrac{F_s}{k}`, `x_1 = \\dfrac{${sf(F)}}{${k1}} = ${q(F / k1, U.m)}`, `x_2 = \\dfrac{${sf(F)}}{${k2}} = ${q(F / k2, U.m)}`, `x = x_1 + x_2 = ${q(F / k1 + F / k2, U.m)}`]), S.say("The softer spring stretches more.")] };
  };
  P.psSpringElev = () => {
    const m = pick([1.0, 1.5, 2.0]), k = pick([100, 200, 300]), a = pick([2.0, 3.0]) * pick([1, -1]);
    return { title: "Springs: Spring Scale in an Elevator", diagram: FIG.hangSpring(`${sf(m)} kg`, "one", { elevator: true, a }),
      intro: `A ${sf(m)} kg mass hangs from a spring ($k = ${k}$ N/m) in an elevator accelerating ${a > 0 ? "upward" : "downward"} at ${sf(Math.abs(a))} m/s². Calculate the stretch, and the stretch at rest.` + psCredit("2.8 #7"),
      parts: [num("Stretch", "x", U.m, m * (G + a) / k), num("Stretch at rest", "x_0", U.m, m * G / k)],
      steps: [L([`kx - mg = ma`, `x = \\dfrac{m(g + a)}{k} = \\dfrac{(${sf(m)})(${sf(G + a)})}{${k}} = ${q(m * (G + a) / k, U.m)}`, `x_0 = \\dfrac{mg}{k} = ${q(m * G / k, U.m)}`])] };
  };

  // ---------- 2.9 Resistive forces ----------
  P.psTerminal = () => {
    const m = pick([0.010, 0.020, 0.050]), b = pick([0.050, 0.10, 0.20]);
    const vT = m * G / b, tau = m / b;
    return { title: "Drag: Terminal Speed and Time Constant",
      intro: `A ${sf(m)} kg bead sinks from rest through oil with resistive force $F = -bv$, $b = ${sf(b)}$ kg/s. Ignore buoyancy.` + psCredit("2.9 #1"),
      parts: [num("Terminal speed", "v_T", U.ms, vT), num("Time constant $\\tau = m/b$", "\\tau", U.s, tau), num("Speed at $t = \\tau$", "v", U.ms, vT * (1 - Math.exp(-1)))],
      steps: [S.say("At terminal speed the velocity stops changing, so $a = 0$ and the forces balance (down +):"), L([`\\Sigma F_y = mg - bv_T = 0`, `v_T = \\dfrac{mg}{b} = ${q(vT, U.ms)}`]),
        S.say("The time constant $\\tau = \\dfrac{m}{b}$ sets how fast the object approaches $v_T$:"), L([`\\tau = \\dfrac{m}{b} = ${q(tau, U.s)}`]),
        S.say("Solving $mg - bv = m\\dfrac{dv}{dt}$ from rest (separate the variables and integrate) gives $v = v_T\\left(1 - e^{-t/\\tau}\\right)$. At $t = \\tau$ the exponent is $-1$:"), L([`v = v_T\\left(1 - e^{-t/\\tau}\\right)`, `v = v_T(1 - e^{-1}) = ${q(vT * (1 - Math.exp(-1)), U.ms)}`])] };
  };
  P.psCoast = () => {
    const m = pick([200, 500, 1000]), b = pick([50, 100]), v0 = pick([4, 6, 8]), t = pick([2, 5]);
    return { title: "Drag: Boat Coasts to a Stop",
      intro: `A ${m} kg boat cuts its engine at ${v0} m/s. The water exerts $F = -bv$ with $b = ${b}$ kg/s. Calculate its speed after ${t} s and the total distance it coasts.` + psCredit("2.9 #2"),
      parts: [num(`Speed at $t = ${t}$ s`, "v", U.ms, v0 * Math.exp(-b * t / m)), num("Total distance", "x", U.m, m * v0 / b)],
      steps: [S.say("Start from Newton's second law. The only horizontal force is the resistive force, and $a = \\dfrac{dv}{dt}$:"), L([`\\Sigma F = ma`, `-bv = m\\dfrac{dv}{dt}`]),
        S.say("Separate the variables ($v$ on one side, $t$ on the other) and integrate from $v_0$ at $t = 0$:"), L([`\\displaystyle\\int_{v_0}^{v}\\dfrac{dv}{v} = -\\dfrac{b}{m}\\int_0^t dt`, `\\ln\\dfrac{v}{v_0} = -\\dfrac{b}{m}t`]),
        S.say("Raise $e$ to each side, then substitute:"), L([`v = v_0 e^{-bt/m}`, `v = ${v0}e^{-${sf(b * t / m)}} = ${q(v0 * Math.exp(-b * t / m), U.ms)}`]),
        S.say("The distance is the integral of $v(t)$. The object never quite stops, so integrate to $t = \\infty$; the exponential goes to 0:"), L([`x = \\displaystyle\\int_0^\\infty v_0e^{-bt/m}\\,dt = \\dfrac{mv_0}{b}`, `x = \\dfrac{(${m})(${v0})}{${b}} = ${q(m * v0 / b, U.m)}`])] };
  };
  P.psDragMass = () => {
    const d = pick([0.065, 0.070]), vT = pick([20, 26, 30]), C = 0.50, rho = 1.2;
    const A = Math.PI * (d / 2) ** 2, m = 0.5 * C * rho * A * vT * vT / G;
    return { title: "Drag: Mass From Terminal Speed",
      intro: `A ${sf(d * 100)} cm diameter ball falls at a terminal speed of ${vT} m/s. The drag force is $\\tfrac{1}{2}C\\rho Av^2$ with $C = 0.50$ and $\\rho = 1.2\\text{ kg/m}^3$. Calculate the ball's mass.` + psCredit("2.9 #5"),
      parts: [num("Mass", "m", U.kg, m)],
      steps: [L([`A = \\pi r^2 = ${sci(A)}\\text{ m}^2`, `\\Sigma F_y = mg - \\tfrac{1}{2}C\\rho Av_T^2 = 0\\;\\text{(terminal speed)}`, `\\tfrac{1}{2}C\\rho Av_T^2 = mg`, `m = \\dfrac{C\\rho Av_T^2}{2g} = ${q(m, U.kg)}`])] };
  };
  P.psDragIdeas = () => {
    const f = pick([[2, "half"], [4, "one-fourth"]]);
    return { title: "Drag: Terminal Speed Ideas",
      intro: `(a) An object is dropped from rest with drag $F = -bv$. What is its acceleration, as a fraction of $g$, when its speed is ${f[1]} of the terminal speed?<br>(b) Two balls of the same size fall through the same fluid ($F = -bv$, same $b$). Ball 2 has twice the mass. Calculate $\\dfrac{v_{T2}}{v_{T1}}$.` + psCredit("2.9 #6 and #8"),
      parts: [num("(a) $a/g$", "a/g", "", 1 - 1 / f[0]), num("(b) Ratio", "v_{T2}/v_{T1}", "", 2, { traps: [[Math.SQRT2, "With linear drag $v_T = mg/b$, proportional to $m$."]] })],
      steps: [S.say("At terminal speed the forces balance (+ down):"), L([`\\Sigma F_y = mg - bv_T = 0`, `v_T = \\dfrac{mg}{b}`]),
        S.part(0, "Speed below terminal speed"), L([`\\Sigma F_y = ma`, `mg - bv = ma`, `v = \\dfrac{v_T}{${f[0]}}`, `bv = \\dfrac{bv_T}{${f[0]}} = \\dfrac{mg}{${f[0]}}`, `ma = mg - \\dfrac{mg}{${f[0]}}`, `a = ${sf(1 - 1 / f[0])}g`]),
        S.part(1, "Twice the mass"), S.say("With the same $b$, $v_T = \\dfrac{mg}{b}$ is proportional to $m$:"), L([`\\dfrac{v_{T2}}{v_{T1}} = \\dfrac{2mg}{b}\\cdot\\dfrac{b}{mg}`, `\\dfrac{v_{T2}}{v_{T1}} = 2`])] };
  };

  // ---------- Skill Checks 2.1–2.9 ----------
  const drill = (n, title, pool) => () => {
    const items = shuffle(pool).slice(0, 3).map(f => f());
    return { title: `Skill Check ${n}: ${title}`, intro: "Quick one-step practice." + scCredit(n), parts: items.map(it => it.part), steps: items.flatMap((it, j) => [S.part(j, it.head), L(it.lines)]) };
  };
  const it = (ask, sym, unit, val, head, lines, extra) => ({ part: num(ask, sym, unit, val, extra), head, lines });
  P.sc21 = drill("2.1", "Systems and Center of Mass", [
    () => { const m1 = pick([2, 4]), m2 = pick([1, 3]), x2 = pick([3, 5]); return it(`Center of mass of ${m1} kg at $x = 0$ and ${m2} kg at $x = ${x2}$ m`, "x_{cm}", U.m, m2 * x2 / (m1 + m2), "Two masses", [`x_{cm} = \\dfrac{\\sum m_i x_i}{\\sum m_i}`, `x_{cm} = \\dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}`, `x_{cm} = \\dfrac{(${m1})(0) + (${m2})(${x2})}{${m1} + ${m2}}`, `x_{cm} = ${q(m2 * x2 / (m1 + m2), U.m)}`]); },
    () => { const l = pick([0.20, 0.50]), Lr = pick([4, 5]); return it(`Mass of a uniform ${Lr} m rope with $\\lambda = ${sf(l)}$ kg/m`, "m", U.kg, l * Lr, "Linear density", [`\\lambda = \\dfrac{m}{L}\\;\\text{(uniform)}`, `m = \\lambda L`, `m = (${sf(l)})(${Lr})`, `m = ${q(l * Lr, U.kg)}`]); },
    () => { const c = pick([3, 6]), Lr = 2; return it(`Mass of a rod from 0 to ${Lr} m with $\\lambda = ${c}x$ kg/m`, "m", U.kg, c * Lr * Lr / 2, "Integrate", [`dm = \\lambda\\,dx`, `m = \\displaystyle\\int_0^{L} \\lambda\\,dx = \\int_0^{${Lr}} ${c}x\\,dx`, `m = \\dfrac{${c}}{2}x^2\\Big|_0^{${Lr}}`, `m = ${q(c * Lr * Lr / 2, U.kg)}`]); },
    () => { const mr = pick([2, 4]), Lr = pick([3, 4]), mb = pick([1, 2]); return it(`Center of mass of a uniform ${mr} kg, ${Lr} m rod with a ${mb} kg ball on its right end (from the left end)`, "x_{cm}", U.m, (mr * Lr / 2 + mb * Lr) / (mr + mb), "Rod and ball", [`x_{cm} = \\dfrac{\\sum m_i x_i}{\\sum m_i}\\;\\text{(rod's mass acts at its middle)}`, `x_{cm} = \\dfrac{m_r\\left(\\tfrac{L}{2}\\right) + m_b L}{m_r + m_b}`, `x_{cm} = \\dfrac{(${mr})(${Lr / 2}) + (${mb})(${Lr})}{${mr} + ${mb}}`, `x_{cm} = ${q((mr * Lr / 2 + mb * Lr) / (mr + mb), U.m)}`]); },
  ]);
  P.sc22 = drill("2.2", "Forces and Free-Body Diagrams", [
    () => { const a = pick([12, 15]), b = pick([5, 4]); return it(`Net force: ${a} N right and ${b} N left (+ right)`, "F_{net}", U.N, a - b, "Net force", [`\\Sigma F_x = F_1 - F_2`, `\\Sigma F_x = ${a} - ${b}`, `\\Sigma F_x = ${q(a - b, U.N)}`]); },
    () => { const F = pick([50, 40]), th = pick([30, 37]); return it(`Horizontal component of a ${F} N pull at ${th}° above the horizontal`, "F_x", U.N, F * cosd(th), "Components", [`F_x = F\\cos\\theta\\;\\text{(side next to the angle)}`, `F_x = (${F})\\cos ${th}^\\circ`, `F_x = ${q(F * cosd(th), U.N)}`]); },
    () => { const m = pick([10, 12]), T = pick([130, 150]); return it(`Net force on a ${m} kg crate pulled straight up by a ${T} N rope (+ up)`, "F_{net}", U.N, T - m * G, "Up and down", [`\\Sigma F_y = T - F_g`, `\\Sigma F_y = T - mg`, `\\Sigma F_y = ${T} - (${m})(10)`, `\\Sigma F_y = ${q(T - m * G, U.N)}`]); },
    () => { const m = pick([2, 4]), th = pick([30, 20]); return it(`Component of a ${m} kg block's weight parallel to a ${th}° ramp`, "F_{g\\parallel}", U.N, m * G * sind(th), "Weight on a ramp", [`F_g = mg`, `F_{g\\parallel} = mg\\sin\\theta\\;\\text{(side opposite the ramp angle)}`, `F_{g\\parallel} = (${m})(10)\\sin ${th}^\\circ`, `F_{g\\parallel} = ${q(m * G * sind(th), U.N)}`]); },
  ]);
  P.sc23 = drill("2.3", "Newton's Third Law", [
    () => { const F = pick([6000, 9000]), m = pick([1000, 1500]); return it(`A truck exerts ${F} N on a ${m} kg car in a crash. Calculate the car's acceleration.`, "a", U.ms2, F / m, "Third-law pair", [`\\Sigma F = ma\\;\\text{(on the car)}`, `a = \\dfrac{F}{m}`, `a = \\dfrac{${F}}{${m}}`, `a = ${q(F / m, U.ms2)}`]); },
    () => { const F = pick([150, 120]), m = pick([50, 60]); return it(`Two skaters push off with ${F} N. Acceleration of the ${m} kg skater?`, "a", U.ms2, F / m, "Equal forces", [`F_{AB} = F_{BA} = ${F}\\text{ N}\\;\\text{(third law)}`, `\\Sigma F = ma`, `a = \\dfrac{${F}}{${m}}`, `a = ${q(F / m, U.ms2)}`]); },
    () => { const F = pick([10, 20]), mA = pick([4, 3]), mB = 1; return it(`A ${F} N push moves a ${mA} kg block that pushes a ${mB} kg block (negligible friction). Force between them?`, "F_{AB}", U.N, F * mB / (mA + mB), "Contact force", [`\\Sigma F = ma\\;\\text{(system: internal forces cancel)}`, `F = (m_A + m_B)a`, `a = \\dfrac{${F}}{${mA} + ${mB}} = ${sf(F / (mA + mB))}\\text{ m/s}^2`, `\\Sigma F = m_B a\\;\\text{(block B alone)}`, `F_{AB} = (${mB})(${sf(F / (mA + mB))})`, `F_{AB} = ${q(F * mB / (mA + mB), U.N)}`]); },
    () => { const m = pick([50, 60, 70]); return it(`Force a ${m} kg student standing still exerts on the floor`, "F", U.N, m * G, "Pairs", [`\\Sigma F_y = F_N - mg = 0\\;\\text{(balanced forces)}`, `F_N = mg = (${m})(10) = ${m * G}\\text{ N}`, `F_{\\text{student on floor}} = F_N\\;\\text{(third-law pair)}`, `F = ${q(m * G, U.N)}\\;\\text{(down)}`]); },
  ]);
  P.sc24 = drill("2.4", "Newton's First Law", [
    () => { const m = pick([80, 70]); return it(`Air resistance on ${an(m)} ${m} kg skydiver falling at constant speed`, "F_{air}", U.N, m * G, "Balanced forces", [`\\Sigma F_y = F_{air} - mg = 0\\;\\text{(constant speed, balanced forces)}`, `F_{air} = mg`, `F_{air} = (${m})(10)`, `F_{air} = ${q(m * G, U.N)}`]); },
    () => { const m = pick([6, 8]); return it(`Tension in each of two vertical ropes sharing ${an(m)} ${m} kg sign`, "T", U.N, m * G / 2, "Balanced", [`\\Sigma F_y = 2T - mg = 0\\;\\text{(balanced forces)}`, `T = \\dfrac{mg}{2}`, `T = \\dfrac{(${m})(10)}{2}`, `T = ${q(m * G / 2, U.N)}`]); },
    () => { const m = pick([4, 5]), th = pick([20, 30]); return it(`Static friction on a ${m} kg block at rest on a ${th}° ramp`, "f_s", U.N, m * G * sind(th), "On a ramp", [`\\Sigma F_x = f_s - mg\\sin\\theta = 0\\;\\text{(along the ramp, balanced)}`, `f_s = mg\\sin\\theta`, `f_s = (${m})(10)\\sin ${th}^\\circ`, `f_s = ${q(m * G * sind(th), U.N)}`]); },
    () => { const m = pick([5, 8]), F = pick([20, 30]); return it(`Normal force on ${an(m)} ${m} kg box on a level floor pushed straight down with ${F} N`, "F_N", U.N, m * G + F, "Balanced", [`\\Sigma F_y = F_N - mg - F = 0\\;\\text{(no vertical acceleration)}`, `F_N = mg + F`, `F_N = (${m})(10) + ${F}`, `F_N = ${q(m * G + F, U.N)}`]); },
  ]);
  P.sc25 = drill("2.5", "Newton's Second Law", [
    () => { const F = pick([12, 20]), m = pick([4, 5]); return it(`Acceleration of a ${m} kg cart with a ${F} N net force`, "a", U.ms2, F / m, "a = F/m", [`\\Sigma F = ma`, `a = \\dfrac{\\Sigma F}{m}`, `a = \\dfrac{${F}}{${m}}`, `a = ${q(F / m, U.ms2)}`]); },
    () => { const m = pick([20, 30]), a = pick([0.5, 1.0]); return it(`Tension lifting a ${m} kg bucket with upward acceleration ${sf(a)} m/s²`, "T", U.N, m * (G + a), "T − mg = ma", [`\\Sigma F_y = ma\\;\\text{(+ up)}`, `T - mg = ma`, `T = m(g + a)`, `T = (${m})(10 + ${sf(a)})`, `T = ${q(m * (G + a), U.N)}`]); },
    () => { const m1 = pick([6, 5]), m2 = pick([2, 3]); return it(`Acceleration of ${m1} kg and ${m2} kg blocks hanging over a pulley`, "a", U.ms2, (m1 - m2) * G / (m1 + m2), "System", [`\\Sigma F = ma\\;\\text{(system; tensions are internal and cancel)}`, `m_1 g - m_2 g = (m_1 + m_2)a`, `a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}`, `a = \\dfrac{(${m1} - ${m2})(10)}{${m1} + ${m2}}`, `a = ${q((m1 - m2) * G / (m1 + m2), U.ms2)}`]); },
    () => { const m = pick([1000, 1200]), F = pick([5000, 6000]), v = pick([20, 24]); return it(`Stopping distance of a ${m} kg car at ${v} m/s braking with ${F} N`, "d", U.m, v * v * m / (2 * F), "Forces then kinematics", [`\\Sigma F_x = ma`, `-F = ma\\;\\text{(+ forward)}`, `a = -\\dfrac{${F}}{${m}} = ${sf(-F / m)}\\text{ m/s}^2`, `\\text{Need distance without time, so use } v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = (${v})^2 + 2(${sf(-F / m)})x_f`, `x_f = ${q(v * v * m / (2 * F), U.m)}`]); },
  ]);
  P.sc26 = drill("2.6", "Gravitational Force", [
    () => { const n = pick([2, 3]); return it(`Factor by which gravity changes when the distance is multiplied by ${n}`, "F_2/F_1", "", 1 / (n * n), "Inverse square", [`F_G = \\dfrac{Gm_1 m_2}{r^2}`, `\\dfrac{F_2}{F_1} = \\dfrac{r_1^2}{r_2^2} = \\dfrac{r^2}{(${n}r)^2}`, `\\dfrac{F_2}{F_1} = \\dfrac{1}{${n * n}} = ${sf(1 / (n * n))}`]); },
    () => { const m = pick([500, 1000]), r = pick([7, 8]) * 1e6; return it(`Gravitational force on a ${m} kg satellite $${sci(r, 2)}$ m from Earth's center ($GM_E = 3.98\\times 10^{14}$)`, "F_G", U.N, GM * m / (r * r), "Newton's law of gravitation", [`F_G = \\dfrac{GM_E m}{r^2}`, `F_G = \\dfrac{(3.98\\times 10^{14})(${m})}{(${sci(r, 2)})^2}`, `F_G = ${q(GM * m / (r * r), U.N)}`]); },
    () => { const a = pick([2, 3]), b = pick([2, 3]); return it(`$g$ on a planet with ${a} times Earth's mass and ${b} times its radius (Earth $g = 10$ m/s²)`, "g", U.ms2, 10 * a / (b * b), "Scaling", [`mg = \\dfrac{GMm}{R^2}`, `g = \\dfrac{GM}{R^2}`, `\\dfrac{g_p}{g_E} = \\dfrac{M_p}{M_E}\\cdot\\dfrac{R_E^2}{R_p^2} = \\dfrac{${a}}{${b}^2}`, `g_p = (10)\\dfrac{${a}}{${b * b}}`, `g_p = ${q(10 * a / (b * b), U.ms2)}`]); },
    () => { const m = pick([60, 70]), d = pick([1.0, 0.5]); return it(`Gravitational force between two ${m} kg students ${sf(d)} m apart`, "F_G", U.N, Gc * m * m / (d * d), "Tiny force", [`F_G = \\dfrac{Gm_1 m_2}{r^2}`, `F_G = \\dfrac{(6.67\\times 10^{-11})(${m})(${m})}{(${sf(d)})^2}`, `F_G = ${sci(Gc * m * m / (d * d))}\\text{ N}`]); },
  ]);
  P.sc27 = drill("2.7", "Kinetic and Static Friction", [
    () => { const m = pick([4, 10]), mu = pick([0.25, 0.30]); return it(`Kinetic friction on a ${m} kg box sliding on a level floor, $\\mu_k = ${sf(mu)}$`, "f_k", U.N, mu * m * G, "Friction force", [`f_k = \\mu_k F_N`, `\\Sigma F_y = F_N - mg = 0\\;\\text{(no vertical acceleration)}`, `F_N = mg = (${m})(10)`, `f_k = (${sf(mu)})(${m * G})`, `f_k = ${q(mu * m * G, U.N)}`]); },
    () => { const th = pick([30, 35, 40]); return it(`$\\mu_s$ if a block starts to slip when a board is tilted to ${th}°`, "\\mu_s", "", Math.tan(th * D2R), "Tilted board", [`\\Sigma F_x = mg\\sin\\theta - f_{s,max} = 0\\;\\text{(just about to slip)}`, `\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `mg\\sin\\theta = \\mu_s mg\\cos\\theta`, `\\mu_s = \\tan\\theta = \\tan ${th}^\\circ`, `\\mu_s = ${sf(Math.tan(th * D2R))}`]); },
    () => { const v = pick([3.0, 4.0]), t = pick([2.0, 4.0]); return it(`$\\mu_k$ for a box that slides on a level floor from ${sf(v)} m/s to rest in ${sf(t)} s`, "\\mu_k", "", v / t / G, "From motion", [`v_f = at + v_i`, `a = \\dfrac{0 - ${sf(v)}}{${sf(t)}} = ${sf(-v / t)}\\text{ m/s}^2`, `\\Sigma F_x = -\\mu_k mg = ma\\;\\text{(friction is the only horizontal force)}`, `\\mu_k = \\dfrac{|a|}{g} = \\dfrac{${sf(v / t)}}{10}`, `\\mu_k = ${sf(v / t / G)}`]); },
    () => { const v = pick([20, 25]), mu = pick([0.80, 0.70]); return it(`Shortest stopping distance on a level road from ${v} m/s with $\\mu_s = ${sf(mu)}$ (tires don't skid)`, "d", U.m, v * v / (2 * mu * G), "Braking", [`\\Sigma F_x = -\\mu_s mg = ma\\;\\text{(greatest static friction)}`, `a = -\\mu_s g = ${sf(-mu * G)}\\text{ m/s}^2`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = (${v})^2 + 2(${sf(-mu * G)})x_f`, `x_f = ${q(v * v / (2 * mu * G), U.m)}`]); },
  ]);
  P.sc28 = drill("2.8", "Spring Forces", [
    () => { const F = pick([15, 12]), x = pick([0.060, 0.040]); return it(`Spring constant if ${F} N stretches a spring ${sf(x)} m`, "k", UU.Nm, F / x, "Hooke's law", [`F_s = k\\Delta x`, `k = \\dfrac{F_s}{\\Delta x}`, `k = \\dfrac{${F}}{${sf(x)}}`, `k = ${q(F / x, UU.Nm)}`]); },
    () => { const k = pick([200, 400]), x = pick([0.10, -0.05]), xs = x.toFixed(2); return it(`Spring force $F_x$ (with sign) when the end of a ${k} N/m spring is at $x = ${xs}$ m. The spring is at its relaxed length when its end is at $x = 0$.`, "F_x", U.N, -k * x, "Sign", [`\\vec F_s = -k\\Delta\\vec x\\;\\text{(points back toward the relaxed length)}`, `F_x = -(${k})(${xs})`, `F_x = ${q(-k * x, U.N)}`]); },
    () => { const m = pick([2, 3]), k = pick([400, 500]); return it(`Stretch of a ${k} N/m spring holding a ${m} kg mass at rest`, "\\Delta x", U.m, m * G / k, "Balanced", [`\\Sigma F_y = k\\Delta x - mg = 0\\;\\text{(balanced forces)}`, `\\Delta x = \\dfrac{mg}{k}`, `\\Delta x = \\dfrac{(${m})(10)}{${k}}`, `\\Delta x = ${q(m * G / k, U.m)}`]); },
    () => { const F = pick([10, 15]), k = pick([200, 300]); return it(`Stretch when two students each pull an end of a ${k} N/m spring with ${F} N`, "\\Delta x", U.m, F / k, "Tension, not 2F", [`F_s = k\\Delta x\\;\\text{(the spring's tension is } ${F}\\text{ N, not } ${2 * F}\\text{ N)}`, `\\Delta x = \\dfrac{F_s}{k}`, `\\Delta x = \\dfrac{${F}}{${k}}`, `\\Delta x = ${q(F / k, U.m)}`]); },
  ]);
  P.sc29 = drill("2.9", "Resistive Forces", [
    () => { const m = pick([0.40, 0.50]), b = pick([1.0, 2.0]); return it(`Terminal speed of a ${sf(m)} kg ball with drag $bv$, $b = ${sf(b)}$ kg/s`, "v_T", U.ms, m * G / b, "Terminal speed", [`\\Sigma F_y = mg - bv_T = 0\\;\\text{(terminal speed, so } a = 0)`, `v_T = \\dfrac{mg}{b}`, `v_T = \\dfrac{(${sf(m)})(10)}{${sf(b)}}`, `v_T = ${q(m * G / b, U.ms)}`]); },
    () => { const m = pick([80, 90]), c = pick([0.25, 0.30]); return it(`Terminal speed of ${an(m)} ${m} kg skydiver with drag $cv^2$, $c = ${sf(c)}$ kg/m`, "v_T", U.ms, Math.sqrt(m * G / c), "Quadratic drag", [`\\Sigma F_y = mg - cv_T^2 = 0\\;\\text{(terminal speed, so } a = 0)`, `v_T = \\sqrt{\\dfrac{mg}{c}}`, `v_T = \\sqrt{\\dfrac{(${m})(10)}{${sf(c)}}}`, `v_T = ${q(Math.sqrt(m * G / c), U.ms)}`]); },
    () => { const m = pick([200, 400]), b = pick([100, 200]), v = pick([4, 2]); return it(`Acceleration of a ${m} kg coasting boat at ${v} m/s with drag $bv$, $b = ${b}$ kg/s`, "a", U.ms2, -b * v / m, "a = −bv/m", [`\\Sigma F_x = ma\\;\\text{(+ forward)}`, `-bv = ma`, `a = -\\dfrac{bv}{m}`, `a = -\\dfrac{(${b})(${v})}{${m}}`, `a = ${q(-b * v / m, U.ms2)}`]); },
    () => { const [m, vT] = pick([[3.0e-5, 8], [5.0e-5, 9]]); return it(`Drag constant $b$ for a ${sf(m * 1000)} g raindrop with terminal speed ${vT} m/s (drag $bv$). Enter very small numbers in e-notation, for example 6.7e-11.`, "b", "\\text{ kg/s}", m * G / vT, "At terminal speed", [`\\Sigma F_y = mg - bv_T = 0\\;\\text{(terminal speed)}`, `b = \\dfrac{mg}{v_T}`, `b = \\dfrac{(${sci(m, 2)})(10)}{${vT}}`, `b = ${sci(m * G / vT)}\\text{ kg/s}`]); },
  ]);

  window.APC_PRACTICE2 = window.APC_PRACTICE2 || {};
  Object.assign(window.APC_PRACTICE2, P);
})();
