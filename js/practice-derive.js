// "Derive an expression" practice, honors (Riley 12-08: "let's also think about a 'derive an expression for ___' style";
// Riley picked "Type the expression"). Part (a) = type the expression (part type "expr", checked by js/expr.js),
// (b) = solve with numbers, (c) = use the expression to say how the answer changes. Loaded after practice-more.js.
(function () {
  const G = 9.8, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const { xyTable } = window.PRACTICE_UTIL;   // Riley 12-14: the table lists every variable; blank = not needed
  // Riley 12-10: the Set up step draws the free-body diagrams instead of describing them
  const D = window.DIAG, sb = D.sub;
  const fig = (...figs) => `<div class="sfig">${figs.map(([svg, cap]) => `<figure>${svg}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", N: "\\text{ N}" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value) => ({ type: "num", ask, sym, unit, value });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const lines = arr => `$$\\begin{aligned}${arr.join(" \\\\[2pt] ")}\\end{aligned}$$`;

  // symbols students can use (n = name, tex = display, al = other spellings, lo/hi = test range for checking)
  const V = {
    m: { n: "m", tex: "m", u: [1, 0, 0], lo: 2, hi: 40 },
    g: { n: "g", tex: "g", u: [0, 1, -2], lo: 9.8, hi: 9.8 },
    FT: { n: "F_T", tex: "F_T", u: [1, 1, -2], al: ["FT", "T", "F"], lo: 50, hi: 300 },
    th: { n: "θ", tex: "\\theta", u: [0, 0, 0], al: ["theta"], lo: 0.2, hi: 0.9 },
    mu: { n: "μ_k", tex: "\\mu_k", u: [0, 0, 0], al: ["mu_k", "muk", "mu", "μk"], lo: 0.1, hi: 0.5 },
    h: { n: "h", tex: "h", u: [0, 1, 0], al: ["y", "d"], lo: 0.5, hi: 10 },
    t: { n: "t", tex: "t", u: [0, 0, 1], lo: 0.5, hi: 4 },
    v: { n: "v_i", tex: "v_i", u: [0, 1, -1], al: ["vi", "v_ix", "vix", "v_0", "v0", "v"], lo: 2, hi: 20 },
    m1: { n: "m_1", tex: "m_1", u: [1, 0, 0], al: ["m1"], lo: 0.2, hi: 2 },
    m2: { n: "m_2", tex: "m_2", u: [1, 0, 0], al: ["m2"], lo: 0.1, hi: 1.5 },
  };
  // answer units [kg, m, s] by symbol, for the units hint; launches get a kinematics hint instead of the net-force one
  const DIM = { a: [0, 1, -2], F_T: [1, 1, -2], d: [0, 1, 0], x: [0, 1, 0], R: [0, 1, 0], t: [0, 0, 1] };
  const expr = (ask, sym, tex, vars, f) => ({ type: "expr", ask, sym, tex, vars, f, u: DIM[sym],
    hint: vars.includes(V.m) || vars.includes(V.m1) || vars.includes(V.mu) ? "Not quite. Check your net force equations and your algebra." : "Not quite. Check your kinematic equations and your algebra." });

  // ---------- small svg helpers ----------
  const svg = (body, w = 260, h = 170) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1a4fb0"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.c ? ` fill="${o.c}"` : ""} font-size="${o.s || 12}"${o.i ? ' font-style="italic"' : ""}>${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.ar ? ' marker-end="url(#ahd)"' : ""}/>`;
  // Riley 12-10: a distance is a dimension line (end bars, no arrowheads); arrows mean velocity or force
  const dimL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 6, ny = (x2 - x1) / L * 6;
    return `<g stroke="#555" stroke-width="1.2"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}"/><line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}"/></g>`; };
  const boxR = (x, y, w, h, label, rot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e6cf" stroke="#000" stroke-width="1.5"${rot ? ` transform="rotate(${rot} ${x + w / 2} ${y + h})"` : ""}/>${label ? tx(x + w / 2, y + h / 2 + 4, label, { i: 1 }) : ""}`;
  const B = "#1a4fb0", S = window.SOL;

  // ---------- 1. Angled pull on a rough floor (3.2) ----------
  function derivePull() {
    const m = rnd(15, 40), F = rnd(120, 300, -1), th = pick([20, 25, 30, 35, 40]), mu = pick([0.15, 0.2, 0.25, 0.3, 0.35]);
    const c = Math.cos(th * D2R), s = Math.sin(th * D2R), FN = m * G - F * s, a = (F * c - mu * FN) / m;
    if (a < 0.4 || a > 6 || FN < 0.25 * m * G || m * G - 2 * F * s < 0.1 * m * G) return derivePull();   // realistic a; it stays on the floor even when the tension doubles
    const [who, obj] = pick([["Mr. Graham pulls a sled", "sled"], ["Mrs. Codding pulls a wagon of dog food", "wagon"], ["Mr. White drags a tackling sled", "sled"]]);
    const mass = Math.random() < 0.5;
    const a2 = mass ? (F * c - mu * (2 * m * G - F * s)) / (2 * m) : (2 * F * c - mu * (m * G - 2 * F * s)) / m;
    return {
      title: "Derive: angled pull",
      intro: `${who} (mass $m = ${m}\\text{ kg}$) across a level floor with a rope that pulls with tension $F_T = ${F}\\text{ N}$ at $\\theta = ${th}^\\circ$ above the horizontal. The coefficient of kinetic friction is $\\mu_k = ${mu}$.`,
      diagram: svg(ln(10, 130, 250, 130, { w: 2 }) + boxR(60, 95, 60, 35, "m") + ln(120, 105, 120 + 90 * c, 105 - 90 * s, { c: B, ar: 1, w: 2 }) + tx(205, 105 - 90 * s, "F<tspan baseline-shift=\"sub\" font-size=\"9\">T</tspan>", { c: B, i: 1 }) +
        ln(120, 105, 200, 105, { d: 1, w: 1 }) + tx(150, 101, `${th}°`, { s: 11 }) + tx(90, 155, `μ<tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu}`, { i: 1 })),
      parts: [expr(`Derive an expression for the acceleration of the ${obj} ($a$) in terms of $F_T$, $\\theta$, $\\mu_k$, $m$, and $g$`, "a", "\\dfrac{F_T\\cos\\theta - \\mu_k(mg - F_T\\sin\\theta)}{m}", [V.FT, V.th, V.mu, V.m, V.g],
        x => (x["F_T"] * Math.cos(x["θ"]) - x["μ_k"] * (x.m * x.g - x["F_T"] * Math.sin(x["θ"]))) / x.m),
        num("Solve for the acceleration", "a", U.ms2, a),
        mass ? choice("Use your expression from (a): if the mass doubles, the acceleration becomes", ["Less than half as large", "Half as large", "More than half as large"], 0)
          : choice("Use your expression from (a): if the tension doubles, the acceleration", ["Less than doubles", "Doubles", "More than doubles"], 2)],
      steps: [S.setup([
          ["Set up", fig([D.fbd([[th, 80, sb("F", "T")], [180, 40, sb("F", "kf")], [90, 45, sb("F", "N")], [270, 65, sb("F", "g")]], { note: "+x forward, up is +" })])],
          ["Split", "$F_{Tx}$ is next to the angle: $F_{Tx} = F_T\\cos\\theta$.<br>$F_{Ty}$ is across from the angle: $F_{Ty} = F_T\\sin\\theta$ (up)."],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_{Tx} - F_{kf} = ma`, `\\Sigma F_y &= F_N + F_{Ty} - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", "We want $a$, so start from the x equation. It has friction, which depends on $F_N$, so find $F_N$ from the y equation and substitute it back. Then solve for $a$."],
        ]),
        S.part(0, "Derive"),
        S.col("x"),
        S.say("We want $a$, so start from the x equation. Substitute $F_{Tx} = F_T\\cos\\theta$ and $F_{kf} = \\mu_k F_N$:"),
        S.lines([`F_T\\cos\\theta - \\mu_k F_N &= ma`]),
        S.col("y"),
        S.say("$F_N$ is still unknown, so find it from the y equation. Substitute $F_{Ty} = F_T\\sin\\theta$:"),
        S.lines([`F_N + F_T\\sin\\theta - mg &= 0`, `F_N &= mg - F_T\\sin\\theta`]),
        S.col("end"),
        S.say("Back to the x equation:"),
        S.lines([`F_T\\cos\\theta - \\mu_k F_N &= ma`]),
        S.say("Substitute $F_N = mg - F_T\\sin\\theta$:"),
        S.lines([`F_T\\cos\\theta - \\mu_k(mg - F_T\\sin\\theta) &= ma`, `a &= \\dfrac{F_T\\cos\\theta - \\mu_k(mg - F_T\\sin\\theta)}{m}`]),
        S.part(1, "Solve"),
        S.lines([`a &= \\dfrac{(${F})\\cos ${th}^\\circ - (${mu})\\left[(${m})(9.8) - (${F})\\sin ${th}^\\circ\\right]}{${m}}`, `a &= ${q(a, U.ms2)}`]),
        S.part(2, mass ? "Mass doubles" : "Tension doubles"),
        mass ? S.say(`Rewrite the expression as $a = \\dfrac{F_T(\\cos\\theta + \\mu_k\\sin\\theta)}{m} - \\mu_k g$. The first term is cut in half, but $\\mu_k g$ does not change, so $a$ drops to less than half: $${q(a2, U.ms2)}$.`)
          : S.say(`The forward pull doubles, and the bigger upward pull also lowers $F_N$, so friction shrinks. The acceleration more than doubles: $${q(a2, U.ms2)}$.`)],
    };
  }

  // ---------- 2. Lifting with a cable plus kinematics (3.2) ----------
  function deriveLift() {
    const m = rnd(40, 200, -1), h = rnd(2, 12), t = rnd(1.5, 4, 1), a = 2 * h / (t * t), F = m * (G + a);
    const who = pick(["A crane lifts a steel beam", "Dr. Shafer lifts a loaded barbell with a cable machine", "A helicopter lifts a crate"]);
    const half = Math.random() < 0.5, F2 = half ? m * (G + 8 * h / (t * t)) : 2 * F;
    return {
      title: "Derive: lifting with a cable",
      intro: `${who} (mass $m = ${m}\\text{ kg}$) straight up from rest with a cable. It rises a height $h = ${h}\\text{ m}$ in a time $t = ${t}\\text{ s}$ with constant acceleration.`,
      diagram: svg(ln(130, 10, 130, 85, { w: 2 }) + boxR(105, 85, 50, 35, "m") + dimL(175, 120, 175, 40) + tx(190, 85, "h", { i: 1 }) + tx(130, 150, "starts from rest", { s: 11 }), 260, 160),
      parts: [expr("Derive an expression for the tension in the cable ($F_T$) in terms of $m$, $h$, $t$, and $g$", "F_T", "m\\left(g + \\dfrac{2h}{t^2}\\right)", [V.m, V.h, V.t, V.g], x => x.m * (x.g + 2 * x.h / (x.t * x.t))),
        num("Solve for the tension in the cable", "F_T", U.N, F),
        half ? choice("Use your expression from (a): if the same lift takes half the time, the tension", ["Less than quadruples", "Quadruples", "More than quadruples"], 0)
          : choice("Use your expression from (a): if the mass doubles (same height and time), the tension", ["Less than doubles", "Doubles", "More than doubles"], 1)],
      steps: [S.setup([
          ["Set up", fig([D.fbd([[90, 80, sb("F", "T")], [270, 60, sb("F", "g")]], { note: "Up is +" })])],
          ["Split", "No angled forces, so there is nothing to split."],
          ["Net force equations", S.lines([`\\Sigma F_y &= F_T - mg = ma`])],
          ["Plan", "We need $a$, and kinematics gives it from the height and time (from rest, $v_i = 0$). Then substitute $a$ into the net force equation."],
        ]),
        S.part(0, "Derive"),
        S.say("We know $v_i = 0$, the height and the time, so use the position equation for $a$:"),
        S.lines([`y_f &= \\tfrac{1}{2}at^2 + v_i t + y_i`, `h &= \\tfrac{1}{2}at^2`, `a &= \\dfrac{2h}{t^2}`]),
        S.say("Start from the net force equation. Substitute $a = \\dfrac{2h}{t^2}$:"),
        S.lines([`F_T - mg &= ma`, `F_T &= mg + ma`, `F_T &= m\\left(g + \\dfrac{2h}{t^2}\\right)`]),
        S.part(1, "Solve"),
        S.lines([`F_T &= (${m})\\left(9.8 + \\dfrac{2(${h})}{(${t})^2}\\right) = ${q(F, U.N)}`]),
        S.part(2, half ? "Half the time" : "Mass doubles"),
        half ? S.say(`Only the $\\dfrac{2h}{t^2}$ part grows (by 4 times). The $g$ part stays the same, so the tension grows by less than 4 times: $${q(F2, U.N)}$.`)
          : S.say(`$m$ multiplies everything, so the tension doubles: $${q(F2, U.N)}$.`)],
    };
  }

  // ---------- 3. Shoved up a rough ramp (3.3) ----------
  function deriveRamp() {
    const v = rnd(3, 9), th = pick([15, 20, 25, 30]), mu = pick([0.1, 0.15, 0.2, 0.25, 0.3]);
    const s = Math.sin(th * D2R), c = Math.cos(th * D2R), d = v * v / (2 * G * (s + mu * c));
    const who = pick(["Mrs. Kraus shoves a box", "Mr. Madigan gives a crate a push", "Mr. Lehman launches a sled"]);
    const mass = Math.random() < 0.4, k = pick([2, 3]);
    return {
      title: "Derive: shoved up a rough ramp",
      intro: `${who} up a ramp tilted $\\theta = ${th}^\\circ$ above horizontal. It leaves the push moving at $v_i = ${v}\\text{ m/s}$ and slides up until it stops. The coefficient of kinetic friction is $\\mu_k = ${mu}$.`,
      diagram: svg(`<polygon points="20,140 240,140 240,${140 - 220 * Math.tan(th * D2R)}" fill="#eee" stroke="#000" stroke-width="1.5"/>` + boxR(142, 140 - 140 * Math.tan(th * D2R) - 26, 36, 26, "", -th) +
        tx(20 + Math.max(50, 20 / Math.tan(th * D2R)), 136, `${th}°`, { s: 11, a: "start" }) + tx(170, 160, `μ<tspan baseline-shift="sub" font-size="9">k</tspan> = ${mu}`, { i: 1 }) + /* Riley 12-10: velocity arrow under the block, inside the ramp, so it is not read as a force */ ln(160 - 25 * c + 13 * s, (140 - 140 * Math.tan(th * D2R)) + 25 * s + 13 * c, 160 + 25 * c + 13 * s, (140 - 140 * Math.tan(th * D2R)) - 25 * s + 13 * c, { c: B, ar: 1 }) + `<text x="${160 + 27 * s}" y="${(140 - 140 * Math.tan(th * D2R)) + 27 * c}" text-anchor="middle" font-size="11" fill="${B}" transform="rotate(${-th} ${160 + 27 * s} ${(140 - 140 * Math.tan(th * D2R)) + 27 * c})">v<tspan baseline-shift="sub" font-size="8">i</tspan> = ${v} m/s</text>`, 260, 170),
      parts: [expr("Derive an expression for the distance it slides up the ramp ($d$) in terms of $v_i$, $\\theta$, $\\mu_k$, and $g$", "d", "\\dfrac{v_i^2}{2g(\\sin\\theta + \\mu_k\\cos\\theta)}", [V.v, V.th, V.mu, V.g],
        x => x["v_i"] * x["v_i"] / (2 * x.g * (Math.sin(x["θ"]) + x["μ_k"] * Math.cos(x["θ"])))),
        num("Solve for the distance", "d", U.m, d),
        mass ? choice("Use your expression from (a): if the mass doubles (same push speed), the distance", ["Is cut in half", "Stays the same", "Doubles"], 1)
          : choice(`Use your expression from (a): if the push speed is ${k === 2 ? "doubled" : "tripled"}, the distance is multiplied by`, k === 2 ? ["2", "4", "8"] : ["3", "9", "27"], 1)],
      steps: [S.setup([
          ["Set up", fig([D.fbd([[90 + th, 55, sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 50, sb("F", "kf")]], { tilt: th, flipY: true, note: "Tilted axes: +x points up the slope, the way it moves" })])],
          ["Split", "$F_{gx} = mg\\sin\\theta$ is across from the angle (down the slope).<br>$F_{gy} = mg\\cos\\theta$ is next to it (into the ramp)."],
          ["Net force equations", S.lines([`\\Sigma F_x &= -F_{gx} - F_{kf} = ma`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["Plan", "We want the distance, which needs $a$, so start from the x equation. It has friction, which depends on $F_N$, so find $F_N$ from the y equation and substitute it back. It stops and no time is given, so the $v^2$ equation gives the distance."],
        ]),
        S.part(0, "Derive"),
        S.col("x"),
        S.say("The distance needs $a$, so start from the x equation. Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k F_N$:"),
        S.lines([`-mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.col("y"),
        S.say("$F_N$ is still unknown, so find it from the y equation. Substitute $F_{gy} = mg\\cos\\theta$:"),
        S.lines([`F_N - mg\\cos\\theta &= 0`, `F_N &= mg\\cos\\theta`]),
        S.col("end"),
        S.say("Back to the x equation:"),
        S.lines([`-mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.say("Substitute $F_N = mg\\cos\\theta$:"),
        S.lines([`-mg\\sin\\theta - \\mu_k mg\\cos\\theta &= ma`, `a &= -g(\\sin\\theta + \\mu_k\\cos\\theta)`]),
        S.say("Now use kinematics with $v_f = 0$. Substitute $a$:"),
        S.lines([`v_f^2 &= v_i^2 + 2ax_f`, `0 &= v_i^2 - 2g(\\sin\\theta + \\mu_k\\cos\\theta)\\,d`, `d &= \\dfrac{v_i^2}{2g(\\sin\\theta + \\mu_k\\cos\\theta)}`]),
        S.part(1, "Solve"),
        S.lines([`d &= \\dfrac{(${v})^2}{2(9.8)(\\sin ${th}^\\circ + ${mu}\\cos ${th}^\\circ)} = ${q(d, U.m)}`]),
        S.part(2, mass ? "Mass doubles" : `Speed ${k === 2 ? "doubled" : "tripled"}`),
        mass ? S.say("$m$ is not in the expression (it cancelled), so the distance stays the same.")
          : S.say(`$v_i$ is squared on top, so the distance is multiplied by $${k}^2 = ${k * k}$: $${q(d * k * k, U.m)}$.`)],
    };
  }

  // ---------- 4. Cart on a track + hanging mass (3.4) ----------
  function deriveCart() {
    const m1 = pick([0.4, 0.5, 0.6, 0.7, 0.8, 1.0]), m2 = pick([0.1, 0.15, 0.2, 0.25, 0.3]), a = m2 * G / (m1 + m2), T = m1 * m2 * G / (m1 + m2);
    const ten = Math.random() < 0.35, which = Math.random() < 0.5;
    const intro = `A cart (mass $m_1 = ${m1}\\text{ kg}$) sits on a level, frictionless track. A string runs over a light pulley at the end of the track to a hanging mass ($m_2 = ${m2}\\text{ kg}$). The cart is released from rest.`;
    // Riley 12-10: a real table (top + two legs) and one unbroken string over the top of the pulley
    const diagram = svg(`<rect x="10" y="70" width="190" height="8" fill="#ddd" stroke="#000"/>` + ln(24, 78, 24, 160, { w: 3 }) + ln(186, 78, 186, 160, { w: 3 }) +
      boxR(60, 45, 60, 25, "m₁") + ln(200, 72, 208, 64, { w: 2.5 }) + `<path d="M120,57 L208,57 A7,7 0 0 1 215,64 L215,110" fill="none" stroke="#000" stroke-width="1.5"/>` +
      `<circle cx="208" cy="64" r="7" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="208" cy="64" r="1.3" fill="#000"/>` + boxR(200, 110, 30, 28, "m₂"), 260, 170);
    const setup = [S.setup([
        ["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "1") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
          [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "2") + "g"]], { note: "Hanging mass (+ down)" }), ""]) + `<p class="small">Positive turns around the pulley: toward the pulley for the cart, down for the hanging mass.</p>`],
        ["Split", "No angled forces, so there is nothing to split."],
        ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= m_2 g + \\cancel{F_T} - \\cancel{F_T} = (m_1 + m_2)a`, `\\text{Cart: } \\Sigma F_x &= F_T = m_1 a`, `\\text{Hanging: } \\Sigma F_y &= m_2 g - F_T = m_2 a`])],
        ["Plan", "Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object."],
      ]),
      S.part(0, "Derive"),
      S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"),
      S.lines([`m_2 g &= (m_1 + m_2)a`, `a &= \\dfrac{m_2 g}{m_1 + m_2}`])];
    if (ten) return {
      title: "Derive: cart and hanging mass",
      intro, diagram,
      parts: [expr("Derive an expression for the tension in the string ($F_T$) in terms of $m_1$, $m_2$, and $g$", "F_T", "\\dfrac{m_1 m_2 g}{m_1 + m_2}", [V.m1, V.m2, V.g], x => x["m_1"] * x["m_2"] * x.g / (x["m_1"] + x["m_2"])),
        num("Solve for the tension in the string", "F_T", U.N, T),
        choice("Use your expression from (a): compared with the weight of the hanging mass, the tension is", ["Smaller", "The same", "Larger"], 0)],
      steps: [...setup, S.say("Use one object. Start from the cart's equation and substitute $a$:"),
        S.lines([`F_T &= m_1 a`, `F_T &= \\dfrac{m_1 m_2 g}{m_1 + m_2}`]),
        S.part(1, "Solve"),
        S.lines([`F_T &= \\dfrac{(${m1})(${m2})(9.8)}{${m1} + ${m2}} = ${q(T, U.N)}`]),
        S.part(2, "Compare"),
        S.say(`$F_T = m_2 g\\cdot\\dfrac{m_1}{m_1 + m_2}$, and the fraction is less than 1, so the tension ($${q(T, U.N)}$) is smaller than the weight ($${q(m2 * G, U.N)}$). The hanging mass speeds up downward, so the string pulls up with less than its weight.`)],
    };
    const a2 = which ? 2 * m2 * G / (m1 + 2 * m2) : m2 * G / (2 * m1 + m2);
    return {
      title: "Derive: cart and hanging mass",
      intro, diagram,
      parts: [expr("Derive an expression for the acceleration of the cart ($a$) in terms of $m_1$, $m_2$, and $g$", "a", "\\dfrac{m_2 g}{m_1 + m_2}", [V.m1, V.m2, V.g], x => x["m_2"] * x.g / (x["m_1"] + x["m_2"])),
        num("Solve for the acceleration", "a", U.ms2, a),
        which ? choice("Use your expression from (a): if the hanging mass doubles, the acceleration", ["Less than doubles", "Doubles", "More than doubles"], 0)
          : choice("Use your expression from (a): if the cart's mass doubles, the acceleration becomes", ["Less than half as large", "Half as large", "More than half as large"], 2)],
      steps: [...setup, S.part(1, "Solve"), S.lines([`a &= \\dfrac{(${m2})(9.8)}{${m1} + ${m2}} = ${q(a, U.ms2)}`]),
        S.part(2, which ? "Hanging mass doubles" : "Cart's mass doubles"),
        which ? S.say(`The top doubles, but the bottom grows too, so $a$ less than doubles: $${q(a2, U.ms2)}$.`)
          : S.say(`Only part of the bottom doubles, so the bottom grows by less than 2 times and $a$ is more than half as large: $${q(a2, U.ms2)}$.`)],
    };
  }

  // ---------- 5. Horizontal launch (2.7-2.8) ----------
  function deriveHoriz() {
    const [who, hr, vr] = pick([["A marble rolls off a lab table", [0.85, 1.0], [0.5, 2]], ["Mrs. Luksic's softball rolls off the edge of the bleachers", [1.5, 3.5], [1, 3]],
      ["Mr. Lehman rides a bike off a loading dock", [1.0, 1.5], [2, 6]]]);
    const h = rnd(hr[0], hr[1], 2), v = rnd(vr[0], vr[1], 1), t = Math.sqrt(2 * h / G), x = v * t;
    const vary = pick(["v", "h"]), k = vary === "v" ? pick([2, 3]) : pick([4, 9]);
    return {
      title: "Derive: horizontal launch",
      intro: `${who} at $v_i = ${v}\\text{ m/s}$, a height $h = ${h}\\text{ m}$ above the floor.`,
      diagram: svg(boxR(10, 50, 90, 90, "") + ln(10, 140, 250, 140, { w: 2 }) + `<circle cx="96" cy="44" r="6" fill="#888"/>` + ln(104, 36, 140, 36, { c: B, ar: 1 }) + tx(125, 28, `${v} m/s`, { c: B, s: 11 }) +
        `<path d="M100,44 Q150,44 195,138" fill="none" stroke="#888" stroke-dasharray="4 3"/>` + ln(108, 140, 108, 50, { w: 1 }) + tx(118, 100, "h", { i: 1, a: "start" }) + ln(100, 158, 195, 158, { w: 1 }) + tx(148, 170, "x = ?", { i: 1, s: 11 }), 260, 175),
      parts: [expr("Derive an expression for the horizontal distance it travels before it lands ($x$) in terms of $v_i$, $h$, and $g$", "x", "v_i\\sqrt{\\dfrac{2h}{g}}", [V.v, V.h, V.g], x => x["v_i"] * Math.sqrt(2 * x.h / x.g)),
        num("Solve for the horizontal distance", "x", U.m, x),
        choice(`Use your expression from (a): if the ${vary === "v" ? "launch speed" : "height"} is multiplied by ${k}, the distance is multiplied by`,
          vary === "v" ? (k === 2 ? ["2", "4", "$\\sqrt{2}$"] : ["3", "9", "$\\sqrt{3}$"]) : (k === 4 ? ["2", "4", "16"] : ["3", "9", "81"]), 0)],
      steps: [S.setup([
          ["Set up", "Origin on the floor below the edge, up is +. It leaves horizontally, so $v_{iy} = 0$."],
          ["Split, then fill the table", S.say("Nothing to split. Fill the table with symbols:") + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", "v_i", "q"], ["a_x", "0", "a"]],
            [["y_i", "h", "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-g", "a"]], ["?", ""])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The x-world needs that $t$ for the distance."],
          ["Kinematic equations", S.lines([`\\text{x-world: } x_f = v_{ix}t + x_i`, `\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`])],
        ]),
        S.part(0, "Derive"),
        S.say("Start from the y-world position equation. $v_{iy} = 0$, $y_i = h$, $y_f = 0$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = -\\tfrac{1}{2}gt^2 + h`, `t = \\sqrt{\\dfrac{2h}{g}}`]),
        S.say("Now use the x-world equation. No horizontal acceleration, so the speed stays $v_i$:"),
        S.lines([`x = v_i t`, `x = v_i\\sqrt{\\dfrac{2h}{g}}`]),
        S.part(1, "Solve"),
        S.lines([`x = (${v})\\sqrt{\\dfrac{2(${h})}{9.8}}`, `x = ${q(x, U.m)}`]),
        S.part(2, vary === "v" ? `Speed × ${k}` : `Height × ${k}`),
        vary === "v" ? S.say(`$v_i$ is to the first power, so the distance is multiplied by ${k}.`) : S.say(`$h$ is under a square root, so the distance is multiplied by $\\sqrt{${k}} = ${Math.sqrt(k)}$.`)],
    };
  }

  // ---------- 6. Angled launch on level ground (2.10-2.12) ----------
  function deriveAngled() {
    const v = rnd(10, 30), th = pick([20, 25, 30, 35, 40, 50, 55, 60]), s = Math.sin(th * D2R), c = Math.cos(th * D2R);
    const time = Math.random() < 0.4, T = 2 * v * s / G, R = 2 * v * v * s * c / G, k = pick([2, 3]);
    const who = pick(["Mr. Vincenzo tosses a basketball", "Mr. Madigan throws a baseball", "Mr. Graham chips a golf ball"]);
    return {
      title: "Derive: angled launch",
      intro: `${who} from ground level at $v_i = ${v}\\text{ m/s}$, $\\theta = ${th}^\\circ$ above the horizontal. It lands back at the same height.`,
      diagram: svg(ln(10, 140, 250, 140, { w: 2 }) + `<path d="M30,140 Q130,${140 - 180 * s} 230,140" fill="none" stroke="#888" stroke-dasharray="4 3"/>` + ln(30, 140, 30 + 60 * c, 140 - 60 * s, { c: B, ar: 1, w: 2 }) +
        tx(40 + 60 * c, 132 - 60 * s, `${v} m/s`, { c: B, s: 11, a: "start" }) + ln(30, 140, 90, 140, { d: 1, w: 1 }) + tx(70, 134, `${th}°`, { s: 11 }), 260, 160),
      parts: [time ? expr("Derive an expression for the time in the air ($t$) in terms of $v_i$, $\\theta$, and $g$", "t", "\\dfrac{2v_i\\sin\\theta}{g}", [V.v, V.th, V.g], x => 2 * x["v_i"] * Math.sin(x["θ"]) / x.g)
        : expr("Derive an expression for the horizontal range ($R$) in terms of $v_i$, $\\theta$, and $g$", "R", "\\dfrac{2v_i^2\\sin\\theta\\cos\\theta}{g}", [V.v, V.th, V.g], x => 2 * x["v_i"] * x["v_i"] * Math.sin(x["θ"]) * Math.cos(x["θ"]) / x.g),
        time ? num("Solve for the time in the air", "t", U.s, T) : num("Solve for the range", "R", U.m, R),
        choice(`Use your expression from (a): if the launch speed is multiplied by ${k} (same angle), the ${time ? "time" : "range"} is multiplied by`, k === 2 ? ["2", "4", "$\\sqrt{2}$"] : ["3", "9", "$\\sqrt{3}$"], time ? 0 : 1)],
      steps: [S.setup([
          ["Set up", "Origin at the launch point, up and forward are +. It lands at the same height, so $y_i = y_f = 0$."],
          ["Split, then fill the table", S.lines([`v_{ix} = v_i\\cos\\theta`, `v_{iy} = v_i\\sin\\theta`]) + xyTable(
            [["x_i", "0", "q"], ["x_f", time ? "" : "?", time ? "" : "g"], ["v_{ix}", "v_i\\cos\\theta", "q"], ["a_x", "0", "a"]],
            [["y_i", "0", "q"], ["y_f", "0", "q"], ["v_{iy}", "v_i\\sin\\theta", "q"], ["a_y", "-g", "a"]], time ? ["?", "g"] : ["?", ""])],
          ["Plan", `Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$.${time ? "" : " The x-world needs that $t$ for the range."}`],
          ["Kinematic equations", S.lines([`\\text{x-world: } x_f = v_{ix}t + x_i`, `\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`])],
        ]),
        S.part(0, "Derive"),
        S.say("Start from the y-world position equation with $y_i = y_f = 0$, then factor out $t$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = -\\tfrac{1}{2}gt^2 + (v_i\\sin\\theta)t`, `t = \\dfrac{2v_i\\sin\\theta}{g}`]),
        ...(time ? [] : [S.say("Now use the x-world equation. No horizontal acceleration:"), S.lines([`R = v_{ix}t`, `R = (v_i\\cos\\theta)\\left(\\dfrac{2v_i\\sin\\theta}{g}\\right)`, `R = \\dfrac{2v_i^2\\sin\\theta\\cos\\theta}{g}`])]),
        S.part(1, "Solve"),
        time ? S.lines([`t = \\dfrac{2(${v})\\sin ${th}^\\circ}{9.8}`, `t = ${q(T, U.s)}`]) : S.lines([`R = \\dfrac{2(${v})^2\\sin ${th}^\\circ\\cos ${th}^\\circ}{9.8}`, `R = ${q(R, U.m)}`]),
        S.part(2, `Speed × ${k}`),
        time ? S.say(`$v_i$ is to the first power, so the time is multiplied by ${k}.`) : S.say(`$v_i$ is squared, so the range is multiplied by $${k}^2 = ${k * k}$.`)],
    };
  }

  Object.assign(window.PRACTICE, {
    derivePull: { name: "Derive an Expression: Angled Pull", gen: derivePull },
    deriveLift: { name: "Derive an Expression: Lifting with a Cable", gen: deriveLift },
    deriveRamp: { name: "Derive an Expression: Shoved up a Rough Ramp", gen: deriveRamp },
    deriveCart: { name: "Derive an Expression: Cart and Hanging Mass", gen: deriveCart },
    deriveHoriz: { name: "Derive an Expression: Horizontal Launch Distance", gen: deriveHoriz },
    deriveAngled: { name: "Derive an Expression: Angled Launch", gen: deriveAngled },
  });
})();
