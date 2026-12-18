// AP Physics C Unit 4 online practice: AP-style multiple choice (Riley 12-18), one mix per section.
// New items written for online practice (NOT the test-only MC bank, never official practice-exam items).
// Each problem gives one random item (Riley 12-18: one question per page). Numbers change every time; every wrong choice is a named mistake,
// and every solution starts from a fundamental equation (Riley 12-18).
(function () {
  const H = window.APC_PRACTICE4 && window.APC_PRACTICE4._h;
  if (!H) return;
  const { sf, S, pick, shuffle, U, q, L, G, an, An, collOK } = H;
  const $ = s => `$${s}$`;
  const mcq = (ask, opts) => {
    let a = opts.map((o, k) => ({ h: o[0], w: o[1], v: o[2], k }));
    a = a.every(o => typeof o.v === "number") ? a.sort((x, y) => x.v - y.v) : shuffle(a);
    return { type: "choice", ask, options: a.map(o => o.h), answer: a.findIndex(o => o.k === 0), why: a.map(o => o.w) };
  };
  // Options must differ as shown (after formatting, ignoring spaces) and each must carry its own explanation.
  const key = h => String(h).replace(/\\[,;:!]|\s+/g, "");
  const distinct = opts => new Set(opts.map(o => key(o[0]))).size === opts.length && opts.every(o => typeof o[1] === "string" && o[1].length > 0);
  const it = (ask, opts, head, lines) => ({ ask, opts, head, lines });
  // One item per problem. set() never returns a repeated option: each template is redrawn until its options are distinct, and a
  // template that can't manage it is skipped for another (templates are written so this never happens; the guard keeps it so).
  // A template returns null when its draw fails a physics check (collOK), and is drawn again.
  const set = (title, pool) => {
    const gen = () => {
      for (const f of shuffle(pool)) for (let t = 0; t < 40; t++) { const r = f(); if (r && distinct(r.opts)) return finish(r); }
      throw new Error(`APC_PRACTICE4 ${title}: no template gave distinct options`);
    };
    const finish = x => ({ title: `AP-Style Multiple Choice: ${title}`, intro: `Choose the best answer. Use $g = 10$ m/s².`,
      parts: [mcq(x.ask, x.opts)], steps: [S.part(0, x.head), L(x.lines)] });
    gen.pool = pool;   // for the test sweeps
    return gen;
  };
  // nv(value, unit, why): a numeric option. A pure number may leave out the unit: nv(value, why).
  const nv = (v, u, why) => (why === undefined ? [$(q(v, "")), u, v] : [$(q(v, u)), why, v]);
  const OK = "Correct.";

  // ---------------- 4.1–4.2 Momentum and impulse ----------------
  const mc41 = set("Momentum and Impulse", [
    () => { const m = pick([0.15, 0.20, 0.50]), v1 = pick([10, 12, 15]), v2 = pick([6, 8]), J = m * (v1 + v2);
      return it(`${An(sf(m))} ${sf(m)} kg ball moving at ${v1} m/s hits a wall head-on and bounces straight back at ${v2} m/s. What is the magnitude of the impulse the wall exerts on the ball?`,
        [nv(J, U.Ns, OK), nv(m * (v1 - v2), U.Ns, "The ball reverses direction, so one velocity is negative: $\\Delta v = v_2 - (-v_1)$."), nv(m * v1, U.Ns, "That's the impulse to stop the ball. It also has to send it back."), nv(2 * m * v1, U.Ns, "That assumes it bounces back at the same speed.")],
        "Impulse in a bounce", [`J = \\Delta p = mv_f - mv_i\\;\\text{(away from the wall is +)}`, `J = (${sf(m)})(${v2}) - (${sf(m)})(-${v1})`, `J = ${q(J, U.Ns)}`]); },
    () => { const c = pick([1, 2, 3]), T = pick([4, 5]), m = pick([4, 5, 6, 8]), v = c * T ** 3 / (3 * m);   // T = 2 or 3 makes two distractors equal
      return it(`A net force $F = ct^2$, with $c = ${c}$ N/s², acts on ${an(m)} ${m} kg cart that starts at rest. What is the cart's speed at $t = ${T}$ s?`,
        [nv(v, U.ms, OK), nv(c * T ** 3 / m, U.ms, "That uses the force at " + T + " s for the whole time. Integrate: $\\int ct^2\\,dt = \\tfrac{1}{3}ct^3$."), nv(c * T * T / m, U.ms, "That's the acceleration at " + T + " s, not the speed."), nv(2 * c * T / m, U.ms, "That differentiates the force instead of integrating it.")],
        "Impulse from a force function", [`J = \\displaystyle\\int F\\,dt = \\Delta p`, `\\displaystyle\\int_0^{${T}} ${c}t^2\\,dt = mv - 0`, `\\dfrac{${c}}{3}(${T})^3 = (${m})v`, `v = ${q(v, U.ms)}`]); },
    () => { const m = pick([0.15, 0.40, 0.60]), v = pick([20, 25, 30]), t = pick([0.010, 0.020, 0.050]), F = m * v / t;
      return it(`A catcher's mitt stops ${an(sf(m))} ${sf(m)} kg ball moving at ${v} m/s in ${sf(t)} s. What is the magnitude of the average force on the ball?`,
        [nv(F, U.N, OK), nv(m * v * t, U.N, "Multiply by time to get impulse. Divide the impulse by time to get force."), nv(m * v / (2 * t), U.N, "There is no $\\tfrac{1}{2}$: $F_{avg} = \\Delta p/\\Delta t$."), nv(2 * m * v / t, U.N, "The ball stops; it doesn't bounce back, so $\\Delta p = mv$.")],
        "Average force", [`F_{avg}\\Delta t = \\Delta p`, `F_{avg} = \\dfrac{m(0 - v)}{\\Delta t}`, `F_{avg} = -\\dfrac{(${sf(m)})(${v})}{${sf(t)}}`, `|F_{avg}| = ${q(F, U.N)}`]); },
    () => { const a = pick([2, 3, 4]), t = pick([4, 5, 6]), F = 2 * a * t;   // t = 2 or 3 makes two options equal
      return it(`An object's momentum is $p(t) = ${a}t^2$ (kg·m/s, with $t$ in s). What is the net force on it at $t = ${t}$ s?`,
        [nv(F, U.N, OK), nv(a * t * t, U.N, "That's the momentum, not the force."), nv(a * t, U.N, "That divides $p$ by $t$, the average rate since $t = 0$. Take the derivative."), nv(a * t ** 3 / 3, U.N, "That integrates $p$ instead of differentiating it.")],
        "Force from momentum", [`F_{net} = \\dfrac{dp}{dt}`, `F_{net} = ${2 * a}t`, `F_{net} = ${2 * a}(${t})`, `F_{net} = ${q(F, U.N)}`]); },
    () => { const n = pick([4, 5, 10]);
      return it(`An airbag makes a driver's stop take ${n} times as long as hitting the steering wheel would. The driver's speed change is the same. What is $F_{wheel}/F_{airbag}$, the ratio of the average forces?`,
        [nv(n, "", OK), nv(1, "", "The impulse is the same, but the force is not: the same impulse over more time means less force."), nv(1 / n, "", "Upside down: the wheel's force is the larger one."), nv(n * n, "", "Force is inversely proportional to time, not to time squared.")],
        "Same impulse, different times", [`F_{avg}\\Delta t = \\Delta p\\;\\text{(same } \\Delta p\\text{ both ways)}`, `F_{wheel}\\Delta t = F_{airbag}(${n}\\Delta t)`, `\\dfrac{F_{wheel}}{F_{airbag}} = ${n}`]); },
    () => { const R = pick([2, 4, 5]), v = pick([1.5, 2, 3]), F = R * v;
      return it(`Sand drops straight down onto a conveyor belt at ${R} kg/s. The belt moves at a constant ${sf(v)} m/s. What extra force must the motor supply to keep the belt's speed constant?`,
        [nv(F, U.N, OK), nv(0.5 * R * v, U.N, "There's no $\\tfrac{1}{2}$: the belt must give each kilogram of sand $v$ of momentum."), nv(R * v * v, U.N, "That's power-like: force is the rate of change of momentum, $v\\,dm/dt$."), nv(R / v, U.N, "Force is $v\\,dm/dt$, not $(dm/dt)/v$.")],
        "Changing mass", [`F = \\dfrac{dp}{dt}`, `F = m\\dfrac{dv}{dt} + v\\dfrac{dm}{dt}`, `F = 0 + v\\dfrac{dm}{dt}\\;\\text{(} v \\text{ constant)}`, `F = (${sf(v)})(${R})`, `F = ${q(F, U.N)}`]); },
  ]);

  // ---------------- 4.3 Conservation of momentum ----------------
  const mc43 = set("Conservation of Momentum", [
    () => { const m1 = pick([1, 2, 3]), m2 = pick([5, 7]), v1 = pick([3, 4, 6]), v = m1 * v1 / (m1 + m2);   // m2 = m1, 2m1 or 3m1 makes two options equal
      if (!collOK([m1, m2], [v1, 0], [v, v])) return null;
      return it(`${An(m1)} ${m1} kg cart moving at ${v1} m/s collides with ${an(m2)} ${m2} kg cart at rest, and they stick together. What is their speed just after the collision?`,
        [nv(v, U.ms, OK), nv(m1 * v1 / m2, U.ms, "After they stick, both masses move together: divide by $m_1 + m_2$."), nv(v1 / 2, U.ms, "That only works if the masses are equal."), nv(v1 * Math.sqrt(m1 / (m1 + m2)), U.ms, "That conserves kinetic energy, which is not conserved when objects stick.")],
        "Objects that stick", [`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 + 0 = (m_1 + m_2)v_f`, `v_f = \\dfrac{(${m1})(${v1})}{${m1} + ${m2}}`, `v_f = ${q(v, U.ms)}`]); },
    () => { const m = pick([0.5, 1.0, 2.0]), M = pick([4, 5, 8]), v = pick([4, 6, 10]), V = -m * v / M;
      return it(`An object at rest explodes into two pieces. The ${sf(m)} kg piece moves at ${v} m/s in the $+x$ direction. What is the velocity of the ${M} kg piece?`,
        [nv(V, U.ms, OK), nv(-V, U.ms, "The total momentum stays zero, so the pieces move in opposite directions."), nv(-v, U.ms, "Equal and opposite momenta, not equal speeds."), nv(-M * v / m, U.ms, "Upside down: the heavier piece moves more slowly.")],
        "Explosion from rest", [`\\Sigma p_i = \\Sigma p_f`, `0 = m v + M V`, `V = -\\dfrac{m v}{M} = -\\dfrac{(${sf(m)})(${v})}{${M}}`, `V = ${q(V, U.ms)}`]); },
    () => { let m1, m2, v1, v2, vc;   // redraw until the four options differ (e.g. v_cm = 0 would match the last one)
      do { m1 = pick([1, 2]); m2 = pick([3, 4]); v1 = pick([4, 6]); v2 = -pick([1, 2]); vc = (m1 * v1 + m2 * v2) / (m1 + m2); }
      while (new Set([vc, (v1 + v2) / 2, (m1 * v1 - m2 * v2) / (m1 + m2), (m1 * v1 + m2 * v2) / m2].map(x => sf(x))).size < 4);
      return it(`${An(m1)} ${m1} kg cart moves at ${v1} m/s to the right and ${an(m2)} ${m2} kg cart moves at ${-v2} m/s to the left. What is the velocity of the center of mass of the two carts (right is +)?`,
        [nv(vc, U.ms, OK), nv((v1 + v2) / 2, U.ms, "That averages the speeds without weighting by mass."), nv((m1 * v1 - m2 * v2) / (m1 + m2), U.ms, "The left-moving cart's velocity is already negative; subtracting it flips its direction."), nv((m1 * v1 + m2 * v2) / m2, U.ms, "Divide by the total mass.")],
        "Center-of-mass velocity", [`v_{cm} = \\dfrac{\\Sigma m_iv_i}{\\Sigma m_i}`, `v_{cm} = \\dfrac{(${m1})(${v1}) + (${m2})(${v2})}{${m1} + ${m2}}`, `v_{cm} = ${q(vc, U.ms)}`]); },
    () => { const m1 = pick([1000, 1500]), m2 = pick([1200, 2000]), v1 = pick([10, 15]), v2 = pick([10, 12]), M = m1 + m2, vf = Math.hypot(m1 * v1, m2 * v2) / M;
      if (!collOK([m1, m2], [[v1, 0], [0, v2]], [[m1 * v1 / M, m2 * v2 / M], [m1 * v1 / M, m2 * v2 / M]])) return null;
      return it(`${An(m1)} ${m1} kg car heading east at ${v1} m/s collides with ${an(m2)} ${m2} kg car heading north at ${v2} m/s, and they lock together. What is their speed just after the collision?`,
        [nv(vf, U.ms, OK), nv((m1 * v1 + m2 * v2) / M, U.ms, "Momentum is a vector. The east and north parts combine like legs of a right triangle."), nv(Math.hypot(v1, v2), U.ms, "That adds the velocities, not the momenta, and ignores the masses."), nv(Math.abs(m1 * v1 - m2 * v2) / M, U.ms, "That treats the cars as moving head-on, so their momenta subtract. East and north are perpendicular: combine the components with the Pythagorean theorem.")],
        "Momentum in two dimensions", [`\\Sigma\\vec p_i = \\Sigma\\vec p_f`, `x:\\; m_1v_1 = (m_1 + m_2)v_x`, `y:\\; m_2v_2 = (m_1 + m_2)v_y`, `v_f = \\sqrt{v_x^2 + v_y^2}`, `v_f = \\dfrac{\\sqrt{(m_1v_1)^2 + (m_2v_2)^2}}{m_1 + m_2}`, `v_f = \\dfrac{\\sqrt{(${m1 * v1})^2 + (${m2 * v2})^2}}{${M}}`, `v_f = ${q(vf, U.ms)}`]); },
    () => it(`A ball is dropped from rest and speeds up as it falls. Which statement about momentum is correct?`,
        [["The ball's momentum is not conserved, but the momentum of the ball–Earth system is, because gravity is internal to that system.", OK],
         ["The ball's momentum is conserved, because no other object touches it.", "Gravity from Earth is an external force on the ball alone, so the ball's momentum changes."],
         ["Neither momentum is conserved, because the ball speeds up.", "Earth gains an equal and opposite momentum, so the ball–Earth total stays the same."],
         ["The ball–Earth momentum is not conserved, because gravity does work on the ball.", "Work changes energy, not momentum. Momentum changes only from external forces, and gravity is internal here."]],
        "Choosing the system", [`\\Sigma\\vec F_{ext} = \\dfrac{d\\vec p_{sys}}{dt}`, `\\text{Ball alone: } F_{ext} = mg \\neq 0,\\;\\text{so } p \\text{ changes}`, `\\text{Ball + Earth: gravity is internal, so } \\Sigma F_{ext} = 0`]),
    () => { const m = pick([0.5, 1.0]), M = pick([50, 60, 75]), u = pick([8, 10, 12]), V = m * u / M;
      return it(`${An(M)} ${M} kg skater at rest on ice throws ${an(sf(m))} ${sf(m)} kg ball forward at ${u} m/s. Friction is negligible. How fast does the skater move just after the throw?`,
        [nv(V, U.ms, OK), nv(u, U.ms, "The skater gets the same momentum, not the same speed."), nv(m * u / (M + m), U.ms, "The ball and skater move apart, so they don't share a velocity."), nv(Math.sqrt(m / M) * u, U.ms, "That treats the kinetic energies as equal. Use momentum.")],
        "Recoil", [`\\Sigma p_i = \\Sigma p_f`, `0 = mu - MV`, `V = \\dfrac{mu}{M} = \\dfrac{(${sf(m)})(${u})}{${M}}`, `V = ${q(V, U.ms)}`]); },
  ]);

  // ---------------- 4.4 Elastic and inelastic collisions ----------------
  const mc44 = set("Elastic and Inelastic Collisions", [
    () => { const m = pick([1, 2]), M = pick([3, 4, 6]), f = M / (m + M);
      if (!collOK([m, M], [1, 0], [m / (m + M), m / (m + M)])) return null;
      return it(`${An(m)} ${m} kg cart hits ${an(M)} ${M} kg cart at rest and they stick together. What fraction of the original kinetic energy is lost?`,
        [nv(f, "", OK), nv(m / (m + M), "", "That's the fraction that is kept, not lost."), nv(0.5, "", "Half is lost only when the masses are equal."), nv(0, "", "Kinetic energy is not conserved when objects stick.")],
        "Kinetic energy lost", [`\\Sigma p_i = \\Sigma p_f`, `mv = (m + M)v_f`, `v_f = \\dfrac{m}{m + M}v`, `\\dfrac{K_f}{K_i} = \\dfrac{\\tfrac{1}{2}(m + M)v_f^2}{\\tfrac{1}{2}mv^2}`, `\\dfrac{K_f}{K_i} = \\dfrac{m}{m + M}`, `\\text{fraction lost} = 1 - \\dfrac{K_f}{K_i}`, `\\text{fraction lost} = \\dfrac{M}{m + M}`, `\\text{fraction lost} = \\dfrac{${M}}{${m + M}} = ${sf(f)}`]); },
    () => { const m = pick([0.010, 0.020]), M = pick([1.0, 2.0]), h = pick([0.05, 0.10, 0.20]), V = Math.sqrt(2 * G * h), vb = (m + M) / m * V;
      if (!collOK([m, M], [vb, 0], [V, V])) return null;
      return it(`${An(sf(m * 1000))} ${sf(m * 1000)} g bullet embeds in ${an(sf(M))} ${sf(M)} kg block hanging from strings. The block swings up ${sf(h)} m. How fast was the bullet moving?`,
        [nv(vb, U.ms, OK), nv(V, U.ms, "That's the block's speed just after the hit, not the bullet's speed before."), nv(Math.sqrt(2 * G * h * (m + M) / m), U.ms, "That uses energy for the collision, but kinetic energy is lost when the bullet sticks."), nv((m + M) / m * Math.sqrt(G * h), U.ms, "From $\\tfrac{1}{2}V^2 = gh$, $V = \\sqrt{2gh}$.")],
        "Ballistic pendulum", [`\\text{Swing: } K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = (m + M)gh`, `V = \\sqrt{2gh} = \\sqrt{2(10)(${sf(h)})} = ${sf(V)}\\text{ m/s}`, `\\text{Hit: } \\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V`, `v_b = \\dfrac{${sf(m + M)}}{${sf(m)}}(${sf(V)}) = ${q(vb, U.ms)}`]); },
    () => it(`Two carts of equal mass collide elastically on a level track. Cart 1 moves at speed $v$ and Cart 2 is at rest. Which describes the carts just after the collision?`,
        [["Cart 1 stops and Cart 2 moves at $v$.", OK],
         ["Both carts move at $v/2$.", "That's what happens if they stick. Then kinetic energy is lost, so it isn't elastic."],
         ["Cart 1 bounces back at $v$ and Cart 2 stays at rest.", "Then the momentum would change from $mv$ to $-mv$."],
         ["Cart 1 moves at $v/2$ and Cart 2 moves at $v/2\\sqrt{2}$.", "Momentum and kinetic energy can't both be conserved by these speeds."]],
        "Equal-mass elastic collision", [`\\Sigma p_i = \\Sigma p_f`, `mv = mv_1 + mv_2`, `K_i = K_f`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}mv_2^2`, `v_1 + v_2 = v`, `v_1^2 + v_2^2 = v^2`, `2v_1v_2 = 0\\;\\text{(square the first, subtract the second)}`, `v_1 = 0\\;\\text{(Cart 1 can't pass through Cart 2)}`, `v_2 = v`]),
    () => { // Carts A (rear) and B (front, at rest). Redraw until the outcome is possible: K_f ≤ K_i and A doesn't pass through B.
      let m, M, v, vA, vB;
      const el = Math.random() < 0.4;
      do {
        m = pick([1, 2, 3]); M = pick([1, 2, 3, 4]); v = pick([4, 6, 8]);
        if (el) { vA = (m - M) / (m + M) * v; vB = 2 * m / (m + M) * v; }
        else { vB = pick([1.2, 1.3, 1.4, 1.5, 1.6]) * m * v / (m + M); vA = (m * v - M * vB) / m; }   // v_B between sticking (×1) and elastic (×2)
      } while (!collOK([m, M], [v, 0], [vA, vB]) || Math.abs(vA) < 1e-9 || Math.abs(vA - vB) < 1e-9 || (!el && Math.abs(0.5 * m * vA * vA + 0.5 * M * vB * vB - 0.5 * m * v * v) < 0.05 * m * v * v));
      const Ki = 0.5 * m * v * v, Kf = 0.5 * m * vA * vA + 0.5 * M * vB * vB, dirA = vA > 0 ? "forward" : "backward";
      return it(`Cart A (${m} kg) moving at ${v} m/s hits cart B (${M} kg), which is at rest. Afterward cart A moves ${dirA} at ${sf(Math.abs(vA))} m/s and cart B moves forward at ${sf(vB)} m/s. Is the collision elastic?`,
        [[el ? "Yes, because the total kinetic energy is the same before and after." : `No, because the total kinetic energy drops from ${sf(Ki)} J to ${sf(Kf)} J.`, OK],
         [el ? `No, because cart A ${vA > 0 ? "slowed down" : "reversed direction"}.` : "Yes, because momentum is conserved.", el ? `Cart A ${vA > 0 ? "slowing down" : "bouncing back"} is fine. Compare the total kinetic energy before and after.` : "Momentum is conserved in every collision. Elastic means kinetic energy is conserved too."],
         [el ? "No, because momentum is not conserved." : "Yes, because the carts did not stick together.", el ? `Check: $(${m})(${v}) = (${m})(${sf(vA)}) + (${M})(${sf(vB)})$, so momentum is conserved.` : "Not sticking doesn't make it elastic. Some kinetic energy can still be lost."],
         ["It can't be decided without the collision time.", "The time doesn't matter. Compare kinetic energy before and after."]],
        "Classify a collision", [`K = \\tfrac{1}{2}mv^2`, `K_i = \\tfrac{1}{2}(${m})(${v})^2 = ${sf(Ki)}\\text{ J}`, `K_f = \\tfrac{1}{2}(${m})(${sf(vA)})^2 + \\tfrac{1}{2}(${M})(${sf(vB)})^2 = ${sf(Kf)}\\text{ J}`, el ? `K_i = K_f\\;\\text{(elastic)}` : `K_f < K_i\\;\\text{(inelastic)}`]); },
    () => { const m = pick([1, 2]), M = pick([3, 4, 6]), v = pick([3, 4, 6]), V = 2 * m * v / (m + M);
      if (!collOK([m, M], [v, 0], [(m - M) / (m + M) * v, V])) return null;
      return it(`${An(m)} ${m} kg ball at ${v} m/s collides elastically and head-on with ${an(M)} ${M} kg ball at rest. How fast does the ${M} kg ball move afterward?`,
        [nv(V, U.ms, OK), nv(m * v / (m + M), U.ms, "That's the speed if they stick. In an elastic collision the target gets twice this."), nv(m * v / M, U.ms, "That assumes the first ball stops, which only happens for equal masses."), nv(v, U.ms, "The target moves at $v$ only if the masses are equal.")],
        "Elastic collision, target at rest", [`\\Sigma p_i = \\Sigma p_f`, `mv = mv_1 + MV`, `K_i = K_f`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}MV^2`, `v + v_1 = V\\;\\text{(divide the factored energy equation by the momentum equation)}`, `mv = m(V - v) + MV`, `V = \\dfrac{2m}{m + M}v = \\dfrac{2(${m})}{${m + M}}(${v})`, `V = ${q(V, U.ms)}`]); },
    () => { const m = pick([0.010, 0.020]), M = pick([0.99, 1.98]), k = pick([400, 800]), v = pick([200, 300]), V = m * v / (m + M), x = V * Math.sqrt((m + M) / k);
      if (!collOK([m, M], [v, 0], [V, V])) return null;
      return it(`${An(sf(m * 1000))} ${sf(m * 1000)} g bullet at ${v} m/s embeds in ${an(sf(M))} ${sf(M)} kg block resting on a table with negligible friction, against a spring ($k = ${k}$ N/m). How far is the spring compressed?`,
        [nv(x, U.m, OK), nv(v * Math.sqrt(m / k), U.m, "That puts all of the bullet's kinetic energy into the spring, but energy is lost when it embeds."), nv(V, U.m, "That's the block's speed just after the hit, not a distance."), nv(V * Math.sqrt((m + M) / (2 * k)), U.m, "The spring's energy is $\\tfrac{1}{2}kx^2$, not $kx^2$.")],
        "Collision, then spring", [`\\text{Hit: } \\Sigma p_i = \\Sigma p_f`, `mv = (m + M)V`, `V = \\dfrac{(${sf(m)})(${v})}{${sf(m + M)}} = ${sf(V)}\\text{ m/s}`, `\\text{Spring: } K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = \\tfrac{1}{2}kx^2`, `x = V\\sqrt{\\dfrac{m + M}{k}} = (${sf(V)})\\sqrt{\\dfrac{${sf(m + M)}}{${k}}}`, `x = ${q(x, U.m)}`]); },
  ]);

  Object.assign(window.APC_PRACTICE4, { mc41, mc43, mc44 });
})();
