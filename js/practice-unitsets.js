// Whole-unit Ranking Tasks and Concept Checks (Riley 12-08: "make the ranking and concept checks be full unit ones").
// Ranking part type "rank": cases A-D, students give each a rank (1 = greatest, ties share a rank).
(function () {
  const G = 9.8, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const L = "ABCD";

  // ---------- ranking ----------
  // spec: { title, intro, ask, gen: () => case params, show: c => tex/html of the case, val: c => number, why, calc: c => tex }
  function rankGen(bank) {
    let lastT = null;
    return () => {
      let T; do { T = pick(bank); } while (bank.length > 1 && T === lastT); lastT = T;
      let cs, vals;
      for (let tries = 0; tries < 50; tries++) {
        cs = Array.from({ length: 4 }, () => T.gen());
        vals = cs.map(T.val);
        const keys = vals.map(v => v.toPrecision(6));
        const distinct = new Set(keys).size;
        const sameCase = new Set(cs.map(c => JSON.stringify(c))).size < 4;
        if (distinct >= 2 && !sameCase) break;
      }
      const rank = vals.map(v => 1 + vals.filter(w => w > v * (1 + 1e-9) + 1e-12).length);
      const order = [...vals.keys()].sort((a, b) => vals[b] - vals[a]);
      const orderTxt = order.map((i, k) => (k ? (Math.abs(vals[i] - vals[order[k - 1]]) <= 1e-9 * Math.abs(vals[i]) + 1e-12 ? " = " : " > ") : "") + L[i]).join("");
      return {
        title: T.title,
        intro: T.intro,
        parts: [{ type: "rank", ask: T.ask, cases: cs.map(c => T.show(c)), rank, order: orderTxt }],
        steps: [T.why, ...cs.map((c, i) => `<b>${L[i]}:</b> ${T.calc(c)}`)],
      };
    };
  }
  const n = v => sf(v);

  const RANK1 = [
    { title: "Carts from rest", intro: "Four carts start from rest and speed up with constant acceleration for the time shown.", ask: "Rank the final speeds, greatest first",
      gen: () => ({ a: pick([1, 2, 3, 4]), t: pick([2, 3, 4, 6]) }), show: c => `$a = ${c.a}\\text{ m/s}^2$, for $${c.t}\\text{ s}$`, val: c => c.a * c.t,
      why: "From rest, $v_f = at + v_i = at$. Multiply each acceleration by its time.", calc: c => `$v_f = (${c.a})(${c.t}) = ${c.a * c.t}\\text{ m/s}$` },
    { title: "Braking cars", intro: "Four cars brake to a stop. Each has the starting speed and braking acceleration (size) shown.", ask: "Rank the stopping distances, greatest first",
      gen: () => ({ v: pick([10, 20, 30]), a: pick([2, 4, 5, 8]) }), show: c => `$v_i = ${c.v}\\text{ m/s}$, braking at $${c.a}\\text{ m/s}^2$`, val: c => c.v * c.v / (2 * c.a),
      why: "With $v_f = 0$, the $v^2$ equation gives a stopping distance of $\\dfrac{v_i^2}{2a}$. Speed counts squared.", calc: c => `$\\dfrac{(${c.v})^2}{2(${c.a})} = ${n(c.v * c.v / (2 * c.a))}\\text{ m}$` },
    { title: "Dropped objects", intro: "Four objects are dropped from rest. Ignore air resistance.", ask: "Rank the times to reach the ground, longest first",
      gen: () => ({ h: pick([5, 10, 20, 45]), m: pick([0.5, 2, 10]) }), show: c => `$${c.m}\\text{ kg}$ dropped from $${c.h}\\text{ m}$`, val: c => Math.sqrt(2 * c.h / G),
      why: "Every object falls with the same acceleration, $9.8\\text{ m/s}^2$, so mass does not matter. Only the height does: $t = \\sqrt{\\dfrac{2h}{g}}$.", calc: c => `$t = \\sqrt{\\dfrac{2(${c.h})}{9.8}} = ${n(Math.sqrt(2 * c.h / G))}\\text{ s}$` },
    { title: "Runners", intro: "Four runners each cover the distance shown in the time shown.", ask: "Rank the average speeds, greatest first",
      gen: () => ({ d: pick([100, 200, 400]), t: pick([20, 40, 50, 80]) }), show: c => `$${c.d}\\text{ m}$ in $${c.t}\\text{ s}$`, val: c => c.d / c.t,
      why: "Average speed is distance divided by time.", calc: c => `$\\dfrac{${c.d}}{${c.t}} = ${n(c.d / c.t)}\\text{ m/s}$` },
  ];
  const RANK2 = [
    { title: "Horizontal launches: distance", intro: "Four balls roll off the edge of a table at the speed and height shown.", ask: "Rank the horizontal distances to landing, greatest first",
      gen: () => ({ v: pick([1, 2, 4]), h: pick([0.8, 1.25, 3.2, 5]) }), show: c => `$${c.v}\\text{ m/s}$ off a $${c.h}\\text{ m}$ table`, val: c => c.v * Math.sqrt(2 * c.h / G),
      why: "Time in the air comes from the height, $t = \\sqrt{\\dfrac{2h}{g}}$; then $x = v_{ix} t$.", calc: c => `$x = (${c.v})\\sqrt{\\dfrac{2(${c.h})}{9.8}} = ${n(c.v * Math.sqrt(2 * c.h / G))}\\text{ m}$` },
    { title: "Horizontal launches: time", intro: "Four balls roll off the edge of a table at the speed and height shown.", ask: "Rank the times in the air, longest first",
      gen: () => ({ v: pick([1, 2, 4, 6]), h: pick([0.8, 1.25, 3.2]) }), show: c => `$${c.v}\\text{ m/s}$ off a $${c.h}\\text{ m}$ table`, val: c => Math.sqrt(2 * c.h / G),
      why: "The y-world doesn't care about the sideways speed. Time depends only on the height: $t = \\sqrt{\\dfrac{2h}{g}}$.", calc: c => `$t = \\sqrt{\\dfrac{2(${c.h})}{9.8}} = ${n(Math.sqrt(2 * c.h / G))}\\text{ s}$` },
    { title: "Angled launches: range", intro: "Four balls are launched from level ground and land at the same height.", ask: "Rank the horizontal ranges, greatest first",
      gen: () => ({ v: pick([10, 20]), th: pick([15, 30, 45, 60, 75]) }), show: c => `$${c.v}\\text{ m/s}$ at $${c.th}^\\circ$`, val: c => c.v * c.v * Math.sin(2 * c.th * D2R) / G,
      why: "On level ground the range is $\\dfrac{2v_i^2\\sin\\theta\\cos\\theta}{g}$. Angles that add to $90^\\circ$ (like $30^\\circ$ and $60^\\circ$) give the same range, and $45^\\circ$ gives the most.", calc: c => `$R = \\dfrac{2(${c.v})^2\\sin ${c.th}^\\circ\\cos ${c.th}^\\circ}{9.8} = ${n(c.v * c.v * Math.sin(2 * c.th * D2R) / G)}\\text{ m}$` },
    { title: "Crossing a river", intro: "Four boats aim straight across rivers. Each river is the width shown, with the current shown.", ask: "Rank the crossing times, longest first",
      gen: () => ({ w: pick([40, 60, 120]), vb: pick([2, 3, 4]), vr: pick([1, 2, 3]) }), show: c => `$${c.w}\\text{ m}$ wide, boat $${c.vb}\\text{ m/s}$, current $${c.vr}\\text{ m/s}$`, val: c => c.w / c.vb,
      why: "Aiming straight across, only the boat's own speed carries it across: $t = \\dfrac{w}{v_b}$. The current only pushes it downstream.", calc: c => `$t = \\dfrac{${c.w}}{${c.vb}} = ${n(c.w / c.vb)}\\text{ s}$` },
    { title: "Vectors from components", intro: "Each vector is given by its components.", ask: "Rank the magnitudes, greatest first",
      gen: () => ({ x: pick([-8, -6, -3, 3, 4, 6, 8]), y: pick([-6, -4, 3, 4, 6, 8]) }), show: c => `$A_x = ${c.x}$, $A_y = ${c.y}$`, val: c => Math.hypot(c.x, c.y),
      why: "Magnitude $= \\sqrt{A_x^2 + A_y^2}$. Signs only change the direction, not the size.", calc: c => `$\\sqrt{(${c.x})^2 + (${c.y})^2} = ${n(Math.hypot(c.x, c.y))}$` },
  ];
  const RANK3 = [
    { title: "Net force and mass", intro: "Four carts each have the net force and mass shown.", ask: "Rank the accelerations, greatest first",
      gen: () => ({ F: pick([10, 20, 40]), m: pick([2, 4, 5, 10]) }), show: c => `$F_{\\text{net}} = ${c.F}\\text{ N}$, $m = ${c.m}\\text{ kg}$`, val: c => c.F / c.m,
      why: "$a = \\dfrac{F_{\\text{net}}}{m}$.", calc: c => `$a = \\dfrac{${c.F}}{${c.m}} = ${n(c.F / c.m)}\\text{ m/s}^2$` },
    { title: "Kinetic friction", intro: "Four boxes slide across level floors. Each has the mass and coefficient of kinetic friction shown, and slides at the speed shown.", ask: "Rank the friction forces, greatest first",
      gen: () => ({ m: pick([10, 20, 40]), mu: pick([0.1, 0.2, 0.4]), v: pick([1, 3, 5]) }), show: c => `$${c.m}\\text{ kg}$, $\\mu_k = ${c.mu}$, sliding at $${c.v}\\text{ m/s}$`, val: c => c.mu * c.m * G,
      why: "On a level floor $F_N = mg$, so $F_{kf} = \\mu_k mg$. Speed does not matter.", calc: c => `$F_{kf} = (${c.mu})(${c.m})(9.8) = ${n(c.mu * c.m * G)}\\text{ N}$` },
    { title: "Frictionless ramps", intro: "Four boxes slide down frictionless ramps.", ask: "Rank the accelerations, greatest first",
      gen: () => ({ th: pick([15, 20, 30, 45]), m: pick([1, 5, 20]) }), show: c => `$${c.m}\\text{ kg}$ on a $${c.th}^\\circ$ ramp`, val: c => G * Math.sin(c.th * D2R),
      why: "$\\Sigma F_x = mg\\sin\\theta = ma$, so $a = g\\sin\\theta$. Mass cancels; only the angle matters.", calc: c => `$a = (9.8)\\sin ${c.th}^\\circ = ${n(G * Math.sin(c.th * D2R))}\\text{ m/s}^2$` },
    { title: "Elevator scale", intro: "A person stands on a scale in an elevator. The person's mass and the elevator's motion are shown.", ask: "Rank the scale readings, greatest first",
      gen: () => ({ m: pick([50, 60, 80]), a: pick([-2, 0, 0, 2]), dir: pick(["up", "down"]) }),
      show: c => `$${c.m}\\text{ kg}$, moving ${c.dir}, ${c.a === 0 ? "constant speed" : (c.a > 0) === (c.dir === "up") ? "speeding up" : "slowing down"}`, val: c => c.m * (G + c.a),
      why: "With up as positive, $F_N - mg = ma$, so $F_N = m(g + a)$. Acceleration up (speeding up going up, or slowing down going down) makes the reading bigger.", calc: c => `$a = ${c.a > 0 ? "+" : ""}${c.a}\\text{ m/s}^2$, $F_N = (${c.m})(9.8 ${c.a < 0 ? "-" : "+"} ${Math.abs(c.a)}) = ${n(c.m * (G + c.a))}\\text{ N}$` },
    { title: "Cart and hanging mass", intro: "A cart on a level, frictionless track is pulled by a string over a pulley to a hanging mass.", ask: "Rank the accelerations, greatest first",
      gen: () => ({ m1: pick([0.5, 1, 1.5]), m2: pick([0.25, 0.5, 1]) }), show: c => `cart $${c.m1}\\text{ kg}$, hanging $${c.m2}\\text{ kg}$`, val: c => c.m2 * G / (c.m1 + c.m2),
      why: "Use the system: $m_2 g = (m_1 + m_2)a$, so $a = \\dfrac{m_2 g}{m_1 + m_2}$.", calc: c => `$a = \\dfrac{(${c.m2})(9.8)}{${c.m1} + ${c.m2}} = ${n(c.m2 * G / (c.m1 + c.m2))}\\text{ m/s}^2$` },
  ];

  // ---------- concept checks ----------
  // [question, right answer, wrong, wrong, wrong, why]
  const CON1 = [
    ["A car's velocity is negative and its acceleration is positive. The car is", "Slowing down", "Speeding up", "Moving at constant speed", "At rest", "Velocity and acceleration point opposite ways, so the car slows down."],
    ["A ball is thrown straight up. At the very top of its path, its acceleration is", "9.8 m/s² downward", "Zero", "9.8 m/s² upward", "It depends on how hard it was thrown", "Gravity never turns off. The velocity is zero for an instant, but the acceleration is still 9.8 m/s² down."],
    ["The slope of a position-time graph tells you the", "Velocity", "Acceleration", "Distance traveled", "Time", "Slope = rise over run = change in position over change in time = velocity."],
    ["The area under a velocity-time graph tells you the", "Displacement", "Acceleration", "Velocity", "Time", "Area = velocity × time = displacement."],
    ["A velocity-time graph is a flat line above the time axis. The object is", "Moving forward at constant speed", "At rest", "Speeding up", "Slowing down", "Flat line = velocity is not changing. Above the axis = moving in the + direction."],
    ["A heavy ball and a light ball are dropped from the same height at the same time. Ignoring air resistance,", "They land at the same time", "The heavy ball lands first", "The light ball lands first", "It depends on the height", "All objects fall with the same acceleration, 9.8 m/s²."],
    ["Mrs. Gordon runs one lap around a 400 m track and stops where she started. Her displacement is", "0 m", "400 m", "200 m", "800 m", "Displacement is final position minus starting position. She ends where she started."],
    ["An object has zero velocity at one instant. Its acceleration", "Could be zero or not zero", "Must be zero", "Must be positive", "Must be negative", "A ball at the top of its throw has zero velocity but still accelerates at 9.8 m/s²."],
    ["A cart starts from rest with a constant acceleration of 2 m/s². Each second, its velocity", "Increases by 2 m/s", "Increases by 4 m/s", "Stays at 2 m/s", "Doubles", "Acceleration is the change in velocity each second."],
    ["A position-time graph curves upward, getting steeper. The object is", "Speeding up", "Slowing down", "Moving at constant speed", "At rest", "Steeper slope = greater velocity, so the speed is increasing."],
  ];
  const CON2 = [
    ["Mr. Madigan rolls one ball off a table while dropping another from the same height at the same moment. Which lands first?", "They land at the same time", "The rolled ball", "The dropped ball", "It depends on how fast it rolls", "Both start with zero vertical velocity and have the same vertical acceleration. Horizontal motion doesn't change the fall."],
    ["At the highest point of an angled launch, the ball's velocity is", "Horizontal, and not zero", "Zero", "Straight down", "Straight up", "v_y = 0 at the top, but v_x never changes."],
    ["During a projectile's flight (no air resistance), its horizontal velocity", "Stays the same", "Increases", "Decreases", "Is zero", "Nothing pushes sideways, so a_x = 0."],
    ["Two balls are launched from level ground at the same speed, one at 30° and one at 60°. Which goes farther?", "They land the same distance away", "The 30° ball", "The 60° ball", "It depends on the speed", "Angles that add to 90° give the same range. The 60° ball goes higher and stays up longer, but moves slower sideways."],
    ["A boat aims straight across a river. If the current gets stronger, the time to cross", "Stays the same", "Increases", "Decreases", "Becomes zero", "Only the boat's own speed carries it across. The current only carries it farther downstream."],
    ["Which of these is a vector?", "Velocity", "Speed", "Time", "Mass", "A vector has a size and a direction. Velocity has a direction; the others don't."],
    ["Two vectors of 3 m and 4 m are added at a right angle. The resultant is", "5 m", "7 m", "1 m", "12 m", "Perpendicular vectors add with the Pythagorean theorem: √(3² + 4²) = 5."],
    ["A vector points 30° above the +x axis. Compared with its y-component, its x-component is", "Larger", "Smaller", "The same", "Zero", "A_x = A cos 30° = 0.87A and A_y = A sin 30° = 0.5A."],
    ["On level ground, which launch angle gives the greatest range?", "45°", "30°", "60°", "90°", "sin 2θ is largest at θ = 45°."],
    ["What is the acceleration of a projectile partway up its path?", "9.8 m/s² downward", "Zero", "9.8 m/s² upward", "It changes during the flight", "Gravity is the only force, so the acceleration is 9.8 m/s² down the whole time."],
  ];
  const CON3 = [
    ["A curling stone slides across ice at constant velocity. The net force on it is", "Zero", "In the direction it moves", "Opposite the direction it moves", "Equal to its weight", "Constant velocity means no acceleration, so the forces are balanced."],
    ["A truck hits a bug. Compared with the force the truck exerts on the bug, the force the bug exerts on the truck is", "The same size", "Smaller", "Larger", "Zero", "Newton's third law: the two forces in a pair are always equal and opposite."],
    ["A book rests on a level table with nothing else pushing on it. The normal force on the book is", "Equal to its weight", "Greater than its weight", "Less than its weight", "Zero", "The book has no vertical acceleration, so F_N − mg = 0."],
    ["An elevator moves up at constant speed. Compared with your weight, the scale reads", "The same", "More", "Less", "Zero", "Constant speed means a = 0, so F_N = mg."],
    ["An elevator going up is speeding up. Compared with your weight, the scale reads", "More", "The same", "Less", "Zero", "The acceleration is up, so F_N − mg = ma is positive and F_N > mg."],
    ["An astronaut goes from Earth to the Moon. Her mass", "Stays the same and her weight decreases", "And weight both decrease", "Decreases and her weight stays the same", "And weight both stay the same", "Mass is the amount of matter (inertia). Weight is mg, and g is smaller on the Moon."],
    ["Mr. Graham pushes a box faster across the same floor. The kinetic friction force", "Stays the same", "Increases", "Decreases", "Becomes zero", "F_kf = μk F_N. Neither depends on speed."],
    ["The same force pushes a 2 kg cart and a 6 kg cart. The 6 kg cart's acceleration is", "One-third as large", "Three times as large", "The same", "Half as large", "a = F/m. Three times the mass gives one-third the acceleration."],
    ["A 2 kg box and a 10 kg box slide down the same frictionless ramp. Which accelerates more?", "Neither, the accelerations are equal", "The 2 kg box", "The 10 kg box", "It depends on the ramp's length", "a = g sin θ. Mass cancels."],
    ["When Mrs. Codding's car brakes hard, Phoebe slides forward on the seat. This happens because", "Phoebe keeps moving forward while the car slows", "A forward force pushes Phoebe", "Gravity pulls Phoebe forward", "The seat pushes Phoebe forward", "Inertia: nothing pushes Phoebe backward as hard as the car slows, so she keeps going."],
    ["A cart on a level track is pulled by a string attached to a hanging mass. While they accelerate, the tension in the string is", "Less than the hanging mass's weight", "Equal to the hanging mass's weight", "Greater than the hanging mass's weight", "Zero", "The hanging mass speeds up downward, so the upward tension must be less than its weight."],
  ];
  function conceptGen(bank) {
    let last = -1;
    return () => {
      let i; do { i = Math.floor(Math.random() * bank.length); } while (bank.length > 1 && i === last); last = i;
      const [q, ...rest] = bank[i], why = rest.pop();
      const s = shuffle(rest.map((o, k) => [o, k]));
      return { title: "Concept check", intro: q.replace(/([^?])$/, "$1:"), parts: [{ type: "choice", ask: "Choose one", options: s.map(x => x[0]), answer: s.findIndex(x => x[1] === 0) }], steps: [why] };
    };
  }

  Object.assign(window.PRACTICE, {
    rankU1: { name: "Ranking Task: Motion", gen: rankGen(RANK1) },
    rankU2: { name: "Ranking Task: Vectors and Projectiles", gen: rankGen(RANK2) },
    rankU3: { name: "Ranking Task: Forces", gen: rankGen(RANK3) },
    conceptU1: { name: "Concept Check: Motion", gen: conceptGen(CON1) },
    conceptU2: { name: "Concept Check: Vectors and Projectiles", gen: conceptGen(CON2) },
    conceptU3: { name: "Concept Check: Forces", gen: conceptGen(CON3) },
  });
  // whole-unit sets for honors/general unit pages (shown at the top of each unit's Online Practice tab and in the mix)
  window.UNIT_SETS = { 1: ["rankU1", "conceptU1"], 2: ["rankU2", "conceptU2"], 3: ["rankU3", "conceptU3"] };
})();
