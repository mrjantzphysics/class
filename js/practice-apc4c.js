// AP Physics C Unit 4 online practice, part 3: variations of our own Problem Set 4.1–4.2 and Problem Set 4.3
// (Riley 12-18: "throw in some variations of the problems you've mocked up for the problem set ... sorted by section").
// Loaded after practice-apc4.js and practice-apc4b.js.
(function () {
  const { G, D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, L, pv, dirLR, svg, tx, ln, box, ball, floor, vel, ftGraph, arrows2D, an, An, collOK, bounceOK } = window.APC_PRACTICE4._h;
  const psCredit = (set, n) => `<br><span class="small credit">Variation of Problem Set ${set}, problem ${n}.</span>`;
  const deg = r => r / D2R;

  // graph on a grid: x ticks xs, y ticks ys (may be negative); pts = [[x, y], ...]; step = draw as constant pieces [[x0, x1, y], ...]
  function grid({ xs, ys, pts, steps, xLabel, yLabel }) {
    const ox = 46, top = 28, wpx = 210, hpx = 140;
    const xMax = xs[xs.length - 1], yMin = Math.min(0, ys[0]), yMax = ys[ys.length - 1];
    const X = x => ox + x / xMax * wpx, Y = y => top + (yMax - y) / (yMax - yMin) * hpx;
    let g = xs.map(x => ln(X(x), top, X(x), top + hpx, { w: 0.5, c: "#ccc" }) + tx(X(x), top + hpx + 14, x, { s: 10 })).join("") +
      ys.map(y => ln(ox, Y(y), ox + wpx, Y(y), { w: 0.5, c: "#ccc" }) + tx(ox - 5, Y(y) + 4, y, { a: "end", s: 10 })).join("") +
      ln(ox, Y(0), ox + wpx, Y(0), { w: 1.2 }) + ln(ox, top + hpx, ox, top, { w: 1.2 });
    if (pts) g += `<polyline points="${pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" fill="none" stroke="#1a4fb0" stroke-width="2.4" stroke-linejoin="round"/>`;
    if (steps) g += steps.map(([a, b, y]) => ln(X(a), Y(y), X(b), Y(y), { c: "#1a4fb0", w: 2.6 })).join("");
    g += tx(ox + wpx, top + hpx + 28, xLabel, { a: "end", s: 11 }) + tx(ox - 30, top - 14, yLabel, { a: "start", s: 11 });
    return svg(g, 280, 212);
  }

  // =====================================================================
  // Problem Set 4.1–4.2
  // =====================================================================

  // PS 4.1–4.2 #1: momentum, equal momenta, KE ratio at equal momentum
  function psMomentumBasics() {
    const mb = pick([0.145, 0.15, 0.16]), vb = pick([30, 35, 40, 45]);
    const mt = pick([6000, 8000, 9000, 12000]), mc_ = pick([1200, 1500, 1800]), vc = pick([18, 20, 24, 30]);
    const n = pick([2, 3, 4]);
    const vt = mc_ * vc / mt;
    return {
      title: "Momentum: Basics and Kinetic Energy",
      intro: `(a) Calculate the momentum of ${an(sf(mb))} ${sf(mb)} kg ball thrown at ${vb} m/s.<br>(b) Calculate the speed ${an(sf(mt))} ${sf(mt)} kg truck needs to have the same momentum as ${an(sf(mc_))} ${sf(mc_)} kg car moving at ${vc} m/s.<br>(c) Two carts have the same momentum. Cart 1 has ${n} times the mass of cart 2. Calculate the ratio of their kinetic energies, $\\dfrac{K_1}{K_2}$.` + psCredit("4.1–4.2", 1),
      parts: [num("Momentum of the ball", "p", U.p, mb * vb), num("Speed of the truck", "v_t", U.ms, vt),
        num("Ratio of kinetic energies", "\\dfrac{K_1}{K_2}", "", 1 / n, { traps: [[n, "Upside down: with the same $p$, $K = \\dfrac{p^2}{2m}$, so the heavier cart has less kinetic energy."], [1 / (n * n), "Write $K$ in terms of $p$: $K = \\dfrac{p^2}{2m}$."]] })],
      steps: [
        S.part(0, "Momentum"), L([`p = mv`, `p = (${sf(mb)})(${vb})`, `p = ${q(mb * vb, U.p)}`]),
        S.part(1, "Same momentum"), L([`m_t v_t = m_c v_c`, `v_t = \\dfrac{m_c v_c}{m_t}`, `v_t = \\dfrac{(${mc_})(${vc})}{${mt}}`, `v_t = ${q(vt, U.ms)}`]),
        S.part(2, "Kinetic energy ratio"), S.say("Write kinetic energy in terms of momentum, using $v = p/m$:"),
        L([`K = \\tfrac{1}{2}mv^2 = \\dfrac{p^2}{2m}`, `\\dfrac{K_1}{K_2} = \\dfrac{p^2/2m_1}{p^2/2m_2}`, `\\dfrac{K_1}{K_2} = \\dfrac{m_2}{m_1}`, `\\dfrac{K_1}{K_2} = \\dfrac{1}{${n}} = ${sf(1 / n)}`]),
      ],
    };
  }

  // PS 4.1–4.2 #2: ball bounces vs clay sticks
  function psBallClay() {
    const m = pick([0.20, 0.25, 0.40, 0.50]), v = pick([8, 10, 12, 15]), vb = pick([4, 5, 6, 8]);
    if (!bounceOK(v, -vb)) return psBallClay();   // the wall can't send the ball back faster than it came
    const dpb = m * (-vb) - m * v, dpc = -m * v;
    return {
      title: "Impulse: Bounce or Stick?",
      intro: `${An(sf(m))} ${sf(m)} kg ball moving at ${v} m/s hits a wall straight on and bounces straight back at ${vb} m/s. ${An(sf(m))} ${sf(m)} kg lump of clay moving at ${v} m/s hits the same wall and sticks. Take the direction toward the wall as +.` + psCredit("4.1–4.2", 2),
      parts: [num("Change in momentum of the ball", "\\Delta p_{ball}", U.p, dpb, { traps: [[m * (vb - v), "The ball reverses, so $v_f$ is negative."], [-dpb, "Check the sign: the change points away from the wall."]] }),
        num("Change in momentum of the clay", "\\Delta p_{clay}", U.p, dpc),
        mc("Which receives the larger impulse from the wall?", ["The ball", "The clay", "Both the same"],
          ["The ball has to be stopped and then sent back, so its momentum changes more. Impulse equals the change in momentum.", "The clay only stops. The ball stops and then reverses, a bigger change.", "Same mass and starting speed, but the ball's momentum changes more because it reverses."])],
      steps: [
        S.part(0, "Ball"), L([`\\Delta p = mv_f - mv_i`, `\\Delta p = (${sf(m)})(-${vb}) - (${sf(m)})(${v})`, `\\Delta p = ${q(dpb, U.p)}`]),
        S.part(1, "Clay"), L([`\\Delta p = (${sf(m)})(0) - (${sf(m)})(${v})`, `\\Delta p = ${q(dpc, U.p)}`]),
        S.part(2, "Larger impulse"), S.say(`Impulse equals the change in momentum. $|\\Delta p_{ball}| = ${sf(-dpb)}$ is larger than $|\\Delta p_{clay}| = ${sf(-dpc)}$, so the ball receives the larger impulse.`),
      ],
    };
  }

  // PS 4.1–4.2 #3: calculus with momentum and impulse
  function psCalc() {
    const k = pick(["pt", "ft", "vt", "sin"]);
    if (k === "pt") {
      const a = pick([1.5, 2.0, 3.0, 4.0]), b = pick([1.0, 2.0, 5.0]), t = pick([1.5, 2.0, 3.0]), F = 2 * a * t + b;
      return {
        title: "Impulse Calculus: Force From Momentum",
        intro: `The momentum of an object is $p = ${sf(a)}t^2 + ${sf(b)}t$, with $p$ in kg·m/s and $t$ in seconds. Calculate the net force on the object at $t = ${sf(t)}$ s.` + psCredit("4.1–4.2", 3),
        parts: [num("Net force", "F_{net}", U.N, F, { traps: [[a * t * t + b * t, "That is the momentum. The net force is its derivative, $dp/dt$."]] })],
        steps: [S.say("Net force is the rate of change of momentum:"), L([`F_{net} = \\dfrac{dp}{dt}`, `F_{net} = 2(${sf(a)})t + ${sf(b)}`, `F_{net} = 2(${sf(a)})(${sf(t)}) + ${sf(b)}`, `F_{net} = ${q(F, U.N)}`])],
      };
    }
    if (k === "ft") {
      const m = pick([1.0, 2.0, 4.0]), c = pick([2.0, 3.0, 4.0, 6.0]), t = pick([1.0, 2.0]), J = c * Math.pow(t, 4) / 4, v = J / m;
      return {
        title: "Impulse Calculus: Speed From a Force Function",
        intro: `${An(sf(m))} ${sf(m)} kg cart starts from rest. The net force on it is $F = ${sf(c)}t^3$, with $F$ in newtons and $t$ in seconds. Calculate its speed at $t = ${sf(t)}$ s.` + psCredit("4.1–4.2", 3),
        parts: [num("Impulse from 0 to t", "J", U.Ns, J, { traps: [[c * Math.pow(t, 4), "The antiderivative of $t^3$ is $t^4/4$."], [c * Math.pow(t, 3) * t, "The force is not constant, so integrate."]] }), num("Speed", "v", U.ms, v)],
        steps: [S.part(0, "Impulse"), S.say("The force changes with time, so integrate it:"),
          L([`J = \\int_0^{t} F\\,dt`, `J = \\int_0^{${sf(t)}} ${sf(c)}t^3\\,dt`, `J = \\dfrac{${sf(c)}}{4}t^4\\Big|_0^{${sf(t)}}`, `J = ${q(J, U.Ns)}`]),
          S.part(1, "Speed"), L([`J = mv_f - mv_i`, `v_f = \\dfrac{J}{m}`, `v_f = \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(v, U.ms)}`])],
      };
    }
    if (k === "vt") {
      const m = pick([0.50, 2.0, 4.0]), v0 = pick([1.0, 2.0]), kk = pick([0.50, 1.5, 2.0, 3.0]), t1 = pick([1.0, 2.0]), J = m * kk * t1 * t1;
      return {
        title: "Impulse Calculus: Force From Velocity",
        intro: `The velocity of ${an(sf(m))} ${sf(m)} kg cart is $v = ${sf(v0)} + ${sf(kk)}t^2$, with $v$ in m/s and $t$ in seconds. Derive an expression for the net force on the cart as a function of $t$. Then calculate the impulse on the cart from $t = 0$ to $t = ${sf(t1)}$ s.` + psCredit("4.1–4.2", 3),
        parts: [num(`Net force at t = ${sf(t1)} s`, "F", U.N, 2 * m * kk * t1), num(`Impulse from 0 to ${sf(t1)} s`, "J", U.Ns, J, { traps: [[2 * m * kk * t1 * t1, "The force is not constant, so you can't multiply by the time. Use $J = \\Delta p$ or integrate."]] })],
        steps: [S.part(0, "Net force"), L([`F = \\dfrac{dp}{dt} = m\\dfrac{dv}{dt}`, `F = (${sf(m)})(2)(${sf(kk)})t`, `F = ${sf(2 * m * kk)}t`, `F = ${sf(2 * m * kk)}(${sf(t1)}) = ${q(2 * m * kk * t1, U.N)}`]),
          S.part(1, "Impulse"), S.say("Impulse is the change in momentum:"),
          L([`J = mv_f - mv_i`, `J = (${sf(m)})(${sf(v0)} + ${sf(kk)}(${sf(t1)})^2) - (${sf(m)})(${sf(v0)})`, `J = ${q(J, U.Ns)}`])],
      };
    }
    const F0 = pick([4.0, 5.0, 6.0, 8.0]), T = pick([4.0, 5.0, 6.0]), J = 2 * F0 * 1e3 * T * 1e-4 / Math.PI;
    return {
      title: "Impulse Calculus: Sine-Shaped Force",
      intro: `A golf club pushes on a ball with a force modeled by $F = F_0\\sin\\left(\\dfrac{\\pi t}{T}\\right)$ from $t = 0$ to $t = T$, where $F_0 = ${sf(F0)} \\times 10^3$ N and $T = ${sf(T)} \\times 10^{-4}$ s. Calculate the impulse on the ball.` + psCredit("4.1–4.2", 3),
      parts: [num("Impulse on the ball", "J", U.Ns, J, { traps: [[F0 * 1e3 * T * 1e-4, "The force is not constant at $F_0$. Integrate the sine."], [F0 * 1e3 * T * 1e-4 / Math.PI, "Check the limits: $-\\cos\\pi + \\cos 0 = 2$."]] })],
      steps: [S.say("Integrate the force over the contact time:"),
        L([`J = \\int_0^{T} F_0\\sin\\left(\\dfrac{\\pi t}{T}\\right)dt`, `J = -\\dfrac{F_0 T}{\\pi}\\cos\\left(\\dfrac{\\pi t}{T}\\right)\\Big|_0^{T}`, `J = -\\dfrac{F_0 T}{\\pi}(\\cos\\pi - \\cos 0)`, `J = \\dfrac{2F_0 T}{\\pi}`, `J = \\dfrac{2(${sf(F0 * 1e3)})(${sf(T * 1e-4)})}{\\pi}`, `J = ${q(J, U.Ns)}`])],
    };
  }

  // PS 4.1–4.2 #4: momentum–time graph -> forces, velocity, impulse
  function psPtGraph() {
    let p;
    do { p = [pick([0, 2, 4]), pick([4, 6, 8, 10]), null, pick([0, 2, 4, 6])]; p[2] = p[1]; if (Math.random() < 0.5) p[2] = pick([2, 4, 6, 8]); } while (p[3] === p[2] || p[1] === p[0]);
    const m = pick([1.0, 2.0, 4.0]), T = [0, 2, 5, 6];
    const F = [0, 1, 2].map(i => (p[i + 1] - p[i]) / (T[i + 1] - T[i]));
    const iAsk = pick([0, 1, 2]);
    return {
      title: "Impulse: Momentum–Time Graph",
      diagram: grid({ xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 2, 4, 6, 8, 10], pts: T.map((t, i) => [t, p[i]]), xLabel: "t (s)", yLabel: "p (kg·m/s)" }),
      intro: `${An(sf(m))} ${sf(m)} kg object moves along the x-axis. The graph shows its momentum $p$ as a function of time $t$.` + psCredit("4.1–4.2", 4),
      parts: [num(`Net force from ${T[iAsk]} s to ${T[iAsk + 1]} s`, "F_{net}", U.N, F[iAsk], { traps: [[-F[iAsk], "Check the sign: the force is the slope of the p–t graph."], [p[iAsk + 1], "That is the momentum. The force is the slope."]] }),
        num("Velocity at t = 6 s", "v", U.ms, p[3] / m, { traps: [[p[3] * m, "$p = mv$, so $v = p/m$."]] }),
        num("Impulse from t = 0 to t = 6 s", "J", U.Ns, p[3] - p[0], { traps: [[F.reduce((a, b) => a + b, 0), "Impulse is the change in momentum: final minus initial."]] })],
      steps: [
        S.part(0, "Net force"), S.say("The net force is the slope of the momentum–time graph:"),
        L([`F_{net} = \\dfrac{\\Delta p}{\\Delta t}`, `F_{net} = \\dfrac{${p[iAsk + 1]} - ${p[iAsk]}}{${T[iAsk + 1]} - ${T[iAsk]}}`, `F_{net} = ${q(F[iAsk], U.N)}`]),
        S.part(1, "Velocity at 6 s"), L([`v = \\dfrac{p}{m}`, `v = \\dfrac{${p[3]}}{${sf(m)}}`, `v = ${q(p[3] / m, U.ms)}`]),
        S.part(2, "Impulse"), L([`J = \\Delta p = p_f - p_i`, `J = ${p[3]} - ${p[0]}`, `J = ${q(p[3] - p[0], U.Ns)}`]),
      ],
    };
  }

  // PS 4.1–4.2 #5: dropped ball bounces; average net force and floor force
  function psBasketball() {
    const m = pick([0.45, 0.50, 0.60, 0.62]), h1 = pick([1.25, 1.8, 2.45, 3.2]), h2s = { 1.25: [0.45, 0.8], 1.8: [0.8, 1.25], 2.45: [1.25, 1.8], 3.2: [1.8, 2.45] }[h1];
    const h2 = pick(h2s), dt = pick([0.020, 0.025, 0.030, 0.040]);
    const v1 = Math.sqrt(2 * G * h1), v2 = Math.sqrt(2 * G * h2), dp = m * (v2 + v1), Fn = dp / dt, Ff = Fn + m * G;
    if (!bounceOK(-v1, v2)) return psBasketball();
    return {
      title: "Impulse: Bouncing Basketball",
      intro: `${An(sf(m))} ${sf(m)} kg basketball is dropped from rest ${sf(h1)} m above the floor. It bounces straight back up to a height of ${sf(h2)} m. The ball touches the floor for ${sf(dt)} s. Ignore air resistance. Take up as +.` + psCredit("4.1–4.2", 5),
      parts: [num("Speed just before hitting the floor", "v_1", U.ms, v1), num("Speed just after leaving the floor", "v_2", U.ms, v2),
        num("Change in momentum during the bounce", "\\Delta p", U.p, dp, { traps: [[m * (v2 - v1), "The velocity reverses: just before the bounce it is negative (down)."]] }),
        num("Average net force on the ball", "F_{net}", U.N, Fn),
        num("Average force of the floor on the ball", "F_{floor}", U.N, Ff, { traps: [[Fn - m * G, "The net force is $F_{floor} - mg$, so $F_{floor} = F_{net} + mg$."], [Fn, "That is the net force. Gravity also acts, so the floor pushes a little harder."]] })],
      steps: [
        S.part(0, "Speed before"), S.say("Energy is conserved on the way down (ball–Earth system):"), L([`K_i + U_i = K_f + U_f`, `mgh_1 = \\tfrac{1}{2}mv_1^2`, `v_1 = \\sqrt{2gh_1}`, `v_1 = \\sqrt{2(10)(${sf(h1)})}`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(1, "Speed after"), L([`v_2 = \\sqrt{2gh_2}`, `v_2 = \\sqrt{2(10)(${sf(h2)})}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(2, "Change in momentum"), L([`\\Delta p = mv_f - mv_i`, `\\Delta p = (${sf(m)})(${sf(v2)}) - (${sf(m)})(-${sf(v1)})`, `\\Delta p = ${q(dp, U.p)}`]),
        S.part(3, "Average net force"), L([`F_{net}\\Delta t = \\Delta p`, `F_{net} = \\dfrac{${sf(dp)}}{${sf(dt)}}`, `F_{net} = ${q(Fn, U.N)}`]),
        S.part(4, "Floor force"), S.say("The net force is the floor's push up minus the weight:"), L([`F_{net} = F_{floor} - mg`, `F_{floor} = F_{net} + mg`, `F_{floor} = ${sf(Fn)} + (${sf(m)})(10)`, `F_{floor} = ${q(Ff, U.N)}`]),
        S.say(`That is about ${Math.round(Ff / (m * G))} times the ball's weight.`),
      ],
    };
  }

  // PS 4.1–4.2 #6: Smart Cart hits a force sensor (triangle F–t graph)
  function psSensor() {
    let m, v, tc, Fp, J, vf;
    do { m = pick([0.25, 0.50, 0.75, 1.0]); v = pick([0.40, 0.60, 0.80, 1.0, 1.2]); tc = pick([0.06, 0.08, 0.10, 0.12]); Fp = pick([4, 6, 8, 10, 12, 14, 16, 20, 24]); J = 0.5 * Fp * tc; vf = -v + J / m; }
    while (!(vf > 0.3 * v && vf < 0.95 * v) || !bounceOK(-v, vf));
    const Favg = J / tc;
    return {
      title: "Impulse: Smart Cart and Force Sensor",
      diagram: ftGraph({ pts: [[0, 0], [tc / 2, Fp], [tc, 0]], tks: [tc / 2, tc], fks: [Fp], tUnit: "s" }),
      intro: `${An(sf(m))} ${sf(m)} kg Smart Cart rolls at ${sf(v)} m/s toward a force sensor fixed to the end of a track. The cart's spring bumper hits the sensor and the cart bounces back. The graph shows the force the sensor exerts on the cart. Friction is negligible. Take the direction away from the sensor as +.` + psCredit("4.1–4.2", 6),
      parts: [num("Impulse the sensor exerts on the cart", "J", U.Ns, J, { traps: [[Fp * tc, "The area of a triangle is half of base times height."]] }),
        num("Velocity after the bounce (+ away from the sensor)", "v_f", U.ms, vf, { traps: [[v + J / m, "The cart moves toward the sensor at first, so $v_i$ is negative."]] }),
        num("Average force on the cart during the contact", "F_{avg}", U.N, Favg)],
      steps: [
        S.part(0, "Impulse"), S.say("Impulse is the area under the force–time graph:"), L([`J = \\tfrac{1}{2}F_{max}\\Delta t`, `J = \\tfrac{1}{2}(${Fp})(${sf(tc)})`, `J = ${q(J, U.Ns)}`]),
        S.part(1, "Velocity after"), L([`J = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}`, `v_f = -${sf(v)} + \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(2, "Average force"), L([`F_{avg} = \\dfrac{J}{\\Delta t}`, `F_{avg} = \\dfrac{${sf(J)}}{${sf(tc)}}`, `F_{avg} = ${q(Favg, U.N)}`]),
        S.say("The average force is half the peak, because the graph is a triangle."),
      ],
    };
  }

  // PS 4.1–4.2 #7: piecewise net force -> velocity at several times
  function psFtVelocity() {
    const T = [0, 2, 4, 6];
    let m, vi, Fs, v;
    do {
      m = pick([2.0, 3.0, 4.0]); vi = pick([0, 1.0, 2.0]);
      Fs = [pick([2, 4, 6, 8]), pick([0, -2, -4, -6]), pick([4, 6, -4, -6])];
      v = [vi]; for (let i = 0; i < 3; i++) v.push(v[i] + Fs[i] * (T[i + 1] - T[i]) / m);
    } while (new Set(v.map(x => Math.abs(x).toFixed(3))).size < 4);
    const ask = pick([1, 2, 3]);
    // Fastest: compare speeds |v| at the interval ends. Each wrong time gets the mistake that picks it.
    const sp = v.map(Math.abs), iF = sp.indexOf(Math.max(...sp)), others = [0, 1, 2, 3].filter(k => k !== iF);
    const iMaxV = v.indexOf(Math.max(...v)), iMaxF = Fs.map(Math.abs).indexOf(Math.max(...Fs.map(Math.abs)));
    const fastWhy = k => {
      const cmp = ` At ${T[k]} s the speed is only ${sf(sp[k])} m/s, less than ${sf(sp[iF])} m/s at ${T[iF]} s.`;
      if (k === iMaxV && v[iF] < 0) return "That's the largest velocity counting its sign. A large negative velocity is a large speed in the − direction." + cmp;
      if (k === 0) return "That assumes the forces only slow the cart down. Some of the impulse is in the direction of motion and adds speed." + cmp;
      if (k === 3) return "The speed doesn't keep growing: a force opposite the motion takes speed away." + cmp;
      if (k === iMaxF + 1) return "That's where the largest force acts, not where the velocity is largest. The velocity adds up the areas." + cmp;
      return "Add the areas in order, keeping their signs, to get the velocity at each time." + cmp;
    };
    return {
      title: "Impulse: Net Force Graph to Velocity",
      diagram: grid({ xs: [0, 1, 2, 3, 4, 5, 6], ys: [-8, -6, -4, -2, 0, 2, 4, 6, 8], steps: Fs.map((f, i) => [T[i], T[i + 1], f]), xLabel: "t (s)", yLabel: "F (N)" }),
      intro: `${An(sf(m))} ${sf(m)} kg cart moves at ${vi ? "+" + sf(vi) : "0"} m/s along a level track at $t = 0$. The graph shows the net force on the cart for the next 6.0 s.` + psCredit("4.1–4.2", 7),
      parts: [num(`Velocity at t = ${T[ask]} s`, "v", U.ms, v[ask], { traps: [[v[ask] - vi, "Add the starting velocity: $v_f = v_i + J/m$."]] }),
        mc("When during the 6 s is the cart moving fastest?", [`At t = ${T[iF]} s`, ...others.map(k => `At t = ${T[k]} s`)],
          [`The speed is $|v|$. It is largest at ${T[iF]} s, where $|v| = ${sf(sp[iF])}$ m/s.`, ...others.map(fastWhy)])],
      steps: [
        S.say("The impulse over each interval is the area under the force graph. Start from the impulse–momentum theorem:"),
        L([`J = \\Delta p = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}\\;\\text{with}\\; J = F\\Delta t`]),
        L(Fs.map((f, i) => `v(${T[i + 1]}) = v(${T[i]}) + \\dfrac{(${f})(${T[i + 1] - T[i]})}{${sf(m)}} = ${sf(v[i + 1])}\\text{ m/s}`)),
        S.part(0, `Velocity at ${T[ask]} s`), S.say(`$v = ${q(v[ask], U.ms)}$`),
        S.part(1, "Fastest"), S.say(`The force is constant in each interval, so the velocity changes linearly there. The speed $|v|$ is then largest at one end of an interval${v.some((x, i) => i < 3 && x * v[i + 1] < 0) ? " (where the velocity changes sign, the speed dips to zero in between and grows again)" : ""}. Compare the speeds: ${v.map((x, i) => `${sf(Math.abs(x))} m/s at ${T[i]} s`).join(", ")}. The cart is fastest at ${T[iF]} s.`),
      ],
    };
  }

  // PS 4.1–4.2 #8: airbag vs steering wheel
  function psAirbag() {
    const m = pick([60, 70, 75, 80, 90]), v = pick([15, 18, 20, 25]), t1 = pick([0.10, 0.12, 0.15, 0.20]), t2 = pick([0.008, 0.010, 0.012]);
    const J = m * v, F1 = J / t1, F2 = J / t2, d = v * t1 / 2;
    return {
      title: "Impulse: Airbags",
      intro: `${An(m)} ${m} kg driver moving at ${v} m/s stops in a crash. With an airbag, the driver stops in ${sf(t1)} s. Without one, the driver's head and chest hit the steering wheel and stop in ${sf(t2)} s.` + psCredit("4.1–4.2", 8),
      parts: [num("Magnitude of the impulse on the driver (either case)", "J", U.Ns, J), num("Average force with the airbag", "F_1", U.N, F1), num("Average force without the airbag", "F_2", U.N, F2),
        num("Stopping distance with the airbag (constant force)", "d", U.m, d, { traps: [[v * t1, "The driver slows down, so use the average speed, $v/2$."]] })],
      steps: [
        S.part(0, "Impulse"), S.say("The driver goes from moving to stopped either way, so the impulse is the same:"), L([`J = |\\Delta p| = mv`, `J = (${m})(${v})`, `J = ${q(J, U.Ns)}`]),
        S.part(1, "With airbag"), L([`F_1\\Delta t_1 = J`, `F_1 = \\dfrac{J}{\\Delta t_1}`, `F_1 = \\dfrac{${sf(J)}}{${sf(t1)}}`, `F_1 = ${q(F1, U.N)}`]),
        S.part(2, "Without airbag"), L([`F_2\\Delta t_2 = J`, `F_2 = \\dfrac{J}{\\Delta t_2}`, `F_2 = \\dfrac{${sf(J)}}{${sf(t2)}}`, `F_2 = ${q(F2, U.N)}`]),
        S.part(3, "Distance"), S.say("A constant force gives a constant acceleration. First find the acceleration from the stopping time (direction of motion is +):"),
        L([`v_f = at + v_i`, `0 = a(${sf(t1)}) + ${v}`, `a = ${sf(-v / t1)}\\text{ m/s}^2`]),
        S.say("Then the distance from the position equation, starting at $x_i = 0$:"),
        L([`x_f = \\tfrac{1}{2}at^2 + v_it + x_i`, `d = \\tfrac{1}{2}(${sf(-v / t1)})(${sf(t1)})^2 + (${v})(${sf(t1)}) + 0`, `d = ${q(d, U.m)}`]),
        S.say(`Same impulse, ${sf(t1 / t2)} times longer, so ${sf(t1 / t2)} times less force.`),
      ],
    };
  }

  // PS 4.1–4.2 #9: coal into a moving rail car (F = v dm/dt), power, KE rate
  function psCoal() {
    const r = pick([200, 300, 400, 500, 800]), v = pick([1.5, 2.0, 2.5, 3.0, 4.0]);
    const F = r * v, P = F * v, Kr = 0.5 * r * v * v;
    return {
      title: "Changing Mass: Loading Coal",
      intro: `Coal drops straight down from a chute into an open railroad car at ${r} kg each second. A locomotive keeps the car moving at a steady ${sf(v)} m/s. Friction on the car is negligible.` + psCredit("4.1–4.2", 9),
      parts: [num("Extra force the locomotive must exert", "F", U.N, F, { traps: [[0, "The speed is constant, but the moving mass grows, so the momentum grows. A net force is needed."]] }),
        num("Power this force delivers", "P", "\\text{ W}", P), num("Rate the coal's kinetic energy increases", "\\dfrac{dK}{dt}", "\\text{ W}", Kr, { traps: [[P, "Only half of the power ends up as kinetic energy. The rest is thermal energy as the coal slides to match the car's speed."]] })],
      steps: [
        S.part(0, "Force"), S.say("System: car + the coal landing in it. The force is the rate of change of horizontal momentum. Use the product rule; the velocity is constant, so only the mass term is left:"), L([`F = \\dfrac{dp}{dt}`, `F = \\dfrac{d(mv)}{dt}`, `F = m\\dfrac{dv}{dt} + v\\dfrac{dm}{dt}`, `F = 0 + v\\dfrac{dm}{dt}`, `F = (${sf(v)})(${r})`, `F = ${q(F, U.N)}`]),
        S.part(1, "Power"), L([`P = Fv`, `P = (${sf(F)})(${sf(v)})`, `P = ${q(P, "\\text{ W}")}`]),
        S.part(2, "Kinetic energy rate"), S.say("The coal's kinetic energy is $K = \\tfrac{1}{2}mv^2$ with $v$ constant, so differentiate only the mass:"), L([`K = \\tfrac{1}{2}mv^2`, `\\dfrac{dK}{dt} = \\tfrac{1}{2}v^2\\dfrac{dm}{dt}`, `\\dfrac{dK}{dt} = \\tfrac{1}{2}(${sf(v)})^2(${r})`, `\\dfrac{dK}{dt} = ${q(Kr, "\\text{ W}")}`]),
        S.say("Exactly half of the power goes into kinetic energy. The other half becomes thermal energy as the coal is dragged up to speed."),
      ],
    };
  }

  // PS 4.1–4.2 #10: 2-D impulse on a hockey puck
  function psPuck() {
    const m = pick([0.16, 0.17]), v1 = pick([10, 12, 15, 18]), v2 = pick([12, 16, 20, 24]), dt = pick([0.010, 0.020, 0.025]);
    const Jx = -m * v1, Jy = m * v2, J = Math.hypot(Jx, Jy), a = deg(Math.atan2(Jy, -Jx)), F = J / dt;
    return {
      title: "Impulse: Hockey Puck in 2-D",
      diagram: arrows2D([{ deg: 0, len: v1, label: `${v1} m/s, before` }, { deg: 90, len: v2, label: `${v2} m/s, after` }]),
      intro: `${An(sf(m))} ${sf(m)} kg hockey puck slides east at ${v1} m/s. A player's stick hits it, and the puck leaves moving north at ${v2} m/s. The stick touches the puck for ${sf(dt)} s. Ignore friction from the ice. Take east and north as +.` + psCredit("4.1–4.2", 10),
      parts: [num("East component of the change in momentum", "\\Delta p_x", U.p, Jx, { traps: [[-Jx, "The east momentum goes from $mv_1$ to 0, so the change is negative."]] }),
        num("North component of the change in momentum", "\\Delta p_y", U.p, Jy),
        num("Magnitude of the impulse", "J", U.Ns, J, { traps: [[m * (v1 + v2), "Add the components as vectors: $J = \\sqrt{J_x^2 + J_y^2}$."], [m * Math.abs(v2 - v1), "Add the components as vectors, not as numbers."]] }),
        num("Direction of the impulse, degrees north of west", "\\theta", U.deg, a),
        num("Average force of the stick on the puck", "F_{avg}", U.N, F)],
      steps: [
        S.part(0, "East component"), L([`\\Delta p_x = m v_{fx} - m v_{ix}`, `\\Delta p_x = 0 - (${sf(m)})(${v1})`, `\\Delta p_x = ${q(Jx, U.p)}`]),
        S.part(1, "North component"), L([`\\Delta p_y = (${sf(m)})(${v2}) - 0`, `\\Delta p_y = ${q(Jy, U.p)}`]),
        S.part(2, "Magnitude"), L([`J = \\sqrt{(\\Delta p_x)^2 + (\\Delta p_y)^2}`, `J = \\sqrt{(${sf(Jx)})^2 + (${sf(Jy)})^2}`, `J = ${q(J, U.Ns)}`]),
        S.part(3, "Direction"), S.say("The impulse points west and north:"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{${sf(Jy)}}{${sf(-Jx)}}\\right)`, `\\theta = ${sf(a)}^\\circ\\text{ north of west}`]),
        S.part(4, "Average force"), L([`F_{avg} = \\dfrac{J}{\\Delta t} = \\dfrac{${sf(J)}}{${sf(dt)}} = ${q(F, U.N)}`]),
      ],
    };
  }

  // =====================================================================
  // Problem Set 4.3
  // =====================================================================

  // PS 4.3 #1: total momentum and center-of-mass velocity
  function psVcm() {
    if (Math.random() < 0.5) {
      const ms = [pick([0.40, 0.50]), pick([0.60, 0.80]), pick([1.0, 1.5])], vs = [pick([4.0, 5.0, 6.0]), -pick([1.0, 2.0, 3.0]), pick([1.0, 1.5, -1.5])];
      const P = ms.reduce((s, m, i) => s + m * vs[i], 0), M = ms.reduce((a, b) => a + b, 0);
      return {
        title: "Systems: Total Momentum and v_cm",
        intro: `Three carts move along a straight track: ${ms.map((m, i) => `${sf(m)} kg at ${vs[i] > 0 ? "+" : ""}${sf(vs[i])} m/s`).join(", ")}.` + psCredit("4.3", 1),
        parts: [num("Total momentum", "P", U.p, P, { traps: [[ms.reduce((s, m, i) => s + m * Math.abs(vs[i]), 0), "Momentum is a vector: the cart moving in the − direction subtracts."]] }), num("Velocity of the center of mass", "v_{cm}", U.ms, P / M, { traps: [[vs.reduce((a, b) => a + b, 0) / 3, "Weight each velocity by its mass: $v_{cm} = P/M$."]] })],
        steps: [S.part(0, "Total momentum"), L([`P = \\sum m_i v_i`, `P = ${ms.map((m, i) => `(${sf(m)})(${sf(vs[i])})`).join(" + ")}`, `P = ${q(P, U.p)}`]),
          S.part(1, "Center of mass"), L([`v_{cm} = \\dfrac{\\sum m_i v_i}{\\sum m_i}`, `v_{cm} = \\dfrac{${sf(P)}}{${sf(M)}}`, `v_{cm} = ${q(P / M, U.ms)}`])],
      };
    }
    const m1 = pick([0.50, 0.40, 0.60]), v1 = pick([3.0, 4.0, 5.0]), m2 = pick([0.25, 0.20, 0.30]), v2 = pick([4.0, 6.0, 8.0]);
    const px = m1 * v1, py = m2 * v2, P = Math.hypot(px, py), a = deg(Math.atan2(py, px));
    return {
      title: "Systems: Total Momentum in 2-D",
      intro: `Two pucks slide on an air table: ${sf(m1)} kg at ${sf(v1)} m/s in the +x direction and ${sf(m2)} kg at ${sf(v2)} m/s in the +y direction.` + psCredit("4.3", 1),
      parts: [num("Magnitude of the total momentum", "P", U.p, P, { traps: [[px + py, "Add momenta as vectors."]] }), num("Direction, degrees above the +x axis", "\\theta", U.deg, a), num("Speed of the center of mass", "v_{cm}", U.ms, P / (m1 + m2))],
      steps: [S.part(0, "Magnitude"), L([`P_x = (${sf(m1)})(${sf(v1)}) = ${sf(px)}`, `P_y = (${sf(m2)})(${sf(v2)}) = ${sf(py)}`, `P = \\sqrt{P_x^2 + P_y^2} = ${q(P, U.p)}`]),
        S.part(1, "Direction"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{${sf(py)}}{${sf(px)}}\\right) = ${sf(a)}^\\circ`]),
        S.part(2, "Center of mass"), L([`v_{cm} = \\dfrac{P}{m_1 + m_2} = \\dfrac{${sf(P)}}{${sf(m1 + m2)}} = ${q(P / (m1 + m2), U.ms)}`])],
    };
  }

  // PS 4.3 #2: skaters push off
  function psSkaters() {
    const m1 = pick([45, 50, 55, 60]), m2 = pick([70, 75, 80, 90]), v1 = pick([2.0, 2.4, 3.0, 3.6]), dt = pick([0.20, 0.25, 0.30, 0.40]);
    const v2 = m1 * v1 / m2, J = m1 * v1, K = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    return {
      title: "Conservation: Skaters Push Off",
      intro: `${An(m1)} ${m1} kg skater and ${an(m2)} ${m2} kg skater stand at rest on ice, facing each other. They push off each other, and the ${m1} kg skater moves away at ${sf(v1)} m/s. Friction from the ice is negligible. The push lasts ${sf(dt)} s.` + psCredit("4.3", 2),
      parts: [num(`Speed of the ${m2} kg skater`, "v_2", U.ms, v2, { traps: [[v1, "Equal and opposite momenta, not equal speeds."], [m2 * v1 / m1, "Upside down: the heavier skater moves slower."]] }),
        num("Magnitude of the impulse on each skater", "J", U.Ns, J), num("Average force on each skater", "F_{avg}", U.N, J / dt),
        num("Total kinetic energy after the push", "K", U.J, K)],
      steps: [
        S.part(0, "Second skater"), S.say("System: both skaters. No net external horizontal force, so the total momentum stays zero:"), L([`0 = m_1 v_1 + m_2 v_2`, `v_2 = -\\dfrac{m_1 v_1}{m_2}`, `v_2 = -\\dfrac{(${m1})(${sf(v1)})}{${m2}}`, `v_2 = -${q(v2, U.ms)}`]),
        S.part(1, "Impulse"), S.say("Each skater's impulse is their change in momentum. They are equal in size and opposite in direction (Newton's third law):"), L([`J = m_1 v_1 = (${m1})(${sf(v1)}) = ${q(J, U.Ns)}`]),
        S.part(2, "Average force"), L([`F_{avg} = \\dfrac{J}{\\Delta t} = \\dfrac{${sf(J)}}{${sf(dt)}} = ${q(J / dt, U.N)}`]),
        S.part(3, "Kinetic energy"), L([`K = \\tfrac{1}{2}m_1 v_1^2 + \\tfrac{1}{2}m_2 v_2^2`, `K = \\tfrac{1}{2}(${m1})(${sf(v1)})^2 + \\tfrac{1}{2}(${m2})(${sf(v2)})^2`, `K = ${q(K, U.J)}`]),
        S.say("This energy came from chemical energy in the skaters' muscles."),
      ],
    };
  }

  // PS 4.3 #3: is the momentum of the chosen system constant?
  const SYS = [
    ["A car brakes to a stop. System: the car.", "Not constant: friction from the road"],
    ["Two carts collide on a level track with negligible friction. System: both carts.", "Constant"],
    ["A person jumps straight up from the floor. System: the person.", "Not constant: the normal force from the floor"],
    ["A person jumps straight up from the floor. System: the person and Earth.", "Constant"],
    ["A ball bounces off a wall. System: the ball.", "Not constant: the normal force from the wall"],
    ["A ball falls freely toward the ground. System: the ball.", "Not constant: gravity from Earth"],
    ["A ball falls freely toward the ground. System: the ball and Earth.", "Constant"],
    ["Two skaters push off each other on ice with negligible friction. System: both skaters.", "Constant"],
    ["A firework shell explodes in midair. System: all the pieces, just before and just after the explosion.", "Constant"],
    ["A hockey stick hits a puck on ice with negligible friction. System: the puck.", "Not constant: the force from the stick"],
  ];
  const SYS_OPTS = ["Constant", "Not constant: friction from the road", "Not constant: the normal force from the floor", "Not constant: the normal force from the wall", "Not constant: gravity from Earth", "Not constant: the force from the stick"];
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  function psSystemIdeas() {
    const chosen = shuffle(SYS).slice(0, 3);
    return {
      title: "Systems: Is Momentum Constant?",
      intro: "For each situation, choose whether the total momentum of the chosen system is constant. If it is not, choose the external force that changes it." + psCredit("4.3", 3),
      parts: chosen.map(([s, a]) => { const wrong = shuffle(SYS_OPTS.filter(o => o !== a)).slice(0, 2); if (a !== "Constant" && !wrong.includes("Constant")) wrong[1] = "Constant"; if (a === "Constant") wrong.splice(0, 2, ...shuffle(SYS_OPTS.slice(1)).slice(0, 2));
        return mc(s, [a, ...wrong], [a === "Constant" ? "Every force that matters is internal to this system, and internal forces cancel in pairs." : `That force comes from outside the system, so it changes the system's momentum.`, "Look for a force from an object outside the system.", "Look for a force from an object outside the system."]); }),
      steps: chosen.flatMap(([s, a], j) => [S.part(j, a), S.say(a === "Constant" ? "The forces between the objects are internal and cancel in pairs, and no net external force acts, so the total momentum is constant." : `${cap(a.replace("Not constant: ", ""))} is exerted by an object outside the system, so it changes the system's momentum.`)]),
    };
  }

  // PS 4.3 #4: collision read from cart A's momentum graph
  function psCollisionPt() {
    const p0 = pick([0.6, 0.8]), p1 = pick([0.0, 0.2]), t1 = 0.1, t2 = pick([0.2, 0.25, 0.3]), mB = pick([0.40, 0.50, 0.80, 1.0]);
    const F = (p1 - p0) / (t2 - t1), vB = (p0 - p1) / mB;
    return {
      title: "Conservation: Momentum Graph of a Collision",
      diagram: grid({ xs: [0, 0.1, 0.2, 0.3, 0.4], ys: [0, 0.2, 0.4, 0.6, 0.8], pts: [[0, p0], [t1, p0], [t2, p1], [0.4, p1]], xLabel: "t (s)", yLabel: 'p<tspan baseline-shift="sub" font-size="8">A</tspan> (kg·m/s)' }),
      intro: `Cart A rolls along a track with negligible friction and hits cart B, which is at rest. The graph shows the momentum of cart A as a function of time. The mass of cart B is ${sf(mB)} kg. Take cart A's starting direction as +.` + psCredit("4.3", 4),
      parts: [num("Average force of cart B on cart A", "F_{BA}", U.N, F, { traps: [[-F, "Cart A slows down, so the force on it is negative."]] }),
        num("Average force of cart A on cart B", "F_{AB}", U.N, -F, { traps: [[F, "Newton's third law: equal size, opposite direction."]] }),
        num("Velocity of cart B after the collision", "v_B", U.ms, vB, { traps: [[p0 / mB, "Cart B gains only the momentum cart A loses: $p_{A,i} - p_{A,f}$."]] })],
      steps: [
        S.part(0, "Force on A"), S.say("The force is the slope of cart A's momentum graph during the collision:"), L([`F_{BA} = \\dfrac{\\Delta p_A}{\\Delta t}`, `F_{BA} = \\dfrac{${sf(p1)} - ${sf(p0)}}{${sf(t2)} - ${sf(t1)}}`, `F_{BA} = ${q(F, U.N)}`]),
        S.part(1, "Force on B"), S.say("Newton's third law: the carts push on each other with equal and opposite forces."), L([`F_{AB} = -F_{BA} = ${q(-F, U.N)}`]),
        S.part(2, "Velocity of B"), S.say("Total momentum is constant, so cart B gains the momentum cart A loses:"), L([`p_B = p_{A,i} - p_{A,f}`, `p_B = ${sf(p0)} - ${sf(p1)} = ${sf(p0 - p1)}`, `v_B = \\dfrac{p_B}{m_B} = \\dfrac{${sf(p0 - p1)}}{${sf(mB)}}`, `v_B = ${q(vB, U.ms)}`]),
      ],
    };
  }

  // PS 4.3 #5: sandbag dropped into a moving cart
  function psSandbag() {
    const M = pick([15, 20, 25, 30]), m = pick([5, 10, 15]), v = pick([2.0, 3.0, 4.0]);
    const vf = M * v / (M + m), Ki = 0.5 * M * v * v, Kf = 0.5 * (M + m) * vf * vf;
    if (!collOK([M, m], [v, 0], [vf, vf], { line: false })) return psSandbag();   // dropped in from above: energy check only
    return {
      title: "Conservation: Sandbag Into a Cart",
      intro: `${An(M)} ${M} kg cart rolls at ${sf(v)} m/s on a level floor with negligible friction. ${An(m)} ${m} kg bag of sand is dropped straight down into the cart.` + psCredit("4.3", 5),
      parts: [num("Speed of the cart and bag afterward", "v_f", U.ms, vf), num("Kinetic energy before", "K_i", U.J, Ki), num("Kinetic energy after", "K_f", U.J, Kf),
        mc("Where did the missing kinetic energy go?", ["Thermal energy and sound as the sand slid to match the cart's speed", "Gravitational potential energy of the bag", "Nowhere: kinetic energy is conserved here"],
          ["The bag slides and deforms as it is dragged up to speed. That turns kinetic energy into thermal energy and sound.", "The bag ends up lower, not higher.", "$K_f$ is less than $K_i$, so some kinetic energy was transformed."])],
      steps: [
        S.part(0, "Speed afterward"), S.say("System: cart + bag. The bag has no horizontal momentum, and no horizontal external force acts:"), L([`\\Sigma p_{x,i} = \\Sigma p_{x,f}`, `Mv_i = (M + m)v_f`, `v_f = \\dfrac{Mv_i}{M + m}`, `v_f = \\dfrac{(${M})(${sf(v)})}{${M + m}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(1, "KE before"), L([`K_i = \\tfrac{1}{2}(${M})(${sf(v)})^2 = ${q(Ki, U.J)}`]),
        S.part(2, "KE after"), L([`K_f = \\tfrac{1}{2}(${M + m})(${sf(vf)})^2 = ${q(Kf, U.J)}`]),
        S.part(3, "Missing energy"), S.say(`${sf(Ki - Kf)} J became thermal energy and sound. (The extra upward floor force is vertical, so it does not change the horizontal momentum.)`),
      ],
    };
  }

  // PS 4.3 #6: astronaut throws a tool
  function psAstronaut() {
    const M = pick([70, 75, 80, 90]), m = pick([2.0, 3.0, 4.0, 5.0]), u = pick([4.0, 5.0, 6.0, 8.0]), d = pick([8, 10, 12, 15]);
    const v = m * u / M, t = d / v, W = 0.5 * m * u * u + 0.5 * M * v * v;
    return {
      title: "Conservation: Stranded Astronaut",
      intro: `${An(M)} ${M} kg astronaut floats at rest ${d} m from her spacecraft. To get back, she throws ${an(sf(m))} ${sf(m)} kg tool directly away from the spacecraft at ${sf(u)} m/s.` + psCredit("4.3", 6),
      parts: [num("Astronaut's speed after the throw", "v", U.ms, v, { traps: [[u, "Momentum, not speed, is shared equally."]] }), num("Time to reach the spacecraft", "t", U.s, t), num("Work she does on the astronaut–tool system", "W", U.J, W, { traps: [[0.5 * m * u * u, "She speeds up too: include her own kinetic energy."]] })],
      steps: [
        S.part(0, "Speed"), S.say("System: astronaut + tool, starting at rest, with no external force:"), L([`0 = mu - Mv`, `v = \\dfrac{mu}{M}`, `v = \\dfrac{(${sf(m)})(${sf(u)})}{${M}}`, `v = ${q(v, U.ms)}`]),
        S.part(1, "Time"), S.say("She moves at constant velocity:"), L([`t = \\dfrac{d}{v} = \\dfrac{${d}}{${sf(v)}} = ${q(t, U.s)}`]),
        S.part(2, "Work"), S.say("The work she does becomes the kinetic energy of both:"), L([`W_{ext} = \\Delta K`, `W = \\tfrac{1}{2}mu^2 + \\tfrac{1}{2}Mv^2`, `W = \\tfrac{1}{2}(${sf(m)})(${sf(u)})^2 + \\tfrac{1}{2}(${M})(${sf(v)})^2`, `W = ${q(W, U.J)}`]),
      ],
    };
  }

  // PS 4.3 #7: firework shell splits at the top
  function psFirework() {
    // never two equal halves, so "the 1.00 kg piece" always names one piece
    const m = pick([2.0, 3.0, 4.0]), m1 = pick([0.5, 1.0, 1.5].filter(x => x < m && Math.abs(x - m / 2) > 1e-9)), m2 = m - m1, h = pick([45, 80, 125]), v = pick([10, 12, 15, 20]);
    const v2 = m * v / m2, t = Math.sqrt(2 * h / G), x2 = v2 * t, xcm = v * t;
    return {
      title: "Conservation: Firework Splits",
      intro: `${An(sf(m))} ${sf(m)} kg firework shell is at the top of its path, ${h} m above level ground, moving horizontally at ${v} m/s. It splits into ${an(sf(m1))} ${sf(m1)} kg piece and ${an(sf(m2))} ${sf(m2)} kg piece. Just after the split, the ${sf(m1)} kg piece is at rest. Ignore air resistance.` + psCredit("4.3", 7),
      parts: [num(`Velocity of the ${sf(m2)} kg piece just after the split`, "v_2", U.ms, v2, { traps: [[v, "The moving piece has to carry all of the shell's momentum."]] }),
        num("Time for each piece to reach the ground", "t", U.s, t), num(`Distance from the point below the split where the ${sf(m2)} kg piece lands`, "x_2", U.m, x2),
        num("Where the center of mass of the pieces lands (distance from the point below the split)", "x_{cm}", U.m, xcm, { traps: [[x2 / 2, "Weight each landing spot by its mass."]] })],
      steps: [
        S.part(0, "Velocity"), S.say("The split lasts an instant, so momentum is conserved (gravity's impulse is negligible):"), L([`\\Sigma p_i = \\Sigma p_f`, `mv = m_1(0) + m_2 v_2`, `v_2 = \\dfrac{mv}{m_2}`, `v_2 = \\dfrac{(${sf(m)})(${v})}{${sf(m2)}}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(1, "Fall time"), S.say("Both pieces start with no vertical velocity:"), L([`y_f = \\tfrac{1}{2}a_yt^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}(-g)t^2 + 0 + h`, `t = \\sqrt{\\dfrac{2h}{g}}`, `t = \\sqrt{\\dfrac{2(${h})}{10}}`, `t = ${q(t, U.s)}`]),
        S.part(2, "Landing spot"), L([`x_f = v_{ix}t\\;\\text{(no horizontal acceleration)}`, `x_2 = v_2 t = (${sf(v2)})(${sf(t)}) = ${q(x2, U.m)}`]), S.say("The piece at rest falls straight down and lands at 0."),
        S.part(3, "Center of mass"), L([`x_{cm} = \\dfrac{m_1(0) + m_2 x_2}{m}`, `x_{cm} = \\dfrac{(${sf(m2)})(${sf(x2)})}{${sf(m)}}`, `x_{cm} = ${q(xcm, U.m)}`]),
        S.say("That is where the unbroken shell would have landed: the explosion's forces are internal, so the center of mass follows the same path."),
      ],
    };
  }

  // PS 4.3 #8: car and SUV lock together at an intersection, then skid
  function psIntersection() {
    const m1 = pick([1200, 1500, 1800]), v1 = pick([12, 15, 18, 20]), m2 = pick([2000, 2200, 2500]), v2 = pick([8, 10, 12, 14]), mu = pick([0.60, 0.70, 0.80]);
    const M = m1 + m2, vx = m1 * v1 / M, vy = m2 * v2 / M, vf = Math.hypot(vx, vy), a = deg(Math.atan2(vy, vx)), d = vf * vf / (2 * mu * G);
    if (!collOK([m1, m2], [[v1, 0], [0, v2]], [[vx, vy], [vx, vy]])) return psIntersection();
    return {
      title: "Conservation: Collision at an Intersection",
      diagram: arrows2D([{ deg: 0, len: m1 * v1, label: "car" }, { deg: 90, len: m2 * v2, label: "SUV" }]),
      intro: `${An(m1)} ${m1} kg car heading east at ${v1} m/s collides with ${an(m2)} ${m2} kg SUV heading north at ${v2} m/s. The vehicles lock together and skid on level road. The coefficient of kinetic friction between the tires and the road is ${sf(mu)}.` + psCredit("4.3", 8),
      parts: [num("Speed of the wreck just after the collision", "v_f", U.ms, vf, { traps: [[(m1 * v1 + m2 * v2) / M, "Add the momenta as vectors, east and north separately."]] }),
        num("Direction, degrees north of east", "\\theta", U.deg, a), num("Length of the skid", "d", U.m, d)],
      steps: [
        S.part(0, "Speed"), S.say("The crash lasts a very short time, so friction's impulse during it is negligible. Momentum is conserved in each direction:"),
        L([`\\Sigma p_{x,i} = \\Sigma p_{x,f}`, `m_1 v_1 = (m_1 + m_2)v_x`, `v_x = \\dfrac{(${m1})(${v1})}{${M}} = ${sf(vx)}\\text{ m/s}`, `m_2 v_2 = (m_1 + m_2)v_y`, `v_y = \\dfrac{(${m2})(${v2})}{${M}} = ${sf(vy)}\\text{ m/s}`, `v_f = \\sqrt{v_x^2 + v_y^2} = ${q(vf, U.ms)}`]),
        S.part(1, "Direction"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${sf(vx)}}\\right) = ${sf(a)}^\\circ\\text{ north of east}`]),
        S.part(2, "Skid"), S.say("Friction is the only horizontal force on the wreck. Then use kinematics with a final speed of 0:"), L([`\\Sigma F = ma`, `-\\mu_k (m_1 + m_2) g = (m_1 + m_2)a`, `a = -\\mu_k g`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = v_f^2 - 2\\mu_k g d`, `d = \\dfrac{v_f^2}{2\\mu_k g}`, `d = \\dfrac{(${sf(vf)})^2}{2(${sf(mu)})(10)}`, `d = ${q(d, U.m)}`]),
      ],
    };
  }

  // PS 4.3 #9: ball bounces off a cart; impulses, v_cm, elastic or not
  function psBallCart() {
    let m, v, vb, M, V, Ki, Kf;
    do { m = pick([0.25, 0.50, 0.40]); v = pick([4.0, 5.0, 6.0, 8.0]); vb = pick([1.0, 2.0, 3.0]); M = pick([1.0, 1.5, 2.0, 3.0]); V = m * (v + vb) / M; Ki = 0.5 * m * v * v; Kf = 0.5 * m * vb * vb + 0.5 * M * V * V; } while (!collOK([m, M], [v, 0], [-vb, V]));
    const el = Math.abs(Kf - Ki) < 1e-6;
    return {
      title: "Conservation: Ball Bounces Off a Cart",
      intro: `${An(sf(m))} ${sf(m)} kg ball moving at ${sf(v)} m/s hits ${an(sf(M))} ${sf(M)} kg cart at rest on a track with negligible friction. The ball bounces straight back at ${sf(vb)} m/s. Take the ball's starting direction as +.` + psCredit("4.3", 9),
      parts: [num("Velocity of the cart after the collision", "V", U.ms, V, { traps: [[m * (v - vb) / M, "The ball reverses, so its final velocity is negative. The cart gets more momentum, not less."]] }),
        num("Impulse on the cart", "J_{cart}", U.Ns, M * V), num("Impulse on the ball", "J_{ball}", U.Ns, -M * V),
        num("Velocity of the center of mass", "v_{cm}", U.ms, m * v / (m + M)),
        choice("Is the total kinetic energy the same before and after?", ["Yes, the collision is elastic", "No, kinetic energy decreases"], el ? 0 : 1)],
      steps: [
        S.part(0, "Cart velocity"), L([`\\Sigma p_i = \\Sigma p_f`, `mv = m(-v_b) + MV`, `V = \\dfrac{m(v + v_b)}{M}`, `V = \\dfrac{(${sf(m)})(${sf(v)} + ${sf(vb)})}{${sf(M)}}`, `V = ${q(V, U.ms)}`]),
        S.part(1, "Impulse on cart"), L([`J_{cart} = MV - 0 = ${q(M * V, U.Ns)}`]),
        S.part(2, "Impulse on ball"), S.say("Equal and opposite (Newton's third law):"), L([`J_{ball} = m(-v_b) - mv = ${q(-M * V, U.Ns)}`]),
        S.part(3, "Center of mass"), S.say("The total momentum doesn't change, so neither does $v_{cm}$:"), L([`v_{cm} = \\dfrac{mv}{m + M} = \\dfrac{${sf(m * v)}}{${sf(m + M)}} = ${q(m * v / (m + M), U.ms)}`]),
        S.part(4, "Kinetic energy"), L([`K_i = \\tfrac{1}{2}(${sf(m)})(${sf(v)})^2 = ${sf(Ki)}\\text{ J}`, `K_f = \\tfrac{1}{2}(${sf(m)})(${sf(vb)})^2 + \\tfrac{1}{2}(${sf(M)})(${sf(V)})^2 = ${sf(Kf)}\\text{ J}`]),
        S.say(el ? "They are equal, so the collision is elastic." : "$K_f < K_i$, so kinetic energy decreases: the collision is inelastic."),
      ],
    };
  }

  // PS 4.3 #10: person walks along a canoe
  function psCanoe() {
    const mp = pick([50, 60, 70, 80]), mcn = pick([20, 30, 40, 50]), Ld = pick([2.0, 2.5, 3.0, 4.0]);
    const dc = mp * Ld / (mp + mcn), dp = Ld - dc;
    return {
      title: "Systems: Walking in a Canoe",
      intro: `${An(mp)} ${mp} kg person stands at the back of ${an(mcn)} ${mcn} kg canoe that floats at rest next to a dock. The person walks ${sf(Ld)} m forward along the canoe, toward the dock. Ignore the water's drag on the canoe.` + psCredit("4.3", 10),
      parts: [num("Distance the canoe moves", "d_c", U.m, dc, { traps: [[mp * Ld / mcn, "The person moves $L - d_c$ relative to the dock, not $L$."]] }),
        choice("Direction the canoe moves", ["Away from the dock", "Toward the dock", "It doesn't move"], 0),
        num("Distance the person moves relative to the dock", "d_p", U.m, dp, { traps: [[Ld, "The canoe slides back under the person, so they move less than the length they walk."]] })],
      steps: [
        S.say("System: person + canoe. No horizontal external force and the system starts at rest, so the center of mass does not move."),
        S.part(0, "Canoe distance"), S.say("The person moves $d_p = L - d_c$ toward the dock while the canoe moves $d_c$ away. The center of mass stays put:"),
        L([`x_{cm} = \\dfrac{m_p x_p + m_c x_c}{m_p + m_c}\\;\\text{stays the same}`, `m_p\\Delta x_p + m_c\\Delta x_c = 0`, `m_p d_p = m_c d_c\\;\\text{(opposite directions)}`, `m_p(L - d_c) = m_c d_c`, `m_p L = (m_p + m_c)d_c`, `d_c = \\dfrac{m_p L}{m_p + m_c}`, `d_c = \\dfrac{(${mp})(${sf(Ld)})}{${mp + mcn}}`, `d_c = ${q(dc, U.m)}`]),
        S.part(1, "Direction"), S.say("The person pushes the canoe backward with their feet, so it moves away from the dock."),
        S.part(2, "Person"), L([`d_p = L - d_c = ${sf(Ld)} - ${sf(dc)} = ${q(dp, U.m)}`]),
      ],
    };
  }

  Object.assign(window.APC_PRACTICE4, {
    psMomentumBasics, psBallClay, psCalc, psPtGraph, psBasketball, psSensor, psFtVelocity, psAirbag, psCoal, psPuck,
    psVcm, psSkaters, psSystemIdeas, psCollisionPt, psSandbag, psAstronaut, psFirework, psIntersection, psBallCart, psCanoe,
  });
})();
