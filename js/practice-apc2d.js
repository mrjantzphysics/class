// AP Physics C Unit 2 online practice: AP-style multiple choice (Riley 12-18), one mix per section.
// New items written for online practice (NOT the test-only MC bank, never official practice-exam items).
// One random item per page (Riley 12-18). Numbers change every time; every wrong choice is a named mistake,
// and every solution starts from a fundamental equation (Riley 12-18).
(function () {
  const H = window.APC_PRACTICE3 && window.APC_PRACTICE3._h;
  if (!H) return;
  const { sf, S, pick, shuffle, U, q, L, G, cosd, sind, D2R } = H;
  const $ = s => `$${s}$`;
  const mcq = (ask, opts) => {
    let a = opts.map((o, k) => ({ h: o[0], w: o[1], v: o[2], k }));
    a = a.every(o => typeof o.v === "number") ? a.sort((x, y) => x.v - y.v) : shuffle(a);
    return { type: "choice", ask, options: a.map(o => o.h), answer: a.findIndex(o => o.k === 0), why: a.map(o => o.w) };
  };
  const distinct = opts => new Set(opts.map(o => o[0])).size === opts.length;   // compares the formatted options
  const it = (ask, opts, head, lines) => ({ ask, opts, head, lines });
  const say = t => ({ say: t });   // a worded step between math blocks inside an item's lines
  const body = lines => { const out = []; let buf = [];
    for (const l of lines) { if (typeof l === "string") buf.push(l); else { if (buf.length) out.push(L(buf)); buf = []; out.push(S.say(l.say)); } }
    if (buf.length) out.push(L(buf)); return out; };
  // One item per page. Never returns an item with two identical options: redraw, and move on to the next template
  // if one keeps failing (the templates are written so this shouldn't happen at all).
  const set = (title, pool) => () => {
    let x = null;
    for (let round = 0; !x; round++) {
      if (round > 50) throw new Error(`MC set "${title}": no draw with distinct options`);
      for (const f of shuffle(pool)) { for (let t = 0; t < 20; t++) { const r = f(); if (distinct(r.opts)) { x = r; break; } } if (x) break; }
    }
    return { title: `AP-Style Multiple Choice: ${title}`, intro: `Choose the best answer. Use $g = 10$ m/s².`,
      parts: [mcq(x.ask, x.opts)], steps: [S.part(0, x.head), ...body(x.lines)] };
  };
  const an = n => /^(8|11|18|80|8\d|800|8\d\d)(\D|$)/.test(String(n)) ? "an" : "a";
  const nv = (v, u, why) => [$(q(v, u)), why, v];
  const tv = (html, why) => [html, why];
  const OK = "Correct.";

  // ---------------- 2.1–2.3 Systems, forces, third law ----------------
  const mc21 = set("Systems, Forces, and Newton's Third Law", [
    () => { const m1 = pick([1, 2, 3]), m2 = pick([4, 5, 6]), Lr = pick([0.6, 0.8, 1.2]), x = m2 * Lr / (m1 + m2);
      return it(`A light rod of length ${sf(Lr)} m has a ${m1} kg mass at its left end ($x = 0$) and a ${m2} kg mass at its right end. Where is the center of mass?`,
        [nv(x, U.m, OK), nv(Lr / 2, U.m, "That is the middle of the rod. The center of mass is closer to the heavier mass."), nv(m1 * Lr / (m1 + m2), U.m, "That puts the weighting on the wrong mass: $x_{cm} = \\Sigma m_ix_i/\\Sigma m_i$ and the left mass sits at $x = 0$."), nv(m2 * Lr / m1, U.m, "Divide by the total mass, not one mass.")],
        "Center of mass", [`x_{cm} = \\dfrac{\\Sigma m_ix_i}{\\Sigma m_i}`, `x_{cm} = \\dfrac{(${m1})(0) + (${m2})(${sf(Lr)})}{${m1} + ${m2}}`, `x_{cm} = ${q(x, U.m)}`]); },
    () => { const m1 = pick([2, 3, 4]), m2 = pick([5, 6, 8]), F = pick([12, 24, 30]), a = F / (m1 + m2);   // m1 = m2 would make three options equal
      return it(`Block 1 (${m1} kg) and block 2 (${m2} kg) sit side by side on a floor with negligible friction. A ${F} N horizontal force pushes block 1, which pushes block 2. What is the force of block 1 on block 2?`,
        [nv(m2 * a, U.N, OK), nv(F, U.N, "Block 1 needs part of the push for its own acceleration."), nv(m1 * a, U.N, "That is the net force on block 1, not the force on block 2."), nv(F / 2, U.N, "The push is not split evenly; it depends on the masses.")],
        "Contact force", [`\\Sigma F_x = (m_1 + m_2)a`, `a = \\dfrac{${F}}{${m1 + m2}} = ${q(a, U.ms2)}`, `\\Sigma F_{x,2} = m_2a`, `F_{1\\text{ on }2} = (${m2})(${sf(a)}) = ${q(m2 * a, U.N)}`]); },
    () => { const mr = pick([1, 2]), mb = pick([4, 5, 8]);
      return it(`${an(mb) === "an" ? "An" : "A"} ${mb} kg block hangs at rest from the bottom of a ${mr} kg uniform rope. What is the tension at the top of the rope?`,
        [nv((mr + mb) * G, U.N, OK), nv(mb * G, U.N, "That is the tension at the bottom. The top also holds up the rope."), nv((mb + mr / 2) * G, U.N, "That is the tension at the rope's midpoint."), nv(mr * G, U.N, "The top of the rope holds the block too.")],
        "Rope with mass", [`\\Sigma F_y = 0\\;\\text{(rope and block at rest)}`, `T_{top} - (m_r + m_b)g = 0`, `T_{top} = (${mr + mb})(10) = ${q((mr + mb) * G, U.N)}`]); },
    () => { const m1 = pick([60, 70, 80]), m2 = pick([200, 300, 400]), a2 = pick([0.2, 0.3, 0.5]), a1 = m2 * a2 / m1;
      return it(`In space, ${an(m1)} ${m1} kg astronaut pushes a ${m2} kg crate. During the push the crate's acceleration is ${sf(a2)} m/s². What is the magnitude of the astronaut's acceleration?`,
        [nv(a1, U.ms2, OK), nv(a2, U.ms2, "The forces are equal, not the accelerations."), nv(m1 * a2 / m2, U.ms2, "The lighter astronaut gets the larger acceleration."), nv(a1 + a2, U.ms2, "That adds the two accelerations; each object has its own.")],
        "Third-law pair", [`F_{A\\text{ on }C} = F_{C\\text{ on }A}`, `\\Sigma F = ma`, `m_Aa_A = m_Ca_C`, `a_A = \\dfrac{(${m2})(${sf(a2)})}{${m1}} = ${q(a1, U.ms2)}`]); },
    () => it(`A small car collides with a large, heavy truck. Which statement about the forces during the collision is correct?`,
        [tv("The car and the truck exert forces of equal magnitude on each other.", OK), tv("The truck exerts a larger force because it has more mass.", "More mass means less acceleration, not more force. Third-law pairs are always equal."), tv("The car exerts a larger force because it accelerates more.", "The car accelerates more because it has less mass, not because the force is larger."), tv("The forces are equal only if both vehicles have the same speed.", "Third-law pairs are equal whatever the speeds or masses.")],
        "Newton's third law", [`\\vec F_{car\\text{ on }truck} = -\\vec F_{truck\\text{ on }car}`]),
    () => { const m = pick([50, 60, 70]), M = pick([150, 200, 250]), d = pick([3, 4, 6]), x = m * d / (m + M);
      return it(`A ${m} kg person walks ${d} m toward the front of a ${M} kg raft floating at rest. Ignore water resistance. How far does the raft move relative to the water?`,
        [nv(x, U.m, OK), nv(m * d / M, U.m, "The person moves $d - x$ relative to the water, not $d$."), nv(M * d / (m + M), U.m, "That is how far the person moves relative to the water."), nv(d, U.m, "The raft moves less than the person because it has more mass.")],
        "Center of mass stays put", [`\\Delta x_{cm} = 0\\;\\text{(no external horizontal force)}`, `m(d - x) - Mx = 0`, `x = \\dfrac{md}{m + M} = \\dfrac{(${m})(${d})}{${m + M}}`, `x = ${q(x, U.m)}`]); },
  ]);

  // ---------------- 2.4–2.5 First and second laws ----------------
  const mc24 = set("Newton's First and Second Laws", [
    () => { const m = pick([4, 6, 10]), th = pick([30, 37, 53]), T = m * G / (2 * sind(th));
      return it(`A ${m} kg sign hangs at rest from two cables. Each cable makes a ${th}° angle with the horizontal. What is the tension in each cable?`,
        [nv(T, U.N, OK), nv(m * G / (2 * cosd(th)), U.N, "That used $\\cos\\theta$. With the angle from the horizontal, the vertical part is $T\\sin\\theta$."), nv(m * G / 2, U.N, "Only the vertical components hold up the sign."), nv(m * G / sind(th), U.N, "Two cables share the weight.")],
        "Balanced forces", [`\\Sigma F_y = 2T\\sin\\theta - mg = 0`, `T = \\dfrac{mg}{2\\sin\\theta} = \\dfrac{(${m})(10)}{2\\sin ${th}^\\circ}`, `T = ${q(T, U.N)}`]); },
    () => { const m = pick([50, 60, 70]), a = pick([1.5, 2, 2.5]), up = pick([true, false]), FN = m * (G + (up ? a : -a));
      return it(`A ${m} kg student stands on a scale in an elevator that is moving ${up ? "down and slowing" : "up and slowing"} at ${sf(a)} m/s². What does the scale read?`,
        [nv(FN, U.N, OK), nv(m * (G + (up ? -a : a)), U.N, "Check the direction of the acceleration: slowing means $a$ points opposite the velocity."), nv(m * G, U.N, "The scale reads $mg$ only when the acceleration is zero."), nv(m * a, U.N, "That is the net force, not the normal force.")],
        "Apparent weight", [`\\Sigma F_y = ma\\;\\text{(up +)}`, `F_N - mg = ma`, `a = ${up ? "+" : "-"}${sf(a)}\\text{ m/s}^2`, `F_N = (${m})(10 ${up ? "+" : "-"} ${sf(a)}) = ${q(FN, U.N)}`]); },
    () => { const m1 = pick([2, 3, 4]), m2 = pick([5, 7, 9]), a = (m2 - m1) * G / (m1 + m2);   // m2 = 2m1 would make (m2 - m1)g/m1 equal g
      return it(`Blocks of ${m1} kg and ${m2} kg hang from opposite ends of a light string over an ideal pulley. What is the magnitude of their acceleration after release?`,
        [nv(a, U.ms2, OK), nv((m2 - m1) * G / m2, U.ms2, "Both blocks accelerate, so divide by the total mass."), nv(G, U.ms2, "The lighter block pulls back on the string, so $a < g$."), nv((m2 - m1) * G / m1, U.ms2, "Divide by the total mass of the system.")],
        "Two hanging blocks", [`\\Sigma F = (m_1 + m_2)a`, `m_2g - m_1g = (m_1 + m_2)a`, `a = \\dfrac{(${m2 - m1})(10)}{${m1 + m2}} = ${q(a, U.ms2)}`]); },
    () => { const m = pick([2, 4, 5]), k = pick([2, 4, 6]), t = pick([4, 5]), v = k * t * t / (2 * m);   // t = 2, 3 or 6 would make two options equal
      return it(`A ${m} kg object starts from rest. A net force $F = ${k}t$ (N, $t$ in s) acts on it. What is its speed at $t = ${t}$ s?`,
        [nv(v, U.ms, OK), nv(k * t * t / m, U.ms, "That treats $a$ as constant at its final value. Integrate $a(t)$."), nv(k * t / m, U.ms, "That is the acceleration at $t = " + t + "$ s, not the speed."), nv(k * t ** 3 / (6 * m), U.ms, "That integrates twice, which gives position.")],
        "Integrate the acceleration", [`\\Sigma F = ma`, `a = \\dfrac{${k}t}{${m}}`, say("The acceleration changes with time, so integrate $a = \\dfrac{dv}{dt}$ from rest at $t = 0$:"), `v = \\displaystyle\\int_0^{${t}} \\dfrac{${k}t}{${m}}\\,dt = \\dfrac{${k}t^2}{${2 * m}}\\Big|_0^{${t}}`, `v = ${q(v, U.ms)}`]); },
    () => { const m = pick([10, 20, 25]), T = pick([40, 50, 60]), th = pick([30, 37, 53]), f = T * cosd(th);
      return it(`A ${m} kg box is pulled across a rough floor at constant velocity by a rope at ${th}° above the horizontal. The tension is ${T} N. What is the magnitude of the friction force?`,
        [nv(f, U.N, OK), nv(T, U.N, "Only the horizontal part of the tension balances friction."), nv(T * sind(th), U.N, "That is the vertical component of the tension."), nv(m * G - T * sind(th), U.N, "That is the normal force.")],
        "Constant velocity", [`\\Sigma F_x = T\\cos\\theta - f = 0`, `f = (${T})\\cos ${th}^\\circ = ${q(f, U.N)}`]); },
    () => { let m, b, c, t, F;   // redraw values that would make two options equal (e.g. t = 1, c = 2b gives equal velocity and position terms)
      do { m = pick([2, 3, 5]); b = pick([1, 2]); c = pick([2, 4]); t = pick([1, 2]); F = m * (6 * b * t - 2 * c); } while (new Set([F, m * (3 * b * t * t - 2 * c * t), m * 6 * b * t, m * (b * t ** 3 - c * t * t)].map(v => sf(v))).size < 4);
      return it(`The position of a ${m} kg object is $x = ${b === 1 ? "" : b}t^3 - ${c}t^2$ (m, $t$ in s). What is the net force on it at $t = ${t}$ s?`,
        [nv(F, U.N, OK), nv(m * (3 * b * t * t - 2 * c * t), U.N, "That uses the velocity, not the acceleration. Take a second derivative."), nv(m * 6 * b * t, U.N, "The $-" + c + "t^2$ term contributes $-" + 2 * c + "$ m/s² to the acceleration."), nv(m * (b * t ** 3 - c * t * t), U.N, "That multiplies the position by the mass.")],
        "Force from position", [`\\Sigma F = ma`, `a = \\dfrac{d^2x}{dt^2} = ${6 * b}t - ${2 * c}`, `F = ${m}(${6 * b * t} - ${2 * c}) = ${q(F, U.N)}`]); },
  ]);

  // ---------------- 2.6 Gravitational force ----------------
  const mc26 = set("Gravitational Force", [
    () => { const kM = pick([2, 3, 5, 8]), kR = pick([2, 3]), g = G * kM / (kR * kR);   // kM = kR² would make the upside-down option equal g
      return it(`A planet has ${kM} times Earth's mass and ${kR} times Earth's radius. What is the free-fall acceleration at its surface?`,
        [nv(g, U.ms2, OK), nv(G * kM / kR, U.ms2, "The radius is squared in $g = GM/R^2$."), nv(G * kM * kR * kR, U.ms2, "A larger radius makes $g$ smaller, not larger."), nv(G * kR * kR / kM, U.ms2, "That's upside down: more mass means more gravity.")],
        "Surface gravity", [`F_g = \\dfrac{GMm}{R^2} = mg`, `g = \\dfrac{GM}{R^2}`, `\\dfrac{g_p}{g_E} = \\dfrac{${kM}}{${kR}^2}`, `g_p = \\dfrac{${kM}}{${kR * kR}}(10) = ${q(g, U.ms2)}`]); },
    () => { const W = pick([600, 800, 900]), n = pick([2, 3]), r = n + 1, Wn = W / (r * r);   // n = 1 would make W/n² equal to W
      return it(`An astronaut weighs ${W} N at Earth's surface. What is the gravitational force on the astronaut at a height of ${n === 2 ? "two" : "three"} Earth radii above the surface?`,
        [nv(Wn, U.N, OK), nv(W / r, U.N, "Gravity falls off as $1/r^2$, not $1/r$."), nv(W / (n * n), U.N, "Measure $r$ from Earth's center: $r = " + r + "R$, not $" + n + "R$."), nv(W, U.N, "Gravity gets weaker with distance from Earth's center.")],
        "Inverse square", [`F_g = \\dfrac{GMm}{r^2}`, `r = R + ${n}R = ${r}R`, say("At the surface $r = R$ and $F_g = W$. The force goes as $1/r^2$, so:"), `F = W\\left(\\dfrac{R}{${r}R}\\right)^2 = \\dfrac{${W}}{${r * r}} = ${q(Wn, U.N)}`]); },
    () => { const k = pick([2, 3, 4]);
      return it(`Satellite B has ${k} times the mass of satellite A. They orbit in the same circular orbit. What is the ratio $a_B/a_A$ of their accelerations?`,
        [nv(1, "", OK), nv(k, "", "B has " + k + " times the force but also " + k + " times the mass, so they cancel."), nv(1 / k, "", "The mass cancels in $a = F/m$."), nv(k * k, "", "The mass cancels in $a = F/m$.")],
        "Free fall doesn't depend on mass", [`F_g = \\dfrac{GMm}{r^2}`, `\\Sigma F = ma`, `a = \\dfrac{F_g}{m} = \\dfrac{GM}{r^2}`, `\\dfrac{a_B}{a_A} = 1`]); },
    () => { const [m1, m2, s] = pick([[4, 1, 2], [9, 1, 3], [16, 1, 4], [25, 1, 5]]), d = pick([30, 60, 90]), x = d * s / (s + 1);
      return it(`A $${m1}M$ sphere and an $M$ sphere are ${d} cm apart. How far from the $${m1}M$ sphere is the point between them where their net gravitational force on a small mass is zero?`,
        [nv(x, "\\text{ cm}", OK), nv(d / 2, "\\text{ cm}", "The bigger sphere pulls harder, so the point is closer to the smaller sphere."), nv(d * m1 / (m1 + 1), "\\text{ cm}", "Gravity goes as $1/r^2$, so the distances go as the square roots of the masses."), nv(d / (s + 1), "\\text{ cm}", "That is the distance from the smaller sphere.")],
        "Equal pulls", [`\\text{Let } x \\text{ be the distance from the } ${m1}M \\text{ sphere, so the distance from the } M \\text{ sphere is } d - x.`, `F_g = \\dfrac{Gm_1m_2}{r^2}`, `\\dfrac{G(${m1}M)m}{x^2} = \\dfrac{GMm}{(d - x)^2}`, `\\dfrac{x}{d - x} = \\sqrt{${m1}} = ${s}`, `x = \\dfrac{${s}}{${s + 1}}(${d}) = ${sf(x)}\\text{ cm}`]); },
    () => { const [f, h] = pick([[4, 1], [9, 2], [16, 3]]);
      return it(`At what height above a planet's surface is the free-fall acceleration $1/${f}$ of its surface value? Let $R$ be the planet's radius.`,
        [[$(h === 1 ? "R" : `${h}R`), OK, h], [$(`${h + 1}R`), "That is the distance from the center. Subtract $R$ to get the height.", h + 1], [$(`${f - 1}R`), "$g$ falls off as $1/r^2$, so take a square root.", f - 1], [$(`\\dfrac{R}{${f}}`), "Smaller $g$ means farther away, and $g$ goes as $1/r^2$.", 1 / f]],
        "Inverse square", [`F_g = \\dfrac{GMm}{r^2} = mg`, `g = \\dfrac{GM}{r^2}`, `\\dfrac{g_h}{g_s} = \\dfrac{R^2}{r^2} = \\dfrac{1}{${f}}`, say("Take the square root of both sides:"), `\\dfrac{R}{r} = \\dfrac{1}{${h + 1}}`, `r = ${h + 1}R`, `h = r - R = ${h === 1 ? "" : h}R`]); },
    () => it(`An astronaut travels from Earth to the Moon, where the free-fall acceleration is about one-sixth of Earth's. Which statement is correct?`,
        [tv("Her mass is the same and her weight is about one-sixth as large.", OK), tv("Her mass and her weight are both about one-sixth as large.", "Mass measures inertia and doesn't change with location."), tv("Her weight is the same and her mass is about one-sixth as large.", "Weight is the gravitational force $mg$, which depends on $g$."), tv("Her mass and her weight are both unchanged.", "Her weight $mg$ depends on the local $g$.")],
        "Mass versus weight", [`F_g = mg`, `F_{g,Moon} = m\\left(\\dfrac{g}{6}\\right) = \\dfrac{F_{g,Earth}}{6}`]),
  ]);

  // ---------------- 2.7 Friction ----------------
  const mc27 = set("Friction", [
    () => { const m = pick([20, 30, 40]), mus = pick([0.5, 0.6]), muk = 0.4, P = Math.round(m * G * mus * 0.6);
      return it(`A ${m} kg crate rests on a floor with $\\mu_s = ${sf(mus)}$ and $\\mu_k = ${sf(muk)}$. A student pushes it horizontally with ${P} N, and it doesn't move. What is the friction force on the crate?`,
        [nv(P, U.N, OK), nv(mus * m * G, U.N, "That is the largest static friction can be. It only needs to balance the push."), nv(muk * m * G, U.N, "The crate isn't sliding, so friction is static, not kinetic."), nv(0, U.N, "The push is balanced by friction; without friction the crate would accelerate.")],
        "Static friction balances the push", [`\\Sigma F_x = P - f_s = 0`, `f_s = ${q(P, U.N)}`, `f_{s,max} = \\mu_s mg = ${sf(mus * m * G)}\\text{ N}\\;\\text{(not reached)}`]); },
    () => { const n = pick([2, 3]), d = pick([10, 15, 20]);
      return it(`A car skidding on a level road from speed $v$ leaves skid marks ${d} m long. On the same road, how long are the skid marks when the car skids from speed $${n}v$?`,
        [nv(n * n * d, U.m, OK), nv(n * d, U.m, "The stopping distance depends on $v^2$."), nv(d, U.m, "The deceleration is the same, but more speed takes longer to remove."), nv(n ** 3 * d, U.m, "The deceleration $\\mu_kg$ doesn't change, so the distance goes as $v^2$.")],
        "Skid distance", [`\\Sigma F_x = -\\mu_kmg = ma`, `a = -\\mu_kg`, `v_f^2 = v_i^2 + 2a(x_f - x_i)`, `d = \\dfrac{v^2}{2\\mu_kg}`, `d_2 = ${n * n}d = ${n * n * d}\\text{ m}`]); },
    () => { const th = pick([20, 25, 30, 35]), mu = Math.tan(th * D2R);
      return it(`A block slides down a ${th}° ramp at constant speed. What is the coefficient of kinetic friction?`,
        [nv(mu, "", OK), nv(sind(th), "", "That is $\\sin\\theta$. Divide by the normal force, $mg\\cos\\theta$."), nv(cosd(th), "", "Friction balances $mg\\sin\\theta$, and $F_N = mg\\cos\\theta$."), nv(1 / mu, "", "That's upside down: $\\mu_k = \\sin\\theta/\\cos\\theta$.")],
        "Constant speed on a ramp", [`\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `\\Sigma F_x = mg\\sin\\theta - \\mu_kF_N = 0`, `\\mu_k = \\tan\\theta = \\tan ${th}^\\circ = ${sf(mu)}`]); },
    () => { const m = pick([20, 30, 40]), T = pick([50, 80, 100]), th = pick([30, 37]), FN = m * G - T * sind(th);
      return it(`A ${m} kg sled is pulled across level snow by a rope at ${th}° above the horizontal with a tension of ${T} N. What is the normal force on the sled?`,
        [nv(FN, U.N, OK), nv(m * G, U.N, "The rope pulls partly upward, which reduces the normal force."), nv(m * G + T * sind(th), U.N, "The rope pulls up, so it reduces $F_N$."), nv(m * G - T * cosd(th), U.N, "The vertical component of the tension is $T\\sin\\theta$.")],
        "Normal force", [`\\Sigma F_y = F_N + T\\sin\\theta - mg = 0`, `F_N = (${m})(10) - (${T})\\sin ${th}^\\circ`, `F_N = ${q(FN, U.N)}`]); },
    () => { const m = pick([2, 3]), M = pick([6, 8, 10]), mus = pick([0.3, 0.4, 0.5]);
      return it(`A ${m} kg box rests on ${an(M)} ${M} kg cart on a floor with negligible friction. The coefficient of static friction between box and cart is ${sf(mus)}. A horizontal force pulls the cart. What is the largest acceleration the cart can have without the box slipping?`,
        [nv(mus * G, U.ms2, OK), nv(mus * G * m / (m + M), U.ms2, "Friction only has to accelerate the box, so its mass cancels."), nv(G, U.ms2, "Static friction is at most $\\mu_s mg$, not $mg$."), nv(mus * G * (m + M) / m, U.ms2, "Look at the box alone: friction is the only horizontal force on it.")],
        "Box alone", [`\\Sigma F_y = F_N - mg = 0`, `\\Sigma F_x = f_s = ma`, `\\mu_smg = ma_{max}`, `a_{max} = \\mu_sg = ${q(mus * G, U.ms2)}`]); },
    () => { const m = pick([2, 4, 5]), th = pick([30, 37]), muk = pick([0.2, 0.3]), f = muk * m * G * cosd(th);
      return it(`A ${m} kg block slides down a ${th}° ramp. The coefficient of kinetic friction is ${sf(muk)}. What is the magnitude of the friction force?`,
        [nv(f, U.N, OK), nv(muk * m * G, U.N, "On a ramp the normal force is $mg\\cos\\theta$, not $mg$."), nv(muk * m * G * sind(th), U.N, "The normal force uses $\\cos\\theta$."), nv(m * G * sind(th), U.N, "That is gravity's component along the ramp.")],
        "Kinetic friction on a ramp", [`\\Sigma F_y = F_N - mg\\cos\\theta = 0`, `F_N = mg\\cos\\theta`, `f_k = \\mu_kF_N = (${sf(muk)})(${m})(10)\\cos ${th}^\\circ`, `f_k = ${q(f, U.N)}`]); },
  ]);

  // ---------------- 2.8–2.9 Springs and resistive forces ----------------
  const mc28 = set("Springs and Resistive Forces", [
    () => { const m = pick([1, 2, 3]), k = pick([100, 200, 250]), x = m * G / (2 * k);
      return it(`A ${m} kg block hangs at rest from two identical springs side by side, each with $k = ${k}$ N/m. How far are the springs stretched?`,
        [nv(x, U.m, OK), nv(m * G / k, U.m, "Two springs share the load, so each stretches half as much."), nv(2 * m * G / k, U.m, "Side by side springs act stiffer, not softer."), nv(m * G / (4 * k), U.m, "That counts the sharing twice: it gives each spring half the weight and also doubles $k$. Each spring, with its own $k$, holds $mg/2$.")],
        "Springs side by side", [`F_s = k\\Delta x`, `\\Sigma F_y = 2kx - mg = 0`, `x = \\dfrac{mg}{2k} = \\dfrac{(${m})(10)}{2(${k})}`, `x = ${q(x, U.m)}`]); },
    () => { const m = pick([0.5, 1, 2]), k = pick([50, 100, 200]), a = pick([2, 3, 4]), x = m * (G + a) / k;   // a = 5 would make g - a equal a
      return it(`A ${sf(m)} kg mass hangs from a spring ($k = ${k}$ N/m) in an elevator that is accelerating upward at ${a} m/s². The mass is at rest relative to the elevator. How far is the spring stretched?`,
        [nv(x, U.m, OK), nv(m * G / k, U.m, "That is the stretch with no acceleration."), nv(m * (G - a) / k, U.m, "The acceleration points up, so the spring pulls harder than $mg$."), nv(m * a / k, U.m, "The spring must hold up the weight too.")],
        "Spring in an elevator", [`F_s = k\\Delta x`, `\\Sigma F_y = kx - mg = ma`, `x = \\dfrac{m(g + a)}{k} = \\dfrac{(${sf(m)})(10 + ${a})}{${k}}`, `x = ${q(x, U.m)}`]); },
    () => { const m = pick([0.2, 0.5, 1]), b = pick([0.5, 4, 8]), vT = m * G / b;   // b = 1 or b = mg would make two options equal
      return it(`A ${sf(m)} kg object falls through a fluid that exerts a resistive force $F_r = -bv$ with $b = ${sf(b)}$ kg/s. What is its terminal speed?`,
        [nv(vT, U.ms, OK), nv(b / (m * G), U.ms, "That's upside down: $v_T = mg/b$."), nv(Math.sqrt(m * G / b), U.ms, "The drag is proportional to $v$, not $v^2$, so there is no square root."), nv(m * G / (b * b), U.ms, "Set $mg = bv_T$ and solve for $v_T$.")],
        "Terminal speed", [`\\Sigma F = mg - bv_T = 0`, `v_T = \\dfrac{mg}{b} = \\dfrac{(${sf(m)})(10)}{${sf(b)}}`, `v_T = ${q(vT, U.ms)}`]); },
    () => { const v0 = pick([5, 8, 10]), v = v0 * Math.exp(-1);
      return it(`An object coasts with an initial speed of ${v0} m/s, and the only force on it is a resistive force $F_r = -bv$. What is its speed at time $t = m/b$?`,
        [nv(v, U.ms, OK), nv(v0 / 2, U.ms, "Half speed comes at $t = (m/b)\\ln 2$, a bit earlier."), [$("0"), "With linear drag the speed approaches zero but never reaches it.", 0], nv(v0 * Math.exp(-0.5), U.ms, "At $t = m/b$ the exponent is $-1$.")],
        "Exponential slowing", [`\\Sigma F = ma`, `-bv = m\\dfrac{dv}{dt}`, say("Separate the variables ($v$ on one side, $t$ on the other) and integrate from $v_0$ at $t = 0$:"), `\\displaystyle\\int_{v_0}^{v}\\dfrac{dv}{v} = -\\dfrac{b}{m}\\int_0^t dt`, `\\ln\\dfrac{v}{v_0} = -\\dfrac{b}{m}t`,
          say("Raise $e$ to each side:"), `v = v_0e^{-bt/m}`, say("At $t = \\dfrac{m}{b}$ the exponent is $-1$:"), `v = ${v0}e^{-1} = ${q(v, U.ms)}`]); },
    () => { const n = pick([2, 3]);
      return it(`A ball with terminal speed $v_T$ is thrown straight down at $${n}v_T$. Air resistance is $F_r = -bv$. Just after release, what is the ball's acceleration?`,
        [tv(`${n === 2 ? "$g$" : `$${n - 1}g$`}, upward`, OK), tv(`${n === 2 ? "$g$" : `$${n - 1}g$`}, downward`, "Drag is larger than gravity here, so the net force points up and the ball slows down."), tv(`$${n + 1}g$, downward`, "Drag points up when the ball moves down."), tv("Zero", "The ball is moving faster than terminal speed, so the forces are not balanced.")],
        "Faster than terminal speed", [`mg - bv_T = 0`, `b = \\dfrac{mg}{v_T}`, `\\Sigma F = bv - mg = ma\\;\\text{(up +)}`, `a = g\\left(\\dfrac{${n}v_T}{v_T} - 1\\right) = ${n === 2 ? "" : n - 1}g\\;\\text{upward}`]); },
    () => { const F1 = pick([4, 6, 8]), x1 = pick([0.1, 0.2]), x2 = x1 * pick([2, 3]), k = F1 / x1;
      return it(`A spring stretches ${sf(x1 * 100)} cm when ${an(F1)} ${F1} N force is applied. What force stretches it ${sf(x2 * 100)} cm?`,
        [nv(k * x2, U.N, OK), nv(k * x2 * x2 / x1, U.N, "That scales the force with the square of the stretch. Spring force is proportional to the stretch itself."), nv(k * (x2 - x1), U.N, "That is only the extra force for the extra " + sf((x2 - x1) * 100) + " cm. The spring is stretched " + sf(x2 * 100) + " cm in all, so $F = kx_2$."), nv(F1 * x1 / x2, U.N, "That makes the force inversely proportional to the stretch. A bigger stretch needs a bigger force.")],
        "Hooke's law", [`F_s = k\\Delta x`, `k = \\dfrac{${F1}}{${sf(x1)}} = ${sf(k)}\\text{ N/m}`, `F = (${sf(k)})(${sf(x2)}) = ${q(k * x2, U.N)}`]); },
  ]);

  window.APC_PRACTICE2 = window.APC_PRACTICE2 || {};
  Object.assign(window.APC_PRACTICE2, { mc21, mc24, mc26, mc27, mc28 });
})();
