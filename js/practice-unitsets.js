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
  function whyPart(title) {
    const W = WHY[title]; if (!W) return [];
    const opts = shuffle([[W[0], "", true], ...W.slice(1).map(([o, m]) => [o, m, false])]);
    return [{ type: "choice", ask: "Why?", options: opts.map(o => o[0]), answer: opts.findIndex(o => o[2]), why: opts.map(o => o[2] ? "" : o[1]) }];
  }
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
        parts: [{ type: "rank", ask: T.ask, cases: cs.map(c => T.show(c)), pics: PIC[T.title] ? cs.map(PIC[T.title]) : null, rank, order: orderTxt }, ...whyPart(T.title)],
        steps: [T.why, ...cs.map((c, i) => `<b>${L[i]}:</b> ${T.calc(c)}`)],
      };
    };
  }

  // ---------- pictures for ranking cases (Riley 12-10, layout B1) ----------
  // Every picture is 200 x 120. Sizes scale with the numbers so the picture hints at the comparison.
  const SV = b => `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" font-family="Cambria, Georgia, serif">${b}</svg>`;
  const BL = "#1a4fb0", RD = "#c0392b";
  const arrow = (x1, y1, x2, y2, col = BL, w = 2.5) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - (h - 2) * Math.cos(a)}" y2="${y2 - (h - 2) * Math.sin(a)}" stroke="${col}" stroke-width="${w}"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a) + 4 * Math.sin(a)},${y2 - h * Math.sin(a) - 4 * Math.cos(a)} ${x2 - h * Math.cos(a) - 4 * Math.sin(a)},${y2 - h * Math.sin(a) + 4 * Math.cos(a)}" fill="${col}"/>`; };
  const txt = (x, y, t, o = "") => `<text x="${x}" y="${y}" font-size="14" ${o}>${t}</text>`;
  const ground = (y, x1 = 8, x2 = 192) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#000" stroke-width="1.5"/>`;
  const cart = (x, y, w = 40, lab = "") => `<rect x="${x}" y="${y - 20}" width="${w}" height="16" rx="2" fill="#f2e4cc" stroke="#000"/><circle cx="${x + 8}" cy="${y - 3}" r="3.5" fill="#fff" stroke="#000"/><circle cx="${x + w - 8}" cy="${y - 3}" r="3.5" fill="#fff" stroke="#000"/>${lab ? txt(x + w / 2, y - 8, lab, 'text-anchor="middle" font-size="12"') : ""}`;
  const clock = (x, y, t) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#555"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 6}" stroke="#555"/><line x1="${x}" y1="${y}" x2="${x + 4}" y2="${y + 2}" stroke="#555"/>${txt(x + 13, y + 4, t)}`;
  const box = (x, y, s, lab) => `<rect x="${x}" y="${y - s}" width="${s}" height="${s}" fill="#f2e4cc" stroke="#000"/>${txt(x + s / 2, y - s / 2 + 4, lab, 'text-anchor="middle" font-size="12"')}`;
  const msz = (m, lo, hi) => 18 + 22 * Math.log(m / lo + 1) / Math.log(hi / lo + 1);   // box side from mass
  const PIC = {}; const HL = c => PIC._hl(c);
  Object.assign(PIC, {
    "Carts from rest": c => SV(`${ground(95)}${cart(20, 95, 44)}${arrow(70, 70, 70 + 18 * c.a, 70)}${txt(72, 62, `a = ${c.a} m/s²`, `fill="${BL}"`)}${clock(140, 30, `${c.t} s`)}${txt(20, 112, "starts from rest", 'font-size="12" fill="#555"')}`),
    "Braking cars": c => SV(`${ground(95)}${cart(30, 95, 44)}${arrow(80, 66, 80 + 3.2 * c.v, 66)}${txt(82, 58, `v<tspan dy="3" font-size="10">i</tspan><tspan dy="-3"> = ${c.v} m/s</tspan>`, `fill="${BL}"`)}${arrow(76, 84, 76 - 6 * c.a, 84, RD, 2)}${txt(10, 112, `braking ${c.a} m/s²`, `fill="${RD}" font-size="13"`)}`),
    "Dropped objects": c => { const H = 6 + 1.55 * c.h, y0 = 108, r = 5 + 3 * Math.log10(c.m * 10); return SV(`${ground(y0)}<circle cx="70" cy="${y0 - H - r}" r="${r}" fill="#f2e4cc" stroke="#000"/>${txt(70 + r + 4, y0 - H - r + 4, `${c.m} kg`, 'font-size="13"')}<line x1="70" y1="${y0}" x2="70" y2="${y0 - H}" stroke="#888" stroke-dasharray="4 3"/>${txt(78, y0 - H / 2 + 5, `${c.h} m`)}`); },
    "Runners": c => { const W = 30 + 0.35 * c.d; return SV(`${ground(90)}<circle cx="24" cy="52" r="6" fill="none" stroke="#000"/><path d="M24 58 L22 74 M22 74 L14 88 M22 74 L32 86 M23 62 L12 68 M23 62 L34 60" stroke="#000" fill="none" stroke-width="2"/>${arrow(40, 104, 40 + W * 0.95, 104, "#555", 1.5)}${txt(40, 116, `${c.d} m`, 'font-size="13"')}${clock(140, 28, `${c.t} s`)}`); },
    "Horizontal launches: distance": c => HL(c),
    "Horizontal launches: time": c => HL(c),
    "_hl": c => { const H = 12 + 13 * c.h; return SV(`${ground(112)}<rect x="10" y="${112 - H}" width="60" height="${H}" fill="#eee" stroke="#000"/><circle cx="70" cy="${112 - H - 5}" r="5" fill="#f2e4cc" stroke="#000"/>${arrow(78, 112 - H - 5, 84 + 12 * c.v, 112 - H - 5)}${txt(86, 112 - H - 12, `${c.v} m/s`, `fill="${BL}"`)}${txt(16, 112 - H / 2 + 4, `${c.h} m`)}`); },
    "Angled launches: range": c => { const r = c.th * D2R, Lv = 2.4 * c.v; return SV(`${ground(100)}<circle cx="40" cy="95" r="5" fill="#f2e4cc" stroke="#000"/>${arrow(40, 95, 40 + Lv * Math.cos(r), 95 - Lv * Math.sin(r))}<path d="M 64 100 A 24 24 0 0 0 ${40 + 24 * Math.cos(r)} ${100 - 24 * Math.sin(r)}" fill="none" stroke="#555"/>${txt(68, 96, `${c.th}°`)}${txt(40 + Lv * Math.cos(r) + 4, 95 - Lv * Math.sin(r), `${c.v} m/s`, `fill="${BL}"`)}`); },
    "Crossing a river": c => { const W = 18 + 0.5 * c.w, y1 = 58 - W / 2 + 4, y2 = 58 + W / 2 + 4; return SV(`<rect x="0" y="${y1}" width="200" height="${W}" fill="#dbe9f7"/><line x1="0" y1="${y1}" x2="200" y2="${y1}" stroke="#000"/><line x1="0" y1="${y2}" x2="200" y2="${y2}" stroke="#000"/>${arrow(100, y2 - 7, 100 + 18 * c.vr, y2 - 7, "#2a7ab0", 1.5)}${txt(100, y2 + 14, `current ${c.vr} m/s`, 'font-size="12" fill="#2a7ab0"')}<path d="M44 ${y2 - 4} l6 -14 l6 14 z" fill="#f2e4cc" stroke="#000"/>${arrow(50, y2 - 20, 50, y2 - 20 - 7 * c.vb)}${txt(56, y2 - 26, `boat ${c.vb} m/s`, `fill="${BL}" font-size="12"`)}${txt(196, y1 - 4, `${c.w} m wide`, 'font-size="13" text-anchor="end"')}`); },
    "Vectors from components": c => { const k = 5.5, ox = 100, oy = 60, ex = ox + k * c.x, ey = oy - k * c.y; return SV(`<line x1="50" y1="${oy}" x2="150" y2="${oy}" stroke="#aaa"/><line x1="${ox}" y1="12" x2="${ox}" y2="108" stroke="#aaa"/><line x1="${ox}" y1="${oy}" x2="${ex}" y2="${oy}" stroke="#555" stroke-dasharray="4 3"/><line x1="${ex}" y1="${oy}" x2="${ex}" y2="${ey}" stroke="#555" stroke-dasharray="4 3"/>${arrow(ox, oy, ex, ey)}`); },
    "Net force and mass": c => { const s = msz(c.m, 2, 10); return SV(`${ground(90)}${box(40, 90, s, `${c.m} kg`)}${arrow(40 + s, 90 - s / 2, 46 + s + 2.2 * c.F, 90 - s / 2)}${txt(48 + s, 90 - s / 2 - 8, `${c.F} N`, `fill="${BL}"`)}`); },
    "Kinetic friction": c => { const s = msz(c.m, 10, 40); return SV(`${ground(90)}<path d="${Array.from({ length: 18 }, (_, i) => `M${12 + 10 * i} 90 l-6 8`).join(" ")}" stroke="#555"/>${box(60, 90, s, `${c.m} kg`)}${arrow(60 + s / 2, 90 - s - 10, 60 + s / 2 + 10 * c.v + 8, 90 - s - 10)}${txt(60 + s / 2, 90 - s - 16, `${c.v} m/s`, `fill="${BL}"`)}${txt(120, 114, `μ<tspan dy="3" font-size="10">k</tspan><tspan dy="-3"> = ${c.mu}</tspan>`, 'font-size="13"')}`); },
    "Frictionless ramps": c => { const r = c.th * D2R, x0 = 14, y0 = 106, Ls = Math.min(170 / Math.cos(r), 90 / Math.sin(r)), xt = x0 + Ls * Math.cos(r), yt = y0 - Ls * Math.sin(r), sd = msz(c.m, 1, 20) * 0.8, p = 0.6 * Ls;
      return SV(`<polygon points="${x0},${y0} ${xt},${y0} ${xt},${yt}" fill="#eee" stroke="#000" stroke-width="1.5"/><path d="M ${x0 + 30} ${y0} A 30 30 0 0 0 ${x0 + 30 * Math.cos(r)} ${y0 - 30 * Math.sin(r)}" fill="none" stroke="#000"/>${txt(x0 + 36, y0 - 4, `${c.th}°`)}<g transform="translate(${x0 + p * Math.cos(r)},${y0 - p * Math.sin(r)}) rotate(${-c.th})">${box(-sd / 2, 0, sd, `${c.m} kg`)}</g>`); },
    "Elevator scale": c => { const up = c.dir === "up", acc = c.a === 0 ? ["constant", "speed"] : (c.a > 0) === up ? ["speeding", "up"] : ["slowing", "down"];
      // Riley 12-10: labels were cut off; elevator on the left, arrow + two short lines of text on the right, all inside the box
      return SV(`<rect x="30" y="8" width="60" height="104" fill="#f7f7f7" stroke="#000"/><line x1="60" y1="0" x2="60" y2="8" stroke="#000"/><rect x="47" y="100" width="26" height="6" fill="#ccc" stroke="#000"/><circle cx="60" cy="54" r="6" fill="none" stroke="#000"/><path d="M60 60 L60 82 M60 82 L53 99 M60 82 L67 99 M60 66 L51 76 M60 66 L69 76" stroke="#000" fill="none" stroke-width="2"/>${up ? arrow(106, 92, 106, 28) : arrow(106, 28, 106, 92)}${txt(117, 40, `moving ${c.dir}`, `fill="${BL}" font-size="14"`)}${txt(117, 70, acc[0], 'font-size="14"')}${txt(117, 88, acc[1], 'font-size="14"')}`); },
    "Cart and hanging mass": c => { const w = 26 + 22 * c.m1, hs = 12 + 14 * c.m2;
      return SV(`<rect x="8" y="50" width="152" height="8" fill="#eee" stroke="#000"/>${cart(150 - w - 20, 50, w, `${c.m1} kg`)}<line x1="${150 - 20}" y1="38" x2="166" y2="38" stroke="#000"/><circle cx="166" cy="46" r="8" fill="#fff" stroke="#000"/><line x1="174" y1="46" x2="174" y2="${70}" stroke="#000"/>${box(174 - hs / 2, 70 + hs, hs, `${c.m2}`)}${txt(174 + hs / 2 + 2, 70 + hs + 12, "kg", 'font-size="12"')}<line x1="160" y1="58" x2="160" y2="118" stroke="#000"/>`); },
  });

  // Why? choices for each ranking type (Riley 12-10: multiple choice for the reasoning).
  // [right reason, [wrong reason, "Misconception: ... why it's wrong"], ...]
  const WHY = {
    "Carts from rest": ["From rest, the final speed is acceleration times time, so both matter.",
      ["The cart with the biggest acceleration always ends up fastest.", "Misconception: Only the acceleration matters. A smaller acceleration for a longer time can end up faster, since $v_f = at$."],
      ["The cart that speeds up for the longest time always ends up fastest.", "Misconception: Only the time matters. The acceleration matters just as much, since $v_f = at$."],
      ["They all end at the same speed, because they all start from rest.", "Misconception: Starting from rest decides the final speed. Starting from rest only means $v_i = 0$; $v_f = at$ still changes from cart to cart."]],
    "Braking cars": ["The stopping distance is $\\dfrac{v_i^2}{2a}$: speed counts squared, and harder braking shortens it.",
      ["Doubling the speed doubles the stopping distance.", "Misconception: Stopping distance grows in step with speed. It grows with speed squared, so double the speed takes four times as far."],
      ["Only the starting speed matters; braking harder doesn't change the distance.", "Misconception: The braking acceleration doesn't matter. A bigger braking acceleration stops the car in a shorter distance."],
      ["Only the braking matters; the starting speed doesn't change the distance.", "Misconception: The starting speed doesn't matter. A faster car needs more distance to lose all that speed."]],
    "Dropped objects": ["Only the height matters: everything falls with the same acceleration, $9.8\\text{ m/s}^2$.",
      ["Heavier objects fall faster, so they land sooner.", "Misconception: Heavier objects fall faster. Without air resistance, every object falls with the same acceleration."],
      ["Lighter objects are easier to move, so they fall faster.", "Misconception: Lighter objects fall faster. Gravity gives every object the same acceleration, $9.8\\text{ m/s}^2$."],
      ["Doubling the height doubles the time to fall.", "Misconception: Fall time grows in step with height. The object keeps speeding up, so $t = \\sqrt{\\dfrac{2h}{g}}$ grows more slowly than the height."]],
    "Runners": ["Average speed is distance divided by time, so compare the meters covered each second.",
      ["The runner who goes the farthest is the fastest.", "Misconception: More distance means more speed. A runner can go farther just by running longer; divide by the time."],
      ["The runner with the shortest time is the fastest.", "Misconception: Less time means more speed. The distances are different, so divide distance by time."],
      ["Average speed is time divided by distance.", "Misconception: Speed is time over distance. Speed is distance over time: meters per second."]],
    "Horizontal launches: distance": ["The height sets the time in the air, then $x_f = v_{ix}t$, so both matter.",
      ["Only the launch speed matters.", "Misconception: Height doesn't matter for distance. A taller table gives more time in the air, so the ball goes farther."],
      ["Only the height matters.", "Misconception: Launch speed doesn't matter. The ball moves sideways at its launch speed the whole time, so faster goes farther."],
      ["Faster balls fall faster, so they land sooner and closer.", "Misconception: Sideways speed changes the fall. The x-world and y-world are separate; every ball falls the same way."]],
    "Horizontal launches: time": ["Only the height matters: the sideways speed doesn't change how the ball falls.",
      ["Faster balls stay in the air longer because they go farther.", "Misconception: Going farther takes more time in the air. The time comes from the y-world, which only cares about the height."],
      ["Faster balls hit the ground sooner.", "Misconception: Sideways speed makes a ball fall faster. Every ball starts with $v_{iy} = 0$ and the same $a_y$."],
      ["Both the speed and the height matter.", "Misconception: The x-world affects the y-world. They are separate; only the height sets the time."]],
    "Angled launches: range": ["Range depends on the speed and the angle: 45° gives the most, and angles that add to 90° tie.",
      ["A higher angle always goes farther.", "Misconception: Higher means farther. Past 45°, more of the speed goes up instead of sideways, so the range shrinks."],
      ["A lower angle always goes farther, because more of the speed is sideways.", "Misconception: Lower means farther. Too low and the ball lands before it gets far; 45° balances time in the air and sideways speed."],
      ["Only the launch speed matters.", "Misconception: The angle doesn't matter. Two balls at the same speed land in different places at 15° and 45°."]],
    "Crossing a river": ["Aiming straight across, only the width and the boat's own speed matter: $t = \\dfrac{\\text{width}}{v_{\\text{boat}}}$.",
      ["A stronger current makes the crossing take longer.", "Misconception: The current slows the crossing. The current only pushes the boat downstream; it doesn't change the speed across."],
      ["Use the boat's total (resultant) speed to find the crossing time.", "Misconception: The resultant speed carries it across. Only the part of the velocity pointing across the river does, which is the boat's own speed."],
      ["A stronger current pushes the boat across faster.", "Misconception: The current helps it across. The current points downstream, not across."]],
    "Vectors from components": ["The magnitude is $\\sqrt{A_x^2 + A_y^2}$; the signs only show the direction.",
      ["Negative components make the vector smaller.", "Misconception: A negative component shrinks the vector. The sign only gives the direction; squaring removes it."],
      ["Add the components: $A_x + A_y$.", "Misconception: Components add like regular numbers. They are perpendicular, so use the Pythagorean theorem."],
      ["The vector with the biggest single component is always the biggest.", "Misconception: One component decides the size. Both components count: $\\sqrt{A_x^2 + A_y^2}$."]],
    "Net force and mass": ["$a = \\dfrac{F_{\\text{net}}}{m}$: more force means more acceleration, more mass means less.",
      ["The biggest force always gives the biggest acceleration.", "Misconception: Only the force matters. A big force on a big mass can give a small acceleration."],
      ["The lightest cart always has the biggest acceleration.", "Misconception: Only the mass matters. The net force counts just as much: $a = \\dfrac{F_{\\text{net}}}{m}$."],
      ["$a = F_{\\text{net}} \\times m$, so bigger numbers give more acceleration.", "Misconception: Mass helps acceleration. Mass resists changes in motion, so divide by it."]],
    "Kinetic friction": ["$F_{kf} = \\mu_k mg$: the mass and $\\mu_k$ matter, the speed doesn't.",
      ["Faster boxes have more friction.", "Misconception: Friction grows with speed. Kinetic friction is $\\mu_k F_N$; speed isn't in it."],
      ["Only $\\mu_k$ matters; mass doesn't change friction.", "Misconception: Mass doesn't matter. A heavier box pushes harder on the floor, so $F_N$ and friction are bigger."],
      ["Only the mass matters.", "Misconception: The surface doesn't matter. A rougher surface (bigger $\\mu_k$) gives more friction on the same box."]],
    "Frictionless ramps": ["Only the angle matters: $a = g\\sin\\theta$, and the mass cancels.",
      ["Heavier boxes are pulled down harder, so they speed up more.", "Misconception: Heavier objects speed up more. The bigger pull is divided by the bigger mass, so $a = g\\sin\\theta$ is the same."],
      ["Lighter boxes are easier to move, so they speed up more.", "Misconception: Lighter objects speed up more. The mass cancels: $a = g\\sin\\theta$."],
      ["They all have the same acceleration, because g is the same for every box.", "Misconception: The ramp angle doesn't matter. A steeper ramp puts more of the weight along the slope, so $a = g\\sin\\theta$ is bigger."]],
    "Elevator scale": ["The reading is $F_N = m(g + a)$: acceleration upward makes it read more, downward less.",
      ["Moving up makes the scale read more, moving down makes it read less.", "Misconception: The direction of motion decides the reading. The direction of the acceleration does; moving up at constant speed reads the same as standing still."],
      ["The scale always reads the person's weight.", "Misconception: The scale shows weight no matter what. The scale shows the normal force, which changes when the elevator accelerates."],
      ["Speeding up always makes the scale read more.", "Misconception: Speeding up always adds to the reading. Speeding up going down is an acceleration downward, so the reading drops."]],
    "Cart and hanging mass": ["Use the system: $a = \\dfrac{m_2 g}{m_1 + m_2}$. The hanging weight pulls, and both masses have to speed up.",
      ["A heavier hanging mass always gives more acceleration, no matter the cart.", "Misconception: Only the hanging mass matters. A heavier cart adds mass to the system, so it lowers the acceleration."],
      ["The acceleration is always g, because the hanging mass falls.", "Misconception: The hanging mass falls freely. The string holds it back while it also pulls the cart, so $a$ is less than $g$."],
      ["A heavier cart makes them accelerate more.", "Misconception: More mass means more acceleration. The cart only adds mass to move; only the hanging weight pulls."]],
  };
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
    ["Two vectors of 3 m and 4 m are added at a right angle. The resultant is", "5 m", "7 m", "1 m", "12 m", "Perpendicular vectors add with the Pythagorean theorem: $\\sqrt{3^2 + 4^2} = 5$."],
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
