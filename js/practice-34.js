// Harder 3.4 Interacting Objects generators (Riley 12-09: "harder interacting objects problems... connected objects
// on ramps, stacked blocks, friction"). Loaded after practice-forces.js. Same routine as the 3.4 decks:
// solve for acceleration with the SYSTEM (internal pair crossed out), then internal forces with ONE object,
// check with the other object, kinematics last. + direction turns around the pulley. g = 9.8 m/s².
(function () {
  const G = 9.8, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const U = { N: "\\text{ N}", kg: "\\text{ kg}", m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const DERIVE = "Derive an expression for each quantity first, then solve.";
  const D = window.DIAG, sb = D.sub, S = window.SOL;
  const fig = (...figs) => `<div class="sfig">${figs.map(([g, cap]) => `<figure>${g}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  // ΣF = 0 line with its reason on the line below (keeps the setup table narrow)
  const bal0 = (eq, why) => [eq, `\\qquad{\\small\\text{(balanced forces, ${why})}}`];

  // ---------- diagrams (setup only, never an answer) ----------
  const svg = (body, w = 280, h = 185) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ah4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.i ? ' font-style="italic"' : ""} font-size="${o.s || 12}">${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${o.w || 1.5}"${o.ar ? ' marker-end="url(#ah4)"' : ""}/>`;
  const box = (x, y, w, h, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>${label ? tx(x + w / 2, y + h / 2 + 4, label) : ""}`;
  const floor = (x1, x2, y) => ln(x1, y, x2, y) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => ln(x1 + 6 + k * 12, y, x1 + k * 12, y + 6, { w: 1 })).join("");
  const pulley = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#fff" stroke="#000" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="1.5"/>`;
  const mu = (s, v) => `<tspan font-style="italic">μ</tspan><tspan baseline-shift="sub" font-size="9">${s}</tspan> = ${v}`;
  const arcD = (cx, cy, r, th) => `<path d="M${cx + r},${cy} A${r},${r} 0 0 0 ${cx + r * Math.cos(th * D2R)},${cy - r * Math.sin(th * D2R)}" fill="none" stroke="#000" stroke-width="1.2"/>`;

  // ramp rising to the right, pulley at the top corner, hanging mass off the vertical side
  function rampHangDiagram({ mb, mh, th, muk }) {
    const r = th * D2R, base = Math.min(175, 105 / Math.tan(r)), xc = 195, y0 = 160, x0 = xc - base, yt = y0 - base * Math.tan(r);
    const L = Math.hypot(base, y0 - yt), u = [Math.cos(r), -Math.sin(r)], n = [-Math.sin(r), -Math.cos(r)];
    const P = (s, h) => [x0 + s * u[0] + h * n[0], y0 + s * u[1] + h * n[1]];
    const pc = P(L + 13, 13 - 8 + 4), tp = [pc[0] + 8 * n[0], pc[1] + 8 * n[1]];   // pulley just past the corner; string tangent on top
    const sb0 = L * 0.38, bf = P(sb0 + 36, 13), hx = pc[0] + 8, hy = Math.min(pc[1] + 45, 118);
    const blk = `<g transform="rotate(${-th} ${x0} ${y0})"><rect x="${x0 + sb0}" y="${y0 - 26}" width="36" height="26" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/></g>`;
    const lab = P(sb0 + 18, 42);
    return svg(`<path d="M${x0},${y0} L${xc},${y0} L${xc},${yt} z" fill="#eee" stroke="#000" stroke-width="1.5"/>` + blk +
      ln(xc, yt, pc[0], pc[1], { w: 2 }) + ln(bf[0], bf[1], tp[0], tp[1]) + pulley(pc[0], pc[1]) +
      ln(hx, pc[1], hx, hy) + box(hx - 15, hy, 30, 28, "") + tx(hx + 19, hy + 18, `${mh} kg`, { a: "start" }) +
      tx(lab[0], lab[1], `${mb} kg`) + arcD(x0, y0, 34, th) + tx(x0 + 42, y0 - 5, `${th}°`, { a: "start" }) +
      tx((x0 + xc) / 2 + 10, y0 + 18, muk ? mu("k", muk) : "no friction"), 280, 182);
  }
  // one or two blocks on a table, string over a pulley at the right edge to a hanging mass
  function tableDiagram({ blocks, mh, note }) {
    const y = 80, two = blocks.length === 2;
    const bx = two ? [22, 100] : [70];
    let s = `<rect x="10" y="${y}" width="205" height="9" fill="#ddd" stroke="#000"/>` + ln(22, y + 9, 22, 178, { w: 3 }) + ln(200, y + 9, 200, 178, { w: 3 }) +
      ln(213, y, 224, y - 8, { w: 2 }) + pulley(229, y - 12);
    blocks.forEach((m, k) => { s += box(bx[k], y - 30, 62, 30, `${m} kg`); });
    if (two) s += ln(84, y - 15, 100, y - 15);
    s += ln(bx[bx.length - 1] + 62, y - 20, 229, y - 20) + ln(237, y - 12, 237, 112) + box(222, 112, 30, 28, "") + tx(237, 156, typeof mh === "number" ? `${mh} kg` : mh);
    return svg(s + tx(110, 112, note, { s: 11 }), 280, 182);
  }
  // two blocks stacked on a floor, a rope pulling the top or bottom block
  function stackDiagram({ mt, mb, mus, muf, top }) {
    const s = floor(10, 270, 150) + box(60, 110, 120, 40, `${mb} kg`) + box(90, 78, 60, 32, `${mt} kg`) +
      (top ? ln(150, 94, 205, 94) + ln(205, 94, 240, 94, { w: 2, ar: 1 }) + tx(232, 86, "F")
        : ln(180, 130, 205, 130) + ln(205, 130, 240, 130, { w: 2, ar: 1 }) + tx(232, 122, "F"));
    return svg(s + tx(46, 72, `${mu("s", mus)} between blocks`, { a: "start", s: 11 }) +
      tx(140, 172, muf ? `floor: ${mu("k", muf)}` : "frictionless floor", { s: 11 }), 280, 182);
  }
  // two sleds tied together on a slope, pulled up parallel to the slope
  function sledsDiagram({ m1, m2, th, muk }) {
    const r = th * D2R, base = Math.min(235, 110 / Math.tan(r)), x0 = 25, y0 = 160, xt = x0 + base, yt = y0 - base * Math.tan(r), L = Math.hypot(base, y0 - yt);
    const s2 = L * 0.18, s1 = s2 + 62;
    const g = `<g transform="rotate(${-th} ${x0} ${y0})">` +
      `<rect x="${x0 + s2}" y="${y0 - 24}" width="40" height="24" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` +
      `<rect x="${x0 + s1}" y="${y0 - 24}" width="40" height="24" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>` +
      `<line x1="${x0 + s2 + 40}" y1="${y0 - 12}" x2="${x0 + s1}" y2="${y0 - 12}" stroke="#000" stroke-width="1.5"/>` +
      `<line x1="${x0 + s1 + 40}" y1="${y0 - 12}" x2="${x0 + s1 + 95}" y2="${y0 - 12}" stroke="#000" stroke-width="2" marker-end="url(#ah4)"/></g>`;
    const P = (s, h) => [x0 + s * Math.cos(r) - h * Math.sin(r), y0 - s * Math.sin(r) - h * Math.cos(r)];
    const l2 = P(s2 + 20, 38), l1 = P(s1 + 20, 38), lf = P(s1 + 85, 26);
    return svg(`<path d="M${x0},${y0} L${xt},${y0} L${xt},${yt} z" fill="#eee" stroke="#000" stroke-width="1.5"/>` + g +
      tx(l2[0], l2[1], `${m2} kg`) + tx(l1[0], l1[1], `${m1} kg`) + tx(lf[0], lf[1], "F", { i: 1 }) +
      arcD(x0, y0, 36, th) + tx(x0 + 44, y0 - 3, `${th}°`, { a: "start" }) + tx(xt - 50, y0 + 18, mu("k", muk)), 280, 182);
  }

  const kin = (a, d, want) => want === "v"
    ? [S.say(`Now $a$ is known. We know $v_i = 0$, $a$ and the distance, with no time given. Use the $v^2$ equation:`),
      S.lines([`v_f^2 &= v_i^2 + 2ax_f`, `v_f &= \\sqrt{2ax_f}`, `v_f &= \\sqrt{2(${sf(a)})(${d})} = ${q(Math.sqrt(2 * a * d), U.ms)}`])]
    : [S.say(`Now $a$ is known. We know $v_i = 0$, $a$ and the distance, and want the time. Use the $x_f$ equation:`),
      S.lines([`x_f &= \\tfrac{1}{2}at^2 + v_i t`, `x_f &= \\tfrac{1}{2}at^2`, `t &= \\sqrt{\\dfrac{2x_f}{a}}`, `t &= \\sqrt{\\dfrac{2(${d})}{${sf(a)}}} = ${q(Math.sqrt(2 * d / a), U.s)}`])];
  const kinPart = (a, d, want) => want === "v" ? num(`Speed after the block moves ${d} m along the ramp`, "v_f", U.ms, Math.sqrt(2 * a * d)) : num(`Time for the block to move ${d} m along the ramp`, "t", U.s, Math.sqrt(2 * d / a));

  // =====================================================================
  // 1. Block on a ramp tied over a pulley to a hanging mass (either way, with or without friction)
  // =====================================================================
  function rampHanger() {
    let th, mb, mh, mk, up, a;
    const wantUp = Math.random() < 0.5;   // half the time the block wins and slides down
    do {
      th = rnd(20, 40); mb = rnd(1.0, 6.0, 1); mh = rnd(0.5, 6.0, 1); mk = Math.random() < 0.3 ? 0 : rnd(0.10, 0.30, 2);
      const sn = Math.sin(th * D2R), cs = Math.cos(th * D2R);
      up = mh > mb * sn;
      a = (up ? mh - mb * sn - mk * mb * cs : mb * sn - mh - mk * mb * cs) * G / (mb + mh);
    } while (up !== wantUp || a < 0.6 || a > 6);
    const sn = Math.sin(th * D2R), cs = Math.cos(th * D2R), fr = mk > 0;
    const FT = up ? mh * (G - a) : mh * (G + a), d = rnd(0.8, 2.5, 1), want = pick(["v", "t"]);
    const who = pick(["In Mrs. McCarthy's engineering lab, a", "Mr. Jantz sets up a demo: a", "For a lab, Mrs. Codding's class places a", "A"]);
    const Fkf = fr ? " - F_{kf}" : "", Fkfs = fr ? ` - \\mu_k m_b g\\cos\\theta` : "", Fkfn = fr ? ` - (${mk})(${mb})(9.8)\\cos ${th}^\\circ` : "";
    const blockF = up
      ? [[th, 62, sb("F", "T")], [90 + th, 55, sb("F", "N")], [270, 70, sb("m", "b") + "g"], [180 + th, 70 * sn, sb("F", "gx"), true], [270 + th, 70 * cs, sb("F", "gy"), true], ...(fr ? [[180 + th, 32, sb("F", "kf"), false, 0, -12]] : [])]
      : [[th, 50, sb("F", "T")], ...(fr ? [[th, 30, sb("F", "kf"), false, 0, 12]] : []), [90 + th, 55, sb("F", "N")], [270, 70, sb("m", "b") + "g"], [180 + th, 70 * sn, sb("F", "gx"), true], [270 + th, 70 * cs, sb("F", "gy"), true]];
    const sys = up ? `m_h g - F_{gx}${Fkf} + \\cancel{F_T} - \\cancel{F_T}` : `F_{gx}${Fkf} - m_h g + \\cancel{F_T} - \\cancel{F_T}`;
    return {
      title: "Connected objects: ramp and hanging mass",
      intro: `${who} ${mb} kg block ($m_b$) sits on a ramp tilted at $\\theta = ${th}^\\circ$${fr ? ` ($\\mu_k = ${mk}$)` : " with no friction"}. A string runs from the block up the slope, over a light pulley at the top, to a ${mh} kg hanging mass ($m_h$). The system is released from rest and starts to move. ${DERIVE}`,
      parts: [choice("Direction the block moves along the ramp", ["Up the ramp", "Down the ramp"], up ? 0 : 1),
        num("Acceleration of the system", "a", U.ms2, a), num("Tension in the string", "F_T", U.N, FT), kinPart(a, d, want)],
      diagram: rampHangDiagram({ mb, mh, th, muk: mk }),
      steps: [
        S.part(0, "Which way?"),
        S.say(`Compare the two forces that pull along the string, leaving friction out (friction only resists motion, so it can't pick the direction): the hanging weight $m_h g = (${mh})(9.8) = ${q(mh * G, U.N)}$ and the block's $F_{gx} = m_b g\\sin\\theta = (${mb})(9.8)\\sin ${th}^\\circ = ${q(mb * G * sn, U.N)}$. ${up ? "The hanging weight is bigger, so the hanging mass falls and the block moves <b>up the ramp</b>." : "$F_{gx}$ is bigger, so the block slides <b>down the ramp</b> and lifts the hanging mass."}`),
        S.setup([
          ["Set up", fig([D.fbd(blockF, { tilt: up ? th : 180 + th, flipY: up, note: up ? "Block (+x up the slope)" : "Block (+x down the slope)" }), ""],
            [D.fbd([[90, 50, sb("F", "T")], [270, 70, sb("m", "h") + "g"]], { note: up ? "Hanging mass (+ down)" : "Hanging mass (+ up)" }), ""]) +
            `<p class="small">Positive turns around the pulley: ${up ? "up the slope for the block, down for the hanging mass" : "down the slope for the block, up for the hanging mass"}.${fr ? ` The block moves ${up ? "up" : "down"} the slope, so $F_{kf}$ points ${up ? "down" : "up"} the slope.` : ""}</p>`],
          ["Split", `Tilt the block's axes along the ramp. $F_{gx} = m_b g\\sin\\theta$ (along the slope, downhill) and $F_{gy} = m_b g\\cos\\theta$ (into the ramp). The hanging mass has no angled forces.`],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= ${sys} = (m_b + m_h)a`,
            `\\text{Block, }x\\text{: } \\Sigma F_x &= ${up ? `F_T - F_{gx}${Fkf}` : `F_{gx}${Fkf} - F_T`} = m_b a`,
            ...bal0(`\\text{Block, }y\\text{: } \\Sigma F_y &= F_N - F_{gy} = 0`, "no acceleration into the ramp"),
            `\\text{Hanging: } \\Sigma F_y &= ${up ? "m_h g - F_T" : "F_T - m_h g"} = m_h a`])],
          ["Plan", `Acceleration: use the system (the tension pair cancels).${fr ? " $F_{kf} = \\mu_k F_N$, and $F_N$ comes from the block's y equation." : ""} Tension: use one object, then check with the other. ${want === "v" ? "Speed" : "Time"}: kinematics last.`],
        ]),
        S.part(1, "Acceleration"),
        S.say("Solve for acceleration: use the system. $F_T$ is internal, so it cancels."),
        ...(fr ? [S.say("Friction depends on $F_N$. From the block's y equation:"), S.lines([`F_N &= m_b g\\cos\\theta`])] : []),
        S.say(`Substitute $F_{gx} = m_b g\\sin\\theta$${fr ? " and $F_{kf} = \\mu_k F_N = \\mu_k m_b g\\cos\\theta$" : ""}:`),
        S.lines(up ? [`m_h g - m_b g\\sin\\theta${Fkfs} &= (m_b + m_h)a`, `a &= \\dfrac{m_h g - m_b g\\sin\\theta${Fkfs}}{m_b + m_h}`,
          `a &= \\dfrac{(${mh})(9.8) - (${mb})(9.8)\\sin ${th}^\\circ${Fkfn}}{${mb} + ${mh}} = ${q(a, U.ms2)}`]
          : [`m_b g\\sin\\theta${Fkfs} - m_h g &= (m_b + m_h)a`, `a &= \\dfrac{m_b g\\sin\\theta${Fkfs} - m_h g}{m_b + m_h}`,
            `a &= \\dfrac{(${mb})(9.8)\\sin ${th}^\\circ${Fkfn} - (${mh})(9.8)}{${mb} + ${mh}} = ${q(a, U.ms2)}`]),
        S.part(2, "Tension"),
        S.say("Solve for $F_T$: use one object. Start from the hanging mass's equation and substitute $a$:"),
        S.lines(up ? [`m_h g - F_T &= m_h a`, `F_T &= m_h(g - a)`, `F_T &= (${mh})(9.8 - ${sf(a)}) = ${q(FT, U.N)}`]
          : [`F_T - m_h g &= m_h a`, `F_T &= m_h(g + a)`, `F_T &= (${mh})(9.8 + ${sf(a)}) = ${q(FT, U.N)}`]),
        S.say(`Check with the block's x equation: $${up ? `F_T = m_b a + m_b g\\sin\\theta${fr ? " + \\mu_k m_b g\\cos\\theta" : ""}` : `F_T = m_b g\\sin\\theta${Fkfs} - m_b a`} = ${q(up ? mb * (a + G * sn + mk * G * cs) : mb * (G * sn - mk * G * cs - a), U.N)}$. Same answer. ${up ? "$F_T$ is less than $m_h g$ because the hanging mass speeds up on the way down." : "$F_T$ is more than $m_h g$ because the hanging mass speeds up on the way up."}`),
        S.part(3, want === "v" ? "Speed" : "Time"),
        ...kin(a, d, want),
      ],
    };
  }

  // =====================================================================
  // 2. Rough table: static friction holds it, then a bigger hanging mass makes it slide
  // =====================================================================
  function roughTable() {
    let mb, ms, mk, mhMax, mh, a;
    do {
      mb = rnd(1.0, 5.0, 1); ms = rnd(0.30, 0.60, 2); mk = +(ms - rnd(0.08, 0.20, 2)).toFixed(2);
      mhMax = ms * mb; mh = +(mhMax * rnd(1.4, 2.6, 2)).toFixed(1);
      a = (mh - mk * mb) * G / (mb + mh);
    } while (mk < 0.10 || a < 0.8 || mh <= mhMax * 1.2);
    const FT = mh * (G - a), d = rnd(0.40, 1.20, 2);
    const [who, obj] = pick([["Mr. Peck", "A bag of dog food"], ["Mrs. Kraus", "A box of gym equipment"], ["Mr. Jantz", "A lab block"], ["Mrs. Codding", "A crate of glassware"]]);
    return {
      title: "Connected objects: rough table, static then kinetic",
      intro: `${obj} ($m_b = ${mb}\\text{ kg}$) sits on a level table. ${who} ties it to a string that runs over a light pulley at the edge of the table to a hanging bucket. Between the block and the table, $\\mu_s = ${ms}$ and $\\mu_k = ${mk}$. Sand is poured into the bucket, so the hanging mass ($m_h$) slowly grows. ${DERIVE}`,
      parts: [num("Largest hanging mass that keeps the block at rest", "m_{h,\\max}", U.kg, mhMax),
        num(`The hanging mass is now ${mh} kg and the block slides. Acceleration of the system`, "a", U.ms2, a),
        num(`Tension in the string while it slides (hanging mass ${mh} kg)`, "F_T", U.N, FT),
        num(`Speed after the block slides ${d} m`, "v_f", U.ms, Math.sqrt(2 * a * d))],
      diagram: tableDiagram({ blocks: [mb], mh: '<tspan font-style="italic">m</tspan><tspan baseline-shift="sub" font-size="9">h</tspan> = ?', note: `${mu("s", ms)},  ${mu("k", mk)}` }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [180, 45, sb("F", "f")], [90, 50, sb("F", "N")], [270, 50, sb("m", "b") + "g"]], { note: "Block (+ toward the pulley)" }), ""],
            [D.fbd([[90, 50, sb("F", "T")], [270, 60, sb("m", "h") + "g"]], { note: "Hanging mass (+ down)" }), ""]) +
            `<p class="small">Positive turns around the pulley. $F_f$ is static friction ($F_{sf}$) while the block is at rest and kinetic friction ($F_{kf}$) once it slides.</p>`],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= m_h g - F_f + \\cancel{F_T} - \\cancel{F_T} = (m_b + m_h)a`, ...bal0(`\\text{Block, }y\\text{: } \\Sigma F_y &= F_N - m_b g = 0`, "no vertical acceleration"), `\\text{Hanging: } \\Sigma F_y &= m_h g - F_T = m_h a`])],
          ["Plan", `(a) At rest, $a = 0$, and static friction can be at most $\\mu_s F_N$. (b) Sliding: same system equation with $F_{kf} = \\mu_k F_N$. (c) Tension: one object. (d) Kinematics.`],
        ]),
        S.part(0, "Largest hanging mass"),
        S.say("At rest, $a = 0$. Start from the system equation with static friction:"),
        S.lines([`m_h g - F_{sf} &= 0`, `F_{sf} &= m_h g`]),
        S.say("Static friction can be at most $\\mu_s F_N = \\mu_s m_b g$ ($F_N$ from the block's y equation). The largest hanging mass uses all of it:"),
        S.lines([`m_{h,\\max}\\, g &= \\mu_s m_b g`, `m_{h,\\max} &= \\mu_s m_b`, `m_{h,\\max} &= (${ms})(${mb}) = ${q(mhMax, U.kg)}`]),
        S.say("Check: $g$ cancels, so this works the same on any planet."),
        S.part(1, "Acceleration"),
        S.say("Now it slides: kinetic friction, $F_{kf} = \\mu_k m_b g$. Start from the system equation. $F_T$ is internal, so it cancels:"),
        S.lines([`m_h g - \\mu_k m_b g &= (m_b + m_h)a`, `a &= \\dfrac{m_h g - \\mu_k m_b g}{m_b + m_h}`, `a &= \\dfrac{(${mh})(9.8) - (${mk})(${mb})(9.8)}{${mb} + ${mh}} = ${q(a, U.ms2)}`]),
        S.part(2, "Tension"),
        S.say("Use one object. Start from the hanging mass's equation:"),
        S.lines([`m_h g - F_T &= m_h a`, `F_T &= m_h(g - a)`, `F_T &= (${mh})(9.8 - ${sf(a)}) = ${q(FT, U.N)}`]),
        S.say(`Check with the block: $F_T = m_b a + \\mu_k m_b g = ${q(mb * a + mk * mb * G, U.N)}$. Same answer.`),
        S.part(3, "Speed"),
        ...kin(a, d, "v"),
      ],
    };
  }

  // =====================================================================
  // 3. Two blocks in a line on a table, pulled by a hanging mass (two tensions)
  // =====================================================================
  function tableTrain() {
    let m1, m2, m3, mk, a;
    do {
      m1 = rnd(0.5, 3.0, 1); m2 = rnd(0.5, 3.0, 1); m3 = rnd(0.5, 3.0, 1); mk = Math.random() < 0.3 ? 0 : rnd(0.10, 0.30, 2);
      a = (m3 - mk * (m1 + m2)) * G / (m1 + m2 + m3);
    } while (a < 0.8);
    const fr = mk > 0, T1 = m1 * (a + mk * G), T2 = m3 * (G - a), d = rnd(0.40, 1.20, 2);
    const k = fr ? (x, s) => ` - \\mu_k ${s} g` : () => "";
    return {
      title: "Connected objects: two blocks and a hanging mass",
      intro: `Two blocks sit in a line on a level table: block 1 ($m_1 = ${m1}\\text{ kg}$) is tied by string A to block 2 ($m_2 = ${m2}\\text{ kg}$). String B runs from block 2 over a light pulley at the edge of the table to a hanging mass ($m_3 = ${m3}\\text{ kg}$). ${fr ? `Both blocks have $\\mu_k = ${mk}$ with the table.` : "The table is frictionless."} The system is released from rest. ${DERIVE}`,
      parts: [num("Acceleration of the system", "a", U.ms2, a), num("Tension in string A (between the blocks)", "F_{TA}", U.N, T1),
        num("Tension in string B (to the hanging mass)", "F_{TB}", U.N, T2), num(`Speed after the blocks move ${d} m`, "v_f", U.ms, Math.sqrt(2 * a * d))],
      diagram: tableDiagram({ blocks: [m1, m2], mh: m3, note: fr ? mu("k", mk) : "frictionless" }),
      steps: [
        S.setup([
          ["Set up", fig(
            [D.fbd([[0, 55, sb("F", "TA")], ...(fr ? [[180, 35, sb("F", "kf1")]] : []), [90, 45, sb("F", "N1")], [270, 45, sb("m", "1") + "g"]], { note: "Block 1 (+ toward the pulley)" }), ""],
            [D.fbd([[0, 65, sb("F", "TB")], [180, 45, sb("F", "TA")], ...(fr ? [[180, 30, sb("F", "kf2"), false, 0, 12]] : []), [90, 45, sb("F", "N2")], [270, 45, sb("m", "2") + "g"]], { note: "Block 2" }), ""],
            [D.fbd([[90, 50, sb("F", "TB")], [270, 65, sb("m", "3") + "g"]], { note: "Hanging mass (+ down)" }), ""]) +
            `<p class="small">Positive turns around the pulley: toward the pulley on the table, down for the hanging mass.</p>`],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= m_3 g${fr ? " - F_{kf1} - F_{kf2}" : ""} + \\cancel{F_{TA}} - \\cancel{F_{TA}} + \\cancel{F_{TB}} - \\cancel{F_{TB}}`, `\\qquad = (m_1 + m_2 + m_3)a`,
            `\\text{Block 1: } \\Sigma F_x &= F_{TA}${fr ? " - F_{kf1}" : ""} = m_1 a`, `\\text{Block 2: } \\Sigma F_x &= F_{TB} - F_{TA}${fr ? " - F_{kf2}" : ""} = m_2 a`, `\\text{Hanging: } \\Sigma F_y &= m_3 g - F_{TB} = m_3 a`])],
          ["Plan", `Acceleration: use the system (both tension pairs are internal and cancel).${fr ? " Each block's $F_N$ equals its weight (no vertical acceleration), so $F_{kf} = \\mu_k m g$." : ""} Each tension: use the one object at the end of that string (block 1 for A, the hanging mass for B), then check with block 2.`],
        ]),
        S.part(0, "Acceleration"),
        S.say("Solve for acceleration: use the system. Both tensions are internal, so they cancel:"),
        S.lines([`m_3 g${fr ? " - \\mu_k(m_1 + m_2)g" : ""} &= (m_1 + m_2 + m_3)a`, `a &= \\dfrac{m_3 g${fr ? " - \\mu_k(m_1 + m_2)g" : ""}}{m_1 + m_2 + m_3}`,
          `a &= \\dfrac{(${m3})(9.8)${fr ? ` - (${mk})(${m1} + ${m2})(9.8)` : ""}}{${m1} + ${m2} + ${m3}} = ${q(a, U.ms2)}`]),
        S.part(1, "Tension in string A"),
        S.say("Use one object. Block 1 only has string A pulling it forward:"),
        S.lines([`F_{TA}${k(0, "m_1")} &= m_1 a`, `F_{TA} &= m_1 a${fr ? " + \\mu_k m_1 g" : ""}`, `F_{TA} &= (${m1})(${sf(a)})${fr ? ` + (${mk})(${m1})(9.8)` : ""} = ${q(T1, U.N)}`]),
        S.part(2, "Tension in string B"),
        S.say("Use one object. Start from the hanging mass's equation:"),
        S.lines([`m_3 g - F_{TB} &= m_3 a`, `F_{TB} &= m_3(g - a)`, `F_{TB} &= (${m3})(9.8 - ${sf(a)}) = ${q(T2, U.N)}`]),
        S.say(`Check with block 2: $F_{TB} - F_{TA}${fr ? " - \\mu_k m_2 g" : ""} = ${q(T2 - T1 - mk * m2 * G, U.N)}$ and $m_2 a = ${q(m2 * a, U.N)}$. They match. String B pulls more blocks than string A, so $F_{TB} > F_{TA}$.`),
        S.part(3, "Speed"),
        ...kin(a, d, "v"),
      ],
    };
  }

  // =====================================================================
  // 4. Stacked blocks: static friction between them, largest pull before the top slips
  // =====================================================================
  function stackedBlocks() {
    const top = Math.random() < 0.35;
    let mt, mb, ms, mf, Fmax, amax;
    do {
      mt = rnd(1.0, 5.0, 1); mb = rnd(2.0, 10.0, 1); ms = rnd(0.25, 0.60, 2); mf = !top && Math.random() < 0.45 ? rnd(0.05, 0.20, 2) : 0;
      amax = top ? ms * mt * G / mb : ms * G;
      Fmax = top ? (mt + mb) * amax : (mt + mb) * (ms + mf) * G;
    } while ((top && (mt >= mb * 0.8 || amax < 0.5)) || Fmax > 150);
    const F = Math.max(1, Math.round(Fmax * rnd(0.40, 0.75, 2))), a = (F - mf * (mt + mb) * G) / (mt + mb), fs = top ? mb * a : mt * a;
    if (a < 0.2) return stackedBlocks();
    const who = pick(["Mr. Jantz", "Mrs. Luksic", "Dr. Shafer", "Mrs. McCarthy", "Mr. Graham"]), fl = mf > 0;
    const pulled = top ? "top" : "bottom", other = top ? "bottom" : "top";
    const intro = `A ${mt} kg block ($m_t$) sits on top of a ${mb} kg block ($m_b$). The coefficient of static friction between the two blocks is $\\mu_s = ${ms}$. ${fl ? `Between the bottom block and the floor, $\\mu_k = ${mf}$.` : "The floor is frictionless."} ${who} pulls the ${pulled} block with a horizontal rope (force $F$), starting from rest. ${DERIVE}`;
    const parts = [num(`Largest acceleration the ${other} block can have without the blocks slipping`, "a_{\\max}", U.ms2, amax),
      num("Largest pull before the blocks slip", "F_{\\max}", U.N, Fmax),
      num(`${who} pulls with ${F} N instead. Static friction force on the ${other} block`, "F_{sf}", U.N, fs)];
    const topFBD = top ? [[0, 65, "F"], [180, 40, sb("F", "sf")], [90, 45, sb("F", "N,t")], [270, 45, sb("m", "t") + "g"]]
      : [[0, 45, sb("F", "sf")], [90, 45, sb("F", "N,t")], [270, 45, sb("m", "t") + "g"]];
    const botFBD = top ? [[0, 40, sb("F", "sf")], [90, 60, sb("F", "N,floor")], [270, 40, sb("F", "N,t"), false, 12], [270, 60, sb("m", "b") + "g"]]
      : [[0, 65, "F"], [180, 45, sb("F", "sf")], ...(fl ? [[180, 30, sb("F", "kf"), false, 0, 14]] : []), [90, 60, sb("F", "N,floor")], [270, 40, sb("F", "N,t"), false, 12], [270, 60, sb("m", "b") + "g"]];
    const setup = S.setup([
      ["Set up", fig([D.fbd(topFBD, { note: "Top block (+ = direction of the pull)" }), ""], [D.fbd(botFBD, { note: "Bottom block" }), ""]) +
        `<p class="small">Static friction is a third-law pair: the bottom block pushes the top block ${top ? "backward" : "forward"}, and the top block pushes the bottom block ${top ? "forward" : "backward"}. While they don't slip, both blocks have the same $a$.</p>`],
      ["Split", S.noSplit],
      ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= F${fl ? " - F_{kf}" : ""} + \\cancel{F_{sf}} - \\cancel{F_{sf}} = (m_t + m_b)a`,
        top ? `\\text{Bottom: } \\Sigma F_x &= F_{sf} = m_b a` : `\\text{Top: } \\Sigma F_x &= F_{sf} = m_t a`,
        ...bal0(`\\text{Top, }y\\text{: } \\Sigma F_y &= F_{N,t} - m_t g = 0`, "no vertical acceleration"),
        ...(fl ? [...bal0(`\\text{Bottom, }y\\text{: } \\Sigma F_y &= F_{N,\\text{floor}} - F_{N,t} - m_b g = 0`, "no vertical acceleration")] : [])])],
      ["Plan", `The ${other} block is moved only by static friction, which can be at most $\\mu_s F_{N,t} = \\mu_s m_t g$. That limits its acceleration. Then the system equation gives the largest $F$. For the ${F} N pull: system for $a$, then one object (the ${other} block) for $F_{sf}$.`],
    ]);
    return {
      title: "Connected objects: stacked blocks",
      intro, parts,
      diagram: stackDiagram({ mt, mb, mus: ms, muf: mf, top }),
      steps: [setup,
        S.part(0, "Largest acceleration"),
        S.say(`Use one object: the ${other} block. Only static friction pushes it forward, and at the most $F_{sf} = \\mu_s m_t g$ (with $F_{N,t} = m_t g$ from the top block's y equation):`),
        S.lines(top ? [`F_{sf} &= m_b a`, `\\mu_s m_t g &= m_b a_{\\max}`, `a_{\\max} &= \\dfrac{\\mu_s m_t g}{m_b}`, `a_{\\max} &= \\dfrac{(${ms})(${mt})(9.8)}{${mb}} = ${q(amax, U.ms2)}`]
          : [`F_{sf} &= m_t a`, `\\mu_s m_t g &= m_t a_{\\max}`, `a_{\\max} &= \\mu_s g`, `a_{\\max} &= (${ms})(9.8) = ${q(amax, U.ms2)}`]),
        S.part(1, "Largest pull"),
        S.say(`Use the system. The static friction pair is internal, so it cancels.${fl ? " The floor's normal force holds up both blocks: $F_{N,\\text{floor}} = (m_t + m_b)g$, so $F_{kf} = \\mu_k(m_t + m_b)g$." : ""}`),
        S.lines(top ? [`F &= (m_t + m_b)a`, `F_{\\max} &= (m_t + m_b)\\dfrac{\\mu_s m_t g}{m_b}`, `F_{\\max} &= (${mt} + ${mb})\\dfrac{(${ms})(${mt})(9.8)}{${mb}} = ${q(Fmax, U.N)}`]
          : fl ? [`F - \\mu_k(m_t + m_b)g &= (m_t + m_b)a`, `F_{\\max} &= (m_t + m_b)\\mu_s g + \\mu_k(m_t + m_b)g`, `F_{\\max} &= (\\mu_s + \\mu_k)(m_t + m_b)g`, `F_{\\max} &= (${ms} + ${mf})(${mt} + ${mb})(9.8) = ${q(Fmax, U.N)}`]
            : [`F &= (m_t + m_b)a`, `F_{\\max} &= \\mu_s(m_t + m_b)g`, `F_{\\max} &= (${ms})(${mt} + ${mb})(9.8) = ${q(Fmax, U.N)}`]),
        S.part(2, `Static friction with a ${F} N pull`),
        S.say(`${F} N is less than $F_{\\max}$, so the blocks move together. Solve for acceleration: use the system:`),
        S.lines([`F${fl ? " - \\mu_k(m_t + m_b)g" : ""} &= (m_t + m_b)a`, `a &= \\dfrac{F${fl ? " - \\mu_k(m_t + m_b)g" : ""}}{m_t + m_b}`, `a &= \\dfrac{${F}${fl ? ` - (${mf})(${mt} + ${mb})(9.8)` : ""}}{${mt} + ${mb}} = ${q(a, U.ms2)}`]),
        S.say(`Use one object, the ${other} block:`),
        S.lines(top ? [`F_{sf} &= m_b a`, `F_{sf} &= (${mb})(${sf(a)}) = ${q(fs, U.N)}`] : [`F_{sf} &= m_t a`, `F_{sf} &= (${mt})(${sf(a)}) = ${q(fs, U.N)}`]),
        S.say(`Check: $${q(fs, U.N)}$ is less than the most static friction can give, $\\mu_s m_t g = ${q(ms * mt * G, U.N)}$, so the blocks really don't slip.`),
      ],
    };
  }

  // =====================================================================
  // 5. Two sleds tied together, pulled up a rough slope (tension doesn't depend on θ or μk)
  // =====================================================================
  function sledsRamp() {
    let m1, m2, th, mk, F, a;
    do {
      m1 = rnd(5, 25, 0); m2 = rnd(5, 25, 0); th = rnd(10, 25); mk = rnd(0.05, 0.20, 2); F = rnd(80, 300, -1) || 100;
      a = F / (m1 + m2) - G * (Math.sin(th * D2R) + mk * Math.cos(th * D2R));
    } while (a < 0.3 || a > 4);
    const T = m2 * F / (m1 + m2), sn = Math.sin(th * D2R), cs = Math.cos(th * D2R), t = rnd(2.0, 5.0, 1);
    const change = pick([
      { what: "the hill were steeper (same pull, and the sleds still speed up)", ans: 2, why: "$\\theta$ is not in the expression, so the tension stays the same (the acceleration drops, but the rope only has to give the back sled its share)." },
      { what: "both sleds had twice the coefficient of friction (same pull, and the sleds still speed up)", ans: 2, why: "$\\mu_k$ is not in the expression, so the tension stays the same." },
      { what: "Mr. White pulled twice as hard", ans: 0, why: "$F$ is on top, to the first power, so the tension doubles." },
      { what: "the front sled's mass were doubled", ans: 1, why: "$m_1$ is only in the bottom, so the tension decreases (but not all the way to half, because $m_2$ is also in the bottom)." },
    ]);
    return {
      title: "Connected objects: two sleds pulled up a hill",
      intro: `Mr. White pulls two sleds of equipment up a snowy hill tilted at $\\theta = ${th}^\\circ$. He pulls the front sled ($m_1 = ${m1}\\text{ kg}$) with a rope parallel to the slope ($F = ${F}\\text{ N}$). A second rope ties the back sled ($m_2 = ${m2}\\text{ kg}$) to the front sled. Both sleds have $\\mu_k = ${mk}$ with the snow, and they start from rest. ${DERIVE}`,
      parts: [num("Acceleration of the sleds", "a", U.ms2, a), num("Tension in the rope between the sleds", "F_T", U.N, T),
        num(`Distance the sleds move up the hill in ${t} s`, "x_f", U.m, 0.5 * a * t * t),
        choice(`Use your expression for the tension: if ${change.what}, the tension between the sleds would`, ["Increase", "Decrease", "Stay the same"], change.ans)],
      diagram: sledsDiagram({ m1, m2, th, muk: mk }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[th, 70, "F"], [180 + th, 35, sb("F", "T"), false, 0, -12], [180 + th, 28, sb("F", "kf1"), false, 0, 12], [90 + th, 50, sb("F", "N1")], [270, 60, sb("m", "1") + "g"]], { tilt: th, flipY: true, note: "Front sled (+x up the slope)" }), ""],
            [D.fbd([[th, 50, sb("F", "T")], [180 + th, 30, sb("F", "kf2"), false, 0, 12], [90 + th, 45, sb("F", "N2")], [270, 55, sb("m", "2") + "g"]], { tilt: th, flipY: true, note: "Back sled (+x up the slope)" }), ""])],
          ["Split", `Tilt the axes along the slope. Each sled's weight splits into $mg\\sin\\theta$ (down the slope) and $mg\\cos\\theta$ (into the slope). The sleds move up, so friction points down the slope.`],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= F - (m_1 + m_2)g\\sin\\theta - F_{kf1} - F_{kf2} + \\cancel{F_T} - \\cancel{F_T}`, `\\qquad = (m_1 + m_2)a`,
            `\\text{Back sled, }x\\text{: } \\Sigma F_x &= F_T - m_2 g\\sin\\theta - F_{kf2} = m_2 a`, ...bal0(`\\text{Each sled, }y\\text{: } \\Sigma F_y &= F_N - mg\\cos\\theta = 0`, "no acceleration off the slope")])],
          ["Plan", "Acceleration: use the system (the rope pair cancels). $F_{kf} = \\mu_k mg\\cos\\theta$ for each sled. Tension: use one object, the back sled. Distance: kinematics."],
        ]),
        S.part(0, "Acceleration"),
        S.say("Solve for acceleration: use the system. Substitute $F_{kf1} + F_{kf2} = \\mu_k(m_1 + m_2)g\\cos\\theta$:"),
        S.lines([`F - (m_1 + m_2)g\\sin\\theta - \\mu_k(m_1 + m_2)g\\cos\\theta &= (m_1 + m_2)a`, `a &= \\dfrac{F}{m_1 + m_2} - g\\sin\\theta - \\mu_k g\\cos\\theta`,
          `a &= \\dfrac{${F}}{${m1} + ${m2}} - (9.8)\\sin ${th}^\\circ - (${mk})(9.8)\\cos ${th}^\\circ = ${q(a, U.ms2)}`]),
        S.part(1, "Tension"),
        S.say("Use one object: the back sled. Start from its x equation:"),
        S.lines([`F_T - m_2 g\\sin\\theta - \\mu_k m_2 g\\cos\\theta &= m_2 a`, `F_T &= m_2 a + m_2 g\\sin\\theta + \\mu_k m_2 g\\cos\\theta`]),
        S.say("Substitute $a$. The $g\\sin\\theta$ and $\\mu_k g\\cos\\theta$ terms cancel:"),
        S.lines([`F_T &= m_2\\left(\\dfrac{F}{m_1 + m_2} - g\\sin\\theta - \\mu_k g\\cos\\theta\\right) + m_2 g\\sin\\theta + \\mu_k m_2 g\\cos\\theta`,
          `F_T &= \\dfrac{m_2 F}{m_1 + m_2}`, `F_T &= \\dfrac{(${m2})(${F})}{${m1} + ${m2}} = ${q(T, U.N)}`]),
        S.say(`Check with the front sled: $F - F_T - m_1 g\\sin\\theta - \\mu_k m_1 g\\cos\\theta = ${q(F - T - m1 * G * sn - mk * m1 * G * cs, U.N)}$ and $m_1 a = ${q(m1 * a, U.N)}$. They match.`),
        S.part(2, "Distance"),
        S.say("Now $a$ is known. We know $v_i = 0$, $a$ and the time. Use the $x_f$ equation:"),
        S.lines([`x_f &= \\tfrac{1}{2}at^2 + v_i t`, `x_f &= \\tfrac{1}{2}at^2`, `x_f &= \\tfrac{1}{2}(${sf(a)})(${t})^2 = ${q(0.5 * a * t * t, U.m)}`]),
        S.part(3, "Use your expression"),
        S.say(`$F_T = \\dfrac{m_2 F}{m_1 + m_2}$. ${change.why}`),
      ],
    };
  }

  Object.assign(window.PRACTICE, {
    rampHanger: { name: "Connected Objects: Ramp and Hanging Mass", gen: rampHanger },
    roughTable: { name: "Connected Objects: Rough Table, Static then Kinetic", gen: roughTable },
    tableTrain: { name: "Connected Objects: Two Blocks and a Hanging Mass", gen: tableTrain },
    stackedBlocks: { name: "Connected Objects: Stacked Blocks", gen: stackedBlocks },
    sledsRamp: { name: "Connected Objects: Two Sleds Pulled up a Hill", gen: sledsRamp },
  });
})();
