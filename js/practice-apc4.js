// AP Physics C Unit 4 (Linear Momentum) online practice bank (Riley 12-18).
// Same engine and structure as the honors/general online practice (js/practice.js): each generator draws new numbers,
// checks typed answers and shows a worked solution. Every problem type is our own version of problems in
// Knight, Physics for Scientists and Engineers, Ch. 11 "Impulse and Momentum"; the book is credited by problem
// number only (Riley 12-18: book text stays private; the public site lists the numbers and our versions).
// AP course conventions: g = 10 m/s², + direction stated in the set up, p_i / p_f, F_N, "negligible friction".
(function () {
  const G = 10, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const S = window.SOL;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const fx = (x, dp) => x.toFixed(dp);
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const U = { m: "\\text{ m}", cm: "\\text{ cm}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", N: "\\text{ N}", kg: "\\text{ kg}",
    p: "\\text{ kg·m/s}", Ns: "\\text{ N·s}", J: "\\text{ J}", kgs: "\\text{ kg/s}", deg: "^\\circ", pct: "\\%" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  // mc: correct option first; shuffled with its explanations
  const mc = (ask, opts, whys) => { const s = shuffle(opts.map((o, k) => [o, k])); return { ...choice(ask, s.map(x => x[0]), s.findIndex(x => x[1] === 0)), ...(whys ? { why: s.map(x => whys[x[1]]) } : {}) }; };
  const L = arr => S.lines(arr);
  const BOOK = "Knight, <i>Physics for Scientists and Engineers</i>, Ch. 11";
  const credit = refs => `<br><span class="small credit">Based on ${BOOK}, ${refs}.</span>`;   // inline: the intro sits inside a <p>
  const sgn = v => (v < 0 ? "-" : "");
  const pv = v => (v < 0 ? `(${sf(v)})` : sf(v));   // a signed value inside a product
  const dirLR = v => (v >= 0 ? "to the right" : "to the left");
  // "a" or "an" before a number as it is read aloud: an 8 kg, an 11 m, an 18 N, an 80 kg, an 800 g (but a 1800 kg)
  const an = x => { const i = String(x).replace(/^[-−]/, "").split(".")[0]; return /^8/.test(i) || ((i.length === 2 || i.length === 5) && /^1[18]/.test(i)) ? "an" : "a"; };
  const An = x => an(x) === "an" ? "An" : "A";
  // Physical-consistency checks (Riley 12-18 review). Every collision generator redraws until these hold.
  // collOK: bodies on a line, listed rear (−) to front (+); ms masses, vi / vf velocities (or [vx, vy] pairs for 2-D, energy check only).
  //   Non-explosive (default): K_f ≤ K_i. On a line: the rear body was closing in (vi[k] > vi[k + 1]) and does not pass
  //   through the front one (vf[k] ≤ vf[k + 1]); o.pass = true when the rear body is meant to go through (a bullet), so it must end up at least as fast.
  const KE = (ms, vs) => ms.reduce((s, m, i) => s + 0.5 * m * (Array.isArray(vs[i]) ? vs[i][0] * vs[i][0] + vs[i][1] * vs[i][1] : vs[i] * vs[i]), 0);
  const collOK = (ms, vi, vf, o = {}) => {
    const Ki = KE(ms, vi), Kf = KE(ms, vf), tol = 1e-9 * Math.max(1, Ki);
    if (![Ki, Kf].every(isFinite)) return false;
    if (!o.explosive && Kf > Ki + tol) return false;
    if (Array.isArray(vi[0]) || o.line === false) return true;
    for (let k = 0; k + 1 < ms.length; k++) {
      if (!o.explosive && !(vi[k] > vi[k + 1])) return false;
      if (o.pass ? vf[k] < vf[k + 1] - 1e-9 : vf[k] > vf[k + 1] + 1e-9) return false;
    }
    return true;
  };
  // bounceOK: a body hits something fixed (wall, floor, bumper): it must reverse and leave no faster than it came in
  const bounceOK = (vi, vf) => vi * vf < 0 && Math.abs(vf) <= Math.abs(vi) + 1e-9;

  // ---------- small svg helpers ----------
  const svg = (body, w = 280, h = 185) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ah5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker>
    <marker id="ah5b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1a4fb0"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.c ? ` fill="${o.c}"` : ""}${o.i ? ' font-style="italic"' : ""} font-size="${o.s || 12}">${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.ar ? ` marker-end="url(#${o.c ? "ah5b" : "ah5"})"` : ""}/>`;
  const box = (x, y, w, h, label, fill = "#f2e6cf") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#000" stroke-width="1.5"/>${label ? tx(x + w / 2, y + h / 2 + 4, label) : ""}`;
  const ball = (cx, cy, r, label) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e8b48a" stroke="#000" stroke-width="1.2"/>${label ? tx(cx, cy + 4, label, { s: 11 }) : ""}`;
  const floor = (x1, x2, y) => ln(x1, y, x2, y) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => ln(x1 + 6 + k * 12, y, x1 + k * 12, y + 6, { w: 1 })).join("");
  const vel = (x, y, dx, label, o = {}) => ln(x, y, x + dx, y, { c: "#1a4fb0", ar: 1, w: 2 }) + (label ? tx(x + dx / 2, y - 6, label, { c: "#1a4fb0", s: 11, ...o }) : "");
  // force-time graph from points [[t, F], ...] (t in the given unit); F ticks at fks, t ticks at tks
  function ftGraph({ pts, tks, fks, tUnit = "ms", fLabel = "F (N)", fmax = null, tPad = 1.08 }) {   // tPad: extra room past the last time, so a shape ending there clears the "t" label
    const ox = 48, bot = 162, top = 24, wpx = 205;
    const tMax = Math.max(...tks, ...pts.map(p => p[0])) * tPad;
    const vals = [...fks.filter(v => typeof v === "number"), ...pts.map(p => p[1])];
    const fTop = Math.max(0, ...vals) * 1.15, fLo = Math.min(0, ...vals) * 1.15, span = (fTop - fLo) || 1;
    const X = t => ox + t / tMax * wpx, YY = f => top + (fTop - f) / span * (bot - top), y0 = YY(0);
    const poly = `<polygon points="${[[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], 0]].map(([t, f]) => `${X(t).toFixed(1)},${YY(f).toFixed(1)}`).join(" ")}" fill="#cfd6ee" stroke="none"/>`;
    const line = `<polyline points="${pts.map(([t, f]) => `${X(t).toFixed(1)},${YY(f).toFixed(1)}`).join(" ")}" fill="none" stroke="#1a4fb0" stroke-width="2.3" stroke-linejoin="round"/>`;
    const neg = fLo < 0, tLabY = neg ? y0 - 6 : y0 + 15;
    const tt = tks.map(t => ln(X(t), y0 - 3, X(t), y0 + 3, { w: 1 }) + tx(X(t), tLabY, t, { s: 11 })).join("");
    const ft = fks.map(f => typeof f === "number" ? ln(ox - 3, YY(f), ox + 3, YY(f), { w: 1 }) + ln(ox, YY(f), ox + wpx, YY(f), { d: 1, w: 0.6, c: "#bbb" }) + tx(ox - 6, YY(f) + 4, String(+f.toPrecision(3)).replace("-", "−"), { a: "end", s: 11 }) : "").join("");
    const fm = fmax != null ? ln(ox, YY(fmax), ox + wpx, YY(fmax), { d: 1, w: 0.6, c: "#bbb" }) + tx(ox - 6, YY(fmax) + 4, '<tspan font-style="italic">F</tspan><tspan baseline-shift="sub" font-size="8">max</tspan>', { a: "end", s: 11 }) : "";
    return svg(poly + line + ft + fm + ln(ox, y0, ox + wpx + 12, y0, { ar: 1, w: 1.2 }) + ln(ox, bot + 4, ox, 12, { ar: 1, w: 1.2 }) + tt +
      tx(ox + wpx + 12, neg ? y0 + 16 : y0 - 6, `t (${tUnit})`, { a: "end", s: 11 }) + tx(ox + 6, 12, fLabel, { a: "start", s: 11 }), 280, 185);
  }
  // momentum "arrow" pictures for 2-D problems: arrows from a dot, labels at the tips
  function arrows2D(list, opts = {}) {
    const cx = opts.cx || 140, cy = opts.cy || 95, R = opts.R || 70, W = 280;
    // opts.fit: keep long tip labels inside the picture (estimated width) by moving them above the arrow, inside the edge
    const wid = s => 5.8 * String(s).replace(/<[^>]+>/g, "").length;
    const big = Math.max(...list.map(a => a.len || 1));
    return svg(ln(cx - 110, cy, cx + 110, cy, { w: 0.7, c: "#999" }) + ln(cx, cy - 85, cx, cy + 85, { w: 0.7, c: "#999" }) +
      tx(cx + 108, cy + 16, "E", { a: "start", s: 11 }) + tx(cx - 6, cy - 76, "N", { a: "end", s: 11 }) +
      list.map(a => { const r = (a.len || 1) / big * R, th = a.deg * D2R, x2 = cx + r * Math.cos(th), y2 = cy - r * Math.sin(th);
        const co = Math.cos(th), vert = Math.abs(co) <= 0.3, an = vert || co > 0 ? "start" : "end";
        let lx = vert ? x2 + 8 : x2 + 6 * co, ly = vert ? y2 + 8 : y2 - 10 * Math.sin(th) + 4 + (Math.sin(th) < -0.3 ? 6 : 0), la = vert ? "start" : an;
        if (opts.fit) {
          const w = wid(a.label), up = Math.sin(th) < -0.3 ? 14 : -10;
          if (la === "start" && lx + w > W - 4) { lx = W - 4; la = "end"; ly = Math.min(ly, y2) + up; }
          else if (la === "end" && lx - w < 4) { lx = 4; la = "start"; ly = Math.min(ly, y2) + up; }
        }
        return ln(cx, cy, x2, y2, { c: a.c || "#1a4fb0", ar: 1, w: 2 }) + tx(lx, ly, a.label, { s: 11, a: la }); }).join("") +
      `<circle cx="${cx}" cy="${cy}" r="3"/>`, 280, 190);
  }

  // =====================================================================
  // 4.1–4.2 Momentum and impulse
  // =====================================================================

  // Ex. 11.1, 11.2: equal momenta
  function sameMomentum() {
    // Masses and speeds are drawn together so both objects move at realistic speeds (bike ≤ 12 m/s, motorcycle ≤ 35 m/s).
    const kind = pick([
      { a: "a car creeping through a parking lot", ma: () => rnd(1100, 1900, -2), va: () => rnd(0.4, 1.2, 1), b: "a bicycle and its rider", mb: () => rnd(70, 110, -1), vL: 3, vH: 12, combined: true },
      { a: "a loaded truck", ma: () => rnd(2500, 4000, -2), va: () => rnd(1.5, 4.0, 1), b: "a motorcycle and its rider", mb: () => rnd(250, 400, -1), vL: 10, vH: 35, combined: true },
      { a: "a baseball", ma: () => rnd(0.140, 0.150, 3), va: () => rnd(30, 45, 0), b: "a softball", mb: () => rnd(0.18, 0.19, 3), vL: 20, vH: 40, combined: false },
    ]);
    let c, mb, vb;
    do { c = { ...kind, ma: kind.ma(), va: kind.va() }; mb = kind.mb(); vb = c.ma * c.va / mb; } while (vb < kind.vL || vb > kind.vH);
    const pa = c.ma * c.va;
    return {
      title: "Momentum: Equal Momenta",
      intro: `Calculate the magnitude of the momentum of ${c.a}, of mass ${sf(c.ma)} kg, moving at ${sf(c.va)} m/s. Then calculate the speed at which ${c.b}, ${c.combined ? "with a combined mass of" : "of mass"} ${sf(mb)} kg, has the same momentum.` + credit("Exercises 1 and 2"),
      parts: [num(`Momentum of ${c.a}`, "p", U.p, pa), num(`Speed of ${c.b}`, "v", U.ms, vb, { traps: [[c.va * c.ma / mb / c.va, "Momentum is mass times velocity: set $m_b v_b = p$ and solve for $v_b$."]] })],
      steps: [
        S.part(0, "Momentum"),
        S.say("Momentum is mass times velocity:"),
        L([`p = mv`, `p = (${sf(c.ma)})(${sf(c.va)})`, `p = ${q(pa, U.p)}`]),
        S.part(1, "Speed for the same momentum"),
        S.say("Set the second object's momentum equal to the first and solve for its speed:"),
        L([`m_b v_b = p`, `v_b = \\dfrac{p}{m_b}`, `v_b = \\dfrac{${sf(pa)}}{${sf(mb)}}`, `v_b = ${q(vb, U.ms)}`]),
        S.say("The lighter object needs a larger speed to carry the same momentum."),
      ],
    };
  }

  // Conceptual 11.1: rank momenta
  function rankMomenta() {
    // Each wrong ranking comes from a named mistake and keeps its own explanation; redraw until three different ones exist.
    let objs, by, right, wrongs;
    do {
      objs = "ABCDE".split("").map(n => ({ n, m: pick([10, 20, 50, 100, 200]), v: pick([0.1, 0.5, 1, 2, 4]) }));
      objs.forEach(o => { o.p = o.m * o.v; o.k = 0.5 * o.m * o.v * o.v; });
      by = f => objs.slice().sort((a, b) => f(b) - f(a)).map(o => o.n).join(" > ");
      right = by(o => o.p);
      wrongs = [[by(o => o.v), "That ranks by speed only. A heavy, slow cart can still have a lot of momentum."],
        [by(o => o.m), "That ranks by mass only. Speed counts too."],
        [by(o => o.k), "That ranks by kinetic energy, which depends on $v^2$. Momentum depends on $v$."],
        [by(o => -o.p), "That's smallest to largest. The question asks for largest first."]]
        .filter((w, i, a) => w[0] !== right && a.findIndex(x => x[0] === w[0]) === i);
    } while (new Set(objs.map(o => o.p)).size < 5 || new Set(objs.map(o => o.k)).size < 5 || new Set(objs.map(o => o.m)).size < 3 || wrongs.length < 3);
    return {
      title: "Momentum: Rank the Momenta",
      intro: `Five carts roll to the right:${objs.map(o => `<br>&emsp;Cart ${o.n}: ${o.m} g at ${o.v} m/s`).join("")}<br>Rank the magnitudes of their momenta from largest to smallest.` + credit("Conceptual Question 1"),
      parts: [mc("Ranking, largest to smallest", [right, ...wrongs.slice(0, 3).map(w => w[0])],
        ["Momentum is $mv$: both mass and speed count.", ...wrongs.slice(0, 3).map(w => w[1])])],
      steps: [
        S.say("Calculate $p = mv$ for each cart (grams are fine for comparing):"),
        L(objs.map(o => `p_${o.n} = (${o.m})(${o.v}) = ${sf(o.p)}\\text{ g·m/s}`)),
        S.say(`So ${right}.`),
      ],
    };
  }

  // Conceptual 11.2, 11.3; Ex. 11.8, 11.9; Problem 11.42: impulse from a constant force changes the velocity
  function impulseConst() {
    const m = rnd(1.0, 5.0, 1), vi = rnd(1.0, 4.0, 1) * pick([1, 1, -1]);
    let F = rnd(2, 12, 0) * pick([1, -1]), dt = pick([0.25, 0.40, 0.50, 0.80, 1.0, 1.5, 2.0]);
    const J = F * dt, vf = vi + J / m;
    return {
      title: "Impulse: Constant Force",
      diagram: ftGraph({ pts: [[0, 0], [0, F], [dt, F], [dt, 0]], tks: [dt], fks: [F], tUnit: "s", tPad: 1.25 }),
      intro: `${An(sf(m))} ${sf(m)} kg cart moves ${dirLR(vi)} at ${sf(Math.abs(vi))} m/s on a level track with negligible friction. Then the net force shown in the graph acts on it. Take to the right as +.` + credit("Exercises 8 and 9, Conceptual Questions 2 and 3, Problem 42"),
      parts: [
        num("Impulse on the cart", "J", U.Ns, J, { traps: [[F / dt, "Impulse is force times time: $J = F\\Delta t$."]] }),
        num("Velocity after the force ends (+ right, − left)", "v_f", U.ms, vf, { traps: [[Math.abs(vf), "Velocity has a sign. Which way is the cart moving?"], [-vf, "Check the sign: + is to the right."], [J / m, "The impulse changes the momentum. Add it to the starting momentum: $p_f = p_i + J$."]] }),
        choice("Direction after the force ends", ["To the right", "To the left", "At rest"], Math.abs(vf) < 1e-9 ? 2 : vf > 0 ? 0 : 1),
      ],
      steps: [
        S.part(0, "Impulse"),
        S.say("The force is constant, so the impulse is the area of the rectangle:"),
        L([`J = F\\Delta t`, `J = (${sf(F)})(${sf(dt)})`, `J = ${q(J, U.Ns)}`]),
        S.part(1, "Final velocity"),
        S.say("Impulse–momentum theorem: the impulse changes the momentum."),
        L([`J = \\Delta p = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}`, `v_f = ${pv(vi)} + \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(vf, U.ms)}`]),
        S.part(2, "Direction"),
        S.say(Math.abs(vf) < 1e-9 ? "The impulse exactly cancels the starting momentum, so the cart stops." : `$v_f$ is ${vf > 0 ? "positive" : "negative"}, so the cart moves ${dirLR(vf)}.${vf * vi < 0 ? " The impulse was large enough to reverse the cart." : ""}`),
      ],
    };
  }

  // Ex. 11.3, 11.4, 11.11: impulse from a force-time graph (area), then the speed change
  function ftArea() {
    const kind = pick(["tri", "trap", "ramp"]);
    let pts, tks, J, tU = "ms", k = 1e-3, desc;
    const Fm = pick([400, 600, 800, 1000, 1200, 1500, 2000]);
    if (kind === "tri") { const a = pick([1, 2, 3]), b = a + pick([2, 3, 4]), c2 = b + pick([2, 3, 4]); pts = [[a, 0], [b, Fm], [c2, 0]]; tks = [a, b, c2]; J = 0.5 * Fm * (c2 - a) * k; desc = "triangle"; }
    else if (kind === "trap") { const a = pick([1, 2]), b = a + pick([1, 2]), c2 = b + pick([2, 3, 4]), d = c2 + pick([1, 2]); pts = [[0, 0], [a, 0], [b, Fm], [c2, Fm], [d, 0]]; tks = [a, b, c2, d]; J = Fm * (c2 - b) * k + 0.5 * Fm * (b - a) * k + 0.5 * Fm * (d - c2) * k; desc = "trapezoid"; }
    else { const b = pick([2, 3, 4]), c2 = b + pick([1, 2, 3]); pts = [[0, 0], [b, Fm], [c2, Fm], [c2, 0]]; tks = [b, c2]; J = 0.5 * Fm * b * k + Fm * (c2 - b) * k; desc = "ramp then flat"; }
    const m = pick([0.15, 0.25, 0.40, 0.50, 0.60]), vi = pick([0, 0, rnd(2, 8, 0)]), vf = vi + J / m;
    const areas = kind === "tri" ? [`J = \\tfrac{1}{2}(${Fm})(${sf((pts[2][0] - pts[0][0]) * k)})`] :
      kind === "trap" ? [`J = \\tfrac{1}{2}(${Fm})(${sf((pts[2][0] - pts[1][0]) * k)}) + (${Fm})(${sf((pts[3][0] - pts[2][0]) * k)}) + \\tfrac{1}{2}(${Fm})(${sf((pts[4][0] - pts[3][0]) * k)})`] :
      [`J = \\tfrac{1}{2}(${Fm})(${sf(pts[1][0] * k)}) + (${Fm})(${sf((pts[2][0] - pts[1][0]) * k)})`];
    return {
      title: "Impulse: Area Under a Force–Time Graph",
      diagram: ftGraph({ pts, tks, fks: [Fm] }),
      intro: `The graph shows the net force on ${an(sf(m))} ${sf(m)} kg ball during a hit. ${vi ? `Just before, the ball moves at ${vi} m/s in the + direction.` : "The ball starts at rest."} Time is in milliseconds.` + credit("Exercises 3, 4 and 11"),
      parts: [num("Impulse on the ball", "J", U.Ns, J, { traps: [[J * 1000, "Change milliseconds to seconds before multiplying."], [Fm * (pts[pts.length - 1][0] - pts[0][0]) * k, "Only the shaded area counts. A triangle is half of base times height."]] }),
        num("Speed of the ball just after the hit", "v_f", U.ms, vf)],
      steps: [
        S.part(0, "Impulse"),
        S.say(`Impulse is the area under the force–time graph. Change ms to s, then split the ${desc} into simple shapes:`),
        L([`J = \\displaystyle\\int F\\,dt = \\text{area under the } F\\text{–}t\\text{ graph}`, ...areas, `J = ${q(J, U.Ns)}`]),
        S.part(1, "Speed after the hit"),
        S.say("Impulse–momentum theorem:"),
        L([`J = \\Delta p`, `J = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}`, `v_f = ${vi} + \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(vf, U.ms)}`]),
      ],
    };
  }

  // Ex. 11.5, Problem 11.39: find the peak force of a bounce from the momentum change
  function ftPeak() {
    const m = pick([0.050, 0.060, 0.15, 0.20, 0.45]), v = rnd(10, 35, 0), a = pick([1, 2]), b = a + pick([2, 3, 4]), c2 = b + a;
    const dp = 2 * m * v, area = (b - a) + a;   // trapezoid: rise a, flat b - a, fall a -> area = Fmax * (b) in ms
    const Fmax = dp / ((b) * 1e-3);
    return {
      title: "Impulse: Peak Force of a Bounce",
      diagram: ftGraph({ pts: [[0, 0], [a, 1], [b, 1], [c2, 0]], tks: [a, b, c2], fks: [], fmax: 1, fLabel: "F (N)" }),
      intro: `${An(sf(m))} ${sf(m)} kg ball moving at ${v} m/s hits a wall straight on and bounces straight back at the same speed. The graph shows the force of the wall on the ball, which rises to a peak value $F_{max}$ (time in ms). Take the bounce direction as +.` + credit("Exercise 5 and Problem 39"),
      parts: [num("Change in the ball's momentum", "\\Delta p", U.p, dp, { traps: [[0, "The speed is the same, but the velocity reverses: $\\Delta p = mv - (-mv) = 2mv$."], [m * v, "The velocity reverses, so $\\Delta p = 2mv$."]] }),
        num("Peak force of the wall on the ball", "F_{max}", U.N, Fmax, { traps: [[Fmax / 2, "Use $\\Delta p = 2mv$, not $mv$."]] })],
      steps: [
        S.part(0, "Change in momentum"),
        S.say("The ball's velocity goes from $-v$ to $+v$:"),
        L([`\\Delta p = mv_f - mv_i`, `\\Delta p = (${sf(m)})(${v}) - (${sf(m)})(-${v})`, `\\Delta p = ${q(dp, U.p)}`]),
        S.part(1, "Peak force"),
        S.say(`The impulse is the area of the trapezoid. Its two sloped ends together make one triangle of base ${2 * a} ms and height $F_{max}$, with area $F_{max}$ times ${a} ms. Adding the flat middle (${b - a} ms) makes the whole area $F_{max}$ times ${b} ms:`),
        L([`J = \\displaystyle\\int F\\,dt`, `J = F_{max}\\left[\\tfrac{1}{2}(${sf(a * 1e-3)}) + (${sf((b - a) * 1e-3)}) + \\tfrac{1}{2}(${sf(a * 1e-3)})\\right]`, `J = F_{max}(${sf(b * 1e-3)}\\text{ s})`]),
        S.say("The impulse equals the change in momentum:"),
        L([`F_{max}(${sf(b * 1e-3)}) = ${sf(dp)}`, `F_{max} = \\dfrac{${sf(dp)}}{${sf(b * 1e-3)}}`, `F_{max} = ${q(Fmax, U.N)}`]),
      ],
    };
  }

  // Ex. 11.6, 11.7, 11.13: average force from momenta and contact time (and the reverse)
  function avgForce() {
    const m = pick([0.050, 0.10, 0.25, 0.50, 2.0]), vi = -rnd(4, 15, 0), dtms = pick([5, 8, 10, 20]);
    const back = Math.random() < 0.5;
    if (!back) {
      const vf = rnd(2, 12, 0), dp = m * (vf - vi), F = dp / (dtms * 1e-3);
      return {
        title: "Impulse: Average Force",
        intro: `${An(sf(m))} ${sf(m)} kg ball moving to the left at ${-vi} m/s is hit and moves to the right at ${vf} m/s. The contact lasts ${dtms} ms. Take to the right as +.` + credit("Exercises 6 and 7"),
        parts: [num("Change in momentum", "\\Delta p", U.p, dp, { traps: [[m * (vf + vi), "The ball reverses: $v_i$ is negative."]] }),
          num("Average force on the ball", "F_{avg}", U.N, F, { traps: [[dp / dtms, "Change ms to s."]] })],
        steps: [
          S.part(0, "Change in momentum"),
          L([`\\Delta p = mv_f - mv_i`, `\\Delta p = (${sf(m)})(${vf}) - (${sf(m)})(${vi})`, `\\Delta p = ${q(dp, U.p)}`]),
          S.part(1, "Average force"),
          S.say("The impulse is the average force times the contact time, and it equals $\\Delta p$:"),
          L([`F_{avg}\\Delta t = \\Delta p`, `F_{avg} = \\dfrac{\\Delta p}{\\Delta t}`, `F_{avg} = \\dfrac{${sf(dp)}}{${sf(dtms * 1e-3)}}`, `F_{avg} = ${q(F, U.N)}`]),
          S.say("Positive: the force on the ball points to the right, the way it was hit."),
        ],
      };
    }
    // A wall can only send the ball back no faster than it arrived: redraw until 0 < v_f ≤ |v_i|.
    let mw = m, viw = vi, dw = dtms, F, J, vf, t = 0;
    do {
      if (t++ % 10 === 9) { mw = pick([0.050, 0.10, 0.25, 0.50, 2.0]); viw = -rnd(4, 15, 0); dw = pick([5, 8, 10, 20]); }
      F = pick([20, 40, 50, 80, 100, 200, 300, 400, 500, 800]); J = F * dw * 1e-3; vf = viw + J / mw;
    } while (!bounceOK(viw, vf) || vf < 0.3 * -viw);
    return wallHit(mw, viw, dw, F, J, vf);
  }
  function wallHit(m, vi, dtms, F, J, vf) {
    return {
      title: "Impulse: Velocity After a Hit",
      diagram: ftGraph({ pts: [[0, 0], [0, F], [dtms, F], [dtms, 0]], tks: [dtms], fks: [F], tPad: 1.25 }),
      intro: `${An(sf(m))} ${sf(m)} kg ball moving to the left at ${-vi} m/s hits a wall. The graph shows the force of the wall on the ball (+ is to the right, time in ms).` + credit("Exercise 13"),
      parts: [num("Impulse on the ball", "J", U.Ns, J), num("Velocity after the collision (+ right)", "v_f", U.ms, vf, { traps: [[-vf, "Check your signs: the ball started moving left, so $v_i$ is negative."]] })],
      steps: [
        S.part(0, "Impulse"),
        L([`J = F\\Delta t`, `J = (${F})(${sf(dtms * 1e-3)})`, `J = ${q(J, U.Ns)}`]),
        S.part(1, "Velocity after"),
        L([`J = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}`, `v_f = (${vi}) + \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(vf, U.ms)}`]),
      ],
    };
  }

  // Ex. 11.12: contact time from a velocity change and a triangle force
  function contactTime() {
    const m = pick([0.40, 0.50, 0.60, 0.80]), v = rnd(1.5, 4.0, 1), Fp = pick([24, 30, 36, 40, 48, 60]);
    const dp = 2 * m * v, dt = 2 * dp / Fp;
    return {
      title: "Impulse: How Long Is the Contact?",
      diagram: ftGraph({ pts: [[0, 0], [1, Fp], [2, 0]], tks: [], fks: [Fp], tUnit: "s", fLabel: "F (N)" }),
      intro: `${An(sf(m))} ${sf(m)} kg air-track glider moving at ${sf(v)} m/s hits a spring bumper at the end of the track and bounces back at the same speed. The spring's force on the glider rises and falls like the triangle shown, with a peak of ${Fp} N.` + credit("Exercise 12"),
      parts: [num("Change in the glider's momentum (magnitude)", "\\Delta p", U.p, dp), num("Time the glider touches the spring", "\\Delta t", U.s, dt, { traps: [[dp / Fp, "The area of a triangle is half of base times height."]] })],
      steps: [
        S.part(0, "Change in momentum"),
        S.say("The velocity reverses, so take the bounce direction as +:"),
        L([`\\Delta p = mv - (-mv) = 2mv`, `\\Delta p = 2(${sf(m)})(${sf(v)})`, `\\Delta p = ${q(dp, U.p)}`]),
        S.part(1, "Contact time"),
        S.say("The impulse is the area of the triangle, and it equals $\\Delta p$:"),
        L([`\\tfrac{1}{2}F_{max}\\Delta t = \\Delta p`, `\\Delta t = \\dfrac{2\\Delta p}{F_{max}}`, `\\Delta t = \\dfrac{2(${sf(dp)})}{${Fp}}`, `\\Delta t = ${q(dt, U.s)}`]),
      ],
    };
  }

  // Problem 11.41: dropped ball bounces lower; triangle contact force
  function dropBounce() {
    const m = pick([0.15, 0.20, 0.25, 0.40]), h1 = rnd(1.5, 3.0, 1), h2 = Math.round(h1 * rnd(0.5, 0.85, 2) * 10) / 10, dtms = pick([4, 5, 6, 8]);
    const v1 = Math.sqrt(2 * G * h1), v2 = Math.sqrt(2 * G * h2), dp = m * (v1 + v2), Fm = 2 * dp / (dtms * 1e-3);
    if (!bounceOK(-v1, v2) || h2 >= h1) return dropBounce();
    return {
      title: "Impulse: Ball Bouncing on the Floor",
      diagram: ftGraph({ pts: [[0, 0], [dtms / 2, 1], [dtms, 0]], tks: [dtms], fks: [], fmax: 1, fLabel: "F (N)" }),
      intro: `${An(sf(m))} ${sf(m)} kg ball is dropped from ${sf(h1)} m, bounces on a hard floor and rises to ${sf(h2)} m. The floor's force on the ball is the triangle shown (contact time ${dtms} ms). Use $g = 10\\text{ m/s}^2$ and ignore air resistance. Take up as +.` + credit("Problem 41"),
      parts: [num("Speed just before hitting the floor", "v_1", U.ms, v1), num("Speed just after leaving the floor", "v_2", U.ms, v2),
        num("Peak force of the floor on the ball", "F_{max}", U.N, Fm, { traps: [[Fm / 2, "The impulse is the area of a triangle: $\\tfrac{1}{2}F_{max}\\Delta t$."], [2 * m * (v1 - v2) / (dtms * 1e-3), "The velocity reverses: $\\Delta p = mv_2 - m(-v_1)$."]] })],
      steps: [
        S.part(0, "Speed before the bounce"),
        S.say("Energy for the fall (ball–Earth system):"),
        L([`K_i + U_i = K_f + U_f`, `0 + mgh_1 = \\tfrac{1}{2}mv_1^2 + 0`, `v_1 = \\sqrt{2gh_1}`, `v_1 = \\sqrt{2(10)(${sf(h1)})}`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(1, "Speed after the bounce"),
        L([`K_i + U_i = K_f + U_f\\;\\text{(rising to } h_2)`, `\\tfrac{1}{2}mv_2^2 + 0 = 0 + mgh_2`, `v_2 = \\sqrt{2gh_2}`, `v_2 = \\sqrt{2(10)(${sf(h2)})}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(2, "Peak force"),
        S.say("During the short contact the floor's force is so large that the impulse from gravity can be neglected. Up is +, so $v_i = -v_1$:"),
        L([`\\Delta p = mv_f - mv_i`, `\\Delta p = mv_2 - m(-v_1) = m(v_2 + v_1)`, `\\Delta p = (${sf(m)})(${sf(v2)} + ${sf(v1)}) = ${q(dp, U.p)}`]),
        L([`\\tfrac{1}{2}F_{max}\\Delta t = \\Delta p`, `F_{max} = \\dfrac{2\\Delta p}{\\Delta t}`, `F_{max} = \\dfrac{2(${sf(dp)})}{${sf(dtms * 1e-3)}}`, `F_{max} = ${q(Fm, U.N)}`]),
      ],
    };
  }

  // Problem 11.40: cart down a ramp, bounces off a bumper, how far back up
  function rampBounce() {
    const m = pick([0.50, 0.40, 0.25]), d = rnd(0.60, 1.50, 2), th = pick([20, 25, 30, 35]), Fp = pick([100, 150, 200, 250]), dtms = pick([20, 25, 30]);
    const v1 = Math.sqrt(2 * G * d * Math.sin(th * D2R)), J = 0.5 * Fp * dtms * 1e-3, v2 = J / m - v1;
    if (v2 <= 0.2 || v2 >= v1 || !bounceOK(-v1, v2)) return rampBounce();   // a passive bumper can't add kinetic energy
    const d2 = v2 * v2 / (2 * G * Math.sin(th * D2R));
    return {
      title: "Impulse: Cart Bounces Back Up a Ramp",
      diagram: ftGraph({ pts: [[0, 0], [dtms / 2, Fp], [dtms, 0]], tks: [dtms], fks: [Fp] }),
      intro: `${An(sf(m))} ${sf(m)} kg cart is released from rest ${sf(d)} m up ${an(th)} ${th}° ramp with negligible friction. It rolls down and bounces off a rubber bumper at the bottom. The graph shows the bumper's force on the cart (time in ms). Use $g = 10\\text{ m/s}^2$. Take up the ramp as +.` + credit("Problem 40"),
      parts: [num("Speed at the bottom, just before the bounce", "v_1", U.ms, v1), num("Impulse from the bumper", "J", U.Ns, J),
        num("Speed just after the bounce", "v_2", U.ms, v2, { traps: [[J / m + v1, "Up the ramp is +, so the cart arrives with $v_i = -v_1$."]] }), num("Distance the cart rolls back up the ramp", "d_2", U.m, d2)],
      steps: [
        S.part(0, "Speed at the bottom"),
        S.say("Energy (cart–Earth system). The cart drops a height $d\\sin\\theta$:"),
        L([`K_i + U_i = K_f + U_f`, `mgd\\sin\\theta = \\tfrac{1}{2}mv_1^2`, `v_1 = \\sqrt{2gd\\sin\\theta}`, `v_1 = \\sqrt{2(10)(${sf(d)})\\sin ${th}^\\circ}`, `v_1 = ${q(v1, U.ms)}`]),
        S.part(1, "Impulse"),
        L([`J = \\tfrac{1}{2}F_{max}\\Delta t`, `J = \\tfrac{1}{2}(${Fp})(${sf(dtms * 1e-3)})`, `J = ${q(J, U.Ns)}`]),
        S.part(2, "Speed after the bounce"),
        L([`J = mv_2 - m(-v_1)`, `v_2 = \\dfrac{J}{m} - v_1`, `v_2 = \\dfrac{${sf(J)}}{${sf(m)}} - ${sf(v1)}`, `v_2 = ${q(v2, U.ms)}`]),
        S.part(3, "Distance back up"),
        L([`K_i + U_i = K_f + U_f`, `\\tfrac{1}{2}mv_2^2 = mgd_2\\sin\\theta`, `d_2 = \\dfrac{v_2^2}{2g\\sin\\theta}`, `d_2 = \\dfrac{(${sf(v2)})^2}{2(10)\\sin ${th}^\\circ}`, `d_2 = ${q(d2, U.m)}`]),
      ],
    };
  }

  // Ex. 11.10: stopping time from friction, using impulse
  function frictionTime() {
    const mu = pick([0.10, 0.15, 0.20, 0.25, 0.30]), vA = rnd(6, 12, 1), vB = Math.round(vA * rnd(0.3, 0.7, 2) * 10) / 10;
    const t = (vA - vB) / (mu * G);
    return {
      title: "Impulse: Time to Slow Down",
      intro: `A sled slides across level snow with a coefficient of kinetic friction of ${mu}. Its speed is ${sf(vA)} m/s at point A and ${sf(vB)} m/s at point B. Using impulse and momentum, calculate how long the sled takes to go from A to B. Use $g = 10\\text{ m/s}^2$.` + credit("Exercise 10"),
      parts: [num("Time from A to B", "\\Delta t", U.s, t, { traps: [[(vA - vB) / mu, "The friction force is $\\mu_k F_N = \\mu_k mg$."]] })],
      steps: [
        S.say("Set up: + in the direction of motion. The only horizontal force is kinetic friction, $f_k = \\mu_k F_N = \\mu_k mg$, pointing backward."),
        S.say("Impulse–momentum theorem, with the mass canceling:"),
        L([`-\\mu_k mg\\,\\Delta t = mv_B - mv_A`, `\\Delta t = \\dfrac{v_A - v_B}{\\mu_k g}`, `\\Delta t = \\dfrac{${sf(vA)} - ${sf(vB)}}{(${mu})(10)}`, `\\Delta t = ${q(t, U.s)}`]),
        S.say("The mass cancels, so the answer is the same for a light or a heavy sled."),
      ],
    };
  }

  // Problems 11.43, 11.60, 11.61: calculus impulse
  function calcImpulse() {
    const v = pick(["sin", "poly", "pt"]);
    if (v === "sin") {
      const F0 = pick([6, 8, 10, 12]), T = pick([2.0, 4.0, 6.0]), m = pick([0.25, 0.50, 2.0]);
      const J = F0 * T / Math.PI, vf = J / m;
      return {
        title: "Impulse: Integrate a Force",
        intro: `A force $F = (${F0}\\text{ N})\\sin\\left(\\dfrac{2\\pi t}{${sf(T)}\\text{ s}}\\right)$ acts on ${an(sf(m))} ${sf(m)} kg particle from $t = 0$ to $t = ${sf(T / 2)}\\text{ s}$. The particle starts at rest and no other forces act.` + credit("Problem 60"),
        parts: [num("Impulse on the particle", "J", U.Ns, J), num(`Speed at $t = ${sf(T / 2)}$ s`, "v", U.ms, vf)],
        steps: [
          S.part(0, "Impulse"),
          S.say("Impulse is the integral of the force over time:"),
          L([`J = \\displaystyle\\int_0^{${sf(T / 2)}} ${F0}\\sin\\left(\\dfrac{2\\pi t}{${sf(T)}}\\right)dt`, `J = ${F0}\\left[-\\dfrac{${sf(T)}}{2\\pi}\\cos\\left(\\dfrac{2\\pi t}{${sf(T)}}\\right)\\right]_0^{${sf(T / 2)}}`, `J = ${F0}\\cdot\\dfrac{${sf(T)}}{2\\pi}\\left[-\\cos\\pi + \\cos 0\\right]`, `J = \\dfrac{${F0}(${sf(T)})}{\\pi}`, `J = ${q(J, U.Ns)}`]),
          S.part(1, "Speed"),
          L([`J = mv - 0`, `v = \\dfrac{J}{m}`, `v = \\dfrac{${sf(J)}}{${sf(m)}}`, `v = ${q(vf, U.ms)}`]),
        ],
      };
    }
    if (v === "poly") {
      const a = pick([1, 4, 9]), r = Math.sqrt(a), m = pick([0.50, 1.0, 2.0]), vi = -pick([2, 3, 5, 6]);
      const J = 2 * (a * r - r * r * r / 3), vf = vi + J / m;
      return {
        title: "Impulse: Integrate a Force",
        intro: `${An(sf(m))} ${sf(m)} kg particle has velocity $v = ${vi}\\text{ m/s}$ at $t = -${r}\\text{ s}$. A force $F = (${a} - t^2)\\text{ N}$, with $t$ in seconds, acts on it from $t = -${r}\\text{ s}$ to $t = ${r}\\text{ s}$. It is the only force. Calculate the particle's velocity at $t = ${r}\\text{ s}$.` + credit("Problem 61"),
        parts: [num("Impulse", "J", U.Ns, J), num(`Velocity at $t = ${r}$ s`, "v_f", U.ms, vf)],
        steps: [
          S.part(0, "Impulse"),
          L([`J = \\displaystyle\\int_{-${r}}^{${r}} (${a} - t^2)\\,dt`, `J = \\left[${a}t - \\tfrac{1}{3}t^3\\right]_{-${r}}^{${r}}`, `J = \\left(${sf(a * r)} - ${sf(r * r * r / 3)}\\right) - \\left(-${sf(a * r)} + ${sf(r * r * r / 3)}\\right)`, `J = ${q(J, U.Ns)}`]),
          S.part(1, "Velocity"),
          L([`J = mv_f - mv_i`, `v_f = v_i + \\dfrac{J}{m}`, `v_f = (${vi}) + \\dfrac{${sf(J)}}{${sf(m)}}`, `v_f = ${q(vf, U.ms)}`]),
        ],
      };
    }
    const c = pick([2, 3, 4, 6]), n = pick([2, 3]), t1 = pick([1.5, 2.0, 3.0]), F = c * n * Math.pow(t1, n - 1);
    return {
      title: "Impulse: Force From Momentum",
      intro: `A particle starts at rest at $t = 0$. For $t > 0$ its momentum is $p = ${c}t^{${n}}\\text{ kg·m/s}$, with $t$ in seconds. Calculate the net force on it at $t = ${sf(t1)}\\text{ s}$.` + credit("Problem 43"),
      parts: [num(`Net force at $t = ${sf(t1)}$ s`, "F", U.N, F, { traps: [[c * Math.pow(t1, n), "That's the momentum. The net force is the slope: $F = dp/dt$."]] })],
      steps: [
        S.say("The net force is the rate of change of momentum (the slope of the p–t graph):"),
        L([`F = \\dfrac{dp}{dt}`, `F = \\dfrac{d}{dt}(${c}t^{${n}})`, `F = ${c * n}t${n - 1 > 1 ? `^{${n - 1}}` : ""}`, `F = ${c * n}(${sf(t1)})${n - 1 > 1 ? `^{${n - 1}}` : ""}`, `F = ${q(F, U.N)}`]),
      ],
    };
  }

  // Problem 11.38: tennis racket hits a ball
  function racket() {
    // Redraw until the hit is possible: K_f ≤ K_i, the racket keeps moving forward, and the ball leaves ahead of it.
    let M, V, m, u, w, dtms, Vf;
    do { M = pick([0.30, 0.35, 1.0]); V = rnd(10, 30, 0); m = pick([0.057, 0.060]); u = rnd(15, 25, 0); w = rnd(30, 50, 0); dtms = pick([4, 5, 10]); Vf = V - m * (w + u) / M; }
    while (!(Vf > 0.2 * V) || !collOK([M, m], [V, -u], [Vf, w]));
    const F = m * (w + u) / (dtms * 1e-3), ratio = F / (m * G);
    return {
      title: "Impulse: Racket Hits a Ball",
      intro: `A player swings ${an(sf(M))} ${sf(M)} kg racket at ${V} m/s and hits ${an(sf(m))} ${sf(m)} kg tennis ball coming toward it at ${u} m/s. The ball leaves at ${w} m/s in the direction of the swing. The contact lasts ${dtms} ms. Ignore the player's hand during the brief hit. Take the swing direction as +.` + credit("Problem 38"),
      parts: [num("Racket speed just after the hit", "V_f", U.ms, Vf, { traps: [[V - m * (w - u) / M, "The ball was coming toward the racket: its starting velocity is negative."]] }),
        num("Average force of the racket on the ball", "F_{avg}", U.N, F), num("That force divided by the ball's weight", "F/mg", "", ratio)],
      steps: [
        S.part(0, "Racket speed"),
        S.say("System: racket + ball. During the hit the forces between them are internal, so momentum is conserved:"),
        L([`\\Sigma p_i = \\Sigma p_f`, `MV + m(-u) = MV_f + mw`, `V_f = V - \\dfrac{m(w + u)}{M}`, `V_f = ${V} - \\dfrac{(${sf(m)})(${w} + ${u})}{${sf(M)}}`, `V_f = ${q(Vf, U.ms)}`]),
        S.part(1, "Average force on the ball"),
        L([`F_{avg}\\Delta t = mw - m(-u)`, `F_{avg} = \\dfrac{m(w + u)}{\\Delta t}`, `F_{avg} = \\dfrac{(${sf(m)})(${w + u})}{${sf(dtms * 1e-3)}}`, `F_{avg} = ${q(F, U.N)}`]),
        S.part(2, "Compare to the weight"),
        L([`\\dfrac{F_{avg}}{mg} = \\dfrac{${sf(F)}}{(${sf(m)})(10)}`, `\\dfrac{F_{avg}}{mg} = ${sf(ratio)}`]),
        S.say("The hitting force is hundreds of times the weight, which is why gravity can be ignored during a collision."),
      ],
    };
  }

  // Exercise 11.14 and CED 4.2.B.2.iii: rain collects in an open rail car
  function rainCar() {
    if (Math.random() < 0.5) {
      const M = rnd(4000, 8000, -2), v1 = rnd(15, 25, 0), v2 = v1 - pick([1, 2, 3]), mw = M * (v1 - v2) / v2;
      return {
        title: "Changing Mass: Rain in an Open Rail Car",
        intro: `${An(sf(M))} ${sf(M)} kg open rail car coasts on level track with negligible friction at ${v1} m/s when it starts to rain straight down. A few minutes later the car's speed is ${v2} m/s. What mass of water has collected in the car?` + credit("Exercise 14"),
        parts: [num("Mass of water collected", "m_w", U.kg, mw, { traps: [[M * (v1 - v2) / v1, "After the rain, the moving mass is the car plus the water: $(M + m_w)v_2$."]] })],
        steps: [
          S.say("System: car + rain. The rain falls straight down, so it brings no horizontal momentum, and no horizontal external force acts. Horizontal momentum is conserved:"),
          L([`\\Sigma p_i = \\Sigma p_f`, `Mv_1 = (M + m_w)v_2`, `m_w = \\dfrac{M(v_1 - v_2)}{v_2}`, `m_w = \\dfrac{(${sf(M)})(${v1} - ${v2})}{${v2}}`, `m_w = ${q(mw, U.kg)}`]),
        ],
      };
    }
    const v = rnd(8, 20, 0), r = rnd(1.5, 5.0, 1), F = v * r, t = pick([60, 120, 300]);
    return {
      title: "Changing Mass: Rain in an Open Rail Car",
      intro: `An open rail car is pulled at a constant ${v} m/s through a storm. Rain falls straight down into it and collects at ${sf(r)} kg each second. What extra horizontal force must the engine supply to keep the speed constant? How much extra momentum has the water gained after ${t} s?` + credit("Exercise 14"),
      parts: [num("Extra force from the engine", "F", U.N, F), num(`Momentum the water gains in ${t} s`, "p", U.p, F * t)],
      steps: [
        S.part(0, "Extra force"),
        S.say("System: car + the rain landing in it. The engine's extra force is the rate of change of the system's horizontal momentum. Use the product rule; the velocity is constant, so only the mass term is left:"),
        L([`F = \\dfrac{dp}{dt}`, `F = \\dfrac{d(mv)}{dt}`, `F = m\\dfrac{dv}{dt} + v\\dfrac{dm}{dt}`, `F = 0 + v\\dfrac{dm}{dt}`, `F = (${v})(${sf(r)})`, `F = ${q(F, U.N)}`]),
        S.part(1, "Momentum gained"),
        S.say("The force is constant, so the impulse is $F\\Delta t$:"),
        L([`J = F\\Delta t = \\Delta p`, `\\Delta p = (${sf(F)})(${t})`, `\\Delta p = ${q(F * t, U.p)}`]),
      ],
    };
  }

  // Conceptual 11.4, 11.5, 11.7, 11.8, 11.10: impulse ideas
  const IMP_CONCEPTS = [
    ["A 0.2 kg cart and a 20 kg cart start at rest on a level track. Equal forces push each one for the same time. Compare their momenta afterward.",
      ["Equal momenta", "The light cart has more momentum", "The heavy cart has more momentum"],
      ["Same force for the same time is the same impulse, so the same $\\Delta p$.", "The light cart is faster, but $p = mv$ comes out the same: same impulse.", "The heavy cart is slower. Same impulse means same momentum."], "CQ 4"],
    ["A 0.2 kg cart and a 20 kg cart start at rest on a level track. Equal forces push each one through the same distance. Compare their momenta afterward.",
      ["The heavy cart has more momentum", "Equal momenta", "The light cart has more momentum"],
      ["Same work gives the same kinetic energy. $p = \\sqrt{2mK}$, so the heavier cart has more momentum. (It also took longer to cover the distance, so it got a bigger impulse.)", "Same distance means same work and the same kinetic energy, not the same momentum.", "The light cart is faster but much lighter: $p = \\sqrt{2mK}$ is smaller."], "CQ 5"],
    ["Why does catching a hard ball hurt less with a padded glove?",
      ["The padding makes the stop take longer, so the average force is smaller", "The padding reduces the ball's change in momentum", "The padding reduces the impulse on the hand"],
      ["The ball still goes from moving to stopped, so $\\Delta p$ and the impulse are the same. Spreading it over more time lowers $F_{avg} = \\Delta p/\\Delta t$.", "The ball still stops, so $\\Delta p$ is the same.", "The impulse equals $\\Delta p$, which is the same either way."], "CQ 7"],
    ["Cars have crumple zones that collapse in a crash. How do they protect the people inside?",
      ["They make the stop last longer, so the force on the people is smaller", "They make the car's change in momentum smaller", "They make the car bounce back, which lowers the force"],
      ["The car still stops, so the impulse is fixed. More time means a smaller average force.", "The car still goes from its speed to rest: same $\\Delta p$.", "A bounce makes $\\Delta p$ bigger, which would raise the force."], "CQ 8"],
    ["A light rubber ball hits a heavier steel ball head-on. They were moving toward each other at equal speeds. Which receives the larger impulse?",
      ["They receive impulses of equal size", "The rubber ball", "The steel ball"],
      ["Newton's third law: the forces are equal and opposite and act for the same time, so the impulses are equal and opposite.", "The rubber ball's velocity changes more, but its mass is smaller. The impulses are equal in size.", "The forces on each other are a third-law pair, so the impulses are equal in size."], "CQ 10"],
  ];
  function impulseIdeas() {
    const pickd = shuffle(IMP_CONCEPTS).slice(0, 3);
    return {
      title: "Impulse: Concept Check",
      intro: "Choose the best answer to each question." + credit(`Conceptual Questions ${pickd.map(x => x[3].replace("CQ ", "")).sort((a, b) => a - b).join(", ")}`),
      parts: pickd.map(([qq, opts, whys]) => mc(qq, opts, whys)),
      steps: pickd.flatMap(([qq, opts, whys], j) => [S.part(j, opts[0]), S.say(whys[0])]),
    };
  }

  window.APC_PRACTICE4 = window.APC_PRACTICE4 || {};
  Object.assign(window.APC_PRACTICE4, {
    sameMomentum, rankMomenta, impulseConst, ftArea, ftPeak, avgForce, contactTime, dropBounce, rampBounce, frictionTime, calcImpulse, racket, rainCar, impulseIdeas,
    _h: { G, D2R, sf, S, pick, rnd, fx, shuffle, U, q, num, choice, mc, L, credit, pv, dirLR, svg, tx, ln, box, ball, floor, vel, ftGraph, arrows2D, an, An, collOK, bounceOK },
  });
})();
