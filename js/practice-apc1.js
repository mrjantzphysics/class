// AP Physics C Unit 1 (Kinematics) online practice bank, part 1: Sections 1.1–1.3 (Riley 12-18).
// Same engine and structure as the Unit 2–4 banks, whose helpers it reuses (js/practice-apc3.js). Each problem type is our own
// version of end-of-chapter questions in Knight, Physics for Scientists and Engineers, Ch. 1 "Concepts of Motion",
// Ch. 2 "Kinematics in One Dimension", Ch. 3 "Vectors and Coordinate Systems" and Ch. 4 "Kinematics in Two Dimensions";
// the book is credited by question number only (book text stays private). Every solution starts from a fundamental equation
// (Riley 12-18): a definition (v = dx/dt, a = dv/dt, v_avg = Δx/Δt, A_x = A cos θ, ...) or a kinematics equation in Riley's
// order (x_f = ½at² + v_i t + x_i; v_f = at + v_i; v_f² = v_i² + 2a(x_f − x_i)). g = 10 m/s².
(function () {
  const H = window.APC_PRACTICE3 && window.APC_PRACTICE3._h;
  if (!H) return;
  const { D2R, sf, S, pick, shuffle, U, q, num, choice, mc, L, G, credit, cosd, sind, graph, curve, svg, tx, ln } = H;
  const P = {};
  const an = n => { const t = String(n).replace(/^[-−]/, ""), w = t.split(".")[0]; return /^8/.test(t) || /^(11|18)(\d{3})?$/.test(w) ? "an" : "a"; };
  const An = n => an(n) === "an" ? "An" : "A";
  const pv = v => (v < 0 ? `(${sf(v)})` : sf(v));          // signed value inside a product
  const sgn = v => (v < 0 ? "-" : "+");
  const atan = (y, x) => Math.atan2(y, x) / D2R;
  const UU = { ...U, deg: "^\\circ", km: "\\text{ km}", h: "\\text{ h}", ms3: "\\text{ m/s}^3" };
  // kinematics equations in Riley's order (x or y)
  const K = (c = "x") => ({
    pos: `${c}_f = \\tfrac{1}{2}a t^2 + v_i t + ${c}_i`,
    vel: `v_f = a t + v_i`,
    vsq: `v_f^2 = v_i^2 + 2a(${c}_f - ${c}_i)`,
  });
  const quadRoot = (A, B, C, big = true) => { const d = Math.sqrt(B * B - 4 * A * C); const r1 = (-B + d) / (2 * A), r2 = (-B - d) / (2 * A); return big ? Math.max(r1, r2) : Math.min(r1, r2); };

  // ---------- figures ----------
  // vectors drawn from the origin on x-y axes. vs: [{x, y, label, c}]; opts.arc: {from (deg), to (deg), label} drawn at the origin
  function vecFig(vs, opts = {}) {
    const cx = 140, cy = 100, R = 72, big = Math.max(...vs.map(v => Math.hypot(v.x, v.y))) || 1;
    let g = ln(cx - 120, cy, cx + 120, cy, { w: 0.8, c: "#888", ar: 1 }) + ln(cx, cy + 85, cx, cy - 88, { w: 0.8, c: "#888", ar: 1 }) +
      tx(cx + 122, cy + 15, "x", { i: 1, a: "end", s: 12 }) + tx(cx - 6, cy - 80, "y", { i: 1, a: "end", s: 12 });
    if (opts.arc) { const r = 26, a0 = opts.arc.from * D2R, a1 = opts.arc.to * D2R, sweep = opts.arc.to > opts.arc.from ? 0 : 1, mid = (a0 + a1) / 2;
      g += `<path d="M${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy - r * Math.sin(a0)).toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy - r * Math.sin(a1)).toFixed(1)}" fill="none" stroke="#000"/>` +
        tx(cx + 44 * Math.cos(mid), cy - 44 * Math.sin(mid) + 4, opts.arc.label, { s: 11 }); }
    vs.forEach(v => { const k = R / big, x2 = cx + v.x * k, y2 = cy - v.y * k, ux = v.x / (Math.hypot(v.x, v.y) || 1), uy = v.y / (Math.hypot(v.x, v.y) || 1);
      g += ln(cx, cy, x2, y2, { c: v.c || "#1a4fb0", ar: 1, w: 2.2 }) + tx(x2 + 12 * ux, y2 - 12 * uy + 4, v.label, { s: 12, i: 1, c: v.c || "#1a4fb0" }); });
    return svg(g, 280, 195);
  }
  // a projectile path. launch at height h (m) with vx, vy (m/s); ground at y = 0 (or a cliff top at height top, landing at xLand)
  function projFig({ h = 0, vx, vy, label = "", top = null, ledge = true, tLand }) {
    const T = tLand, xs = [], n = 40;
    for (let i = 0; i <= n; i++) { const t = T * i / n; xs.push([vx * t, h + vy * t - 0.5 * G * t * t]); }
    const xMax = Math.max(...xs.map(p => p[0]), 1), yMax = Math.max(...xs.map(p => p[1]), h, top || 0, 1);
    const ox = 40, gy = 160, k = Math.min(200 / xMax, 120 / yMax), X = x => ox + x * k, Y = y => gy - y * k;
    let g = ln(10, gy, 270, gy, { w: 1.5 });
    if (h > 0 && ledge) g += `<rect x="${ox - 30}" y="${Y(h)}" width="30" height="${gy - Y(h)}" fill="#eee" stroke="#000"/>` + tx(ox - 15, (Y(h) + gy) / 2 + 4, `${sf(h)} m`, { s: 10 });
    if (top != null) { const xl = xs[xs.length - 1][0]; g += `<rect x="${X(xl) - 4}" y="${Y(top)}" width="${270 - X(xl) + 4}" height="${gy - Y(top)}" fill="#eee" stroke="#000"/>`; }
    g += `<polyline points="${xs.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" fill="none" stroke="#1a4fb0" stroke-width="2" stroke-dasharray="5 3"/>`;
    const sp = Math.hypot(vx, vy), ux = vx / sp, uy = vy / sp;
    g += `<circle cx="${X(0)}" cy="${Y(h)}" r="5" fill="#e8b48a" stroke="#000"/>` + ln(X(0), Y(h), X(0) + 40 * ux, Y(h) - 40 * uy, { c: "#000", ar: 1, w: 2 }) + tx(X(0) + 40 * ux - 6, Y(h) - 40 * uy - 12, label, { s: 11, a: "end" });
    return svg(g, 280, 175);
  }
  // a river seen from above: banks, current arrow, and an arrow for the boat's heading (deg from straight across; + = upstream)
  function riverFig({ w, cur, head = 0, label = "" }) {
    let g = `<rect x="10" y="40" width="260" height="110" fill="#e4eef8" stroke="none"/>` + ln(10, 40, 270, 40, { w: 2 }) + ln(10, 150, 270, 150, { w: 2 }) +
      ln(170, 95, 240, 95, { ar: 1, w: 2 }) + tx(205, 88, `current ${cur}`, { s: 11 }) + tx(30, 100, `${w}`, { s: 11, a: "start" });
    const a = head * D2R, x0 = 110, y0 = 145, L1 = 80;
    g += `<rect x="${x0 - 8}" y="${y0 - 4}" width="16" height="10" fill="#f2e6cf" stroke="#000"/>` + ln(x0, y0, x0 - L1 * Math.sin(a), y0 - L1 * Math.cos(a), { c: "#1a4fb0", ar: 1, w: 2.2 }) +
      tx(x0 - L1 * Math.sin(a) - 4, y0 - L1 * Math.cos(a) - 6, label, { s: 11, c: "#1a4fb0", a: "end" });
    return svg(g, 280, 160);
  }
  // a circle of radius R with start and end points, angle swept counterclockwise from the start at angle 0 (or start angle a0)
  function circleFig({ sweep, a0 = 0, label = "R", cw = false }) {
    const cx = 140, cy = 95, r = 70, s = cw ? -1 : 1, a1 = a0 + s * sweep;
    const P = a => [cx + r * Math.cos(a * D2R), cy - r * Math.sin(a * D2R)];
    const [x0, y0] = P(a0), [x1, y1] = P(a1);
    return svg(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#999" stroke-width="1.5"/>` + ln(cx, cy, x0, y0, { w: 1, d: 1 }) + tx((cx + x0) / 2, (cy + y0) / 2 - 5, label, { s: 11, i: 1 }) +
      `<circle cx="${x0}" cy="${y0}" r="4" fill="#000"/>` + tx(x0 + 8 * Math.cos(a0 * D2R), y0 - 8 * Math.sin(a0 * D2R) + 4, "start", { s: 10, a: Math.cos(a0 * D2R) >= 0 ? "start" : "end" }) +
      `<circle cx="${x1}" cy="${y1}" r="4" fill="#1a4fb0"/>` + ln(x0, y0, x1, y1, { c: "#1a4fb0", ar: 1, w: 2 }) + tx(x1 + 9 * Math.cos(a1 * D2R), y1 - 9 * Math.sin(a1 * D2R) + 4, "end", { s: 10, a: Math.cos(a1 * D2R) >= 0 ? "start" : "end", c: "#1a4fb0" }) +
      `<circle cx="${cx}" cy="${cy}" r="2" fill="#000"/>`, 280, 190);
  }

  // =====================================================================
  // 1.1 Scalars and vectors
  // =====================================================================

  // Ch. 3 Ex. 6–8, P 32, 33, 36: components from a magnitude and a direction stated several ways
  P.compFromAngle = () => {
    const M = pick([8, 12, 15, 20, 25, 40]), th = pick([20, 30, 35, 40, 50, 60]);
    const kinds = [
      [`${th}° above the $+x$-axis`, th], [`${th}° below the $+x$-axis`, -th], [`${th}° above the $-x$-axis`, 180 - th], [`${th}° below the $-x$-axis`, 180 + th],
      [`${th}° clockwise from the $+y$-axis`, 90 - th], [`${th}° counterclockwise from the $+y$-axis`, 90 + th], [`${th}° to the right of the $-y$-axis`, 270 + th], [`${th}° to the left of the $-y$-axis`, 270 - th]];
    const [desc, phi] = pick(kinds), ctx = pick([["velocity", "\\vec{v}", "m/s", U.ms], ["force", "\\vec{F}", "N", U.N], ["displacement", "\\Delta\\vec{r}", "m", U.m], ["acceleration", "\\vec{a}", "m/s²", U.ms2]]);
    const Ax = M * cosd(phi), Ay = M * sind(phi), c = ctx[1].startsWith("\\Delta") ? "\\Delta r " : ctx[1].replace(/\\vec\{(.+)\}/, "$1");
    const sub = s => ctx[1].startsWith("\\Delta") ? `\\Delta r_${s}` : `${ctx[1].replace(/\\vec\{(.+)\}/, "$1")}_${s}`;
    return { title: "Vector Components From a Direction",
      intro: `${/^[aeiou]/i.test(ctx[0]) ? "An" : "A"} ${ctx[0]} $${ctx[1]}$ has magnitude ${M} ${ctx[2]} and points ${desc}. Calculate its $x$- and $y$-components.` + credit(3, "Exercises 6–8 and Problems 32, 33, 36"),
      diagram: vecFig([{ x: Ax, y: Ay, label: ctx[1].includes("Delta") ? "Δr" : ctx[1].replace(/\\vec\{(.+)\}/, "$1") }]),
      parts: [num(`$x$-component`, sub("x"), ctx[3], Ax, { traps: [[M * sind(phi), "Check which component is next to the angle you used."], [Math.abs(Ax) > 1e-9 ? -Ax : 1e9, "Check the sign: which way does the vector point along $x$?"]] }),
        num(`$y$-component`, sub("y"), ctx[3], Ay, { traps: [[M * cosd(phi), "Check which component is next to the angle you used."], [Math.abs(Ay) > 1e-9 ? -Ay : 1e9, "Check the sign: which way does the vector point along $y$?"]] })],
      steps: [S.say(`First find the direction as an angle $\\phi$ measured counterclockwise from the $+x$-axis. Pointing ${desc} means $\\phi = ${sf(((phi % 360) + 360) % 360)}^\\circ$. Then the components come straight from the definitions:`),
        L([`${sub("x")} = ${c.replace(/_?$/, "")}\\cos\\phi`, `${sub("x")} = (${M})\\cos ${sf(((phi % 360) + 360) % 360)}^\\circ`, `${sub("x")} = ${q(Ax, ctx[3])}`]),
        L([`${sub("y")} = ${c}\\sin\\phi`, `${sub("y")} = (${M})\\sin ${sf(((phi % 360) + 360) % 360)}^\\circ`, `${sub("y")} = ${q(Ay, ctx[3])}`]),
        S.say("Check the signs against the picture: each component points the same way as the arrow along that axis.")] };
  };

  // Ch. 3 Ex. 10, 11, 21: magnitude and direction from components
  P.magDir = () => {
    let ax, ay; do { ax = pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 12]); ay = pick([-8, -6, -5, -4, -3, 3, 4, 5, 6, 8, 9, 12]); } while (Math.abs(Math.abs(ax) - Math.abs(ay)) < 1e-9);
    const M = Math.hypot(ax, ay), ref = atan(Math.abs(ay), Math.abs(ax));
    const dirs = ["above the $+x$-axis", "below the $+x$-axis", "above the $-x$-axis", "below the $-x$-axis"];
    const right = (ax > 0 ? 0 : 2) + (ay > 0 ? 0 : 1);
    const unit = pick([["m", U.m, "\\vec{r}"], ["m/s", U.ms, "\\vec{v}"], ["N", U.N, "\\vec{F}"]]);
    return { title: "Magnitude and Direction From Components",
      intro: `$${unit[2]} = (${ax}\\hat{\\imath} ${ay < 0 ? "-" : "+"} ${Math.abs(ay)}\\hat{\\jmath})$ ${unit[0]}. Calculate its magnitude and its direction.` + credit(3, "Exercises 10, 11 and 21"),
      diagram: vecFig([{ x: ax, y: ay, label: unit[2].replace(/\\vec\{(.+)\}/, "$1") }], { arc: { from: ax > 0 ? 0 : 180, to: atan(ay, ax) < 0 && ax > 0 ? atan(ay, ax) : (ax > 0 ? atan(ay, ax) : (ay > 0 ? atan(ay, ax) : 360 + atan(ay, ax))), label: "θ" } }),
      parts: [num("Magnitude", `|${unit[2]}|`, unit[1], M, { traps: [[Math.abs(ax) + Math.abs(ay), "Components add like the sides of a right triangle, not like numbers."]] }),
        num("Angle $\\theta$ between the vector and the $x$-axis (from 0° to 90°)", "\\theta", U.deg, ref, { traps: [[90 - ref, `That is the angle from the $y$-axis. Use $\\tan\\theta = \\tfrac{|${unit[2].slice(5,6)}_y|}{|${unit[2].slice(5,6)}_x|}$ for the angle from the $x$-axis.`]] }),
        choice("Which describes the direction?", dirs, right)],
      steps: [S.part(0, "Magnitude"), L([`|${unit[2]}| = \\sqrt{${unit[2].slice(5,6)}_x^2 + ${unit[2].slice(5,6)}_y^2}`, `|${unit[2]}| = \\sqrt{(${ax})^2 + (${ay})^2}`, `|${unit[2]}| = ${q(M, unit[1])}`]),
        S.part(1, "Angle from the x-axis"), S.say("Use the sizes of the components so the angle comes out between 0° and 90°; the signs tell you the quadrant."), L([`\\tan\\theta = \\dfrac{|${unit[2].slice(5,6)}_y|}{|${unit[2].slice(5,6)}_x|}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${Math.abs(ay)}}{${Math.abs(ax)}}\\right)`, `\\theta = ${q(ref, U.deg)}`]),
        S.part(2, "Direction"), S.say(`$${unit[2].slice(5,6)}_x$ is ${ax > 0 ? "positive" : "negative"} and $${unit[2].slice(5,6)}_y$ is ${ay > 0 ? "positive" : "negative"}, so the vector points ${dirs[right].replace("the ", "the ")}.`)] };
  };

  // Ch. 3 Ex. 4, 5: one component and the direction (or magnitude) given
  P.compKnownOne = () => {
    if (Math.random() < 0.5) {
      const th = pick([30, 37, 40, 53]), vy = pick([6, 9, 10, 12, 15]), vx = vy / Math.tan(th * D2R);
      return { title: "Finding a Missing Component",
        intro: `A velocity vector points ${th}° below the $+x$-axis. Its $y$-component is $-${vy}$ m/s. Calculate (a) its $x$-component and (b) its magnitude.` + credit(3, "Exercises 4 and 5"),
        diagram: vecFig([{ x: vx, y: -vy, label: "v" }], { arc: { from: 0, to: -th, label: `${th}°` } }),
        parts: [num("(a) $x$-component", "v_x", U.ms, vx, { traps: [[vy * Math.tan(th * D2R), "Below the axis, $\\tan\\theta = \\tfrac{|v_y|}{v_x}$, so $v_x = \\tfrac{|v_y|}{\\tan\\theta}$."]] }), num("(b) Magnitude", "v", U.ms, Math.hypot(vx, vy))],
        steps: [S.part(0, "x-component"), L([`\\tan\\theta = \\dfrac{|v_y|}{v_x}`, `v_x = \\dfrac{|v_y|}{\\tan\\theta}`, `v_x = \\dfrac{${vy}}{\\tan ${th}^\\circ}`, `v_x = ${q(vx, U.ms)}`]),
          S.part(1, "Magnitude"), L([`v = \\sqrt{v_x^2 + v_y^2}`, `v = \\sqrt{(${sf(vx)})^2 + (${-vy})^2}`, `v = ${q(Math.hypot(vx, vy), U.ms)}`])] };
    }
    const [x, y, r] = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]);
    return { title: "Finding a Missing Component",
      intro: `A position vector in the first quadrant has an $x$-component of ${x} m and a magnitude of ${r} m. Calculate (a) its $y$-component and (b) the angle it makes with the $+x$-axis.` + credit(3, "Exercises 4 and 5"),
      diagram: vecFig([{ x, y, label: "r" }], { arc: { from: 0, to: atan(y, x), label: "θ" } }),
      parts: [num("(a) $y$-component", "r_y", U.m, y, { traps: [[r - x, "Components add like the sides of a right triangle: $r^2 = r_x^2 + r_y^2$."]] }), num("(b) Angle", "\\theta", U.deg, atan(y, x))],
      steps: [S.part(0, "y-component"), L([`r^2 = r_x^2 + r_y^2`, `r_y = \\sqrt{r^2 - r_x^2}`, `r_y = \\sqrt{(${r})^2 - (${x})^2}`, `r_y = ${q(y, U.m)}`]),
        S.part(1, "Angle"), L([`\\cos\\theta = \\dfrac{r_x}{r}`, `\\theta = \\cos^{-1}\\left(\\dfrac{${x}}{${r}}\\right)`, `\\theta = ${q(atan(y, x), U.deg)}`])] };
  };

  // Ch. 3 Ex. 12–17: combinations like 2A + 3B or A − 4B in unit-vector form
  P.vecCombo = () => {
    let A, B, a, b, E; do {
      A = [pick([-4, -3, -2, 1, 2, 3, 4, 5]), pick([-4, -3, -2, -1, 2, 3, 4])]; B = [pick([-3, -2, -1, 1, 2, 3, 4]), pick([-5, -4, -2, 1, 2, 5])];
      [a, b] = pick([[1, 1], [1, -1], [2, 1], [2, 3], [1, -2], [-1, 2], [3, -1], [2, -3]]);
      E = [a * A[0] + b * B[0], a * A[1] + b * B[1]];
    } while (E[0] === 0 || E[1] === 0);
    const vs = v => `${v[0]}\\hat{\\imath} ${v[1] < 0 ? "-" : "+"} ${Math.abs(v[1])}\\hat{\\jmath}`;
    const co = (k, s) => k === 1 ? s : k === -1 ? `-${s}` : `${k}${s}`;
    const expr = `${co(a, "\\vec{A}")} ${b < 0 ? "-" : "+"} ${co(Math.abs(b), "\\vec{B}")}`;
    return { title: "Combining Vectors in Component Form",
      intro: `$\\vec{A} = ${vs(A)}$ and $\\vec{B} = ${vs(B)}$. For $\\vec{E} = ${expr}$, calculate (a) $E_x$, (b) $E_y$ and (c) the magnitude of $\\vec{E}$.` + credit(3, "Exercises 12–17"),
      parts: [num("(a) $E_x$", "E_x", "", E[0], { traps: [[a * A[0] - b * B[0], "Check the sign in front of $\\vec{B}$."]] }), num("(b) $E_y$", "E_y", "", E[1], { traps: [[a * A[1] - b * B[1], "Check the sign in front of $\\vec{B}$."]] }), num("(c) Magnitude", "E", "", Math.hypot(...E))],
      steps: [S.say("Multiply each vector by its number, then add the $x$-components together and the $y$-components together."),
        S.part(0, "x-component"), L([`E_x = ${a}A_x ${b < 0 ? "-" : "+"} ${Math.abs(b)}B_x`, `E_x = ${a}(${A[0]}) ${b < 0 ? "-" : "+"} ${Math.abs(b)}(${B[0]})`, `E_x = ${E[0]}`]),
        S.part(1, "y-component"), L([`E_y = ${a}A_y ${b < 0 ? "-" : "+"} ${Math.abs(b)}B_y`, `E_y = ${a}(${A[1]}) ${b < 0 ? "-" : "+"} ${Math.abs(b)}(${B[1]})`, `E_y = ${E[1]}`]),
        S.part(2, "Magnitude"), L([`E = \\sqrt{E_x^2 + E_y^2}`, `E = \\sqrt{(${E[0]})^2 + (${E[1]})^2}`, `E = ${sf(Math.hypot(...E))}`])] };
  };

  // Ch. 3 Ex. 20, P 25, 43, 44: the missing vector that makes a sum come out right
  P.findMissing = () => {
    const A = pick([5, 6, 8, 10]), thA = pick([20, 30, 40]), C = pick([4, 5, 6]), R = pick([0, 0, 4]);
    const ctx = R === 0 ? "the knot stays at rest, so the three forces add to zero" : `the three forces add to a net force of ${R} N in the $+x$-direction`;
    const Ax = A * cosd(thA), Ay = A * sind(thA), Cy = -C, Bx = R - Ax, By = -Ay - Cy, B = Math.hypot(Bx, By), phiB = atan(By, Bx);
    return { title: "Finding the Missing Vector",
      intro: `Three ropes pull on a knot. Rope 1 pulls with ${A} N at ${thA}° above the $+x$-axis. Rope 2 pulls straight down ($-y$) with ${C} N. Rope 3 pulls with an unknown force $\\vec{F}_3$, and ${ctx}. Calculate (a) $F_{3x}$, (b) $F_{3y}$ and (c) the magnitude of $\\vec{F}_3$.` + credit(3, "Exercise 20 and Problems 25, 43, 44"),
      diagram: vecFig([{ x: Ax, y: Ay, label: "F₁", c: "#000" }, { x: 0, y: -C, label: "F₂", c: "#000" }, { x: Bx, y: By, label: "F₃ ?", c: "#1a4fb0" }]),
      parts: [num("(a) $F_{3x}$", "F_{3x}", U.N, Bx), num("(b) $F_{3y}$", "F_{3y}", U.N, By), num("(c) Magnitude of $\\vec{F}_3$", "F_3", U.N, B)],
      steps: [S.say("Vectors add by components, so write the sum separately for $x$ and for $y$ and solve each for rope 3's component."),
        S.part(0, "x-components"), L([`F_{1x} + F_{2x} + F_{3x} = ${R}`, `F_{3x} = ${R} - F_{1x} - F_{2x}`, `F_{3x} = ${R} - (${A})\\cos ${thA}^\\circ - 0`, `F_{3x} = ${q(Bx, U.N)}`]),
        S.part(1, "y-components"), L([`F_{1y} + F_{2y} + F_{3y} = 0`, `F_{3y} = -F_{1y} - F_{2y}`, `F_{3y} = -(${A})\\sin ${thA}^\\circ - (${-C})`, `F_{3y} = ${q(By, U.N)}`]),
        S.part(2, "Magnitude"), L([`F_3 = \\sqrt{F_{3x}^2 + F_{3y}^2}`, `F_3 = \\sqrt{(${sf(Bx)})^2 + (${sf(By)})^2}`, `F_3 = ${q(B, U.N)}`]),
        S.say(`It points ${sf(Math.abs(phiB) > 90 ? 180 - Math.abs(phiB) : Math.abs(phiB))}° ${phiB >= 0 ? "above" : "below"} the ${Math.abs(phiB) > 90 ? "$-x$" : "$+x$"}-axis.`)] };
  };

  // Ch. 3 P 22, 31, 40: a trip with several legs
  P.tripLegs = () => {
    let legs, dx, dy;
    do {
      const d1 = pick([30, 40, 50, 60]), d2 = pick([20, 30, 40]), d3 = pick([10, 15, 20, 25]), th = pick([30, 40, 60]);
      legs = [[d1, "north", 0, d1], [d2, `${th}° east of north`, d2 * sind(th), d2 * cosd(th)], [d3, pick(["west", "south"]), 0, 0]];
      legs[2][2] = legs[2][1] === "west" ? -d3 : 0; legs[2][3] = legs[2][1] === "south" ? -d3 : 0;
      dx = legs.reduce((s, l) => s + l[2], 0); dy = legs.reduce((s, l) => s + l[3], 0);
    } while (dx <= 2 || dy <= 2);
    const D = Math.hypot(dx, dy), ang = atan(dx, dy);
    const who = pick(["A hiker", "A delivery drone", "A sailboat", "Mr. Peck on a training run"]);
    return { title: "Adding the Legs of a Trip",
      intro: `${who} goes ${legs[0][0]} m ${legs[0][1]}, then ${legs[1][0]} m ${legs[1][1]}, then ${legs[2][0]} m ${legs[2][1]}. Take east as $+x$ and north as $+y$. Calculate (a) the magnitude of the net displacement and (b) its direction as an angle east of north.` + credit(3, "Problems 22, 31 and 40"),
      parts: [num("(a) Magnitude of the net displacement", "|\\Delta\\vec{r}|", U.m, D, { traps: [[legs[0][0] + legs[1][0] + legs[2][0], "That is the distance traveled. Displacement adds the legs as vectors."]] }), num("(b) Angle east of north", "\\theta", U.deg, ang, { traps: [[90 - ang, "That angle is measured from east. East of north is measured from the north direction."]] })],
      steps: [S.say("Break each leg into components, add the $x$'s and the $y$'s, then rebuild the net vector."),
        L([`\\Delta x = \\Sigma\\,\\Delta x_i`, `\\Delta x = 0 + (${legs[1][0]})\\sin ${legs[1][1].split("°")[0]}^\\circ ${legs[2][2] < 0 ? `- ${legs[2][0]}` : "+ 0"}`, `\\Delta x = ${q(dx, U.m)}`]),
        L([`\\Delta y = \\Sigma\\,\\Delta y_i`, `\\Delta y = ${legs[0][0]} + (${legs[1][0]})\\cos ${legs[1][1].split("°")[0]}^\\circ ${legs[2][3] < 0 ? `- ${legs[2][0]}` : "+ 0"}`, `\\Delta y = ${q(dy, U.m)}`]),
        S.part(0, "Magnitude"), L([`|\\Delta\\vec{r}| = \\sqrt{\\Delta x^2 + \\Delta y^2}`, `|\\Delta\\vec{r}| = \\sqrt{(${sf(dx)})^2 + (${sf(dy)})^2}`, `|\\Delta\\vec{r}| = ${q(D, U.m)}`]),
        S.part(1, "Direction"), S.say("The angle east of north is measured from the $+y$-axis, so the east part is opposite the angle."), L([`\\tan\\theta = \\dfrac{\\Delta x}{\\Delta y}`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(dx)}}{${sf(dy)}}\\right)`, `\\theta = ${q(ang, U.deg)}`])] };
  };

  // Ch. 3 P 28, 27: a 3-D displacement and a unit vector
  P.disp3D = () => {
    const e1 = pick([1200, 1500, 2000]), n1 = pick([2000, 2500, 3000]), u1 = pick([150, 200, 250]);
    const w2 = pick([800, 1000, 1500]), n2 = pick([1000, 1500, 2000]), d2 = pick([100, 300, 400]);
    const dx = e1 - w2, dy = n1 + n2, dz = u1 - d2, D = Math.sqrt(dx * dx + dy * dy + dz * dz);
    return { title: "Displacement in Three Dimensions",
      intro: `In the morning a hiker's displacement is ${e1} m east, ${n1} m north and ${u1} m up. In the afternoon it is ${w2} m west, ${n2} m north and ${d2} m down. Take east as $+x$, north as $+y$ and up as $+z$. Calculate (a) how far above (+) or below (−) the start the hiker ends, and (b) the magnitude of the net displacement for the day.` + credit(3, "Problems 27 and 28"),
      parts: [num("(a) Height change", "\\Delta z", U.m, dz), num("(b) Magnitude of the net displacement", "|\\Delta\\vec{r}|", U.m, D, { traps: [[Math.hypot(dx, dy), "Include the vertical component too: in 3-D, $|\\vec{r}|^2 = x^2 + y^2 + z^2$."]] })],
      steps: [S.say("Add the two displacements component by component."),
        L([`\\Delta\\vec{r} = \\Delta\\vec{r}_1 + \\Delta\\vec{r}_2`, `\\Delta x = ${e1} + (-${w2}) = ${dx}\\text{ m}`, `\\Delta y = ${n1} + ${n2} = ${dy}\\text{ m}`, `\\Delta z = ${u1} + (-${d2}) = ${dz}\\text{ m}`]),
        S.part(0, "Height change"), S.say(`$\\Delta z = ${dz}$ m, so the hiker ends ${Math.abs(dz)} m ${dz >= 0 ? "above" : "below"} the start.`),
        S.part(1, "Magnitude"), L([`|\\Delta\\vec{r}| = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}`, `|\\Delta\\vec{r}| = \\sqrt{(${dx})^2 + (${dy})^2 + (${dz})^2}`, `|\\Delta\\vec{r}| = ${q(D, U.m)}`])] };
  };

  // Ch. 3 Ex. 9, P 29, 30: distance vs displacement around a circle
  P.circleDisp = () => {
    const [ctx, R, unit, sweep, lap] = pick([
      ["The tip of a clock's minute hand is", pick([2.0, 3.0, 4.0]), "cm", pick([90, 120, 180]), "the hand turns clockwise for " ],
      ["A rider on a Ferris wheel is", pick([12, 15, 20]), "m", pick([60, 90, 120]), "the wheel turns counterclockwise through "],
      ["A runner on a circular track is", pick([40, 50]), "m", pick([450, 540, 630, 900]), "the runner goes counterclockwise through "]]);
    const s = R * sweep * D2R, dsp = 2 * R * Math.abs(Math.sin(sweep * D2R / 2)), uu = unit === "cm" ? U.cm : U.m;
    const how = ctx.startsWith("The tip") ? `${sweep / 6} minutes` : `${sweep}°`;
    return { title: "Distance and Displacement on a Circle",
      intro: `${ctx} a distance ${sf(R)} ${unit} from the center of a circle. While ${lap}${ctx.startsWith("The tip") ? `${how} (${sweep}°)` : how}, calculate (a) the distance it travels and (b) the magnitude of its displacement.` + credit(3, "Exercise 9 and Problems 29, 30"),
      diagram: circleFig({ sweep: sweep % 360, label: "R", cw: ctx.startsWith("The tip") }),
      parts: [num("(a) Distance traveled", "s", uu, s), num("(b) Magnitude of the displacement", "|\\Delta\\vec{r}|", uu, dsp, { traps: [[s, "Distance follows the curve; displacement is the straight line from start to end."]] })],
      steps: [S.part(0, "Distance"), S.say("Distance is the length of the path along the circle: the arc length $s = R\\theta$ with $\\theta$ in radians."), L([`s = R\\theta`, `s = (${sf(R)})\\left(${sweep}^\\circ \\times \\dfrac{\\pi}{180^\\circ}\\right)`, `s = ${q(s, uu)}`]),
        S.part(1, "Displacement"), S.say(`Put the center at the origin and the start at $(R, 0)$. The end is at angle ${sweep % 360}° from the start, so its position is $(R\\cos\\theta, R\\sin\\theta)$ ${ctx.startsWith("The tip") ? "(with the angle measured clockwise)" : ""}.`),
        L([`\\Delta\\vec{r} = \\vec{r}_f - \\vec{r}_i`, `\\Delta x = R\\cos\\theta - R = (${sf(R)})(\\cos ${sweep % 360}^\\circ - 1) = ${sf(R * (cosd(sweep) - 1))}\\text{ ${unit}}`, `\\Delta y = ${ctx.startsWith("The tip") ? "-" : ""}R\\sin\\theta = ${sf((ctx.startsWith("The tip") ? -1 : 1) * R * sind(sweep))}\\text{ ${unit}}`,
          `|\\Delta\\vec{r}| = \\sqrt{\\Delta x^2 + \\Delta y^2}`, `|\\Delta\\vec{r}| = ${q(dsp, uu)}`])] };
  };

  // Ch. 3 P 33, 34, 35: components along a roof, a hill or a slope
  P.slopeComps = () => {
    if (Math.random() < 0.5) {
      const th = pick([25, 30, 35, 40]), v = pick([3.0, 4.5, 6.0, 8.0]);
      return { title: "Components of a Velocity Along a Roof",
        intro: `A tool slides down a roof that makes ${th}° with the horizontal and leaves the edge at ${sf(v)} m/s, moving along the roof. Calculate the (a) horizontal and (b) vertical components of its velocity as it leaves (up is $+$).` + credit(3, "Problems 33 and 34"),
        parts: [num("(a) Horizontal component", "v_x", U.ms, v * cosd(th)), num("(b) Vertical component", "v_y", U.ms, -v * sind(th), { traps: [[v * sind(th), "The tool is moving downward, so $v_y$ is negative."], [-v * cosd(th), "The vertical side is opposite the roof angle."]] })],
        steps: [S.say(`The velocity points ${th}° below the horizontal, so the horizontal side of the triangle is next to the angle and the vertical side is opposite it.`),
          S.part(0, "Horizontal"), L([`v_x = v\\cos\\theta`, `v_x = (${sf(v)})\\cos ${th}^\\circ`, `v_x = ${q(v * cosd(th), U.ms)}`]), S.part(1, "Vertical"), L([`v_y = -v\\sin\\theta`, `v_y = -(${sf(v)})\\sin ${th}^\\circ`, `v_y = ${q(-v * sind(th), U.ms)}`])] };
    }
    const th = pick([15, 20, 25, 30]), v = pick([8, 10, 12]);
    return { title: "Components Along and Across a Slope",
      intro: `A pine cone falls straight down and hits a hillside that slopes at ${th}° with ${an(v)} ${v} m/s impact speed. Calculate the components of its impact velocity (a) parallel to the slope and (b) perpendicular to the slope (magnitudes).` + credit(3, "Problem 35"),
      parts: [num("(a) Parallel to the slope", "v_{\\parallel}", U.ms, v * sind(th), { traps: [[v * cosd(th), "The vertical velocity makes the angle θ with the perpendicular to the slope, so the parallel part is $v\\sin\\theta$."]] }), num("(b) Perpendicular to the slope", "v_{\\perp}", U.ms, v * cosd(th))],
      steps: [S.say(`Tilt the axes to line up with the slope. The vertical velocity makes ${th}° with the perpendicular to the slope (the same angle as the slope makes with the horizontal), so the perpendicular side is next to the angle.`),
        S.part(0, "Parallel"), L([`v_{\\parallel} = v\\sin\\theta`, `v_{\\parallel} = (${v})\\sin ${th}^\\circ`, `v_{\\parallel} = ${q(v * sind(th), U.ms)}`]), S.part(1, "Perpendicular"), L([`v_{\\perp} = v\\cos\\theta`, `v_{\\perp} = (${v})\\cos ${th}^\\circ`, `v_{\\perp} = ${q(v * cosd(th), U.ms)}`])] };
  };

  // Ch. 3 CQ 1–9: vector ideas
  P.vecIdeas = () => {
    const pool = shuffle([
      ["Can the magnitude of a displacement be greater than the distance traveled?", ["No. The straight line between two points is never longer than any path between them.", "Yes, when the object turns around.", "Yes, when the object moves in a circle.", "Only in two dimensions."], ["Correct: The displacement is the straight line from start to end, and no path between two points is shorter than that line.", "Turning around makes the distance larger than the displacement, not smaller.", "Going around a circle also makes the distance larger.", "The straight line is the shortest path in any number of dimensions."]],
      ["Two vectors have magnitudes 3 and 5. When is the magnitude of their sum equal to 8?", ["When they point the same way.", "When they are perpendicular.", "When they point opposite ways.", "Always."], ["Correct: Magnitudes add fully only when the vectors line up: $3 + 5 = 8$.", "Perpendicular vectors give $\\sqrt{3^2 + 5^2} \\approx 5.8$.", "Opposite vectors give $5 - 3 = 2$.", "The sum depends on the directions; it ranges from 2 to 8."]],
      ["A vector has one component equal to zero. Can its magnitude be nonzero?", ["Yes. It points along the other axis.", "No. Any zero component makes the magnitude zero.", "Only if both components are zero.", "Only in three dimensions."], ["Correct: For example, $\\vec{A} = 4\\hat{\\jmath}$ has $A_x = 0$ but magnitude $\\sqrt{0^2 + 4^2} = 4$.", "The magnitude is $\\sqrt{A_x^2 + A_y^2}$, which is not zero if the other component isn't.", "That describes the zero vector, which needs every component to be zero.", "It works in two dimensions too."]],
      ["Two vectors have unequal magnitudes. Can their sum be the zero vector?", ["No. The larger one can't be canceled completely.", "Yes, if they point in opposite directions.", "Yes, if they are perpendicular.", "Only in one dimension."], ["Correct: To cancel, the second vector must be the exact opposite of the first, which needs the same magnitude.", "Opposite vectors cancel only if their magnitudes are equal.", "Perpendicular vectors never cancel.", "Even on a line, unequal magnitudes leave a difference."]],
      ["When you rotate the coordinate axes, which of these changes?", ["The vector's components.", "The vector's magnitude.", "The vector's length on the page.", "The direction the arrow points in space."], ["Correct: Components describe the vector relative to the axes, so they change when the axes turn; the arrow itself does not.", "The magnitude is the arrow's length, which doesn't depend on the axes.", "The arrow itself doesn't change.", "The arrow points the same way; only its description in components changes."]],
      ["Which of these is a vector?", ["Acceleration", "Speed", "Distance", "Time"], ["Correct: Acceleration has a direction; speed, distance and time are amounts with no direction.", "Speed has no direction; it is the magnitude of velocity.", "Distance is a scalar: the length of the path.", "Time has no direction."]],
    ]).slice(0, 2);
    return { title: "Vector Ideas",
      intro: "Answer each question." + credit(3, "Conceptual Questions 1–9"),
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // =====================================================================
  // 1.2 Displacement, velocity and acceleration
  // =====================================================================

  // Ch. 2 Ex. 2: average speed for half the distance vs half the time
  P.avgSpeedHalves = () => {
    const [v1, v2] = pick([[40, 60], [30, 50], [20, 30], [15, 25], [50, 70]]), D = pick([60, 100, 120, 150]);
    const ctx = pick([["drives", "km", "km/h", "\\text{ km/h}"], ["cycles", "km", "km/h", "\\text{ km/h}"]]);
    const half = 2 * v1 * v2 / (v1 + v2), halfT = (v1 + v2) / 2;
    return { title: "Average Speed: Half the Distance vs Half the Time",
      intro: `Mrs. Gordon ${ctx[0]} ${D} ${ctx[1]} to a race. On the way there she covers half the <i>distance</i> at ${v1} ${ctx[2]} and half at ${v2} ${ctx[2]}. On the way back she spends half the <i>time</i> at ${v1} ${ctx[2]} and half at ${v2} ${ctx[2]}. Calculate her average speed (a) on the way there and (b) on the way back.` + credit(2, "Exercise 2"),
      parts: [num("(a) Average speed on the way there", "v_{avg}", ctx[3], half, { traps: [[halfT, "She spends more time at the slower speed, so the average is not the simple mean. Use total distance over total time."]] }), num("(b) Average speed on the way back", "v_{avg}", ctx[3], halfT)],
      steps: [S.part(0, "Half the distance"), S.say("Average speed is total distance over total time. Find the time for each half separately."),
        L([`v_{avg} = \\dfrac{\\text{distance}}{\\Delta t}`, `\\Delta t = \\dfrac{D/2}{${v1}} + \\dfrac{D/2}{${v2}}`, `\\Delta t = \\dfrac{${D / 2}}{${v1}} + \\dfrac{${D / 2}}{${v2}} = ${sf(D / 2 / v1 + D / 2 / v2)}\\text{ h}`, `v_{avg} = \\dfrac{${D}}{${sf(D / 2 / v1 + D / 2 / v2)}}`, `v_{avg} = ${q(half, ctx[3])}`]),
        S.part(1, "Half the time"), S.say("Now each speed lasts the same time $T/2$, so the distances are $v_1 T/2$ and $v_2 T/2$."),
        L([`v_{avg} = \\dfrac{\\text{distance}}{\\Delta t}`, `v_{avg} = \\dfrac{${v1}\\left(\\tfrac{T}{2}\\right) + ${v2}\\left(\\tfrac{T}{2}\\right)}{T}`, `v_{avg} = \\dfrac{${v1} + ${v2}}{2}`, `v_{avg} = ${q(halfT, ctx[3])}`])] };
  };

  // Ch. 2 Ex. 1, 18; P 61, 68; Ch. 1 P 43: catching up
  P.catchUp = () => {
    if (Math.random() < 0.5) {
      const v = pick([12, 15, 20, 25]), a = pick([1.5, 2.0, 2.5, 3.0]), t = 2 * v / a;
      return { title: "Catching Up From Rest",
        intro: `Mr. Lehman drives past Margot's parked car at a steady ${v} m/s. At that instant Margot starts after him with a constant acceleration of ${sf(a)} m/s². Calculate (a) how long it takes her to catch him, (b) how far she drives before catching him and (c) her speed when she passes him.` + credit(2, "Problem 68"),
        parts: [num("(a) Time", "t", U.s, t), num("(b) Distance", "x", U.m, v * t), num("(c) Margot's speed", "v_M", U.ms, a * t, { traps: [[v, "She has to be going faster than him to have caught up from rest. Use $v_f = at + v_i$."]] })],
        steps: [S.say("Put both cars at $x = 0$ when she starts. She catches him when their positions are equal."),
          L([`x_L = v t\\;\\text{(constant velocity)}`, K().pos.replace("x_f", "x_M").replace("v_i t + x_i", "0 + 0"), `x_M = x_L`, `\\tfrac{1}{2}a t^2 = v t`]),
          S.say("Divide both sides by $t$ (the other solution, $t = 0$, is the instant he passes her)."), S.part(0, "Time"), L([`t = \\dfrac{2v}{a}`, `t = \\dfrac{2(${v})}{${sf(a)}}`, `t = ${q(t, U.s)}`]),
          S.part(1, "Distance"), L([`x_L = v t`, `x_L = (${v})(${sf(t)})`, `x_L = ${q(v * t, U.m)}`]), S.part(2, "Her speed"), L([K().vel, `v_M = (${sf(a)})(${sf(t)}) + 0`, `v_M = ${q(a * t, U.ms)}`])] };
    }
    const v1 = pick([10, 12, 15]), v2 = v1 + pick([3, 5, 6]), dt = pick([60, 120, 180]);
    const t = v1 * dt / (v2 - v1), x = v2 * t;
    return { title: "Catching Up With a Head Start",
      intro: `Two cyclists ride the same straight road. Mr. Peck leaves at a steady ${v1} m/s. Mrs. Gordon leaves the same spot ${dt} s later at a steady ${v2} m/s. Calculate (a) how long after she leaves she catches him and (b) how far from the start that happens.` + credit(2, "Exercises 1 and 18; Problem 61"),
      parts: [num("(a) Time after she leaves", "t", U.s, t, { traps: [[t + dt, "Measure from when <i>she</i> leaves."]] }), num("(b) Distance from the start", "x", U.m, x)],
      steps: [S.say("Measure $t$ from when Mrs. Gordon leaves. Mr. Peck has been riding for $t + " + dt + "$ s at that point."),
        L([`x_P = v_P(t + ${dt})`, `x_G = v_G t`, `x_G = x_P`, `${v2}t = ${v1}(t + ${dt})`]),
        S.part(0, "Time"), L([`(${v2} - ${v1})t = ${v1}(${dt})`, `t = \\dfrac{${v1 * dt}}{${v2 - v1}}`, `t = ${q(t, U.s)}`]), S.part(1, "Distance"), L([`x_G = v_G t`, `x_G = (${v2})(${sf(t)})`, `x_G = ${q(x, U.m)}`])] };
  };

  // Ch. 3 P 41; Problem Set 1 #4: average velocity vs average speed along a path
  P.pathAvgVel = () => {
    const pts = [[0, 0], [pick([20, 30, 40]), 0]];
    pts.push([pts[1][0], pick([20, 30, 40])]); pts.push([pts[2][0] + pick([20, 30, 40]), pts[2][1]]); pts.push([pts[3][0] - pick([10, 20]), pts[3][1] - pick([40, 50, 60])]);
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), dist = segs.reduce((a, b) => a + b, 0);
    const end = pts[pts.length - 1], disp = Math.hypot(...end), u = pick([10, 15, 20, 25]), T = dist / u;
    const names = "ABCDE";
    const xs = [0, 20, 40, 60, 80, 100].filter(x => x <= Math.max(...pts.map(p => p[0])) + 20);
    return { title: "Average Velocity Along a Zigzag Path",
      intro: `A bacterium swims at a constant speed of ${u} μm/s along the path A → B → C → D → E shown (straight segments; positions in μm). Calculate (a) the distance it swims, (b) the magnitude of its displacement and (c) the magnitude of its average velocity for the whole trip.` + credit(3, "Problem 41"),
      diagram: graph({ xs, ys: [-40, -20, 0, 20, 40].filter(y => y >= Math.min(...pts.map(p => p[1])) - 20), pts, xLabel: "x (μm)", yLabel: "y (μm)", labels: pts.map((p, i) => [p[0], p[1], names[i], 0, 0]) }),
      parts: [num("(a) Distance", "d", "\\ \\mu\\text{m}", dist), num("(b) Displacement magnitude", "|\\Delta\\vec{r}|", "\\ \\mu\\text{m}", disp), num("(c) Average velocity magnitude", "|\\vec{v}_{avg}|", "\\ \\mu\\text{m/s}", disp / T, { traps: [[u, "That is the average speed. Average velocity uses the displacement."]] })],
      steps: [S.part(0, "Distance"), S.say("Distance is the length of the path: add the lengths of the segments."), L([`d = ${segs.map(s => sf(s)).join(" + ")}`, `d = ${sf(dist)}\\ \\mu\\text{m}`]),
        S.part(1, "Displacement"), L([`\\Delta\\vec{r} = \\vec{r}_E - \\vec{r}_A`, `\\Delta\\vec{r} = (${end[0]}\\hat{\\imath} ${end[1] < 0 ? "-" : "+"} ${Math.abs(end[1])}\\hat{\\jmath})\\ \\mu\\text{m}`, `|\\Delta\\vec{r}| = \\sqrt{(${end[0]})^2 + (${end[1]})^2}`, `|\\Delta\\vec{r}| = ${sf(disp)}\\ \\mu\\text{m}`]),
        S.part(2, "Average velocity"), S.say("At constant speed, the time is the distance divided by the speed."), L([`\\Delta t = \\dfrac{d}{v}`, `\\Delta t = \\dfrac{${sf(dist)}}{${u}} = ${sf(T)}\\text{ s}`, `|\\vec{v}_{avg}| = \\dfrac{|\\Delta\\vec{r}|}{\\Delta t}`, `|\\vec{v}_{avg}| = \\dfrac{${sf(disp)}}{${sf(T)}}`, `|\\vec{v}_{avg}| = ${sf(disp / T)}\\ \\mu\\text{m/s}`])] };
  };

  // Ch. 2 CQ 10–13; Ch. 1 CQ 3–8: signs of velocity and acceleration
  P.signIdeas = () => {
    const pool = shuffle([
      ["A car has a negative velocity and a positive acceleration. What is happening to its speed?", ["It is decreasing.", "It is increasing.", "It is constant.", "It can't be told without numbers."], ["Correct: velocity and acceleration point opposite ways.", "Speed increases only when velocity and acceleration have the same sign.", "A nonzero acceleration changes the velocity.", "The signs are enough to decide."]],
      ["A ball is thrown straight up. At the very top of its flight, which is true?", ["$v = 0$ and $a = g$ downward.", "$v = 0$ and $a = 0$.", "$v$ is upward and $a = 0$.", "$v = 0$ and $a$ is upward."], ["Correct: At the top the velocity is zero for an instant, but gravity still acts, so the acceleration is still $g$ downward.", "Gravity still acts at the top, so $a = g$ downward.", "At the top the velocity is zero for an instant.", "Gravity always pulls down."]],
      ["A rock is thrown straight down from a bridge. Just after release, how does the magnitude of its acceleration compare with $g$ (air resistance negligible)?", ["Equal to $g$.", "Greater than $g$.", "Less than $g$.", "Zero."], ["Correct: once released, only gravity acts.", "The throw sets the starting velocity, not the acceleration after release.", "Nothing slows it except air resistance, which is negligible.", "Gravity acts the whole time."]],
      ["A bicycle moves east. Can its acceleration point west?", ["Yes, while it slows down.", "No, acceleration always points along the motion.", "Only if it is moving west.", "Only at the instant it stops."], ["Correct: The acceleration points opposite the velocity whenever the bike slows down.", "Acceleration points along the <i>change</i> in velocity, which is backward while slowing.", "It is moving east and slowing down in that case.", "It points west for the whole time it slows."]],
      ["An object's velocity is positive and its acceleration is negative. Which describes the motion?", ["Moving in $+x$ and slowing down.", "Moving in $-x$ and slowing down.", "Moving in $+x$ and speeding up.", "Moving in $-x$ and speeding up."], ["Correct: Positive velocity means it moves in $+x$; opposite signs of $v$ and $a$ mean it slows down.", "Positive velocity means it moves in $+x$.", "Opposite signs mean it slows down.", "Positive velocity means it moves in $+x$."]],
    ]).slice(0, 3);
    return { title: "Signs of Velocity and Acceleration",
      intro: "Answer each question." + credit(2, "Conceptual Questions 10–13") + `<br><span class="small credit">Also Ch. 1, Conceptual Questions 3–8.</span>`,
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // Ch. 2 P 48, 49, 52, 64; Ch. 1 P 40: reaction time and braking
  P.braking = () => {
    const v = pick([15, 20, 25, 30]), tr = pick([0.5, 0.6, 0.8]), a = pick([5, 6, 8]), dR = v * tr, dB = v * v / (2 * a), D = Math.round((dR + dB) * pick([0.9, 1.1, 1.2]));
    if (Math.random() < 0.5) {
      const need = v * v / (2 * (D - dR)), ok = D > dR + 1;
      if (!ok) return P.braking();
      return { title: "Braking to Stop at a Line",
        intro: `Mr. Graham is driving at ${v} m/s when a light ${D} m ahead turns red. His reaction time before he brakes is ${sf(tr)} s. Calculate (a) how far he travels during his reaction time and (b) the magnitude of the constant acceleration that stops him exactly at the line.` + credit(2, "Problems 48 and 49") + `<br><span class="small credit">Also Ch. 1, Problem 40.</span>`,
        parts: [num("(a) Reaction distance", "x_r", U.m, dR), num("(b) Braking acceleration (magnitude)", "a", U.ms2, need, { traps: [[v * v / (2 * D), "He covers part of the distance before braking. Use only the distance left after the reaction time."]] })],
        steps: [S.part(0, "Reaction distance"), S.say("During the reaction time the car still moves at constant speed."), L([`x_r = v t_r`, `x_r = (${v})(${sf(tr)})`, `x_r = ${q(dR, U.m)}`]),
          S.part(1, "Braking acceleration"), S.say(`The braking happens over the remaining ${sf(D - dR)} m. The final speed is zero.`), L([K().vsq, `0 = (${v})^2 + 2a(${sf(D - dR)})`, `a = -\\dfrac{(${v})^2}{2(${sf(D - dR)})}`, `a = ${sf(-need)}\\text{ m/s}^2`]), S.say(`The magnitude is ${q(need, U.ms2).replace(/\\text\{ (.+)\}/, " $1").replace("^2", "²")}.`)] };
    }
    const gap = D - dR - dB;
    return { title: "Does the Car Stop in Time?",
      intro: `Mr. Graham is driving at ${v} m/s when a deer steps onto the road ${D} m ahead. His reaction time is ${sf(tr)} s, and the car brakes at ${a} m/s². Calculate (a) the total distance the car travels from when he sees the deer until it stops and (b) the distance between the car and the deer when it stops (negative if he would hit it).` + credit(2, "Problems 49, 52 and 64"),
      parts: [num("(a) Total stopping distance", "x", U.m, dR + dB, { traps: [[dB, "Add the distance traveled during the reaction time."]] }), num("(b) Distance left (negative if he hits the deer)", "\\Delta x", U.m, gap)],
      steps: [S.part(0, "Stopping distance"), S.say("First the reaction time at constant speed, then braking to rest."), L([`x_r = v t_r`, `x_r = (${v})(${sf(tr)}) = ${sf(dR)}\\text{ m}`]),
        L([K().vsq, `0 = (${v})^2 + 2(-${a})x_b`, `x_b = \\dfrac{(${v})^2}{2(${a})} = ${sf(dB)}\\text{ m}`, `x = x_r + x_b`, `x = ${q(dR + dB, U.m)}`]),
        S.part(1, "Distance left"), L([`\\Delta x = ${D} - ${sf(dR + dB)}`, `\\Delta x = ${q(gap, U.m)}`]), S.say(gap >= 0 ? "Positive: the car stops before reaching the deer." : "Negative: the car would reach the deer before stopping.")] };
  };

  // Ch. 2 Ex. 13, 14, 16, 17; Ch. 1 P 35, 36, 38: speed change over a distance
  P.speedChange = () => {
    const ctx = pick([
      ["A speed skater glides onto a rough patch of ice", pick([8, 9, 10]), pick([5, 6, 7]), pick([4, 5, 6]), U.ms],
      ["A jet speeds up after the pilot opens the throttle; it goes", pick([200, 250, 300]), pick([350, 400]), pick([3000, 4000, 5000]), U.ms],
      ["A cyclist coasts up a gentle slope; she goes", pick([10, 12]), pick([4, 5, 6]), pick([40, 50, 60]), U.ms]]);
    const [desc, v1, v2, d] = ctx, a = (v2 * v2 - v1 * v1) / (2 * d), t = (v2 - v1) / a;
    return { title: "Acceleration From a Speed Change Over a Distance",
      intro: `${desc} from ${v1} m/s to ${v2} m/s over ${d} m${desc.startsWith("A speed") ? " of rough ice, slowing steadily" : ""}. Assume constant acceleration. Calculate (a) the acceleration (with its sign; + is the direction of motion) and (b) how long the change takes.` + credit(2, "Exercises 13, 14, 16 and 17") + `<br><span class="small credit">Also Ch. 1, Problems 35, 36 and 38.</span>`,
      parts: [num("(a) Acceleration", "a", U.ms2, a, { traps: [[(v2 - v1) / d, "No time is given, so use the equation without $t$: $v_f^2 = v_i^2 + 2a\\Delta x$."]] }), num("(b) Time", "t", U.s, t)],
      steps: [S.part(0, "Acceleration"), S.say("The time isn't given, so start from the equation that doesn't contain $t$."), L([K().vsq, `a = \\dfrac{v_f^2 - v_i^2}{2(x_f - x_i)}`, `a = \\dfrac{(${v2})^2 - (${v1})^2}{2(${d})}`, `a = ${q(a, U.ms2)}`]),
        S.part(1, "Time"), L([K().vel, `t = \\dfrac{v_f - v_i}{a}`, `t = \\dfrac{${v2} - ${v1}}{${sf(a)}}`, `t = ${q(t, U.s)}`])] };
  };

  // Ch. 2 Ex. 19, P 58; Ch. 1 P 34: speed up, cruise, slow down
  P.threePhase = () => {
    const a1 = pick([2, 3, 4]), t1 = pick([4, 5, 6]), t2 = pick([2, 3, 5]), a3 = pick([2, 3, 5, 6]);
    const v = a1 * t1, x1 = 0.5 * a1 * t1 * t1, x2 = v * t2, t3 = v / a3, x3 = v * v / (2 * a3), X = x1 + x2 + x3;
    return { title: "Speed Up, Cruise, Slow Down",
      intro: `A car starts from rest at a stop sign and speeds up at ${a1} m/s² for ${t1} s. It cruises at that speed for ${t2} s, then slows at ${a3} m/s² and stops at the next stop sign. Calculate (a) its top speed, (b) the distance between the stop signs and (c) the total time.` + credit(2, "Exercise 19 and Problem 58") + `<br><span class="small credit">Also Ch. 1, Problem 34.</span>`,
      parts: [num("(a) Top speed", "v", U.ms, v), num("(b) Distance between the signs", "x", U.m, X), num("(c) Total time", "t", U.s, t1 + t2 + t3)],
      steps: [S.say("Treat each part of the trip separately; the end of one part is the start of the next."),
        S.part(0, "Speeding up"), L([K().vel, `v = (${a1})(${t1}) + 0`, `v = ${q(v, U.ms)}`, K().pos, `x_1 = \\tfrac{1}{2}(${a1})(${t1})^2 + 0 + 0 = ${sf(x1)}\\text{ m}`]),
        S.part(1, "Cruising and slowing"), L([`x_2 = v t_2`, `x_2 = (${v})(${t2}) = ${sf(x2)}\\text{ m}`, K().vsq, `0 = (${v})^2 + 2(-${a3})x_3`, `x_3 = \\dfrac{(${v})^2}{2(${a3})} = ${sf(x3)}\\text{ m}`, `x = x_1 + x_2 + x_3`, `x = ${q(X, U.m)}`]),
        S.part(2, "Total time"), L([K().vel, `0 = -${a3}t_3 + ${v}`, `t_3 = ${sf(t3)}\\text{ s}`, `t = ${t1} + ${t2} + ${sf(t3)}`, `t = ${q(t1 + t2 + t3, U.s)}`])] };
  };

  // Ch. 2 Ex. 21, 22, P 67; Problem Set 1 #8: thrown up, lands lower
  P.thrownUp = () => {
    const v0 = pick([10, 12, 15, 20]), h = pick([2, 5, 10, 15, 20]), where = pick([["from the edge of a roof", "the ground below"], ["from a ledge", "the ground below"], ["from ground level", `the bottom of a hole ${h} m deep`]]);
    const tUp = v0 / G, hMax = v0 * v0 / (2 * G), T = quadRoot(-0.5 * G, v0, h), vImp = Math.sqrt(v0 * v0 + 2 * G * h);
    return { title: "Thrown Up, Lands Lower",
      intro: `A ball is thrown straight up at ${v0} m/s ${where[0]}${where[0].startsWith("from ground") ? "" : ` ${h} m above the ground`}. It comes back down past its launch point and lands on ${where[1]}. Calculate (a) its maximum height above the launch point, (b) its time in the air and (c) its speed just before it lands.` + credit(2, "Exercises 21, 22 and Problem 67"),
      diagram: projFig({ h: where[0].startsWith("from ground") ? 0.001 : h, vx: 0.6, vy: v0, label: `${v0} m/s`, tLand: T, ledge: !where[0].startsWith("from ground") }),
      parts: [num("(a) Maximum height above the launch point", "y_{max}", U.m, hMax), num("(b) Time in the air", "t", U.s, T, { traps: [[2 * tUp, "That brings it back to the launch height. It still has to fall " + h + " m more."]] }), num("(c) Speed just before landing", "v", U.ms, vImp, { traps: [[v0, "It lands lower than it started, so it is going faster than " + v0 + " m/s."]] })],
      steps: [S.say(`Take up as $+$, the launch point as $y = 0$, and $a = -${G}$ m/s². The landing spot is at $y = -${h}$ m.`),
        S.part(0, "Maximum height"), S.say("At the top the velocity is zero for an instant."), L([K("y").vsq, `0 = (${v0})^2 + 2(-${G})(y_{max} - 0)`, `y_{max} = \\dfrac{(${v0})^2}{2(${G})}`, `y_{max} = ${q(hMax, U.m)}`]),
        S.part(1, "Time in the air"), L([K("y").pos, `-${h} = \\tfrac{1}{2}(-${G})t^2 + ${v0}t + 0`, `${G / 2}t^2 - ${v0}t - ${h} = 0`]), S.say("Use the quadratic formula and keep the positive root (the negative one is before the throw)."),
        L([`t = \\dfrac{${v0} + \\sqrt{(${v0})^2 + 4(${G / 2})(${h})}}{2(${G / 2})}`, `t = ${q(T, U.s)}`]),
        S.part(2, "Landing speed"), L([K("y").vsq, `v_f^2 = (${v0})^2 + 2(-${G})(-${h} - 0)`, `v_f^2 = ${v0 * v0 + 2 * G * h}`, `v = ${q(vImp, U.ms)}`])] };
  };

  // Ch. 2 Ex. 24, Challenge 84: dropped and thrown at the same instant
  P.meetInAir = () => {
    if (Math.random() < 0.5) {
      let H, v0; do { H = pick([20, 30, 40, 45, 60]); v0 = pick([15, 20, 25, 30]); } while (H >= 2 * v0 * v0 / G * 0.9);
      const t = H / v0, y = H - 0.5 * G * t * t;
      return { title: "Dropped and Thrown at the Same Instant",
        intro: `A ball is dropped from rest from a window ${H} m above the ground. At the same instant a second ball is thrown straight up from the ground directly below at ${v0} m/s. Calculate (a) when they meet and (b) their height above the ground when they meet.` + credit(2, "Challenge Problem 84"),
        parts: [num("(a) Time", "t", U.s, t), num("(b) Height above the ground", "y", U.m, y)],
        steps: [S.say("Take up as $+$ with $y = 0$ at the ground. Both balls have $a = -g$, so write each position and set them equal."),
          L([K("y").pos, `y_1 = -\\tfrac{1}{2}g t^2 + 0 + ${H}`, `y_2 = -\\tfrac{1}{2}g t^2 + ${v0}t + 0`, `y_1 = y_2`]),
          S.say("The $-\\tfrac{1}{2}gt^2$ terms cancel: both balls fall away from straight-line motion by the same amount."), S.part(0, "Time"), L([`${H} = ${v0}t`, `t = \\dfrac{${H}}{${v0}}`, `t = ${q(t, U.s)}`]),
          S.part(1, "Height"), L([`y_1 = -\\tfrac{1}{2}(${G})(${sf(t)})^2 + ${H}`, `y = ${q(y, U.m)}`])] };
    }
    const v = pick([15, 20, 25, 30]), t = 2 * v / G;
    return { title: "Catching Up While Falling",
      intro: `A watermelon is dropped from rest from a tall building. At the instant it is released, a stunt flyer passes it heading straight down at a constant ${v} m/s. Calculate (a) how long it takes the watermelon to catch up with the flyer and (b) the watermelon's speed when it passes the flyer.` + credit(2, "Exercise 24"),
      parts: [num("(a) Time", "t", U.s, t), num("(b) Watermelon's speed", "v_w", U.ms, G * t, { traps: [[v, "It has to be moving faster than the flyer to catch up from rest."]] })],
      steps: [S.say("Take down as $+$ with $y = 0$ at the release point. The flyer moves at constant velocity; the watermelon starts from rest with $a = +g$."),
        L([`y_F = v t`, K("y").pos, `y_W = \\tfrac{1}{2}g t^2 + 0 + 0`, `y_W = y_F`, `\\tfrac{1}{2}g t^2 = v t`]),
        S.part(0, "Time"), S.say("Divide by $t$ (the root $t = 0$ is the release)."), L([`t = \\dfrac{2v}{g}`, `t = \\dfrac{2(${v})}{${G}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Speed"), L([K().vel, `v_W = (${G})(${sf(t)}) + 0`, `v_W = ${q(G * t, U.ms)}`])] };
  };

  // Ch. 2 Ex. 25: the last second of a fall
  P.lastSecond = () => {
    const [T, f] = pick([[2, 75], [2.5, 64], [5, 36]]), Hh = 0.5 * G * T * T;
    return { title: "The Last Second of a Fall",
      intro: `A rock is dropped from rest from the top of a cliff. During the last 1.0 s before it hits the ground, it falls ${f}% of the total height. Calculate (a) the total time of the fall and (b) the height of the cliff.` + credit(2, "Exercise 25"),
      parts: [num("(a) Total time", "T", U.s, T), num("(b) Height", "h", U.m, Hh)],
      steps: [S.say("Take down as $+$. Write the height fallen in the whole time $T$ and in the first $T - 1$ seconds; the difference is the last second."),
        L([K("y").pos, `h = \\tfrac{1}{2}g T^2`, `h_{\\text{last}} = \\tfrac{1}{2}g T^2 - \\tfrac{1}{2}g (T - 1)^2`, `h_{\\text{last}} = ${sf(f / 100)}\\left(\\tfrac{1}{2}g T^2\\right)`]),
        S.say("Cancel $\\tfrac{1}{2}g$ and expand $(T - 1)^2 = T^2 - 2T + 1$:"), L([`2T - 1 = ${sf(f / 100)}T^2`, `${sf(f / 100)}T^2 - 2T + 1 = 0`]),
        S.part(0, "Total time"), S.say("The quadratic formula gives two roots; only the one larger than 1 s makes sense, since the fall lasts more than its last second."),
        L([`T = \\dfrac{2 + \\sqrt{4 - 4(${sf(f / 100)})}}{2(${sf(f / 100)})}`, `T = ${q(T, U.s)}`]),
        S.part(1, "Height"), L([`h = \\tfrac{1}{2}g T^2`, `h = \\tfrac{1}{2}(${G})(${sf(T)})^2`, `h = ${q(Hh, U.m)}`])] };
  };

  // Ch. 2 P 55, 56; Challenge 80: rocket burn then free fall
  P.rocketBurn = () => {
    const a = pick([15, 20, 25, 30]), t1 = pick([4, 5, 8, 10]);
    const v1 = a * t1, h1 = 0.5 * a * t1 * t1, hUp = v1 * v1 / (2 * G), hMax = h1 + hUp, tUp = v1 / G, tDown = Math.sqrt(2 * hMax / G);
    return { title: "Rocket Burn, Then Free Fall",
      intro: `A model rocket is launched straight up from the ground and accelerates upward at ${a} m/s² for ${t1} s, when the motor burns out. Air resistance is negligible. Calculate (a) its height at burnout, (b) its maximum height and (c) its total time from launch until it hits the ground.` + credit(2, "Problems 55, 56 and Challenge Problem 80"),
      parts: [num("(a) Height at burnout", "y_1", U.m, h1), num("(b) Maximum height", "y_{max}", U.m, hMax, { traps: [[h1, "After burnout it is still moving up, so it keeps rising."]] }), num("(c) Total time", "t", U.s, t1 + tUp + tDown)],
      steps: [S.say("Up is $+$. The motion has two parts with different accelerations: $+" + a + "$ m/s² during the burn, then $-" + G + "$ m/s² in free fall."),
        S.part(0, "Burn"), L([K("y").pos, `y_1 = \\tfrac{1}{2}(${a})(${t1})^2 + 0 + 0`, `y_1 = ${q(h1, U.m)}`, K().vel, `v_1 = (${a})(${t1}) + 0 = ${sf(v1)}\\text{ m/s}`]),
        S.part(1, "Coasting up"), L([K("y").vsq, `0 = (${sf(v1)})^2 + 2(-${G})(y_{max} - ${sf(h1)})`, `y_{max} = ${sf(h1)} + \\dfrac{(${sf(v1)})^2}{2(${G})}`, `y_{max} = ${q(hMax, U.m)}`]),
        S.part(2, "Total time"), L([K().vel, `0 = -${G}t_{up} + ${sf(v1)}`, `t_{up} = ${sf(tUp)}\\text{ s}`]), S.say("From the top it falls from rest through the whole maximum height."),
        L([K("y").pos, `0 = \\tfrac{1}{2}(-${G})t_{down}^2 + 0 + ${sf(hMax)}`, `t_{down} = \\sqrt{\\dfrac{2(${sf(hMax)})}{${G}}} = ${sf(tDown)}\\text{ s}`, `t = ${t1} + ${sf(tUp)} + ${sf(tDown)}`, `t = ${q(t1 + tUp + tDown, U.s)}`])] };
  };

  // Ch. 2 P 60: running to catch the bus
  P.busChase = () => {
    let a, v, d; do { a = pick([0.8, 1.0, 1.2]); v = pick([4.0, 4.5, 5.0, 5.5]); d = pick([6, 8, 9, 10]); } while (v * v < 2 * a * d * 1.15);
    const t = (v - Math.sqrt(v * v - 2 * a * d)) / a;
    return { title: "Running to Catch the Bus",
      intro: `You are ${d} m behind the door of a bus when it pulls away from rest with an acceleration of ${sf(a)} m/s². At that instant you start running toward the door at a steady ${sf(v)} m/s. Calculate (a) how long it takes you to reach the door and (b) how far you run.` + credit(2, "Problem 60"),
      parts: [num("(a) Time", "t", U.s, t), num("(b) Distance you run", "x", U.m, v * t)],
      steps: [S.say("Put $x = 0$ where you start. The door starts at $x = " + d + "$ m."),
        L([`x_{you} = v t`, K().pos, `x_{door} = \\tfrac{1}{2}(${sf(a)})t^2 + 0 + ${d}`, `x_{you} = x_{door}`, `${sf(a / 2)}t^2 - ${sf(v)}t + ${d} = 0`]),
        S.part(0, "Time"), S.say("Both roots are positive. The smaller one is when you first reach the door (the larger is when the bus would pass you again if you kept running), so take the smaller root."),
        L([`t = \\dfrac{${sf(v)} - \\sqrt{(${sf(v)})^2 - 4(${sf(a / 2)})(${d})}}{2(${sf(a / 2)})}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Distance"), L([`x_{you} = v t`, `x_{you} = (${sf(v)})(${sf(t)})`, `x_{you} = ${q(v * t, U.m)}`])] };
  };

  // Ch. 2 Ex. 33, 35, 36; Problem Set 1 #5: a cubic position function
  P.cubicX = () => {
    const k = pick([1, 2]), [r1, r2] = pick([[1, 2], [1, 3], [2, 3], [1, 4]]), d = pick([0, 2, 5, 12]);
    const c3 = 2 * k, c2 = -3 * k * (r1 + r2), c1 = 6 * k * r1 * r2;
    const x = t => c3 * t ** 3 + c2 * t * t + c1 * t + d, aAt = t => 6 * c3 * t + 2 * c2, tm = (r1 + r2) / 2, vMin = 3 * c3 * tm * tm + 2 * c2 * tm + c1;
    const poly = `${c3}t^3 - ${-c2}t^2 + ${c1}t${d ? ` + ${d}` : ""}`;
    return { title: "Turning Points From a Position Function",
      intro: `A particle moves along the $x$-axis with $x = ${poly}$, with $x$ in meters and $t$ in seconds. Calculate (a) the first time after $t = 0$ that it is at rest, (b) its position then, (c) its acceleration then and (d) its minimum velocity.` + credit(2, "Exercises 33, 35 and 36"),
      parts: [num("(a) First time at rest", "t", U.s, r1), num("(b) Position then", "x", U.m, x(r1)), num("(c) Acceleration then", "a", U.ms2, aAt(r1)), num("(d) Minimum velocity", "v_{min}", U.ms, vMin)],
      steps: [S.part(0, "At rest"), L([`v = \\dfrac{dx}{dt}`, `v = ${3 * c3}t^2 - ${-2 * c2}t + ${c1}`, `0 = ${3 * c3}(t^2 - ${r1 + r2}t + ${r1 * r2})`, `0 = ${3 * c3}(t - ${r1})(t - ${r2})`]), S.say(`It is at rest at $t = ${r1}$ s and $t = ${r2}$ s; the first is $t = ${r1}$ s.`),
        S.part(1, "Position"), L([`x = ${c3}(${r1})^3 - ${-c2}(${r1})^2 + ${c1}(${r1})${d ? ` + ${d}` : ""}`, `x = ${q(x(r1), U.m)}`]),
        S.part(2, "Acceleration"), L([`a = \\dfrac{dv}{dt}`, `a = ${6 * c3}t - ${-2 * c2}`, `a = ${6 * c3}(${r1}) - ${-2 * c2}`, `a = ${q(aAt(r1), U.ms2)}`]),
        S.part(3, "Minimum velocity"), S.say("The velocity is smallest where its slope, the acceleration, is zero."), L([`0 = ${6 * c3}t - ${-2 * c2}`, `t = ${sf(tm)}\\text{ s}`, `v = ${3 * c3}(${sf(tm)})^2 - ${-2 * c2}(${sf(tm)}) + ${c1}`, `v_{min} = ${q(vMin, U.ms)}`])] };
  };

  // Ch. 2 Ex. 34, P 39, 40: a polynomial velocity function
  P.polyV = () => {
    if (Math.random() < 0.5) {
      const [r1, r2] = pick([[2, 5], [1, 4], [2, 3], [1, 5]]), B = r1 + r2, C = r1 * r2;
      const dx = (t1, t2) => (t2 ** 3 - t1 ** 3) / 3 - B * (t2 * t2 - t1 * t1) / 2 + C * (t2 - t1);
      return { title: "Turning Points From a Velocity Function",
        intro: `A particle's velocity is $v = t^2 - ${B}t + ${C}$, with $v$ in m/s and $t$ in seconds. Calculate (a) the times it turns around (earlier one first), (b) its acceleration at the first turning point and (c) its displacement between the two turning points.` + credit(2, "Problem 39"),
        parts: [num("(a) First turning point", "t_1", U.s, r1), num("Second turning point", "t_2", U.s, r2), num("(b) Acceleration at $t_1$", "a", U.ms2, 2 * r1 - B), num("(c) Displacement from $t_1$ to $t_2$", "\\Delta x", U.m, dx(r1, r2))],
        steps: [S.part(0, "Turning points"), S.say("It turns around where the velocity is zero (and changes sign)."), L([`0 = t^2 - ${B}t + ${C}`, `0 = (t - ${r1})(t - ${r2})`, `t_1 = ${r1}\\text{ s}`, `t_2 = ${r2}\\text{ s}`]),
          S.part(1, "Acceleration"), L([`a = \\dfrac{dv}{dt}`, `a = 2t - ${B}`, `a = 2(${r1}) - ${B}`, `a = ${q(2 * r1 - B, U.ms2)}`]),
          S.part(2, "Displacement"), L([`\\Delta x = \\displaystyle\\int_{t_1}^{t_2} v\\,dt`, `\\Delta x = \\left[\\tfrac{1}{3}t^3 - \\tfrac{${B}}{2}t^2 + ${C}t\\right]_{${r1}}^{${r2}}`, `\\Delta x = ${q(dx(r1, r2), U.m)}`]), S.say("Negative: between the turning points the velocity is negative, so it moves in $-x$.")] };
    }
    const x0 = pick([-9, -6, -4]), t1 = pick([2, 3]), x1 = pick([9, 12, 14]), k = (x1 - x0) * 3 / t1 ** 3;
    return { title: "Finding a Constant in a Velocity Function",
      intro: `A particle's velocity is $v = kt^2$, with $t$ in seconds. It is at $x = ${x0}$ m at $t = 0$ and at $x = ${x1}$ m at $t = ${t1}$ s. Calculate (a) the constant $k$ (in m/s³) and (b) the particle's acceleration at $t = ${t1}$ s.` + credit(2, "Exercise 34 and Problem 40"),
      parts: [num("(a) $k$", "k", UU.ms3, k), num("(b) Acceleration", "a", U.ms2, 2 * k * t1)],
      steps: [S.part(0, "The constant"), L([`\\Delta x = \\displaystyle\\int_0^{t} v\\,dt`, `x_1 - x_0 = \\displaystyle\\int_0^{${t1}} k t^2\\,dt`, `${x1} - (${x0}) = \\dfrac{k}{3}(${t1})^3`, `k = \\dfrac{3(${x1 - x0})}{${t1 ** 3}}`, `k = ${q(k, UU.ms3)}`]),
        S.part(1, "Acceleration"), L([`a = \\dfrac{dv}{dt}`, `a = 2kt`, `a = 2(${sf(k)})(${t1})`, `a = ${q(2 * k * t1, U.ms2)}`])] };
  };

  // Ch. 2 P 41; Problem Set 1 #6–7: integrate an acceleration function
  P.integrateA = () => {
    if (Math.random() < 0.5) {
      const A = pick([6, 8, 10, 12]), B = pick([1, 2, 3]), T = 2 * A / B, X = A * T * T / 2 - B * T ** 3 / 6;
      return { title: "Velocity and Position From an Acceleration Function",
        intro: `A particle starts from rest at $x = 0$ with acceleration $a = ${A} - ${B === 1 ? "" : B}t$, with $a$ in m/s² and $t$ in seconds. Calculate (a) when its velocity is zero again and (b) its position at that time.` + credit(2, "Problem 41"),
        parts: [num("(a) Time", "t", U.s, T, { traps: [[A / B, "That is when the <i>acceleration</i> is zero (maximum velocity)."]] }), num("(b) Position", "x", U.m, X)],
        steps: [S.part(0, "Velocity"), L([`v = v_i + \\displaystyle\\int_0^t a\\,dt`, `v = 0 + \\displaystyle\\int_0^t (${A} - ${B}t)\\,dt`, `v = ${A}t - ${sf(B / 2)}t^2`]), S.say("Set $v = 0$ and factor out $t$; the root $t = 0$ is the start."), L([`0 = t(${A} - ${sf(B / 2)}t)`, `t = \\dfrac{${A}}{${sf(B / 2)}}`, `t = ${q(T, U.s)}`]),
          S.part(1, "Position"), L([`x = x_i + \\displaystyle\\int_0^t v\\,dt`, `x = 0 + \\displaystyle\\int_0^t (${A}t - ${sf(B / 2)}t^2)\\,dt`, `x = ${sf(A / 2)}t^2 - ${sf(B / 6)}t^3`, `x = ${sf(A / 2)}(${sf(T)})^2 - ${sf(B / 6)}(${sf(T)})^3`, `x = ${q(X, U.m)}`])] };
    }
    const g = pick([3, 6, 12]), v0 = -pick([3, 6, 12]), t2 = pick([2, 3]);
    const tr = Math.sqrt(-2 * v0 / g), xAt = t => v0 * t + g * t ** 3 / 6, dist = tr < t2 ? Math.abs(xAt(tr)) + Math.abs(xAt(t2) - xAt(tr)) : Math.abs(xAt(t2));
    if (!(tr < t2)) return P.integrateA();
    return { title: "Distance When the Motion Reverses",
      intro: `An object moves along the $x$-axis with acceleration $a = ${g}t$ (m/s², $t$ in s). At $t = 0$ it is at $x = 0$ with velocity ${v0} m/s. Calculate (a) its position at $t = ${t2}$ s, (b) the time it turns around and (c) the total distance it travels from $t = 0$ to $t = ${t2}$ s.` + credit(2, "Problem 41") + `<br><span class="small credit">Also a variation of the Unit 1 Problem Set, problems 6 and 7.</span>`,
      parts: [num("(a) Position", "x", U.m, xAt(t2)), num("(b) Turnaround time", "t_r", U.s, tr), num("(c) Total distance", "d", U.m, dist, { traps: [[Math.abs(xAt(t2)), "It moves backward first, then forward. Add the distances for each direction."]] })],
      steps: [S.part(0, "Position"), L([`v = v_i + \\displaystyle\\int_0^t a\\,dt`, `v = ${v0} + ${sf(g / 2)}t^2`, `x = x_i + \\displaystyle\\int_0^t v\\,dt`, `x = ${v0}t + ${sf(g / 6)}t^3`, `x = ${v0}(${t2}) + ${sf(g / 6)}(${t2})^3`, `x = ${q(xAt(t2), U.m)}`]),
        S.part(1, "Turnaround"), L([`0 = ${v0} + ${sf(g / 2)}t_r^2`, `t_r = \\sqrt{\\dfrac{${-v0}}{${sf(g / 2)}}}`, `t_r = ${q(tr, U.s)}`]),
        S.part(2, "Distance"), S.say("Distance counts both legs: back to the turnaround point, then forward again."), L([`x(t_r) = ${v0}(${sf(tr)}) + ${sf(g / 6)}(${sf(tr)})^3 = ${sf(xAt(tr))}\\text{ m}`, `d = |x(t_r) - 0| + |x(${t2}) - x(t_r)|`, `d = ${sf(Math.abs(xAt(tr)))} + ${sf(Math.abs(xAt(t2) - xAt(tr)))}`, `d = ${q(dist, U.m)}`])] };
  };

  // Ch. 2 P 42: a sinusoidal velocity
  P.sineV = () => {
    const V = pick([1.5, 2.0, 3.0, 4.0]), T = pick([1, 2, 4]);
    const w = Math.PI / T, aT = -V * w, dx = 2 * V / w;
    const arg = T === 1 ? "\\pi t" : `\\tfrac{\\pi t}{${T}}`;
    return { title: "Turning Point for a Sinusoidal Velocity",
      intro: `A particle's velocity is $v = ${sf(V)}\\sin\\left(${arg}\\right)$, with $v$ in m/s and $t$ in seconds. Calculate (a) the first time after $t = 0$ it reaches a turning point, (b) its acceleration then and (c) its displacement from $t = 0$ to that time.` + credit(2, "Problem 42"),
      parts: [num("(a) First turning point", "t", U.s, T, { traps: [[T / 2, "At that time the velocity is a maximum, not zero."]] }), num("(b) Acceleration", "a", U.ms2, aT), num("(c) Displacement", "\\Delta x", U.m, dx)],
      steps: [S.part(0, "Turning point"), S.say("It turns around where $v = 0$ and changes sign. $\\sin\\theta$ is next zero at $\\theta = \\pi$."), L([`${arg} = \\pi`, `t = ${q(T, U.s)}`]),
        S.part(1, "Acceleration"), S.say("Use the chain rule: derivative of the outside (sin becomes cos) times derivative of the inside."), L([`a = \\dfrac{dv}{dt}`, `a = ${sf(V)}\\left(${T === 1 ? "\\pi" : `\\tfrac{\\pi}{${T}}`}\\right)\\cos\\left(${arg}\\right)`, `a = ${sf(V * w)}\\cos\\pi`, `a = ${q(aT, U.ms2)}`]),
        S.part(2, "Displacement"), L([`\\Delta x = \\displaystyle\\int_0^{${T}} v\\,dt`, `\\Delta x = -\\dfrac{${sf(V)}}{${T === 1 ? "\\pi" : `\\pi/${T}`}}\\cos\\left(${arg}\\right)\\Big|_0^{${T}}`, `\\Delta x = -\\dfrac{${sf(V)}}{${sf(w)}}\\left(\\cos\\pi - \\cos 0\\right)`, `\\Delta x = \\dfrac{2(${sf(V)})}{${sf(w)}}`, `\\Delta x = ${q(dx, U.m)}`])] };
  };

  // Ch. 2 Challenge 82: the sprinter model v = A(1 − e^(−bt))
  P.sprinterExp = () => {
    const A = pick([10.0, 11.0, 11.5, 12.0]), b = pick([0.60, 0.70, 0.80]), t1 = pick([2, 3, 4]);
    const a0 = A * b, a1 = A * b * Math.exp(-b * t1), x1 = A * (t1 - (1 - Math.exp(-b * t1)) / b);
    return { title: "A Sprinter's Velocity Model",
      intro: `A sprinter's velocity is modeled as $v = A(1 - e^{-bt})$, with $A = ${sf(A)}$ m/s and $b = ${sf(b)}$ s⁻¹. Calculate (a) the acceleration at $t = 0$, (b) the acceleration at $t = ${t1}$ s and (c) the distance covered in the first ${t1} s.` + credit(2, "Challenge Problems 81–83"),
      parts: [num("(a) Acceleration at $t = 0$", "a_0", U.ms2, a0), num(`(b) Acceleration at $t = ${t1}$ s`, "a", U.ms2, a1), num(`(c) Distance in ${t1} s`, "x", U.m, x1, { traps: [[A * t1, "That assumes top speed from the start. Integrate the velocity."]] })],
      steps: [S.part(0, "Acceleration at t = 0"), L([`a = \\dfrac{dv}{dt}`, `a = A b e^{-bt}`, `a_0 = (${sf(A)})(${sf(b)})e^{0}`, `a_0 = ${q(a0, U.ms2)}`]),
        S.part(1, `Acceleration at t = ${t1} s`), L([`a = (${sf(A)})(${sf(b)})e^{-(${sf(b)})(${t1})}`, `a = ${q(a1, U.ms2)}`]),
        S.part(2, "Distance"), S.say("Integrate the velocity from 0 to $t$. The integral of $e^{-bt}$ is $-\\tfrac{1}{b}e^{-bt}$."),
        L([`x = \\displaystyle\\int_0^t A(1 - e^{-bt})\\,dt`, `x = A\\left[t + \\tfrac{1}{b}e^{-bt}\\right]_0^t`, `x = A\\left(t - \\dfrac{1 - e^{-bt}}{b}\\right)`, `x = (${sf(A)})\\left(${t1} - \\dfrac{1 - e^{-${sf(b * t1)}}}{${sf(b)}}\\right)`, `x = ${q(x1, U.m)}`])] };
  };

  // Ch. 2 P 74: v² grows linearly with time
  P.v2Linear = () => {
    const Pw = pick([30000, 36000, 48000]), m = pick([1000, 1200, 1500]), t1 = pick([2, 4, 9]), t2 = 16;
    const v = t => Math.sqrt(2 * Pw * t / m), a = t => Math.sqrt(Pw / (2 * m * t));
    return { title: "Acceleration When v² Grows Linearly",
      intro: `A car accelerating as hard as it can from rest follows $v^2 = \\dfrac{2P}{m}t$, where $P = ${Pw}$ W and $m = ${m}$ kg. Calculate (a) its speed at $t = ${t1}$ s, (b) its acceleration at $t = ${t1}$ s and (c) its acceleration at $t = ${t2}$ s.` + credit(2, "Problem 74"),
      parts: [num(`(a) Speed at ${t1} s`, "v", U.ms, v(t1)), num(`(b) Acceleration at ${t1} s`, "a", U.ms2, a(t1)), num(`(c) Acceleration at ${t2} s`, "a", U.ms2, a(t2))],
      steps: [S.part(0, "Speed"), L([`v = \\sqrt{\\dfrac{2P}{m}t}`, `v = \\sqrt{\\dfrac{2(${Pw})}{${m}}(${t1})}`, `v = ${q(v(t1), U.ms)}`]),
        S.part(1, "Acceleration"), S.say("Write $v = \\sqrt{2P/m}\\,t^{1/2}$ and use the power rule."), L([`a = \\dfrac{dv}{dt}`, `a = \\sqrt{\\dfrac{2P}{m}}\\left(\\tfrac{1}{2}t^{-1/2}\\right)`, `a = \\sqrt{\\dfrac{P}{2mt}}`, `a = \\sqrt{\\dfrac{${Pw}}{2(${m})(${t1})}}`, `a = ${q(a(t1), U.ms2)}`]),
        S.part(2, `At ${t2} s`), L([`a = \\sqrt{\\dfrac{${Pw}}{2(${m})(${t2})}}`, `a = ${q(a(t2), U.ms2)}`]), S.say("The acceleration drops as the car speeds up.")] };
  };

  // =====================================================================
  // 1.3 Representing motion
  // =====================================================================

  // Ch. 2 Ex. 3, 4; Ch. 1 Ex. 19, 20: a piecewise x–t graph
  P.xtSegments = () => {
    const tA = pick([10, 20]), tB = tA + pick([10, 20]), tC = tB + pick([10, 20]);
    const x0 = pick([0, 10, 20]), x1 = x0 + pick([20, 30, 40]), x2 = x1, x3 = pick([0, 10, x0]);
    const pts = [[0, x0], [tA, x1], [tB, x2], [tC, x3]], v1 = (x1 - x0) / tA, v3 = (x3 - x2) / (tC - tB), vavg = (x3 - x0) / tC, dist = Math.abs(x1 - x0) + Math.abs(x3 - x2);
    const tMid = (tB + tC) / 2;
    return { title: "Velocities From a Position–Time Graph",
      intro: `The graph shows the position of a jogger on a straight path. Calculate (a) the jogger's velocity at $t = ${tA / 2}$ s, (b) the velocity at $t = ${tMid}$ s, (c) the average velocity for the whole ${tC} s and (d) the distance traveled.` + credit(2, "Exercises 3 and 4") + `<br><span class="small credit">Also Ch. 1, Exercises 19 and 20.</span>`,
      diagram: graph({ xs: Array.from({ length: tC / 10 + 1 }, (_, i) => i * 10), ys: [0, 10, 20, 30, 40, 50, 60].filter(y => y <= Math.max(x1, 20) + 10), pts, xLabel: "t (s)", yLabel: "x (m)" }),
      parts: [num(`(a) Velocity at ${tA / 2} s`, "v", U.ms, v1), num(`(b) Velocity at ${tMid} s`, "v", U.ms, v3), num("(c) Average velocity", "v_{avg}", U.ms, vavg, { traps: [[dist / tC, "That is the average speed. Average velocity uses the displacement."]] }), num("(d) Distance traveled", "d", U.m, dist)],
      steps: [S.say("Velocity is the slope of the $x$–$t$ graph. On a straight segment the slope is constant."),
        S.part(0, "First segment"), L([`v = \\dfrac{\\Delta x}{\\Delta t}`, `v = \\dfrac{${x1} - ${x0}}{${tA} - 0}`, `v = ${q(v1, U.ms)}`]),
        S.part(1, "Last segment"), L([`v = \\dfrac{\\Delta x}{\\Delta t}`, `v = \\dfrac{${x3} - ${x2}}{${tC} - ${tB}}`, `v = ${q(v3, U.ms)}`]),
        S.part(2, "Average velocity"), L([`v_{avg} = \\dfrac{\\Delta x}{\\Delta t}`, `v_{avg} = \\dfrac{${x3} - ${x0}}{${tC}}`, `v_{avg} = ${q(vavg, U.ms)}`]),
        S.part(3, "Distance"), S.say("Add the size of each change in position, whichever way it goes."), L([`d = |${x1} - ${x0}| + |${x2} - ${x1}| + |${x3} - ${x2}|`, `d = ${q(dist, U.m)}`])] };
  };

  // Ch. 2 Ex. 6, 8, 11, 12; Problem Set 1 #10, 11: position from a v–t graph
  P.vtToX = () => {
    let vmax, t1, t2, t3, vend;
    do { vmax = pick([4, 6, 8, 10]); t1 = pick([2, 4]); t2 = t1 + pick([2, 4]); t3 = t2 + pick([2, 3, 4]); vend = -pick([2, 4, 6]); }
    while (Math.abs(2 * (t3 - t2) * vmax / (vmax - vend) - Math.round(2 * (t3 - t2) * vmax / (vmax - vend))) > 1e-9);
    // v rises 0 -> vmax by t1, holds to t2, falls linearly to vend at t3 (crossing zero)
    const pts = [[0, 0], [t1, vmax], [t2, vmax], [t3, vend]], tz = t2 + (t3 - t2) * vmax / (vmax - vend);
    const x0 = pick([0, 2, 5]);
    const area = (ta, tb) => { let s = 0; const N = 2000; for (let i = 0; i < N; i++) { const t = ta + (tb - ta) * (i + 0.5) / N; s += vf(t) * (tb - ta) / N; } return s; };
    const vf = t => t <= t1 ? vmax * t / t1 : t <= t2 ? vmax : vmax + (vend - vmax) * (t - t2) / (t3 - t2);
    const xmax = x0 + area(0, tz), xend = x0 + area(0, t3), dist = area(0, tz) + Math.abs(area(tz, t3));
    return { title: "Position From a Velocity–Time Graph",
      intro: `The graph shows the velocity of a particle moving along the $x$-axis. It is at $x = ${x0}$ m at $t = 0$. Calculate (a) when it is farthest in the $+x$-direction, (b) its position then, (c) its position at $t = ${t3}$ s and (d) the distance it travels from 0 to ${t3} s.` + credit(2, "Exercises 6, 8, 11 and 12"),
      diagram: graph({ xs: Array.from({ length: Math.ceil(t3 / 2) + 1 }, (_, i) => i * 2), ys: [vend, ...[0, 2, 4, 6, 8, 10].filter(v => v <= vmax)].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b), pts, xLabel: "t (s)", yLabel: "v (m/s)" }),
      parts: [num("(a) Time farthest in $+x$", "t", U.s, tz), num("(b) Position then", "x", U.m, xmax), num(`(c) Position at ${t3} s`, "x", U.m, xend), num("(d) Distance", "d", U.m, dist, { traps: [[xend - x0, "That is the displacement. The particle reverses at t = " + sf(tz) + " s, so add the area below the axis as a positive distance."]] })],
      steps: [S.say("The displacement is the area under the $v$–$t$ graph: area above the axis counts as $+$, area below as $-$."),
        S.part(0, "Farthest point"), S.say("It moves in $+x$ while $v > 0$ and turns back where the graph crosses zero."), L([`v = v_{max} + \\text{slope}(t - ${t2})`, `0 = ${vmax} + \\left(\\dfrac{${vend} - ${vmax}}{${t3 - t2}}\\right)(t - ${t2})`, `t = ${q(tz, U.s)}`]),
        S.part(1, "Position then"), L([`\\Delta x = \\displaystyle\\int v\\,dt = \\text{area}`, `\\Delta x = \\tfrac{1}{2}(${t1})(${vmax}) + (${t2 - t1})(${vmax}) + \\tfrac{1}{2}(${sf(tz - t2)})(${vmax})`, `x = ${x0} + ${sf(area(0, tz))}`, `x = ${q(xmax, U.m)}`]),
        S.part(2, `Position at ${t3} s`), L([`\\Delta x_{back} = -\\tfrac{1}{2}(${sf(t3 - tz)})(${-vend}) = ${sf(area(tz, t3))}\\text{ m}`, `x = ${sf(xmax)} + (${sf(area(tz, t3))})`, `x = ${q(xend, U.m)}`]),
        S.part(3, "Distance"), L([`d = ${sf(area(0, tz))} + ${sf(Math.abs(area(tz, t3)))}`, `d = ${q(dist, U.m)}`])] };
  };

  // Ch. 2 Ex. 31, 32; Problem Set 1 #13: velocity from an a–t graph
  P.atToV = () => {
    const shape = pick(["tri", "ramp", "steps"]);
    let pts, ys, desc, t1;
    if (shape === "tri") { const pk = pick([4, 6, 8, 10]), tp = pick([2, 4]), te = tp + pick([2, 4]); pts = [[0, 0], [tp, pk], [te, 0], [te + 2, 0]]; ys = [0, 2, 4, 6, 8, 10].filter(y => y <= pk); t1 = te; desc = "triangle"; }
    else if (shape === "ramp") { const a0 = pick([4, 6, 8]), te = pick([4, 6]); pts = [[0, a0], [te, 0], [te + 2, 0]]; ys = [0, 2, 4, 6, 8].filter(y => y <= a0); t1 = te; }
    else { const a1 = pick([2, 3, 4]), a2 = -pick([1, 2]), tA = pick([2, 3]), tB = tA + pick([2, 3]); pts = [[0, a1], [tA, a1], [tA, a2], [tB, a2]]; ys = [a2, 0, 1, 2, 3, 4].filter(y => y <= a1 || y === a2).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b); t1 = tB; }
    let ar = 0; const pieces = [];
    for (let i = 1; i < pts.length; i++) {
      const [ta, ya] = pts[i - 1], [tb, yb] = pts[i], dt = tb - ta;
      if (tb > t1 || dt === 0) continue;
      ar += dt * (ya + yb) / 2;
      if (ya === 0 && yb === 0) continue;
      pieces.push(ya === yb ? `(${dt})(${sf(ya)})` : (ya === 0 || yb === 0) ? `\\tfrac{1}{2}(${dt})(${sf(ya || yb)})` : `\\tfrac{1}{2}(${dt})(${ya} + ${yb})`);
    }
    const v0 = pick([0, 2, 5, 8]), vEnd = v0 + ar;
    return { title: "Velocity From an Acceleration–Time Graph",
      intro: `The graph shows the acceleration of a particle moving along the $x$-axis. Its velocity at $t = 0$ is ${v0} m/s. Calculate (a) the change in its velocity from $t = 0$ to $t = ${t1}$ s and (b) its velocity at $t = ${t1}$ s.` + credit(2, "Exercises 31 and 32") + `<br><span class="small credit">Also a variation of the Unit 1 Problem Set, problem 13.</span>`,
      diagram: graph({ xs: Array.from({ length: Math.ceil(pts[pts.length - 1][0]) + 1 }, (_, i) => i), ys, pts, xLabel: "t (s)", yLabel: "a (m/s²)", shade: true }),
      parts: [num("(a) Change in velocity", "\\Delta v", U.ms, ar), num(`(b) Velocity at ${t1} s`, "v", U.ms, vEnd, { traps: [[ar, "Add the starting velocity."]] })],
      steps: [S.part(0, "Change in velocity"), S.say("The change in velocity is the area under the $a$–$t$ graph (below the axis counts as negative)."), L([`\\Delta v = \\displaystyle\\int a\\,dt = \\text{area}`, `\\Delta v = ${pieces.join(" + ")}`, `\\Delta v = ${q(ar, U.ms)}`]),
        S.part(1, "Velocity"), L([`v_f = v_i + \\Delta v`, `v_f = ${v0} + ${pv(ar)}`, `v_f = ${q(vEnd, U.ms)}`])] };
  };

  // Ch. 2 P 37: the same graph read as x–t, v–t, and a–t
  P.sameGraph = () => {
    const top = pick([20, 30]), t1 = 2, t2 = pick([6, 7]), t3 = 8, tq = pick([3, 4, 5]);
    const pts = [[0, top], [t1, top], [t2, -top], [t3, -top]], f = t => t <= t1 ? top : t <= t2 ? top - 2 * top * (t - t1) / (t2 - t1) : -top;
    const slope = -2 * top / (t2 - t1), v0 = pick([5, 10]);
    const area = top * t1 + (tq - t1) * (top + f(tq)) / 2;
    return { title: "One Graph, Three Meanings",
      intro: `Read the graph three different ways. Calculate the velocity at $t = ${tq}$ s if the vertical axis is (a) position in m, (b) velocity in m/s and (c) acceleration in m/s², with a velocity of ${v0} m/s at $t = 0$.` + credit(2, "Problem 37"),
      diagram: graph({ xs: [0, 2, 4, 6, 8], ys: [-30, -20, -10, 0, 10, 20, 30].filter(y => Math.abs(y) <= top), pts, xLabel: "t (s)", yLabel: "?" }),
      parts: [num("(a) If it is $x$–$t$", "v", U.ms, slope), num("(b) If it is $v$–$t$", "v", U.ms, f(tq)), num("(c) If it is $a$–$t$", "v", U.ms, v0 + area)],
      steps: [S.part(0, "Position graph"), S.say("Velocity is the slope of an $x$–$t$ graph."), L([`v = \\dfrac{dx}{dt}`, `v = \\dfrac{${-top} - ${top}}{${t2} - ${t1}}`, `v = ${q(slope, U.ms)}`]),
        S.part(1, "Velocity graph"), S.say("Read the value straight off the graph."), L([`v = ${q(f(tq), U.ms)}`]),
        S.part(2, "Acceleration graph"), S.say("The change in velocity is the area under the $a$–$t$ graph from 0 to " + tq + " s: a rectangle from 0 to " + t1 + " s, then a trapezoid (signed heights) from " + t1 + " s to " + tq + " s."), L([`v_f = v_i + \\displaystyle\\int_0^{${tq}} a\\,dt`, `v_f = ${v0} + (${t1})(${top}) + \\tfrac{1}{2}(${tq - t1})\\left(${top} + ${pv(f(tq))}\\right)`, `v_f = ${v0} + ${pv(area)}`, `v_f = ${q(v0 + area, U.ms)}`])] };
  };

  // Ch. 2 CQ 4–7, 14; Ch. 1 CQ 3–8; Problem Set 1 #12: reading graph shapes
  P.graphIdeas = () => {
    const pool = shuffle([
      ["On an $x$–$t$ graph, a curve is above the time axis, slopes downward, and gets steeper. Which describes the motion?", ["Moving in $-x$ and speeding up.", "Moving in $-x$ and slowing down.", "Moving in $+x$ and speeding up.", "At rest."], ["Correct: a negative slope means $v < 0$; a steeper slope means a larger speed.", "A steeper slope means a larger speed.", "The position decreases, so it moves in $-x$; being above the axis only tells where it is.", "A sloped graph means it is moving."]],
      ["On an $x$–$t$ graph, the curve is concave down and its slope is zero at the top. What is the object's acceleration at that point?", ["Negative.", "Zero.", "Positive.", "It can't be told."], ["Correct: concave down means the slope (velocity) is decreasing.", "Zero velocity doesn't mean zero acceleration; the slope is still changing.", "Concave up would mean positive acceleration.", "The curvature tells the sign of the acceleration."]],
      ["Two objects' $x$–$t$ graphs are straight lines that cross at $t = 3$ s. What is true at $t = 3$ s?", ["They are at the same position.", "They have the same velocity.", "They have the same acceleration only at that instant.", "They are both at rest."], ["Correct: Where the lines cross, both objects have the same $x$ at the same $t$.", "Same velocity would mean equal slopes, not a crossing.", "Straight lines mean zero acceleration for both, all the time.", "Their slopes are not zero."]],
      ["A $v$–$t$ graph is a straight line with negative slope that crosses zero. Which best describes the $x$–$t$ graph?", ["A parabola opening downward with its top where $v = 0$.", "A straight line with negative slope.", "A parabola opening upward with its bottom where $v = 0$.", "A horizontal line."], ["Correct: constant negative acceleration gives concave down, with zero slope where $v = 0$.", "That would be constant negative velocity.", "That would need positive acceleration.", "That would be an object at rest."]],
      ["On a $v$–$t$ graph, the line is below the axis and moving toward it. What is happening?", ["Moving in $-x$ and slowing down.", "Moving in $-x$ and speeding up.", "Moving in $+x$ and slowing down.", "Moving in $+x$ and speeding up."], ["Correct: Below the axis means $v < 0$ (moving in $-x$); moving toward the axis means the speed is decreasing.", "Moving toward the axis means the speed is shrinking.", "Below the axis means $v < 0$, so it moves in $-x$.", "Below the axis means $v < 0$."]],
      ["Motion-diagram dots are equally spaced and move to the left. What are the signs of $v$ and $a$?", ["$v < 0$ and $a = 0$.", "$v < 0$ and $a < 0$.", "$v > 0$ and $a = 0$.", "$v = 0$ and $a < 0$."], ["Correct: equal spacing means constant velocity.", "Equal spacing means no change in speed, so $a = 0$.", "Moving left is the $-x$ direction.", "It is moving."]],
    ]).slice(0, 3);
    return { title: "Reading Motion Graphs",
      intro: "Answer each question." + credit(2, "Conceptual Questions 4–7 and 14") + `<br><span class="small credit">Also Ch. 1, Conceptual Questions 3–8.</span>`,
      parts: pool.map(([ask, opts, whys]) => mc(ask, opts, whys)),
      steps: pool.flatMap(([, opts, whys], j) => [S.part(j, "Reason"), S.say(`<b>${opts[0]}</b> ${whys[0].replace(/^Correct[.:]\s*/, "")}`)]) };
  };

  // Ch. 2 P 72; Problem Set 1 FRQ 3: linearize fall data
  P.fallData = () => {
    const gp = pick([4.0, 6.0, 8.0, 12, 15]), hs = [1.0, 2.0, 3.0, 4.0, 5.0], noise = shuffle([1.02, 0.98, 1.01, 0.99, 1.0]);
    const ts = hs.map((h, i) => +(Math.sqrt(2 * h / gp) * noise[i]).toFixed(2));
    const t2 = ts.map(t => t * t), slope = hs.reduce((s, h, i) => s + h * t2[i], 0) / t2.reduce((s, x) => s + x * x, 0);
    return { title: "Free-Fall Acceleration From Data",
      intro: `An astronaut on Planet X drops a heavy ball from rest from several heights and times each fall.<table class="seq"><tr><th>Height $h$ (m)</th>${hs.map(h => `<td>${h.toFixed(1)}</td>`).join("")}</tr><tr><th>Fall time $t$ (s)</th>${ts.map(t => `<td>${t.toFixed(2)}</td>`).join("")}</tr></table>(a) Which graph of these data is a straight line through the origin? (b) Use its slope to calculate the free-fall acceleration on Planet X.` + credit(2, "Problem 72"),
      parts: [choice("(a) Straight-line graph", ["$h$ versus $t^2$", "$h$ versus $t$", "$h^2$ versus $t$", "$\\sqrt{h}$ versus $t^2$"], 0), num("(b) Free-fall acceleration", "g_X", U.ms2, 2 * slope, { tol: 0.06, traps: [[slope, "The slope of $h$ versus $t^2$ is $\\tfrac{1}{2}g$, so double it."]] })],
      steps: [S.part(0, "Linearize"), S.say("Start from the position equation for a drop from rest, and match it to $y = (\\text{slope})x$."), L([K("y").pos, `h = \\tfrac{1}{2}g_X t^2`, `\\text{slope of } h \\text{ vs } t^2 = \\tfrac{1}{2}g_X`]),
        S.part(1, "Slope"), S.say("Square each time and fit a line through the origin:"), L([`t^2 = ${t2.map(x => sf(x)).join(",\\ ")}\\text{ s}^2`, `\\text{slope} \\approx ${sf(slope)}\\text{ m/s}^2`, `g_X = 2(\\text{slope})`, `g_X \\approx ${q(2 * slope, U.ms2)}`]),
        S.say("Any answer within a few percent is fine; your best-fit line may differ a little.")] };
  };

  // Ch. 2 P 47: is the acceleration constant? (velocity data)
  P.takeoffData = () => {
    const a = pick([2.0, 2.3, 2.5, 3.0]), vt = pick([70, 75, 80]), dt = 10, ts = [0, 10, 20, 30], vs = ts.map(t => +(a * t).toFixed(0));
    const tTo = vt / a, xTo = vt * vt / (2 * a);
    return { title: "Takeoff From Velocity Data",
      intro: `A jet's velocity is measured during its takeoff roll.<table class="seq"><tr><th>$t$ (s)</th>${ts.map(t => `<td>${t}</td>`).join("")}</tr><tr><th>$v$ (m/s)</th>${vs.map(v => `<td>${v}</td>`).join("")}</tr></table>It leaves the ground at ${vt} m/s. Calculate (a) its acceleration, (b) the time at which it leaves the ground and (c) the length of runway it uses.` + credit(2, "Problem 47"),
      parts: [num("(a) Acceleration", "a", U.ms2, a), num("(b) Takeoff time", "t", U.s, tTo), num("(c) Runway length", "x", U.m, xTo, { traps: [[vt * tTo, "The jet is speeding up, so it does not move at " + vt + " m/s the whole time."]] })],
      steps: [S.part(0, "Acceleration"), S.say(`The velocity rises by the same ${sf(a * dt)} m/s every ${dt} s, so the acceleration is constant and equals the slope of $v$ versus $t$.`), L([`a = \\dfrac{\\Delta v}{\\Delta t}`, `a = \\dfrac{${vs[3]} - 0}{30 - 0}`, `a = ${q(a, U.ms2)}`]),
        S.part(1, "Takeoff time"), L([K().vel, `${vt} = (${sf(a)})t + 0`, `t = ${q(tTo, U.s)}`]),
        S.part(2, "Runway"), L([K().vsq, `(${vt})^2 = 0 + 2(${sf(a)})(x - 0)`, `x = \\dfrac{(${vt})^2}{2(${sf(a)})}`, `x = ${q(xTo, U.m)}`])] };
  };

  window.APC_PRACTICE1 = window.APC_PRACTICE1 || {};
  Object.assign(window.APC_PRACTICE1, P, { _h: { ...H, an, An, pv, atan, UU, K, quadRoot, vecFig, projFig, riverFig, circleFig } });
})();
