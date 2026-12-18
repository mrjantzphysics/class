// AP Physics C Unit 4 online practice: AP-style multiple choice (Riley 12-18), one mix per section.
// New items written for online practice (NOT the test-only MC bank, never official practice-exam items).
// Each problem gives one random item (Riley 12-18: one question per page). Numbers change every time; every wrong choice is a named mistake,
// and every solution starts from a fundamental equation (Riley 12-18).
(function () {
  const H = window.APC_PRACTICE4 && window.APC_PRACTICE4._h;
  if (!H) return;
  const { sf, S, pick, shuffle, U, q, L, G } = H;
  const $ = s => `$${s}$`;
  const mcq = (ask, opts) => {
    let a = opts.map((o, k) => ({ h: o[0], w: o[1], v: o[2], k }));
    a = a.every(o => typeof o.v === "number") ? a.sort((x, y) => x.v - y.v) : shuffle(a);
    return { type: "choice", ask, options: a.map(o => o.h), answer: a.findIndex(o => o.k === 0), why: a.map(o => o.w) };
  };
  const distinct = opts => new Set(opts.map(o => o[0])).size === opts.length;
  const it = (ask, opts, head, lines) => ({ ask, opts, head, lines });
  const set = (title, pool) => () => {
    const items = shuffle(pool).slice(0, 1).map(f => { for (let t = 0; t < 30; t++) { const r = f(); if (distinct(r.opts)) return r; } return f(); });
    return { title: `AP-Style Multiple Choice: ${title}`, intro: `Choose the best answer. Use $g = 10$ m/s².`,
      parts: items.map(x => mcq(x.ask, x.opts)), steps: items.flatMap((x, j) => [S.part(j, x.head), L(x.lines)]) };
  };
  const nv = (v, u, why) => [$(q(v, u)), why, v];
  const OK = "Correct.";

  // ---------------- 4.1–4.2 Momentum and impulse ----------------
  const mc41 = set("Momentum and Impulse", [
    () => { const m = pick([0.15, 0.20, 0.50]), v1 = pick([10, 12, 15]), v2 = pick([6, 8]), J = m * (v1 + v2);
      return it(`A ${sf(m)} kg ball moving at ${v1} m/s hits a wall head-on and bounces straight back at ${v2} m/s. What is the magnitude of the impulse the wall exerts on the ball?`,
        [nv(J, U.Ns, OK), nv(m * (v1 - v2), U.Ns, "The ball reverses direction, so one velocity is negative: $\\Delta v = v_2 - (-v_1)$."), nv(m * v1, U.Ns, "That's the impulse to stop the ball. It also has to send it back."), nv(2 * m * v1, U.Ns, "That assumes it bounces back at the same speed.")],
        "Impulse in a bounce", [`J = \\Delta p = mv_f - mv_i\\;\\text{(away from the wall is +)}`, `J = (${sf(m)})(${v2}) - (${sf(m)})(-${v1})`, `J = ${q(J, U.Ns)}`]); },
    () => { const c = pick([2, 3, 6]), T = pick([2, 3]), m = pick([1, 2, 3]), v = c * T ** 3 / (3 * m);
      return it(`A net force $F = ct^2$, with $c = ${c}$ N/s², acts on a ${m} kg cart that starts at rest. What is the cart's speed at $t = ${T}$ s?`,
        [nv(v, U.ms, OK), nv(c * T ** 3 / m, U.ms, "That uses the force at " + T + " s for the whole time. Integrate: $\\int ct^2\\,dt = \\tfrac{1}{3}ct^3$."), nv(c * T * T / m, U.ms, "That's the acceleration at " + T + " s, not the speed."), nv(2 * c * T / m, U.ms, "That differentiates the force instead of integrating it.")],
        "Impulse from a force function", [`J = \\displaystyle\\int F\\,dt = \\Delta p`, `\\displaystyle\\int_0^{${T}} ${c}t^2\\,dt = mv - 0`, `\\dfrac{${c}}{3}(${T})^3 = (${m})v`, `v = ${q(v, U.ms)}`]); },
    () => { const m = pick([0.15, 0.40, 0.60]), v = pick([20, 25, 30]), t = pick([0.010, 0.020, 0.050]), F = m * v / t;
      return it(`A catcher's mitt stops a ${sf(m)} kg ball moving at ${v} m/s in ${sf(t)} s. What is the magnitude of the average force on the ball?`,
        [nv(F, U.N, OK), nv(m * v * t, U.N, "Multiply by time to get impulse. Divide the impulse by time to get force."), nv(m * v / (2 * t), U.N, "There is no $\\tfrac{1}{2}$: $F_{avg} = \\Delta p/\\Delta t$."), nv(2 * m * v / t, U.N, "The ball stops; it doesn't bounce back, so $\\Delta p = mv$.")],
        "Average force", [`F_{avg}\\Delta t = \\Delta p`, `F_{avg} = \\dfrac{m(0 - v)}{\\Delta t} = -\\dfrac{(${sf(m)})(${v})}{${sf(t)}}`, `|F_{avg}| = ${q(F, U.N)}`]); },
    () => { const a = pick([2, 3, 4]), t = pick([2, 3, 5]), F = 2 * a * t;
      return it(`An object's momentum is $p(t) = ${a}t^2$ (kg·m/s, with $t$ in s). What is the net force on it at $t = ${t}$ s?`,
        [nv(F, U.N, OK), nv(a * t * t, U.N, "That's the momentum, not the force."), nv(a * t, U.N, "That divides $p$ by $t$, the average rate since $t = 0$. Take the derivative."), nv(a * t ** 3 / 3, U.N, "That integrates $p$ instead of differentiating it.")],
        "Force from momentum", [`F_{net} = \\dfrac{dp}{dt}`, `F_{net} = ${2 * a}t`, `F_{net} = ${2 * a}(${t})`, `F_{net} = ${q(F, U.N)}`]); },
    () => { const n = pick([4, 5, 10]);
      return it(`An airbag makes a driver's stop take ${n} times as long as hitting the steering wheel would. The driver's speed change is the same. What is $F_{wheel}/F_{airbag}$, the ratio of the average forces?`,
        [nv(n, "", OK), nv(1, "The impulse is the same, but the force is not: the same impulse over more time means less force."), nv(1 / n, "Upside down: the wheel's force is the larger one."), nv(n * n, "Force is inversely proportional to time, not to time squared.")],
        "Same impulse, different times", [`F_{avg}\\Delta t = \\Delta p\\;\\text{(same } \\Delta p\\text{ both ways)}`, `F_{wheel}\\Delta t = F_{airbag}(${n}\\Delta t)`, `\\dfrac{F_{wheel}}{F_{airbag}} = ${n}`]); },
    () => { const R = pick([2, 4, 5]), v = pick([1.5, 2, 3]), F = R * v;
      return it(`Sand drops straight down onto a conveyor belt at ${R} kg/s. The belt moves at a constant ${sf(v)} m/s. What extra force must the motor supply to keep the belt's speed constant?`,
        [nv(F, U.N, OK), nv(0.5 * R * v, U.N, "There's no $\\tfrac{1}{2}$: the belt must give each kilogram of sand $v$ of momentum."), nv(R * v * v, U.N, "That's power-like: force is the rate of change of momentum, $v\\,dm/dt$."), nv(R / v, U.N, "Force is $v\\,dm/dt$, not $(dm/dt)/v$.")],
        "Changing mass", [`F = \\dfrac{dp}{dt} = \\dfrac{d(mv)}{dt}`, `F = v\\dfrac{dm}{dt}\\;\\text{(} v \\text{ constant)}`, `F = (${sf(v)})(${R})`, `F = ${q(F, U.N)}`]); },
  ]);

  // ---------------- 4.3 Conservation of momentum ----------------
  const mc43 = set("Conservation of Momentum", [
    () => { const m1 = pick([1, 2, 3]), m2 = pick([2, 3, 4]), v1 = pick([3, 4, 6]), v = m1 * v1 / (m1 + m2);
      return it(`A ${m1} kg cart moving at ${v1} m/s collides with a ${m2} kg cart at rest, and they stick together. What is their speed just after the collision?`,
        [nv(v, U.ms, OK), nv(m1 * v1 / m2, U.ms, "After they stick, both masses move together: divide by $m_1 + m_2$."), nv(v1 / 2, U.ms, "That only works if the masses are equal."), nv(v1 * Math.sqrt(m1 / (m1 + m2)), U.ms, "That conserves kinetic energy, which is not conserved when objects stick.")],
        "Objects that stick", [`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 + 0 = (m_1 + m_2)v_f`, `v_f = \\dfrac{(${m1})(${v1})}{${m1} + ${m2}}`, `v_f = ${q(v, U.ms)}`]); },
    () => { const m = pick([0.5, 1.0, 2.0]), M = pick([4, 5, 8]), v = pick([4, 6, 10]), V = -m * v / M;
      return it(`An object at rest explodes into two pieces. The ${sf(m)} kg piece moves at ${v} m/s in the $+x$ direction. What is the velocity of the ${M} kg piece?`,
        [nv(V, U.ms, OK), nv(-V, U.ms, "The total momentum stays zero, so the pieces move in opposite directions."), nv(-v, U.ms, "Equal and opposite momenta, not equal speeds."), nv(-M * v / m, U.ms, "Upside down: the heavier piece moves more slowly.")],
        "Explosion from rest", [`\\Sigma p_i = \\Sigma p_f`, `0 = m v + M V`, `V = -\\dfrac{m v}{M} = -\\dfrac{(${sf(m)})(${v})}{${M}}`, `V = ${q(V, U.ms)}`]); },
    () => { const m1 = pick([1, 2]), m2 = pick([3, 4]), v1 = pick([4, 6]), v2 = -pick([1, 2]), vc = (m1 * v1 + m2 * v2) / (m1 + m2);
      return it(`A ${m1} kg cart moves at ${v1} m/s to the right and a ${m2} kg cart moves at ${-v2} m/s to the left. What is the velocity of the center of mass of the two carts (right is +)?`,
        [nv(vc, U.ms, OK), nv((v1 + v2) / 2, U.ms, "That averages the speeds without weighting by mass."), nv((m1 * v1 - m2 * v2) / (m1 + m2), U.ms, "The left-moving cart's velocity is already negative; subtracting it flips its direction."), nv((m1 * v1 + m2 * v2) / m2, U.ms, "Divide by the total mass.")],
        "Center-of-mass velocity", [`v_{cm} = \\dfrac{\\Sigma m_iv_i}{\\Sigma m_i}`, `v_{cm} = \\dfrac{(${m1})(${v1}) + (${m2})(${v2})}{${m1} + ${m2}}`, `v_{cm} = ${q(vc, U.ms)}`]); },
    () => { const m1 = pick([1000, 1500]), m2 = pick([1200, 2000]), v1 = pick([10, 15]), v2 = pick([10, 12]), M = m1 + m2, vf = Math.hypot(m1 * v1, m2 * v2) / M;
      return it(`A ${m1} kg car heading east at ${v1} m/s collides with a ${m2} kg car heading north at ${v2} m/s, and they lock together. What is their speed just after the collision?`,
        [nv(vf, U.ms, OK), nv((m1 * v1 + m2 * v2) / M, U.ms, "Momentum is a vector. The east and north parts combine like legs of a right triangle."), nv(Math.hypot(v1, v2), U.ms, "That adds the velocities, not the momenta, and ignores the masses."), nv((m1 * v1 + m2 * v2) / M / Math.SQRT2, U.ms, "Find each component of momentum, then use the Pythagorean theorem.")],
        "Momentum in two dimensions", [`\\Sigma\\vec p_i = \\Sigma\\vec p_f`, `x:\\; m_1v_1 = Mv_x,\\quad y:\\; m_2v_2 = Mv_y`, `v_f = \\dfrac{\\sqrt{(m_1v_1)^2 + (m_2v_2)^2}}{m_1 + m_2}`, `v_f = \\dfrac{\\sqrt{(${m1 * v1})^2 + (${m2 * v2})^2}}{${M}}`, `v_f = ${q(vf, U.ms)}`]); },
    () => it(`A ball is dropped from rest and speeds up as it falls. Which statement about momentum is correct?`,
        [["The ball's momentum is not conserved, but the momentum of the ball–Earth system is, because gravity is internal to that system.", OK],
         ["The ball's momentum is conserved, because no other object touches it.", "Gravity from Earth is an external force on the ball alone, so the ball's momentum changes."],
         ["Neither momentum is conserved, because the ball speeds up.", "Earth gains an equal and opposite momentum, so the ball–Earth total stays the same."],
         ["The ball–Earth momentum is not conserved, because gravity does work on the ball.", "Work changes energy, not momentum. Momentum changes only from external forces, and gravity is internal here."]],
        "Choosing the system", [`\\Sigma\\vec F_{ext} = \\dfrac{d\\vec p_{sys}}{dt}`, `\\text{Ball alone: } F_{ext} = mg \\neq 0,\\;\\text{so } p \\text{ changes}`, `\\text{Ball + Earth: gravity is internal, so } \\Sigma F_{ext} = 0`]),
    () => { const m = pick([0.5, 1.0]), M = pick([50, 60, 75]), u = pick([8, 10, 12]), V = m * u / M;
      return it(`A ${M} kg skater at rest on ice throws a ${sf(m)} kg ball forward at ${u} m/s. Friction is negligible. How fast does the skater move just after the throw?`,
        [nv(V, U.ms, OK), nv(u, U.ms, "The skater gets the same momentum, not the same speed."), nv(m * u / (M + m), U.ms, "The ball and skater move apart, so they don't share a velocity."), nv(Math.sqrt(m / M) * u, U.ms, "That treats the kinetic energies as equal. Use momentum.")],
        "Recoil", [`\\Sigma p_i = \\Sigma p_f`, `0 = mu - MV`, `V = \\dfrac{mu}{M} = \\dfrac{(${sf(m)})(${u})}{${M}}`, `V = ${q(V, U.ms)}`]); },
  ]);

  // ---------------- 4.4 Elastic and inelastic collisions ----------------
  const mc44 = set("Elastic and Inelastic Collisions", [
    () => { const m = pick([1, 2]), M = pick([3, 4, 6]), f = M / (m + M);
      return it(`A ${m} kg cart hits a ${M} kg cart at rest and they stick together. What fraction of the original kinetic energy is lost?`,
        [nv(f, "", OK), nv(m / (m + M), "That's the fraction that is kept, not lost."), nv(0.5, "Half is lost only when the masses are equal."), nv(0, "Kinetic energy is not conserved when objects stick.")],
        "Kinetic energy lost", [`\\Sigma p_i = \\Sigma p_f:\\; mv = (m + M)v_f`, `v_f = \\dfrac{m}{m + M}v`, `\\dfrac{K_f}{K_i} = \\dfrac{\\tfrac{1}{2}(m + M)v_f^2}{\\tfrac{1}{2}mv^2} = \\dfrac{m}{m + M}`, `\\text{fraction lost} = 1 - \\dfrac{m}{m + M} = \\dfrac{M}{m + M} = ${sf(f)}`]); },
    () => { const m = pick([0.010, 0.020]), M = pick([1.0, 2.0]), h = pick([0.05, 0.10, 0.20]), V = Math.sqrt(2 * G * h), vb = (m + M) / m * V;
      return it(`A ${sf(m * 1000)} g bullet embeds in a ${sf(M)} kg block hanging from strings. The block swings up ${sf(h)} m. How fast was the bullet moving?`,
        [nv(vb, U.ms, OK), nv(V, U.ms, "That's the block's speed just after the hit, not the bullet's speed before."), nv(Math.sqrt(2 * G * h * (m + M) / m), U.ms, "That uses energy for the collision, but kinetic energy is lost when the bullet sticks."), nv((m + M) / m * Math.sqrt(G * h), U.ms, "From $\\tfrac{1}{2}V^2 = gh$, $V = \\sqrt{2gh}$.")],
        "Ballistic pendulum", [`\\text{Swing: } K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = (m + M)gh\\;\\text{so}\\; V = \\sqrt{2gh} = ${sf(V)}\\text{ m/s}`, `\\text{Hit: } \\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V`, `v_b = \\dfrac{${sf(m + M)}}{${sf(m)}}(${sf(V)}) = ${q(vb, U.ms)}`]); },
    () => it(`Two carts of equal mass collide elastically on a level track. Cart 1 moves at speed $v$ and Cart 2 is at rest. Which describes the carts just after the collision?`,
        [["Cart 1 stops and Cart 2 moves at $v$.", OK],
         ["Both carts move at $v/2$.", "That's what happens if they stick. Then kinetic energy is lost, so it isn't elastic."],
         ["Cart 1 bounces back at $v$ and Cart 2 stays at rest.", "Then the momentum would change from $mv$ to $-mv$."],
         ["Cart 1 moves at $v/2$ and Cart 2 moves at $v/2\\sqrt{2}$.", "Momentum and kinetic energy can't both be conserved by these speeds."]],
        "Equal-mass elastic collision", [`\\Sigma p_i = \\Sigma p_f:\\; mv = mv_1 + mv_2`, `K_i = K_f:\\; \\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}mv_2^2`, `v_1 + v_2 = v,\\;\\; v_1^2 + v_2^2 = v^2`, `v_1 = 0,\\;\\; v_2 = v`]),
    () => { const m = pick([1, 2]), v = pick([4, 6]), v1 = pick([1, 2]) * (v === 4 ? 0.5 : 1), M = pick([2, 3]), v2 = m * (v - v1) / M, Ki = 0.5 * m * v * v, Kf = 0.5 * m * v1 * v1 + 0.5 * M * v2 * v2, el = Math.abs(Ki - Kf) < 1e-6;
      return it(`A ${m} kg cart at ${v} m/s hits a ${M} kg cart at rest. Afterward the ${m} kg cart moves forward at ${sf(v1)} m/s and the ${M} kg cart at ${sf(v2)} m/s. Is the collision elastic?`,
        [[el ? "Yes, because the total kinetic energy is the same before and after." : `No, because the total kinetic energy drops from ${sf(Ki)} J to ${sf(Kf)} J.`, OK],
         [el ? `No, because the ${m} kg cart slowed down.` : "Yes, because momentum is conserved.", el ? "One cart slowing is fine. Compare the total kinetic energy." : "Momentum is conserved in every collision. Elastic means kinetic energy is conserved too."],
         [el ? "No, because momentum is not conserved." : "Yes, because the carts did not stick together.", el ? `Check: $(${m})(${v}) = (${m})(${sf(v1)}) + (${M})(${sf(v2)})$, so momentum is conserved.` : "Not sticking doesn't make it elastic. Some kinetic energy can still be lost."],
         [el ? "It can't be decided without the collision time." : "It can't be decided without the collision time.", "The time doesn't matter. Compare kinetic energy before and after."]],
        "Classify a collision", [`K = \\tfrac{1}{2}mv^2`, `K_i = \\tfrac{1}{2}(${m})(${v})^2 = ${sf(Ki)}\\text{ J}`, `K_f = \\tfrac{1}{2}(${m})(${sf(v1)})^2 + \\tfrac{1}{2}(${M})(${sf(v2)})^2 = ${sf(Kf)}\\text{ J}`, el ? `K_i = K_f\\;\\text{(elastic)}` : `K_f < K_i\\;\\text{(inelastic)}`]); },
    () => { const m = pick([1, 2]), M = pick([3, 4, 6]), v = pick([3, 4, 6]), V = 2 * m * v / (m + M);
      return it(`A ${m} kg ball at ${v} m/s collides elastically and head-on with a ${M} kg ball at rest. How fast does the ${M} kg ball move afterward?`,
        [nv(V, U.ms, OK), nv(m * v / (m + M), U.ms, "That's the speed if they stick. In an elastic collision the target gets twice this."), nv(m * v / M, U.ms, "That assumes the first ball stops, which only happens for equal masses."), nv(v, U.ms, "The target moves at $v$ only if the masses are equal.")],
        "Elastic collision, target at rest", [`\\Sigma p_i = \\Sigma p_f:\\; mv = mv_1 + MV`, `\\text{Elastic: } V - v_1 = v\\;\\text{(relative speed reverses)}`, `mv = m(V - v) + MV`, `V = \\dfrac{2m}{m + M}v = \\dfrac{2(${m})}{${m + M}}(${v})`, `V = ${q(V, U.ms)}`]); },
    () => { const m = pick([0.010, 0.020]), M = pick([0.99, 1.98]), k = pick([400, 800]), v = pick([200, 300]), V = m * v / (m + M), x = V * Math.sqrt((m + M) / k);
      return it(`A ${sf(m * 1000)} g bullet at ${v} m/s embeds in a ${sf(M)} kg block resting on a table with negligible friction, against a spring ($k = ${k}$ N/m). How far is the spring compressed?`,
        [nv(x, U.m, OK), nv(v * Math.sqrt(m / k), U.m, "That puts all of the bullet's kinetic energy into the spring, but energy is lost when it embeds."), nv(V, U.m, "That's the block's speed just after the hit, not a distance."), nv(V * Math.sqrt(M / k), U.m, "After the bullet embeds, the moving mass is $m + M$.")],
        "Collision, then spring", [`\\text{Hit: } \\Sigma p_i = \\Sigma p_f`, `mv = (m + M)V\\;\\text{so}\\; V = ${sf(V)}\\text{ m/s}`, `\\text{Spring: } K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = \\tfrac{1}{2}kx^2`, `x = V\\sqrt{\\dfrac{m + M}{k}} = ${q(x, U.m)}`]); },
  ]);

  Object.assign(window.APC_PRACTICE4, { mc41, mc43, mc44 });
})();
