// AP Physics C Unit 3 (Work, Energy, and Power) online practice bank, part 1: Sections 3.1–3.4 (Riley 12-18).
// Same engine and structure as the Unit 4 bank (js/practice-apc4*.js), whose helpers it reuses. Each problem type is our own
// version of end-of-chapter questions in Knight, Physics for Scientists and Engineers, Ch. 9 "Work and Kinetic Energy" and
// Ch. 10 "Interactions and Potential Energy"; the book is credited by question number only (book text stays private).
// AP course conventions: g = 10 m/s², F_N, "negligible friction". Loaded after practice-apc4.js.
(function () {
  const H = window.APC_PRACTICE4._h;
  const { D2R, sf, S, pick, rnd, shuffle, U, q, num, choice, mc, pv, svg, tx, ln, box, ball, floor } = H;
  const G = 10;
  // Riley's key style: one equation per line, no ⇒ arrows, so a line written with \Rightarrow is split into two lines
  const L = arr => H.L(arr.flatMap(s => s.split(/\s*(?:\\;)?\s*\\Rightarrow\s*(?:\\;)?\s*/)));
  const BOOK = "Knight, <i>Physics for Scientists and Engineers</i>";
  const credit = (ch, refs) => `<br><span class="small credit">Based on ${BOOK}, Ch. ${ch}, ${refs}.</span>`;
  const UU = { ...U, W: "\\text{ W}", kW: "\\text{ kW}", Nm: "\\text{ N/m}", kWh: "\\text{ kWh}", MJ: "\\text{ MJ}" };
  const cosd = d => Math.cos(d * D2R), sind = d => Math.sin(d * D2R);
  // "an 8 kg", "an 80 kg", "an 18 N", "an 11 m", "an 800 kg"; "a" before any other number
  const an = n => { const t = String(n).replace(/,/g, ""), w = t.split(".")[0];
    return /^8/.test(t) || /^(11|18)(\d{3}|\d{6})?$/.test(w) ? "an" : "a"; };

  // ---------- graph on a grid: xs / ys tick lists; pts polyline; shade = fill the area between the line and y = 0 ----------
  function graph({ xs, ys, pts, xLabel, yLabel, shade, labels }) {
    const ox = 46, top = 28, wpx = 210, hpx = 140;
    const xMax = xs[xs.length - 1], yMin = Math.min(0, ys[0]), yMax = ys[ys.length - 1];
    const X = x => ox + x / xMax * wpx, Y = y => top + (yMax - y) / (yMax - yMin) * hpx;
    let g = xs.map(x => ln(X(x), top, X(x), top + hpx, { w: 0.5, c: "#ccc" }) + tx(X(x), top + hpx + 14, x, { s: 10 })).join("") +
      ys.map(y => ln(ox, Y(y), ox + wpx, Y(y), { w: 0.5, c: "#ccc" }) + tx(ox - 5, Y(y) + 4, String(y).replace("-", "−"), { a: "end", s: 10 })).join("");
    if (shade) g += `<polygon points="${[[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], 0]].map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" fill="#cfd6ee" stroke="none"/>`;
    g += ln(ox, Y(0), ox + wpx, Y(0), { w: 1.2 }) + ln(ox, top + hpx, ox, top, { w: 1.2 });
    g += `<polyline points="${pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" fill="none" stroke="#1a4fb0" stroke-width="2.4" stroke-linejoin="round"/>`;
    // labels: [x, y, text] or [x, y, text, dx, dy] (dx, dy shift only the text, e.g. off the y-axis and away from the line)
    if (labels) g += labels.map(([x, y, s, dx = 0, dy = 0]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="#1a4fb0"/>` + tx(X(x) + dx, Y(y) - 8 + dy, s, { s: 11 })).join("");
    g += tx(ox + wpx, top + hpx + 28, xLabel, { a: "end", s: 11 }) + tx(ox - 30, top - 14, yLabel, { a: "start", s: 11 });
    return svg(g, 280, 212);
  }
  // smooth curve version of graph: f(x) sampled
  const curve = (f, x0, x1, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, f(x)]; });
  // a block on an incline of angle th (degrees), with an optional arrow (deg measured from the incline, "h" = horizontal)
  function incline(th, opts = {}) {
    const x0 = 30, y0 = 160, len = 220, t = th * D2R, x1 = x0 + len * Math.cos(t), y1 = y0 - len * Math.sin(t);
    const bx = x0 + 0.45 * len * Math.cos(t), by = y0 - 0.45 * len * Math.sin(t);
    let g = `<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="#eee" stroke="#000" stroke-width="1.5"/>` +
      `<g transform="translate(${bx},${by}) rotate(${-th})"><rect x="-18" y="-28" width="36" height="28" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>${opts.label ? `<text x="0" y="-9" text-anchor="middle" font-size="12">${opts.label}</text>` : ""}</g>` +
      `<path d="M ${x0 + 34} ${y0} A 34 34 0 0 0 ${x0 + 34 * Math.cos(t)} ${y0 - 34 * Math.sin(t)}" fill="none" stroke="#000"/>` + tx(x0 + 48, y0 - 6, `${th}°`, { s: 11, a: "start" });
    const cx = bx - 14 * Math.sin(t), cy = by - 14 * Math.cos(t);
    if (opts.push === "h") g += ln(cx - 62, cy, cx - 22, cy, { c: "#1a4fb0", ar: 1, w: 2.2 }) + tx(cx - 66, cy + 4, "F", { a: "end", i: 1, c: "#1a4fb0" });
    if (typeof opts.pull === "number") { const a = (th + opts.pull) * D2R; g += ln(cx + 18 * Math.cos(t), cy - 18 * Math.sin(t), cx + 70 * Math.cos(a), cy - 70 * Math.sin(a), { c: "#1a4fb0", ar: 1, w: 2.2 }) + tx(cx + 76 * Math.cos(a), cy - 76 * Math.sin(a), "T", { i: 1, c: "#1a4fb0", a: "start" }); }
    // opts.spring (fraction of the ramp length, e.g. 0.28): a spring lying along the ramp from a stop near the bottom to that point
    // (0.368 puts its end against the block)
    if (typeof opts.spring === "number") {
      const P = (f, up) => `${(x0 + f * len * Math.cos(t) - up * Math.sin(t)).toFixed(1)},${(y0 - f * len * Math.sin(t) - up * Math.cos(t)).toFixed(1)}`;
      const s0 = 0.05, s1 = opts.spring, h = 11, n = 9, zz = [P(s0, h)];
      for (let i = 1; i < 2 * n; i++) zz.push(P(s0 + (s1 - s0) * i / (2 * n), h + (i % 2 ? 6 : -6)));
      zz.push(P(s1, h));
      g += `<polyline points="${P(s0, 0)} ${P(s0, 24)}" fill="none" stroke="#000" stroke-width="4"/>` +
        `<polyline points="${zz.join(" ")}" fill="none" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>` +
        `<polyline points="${P(s1, h - 8)} ${P(s1, h + 8)}" fill="none" stroke="#333" stroke-width="2"/>`;
    }
    return svg(g, 280, 180);
  }

  // =====================================================================
  // 3.1–3.2 Kinetic energy and work
  // =====================================================================

  // Ch. 9 CQ 1, 2; Ex. 3: factors of change in K = ½mv²
  function keRatios() {
    const n = pick([2, 3, 4, 5]);
    const [a, b] = pick([[2, 8], [3, 12], [2, 18], [4, 4]]);   // A has 1/a the mass of B and b times the kinetic energy
    const r = pick([4, 9, 16]);                                  // same K, one is r times as massive
    return {
      title: "Kinetic Energy: Factors of Change",
      intro: `(a) A cart's speed is multiplied by ${n}. By what factor does its kinetic energy change?<br>(b) Ball A has ${a === 2 ? "half" : a === 3 ? "one-third" : "one-fourth"} the mass of ball B and ${b} times the kinetic energy. Calculate $\\dfrac{v_A}{v_B}$.<br>(c) A parent has ${r} times the mass of a child, and both have the same kinetic energy as they run. Calculate $\\dfrac{v_{\\text{child}}}{v_{\\text{parent}}}$.` + credit(9, "Conceptual Questions 1 and 2, Exercise 3"),
      parts: [
        num("(a) Factor for the kinetic energy", "K_2/K_1", "", n * n, { traps: [[n, "Kinetic energy depends on $v^2$, so the factor is squared."]] }),
        num("(b) Speed ratio", "v_A/v_B", "", Math.sqrt(a * b), { traps: [[a * b, "Take the square root: $v = \\sqrt{2K/m}$."]] }),
        num("(c) Speed ratio", "v_c/v_p", "", Math.sqrt(r), { traps: [[r, "Take the square root: $v = \\sqrt{2K/m}$."]] }),
      ],
      steps: [
        S.part(0, "Speed times " + n),
        L([`K = \\tfrac{1}{2}mv^2`, `K_2 = \\tfrac{1}{2}m(${n}v)^2 = ${n * n}\\left(\\tfrac{1}{2}mv^2\\right) = ${n * n}K_1`]),
        S.part(1, "Solve for the speed ratio"),
        S.say("Solve $K = \\tfrac{1}{2}mv^2$ for the speed (take the square root), write it for each ball, and divide:"),
        L([`K = \\tfrac{1}{2}mv^2`, `v = \\sqrt{\\dfrac{2K}{m}}`, `\\dfrac{v_A}{v_B} = \\sqrt{\\dfrac{K_A}{K_B}\\cdot\\dfrac{m_B}{m_A}}`, `\\dfrac{v_A}{v_B} = \\sqrt{(${b})(${a})}`, `\\dfrac{v_A}{v_B} = ${sf(Math.sqrt(a * b))}`]),
        S.part(2, "Same kinetic energy"),
        L([`K = \\tfrac{1}{2}mv^2`, `\\tfrac{1}{2}m_c v_c^2 = \\tfrac{1}{2}m_p v_p^2`, `\\dfrac{v_c}{v_p} = \\sqrt{\\dfrac{m_p}{m_c}} = \\sqrt{${r}}`, `\\dfrac{v_c}{v_p} = ${sf(Math.sqrt(r))}`]),
      ],
    };
  }

  // Ch. 9 Ex. 1, 2; Ch. 10 Ex. 4: compare kinetic energies
  function keCompare() {
    const mb = pick([8, 10, 12]), vb = pick([400, 450, 500, 600]), mr = pick([60, 65, 70, 75, 80]), vr = pick([5.0, 5.5, 6.0, 7.0]);
    const Kb = 0.5 * mb / 1000 * vb * vb, Kr = 0.5 * mr * vr * vr;
    const M = pick([12000, 16000, 20000]), V = pick([20, 25, 30]), m = pick([1000, 1200, 1500]);
    const Vms = V / 3.6, vc = Vms * Math.sqrt(M / m), h = vc * vc / (2 * G);
    return {
      title: "Kinetic Energy: Compare Objects",
      intro: `(a) Calculate the kinetic energy of ${an(mb)} ${mb} g bullet moving at ${vb} m/s and of ${an(mr)} ${mr} kg runner moving at ${sf(vr)} m/s.<br>(b) A ${m} kg car and a ${M.toLocaleString()} kg truck have the same kinetic energy. The truck moves at ${V} km/h. Calculate the car's speed.<br>(c) From what height would the car have to fall from rest to reach that speed? Ignore air resistance.` + credit("9 and 10", "Ch. 9 Exercises 1 and 2, Ch. 10 Exercise 4"),
      parts: [
        num("(a) Kinetic energy of the bullet", "K_b", U.J, Kb, { traps: [[0.5 * mb * vb * vb, "Convert grams to kilograms first."]] }),
        num("(a) Kinetic energy of the runner", "K_r", U.J, Kr),
        num("(b) Speed of the car", "v_c", U.ms, vc, { traps: [[V * Math.sqrt(M / m), "Convert km/h to m/s first: divide by 3.6."], [Vms * M / m, "Kinetic energy depends on $v^2$: take the square root of the mass ratio."]] }),
        num("(c) Drop height", "h", U.m, h),
      ],
      steps: [
        S.partL([0, 1], "a", "Kinetic energies"),
        L([`K = \\tfrac{1}{2}mv^2`, `K_b = \\tfrac{1}{2}(${sf(mb / 1000)})(${vb})^2`, `K_b = ${q(Kb, U.J)}`]),
        L([`K_r = \\tfrac{1}{2}(${mr})(${sf(vr)})^2`, `K_r = ${q(Kr, U.J)}`]),
        S.partL(2, "b", "Same kinetic energy"),
        S.say(`Convert: ${V} km/h $= ${sf(Vms)}$ m/s. The car and the truck are different objects, so write $K = \\tfrac{1}{2}mv^2$ for each and set them equal:`),
        L([`K = \\tfrac{1}{2}mv^2`, `\\tfrac{1}{2}m v_c^2 = \\tfrac{1}{2}M V^2`, `v_c = V\\sqrt{\\dfrac{M}{m}}`, `v_c = (${sf(Vms)})\\sqrt{\\dfrac{${M}}{${m}}}`, `v_c = ${q(vc, U.ms)}`]),
        S.partL(3, "c", "Drop height"),
        S.say("Car–Earth system falling from rest, no outside work: the gravitational energy $mgh$ becomes kinetic energy:"),
        L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv_c^2`, `h = \\dfrac{v_c^2}{2g}`, `h = \\dfrac{(${sf(vc)})^2}{2(10)}`, `h = ${q(h, U.m)}`]),
      ],
    };
  }

  // Ch. 9 Ex. 4, 5, 6: work by a rope and by gravity; a rope stops a sliding box
  function workRope() {
    const v = pick(["drag", "stop", "lift"]);
    if (v === "drag") {
      const m = pick([15, 20, 25, 30]), T = pick([15, 20, 30, 40]), d = pick([2.0, 3.0, 4.0, 5.0]), th = pick([0, 20, 30, 40]);
      const WT = T * d * cosd(th);
      return {
        title: "Work: Rope Drags a Box",
        intro: `A rope pulls a ${m} kg box ${sf(d)} m to the left across a level floor. The rope pulls with ${T} N${th ? ` at ${th}° above the horizontal` : ", parallel to the floor"}.` + credit(9, "Exercise 4"),
        parts: [num("Work done by the rope", "W_T", U.J, WT, { traps: [[T * d, "Only the part of the tension along the motion does work: $T\\cos\\theta$."], [-WT, "The rope pulls in the direction of motion, so its work is positive."]] }), num("Work done by gravity", "W_g", U.J, 0)],
        steps: [
          S.part(0, "Work by the rope"),
          S.say("Work is the force component along the displacement times the displacement:"),
          L([`W_T = T d\\cos\\theta`, `W_T = (${T})(${sf(d)})\\cos ${th}^\\circ`, `W_T = ${q(WT, U.J)}`]),
          S.part(1, "Work by gravity"),
          S.say("Gravity is vertical and the displacement is horizontal, so $\\cos 90^\\circ = 0$: $W_g = 0$."),
        ],
      };
    }
    if (v === "stop") {
      const m = pick([10, 15, 20, 25]), T = pick([12, 15, 20, 24]), d = pick([0.25, 0.35, 0.40, 0.50]);
      const vi = Math.sqrt(2 * T * d / m);
      return {
        title: "Work: Rope Stops a Sliding Box",
        intro: `A ${m} kg box slides across a floor with negligible friction. A rope pulling backward on it with a constant ${T} N brings it to rest in ${sf(d * 100)} cm. Calculate the work done by the rope and the box's speed when the rope first pulled.` + credit(9, "Exercise 5"),
        parts: [num("Work done by the rope", "W_T", U.J, -T * d, { traps: [[T * d, "The rope pulls opposite the motion, so its work is negative."]] }), num("Starting speed", "v_i", U.ms, vi)],
        steps: [
          S.part(0, "Work by the rope"),
          L([`W_T = -Td`, `W_T = -(${T})(${sf(d)})`, `W_T = ${q(-T * d, U.J)}`]),
          S.part(1, "Work–energy theorem"),
          S.say("The rope is the only force doing work, so its work equals the change in kinetic energy:"),
          L([`W_{net} = K_f - K_i`, `${sf(-T * d)} = 0 - \\tfrac{1}{2}(${m})v_i^2`, `v_i = \\sqrt{\\dfrac{2(${sf(T * d)})}{${m}}}`, `v_i = ${q(vi, U.ms)}`]),
        ],
      };
    }
    const m = pick([1.5, 2.0, 2.5, 3.0]), h1 = pick([0.75, 0.80, 0.90]), h2 = pick([1.80, 2.00, 2.25]);
    const Wg = -m * G * (h2 - h1);
    return {
      title: "Work: Lift a Book",
      intro: `You lift a ${sf(m)} kg book from a table ${sf(h1)} m above the floor to a shelf ${sf(h2)} m above the floor, then set it down at rest. Calculate the work done by gravity and the work done by your hand.` + credit(9, "Exercise 6"),
      parts: [num("Work done by gravity", "W_g", U.J, Wg, { traps: [[-Wg, "Gravity points down and the book moves up, so gravity's work is negative."]] }), num("Work done by your hand", "W_h", U.J, -Wg)],
      steps: [
        S.part(0, "Work by gravity"),
        L([`W_g = -mg(y_f - y_i)`, `W_g = -(${sf(m)})(10)(${sf(h2)} - ${sf(h1)})`, `W_g = ${q(Wg, U.J)}`]),
        S.part(1, "Work by your hand"),
        S.say("The book starts and ends at rest, so the net work is zero (work–energy theorem):"),
        L([`W_h + W_g = \\Delta K = 0`, `W_h = -W_g = ${q(-Wg, U.J)}`]),
      ],
    };
  }

  // Ch. 9 CQ 3, 4, 6, 9, 10: sign of the work
  function workSigns() {
    const bank = [
      ["An elevator moving upward slows to a stop. What is the sign of the work done by the cable on the elevator?", "Positive", "The cable pulls up and the elevator moves up, even while it slows."],
      ["A rope pulls a box to the left while the box slides to the right. What is the sign of the work done by the rope?", "Negative", "The force is opposite the displacement."],
      ["A ball on a string moves in a horizontal circle at constant speed. What is the sign of the work done by the string?", "Zero", "The tension points toward the center, perpendicular to the motion at every instant."],
      ["A sprinter speeds up out of the blocks. What is the sign of the work done by the ground on the sprinter's foot?", "Zero", "The planted foot does not move while the ground pushes on it, so the force acts through zero displacement. The kinetic energy comes from the sprinter's muscles."],
      ["A particle moves to the left while a force on it points to the right. What is the sign of the work done by that force?", "Negative", "The force is opposite the displacement, so it takes kinetic energy away."],
      ["A box is carried around a closed path and returned to its starting point. What is the sign of the total work done by gravity?", "Zero", "Gravity is conservative: its work depends only on the start and end heights, which are the same."],
      ["An elevator moving downward slows to a stop. What is the sign of the work done by gravity on the elevator?", "Positive", "Gravity points down and the elevator moves down."],
    ];
    const pickd = shuffle(bank).slice(0, 3), opts = ["Positive", "Negative", "Zero"];
    return {
      title: "Work: Positive, Negative, or Zero?",
      intro: "Determine the sign of the work in each situation." + credit(9, "Conceptual Questions 3, 4, 6, 9 and 10"),
      parts: pickd.map(([qq, a]) => choice(qq, opts, opts.indexOf(a))),
      steps: pickd.flatMap(([qq, a, why], j) => [S.part(j, a), S.say(why)]),
    };
  }

  // Ch. 9 Ex. 11, 12, 13, 17: dot product, angle, work from vectors
  function dotWork() {
    let Fx, Fy, dx, dy, W;
    do { Fx = pick([-4, -3, -2, 2, 3, 4, 5, 6]); Fy = pick([-6, -4, -3, -2, 2, 3, 4]); dx = pick([-2, 1, 2, 3, 4]); dy = pick([-3, -2, 2, 3, 5]); W = Fx * dx + Fy * dy; } while (W <= 0);
    const Fm = Math.hypot(Fx, Fy), dm = Math.hypot(dx, dy), th = Math.acos(W / (Fm * dm)) / D2R, m = pick([0.5, 1.0, 2.0]), v = Math.sqrt(2 * W / m);
    const vec = (a, b) => `(${a}\\,\\hat{i} ${b < 0 ? "-" : "+"} ${Math.abs(b)}\\,\\hat{j})`;
    return {
      title: "Work: Dot Product",
      intro: `A constant force $\\vec{F} = ${vec(Fx, Fy)}\\text{ N}$ acts on a ${sf(m)} kg object as it moves through a displacement $\\Delta\\vec{r} = ${vec(dx, dy)}\\text{ m}$. The object starts at rest, and this is the only force that does work on it.` + credit(9, "Exercises 11, 12, 13 and 17"),
      parts: [
        num("Work done by the force", "W", U.J, W, { traps: [[Fm * dm, "Use the dot product, $F_x\\Delta x + F_y\\Delta y$, not the product of the magnitudes."]] }),
        num("Angle between the force and the displacement", "\\theta", U.deg, th),
        num("Final speed", "v", U.ms, v),
      ],
      steps: [
        S.part(0, "Work"),
        L([`W = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y`, `W = (${Fx})(${dx}) + (${Fy})(${dy})`, `W = ${q(W, U.J)}`]),
        S.part(1, "Angle"),
        L([`W = F\\,\\Delta r\\cos\\theta`, `\\cos\\theta = \\dfrac{W}{F\\,\\Delta r} = \\dfrac{${W}}{(${sf(Fm)})(${sf(dm)})}`, `\\theta = ${q(th, U.deg)}`]),
        S.part(2, "Speed"),
        L([`W_{net} = \\Delta K`, `W = \\tfrac{1}{2}mv^2 - 0`, `v = \\sqrt{\\dfrac{2W}{m}} = \\sqrt{\\dfrac{2(${W})}{${sf(m)}}}`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Ex. 18, 19: several forces do work
  function multiForceWork() {
    let T1, T2, a1, a2, f, d, m, W1, W2, Wf, Wn;
    do {   // the ropes' sideways pulls cancel (T1 sin a1 = T2 sin a2, within 0.5%), so the crate really moves in a straight line
      [T1, a1, T2, a2] = pick([[200, 30, 200, 30], [250, 20, 250, 20], [300, 25, 300, 25], [300, 37, 225, 53], [400, 37, 300, 53], [400, 30, 250, 53], [250, 37, 300, 30]]);
      if (Math.random() < 0.5) [T1, a1, T2, a2] = [T2, a2, T1, a1];
      m = pick([60, 80, 100]); f = pick([150, 200, 250, 300]); d = pick([2.0, 3.0, 4.0]);
      W1 = T1 * d * cosd(a1); W2 = T2 * d * cosd(a2); Wf = -f * d; Wn = W1 + W2 + Wf;
    } while (Wn < 100);
    const v = Math.sqrt(2 * Wn / m);
    return {
      title: "Work: Several Forces on a Crate",
      intro: `Two workers drag ${an(m)} ${m} kg crate ${sf(d)} m in a straight line across a level floor, starting from rest. Seen from above, rope 1 pulls with ${T1} N at ${a1}° to the left of the direction of motion and rope 2 pulls with ${T2} N at ${a2}° to the right of it. Both ropes are horizontal, and their sideways pulls cancel. Kinetic friction on the crate is ${f} N.` + credit(9, "Exercises 18 and 19"),
      parts: [num("Work done by rope 1", "W_1", U.J, W1), num("Work done by rope 2", "W_2", U.J, W2), num("Work done by friction", "W_f", U.J, Wf, { traps: [[f * d, "Friction opposes the motion, so its work is negative."]] }), num("Crate's speed after " + sf(d) + " m", "v", U.ms, v)],
      steps: [
        S.part(0, "Rope 1"), S.say("Only the component of the rope's pull along the motion does work:"), L([`W_1 = \\vec T_1\\cdot\\Delta\\vec r = T_1 d\\cos\\theta_1`, `W_1 = (${T1})(${sf(d)})\\cos ${a1}^\\circ`, `W_1 = ${q(W1, U.J)}`]),
        S.part(1, "Rope 2"), L([`W_2 = T_2 d\\cos\\theta_2`, `W_2 = (${T2})(${sf(d)})\\cos ${a2}^\\circ`, `W_2 = ${q(W2, U.J)}`]),
        S.part(2, "Friction"), L([`W_f = -fd`, `W_f = -(${f})(${sf(d)})`, `W_f = ${q(Wf, U.J)}`]),
        S.part(3, "Speed"),
        S.say("Gravity and the normal force are perpendicular to the motion and do no work, and the sideways parts of the rope pulls cancel. The net work equals the change in kinetic energy:"),
        L([`W_{net} = \\Delta K`, `W_1 + W_2 + W_f = \\tfrac{1}{2}mv^2 - 0`, `${sf(W1)} + ${pv(W2)} ${sf(Wf).replace("-", "- ")} = \\tfrac{1}{2}(${m})v^2`, `v = \\sqrt{\\dfrac{2(${sf(Wn)})}{${m}}}`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Ex. 10; Problems 43, 50: lifting with a cable
  function liftWork() {
    if (Math.random() < 0.5) {
      const m = pick([500, 750, 1000]), v1 = pick([0.20, 0.25, 0.30]), v2 = pick([0.60, 0.75, 0.80]), h = pick([2.5, 3.0, 3.5, 4.0]);
      const Wg = -m * G * h, dK = 0.5 * m * (v2 * v2 - v1 * v1), WT = dK - Wg;
      return {
        title: "Work: Crane Lifts a Beam",
        intro: `A crane lifts a ${m} kg steel beam ${sf(h)} m straight up. During the lift the beam speeds up from ${sf(v1)} m/s to ${sf(v2)} m/s.` + credit(9, "Exercise 10, Problem 43"),
        parts: [num("Work done by gravity", "W_g", U.J, Wg), num("Work done by the cable tension", "W_T", U.J, WT, { traps: [[-Wg, "The beam speeds up, so the net work is positive: the tension does more work than $mgh$."]] }), num("Average tension", "T", U.N, WT / h)],
        steps: [
          S.part(0, "Gravity"), L([`W_g = -mgh = -(${m})(10)(${sf(h)})`, `W_g = ${q(Wg, U.J)}`]),
          S.part(1, "Tension"),
          S.say("Work–energy theorem: the net work equals the change in kinetic energy."),
          L([`W_{net} = \\Delta K`, `W_T + W_g = \\tfrac{1}{2}m(v_2^2 - v_1^2)`, `W_T = \\tfrac{1}{2}(${m})(${sf(v2)}^2 - ${sf(v1)}^2) + ${sf(-Wg)}`, `W_T = ${q(WT, U.J)}`]),
          S.part(2, "Average tension"), L([`W_T = Th`, `T = \\dfrac{${sf(WT)}}{${sf(h)}}`, `T = ${q(WT / h, U.N)}`]),
        ],
      };
    }
    const m = pick([1.2, 1.5, 2.0]), T = pick([18, 20, 24, 28].filter(t => t > m * G + 2)), h = pick([1.5, 2.0, 2.5]);
    const v = Math.sqrt(2 * (T - m * G) * h / m);
    return {
      title: "Work: Reel In a Fish",
      intro: `An angler lifts a ${sf(m)} kg fish straight up from rest. The fishing line pulls up with a constant ${T} N. Using work and energy, calculate the fish's speed after it has risen ${sf(h)} m.` + credit(9, "Problem 50"),
      parts: [num("Speed after " + sf(h) + " m", "v", U.ms, v, { traps: [[Math.sqrt(2 * T * h / m), "Gravity also does (negative) work on the fish."]] })],
      steps: [
        S.say("Two forces do work: the line ($+Th$) and gravity ($-mgh$). Their sum equals the change in kinetic energy:"),
        L([`W_{net} = \\Delta K`, `Th - mgh = \\tfrac{1}{2}mv^2 - 0`, `v = \\sqrt{\\dfrac{2(T - mg)h}{m}}`, `v = \\sqrt{\\dfrac{2(${T} - ${sf(m * G)})(${sf(h)})}{${sf(m)}}}`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Ex. 8: kinetic energy graph; net work is ΔK and net force is the slope of K(x)
  function keGraph() {
    let K;
    do { K = [0, 1, 2, 3, 4].map(() => pick([2, 4, 6, 8, 10, 12])); } while (new Set(K).size < 4 || K[1] === K[0]);
    const m = 2.0, names = "ABCDE".split(""), i = pick([0, 1, 2, 3]), j = pick([0, 1, 2, 3].filter(z => z !== i)), p = pick([1, 2, 3, 4]);
    const W = K[i + 1] - K[i], F = K[j + 1] - K[j], v = Math.sqrt(2 * K[p] / m);
    return {
      title: "Work: Kinetic Energy Graph",
      diagram: graph({ xs: [0, 1, 2, 3, 4], ys: [0, 2, 4, 6, 8, 10, 12], pts: K.map((k, x) => [x, k]), xLabel: "x (m)", yLabel: "K (J)", labels: K.map((k, x) => x === 0 ? [x, k, names[x], 10, K[1] > K[0] ? 23 : 0] : [x, k, names[x], 0, x < 4 && k < K[x - 1] && k < K[x + 1] ? 23 : 0]) }),   // "A" off the y-axis; labels away from the line (below a valley)
      intro: `The graph shows the kinetic energy of a ${sf(m)} kg cart as it moves along the $+x$ direction on a straight track.` + credit(9, "Exercise 8"),
      parts: [
        num(`Net work done on the cart from ${names[i]} to ${names[i + 1]}`, "W_{net}", U.J, W, { traps: [[-W, "Net work = final K minus initial K."]] }),
        num(`Net force on the cart between ${names[j]} and ${names[j + 1]} (+ means along $+x$)`, "F_{net}", U.N, F, { traps: [[-F, "Positive net force means the kinetic energy increases as $x$ increases."]] }),
        num(`Speed at ${names[p]}`, "v", U.ms, v),
      ],
      steps: [
        S.part(0, "Net work"), S.say("Work–energy theorem: the net work is the change in kinetic energy."),
        L([`W_{net} = K_{${names[i + 1]}} - K_{${names[i]}} = ${K[i + 1]} - ${K[i]}`, `W_{net} = ${q(W, U.J)}`]),
        S.part(1, "Net force"), S.say("Over a 1.0 m step, $W_{net} = F_{net}\\Delta x$, so the net force is the slope of the K–x graph:"),
        L([`F_{net} = \\dfrac{\\Delta K}{\\Delta x} = \\dfrac{${K[j + 1]} - ${K[j]}}{1.0}`, `F_{net} = ${q(F, U.N)}`]),
        S.part(2, "Speed"), L([`K = \\tfrac{1}{2}mv^2`, `v = \\sqrt{\\dfrac{2K}{m}} = \\sqrt{\\dfrac{2(${K[p]})}{${sf(m)}}}`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Problems 44, 45: pushes and pulls at an angle
  function angledPush() {
    if (Math.random() < 0.5) {
      let m, F, th, d, Wn;
      do { m = pick([2.0, 4.0, 5.0]); F = pick([25, 30, 40, 50]); th = pick([15, 20, 25, 30]); d = pick([1.5, 2.0, 3.0, 4.0]); Wn = F * d * cosd(th) - m * G * d * sind(th); } while (Wn < 3);
      const WF = F * d * cosd(th), Wg = -m * G * d * sind(th), v = Math.sqrt(2 * Wn / m);
      return {
        title: "Work: Horizontal Push Up a Ramp",
        diagram: incline(th, { push: "h", label: "m" }),
        intro: `A horizontal force of ${F} N pushes a ${sf(m)} kg box ${sf(d)} m up a ramp inclined at ${th}°. Friction is negligible, and the box starts from rest.` + credit(9, "Problem 44"),
        parts: [num("Work done by the push", "W_F", U.J, WF, { traps: [[F * d, "Only the part of the push along the ramp does work: $F\\cos\\theta$."]] }), num("Work done by gravity", "W_g", U.J, Wg), num("Speed after " + sf(d) + " m", "v", U.ms, v)],
        steps: [
          S.part(0, "Push"), S.say("The push is horizontal, at $\\theta$ to the ramp:"), L([`W_F = Fd\\cos\\theta = (${F})(${sf(d)})\\cos ${th}^\\circ`, `W_F = ${q(WF, U.J)}`]),
          S.part(1, "Gravity"), S.say("The box rises $d\\sin\\theta$:"), L([`W_g = -mgd\\sin\\theta = -(${sf(m)})(10)(${sf(d)})\\sin ${th}^\\circ`, `W_g = ${q(Wg, U.J)}`]),
          S.part(2, "Speed"), S.say("The normal force is perpendicular to the ramp and does no work."),
          L([`W_{net} = \\Delta K`, `W_F + W_g = \\tfrac{1}{2}mv^2 - 0`, `v = \\sqrt{\\dfrac{2(${sf(Wn)})}{${sf(m)}}}`, `v = ${q(v, U.ms)}`]),
        ],
      };
    }
    let m, F, ph, mu, d, FN, Wn;
    do { m = pick([10, 12, 15]); F = pick([30, 40, 50]); ph = pick([20, 30, 40]); mu = pick([0.15, 0.20, 0.25]); d = pick([2.0, 3.0, 4.0]); FN = m * G - F * sind(ph); Wn = (F * cosd(ph) - mu * FN) * d; } while (Wn < 2);
    const v = Math.sqrt(2 * Wn / m);
    return {
      title: "Work: Pull a Friend on a Mat",
      intro: `Mr. Jantz pulls Margot (${m} kg with the mat) across a level gym floor, starting from rest. The rope pulls with ${F} N at ${ph}° above the horizontal, and the coefficient of kinetic friction between the mat and the floor is ${sf(mu)}. Calculate Margot's speed after ${sf(d)} m.` + credit(9, "Problem 45"),
      parts: [num("Normal force on the mat", "F_N", U.N, FN, { traps: [[m * G, "The rope pulls partly upward, so the normal force is less than $mg$."]] }), num("Speed after " + sf(d) + " m", "v", U.ms, v)],
      steps: [
        S.part(0, "Normal force"), S.say("No vertical acceleration, so the vertical forces balance:"),
        L([`F_N + F\\sin\\phi - mg = 0`, `F_N = (${m})(10) - (${F})\\sin ${ph}^\\circ`, `F_N = ${q(FN, U.N)}`]),
        S.part(1, "Speed"), S.say("The rope does work $Fd\\cos\\phi$ and friction does $-\\mu_k F_N d$:"),
        L([`W_{net} = \\Delta K`, `Fd\\cos\\phi - \\mu_k F_N d = \\tfrac{1}{2}mv^2 - 0`, `(${F})(${sf(d)})\\cos ${ph}^\\circ - (${sf(mu)})(${sf(FN)})(${sf(d)}) = \\tfrac{1}{2}(${m})v^2`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Problems 47, 48: work–energy theorem for a pile driver; KE doubled
  function pileDriver() {
    const M = pick([200, 250, 300]), h = pick([1.2, 1.5, 2.0]), s = pick([0.25, 0.30, 0.35, 0.40]);
    const v = Math.sqrt(2 * G * h), F = M * G * (h + s) / s;
    return {
      title: "Work: Pile Driver",
      intro: `A ${M} kg pile driver is released from rest ${sf(h)} m above the top of a steel beam. It hits the beam and drives it ${sf(s * 100)} cm into the ground before coming to rest.` + credit(9, "Problems 47 and 48"),
      parts: [
        num("Speed of the driver just before it hits the beam", "v", U.ms, v),
        num("Average force the beam exerts on the driver", "F", U.N, F, { traps: [[M * G * h / s, "Gravity keeps doing work during the last " + sf(s) + " m too."]] }),
        mc("If the driver were released from twice as high, its kinetic energy just before it hits the beam would be", ["twice as large", "four times as large", "the same", "$\\sqrt{2}$ times as large"],
          ["Gravity does work $mgh$, which is proportional to $h$.", "Kinetic energy is proportional to $v^2$, but $v^2$ itself is proportional to $h$.", "Gravity does more work over a longer drop.", "That's the factor for the speed, not the kinetic energy."]),
      ],
      steps: [
        S.part(0, "Speed at impact"), L([`K_i + U_i = K_f + U_f`, `mgh = \\tfrac{1}{2}mv^2`, `v = \\sqrt{2gh} = \\sqrt{2(10)(${sf(h)})}`, `v = ${q(v, U.ms)}`]),
        S.part(1, "Average force"), S.say("From release to rest, the kinetic energy starts and ends at zero. Gravity does work over the whole $h + s$, and the beam's force does negative work over $s$:"),
        L([`W_{net} = \\Delta K`, `Mg(h + s) - Fs = 0`, `F = \\dfrac{Mg(h + s)}{s}`, `F = \\dfrac{(${M})(10)(${sf(h + s)})}{${sf(s)}}`, `F = ${q(F, U.N)}`]),
        S.part(2, "Twice the height"), S.say("The work done by gravity, $mgh$, doubles, so the kinetic energy at impact doubles."),
      ],
    };
  }

  // =====================================================================
  // 3.3–3.4 Variable forces, springs, friction, conservative forces
  // =====================================================================

  // K(x) = K0 + area under the piecewise-linear F from 0 to x, sampled every 1 cm: true if the object never stops (turns
  // back) before x = 4 m. Starting from rest it also needs a forward force at x = 0 to get going.
  const keepsMoving = (F, K0) => {
    if (K0 === 0 && F[0] <= 0) return false;
    const f = x => { const k = Math.min(F.length - 2, Math.floor(x)); return F[k] + (F[k + 1] - F[k]) * (x - k); };
    let K = K0;
    for (let i = 1; i <= 400; i++) { K += (f((i - 1) / 100) + f(i / 100)) / 2 * 0.01; if (K <= 0.01) return false; }
    return true;
  };

  // Ch. 9 Ex. 20, 21, 22: work from an F–x graph, then speed
  function fxGraph() {
    let F, m, v0, Ks;
    do {
      F = [0, 1, 2, 3, 4].map(() => pick([-10, -5, 0, 5, 10, 15, 20]));
      m = pick([0.5, 1.0, 2.0]); v0 = pick([0, 2.0, 4.0]);
      const W = x => F.slice(0, x + 1).reduce((s, f, k) => k === 0 ? 0 : s + (F[k - 1] + f) / 2, 0);
      Ks = [2, 4].map(x => 0.5 * m * v0 * v0 + W(x));
    } while (Ks.some(k => k <= 0.5) || new Set(F).size < 3 || !keepsMoving(F, 0.5 * m * v0 * v0));
    const W2 = Ks[0] - 0.5 * m * v0 * v0, W4 = Ks[1] - 0.5 * m * v0 * v0, v4 = Math.sqrt(2 * Ks[1] / m);
    const pieces = F.slice(1).map((f, k) => `\\text{${k} to ${k + 1} m:}\\; \\dfrac{${pv(F[k])} + ${pv(f)}}{2}(1) = ${sf((F[k] + f) / 2)}\\text{ J}`);
    return {
      title: "Work: Area Under a Force Graph",
      diagram: graph({ xs: [0, 1, 2, 3, 4], ys: [-10, -5, 0, 5, 10, 15, 20], pts: F.map((f, x) => [x, f]), xLabel: "x (m)", yLabel: "F (N)", shade: 1 }),
      intro: `The graph shows the net force on a ${sf(m)} kg object moving along the $x$-axis. It is at $x = 0$ ${v0 ? `moving at ${sf(v0)} m/s in the $+x$ direction` : "at rest"}.` + credit(9, "Exercises 20, 21 and 22"),
      parts: [num("Work from $x = 0$ to $2$ m", "W", U.J, W2), num("Work from $x = 0$ to $4$ m", "W", U.J, W4), num("Speed at $x = 4$ m", "v", U.ms, v4)],
      steps: [
        S.say("The work is the signed area under the F–x graph. Each 1 m piece is a trapezoid, area = average force × 1 m (area below the axis counts as negative):"),
        L(pieces), S.say("Add the pieces:"), L([`W_{0\\to 2} = ${sf((F[0] + F[1]) / 2)} + ${pv((F[1] + F[2]) / 2)} = ${q(W2, U.J)}`, `W_{0\\to 4} = ${[1, 2, 3, 4].map(k => pv((F[k - 1] + F[k]) / 2)).join(" + ")} = ${q(W4, U.J)}`]),
        S.part(2, "Speed"), S.say("Work–energy theorem:"),
        L([`W_{net} = \\Delta K`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_0^2 + W`, `\\tfrac{1}{2}(${sf(m)})v^2 = \\tfrac{1}{2}(${sf(m)})(${sf(v0)})^2 + ${sf(W4)}`, `v = ${q(v4, U.ms)}`]),
      ],
    };
  }

  // Ch. 9 Ex. 23, 24; Problems 51, 52, 53: integrate a variable force
  function calcWork() {
    const v = pick(["poly", "sin", "cubic", "exp"]);
    if (v === "poly") {
      const c = pick([2, 3, 4, 6]), x1 = pick([0, 1]), x2 = pick([2, 3]), m = pick([0.5, 1.0, 2.0]);
      const W = c * (x2 ** 3 - x1 ** 3) / 3, vf = Math.sqrt(2 * W / m);
      return {
        title: "Work: Integrate a Force",
        intro: `A force $F = ${c}x^2$ (in newtons, with $x$ in meters) pushes a ${sf(m)} kg object along the $x$-axis from $x = ${x1}$ m to $x = ${x2}$ m. The object starts at rest and this is the only force on it.` + credit(9, "Exercise 23"),
        parts: [num("Work done by the force", "W", U.J, W, { traps: [[c * x2 * x2 * (x2 - x1), "The force changes with $x$: integrate instead of multiplying."]] }), num(`Speed at $x = ${x2}$ m`, "v", U.ms, vf)],
        steps: [
          S.part(0, "Work"), L([`W = \\displaystyle\\int_{${x1}}^{${x2}} ${c}x^2\\,dx`, `W = \\left[\\dfrac{${c}}{3}x^3\\right]_{${x1}}^{${x2}}`, `W = \\dfrac{${c}}{3}(${x2 ** 3} - ${x1 ** 3})`, `W = ${q(W, U.J)}`]),
          S.part(1, "Speed"), L([`W_{net} = \\Delta K`, `W = \\tfrac{1}{2}mv^2 - 0`, `v = \\sqrt{\\dfrac{2(${sf(W)})}{${sf(m)}}}`, `v = ${q(vf, U.ms)}`]),
        ],
      };
    }
    if (v === "sin") {
      const F0 = pick([0.20, 0.25, 0.30]), Lc = pick([1.0, 2.0]), m = pick([0.10, 0.15, 0.20]), v0 = pick([1.0, 2.0]);
      const W = 2 * F0 * Lc, vf = Math.sqrt(v0 * v0 + 2 * W / m), xe = Math.PI * Lc;
      return {
        title: "Work: Integrate a Sine Force",
        intro: `A ${sf(m)} kg particle moving along the $x$-axis passes $x = 0$ at ${sf(v0)} m/s. The only force on it is $F = ${sf(F0)}\\sin\\left(\\dfrac{x}{${sf(Lc)}}\\right)$, in newtons with $x$ in meters. Calculate its speed at $x = ${sf(xe)}$ m.` + credit(9, "Exercise 24"),
        parts: [num("Work from $x = 0$ to $" + sf(xe) + "$ m", "W", U.J, W), num("Speed", "v", U.ms, vf)],
        steps: [
          S.part(0, "Work"), S.say(`Note $${sf(xe)} = \\pi(${sf(Lc)})$, so the angle goes from 0 to $\\pi$.`),
          L([`W = \\displaystyle\\int_0^{${sf(xe)}} ${sf(F0)}\\sin\\left(\\dfrac{x}{${sf(Lc)}}\\right)dx`, `W = ${sf(F0)}\\left[-${sf(Lc)}\\cos\\left(\\dfrac{x}{${sf(Lc)}}\\right)\\right]_0^{${sf(xe)}}`, `W = ${sf(F0)}(${sf(Lc)})(-\\cos\\pi + \\cos 0) = 2(${sf(F0)})(${sf(Lc)})`, `W = ${q(W, U.J)}`]),
          S.part(1, "Speed"), L([`W_{net} = \\Delta K`, `\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}mv_0^2 + W`, `v = \\sqrt{(${sf(v0)})^2 + \\dfrac{2(${sf(W)})}{${sf(m)}}}`, `v = ${q(vf, U.ms)}`]),
        ],
      };
    }
    if (v === "cubic") {
      const k = pick([200, 250, 300]), c = pick([600, 800, 1000]), s = pick([0.10, 0.15, 0.20]);
      const Wl = 0.5 * k * s * s, Wc = 0.25 * c * s ** 4, pct = Wc / Wl * 100;
      return {
        title: "Work: Stiffening Spring",
        intro: `A spring gets stiffer as it is compressed: the force it exerts is $F = -kx - cx^3$, with $k = ${k}$ N/m and $c = ${c}\\text{ N/m}^3$. You compress it slowly from its natural length by ${sf(s * 100)} cm. Calculate the work you do, and the percent by which it exceeds the work for an ideal spring ($c = 0$).` + credit(9, "Problem 51"),
        parts: [num("Work you do", "W", U.J, Wl + Wc), num("Percent more than an ideal spring", "\\%", U.pct, pct)],
        steps: [
          S.say("Pushing slowly, your force balances the spring's: $F_{you} = kx + cx^3$."),
          L([`W = \\displaystyle\\int_0^{${sf(s)}} (kx + cx^3)\\,dx`, `W = \\tfrac{1}{2}ks^2 + \\tfrac{1}{4}cs^4`, `W = \\tfrac{1}{2}(${k})(${sf(s)})^2 + \\tfrac{1}{4}(${c})(${sf(s)})^4`, `W = ${sf(Wl)} + ${sf(Wc)} = ${q(Wl + Wc, U.J)}`]),
          S.part(1, "Compare"), L([`\\dfrac{${sf(Wc)}}{${sf(Wl)}}\\times 100\\% = ${q(pct, U.pct)}`]),
        ],
      };
    }
    const F0 = pick([10, 12, 20, 25]), Lc = pick([0.50, 1.0, 2.0]);
    const W = F0 * Lc * (1 - Math.exp(-1));
    return {
      title: "Work: Integrate an Exponential Force",
      intro: `A force $F = F_0 e^{-x/L}$ acts along the $x$-axis, with $F_0 = ${F0}$ N and $L = ${sf(Lc)}$ m. Calculate the work it does on an object that moves from $x = 0$ to $x = L$.` + credit(9, "Problem 52"),
      parts: [num("Work from $x = 0$ to $x = L$", "W", U.J, W, { traps: [[F0 * Lc, "The force weakens as $x$ grows: integrate."]] })],
      steps: [L([`W = \\displaystyle\\int_0^{L} F_0 e^{-x/L}\\,dx`, `W = F_0\\left[-Le^{-x/L}\\right]_0^{L}`, `W = F_0 L\\left(1 - e^{-1}\\right)`, `W = (${F0})(${sf(Lc)})(0.632)`, `W = ${q(W, U.J)}`])],
    };
  }

  // Ch. 9 Ex. 25–29, CQ 11: Hooke's law
  function hooke() {
    const v = pick(["hang", "elev", "cq"]);
    if (v === "hang") {
      const L0 = pick([10, 12, 15, 20]), m1 = pick([1.0, 2.0, 3.0]), x1 = pick([4, 5, 6, 8]), m2 = pick([1.5, 2.5, 4.0]);
      const k = m1 * G / (x1 / 100), L2 = L0 + m2 * G / k * 100;
      return {
        title: "Springs: Hooke's Law",
        intro: `A spring is ${L0} cm long when nothing hangs from it. Hanging a ${sf(m1)} kg mass from it stretches it to ${L0 + x1} cm. Calculate the spring constant and the spring's length with a ${sf(m2)} kg mass hanging instead.` + credit(9, "Exercises 26 and 27"),
        parts: [num("Spring constant", "k", UU.Nm, k, { traps: [[m1 * G / ((L0 + x1) / 100), "Use the stretch, not the total length."]] }), num("Length with " + sf(m2) + " kg", "L", U.cm, L2)],
        steps: [
          S.part(0, "Spring constant"), S.say("The hanging mass is at rest, so the spring force balances gravity:"),
          L([`k\\Delta x = mg`, `k = \\dfrac{(${sf(m1)})(10)}{${sf(x1 / 100)}}`, `k = ${q(k, UU.Nm)}`]),
          S.part(1, "New length"), L([`\\Delta x = \\dfrac{m_2 g}{k} = \\dfrac{(${sf(m2)})(10)}{${sf(k)}} = ${sf(m2 * G / k * 100)}\\text{ cm}`, `L = ${L0} + ${sf(m2 * G / k * 100)} = ${q(L2, U.cm)}`]),
        ],
      };
    }
    if (v === "elev") {
      const m = pick([50, 60, 70]), a = pick([2.0, 2.5, 3.0]), k = pick([2000, 2500, 3000]), dir = pick(["up", "down"]);
      const g_ = dir === "up" ? G + a : G - a, x = m * g_ / k;
      return {
        title: "Springs: Spring in an Elevator",
        intro: `A ${m} kg student stands on a spring scale (an ideal spring with $k = ${k}$ N/m) in an elevator that is speeding up ${dir === "up" ? "upward" : "downward"} at ${sf(a)} m/s². Calculate how far the spring is compressed.` + credit(9, "Exercise 28"),
        parts: [num("Compression", "\\Delta x", U.m, x, { traps: [[m * G / k, "The elevator is accelerating: use Newton's second law, not balanced forces."]] })],
        steps: [S.say(`Take up as +. The acceleration is ${dir === "up" ? "+" : "−"}${sf(a)} m/s². Newton's second law on the student:`),
          L([`k\\Delta x - mg = ma`, `\\Delta x = \\dfrac{m(g ${dir === "up" ? "+" : "-"} ${sf(a)})}{k}`, `\\Delta x = \\dfrac{(${m})(${sf(g_)})}{${k}}`, `\\Delta x = ${q(x, U.m)}`])],
      };
    }
    const L0 = pick([10, 12, 15]), x = pick([1, 2]), n = pick([3, 4]), c = pick([2, 3]);
    return {
      title: "Springs: Proportional Reasoning",
      intro: `A spring is ${L0} cm long at its natural length. A force $F$ stretches it to ${L0 + x} cm. Calculate its length when it is stretched by a force $${n}F$, and when it is compressed by a force $${c}F$.` + credit(9, "Conceptual Question 11"),
      parts: [num(`Length with ${n}F stretching`, "L", U.cm, L0 + n * x, { traps: [[n * (L0 + x), "The stretch is proportional to the force, not the length."]] }), num(`Length with ${c}F compressing`, "L", U.cm, L0 - c * x)],
      steps: [S.say(`The spring obeys $F = k\\Delta x$, so the stretch is proportional to the force. $F$ gives ${x} cm.`),
        L([`\\Delta x = ${n}(${x}) = ${n * x}\\text{ cm} \\;\\Rightarrow\\; L = ${L0 + n * x}\\text{ cm}`, `\\Delta x = ${c}(${x}) = ${c * x}\\text{ cm of compression} \\;\\Rightarrow\\; L = ${L0 - c * x}\\text{ cm}`])],
    };
  }

  // Ch. 9 Ex. 30; Problems 55, 59: a spring or slingshot does work on a launched object
  function springWork() {
    const v = pick(["plain", "sling", "friction"]);
    if (v === "plain") {
      const k = pick([80, 85, 100, 120]), d = pick([0.050, 0.065, 0.080]), m = pick([0.50, 1.0, 1.5]);
      const W = 0.5 * k * d * d, vf = Math.sqrt(2 * W / m);
      return {
        title: "Springs: Work Done by a Spring",
        intro: `A ${sf(m)} kg box is pressed against a spring ($k = ${k}$ N/m), compressing it ${sf(d * 100)} cm, on a level floor with negligible friction. It is released from rest.` + credit(9, "Exercise 30"),
        parts: [num("Work done by the spring on the box", "W_s", U.J, W, { traps: [[k * d * d, "The spring force falls to zero as it extends: the area of the triangle is $\\tfrac{1}{2}kd^2$."]] }), num("Box's speed when it leaves the spring", "v", U.ms, vf)],
        steps: [
          S.part(0, "Work by the spring"), L([`W_s = -\\tfrac{1}{2}k(x_f^2 - x_i^2) = -\\tfrac{1}{2}(${k})(0 - ${sf(d)}^2)`, `W_s = ${q(W, U.J)}`]),
          S.part(1, "Speed"), L([`W_{net} = \\Delta K`, `W_s = \\tfrac{1}{2}mv^2`, `v = \\sqrt{\\dfrac{2(${sf(W)})}{${sf(m)}}}`, `v = ${q(vf, U.ms)}`]),
        ],
      };
    }
    if (v === "sling") {
      const Fm = pick([40, 50, 60]), s = pick([0.20, 0.25, 0.30]), m = pick([0.040, 0.050, 0.060]);
      const W = 0.5 * Fm * s, vf = Math.sqrt(2 * W / m);
      return {
        title: "Springs: Slingshot",
        diagram: graph({ xs: [0, s / 2, s].map(z => +(z * 100).toFixed(1)), ys: [0, Fm / 2, Fm], pts: [[0, 0], [s * 100, Fm]], xLabel: "stretch (cm)", yLabel: "F (N)", shade: 1 }),
        intro: `The graph shows the force needed to stretch a slingshot. It is pulled back ${sf(s * 100)} cm and launches a ${sf(m * 1000)} g rock. Assume all the work done on the slingshot goes to the rock.` + credit(9, "Problem 55"),
        parts: [num("Work done by the slingshot on the rock", "W", U.J, W), num("Launch speed", "v", U.ms, vf)],
        steps: [S.say("The work is the area of the triangle under the graph:"), L([`W = \\tfrac{1}{2}(${sf(s)})(${Fm})`, `W = ${q(W, U.J)}`]),
          L([`W_{net} = \\Delta K`, `\\tfrac{1}{2}mv^2 = W`, `v = \\sqrt{\\dfrac{2(${sf(W)})}{${sf(m)}}}`, `v = ${q(vf, U.ms)}`])],
      };
    }
    const k = pick([200, 250, 300]), d = pick([0.10, 0.12, 0.15]), m = pick([0.20, 0.25, 0.30]), mu = pick([0.15, 0.20, 0.25]);
    const W = 0.5 * k * d * d - mu * m * G * d, vf = Math.sqrt(2 * W / m);
    return {
      title: "Springs: Launch With Friction",
      intro: `A spring ($k = ${k}$ N/m) is compressed ${sf(d * 100)} cm against a ${sf(m * 1000)} g box on a level floor. The coefficient of kinetic friction is ${sf(mu)}. Calculate the box's speed when it leaves the spring.` + credit(9, "Problem 59"),
      parts: [num("Launch speed", "v", U.ms, vf, { traps: [[d * Math.sqrt(k / m), "Friction also does work while the spring pushes."]] })],
      steps: [S.say("While the spring extends, the spring does $+\\tfrac{1}{2}kd^2$ and friction does $-\\mu_k mgd$:"),
        L([`K_i + U_i - W_f = K_f + U_f`, `\\tfrac{1}{2}kd^2 - \\mu_k mgd = \\tfrac{1}{2}mv^2`, `\\tfrac{1}{2}(${k})(${sf(d)})^2 - (${sf(mu)})(${sf(m)})(10)(${sf(d)}) = \\tfrac{1}{2}(${sf(m)})v^2`, `v = ${q(vf, U.ms)}`])],
    };
  }

  // Ch. 9 Ex. 32, 33, 35: friction turns kinetic energy into thermal energy
  function thermal() {
    const v = pick(["mu", "slide", "player"]);
    if (v === "mu") {
      const m = pick([10, 15, 20]), vi = pick([1.2, 1.5, 2.0]), d = pick([1.0, 1.5, 2.0]);
      const mu = vi * vi / (2 * G * d);
      return {
        title: "Friction: Find the Coefficient",
        intro: `A ${m} kg suitcase slides onto a level floor at ${sf(vi)} m/s and comes to rest after ${sf(d)} m. Calculate the coefficient of kinetic friction and the thermal energy produced.` + credit(9, "Exercise 33"),
        parts: [num("Coefficient of kinetic friction", "\\mu_k", "", mu), num("Thermal energy produced", "\\Delta E_{th}", U.J, 0.5 * m * vi * vi)],
        steps: [L([`W_{net} = \\Delta K`, `-\\mu_k mgd = 0 - \\tfrac{1}{2}mv_i^2`, `\\mu_k = \\dfrac{v_i^2}{2gd} = \\dfrac{(${sf(vi)})^2}{2(10)(${sf(d)})}`, `\\mu_k = ${sf(mu)}`]),
          S.say("All the kinetic energy becomes thermal energy:"), L([`\\Delta E_{th} = \\tfrac{1}{2}(${m})(${sf(vi)})^2 = ${q(0.5 * m * vi * vi, U.J)}`])],
      };
    }
    if (v === "slide") {
      const m = pick([25, 30, 35]), h = pick([3.0, 4.0, 5.0]), vf = pick([5.0, 6.0, 7.0]);
      const Eth = m * G * h - 0.5 * m * vf * vf;
      return {
        title: "Friction: Thermal Energy on a Slide",
        intro: `A ${m} kg child starts from rest at the top of a playground slide and slides to the bottom, dropping ${sf(h)} m in height, and reaches ${sf(vf)} m/s. Calculate the thermal energy produced in the child and slide.` + credit(9, "Exercise 35"),
        parts: [num("Thermal energy produced", "\\Delta E_{th}", U.J, Eth)],
        steps: [S.say("Take the child, slide and Earth as the system. No outside work is done, so the energy that isn't kinetic at the bottom became thermal:"),
          L([`K_i + U_i = K_f + U_f + \\Delta E_{th}`, `mgh = \\tfrac{1}{2}mv^2 + \\Delta E_{th}`, `\\Delta E_{th} = (${m})(10)(${sf(h)}) - \\tfrac{1}{2}(${m})(${sf(vf)})^2`, `\\Delta E_{th} = ${q(Eth, U.J)}`])],
      };
    }
    const m = pick([55, 60, 70]), E = pick([800, 950, 1100]);
    const vi = Math.sqrt(2 * E / m);
    return {
      title: "Friction: Slide Into Base",
      intro: `A ${m} kg softball player slides into second base and stops. The sliding produces ${E} J of thermal energy in the player and the ground. Calculate the player's speed at the start of the slide.` + credit(9, "Exercise 32"),
      parts: [num("Starting speed", "v_i", U.ms, vi)],
      steps: [S.say("All the kinetic energy becomes thermal energy:"), L([`K_i + U_i = K_f + U_f + \\Delta E_{th}`, `\\tfrac{1}{2}mv_i^2 = \\Delta E_{th}`, `v_i = \\sqrt{\\dfrac{2(${E})}{${m}}}`, `v_i = ${q(vi, U.ms)}`])],
    };
  }

  // Ch. 9 Ex. 34: rope pulls a crate up an incline with friction
  function inclinePull() {
    let m, T, th, ph, mu, d, FN, WT, Wg, Wf, Wn;
    do {
      m = pick([6.0, 8.0, 10]); T = pick([100, 120, 150]); th = pick([20, 25, 30]); ph = pick([10, 15, 20]); mu = pick([0.20, 0.25, 0.30]); d = pick([3.0, 4.0, 5.0]);
      FN = m * G * cosd(th) - T * sind(ph); WT = T * d * cosd(ph); Wg = -m * G * d * sind(th); Wf = -mu * FN * d; Wn = WT + Wg + Wf;
    } while (Wn < 5 || FN < 5);
    const v = Math.sqrt(2 * Wn / m);
    return {
      title: "Friction: Pull a Crate Up a Ramp",
      diagram: incline(th, { pull: ph, label: "m" }),
      intro: `A rope pulls ${an(sf(m))} ${sf(m)} kg crate ${sf(d)} m up a ${th}° ramp, starting from rest. The rope pulls with ${T} N at ${ph}° above the ramp's surface. The coefficient of kinetic friction is ${sf(mu)}.` + credit(9, "Exercise 34"),
      parts: [num("Work done by the rope", "W_T", U.J, WT), num("Work done by gravity", "W_g", U.J, Wg), num("Thermal energy produced by friction", "\\Delta E_{th}", U.J, -Wf, { traps: [[mu * m * G * cosd(th) * d, "The rope pulls partly away from the ramp, which reduces the normal force."]] }), num("Speed after " + sf(d) + " m", "v", U.ms, v)],
      steps: [
        S.part(0, "Rope"), L([`W_T = Td\\cos\\phi`, `W_T = (${T})(${sf(d)})\\cos ${ph}^\\circ`, `W_T = ${q(WT, U.J)}`]),
        S.part(1, "Gravity"), S.say("The crate rises $d\\sin\\theta$:"), L([`W_g = -mgd\\sin\\theta`, `W_g = -(${sf(m)})(10)(${sf(d)})\\sin ${th}^\\circ`, `W_g = ${q(Wg, U.J)}`]),
        S.part(2, "Friction"), S.say("No acceleration perpendicular to the ramp:"),
        L([`\\Sigma F_\\perp = F_N + T\\sin\\phi - mg\\cos\\theta = 0`, `F_N = mg\\cos\\theta - T\\sin\\phi`, `F_N = (${sf(m)})(10)\\cos ${th}^\\circ - (${T})\\sin ${ph}^\\circ`, `F_N = ${q(FN, U.N)}`]),
        S.say("Friction turns $f_k d$ into thermal energy:"),
        L([`f_k = \\mu_k F_N`, `\\Delta E_{th} = \\mu_k F_N d`, `\\Delta E_{th} = (${sf(mu)})(${sf(FN)})(${sf(d)})`, `\\Delta E_{th} = ${q(-Wf, U.J)}`]),
        S.part(3, "Speed"), L([`W_{net} = \\Delta K`, `W_T + W_g - \\mu_k F_N d = \\tfrac{1}{2}mv^2`, `${sf(Wn)} = \\tfrac{1}{2}(${sf(m)})v^2`, `v = ${q(v, U.ms)}`]),
      ],
    };
  }

  // Ch. 10 Ex. 35, 36; Problems 63, 64: work along two paths; conservative or not
  function pathWork() {
    const a = pick([1, 2, 3]), b = pick([1, 2, 3]), v = pick(["const", "cons", "noncons"]);
    let F, W1, W2, s1, s2;
    if (v === "const") { const Fx = pick([3, 4, 6]), Fy = pick([2, 5, 8]); F = `(${Fx}\\,\\hat{i} + ${Fy}\\,\\hat{j})\\text{ N}`; W1 = W2 = Fx * a + Fy * b;
      s1 = [`W_1 = F_x a + F_y b = (${Fx})(${a}) + (${Fy})(${b})`]; s2 = [`W_2 = F_y b + F_x a = (${Fy})(${b}) + (${Fx})(${a})`]; }
    else if (v === "cons") { F = `(2xy\\,\\hat{i} + x^2\\,\\hat{j})\\text{ N}`; W1 = a * a * b; W2 = a * a * b;
      s1 = [`\\text{along } y = 0:\\; F_x = 0, \\text{ so } W = 0`, `\\text{along } x = ${a}:\\; \\displaystyle\\int_0^{${b}} (${a})^2\\,dy = ${a * a * b}`]; s2 = [`\\text{along } x = 0:\\; F_y = 0, \\text{ so } W = 0`, `\\text{along } y = ${b}:\\; \\displaystyle\\int_0^{${a}} 2x(${b})\\,dx = ${b}(${a})^2 = ${a * a * b}`]; }
    else { F = `(2xy\\,\\hat{i} + 3y\\,\\hat{j})\\text{ N}`; W1 = 1.5 * b * b; W2 = 1.5 * b * b + a * a * b;
      s1 = [`\\text{along } y = 0:\\; F_x = 0, \\text{ so } W = 0`, `\\text{along } x = ${a}:\\; \\displaystyle\\int_0^{${b}} 3y\\,dy = \\tfrac{3}{2}(${b})^2 = ${sf(1.5 * b * b)}`]; s2 = [`\\text{along } x = 0:\\; \\displaystyle\\int_0^{${b}} 3y\\,dy = ${sf(1.5 * b * b)}`, `\\text{along } y = ${b}:\\; \\displaystyle\\int_0^{${a}} 2x(${b})\\,dx = ${a * a * b}`]; }
    const X = x => 50 + x * 55, Y = y => 160 - y * 40;
    const dia = svg(ln(X(0), Y(0), X(3.4), Y(0), { ar: 1, w: 1 }) + ln(X(0), Y(0), X(0), Y(3.6), { ar: 1, w: 1 }) + tx(X(3.4), Y(0) + 16, "x (m)", { s: 11, a: "end" }) + tx(X(0) + 6, Y(3.6) + 4, "y (m)", { s: 11, a: "start" }) +
      ln(X(0), Y(0), X(a), Y(0), { c: "#1a4fb0", w: 2.4 }) + ln(X(a), Y(0), X(a), Y(b), { c: "#1a4fb0", w: 2.4, ar: 1 }) + ln(X(0), Y(0), X(0), Y(b), { c: "#b0451a", w: 2.4, d: 1 }) + ln(X(0), Y(b), X(a), Y(b), { c: "#b0451a", w: 2.4, d: 1 }) +
      tx(X(a) + 8, Y(b) + 4, `B (${a}, ${b})`, { a: "start", s: 11 }) + tx(X(0) - 6, Y(0) + 14, "A", { s: 11 }) + tx(X(a / 2), Y(0) + 16, "Path 1", { c: "#1a4fb0", s: 10 }) + tx(X(a / 2), Y(b) - 6, "Path 2", { c: "#b0451a", s: 10 }), 280, 185);
    return {
      title: "Conservative Forces: Work Along Two Paths",
      diagram: dia,
      intro: `An object moves from A at the origin to B at (${a} m, ${b} m) while a force $\\vec{F} = ${F}$ acts on it, with $x$ and $y$ in meters. Path 1 goes along the $x$-axis and then straight up. Path 2 goes up the $y$-axis and then straight across.` + credit(10, "Exercises 35 and 36, Problems 63 and 64"),
      parts: [num("Work along Path 1", "W_1", U.J, W1), num("Work along Path 2", "W_2", U.J, W2), choice("What do your two results show about this force?", ["The work is the same along both paths, which is what a conservative force gives", "The work depends on the path, so the force is not conservative", "The work depends on the path, which is what a conservative force gives"], W1 === W2 ? 0 : 1)],
      steps: [S.say("On each straight piece, only the force component along the motion does work: $dW = F_x\\,dx + F_y\\,dy$."),
        S.part(0, "Path 1"), L([...s1, `W_1 = ${q(W1, U.J)}`]), S.part(1, "Path 2"), L([...s2, `W_2 = ${q(W2, U.J)}`]),
        S.part(2, W1 === W2 ? "Same work" : "Different work"),
        S.say(W1 === W2 ? "The work is the same along both paths, which is what a conservative force gives: its work depends only on the start and end points. (Two paths alone can't prove a force is conservative, so the result only fits one. This force is in fact conservative, so a potential energy can be defined for it.)" : "The two paths give different work, so the force is not conservative: no potential energy can be defined for it.")],
    };
  }

  window.APC_PRACTICE3 = window.APC_PRACTICE3 || {};
  Object.assign(window.APC_PRACTICE3, {
    keRatios, keCompare, workRope, workSigns, dotWork, multiForceWork, liftWork, keGraph, angledPush, pileDriver,
    fxGraph, calcWork, hooke, springWork, thermal, inclinePull, pathWork,
    _h: { ...H, L, G, credit, UU, cosd, sind, graph, curve, incline, an },
  });
})();
