// AP Physics C Unit 4 online practice, part 2: 4.3 Conservation of Linear Momentum and 4.4 Collisions.
// Our own versions of problems in Knight, Physics for Scientists and Engineers, Ch. 11 (credited by number). Loaded after practice-apc4.js.
(function () {
  const { G, D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, L, credit, pv, dirLR, svg, tx, ln, box, ball, floor, vel, arrows2D, an, An, collOK } = window.APC_PRACTICE4._h;
  const deg = r => r / D2R;
  // direction of (x, y) as "θ° north of east" style, with the angle measured from the nearer east/west axis
  const compassDir = (x, y) => {
    const ew = x >= 0 ? "east" : "west", ns = y >= 0 ? "north" : "south", a = deg(Math.atan2(Math.abs(y), Math.abs(x)));
    return { a, ew, ns, txt: `${sf(a)}° ${ns} of ${ew}` };
  };

  // =====================================================================
  // 4.3 Conservation of linear momentum
  // =====================================================================

  // Ex. 11.15, 11.17, 11.19, 11.20: objects that couple or stick in one dimension
  function coupling() {
    const v = pick(["load", "cars", "stop", "train"]);
    if (v === "load") {
      const M = rnd(8000, 15000, -3), m = rnd(2000, 6000, -2), vi = rnd(1.5, 4.0, 1), vf = M * vi / (M + m);
      if (!collOK([M, m], [vi, 0], [vf, vf], { line: false })) return coupling();   // gravel falls in from above: energy check only
      return {
        title: "Conservation: Load Dropped Into a Moving Car",
        intro: `${An(sf(M))} ${sf(M)} kg railroad car rolls at ${sf(vi)} m/s on level track with negligible friction. ${An(sf(m))} ${sf(m)} kg load of gravel is dropped straight down into it. What is the car's speed just after the gravel lands?` + credit("Exercise 15"),
        parts: [num("Speed just after loading", "v_f", U.ms, vf, { traps: [[vi, "The car has to share its momentum with the gravel, so it slows down."]] })],
        steps: [S.say("System: car + gravel. The gravel falls straight down, so it has no horizontal momentum, and no horizontal external force acts. Horizontal momentum is conserved:"),
          L([`Mv_i + m(0) = (M + m)v_f`, `v_f = \\dfrac{Mv_i}{M + m}`, `v_f = \\dfrac{(${sf(M)})(${sf(vi)})}{${sf(M + m)}}`, `v_f = ${q(vf, U.ms)}`])],
      };
    }
    if (v === "stop") {
      const M = rnd(1000, 2000, -2), V = rnd(1.0, 3.0, 1), m = pick([10, 15, 20, 25]), u = M * V / m;
      if (!collOK([M, m], [V, -u], [0, 0])) return coupling();
      return {
        title: "Conservation: Stop a Rolling Car",
        intro: `${An(sf(M))} ${sf(M)} kg car with a failed parking brake rolls at ${sf(V)} m/s. You want to stop it by firing ${an(m)} ${m} kg blob of sticky clay straight at it, head-on. How fast must the clay be moving?` + credit("Exercises 19 and 20"),
        parts: [num("Speed of the clay", "u", U.ms, u)],
        steps: [S.say("System: car + clay. Take the car's direction as +. To stop together, the total momentum must be zero, so the clay's momentum must cancel the car's:"),
          L([`MV + m(-u) = (M + m)(0)`, `u = \\dfrac{MV}{m}`, `u = \\dfrac{(${sf(M)})(${sf(V)})}{${m}}`, `u = ${q(u, U.ms)}`])],
      };
    }
    if (v === "cars") {
      const m1 = rnd(1000, 2500, -2), m2 = rnd(1000, 2500, -2), v1 = rnd(5, 15, 0), v2 = rnd(-6, 6, 0), vf = (m1 * v1 + m2 * v2) / (m1 + m2);
      if (!collOK([m1, m2], [v1, v2], [vf, vf])) return coupling();   // the first car has to be catching up to (or meeting) the second
      return {
        title: "Conservation: Two Cars Lock Together",
        intro: `${An(sf(m1))} ${sf(m1)} kg car moving east at ${v1} m/s runs into ${an(sf(m2))} ${sf(m2)} kg car ${v2 > 0 ? `moving east at ${v2} m/s` : v2 < 0 ? `moving west at ${-v2} m/s` : "at rest"}. The bumpers lock together. Calculate their velocity just after the collision (east is +).` + credit("Exercises 17 and 19"),
        parts: [num("Velocity just after (+ east)", "v_f", U.ms, vf, { traps: [[(m1 * v1 - m2 * v2) / (m1 + m2), "Check the sign of the second car's velocity."]] })],
        steps: [S.say("System: both cars. During the short collision the road's friction is small next to the collision forces, so momentum is conserved:"),
          L([`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 + m_2v_2 = (m_1 + m_2)v_f`, `v_f = \\dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}`, `v_f = \\dfrac{(${sf(m1)})(${v1}) + (${sf(m2)})(${v2})}{${sf(m1 + m2)}}`, `v_f = ${q(vf, U.ms)}`])],
      };
    }
    const n = pick([3, 4]), k = pick([2, 3]), vf = (n + k) / (n + 2);
    return {
      title: "Conservation: Train Cars Couple",
      intro: `${n} identical train cars, coupled together, roll east at speed $v_0$. One more identical car, moving east at ${k}$v_0$, catches up and couples to them. Then the train hits and couples to another identical car at rest. Calculate the final speed of the train as a multiple of $v_0$.` + credit("Exercise 17"),
      parts: [num("Final speed divided by $v_0$", "v_f/v_0", "", vf)],
      steps: [S.say("Each coupling conserves momentum, so do it in one step: total momentum at the start equals total momentum at the end. Call each car's mass $m$:"),
        L([`${n}mv_0 + m(${k}v_0) + m(0) = ${n + 2}mv_f`, `v_f = \\dfrac{${n + k}}{${n + 2}}v_0`, `v_f = ${sf(vf)}\\,v_0`])],
    };
  }

  // Ex. 11.16 (a passenger lets go): velocity doesn't change
  function dropOut() {
    const M = rnd(500, 900, -1), m = pick([60, 70, 80]), v = rnd(20, 40, 0);
    return {
      title: "Conservation: Something Lets Go",
      intro: `${An(sf(M))} ${sf(M)} kg glider (including its pilot) flies level at ${v} m/s carrying ${an(m)} ${m} kg skydiver, who simply lets go and drops away. What is the glider's speed just after the skydiver lets go? Ignore air forces during the instant of release.` + credit("Exercise 16"),
      parts: [num("Glider speed just after", "v_f", U.ms, v, { traps: [[(M + m) * v / M, "Letting go pushes nothing backward. The skydiver keeps the same forward velocity at the instant of release."]] })],
      steps: [S.say("System: glider + skydiver. Letting go involves no push, so just after release the skydiver still moves forward at the same speed:"),
        L([`(M + m)v = Mv_g + mv`, `Mv_g = Mv`, `v_g = ${q(v, U.ms)}`]),
        S.say("Momentum is conserved and nothing changes: the glider doesn't speed up just because it got lighter.")],
    };
  }

  // Ex. 11.26, 11.30, Problems 11.62, 11.68: explosions from rest (recoil)
  function recoil() {
    const v = pick(["archer", "tube", "nucleus", "cars"]);
    if (v === "archer") {
      const M = rnd(45, 80, 0), m = pick([0.050, 0.080, 0.10]), u = rnd(60, 110, 0), V = m * u / M;
      return {
        title: "Explosions: Recoil From Rest",
        intro: `${An(M)} ${M} kg archer stands at rest on ice with negligible friction and shoots ${an(sf(m))} ${sf(m)} kg arrow horizontally at ${u} m/s. What is the archer's recoil speed?` + credit("Exercise 26"),
        parts: [num("Archer's recoil speed", "V", U.ms, V)],
        steps: [S.say("System: archer + bow + arrow. Everything starts at rest, so the total momentum stays zero. Take the arrow's direction as +:"),
          L([`0 = mu + MV_x`, `V_x = -\\dfrac{mu}{M}`, `V_x = -\\dfrac{(${sf(m)})(${u})}{${M}}`, `V_x = ${q(-V, U.ms)}`]), S.say(`The archer moves backward at ${sf(V)} m/s.`)],
      };
    }
    if (v === "tube") {
      const k = pick([2, 3, 4, 5]);
      return {
        title: "Explosions: Recoil From Rest",
        intro: `A ball of mass $m$ and a ball of mass ${k}$m$ sit in a smooth tube with a compressed spring between them. When the spring is released, the heavier ball leaves one end at speed $v_0$. Calculate the lighter ball's speed as a multiple of $v_0$.` + credit("Exercise 30"),
        parts: [num("Lighter ball's speed divided by $v_0$", "v/v_0", "", k)],
        steps: [S.say("System: both balls + spring. It starts at rest, so the total momentum stays zero:"),
          L([`0 = ${k}mv_0 + m v_x`, `v_x = -${k}v_0`]), S.say(`The light ball moves the opposite way, ${k} times as fast.`)],
      };
    }
    if (v === "nucleus") {
      const A = pick([210, 214, 218, 226, 238]), va = rnd(1.4, 2.0, 2) * 1e7, V = 4 * va / (A - 4);
      return {
        title: "Explosions: Radioactive Decay",
        intro: `A nucleus of mass ${A} u at rest decays by emitting an alpha particle (mass 4 u) at $${sf(va / 1e7)}\\times10^7$ m/s. What is the recoil speed of the nucleus left behind (mass ${A - 4} u)?` + credit("Problem 68"),
        parts: [num("Recoil speed", "V", U.ms, V)],
        steps: [S.say("System: the whole nucleus. It starts at rest, so the two pieces have equal and opposite momenta. The mass units cancel, so atomic mass units are fine:"),
          L([`0 = (4)v_\\alpha + (${A - 4})V_x`, `|V| = \\dfrac{4v_\\alpha}{${A - 4}}`, `|V| = \\dfrac{4(${sf(va)})}{${A - 4}}`, `|V| = ${q(V, U.ms)}`])],
      };
    }
    const m1 = pick([20, 30, 40]), m2 = m1 * pick([2, 3]), rel = rnd(3.0, 6.0, 1), v1 = rel * m2 / (m1 + m2);
    return {
      title: "Explosions: Speed Relative to the Other Piece",
      intro: `${An(m1)} ${m1} ton rail car and ${an(m2)} ${m2} ton rail car sit at rest, joined by a compressed spring. When the spring is released, the ${m1} ton car moves away from the ${m2} ton car at ${sf(rel)} m/s <i>relative to the ${m2} ton car</i>. What is the ${m1} ton car's speed relative to the ground?` + credit("Problem 62"),
      parts: [num(`Speed of the ${m1} ton car (ground)`, "v_1", U.ms, v1, { traps: [[rel, "That's the speed relative to the other car, which is also moving."], [rel * m2 / m1, "Write the other car's velocity as $v_1 - " + sf(rel) + "$ (it moves the other way)."]] })],
      steps: [S.say("System: both cars + spring, starting at rest. Take the light car's direction as +. Relative to the ground, the heavy car moves at $v_2 = v_1 - " + sf(rel) + "$:"),
        L([`0 = m_1v_1 + m_2(v_1 - ${sf(rel)})`, `v_1 = \\dfrac{m_2(${sf(rel)})}{m_1 + m_2}`, `v_1 = \\dfrac{(${m2})(${sf(rel)})}{${m1 + m2}}`, `v_1 = ${q(v1, U.ms)}`]),
        S.say("The tons cancel, so there is no need to change units.")],
    };
  }

  // Ex. 11.27, 11.28; Problems 11.46; Challenge 11.79, 11.82: throw or push off while moving
  function throwMoving() {
    const v = pick(["ground", "rel", "kick", "squid"]);
    if (v === "ground" || v === "rel") {
      const M = rnd(60, 90, 0), m = pick([0.45, 0.60, 1.0, 2.0]), V = rnd(1.0, 3.0, 1), u = rnd(10, 18, 0);
      const Vf = v === "ground" ? ((M + m) * V - m * u) / M : V - m * u / (M + m);
      return {
        title: "Conservation: Throw While Gliding",
        intro: `${An(M)} ${M} kg skater glides across smooth ice at ${sf(V)} m/s holding ${an(sf(m))} ${sf(m)} kg ball. They throw the ball straight forward at ${u} m/s <b>${v === "ground" ? "relative to the ground" : "relative to themselves"}</b>. What is the skater's speed just after the throw?` + credit("Exercise 27"),
        parts: [num("Skater's speed after the throw", "V_f", U.ms, Vf)],
        steps: v === "ground" ? [S.say("System: skater + ball. Take forward as +. Momentum is conserved:"),
          L([`(M + m)V = MV_f + mu`, `V_f = \\dfrac{(M + m)V - mu}{M}`, `V_f = \\dfrac{(${sf(M + m)})(${sf(V)}) - (${sf(m)})(${u})}{${M}}`, `V_f = ${q(Vf, U.ms)}`])]
          : [S.say("System: skater + ball. The ball's speed relative to the ground is the skater's new speed plus the throw: $V_f + " + u + "$. Momentum is conserved:"),
            L([`(M + m)V = MV_f + m(V_f + ${u})`, `V_f = V - \\dfrac{m(${u})}{M + m}`, `V_f = ${sf(V)} - \\dfrac{(${sf(m)})(${u})}{${sf(M + m)}}`, `V_f = ${q(Vf, U.ms)}`])],
      };
    }
    if (v === "kick") {
      const M = rnd(40, 70, 0), m = pick([4.0, 5.0, 6.0]), V = rnd(3.0, 5.0, 1), vb = rnd(7, 10, 0), Vf = ((M + m) * V - m * vb) / M;
      return {
        title: "Conservation: Jump Off a Skateboard",
        intro: `${An(M)} ${M} kg rider glides on ${an(sf(m))} ${sf(m)} kg skateboard at ${sf(V)} m/s and jumps backward off it, kicking the board forward at ${vb} m/s. What is the rider's velocity just after leaving the board (forward is +)?` + credit("Exercise 28"),
        parts: [num("Rider's velocity (+ forward)", "V_f", U.ms, Vf)],
        steps: [S.say("System: rider + board. Momentum is conserved:"), L([`(M + m)V = MV_f + mv_b`, `V_f = \\dfrac{(M + m)V - mv_b}{M}`, `V_f = \\dfrac{(${sf(M + m)})(${sf(V)}) - (${sf(m)})(${vb})}{${M}}`, `V_f = ${q(Vf, U.ms)}`])],
      };
    }
    const M = pick([1.2, 1.5, 2.0]), mw = pick([0.10, 0.15, 0.20]), v0 = rnd(0.2, 0.6, 2), v1 = rnd(2.0, 3.0, 2);
    const vw = ((M) * v0 - (M - mw) * v1) / mw, rel = v1 - vw;
    return {
      title: "Conservation: Jet Propulsion",
      intro: `${An(sf(M))} ${sf(M)} kg squid (including the water inside it) drifts at ${sf(v0)} m/s. It quickly squirts out ${sf(mw)} kg of water backward and ends up moving at ${sf(v1)} m/s. Ignore drag during the squirt. Calculate the water's velocity relative to the ground, then its speed relative to the squid.` + credit("Problem 46"),
      parts: [num("Water's velocity relative to the ground (+ forward)", "v_w", U.ms, vw), num("Water's speed relative to the squid", "v_{rel}", U.ms, rel)],
      steps: [S.part(0, "Water velocity (ground)"), S.say("System: squid + water. Momentum is conserved:"),
        L([`Mv_0 = (M - m_w)v_1 + m_wv_w`, `v_w = \\dfrac{Mv_0 - (M - m_w)v_1}{m_w}`, `v_w = \\dfrac{(${sf(M)})(${sf(v0)}) - (${sf(M - mw)})(${sf(v1)})}{${sf(mw)}}`, `v_w = ${q(vw, U.ms)}`]),
        S.part(1, "Relative to the squid"), L([`v_{rel} = v_1 - v_w`, `v_{rel} = ${sf(v1)} - (${sf(vw)})`, `v_{rel} = ${q(rel, U.ms)}`])],
    };
  }

  // Ex. 11.29, Problem 11.51, Conceptual 11.12: push off, then compare times or sliding distances
  function pushOff() {
    if (Math.random() < 0.5) {
      const m1 = rnd(40, 60, 0), m2 = rnd(65, 95, 0), D = pick([40, 50, 60]), t2 = rnd(15, 30, 0), t1 = t2 * m1 / m2;
      return {
        title: "Explosions: Skaters Push Off",
        intro: `Two skaters, ${m1} kg and ${m2} kg, stand at the center of ${an(D)} ${D}-m-diameter rink and push off each other. They glide straight to opposite edges with negligible friction. The heavier skater reaches the edge in ${t2} s. How long does the lighter skater take?` + credit("Exercise 29 and Conceptual Question 12"),
        parts: [num("Time for the lighter skater", "t_1", U.s, t1, { traps: [[t2 * m2 / m1, "The lighter skater moves faster, so they take less time."]] })],
        steps: [S.say("System: both skaters, starting at rest. Their momenta are equal and opposite, so $m_1v_1 = m_2v_2$. Both glide the same radius $R$:"),
          L([`\\Sigma p_i = \\Sigma p_f`, `0 = m_1v_1 - m_2v_2`, `m_1v_1 = m_2v_2\\;\\text{with}\\; v = \\dfrac{R}{t}`, `m_1\\dfrac{R}{t_1} = m_2\\dfrac{R}{t_2}`, `t_1 = \\dfrac{m_1}{m_2}t_2`, `t_1 = \\dfrac{${m1}}{${m2}}(${t2})`, `t_1 = ${q(t1, U.s)}`])],
      };
    }
    const k = pick([3, 4, 5, 7]), d = rnd(2.0, 9.0, 1), dl = d * k * k;
    return {
      title: "Explosions: How Far Does Each Piece Slide?",
      intro: `An object at rest on a level floor explodes into two pieces, one ${k} times as massive as the other. The heavy piece slides ${sf(d)} m before stopping. Both have the same coefficient of kinetic friction. How far does the light piece slide?` + credit("Problem 51"),
      parts: [num("Light piece's sliding distance", "d_L", U.m, dl, { traps: [[d * k, "The sliding distance depends on $v^2$, so the ratio is squared."]] })],
      steps: [S.say("Momentum: the pieces start with equal and opposite momenta, so the light piece is $" + k + "$ times as fast:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `0 = m v_L - (${k}m) v_H`, `v_L = ${k}v_H`]),
        S.say("Energy: friction stops each piece."), L([`K_i - W_f = K_f`, `\\tfrac{1}{2}mv^2 - \\mu_k mg\\,d = 0`, `d = \\dfrac{v^2}{2\\mu_k g}\\;\\text{so}\\; d \\propto v^2`]),
        L([`\\dfrac{d_L}{d_H} = \\left(\\dfrac{v_L}{v_H}\\right)^2 = ${k * k}`, `d_L = ${k * k}(${sf(d)})`, `d_L = ${q(dl, U.m)}`])],
    };
  }

  // Ex. 11.31, 11.32: momentum components on a grid
  function vectorGrid() {
    const ri = () => pick([-3, -2, -1, 1, 2, 3, 4]), pi = n => (n < 0 ? `(${n})` : `${n}`);   // whole numbers, printed the same way throughout
    if (Math.random() < 0.5) {
      const a = [ri(), ri()], b = [ri(), ri()], c = [-(a[0] + b[0]), -(a[1] + b[1])];
      if (c[0] === 0 && c[1] === 0) return vectorGrid();
      return {
        title: "Momentum in 2-D: Missing Fragment",
        intro: `An object at rest explodes into three fragments. Two of them have momenta $\\vec p_1 = (${a[0]}\\,\\hat\\imath + ${a[1]}\\,\\hat\\jmath)\\text{ kg·m/s}$ and $\\vec p_2 = (${b[0]}\\,\\hat\\imath + ${b[1]}\\,\\hat\\jmath)\\text{ kg·m/s}$. Calculate the components of the third fragment's momentum.`.replace(/\+ -/g, "- ") + credit("Exercise 32"),
        parts: [num("x-component", "p_{3x}", U.p, c[0], { abs: 0.05 }), num("y-component", "p_{3y}", U.p, c[1], { abs: 0.05 })],
        steps: [S.say("The object starts at rest, so the total momentum stays zero in each direction:"),
          L([`\\Sigma\\vec p_i = \\Sigma\\vec p_f = 0`, `p_{1x} + p_{2x} + p_{3x} = 0`, `p_{3x} = -(${a[0]} + ${pi(b[0])}) = ${c[0]}`, `p_{1y} + p_{2y} + p_{3y} = 0`, `p_{3y} = -(${a[1]} + ${pi(b[1])}) = ${c[1]}`]),
          S.say(`$\\vec p_3 = (${c[0]}\\,\\hat\\imath + ${c[1]}\\,\\hat\\jmath)\\text{ kg·m/s}$`.replace(/\+ -/g, "- "))],
      };
    }
    const a = [ri(), ri()], b = [ri(), ri()], d = [ri(), ri()], c = [a[0] + b[0] - d[0], a[1] + b[1] - d[1]];
    return {
      title: "Momentum in 2-D: Two Particles Bounce Apart",
      intro: `Two particles collide and bounce apart. Before: $\\vec p_{1i} = (${a[0]}\\,\\hat\\imath + ${a[1]}\\,\\hat\\jmath)$ and $\\vec p_{2i} = (${b[0]}\\,\\hat\\imath + ${b[1]}\\,\\hat\\jmath)$. After: $\\vec p_{2f} = (${d[0]}\\,\\hat\\imath + ${d[1]}\\,\\hat\\jmath)$, all in kg·m/s. Calculate the components of $\\vec p_{1f}$.`.replace(/\+ -/g, "- ") + credit("Exercise 31"),
      parts: [num("x-component", "p_{1fx}", U.p, c[0], { abs: 0.05 }), num("y-component", "p_{1fy}", U.p, c[1], { abs: 0.05 })],
      steps: [S.say("Momentum is conserved in each direction separately:"),
        L([`\\Sigma\\vec p_i = \\Sigma\\vec p_f`, `p_{1ix} + p_{2ix} = p_{1fx} + p_{2fx}`, `p_{1fx} = p_{1ix} + p_{2ix} - p_{2fx}`, `p_{1fx} = ${a[0]} + ${pi(b[0])} - ${pi(d[0])} = ${c[0]}`, `p_{1fy} = p_{1iy} + p_{2iy} - p_{2fy}`, `p_{1fy} = ${a[1]} + ${pi(b[1])} - ${pi(d[1])} = ${c[1]}`])],
    };
  }

  // Ex. 11.33, 11.34; Problems 11.58, 11.70, 11.72: objects stick together in 2-D
  function stick2D() {
    const v = pick(["clay", "rink", "skid", "angle"]);
    if (v === "skid") {
      const mN = rnd(1500, 2500, -2), vN = rnd(2.0, 5.0, 1), mE = rnd(900, 1400, -2), th = rnd(25, 50, 0), vE = mN * vN / (mE * Math.tan(th * D2R));
      return {
        title: "Momentum in 2-D: Reconstruct a Crash",
        intro: `${An(sf(mN))} ${sf(mN)} kg car heading north at ${sf(vN)} m/s is hit by ${an(sf(mE))} ${sf(mE)} kg eastbound car. They stick together and slide to a stop, leaving skid marks ${th}° north of east. How fast was the eastbound car going?` + credit("Problem 58"),
        parts: [num("Speed of the eastbound car", "v_E", U.ms, vE, { traps: [[mN * vN * Math.tan(th * D2R) / mE, "Check which component goes on top: $\\tan\\theta = p_y/p_x$."]] })],
        steps: [S.say("System: both cars, just before and just after the crash. The skid marks point along the total momentum, so $\\tan\\theta = p_y/p_x$:"),
          L([`\\tan\\theta = \\dfrac{m_Nv_N}{m_Ev_E}`, `v_E = \\dfrac{m_Nv_N}{m_E\\tan\\theta}`, `v_E = \\dfrac{(${sf(mN)})(${sf(vN)})}{(${sf(mE)})\\tan ${th}^\\circ}`, `v_E = ${q(vE, U.ms)}`])],
      };
    }
    let m1, m2, v1, v2, a2, who, unit = "kg";
    if (v === "clay") { m1 = pick([20, 30, 40]); m2 = pick([20, 30, 50]); v1 = rnd(2.0, 4.0, 1); v2 = rnd(1.0, 3.0, 1); a2 = 90; who = ["ball of clay", "ball of clay"]; unit = "g"; }
    else if (v === "rink") { m1 = rnd(55, 85, 0); m2 = rnd(45, 75, 0); v1 = rnd(2.0, 4.0, 1); v2 = rnd(2.0, 4.0, 1); a2 = 90; who = ["skater", "skater"]; }
    else { m1 = pick([20, 30]); m2 = pick([30, 40]); v1 = rnd(1.5, 3.0, 1); v2 = rnd(1.0, 2.0, 1); a2 = 180 + pick([20, 30, 40]); who = ["ball of clay", "ball of clay"]; unit = "g"; }
    const px = m1 * v1 + m2 * v2 * Math.cos(a2 * D2R), py = m2 * v2 * Math.sin(a2 * D2R), M = m1 + m2, vf = Math.hypot(px, py) / M, dir = compassDir(px, py);
    const d2 = a2 === 90 ? "north" : `${a2 - 180}° south of west`;
    return {
      title: "Momentum in 2-D: Objects Stick Together",
      diagram: arrows2D([{ deg: 0, len: m1 * v1, label: `${m1} ${unit}, ${sf(v1)} m/s` }, { deg: a2, len: m2 * v2, label: `${m2} ${unit}, ${sf(v2)} m/s` }], { fit: true }),
      intro: `${An(m1)} ${m1} ${unit} ${who[0]} moving east at ${sf(v1)} m/s collides with ${an(m2)} ${m2} ${unit} ${who[1]} moving ${d2} at ${sf(v2)} m/s. They stick together. Calculate the speed and direction of the combined object just after the collision.` + credit(v === "rink" ? "Exercise 34" : v === "clay" ? "Exercise 33" : "Problem 70"),
      parts: [num("Speed just after", "v_f", U.ms, vf, { traps: [[(m1 * v1 + m2 * v2) / M, "Momentum is a vector: add the x- and y-components separately."]] }),
        num(`Direction: angle ${dir.ns} of ${dir.ew}`, "\\theta", U.deg, dir.a, { abs: 0.6 })],
      steps: [
        S.say(`System: both objects. East is +x and north is +y. Conserve each component (${unit === "g" ? "grams cancel, so grams are fine" : "kilograms"}):`),
        L([`p_x = m_1v_1 + m_2v_{2x}`, `p_x = (${m1})(${sf(v1)}) + (${m2})(${sf(v2 * Math.cos(a2 * D2R))}) = ${sf(px)}`, `p_y = m_2v_{2y}`, `p_y = (${m2})(${sf(v2 * Math.sin(a2 * D2R))}) = ${sf(py)}`]),
        S.part(0, "Speed"),
        L([`v_f = \\dfrac{\\sqrt{p_x^2 + p_y^2}}{m_1 + m_2}`, `v_f = \\dfrac{\\sqrt{(${sf(px)})^2 + (${sf(py)})^2}}{${M}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(1, "Direction"),
        L([`\\theta = \\tan^{-1}\\left(\\dfrac{|p_y|}{|p_x|}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(Math.abs(py))}}{${sf(Math.abs(px))}}\\right) = ${q(dir.a, U.deg)}`]),
        S.say(`The combined object moves ${dir.txt}.`),
      ],
    };
  }

  // Problems 11.47, Challenge 11.80, Problem 11.71: three-piece explosion / three-body stick
  function threePiece() {
    if (Math.random() < 0.5) {
      const m = pick([1, 2]), v0 = rnd(6, 14, 0), k = 2;
      const px = v0 * m, py = v0 * m, M3 = k * m, v3 = Math.hypot(px, py) / M3;
      return {
        title: "Explosions: Three Pieces",
        intro: `A firecracker inside a coconut at rest blows it into three pieces. Two pieces, each of mass ${m} kg, fly off south and west at ${v0} m/s. The third piece has mass ${M3} kg. Calculate its speed and its direction as an angle east of north.` + credit("Problem 47"),
        parts: [num("Speed of the third piece", "v_3", U.ms, v3), num("Angle east of north", "\\theta", U.deg, 45, { abs: 0.6 })],
        steps: [S.say("System: the coconut, starting at rest, so the total momentum stays zero. East is +x and north is +y:"),
          L([`\\Sigma\\vec p_i = \\Sigma\\vec p_f = 0`, `x:\\; -(${m})(${v0}) + ${M3}v_{3x} = 0`, `v_{3x} = ${sf(px / M3)}\\text{ m/s}`, `y:\\; -(${m})(${v0}) + ${M3}v_{3y} = 0`, `v_{3y} = ${sf(py / M3)}\\text{ m/s}`]),
          S.part(0, "Speed"), L([`v_3 = \\sqrt{v_{3x}^2 + v_{3y}^2}`, `v_3 = ${q(v3, U.ms)}`]),
          S.part(1, "Direction"), S.say("The two components are equal, so the third piece moves 45° east of north.")],
      };
    }
    const m1 = pick([20, 30, 40]), m2 = pick([20, 30]), m3 = pick([30, 40]), v1 = rnd(2.0, 4.0, 1), v2 = rnd(2.0, 4.0, 1), v3 = rnd(2.0, 4.0, 1);
    const px = m1 * v1 * Math.cos(45 * D2R) - m2 * v2, py = -m1 * v1 * Math.sin(45 * D2R) + m3 * v3, M = m1 + m2 + m3, vf = Math.hypot(px, py) / M, dir = compassDir(px, py);
    return {
      title: "Momentum in 2-D: Three Balls Stick",
      diagram: arrows2D([{ deg: -45, len: m1 * v1, label: `${m1} g` }, { deg: 180, len: m2 * v2, label: `${m2} g` }, { deg: 90, len: m3 * v3, label: `${m3} g` }]),
      intro: `Three balls of clay hit at the same instant and stick together: ${m1} g moving 45° south of east at ${sf(v1)} m/s, ${m2} g moving west at ${sf(v2)} m/s, and ${m3} g moving north at ${sf(v3)} m/s. Calculate the speed and direction of the blob.` + credit("Problem 71"),
      parts: [num("Speed of the blob", "v_f", U.ms, vf), num(`Angle ${dir.ns} of ${dir.ew}`, "\\theta", U.deg, dir.a, { abs: 0.6 })],
      steps: [S.say("East is +x, north is +y. Add the momentum components (grams are fine):"),
        L([`p_x = (${m1})(${sf(v1)})\\cos 45^\\circ - (${m2})(${sf(v2)}) = ${sf(px)}`, `p_y = -(${m1})(${sf(v1)})\\sin 45^\\circ + (${m3})(${sf(v3)}) = ${sf(py)}`]),
        S.part(0, "Speed"), L([`v_f = \\dfrac{\\sqrt{p_x^2 + p_y^2}}{${M}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(1, "Direction"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{${sf(Math.abs(py))}}{${sf(Math.abs(px))}}\\right) = ${q(dir.a, U.deg)}`]), S.say(`The blob moves ${dir.txt}.`)],
    };
  }

  // Problem 11.48: glancing billiard collision
  function glancing() {
    // Redraw until no kinetic energy is gained (equal masses: v_{1f}² + v_{2y}² ≤ v_1² + v_2²).
    let v1, v2, v2y, fx, fy;
    do { v1 = rnd(1.5, 3.0, 1); v2 = rnd(0.5, 1.5, 1); v2y = rnd(0.5, 2.0, 2); fx = v1 - v2; fy = -v2y; }
    while (!collOK([1, 1], [[v1, 0], [-v2, 0]], [[fx, fy], [0, v2y]]));
    const vf = Math.hypot(fx, fy), dir = compassDir(fx, fy);
    return {
      title: "Momentum in 2-D: Glancing Collision",
      intro: `Billiard ball 1 moves east at ${sf(v1)} m/s and identical ball 2 moves west at ${sf(v2)} m/s. They have a glancing collision that sends ball 2 straight north at ${sf(v2y)} m/s. Calculate the speed and direction of ball 1 afterward.` + credit("Problem 48"),
      parts: [num("Speed of ball 1", "v_{1f}", U.ms, vf), num(`Angle ${dir.ns} of ${dir.ew}`, "\\theta", U.deg, dir.a, { abs: 0.6 })],
      steps: [S.say("The masses are equal, so they cancel from each component equation. East is +x, north is +y:"),
        L([`\\Sigma\\vec p_i = \\Sigma\\vec p_f`, `x:\\; ${sf(v1)} + (-${sf(v2)}) = v_{1fx} + 0`, `v_{1fx} = ${sf(fx)}\\text{ m/s}`, `y:\\; 0 + 0 = v_{1fy} + ${sf(v2y)}`, `v_{1fy} = ${sf(fy)}\\text{ m/s}`]),
        S.part(0, "Speed"), L([`v_{1f} = \\sqrt{v_{1fx}^2 + v_{1fy}^2}`, `v_{1f} = \\sqrt{(${sf(fx)})^2 + (${sf(fy)})^2}`, `v_{1f} = ${q(vf, U.ms)}`]),
        S.part(1, "Direction"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{${sf(-fy)}}{${sf(Math.abs(fx))}}\\right) = ${q(dir.a, U.deg)}`]), S.say(`Ball 1 moves ${dir.txt}.`)],
    };
  }

  // Problem 11.44: three gliders pushed apart; read velocities from x-t best-fit lines
  function xtGliders() {
    const mA = pick([200, 300]), mB = pick([400, 500]), mC = pick([200, 250, 300]);
    const vA = -rnd(0.20, 0.35, 2), vC = rnd(0.20, 0.40, 2), vB = -(mA * vA + mC * vC) / mB;
    // left glider starts near 0.3 m, right glider near 0.6 m; both stay on the graph until t = 1 s
    const bA = Math.round((rnd(0.30, 0.36, 2) - vA * 0.25) * 1000) / 1000, bC = Math.round((rnd(0.55, 0.62, 2) - vC * 0.25) * 1000) / 1000;
    const W = 280, H = 185, ox = 40, oy = 160, X = t => ox + t * 200, Y = x => oy - x * 130;
    const pts = (b, s) => [0, 0.25, 0.5, 0.75, 1.0].map(t => [t, t < 0.25 ? b + s * 0.25 : b + s * t]);
    const line = (b0, s) => { const y025 = b0 + s * 0.25; return ln(X(0), Y(y025), X(0.25), Y(y025), { c: "#1a4fb0", w: 2 }) + ln(X(0.25), Y(y025), X(1.0), Y(b0 + s * 1.0), { c: "#1a4fb0", w: 2 }); };
    const dg = svg(ln(ox, oy, ox + 215, oy, { ar: 1, w: 1.2 }) + ln(ox, oy, ox, 10, { ar: 1, w: 1.2 }) + [0.25, 0.5, 0.75, 1.0].map(t => tx(X(t), oy + 14, t, { s: 10 })).join("") +
      [0.2, 0.4, 0.6, 0.8, 1.0].map(x => tx(ox - 5, Y(x) + 4, x.toFixed(1), { a: "end", s: 10 }) + ln(ox, Y(x), ox + 200, Y(x), { d: 1, w: 0.5, c: "#ccc" })).join("") +
      line(bC, vC) + line(bA, vA) + tx(X(1.0), Y(bC + vC) - 6, `${mC} g: x = ${sf(vC)}t + ${sf(bC)}`, { a: "end", s: 10 }) + tx(X(0.3), Y(bA + vA * 0.3) - 7, `${mA} g: x = ${sf(vA)}t + ${sf(bA)}`.replace("+ -", "− ").replace("= -", "= −"), { a: "start", s: 10 }) +
      tx(ox + 215, oy - 5, "t (s)", { a: "end", s: 10 }) + tx(ox + 5, 10, "x (m)", { a: "start", s: 10 }), W, H);
    return {
      title: "Explosions: Read the Velocities From x–t Graphs",
      diagram: dg,
      intro: `Air-track gliders of ${mA} g, ${mB} g and ${mC} g (left to right) are held together with compressed springs between them, then released at $t = 0.25$ s. Motion detectors record the outer two gliders, and the graph shows the best-fit lines after release. Calculate the middle (${mB} g) glider's velocity (+ is to the right).` + credit("Problem 44"),
      parts: [num(`Velocity of the ${mB} g glider (+ right)`, "v_B", U.ms, vB, { traps: [[-vB, "Check the signs: the left glider's slope is negative."]] })],
      steps: [S.say("The slope of each x–t line is that glider's velocity:"),
        L([`v_A = ${sf(vA)}\\text{ m/s}`, `v_C = ${sf(vC)}\\text{ m/s}`]),
        S.say("System: all three gliders + springs, at rest before release, so the total momentum stays zero (grams are fine):"),
        L([`0 = m_Av_A + m_Bv_B + m_Cv_C`, `v_B = -\\dfrac{m_Av_A + m_Cv_C}{m_B}`, `v_B = -\\dfrac{(${mA})(${sf(vA)}) + (${mC})(${sf(vC)})}{${mB}}`, `v_B = ${q(vB, U.ms)}`]),
        S.say(vB > 0 ? "Positive, so the middle glider moves right." : "Negative, so the middle glider moves left.")],
    };
  }

  // Problems 11.53, 11.54: a bullet passes through a block
  function bulletThrough() {
    if (Math.random() < 0.5) {
      const m = pick([0.010, 0.015, 0.025]), vi = rnd(800, 1200, -1), vf = vi - rnd(200, 400, -1), M = rnd(5, 50, 0), V = m * (vi - vf) / M;
      if (!collOK([m, M], [vi, 0], [vf, V], { pass: true })) return bulletThrough();   // the bullet goes through: it must come out ahead, and K can't grow
      return {
        title: "Conservation: Bullet Through a Block",
        intro: `${An(sf(m))} ${sf(m)} kg bullet moving horizontally at ${sf(vi)} m/s passes through ${an(M)} ${M} kg block at rest on a smooth level surface and comes out at ${sf(vf)} m/s. What is the block's speed just after the bullet leaves?` + credit("Problem 53"),
        parts: [num("Block's speed", "V", U.ms, V)],
        steps: [S.say("System: bullet + block. The friction between them is internal, so momentum is conserved:"),
          L([`\\Sigma p_i = \\Sigma p_f`, `mv_i = mv_f + MV`, `V = \\dfrac{m(v_i - v_f)}{M}`, `V = \\dfrac{(${sf(m)})(${sf(vi)} - ${sf(vf)})}{${M}}`, `V = ${q(V, U.ms)}`])],
      };
    }
    // Redraw until the bullet exits the first block moving forward, faster than that block, with K_f < K_i.
    let m, vi, M, V1, vb;
    do { m = pick([0.010, 0.020]); vi = rnd(300, 500, -1); M = pick([0.50, 1.0]); V1 = rnd(2.0, 7.0, 1); vb = (m * vi - M * V1) / m; }
    while (!(vb > V1) || !collOK([m, M], [vi, 0], [vb, V1], { pass: true }) || vb > 0.9 * vi);
    const V2 = m * vb / (m + M);
    return {
      title: "Conservation: Bullet Through One Block Into Another",
      intro: `${An(sf(m))} ${sf(m)} kg bullet moving at ${sf(vi)} m/s passes through ${an(sf(M))} ${sf(M)} kg block at rest, then embeds in a second ${sf(M)} kg block at rest. Both blocks are on a table with negligible friction. The first block moves at ${sf(V1)} m/s just afterward. Calculate the bullet's speed between the blocks and the second block's speed after the bullet stops in it.` + credit("Problem 54"),
      parts: [num("Bullet's speed between the blocks", "v_b", U.ms, vb), num("Second block's speed", "V_2", U.ms, V2)],
      steps: [S.part(0, "Through the first block"), S.say("System: bullet + first block. The forces between them are internal, so momentum is conserved:"), L([`\\Sigma p_i = \\Sigma p_f`, `mv_i = mv_b + MV_1`, `v_b = \\dfrac{mv_i - MV_1}{m}`, `v_b = \\dfrac{(${sf(m)})(${sf(vi)}) - (${sf(M)})(${sf(V1)})}{${sf(m)}}`, `v_b = ${q(vb, U.ms)}`]),
        S.part(1, "Into the second block"), S.say("Perfectly inelastic: they move together."), L([`\\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V_2`, `V_2 = \\dfrac{(${sf(m)})(${sf(vb)})}{${sf(m + M)}}`, `V_2 = ${q(V2, U.ms)}`])],
    };
  }

  // Problem 11.59 and Challenge 11.79: walking on a cart
  function runOnCart() {
    const m = rnd(45, 75, 0), M = rnd(300, 600, -1), Lc = rnd(10, 20, 0), u = rnd(3.0, 6.0, 1), d = Lc * M / (M + m);
    return {
      title: "Conservation: Run Along a Cart",
      intro: `${An(m)} ${m} kg runner stands at the left end of ${an(Lc)} ${Lc}-m-long, ${sf(M)} kg cart. The cart rolls on a level track with negligible friction, and both start at rest. The runner sprints to the right end at ${sf(u)} m/s relative to the cart. How far does the runner move relative to the ground?` + credit("Problem 59"),
      parts: [num("Runner's distance relative to the ground", "d", U.m, d, { traps: [[Lc, "The cart moves backward while the runner runs, so the runner covers less than the cart's length."]] })],
      steps: [S.say("System: runner + cart, starting at rest, so total momentum stays zero. The runner's ground velocity is $v$ and the cart's is $v - " + sf(u) + "$:"),
        L([`0 = mv + M(v - u)`, `v = \\dfrac{Mu}{m + M}`]),
        S.say("The run takes $t = L/u$ (the length of the cart at the relative speed), so the ground distance is"),
        L([`d = vt = \\dfrac{Mu}{m + M}\\cdot\\dfrac{L}{u} = \\dfrac{ML}{m + M}`, `d = \\dfrac{(${sf(M)})(${Lc})}{${sf(m + M)}}`, `d = ${q(d, U.m)}`]),
        S.say("The relative speed cancels: the answer depends only on the masses and the cart's length.")],
    };
  }

  // Problem 11.52: rocket explodes while accelerating
  function rocketSplit() {
    const M = rnd(1000, 2000, -2), a = pick([8, 10, 12]), t = pick([2.0, 3.0]), hmax = rnd(400, 700, -1);
    const v0 = a * t, y0 = 0.5 * a * t * t, vL = Math.sqrt(2 * G * (hmax - y0)), vH = (3 * v0 - vL) / 2;
    return {
      title: "Explosions: Rocket Breaks Apart",
      intro: `${An(sf(M))} ${sf(M)} kg weather rocket launches straight up from rest with an acceleration of ${a} m/s². ${sf(t)} s after launch it explodes into two pieces, one twice as massive as the other. The lighter piece goes straight up and reaches a maximum height of ${sf(hmax)} m above the ground. Calculate the heavier piece's velocity just after the explosion (+ up). Use $g = 10\\text{ m/s}^2$.` + credit("Problem 52"),
      parts: [num("Rocket's speed when it explodes", "v_0", U.ms, v0), num("Height when it explodes", "y_0", U.m, y0), num("Lighter piece's speed just after", "v_L", U.ms, vL),
        num("Heavier piece's velocity just after (+ up)", "v_H", U.ms, vH)],
      steps: [S.part(0, "Speed at the explosion"), L([`v_f = at + v_i`, `v_0 = (${a})(${sf(t)}) + 0 = ${q(v0, U.ms)}`]),
        S.part(1, "Height at the explosion"), L([`y_f = \\tfrac{1}{2}at^2 + v_it + y_i`, `y_0 = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}(${a})(${sf(t)})^2 = ${q(y0, U.m)}`]),
        S.part(2, "Lighter piece"), S.say("After the explosion it is in free fall and rises to $h_{max}$:"),
        L([`v_f^2 = v_i^2 + 2a(y_f - y_i)`, `0 = v_L^2 - 2g(h_{max} - y_0)`, `v_L^2 = 2g(h_{max} - y_0)`, `v_L = \\sqrt{2(10)(${sf(hmax)} - ${sf(y0)})} = ${q(vL, U.ms)}`]),
        S.part(3, "Heavier piece"), S.say("The explosion is quick, so momentum is conserved. The masses are $\\tfrac{1}{3}M$ and $\\tfrac{2}{3}M$:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `Mv_0 = \\tfrac{1}{3}Mv_L + \\tfrac{2}{3}Mv_H`, `v_H = \\dfrac{3v_0 - v_L}{2}`, `v_H = \\dfrac{3(${sf(v0)}) - ${sf(vL)}}{2}`, `v_H = ${q(vH, U.ms)}`]), S.say(vH >= 0 ? "Positive: the heavier piece still moves up." : "Negative: the heavier piece moves down.")],
    };
  }

  // Problems 11.67, 11.69: unknown mass or missing momentum
  function missing() {
    if (Math.random() < 0.5) {
      const vp = rnd(2.0, 3.0, 2) * 1e6, f = pick([0.20, 0.25, 0.30]), A = pick([4, 7, 9, 12, 14, 16]);
      const vt = 1 * (vp + (1 - f) * vp) / A;
      if (!collOK([1, A], [vp, 0], [-(1 - f) * vp, vt])) return missing();   // no kinetic energy gained
      return {
        title: "Conservation: Find an Unknown Mass",
        intro: `A proton (mass 1 u) moving at $${sf(vp / 1e6)}\\times10^6$ m/s hits a target nucleus at rest head-on. The proton bounces straight back with its speed reduced by ${f * 100}%, and the nucleus moves forward at $${sf(vt / 1e5)}\\times10^5$ m/s. What is the nucleus's mass in atomic mass units?` + credit("Problem 67"),
        parts: [num("Mass of the nucleus", "M", "\\text{ u}", A)],
        steps: [S.say("Take the proton's starting direction as +. The proton bounces back at $" + (1 - f) + "v_p$:"),
          L([`\\Sigma p_i = \\Sigma p_f`, `(1)v_p = (1)(-${1 - f}v_p) + MV`, `M = \\dfrac{(1 + ${1 - f})v_p}{V}`, `M = \\dfrac{(${sf(2 - f)})(${sf(vp)})}{${sf(vt)}}`, `M = ${sf(A)}\\text{ u}`])],
      };
    }
    const vp = rnd(0.8, 1.5, 1) * 1e5, ve = rnd(2.0, 4.0, 1) * 1e7, mp = 1.67e-27, me = 9.11e-31, pp = mp * vp, pe = me * ve, pn = pe - pp;
    return {
      title: "Conservation: A Missing Particle",
      intro: `A neutron at rest decays into a proton ($1.67\\times10^{-27}$ kg) and an electron ($9.11\\times10^{-31}$ kg) that fly off in opposite directions. The proton moves at $${sf(vp / 1e5)}\\times10^5$ m/s and the electron at $${sf(ve / 1e7)}\\times10^7$ m/s. Take the electron's direction as +. Calculate the total momentum of the proton and electron, and the momentum a third, unseen particle (a neutrino) must carry.` + credit("Problem 69"),
      parts: [num("Total momentum of proton + electron (+ electron's way), in units of $10^{-23}$ kg·m/s", "p\\times10^{23}", "", pn * 1e23),
        num("Neutrino's momentum in units of $10^{-23}$ kg·m/s (+ electron's way)", "p_\\nu\\times10^{23}", "", -pn * 1e23),
        choice("Was momentum conserved without the neutrino?", ["No, the total is not zero", "Yes"], 0)],
      steps: [S.part(0, "Total momentum of the two seen particles"),
        L([`p_e = m_ev_e = (9.11\\times10^{-31})(${sf(ve)}) = ${sf(pe * 1e23)}\\times10^{-23}`, `p_p = -m_pv_p = -(1.67\\times10^{-27})(${sf(vp)}) = ${sf(-pp * 1e23)}\\times10^{-23}`, `p_e + p_p = ${sf(pn * 1e23)}\\times10^{-23}\\text{ kg·m/s}`]),
        S.part(1, "The neutrino"), S.say("The neutron was at rest, so the total must be zero. The neutrino carries the rest, in the opposite direction:"),
        L([`p_\\nu = -(p_e + p_p) = ${sf(-pn * 1e23)}\\times10^{-23}\\text{ kg·m/s}`]),
        S.part(2, "Was it conserved?"), S.say("Without the neutrino the momenta don't add to zero. That puzzle led Pauli to propose the neutrino in 1930.")],
    };
  }

  // Conceptual 11.9, 11.11, 11.6: systems and collisions
  const SYS_CONCEPTS = [
    ["A golf club keeps moving forward after it hits a ball. Is momentum conserved during the hit?",
      ["Yes, for the club + ball system during the brief hit", "No, because the club keeps moving", "Only for the ball"],
      ["During the brief hit the club and ball push on each other (internal forces). Outside forces are small next to them, so the system's momentum is conserved. The club slows down a little; the ball takes that momentum.", "The club still moving doesn't break conservation: it just has less momentum than before.", "The ball alone gets an impulse from the club, so its momentum changes."], "9"],
    ["A moving ball hits a ball at rest. Can both be at rest after the collision?",
      ["No: the total momentum before was not zero, so it can't be zero after", "Yes, if the collision is perfectly inelastic", "Yes, if the balls have equal mass"],
      ["The system's momentum is conserved and it started nonzero, so something must still be moving.", "Stuck together, they still move with the total momentum.", "Equal masses can transfer all the momentum to the second ball, but not make it vanish."], "11"],
    ["A moving ball hits a ball at rest. Can one of them be at rest after?",
      ["Yes: in an elastic head-on collision of equal masses the first ball stops", "No, both must keep moving", "Only if they stick together"],
      ["Example: a cue ball hits another billiard ball head-on and stops; the second ball takes all the momentum.", "One ball can carry all of the momentum.", "If they stick together they move together, so neither is at rest."], "11"],
    ["Two identical bullets hit equal-mass blocks at the same speed. One embeds in a wood block; the other bounces back off a steel block. Which block ends up faster?",
      ["The steel block", "The wood block", "They move at the same speed"],
      ["The bounced bullet's momentum changes more (it reverses), so it gives the block a bigger impulse.", "Stopping in the wood gives the block only the bullet's momentum; reversing gives more.", "The bullets' momentum changes are different, so the blocks' momenta are too."], "6"],
  ];
  function systemIdeas() {
    const pickd = shuffle(SYS_CONCEPTS).slice(0, 3);
    return {
      title: "Systems: Concept Check",
      intro: "Choose the best answer to each question." + credit(`Conceptual Questions ${[...new Set(pickd.map(x => x[3]))].sort((a, b) => a - b).join(", ")}`),
      parts: pickd.map(([qq, opts, whys]) => mc(qq, opts, whys)),
      steps: pickd.flatMap(([, opts, whys], j) => [S.part(j, opts[0]), S.say(whys[0])]),
    };
  }

  // =====================================================================
  // 4.4 Elastic and inelastic collisions
  // =====================================================================

  // Ex. 11.18, 11.24: perfectly inelastic, then how much kinetic energy is lost
  function inelasticKE() {
    const m = pick([0.050, 0.10, 0.20, 0.30]), M = pick([0.50, 1.0, 2.0]), v0 = rnd(5, 15, 0);
    const vf = m * v0 / (m + M), Ki = 0.5 * m * v0 * v0, Kf = 0.5 * (m + M) * vf * vf, pct = (Ki - Kf) / Ki * 100;
    if (!collOK([m, M], [v0, 0], [vf, vf])) return inelasticKE();
    return {
      title: "Inelastic Collisions: How Much KE Is Lost?",
      intro: `${An(sf(m))} ${sf(m)} kg ball of clay moving at ${v0} m/s hits and sticks to ${an(sf(M))} ${sf(M)} kg block at rest on a surface with negligible friction.` + credit("Exercises 18 and 24"),
      parts: [num("Speed just after", "v_f", U.ms, vf), num("Kinetic energy before", "K_i", U.J, Ki), num("Kinetic energy after", "K_f", U.J, Kf), num("Percent of the kinetic energy lost", "\\%", U.pct, pct, { abs: 0.6 })],
      steps: [S.part(0, "Speed after"), S.say("System: clay + block. Momentum is conserved; they stick together:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `mv_0 = (m + M)v_f`, `v_f = \\dfrac{(${sf(m)})(${v0})}{${sf(m + M)}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(1, "KE before"), L([`K_i = \\tfrac{1}{2}mv_0^2`, `K_i = \\tfrac{1}{2}(${sf(m)})(${v0})^2`, `K_i = ${q(Ki, U.J)}`]),
        S.part(2, "KE after"), L([`K_f = \\tfrac{1}{2}(m + M)v_f^2`, `K_f = \\tfrac{1}{2}(${sf(m + M)})(${sf(vf)})^2`, `K_f = ${q(Kf, U.J)}`]),
        S.part(3, "Percent lost"), S.say("The fraction lost is the drop in kinetic energy divided by the starting kinetic energy:"),
        L([`\\text{percent lost} = \\dfrac{K_i - K_f}{K_i}(100\\%)`, `\\text{percent lost} = \\dfrac{${sf(Ki)} - ${sf(Kf)}}{${sf(Ki)}}(100\\%)`, `\\text{percent lost} = ${sf(pct)}\\%`]),
        S.say("The kinetic energy decreased, so the collision is inelastic. The lost energy went into heating and deforming the clay.")],
    };
  }

  // Ex. 11.21: tackle, then slide with friction
  function tackleSlide() {
    const m1 = rnd(55, 85, 0), v1 = rnd(4.0, 7.0, 1), m2 = rnd(90, 130, 0), v2 = rnd(2.0, 5.0, 1), mu = pick([0.25, 0.30, 0.40]);
    const vf = (m1 * v1 - m2 * v2) / (m1 + m2), d = vf * vf / (2 * mu * G);
    if (Math.abs(vf) < 0.2 || !collOK([m1, m2], [v1, -v2], [vf, vf])) return tackleSlide();
    return {
      title: "Inelastic Collisions: Tackle, Then Slide",
      intro: `${An(m1)} ${m1} kg running back moving at ${sf(v1)} m/s is met head-on by ${an(m2)} ${m2} kg linebacker moving at ${sf(v2)} m/s. The linebacker grabs him and they slide together. The coefficient of kinetic friction with the turf is ${mu}. Take the running back's direction as +. Use $g = 10\\text{ m/s}^2$.` + credit("Exercise 21"),
      parts: [num("Velocity just after the tackle (+ running back's way)", "v_f", U.ms, vf), num("Distance they slide", "d", U.m, d)],
      steps: [S.part(0, "Velocity after"), S.say("System: both players. The tackle is quick, so momentum is conserved:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 - m_2v_2 = (m_1 + m_2)v_f`, `v_f = \\dfrac{(${m1})(${sf(v1)}) - (${m2})(${sf(v2)})}{${m1 + m2}}`, `v_f = ${q(vf, U.ms)}`]),
        S.say(vf > 0 ? "Positive: they slide the running back's way." : "Negative: they slide the linebacker's way."),
        S.part(1, "Sliding distance"), S.say("Friction does negative work until they stop:"),
        L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}(m_1 + m_2)v_f^2 - \\mu_k(m_1 + m_2)g\\,d = 0`, `d = \\dfrac{v_f^2}{2\\mu_k g}`, `d = \\dfrac{(${sf(vf)})^2}{2(${mu})(10)} = ${q(d, U.m)}`])],
    };
  }

  // Ex. 11.22, 11.23; Problems 11.64, 11.65: elastic collisions in one dimension
  function elastic1D() {
    const both = Math.random() < 0.5;
    const m1 = pick([50, 100, 200]), m2 = pick([20, 100, 200, 300, 400]), v1 = rnd(2.0, 5.0, 1), v2 = both ? -rnd(1.0, 3.0, 1) : 0;
    const M = m1 + m2, v1f = ((m1 - m2) * v1 + 2 * m2 * v2) / M, v2f = ((m2 - m1) * v2 + 2 * m1 * v1) / M, vin = (m1 * v1 + m2 * v2) / M;
    if (!collOK([m1, m2], [v1, v2], [v1f, v2f])) return elastic1D();
    return {
      title: "Elastic Collisions: Head-On",
      intro: `${An(m1)} ${m1} g ball moving to the right at ${sf(v1)} m/s collides head-on with ${an(m2)} ${m2} g ball ${both ? `moving to the left at ${sf(-v2)} m/s` : "at rest"}. The collision is perfectly elastic. Take to the right as +.` + credit(both ? "Problems 64 and 65" : "Exercises 22 and 23") + (both ? "" : ""),
      parts: [num("Velocity of the first ball after (+ right)", "v_{1f}", U.ms, v1f), num("Velocity of the second ball after (+ right)", "v_{2f}", U.ms, v2f),
        ...(both ? [num("If instead they stuck together: their velocity (+ right)", "v_f", U.ms, vin)] : [])],
      steps: [S.say("Elastic: both momentum and kinetic energy are conserved. Write both:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 + m_2v_2 = m_1v_{1f} + m_2v_{2f}`, `K_i = K_f`, `\\tfrac{1}{2}m_1v_1^2 + \\tfrac{1}{2}m_2v_2^2 = \\tfrac{1}{2}m_1v_{1f}^2 + \\tfrac{1}{2}m_2v_{2f}^2`]),
        S.say("Solve the two together: move each ball's terms to one side, factor the energy equation as a difference of squares, and divide it by the momentum equation. That gives the relative-speed rule (the speed of separation equals the speed of approach):"),
        L([`v_{2f} - v_{1f} = v_1 - v_2`]),
        S.part(0, "First ball"), S.say("Put $v_{2f} = v_{1f} + (v_1 - v_2)$ into the momentum equation and solve for $v_{1f}$:"), L([`v_{1f} = \\dfrac{(m_1 - m_2)v_1 + 2m_2v_2}{m_1 + m_2}`, `v_{1f} = \\dfrac{(${m1 - m2})(${sf(v1)}) + 2(${m2})(${sf(v2)})}{${M}}`, `v_{1f} = ${q(v1f, U.ms)}`]),
        S.part(1, "Second ball"), L([`v_{2f} = v_{1f} + (v_1 - v_2)`, `v_{2f} = ${pv(v1f)} + (${sf(v1)} - ${pv(v2)})`, `v_{2f} = ${q(v2f, U.ms)}`]),
        ...(both ? [S.part(2, "If they stuck together"), L([`\\Sigma p_i = \\Sigma p_f`, `m_1v_1 + m_2v_2 = (m_1 + m_2)v_f`, `v_f = \\dfrac{(${m1})(${sf(v1)}) + (${m2})(${pv(v2)})}{${M}}`, `v_f = ${q(vin, U.ms)}`])] : []),
        S.say("Check: the kinetic energy before and after the elastic collision should match.")],
    };
  }

  // Problems 11.63, Challenge 11.81, Conceptual 11.13: ballistic pendulums
  function pendulum() {
    const v = pick(["classic", "elastic", "wire"]);
    if (v === "classic") {
      const m = pick([0.010, 0.020]), M = pick([1.0, 1.5, 2.0]), Lp = pick([1.0, 1.5, 2.0]), th = rnd(15, 40, 0);
      const h = Lp * (1 - Math.cos(th * D2R)), V = Math.sqrt(2 * G * h), vb = (m + M) * V / m;
      if (!collOK([m, M], [vb, 0], [V, V])) return pendulum();
      return {
        title: "Inelastic Collisions: Ballistic Pendulum",
        intro: `${An(sf(m))} ${sf(m)} kg bullet is fired into ${an(sf(M))} ${sf(M)} kg wood block hanging from ${an(sf(Lp))} ${sf(Lp)}-m-long string. The bullet stops in the block, which swings up to an angle of ${th}° from vertical. Use $g = 10\\text{ m/s}^2$.` + credit("Conceptual Question 13 and Problem 63"),
        parts: [num("Height the block rises", "h", U.m, h), num("Speed of the block + bullet just after the hit", "V", U.ms, V), num("Speed of the bullet", "v_b", U.ms, vb)],
        steps: [S.part(0, "Height"), S.say("The block hangs $L$ below the pivot at the bottom and $L\\cos\\theta$ below it at the top of the swing:"), L([`h = L - L\\cos\\theta`, `h = (${sf(Lp)})(1 - \\cos ${th}^\\circ)`, `h = ${q(h, U.m)}`]),
          S.part(1, "Speed after the hit"), S.say("During the swing, mechanical energy is conserved (block–bullet–Earth system):"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 + 0 = 0 + (m + M)gh`, `V = \\sqrt{2gh}`, `V = \\sqrt{2(10)(${sf(h)})}`, `V = ${q(V, U.ms)}`]),
          S.part(2, "Bullet speed"), S.say("During the hit, momentum is conserved but kinetic energy is not (the bullet sticks):"), L([`\\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V`, `v_b = \\dfrac{(${sf(m + M)})(${sf(V)})}{${sf(m)}}`, `v_b = ${q(vb, U.ms)}`])],
      };
    }
    if (v === "elastic") {
      const m = pick([0.020, 0.050]), M = pick([0.10, 0.20]), Lp = 1.0, th = rnd(30, 60, 0);
      const h = Lp * (1 - Math.cos(th * D2R)), V = Math.sqrt(2 * G * h), v0 = V * (m + M) / (2 * m), vfb = (m - M) / (m + M) * v0;
      if (!collOK([m, M], [v0, 0], [vfb, V])) return pendulum();
      return {
        title: "Elastic Collisions: Ball Hits a Pendulum",
        intro: `${An(sf(m))} ${sf(m)} kg ball is fired horizontally at speed $v_0$ toward ${an(sf(M))} ${sf(M)} kg ball hanging at rest from ${an(sf(Lp))} ${sf(Lp)}-m-long string. The collision is head-on and perfectly elastic, and the hanging ball swings out to ${th}° from vertical. Use $g = 10\\text{ m/s}^2$.` + credit("Problem 63"),
        parts: [num("Speed of the hanging ball just after the hit", "V", U.ms, V), num("Speed $v_0$ of the fired ball", "v_0", U.ms, v0)],
        steps: [S.part(0, "Hanging ball after the hit"), S.say("The ball rises $h = L - L\\cos\\theta$. Energy during the swing (ball–Earth system):"), L([`h = L - L\\cos\\theta`, `h = (${sf(Lp)})(1 - \\cos ${th}^\\circ)`, `h = ${sf(h)}\\text{ m}`, `K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}MV^2 = Mgh`, `V = \\sqrt{2gh}`, `V = \\sqrt{2(10)(${sf(h)})}`, `V = ${q(V, U.ms)}`]),
          S.part(1, "Fired ball"), S.say("Elastic, target at rest: momentum and kinetic energy are both conserved."),
          L([`\\Sigma p_i = \\Sigma p_f`, `mv_0 = mv_f + MV`, `K_i = K_f`, `\\tfrac{1}{2}mv_0^2 = \\tfrac{1}{2}mv_f^2 + \\tfrac{1}{2}MV^2`]),
          S.say("Factor the energy equation as $m(v_0 - v_f)(v_0 + v_f) = MV^2$ and divide it by the momentum equation, $m(v_0 - v_f) = MV$. That leaves the relative-speed rule:"),
          L([`v_0 + v_f = V`]),
          S.say("Put $v_f = V - v_0$ into the momentum equation and solve for $v_0$:"),
          L([`mv_0 = m(V - v_0) + MV`, `2mv_0 = (m + M)V`, `v_0 = \\dfrac{m + M}{2m}V`, `v_0 = \\dfrac{${sf(m + M)}}{2(${sf(m)})}(${sf(V)})`, `v_0 = ${q(v0, U.ms)}`])],
      };
    }
    const M = pick([15, 20, 25]), m = pick([0.5, 1.0]), Lp = pick([1.5, 2.0]), T = pick([350, 400, 500]);
    const V = Math.sqrt((T - (M + m) * G) * Lp / (M + m)), vmax = (M + m) * V / m;
    if (!collOK([m, M], [vmax, 0], [V, V])) return pendulum();
    return {
      title: "Inelastic Collisions: Don't Break the Wire",
      intro: `${An(M)} ${M} kg wood ball hangs from ${an(sf(Lp))} ${sf(Lp)}-m-long wire that breaks at a tension of ${T} N. ${An(sf(m))} ${sf(m)} kg projectile moving horizontally embeds itself in the ball. What is the greatest speed the projectile can have without breaking the wire? Use $g = 10\\text{ m/s}^2$.` + credit("Challenge Problem 81"),
      parts: [num("Largest speed of ball + projectile just after", "V", U.ms, V), num("Largest projectile speed", "v", U.ms, vmax)],
      steps: [S.part(0, "Speed after the hit"), S.say("Right after the hit, the ball moves in a circle at the bottom of its swing. Net force toward the center (up):"),
        L([`\\Sigma F = \\dfrac{mv^2}{r}`, `T - (M + m)g = \\dfrac{(M + m)V^2}{L}`, `V = \\sqrt{\\dfrac{(T - (M + m)g)L}{M + m}}`, `V = \\sqrt{\\dfrac{(${T} - ${sf((M + m) * G)})(${sf(Lp)})}{${sf(M + m)}}}`, `V = ${q(V, U.ms)}`]),
        S.part(1, "Projectile speed"), S.say("Momentum is conserved during the hit:"), L([`\\Sigma p_i = \\Sigma p_f`, `mv = (M + m)V`, `v = \\dfrac{(${sf(M + m)})(${sf(V)})}{${sf(m)}}`, `v = ${q(vmax, U.ms)}`])],
    };
  }

  // Problems 11.49, 11.56: bullet into a block that slides (friction) or compresses a spring
  function bulletBlock() {
    if (Math.random() < 0.5) {
      const m = pick([0.010, 0.015]), M = pick([5, 10]), mu = pick([0.20, 0.30]), d = rnd(3.0, 9.0, 1) / 100;
      const V = Math.sqrt(2 * mu * G * d), vb = (m + M) * V / m;
      if (!collOK([m, M], [vb, 0], [V, V])) return bulletBlock();
      return {
        title: "Inelastic Collisions: Bullet Into a Sliding Block",
        intro: `${An(sf(m))} ${sf(m)} kg bullet is fired into ${an(M)} ${M} kg wood block at rest on a table. The block, with the bullet inside, slides ${sf(d * 100)} cm before stopping. The coefficient of kinetic friction is ${mu}. Use $g = 10\\text{ m/s}^2$.` + credit("Problem 49"),
        parts: [num("Speed of block + bullet just after the hit", "V", U.ms, V), num("Speed of the bullet", "v_b", U.ms, vb)],
        steps: [S.part(0, "Speed after the hit"), S.say("Friction does negative work until the block stops:"), L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = \\mu_k(m + M)g\\,d`, `V = \\sqrt{2\\mu_kgd} = \\sqrt{2(${mu})(10)(${sf(d)})} = ${q(V, U.ms)}`]),
          S.part(1, "Bullet speed"), L([`\\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V`, `v_b = \\dfrac{(${sf(m + M)})(${sf(V)})}{${sf(m)}} = ${q(vb, U.ms)}`])],
      };
    }
    const m = pick([0.010, 0.020]), M = pick([1.0, 2.0]), k = pick([40, 50, 80]), d = rnd(20, 50, 0) / 100;
    // block hangs at equilibrium; bullet moves it up d; energy from equilibrium: ½kd² + (m+M)g d? Keep the level version.
    const V = d * Math.sqrt(k / (m + M)), vb = (m + M) * V / m;
    if (!collOK([m, M], [vb, 0], [V, V])) return bulletBlock();
    return {
      title: "Inelastic Collisions: Bullet Into a Block on a Spring",
      intro: `${An(sf(M))} ${sf(M)} kg block rests on a level surface with negligible friction, touching a horizontal spring ($k = ${k}$ N/m) whose other end is fixed. ${An(sf(m))} ${sf(m)} kg bullet is fired into the block along the spring's axis and stops inside it. The spring compresses ${sf(d * 100)} cm at most.` + credit("Problem 56"),
      parts: [num("Speed of block + bullet just after the hit", "V", U.ms, V), num("Speed of the bullet", "v_b", U.ms, vb)],
      steps: [S.part(0, "Speed after the hit"), S.say("After the hit, the kinetic energy turns into spring energy:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}(m + M)V^2 = \\tfrac{1}{2}kd^2`, `V = d\\sqrt{\\dfrac{k}{m + M}} = (${sf(d)})\\sqrt{\\dfrac{${k}}{${sf(m + M)}}} = ${q(V, U.ms)}`]),
        S.part(1, "Bullet speed"), L([`\\Sigma p_i = \\Sigma p_f`, `mv_b = (m + M)V`, `v_b = \\dfrac{(${sf(m + M)})(${sf(V)})}{${sf(m)}} = ${q(vb, U.ms)}`])],
    };
  }

  // Ex. 11.25, Problem 11.55: slide down, then collide (stick or elastic)
  function chute() {
    const h = rnd(1.0, 3.5, 1), k = pick([2, 3]), stick = Math.random() < 0.5, v1 = Math.sqrt(2 * G * h);
    if (stick) {
      const vf = v1 / (1 + k);
      if (!collOK([1, k], [v1, 0], [vf, vf])) return chute();
      return {
        title: "Collisions: Slide Down, Then Stick",
        intro: `A package of mass $m$ slides from rest down ${an(sf(h))} ${sf(h)}-m-high chute with negligible friction and hits a package of mass ${k}$m$ sitting at the bottom. They stick together. Calculate their speed just after the collision. Use $g = 10\\text{ m/s}^2$.` + credit("Exercise 25"),
        parts: [num("Speed at the bottom of the chute", "v_1", U.ms, v1), num("Speed of both just after", "v_f", U.ms, vf)],
        steps: [S.part(0, "Speed at the bottom"), L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv_1^2`, `v_1 = \\sqrt{2gh}`, `v_1 = \\sqrt{2(10)(${sf(h)})}`, `v_1 = ${q(v1, U.ms)}`]),
          S.part(1, "After sticking"), L([`\\Sigma p_i = \\Sigma p_f`, `mv_1 = (m + ${k}m)v_f`, `v_f = \\dfrac{v_1}{${k + 1}}`, `v_f = ${q(vf, U.ms)}`])],
      };
    }
    const v1f = (1 - k) / (1 + k) * v1, v2f = 2 / (1 + k) * v1, h2 = v1f * v1f / (2 * G);
    if (!collOK([1, k], [v1, 0], [v1f, v2f])) return chute();
    return {
      title: "Collisions: Slide Down, Bounce Back Up",
      intro: `A package of mass $m$ slides from rest down ${an(sf(h))} ${sf(h)}-m-high chute with negligible friction and hits a package of mass ${k}$m$ at the bottom. The collision is perfectly elastic. How high back up the chute does the first package go? Use $g = 10\\text{ m/s}^2$.` + credit("Exercise 25 and Problem 55"),
      parts: [num("Speed at the bottom", "v_1", U.ms, v1), num("First package's speed just after (magnitude)", "|v_{1f}|", U.ms, Math.abs(v1f)), num("Height it rebounds to", "h_2", U.m, h2)],
      steps: [S.part(0, "Speed at the bottom"), S.say("Energy on the way down (package–Earth system):"), L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv_1^2`, `v_1 = \\sqrt{2gh}`, `v_1 = \\sqrt{2(10)(${sf(h)})}`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(1, "After the elastic collision"), S.say(`Elastic: momentum and kinetic energy are both conserved. Call the packages' final velocities $v_{1f}$ and $v_{2f}$ (toward the second package is +):`),
        L([`\\Sigma p_i = \\Sigma p_f`, `mv_1 = mv_{1f} + ${k}mv_{2f}`, `K_i = K_f`, `\\tfrac{1}{2}mv_1^2 = \\tfrac{1}{2}mv_{1f}^2 + \\tfrac{1}{2}(${k}m)v_{2f}^2`]),
        S.say("Factor the energy equation as a difference of squares and divide it by the momentum equation. That gives $v_1 + v_{1f} = v_{2f}$. Put that into the momentum equation and solve for $v_{1f}$:"),
        L([`mv_1 = mv_{1f} + ${k}m(v_1 + v_{1f})`, `v_{1f} = \\dfrac{1 - ${k}}{1 + ${k}}v_1`, `v_{1f} = ${sf((1 - k) / (1 + k))}(${sf(v1)})`, `v_{1f} = ${q(v1f, U.ms)}`]),
        S.say("Negative: the first package bounces back up the chute."),
        S.part(2, "Rebound height"), S.say("Energy on the way back up:"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_{1f}^2 = mgh_2`, `h_2 = \\dfrac{v_{1f}^2}{2g}`, `h_2 = \\dfrac{(${sf(v1f)})^2}{2(10)}`, `h_2 = ${q(h2, U.m)}`]),
        S.say(`Shortcut: $h_2 = \\left(\\dfrac{${k - 1}}{${k + 1}}\\right)^2 h$.`)],
    };
  }

  // Problem 11.57: collision, then a loop-the-loop
  function loopCollision() {
    const m = pick([0.10, 0.20]), M = pick([0.20, 0.30, 0.40]), R = pick([0.30, 0.40, 0.50]), stick = Math.random() < 0.5;
    const vb = Math.sqrt(5 * G * R), vm = stick ? (m + M) / m * vb : (m + M) / (2 * m) * vb, vmf = stick ? vb : (m - M) / (m + M) * vm;
    if (!collOK([m, M], [vm, 0], [vmf, vb])) return loopCollision();
    return {
      title: "Collisions: Make It Around the Loop",
      intro: `${An(sf(m))} ${sf(m)} kg block slides at speed $v_m$ on a track with negligible friction and hits ${an(sf(M))} ${sf(M)} kg block at rest at the bottom of a vertical loop of radius ${sf(R)} m. The collision is ${stick ? "perfectly inelastic (the blocks stick together, and both go around the loop)" : "perfectly elastic (only the second block goes around the loop)"}. What is the smallest $v_m$ that gets the loop-the-loop done without falling off? Use $g = 10\\text{ m/s}^2$.` + credit("Problem 57"),
      parts: [num("Smallest speed at the bottom of the loop", "v_{bot}", U.ms, vb), num("Smallest $v_m$", "v_m", U.ms, vm)],
      steps: [S.part(0, "Speed needed at the bottom"), S.say("Call the mass that goes around the loop $m_L$ (it cancels). At the top, the smallest speed has gravity alone as the centripetal force (the track's normal force is zero there):"),
        L([`\\Sigma F = \\dfrac{m_Lv_{top}^2}{R}`, `m_Lg = \\dfrac{m_Lv_{top}^2}{R}`, `v_{top}^2 = gR`]),
        S.say("Energy from the bottom to the top (a rise of $2R$):"),
        L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}m_Lv_{bot}^2 = \\tfrac{1}{2}m_Lv_{top}^2 + m_Lg(2R)`, `\\tfrac{1}{2}v_{bot}^2 = \\tfrac{1}{2}gR + g(2R)`, `v_{bot} = \\sqrt{5gR}`, `v_{bot} = \\sqrt{5(10)(${sf(R)})}`, `v_{bot} = ${q(vb, U.ms)}`]),
        S.part(1, "Speed before the collision"), ...(stick ? [L([`\\Sigma p_i = \\Sigma p_f`, `mv_m = (m + M)v_{bot}`, `v_m = \\dfrac{${sf(m + M)}}{${sf(m)}}(${sf(vb)})`, `v_m = ${q(vm, U.ms)}`])]
          : [S.say("Elastic: momentum and kinetic energy are both conserved. The first block ends with velocity $v_f$:"),
            L([`\\Sigma p_i = \\Sigma p_f`, `mv_m = mv_f + Mv_{bot}`, `K_i = K_f`, `\\tfrac{1}{2}mv_m^2 = \\tfrac{1}{2}mv_f^2 + \\tfrac{1}{2}Mv_{bot}^2`]),
            S.say("Factor the energy equation as a difference of squares and divide it by the momentum equation. That gives $v_m + v_f = v_{bot}$. Put $v_f = v_{bot} - v_m$ into the momentum equation:"),
            L([`mv_m = m(v_{bot} - v_m) + Mv_{bot}`, `v_m = \\dfrac{m + M}{2m}v_{bot}`, `v_m = \\dfrac{${sf(m + M)}}{2(${sf(m)})}(${sf(vb)})`, `v_m = ${q(vm, U.ms)}`])])],
    };
  }

  // Problem 11.50: rescue package across a river
  function rescue() {
    const H = pick([80, 125, 180, 200]), w = pick([20, 25, 30, 40]), M = pick([4.0, 5.0]), m = pick([0.8, 1.0]);
    const t = Math.sqrt(2 * H / G), V = w / t, v = (m + M) * V / m;
    if (!collOK([m, M], [v, 0], [V, V])) return rescue();
    return {
      title: "Collisions: Get the Package Across",
      intro: `${An(sf(M))} ${sf(M)} kg package sits at the edge of ${an(H)} ${H}-m-high cliff. You must get it across ${an(w)} ${w}-m-wide river at the bottom (measured from the base of the cliff). You fire ${an(sf(m))} ${sf(m)} kg rocket horizontally into the package; it sticks, and the two fly off the cliff together. What is the smallest speed the rocket must have just before impact? Ignore air resistance; use $g = 10\\text{ m/s}^2$.` + credit("Problem 50"),
      parts: [num("Time to fall", "t", U.s, t), num("Smallest launch speed of rocket + package", "V", U.ms, V), num("Smallest rocket speed", "v", U.ms, v)],
      steps: [S.part(0, "Fall time"), L([`y_f = \\tfrac{1}{2}a_yt^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}(-10)t^2 + ${H}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Launch speed"), L([`x_f = v_{ix}t`, `V = \\dfrac{${w}}{${sf(t)}} = ${q(V, U.ms)}`]),
        S.part(2, "Rocket speed"), S.say("Momentum is conserved during the hit:"), L([`\\Sigma p_i = \\Sigma p_f`, `mv = (m + M)V`, `v = \\dfrac{(${sf(m + M)})(${sf(V)})}{${sf(m)}}`, `v = ${q(v, U.ms)}`])],
    };
  }

  // Challenge 11.83: spring pushes two moving carts apart
  function springCarts() {
    const m1 = pick([0.10, 0.20]), m2 = pick([0.30, 0.40]), v = rnd(0.5, 1.5, 1), k = pick([80, 100, 120]), x = pick([0.03, 0.04, 0.05]);
    const M = m1 + m2, Us = 0.5 * k * x * x;
    // solve: m1 v1 + m2 v2 = M v ; ½m1v1² + ½m2v2² = ½Mv² + Us. With v1 = v - a, v2 = v + b, m1 a = m2 b.
    const a = Math.sqrt(2 * Us * m2 / (m1 * M)), b = m1 * a / m2, v1 = v - a, v2 = v + b;
    if (!collOK([m1, m2], [v, v], [v1, v2], { explosive: true })) return springCarts();   // spring push: K may grow, but the carts can't pass through each other
    return {
      title: "Explosions: Spring Pushes Moving Carts Apart",
      intro: `${An(m1 * 1000)} ${m1 * 1000} g cart (left) and ${an(m2 * 1000)} ${m2 * 1000} g cart (right) slide to the right together at ${sf(v)} m/s on an air track. A spring ($k = ${k}$ N/m) between them is compressed ${sf(x * 100)} cm and held by a string. The string burns through. Calculate each cart's velocity afterward (+ right).` + credit("Challenge Problem 83"),
      parts: [num("Energy stored in the spring", "U_s", U.J, Us), num("Left cart's velocity (+ right)", "v_1", U.ms, v1), num("Right cart's velocity (+ right)", "v_2", U.ms, v2)],
      steps: [S.part(0, "Spring energy"), L([`U_s = \\tfrac{1}{2}kx^2`, `U_s = \\tfrac{1}{2}(${k})(${x})^2`, `U_s = ${q(Us, U.J)}`]),
        S.say("Easiest view: ride along with the carts at " + sf(v) + " m/s. In that frame they start at rest. Call their speeds in that frame $u_1$ (left cart, moving left) and $u_2$ (right cart, moving right). Momentum and energy (carts + spring):"),
        L([`\\Sigma p_i = \\Sigma p_f`, `0 = -m_1u_1 + m_2u_2`, `K_i + U_i = K_f + U_f`, `0 + U_s = \\tfrac{1}{2}m_1u_1^2 + \\tfrac{1}{2}m_2u_2^2`]),
        S.say("Put $u_2 = \\dfrac{m_1}{m_2}u_1$ into the energy equation and solve for $u_1$:"),
        L([`u_1 = \\sqrt{\\dfrac{2U_sm_2}{m_1(m_1 + m_2)}}`, `u_1 = ${sf(a)}\\text{ m/s}`, `u_2 = \\dfrac{m_1}{m_2}u_1`, `u_2 = ${sf(b)}\\text{ m/s}`]),
        S.say("Back in the ground frame, add the carts' shared velocity to each:"),
        S.part(1, "Left cart"), L([`v_1 = v - u_1`, `v_1 = ${sf(v)} - ${sf(a)}`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(2, "Right cart"), L([`v_2 = v + u_2`, `v_2 = ${sf(v)} + ${sf(b)}`, `v_2 = ${q(v2, U.ms)}`]),
        S.say("Check in the ground frame: total momentum is still $(m_1 + m_2)(" + sf(v) + ")$.")],
    };
  }

  // Problem 11.45: asteroid hits Earth
  function asteroid() {
    const m = rnd(0.5, 5.0, 1) * 1e13, v = rnd(2.0, 5.0, 1) * 1e4, ME = 6.0e24, V = m * v / (ME + m), orb = 2 * Math.PI * 1.5e11 / (365.25 * 24 * 3600), pct = V / orb * 100;
    return {
      title: "Inelastic Collisions: Asteroid Hits Earth",
      intro: `An asteroid of mass $${sf(m / 1e13)}\\times10^{13}$ kg hits Earth ($6.0\\times10^{24}$ kg) at $${sf(v / 1e4)}\\times10^4$ m/s and stays. Use a frame in which Earth starts at rest. Earth orbits the Sun at $1.5\\times10^{11}$ m once a year.` + credit("Problem 45"),
      parts: [num("Earth's recoil speed, in units of $10^{-7}$ m/s", "V\\times10^7", "", V * 1e7), num("Recoil speed as a percent of Earth's orbital speed, in units of $10^{-10}$ %", "\\%\\times10^{10}", "", pct * 1e10)],
      steps: [S.part(0, "Recoil speed"), L([`mv = (M_E + m)V`, `V \\approx \\dfrac{mv}{M_E} = \\dfrac{(${sf(m)})(${sf(v)})}{6.0\\times10^{24}} = ${sf(V * 1e7)}\\times10^{-7}\\text{ m/s}`]),
        S.part(1, "Compare to the orbit"), L([`v_{orbit} = \\dfrac{2\\pi(1.5\\times10^{11})}{3.16\\times10^7\\text{ s}} = ${sf(orb)}\\text{ m/s}`, `\\dfrac{V}{v_{orbit}} = ${sf(pct * 1e10)}\\times10^{-10}\\%`]),
        S.say("Earth barely notices the momentum; the damage comes from the enormous kinetic energy released.")],
    };
  }

  // Conceptual 11.13 + CED 4.4: classify collisions
  function classify() {
    const m1 = pick([1.0, 2.0]), m2 = pick([1.0, 2.0, 3.0]), v1 = rnd(3, 6, 0);
    const kind = pick(["elastic", "inelastic", "perfect"]);
    let v1f, v2f;
    if (kind === "perfect") { v1f = v2f = m1 * v1 / (m1 + m2); }
    else if (kind === "elastic") { v1f = (m1 - m2) / (m1 + m2) * v1; v2f = 2 * m1 / (m1 + m2) * v1; }
    else { const e = 0.5; v2f = (m1 * v1 * (1 + e)) / (m1 + m2); v1f = v2f - e * v1; }
    const Ki = 0.5 * m1 * v1 * v1, Kf = 0.5 * m1 * v1f * v1f + 0.5 * m2 * v2f * v2f;
    if (!collOK([m1, m2], [v1, 0], [v1f, v2f])) return classify();
    const ans = Math.abs(Kf - Ki) < 1e-6 ? 0 : Math.abs(v1f - v2f) < 1e-9 ? 2 : 1;
    return {
      title: "Collisions: Elastic or Inelastic?",
      intro: `${An(sf(m1))} ${sf(m1)} kg cart moving at ${v1} m/s hits ${an(sf(m2))} ${sf(m2)} kg cart at rest. Afterward the first cart moves at ${sf(v1f)} m/s and the second at ${sf(v2f)} m/s (+ is the first cart's starting direction).` + credit("Conceptual Question 13 (CED 4.4 extension)"),
      parts: [num("Kinetic energy before", "K_i", U.J, Ki), num("Kinetic energy after", "K_f", U.J, Kf), choice("This collision is", ["Elastic", "Inelastic (but not perfectly)", "Perfectly inelastic"], ans)],
      steps: [S.say("Momentum is conserved in every collision; kinetic energy tells you the type."),
        S.part(0, "KE before"), L([`K_i = \\tfrac{1}{2}m_1v_1^2`, `K_i = \\tfrac{1}{2}(${sf(m1)})(${v1})^2`, `K_i = ${q(Ki, U.J)}`]),
        S.part(1, "KE after"), L([`K_f = \\tfrac{1}{2}m_1v_{1f}^2 + \\tfrac{1}{2}m_2v_{2f}^2`, `K_f = \\tfrac{1}{2}(${sf(m1)})(${sf(v1f)})^2 + \\tfrac{1}{2}(${sf(m2)})(${sf(v2f)})^2`, `K_f = ${q(Kf, U.J)}`]),
        S.part(2, "Type"), S.say(ans === 0 ? "$K_f = K_i$: elastic." : ans === 2 ? "The carts move together, so it is perfectly inelastic ($K_f < K_i$)." : "$K_f < K_i$ but they don't move together: inelastic, not perfectly.")],
    };
  }

  // Problem 11.66: a spring stops a cannon's recoil (momentum, then spring energy)
  function cannonSpring() {
    const M = pick([150, 200, 250]), m = pick([5, 8, 10]), k = pick([15000, 20000, 25000]), x = pick([0.40, 0.50, 0.60]);
    const V = x * Math.sqrt(k / M), u = M * V / m;
    if (!collOK([M, m], [0, 0], [-V, u], { explosive: true })) return cannonSpring();
    return {
      title: "Explosions: Spring Stops a Cannon's Recoil",
      intro: `${An(M)} ${M} kg cannon fires ${an(m)} ${m} kg cannonball horizontally. A spring with spring constant ${k} N/m sits behind the cannon, with its other end braced against the ship. The spring compresses ${sf(x)} m as it stops the cannon. Friction is negligible. Calculate the cannon's recoil speed and the cannonball's speed.` + credit("Problem 66"),
      parts: [num("Cannon's recoil speed just after firing", "V", U.ms, V, { traps: [[k * x / M, "The spring's energy, $\\tfrac{1}{2}kx^2$, equals the cannon's kinetic energy."]] }), num("Speed of the cannonball", "v", U.ms, u)],
      steps: [S.part(0, "Recoil speed"), S.say("After the shot, the cannon's kinetic energy is stored in the spring (cannon–spring system, no friction):"), L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}MV^2 = \\tfrac{1}{2}kx^2`, `V = x\\sqrt{\\dfrac{k}{M}}`, `V = (${sf(x)})\\sqrt{\\dfrac{${k}}{${M}}}`, `V = ${q(V, U.ms)}`]),
        S.part(1, "Cannonball"), S.say("During the shot (an instant, before the spring has compressed), the cannon–ball system starts at rest. Take the ball's direction as +, so the cannon recoils at $-V$:"), L([`\\Sigma p_i = \\Sigma p_f`, `0 = mv + M(-V)`, `v = \\dfrac{MV}{m}`, `v = \\dfrac{(${M})(${sf(V)})}{${m}}`, `v = ${q(u, U.ms)}`])],
    };
  }

  // Problem 11.72: three vehicles tangle at an intersection
  function threeVehicles() {
    const m1 = pick([1800, 2100, 2400]), v1 = pick([2.0, 3.0]), m2 = pick([1000, 1200, 1400]), v2 = pick([4.0, 5.0, 6.0]), m3 = pick([1400, 1500, 1600]), v3 = pick([8, 10, 12]);
    const M = m1 + m2 + m3, px = m1 * v1 + m3 * v3, py = m2 * v2, vx = px / M, vy = py / M, v = Math.hypot(vx, vy), a = deg(Math.atan2(vy, vx));
    if (!collOK([m3, m1], [v3, v1], [vx, vx]) || !collOK([m1, m2, m3], [[v1, 0], [0, v2], [v3, 0]], [[vx, vy], [vx, vy], [vx, vy]])) return threeVehicles();   // the rear car must be catching the truck
    return {
      title: "Momentum in 2-D: Three-Vehicle Pileup",
      diagram: arrows2D([{ deg: 0, len: m1 * v1 + m3 * v3, label: "east total" }, { deg: 90, len: m2 * v2, label: "north" }]),
      intro: `${An(m1)} ${m1} kg truck moves east at ${sf(v1)} m/s through an intersection. At the same instant it is hit from the side by ${an(m2)} ${m2} kg car moving north at ${sf(v2)} m/s and from behind by ${an(m3)} ${m3} kg car moving east at ${v3} m/s. The three vehicles tangle together and slide as one.` + credit("Problem 72"),
      parts: [num("Speed just after the collision", "v_f", U.ms, v), num("Direction, degrees north of east", "\\theta", U.deg, a)],
      steps: [S.part(0, "Speed"), S.say("Momentum is conserved in each direction during the brief collision. East is +x and north is +y:"),
        L([`\\Sigma p_{x,i} = \\Sigma p_{x,f}`, `m_1 v_1 + m_3 v_3 = (m_1 + m_2 + m_3)v_x`, `v_x = \\dfrac{(${m1})(${sf(v1)}) + (${m3})(${v3})}{${M}}`, `v_x = ${sf(vx)}\\text{ m/s}`]),
        L([`\\Sigma p_{y,i} = \\Sigma p_{y,f}`, `m_2 v_2 = (m_1 + m_2 + m_3)v_y`, `v_y = \\dfrac{(${m2})(${sf(v2)})}{${M}}`, `v_y = ${sf(vy)}\\text{ m/s}`]),
        S.say("The speed is the length of the velocity vector:"),
        L([`v_f = \\sqrt{v_x^2 + v_y^2}`, `v_f = \\sqrt{(${sf(vx)})^2 + (${sf(vy)})^2}`, `v_f = ${q(v, U.ms)}`]),
        S.part(1, "Direction"), L([`\\theta = \\tan^{-1}\\left(\\dfrac{v_y}{v_x}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(vy)}}{${sf(vx)}}\\right)`, `\\theta = ${sf(a)}^\\circ\\text{ north of east}`])],
    };
  }

  // Challenge 11.80: a moving ship blows into three pieces (1-D)
  function threePieces1D() {
    const M = pick([2.0, 3.0, 4.0]), V = pick([4.0, 5.0, 6.0]), m1 = pick([0.5, 0.6]), u1 = -pick([1.0, 2.0, 3.0]), m2 = pick([0.8, 1.0]), u2 = pick([1.0, 2.0]);
    const m3 = M - m1 - m2, u3 = (M * V - m1 * u1 - m2 * u2) / m3;
    return {
      title: "Explosions: Moving Object Breaks Into Three",
      intro: `${An(sf(M))} ${sf(M)} × 10⁶ kg spaceship cruises at ${sf(V)} × 10⁶ m/s when it blows apart into three pieces. ${An(sf(m1))} ${sf(m1)} × 10⁶ kg piece moves straight backward at ${sf(-u1)} × 10⁶ m/s. ${An(sf(m2))} ${sf(m2)} × 10⁶ kg piece continues forward at ${sf(u2)} × 10⁶ m/s. Take forward as +. Calculate the velocity of the third piece, in units of 10⁶ m/s.` + credit("Challenge Problem 80"),
      parts: [num("Mass of the third piece (×10⁶ kg)", "m_3", "", m3), num("Velocity of the third piece (×10⁶ m/s, + forward)", "v_3", "", u3, { traps: [[(M * V - m1 * -u1 - m2 * u2) / m3, "The backward piece has negative momentum: subtract a negative."]] })],
      steps: [S.say("The explosion's forces are internal, so the total momentum stays the same. Work in units of $10^6$:"),
        S.part(0, "Third mass"), L([`m_3 = ${sf(M)} - ${sf(m1)} - ${sf(m2)} = ${sf(m3)}`]),
        S.part(1, "Third velocity"), L([`MV = m_1 v_1 + m_2 v_2 + m_3 v_3`, `v_3 = \\dfrac{MV - m_1 v_1 - m_2 v_2}{m_3}`, `v_3 = \\dfrac{(${sf(M)})(${sf(V)}) - (${sf(m1)})(${sf(u1)}) - (${sf(m2)})(${sf(u2)})}{${sf(m3)}}`, `v_3 = ${sf(u3)}`]),
        S.say(`The third piece moves forward at ${sf(u3)} × 10⁶ m/s.`)],
    };
  }

  // Challenge 11.79, 11.82: a push-off given as a speed RELATIVE to the other object
  function relativeSplit() {
    if (Math.random() < 0.5) {
      const M = pick([800, 1000, 1200]), m = pick([60, 70, 80]), V = pick([3.0, 4.0, 5.0]), ur = pick([8, 10, 12]);
      const Vf = V + m * ur / (M + m);   // man runs left at ur relative to the cart
      return {
        title: "Conservation: Run Off a Rolling Cart",
        intro: `${An(M)} ${M} kg cart rolls to the right at ${sf(V)} m/s with negligible friction. ${An(m)} ${m} kg person stands on its right end and suddenly runs to the left at ${ur} m/s relative to the cart. Take right as +. Calculate the cart's velocity while the person runs.` + credit("Challenge Problem 79"),
        parts: [num("Cart's velocity", "V_f", U.ms, Vf, { traps: [[(M + m) * V / M + m * ur / M, "The person's speed is relative to the cart: their velocity is $V_f - ${ur}$, not $-${ur}$."], [V + m * ur / M, "The person's speed is relative to the moving cart: their velocity is $V_f - ${ur}$."]] })],
        steps: [S.say(`System: person + cart. The person's velocity relative to the ground is the cart's velocity minus ${ur} m/s:`),
          L([`(M + m)V = MV_f + m(V_f - ${ur})`, `(M + m)V = (M + m)V_f - m(${ur})`, `V_f = V + \\dfrac{m(${ur})}{M + m}`, `V_f = ${sf(V)} + \\dfrac{(${m})(${ur})}{${M + m}}`, `V_f = ${q(Vf, U.ms)}`])],
      };
    }
    const V = pick([1000, 1200, 1500]), ur = pick([30, 35, 40, 50]), n = pick([2, 3, 4]);
    const v2 = V + n * ur / (n + 1);
    return {
      title: "Explosions: Rocket Stage Separation",
      intro: `A two-stage rocket moves at ${V} m/s when its first stage runs out of fuel. Explosive bolts push the first stage backward at ${ur} m/s relative to the second stage. The first stage has ${n} times the mass of the second. Calculate the speed of the second stage after the separation.` + credit("Challenge Problem 82"),
      parts: [num("Speed of the second stage", "v_2", U.ms, v2, { traps: [[V + n * ur, "Use conservation of momentum with the first stage at $v_2 - ${ur}$."], [V + ur / (n + 1), "The heavier first stage is $${n}m$: check which mass multiplies the relative speed."]] })],
      steps: [S.say(`Let the second stage have mass $m$ and the first stage $${n}m$. The first stage moves at $v_2 - ${ur}$:`),
        L([`(${n + 1}m)(${V}) = m v_2 + ${n}m(v_2 - ${ur})`, `${n + 1}(${V}) = ${n + 1}v_2 - ${n}(${ur})`, `v_2 = ${V} + \\dfrac{${n}(${ur})}{${n + 1}}`, `v_2 = ${q(v2, U.ms)}`])],
    };
  }

  Object.assign(window.APC_PRACTICE4, {
    cannonSpring, threeVehicles, threePieces1D, relativeSplit,
    coupling, dropOut, recoil, throwMoving, pushOff, vectorGrid, stick2D, threePiece, glancing, xtGliders, bulletThrough, runOnCart, rocketSplit, missing, systemIdeas,
    inelasticKE, tackleSlide, elastic1D, pendulum, bulletBlock, chute, loopCollision, rescue, springCarts, asteroid, classify,
  });
})();
