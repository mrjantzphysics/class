// Splitting into Components (Riley 12-10: "for some kids, splitting into components is the toughest part").
// One help page per class (#<cls>-split): the rule in Riley's words, an interactive picture, and focused practice.
// Every Split row in a worked solution, the sin/cos hints and the Need Help box point here.
//   window.SPLIT.diagram(o)  dotted components + angle (colored: next to = teal/cos, across = orange/sin)
//   window.SPLIT.page(c)     the top of the page (rule, explorer); app.js adds the practice panel below
//   window.SPLIT.types       practice types whose problems need a split (for the Need Help links)
(function () {
  const D2R = Math.PI / 180, G = 9.8;
  const NEXT = "#0f7c7c", ACROSS = "#c05a00", GRAY = "#555";
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const sf = x => window.PRACTICE_UTIL ? PRACTICE_UTIL.sf(x) : String(+x.toPrecision(3));
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  // ---------- the cases (shared by the picture and the practice) ----------
  // Angles in degrees, counterclockwise. rot = screen angle of the +x axis (ramps tilt it).
  // phi = the vector's angle and rho = the angle of the line the θ is measured from, both relative to +x.
  // nextIsX: the component along the measured-from line is the x one.
  const sub = (a, b) => `${a}<tspan baseline-shift="sub" font-size="0.75em">${b}</tspan>`;
  const CASES = {
    pull: { name: "Pull at an Angle", from: "above the horizontal", geo: th => ({ rot: 0, phi: th, rho: 0 }), nextIsX: true,
      V: "F_P", x: "F_{Px}", y: "F_{Py}", sv: sub("F", "P"), sx: sub("F", "Px"), sy: sub("F", "Py"), xd: "forward", yd: "up", unit: "N", scene: "floor" },
    push: { name: "Push at an Angle", from: "below the horizontal", geo: th => ({ rot: 0, phi: -th, rho: 0 }), nextIsX: true,
      V: "F_P", x: "F_{Px}", y: "F_{Py}", sv: sub("F", "P"), sx: sub("F", "Px"), sy: sub("F", "Py"), xd: "forward", yd: "down, into the floor", unit: "N", scene: "floor" },
    launch: { name: "Launch Velocity", from: "above the horizontal", geo: th => ({ rot: 0, phi: th, rho: 0 }), nextIsX: true,
      V: "v_i", x: "v_{ix}", y: "v_{iy}", sv: sub("v", "i"), sx: sub("v", "ix"), sy: sub("v", "iy"), xd: "forward", yd: "up", unit: "m/s", scene: "ground" },
    ramp: { name: "Gravity on a Ramp", from: "the ramp angle", geo: th => ({ rot: -th, phi: th - 90, rho: -90 }), nextIsX: false,
      V: "F_g", x: "F_{gx}", y: "F_{gy}", sv: sub("F", "g"), sx: sub("F", "gx"), sy: sub("F", "gy"), xd: "down the slope", yd: "into the ramp", unit: "N", scene: "ramp" },
    vert: { name: "Angle from the Vertical", from: "from the vertical", geo: th => ({ rot: 0, phi: 90 + th, rho: 90 }), nextIsX: false,
      V: "F_T", x: "F_{Tx}", y: "F_{Ty}", sv: sub("F", "T"), sx: sub("F", "Tx"), sy: sub("F", "Ty"), xd: "sideways", yd: "up", unit: "N", scene: "ceiling" },
  };

  // ---------- picture ----------
  const P = (x, y) => [x, y];
  const dir = a => P(Math.cos(a * D2R), -Math.sin(a * D2R));
  const add = (a, b, k = 1) => P(a[0] + k * b[0], a[1] + k * b[1]);
  const f1 = v => Math.round(v * 10) / 10;
  const ln = (a, b, o = {}) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ` stroke-dasharray="${o.d === 2 ? "2 3" : "5 4"}"` : ""}/>`;
  const head = (a, b, c) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    return `<polygon points="${f1(b[0])},${f1(b[1])} ${f1(b[0] - 9 * ux + 4 * uy)},${f1(b[1] - 9 * uy - 4 * ux)} ${f1(b[0] - 9 * ux - 4 * uy)},${f1(b[1] - 9 * uy + 4 * ux)}" fill="${c}"/>`; };
  const arw = (a, b, o = {}) => Math.hypot(b[0] - a[0], b[1] - a[1]) < 3 ? "" : ln(a, b, o) + head(a, b, o.c || "#000");
  const tx = (p, s, o = {}) => `<text x="${f1(p[0])}" y="${f1(p[1])}" text-anchor="${o.a || "middle"}"${o.c ? ` fill="${o.c}"` : ""}${o.s ? ` font-size="${o.s}"` : ""}${o.b ? ' font-weight="bold"' : ""}>${s}</text>`;
  const anchor = v => v[0] > 0.35 ? "start" : v[0] < -0.35 ? "end" : "middle";
  // label just outside point p, pushed in direction v
  function arcPath(O, r, a0, a1, c) {
    const s = add(O, dir(a0), r), e = add(O, dir(a1), r), sweep = a1 > a0 ? 0 : 1;
    return `<path d="M${f1(s[0])},${f1(s[1])} A${r},${r} 0 0 ${sweep} ${f1(e[0])},${f1(e[1])}" fill="none" stroke="${c}" stroke-width="1.4"/>`;
  }
  // o: { kind, th, color, mag (label text), tri (shade the right triangle), w, h }
  function diagram(o) {
    const C = CASES[o.kind], th = o.th, g = C.geo(th), W = o.w || 300, H = o.h || 250;
    const O = C.scene === "ramp" ? P(W * 0.4, H * 0.28) : C.scene === "ceiling" ? P(W * 0.6, H * 0.66) : P(W * 0.27, H * (g.phi < 0 ? 0.3 : 0.7));
    const L = o.L || Math.min(W, H) * (C.scene === "ramp" ? 0.48 : 0.5);
    const u = dir(g.rot + g.rho), vdir = dir(g.rot + g.phi);
    const V = add(O, vdir, L), along = L * Math.cos(th * D2R);
    const Pn = add(O, u, along), A = add(O, P(V[0] - Pn[0], V[1] - Pn[1]));
    const cn = o.color ? NEXT : GRAY, ca = o.color ? ACROSS : GRAY;
    const nextEnd = Pn, acrossEnd = A;
    const xEnd = C.nextIsX ? nextEnd : acrossEnd, yEnd = C.nextIsX ? acrossEnd : nextEnd;
    let s = "";
    // scene
    const xr = dir(g.rot), yr = dir(g.rot + 90);
    if (false) {
    } else if (C.scene === "ramp") {
      // FBD with tilted axes (no ramp drawn through it), and a small ramp in the corner showing the ramp angle
      const iy = H - 10, ihh = Math.min(74 * Math.tan(th * D2R), 70), iww = ihh / Math.tan(th * D2R);
      s += `<polygon points="${f1(W - 10 - iww)},${f1(iy - ihh)} ${f1(W - 10)},${f1(iy)} ${f1(W - 10 - iww)},${f1(iy)}" fill="#f2efe6" stroke="#000" stroke-width="1.2"/>` +
        arcPath(P(W - 10, iy), 22, 180 - th, 180, "#000") + tx(P(W - 14 - iww, iy - 4), `${th}°`, { s: 12, a: "end" });
    } else if (C.scene === "ceiling") {
      const top = add(O, vdir, L + 22);
      s += ln(P(top[0] - 40, top[1]), P(top[0] + 40, top[1]), { w: 2.5 }) + Array.from({ length: 6 }, (_, k) => ln(P(top[0] - 36 + k * 14, top[1]), P(top[0] - 42 + k * 14, top[1] - 6), { w: 1 })).join("") +
        ln(V, top, { w: 1, c: "#888" });
    }
    // axes (thin, dashed blue like the decks' + directions)
    const AX = L + 22;
    s += ln(add(O, xr, -AX * 0.55), add(O, xr, AX), { w: 1, c: "#1a4fb0", d: 2 }) + ln(add(O, yr, -AX * 0.55), add(O, yr, AX * 0.9), { w: 1, c: "#1a4fb0", d: 2 }) +
      tx(add(add(O, xr, AX + 13), P(0, 4)), "+x", { c: "#1a4fb0", s: 11 }) + tx(add(add(O, yr, AX * 0.9 + 12), P(0, 4)), "+y", { c: "#1a4fb0", s: 11 });
    // the right triangle: next-to side, across side, vector
    if (o.tri) s += `<polygon points="${f1(O[0])},${f1(O[1])} ${f1(Pn[0])},${f1(Pn[1])} ${f1(V[0])},${f1(V[1])}" fill="${o.color ? "rgba(192,90,0,0.08)" : "rgba(0,0,0,0.05)"}"/>`;
    // completing lines of the rectangle
    s += ln(Pn, V, { w: o.tri && o.color ? 2.2 : 1, c: o.tri && o.color ? ACROSS : "#999", d: 1 }) + ln(A, V, { w: 1, c: "#999", d: 1 });
    // components (dashed arrows from the dot, Riley's FBD style)
    s += arw(O, nextEnd, { c: cn, w: 2, d: 1 }) + arw(O, acrossEnd, { c: ca, w: 2, d: 1 });
    // angle
    const a0 = g.rot + g.rho, a1 = g.rot + g.phi;
    s += arcPath(O, 32, a0, a1, "#000");
    const mid = dir((a0 + a1) / 2);
    s += tx(add(add(O, mid, 50), P(0, 5)), o.thLabel || `${th}°`, { b: !!o.color });
    // the vector
    s += arw(O, V, { w: 2.6 });
    const perp = P(-vdir[1], vdir[0]);   // left of the vector
    const side = (perp[0] * (Pn[0] - O[0]) + perp[1] * (Pn[1] - O[1])) > 0 ? -1 : 1;   // the side away from the triangle
    const pv = P(perp[0] * side, perp[1] * side);
    const vl = `${C.sv}${o.mag ? ` = ${o.mag}` : ""}`;
    s += C.scene === "ceiling" ? tx(add(add(O, vdir, L * 0.55), P(-12, 4)), vl, { a: "end" })   // the rope above the tip is in the way
      : tx(add(add(V, vdir, 12), P(0, vdir[1] > 0.5 ? 14 : vdir[1] < -0.5 ? -4 : 5)), vl, { a: anchor(vdir) });
    // component labels, outside the rectangle
    const lbl = (end, sym, c) => {
      const m = add(O, P((end[0] - O[0]) * 0.5, (end[1] - O[1]) * 0.5)), toV = P(V[0] - end[0], V[1] - end[1]), Lv = Math.hypot(...toV) || 1;
      const away = P(-toV[0] / Lv, -toV[1] / Lv);
      return tx(add(add(m, away, 16), P(0, 4)), sym, { a: anchor(away), c, b: !!o.color });
    };
    s += lbl(xEnd, C.sx, C.nextIsX ? cn : ca) + lbl(yEnd, C.sy, C.nextIsX ? ca : cn);
    s += `<circle cx="${f1(O[0])}" cy="${f1(O[1])}" r="5" fill="#000"/>`;
    return `<svg class="pdiagram splitd" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(C.name)}: the vector with its dotted components and the ${th} degree angle" xmlns="http://www.w3.org/2000/svg"><g font-family="Cambria, Caladea, serif" font-size="${o.fs || 13}" stroke-linecap="round">${s}</g></svg>`;
  }

  // ---------- the explorer (top of the help page) ----------
  function page(c) {
    const keys = Object.keys(CASES);
    return `
      <div class="splitrule">
        <p><span class="sn">Next to the angle</span> <span class="sa">⟶</span> <b class="sn">cos</b></p>
        <p><span class="sc">Across from the angle</span> <span class="sa">⟶</span> <b class="sc">sin</b></p>
      </div>
      <ol class="splitsteps">
        <li>Find the angle. Which line is it measured from?</li>
        <li>Draw the dotted components along your axes.</li>
        <li>The component next to the angle uses $\\cos\\theta$. The one across from it uses $\\sin\\theta$.</li>
        <li>Give each component its direction.</li>
      </ol>
      <div class="splitex">
        <div class="splitcases" role="tablist">${keys.map((k, i) => `<button type="button" data-k="${k}"${i ? "" : ' class="on"'}>${esc(CASES[k].name)}</button>`).join("")}</div>
        <div class="splitbody">
          <div class="splitpic"></div>
          <div class="splitside">
            <label class="splitsl">Angle: <b class="thv"></b><input type="range" min="10" max="80" step="1" value="30" aria-label="Angle in degrees"></label>
            <div class="spliteq"></div>
            <p class="splitnote small"></p>
          </div>
        </div>
      </div>`;
  }
  const MAG = { pull: 50, push: 50, launch: 20, ramp: 98, vert: 50 };
  const NOTE = {
    ramp: "On a ramp the angle between $F_g$ and the y-axis is the ramp angle. $F_{gy}$ is next to it, so it gets $\\cos\\theta$. $F_{gx}$ is across from it, so it gets $\\sin\\theta$.",
    vert: "The angle is measured from the vertical, so the y component is next to it ($\\cos\\theta$) and the x component is across from it ($\\sin\\theta$).",
  };
  function wire(root, renderMath) {
    let k = "pull";
    const sl = root.querySelector(".splitsl input");
    const draw = () => {
      const C = CASES[k], th = +sl.value, F = MAG[k], u = C.unit === "N" ? "\\text{ N}" : "\\text{ m/s}";
      root.querySelector(".thv").textContent = `${th}°`;
      root.querySelector(".splitpic").innerHTML = diagram({ kind: k, th, color: true, tri: true, mag: `${F} ${C.unit}`, w: 400, h: 330, fs: 16 });
      const nx = C.nextIsX, cx = F * Math.cos(th * D2R), sy = F * Math.sin(th * D2R);
      const nS = nx ? C.x : C.y, aS = nx ? C.y : C.x, nD = nx ? C.xd : C.yd, aD = nx ? C.yd : C.xd;
      root.querySelector(".spliteq").innerHTML = renderMath(
        `<p><span class="sn">$${nS}$ is next to the ${th}° angle:</span><br>$${nS} = ${C.V}\\cos\\theta = (${F})\\cos ${th}^\\circ = ${sf(cx)}${u}$ <span class="small">(${esc(nD)})</span></p>` +
        `<p><span class="sc">$${aS}$ is across from the ${th}° angle:</span><br>$${aS} = ${C.V}\\sin\\theta = (${F})\\sin ${th}^\\circ = ${sf(sy)}${u}$ <span class="small">(${esc(aD)})</span></p>`);
      root.querySelector(".splitnote").innerHTML = NOTE[k] ? renderMath(NOTE[k]) : "";
    };
    root.querySelectorAll(".splitcases button").forEach(b => b.onclick = () => {
      k = b.dataset.k; root.querySelectorAll(".splitcases button").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    sl.oninput = draw;
    draw();
  }

  // ---------- practice: Splitting: Forces and Velocities ----------
  const CTX = {
    pull: th => { const F = rnd(20, 240, 0); return { F, intro: pick([
      `Mr. Jantz pulls a sled with a rope at ${th}° above the horizontal. The tension in the rope is ${F} N.`,
      `Mrs. Codding pulls Ivy's wagon with a handle at ${th}° above the horizontal, with a force of ${F} N.`,
      `Mr. White drags a tackling sled with a strap at ${th}° above the horizontal. He pulls with ${F} N.`]) }; },
    push: th => { const F = rnd(20, 240, 0); return { F, intro: pick([
      `Mr. Graham pushes a golf cart with a force of ${F} N, directed ${th}° below the horizontal.`,
      `Mrs. McCarthy pushes a lawn mower handle with a force of ${F} N, at ${th}° below the horizontal.`]) }; },
    launch: th => { const F = rnd(8, 30, 1); return { F, intro: pick([
      `Mr. Vincenzo shoots a basketball at ${F} m/s, ${th}° above the horizontal.`,
      `Mrs. Luksic hits a softball at ${F} m/s, ${th}° above the horizontal.`,
      `Mr. Madigan throws a baseball at ${F} m/s, ${th}° above the horizontal.`]) }; },
    ramp: th => { const m = rnd(2, 60, 0); return { F: m * G, m, intro: pick([
      `A ${m} kg box sits on a ramp tilted ${th}° above the horizontal.`,
      `Mrs. Kraus's ${m} kg gym bag slides down a ramp tilted ${th}° above the horizontal.`,
      `A ${m} kg crate rests on a loading ramp tilted ${th}° above the horizontal.`]) }; },
    vert: th => { const F = rnd(20, 200, 0); return { F, intro: pick([
      `Mr. Jantz pulls Margot's swing back and holds it still. The chain makes ${th}° with the vertical, and the tension in the chain is ${F} N.`,
      `A tetherball hangs from its pole. The rope makes ${th}° with the vertical, and the tension in the rope is ${F} N.`]) }; },
  };
  function splitComp() {
    const k = pick(["pull", "pull", "push", "launch", "launch", "ramp", "ramp", "vert"]);
    const C = CASES[k], th = k === "ramp" ? rnd(20, 45, 0) : rnd(15, 70, 0), ctx = CTX[k](th);
    const F = ctx.F, cos = Math.cos(th * D2R), sin = Math.sin(th * D2R);
    const nS = C.nextIsX ? C.x : C.y, aS = C.nextIsX ? C.y : C.x, nD = C.nextIsX ? C.xd : C.yd, aD = C.nextIsX ? C.yd : C.xd;
    const xv = F * (C.nextIsX ? cos : sin), yv = F * (C.nextIsX ? sin : cos);
    const u = C.unit === "N" ? "\\text{ N}" : "\\text{ m/s}", Fs = k === "ramp" ? "mg" : C.V;
    const Fnum = k === "ramp" ? `(${ctx.m})(9.8)` : `(${F})`;
    const ask = (S, d) => `Size of $${S}$ (${d})`;
    const whyNext = `The ${th}° angle sits between $${C.V}$ and the ${C.nextIsX ? "x" : "y"}-axis, so $${nS}$ is next to it.`;
    const parts = [
      { type: "choice", ask: `Which component is next to the ${th}° angle?`, options: [`$${C.x}$`, `$${C.y}$`], math: true, answer: C.nextIsX ? 0 : 1,
        why: C.nextIsX ? [whyNext, `$${C.y}$ is across from the angle. ${whyNext}`] : [`$${C.x}$ is across from the angle. ${whyNext}`, whyNext] },
      { type: "num", ask: ask(C.x, C.xd), sym: C.x, unit: u, value: xv },
      { type: "num", ask: ask(C.y, C.yd), sym: C.y, unit: u, value: yv },
    ];
    const S = window.SOL;
    const where = k === "ramp" ? `Rotate the axes along the ramp. The angle between $F_g$ and the y-axis is the ramp angle, ${th}°.`
      : k === "vert" ? `The ${th}° angle is measured from the vertical (the y-axis), not the horizontal.`
      : `The ${th}° angle is measured from the horizontal (the x-axis).`;
    return {
      title: C.name,
      diagram: diagram({ kind: k, th, color: false, mag: k === "ramp" ? "mg" : `${F} ${C.unit}`, w: 320, h: 270, fs: 15 }),
      intro: `${ctx.intro} Calculate the sizes of the components.`,
      parts,
      steps: [
        S.say(where),
        `<div class="splitsol">${diagram({ kind: k, th, color: true, tri: true, mag: k === "ramp" ? "mg" : `${F} ${C.unit}`, w: 320, h: 270, fs: 15 })}</div>`,
        S.part(0, "Next to the angle"),
        S.say(`<span class="sn">$${nS}$ is next to the ${th}° angle</span>, so it uses $\\cos\\theta$. <span class="sc">$${aS}$ is across from it</span>, so it uses $\\sin\\theta$.`),
        S.part(1, `$${C.x}$ (${C.xd})`),
        S.lines(C.nextIsX ? [`${C.x} &= ${Fs}\\cos\\theta`, `${C.x} &= ${Fnum}\\cos ${th}^\\circ`, `${C.x} &= ${sf(xv)}${u}`]
          : [`${C.x} &= ${Fs}\\sin\\theta`, `${C.x} &= ${Fnum}\\sin ${th}^\\circ`, `${C.x} &= ${sf(xv)}${u}`]),
        S.part(2, `$${C.y}$ (${C.yd})`),
        S.lines(C.nextIsX ? [`${C.y} &= ${Fs}\\sin\\theta`, `${C.y} &= ${Fnum}\\sin ${th}^\\circ`, `${C.y} &= ${sf(yv)}${u}`]
          : [`${C.y} &= ${Fs}\\cos\\theta`, `${C.y} &= ${Fnum}\\cos ${th}^\\circ`, `${C.y} &= ${sf(yv)}${u}`]),
        S.say(`Check: both components are smaller than $${C.V}$${k === "ramp" ? ` $= ${sf(F)}\\text{ N}$` : ""}, and the bigger one is ${th < 45 ? "next to" : "across from"} the angle because the angle is ${th < 45 ? "less" : "more"} than 45°.`),
      ],
    };
  }
  if (window.PRACTICE) PRACTICE.splitComp = { name: "Splitting: Forces and Velocities", gen: splitComp };

  // problem types that need a split (Need Help links)
  const types = ["splitComp", "components", "fromComponents", "addComponents", "relVelAngle", "angledSplit", "angledLevel", "cliffAngled", "workBackward", "clearWall",
    "deriveAngled", "angledPull", "derivePull", "rampFrictionless", "rampFriction", "rampPushConst", "deriveRamp", "staticKinetic"];
  window.SPLIT = { diagram, page, wire, types, CASES };
})();
