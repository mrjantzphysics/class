// AP Physics C Unit 3 online practice bank, part 3: variations of our printed practice (Riley 12-18: "make variations of the
// printed practice we put together as well"): Problem Sets 3.1–3.2, 3.3–3.4, 3.5–3.8 and 3.7, 3.9, and Skill Checks 3.1–3.9.
// Loaded after practice-apc3.js and practice-apc3b.js.
(function () {
  const { D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, L, pv, svg, tx, ln, G, UU, cosd, sind, graph, curve, incline, an } = window.APC_PRACTICE3._h;
  const psCredit = (set, n) => { const m = String(n).match(/^(\d\.\d) (.*)$/), ps = m ? m[2].replace(/#/g, "") : n;
    return `<br><span class="small credit">Variation of Problem Set ${set}, ${m ? `Section ${m[1]}, ` : ""}problem${/and/.test(ps) ? "s" : ""} ${ps}.</span>`; };
  const scCredit = n => `<br><span class="small credit">Variation of Skill Check ${n}.</span>`;
  const GM = 3.98e14, RE = 6.37e6, Gc = 6.67e-11;
  const sci = (x, d = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${sf(m, d)}\\times 10^{${e}}`; };

  // =====================================================================
  // Problem Set 3.1–3.2
  // =====================================================================

  // PS 3.1–3.2, 3.1 #5: K(t) from x(t), and dK/dt two ways
  function psKfromX() {
    let m, b, c, t1, vt;
    do {   // still moving forward (v > 0): v ≤ 0 gave K = 0 or a cart already turned around
      m = pick([0.50, 1.0, 2.0]); b = pick([4, 6, 8]); c = pick([1, 2]); t1 = pick([0.5, 1.0, 1.5]); vt = b - 2 * c * t1;
    } while (vt <= 0);
    const K = 0.5 * m * vt * vt, dK = m * vt * (-2 * c), slowing = vt * (-2 * c) < 0;
    return {
      title: "Kinetic Energy: From Position to K(t)",
      intro: `A ${sf(m)} kg cart moves along a straight track with position $x = ${b}t - ${c === 1 ? "" : c}t^2$, with $x$ in meters and $t$ in seconds. Calculate its kinetic energy and the rate of change of its kinetic energy, $\\dfrac{dK}{dt}$, at $t = ${sf(t1)}$ s.` + psCredit("3.1–3.2", "3.1 #5"),
      parts: [num(`Velocity at $t = ${sf(t1)}$ s`, "v", U.ms, vt), num("Kinetic energy", "K", U.J, K), num("$dK/dt$", "\\dfrac{dK}{dt}", UU.W, dK, { traps: [[-dK, slowing ? "The cart is slowing down, so K is decreasing." : "The cart is speeding up, so K is increasing."]] })],
      steps: [
        S.part(0, "Velocity"), L([`v = \\dfrac{dx}{dt} = ${b} - ${2 * c}t`, `v = ${b} - ${2 * c}(${sf(t1)}) = ${q(vt, U.ms)}`]),
        S.part(1, "Kinetic energy"), L([`K = \\tfrac{1}{2}mv^2`, `K = \\tfrac{1}{2}(${sf(m)})(${sf(vt)})^2`, `K = ${q(K, U.J)}`]),
        S.part(2, "Rate of change"), S.say("Chain rule: $\\dfrac{dK}{dt} = mv\\dfrac{dv}{dt}$, and $\\dfrac{dv}{dt} = -" + 2 * c + "$ m/s²:"),
        L([`\\dfrac{dK}{dt} = mv\\dfrac{dv}{dt}`, `\\dfrac{dK}{dt} = (${sf(m)})(${sf(vt)})(-${2 * c})`, `\\dfrac{dK}{dt} = ${q(dK, UU.W)}`]),
        S.say(slowing ? "Negative: the net force points opposite the motion, so the cart is slowing down and losing kinetic energy." : "Positive: the net force points along the motion, so the cart is speeding up and gaining kinetic energy."),
      ],
    };
  }

  // PS 3.1–3.2, 3.1 #7: kinetic energy depends on the reference frame
  function psFrames() {
    const m = pick([0.145, 0.15, 0.20]), vf = pick([3.0, 4.0, 5.0]), vb = pick([20, 25, 30]);
    const K1 = 0.5 * m * vb * vb, K2 = 0.5 * m * (vb + vf) ** 2, K3 = 0.5 * m * (vb - vf) ** 2;
    return {
      title: "Kinetic Energy: Depends on the Observer",
      intro: `A pitcher rides a parade float moving forward at a steady ${sf(vf)} m/s and throws a ${sf(m)} kg ball forward at ${vb} m/s relative to the float. Calculate the ball's kinetic energy measured by a rider on the float, by a spectator on the curb, and by the spectator if the ball were thrown backward instead.` + psCredit("3.1–3.2", "3.1 #7"),
      parts: [num("Rider on the float", "K", U.J, K1), num("Spectator, thrown forward", "K", U.J, K2, { traps: [[K1 + 0.5 * m * vf * vf, "Add the velocities first, then square."]] }), num("Spectator, thrown backward", "K", U.J, K3)],
      steps: [S.part(0, "Rider on the float"), L([`K = \\tfrac{1}{2}mv^2`, `K_{float} = \\tfrac{1}{2}(${sf(m)})(${vb})^2`, `K_{float} = ${q(K1, U.J)}`]),
        S.part(1, "Spectator, thrown forward"), S.say("Relative to the curb, the ball's velocity is its velocity relative to the float plus the float's velocity:"),
        L([`v_{ground} = ${vb} + ${sf(vf)}`, `v_{ground} = ${sf(vb + vf)}\\text{ m/s}`, `K = \\tfrac{1}{2}(${sf(m)})(${sf(vb + vf)})^2`, `K = ${q(K2, U.J)}`]),
        S.part(2, "Spectator, thrown backward"),
        L([`v_{ground} = ${vb} - ${sf(vf)}`, `v_{ground} = ${sf(vb - vf)}\\text{ m/s}`, `K = \\tfrac{1}{2}(${sf(m)})(${sf(vb - vf)})^2`, `K = ${q(K3, U.J)}`]),
        S.say("All three are correct in their own frames: kinetic energy depends on the observer's frame of reference.")],
    };
  }

  // PS 3.1–3.2, 3.1 #8: from a v–t graph to K and the sign of the net work
  function psVtK() {
    let v; do { v = [0, 1, 2, 3, 4, 5, 6].map(() => pick([-3, -2, -1, 0, 1, 2, 3])); } while (new Set(v.map(Math.abs)).size < 3 || v.every(x => x >= 0));
    const m = 1.0, t1 = pick([1, 2, 3]), t2 = pick([4, 5, 6]), seg = pick([0, 1, 2, 3, 4, 5]);
    const dK = 0.5 * m * (v[seg + 1] ** 2 - v[seg] ** 2);
    return {
      title: "Kinetic Energy: From a Velocity Graph",
      diagram: graph({ xs: [0, 1, 2, 3, 4, 5, 6], ys: [-3, -2, -1, 0, 1, 2, 3], pts: v.map((y, x) => [x, y]), xLabel: "t (s)", yLabel: "v (m/s)" }),
      intro: `The graph shows the velocity of a ${sf(m)} kg cart on a straight track (positive is to the right).` + psCredit("3.1–3.2", "3.1 #8"),
      parts: [num(`Kinetic energy at $t = ${t1}$ s`, "K", U.J, 0.5 * m * v[t1] ** 2), num(`Kinetic energy at $t = ${t2}$ s`, "K", U.J, 0.5 * m * v[t2] ** 2, { traps: [[-0.5 * m * v[t2] ** 2, "Kinetic energy is never negative: $v^2 \\ge 0$."]] }),
        choice(`Net work on the cart from $t = ${seg}$ s to $${seg + 1}$ s`, ["Positive", "Negative", "Zero"], dK > 1e-9 ? 0 : dK < -1e-9 ? 1 : 2)],
      steps: [L([`K = \\tfrac{1}{2}mv^2 = \\tfrac{1}{2}(${sf(m)})(${pv(v[t1])})^2 = ${q(0.5 * m * v[t1] ** 2, U.J)}`, `K = \\tfrac{1}{2}(${sf(m)})(${pv(v[t2])})^2 = ${q(0.5 * m * v[t2] ** 2, U.J)}`]),
        S.say(`Net work equals $\\Delta K$. The speed goes from ${Math.abs(v[seg])} to ${Math.abs(v[seg + 1])} m/s, so ${dK > 0 ? "K increases: positive net work" : dK < 0 ? "K decreases: negative net work" : "K doesn't change: zero net work"}. Only the speed matters, not the direction.`)],
    };
  }

  // PS 3.1–3.2, 3.2 #3: strap pulls a suitcase at constant speed
  function psSuitcase() {
    const m = pick([10, 12, 15]), T = pick([30, 40, 50]), th = pick([30, 40, 50]), d = pick([20, 25, 30]);
    const WT = T * d * cosd(th), FN = m * G - T * sind(th), mu = T * cosd(th) / FN;
    return {
      title: "Work: Pull a Suitcase at Constant Speed",
      intro: `A traveler pulls a ${m} kg suitcase ${d} m across a level floor at constant speed. The strap pulls with ${T} N at ${th}° above the horizontal.` + psCredit("3.1–3.2", "3.2 #3"),
      parts: [num("Work done by the strap", "W_T", U.J, WT), num("Work done by friction", "W_f", U.J, -WT, { traps: [[WT, "Constant speed means zero net work, so friction's work cancels the strap's."]] }), num("Coefficient of kinetic friction", "\\mu_k", "", mu, { traps: [[T * cosd(th) / (m * G), "The strap pulls partly up, so $F_N < mg$."]] })],
      steps: [L([`W_T = Td\\cos\\theta = (${T})(${d})\\cos ${th}^\\circ = ${q(WT, U.J)}`]), S.say("Constant speed, so $\\Delta K = 0$ and the net work is zero. Gravity and $F_N$ do no work:"), L([`W_T + W_f = 0 \\Rightarrow W_f = ${q(-WT, U.J)}`]),
        L([`F_N = mg - T\\sin\\theta = ${sf(FN)}\\text{ N}`, `\\mu_k = \\dfrac{T\\cos\\theta}{F_N} = \\dfrac{${sf(T * cosd(th))}}{${sf(FN)}} = ${sf(mu)}`])],
    };
  }

  // PS 3.1–3.2, 3.2 #4, #6: skid marks
  function psSkid() {
    const d = pick([30, 40, 45, 50]), mu = pick([0.60, 0.70, 0.80]), n = pick([2, 3]);
    const v = Math.sqrt(2 * mu * G * d);
    return {
      title: "Work: Skid Marks",
      intro: `After a crash on a level road, police measure skid marks ${d} m long. The coefficient of kinetic friction between the tires and the road is ${sf(mu)}. Calculate the car's speed when it started to skid. Then determine the factor by which the skid would be longer if the car had been going ${n} times as fast.` + psCredit("3.1–3.2", "3.2 #4 and #6"),
      parts: [num("Speed at the start of the skid", "v", U.ms, v), num("Factor for the skid length", "d_2/d_1", "", n * n, { traps: [[n, "Stopping distance depends on $v^2$."]] })],
      steps: [S.say("Work–energy theorem, with friction the only force doing work:"), L([`K_i + U_i - W_f = K_f + U_f`, `-\\mu_k mgd = 0 - \\tfrac{1}{2}mv^2`, `v = \\sqrt{2\\mu_k gd} = \\sqrt{2(${sf(mu)})(10)(${d})} = ${q(v, U.ms)}`]),
        S.say(`$d = \\dfrac{v^2}{2\\mu_k g}$, which doesn't depend on mass. ${n} times the speed gives ${n * n} times the distance.`)],
    };
  }

  // =====================================================================
  // Problem Set 3.3–3.4
  // =====================================================================

  // PS 3.3–3.4, 3.3 #3, #4: spring launcher, partial compression
  function psLauncher() {
    const k = pick([400, 500, 600]), x0 = pick([0.050, 0.060, 0.080]), m = pick([0.20, 0.25]), f = pick([0.5, 0.25]);
    const v1 = x0 * Math.sqrt(k / m), v2 = Math.sqrt(k * (x0 * x0 - (f * x0) ** 2) / m);
    return {
      title: "Springs: Launcher Speeds",
      intro: `A spring launcher ($k = ${k}$ N/m) is compressed ${sf(x0 * 100)} cm against a ${sf(m)} kg cart on a level track with negligible friction, then released.` + psCredit("3.3–3.4", "3.3 #4"),
      parts: [num("Speed when the cart leaves the spring", "v", U.ms, v1), num(`Speed when the spring is still compressed ${sf(f * x0 * 100)} cm`, "v", U.ms, v2, { traps: [[f * v1, "Use the work done by the spring from $x_i$ to $x_f$: $\\tfrac{1}{2}k(x_i^2 - x_f^2)$."]] }), num("Launch speed if compressed twice as far", "v", U.ms, 2 * v1)],
      steps: [L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}kx_0^2 \\Rightarrow v = x_0\\sqrt{\\dfrac{k}{m}} = ${q(v1, U.ms)}`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}k\\left(x_0^2 - x^2\\right) = \\tfrac{1}{2}(${k})(${sf(x0)}^2 - ${sf(f * x0)}^2)`, `v = ${q(v2, U.ms)}`]), S.say("Launch speed is proportional to the compression, so twice the compression gives twice the speed.")],
    };
  }

  // PS 3.3–3.4, 3.3 #6: work done by drag, v = v0 e^(−t/τ)
  function psDrag() {
    const m = pick([800, 1000, 1200]), b = pick([400, 500, 600]), v0 = pick([8, 10, 12]), t1 = pick([1.0, 2.0, 3.0]);
    const tau = m / b, W = 0.5 * m * v0 * v0 * (Math.exp(-2 * t1 / tau) - 1);
    return {
      title: "Variable Forces: Work Done by Drag",
      intro: `${an(m) === "an" ? "An" : "A"} ${m} kg boat coasts with its engine off. Water drag is $F = -bv$ with $b = ${b}$ kg/s, and the speed is $v = (${v0}\\text{ m/s})e^{-t/${sf(tau)}\\text{ s}}$. Calculate the work done by drag from $t = 0$ to $t = ${sf(t1)}$ s using $dx = v\\,dt$.` + psCredit("3.3–3.4", "3.3 #6"),
      parts: [num("Work done by drag", "W", U.J, W, { traps: [[-W, "Drag opposes the motion: negative work."]] })],
      steps: [L([`W = \\displaystyle\\int F\\,dx = \\int_0^{${sf(t1)}} (-bv)(v\\,dt) = -b v_0^2\\int_0^{${sf(t1)}} e^{-2t/${sf(tau)}}\\,dt`, `W = -b v_0^2\\cdot\\dfrac{${sf(tau)}}{2}\\left(1 - e^{-${sf(2 * t1 / tau)}}\\right)`, `W = ${q(W, U.J)}`]),
        S.say("Check with the work–energy theorem:"), L([`\\Delta K = \\tfrac{1}{2}(${m})\\left[(${sf(v0 * Math.exp(-t1 / tau))})^2 - ${v0}^2\\right] = ${q(W, U.J)}`])],
    };
  }

  // PS 3.3–3.4, 3.4 #3: jumping (point of application)
  function psJump() {
    const m = pick([50, 60, 70]), s = pick([0.30, 0.40, 0.50]), v = pick([2.5, 3.0, 3.5]);
    const dK = 0.5 * m * v * v, Wg = -m * G * s, Em = dK - Wg, F = m * G + m * v * v / (2 * s), h = v * v / (2 * G);
    return {
      title: "Work: Jumping Off the Floor",
      intro: `A ${m} kg student crouches and jumps straight up. While the feet push on the floor the body rises ${sf(s)} m, and the student leaves the floor at ${sf(v)} m/s.` + psCredit("3.3–3.4", "3.4 #3"),
      parts: [choice("Work done by the floor on the student", ["Zero", "Positive", "Negative"], 0), num("Energy the muscles supply during the push-off", "E", U.J, Em, { traps: [[dK, "The muscles also raise the body " + sf(s) + " m against gravity."]] }), num("Average force of the floor (constant acceleration)", "F_N", U.N, F), num("Height the student rises after leaving the floor", "h", U.m, h)],
      steps: [S.part(0, "Floor"), S.say("The floor pushes on the feet, but the feet don't move while it pushes, so the floor does zero work. The energy comes from the muscles (internal energy)."),
        S.part(1, "Muscles"), L([`E = \\Delta K - W_g = \\tfrac{1}{2}(${m})(${sf(v)})^2 + (${m})(10)(${sf(s)}) = ${q(Em, U.J)}`]),
        S.part(2, "Average force"), L([`v_f^2 = v_i^2 + 2a(y_f - y_i)`, `v^2 = 0 + 2as`, `a = \\dfrac{v^2}{2s} = ${sf(v * v / (2 * s))}\\text{ m/s}^2`, `\\Sigma F_y = F_N - mg = ma`, `F_N = m(g + a) = ${q(F, U.N)}`]),
        S.part(3, "Height"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = mgh`, `h = \\dfrac{v^2}{2g} = ${q(h, U.m)}`])],
    };
  }

  // PS 3.3–3.4, 3.4 #4: up and back down a ramp with friction
  function psRampTrip() {
    const m = pick([1.0, 2.0, 3.0]), v0 = pick([3.0, 4.0, 5.0]), th = pick([30, 37]), mu = pick([0.15, 0.20]);
    const d = v0 * v0 / (2 * G * (sind(th) + mu * cosd(th))), vb = Math.sqrt(2 * G * d * (sind(th) - mu * cosd(th)));
    return {
      title: "Friction: Up and Back Down a Ramp",
      diagram: incline(th, { label: "m" }),
      intro: `A ${sf(m)} kg block is launched up a ${th}° ramp at ${sf(v0)} m/s. The coefficient of kinetic friction is ${sf(mu)}. It stops, then slides back down to where it started.` + psCredit("3.3–3.4", "3.4 #4"),
      parts: [num("Distance up the ramp", "d", U.m, d), num("Work done by friction for the round trip", "W_f", U.J, -2 * mu * m * G * cosd(th) * d), num("Speed when it returns", "v", U.ms, vb, { traps: [[v0, "Friction takes energy on the way up AND on the way down."]] })],
      steps: [L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}mv_0^2 = mgd\\sin\\theta + \\mu_k mg\\cos\\theta\\,d`, `d = \\dfrac{v_0^2}{2g(\\sin\\theta + \\mu_k\\cos\\theta)} = ${q(d, U.m)}`, `W_f = -2\\mu_k mg\\cos\\theta\\,d = ${q(-2 * mu * m * G * cosd(th) * d, U.J)}`]),
        S.say("Gravity's round-trip work is zero (conservative). Coming down:"), L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}mv^2 = mgd\\sin\\theta - \\mu_k mg\\cos\\theta\\,d`, `v = ${q(vb, U.ms)}`])],
    };
  }

  // PS 3.3–3.4, 3.4 #5: friction coefficient that changes with distance
  function psVarMu() {
    const m = pick([0.50, 1.0]), v0 = pick([2.0, 3.0]), a = pick([0.10, 0.20]), b = pick([0.20, 0.30]);
    const W1 = -m * G * (a + b / 2), K1 = 0.5 * m * v0 * v0 + W1, v1 = K1 > 0 ? Math.sqrt(2 * K1 / m) : 0;
    const A = b / 2, B = a, C = -v0 * v0 / (2 * G), xs = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
    if (K1 <= 0.05) return psVarMu();
    return {
      title: "Friction: Coefficient That Grows",
      intro: `A ${sf(m)} kg puck slides onto a rough floor at ${sf(v0)} m/s. On the floor $\\mu_k = ${sf(a)} + ${sf(b)}x$, with $x$ in meters from where the puck enters.` + psCredit("3.3–3.4", "3.4 #5"),
      parts: [num("Work done by friction from $x = 0$ to $1.0$ m", "W_f", U.J, W1), num("Speed at $x = 1.0$ m", "v", U.ms, v1), num("Stopping distance", "x", U.m, xs)],
      steps: [L([`W_f = -\\displaystyle\\int_0^{1} (${sf(a)} + ${sf(b)}x)mg\\,dx = -mg\\left(${sf(a)} + \\tfrac{${sf(b)}}{2}\\right) = ${q(W1, U.J)}`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_0^2 + W_f \\Rightarrow v = ${q(v1, U.ms)}`]),
        S.say("It stops when friction has removed all the kinetic energy:"), L([`K_i + U_i - W_f = K_f + U_f`, `mg\\left(${sf(a)}x + \\tfrac{${sf(b)}}{2}x^2\\right) = \\tfrac{1}{2}mv_0^2`, `${sf(b / 2)}x^2 + ${sf(a)}x - ${sf(v0 * v0 / (2 * G))} = 0`, `x = ${q(xs, U.m)}`])],
    };
  }

  // PS 3.3–3.4, 3.4 #1: friction depends on the path, gravity doesn't
  function psFrictionPath() {
    const [a, b] = pick([[6, 8], [5, 12], [9, 12]]), c = Math.hypot(a, b), m = pick([4.0, 5.0]), mu = pick([0.25, 0.30]);
    const f = mu * m * G;
    return {
      title: "Friction: Two Paths Across a Room",
      intro: `A ${sf(m)} kg crate is slid across a level floor ($\\mu_k = ${sf(mu)}$) from corner A to corner B. Path 1 is the straight diagonal, ${sf(c)} m. Path 2 runs along two walls, ${a} m and then ${b} m.` + psCredit("3.3–3.4", "3.4 #1"),
      parts: [num("Work done by friction, Path 1", "W_1", U.J, -f * c), num("Work done by friction, Path 2", "W_2", U.J, -f * (a + b)), num("Total work by friction for A → B → A along Path 1", "W", U.J, -2 * f * c, { traps: [[0, "Friction always opposes the motion, so it does negative work on the way back too."]] })],
      steps: [L([`f = \\mu_k mg = ${sf(f)}\\text{ N}`, `W_1 = -f(${sf(c)}) = ${q(-f * c, U.J)}`, `W_2 = -f(${a + b}) = ${q(-f * (a + b), U.J)}`, `W_{round} = -2f(${sf(c)}) = ${q(-2 * f * c, U.J)}`]), S.say("Friction's work depends on the path and is not zero around a closed loop, so friction is not conservative.")],
    };
  }

  // =====================================================================
  // Problem Set 3.5–3.8
  // =====================================================================

  // PS 3.5–3.8, 3.5 #5: nonlinear bow
  function psBow() {
    const a = pick([200, 250]), b = pick([400, 500]), x = pick([0.40, 0.50]), m = pick([0.020, 0.025]);
    const Unl = a * x * x / 2 + b * x ** 3 / 3, Fmax = a * x + b * x * x, Ulin = 0.5 * Fmax * x, v = Math.sqrt(2 * Unl / m);
    return {
      title: "Potential Energy: Nonlinear Bow",
      intro: `An archer draws a bow back ${sf(x)} m. The force needed is $F = ${a}x + ${b}x^2$ (N, with $x$ in m).<br>(a) Calculate the energy stored at full draw.<br>(b) Calculate the energy a linear bow with the same full-draw force would store.<br>(c) The bow launches a ${sf(m * 1000)} g arrow. Calculate its launch speed.` + psCredit("3.5–3.8", "3.5 #5"),
      parts: [num("(a) Energy stored", "U", U.J, Unl), num("(b) Linear bow", "U", U.J, Ulin), num("(c) Launch speed", "v", U.ms, v)],
      steps: [L([`U = \\displaystyle\\int_0^{${sf(x)}} (${a}x + ${b}x^2)\\,dx = \\tfrac{${a}}{2}(${sf(x)})^2 + \\tfrac{${b}}{3}(${sf(x)})^3 = ${q(Unl, U.J)}`, `F_{max} = ${sf(Fmax)}\\text{ N}`, `U_{lin} = \\tfrac{1}{2}F_{max}x = ${q(Ulin, U.J)}`]),
        S.say("The nonlinear curve bows below the straight line, so the area under it is smaller."), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 = ${sf(Unl)} \\Rightarrow v = ${q(v, U.ms)}`])],
    };
  }

  // PS 3.5–3.8, 3.6 #2: mgh vs the exact −GMm/r
  function psOrbitLift() {
    const m = pick([500, 1000]), h = pick([1000, 2000, 4000]) * 1000;
    const g0 = GM / (RE * RE), Uapprox = m * g0 * h, Uex = GM * m * (1 / RE - 1 / (RE + h)), pct = (Uapprox / Uex - 1) * 100;
    return {
      title: "Gravity in Space: mgh vs. the Exact Answer",
      intro: `A ${m} kg satellite is lifted from Earth's surface to an altitude of ${h / 1000} km. Use $GM_E = 3.98\\times 10^{14}\\text{ m}^3/\\text{s}^2$, $R_E = 6.37\\times 10^6$ m and, for $mgh$, $g = GM_E/R_E^2 = ${sf(g0)}$ m/s².` + psCredit("3.5–3.8", "3.6 #2"),
      parts: [num("$\\Delta U$ using $mgh$", "\\Delta U", U.J, Uapprox), num("Exact $\\Delta U$", "\\Delta U", U.J, Uex), num("Percent by which $mgh$ is too large", "\\%", U.pct, pct)],
      steps: [L([`mgh = (${m})(${sf(g0)})(${sci(h, 2)}) = ${sci(Uapprox)}\\text{ J}`, `\\Delta U = GM_E m\\left(\\dfrac{1}{R_E} - \\dfrac{1}{R_E + h}\\right) = ${sci(Uex)}\\text{ J}`, `\\dfrac{${sci(Uapprox)}}{${sci(Uex)}} - 1 = ${q(pct, U.pct)}`]), S.say("$mgh$ assumes $g$ stays at its surface value, but gravity weakens with distance, so $mgh$ overestimates.")],
    };
  }

  // PS 3.5–3.8, 3.6 #5, #6: launch speeds with −GMm/r
  function psLaunch() {
    if (Math.random() < 0.5) {
      const M = 7.35e22, R = 1.74e6, n = pick([1.5, 2, 3]);
      const v = Math.sqrt(2 * Gc * M / R * (1 - 1 / n));
      return { title: "Gravity in Space: Launch From the Moon", intro: `A probe is launched straight up from the Moon's surface (mass $7.35\\times 10^{22}$ kg, radius $1.74\\times 10^6$ m, no air). Calculate the launch speed it needs to just reach ${n}R from the Moon's center.` + psCredit("3.5–3.8", "3.6 #5"),
        parts: [num("Launch speed", "v", U.ms, v)], steps: [L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 - \\dfrac{GMm}{R} = -\\dfrac{GMm}{${n}R}`, `v = \\sqrt{\\dfrac{2GM}{R}\\left(1 - \\dfrac{1}{${n}}\\right)} = ${q(v, U.ms)}`])] };
    }
    const v0 = pick([4.0, 5.0, 6.0]) * 1000;
    const r = 1 / (1 / RE - v0 * v0 / (2 * GM));
    return { title: "Gravity in Space: How High Does It Go?", intro: `A rocket's engine shuts off just above Earth's surface while it moves straight up at ${v0 / 1000} km/s. Ignoring air resistance, calculate its greatest altitude above the surface. Use $GM_E = 3.98\\times 10^{14}\\text{ m}^3/\\text{s}^2$, $R_E = 6.37\\times 10^6$ m.` + psCredit("3.5–3.8", "3.6 #6"),
      parts: [num("Greatest altitude", "h", U.m, r - RE, { traps: [[v0 * v0 / (2 * G), "Gravity weakens with height: use $-GMm/r$, not $mgh$."], [r, "That's the distance from Earth's center. Subtract $R_E$."]] })],
      steps: [L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_0^2 - \\dfrac{GM_E m}{R_E} = -\\dfrac{GM_E m}{r}`, `\\dfrac{1}{r} = \\dfrac{1}{R_E} - \\dfrac{v_0^2}{2GM_E}`, `r = ${sci(r)}\\text{ m}`, `h = r - R_E = ${sci(r - RE)}\\text{ m}`])] };
  }

  // PS 3.5–3.8, 3.6 #4: four spheres on a square
  function psSpheres() {
    const m = pick([1.0, 2.0, 5.0]), s = pick([0.20, 0.50, 1.0]);
    const U4 = -Gc * m * m * (4 / s + 2 / (s * Math.SQRT2));
    return {
      title: "Gravity in Space: Four Spheres",
      intro: `Four ${sf(m)} kg spheres sit at the corners of a square with ${sf(s)} m sides. The system's potential energy is the sum over every pair. Calculate the potential energy of the system and the work needed to pull all four very far apart (starting and ending at rest).` + psCredit("3.5–3.8", "3.6 #4"),
      parts: [num("Potential energy", "U", U.J, U4), num("Work needed", "W", U.J, -U4)],
      steps: [S.say("Six pairs: four sides of length $s$ and two diagonals of length $s\\sqrt{2}$."), L([`U = -Gm^2\\left(\\dfrac{4}{s} + \\dfrac{2}{s\\sqrt{2}}\\right) = ${sci(U4)}\\text{ J}`, `W = 0 - U = ${sci(-U4)}\\text{ J}`])],
    };
  }

  // PS 3.5–3.8, 3.8 #4, #5: coasters and sleds with thermal energy
  function psThermal() {
    if (Math.random() < 0.5) {
      const m = pick([6000, 8000]), v0 = pick([28, 30, 32]), h = pick([20, 30]), Eth = pick([2.0, 3.0]) * 1e5;
      const v = Math.sqrt(v0 * v0 - 2 * G * h - 2 * Eth / m), vmin = Math.sqrt(2 * G * h + 2 * Eth / m);
      return { title: "Conservation: Coaster With Friction", intro: `${an(m.toLocaleString()) === "an" ? "An" : "A"} ${m.toLocaleString()} kg coaster train moves at ${v0} m/s at ground level and climbs a ${h} m hill. Friction and air resistance convert ${sci(Eth, 2)} J to thermal energy on the way up.` + psCredit("3.5–3.8", "3.8 #4"),
        parts: [num("Speed at the top", "v", U.ms, v), num("Least speed at the bottom to reach the top", "v_{min}", U.ms, vmin)],
        steps: [L([`K_i + U_i = K_f + U_f + \\Delta E_{th}`, `\\tfrac{1}{2}mv_0^2 = \\tfrac{1}{2}mv^2 + mgh + \\Delta E_{th}`, `v = \\sqrt{v_0^2 - 2gh - \\dfrac{2\\Delta E_{th}}{m}} = ${q(v, U.ms)}`, `v_{min} = \\sqrt{2gh + \\dfrac{2\\Delta E_{th}}{m}} = ${q(vmin, U.ms)}`])] };
    }
    const m = pick([25, 30, 35]), h = pick([10, 12]), v = pick([10, 11, 12]), Ls = pick([30, 40]);
    const Eth = m * G * h - 0.5 * m * v * v;
    return { title: "Conservation: Sled With Friction", intro: `A ${m} kg sled starts from rest at the top of a ${h}-m-tall hill and reaches the bottom at ${v} m/s. The path is ${Ls} m long.` + psCredit("3.5–3.8", "3.8 #5"),
      parts: [num("Thermal energy produced", "\\Delta E_{th}", U.J, Eth), num("Average friction force", "f", U.N, Eth / Ls)],
      steps: [L([`K_i + U_i = K_f + U_f + \\Delta E_{th}`, `mgh = \\tfrac{1}{2}mv^2 + \\Delta E_{th}`, `\\Delta E_{th} = ${q(Eth, U.J)}`, `f = \\dfrac{\\Delta E_{th}}{d} = \\dfrac{${sf(Eth)}}{${Ls}} = ${q(Eth / Ls, U.N)}`])] };
  }

  // PS 3.5–3.8, 3.8 #6: spring with friction; fastest where kx = μmg
  function psSpringFriction() {
    const k = pick([300, 400, 500]), x0 = pick([0.10, 0.12]), m = pick([0.20, 0.25]), mu = pick([0.25, 0.30]);
    const xe = mu * m * G / k, vmax = Math.sqrt((k * (x0 * x0 - xe * xe) - 2 * mu * m * G * (x0 - xe)) / m), d = k * x0 * x0 / (2 * mu * m * G);
    return {
      title: "Conservation: Spring Launch on a Rough Floor",
      intro: `A spring ($k = ${k}$ N/m) is compressed ${sf(x0 * 100)} cm against a ${sf(m)} kg puck on a rough floor ($\\mu_k = ${sf(mu)}$ everywhere, including while the spring pushes). The puck is released from rest and leaves the spring.` + psCredit("3.5–3.8", "3.8 #6"),
      parts: [num("Distance from release to where it stops", "d", U.m, d), num("Compression where the puck is fastest", "x", U.m, xe), num("Greatest speed", "v_{max}", U.ms, vmax)],
      steps: [L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}kx_0^2 = \\mu_k mgd \\Rightarrow d = ${q(d, U.m)}`]), S.say("The puck speeds up until the spring force drops to the friction force, then slows:"), L([`kx = \\mu_k mg \\Rightarrow x = ${q(xe, U.m)}`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}k(x_0^2 - x^2) - \\mu_k mg(x_0 - x)`, `v_{max} = ${q(vmax, U.ms)}`])],
    };
  }

  // PS 3.5–3.8, 3.8 #7: U = c x^4 magnets
  function psMagnets() {
    const c = pick([40, 50, 60]), m = pick([0.20, 0.25]), x0 = pick([0.20, 0.30]);
    const F = -4 * c * x0 ** 3, v0 = Math.sqrt(2 * c * x0 ** 4 / m), vh = Math.sqrt(2 * c * (x0 ** 4 - (x0 / 2) ** 4) / m);
    return {
      title: "Conservation: Cart Between Magnets",
      intro: `A ${sf(m)} kg cart on a track with negligible friction sits between two magnets that push it toward $x = 0$. The potential energy is $U = ${c}x^4$ (J, with $x$ in m). The cart is released from rest at $x = ${sf(x0)}$ m.` + psCredit("3.5–3.8", "3.8 #7"),
      parts: [num("Force at release", "F_x", U.N, F), num(`Speed at $x = ${sf(x0 / 2)}$ m`, "v", U.ms, vh, { traps: [[v0 / 2, "U depends on $x^4$: calculate it at each point."]] }), num("Speed at $x = 0$", "v", U.ms, v0), num("Where it turns around on the other side", "x", U.m, -x0)],
      steps: [S.part(0, "Force at release"), L([`F_x = -\\dfrac{dU}{dx}`, `F_x = -${4 * c}x^3`, `F_x = -${4 * c}(${sf(x0)})^3`, `F_x = ${q(F, U.N)}`]),
        S.part(1, "Speed halfway in"), S.say("Cart–magnet system, no friction or outside work. It starts from rest at $x_0$:"),
        L([`K_i + U_i = K_f + U_f`, `0 + ${c}x_0^4 = \\tfrac{1}{2}mv^2 + ${c}x^4`, `v = \\sqrt{\\dfrac{2(${c})\\left(x_0^4 - x^4\\right)}{m}}`, `v = \\sqrt{\\dfrac{2(${c})\\left((${sf(x0)})^4 - (${sf(x0 / 2)})^4\\right)}{${sf(m)}}}`, `v = ${q(vh, U.ms)}`]),
        S.part(2, "Speed at x = 0"), L([`v = \\sqrt{\\dfrac{2(${c})(${sf(x0)})^4}{${sf(m)}}}`, `v = ${q(v0, U.ms)}`]),
        S.part(3, "Turning point"), S.say(`U is symmetric, so it turns around where $U$ equals its starting value: $x = -${sf(x0)}$ m.`)],
    };
  }

  // =====================================================================
  // Problem Set 3.7, 3.9
  // =====================================================================

  // PS 3.7, 3.9, 3.7 #3: cubic U(x), equilibria and stability
  function psCubicU() {
    const [r1, r2] = pick([[1, 2.5], [1, 3], [0.5, 2], [1, 2]]), a = pick([0.4, 1.2, 2.0]);
    const A = a, B = 1.5 * a * (r1 + r2), C = 3 * a * r1 * r2;   // U' = 3a(x - r1)(x - r2)
    const Uf = x => A * x ** 3 - B * x * x + C * x;
    return {
      title: "Energy Graphs: Equilibrium of a Cubic U(x)",
      intro: `An object moves along the $x$-axis ($x > 0$) in a system with $U = ${sf(A)}x^3 - ${sf(B)}x^2 + ${sf(C)}x$ (J, with $x$ in m). Determine both equilibrium positions and whether each is stable or unstable.` + psCredit("3.7, 3.9", "3.7 #3"),
      parts: [num("Smaller equilibrium position", "x_1", U.m, r1), choice("At $x_1$ the equilibrium is", ["stable", "unstable"], 1), num("Larger equilibrium position", "x_2", U.m, r2), choice("At $x_2$ the equilibrium is", ["stable", "unstable"], 0)],
      steps: [L([`F = -\\dfrac{dU}{dx} = -(${sf(3 * A)}x^2 - ${sf(2 * B)}x + ${sf(C)}) = 0`, `x^2 - ${sf(r1 + r2)}x + ${sf(r1 * r2)} = 0`, `x = ${r1}\\text{ m and } ${r2}\\text{ m}`]),
        S.say(`$U(${r1}) = ${sf(Uf(r1))}$ J is a local maximum (hill: unstable) and $U(${r2}) = ${sf(Uf(r2))}$ J is a local minimum (valley: stable). Check: $\\dfrac{d^2U}{dx^2} = ${sf(6 * A)}x - ${sf(2 * B)}$ is negative at $x_1$ and positive at $x_2$.`)],
    };
  }

  // PS 3.7, 3.9, 3.7 #4: block hanging on a vertical spring
  function psHangSpring() {
    const m = pick([0.40, 0.50]), k = pick([20, 25, 40]);
    const y0 = -m * G / k, ylow = 2 * y0, v = G * Math.sqrt(m / k);
    return {
      title: "Energy Graphs: Block on a Vertical Spring",
      intro: `A ${sf(m)} kg block hangs from a vertical spring with $k = ${k}$ N/m. Let $y$ be measured upward from where the block is when the spring is relaxed, with $U = 0$ at $y = 0$. Then $U(y) = \\tfrac{1}{2}ky^2 + mgy$. The block is released from rest at $y = 0$.` + psCredit("3.7, 3.9", "3.7 #4"),
      parts: [num("Equilibrium position", "y_0", U.m, y0, { traps: [[-y0, "The block hangs below the relaxed position: $y < 0$."]] }), num("Lowest point", "y", U.m, ylow), num("Speed passing equilibrium", "v", U.ms, v)],
      steps: [L([`\\dfrac{dU}{dy} = ky + mg = 0 \\Rightarrow y_0 = -\\dfrac{mg}{k} = ${q(y0, U.m)}`, `U(y) = U(0) = 0 \\Rightarrow \\tfrac{1}{2}ky^2 + mgy = 0 \\Rightarrow y = -\\dfrac{2mg}{k} = ${q(ylow, U.m)}`, `\\tfrac{1}{2}mv^2 = 0 - U(y_0) = \\dfrac{m^2g^2}{2k} \\Rightarrow v = g\\sqrt{\\dfrac{m}{k}} = ${q(v, U.ms)}`])],
    };
  }

  // PS 3.7, 3.9, 3.9 #2, #3: power from W(t) and from P = Fv
  function psPowerCalc() {
    if (Math.random() < 0.5) {
      const a = pick([4, 6]), b = pick([0.5, 1.0]), t = pick([1, 2, 3]);
      return { title: "Power: From a Work Function", intro: `The work done on an object is $W = ${a}t - ${sf(b)}t^2$ (J, with $t$ in s). Calculate the power at $t = ${t}$ s and the time when the power is zero.` + psCredit("3.7, 3.9", "3.9 #2"),
        parts: [num(`Power at $t = ${t}$ s`, "P", UU.W, a - 2 * b * t), num("Time when $P = 0$", "t", U.s, a / (2 * b))],
        steps: [L([`P = \\dfrac{dW}{dt} = ${a} - ${sf(2 * b)}t`, `P(${t}) = ${q(a - 2 * b * t, UU.W)}`, `${a} - ${sf(2 * b)}t = 0 \\Rightarrow t = ${q(a / (2 * b), U.s)}`]), S.say("After that the power is negative: the force takes energy away from the object.")] };
    }
    const m = pick([1.0, 2.0]), c = pick([1.0, 2.0]), t = pick([1.0, 2.0]);
    const v = 3 * c * t * t, F = m * 6 * c * t, P = F * v;
    return { title: "Power: P = Fv From x(t)", intro: `A ${sf(m)} kg object moves along the $x$-axis with $x = ${sf(c)}t^3$ (m, with $t$ in s). Calculate the net force and the power it delivers at $t = ${sf(t)}$ s, and the net work from $t = 0$ to $${sf(t)}$ s.` + psCredit("3.7, 3.9", "3.9 #3"),
      parts: [num("Net force", "F", U.N, F), num("Power", "P", UU.W, P), num("Net work", "W", U.J, 0.5 * m * v * v)],
      steps: [L([`v = ${sf(3 * c)}t^2 = ${sf(v)}\\text{ m/s}`, `a = ${sf(6 * c)}t = ${sf(6 * c * t)}\\text{ m/s}^2`, `F = ma = ${q(F, U.N)}`, `P = Fv = ${q(P, UU.W)}`, `W = \\Delta K = \\tfrac{1}{2}mv^2 = ${q(0.5 * m * v * v, U.J)}`])] };
  }

  // PS 3.7, 3.9, 3.9 #5, #6: steady-speed power
  function psSteadyPower() {
    if (Math.random() < 0.5) {
      const m = pick([30, 40]), v = pick([1.0, 1.2]), th = pick([20, 25, 30]), mu = pick([0.30, 0.40]);
      const T = mu * m * G / (cosd(th) + mu * sind(th)), P = T * v * cosd(th);
      return { title: "Power: Drag a Box at Steady Speed", intro: `A student drags a ${m} kg box across a level floor at a constant ${sf(v)} m/s with a rope pulling at ${th}° above the horizontal. $\\mu_k = ${sf(mu)}$.` + psCredit("3.7, 3.9", "3.9 #5"),
        parts: [num("Tension", "T", U.N, T), num("Rate the rope does work", "P_T", UU.W, P), num("Rate friction does work", "P_f", UU.W, -P)],
        steps: [L([`\\Sigma F_x = T\\cos\\theta - \\mu_k F_N = 0\\;\\text{(constant speed)}`, `\\Sigma F_y = F_N + T\\sin\\theta - mg = 0`, `T\\cos\\theta = \\mu_k(mg - T\\sin\\theta) \\Rightarrow T = \\dfrac{\\mu_k mg}{\\cos\\theta + \\mu_k\\sin\\theta} = ${q(T, U.N)}`, `P = \\vec F\\cdot\\vec v`, `P_T = Tv\\cos\\theta = ${q(P, UU.W)}`, `P_f = -P_T = ${q(-P, UU.W)}`]), S.say("Constant speed: K doesn't change, so the two rates add to zero.")] };
    }
    const c = pick([0.15, 0.20, 0.25]), v = pick([6, 8, 10]), Pmax = pick([200, 250, 300]);
    return { title: "Power: Cyclist Against Air Drag", intro: `Air resistance on a cyclist is $F = cv^2$ with $c = ${sf(c)}$ kg/m. Calculate the power needed to ride at a steady ${v} m/s, and the top speed for a rider who can keep up ${Pmax} W.` + psCredit("3.7, 3.9", "3.9 #6"),
      parts: [num(`Power at ${v} m/s`, "P", UU.W, c * v ** 3), num("Top speed", "v", U.ms, Math.cbrt(Pmax / c))],
      steps: [L([`\\Sigma F = F - cv^2 = 0\\;\\text{(constant speed, so the push equals the drag)}`, `P = \\vec F\\cdot\\vec v = Fv`, `P = (cv^2)v = cv^3 = (${sf(c)})(${v})^3 = ${q(c * v ** 3, UU.W)}`, `v = \\sqrt[3]{\\dfrac{P}{c}} = \\sqrt[3]{\\dfrac{${Pmax}}{${sf(c)}}} = ${q(Math.cbrt(Pmax / c), U.ms)}`]), S.say("Doubling the speed takes 8 times the power.")] };
  }

  // PS 3.7, 3.9, 3.9 #7: car with constant power, traction limit
  function psCarPower() {
    const m = pick([1000, 1200, 1500]), P = pick([40, 48, 60]) * 1000, v1 = pick([10, 15]), v2 = pick([25, 30]), mu = pick([0.70, 0.80]);
    const vl = P / (mu * m * G);
    return {
      title: "Power: Car With Constant Power",
      intro: `A ${m} kg car's engine delivers a constant ${P / 1000} kW to the car on a level road. Ignore air resistance. The road can push the tires forward with at most $\\mu_s mg$, with $\\mu_s = ${sf(mu)}$.` + psCredit("3.7, 3.9", "3.9 #7"),
      parts: [num(`Forward force at ${v1} m/s`, "F", U.N, P / v1), num(`Acceleration at ${v2} m/s`, "a", U.ms2, P / v2 / m), num("Speed below which the full power can't be used", "v", U.ms, vl)],
      steps: [L([`P = Fv`, `F = \\dfrac{P}{v} = \\dfrac{${P}}{${v1}} = ${q(P / v1, U.N)}`, `\\Sigma F = ma`, `F = \\dfrac{P}{v_2} = \\dfrac{${P}}{${v2}} = ${sf(P / v2)}\\text{ N}`, `a = \\dfrac{F}{m} = \\dfrac{${sf(P / v2)}}{${m}} = ${q(P / v2 / m, U.ms2)}`]), S.say("At low speed $P/v$ would exceed the most the road can supply:"), L([`F_{max} = \\mu_s F_N = \\mu_s mg`, `\\dfrac{P}{v} = \\mu_s mg \\Rightarrow v = \\dfrac{${P}}{(${sf(mu)})(${m})(10)} = ${q(vl, U.ms)}`])],
    };
  }

  // =====================================================================
  // Skill Checks 3.1–3.9: quick one-step drills (three random items each)
  // =====================================================================
  const drill = (n, title, pool) => () => {
    const items = shuffle(pool).slice(0, 3).map(f => f());
    return { title: `Skill Check ${n}: ${title}`, intro: "Quick one-step practice." + scCredit(n),
      parts: items.map(it => it.part), steps: items.flatMap((it, j) => [S.part(j, it.head), ...it.steps]) };
  };
  const it = (ask, sym, unit, val, head, lines, extra) => ({ part: num(ask, sym, unit, val, extra), head, steps: [L(lines)] });

  const sc31 = drill("3.1", "Kinetic Energy", [
    () => { const m = pick([0.15, 0.50, 2.0, 1500]), v = pick([4, 5, 20, 40]); return it(`Kinetic energy of a ${sf(m)} kg object at ${v} m/s`, "K", U.J, 0.5 * m * v * v, "Kinetic energy", [`K = \\tfrac{1}{2}mv^2`, `K = \\tfrac{1}{2}(${sf(m)})(${v})^2`, `K = ${q(0.5 * m * v * v, U.J)}`]); },
    () => { const m = pick([0.20, 0.50, 2.0]), K = pick([10, 16, 25, 36]); return it(`Speed of a ${sf(m)} kg ball with ${K} J of kinetic energy`, "v", U.ms, Math.sqrt(2 * K / m), "Speed", [`K = \\tfrac{1}{2}mv^2`, `v = \\sqrt{\\dfrac{2K}{m}}`, `v = \\sqrt{\\dfrac{2(${K})}{${sf(m)}}}`, `v = ${q(Math.sqrt(2 * K / m), U.ms)}`]); },
    () => { const v = pick([2, 3, 4]), K = pick([12, 24, 36]); return it(`Mass of a cart moving at ${v} m/s with ${K} J`, "m", U.kg, 2 * K / (v * v), "Mass", [`K = \\tfrac{1}{2}mv^2`, `m = \\dfrac{2K}{v^2}`, `m = \\dfrac{2(${K})}{${v}^2}`, `m = ${q(2 * K / (v * v), U.kg)}`]); },
    () => { const n = pick([2, 3]); return it(`Factor by which K changes when the speed is multiplied by ${n}`, "K_2/K_1", "", n * n, "Factor", [`K = \\tfrac{1}{2}mv^2`, `\\dfrac{K_2}{K_1} = \\dfrac{\\tfrac{1}{2}m(${n}v)^2}{\\tfrac{1}{2}mv^2}`, `\\dfrac{K_2}{K_1} = ${n}^2 = ${n * n}`]); },
    () => { const m = pick([1000, 1200]), v1 = pick([10, 15]), v2 = pick([20, 25]); return it(`Change in K of a ${m} kg car speeding up from ${v1} to ${v2} m/s`, "\\Delta K", U.J, 0.5 * m * (v2 * v2 - v1 * v1), "Change in K", [`\\Delta K = K_f - K_i`, `\\Delta K = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2`, `\\Delta K = \\tfrac{1}{2}(${m})(${v2})^2 - \\tfrac{1}{2}(${m})(${v1})^2`, `\\Delta K = ${q(0.5 * m * (v2 * v2 - v1 * v1), U.J)}`]); },
  ]);
  const sc32 = drill("3.2", "Work and the Work–Energy Theorem", [
    () => { const F = pick([30, 50]), d = pick([4, 10]), th = pick([0, 30, 60]); return it(`Work done by a ${F} N pull at ${th}° above the horizontal on a box that moves ${d} m horizontally`, "W", U.J, F * d * cosd(th), "Work", [`W = \\vec F\\cdot\\Delta\\vec r`, `W = Fd\\cos\\theta`, `W = (${F})(${d})\\cos ${th}^\\circ`, `W = ${q(F * d * cosd(th), U.J)}`]); },
    () => { const [a, b, c, d] = [pick([2, 3]), pick([4, -1]), pick([2, 5]), pick([1, -2])]; return it(`Work by $\\vec F = (${a}\\hat i ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\hat j)$ N over $\\Delta\\vec r = (${c}\\hat i ${d < 0 ? "-" : "+"} ${Math.abs(d)}\\hat j)$ m`, "W", U.J, a * c + b * d, "Dot product", [`W = \\vec F\\cdot\\Delta\\vec r`, `W = F_x\\Delta x + F_y\\Delta y`, `W = (${a})(${c}) + (${b})(${d})`, `W = ${q(a * c + b * d, U.J)}`]); },
    () => { const m = pick([2, 3]), h = pick([3, 5]); return it(`Work done by gravity on a ${m} kg ball thrown up ${h} m`, "W_g", U.J, -m * G * h, "Gravity", [`W_g = F_g d\\cos\\theta`, `W_g = mgh\\cos 180^\\circ`, `W_g = -mgh`, `W_g = -(${m})(10)(${h})`, `W_g = ${q(-m * G * h, U.J)}`]); },
    () => { const m = pick([2, 4]), F = pick([10, 12]), d = pick([5, 8]); return it(`Speed of a ${m} kg cart from rest after a ${F} N net force pushes it ${d} m`, "v", U.ms, Math.sqrt(2 * F * d / m), "Work–energy theorem", [`W_{net} = \\Delta K`, `Fd = \\tfrac{1}{2}mv^2 - 0`, `v = \\sqrt{\\dfrac{2Fd}{m}}`, `v = \\sqrt{\\dfrac{2(${F})(${d})}{${m}}}`, `v = ${q(Math.sqrt(2 * F * d / m), U.ms)}`]); },
  ]);
  const sc33 = drill("3.3", "Variable Forces and Springs", [
    () => { const k = pick([200, 400]), x = pick([0.10, 0.15]); return it(`Magnitude of the force from a ${k} N/m spring stretched ${sf(x)} m`, "F_s", U.N, k * x, "Spring force", [`F_s = k\\Delta x`, `F_s = (${k})(${sf(x)})`, `F_s = ${q(k * x, U.N)}`]); },
    () => { const F = pick([12, 20]), x = pick([0.040, 0.050]); return it(`Spring constant if ${F} N stretches it ${sf(x)} m`, "k", UU.Nm, F / x, "Spring constant", [`F_s = k\\Delta x`, `k = \\dfrac{F_s}{\\Delta x}`, `k = \\dfrac{${F}}{${sf(x)}}`, `k = ${q(F / x, UU.Nm)}`]); },
    () => { const k = pick([400, 500]), x = pick([0.10, 0.20]); return it(`Work done by a ${k} N/m spring as it returns from ${sf(x)} m compression to its relaxed length`, "W_s", U.J, 0.5 * k * x * x, "Spring work", [`W_s = \\displaystyle\\int F\\,dx = \\int_{-${sf(x)}}^{0} (-kx)\\,dx`, `W_s = \\tfrac{1}{2}kx^2`, `W_s = \\tfrac{1}{2}(${k})(${sf(x)})^2`, `W_s = ${q(0.5 * k * x * x, U.J)}`]); },
    () => { const c = pick([2, 3, 6]), b = pick([2, 3]); return it(`Work done by $F = ${c}x^2$ N from $x = 0$ to $${b}$ m`, "W", U.J, c * b ** 3 / 3, "Integrate", [`W = \\displaystyle\\int_{x_i}^{x_f} F\\,dx`, `W = \\displaystyle\\int_0^{${b}} ${c}x^2\\,dx`, `W = \\dfrac{${c}}{3}x^3\\Big|_0^{${b}}`, `W = \\dfrac{${c}}{3}(${b})^3`, `W = ${q(c * b ** 3 / 3, U.J)}`]); },
  ]);
  const sc34 = drill("3.4", "Friction and Conservative Forces", [
    () => { const m = pick([5, 10]), mu = pick([0.30, 0.40]), d = pick([2, 3]); return it(`Work done by friction on a ${m} kg box sliding ${d} m on a level floor ($\\mu_k = ${sf(mu)}$)`, "W_f", U.J, -mu * m * G * d, "Friction work", [`F_N = mg\\;\\text{(no vertical acceleration)}`, `f_k = \\mu_k F_N = \\mu_k mg`, `W_f = f_k d\\cos 180^\\circ`, `W_f = -(${sf(mu)})(${m})(10)(${d})`, `W_f = ${q(-mu * m * G * d, U.J)}`]); },
    () => { const m = pick([0.50, 1.0]), v = pick([4, 6]), mu = pick([0.10, 0.20]); return it(`Distance a ${sf(m)} kg puck at ${v} m/s slides on ice with $\\mu_k = ${sf(mu)}$`, "d", U.m, v * v / (2 * mu * G), "Stopping distance", [`K_i - W_f = K_f`, `\\tfrac{1}{2}mv^2 - \\mu_k mgd = 0`, `d = \\dfrac{v^2}{2\\mu_k g}`, `d = \\dfrac{(${v})^2}{2(${sf(mu)})(10)}`, `d = ${q(v * v / (2 * mu * G), U.m)}`]); },
    () => { const m = pick([10, 20]), mus = pick([0.40, 0.50]); return it(`Greatest static friction on a ${m} kg crate on a level floor with $\\mu_s = ${sf(mus)}$`, "f_{max}", U.N, mus * m * G, "Static friction", [`F_N = mg\\;\\text{(no vertical acceleration)}`, `f_{s,max} = \\mu_s F_N`, `f_{s,max} = (${sf(mus)})(${m})(10)`, `f_{s,max} = ${q(mus * m * G, U.N)}`]); },
    () => { const m = pick([2, 3]), h = pick([1.2, 1.5]); return it(`Work by gravity on a ${m} kg box carried up ${sf(h)} m by a winding path`, "W_g", U.J, -m * G * h, "Gravity is conservative", [`W_g = -\\Delta U_g\\;\\text{(gravity is conservative, so the path doesn't matter)}`, `W_g = -mg\\Delta y`, `W_g = -(${m})(10)(${sf(h)})`, `W_g = ${q(-m * G * h, U.J)}`]); },
  ]);
  const sc35 = drill("3.5", "Potential Energy", [
    () => { const m = pick([2, 5]), y1 = pick([1.5, 2.0]), y2 = pick([0.5, 0.6]); return it(`$\\Delta U_g$ when a ${m} kg backpack moves from ${sf(y1)} m to ${sf(y2)} m above the floor`, "\\Delta U", U.J, m * G * (y2 - y1), "ΔU near Earth", [`\\Delta U_g = mg\\Delta y`, `\\Delta U_g = (${m})(10)(${sf(y2)} - ${sf(y1)})`, `\\Delta U_g = ${q(m * G * (y2 - y1), U.J)}`]); },
    () => { const k = pick([250, 400]), x = pick([0.20, 0.10]); return it(`Energy in a ${k} N/m spring compressed ${sf(x)} m`, "U_s", U.J, 0.5 * k * x * x, "Spring energy", [`U_s = \\tfrac{1}{2}k\\Delta x^2`, `U_s = \\tfrac{1}{2}(${k})(${sf(x)})^2`, `U_s = ${q(0.5 * k * x * x, U.J)}`]); },
    () => { const W = pick([3.0, 5.0, -1.5]); return it(`A conservative force does ${sf(W)} J of work inside a system. Calculate $\\Delta U$.`, "\\Delta U", U.J, -W, "ΔU = −W", [`\\Delta U = -W_{cons}`, `\\Delta U = -(${sf(W)})`, `\\Delta U = ${q(-W, U.J)}`]); },
    () => { const a = pick([3, 5]), x = pick([1, 2]); return it(`Force at $x = ${x}$ m for $U = ${a}x^2$ (J)`, "F_x", U.N, -2 * a * x, "F = −dU/dx", [`F_x = -\\dfrac{dU}{dx}`, `F_x = -\\dfrac{d}{dx}\\left(${a}x^2\\right) = -${2 * a}x`, `F_x = -${2 * a}(${x})`, `F_x = ${q(-2 * a * x, U.N)}`]); },
  ]);
  const sc36 = drill("3.6", "Gravitational Potential Energy in Space", [
    () => { const m = pick([500, 1000]), r = pick([8, 10, 16]) * 1e6; return it(`$U_G$ of Earth and a ${m} kg satellite ${sci(r, 2)} m from Earth's center`, "U_G", U.J, -GM * m / r, "U = −GMm/r", [`U_G = -\\dfrac{GM_E m}{r}`, `U_G = -\\dfrac{(3.98\\times 10^{14})(${m})}{${sci(r, 2)}}`, `U_G = ${sci(-GM * m / r)}\\text{ J}`]); },
    () => { const U0 = pick([-6, -9, -12]), n = pick([2, 3, 4]); return it(`$U_G = ${U0}\\times 10^9$ J on the surface. Find $U_G$ (in units of $10^9$ J) at ${n}R from the center.`, "U_G", "\\times 10^9\\text{ J}", U0 / n, "U ∝ 1/r", [`U_G = -\\dfrac{GMm}{r}`, `\\dfrac{U_2}{U_1} = \\dfrac{r_1}{r_2} = \\dfrac{R}{${n}R} = \\dfrac{1}{${n}}`, `U_2 = \\dfrac{${U0}\\times 10^9}{${n}}`, `U_2 = ${sf(U0 / n)}\\times 10^9\\text{ J}`]); },
    () => { const m = pick([500, 1000]), r1 = 1e7, r2 = 2e7; return it(`Work to move a ${m} kg probe from $1.0\\times 10^7$ m to $2.0\\times 10^7$ m from Earth's center (at rest both times)`, "W", U.J, GM * m * (1 / r1 - 1 / r2), "W = ΔU", [`K_i + U_i + W = K_f + U_f`, `W = U_f - U_i\\;\\text{(at rest both times)}`, `W = -\\dfrac{GM_E m}{r_2} + \\dfrac{GM_E m}{r_1}`, `W = (3.98\\times 10^{14})(${m})\\left(\\dfrac{1}{1.0\\times 10^7} - \\dfrac{1}{2.0\\times 10^7}\\right)`, `W = ${sci(GM * m * (1 / r1 - 1 / r2))}\\text{ J}`]); },
  ]);
  const sc37 = drill("3.7", "Energy Graphs and Equilibrium", [
    () => { const a = pick([8, 12]), b = pick([2, 3]); return it(`Equilibrium position for $U = ${a}x - ${b}x^2$ (J, m)`, "x", U.m, a / (2 * b), "dU/dx = 0", [`F_x = -\\dfrac{dU}{dx} = 0\\;\\text{(equilibrium)}`, `\\dfrac{dU}{dx} = ${a} - ${2 * b}x = 0`, `x = \\dfrac{${a}}{${2 * b}}`, `x = ${q(a / (2 * b), U.m)}`]); },
    () => { const E = pick([4, 5, 6]), Ux = pick([1, 2]), m = pick([0.5, 1.0]); return it(`Speed of a ${sf(m)} kg object where $U = ${Ux}$ J if $E = ${E}$ J`, "v", U.ms, Math.sqrt(2 * (E - Ux) / m), "K = E − U", [`E = K + U`, `K = E - U = ${E} - ${Ux} = ${E - Ux}\\text{ J}`, `K = \\tfrac{1}{2}mv^2`, `v = \\sqrt{\\dfrac{2K}{m}} = \\sqrt{\\dfrac{2(${E - Ux})}{${sf(m)}}}`, `v = ${q(Math.sqrt(2 * (E - Ux) / m), U.ms)}`]); },
    () => { const s = pick([2, -3, 4]); return it(`The U–x graph has slope ${s} J/m at a point. Calculate the force there.`, "F_x", U.N, -s, "F = −slope", [`F_x = -\\dfrac{dU}{dx}`, `F_x = -(\\text{slope of the } U\\text{–}x\\text{ graph})`, `F_x = -(${s})`, `F_x = ${q(-s, U.N)}`]); },
  ]);
  const sc38 = drill("3.8", "Conservation of Energy", [
    () => { const h = pick([5, 3, 8]); return it(`Speed of a ball dropped from rest after falling ${h} m`, "v", U.ms, Math.sqrt(2 * G * h), "Mechanical energy", [`K_i + U_i = K_f + U_f`, `0 + mgh = \\tfrac{1}{2}mv^2 + 0`, `v = \\sqrt{2gh}`, `v = \\sqrt{2(10)(${h})}`, `v = ${q(Math.sqrt(2 * G * h), U.ms)}`]); },
    () => { const v = pick([4, 6]); return it(`Greatest height a cart rolling at ${v} m/s reaches on a hill with negligible friction`, "h", U.m, v * v / (2 * G), "Highest point", [`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv^2 + 0 = 0 + mgh`, `h = \\dfrac{v^2}{2g}`, `h = \\dfrac{(${v})^2}{2(10)}`, `h = ${q(v * v / (2 * G), U.m)}`]); },
    () => { const k = pick([800, 500]), x = pick([0.050, 0.10]), m = pick([0.25, 0.50]); return it(`Speed of a ${sf(m)} kg ball launched horizontally by ${an(k)} ${k} N/m spring compressed ${sf(x)} m (negligible friction)`, "v", U.ms, x * Math.sqrt(k / m), "Spring launch", [`K_i + U_i = K_f + U_f`, `0 + \\tfrac{1}{2}kx^2 = \\tfrac{1}{2}mv^2 + 0`, `v = x\\sqrt{\\dfrac{k}{m}}`, `v = (${sf(x)})\\sqrt{\\dfrac{${k}}{${sf(m)}}}`, `v = ${q(x * Math.sqrt(k / m), U.ms)}`]); },
    () => { const m = pick([2, 3]), v = pick([3, 4]), d = pick([1.5, 2]); return it(`Average friction force on a ${m} kg book that slides ${d} m on a level table and stops from ${v} m/s`, "f", U.N, 0.5 * m * v * v / d, "Friction stops it", [`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}mv^2 - fd = 0`, `f = \\dfrac{mv^2}{2d}`, `f = \\dfrac{(${m})(${v})^2}{2(${d})}`, `f = ${q(0.5 * m * v * v / d, U.N)}`]); },
  ]);
  const sc39 = drill("3.9", "Power", [
    () => { const W = pick([600, 900]), t = pick([4, 3]); return it(`Average power of a motor doing ${W} J in ${t} s`, "P", UU.W, W / t, "P = W/t", [`P_{avg} = \\dfrac{W}{\\Delta t}`, `P_{avg} = \\dfrac{${W}}{${t}}`, `P_{avg} = ${q(W / t, UU.W)}`]); },
    () => { const P = pick([1500, 2000]), t = pick([5, 3]); return it(`Energy used by a ${P} W appliance in ${t} minutes`, "E", U.J, P * t * 60, "E = Pt", [`P = \\dfrac{\\Delta E}{\\Delta t}`, `\\Delta E = P\\Delta t`, `\\Delta E = (${P})(${t * 60})`, `\\Delta E = ${q(P * t * 60, U.J)}`]); },
    () => { const F = pick([300, 250]), v = pick([2.0, 1.5]); return it(`Power of a horse pulling a sled with ${F} N at a constant ${sf(v)} m/s`, "P", UU.W, F * v, "P = Fv", [`P = \\vec F\\cdot\\vec v = Fv\\;\\text{(force along the motion)}`, `P = (${F})(${sf(v)})`, `P = ${q(F * v, UU.W)}`]); },
    () => { const a = pick([3, 5]), t = pick([2, 4]); return it(`Power at $t = ${t}$ s if $W = ${a}t^2$ (J)`, "P", UU.W, 2 * a * t, "P = dW/dt", [`P = \\dfrac{dW}{dt}`, `P = \\dfrac{d}{dt}\\left(${a}t^2\\right) = ${2 * a}t`, `P = ${2 * a}(${t})`, `P = ${q(2 * a * t, UU.W)}`]); },
    () => { const m = pick([500, 400]), h = pick([12, 10]), t = pick([20, 25]); return it(`Average power to lift a ${m} kg beam ${h} m in ${t} s at constant speed`, "P", UU.W, m * G * h / t, "P = W/Δt", [`P_{avg} = \\dfrac{W}{\\Delta t}`, `W = \\Delta U_g = mgh\\;\\text{(constant speed, so }\\Delta K = 0)`, `P_{avg} = \\dfrac{mgh}{\\Delta t} = \\dfrac{(${m})(10)(${h})}{${t}}`, `P_{avg} = ${q(m * G * h / t, UU.W)}`]); },
  ]);

  Object.assign(window.APC_PRACTICE3, {
    psKfromX, psFrames, psVtK, psSuitcase, psSkid, psLauncher, psDrag, psJump, psRampTrip, psVarMu, psFrictionPath,
    psBow, psOrbitLift, psLaunch, psSpheres, psThermal, psSpringFriction, psMagnets, psCubicU, psHangSpring, psPowerCalc, psSteadyPower, psCarPower,
    sc31, sc32, sc33, sc34, sc35, sc36, sc37, sc38, sc39,
  });
})();
