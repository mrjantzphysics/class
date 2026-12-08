// Unit 0 (honors Math Skills / general Physics Skills) practice generators. Loaded after practice.js.
// Topics from the 26-27 Unit 0 tests and practice packets: solving for a variable, systems of equations,
// right-triangle trig, Desmos linear fits (slope/intercept meaning + units, predictions), proportional
// reasoning, metric conversions, scientific notation, sig figs.
(function () {
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer, extra = {}) => ({ type: "choice", ask, options, answer, ...extra });
  const lines = arr => window.SOL.eqs(arr), S = window.SOL;
  const T = s => `\\text{ ${s}}`;
  const q = (v, u) => `${sf(v)}${u}`;
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // options: right answer first in `opts`; returns a choice part with the order shuffled
  const mc = (ask, opts, extra) => { const s = shuffle(opts.map((o, k) => [o, k])); return choice(ask, s.map(x => x[0]), s.findIndex(x => x[1] === 0), extra); };
  const DEG = Math.PI / 180;

  // ---------- small diagrams ----------
  const svg = (body, w = 280, h = 185) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ah0" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.i ? ' font-style="italic"' : ""}${o.c ? ` fill="${o.c}"` : ""} font-size="${o.s || 13}">${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.ar ? ' marker-end="url(#ah0)"' : ""}/>`;
  // right triangle: angle θ at the bottom left, right angle at the bottom right. labels: {adj, opp, hyp, th}
  function tri(adjLen, oppLen, L) {
    let w = 190, h = w * oppLen / adjLen;
    if (h > 130) { w = Math.max(110, w * 130 / h); h = 130; }
    const x0 = 40, y0 = 155, x1 = x0 + w, y1 = y0 - h;
    const r = 26, th = Math.atan2(h, w);
    const arc = `<path d="M${x0 + r},${y0} A${r},${r} 0 0 0 ${x0 + r * Math.cos(th)},${y0 - r * Math.sin(th)}" fill="none" stroke="#000" stroke-width="1.2"/>`;
    const nx = -Math.sin(th), ny = -Math.cos(th);   // outward normal of the hypotenuse (up-left)
    return svg(`<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="#f6f1e6" stroke="#000" stroke-width="2"/>` +
      `<polyline points="${x1 - 12},${y0} ${x1 - 12},${y0 - 12} ${x1},${y0 - 12}" fill="none" stroke="#000" stroke-width="1.2"/>` + arc +
      tx(x0 + (r + 8) * Math.cos(th / 2), y0 - (r + 8) * Math.sin(th / 2) + 4, L.th, { a: "start", s: 12 }) +
      tx((x0 + x1) / 2, y0 + 20, L.adj, { c: "#1a4fb0" }) + tx(x1 + 8, (y0 + y1) / 2 + 4, L.opp, { a: "start", c: "#1a4fb0" }) +
      tx((x0 + x1) / 2 + nx * 16, (y0 + y1) / 2 + ny * 16 + 4, L.hyp, { a: "end", c: "#1a4fb0" }));
  }
  // scatter plot of data points [[x, y], ...]
  function scatter(pts, xl, yl) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const xMax = Math.max(...xs) * 1.1, yMax = Math.max(...ys) * 1.15;
    const ox = 50, oy = 150, W = 200, H = 125, X = x => ox + x / xMax * W, Y = y => oy - y / yMax * H;
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(k => k * p).find(s => v / s <= 5); };
    const ys0 = nice(yMax), xs0 = nice(xMax);
    let g = "";
    for (let y = ys0; y <= yMax; y += ys0) g += ln(ox, Y(y), ox + W, Y(y), { w: 0.6, c: "#ccc" }) + tx(ox - 5, Y(y) + 4, +y.toFixed(3) + "", { a: "end", s: 10 });
    for (let x = xs0; x <= xMax; x += xs0) g += ln(X(x), oy, X(x), oy - H, { w: 0.6, c: "#ccc" }) + tx(X(x), oy + 13, +x.toFixed(3) + "", { s: 10 });
    return svg(g + ln(ox, oy, ox + W + 10, oy, { w: 1.2, ar: 1 }) + ln(ox, oy, ox, oy - H - 12, { w: 1.2, ar: 1 }) + tx(ox, oy + 13, 0, { s: 10 }) +
      pts.map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" fill="#1a4fb0"/>`).join("") +
      tx(ox + W + 8, oy + 26, xl, { a: "end", s: 11 }) + tx(ox + 4, 12, yl, { a: "start", s: 11 }), 280, 185);
  }

  // ---------- solving for a variable ----------
  // each: equation, goal, right answer + 3 wrong (TeX), and a numeric case
  const BANK = [
    () => { const vi = rnd(2, 8), vf = vi + rnd(4, 15), t = rnd(2, 6, 1); return {
      ctx: `Mr. Lehman's motorcycle speeds up from $v_i = ${vi}${T("m/s")}$ to $v_f = ${vf}${T("m/s")}$ in $t = ${t}${T("s")}$.`,
      eq: "v_f = at + v_i", goal: "a", right: "\\dfrac{v_f - v_i}{t}", wrong: ["\\dfrac{v_f + v_i}{t}", "(v_f - v_i)\\,t", "\\dfrac{t}{v_f - v_i}"],
      steps: ["v_f &= at + v_i", "v_f - v_i &= at \\quad \\text{(subtract } v_i\\text{)}", "a &= \\dfrac{v_f - v_i}{t} \\quad \\text{(divide by } t\\text{)}"],
      plug: `\\dfrac{${vf} - ${vi}}{${t}}`, value: (vf - vi) / t, unit: T("m/s") + "^2" }; },
    () => { const vi = rnd(10, 25), a = -rnd(2, 6, 1); return {
      ctx: `Mrs. McCarthy's car is moving at $v_i = ${vi}${T("m/s")}$ and brakes with $a = ${a}${T("m/s")}^2$ until it stops ($v_f = 0$).`,
      eq: "v_f = at + v_i", goal: "t", right: "\\dfrac{v_f - v_i}{a}", wrong: ["\\dfrac{v_f + v_i}{a}", "a(v_f - v_i)", "\\dfrac{a}{v_f - v_i}"],
      steps: ["v_f &= at + v_i", "v_f - v_i &= at", "t &= \\dfrac{v_f - v_i}{a}"],
      plug: `\\dfrac{0 - ${vi}}{${a}}`, value: -vi / a, unit: T("s") }; },
    () => { const m = rnd(40, 90), KE = rnd(500, 4000, -1); return {
      ctx: `Mrs. Gordon (mass $m = ${m}${T("kg")}$) runs with kinetic energy $KE = ${KE}${T("J")}$.`,
      eq: "KE = \\tfrac{1}{2}mv^2", goal: "v", right: "\\sqrt{\\dfrac{2KE}{m}}", wrong: ["\\dfrac{2KE}{m}", "\\sqrt{\\dfrac{KE}{2m}}", "\\sqrt{2KE\\,m}"],
      steps: ["KE &= \\tfrac{1}{2}mv^2", "2KE &= mv^2 \\quad \\text{(multiply by 2)}", "\\dfrac{2KE}{m} &= v^2 \\quad \\text{(divide by } m\\text{)}", "v &= \\sqrt{\\dfrac{2KE}{m}} \\quad \\text{(square root)}"],
      plug: `\\sqrt{\\dfrac{2(${KE})}{${m}}}`, value: Math.sqrt(2 * KE / m), unit: T("m/s") }; },
    () => { const vi = rnd(0, 6), vf = vi + rnd(5, 20), xi = 0, xf = rnd(10, 60); return {
      ctx: `A cart speeds up from $v_i = ${vi}${T("m/s")}$ to $v_f = ${vf}${T("m/s")}$ while moving from $x_i = 0$ to $x_f = ${xf}${T("m")}$.`,
      eq: "v_f^2 = v_i^2 + 2a(x_f - x_i)", goal: "a", right: "\\dfrac{v_f^2 - v_i^2}{2(x_f - x_i)}", wrong: ["\\dfrac{v_f^2 + v_i^2}{2(x_f - x_i)}", "\\dfrac{(v_f - v_i)^2}{2(x_f - x_i)}", "\\dfrac{2(x_f - x_i)}{v_f^2 - v_i^2}"],
      steps: ["v_f^2 &= v_i^2 + 2a(x_f - x_i)", "v_f^2 - v_i^2 &= 2a(x_f - x_i)", "a &= \\dfrac{v_f^2 - v_i^2}{2(x_f - x_i)}"],
      plug: `\\dfrac{${vf}^2 - ${vi}^2}{2(${xf} - 0)}`, value: (vf * vf - vi * vi) / (2 * (xf - xi)), unit: T("m/s") + "^2" }; },
    () => { const a = rnd(1.5, 6, 1), d = rnd(5, 40); return {
      ctx: `A cart starts from rest at $x_i = 0$ and speeds up at $a = ${a}${T("m/s")}^2$ until $x_f = ${d}${T("m")}$.`,
      eq: "x_f = \\tfrac{1}{2}at^2 + x_i", goal: "t", right: "\\sqrt{\\dfrac{2(x_f - x_i)}{a}}", wrong: ["\\dfrac{2(x_f - x_i)}{a}", "\\sqrt{\\dfrac{x_f - x_i}{2a}}", "\\sqrt{2a(x_f - x_i)}"],
      steps: ["x_f &= \\tfrac{1}{2}at^2 + x_i", "x_f - x_i &= \\tfrac{1}{2}at^2", "2(x_f - x_i) &= at^2", "t &= \\sqrt{\\dfrac{2(x_f - x_i)}{a}}"],
      plug: `\\sqrt{\\dfrac{2(${d} - 0)}{${a}}}`, value: Math.sqrt(2 * d / a), unit: T("s") }; },
    () => { const m = rnd(2, 12, 1), F = rnd(10, 80), t = rnd(0.1, 0.8, 2), vi = rnd(0, 4); return {
      ctx: `Mrs. Luksic pushes a cart of softballs ($m = ${m}${T("kg")}$, moving at $v_i = ${vi}${T("m/s")}$) with $F = ${F}${T("N")}$ for $t = ${t}${T("s")}$.`,
      eq: "Ft = m(v_f - v_i)", goal: "v_f", right: "\\dfrac{Ft}{m} + v_i", wrong: ["\\dfrac{Ft}{m} - v_i", "\\dfrac{Ft + v_i}{m}", "Ftm + v_i"],
      steps: ["Ft &= m(v_f - v_i)", "\\dfrac{Ft}{m} &= v_f - v_i \\quad \\text{(divide by } m\\text{)}", "v_f &= \\dfrac{Ft}{m} + v_i \\quad \\text{(add } v_i\\text{)}"],
      plug: `\\dfrac{(${F})(${t})}{${m}} + ${vi}`, value: F * t / m + vi, unit: T("m/s") }; },
    () => { const r = rnd(0.2, 0.9, 2), th = rnd(30, 90), tau = rnd(10, 60); return {
      ctx: `Mr. Graham tightens a bolt with a wrench. He pushes at $r = ${r}${T("m")}$ from the bolt at $\\theta = ${th}^\\circ$, making a torque $\\tau = ${tau}${T("N·m")}$.`,
      eq: "\\tau = rF\\sin\\theta", goal: "F", right: "\\dfrac{\\tau}{r\\sin\\theta}", wrong: ["\\tau\\, r\\sin\\theta", "\\dfrac{r\\sin\\theta}{\\tau}", "\\dfrac{\\tau\\sin\\theta}{r}"],
      steps: ["\\tau &= rF\\sin\\theta", "F &= \\dfrac{\\tau}{r\\sin\\theta} \\quad \\text{(divide by } r\\sin\\theta\\text{)}"],
      plug: `\\dfrac{${tau}}{(${r})\\sin ${th}^\\circ}`, value: tau / (r * Math.sin(th * DEG)), unit: T("N") }; },
    () => { const m = rnd(10, 40), a = rnd(0.5, 2.5, 1), FT = Math.round(m * (a + rnd(0.15, 0.5, 2) * 9.8)); return {
      ctx: `Mr. White pulls a $m = ${m}${T("kg")}$ sled with a horizontal rope, $F_T = ${FT}${T("N")}$. The sled speeds up at $a = ${a}${T("m/s")}^2$. Use $g = 9.8${T("m/s")}^2$.`,
      eq: "F_T - \\mu_k mg = ma", goal: "\\mu_k", right: "\\dfrac{F_T - ma}{mg}", wrong: ["\\dfrac{F_T + ma}{mg}", "\\dfrac{ma - F_T}{mg}", "\\dfrac{F_T - ma}{m}"],
      steps: ["F_T - \\mu_k mg &= ma", "F_T - ma &= \\mu_k mg \\quad \\text{(move the terms)}", "\\mu_k &= \\dfrac{F_T - ma}{mg}"],
      plug: `\\dfrac{${FT} - (${m})(${a})}{(${m})(9.8)}`, value: (FT - m * a) / (m * 9.8), unit: "" }; },
    () => { const m = rnd(0.5, 5, 1), h = rnd(1, 20, 1), PE = m * 9.8 * h; return {
      ctx: `Mrs. Kraus lifts a $m = ${m}${T("kg")}$ medicine ball, giving it $PE = ${sf(PE)}${T("J")}$ of gravitational energy. Use $g = 9.8${T("m/s")}^2$.`,
      eq: "PE = mgh", goal: "h", right: "\\dfrac{PE}{mg}", wrong: ["PE\\,mg", "\\dfrac{mg}{PE}", "\\dfrac{PE\\,g}{m}"],
      steps: ["PE &= mgh", "h &= \\dfrac{PE}{mg} \\quad \\text{(divide by } mg\\text{)}"],
      plug: `\\dfrac{${sf(PE)}}{(${m})(9.8)}`, value: +sf(PE) / (m * 9.8), unit: T("m") }; },
  ];
  const GN = { a: "a", t: "t", v: "v", v_f: "v_f", F: "F", "\\mu_k": "μ_k", h: "h" };
  function solveFor() {
    const p = pick(BANK)();
    const opts = [p.right, ...p.wrong].map(o => `$${p.goal} = ${o}$`);
    return {
      title: "Solving for a variable",
      intro: `${p.ctx} Start from $${p.eq}$.`,
      parts: [mc(`Expression solved for ${GN[p.goal]}`, opts, { math: true }), num(`Calculate ${GN[p.goal]}`, p.goal, p.unit, p.value)],
      steps: [`<b>Get the goal alone.</b> Undo each operation on both sides, the last one done first.`, lines(p.steps),
        `<b>Substitute.</b>`, lines([`${p.goal} &= ${p.plug} = ${q(p.value, p.unit)}`])],
    };
  }

  // ---------- systems of equations (honors) ----------
  function solveSystem() {
    if (Math.random() < 0.5) {
      const m = rnd(15, 60), mu = rnd(0.15, 0.5, 2), FT = Math.round(mu * m * 9.8 * rnd(1.3, 2.2, 2)), FN = m * 9.8, Ff = mu * FN, a = (FT - Ff) / m;
      return {
        title: "Systems of equations",
        intro: `Mrs. Codding pulls a $${m}${T("kg")}$ crate across the floor with a horizontal rope. The three equations below describe the crate. Use $g = 9.8${T("m/s")}^2$, $F_T = ${FT}${T("N")}$, and $\\mu_k = ${mu}$.
          $$F_N = mg \\qquad F_f = \\mu_k F_N \\qquad F_T - F_f = ma$$`,
        parts: [num("Normal force", "F_N", T("N"), FN), num("Friction force", "F_f", T("N"), Ff), num("Acceleration", "a", T("m/s") + "^2", a)],
        steps: [`<b>Plan.</b> Each equation has one unknown once the one before it is solved. Work down the chain.`,
          lines([`F_N &= mg = (${m})(9.8) = ${q(FN, T("N"))}`, `F_f &= \\mu_k F_N = (${mu})(${sf(FN)}) = ${q(Ff, T("N"))}`]),
          `<b>Or substitute first</b> to get one equation for $a$:`,
          lines([`F_T - \\mu_k mg &= ma`, `a &= \\dfrac{F_T - \\mu_k mg}{m} = \\dfrac{${FT} - (${mu})(${m})(9.8)}{${m}} = ${q(a, T("m/s") + "^2")}`])],
      };
    }
    let m1 = rnd(1, 5, 1), m2 = rnd(1, 5, 1);
    if (Math.abs(m2 - m1) < 0.5) m2 = m1 + rnd(0.5, 2, 1);
    const big = Math.max(m1, m2), small = Math.min(m1, m2), a = (big - small) * 9.8 / (big + small), FTv = small * (9.8 + a);
    return {
      title: "Systems of equations",
      intro: `Two masses hang over a pulley: $m_1 = ${small}${T("kg")}$ rises and $m_2 = ${big}${T("kg")}$ falls. The two equations below (one per mass, up positive for $m_1$, down positive for $m_2$) share the unknowns $F_T$ and $a$. Use $g = 9.8${T("m/s")}^2$.
        $$F_T - m_1 g = m_1 a \\qquad m_2 g - F_T = m_2 a$$`,
      parts: [num("Acceleration", "a", T("m/s") + "^2", a), num("Tension in the string", "F_T", T("N"), FTv)],
      steps: [`<b>Plan.</b> Add the two equations. $F_T$ cancels, leaving one equation with one unknown.`,
        lines([`(F_T - m_1 g) + (m_2 g - F_T) &= m_1 a + m_2 a`, `m_2 g - m_1 g &= (m_1 + m_2)a`, `a &= \\dfrac{(m_2 - m_1)g}{m_1 + m_2} = \\dfrac{(${big} - ${small})(9.8)}{${small} + ${big}} = ${q(a, T("m/s") + "^2")}`]),
        `<b>Back to the first equation</b> for $F_T$:`,
        lines([`F_T &= m_1 g + m_1 a = m_1(g + a)`, `F_T &= (${small})(9.8 + ${sf(a)}) = ${q(FTv, T("N"))}`]),
        `<b>Check</b> with the second equation: $F_T = m_2(g - a) = (${big})(9.8 - ${sf(a)}) = ${q(big * (9.8 - a), T("N"))}$.`],
    };
  }

  // ---------- right-triangle trig ----------
  const TRI = [
    ["Mr. Jantz leans a ladder against a wall.", "ladder", "height up the wall", "distance from the wall"],
    ["Mrs. McCarthy designs a wheelchair ramp.", "ramp", "rise", "run"],
    ["Margot flies a kite on a taut string.", "string", "height of the kite", "horizontal distance"],
    ["Mr. Peck's dog leash makes an angle with the ground.", "leash", "height of his hand", "horizontal distance to the dog"],
  ];
  function trigSides() {
    const [ctx, hn, on, an] = pick(TRI), th = rnd(15, 70), mode = pick(["hyp", "hyp", "adj"]);
    if (mode === "hyp") {
      const h = rnd(3, 20, 1), o = h * Math.sin(th * DEG), a = h * Math.cos(th * DEG);
      return {
        title: "Right-triangle trig: sides",
        intro: `${ctx} The ${hn} (hypotenuse) is $${h}${T("m")}$ long and makes $\\theta = ${th}^\\circ$ with the ground.`,
        parts: [num(`The ${on} (opposite side)`, "\\text{opp}", T("m"), o), num(`The ${an} (adjacent side)`, "\\text{adj}", T("m"), a)],
        diagram: tri(a, o, { adj: "adj = ?", opp: "opp = ?", hyp: `${h} m`, th: `${th}°` }),
        steps: [`<b>SOH CAH TOA.</b> The hypotenuse is known, so use sine for the opposite side and cosine for the adjacent side.`,
          lines([`\\sin\\theta &= \\dfrac{\\text{opp}}{\\text{hyp}}`, `\\text{opp} &= \\text{hyp}\\,\\sin\\theta = (${h})\\sin ${th}^\\circ = ${q(o, T("m"))}`,
            `\\cos\\theta &= \\dfrac{\\text{adj}}{\\text{hyp}}`, `\\text{adj} &= \\text{hyp}\\,\\cos\\theta = (${h})\\cos ${th}^\\circ = ${q(a, T("m"))}`]),
          `<b>Check.</b> $\\sqrt{(${sf(o)})^2 + (${sf(a)})^2} = ${sf(Math.hypot(o, a))}\\text{ m}$, the hypotenuse. Calculator in degree mode.`],
      };
    }
    const a = rnd(2, 15, 1), o = a * Math.tan(th * DEG), h = a / Math.cos(th * DEG);
    return {
      title: "Right-triangle trig: sides",
      intro: `${ctx} The ${an} (adjacent side) is $${a}${T("m")}$ and the ${hn} makes $\\theta = ${th}^\\circ$ with the ground.`,
      parts: [num(`The ${on} (opposite side)`, "\\text{opp}", T("m"), o), num(`Length of the ${hn} (hypotenuse)`, "\\text{hyp}", T("m"), h)],
      diagram: tri(a, o, { adj: `${a} m`, opp: "opp = ?", hyp: "hyp = ?", th: `${th}°` }),
      steps: [`<b>SOH CAH TOA.</b> The adjacent side is known. Tangent links it to the opposite side, cosine links it to the hypotenuse.`,
        lines([`\\tan\\theta &= \\dfrac{\\text{opp}}{\\text{adj}}`, `\\text{opp} &= \\text{adj}\\,\\tan\\theta = (${a})\\tan ${th}^\\circ = ${q(o, T("m"))}`,
          `\\cos\\theta &= \\dfrac{\\text{adj}}{\\text{hyp}}`, `\\text{hyp} &= \\dfrac{\\text{adj}}{\\cos\\theta} = \\dfrac{${a}}{\\cos ${th}^\\circ} = ${q(h, T("m"))}`]),
        `<b>Check.</b> The hypotenuse is the longest side.`],
    };
  }
  function trigAngle() {
    const [ctx, hn, on, an] = pick(TRI), mode = pick(["legs", "legs", "oh"]);
    if (mode === "legs") {
      const o = rnd(2, 12, 1), a = rnd(2, 12, 1), th = Math.atan(o / a) / DEG, h = Math.hypot(o, a);
      return {
        title: "Right-triangle trig: angles",
        intro: `${ctx} The ${on} is $${o}${T("m")}$ and the ${an} is $${a}${T("m")}$.`,
        parts: [num(`Angle between the ${hn} and the ground`, "\\theta", "^\\circ", th, { abs: 0.3 }), num(`Length of the ${hn} (hypotenuse)`, "\\text{hyp}", T("m"), h)],
        diagram: tri(a, o, { adj: `${a} m`, opp: `${o} m`, hyp: "hyp = ?", th: "θ = ?" }),
        steps: [`<b>Two legs known.</b> Tangent uses opposite and adjacent. Undo tangent with $\\tan^{-1}$.`,
          lines([`\\tan\\theta &= \\dfrac{\\text{opp}}{\\text{adj}}`, `\\theta &= \\tan^{-1}\\left(\\dfrac{${o}}{${a}}\\right) = ${sf(th)}^\\circ`]),
          `<b>Hypotenuse</b> from the Pythagorean theorem:`,
          lines([`\\text{hyp} &= \\sqrt{\\text{opp}^2 + \\text{adj}^2} = \\sqrt{(${o})^2 + (${a})^2} = ${q(h, T("m"))}`])],
      };
    }
    const h = rnd(6, 20, 1), o = rnd(1.5, h * 0.9, 1), th = Math.asin(o / h) / DEG, a = Math.sqrt(h * h - o * o);
    return {
      title: "Right-triangle trig: angles",
      intro: `${ctx} The ${hn} is $${h}${T("m")}$ long and the ${on} is $${o}${T("m")}$.`,
      parts: [num(`Angle between the ${hn} and the ground`, "\\theta", "^\\circ", th, { abs: 0.3 }), num(`The ${an} (adjacent side)`, "\\text{adj}", T("m"), a)],
      diagram: tri(a, o, { adj: "adj = ?", opp: `${o} m`, hyp: `${h} m`, th: "θ = ?" }),
      steps: [`<b>Opposite and hypotenuse known.</b> That is sine. Undo it with $\\sin^{-1}$.`,
        lines([`\\sin\\theta &= \\dfrac{\\text{opp}}{\\text{hyp}}`, `\\theta &= \\sin^{-1}\\left(\\dfrac{${o}}{${h}}\\right) = ${sf(th)}^\\circ`]),
        lines([`\\text{adj} &= \\sqrt{\\text{hyp}^2 - \\text{opp}^2} = \\sqrt{(${h})^2 - (${o})^2} = ${q(a, T("m"))}`])],
    };
  }

  // ---------- graphs and Desmos: linear fit ----------
  const FITS = [
    { ctx: "Mr. Graham's golf cart rolls at a steady speed. A motion sensor records its position.", x: "t", xu: "s", xl: "t (s)", y: "x", yu: "m", yl: "x (m)",
      m: () => rnd(1.5, 6, 1), b: () => rnd(2, 15), xs: [1, 2, 3, 4, 5],
      unit: "m/s", units: ["m/s", "m", "s/m", "m·s"], mean: "The cart's velocity", means: ["The cart's velocity", "The cart's starting position", "The time the cart started", "The cart's acceleration"],
      bmean: "The cart's position at t = 0", bwrong: ["The cart's velocity", "The time the cart started", "The cart's acceleration"] },
    { ctx: "Mrs. Gordon's sprinter speeds up steadily. A radar gun records her velocity.", x: "t", xu: "s", xl: "t (s)", y: "v", yu: "m/s", yl: "v (m/s)",
      m: () => rnd(0.8, 3, 1), b: () => rnd(1, 4, 1), xs: [0.5, 1, 1.5, 2, 2.5, 3],
      unit: "m/s²", units: ["m/s²", "m/s", "m", "s"], mean: "Her acceleration", means: ["Her acceleration", "Her starting velocity", "Her position", "How long she ran"],
      bmean: "Her velocity at t = 0", bwrong: ["Her acceleration", "Her position at t = 0", "How long she ran"] },
    { ctx: "Mrs. Codding drops marbles one at a time into a graduated cylinder on a balance and records the total mass.", x: "N", xu: "marbles", xl: "N (marbles)", y: "M", yu: "g", yl: "M (g)",
      m: () => rnd(4, 9, 1), b: () => rnd(60, 140), xs: [2, 4, 6, 8, 10],
      unit: "g/marble", units: ["g/marble", "g", "marbles/g", "g·marble"], mean: "The mass of one marble", means: ["The mass of one marble", "The mass of the empty cylinder", "The number of marbles", "The total mass"],
      bmean: "The mass of the cylinder with no marbles", bwrong: ["The mass of one marble", "The number of marbles", "The total mass of the marbles"] },
    { ctx: "Mr. Jantz pulls a Smart Cart with its force sensor several times. He records the pulling force and the cart's acceleration. Friction also acts on the cart.", x: "a", xu: "m/s²", xl: "a (m/s²)", y: "F", yu: "N", yl: "F (N)",
      m: () => rnd(0.4, 1.5, 2), b: () => rnd(0.2, 0.6, 2), xs: [0.5, 1, 1.5, 2, 2.5],
      unit: "kg", units: ["kg", "N", "m/s²", "N·m/s²"], mean: "The mass of the cart", means: ["The mass of the cart", "The friction force", "The cart's acceleration", "The cart's weight"],
      bmean: "The friction force (the pull needed before it speeds up)", bwrong: ["The mass of the cart", "The cart's acceleration", "The cart's weight"] },
  ];
  function graphFit() {
    const f = pick(FITS), m = f.m(), b = f.b();
    const dp = Math.max(0, 2 - Math.floor(Math.log10(m * f.xs[f.xs.length - 1] + b)));
    const pts = f.xs.map(x => [x, +(m * x + b + (Math.random() - 0.5) * 0.06 * m * f.xs[1]).toFixed(dp)]);
    const n = pts.length, sx = pts.reduce((s, p) => s + p[0], 0), sy = pts.reduce((s, p) => s + p[1], 0);
    const sxx = pts.reduce((s, p) => s + p[0] * p[0], 0), sxy = pts.reduce((s, p) => s + p[0] * p[1], 0);
    const M = (n * sxy - sx * sy) / (n * sxx - sx * sx), B = (sy - M * sx) / n;
    const xNew = +(f.xs[f.xs.length - 1] * pick([1.5, 2, 2.4])).toFixed(1), yNew = M * xNew + B;
    const yMax = Math.max(...pts.map(p => p[1]));
    const cellS = 'style="border:1px solid #999;padding:2px 7px;text-align:center"';
    const tbl = `<table style="border-collapse:collapse;font-size:14px;margin:6px auto 0"><tr><th ${cellS}><i>${f.x}</i> (${f.xu})</th>${pts.map(p => `<td ${cellS}>${p[0]}</td>`).join("")}</tr><tr><th ${cellS}><i>${f.y}</i> (${f.yu})</th>${pts.map(p => `<td ${cellS}>${p[1].toFixed(dp)}</td>`).join("")}</tr></table>`;
    return {
      title: "Graphs and Desmos: linear fit",
      intro: `${f.ctx} Enter the data in Desmos and fit a line, $${f.y}_1 \\sim m${f.x}_1 + b$.`,
      parts: [num("Slope of the best-fit line", "m", "", M, { tol: 0.03 }), num("Vertical intercept", "b", "", B, { abs: 0.03 * yMax, tol: 0.05 }),
        mc("Meaning of the slope", f.means), mc("Units of the slope", f.units),
        mc("Meaning of the vertical intercept", [f.bmean, ...f.bwrong]),
        num(`Predict ${f.y} when ${f.x} = ${xNew} ${f.xu}`, f.y, `\\text{ ${f.yu}}`, yNew, { tol: 0.03 })],
      diagram: scatter(pts, f.xl, f.yl) + tbl,
      steps: [`<b>Desmos.</b> Add a table, type the data, then on a new line type $${f.y}_1 \\sim m${f.x}_1 + b$. Desmos reports the best-fit values:`,
        lines([`m &= ${sf(M)}`, `b &= ${sf(B)}`]),
        `<b>Meaning.</b> Write the line with the real variables: $${f.y} = ${sf(M)}\\,${f.x} + ${sf(B)}$. The slope is rise over run, $\\dfrac{\\Delta ${f.y}}{\\Delta ${f.x}}$, so its units are <b>${f.unit}</b>. ${f.mean}. The intercept is the value of $${f.y}$ when $${f.x} = 0$: ${f.bmean.charAt(0).toLowerCase() + f.bmean.slice(1)}.`,
        `<b>Predict</b> by substituting into the line:`,
        lines([`${f.y} &= (${sf(M)})(${xNew}) + ${sf(B)} = ${sf(yNew)}\\text{ ${f.yu}}`])],
    };
  }

  // ---------- proportional reasoning (honors) ----------
  const PROP = [
    { eq: "a = \\dfrac{F_{\\text{net}}}{m}", y: "a", x: "m", xw: "the mass", yw: "the acceleration", p: -1, kind: "Inverse" },
    { eq: "a = \\dfrac{F_{\\text{net}}}{m}", y: "a", x: "F_{\\text{net}}", xw: "the net force", yw: "the acceleration", p: 1, kind: "Linear (direct)" },
    { eq: "KE = \\tfrac{1}{2}mv^2", y: "KE", x: "v", xw: "the speed", yw: "the kinetic energy", p: 2, kind: "Quadratic" },
    { eq: "x_f = \\tfrac{1}{2}at^2", y: "x_f", x: "t", xw: "the time (starting from rest)", yw: "the displacement", p: 2, kind: "Quadratic" },
    { eq: "t = \\sqrt{\\dfrac{2h}{g}}", y: "t", x: "h", xw: "the drop height", yw: "the fall time", p: 0.5, kind: "Square root" },
    { eq: "F_g = \\dfrac{Gm_1m_2}{r^2}", y: "F_g", x: "r", xw: "the distance between the objects", yw: "the gravitational force", p: -2, kind: "Inverse square" },
    { eq: "v_f^2 = 2ax_f", y: "x_f", x: "v_f", xw: "the final speed (starting from rest, same acceleration)", yw: "the stopping distance", p: 2, kind: "Quadratic" },
  ];
  const KINDS = ["Linear (direct)", "Inverse", "Quadratic", "Square root", "Inverse square"];
  const FR = k => ({ 0.5: "\\tfrac{1}{2}", 0.25: "\\tfrac{1}{4}", [1 / 3]: "\\tfrac{1}{3}", [1 / 9]: "\\tfrac{1}{9}", [1 / 16]: "\\tfrac{1}{16}" })[k] || sf(k);
  function propReason() {
    const P = pick(PROP);
    const k = P.p === 0.5 ? pick([4, 9, 0.25]) : pick([2, 3, 0.5, 4]);
    const kw = { 2: "doubles", 3: "triples", 0.5: "is cut in half", 4: "is multiplied by 4", 9: "is multiplied by 9", 0.25: "is cut to one-fourth" }[k];
    const f = Math.pow(k, P.p);
    const opts = shuffle(KINDS.filter(s => s !== P.kind)).slice(0, 3);
    return {
      title: "Proportional reasoning",
      intro: `Use $${P.eq}$. Everything else stays the same while ${P.xw} ($${P.x}$) ${kw}.`,
      parts: [mc(`Type of relationship between ${P.yw} and ${P.xw}`, [P.kind, ...opts]),
        num(`${P.yw.charAt(0).toUpperCase() + P.yw.slice(1)} is multiplied by`, "\\text{factor}", "", f, { tol: 0.01 })],
      steps: [`<b>Identify the power.</b> ${P.p === 1 ? `$${P.x}$ is to the first power on top: linear.` : P.p === -1 ? `$${P.x}$ is in the bottom: inverse.` : P.p === 2 ? `$${P.x}$ is squared on top: quadratic.` : P.p === -2 ? `$${P.x}$ is squared in the bottom: inverse square.` : `$${P.x}$ is under a square root: square root.`}`,
        `<b>Apply the change</b> to that power:`,
        lines([P.p === 0.5 ? `\\text{factor} &= \\sqrt{${FR(k)}} = ${FR(f)}` : `\\text{factor} &= (${FR(k)})^{${P.p}} = ${FR(f)}`]),
        `<b>Check.</b> ${f > 1 ? "The answer is bigger than 1, so " + P.yw + " increases." : "The answer is less than 1, so " + P.yw + " decreases."}`],
    };
  }

  // ---------- metric conversions (general) ----------
  const CONV = [
    { from: "km", to: "m", f: 1e3, lo: 0.5, hi: 40, dp: 2, ctx: "Mrs. Gordon's long run is" },
    { from: "cm", to: "m", f: 1e-2, lo: 5, hi: 900, dp: 0, ctx: "Mrs. Kraus's long jump is" },
    { from: "mm", to: "m", f: 1e-3, lo: 2, hi: 900, dp: 0, ctx: "The thickness of a textbook is" },
    { from: "g", to: "kg", f: 1e-3, lo: 50, hi: 5000, dp: 0, ctx: "Ivy's dog food bag has a mass of" },
    { from: "ms", to: "s", f: 1e-3, lo: 20, hi: 900, dp: 0, ctx: "A photogate measures a time of" },
    { from: "min", to: "s", f: 60, lo: 2, hi: 45, dp: 1, ctx: "Mr. Peck's run takes" },
    { from: "h", to: "s", f: 3600, lo: 0.5, hi: 6, dp: 1, ctx: "Mr. Lehman's road trip takes" },
    { from: "m", to: "cm", f: 100, lo: 0.2, hi: 4, dp: 2, ctx: "Mr. Vincenzo's vertical reach is" },
    { from: "km/h", to: "m/s", f: 1 / 3.6, lo: 20, hi: 120, dp: 0, ctx: "Mrs. McCarthy's car drives at" },
  ];
  const UNAME = { km: "\\text{km}", m: "\\text{m}", cm: "\\text{cm}", mm: "\\text{mm}", g: "\\text{g}", kg: "\\text{kg}", ms: "\\text{ms}", s: "\\text{s}", min: "\\text{min}", h: "\\text{h}", "km/h": "\\text{km/h}", "m/s": "\\text{m/s}" };
  function convFactor(c) {
    if (c.from === "km/h") return `\\left(\\dfrac{1000\\text{ m}}{1\\text{ km}}\\right)\\left(\\dfrac{1\\text{ h}}{3600\\text{ s}}\\right)`;
    const big = c.f >= 1, a = big ? c.from : c.to, b = big ? c.to : c.from, n = big ? c.f : Math.round(1 / c.f);
    return big ? `\\left(\\dfrac{${n}\\text{ ${b}}}{1\\text{ ${a}}}\\right)` : `\\left(\\dfrac{1\\text{ ${a}}}{${n}\\text{ ${b}}}\\right)`;
  }
  function metricConvert() {
    const cs = shuffle(CONV).slice(0, 2);
    const vals = cs.map(c => rnd(c.lo, c.hi, c.dp));
    return {
      title: "Unit conversions",
      intro: cs.map((c, k) => `(${"ab"[k]}) ${c.ctx} $${vals[k]}\\ ${UNAME[c.from]}$.`).join("<br>") + `<br>Convert each one. Set up the conversion factor so the old unit cancels.`,
      parts: cs.map((c, k) => num(`Convert to ${c.to}`, { s: "t", m: "d", cm: "d", kg: "m", "m/s": "v" }[c.to], `\\text{ ${c.to}}`, vals[k] * c.f, { tol: 0.01 })),
      steps: cs.flatMap((c, k) => [S.part(k, `Convert to ${c.to}`) + S.say(`Put ${c.from} on the bottom of the factor so it cancels.`),
        lines([`${vals[k]}\\text{ ${c.from}}\\;${convFactor(c)} &= ${sf(vals[k] * c.f)}\\text{ ${c.to}}`])]),
    };
  }

  // ---------- scientific notation (general) ----------
  function sci(x) { const e = Math.floor(Math.log10(Math.abs(x))); let c = x / Math.pow(10, e); if (Math.abs(c) >= 9.995) return [c / 10, e + 1]; return [c, e]; }
  function sciNotation() {
    const mode = pick(["write", "write", "mult", "div"]);
    if (mode === "write") {
      const e = pick([-6, -5, -4, -3, 3, 4, 5, 6, 7]), c = rnd(1.1, 9.9, 2), x = c * Math.pow(10, e);
      const s = e < 0 ? x.toFixed(-e + 2).replace(/0+$/, "") : Math.round(x).toLocaleString("en-US");
      return {
        title: "Scientific notation",
        intro: `Write $${s}$ in scientific notation, $C \\times 10^{n}$ with $1 \\le C < 10$.`,
        parts: [num("Coefficient", "C", "", c, { tol: 0.002 }), num("Power of ten", "n", "", e, { abs: 0.01 })],
        steps: [`<b>Move the decimal</b> until one nonzero digit is in front of it. Count the moves.`,
          `${e > 0 ? `The decimal moves ${e} places to the left, so the power is positive (a big number).` : `The decimal moves ${-e} places to the right, so the power is negative (a small number).`}`,
          lines([`${s} &= ${c} \\times 10^{${e}}`])],
      };
    }
    const c1 = rnd(1.1, 9.9, 1), e1 = rnd(-5, 8), c2 = rnd(1.1, 9.9, 1), e2 = rnd(-5, 8);
    const C1 = c1.toFixed(1), C2 = c2.toFixed(1);
    const x = mode === "mult" ? c1 * c2 * Math.pow(10, e1 + e2) : c1 / c2 * Math.pow(10, e1 - e2);
    const [C, n] = sci(x), raw = mode === "mult" ? c1 * c2 : c1 / c2, rawE = mode === "mult" ? e1 + e2 : e1 - e2;
    const ctx = mode === "mult" ? `Calculate $(${C1} \\times 10^{${e1}})(${C2} \\times 10^{${e2}})$` : `Calculate $\\dfrac{${C1} \\times 10^{${e1}}}{${C2} \\times 10^{${e2}}}$`;
    return {
      title: "Scientific notation",
      intro: `${ctx}. Give the answer in scientific notation, $C \\times 10^{n}$ with $1 \\le C < 10$.`,
      parts: [num("Coefficient", "C", "", C, { tol: 0.01 }), num("Power of ten", "n", "", n, { abs: 0.01 })],
      steps: [mode === "mult" ? `<b>Multiply</b> the coefficients and <b>add</b> the powers.` : `<b>Divide</b> the coefficients and <b>subtract</b> the powers.`,
        lines([mode === "mult" ? `(${C1})(${C2}) &= ${sf(raw, 4)}` : `\\dfrac{${C1}}{${C2}} &= ${sf(raw, 4)}`, mode === "mult" ? `${e1} + (${e2}) &= ${rawE}` : `${e1} - (${e2}) &= ${rawE}`]),
        n !== rawE ? `<b>Fix the coefficient</b> so it is between 1 and 10: $${sf(raw, 4)} \\times 10^{${rawE}} = ${sf(C)} \\times 10^{${n}}$.` : `The coefficient is already between 1 and 10: $${sf(C)} \\times 10^{${n}}$.`,
        `<b>Calculator:</b> type it with the EE or ×10ˣ key to check.`],
    };
  }

  // ---------- sig figs (general) ----------
  function sfCase() {
    const k = pick(["lead", "trail", "capt", "whole", "plain"]);
    if (k === "lead") { const d = rnd(1, 9) + "" + rnd(0, 9) + (Math.random() < 0.5 ? "0" : ""), z = "0." + "0".repeat(rnd(1, 3)); return [z + d, d.length, "Leading zeros only hold the place. They never count." + (/0$/.test(d) ? " The zero at the end does count, because there is a decimal point." : "")]; }
    if (k === "trail") { const n = rnd(1, 99) + "." + "0".repeat(rnd(1, 2)); return [n, n.replace(".", "").replace(/^0+/, "").length, "Zeros at the end count when there is a decimal point."]; }
    if (k === "capt") { const n = rnd(1, 9) + "0".repeat(rnd(1, 2)) + rnd(1, 9); return [n, n.length, "Zeros between nonzero digits always count."]; }
    if (k === "whole") { const d = rnd(1, 9) + "" + rnd(1, 9), n = d + "0".repeat(rnd(1, 3)); return [n, d.length, "Zeros at the end of a whole number with no decimal point do not count."]; }
    const n = (rnd(1, 999) + rnd(0.1, 0.9, 1)).toFixed(rnd(1, 2));
    const why = ["All nonzero digits count."]; if (/[1-9]0+[1-9]/.test(n.replace(".", ""))) why.push("Zeros between nonzero digits count."); if (/\.\d*0$/.test(n)) why.push("A zero at the end counts when there is a decimal point.");
    return [n, n.replace(".", "").replace(/^0+/, "").length, why.join(" ")];
  }
  function sigFigs() {
    const cs = [sfCase(), sfCase(), sfCase()];
    let d, t, op, lo, val;
    do {
      d = rnd(10, 99, 1); while (String(d).endsWith("0")) d = rnd(10, 99, 1);
      t = rnd(1, 9, 2); while (String(t).endsWith("0")) t = rnd(1, 9, 2);
      op = pick(["div", "mult"]);
      lo = Math.min(String(d).replace(".", "").length, String(t).replace(".", "").length);
      val = op === "div" ? d / t : d * t;
    } while (/0$/.test(sf(val, lo)) && !sf(val, lo).includes("."));
    const right = sf(val, lo), opts = [right];
    for (const o of [sf(val, lo + 2), sf(val, Math.max(1, lo - 1)), val.toFixed(4), sf(val, lo + 1), sf(val, lo + 3), val.toFixed(5)]) if (opts.length < 4 && !opts.some(x => +x === +o && x.length === o.length) && !opts.includes(o)) opts.push(o);
    const units = op === "div" ? ["m", "s", "m/s"] : ["m/s", "s", "m"];
    return {
      title: "Significant figures",
      intro: `In (a) to (c), count the significant figures. In (d), ${op === "div" ? `a cart travels $${d}\\text{ m}$ in $${t}\\text{ s}$. Its speed is $\\dfrac{${d}}{${t}}$.` : `a cart moves at $${d}\\text{ m/s}$ for $${t}\\text{ s}$. Its distance is $(${d})(${t})$.`}`,
      parts: [...cs.map((c, k) => num(`${c[0]}`, "\\text{sig figs}", "", c[1], { abs: 0.01 })),
        mc(`Answer with the correct sig figs`, opts.map(o => `${o} ${units[2]}`))],
      steps: [...cs.map((c, k) => S.part(k, `$${c[0]}$`) + S.say(`$${c[0]}$ has <b>${c[1]}</b>. ${c[2]}`)),
        S.part(3, "Answer with the correct sig figs") + `When you multiply or divide, the answer keeps the fewest sig figs of the measurements. $${d}$ has ${String(d).replace(".", "").length} and $${t}$ has ${String(t).replace(".", "").length}, so keep ${lo}.`,
        lines([`${op === "div" ? `\\dfrac{${d}}{${t}}` : `(${d})(${t})`} &= ${val.toFixed(4)}`, `${op === "div" ? `\\dfrac{${d}}{${t}}` : `(${d})(${t})`} &\\approx ${right}\\text{ ${units[2]}}`])],
    };
  }

  Object.assign(window.PRACTICE, {
    solveFor: { name: "Algebra: Solve for a Variable", gen: solveFor },
    solveSystem: { name: "Algebra: Systems of Equations", gen: solveSystem },
    trigSides: { name: "Trig: Calculate a Side", gen: trigSides },
    trigAngle: { name: "Trig: Calculate an Angle", gen: trigAngle },
    graphFit: { name: "Graphs: Desmos Best-Fit Line", gen: graphFit },
    propReason: { name: "Graphs: Proportional Reasoning", gen: propReason },
    metricConvert: { name: "Units: Convert Metric and Time", gen: metricConvert },
    sciNotation: { name: "Units: Scientific Notation", gen: sciNotation },
    sigFigs: { name: "Units: Count Sig Figs", gen: sigFigs },
  });
})();
