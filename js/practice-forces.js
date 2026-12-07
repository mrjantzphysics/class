// Unit 3 (Forces) practice generators. Loaded after practice.js and added to window.PRACTICE.
// Solutions follow the class routine: set up the forces with a + direction, write the net force
// equation per axis in symbols, derive the expression, then substitute. g = 9.8 m/s².
(function () {
  const G = 9.8, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const U = { N: "\\text{ N}", kg: "\\text{ kg}", m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const lines = arr => `$$\\begin{aligned}${arr.join(" \\\\[2pt] ")}\\end{aligned}$$`;
  const DERIVE = "Derive an expression for each quantity first, then solve.";
  const D = window.DIAG, sb = D.sub;
  const fig = (...figs) => `<div class="sfig">${figs.map(([svg, cap]) => `<figure>${svg}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  const deg = r => r * 180 / Math.PI;

  // ---------- 3.1 balanced forces: normal force ----------
  const PUSH = [
    { who: "Mr. Jantz", obj: "a box of lab supplies", dir: "down", verb: "pushes down on" },
    { who: "Mrs. Codding", obj: "a crate of chemistry glassware", dir: "down", verb: "presses down on" },
    { who: "Mr. Graham", obj: "a bag of footballs", dir: "up", verb: "pulls up on" },
    { who: "Mrs. McCarthy", obj: "a model bridge", dir: "up", verb: "lifts up on" },
  ];
  function normalForce() {
    const c = pick(PUSH), m = rnd(4, 25), mg = m * G;
    const F = c.dir === "down" ? rnd(10, 80) : rnd(5, Math.floor(mg * 0.7));
    const FN = c.dir === "down" ? mg + F : mg - F;
    const sign = c.dir === "down" ? "+" : "-";
    return {
      title: "Balanced forces: the normal force",
      intro: `${c.who} ${c.verb} ${c.obj} (mass $m = ${m}\\text{ kg}$) with a force $F_{\\text{hand}} = ${F}\\text{ N}$. It sits at rest on a level table. ${DERIVE}`,
      parts: [num("Weight of the object", "F_g", U.N, mg), num("Normal force from the table on the object", "F_N", U.N, FN)],
      diagram: D.normal({ m, F, dir: c.dir }),
      steps: [
        fig([D.fbd([[90, c.dir === "down" ? 80 : 45, sb("F", "N"), false, -7], [270, 60, sb("F", "g"), false, -7], c.dir === "down" ? [270, 40, sb("F", "hand"), false, 7] : [90, 40, sb("F", "hand"), false, 7]], { note: "Free-body diagram (up is +)" })]),
        `<b>Set up.</b> Forces on the object: $F_g$ (Earth, down), $F_N$ (table, up), $F_{\\text{hand}}$ (${c.who}, ${c.dir}). Call up positive.`,
        `<b>Net force equation (y).</b> At rest, so the forces are balanced: $\\Sigma F_y = 0$.`,
        lines([`\\Sigma F_y &= F_N - F_g ${c.dir === "down" ? "-" : "+"} F_{\\text{hand}} = 0`, `F_N &= mg ${sign} F_{\\text{hand}}`]),
        `<b>Solve.</b>`,
        lines([`F_g &= mg = (${m})(9.8) = ${q(mg, U.N)}`, `F_N &= ${sf(mg)} ${sign} ${F} = ${q(FN, U.N)}`]),
        `<b>Check.</b> Pushing ${c.dir} makes the table push ${c.dir === "down" ? "harder" : "less"}, so $F_N$ is ${c.dir === "down" ? "more" : "less"} than $mg$.`,
      ],
    };
  }

  // ---------- 3.1 third-law pairs (concept) ----------
  const PAIRS = [
    ["Earth pulls down on Phoebe", "Phoebe pulls up on Earth", ["The floor pushes up on Phoebe", "Phoebe pulls up on Earth", "Phoebe pushes down on the floor", "Ivy pulls up on Phoebe"]],
    ["Mrs. Luksic's bat pushes forward on the softball", "The softball pushes backward on the bat", ["The softball pushes backward on the bat", "Earth pulls down on the softball", "The bat pushes forward on Mrs. Luksic", "Air pushes backward on the softball"]],
    ["The floor pushes up on Mrs. Kraus", "Mrs. Kraus pushes down on the floor", ["Earth pulls down on Mrs. Kraus", "Mrs. Kraus pulls up on Earth", "Mrs. Kraus pushes down on the floor", "The floor pushes up on Earth"]],
    ["The rope pulls forward on Ivy's sled", "The sled pulls backward on the rope", ["Friction pushes backward on the sled", "The sled pulls backward on the rope", "Earth pulls down on the sled", "The snow pushes up on the sled"]],
    ["Mr. White's hand pushes on the wall", "The wall pushes back on Mr. White's hand", ["Friction pushes on Mr. White's shoes", "The wall pushes back on Mr. White's hand", "Earth pulls down on the wall", "The floor pushes up on Mr. White"]],
  ];
  function thirdLaw() {
    const items = [...PAIRS].sort(() => Math.random() - 0.5).slice(0, 3);
    return {
      title: "Newton's third law pairs",
      intro: "For each force, pick its third-law pair. Swap the objects: “A on B” becomes “B on A.”",
      parts: items.map(([f, , opts]) => choice(f, opts, opts.indexOf(items.find(x => x[0] === f)[1]))),
      steps: [
        `A third-law pair always acts on <b>two different objects</b>, is the <b>same type</b> of force, has the <b>same size</b>, and points the <b>opposite way</b>.`,
        ...items.map(([f, p]) => `<b>${f}</b> pairs with <b>${p}</b>.`),
        `Forces that act on the same object (like weight and normal force on Phoebe) are never a third-law pair, even when they balance.`,
      ],
    };
  }

  // ---------- 3.2 level floor, horizontal pull, friction ----------
  const PULL = [
    ["Mr. Peck drags a bag of dog food", "a leash-style strap"], ["Mrs. Codding pulls a box of yarn", "a rope"],
    ["Mr. White drags a blocking sled", "a strap"], ["Mr. Madigan pulls a bucket of baseballs", "a rope"],
  ];
  // Riley 12-07 (variety): sometimes it moves at constant speed, so the forces balance
  function levelConstant() {
    const [s] = pick(PULL), m = rnd(10, 60), mu = rnd(0.15, 0.45, 2), fk = mu * m * G;
    return {
      title: "Balanced forces: pulling at constant speed",
      intro: `${s} (mass $m = ${m}\\text{ kg}$) across a level floor at a constant speed, pulling horizontally. The coefficient of kinetic friction is $\\mu_k = ${mu}$. ${DERIVE}`,
      parts: [num("Normal force on the object", "F_N", U.N, m * G), num("Kinetic friction force", "F_{kf}", U.N, fk), num("Pulling force needed", "F_T", U.N, fk)],
      diagram: D.pull({ m, F: "?", mu }),
      steps: [
        fig([D.fbd([[0, 50, sb("F", "T")], [180, 50, sb("F", "kf")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "Equal arrows: balanced forces" })]),
        `<b>Set up.</b> Forces: $F_T$ (forward), $F_{kf}$ (backward), $F_N$ (up), $F_g$ (down). Constant speed means no acceleration, so the forces are balanced on both axes.`,
        `<b>y equation.</b> No vertical acceleration:`,
        lines([`\\Sigma F_y &= F_N - mg = 0`, `F_N &= mg = (${m})(9.8) = ${q(m * G, U.N)}`]),
        `<b>Friction.</b>`,
        lines([`F_{kf} &= \\mu_k F_N = \\mu_k mg = (${mu})(${sf(m * G)}) = ${q(fk, U.N)}`]),
        `<b>x equation.</b> Balanced forces (constant speed): $\\Sigma F_x = 0$.`,
        lines([`\\Sigma F_x &= F_T - F_{kf} = 0`, `F_T &= \\mu_k mg = ${q(fk, U.N)}`]),
        `<b>Check.</b> Constant speed does not mean no force: you still have to pull as hard as friction pushes back.`,
      ],
    };
  }
  function levelPull() {
    if (Math.random() < 0.35) return levelConstant();
    const [s] = pick(PULL), m = rnd(10, 60), mu = rnd(0.15, 0.45, 2);
    const fk = mu * m * G, F = Math.ceil(fk + rnd(10, 90));
    const a = (F - fk) / m;
    return {
      title: "Second law: pulling across a level floor",
      intro: `${s} (mass $m = ${m}\\text{ kg}$) across a level floor with a horizontal force $F_T = ${F}\\text{ N}$. The coefficient of kinetic friction is $\\mu_k = ${mu}$. ${DERIVE}`,
      parts: [num("Normal force on the object", "F_N", U.N, m * G), num("Kinetic friction force", "F_{kf}", U.N, fk), num("Acceleration", "a", U.ms2, a)],
      diagram: D.pull({ m, F, mu }),
      steps: [
        fig([D.fbd([[0, 75, sb("F", "T")], [180, 45, sb("F", "kf")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "Free-body diagram (+x = direction of the pull)" })]),
        `<b>Set up.</b> Forces: $F_T$ (forward), $F_{kf}$ (backward), $F_N$ (up), $F_g$ (down). Positive x = direction of the pull, positive y = up.`,
        `<b>y equation.</b> No vertical acceleration, so $\\Sigma F_y = 0$:`,
        lines([`\\Sigma F_y &= F_N - mg = 0`, `F_N &= mg = (${m})(9.8) = ${q(m * G, U.N)}`]),
        `<b>Friction.</b>`,
        lines([`F_{kf} &= \\mu_k F_N = \\mu_k mg`, `F_{kf} &= (${mu})(${sf(m * G)}) = ${q(fk, U.N)}`]),
        `<b>Back to the x equation.</b>`,
        lines([`\\Sigma F_x &= F_T - F_{kf} = ma`, `a &= \\dfrac{F_T - \\mu_k mg}{m}`, `a &= \\dfrac{${F} - ${sf(fk)}}{${m}} = ${q(a, U.ms2)}`]),
      ],
    };
  }

  // ---------- 3.2 angled pull (honors) ----------
  const ANG = [
    "Mr. Graham pulls a tackling sled", "Mrs. Luksic drags an equipment bag", "Mr. Jantz pulls Margot in a wagon-sled",
    "Mrs. Codding pulls a crate of beakers",
  ];
  const PUSHERS = ["Mr. White pushes a blocking sled", "Mrs. McCarthy pushes a cart of bridge models", "Mr. Madigan pushes a crate of baseballs", "Mr. Peck pushes a bin of dog food"];
  // Riley 12-07: the angle is sometimes above the horizontal (pull) and sometimes below (push)
  function angledPull() {
    const push = Math.random() < 0.5, sg = push ? 1 : -1;   // push down adds to F_N
    const s = pick(push ? PUSHERS : ANG), m = rnd(15, 45), th = rnd(20, 40), mu = rnd(0.15, 0.45, 2);
    const c = Math.cos(th * D2R), sn = Math.sin(th * D2R);
    let F, FN, a, n = 0;
    do { F = rnd(80, 300); FN = m * G + sg * F * sn; a = (F * c - mu * FN) / m; n++; } while ((FN <= 0 || a <= 0.2) && n < 500);
    const Fsub = `F<tspan baseline-shift="sub" font-size="9">${push ? "P" : "T"}</tspan>`;
    const Fs = push ? "F_P" : "F_T";
    return {
      title: push ? "Second law: pushing at an angle" : "Second law: pulling at an angle",
      intro: push
        ? `${s} (mass $m = ${m}\\text{ kg}$) across a level floor. The push is $F_P = ${F}\\text{ N}$, directed $\\theta = ${th}^\\circ$ below the horizontal, and $\\mu_k = ${mu}$. ${DERIVE}`
        : `${s} (mass $m = ${m}\\text{ kg}$) across a level floor with a rope at $\\theta = ${th}^\\circ$ above the horizontal. The tension in the rope is $F_T = ${F}\\text{ N}$ and $\\mu_k = ${mu}$. ${DERIVE}`,
      parts: [num("Normal force on the object", "F_N", U.N, FN), num("Acceleration", "a", U.ms2, a)],
      diagram: D.pull({ m, F, th, mu, push }),
      steps: [
        fig([D.fbd([[push ? -th : th, 80, Fsub], [0, 80 * c, `${Fsub} cos θ`, true], [push ? 270 : 90, 80 * sn, `${Fsub} sin θ`, true, 7], [180, 40, sb("F", "kf")], [90, push ? 75 : 45, sb("F", "N"), false, -7], [270, 65, sb("F", "g"), false, push ? -7 : 0]], { note: `Dashed arrows are the components of ${Fsub}` })]),
        push
          ? `<b>Set up.</b> Forces: $F_P$ at $\\theta$ below horizontal, $F_{kf}$ (backward), $F_N$ (up), $F_g$ (down). Split $F_P$: $F_{Px} = F_P\\cos\\theta$ is next to the angle (forward), $F_{Py} = F_P\\sin\\theta$ is across from it (down, into the floor).`
          : `<b>Set up.</b> Forces: $F_T$ at $\\theta$ above horizontal, $F_{kf}$ (backward), $F_N$ (up), $F_g$ (down). Split $F_T$: $F_{Tx} = F_T\\cos\\theta$ is next to the angle, $F_{Ty} = F_T\\sin\\theta$ is across from it.`,
        `<b>y equation.</b> No vertical acceleration:`,
        lines(push
          ? [`\\Sigma F_y &= F_N - F_P\\sin\\theta - mg = 0`, `F_N &= mg + F_P\\sin\\theta`, `F_N &= (${m})(9.8) + (${F})\\sin ${th}^\\circ = ${q(FN, U.N)}`]
          : [`\\Sigma F_y &= F_N + F_T\\sin\\theta - mg = 0`, `F_N &= mg - F_T\\sin\\theta`, `F_N &= (${m})(9.8) - (${F})\\sin ${th}^\\circ = ${q(FN, U.N)}`]),
        `<b>Back to the x equation.</b> Substitute $F_{kf} = \\mu_k F_N$:`,
        lines([`\\Sigma F_x &= ${Fs}\\cos\\theta - \\mu_k F_N = ma`, `a &= \\dfrac{${Fs}\\cos\\theta - \\mu_k(mg ${push ? "+" : "-"} ${Fs}\\sin\\theta)}{m}`, `a &= \\dfrac{(${F})\\cos ${th}^\\circ - (${mu})(${sf(FN)})}{${m}} = ${q(a, U.ms2)}`]),
        push
          ? `<b>Check.</b> Pushing downward presses the object into the floor, so $F_N$ is more than $mg$ and friction is larger than on a horizontal push.`
          : `<b>Check.</b> Pulling upward lifts some weight off the floor, so $F_N$ is less than $mg$ and friction is smaller than on a horizontal pull.`,
      ],
    };
  }

  // ---------- 3.2 elevator / vertical motion ----------
  const ELEV = ["Mrs. McCarthy", "Mr. Vincenzo", "Dr. Shafer", "Mrs. Gordon", "Mr. Lehman"];
  function elevator() {
    const who = pick(ELEV), m = rnd(50, 95), A = rnd(0.5, 3.0, 1);
    const mode = pick([["speeding up going up", 1], ["slowing down going down", 1], ["speeding up going down", -1], ["slowing down going up", -1]]);
    const a = A * mode[1], FN = m * (G + a);
    return {
      title: "Second law: the elevator scale",
      intro: `${who} (mass $m = ${m}\\text{ kg}$) stands on a bathroom scale in an elevator that is ${mode[0]} with an acceleration of size ${A} m/s². ${DERIVE}`,
      parts: [
        choice("Direction of the acceleration", ["up", "down"], mode[1] > 0 ? 0 : 1),
        num("Scale reading", "F_N", U.N, FN),
      ],
      diagram: D.elevator({ m, moving: /going up/.test(mode[0]) ? "up" : "down" }),
      steps: [
        fig([D.fbd([[90, a > 0 ? 80 : 45, sb("F", "N")], [270, 60, sb("F", "g")]], { note: `a points ${a > 0 ? "up" : "down"}, so F_N is ${a > 0 ? "longer" : "shorter"} than F_g` })]),
        `<b>Direction of a.</b> Speeding up: $a$ points the way it moves. Slowing down: $a$ points opposite. Here $a$ points <b>${mode[1] > 0 ? "up" : "down"}</b>, so with up positive $a = ${mode[1] > 0 ? "" : "-"}${A}${U.ms2}$.`,
        `<b>Set up.</b> Forces on ${who}: $F_N$ (scale, up) and $F_g$ (Earth, down). The scale reads $F_N$.`,
        `<b>Net force equation (y).</b>`,
        lines([`\\Sigma F_y &= F_N - mg = ma`, `F_N &= m(g + a)`, `F_N &= (${m})(9.8 + (${sf(a)})) = ${q(FN, U.N)}`]),
        `<b>Check.</b> Acceleration ${mode[1] > 0 ? "up makes the scale read more" : "down makes the scale read less"} than $mg = ${q(m * G, U.N)}$.`,
      ],
    };
  }

  // ---------- 3.3 ramp ----------
  const RAMP = [["Margot's sled", "a snowy hill"], ["Mrs. Kraus's gym bag", "a ramp"], ["A box of Mr. Madigan's baseballs", "a loading ramp"], ["Ivy's toy cart", "a tilted board"]];
  // Riley 12-07: sometimes from rest, sometimes already moving down the slope
  const rampVi = () => Math.random() < 0.5 ? 0 : rnd(1.0, 5.0, 1);
  const rampIntro = (s, m, th, vi) => `${s[0]} (mass $m = ${m}\\text{ kg}$) ${vi ? `is moving down ${s[1]} at $v_i = ${vi}\\text{ m/s}$. The slope is` : `starts from rest and slides down ${s[1]}`} tilted at $\\theta = ${th}^\\circ$`;
  const rampKin = (a, d, vi) => vi
    ? [`<b>Kinematics.</b> We know $a$, the distance and $v_i = ${vi}\\text{ m/s}$, with no time given, so use:`,
       lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `v_f &= \\sqrt{v_i^2 + 2ad} = \\sqrt{(${vi})^2 + 2(${sf(a)})(${d})} = ${q(Math.sqrt(vi * vi + 2 * a * d), U.ms)}`])]
    : [`<b>Kinematics.</b> We know $a$, the distance and $v_i = 0$ (from rest), with no time given, so use:`,
       lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `v_f &= \\sqrt{2ad} = \\sqrt{2(${sf(a)})(${d})} = ${q(Math.sqrt(2 * a * d), U.ms)}`])];
  function rampFrictionless() {
    const s = pick(RAMP), th = rnd(10, 40), d = rnd(2, 12, 1), m = rnd(2, 30), vi = rampVi();
    const a = G * Math.sin(th * D2R), v = Math.sqrt(vi * vi + 2 * a * d);
    return {
      title: "Ramps: sliding down with no friction",
      intro: `${rampIntro(s, m, th, vi)}. Ignore friction. It travels ${d} m along the ramp. ${DERIVE}`,
      parts: [num("Normal force", "F_N", U.N, m * G * Math.cos(th * D2R)), num("Acceleration down the ramp", "a", U.ms2, a), num("Speed after it travels the distance", "v_f", U.ms, v)],
      diagram: D.ramp({ m, th, d, vi }),
      steps: [
        fig([D.fbd([[90 + th, 60, sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true]], { tilt: 180 + th, note: "Tilted axes: +x points down the slope" })]),
        `<b>Set up.</b> Tilt the axes: x along the ramp (positive down the slope), y perpendicular. Split $F_g$: $F_{gx} = mg\\sin\\theta$ (down the slope), $F_{gy} = mg\\cos\\theta$ (into the ramp).`,
        `<b>y equation.</b> No acceleration off the ramp:`,
        lines([`\\Sigma F_y &= F_N - mg\\cos\\theta = 0`, `F_N &= mg\\cos\\theta = (${m})(9.8)\\cos ${th}^\\circ = ${q(m * G * Math.cos(th * D2R), U.N)}`]),
        `<b>x equation.</b>`,
        lines([`\\Sigma F_x &= mg\\sin\\theta = ma`, `a &= g\\sin\\theta = (9.8)\\sin ${th}^\\circ = ${q(a, U.ms2)}`]),
        ...rampKin(a, d, vi),
        `<b>Check.</b> The mass cancels, so $a$ is less than $g$ and does not depend on $m$.`,
      ],
    };
  }

  // Riley 12-07 (variety): shoved up a rough ramp; how far before it stops? (like test problem 3)
  const UP = [["Mrs. Kraus shoves a box", "a ramp"], ["Mr. Madigan pushes a crate of baseballs", "a loading ramp"], ["Mr. Peck slides a bag of dog food", "a tilted board"]];
  function rampUp() {
    const [who, where] = pick(UP), m = rnd(2, 30), th = rnd(15, 35), mu = rnd(0.10, 0.40, 2), vi = rnd(3.0, 8.0, 1);
    const k = Math.sin(th * D2R) + mu * Math.cos(th * D2R), a = -G * k, d = vi * vi / (2 * G * k);
    return {
      title: "Ramps: sliding up to a stop",
      intro: `${who} (mass $m = ${m}\\text{ kg}$) up ${where} tilted at $\\theta = ${th}^\\circ$. It leaves the hands at $v_i = ${vi}\\text{ m/s}$ and slides up until it stops. The coefficient of kinetic friction is $\\mu_k = ${mu}$. ${DERIVE}`,
      parts: [num("Acceleration (up the ramp is +)", "a", U.ms2, a), num("Distance it slides up the ramp", "d", U.m, d)],
      diagram: D.ramp({ m, th, d: "d = ?", mu, vi, up: true }),
      steps: [
        fig([D.fbd([[90 + th, 55, sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true], [180 + th, 35, sb("F", "kf"), false, 8]], { tilt: th, flipY: true, note: "Tilted axes: +x points up the slope" })]),
        `<b>Set up.</b> x along the ramp (positive up the slope, the way it moves), y perpendicular. It slides up, so kinetic friction points down the slope. $F_{gx} = mg\\sin\\theta$ also points down the slope.`,
        `<b>y equation.</b> No acceleration off the ramp:`,
        lines([`\\Sigma F_y &= F_N - mg\\cos\\theta = 0`, `F_N &= mg\\cos\\theta`]),
        `<b>Back to the x equation.</b> Both forces along the ramp point down the slope (negative):`,
        lines([`\\Sigma F_x &= -mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a &= -g(\\sin\\theta + \\mu_k\\cos\\theta)`, `a &= -(9.8)(\\sin ${th}^\\circ + (${mu})\\cos ${th}^\\circ) = ${q(a, U.ms2)}`]),
        `<b>Kinematics.</b> It stops, so $v_f = 0$. No time given:`,
        lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `0 &= v_i^2 + 2ad`, `d &= \\dfrac{-v_i^2}{2a} = \\dfrac{v_i^2}{2g(\\sin\\theta + \\mu_k\\cos\\theta)}`, `d &= \\dfrac{(${vi})^2}{2(9.8)(\\sin ${th}^\\circ + (${mu})\\cos ${th}^\\circ)} = ${q(d, U.m)}`]),
        `<b>Check.</b> The mass cancels. Going up, friction and gravity both slow it, so it stops faster than it would going down.`,
      ],
    };
  }
  function rampFriction() {
    if (Math.random() < 0.35) return rampUp();
    const s = pick(RAMP), m = rnd(2, 30);
    let th, mu, a;
    do { th = rnd(20, 40); mu = rnd(0.10, 0.40, 2); a = G * (Math.sin(th * D2R) - mu * Math.cos(th * D2R)); } while (a < 0.8);
    const d = rnd(2, 12, 1), vi = rampVi(), v = Math.sqrt(vi * vi + 2 * a * d);
    return {
      title: "Ramps: sliding down with friction",
      intro: `${rampIntro(s, m, th, vi)}, with $\\mu_k = ${mu}$. It travels ${d} m along the ramp. ${DERIVE}`,
      parts: [num("Acceleration down the ramp", "a", U.ms2, a), num("Speed after it travels the distance", "v_f", U.ms, v)],
      diagram: D.ramp({ m, th, d, mu, vi }),
      steps: [
        fig([D.fbd([[90 + th, 55, sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true], [th, 35, sb('F', 'kf')]], { tilt: 180 + th, note: "Tilted axes: +x points down the slope" })]),
        `<b>Set up.</b> x along the ramp (positive down the slope), y perpendicular. $F_{gx} = mg\\sin\\theta$ down the slope, $F_{gy} = mg\\cos\\theta$ into the ramp, $F_{kf}$ up the slope.`,
        `<b>y equation.</b> No acceleration off the ramp:`,
        lines([`\\Sigma F_y &= F_N - mg\\cos\\theta = 0`, `F_N &= mg\\cos\\theta`]),
        `<b>Back to the x equation.</b> Substitute $F_{kf} = \\mu_k F_N = \\mu_k mg\\cos\\theta$:`,
        lines([`\\Sigma F_x &= mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma`, `a &= g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a &= (9.8)(\\sin ${th}^\\circ - (${mu})\\cos ${th}^\\circ) = ${q(a, U.ms2)}`]),
        ...rampKin(a, d, vi),
        `<b>Check.</b> The mass cancels. Friction makes $a$ smaller than $g\\sin\\theta = ${q(G * Math.sin(th * D2R), U.ms2)}$.`,
      ],
    };
  }

  // ---------- 3.4 cart + hanging mass ----------
  function cartHanger() {
    const m1 = rnd(0.40, 1.50, 2), m2 = rnd(0.05, 0.40, 2), d = rnd(0.40, 1.20, 2);
    const a = m2 * G / (m1 + m2), FT = m1 * a, v = Math.sqrt(2 * a * d);
    return {
      title: "Connected objects: cart and hanging mass",
      intro: `A cart (mass $m_1 = ${m1}\\text{ kg}$) on a level, frictionless track is tied by a string over a pulley to a hanging mass ($m_2 = ${m2}\\text{ kg}$). They start from rest. ${DERIVE}`,
      parts: [num("Acceleration of the system", "a", U.ms2, a), num("Tension in the string", "F_T", U.N, FT), num(`Speed after the cart moves ${d} m`, "v_f", U.ms, v)],
      diagram: D.cartHanger({ m1, m2 }),
      steps: [
        fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "1") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
            [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "2") + "g"]], { note: "Hanging mass (+ down)" }), ""]),
        `<b>Set up.</b> Positive is toward the pulley for the cart and down for the hanging mass, so positive turns around the pulley. Cart: $F_T$ forward ($F_N$ and $F_g$ balance). Hanging mass: $m_2 g$ down, $F_T$ up.`,
        `<b>Solve for acceleration: use the system.</b> The tension pulls forward on the cart and backward (up) on the hanging mass, so the pair cancels:`,
        lines([`\\Sigma F_{\\text{sys}} &= m_2 g + \\cancel{F_T} - \\cancel{F_T} = (m_1 + m_2)a`, `a &= \\dfrac{m_2 g}{m_1 + m_2}`, `a &= \\dfrac{(${m2})(9.8)}{${m1} + ${m2}} = ${q(a, U.ms2)}`]),
        `<b>Solve for tension: use one object.</b> The cart has only $F_T$ along the track:`,
        lines([`\\Sigma F_{x} &= F_T = m_1 a`, `F_T &= (${m1})(${sf(a)}) = ${q(FT, U.N)}`]),
        `<b>Check with the hanging mass.</b> $\\Sigma F = m_2 g - F_T = m_2 a$ gives $F_T = (${m2})(9.8 - ${sf(a)}) = ${q(m2 * (G - a), U.N)}$. Same answer, and $F_T$ is less than $m_2 g$.`,
        `<b>Kinematics.</b> $v_i = 0$ and no time given:`,
        lines([`v_f^2 &= v_i^2 + 2a(x_f - x_i)`, `v_f &= \\sqrt{2(${sf(a)})(${d})} = ${q(v, U.ms)}`]),
      ],
    };
  }

  Object.assign(window.PRACTICE, {
    normalForce: { name: "Normal force", gen: normalForce },
    thirdLaw: { name: "Third-law pairs", gen: thirdLaw },
    levelPull: { name: "Level floor with friction", gen: levelPull },
    angledPull: { name: "Pulling or pushing at an angle", gen: angledPull },
    elevator: { name: "Elevator scale", gen: elevator },
    rampFrictionless: { name: "Ramp, no friction", gen: rampFrictionless },
    rampFriction: { name: "Ramp with friction", gen: rampFriction },
    cartHanger: { name: "Cart and hanging mass", gen: cartHanger },
  });
})();
