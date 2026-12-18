// AP Physics C Unit 3 online practice: AP-style multiple choice (Riley 12-18), one mix per section.
// New items written for online practice (NOT the test-only MC bank, never official practice-exam items).
// Each problem gives one random item (Riley 12-18: one question per page). Numbers change every time; every wrong choice is a named mistake,
// and every solution starts from a fundamental equation (Riley 12-18).
(function () {
  const H = window.APC_PRACTICE3 && window.APC_PRACTICE3._h;
  if (!H) return;
  const { sf, S, pick, shuffle, U, UU, q, L, G, cosd, sind, an } = H;
  const $ = s => `$${s}$`;

  // opts: [html, why, value?]; the first one is correct. Numeric sets (all values given) are listed in increasing order.
  const mcq = (ask, opts) => {
    let a = opts.map((o, k) => ({ h: o[0], w: o[1], v: o[2], k }));
    a = a.every(o => typeof o.v === "number") ? a.sort((x, y) => x.v - y.v) : shuffle(a);
    return { type: "choice", ask, options: a.map(o => o.h), answer: a.findIndex(o => o.k === 0), why: a.map(o => o.w) };
  };
  const distinct = opts => new Set(opts.map(o => o[0])).size === opts.length;
  // last resort: drop any option whose text repeats an earlier one (the correct answer is first, so it always stays)
  const dedupe = opts => opts.filter((o, i) => opts.findIndex(p => p[0] === o[0]) === i);
  const it = (ask, opts, head, lines) => ({ ask, opts, head, lines });
  // never returns a duplicate option: redraw up to 50 times, then drop repeats
  const set = (n, title, pool) => () => {
    const items = shuffle(pool).slice(0, 1).map(f => { for (let t = 0; t < 50; t++) { const r = f(); if (distinct(r.opts)) return r; } const r = f(); return { ...r, opts: dedupe(r.opts) }; });
    return { title: `AP-Style Multiple Choice: ${title}`, intro: `Choose the best answer. Use $g = 10$ m/s².`,
      parts: items.map(x => mcq(x.ask, x.opts)), steps: items.flatMap((x, j) => [S.part(j, x.head), L(x.lines)]) };
  };
  // numeric option: nv(value, unit, why). A unitless call nv(value, why) is also accepted (the WHY never lands in the option).
  const nv = (v, u, why) => why === undefined ? [$(q(v, "")), String(u), v] : [$(q(v, u)), why, v];
  const OK = "Correct.";

  // ---------------- 3.1–3.2 Kinetic energy and work ----------------
  const mc31 = set("3.1", "Kinetic Energy and Work", [
    () => { const F = pick([20, 30, 40]), d = pick([3, 4, 5]), th = pick([30, 37, 53, 60]), W = F * d * cosd(th);
      return it(`A student pushes a box ${d} m across a level floor with a constant ${F} N force directed ${th}° below the horizontal. How much work does the push do on the box?`,
        [nv(W, U.J, OK), nv(F * d * sind(th), U.J, "That used $\\sin\\theta$. Only the component along the motion does work, which is $F\\cos\\theta$."), nv(F * d, U.J, "That treats the whole force as along the motion."), nv(-W, U.J, "The horizontal component points along the motion, so the work is positive.")],
        "Work by an angled push", [`W = \\vec F\\cdot\\Delta\\vec r = Fd\\cos\\theta`, `W = (${F})(${d})\\cos ${th}^\\circ`, `W = ${q(W, U.J)}`]); },
    () => { const n = pick([2, 3, 4]);
      return it(`Cart A has mass $m$ and speed $v$. Cart B has mass $${n}m$ and speed $v/${n}$. What is $K_A/K_B$?`,
        [nv(n, "", OK), nv(1, "", "Equal momenta, not equal kinetic energies: speed is squared in $K$."), nv(1 / n, "", "That's $K_B/K_A$, upside down."), nv(n * n, "", `That compares only the squared speeds and leaves out B's mass, which is ${n} times as large.`)],
        "Kinetic energy ratio", [`K = \\tfrac{1}{2}mv^2`, `K_B = \\tfrac{1}{2}(${n}m)\\left(\\dfrac{v}{${n}}\\right)^2 = \\dfrac{1}{${n}}\\cdot\\tfrac{1}{2}mv^2`, `\\dfrac{K_A}{K_B} = ${n}`]); },
    () => { const b = pick([2, 3, 6]), Lx = pick([4, 5]), W = b * Lx ** 3 / 3;   // x = 2 or 3 m made two choices equal
      return it(`A force $F = bx^2$, with $b = ${b}$ N/m², acts on an object along $+x$ as it moves from $x = 0$ to $x = ${Lx}$ m. How much work does the force do?`,
        [nv(W, U.J, OK), nv(b * Lx ** 3, U.J, `That multiplies $F(${Lx})$ by the distance, as if the force were constant at its largest value.`), nv(b * Lx ** 2, U.J, `That is the force at $x = ${Lx}$ m, not the work.`), nv(2 * b * Lx, U.J, "That differentiates $F$ instead of integrating it.")],
        "Work by a variable force", [`W = \\displaystyle\\int_{x_i}^{x_f} F\\,dx`, `W = \\displaystyle\\int_0^{${Lx}} ${b}x^2\\,dx = \\dfrac{${b}}{3}x^3\\Big|_0^{${Lx}}`, `W = ${q(W, U.J)}`]); },
    () => { const m = pick([2, 4, 5]), v1 = pick([2, 3]), v2 = pick([5, 6, 7]), d = pick([2, 3, 4]), F = 0.5 * m * (v2 * v2 - v1 * v1) / d;
      return it(`A ${m} kg cart speeds up from ${v1} m/s to ${v2} m/s while moving ${d} m along a straight track. What is the magnitude of the constant net force on the cart?`,
        [nv(F, U.N, OK), nv(0.5 * m * (v2 - v1) ** 2 / d, U.N, "That squares the change in speed. Use $v_f^2 - v_i^2$, not $(v_f - v_i)^2$."), nv(2 * F, U.N, "That forgot the $\\tfrac{1}{2}$ in kinetic energy."), nv(0.5 * m * v2 * v2 / d, U.N, "That ignores the cart's starting kinetic energy.")],
        "Work–energy theorem", [`W_{net} = \\Delta K`, `F_{net}d = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2`, `F_{net} = \\dfrac{m(v_f^2 - v_i^2)}{2d} = \\dfrac{(${m})(${v2 * v2} - ${v1 * v1})}{2(${d})}`, `F_{net} = ${q(F, U.N)}`]); },
    () => { let a, b, c, dd, W, opts;
      do {   // redraw if two choices round to the same value (e.g. |F||Δr| = √34·√5 = 13.0 = the sign-error choice)
        a = pick([3, 4, 5]); b = pick([2, 3]); c = pick([2, 4]); dd = pick([1, 2]); W = a * c - b * dd;
        opts = [nv(W, U.J, OK), nv(a * c + b * dd, U.J, "The $y$-component of the force is negative, so $F_y\\Delta y$ is negative."), nv(Math.hypot(a, b) * Math.hypot(c, dd), U.J, "That multiplies the magnitudes, which only works if the force is parallel to the displacement."), nv(a * dd - b * c, U.J, "That pairs $F_x$ with $\\Delta y$ and $F_y$ with $\\Delta x$. The dot product pairs $x$ with $x$ and $y$ with $y$.")];
      } while (!distinct(opts) || W <= 0 || c * b === a * dd);
      return it(`A constant force $\\vec F = (${a}\\hat\\imath - ${b}\\hat\\jmath)$ N acts on an object as it moves through $\\Delta\\vec r = (${c}\\hat\\imath + ${dd}\\hat\\jmath)$ m. How much work does the force do?`,
        opts,
        "Dot product", [`W = \\vec F\\cdot\\Delta\\vec r`, `W = F_x\\Delta x + F_y\\Delta y`, `W = (${a})(${c}) + (-${b})(${dd})`, `W = ${q(W, U.J)}`]); },
    () => { const m = pick([0.5, 2, 3]), h = pick([4, 5, 6]);
      return it(`A ${sf(m)} kg ball is thrown straight up, rises ${h} m, and falls back to the thrower's hand. How much work does gravity do on the ball for the whole trip?`,
        [[$("0"), OK, 0], nv(-m * G * h, U.J, "That's only the way up. On the way down gravity does the same amount of positive work."), nv(-2 * m * G * h, U.J, "On the way down the force and the motion point the same way, so that work is positive."), nv(2 * m * G * h, U.J, "On the way up the force opposes the motion, so that work is negative.")],
        "Gravity on a round trip", [`W_g = -\\Delta U_g = -mg\\Delta y`, `\\Delta y = 0\\;\\text{(it ends where it started)}`, `W_g = 0`]); },
  ]);

  // ---------------- 3.3–3.4 Variable forces, springs, friction ----------------
  const mc33 = set("3.3", "Variable Forces, Springs, and Friction", [
    () => { const k = pick([200, 400, 500]), x1 = pick([0.10, 0.20]), x2 = x1 + pick([0.10, 0.20]), W = -0.5 * k * (x2 * x2 - x1 * x1);
      return it(`A spring with $k = ${k}$ N/m is already stretched ${sf(x1)} m. A student stretches it further, to ${sf(x2)} m. How much work does the spring do on the student's hand?`,
        [nv(W, U.J, OK), nv(-0.5 * k * (x2 - x1) ** 2, U.J, "That squares the extra stretch. Use $x_f^2 - x_i^2$."), nv(-W, U.J, "The spring pulls back toward its relaxed length while the hand moves away, so its work is negative."), nv(-0.5 * k * x2 * x2, U.J, "That's the work from the relaxed length, not from the starting stretch.")],
        "Spring work", [`W_s = \\displaystyle\\int_{x_i}^{x_f} (-kx)\\,dx`, `W_s = -\\tfrac{1}{2}k\\left(x_f^2 - x_i^2\\right)`, `W_s = -\\tfrac{1}{2}(${k})\\left(${sf(x2)}^2 - ${sf(x1)}^2\\right)`, `W_s = ${q(W, U.J)}`]); },
    () => { const F0 = pick([10, 20, 30]), d = pick([2, 3, 4]), W = 1.5 * F0 * d;
      return it(`The force on a cart along $+x$ rises steadily from 0 to ${F0} N over the first ${d} m, then stays at ${F0} N for the next ${d} m. How much work does the force do over the ${2 * d} m?`,
        [nv(W, U.J, OK), nv(2 * F0 * d, U.J, "That treats the force as " + F0 + " N the whole way. The first part is a triangle."), nv(F0 * d, U.J, "That counts only the constant part."), nv(0.5 * F0 * d, U.J, "That counts only the triangle.")],
        "Area under F–x", [`W = \\displaystyle\\int F\\,dx = \\text{area under the } F\\text{–}x\\text{ graph}`, `W = \\tfrac{1}{2}(${F0})(${d}) + (${F0})(${d})`, `W = ${q(W, U.J)}`]); },
    () => { const m = pick([2, 4, 5]), th = pick([30, 37]), mu = pick([0.20, 0.25, 0.30]), d = pick([2, 3]), W = -mu * m * G * cosd(th) * d;
      return it(`A ${m} kg box slides ${d} m down a ${th}° ramp. The coefficient of kinetic friction is ${sf(mu)}. How much work does friction do on the box?`,
        [nv(W, U.J, OK), nv(-mu * m * G * sind(th) * d, U.J, "That used $\\sin\\theta$ for the normal force. On a ramp $F_N = mg\\cos\\theta$."), nv(-mu * m * G * d, U.J, "That used $F_N = mg$, which is only true on level ground."), nv(-W, U.J, "Friction opposes the sliding, so its work is negative.")],
        "Friction on a ramp", [`\\Sigma F_\\perp = F_N - mg\\cos\\theta = 0\\;\\text{(no acceleration off the ramp)}`, `f_k = \\mu_k F_N = \\mu_k mg\\cos\\theta`, `W_f = -f_k d = -(${sf(mu)})(${m})(10)\\cos ${th}^\\circ(${d})`, `W_f = ${q(W, U.J)}`]); },
    () => { const m = pick([0.5, 1.0, 2.0]), x = pick([0.04, 0.05, 0.10]), k = m * G / x;
      return it(`A ${sf(m)} kg mass hangs at rest from a vertical spring, which is stretched ${sf(x)} m. What is the spring constant?`,
        [nv(k, UU.Nm, OK), nv(m / x, UU.Nm, "That forgot $g$: the spring holds the weight $mg$, not the mass."), nv(m * G * x, UU.Nm, "That multiplies by the stretch. Hooke's law gives $k = F/\\Delta x$."), nv(2 * m * G / x, UU.Nm, "That treats it as an energy balance with $\\tfrac{1}{2}$. The mass hangs at rest, so the forces balance.")],
        "Hooke's law", [`\\Sigma F_y = k\\Delta x - mg = 0\\;\\text{(balanced forces)}`, `k = \\dfrac{mg}{\\Delta x}`, `k = \\dfrac{(${sf(m)})(10)}{${sf(x)}}`, `k = ${q(k, UU.Nm)}`]); },
    () => { const n = pick([2, 3]);
      return it(`A box is dragged between the same two points along Path 1 (straight) and along Path 2, which is ${n} times as long. The floor and the force of friction are the same everywhere. Which correctly compares the work done by friction, $W_2/W_1$?`,
        [nv(n, "", OK), nv(1, "", "That would be true for a conservative force like gravity. Friction's work depends on the path length."), nv(1 / n, "", "Longer path means more friction work, not less."), nv(0, "", "Friction opposes the motion the whole way, so it does work on both paths.")],
        "Friction depends on the path", [`W_f = -f_k d\\;\\text{(friction is not conservative)}`, `\\dfrac{W_2}{W_1} = \\dfrac{-f_k(${n}d)}{-f_k d}`, `\\dfrac{W_2}{W_1} = ${n}`]); },
    () => { const k = pick([100, 200]), be = pick([1000, 2000, 4000]), A = pick([0.10, 0.20]), W = 0.5 * k * A * A + 0.25 * be * A ** 4;
      return it(`A nonlinear spring pushes back with $F = -(kx + \\beta x^3)$, where $k = ${k}$ N/m and $\\beta = ${be}$ N/m³. How much work must a student do to stretch it slowly from $x = 0$ to $x = ${sf(A)}$ m?`,
        [nv(W, U.J, OK), nv(k * A * A + be * A ** 4, U.J, "That multiplies the largest force by the stretch, as if the force were constant."), nv(0.5 * k * A * A, U.J, "That leaves out the $\\beta x^3$ term."), nv(0.5 * k * A * A + be * A ** 4 / 3, U.J, "The integral of $x^3$ is $\\tfrac{1}{4}x^4$, not $\\tfrac{1}{3}x^4$.")],
        "Work on a nonlinear spring", [`W_{student} = -W_s = \\displaystyle\\int_0^{A} (kx + \\beta x^3)\\,dx\\;\\text{(slowly, so } \\Delta K = 0)`, `W_{student} = \\tfrac{1}{2}kA^2 + \\tfrac{1}{4}\\beta A^4`, `W_{student} = \\tfrac{1}{2}(${k})(${sf(A)})^2 + \\tfrac{1}{4}(${be})(${sf(A)})^4`, `W_{student} = ${q(W, U.J)}`]); },
  ]);

  // ---------------- 3.5, 3.6, 3.8 Potential energy and conservation ----------------
  const mc35 = set("3.5", "Potential Energy and Conservation of Energy", [
    () => { const h = pick([5, 8, 10, 12]), v = Math.sqrt(2 * G * h);
      return it(`A stone is dropped from rest from a bridge ${h} m above the water. Air resistance is negligible. How fast is it moving when it reaches the water?`,
        [nv(v, U.ms, OK), nv(Math.sqrt(G * h), U.ms, "That forgot the 2 from $\\tfrac{1}{2}mv^2$."), nv(Math.sqrt(4 * G * h), U.ms, "That doubled instead of halving: $mgh = \\tfrac{1}{2}mv^2$ gives $v^2 = 2gh$."), nv(G * h / 2, U.ms, "That's $gh/2$, which has the wrong units for speed.")],
        "Falling from rest", [`K_i + U_i = K_f + U_f`, `0 + mgh = \\tfrac{1}{2}mv^2 + 0`, `v = \\sqrt{2gh} = \\sqrt{2(10)(${h})}`, `v = ${q(v, U.ms)}`]); },
    () => { const Lp = pick([1.0, 1.5, 2.0]), th = pick([30, 37, 53]),   // not 60° (1 − cos 60° = cos 60°) or 45° (sin = cos)
      v = Math.sqrt(2 * G * Lp * (1 - cosd(th)));
      return it(`A pendulum ${sf(Lp)} m long is released from rest at ${th}° from vertical. How fast is the bob moving at the lowest point?`,
        [nv(v, U.ms, OK), nv(Math.sqrt(2 * G * Lp * cosd(th)), U.ms, "The bob rises $L - L\\cos\\theta$, not $L\\cos\\theta$."), nv(Math.sqrt(2 * G * Lp), U.ms, "That uses the full length as the drop. The bob only falls $L(1 - \\cos\\theta)$."), nv(Math.sqrt(2 * G * Lp * sind(th)), U.ms, "The height uses $\\cos\\theta$ measured from vertical, not $\\sin\\theta$.")],
        "Pendulum speed", [`K_i + U_i = K_f + U_f`, `0 + mgL(1 - \\cos\\theta) = \\tfrac{1}{2}mv^2 + 0`, `v = \\sqrt{2gL(1 - \\cos\\theta)} = \\sqrt{2(10)(${sf(Lp)})(1 - \\cos ${th}^\\circ)}`, `v = ${q(v, U.ms)}`]); },
    () => { const k = pick([400, 500, 800]), x = pick([0.10, 0.20]), m = pick([0.5, 1.0]), th = pick([30, 37]), d = k * x * x / (2 * m * G * sind(th));
      return it(`A ${sf(m)} kg block is pressed against a spring ($k = ${k}$ N/m), compressing it ${sf(x)} m, at the bottom of a ${th}° ramp with negligible friction. How far along the ramp does the block slide after it is released?`,
        [nv(d, U.m, OK), nv(k * x * x / (2 * m * G), U.m, "That's the height it rises, not the distance along the ramp."), nv(k * x / (m * G * sind(th)), U.m, "That balances forces. Use energy: the spring's stored energy becomes gravitational energy."), nv(k * x * x / (m * G * sind(th)), U.m, "That forgot the $\\tfrac{1}{2}$ in $\\tfrac{1}{2}kx^2$.")],
        "Spring up a ramp", [`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}kx^2 = mgd\\sin\\theta`, `d = \\dfrac{kx^2}{2mg\\sin\\theta} = \\dfrac{(${k})(${sf(x)})^2}{2(${sf(m)})(10)\\sin ${th}^\\circ}`, `d = ${q(d, U.m)}`]); },
    () => { const a = pick([2, 3, 5]), x = pick([1, 2]), F = -3 * a * x * x;
      return it(`The potential energy of a particle is $U(x) = ${a}x^3$ (J, with $x$ in m). What is the force on the particle at $x = ${x}$ m?`,
        [nv(F, U.N, OK), nv(-F, U.N, "Force is the negative of the slope: $F_x = -dU/dx$."), nv(-a * x ** 3, U.N, "That's $-U$, not $-dU/dx$."), nv(-a * x ** 4 / 4, U.N, "That integrates $U$ instead of differentiating it.")],
        "Force from potential energy", [`F_x = -\\dfrac{dU}{dx}`, `F_x = -${3 * a}x^2`, `F_x = -${3 * a}(${x})^2`, `F_x = ${q(F, U.N)}`]); },
    () => { const n = pick([2, 3, 4]);
      return it(`A satellite moves from a circular orbit of radius $r$ to one of radius $${n}r$. What is $U_2/U_1$ for the satellite–Earth system, where $U = 0$ at infinite separation?`,
        [nv(1 / n, "", OK), nv(1 / (n * n), "", "That's the inverse-square law for the force. Potential energy goes as $1/r$."), nv(n, "", "That treats $U$ as proportional to $r$. $U = -GMm/r$ gets closer to zero (smaller in magnitude) as $r$ grows."), nv(n * n, "", "That treats $U$ as proportional to $r^2$. $U = -GMm/r$ goes as $1/r$.")],
        "Gravitational potential energy in space", [`U_G = -\\dfrac{GMm}{r}`, `\\dfrac{U_2}{U_1} = \\dfrac{-\\dfrac{GMm}{${n}r}}{-\\dfrac{GMm}{r}}`, `\\dfrac{U_2}{U_1} = \\dfrac{1}{${n}}`]); },
    () => { const h = pick([0.5, 0.8, 1.2]), mu = pick([0.20, 0.25, 0.40]), d = h / mu;
      return it(`A block slides from rest down a ramp of height ${sf(h)} m with negligible friction, then onto a level floor where $\\mu_k = ${sf(mu)}$. How far does it slide on the floor before it stops?`,
        [nv(d, U.m, OK), nv(mu * h, U.m, "Upside down: $\\mu_k mgd = mgh$ gives $d = h/\\mu_k$."), nv(h / (2 * mu), U.m, "There is no $\\tfrac{1}{2}$ here: all of $mgh$ goes to friction."), nv(2 * h / mu, U.m, "That doubles the energy that friction removes.")],
        "Energy with friction", [`K_i + U_i - W_f = K_f + U_f`, `0 + mgh - \\mu_k mgd = 0 + 0`, `d = \\dfrac{h}{\\mu_k} = \\dfrac{${sf(h)}}{${sf(mu)}}`, `d = ${q(d, U.m)}`]); },
  ]);

  // ---------------- 3.7, 3.9 Energy graphs and power ----------------
  const mc37 = set("3.7", "Energy Graphs and Power", [
    () => { const A = pick([3, 4, 6]), B = pick([1, 2]), x0 = 2 * A / B;   // not A = B (then A/B = √(A/B))
      return it(`The potential energy of a particle is $U(x) = \\dfrac{${A}}{x^2} - \\dfrac{${B}}{x}$ (J, with $x$ in m). Where is the particle in equilibrium?`,
        [nv(x0, U.m, OK), nv(A / B, U.m, "That's where $U = 0$, not where the slope is zero."), nv(B / (2 * A), U.m, "Upside down: setting $dU/dx = 0$ gives $x = 2A/B$."), nv(Math.sqrt(A / B), U.m, "That treats both terms as if they had the same power of $x$.")],
        "Equilibrium from U(x)", [`F_x = -\\dfrac{dU}{dx} = 0\\;\\text{(equilibrium)}`, `\\dfrac{dU}{dx} = -\\dfrac{${2 * A}}{x^3} + \\dfrac{${B}}{x^2} = 0`, `x = \\dfrac{${2 * A}}{${B}}`, `x = ${q(x0, U.m)}`]); },
    () => it(`A particle sits at a point where its potential energy $U(x)$ has a minimum. It is nudged slightly to the right. Which best describes its motion, and why?`,
        [["It moves back and forth about the minimum, because the force on it points back toward the minimum.", OK],
         ["It keeps moving right, because the force on it points away from the minimum.", "That describes a maximum (a hill), where the force pushes it away."],
         ["It stays where it is, because the force is zero at a minimum.", "The force is zero only exactly at the minimum. Once nudged, $F = -dU/dx$ points back."],
         ["It moves back and forth about the minimum, because its potential energy stays constant.", "The motion is right, but the reason is wrong: $U$ rises as it moves away and $K$ falls."]],
        "Stable equilibrium", [`F_x = -\\dfrac{dU}{dx}`, `\\text{Right of a minimum: } \\dfrac{dU}{dx} > 0,\\;\\text{so } F_x < 0\\;\\text{(back toward the minimum)}`, `\\text{Left of it: } F_x > 0\\;\\text{(also back toward the minimum)}`]),
    () => { const m = pick([500, 800, 1000]), v = pick([0.5, 1.5, 2.0]), P = m * G * v;   // not 1.0 m/s (then mg/v = mgv)
      return it(`A crane lifts ${an(m)} ${m} kg load straight up at a constant ${sf(v)} m/s. What power does the crane's cable deliver to the load?`,
        [nv(P, UU.W, OK), nv(0.5 * m * v * v, UU.W, "That's the kinetic energy, which isn't changing."), nv(m * G / v, UU.W, "Power is $Fv$, not $F/v$."), nv(0.5 * m * G * v, UU.W, "There's no $\\tfrac{1}{2}$: at constant speed the tension equals $mg$.")],
        "Power at constant speed", [`\\Sigma F_y = T - mg = 0\\;\\text{(constant speed)}`, `P = \\vec F\\cdot\\vec v = Tv = mgv`, `P = (${m})(10)(${sf(v)})`, `P = ${q(P, UU.W)}`]); },
    () => { const c = pick([2, 3, 4]), t = pick([4, 5]), P = 3 * c * t * t;   // t = 2 or 3 s made two choices equal
      return it(`The work done on an object by a motor is $W(t) = ${c}t^3$ (J, with $t$ in s). What is the motor's power at $t = ${t}$ s?`,
        [nv(P, UU.W, OK), nv(c * t * t, UU.W, "That's the average power $W/t$ from $t = 0$, not the instantaneous power."), nv(3 * c * t, UU.W, "The derivative of $t^3$ is $3t^2$."), nv(c * t ** 4 / 4, UU.W, "That integrates $W$ instead of differentiating it.")],
        "Instantaneous power", [`P = \\dfrac{dW}{dt}`, `P = ${3 * c}t^2`, `P = ${3 * c}(${t})^2`, `P = ${q(P, UU.W)}`]); },
    () => { const m = pick([800, 1000, 1200]), P = pick([20, 30, 40]) * 1000, v = pick([10, 15, 20]), a = P / v / m;
      return it(`${an(m) === "an" ? "An" : "A"} ${m} kg car's engine delivers a constant ${P / 1000} kW to the wheels. Ignoring friction and drag, what is the car's acceleration when its speed is ${v} m/s?`,
        [nv(a, U.ms2, OK), nv(P * v / m, U.ms2, "Force is $P/v$, not $Pv$."), nv(P / m, U.ms2, "That divides power by mass. First find the force, $F = P/v$."), nv(P / (m * v * v), U.ms2, "There's only one factor of $v$: $F = P/v$, then $a = F/m$.")],
        "Constant power", [`P = Fv`, `F = \\dfrac{P}{v} = \\dfrac{${P}}{${v}} = ${sf(P / v)}\\text{ N}`, `\\Sigma F = ma`, `a = \\dfrac{${sf(P / v)}}{${m}}`, `a = ${q(a, U.ms2)}`]); },
    () => { const m = pick([600, 800]), h = pick([10, 15, 20]), v = pick([2, 3]), t = pick([10, 15, 20]), P = (m * G * h + 0.5 * m * v * v) / t;
      return it(`An elevator motor lifts ${an(m)} ${m} kg car from rest through ${h} m in ${t} s. At the top the car is moving at ${v} m/s. What is the motor's average power? Ignore friction.`,
        [nv(P, UU.W, OK), nv(m * G * h / t, UU.W, "That leaves out the kinetic energy the car gained."), nv(0.5 * m * v * v / t, UU.W, "That leaves out the gravitational energy, which is most of the work."), nv((m * G * h - 0.5 * m * v * v) / t, UU.W, "The kinetic energy is gained too, so it adds.")],
        "Average power", [`K_i + U_i + W_{ext} = K_f + U_f`, `W_{ext} = \\tfrac{1}{2}mv^2 + mgh = \\tfrac{1}{2}(${m})(${v})^2 + (${m})(10)(${h})`, `P_{avg} = \\dfrac{W_{ext}}{\\Delta t} = \\dfrac{${sf(m * G * h + 0.5 * m * v * v)}}{${t}}`, `P_{avg} = ${q(P, UU.W)}`]); },
  ]);

  Object.assign(window.APC_PRACTICE3, { mc31, mc33, mc35, mc37 });
})();
