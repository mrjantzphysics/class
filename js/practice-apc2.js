// AP Physics C Unit 2 (Force and Translational Dynamics) online practice bank, part 1: Sections 2.1–2.5 (Riley 12-18).
// Same engine and structure as the Unit 3 and Unit 4 banks, whose helpers it reuses (js/practice-apc3.js). Each problem type is
// our own version of end-of-chapter questions in Knight, Physics for Scientists and Engineers, Ch. 5 "Force and Motion",
// Ch. 6 "Dynamics I: Motion Along a Line" and Ch. 7 "Newton's Third Law"; the book is credited by question number only
// (book text stays private). Every solution starts from a fundamental equation (Riley 12-18). g = 10 m/s², F_N,
// "negligible friction".
(function () {
  const H = window.APC_PRACTICE3._h;
  const { D2R, sf, S, pick, shuffle, U, q, num, choice, mc, L, G, credit, cosd, sind, graph, svg, tx, ln, box, floor } = H;
  const P = {};
  const FIG = window.APC2_FIG;
  const word = f => ({ 0.5: "halved", 1: "unchanged", 2: "doubled", 3: "tripled", 4: "quadrupled" }[f]);
  // given forces are black arrows (practice-apc2-fig.js convention)
  const fArrow = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, { ar: 1, w: 2.2 });
  // "a" or "an" before a number: an 8, an 11, an 18, an 80, an 800, an 8000, an 11000
  const an = n => { const s = String(n); return /^8/.test(s) || /^(11|18)(\d{3})?(\.|$)/.test(s) ? "an" : "a"; };
  const An = n => an(n) === "an" ? "An" : "A";

  // =====================================================================
  // 2.1–2.3 Systems, forces, and Newton's third law
  // =====================================================================

  // Ch. 5 CQ 6–8, Ex. 6, 7; P 33, 34: how a = F/m scales
  P.scaleAccel = () => {
    const a0 = pick([6, 8, 10, 12]);
    const cases = shuffle([[2, 1], [1, 2], [2, 2], [2, 0.5], [0.5, 1], [1, 0.5], [3, 1], [0.5, 2]]).slice(0, 3);
    return { title: "Second Law: How Acceleration Scales",
      intro: `A net force $F$ gives an object of mass $m$ an acceleration of ${a0} m/s². Calculate the new acceleration in each case.<br>` +
        cases.map(([f, m], j) => `(${"abc"[j]}) The force is ${word(f)} and the mass is ${word(m)}.`).join("<br>") + credit(5, "Conceptual Questions 6–8, Exercises 6, 7 and Problems 33, 34"),
      parts: cases.map(([f, m], j) => num(`(${"abc"[j]}) New acceleration`, "a", U.ms2, a0 * f / m, { traps: [[a0 * f * m, "Mass is in the denominator: more mass means less acceleration."]] })),
      steps: [L([`\\Sigma F = ma`, `a = \\dfrac{\\Sigma F}{m}`]), ...cases.flatMap(([f, m], j) => [S.part(j, `Force ${word(f)}, mass ${word(m)}`), L([`a_{new} = \\dfrac{(${sf(f)})F}{(${sf(m)})m} = ${sf(f / m)}\\left(\\dfrac{F}{m}\\right)`, `a_{new} = ${sf(f / m)}(${a0}) = ${q(a0 * f / m, U.ms2)}`])])] };
  };

  // Ch. 5 Ex. 8, 9, 12–15: reading an a–F graph
  P.aFGraph = () => {
    const m = pick([0.25, 0.5, 1, 2, 4]), aMax = 4 / m, aNew = pick([1.5, 2, 2.5]) * aMax;
    const ys = [0, 1, 2, 3, 4].map(k => +(k * aMax / 4).toFixed(3));
    return { title: "Second Law: Reading an Acceleration–Force Graph",
      intro: `The graph shows the acceleration of an object as a function of the net force on it.<br>(a) Calculate the object's mass.<br>(b) Calculate the net force that would give it an acceleration of ${sf(aNew)} m/s².<br>(c) A second object has twice the mass. Calculate its acceleration when the net force is 4.0 N.` + credit(5, "Exercises 8, 9, 12–15"),
      diagram: graph({ xs: [0, 1, 2, 3, 4], ys, pts: [[0, 0], [4, aMax]], xLabel: "F (N)", yLabel: "a (m/s²)" }),
      parts: [num("(a) Mass", "m", U.kg, m, { traps: [[1 / m, "The slope is $\\tfrac{a}{F} = \\tfrac{1}{m}$, so the mass is the reciprocal of the slope."]] }), num("(b) Net force", "F", U.N, m * aNew), num("(c) Acceleration of the second object", "a", U.ms2, aMax / 2)],
      steps: [S.part(0, "Mass from the slope"), L([`\\Sigma F = ma`, `a = \\left(\\dfrac{1}{m}\\right)F`, `\\text{slope} = \\dfrac{1}{m} = \\dfrac{${sf(aMax)}\\text{ m/s}^2}{4.0\\text{ N}} = ${sf(aMax / 4)}\\text{ kg}^{-1}`, `m = \\dfrac{1}{${sf(aMax / 4)}} = ${q(m, U.kg)}`]),
        S.part(1, "Force for the new acceleration"), L([`\\Sigma F = ma`, `F = (${sf(m)})(${sf(aNew)}) = ${q(m * aNew, U.N)}`]),
        S.part(2, "Twice the mass"), L([`\\Sigma F = ma`, `a = \\dfrac{F}{2m} = \\dfrac{4.0}{${sf(2 * m)}} = ${q(aMax / 2, U.ms2)}`])] };
  };

  // Ch. 5 P 41: mass from the best-fit line of lab data
  P.labSlope = () => {
    const m = pick([0.40, 0.50, 0.60, 0.80]), Fs = [0.25, 0.50, 0.75, 1.00], noise = shuffle([1.04, 0.97, 1.02, 0.98]);
    const as = Fs.map((F, i) => +(F / m * noise[i]).toFixed(2));
    const slope = Fs.reduce((s, F, i) => s + F * as[i], 0) / Fs.reduce((s, F) => s + F * F, 0);
    return { title: "Second Law: Mass From a Best-Fit Line",
      intro: `Students pull a cart with a force sensor and measure its acceleration.<table class="seq"><tr><th>Force (N)</th>${Fs.map(F => `<td>${F.toFixed(2)}</td>`).join("")}</tr><tr><th>Acceleration (m/s²)</th>${as.map(a => `<td>${a.toFixed(2)}</td>`).join("")}</tr></table>Graph acceleration versus force, include the point (0, 0), draw a best-fit line, and use its slope to calculate the cart's mass.` + credit(5, "Problem 41"),
      parts: [num("Mass of the cart", "m", U.kg, 1 / slope, { tol: 0.06, traps: [[slope, "The slope of $a$ versus $F$ is $\\tfrac{1}{m}$, not $m$."]] })],
      steps: [S.say("Write Newton's second law in the form of the graph, $y = (\\text{slope})x$:"), L([`\\Sigma F = ma`, `a = \\left(\\dfrac{1}{m}\\right)F`, `\\text{slope} = \\dfrac{1}{m}`]),
        S.say("A best-fit line through the origin has a slope of about:"), L([`\\text{slope} \\approx ${sf(slope)}\\text{ kg}^{-1}`, `m = \\dfrac{1}{\\text{slope}} = \\dfrac{1}{${sf(slope)}}`, `m \\approx ${q(1 / slope, U.kg)}`]),
        S.say("Any answer within a few percent is fine; your best-fit line may differ a little.")] };
  };

  // Ch. 5 CQ 9–14, P 53–57; Ch. 6 CQ 1, 2, 12; Ch. 7 CQ 2, 5–9: force concepts
  P.forceIdeas = () => {
    const bank = [
      ["An object remains at rest. Which statement must be true?", "The net force on it is zero", ["No forces act on it", "Only gravity acts on it", "The forces on it are all vertical"], "Staying at rest means $a = 0$, so $\\Sigma F = ma = 0$. Forces can still act; they balance."],
      ["A hockey puck slides at constant velocity across ice with negligible friction. What is the net force on it?", "Zero", ["A forward force equal to $mv$", "A forward force that slowly decreases", "Gravity, pointing down"], "Constant velocity means $a = 0$, so $\\Sigma F = 0$. Nothing is needed to keep it moving."],
      ["A book is pressed against a wall by a horizontal push and does not slide. The friction force on the book points", "up", ["down", "toward the wall", "away from the wall"], "Static friction balances gravity: $\\Sigma F_y = f_s - mg = 0$, so friction points up."],
      ["A ball is thrown straight up. At its highest point, its velocity is zero. Is it in equilibrium?", "No: gravity still acts, so $a = g$ downward", ["Yes: its velocity is zero", "Yes: no forces act at the top", "No: the throwing force still acts"], "Equilibrium means $\\Sigma F = 0$. At the top only gravity acts, so $a = g$ down."],
      ["A small car pushes a large truck, and they speed up together. Compare the force of the car on the truck with the force of the truck on the car.", "They are equal in magnitude", ["The car's force is larger", "The truck's force is larger", "They are equal only at constant speed"], "They form a third-law pair, which is always equal and opposite, whatever the motion."],
      ["A sprinter accelerates forward from the blocks. What external force pushes the sprinter forward?", "Static friction from the ground", ["The sprinter's leg muscles", "Kinetic friction from the ground", "The normal force from the ground"], "The foot pushes back on the ground and does not slip, so the ground's static friction pushes the sprinter forward. Muscles are internal."],
      ["You press down on a book resting on a table. Compare the normal force on the book with the book's weight.", "The normal force is larger than the weight", ["They are equal", "The normal force is smaller", "There is no normal force while you push"], "$\\Sigma F_y = F_N - mg - F_{hand} = 0$, so $F_N = mg + F_{hand}$."],
      ["A crate rides in the bed of a truck that brakes to a stop without the crate sliding. Friction on the crate points", "backward, opposite the truck's motion", ["forward, in the direction of motion", "there is no friction", "down"], "The crate slows down with the truck, so its acceleration points backward. Static friction is the only horizontal force, so it points backward."],
      ["A ball bounces off the floor. While it is in contact with the floor, compare the normal force with its weight.", "The normal force is larger than the weight", ["They are equal", "The normal force is smaller", "The normal force is zero"], "During contact the ball's velocity changes from down to up, so $a$ points up and $F_N - mg = ma > 0$."],
    ];
    const pk = shuffle(bank).slice(0, 2);
    return { title: "Forces: Concept Check", intro: "Choose the best answer to each question." + credit("5–7", "Conceptual Questions 5.9–5.14, 6.1–6.2, 6.12 and 7.2, 7.5–7.9; Problems 5.53–5.57"),
      parts: pk.map(([qq, a, w, why]) => mc(qq, [a, ...w], [why, "Start from $\\Sigma F = ma$ and list only real forces, each with an agent.", "Start from $\\Sigma F = ma$ and list only real forces, each with an agent.", "Start from $\\Sigma F = ma$ and list only real forces, each with an agent."])),
      steps: pk.flatMap(([qq, a, w, why], j) => [S.part(j, a), S.say(why)]) };
  };

  // Ch. 7 Ex. 9; CQ 13; P 27: blocks in a row
  P.blocksInRow = () => {
    const m = [pick([1, 2]), pick([2, 3]), pick([3, 4, 5])], F = pick([12, 18, 24, 30]), M = m[0] + m[1] + m[2], a = F / M;
    const dia = svg(floor(20, 270, 120) + box(70, 80, 46, 40, `${m[0]} kg`) + box(116, 80, 56, 40, `${m[1]} kg`) + box(172, 80, 66, 40, `${m[2]} kg`) + fArrow(18, 100, 68, 100) + tx(42, 90, `${F} N`, { s: 12 }) + tx(93, 74, "1") + tx(144, 74, "2") + tx(205, 74, "3"), 280, 140);
    return { title: "Third Law: Blocks in a Row",
      intro: `Three blocks sit in a row on a floor with negligible friction. ${An(F)} ${F} N horizontal force pushes block 1, as shown.` + credit(7, "Exercise 9"),
      diagram: dia,
      parts: [num("Acceleration", "a", U.ms2, a), num("Force of block 2 on block 3", "F_{2\\text{ on }3}", U.N, m[2] * a), num("Force of block 2 on block 1", "F_{2\\text{ on }1}", U.N, (m[1] + m[2]) * a, { traps: [[F, "Block 1 also needs some of the push for its own acceleration."]] })],
      steps: [S.say("Solve for acceleration: use the whole system. The contact forces between blocks are internal and cancel."), L([`\\Sigma F_x = (m_1 + m_2 + m_3)a`, `F = (m_1 + m_2 + m_3)a`, `a = \\dfrac{F}{m_1 + m_2 + m_3} = \\dfrac{${F}}{${M}}`, `a = ${q(a, U.ms2)}`]),
        S.say("Block 3 alone: block 2's push is the only horizontal force on it."), L([`\\Sigma F_x = m_3 a`, `F_{2\\text{ on }3} = (${m[2]})(${sf(a)}) = ${q(m[2] * a, U.N)}`]),
        S.say("Blocks 2 and 3 together are pushed only by block 1. By the third law, block 2 pushes back on block 1 with the same magnitude."), L([`\\Sigma F_x = (m_2 + m_3)a`, `F_{1\\text{ on }2} = (${m[1] + m[2]})(${sf(a)}) = ${q((m[1] + m[2]) * a, U.N)}`, `F_{2\\text{ on }1} = F_{1\\text{ on }2} = ${q((m[1] + m[2]) * a, U.N)}`])] };
  };

  // Ch. 7 Ex. 8; CQ 7: a car pushes a truck
  P.carPushesTruck = () => {
    const mc_ = pick([1000, 1200, 1500]), mt = pick([2000, 2500, 3000]), F = pick([4500, 5400, 6000]);
    const a = F / (mc_ + mt);
    return { title: "Third Law: A Car Pushes a Truck", diagram: FIG.carTruck(`${mc_} kg`, `${mt} kg`, "rolling friction negligible"),
      intro: `A ${mc_} kg car pushes a ${mt} kg truck whose engine is off. The car's drive wheels push back on the ground with a ${F} N horizontal force. Ignore rolling friction.` + credit(7, "Exercise 8 and Conceptual Question 7"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Force of the car on the truck", "F_{CT}", U.N, mt * a, { traps: [[F, "The ground's push is shared: the truck only needs enough force for its own acceleration."]] }), num("Force of the truck on the car", "F_{TC}", U.N, mt * a)],
      steps: [S.say(`By the third law, the ground pushes forward on the car's wheels with $F = ${F}$ N. Use the car and truck as one system; the forces between them are internal.`), L([`\\Sigma F_x = (m_c + m_t)a`, `F = (m_c + m_t)a`, `a = \\dfrac{${F}}{${mc_ + mt}} = ${q(a, U.ms2)}`]),
        S.say("Truck alone: the car's push is the only horizontal force."), L([`\\Sigma F_x = m_t a`, `F_{CT} = (${mt})(${sf(a)}) = ${q(mt * a, U.N)}`]), S.say("The truck pushes back on the car with the same magnitude (third-law pair).")] };
  };

  // Ch. 7 Ex. 13; CQ 5, 6: an astronaut pushes a satellite
  P.astronautPush = () => {
    const ma = pick([60, 75, 80]), ms = pick([400, 500, 640, 800]), F = pick([50, 80, 100]), t1 = pick([0.5, 1.0]), T = pick([30, 60]);
    const aa = F / ma, as = F / ms, arel = aa + as, x = 0.5 * arel * t1 * t1 + arel * t1 * (T - t1);
    return { title: "Third Law: Pushing Off in Space", diagram: FIG.astronaut(`${ma} kg`, `${ms} kg`),
      intro: `${An(ma)} ${ma} kg astronaut floating at rest pushes ${an(ms)} ${ms} kg satellite, also at rest, with ${an(F)} ${F} N force for ${sf(t1)} s. How far apart are they ${T} s after the push begins?` + credit(7, "Exercise 13"),
      parts: [num("Astronaut's acceleration during the push", "a_A", U.ms2, aa), num("Satellite's acceleration during the push", "a_S", U.ms2, as), num("Separation", "d", U.m, x)],
      steps: [S.say("Third law: the satellite pushes back on the astronaut with the same force $F$."), L([`\\Sigma F = ma`, `a_A = \\dfrac{F}{m_A} = \\dfrac{${F}}{${ma}} = ${q(aa, U.ms2)}`, `a_S = \\dfrac{F}{m_S} = \\dfrac{${F}}{${ms}} = ${q(as, U.ms2)}`]),
        S.say("They move apart, so their separation grows with acceleration $a_A + a_S$ during the push, then at a constant rate:"), L([`v_{rel} = (a_A + a_S)t_1 = (${sf(arel)})(${sf(t1)}) = ${q(arel * t1, U.ms)}`, `d = \\tfrac{1}{2}(a_A + a_S)t_1^2 + v_{rel}(T - t_1)`, `d = \\tfrac{1}{2}(${sf(arel)})(${sf(t1)})^2 + (${sf(arel * t1)})(${sf(T - t1)})`, `d = ${q(x, U.m)}`])] };
  };

  // Ch. 7 Ex. 14: two sleds and two ropes
  P.sledTrain = () => {
    const mA = pick([80, 100, 120]), mB = pick([60, 80]), mu = pick([0.10, 0.15]), a = pick([0.5, 0.8, 1.0]);
    const T1 = mB * (a + mu * G), T2 = T1 + mA * (a + mu * G);
    return { title: "Third Law: A Dog Pulls Two Sleds", diagram: FIG.tied(`B: ${mB} kg`, `A: ${mA} kg`, { ropes: ["rope 1", "rope 2"], note: FIG.mu(sf(mu)) }),
      intro: `A sled dog pulls sled A (${mA} kg) with rope 2. Rope 1 ties sled A to sled B (${mB} kg) behind it. Both sleds have $\\mu_k = ${sf(mu)}$ with the snow. The tension in rope 1 is ${sf(T1)} N. Calculate the acceleration and the tension in rope 2.` + credit(7, "Exercise 14"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Tension in rope 2", "T_2", U.N, T2, { traps: [[2 * T1, "Rope 2 pulls sled A plus whatever rope 1 pulls back on it; the masses differ."]] })],
      steps: [S.say("Sled B alone. No vertical acceleration, so $F_N = m_B g$ and $f_k = \\mu_k m_B g$."), L([`\\Sigma F_x = m_B a`, `T_1 - \\mu_k m_B g = m_B a`, `a = \\dfrac{T_1 - \\mu_k m_B g}{m_B} = \\dfrac{${sf(T1)} - ${sf(mu * mB * G)}}{${mB}}`, `a = ${q(a, U.ms2)}`]),
        S.say("Sled A alone: rope 2 pulls forward, rope 1 pulls back."), L([`\\Sigma F_x = m_A a`, `T_2 - T_1 - \\mu_k m_A g = m_A a`, `T_2 = T_1 + \\mu_k m_A g + m_A a`, `T_2 = ${sf(T1)} + ${sf(mu * mA * G)} + ${sf(mA * a)} = ${q(T2, U.N)}`])] };
  };

  // Ch. 7 Ex. 12, 18; Ch. 7 P 28: a cable with mass
  P.cableMass = () => {
    // a light steel cable (1–4 kg) dragging a 10–25 kg block; (v, d) pairs give a = 1.5, 2, 3 or 4 m/s²
    const mb = pick([10, 20, 25]), mc_ = pick([1, 2, 3, 4]), [v, d] = pick([[3, 3], [2, 1], [4, 4], [3, 1.5], [4, 2]]);
    const a = v * v / (2 * d), F = (mb + mc_) * a;
    return { title: "Third Law: A Cable With Mass", diagram: FIG.cableBlock(`${mb} kg`, `${F} N`),
      intro: `A steel cable drags a ${mb} kg block across a floor with negligible friction. ${An(F)} ${F} N horizontal force pulls the front of the cable. Starting from rest, the block reaches ${v} m/s after moving ${sf(d)} m.` + credit(7, "Exercises 12 and 18"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Mass of the cable", "m_c", U.kg, mc_), num("Tension where the cable meets the block", "T", U.N, mb * a)],
      steps: [S.say("Kinematics for the block (constant force, so constant acceleration):"), L([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `a = \\dfrac{v_f^2}{2d} = \\dfrac{${v}^2}{2(${sf(d)})} = ${q(a, U.ms2)}`]),
        S.say("Cable and block as one system:"), L([`\\Sigma F_x = (m_c + m_b)a`, `m_c = \\dfrac{F}{a} - m_b = \\dfrac{${F}}{${sf(a)}} - ${mb}`, `m_c = ${q(mc_, U.kg)}`]),
        S.say("Block alone: the cable's pull is the only horizontal force."), L([`\\Sigma F_x = m_b a`, `T = (${mb})(${sf(a)}) = ${q(mb * a, U.N)}`])] };
  };

  // Ch. 7 Ex. 11, 15: friction is the forward force
  P.sprinter = () => {
    const m = pick([55, 60, 70]), v = pick([2.0, 3.0, 4.0]), t = pick([0.50, 0.60, 0.80]), f = pick([0.5, 0.6, 2 / 3]), mu = pick([0.8, 1.0]);
    return { title: "Third Law: Friction Pushes You Forward",
      intro: `(a) A ${m} kg sprinter goes from rest to ${sf(v)} m/s in ${sf(t)} s. Calculate the friction force from the track on the sprinter.<br>(b) The drive wheels of a car carry ${f === 2 / 3 ? "two-thirds" : sf(f * 100) + "%"} of its weight. The coefficient of static friction between the tires and the road is ${sf(mu)}. Calculate the car's largest possible acceleration.` + credit(7, "Exercises 11 and 15"),
      parts: [num("(a) Friction force", "f_s", U.N, m * v / t), num("(b) Largest acceleration", "a_{max}", U.ms2, f * mu * G, { traps: [[mu * G, "Only the drive wheels push; they carry part of the weight."]] })],
      steps: [S.part(0, "Sprinter"), S.say("The foot pushes back on the track and doesn't slip, so the track's static friction pushes the sprinter forward."), L([`a = \\dfrac{v_f - v_i}{t} = \\dfrac{${sf(v)}}{${sf(t)}} = ${q(v / t, U.ms2)}`, `\\Sigma F_x = ma`, `f_s = (${m})(${sf(v / t)}) = ${q(m * v / t, U.N)}`]),
        S.part(1, "Car"), S.say("Only the drive wheels get a forward friction force. Their normal force is part of the weight."), L([`\\Sigma F_x = ma`, `f_{s,max} = \\mu_s F_N = \\mu_s (${sf(f)}mg)`, `\\mu_s(${sf(f)})mg = ma_{max}`, `a_{max} = (${sf(f)})(${sf(mu)})(10) = ${q(f * mu * G, U.ms2)}`])] };
  };

  // =====================================================================
  // 2.4–2.5 Newton's first and second laws
  // =====================================================================

  // Ch. 6 Ex. 1, 2: a ring held by three ropes
  P.ringRopes = () => {
    const T1 = pick([30, 40, 50, 60]), T2 = pick([40, 50, 80, 90]), T3 = Math.hypot(T1, T2), th = Math.atan2(T2, T1) / D2R;
    // drawn to the numbers: arrow lengths proportional to T1 and T2, rope 3 (dashed, unknown) along its true direction
    const k = 72 / Math.max(T1, T2), cx = 140, cy = 100, rr = 9, c3 = Math.cos(th * D2R), s3 = Math.sin(th * D2R), L3 = 72;
    const e3 = [cx + (rr + L3) * c3, cy + (rr + L3) * s3];
    const dia = svg(`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="#000" stroke-width="2"/>` +
      fArrow(cx - rr, cy, cx - rr - k * T1, cy) + tx(cx - rr - k * T1 - 8, cy + 4, `${FIG.it("T")}₁ = ${T1} N`, { a: "end", s: 12 }) +
      fArrow(cx, cy - rr, cx, cy - rr - k * T2) + tx(cx + 8, cy - rr - k * T2 / 2 + 4, `${FIG.it("T")}₂ = ${T2} N`, { a: "start", s: 12 }) +
      ln(cx + rr * c3, cy + rr * s3, e3[0], e3[1], { d: 1 }) + tx(e3[0] + 6, e3[1] + 10, `${FIG.it("T")}₃ = ?`, { a: "start", s: 12 }), 280, 190);
    return { title: "First Law: A Ring Held by Three Ropes",
      intro: `A ring is held at rest by three ropes. Rope 1 pulls left with ${T1} N and rope 2 pulls straight up with ${T2} N. Calculate the magnitude of the tension in rope 3 and its angle below the horizontal.` + credit(6, "Exercises 1 and 2"),
      diagram: dia,
      parts: [num("Tension in rope 3", "T_3", U.N, T3, { traps: [[T1 + T2, "Add the forces as vectors, not as numbers."]] }), num("Angle below the horizontal (to the right)", "\\theta", U.deg, th)],
      steps: [S.say("At rest, so the forces balance in each direction. Rope 3 pulls down and to the right at angle $\\theta$ below the horizontal."), L([`\\Sigma F_x = T_3\\cos\\theta - T_1 = 0`, `\\Sigma F_y = T_2 - T_3\\sin\\theta = 0`, `T_3\\cos\\theta = ${T1}\\text{ N}`, `T_3\\sin\\theta = ${T2}\\text{ N}`, `T_3 = \\sqrt{${T1}^2 + ${T2}^2} = ${q(T3, U.N)}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${T2}}{${T1}}\\right) = ${q(th, U.deg)}`])] };
  };

  // Ch. 6 Ex. 4; P 39: hanging from two cables
  P.speakerCables = () => {
    const m = pick([10, 20, 25, 30]), [h, Lc] = pick([[1.5, 2.5], [2.0, 3.0], [1.2, 2.0], [2.4, 3.0]]);
    const T = m * G * Lc / (2 * h), phi = Math.acos(h / Lc) / D2R;
    const sc = 100, dx = sc * Math.sqrt(1 - (h / Lc) ** 2), dy = sc * h / Lc, yk = 20 + dy, xd = 140 - dx - 16;   // knot at (140, yk)
    const ux = dx / sc, uy = dy / sc;                                                                                // unit vector along a cable
    const dia = svg(FIG.ceiling(20, 260, 20) + ln(140 - dx, 20, 140, yk) + ln(140 + dx, 20, 140, yk) + box(122, yk, 36, 26, "") +
      tx(140 + dx / 2 + 10 * uy + 2, 20 + dy / 2 + 10 * ux + 6, `${sf(Lc)} m`, { a: "start", s: 11 }) +
      ln(122, yk, xd - 4, yk, { d: 1, w: 1, c: "#888" }) + FIG.dim(xd, 20, xd, yk, `${sf(h)} m`, { lx: xd - 8, ly: 20 + dy / 2 + 4, a: "end" }), 280, 50 + dy);
    return { title: "First Law: Hanging From Two Cables",
      intro: `A ${m} kg speaker hangs at rest ${sf(h)} m below the ceiling from two ${sf(Lc)} m cables attached to the ceiling on either side, as shown. Calculate the tension in each cable.` + credit(6, "Exercise 4 and Problem 39"),
      diagram: dia,
      parts: [num("Tension in each cable", "T", U.N, T, { traps: [[m * G / 2, "Only the vertical component of each tension holds up the speaker."]] })],
      steps: [S.say("The cable, the vertical drop and half the gap form a right triangle. Let $\\phi$ be the angle between a cable and the vertical:"), L([`\\cos\\phi = \\dfrac{${sf(h)}}{${sf(Lc)}}`]),
        S.say("At rest, so the vertical forces balance. By symmetry the two tensions are equal."), L([`\\Sigma F_y = 2T\\cos\\phi - mg = 0`, `T = \\dfrac{mg}{2\\cos\\phi} = \\dfrac{(${m})(10)}{2\\left(\\dfrac{${sf(h)}}{${sf(Lc)}}\\right)}`, `T = ${q(T, U.N)}`])] };
  };

  // Ch. 6 Ex. 8, 9: acceleration components from several forces
  P.componentAccel = () => {
    const m = pick([2, 4, 5]), F1 = pick([5, 10, 20]), th = pick([30, 37, 53, 60]), F2 = pick([2, 3, 4]), F3 = pick([2, 3, 5]);
    const Fx = F1 * cosd(th) - F2, Fy = F1 * sind(th) - F3;
    if (Math.abs(Fx) < 1 || Math.abs(Fy) < 1) return P.componentAccel();   // avoid components that are zero or nearly zero
    return { title: "Second Law: Acceleration Components", diagram: FIG.vectors([[th, 75, `${F1} N`], [180, 50, `${F2} N`], [270, 50, `${F3} N`]], "top view"),
      intro: `Three forces act on a ${m} kg object in a horizontal plane (viewed from above): ${F1} N at ${th}° above the $+x$-axis, ${F2} N in the $-x$ direction, and ${F3} N in the $-y$ direction. Calculate the components of its acceleration.` + credit(6, "Exercises 8 and 9"),
      parts: [num("$x$-component", "a_x", U.ms2, Fx / m), num("$y$-component", "a_y", U.ms2, Fy / m)],
      steps: [S.say("Split the angled force into components, then write Newton's second law for each axis."), L([`\\Sigma F_x = ma_x`, `F_1\\cos\\theta - F_2 = ma_x`, `a_x = \\dfrac{${F1}\\cos ${th}^\\circ - ${F2}}{${m}} = ${q(Fx / m, U.ms2)}`, `\\Sigma F_y = ma_y`, `F_1\\sin\\theta - F_3 = ma_y`, `a_y = \\dfrac{${F1}\\sin ${th}^\\circ - ${F3}}{${m}} = ${q(Fy / m, U.ms2)}`])] };
  };

  // Ch. 6 Ex. 10: net force from a velocity–time graph
  P.vtToForce = () => {
    const m = pick([2, 3, 4]), v1 = pick([4, 6, 8]), v2 = v1 + pick([2, 4]);
    const ys = Array.from({ length: v2 / 2 + 1 }, (_, k) => 2 * k);   // v1 and v2 are even, so both land on gridlines
    const s1 = v1 / 2, s2 = (v2 - v1) / 4;
    return { title: "Second Law: Net Force From a Velocity Graph",
      intro: `The graph shows the velocity of a ${m} kg object moving in a straight line. Calculate the net force on it at $t = 1$ s, $t = 4$ s, and $t = 7$ s.` + credit(6, "Exercise 10"),
      diagram: graph({ xs: [0, 2, 4, 6, 8], ys, pts: [[0, 0], [2, v1], [6, v2], [8, v2]], xLabel: "t (s)", yLabel: "v (m/s)" }),
      parts: [num("Net force at 1 s", "F_{net}", U.N, m * s1), num("Net force at 4 s", "F_{net}", U.N, m * s2), num("Net force at 7 s", "F_{net}", U.N, 0)],
      steps: [S.say("Acceleration is the slope of the velocity graph, $a = \\dfrac{dv}{dt}$."), L([`\\Sigma F = ma`, `a_{0\\text{–}2} = \\dfrac{${v1} - 0}{2 - 0} = ${q(s1, U.ms2)}`, `F_{net} = (${m})(${sf(s1)}) = ${q(m * s1, U.N)}`, `a_{2\\text{–}6} = \\dfrac{${v2} - ${v1}}{6 - 2} = ${q(s2, U.ms2)}`, `F_{net} = (${m})(${sf(s2)}) = ${q(m * s2, U.N)}`, `a_{6\\text{–}8} = 0`, `F_{net} = 0`])] };
  };

  // Ch. 6 Ex. 11; P 37, 38: velocity from a force–time graph
  P.ftToVelocity = () => {
    const m = pick([2, 4, 5]), Fm = pick([4, 6, 8, 10]), t1 = pick([1, 2]), t2 = t1 + pick([1, 2]), t3 = t2 + pick([1, 2]);
    const area = 0.5 * Fm * t1 + Fm * (t2 - t1) + 0.5 * Fm * (t3 - t2), v = area / m;
    const xs = Array.from({ length: t3 + 2 }, (_, k) => k), ys = [0, Fm / 2, Fm];
    return { title: "Second Law: Velocity From a Force Graph",
      intro: `A ${m} kg object starts from rest on a surface with negligible friction. The graph shows the net horizontal force on it. Calculate its speed at $t = ${t3 + 1}$ s.` + credit(6, "Exercise 11 and Problems 37, 38"),
      diagram: graph({ xs, ys, pts: [[0, 0], [t1, Fm], [t2, Fm], [t3, 0], [t3 + 1, 0]], xLabel: "t (s)", yLabel: "F (N)", shade: 1 }),
      parts: [num("Speed", "v", U.ms, v, { traps: [[Fm * t3 / m, "Use the area under the graph, not force times total time."]] })],
      steps: [S.say("Newton's second law with $a = \\dfrac{dv}{dt}$:"), L([`\\Sigma F = ma = m\\dfrac{dv}{dt}`, `dv = \\dfrac{1}{m}F\\,dt`, `v_f - v_i = \\dfrac{1}{m}\\displaystyle\\int F\\,dt = \\dfrac{\\text{area under } F\\text{–}t}{m}`]),
        S.say("The area is a triangle, a rectangle and a triangle. After $t = " + t3 + "$ s the force is zero, so the speed stays the same."), L([`\\text{area} = \\tfrac{1}{2}(${Fm})(${t1}) + (${Fm})(${t2 - t1}) + \\tfrac{1}{2}(${Fm})(${t3 - t2}) = ${sf(area)}\\text{ N·s}`, `v_f = \\dfrac{${sf(area)}}{${m}} = ${q(v, U.ms)}`])] };
  };

  // Ch. 6 Ex. 12, 13; CQ 5, 6: tension in a rope holding a box
  P.ropeTension = () => {
    const m = pick([20, 40, 50, 60]), a = pick([2, 3, 4, 5]);
    const cases = [["at rest", 0], ["moving up at constant speed", 0], [`moving up and speeding up at ${a} m/s²`, a], [`moving up and slowing down at ${a} m/s²`, -a]];
    return { title: "Second Law: Tension in a Lifting Rope",
      intro: `A ${m} kg box hangs from a rope. Calculate the tension when the box is (a) at rest, (b) moving up at constant speed, (c) moving up and speeding up at ${a} m/s², and (d) moving up and slowing down at ${a} m/s².` + credit(6, "Exercises 12, 13 and Conceptual Questions 5, 6"),
      parts: cases.map(([w, ac], j) => num(`(${"abcd"[j]}) Tension`, "T", U.N, m * (G + ac), j === 3 ? { traps: [[m * (G + a), "Slowing down while moving up means the acceleration points down."]] } : {})),
      steps: [S.say("Up is +. Only the tension and gravity act on the box."), L([`\\Sigma F_y = ma`, `T - mg = ma`, `T = m(g + a)`]),
        ...cases.flatMap(([w, ac], j) => [S.part(j, w.charAt(0).toUpperCase() + w.slice(1)), L([`a = ${sf(ac)}\\text{ m/s}^2`, `T = (${m})(10 + ${ac < 0 ? `(${sf(ac)})` : sf(ac)}) = ${q(m * (G + ac), U.N)}`])])] };
  };

  // Ch. 6 Ex. 18–20; P 40: apparent weight from an elevator's velocity graph
  P.elevatorGraph = () => {
    const m = pick([50, 60, 75]), v = pick([4, 6, 8]), t1 = pick([2, 4]), t2 = t1 + 4, t3 = t2 + pick([2, 4]);
    const a1 = v / t1, a3 = -v / (t3 - t2), ts = [t1 / 2, (t1 + t2) / 2, (t2 + t3) / 2];
    return { title: "Second Law: Apparent Weight in an Elevator",
      intro: `The graph shows the velocity of an elevator (up is +). A ${m} kg passenger stands on a scale. Calculate the scale reading at $t = ${ts[0]}$ s, $t = ${ts[1]}$ s, and $t = ${ts[2]}$ s.` + credit(6, "Exercises 18–20 and Problem 40"),
      diagram: graph({ xs: Array.from({ length: t3 / 2 + 1 }, (_, k) => 2 * k), ys: [0, v / 2, v], pts: [[0, 0], [t1, v], [t2, v], [t3, 0]], xLabel: "t (s)", yLabel: "v (m/s)" }),
      parts: [num(`Scale reading at ${ts[0]} s`, "F_N", U.N, m * (G + a1)), num(`Scale reading at ${ts[1]} s`, "F_N", U.N, m * G), num(`Scale reading at ${ts[2]} s`, "F_N", U.N, m * (G + a3))],
      steps: [S.say("The scale reads the normal force on the passenger. Up is +, and $a$ is the slope of the graph."), L([`\\Sigma F_y = ma`, `F_N - mg = ma`, `F_N = m(g + a)`]),
        L([`a_1 = \\dfrac{${v}}{${t1}} = ${q(a1, U.ms2)}`, `F_N = (${m})(10 + ${sf(a1)}) = ${q(m * (G + a1), U.N)}`, `a_2 = 0`, `F_N = (${m})(10) = ${q(m * G, U.N)}`, `a_3 = \\dfrac{0 - ${v}}{${t3 - t2}} = ${q(a3, U.ms2)}`, `F_N = (${m})(10 - ${sf(-a3)}) = ${q(m * (G + a3), U.N)}`])] };
  };

  // Ch. 6 Ex. 21, 22: rocket thrust
  P.rocketThrust = () => {
    const M = pick([20000, 25000, 30000]), a0 = pick([2, 4, 5]), a2 = a0 + pick([2, 4]);
    const Fth = M * (G + a0), m2 = Fth / (G + a2), m2r = Math.round(m2 / 10) * 10;   // m2 to the nearest 10 kg (4 s.f.) so the subtraction shows consistent numbers
    return { title: "Second Law: Rocket Thrust",
      intro: `A ${M.toLocaleString()} kg rocket lifts off with a constant upward thrust of ${sf(Fth / 1000)} kN. Ignore air resistance.<br>(a) Calculate its initial acceleration.<br>(b) Later its acceleration is ${a2} m/s². Calculate the mass of fuel it has burned.` + credit(6, "Exercises 21 and 22"),
      parts: [num("(a) Initial acceleration", "a", U.ms2, a0, { traps: [[Fth / M, "Gravity also acts on the rocket."]] }), num("(b) Fuel burned", "\\Delta m", U.kg, M - m2)],
      steps: [S.part(0, "Lift-off"), L([`\\Sigma F_y = ma`, `F_{th} - Mg = Ma`, `a = \\dfrac{F_{th} - Mg}{M} = \\dfrac{${sf(Fth)} - ${sf(M * G)}}{${M}} = ${q(a0, U.ms2)}`]),
        S.part(1, "Later"), L([`\\Sigma F_y = ma`, `F_{th} - mg = ma`, `m = \\dfrac{F_{th}}{g + a} = \\dfrac{${sf(Fth)}}{10 + ${a2}} = ${m2r}\\text{ kg}`, `\\Delta m = M - m`, `\\Delta m = ${M} - ${m2r} = ${M - m2r}\\text{ kg}`])] };
  };

  // Ch. 6 Ex. 16; P 61: force from a position function
  P.forceFromX = () => {
    const m = pick([2, 3, 4]), b = pick([1, 2, 3]), c = pick([2, 3, 4]), t1 = pick([1, 2, 3]);
    const F = t => m * (6 * b * t - 2 * c);
    return { title: "Second Law: Force From a Position Function",
      intro: `The position of a ${m} kg object moving along the $x$-axis is $x = ${b === 1 ? "" : b}t^3 - ${c}t^2$ (m, with $t$ in s). Calculate the net force on it at $t = 0$ and at $t = ${t1}$ s.` + credit(6, "Exercise 16 and Problem 61"),
      parts: [num("Net force at $t = 0$", "F_x", U.N, F(0)), num(`Net force at $t = ${t1}$ s`, "F_x", U.N, F(t1))],
      steps: [S.say("Newton's second law needs the acceleration. Velocity is the first derivative of position and acceleration is the derivative of velocity:"), L([`\\Sigma F_x = ma_x`, `v_x = \\dfrac{dx}{dt} = ${3 * b}t^2 - ${2 * c}t`, `a_x = \\dfrac{dv_x}{dt} = ${6 * b}t - ${2 * c}`]),
        S.say("Multiply by the mass, then substitute each time:"), L([`\\Sigma F_x = ${m}(${6 * b}t - ${2 * c})`, `F_x(0) = ${m}(-${2 * c}) = ${q(F(0), U.N)}`, `F_x(${t1}) = ${m}(${6 * b * t1} - ${2 * c}) = ${q(F(t1), U.N)}`]), S.say("A negative force points in the $-x$ direction.")] };
  };

  // Ch. 6 P 62–64: velocity from a time-varying force
  P.forceDecays = () => {
    const m = pick([2, 4, 5]), F0 = pick([10, 20, 30]), T = pick([2, 4, 6]);
    const v = F0 * T / (2 * m), x = F0 * T * T / (3 * m);
    return { title: "Second Law: A Force That Fades Out", diagram: graph({ xs: Array.from({ length: T + 1 }, (_, k) => k), ys: [0, F0 / 2, F0], pts: [[0, F0], [T, 0]], xLabel: "t (s)", yLabel: "F (N)" }),
      intro: `A ${m} kg object starts from rest on a surface with negligible friction. A horizontal force $F = F_0\\left(1 - \\dfrac{t}{T}\\right)$ acts on it from $t = 0$ to $t = T$, where $F_0 = ${F0}$ N and $T = ${T}$ s. Calculate its speed and how far it has moved at $t = T$.` + credit(6, "Problems 62–64"),
      parts: [num("Speed at $t = T$", "v", U.ms, v, { traps: [[F0 * T / m, "The force fades to zero, so it is not $F_0$ the whole time."]] }), num("Distance at $t = T$", "x", U.m, x)],
      steps: [S.say("Start from Newton's second law to get the acceleration as a function of time:"), L([`\\Sigma F = ma`, `a = \\dfrac{F}{m} = \\dfrac{F_0}{m}\\left(1 - \\dfrac{t}{T}\\right)`]),
        S.say("Acceleration is $\\dfrac{dv}{dt}$, so the velocity is the integral of $a(t)$. It starts from rest, so integrate from 0 to $t$ ($t'$ is the integration variable):"), L([`v = \\displaystyle\\int_0^t \\dfrac{F_0}{m}\\left(1 - \\dfrac{t'}{T}\\right)dt'`, `v = \\dfrac{F_0}{m}\\left(t - \\dfrac{t^2}{2T}\\right)`]),
        S.say("Evaluate at $t = T$:"), L([`v(T) = \\dfrac{F_0}{m}\\left(T - \\dfrac{T}{2}\\right) = \\dfrac{F_0 T}{2m}`, `v(T) = \\dfrac{(${F0})(${T})}{2(${m})} = ${q(v, U.ms)}`]),
        S.say("Velocity is $\\dfrac{dx}{dt}$, so the distance is the integral of $v(t)$, again starting from 0:"), L([`x = \\displaystyle\\int_0^t \\dfrac{F_0}{m}\\left(t' - \\dfrac{t'^2}{2T}\\right)dt'`, `x = \\dfrac{F_0}{m}\\left(\\dfrac{t^2}{2} - \\dfrac{t^3}{6T}\\right)`, `x(T) = \\dfrac{F_0}{m}\\left(\\dfrac{T^2}{2} - \\dfrac{T^2}{6}\\right) = \\dfrac{F_0 T^2}{3m}`, `x(T) = \\dfrac{(${F0})(${T})^2}{3(${m})} = ${q(x, U.m)}`])] };
  };

  // Ch. 6 P 42, 46; Ch. 7 P 31: stopping force over a distance
  P.stoppingForce = () => {
    const m = pick([60, 70, 80]), v = pick([12, 15, 20]), d1 = pick([0.8, 1.0, 1.2]), d2 = pick([0.005, 0.01]);
    const F = d => m * v * v / (2 * d);
    return { title: "Second Law: Stopping Force",
      intro: `${An(m)} ${m} kg car passenger moving at ${v} m/s stops in a crash. Calculate the average net force on the passenger if (a) a seat belt and airbag stop the passenger over ${sf(d1)} m, and (b) the dashboard stops the passenger over ${sf(d2 * 1000)} mm.` + credit(6, "Problems 42, 46 and Ch. 7, Problem 31"),
      parts: [num("(a) Average force over " + sf(d1) + " m", "F", U.N, F(d1)), num("(b) Average force over " + sf(d2 * 1000) + " mm", "F", U.N, F(d2))],
      steps: [S.say("Find the (average) acceleration from kinematics, then use Newton's second law."), L([`v_f^2 = v_i^2 + 2a(x_f - x_i)`, `0 = v^2 + 2ad`, `a = -\\dfrac{v^2}{2d}`, `\\Sigma F = ma`, `\\Sigma F = -\\dfrac{mv^2}{2d}`]),
        S.say("The minus sign only says the force points backward, opposite the motion. The question asks for the size of the force, so drop the sign:"), L([`F = \\dfrac{mv^2}{2d}`]),
        S.part(0, "Seat belt"), L([`F = \\dfrac{(${m})(${v})^2}{2(${sf(d1)})} = ${q(F(d1), U.N)}`]), S.part(1, "Dashboard"), L([`F = \\dfrac{(${m})(${v})^2}{2(${sf(d2)})} = ${q(F(d2), U.N)}`])] };
  };

  // Ch. 7 Ex. 16, 22: ropes with mass lifting blocks
  P.liftedRopes = () => {
    const mb = pick([1, 2]), mr = pick([0.25, 0.5]), a = pick([2, 3, 5]), g_a = G + a;
    return { title: "Second Law: Lifting Blocks With Heavy Ropes", diagram: FIG.ropeChain(`1: ${mb} kg`, `2: ${mb} kg`),
      intro: `Rope A (${sf(mr)} kg) hangs from your hand and holds block 1 (${mb} kg). Rope B (${sf(mr)} kg) hangs from block 1 and holds block 2 (${mb} kg). You pull up on rope A so everything accelerates upward at ${a} m/s².` + credit(7, "Exercises 16 and 22"),
      parts: [num("Your pull on the top of rope A", "F", U.N, (2 * mb + 2 * mr) * g_a), num("Tension at the top of rope B", "T", U.N, (mb + mr) * g_a), num("Tension at the bottom of rope B", "T", U.N, mb * g_a)],
      steps: [S.say("Up is +. For any piece of the chain, the pull from above minus the weight of everything below it gives that piece its acceleration."), L([`\\Sigma F_y = ma`, `F - m_{below}\\,g = m_{below}\\,a`, `F = m_{below}(g + a)`]),
        L([`F_{hand} = (${mb} + ${sf(mr)} + ${mb} + ${sf(mr)})(10 + ${a}) = ${q((2 * mb + 2 * mr) * g_a, U.N)}`, `T_{B,top} = (${sf(mr)} + ${mb})(10 + ${a}) = ${q((mb + mr) * g_a, U.N)}`, `T_{B,bottom} = (${mb})(10 + ${a}) = ${q(mb * g_a, U.N)}`])] };
  };

  // Ch. 7 Ex. 20, 25: a hanging-block system from its motion
  P.pulleyFromMotion = () => {
    const M = pick([10, 20, 50, 100]), h = pick([1.0, 2.0, 3.0]), t = pick([2, 3, 4]);
    const a = 2 * h / (t * t), m = M * (G - a) / (G + a);
    return { title: "Second Law: Two Blocks Over a Pulley", diagram: FIG.atwood("?", `${M} kg`, `${sf(h)} m`),
      intro: `A ${M} kg block hangs ${sf(h)} m above the floor, tied by a light string over an ideal pulley to a lighter hanging block. Released from rest, the heavy block reaches the floor in ${t} s. Calculate the mass of the lighter block.` + credit(7, "Exercises 20 and 25"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Mass of the lighter block", "m", U.kg, m)],
      steps: [S.say("Kinematics for the heavy block, from rest:"), L([`y_f = \\tfrac{1}{2}at^2 + v_i t + y_i`, `h = \\tfrac{1}{2}at^2`, `a = \\dfrac{2h}{t^2} = \\dfrac{2(${sf(h)})}{${t}^2} = ${q(a, U.ms2)}`]),
        S.say("Both blocks as one system: the tensions are internal."), L([`\\Sigma F = (M + m)a`, `Mg - mg = (M + m)a`, `Mg - Ma = mg + ma`, `m(g + a) = M(g - a)`, `m = \\dfrac{M(g - a)}{g + a} = \\dfrac{(${M})(10 - ${sf(a)})}{10 + ${sf(a)}}`, `m = ${q(m, U.kg)}`])] };
  };

  // Ch. 7 P 40: block on a ramp tied to a hanging block
  P.rampHanging = () => {
    const m1 = pick([2, 4, 5, 6]), th = pick([30, 35, 37, 53]), m2 = pick([1, 2, 3, 4]);
    const pull = m2 * G - m1 * G * sind(th), a = pull / (m1 + m2), T = m2 * (G - a), up = pull > 0;
    if (Math.abs(pull) < 3) return P.rampHanging();
    return { title: "Second Law: Ramp Block and Hanging Block", diagram: FIG.rampPulley(th, `1: ${m1} kg`, `2: ${m2} kg`, "negligible friction"),
      intro: `Block 1 (${m1} kg) sits on a ${th}° ramp with negligible friction. A light string runs from block 1 up over an ideal pulley at the top of the ramp to hanging block 2 (${m2} kg).<br>(a) Calculate the tension while someone holds block 1 at rest.<br>(b) Block 1 is released. Calculate the magnitude of its acceleration and the tension while the blocks move.` + credit(7, "Problem 40"),
      parts: [num("(a) Tension while held", "T", U.N, m2 * G), choice("(b) Which way does block 1 move?", ["Up the ramp", "Down the ramp"], up ? 0 : 1), num("(b) Magnitude of the acceleration", "a", U.ms2, Math.abs(a)), num("(b) Tension while moving", "T", U.N, T)],
      steps: [S.part(0, "Held at rest"), S.say("Block 2 hangs at rest, so its forces balance."), L([`\\Sigma F_y = T - m_2 g = 0`, `T = (${m2})(10) = ${q(m2 * G, U.N)}`]),
        S.part(1, "Released"), S.say("Use both blocks as one system, with + meaning block 2 goes down and block 1 goes up the ramp. The tension is internal."), L([`\\Sigma F = (m_1 + m_2)a`, `m_2 g - m_1 g\\sin\\theta = (m_1 + m_2)a`, `a = \\dfrac{(${m2})(10) - (${m1})(10)\\sin ${th}^\\circ}{${m1 + m2}} = ${q(a, U.ms2)}`]),
        S.say(up ? "$a > 0$, so block 1 moves up the ramp." : "$a < 0$, so block 1 slides down the ramp and block 2 rises."), S.say("Block 2 alone (down +):"), L([`\\Sigma F = m_2 a`, `m_2 g - T = m_2 a`, `T = m_2(g - a) = (${m2})(10 - ${a < 0 ? `(${sf(a)})` : sf(a)}) = ${q(T, U.N)}`])] };
  };

  // Ch. 7 P 49: push a wedge so the block on it doesn't slide
  P.wedgePush = () => {
    const m1 = pick([1, 2, 3]), m2 = pick([5, 8, 10]), th = pick([20, 30, 37]);
    const a = G * Math.tan(th * D2R), F = (m1 + m2) * a;
    return { title: "Second Law: Pushing a Wedge", diagram: FIG.wedge(th, `${m1} kg`, `${m2} kg`),
      intro: `A ${m1} kg block sits on the ${th}° face of ${an(m2)} ${m2} kg wedge. All surfaces have negligible friction. A horizontal force pushes the wedge so that the block stays at rest relative to the wedge. Calculate the acceleration and the force.` + credit(7, "Problem 49"),
      parts: [num("Acceleration", "a", U.ms2, a), num("Pushing force", "F", U.N, F, { traps: [[m1 * a, "The push accelerates the wedge too."]] })],
      steps: [S.say("Block alone: only gravity and the normal force act. It has no vertical acceleration and moves with the wedge's horizontal acceleration."), L([`\\Sigma F_y = F_N\\cos\\theta - m_1 g = 0`, `\\Sigma F_x = F_N\\sin\\theta = m_1 a`, `\\dfrac{F_N\\sin\\theta}{F_N\\cos\\theta} = \\dfrac{m_1 a}{m_1 g}`, `a = g\\tan\\theta = (10)\\tan ${th}^\\circ = ${q(a, U.ms2)}`]),
        S.say("Block and wedge as one system:"), L([`\\Sigma F_x = (m_1 + m_2)a`, `F = (${m1 + m2})(${sf(a)}) = ${q(F, U.N)}`])] };
  };

  window.APC_PRACTICE2 = window.APC_PRACTICE2 || {};
  Object.assign(window.APC_PRACTICE2, P);
})();
