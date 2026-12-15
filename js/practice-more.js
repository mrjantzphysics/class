// More practice generators (Riley 12-08: "give some more suggestions for online practice scenarios" -> build them all,
// plus proportional reasoning in each unit). Loaded after practice.js, practice-forces.js, practice-1d.js, practice-0.js.
// Course notation: x_f = ½at² + v_i t + x_i, v_f = at + v_i, v_f² = v_i² + 2a(x_f − x_i). Up is +, a_y = −9.8 m/s².
(function () {
  const G = 9.8, D2R = Math.PI / 180;
  const sf = window.PRACTICE_UTIL.sf;
  const { xyTable, varTable, pairTable } = window.PRACTICE_UTIL;   // Riley 12-14: tables list every variable; blank = not needed
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (lo, hi, dp = 0) => { const k = Math.pow(10, dp); return Math.round((lo + Math.random() * (hi - lo)) * k) / k; };
  const U = { m: "\\text{ m}", s: "\\text{ s}", ms: "\\text{ m/s}", ms2: "\\text{ m/s}^2", N: "\\text{ N}", kg: "\\text{ kg}", deg: "^\\circ" };
  const q = (v, u) => `${sf(v)}${u}`;
  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // whys (optional) = one explanation per option, same order as opts (correct first); shuffled along with them
  const mc = (ask, opts, whys) => { const s = shuffle(opts.map((o, k) => [o, k])); return { ...choice(ask, s.map(x => x[0]), s.findIndex(x => x[1] === 0)), ...(whys ? { why: s.map(x => whys[x[1]]) } : {}) }; };
  const lines = arr => `$$\\begin{aligned}${arr.join(" \\\\[2pt] ")}\\end{aligned}$$`;
  const DERIVE = "Derive an expression for each quantity first, then solve.";
  const D = window.DIAG, sb = D.sub, S = window.SOL;
  const fig = (...figs) => `<div class="sfig">${figs.map(([g, cap]) => `<figure>${g}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  const EQS = `<b>Kinematic equations</b> (on your equation sheet): $x_f = \\tfrac{1}{2}at^2 + v_i t + x_i$, $\\;v_f = at + v_i$, $\\;v_f^2 = v_i^2 + 2a(x_f - x_i)$.`;

  const setup1 = (set, knowns, plan, eqs) => S.setup([["Set up", set], ["List the knowns", knowns], ["Plan", plan], ["Equations", S.lines(eqs) + S.say("From your equation sheet.")]]);
  // ---------- small svg helpers ----------
  const svg = (body, w = 280, h = 185) => `<svg class="pdiagram" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Diagram" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="ahm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker>
    <marker id="ahmb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1a4fb0"/></marker></defs>
    <g font-family="Cambria, Caladea, serif" font-size="13" fill="#000">${body}</g></svg>`;
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}"${o.c ? ` fill="${o.c}"` : ""} font-size="${o.s || 12}">${s}</text>`;
  const ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "#000"}" stroke-width="${o.w || 1.5}"${o.d ? ' stroke-dasharray="4 3"' : ""}${o.ar ? ` marker-end="url(#${o.c ? "ahmb" : "ahm"})"` : ""}/>`;
  // Riley 12-10: a distance is a dimension line (end bars, no arrowheads); arrows mean velocity or force
  const dimL = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L * 6, ny = (x2 - x1) / L * 6;
    return `<g stroke="#555" stroke-width="1.2"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x1 + nx}" y2="${y1 + ny}"/><line x1="${x2 - nx}" y1="${y2 - ny}" x2="${x2 + nx}" y2="${y2 + ny}"/></g>`; };
  const boxR = (x, y, w, h, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e6cf" stroke="#000" stroke-width="1.5"/>${tx(x + w / 2, y + h / 2 + 4, label)}`;
  const floor = (x1, x2, y) => ln(x1, y, x2, y) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, k) => ln(x1 + 6 + k * 12, y, x1 + k * 12, y + 6, { w: 1 })).join("");

  // =====================================================================
  // Unit 1
  // =====================================================================
  // Two cars meet: toward each other at constant speeds, or a police car from rest catching a speeder.
  function meetCars() {
    if (Math.random() < 0.5) {
      const d = rnd(200, 900, -1), vA = rnd(10, 25), vB = rnd(8, 22), t = d / (vA + vB), x = vA * t;
      return {
        title: "Two cars meet",
        intro: `Mr. Lehman's motorcycle and Mrs. McCarthy's car start $${d}\\text{ m}$ apart on a straight road and drive toward each other. The motorcycle moves at $${vA}\\text{ m/s}$ and the car at $${vB}\\text{ m/s}$, both at constant speed. Put the motorcycle at $x = 0$ and call its direction positive. ${DERIVE}`,
        parts: [num("Time until they meet", "t", U.s, t), num("Where they meet, measured from the motorcycle's start", "x", U.m, x)],
        diagram: svg(ln(10, 120, 270, 120, { w: 2 }) + boxR(20, 98, 36, 18, "M") + boxR(224, 98, 36, 18, "C") + ln(60, 88, 105, 88, { ar: 1, c: "#1a4fb0" }) + tx(80, 80, `${vA} m/s`, { c: "#1a4fb0" }) +
          ln(220, 88, 175, 88, { ar: 1, c: "#1a4fb0" }) + tx(200, 80, `${vB} m/s`, { c: "#1a4fb0" }) + dimL(38, 150, 242, 150) + tx(140, 168, `${d} m`)),
        steps: [
          setup1("Origin at the motorcycle's start, toward the car is +. Each vehicle gets its own position equation.",
            pairTable("Motorcycle", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `+${vA}\\text{ m/s}`, "q"], ["a", "0", "q"], ["t", "?", "g"]],
              "Car", [["x_i", `${d}\\text{ m}`, "q"], ["x_f", "?", "g"], ["v_i", `-${vB}\\text{ m/s}`, "q"], ["a", "0", "q"], ["t", "?", "g"]]),
            "They meet when they are at the same position at the same time, so set the two position equations equal and solve for $t$.",
            ["x_f = v_i t + x_i \\quad (a = 0)"]),
          S.say("Write a position equation for each vehicle:"),
          S.lines([`\\text{Motorcycle: } x = (+${vA})t + 0`, `\\text{Car: } x = (-${vB})t + ${d}`]),
          S.part(0, "Time until they meet"),
          S.say("Set the two positions equal:"),
          S.eqs([`${vA}t = ${d} - ${vB}t`, `t = \\dfrac{${d}}{${vA} + ${vB}} = ${q(t, U.s)}`]),
          S.part(1, "Where they meet"),
          S.say("Put $t$ into the motorcycle's equation:"),
          S.eqs([`x = (${vA})(${sf(t)}) = ${q(x, U.m)}`]),
          S.say(`Check with the car: $x = ${d} - (${vB})(${sf(t)}) = ${q(d - vB * t, U.m)}$. Same spot.`)],
      };
    }
    const v = rnd(18, 25), a = rnd(2.5, 5, 1), t = 2 * v / a, x = v * t, vp = a * t;
    return {
      title: "Two cars meet: the police car",
      intro: `A speeder passes a parked police car at a constant $${v}\\text{ m/s}$. At that moment the police car starts from rest and speeds up at $${a}\\text{ m/s}^2$. Put the police car at $x = 0$. ${DERIVE}`,
      parts: [num("Time for the police car to catch the speeder", "t", U.s, t), num("Distance from the start where it catches up", "x", U.m, x), num("Speed of the police car when it catches up", "v", U.ms, vp)],
      diagram: D.road({ who: "car", vi: `${v} m/s (speeder)`, a: `${a} m/s² (police)`, dx: "x = ?" }),
      steps: [
        setup1("Origin at the police car, forward is +. Both start at the same place at the same moment.",
          pairTable("Speeder", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${v}\\text{ m/s}`, "q"], ["a", "0", "q"], ["t", "?", "g"]],
            "Police car", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", "0", "q"], ["v_f", "?", "g"], ["a", `${a}\\text{ m/s}^2`, "q"], ["t", "?", "g"]]),
          "Caught means the same position at the same time. Set the two position equations equal and solve for $t$. Then the velocity equation gives the police car's speed.",
          ["x_f = \\tfrac{1}{2}at^2 + v_i t + x_i", "v_f = at + v_i"]),
        S.say("Write a position equation for each car:"),
        S.lines([`\\text{Speeder: } x = ${v}t`, `\\text{Police: } x = \\tfrac{1}{2}(${a})t^2`]),
        S.part(0, "Time to catch the speeder"),
        S.say("Set them equal and divide by $t$ (the answer $t = 0$ is the start):"),
        S.eqs([`\\tfrac{1}{2}at^2 = vt`, `t = \\dfrac{2v}{a} = \\dfrac{2(${v})}{${a}} = ${q(t, U.s)}`]),
        S.part(1, "Where it catches up"),
        S.eqs([`x = vt = (${v})(${sf(t)}) = ${q(x, U.m)}`]),
        S.part(2, "Speed of the police car"),
        S.say("Use the velocity equation for the police car:"),
        S.eqs([`v_f = at + v_i = (${a})(${sf(t)}) + 0 = ${q(vp, U.ms)}`]),
        S.say("The police car ends up going exactly twice the speeder's speed. It started slower, so it must finish faster to cover the same distance in the same time.")],
    };
  }

  // Reaction distance + braking distance.
  function reactionDistance() {
    const who = pick(["Mrs. McCarthy", "Mr. Graham", "Mr. Jantz", "Mrs. Codding"]);
    const v = rnd(12, 30), tr = rnd(0.5, 1.5, 1), a = -rnd(4, 8, 1), dr = v * tr, db = v * v / (2 * -a);
    return {
      title: "Reaction distance",
      intro: `${who} is driving at $${v}\\text{ m/s}$ and sees a deer on the road. It takes $${tr}\\text{ s}$ to react and hit the brakes. Then the car slows at $a = ${a}\\text{ m/s}^2$ until it stops. ${DERIVE}`,
      parts: [num("Distance traveled while reacting", "\\Delta x_1", U.m, dr), num("Braking distance", "\\Delta x_2", U.m, db), num("Total stopping distance", "\\Delta x", U.m, dr + db)],
      diagram: D.road({ who: "car", vi: `${v} m/s`, vf: 0, dx: "Δx = ?" }),
      steps: [
        setup1("Forward is +. Two parts: reacting (constant speed, $a = 0$), then braking. Measure each part from where it starts.",
          pairTable("Reacting", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${v}\\text{ m/s}`, "q"], ["a", "0", "q"], ["t", `${tr}\\text{ s}`, "q"]],
            "Braking", [["x_i", "0", "a"], ["x_f", "?", "g"], ["v_i", `${v}\\text{ m/s}`, "q"], ["v_f", "0", "q"], ["a", `${a}\\text{ m/s}^2`, "q"]]),
          "Reacting has constant speed, so distance = speed × time. Braking has three knowns ($v_i$, $v_f$, $a$) and no time, so use the v² equation. Then add.",
          ["x_f = v_i t + x_i \\quad (a = 0)", "v_f^2 = v_i^2 + 2a(x_f - x_i)"]),
        S.part(0, "Reacting"),
        S.eqs([`x_f = v_i t`, `\\Delta x_1 = v_i t = (${v})(${tr}) = ${q(dr, U.m)}`]),
        S.part(1, "Braking"),
        S.say("Start from the v² equation with $v_f = 0$:"),
        S.eqs([`v_f^2 = v_i^2 + 2a\\Delta x_2`, `\\Delta x_2 = \\dfrac{v_f^2 - v_i^2}{2a} = \\dfrac{0 - ${v}^2}{2(${a})} = ${q(db, U.m)}`]),
        S.part(2, "Total stopping distance"),
        S.eqs([`\\Delta x = \\Delta x_1 + \\Delta x_2 = ${sf(dr)} + ${sf(db)} = ${q(dr + db, U.m)}`]),
        S.say("The reaction part grows with speed, but the braking part grows with speed squared, so speeding hurts most during braking.")],
    };
  }

  // Rock thrown up from a cliff, lands at the bottom.
  function rockCliff() {
    const who = pick(["Mr. Lehman", "Mrs. Kraus", "Mr. Peck", "Margot"]);
    const v = rnd(5, 18), h = rnd(15, 60), disc = v * v + 2 * G * h, t = (v + Math.sqrt(disc)) / G, vf = -Math.sqrt(disc), tTop = v / G, hTop = h + v * v / (2 * G);
    return {
      title: "Rock off a cliff",
      intro: `${who} throws a rock straight up at $${v}\\text{ m/s}$ from the edge of a cliff $${h}\\text{ m}$ above the water. It goes up, comes back down past the edge, and falls into the water. Put the origin at the water, up positive. ${DERIVE}`,
      parts: [num("Highest point above the water", "y_{\\max}", U.m, hTop), num("Velocity just before it hits the water", "v_f", U.ms, vf), num("Total time in the air", "t", U.s, t)],
      diagram: D.vertical({ h, v, up: true }),
      steps: [
        setup1("Origin at the water, up is +. The whole trip, up and down, is one free-fall motion.",
          pairTable("Release to top", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "y_{\\max}", "g"], ["v_i", `+${v}\\text{ m/s}`, "q"], ["v_f", "0", "a"], ["a", "-9.8\\text{ m/s}^2", "a"]],
            "Release to water", [["y_i", `${h}\\text{ m}`, "q"], ["y_f", "0", "a"], ["v_i", `+${v}\\text{ m/s}`, "q"], ["v_f", "?", "g"], ["a", "-9.8\\text{ m/s}^2", "a"], ["t", "?", "g"]]),
          "For the top, $v_f = 0$, so the v² equation gives $y_{\\max}$. For the landing, the v² equation gives $v_f$, then the velocity equation gives $t$ without a quadratic.",
          ["y_f = \\tfrac{1}{2}at^2 + v_i t + y_i", "v_f = at + v_i", "v_f^2 = v_i^2 + 2a(y_f - y_i)"]),
        S.part(0, "Highest point"),
        S.say("At the top $v = 0$. Use the v² equation:"),
        S.eqs([`0 = v_i^2 + 2a(y_{\\max} - y_i)`, `y_{\\max} = y_i - \\dfrac{v_i^2}{2a} = ${h} - \\dfrac{${v}^2}{2(-9.8)} = ${q(hTop, U.m)}`]),
        S.part(1, "Final velocity"),
        S.say("Use the whole trip with the v² equation. Take the negative root because the rock is moving down:"),
        S.eqs([`v_f^2 = v_i^2 + 2a(y_f - y_i) = ${v}^2 + 2(-9.8)(0 - ${h})`, `v_f = -\\sqrt{${sf(disc, 4)}} = ${q(vf, U.ms)}`]),
        S.part(2, "Time"),
        S.say("Now $v_f$ is known. Use the velocity equation:"),
        S.eqs([`v_f = at + v_i`, `t = \\dfrac{v_f - v_i}{a} = \\dfrac{${sf(vf)} - ${v}}{-9.8} = ${q(t, U.s)}`]),
        S.say(`It takes $${sf(tTop)}\\text{ s}$ just to reach the top, so the total time must be longer than that.`)],
    };
  }

  // =====================================================================
  // Unit 2
  // =====================================================================
  const CMP = { E: "east", N: "north", W: "west", S: "south" };
  const STD = { E: 0, N: 90, W: 180, S: 270 };
  const ADJ = { E: ["N", "S"], W: ["N", "S"], N: ["E", "W"], S: ["E", "W"] };
  const OPP = { E: "W", W: "E", N: "S", S: "N" };
  function stdAngle(base, tow, th) {   // standard angle (counterclockwise from east) of "th° tow of base"
    const b = STD[base], t = STD[tow]; let d = ((t - b + 540) % 360) - 180;
    return (b + Math.sign(d) * th + 360) % 360;
  }
  // Name the direction: read a compass sketch, pick the name, then name it from the other axis.
  function nameDirection() {
    const base = pick(["E", "N", "W", "S"]), tow = pick(ADJ[base]);
    let th = rnd(15, 75); if (th === 45) th = 40;
    const std = stdAngle(base, tow, th), mag = rnd(20, 90);
    const right = `${th}° ${CMP[tow]} of ${CMP[base]}`;
    const wrong = [`${th}° ${CMP[base]} of ${CMP[tow]}`, `${90 - th}° ${CMP[tow]} of ${CMP[base]}`, `${th}° ${CMP[OPP[tow]]} of ${CMP[base]}`];
    return {
      title: "Name the direction",
      intro: `A hiker's displacement is $${mag}\\text{ m}$, drawn on the compass. The angle is measured from the ${CMP[base]} axis.`,
      parts: [mc("Name of the direction", [right, ...wrong], [
          `Start pointing ${CMP[base]}, then turn ${th}° toward ${CMP[tow]}. The last word is where you start.`,
          `That swaps the words: it would start on the ${CMP[tow]} axis. The arc starts on the ${CMP[base]} axis.`,
          `${90 - th}° is the angle from the ${CMP[tow]} axis. Measured from ${CMP[base]}, the angle is ${th}°.`,
          `It turns toward ${CMP[tow]}, not ${CMP[OPP[tow]]}. Look at which way the arc opens.`]),
        num(`Same direction measured from the ${CMP[tow]} axis: ___° ${CMP[base]} of ${CMP[tow]}`, "\\theta", U.deg, 90 - th, { abs: 0.5 })],
      diagram: D.compass({ std, ref: base, label: `${mag} m`, th }),
      steps: [
        S.part(0, "Name of the direction"),
        S.say(`Read the name backward. "${right}" means: start pointing ${CMP[base]}, then turn ${th}° toward ${CMP[tow]}. The LAST word is where you start.`),
        S.say(`The arc starts on the ${CMP[base]} axis and opens toward ${CMP[tow]}, so the name is <b>${right}</b>.`),
        S.say(`Watch for "${wrong[0]}": it swaps the words, so it starts on the wrong axis.`),
        S.part(1, "From the other axis"),
        S.say("The two angles in the corner add to 90°:"),
        S.eqs([`\\theta = 90^\\circ - ${th}^\\circ = ${90 - th}^\\circ`]),
        S.say(`The same direction is <b>${90 - th}° ${CMP[base]} of ${CMP[tow]}</b>.`)],
    };
  }

  // Graphical addition: two vectors drawn tip to tail on a grid; read the resultant.
  function graphicalAdd() {
    let ax, ay, bx, by;
    do { ax = rnd(-5, 5); ay = rnd(-4, 4); bx = rnd(-5, 5); by = rnd(-4, 4); }
    while (!ax || !ay || !bx || !by || Math.abs(ax + bx) < 1 || Math.abs(ay + by) < 1 || Math.abs(ax + bx) > 7 || Math.abs(ay + by) > 6 || Math.abs(ax) + Math.abs(bx) > 8 || Math.abs(ay) + Math.abs(by) > 7);
    const sc = pick([5, 10, 20]), Rx = (ax + bx) * sc, Ry = (ay + by) * sc, R = Math.hypot(Rx, Ry), th = Math.atan(Math.abs(Ry) / Math.abs(Rx)) / D2R;
    const xs = [0, ax, ax + bx], ys = [0, ay, ay + by];
    const minx = Math.min(...xs) - 1, maxx = Math.max(...xs) + 1, miny = Math.min(...ys) - 1, maxy = Math.max(...ys) + 1;
    const cell = Math.min(250 / (maxx - minx), 170 / (maxy - miny)), ox = (280 - cell * (maxx - minx)) / 2, X = x => ox + (x - minx) * cell, Y = y => 12 + (maxy - y) * cell;
    let g = "";
    for (let x = minx; x <= maxx; x++) g += ln(X(x), Y(miny), X(x), Y(maxy), { w: 0.6, c: "#ccc" });
    for (let y = miny; y <= maxy; y++) g += ln(X(minx), Y(y), X(maxx), Y(y), { w: 0.6, c: "#ccc" });
    const W = 280, H = Y(miny) + 28;
    const diag = svg(g + ln(X(0), Y(0), X(ax), Y(ay), { w: 2.5, ar: 1 }) + tx((X(0) + X(ax)) / 2, (Y(0) + Y(ay)) / 2 - 6, "A", { s: 13 }) +
      ln(X(ax), Y(ay), X(ax + bx), Y(ay + by), { w: 2.5, ar: 1 }) + tx((X(ax) + X(ax + bx)) / 2 + 8, (Y(ay) + Y(ay + by)) / 2 - 6, "B", { s: 13 }) +
      `<circle cx="${X(0)}" cy="${Y(0)}" r="3.5"/>` + tx(X(0) - 6, Y(0) + (ay > 0 ? 14 : -6), "start", { s: 10, a: "end" }) + tx(W / 2, H - 6, `each square = ${sc} m · up = north, right = east`, { s: 10 }), W, H);
    const QUADS = ["N of E", "N of W", "S of W", "S of E"], quad = (Ry >= 0 ? "N" : "S") + " of " + (Rx >= 0 ? "E" : "W");
    return {
      title: "Graphical addition",
      intro: `Mrs. Gordon's runner makes two moves, $\\vec A$ then $\\vec B$, drawn tip to tail on the grid. Each square is $${sc}\\text{ m}$. Read the resultant (start to finish) from the grid.`,
      parts: [num("x part of the resultant (east is +)", "R_x", U.m, Rx, { abs: 0.01 }), num("y part of the resultant (north is +)", "R_y", U.m, Ry, { abs: 0.01 }),
        num("Size of the resultant", "R", U.m, R), num("Angle from the east-west line", "\\theta", U.deg, th, { abs: 0.6 }), choice("Direction", QUADS, QUADS.indexOf(quad))],
      diagram: diag,
      steps: [
        S.say(`Count squares from the start to the tip of $\\vec B$: ${Math.abs(ax + bx)} square${Math.abs(ax + bx) === 1 ? "" : "s"} ${ax + bx > 0 ? "right (east)" : "left (west)"} and ${Math.abs(ay + by)} square${Math.abs(ay + by) === 1 ? "" : "s"} ${ay + by > 0 ? "up (north)" : "down (south)"}.`),
        S.part(0, "x part"),
        S.eqs([`R_x = (${ax + bx})(${sc}) = ${Rx}\\text{ m}`]),
        S.part(1, "y part"),
        S.eqs([`R_y = (${ay + by})(${sc}) = ${Ry}\\text{ m}`]),
        S.part(2, "Size of the resultant"),
        S.eqs([`R = \\sqrt{R_x^2 + R_y^2} = \\sqrt{(${Rx})^2 + (${Ry})^2} = ${q(R, U.m)}`]),
        S.part(3, "Angle"),
        S.eqs([`\\theta = \\tan^{-1}\\left(\\dfrac{${Math.abs(Ry)}}{${Math.abs(Rx)}}\\right) = ${q(th, U.deg)}`]),
        S.part(4, "Direction"),
        S.say(`$R_x$ is ${Rx < 0 ? "negative (west)" : "positive (east)"} and $R_y$ is ${Ry < 0 ? "negative (south)" : "positive (north)"}: <b>${sf(th)}° ${quad}</b>.`)],
    };
  }

  // Time to cross a river (boat aimed straight across).
  function crossTime() {
    const w = rnd(40, 300, -1), vb = rnd(2, 8, 1), vr = rnd(1, 4, 1), t = w / vb, dd = vr * t, land = Math.hypot(w, dd), vres = Math.hypot(vb, vr);
    const who = pick(["Mrs. McCarthy paddles a kayak", "Mr. Peck rows a boat", "Mr. White drives a small motorboat"]);
    return {
      title: "Time to cross",
      intro: `${who} straight across a river $${w}\\text{ m}$ wide, aimed directly at the far bank at $${vb}\\text{ m/s}$ relative to the water. The current flows downstream at $${vr}\\text{ m/s}$. ${DERIVE}`,
      parts: [num("Time to cross", "t", U.s, t, { traps: [[w / vres, "Only the boat's own speed carries it across. The current pushes it downstream, not across, so $t = \\dfrac{w}{v_b}$."], [w / vr, "Use the boat's speed to cross, not the current's."]] }),
        num("Distance carried downstream", "d", U.m, dd), num("Speed relative to the shore", "v", U.ms, vres, { traps: [[vb + vr, "The two velocities are perpendicular, so use the Pythagorean theorem, not plain addition."]] })],
      diagram: D.river({ vb, vr, w }),
      steps: [
        S.say("Split into two worlds. Across: only the boat's own speed moves it across. Downstream: only the current carries it downstream. Both happen during the same time."),
        S.part(0, "Time to cross"),
        S.eqs([`t = \\dfrac{w}{v_b} = \\dfrac{${w}}{${vb}} = ${q(t, U.s)}`]),
        S.part(1, "Distance downstream"),
        S.eqs([`d = v_r t = (${vr})(${sf(t)}) = ${q(dd, U.m)}`]),
        S.part(2, "Speed relative to the shore"),
        S.say("Add the two perpendicular velocities:"),
        S.eqs([`v = \\sqrt{v_b^2 + v_r^2} = \\sqrt{${vb}^2 + ${vr}^2} = ${q(vres, U.ms)}`]),
        S.say(`A faster current carries the boat farther downstream but does not change the crossing time. The boat lands $${q(land, U.m)}$ from where it started.`)],
    };
  }

  // Hit the target: a cup on the floor, so the drop is the table height minus the cup height.
  function hitTarget() {
    const h = rnd(0.85, 1.20, 2), hc = rnd(0.08, 0.20, 2), v = rnd(1.0, 3.0, 2), drop = h - hc, t = Math.sqrt(2 * drop / G), x = v * t;
    return {
      title: "Hit the target",
      intro: `A marble rolls off a table $${h.toFixed(2)}\\text{ m}$ tall at $${v.toFixed(2)}\\text{ m/s}$. Mr. Jantz wants it to land in a cup $${hc.toFixed(2)}\\text{ m}$ tall sitting on the floor. ${DERIVE}`,
      parts: [num("Vertical displacement from the table top to the top of the cup", "\\Delta y", U.m, -drop, { abs: 0.002 }), num("Time to fall that far", "t", U.s, t), num("Distance from the table edge to the cup", "x_f", U.m, x)],
      diagram: svg(`<rect x="10" y="50" width="80" height="110" fill="#e6e6e6" stroke="#000" stroke-width="1.5"/>` + floor(0, 280, 160) + `<circle cx="90" cy="50" r="5"/>` +
        ln(90, 50, 135, 50, { ar: 1, c: "#1a4fb0" }) + tx(115, 42, `${v.toFixed(2)} m/s`, { c: "#1a4fb0" }) + tx(50, 110, `${h.toFixed(2)} m`) +
        `<path d="M222,160 L218,132 L246,132 L242,160 Z" fill="#fff" stroke="#000" stroke-width="1.5"/>` + tx(258, 150, `${hc.toFixed(2)} m`, { a: "start", s: 10 }) +
        `<path d="M90,50 Q190,52 232,132" fill="none" stroke="#888" stroke-dasharray="5 4"/>` + dimL(90, 176, 232, 176) + tx(160, 190, "x = ?"), 290, 195),
      steps: [
        S.setup([
          ["Set up", `Origin on the floor below the edge, up is +. The marble must end at the TOP of the cup, $y_f = ${hc.toFixed(2)}\\text{ m}$, not at the floor.`],
          ["Split, then fill the table", S.say("It leaves horizontally, so there is nothing to split.") + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", `${v.toFixed(2)}\\text{ m/s}`, "q"], ["a_x", "0", "a"]],
            [["y_i", `${h.toFixed(2)}\\text{ m}`, "q"], ["y_f", `${hc.toFixed(2)}\\text{ m}`, "q"], ["v_{iy}", "0", "q"], ["a_y", "-9.8\\text{ m/s}^2", "a"]], ["?", "g"])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The x-world needs that $t$ to place the cup."],
          ["Kinematic equations", S.lines(["\\text{x-world: } x_f = v_{ix}t + x_i", "\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i"])],
        ]),
        S.part(0, "Vertical displacement"),
        S.eqs([`\\Delta y = y_f - y_i = ${hc.toFixed(2)} - ${h.toFixed(2)} = ${sf(-drop)}\\text{ m}`]),
        S.part(1, "Time to fall"),
        S.say("Start from the y-world position equation with $v_{iy} = 0$:"),
        S.eqs([`y_f = \\tfrac{1}{2}a_y t^2 + y_i`, `t = \\sqrt{\\dfrac{2(y_f - y_i)}{a_y}} = \\sqrt{\\dfrac{2(${sf(-drop)})}{-9.8}} = ${q(t, U.s)}`]),
        S.part(2, "Distance to the cup"),
        S.say("Now $t$ is known. Use the x-world equation:"),
        S.eqs([`x_f = v_{ix} t = (${v.toFixed(2)})(${sf(t)}) = ${q(x, U.m)}`]),
        S.say(`Aiming for the floor instead would give $${sf(v * Math.sqrt(2 * h / G))}\\text{ m}$: too far, and the marble would hit the side of the cup.`)],
    };
  }

  // Clear the wall: angled launch, height when it reaches a crossbar/fence.
  const WALL = [
    { who: "Mr. Graham's kicker", obj: "football", bar: "the crossbar", H: 3.05, d: [25, 40], v: [18, 26], th: [30, 45] },
    { who: "Mrs. Luksic's batter", obj: "softball", bar: "the outfield fence", H: 2.4, d: [55, 70], v: [25, 32], th: [25, 40] },
    { who: "Mr. Vincenzo", obj: "basketball", bar: "a net at the end of the gym", H: 3.0, d: [8, 14], v: [9, 13], th: [45, 60] },
  ];
  function clearWall() {
    let c, v, th, d, vx, vy, t, y;
    do { c = pick(WALL); v = rnd(c.v[0], c.v[1]); th = rnd(c.th[0], c.th[1]); d = rnd(c.d[0], c.d[1]); vx = v * Math.cos(th * D2R); vy = v * Math.sin(th * D2R); t = d / vx; y = vy * t - 0.5 * G * t * t; }
    while (y < 0.3 || Math.abs(y - c.H) < 0.15);
    const clears = y > c.H;
    return {
      title: "Clear the wall",
      intro: `${c.who} launches a ${c.obj} from the ground at $${v}\\text{ m/s}$, $${th}^\\circ$ above the horizontal. ${c.bar[0].toUpperCase() + c.bar.slice(1)} is $${d}\\text{ m}$ away and $${c.H.toFixed(2)}\\text{ m}$ high. Ignore air resistance. ${DERIVE}`,
      parts: [num("Time to reach the wall", "t", U.s, t), num(`Height of the ${c.obj} when it gets there`, "y", U.m, y), { ...choice("Does it clear it", ["Yes, it clears", "No, it is too low"], clears ? 0 : 1), why: [0, 1].map(() => `Compare its height at the wall, $y = ${sf(y)}\\text{ m}$, with the wall's height, $${c.H.toFixed(2)}\\text{ m}$: it is ${clears ? "higher, so it clears" : "lower, so it hits the wall"}.`) }],
      diagram: svg(floor(0, 280, 160) + `<circle cx="30" cy="160" r="5"/>` + ln(30, 160, 30 + 50 * Math.cos(th * D2R), 160 - 50 * Math.sin(th * D2R), { ar: 1, c: "#1a4fb0" }) +
        tx(36 + 55 * Math.cos(th * D2R), 152 - 50 * Math.sin(th * D2R), `${v} m/s, ${th}°`, { a: "start", c: "#1a4fb0" }) + `<rect x="226" y="95" width="6" height="65" fill="#888"/>` +
        tx(240, 128, `${c.H.toFixed(2)} m`, { a: "start" }) + dimL(30, 176, 229, 176) + tx(130, 190, `${d} m`), 290, 195),
      steps: [
        S.setup([
          ["Set up", "Origin at the launch point on the ground, up and forward are +."],
          ["Split, then fill the table", S.eqs([`v_{ix} = v\\cos\\theta = (${v})\\cos ${th}^\\circ = ${q(vx, U.ms)}`, `v_{iy} = v\\sin\\theta = (${v})\\sin ${th}^\\circ = ${q(vy, U.ms)}`]) + xyTable(
            [["x_i", "0", "q"], ["x_f", `${d}\\text{ m}`, "q"], ["v_{ix}", q(vx, U.ms), "q"], ["a_x", "0", "a"]],
            [["y_i", "0", "q"], ["y_f", "?", "g"], ["v_{iy}", q(vy, U.ms), "q"], ["a_y", "-9.8\\text{ m/s}^2", "a"]], ["?", "g"])],
          ["Plan", "Which world has three knowns? The x-world ($x_i$, $x_f$, $v_{ix}$), so it gives the time to reach the wall. Then the y-world gives the height at that time."],
          ["Kinematic equations", S.lines(["\\text{x-world: } x_f = v_{ix}t + x_i", "\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i"])],
        ]),
        S.part(0, "Time to reach the wall"),
        S.say("Start from the x-world equation:"),
        S.eqs([`x_f = v_{ix}t`, `t = \\dfrac{x_f}{v_{ix}} = \\dfrac{${d}}{${sf(vx)}} = ${q(t, U.s)}`]),
        S.part(1, "Height at the wall"),
        S.say("Now $t$ is known. Use the y-world position equation:"),
        S.eqs([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `y_f = \\tfrac{1}{2}(-9.8)(${sf(t)})^2 + (${sf(vy)})(${sf(t)}) + 0`, `y_f = ${q(y, U.m)}`]),
        S.part(2, "Does it clear it"),
        S.say(`$${sf(y)}\\text{ m}$ is ${clears ? "more" : "less"} than $${c.H.toFixed(2)}\\text{ m}$, so it <b>${clears ? "clears" : "does not clear"}</b> ${c.bar}.`)],
    };
  }

  // =====================================================================
  // Unit 3
  // =====================================================================
  // Static or kinetic friction: push harder and harder.
  function staticKinetic() {
    const m = rnd(20, 60), ms = rnd(0.4, 0.7, 2), mk = +(ms * rnd(0.55, 0.8, 2)).toFixed(2), FN = m * G, fsMax = ms * FN, fk = mk * FN;
    const F1 = Math.round(fsMax * rnd(0.4, 0.85, 2)), F2 = Math.round(fsMax * rnd(1.15, 1.5, 2)), a2 = (F2 - fk) / m;
    const who = pick(["Mrs. Codding", "Mr. White", "Dr. Shafer", "Mr. Madigan"]);
    return {
      title: "Static or kinetic friction",
      intro: `${who} pushes horizontally on a $${m}\\text{ kg}$ crate resting on a level floor ($\\mu_s = ${ms}$, $\\mu_k = ${mk}$). First the push is $${F1}\\text{ N}$, then it is increased to $${F2}\\text{ N}$. ${DERIVE}`,
      parts: [num("Maximum static friction", "F_{sf,\\max}", U.N, fsMax), num(`Friction force while pushing with ${F1} N`, "F_f", U.N, F1),
        { ...choice(`Does the crate move with the ${F2} N push`, ["Yes", "No"], 0), why: [`The ${F2} N push is more than the maximum static friction, ${sf(fsMax)} N, so the crate starts to slide.`, `Compare the push with the maximum static friction: ${F2} N is more than ${sf(fsMax)} N, so static friction can't hold it.`] }, num(`Acceleration with the ${F2} N push`, "a", U.ms2, a2)],
      diagram: svg(floor(10, 270, 140) + boxR(110, 90, 80, 50, `${m} kg`) + ln(40, 115, 106, 115, { ar: 1 }) + tx(72, 106, "push") + tx(150, 162, `μs = ${ms}   μk = ${mk}`), 280, 175),
      steps: [S.setup([
          ["Set up", fig([D.fbd([[0, 60, sb("F", "push")], [180, 50, sb("F", "f")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "+x = direction of the push, up is +" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_{\\text{push}} - F_f = ma`, `\\Sigma F_y &= F_N - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", `Friction depends on $F_N$, so calculate $F_N$ first. Compare each push with the most static friction can hold, $F_{sf,\\max} = \\mu_s F_N$. If it moves, use kinetic friction in the x equation.`],
        ]),
        S.part(0, "Maximum static friction"),
        S.say("Friction depends on $F_N$, so start from the y equation:"),
        S.lines([`F_N - mg &= 0`, `F_N &= mg = (${m})(9.8) = ${q(FN, U.N)}`]),
        S.say("Substitute $F_N = mg$:"),
        S.lines([`F_{sf,\\max} &= \\mu_s F_N`, `F_{sf,\\max} &= (${ms})(${sf(FN)}) = ${q(fsMax, U.N)}`]),
        S.part(1, `Friction with the ${F1} N push`),
        S.say(`$${F1}\\text{ N}$ is less than $${sf(fsMax)}\\text{ N}$, so static friction holds and the crate stays at rest. Start from the x equation with $a = 0$:`),
        S.lines([`F_{\\text{push}} - F_f &= 0 ${S.bal("at rest")}`, `F_f &= F_{\\text{push}} = ${F1}\\text{ N}`]),
        S.say(`Not $${sf(fsMax)}\\text{ N}$: that is only the most static friction can do.`),
        S.part(2, `Does it move with ${F2} N?`),
        S.say(`Yes. $${F2}\\text{ N}$ is more than $${sf(fsMax)}\\text{ N}$, so the crate breaks loose and kinetic friction acts.`),
        S.part(3, "Acceleration"),
        S.say("Start from the x equation. Substitute $F_f = \\mu_k F_N = \\mu_k mg$:"),
        S.lines([`F_{\\text{push}} - \\mu_k mg &= ma`, `a &= \\dfrac{F_{\\text{push}} - \\mu_k mg}{m}`, `a &= \\dfrac{${F2} - (${mk})(${sf(FN)})}{${m}} = ${q(a2, U.ms2)}`]),
      ],
    };
  }

  // Speed after a push: second law, then kinematics.
  function speedAfterPush() {
    const m = rnd(10, 50), mk = rnd(0.10, 0.35, 2), FN = m * G, Ff = mk * FN, F = Math.round(Ff * rnd(1.4, 2.5, 2)), t = rnd(2, 6, 1), a = (F - Ff) / m, v = a * t, dx = 0.5 * a * t * t;
    const ctx = pick([["Mr. White pulls a tackling sled", "pull"], ["Mrs. Codding pushes a cart of glassware", "push"], ["Mr. Graham pushes a crate of footballs", "push"]]);
    return {
      title: "Speed after a push",
      intro: `${ctx[0]} ($m = ${m}\\text{ kg}$) from rest across a level floor with a horizontal force of $${F}\\text{ N}$. $\\mu_k = ${mk}$. ${DERIVE}`,
      parts: [num("Acceleration", "a", U.ms2, a), num(`Speed after ${t} s`, "v_f", U.ms, v), num(`Distance traveled in ${t} s`, "\\Delta x", U.m, dx)],
      diagram: D.pull({ m, F, mu: mk, push: ctx[1] === "push" }),
      steps: [S.setup([
          ["Set up", fig([D.fbd([[0, 70, sb("F", ctx[1] === "push" ? "P" : "T")], [180, 45, sb("F", "kf")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "+x = direction of motion, up is +" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_x &= F - F_{kf} = ma`, `\\Sigma F_y &= F_N - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", `We want $a$, so start from the x equation. It has friction, which depends on $F_N$, so find $F_N$ from the y equation and substitute it back. Then $a$ is the bridge to the motion: use kinematics.`],
        ]),
        S.part(0, "Acceleration"),
        S.col("x"),
        S.say("We want $a$, so start from the x equation. Substitute $F_{kf} = \\mu_k F_N$:"),
        S.lines([`F - \\mu_k F_N &= ma`]),
        S.col("y"),
        S.say("$F_N$ is still unknown, so find it from the y equation:"),
        S.lines([`F_N - mg &= 0`, `F_N &= mg`]),
        S.col("end"),
        S.say("Back to the x equation:"),
        S.lines([`F - \\mu_k F_N &= ma`]),
        S.say("Substitute $F_N = mg$:"),
        S.lines([`F - \\mu_k mg &= ma`, `a &= \\dfrac{F - \\mu_k mg}{m}`, `a &= \\dfrac{${F} - (${mk})(${m})(9.8)}{${m}} = ${q(a, U.ms2)}`]),
        S.part(1, "Speed"),
        S.say(`Now $a$ is known. We know $v_i = 0$ (from rest), $a$ and $t$, so use the velocity equation:`),
        S.lines([`v_f &= at + v_i`, `v_f &= (${sf(a)})(${t}) + 0 = ${q(v, U.ms)}`]),
        S.part(2, "Distance"),
        S.say("Use the position equation with $v_i = 0$:"),
        S.lines([`x_f &= \\tfrac{1}{2}at^2 + v_i t`, `x_f &= \\tfrac{1}{2}(${sf(a)})(${t})^2 + 0 + 0 = ${q(dx, U.m)}`]),
      ],
    };
  }

  // Push up a ramp at constant speed (sometimes frictionless).
  function rampPushConst() {
    const m = rnd(10, 40), th = rnd(15, 35), fr = Math.random() < 0.65, mk = fr ? rnd(0.10, 0.35, 2) : 0;
    const FN = m * G * Math.cos(th * D2R), Fgx = m * G * Math.sin(th * D2R), Ff = mk * FN, F = Fgx + Ff;
    const who = pick(["Mr. Jantz", "Mrs. McCarthy", "Mr. Madigan", "Mr. Peck"]);
    const parts = [num("Normal force", "F_N", U.N, FN)];
    if (fr) parts.push(num("Friction force", "F_{kf}", U.N, Ff));
    parts.push(num("Push needed to keep it moving up at constant speed", "F_P", U.N, F));
    return {
      title: "Push up a ramp at constant speed",
      intro: `${who} pushes a $${m}\\text{ kg}$ box up a ramp tilted $${th}^\\circ$, pushing parallel to the ramp. The box moves up at a constant speed. ${fr ? `$\\mu_k = ${mk}$.` : "The ramp is frictionless."} ${DERIVE}`,
      parts,
      diagram: D.ramp({ m, th, mu: fr ? mk : undefined, up: true, push: `F<tspan baseline-shift="sub" font-size="9">P</tspan>` }),   // Riley 12-10: show the push
      steps: [S.setup([
          ["Set up", fig([D.fbd([[th, 60, sb("F", "P")], [90 + th, 55, sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true, fr ? -9 : 0], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true], ...(fr ? [[180 + th, 45, sb("F", "kf"), false, 9]] : [])], { tilt: th, flipY: true, note: "Tilted axes: +x points up the slope" })])],
          ["Split", `Rotate the axes along the ramp. $F_{gx} = mg\\sin\\theta$ is across from the ${th}° angle (down the slope). $F_{gy} = mg\\cos\\theta$ is next to it (into the ramp).${fr ? " It moves up, so $F_{kf}$ points down the slope." : ""}`],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_P - F_{gx}${fr ? " - F_{kf}" : ""} = 0 ${S.bal("constant speed")}`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["Plan", fr ? `Friction depends on $F_N$, so calculate $F_N$ first (y equation). Then $F_{kf} = \\mu_k F_N$. Then the x equation gives the push.` : `The y equation gives $F_N$. The x equation gives the push.`],
        ]),
        S.part(0, "Normal force"),
        S.say("Start from the y equation. Substitute $F_{gy} = mg\\cos\\theta$:"),
        S.lines([`F_N - mg\\cos\\theta &= 0`, `F_N &= mg\\cos\\theta`, `F_N &= (${m})(9.8)\\cos ${th}^\\circ = ${q(FN, U.N)}`]),
        ...(fr ? [S.part(1, "Friction"), S.say("Substitute $F_N = mg\\cos\\theta$:"), S.lines([`F_{kf} &= \\mu_k F_N`, `F_{kf} &= (${mk})(${sf(FN)}) = ${q(Ff, U.N)}`])] : []),
        S.part(fr ? 2 : 1, "Push"),
        S.say(`Start from the x equation. Substitute $F_{gx} = mg\\sin\\theta$${fr ? " and $F_{kf} = \\mu_k mg\\cos\\theta$" : ""}:`),
        S.lines([`F_P - mg\\sin\\theta${fr ? " - \\mu_k mg\\cos\\theta" : ""} &= 0`, `F_P &= mg\\sin\\theta${fr ? " + \\mu_k mg\\cos\\theta" : ""}`, `F_P &= ${sf(Fgx)}${fr ? ` + ${sf(Ff)}` : ""} = ${q(F, U.N)}`]),
        S.say(`Check: the push is less than the weight ($${sf(m * G)}\\text{ N}$). That is why ramps make lifting easier.`),
      ],
    };
  }

  // Two blocks pushed together: system for a, one block for the contact force.
  function twoBlocks() {
    const m1 = rnd(2, 12, 1), m2 = rnd(2, 12, 1), F = rnd(20, 80), fr = Math.random() < 0.4, mk = fr ? rnd(0.10, 0.25, 2) : 0;
    const a = F / (m1 + m2) - mk * G, Fc = m2 * (a + mk * G);
    if (a <= 0.2 || a > 8) return twoBlocks();
    const who = pick(["Mr. Graham", "Mrs. Kraus", "Dr. Shafer", "Mr. White"]);
    return {
      title: "Two blocks pushed together",
      intro: `${who} pushes horizontally with $${F}\\text{ N}$ on block 1 ($m_1 = ${m1}\\text{ kg}$), which pushes block 2 ($m_2 = ${m2}\\text{ kg}$) across the floor. ${fr ? `Both blocks have $\\mu_k = ${mk}$ with the floor.` : "The floor is frictionless."} ${DERIVE}`,
      parts: [num("Acceleration of the blocks", "a", U.ms2, a), num("Force block 1 exerts on block 2", "F_{12}", U.N, Fc)],
      diagram: svg(floor(10, 270, 130) + boxR(90, 82, 60, 48, "m₁") + boxR(150, 92, 50, 38, "m₂") + ln(30, 106, 86, 106, { ar: 1 }) + tx(56, 98, `${F} N`), 280, 160),
      steps: [S.setup([
          ["Set up", fig([D.fbd([[0, 70, sb("F", "push")], [180, 40, sb("F", "21"), false, -8], ...(fr ? [[180, 28, sb("F", "kf1"), false, 9]] : []), [90, 50, sb("F", "N1")], [270, 50, sb("m", "1") + "g"]], { note: "Block 1 (+ = direction of the push)" }), ""],
            [D.fbd([[0, 40, sb("F", "12")], ...(fr ? [[180, 25, sb("F", "kf2")]] : []), [90, 45, sb("F", "N2")], [270, 45, sb("m", "2") + "g"]], { note: "Block 2" }), ""])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= F_{\\text{push}} + \\cancel{F_{21}} - \\cancel{F_{12}}${fr ? " - \\mu_k(m_1 + m_2)g" : ""} = (m_1 + m_2)a`, `\\text{Block 2: } \\Sigma F_x &= F_{12}${fr ? " - \\mu_k m_2 g" : ""} = m_2 a`, `\\text{Block 1: } \\Sigma F_x &= F_{\\text{push}} - F_{21}${fr ? " - \\mu_k m_1 g" : ""} = m_1 a`])],
          ["Plan", `Acceleration: use the system (the contact forces are an internal third-law pair and cancel). Contact force: use one object (block 2 is simplest), then check with block 1.`],
        ]),
        S.part(0, "Acceleration"),
        S.say("Start from the system equation. The contact pair is internal, so it cancels. Solve for $a$:"),
        S.lines([`F_{\\text{push}}${fr ? " - \\mu_k(m_1 + m_2)g" : ""} &= (m_1 + m_2)a`, `a &= \\dfrac{F_{\\text{push}}${fr ? " - \\mu_k(m_1 + m_2)g" : ""}}{m_1 + m_2}`, `a &= \\dfrac{${F}${fr ? ` - (${mk})(${m1} + ${m2})(9.8)` : ""}}{${m1} + ${m2}} = ${q(a, U.ms2)}`]),
        S.part(1, "Contact force"),
        S.say("Use one object. Start from block 2's equation:"),
        S.lines([`F_{12}${fr ? " - \\mu_k m_2 g" : ""} &= m_2 a`, `F_{12} &= m_2 a${fr ? " + \\mu_k m_2 g" : ""}`, `F_{12} &= (${m2})(${sf(a)})${fr ? ` + (${mk})(${m2})(9.8)` : ""} = ${q(Fc, U.N)}`]),
        S.say(`Check with block 1: $F_{\\text{push}} - F_{21}${fr ? " - \\mu_k m_1 g" : ""} = ${sf(F - Fc - mk * m1 * G)}\\text{ N}$ and $m_1 a = ${sf(m1 * a)}\\text{ N}$. They match.`),
      ],
    };
  }

  // =====================================================================
  // Proportional reasoning by unit
  // =====================================================================
  const KW = { 2: "doubles", 3: "triples", 0.5: "is cut in half", 4: "is multiplied by 4", 9: "is multiplied by 9", 0.25: "is cut to one-fourth" };
  const FR = k => ({ 0.5: "\\tfrac{1}{2}", 0.25: "\\tfrac{1}{4}", [1 / 3]: "\\tfrac{1}{3}", [1 / 9]: "\\tfrac{1}{9}", [1 / 16]: "\\tfrac{1}{16}", [1 / 8]: "\\tfrac{1}{8}" })[k] || sf(k);
  const POW = p => p === 1 ? "first power on top" : p === -1 ? "first power in the bottom" : p === 2 ? "squared on top" : p === -2 ? "squared in the bottom" : p === 0.5 ? "under a square root" : p === -0.5 ? "under a square root in the bottom" : "not in the expression";
  function propGen(bank) {
    return () => {
      const P = pick(bank), k = P.p === 0.5 || P.p === -0.5 ? pick([4, 9, 0.25]) : pick([2, 3, 0.5]), f = Math.pow(k, P.p);
      const dir = Math.abs(f - 1) < 1e-9 ? 2 : f > 1 ? 0 : 1;
      return {
        title: "Proportional reasoning",
        intro: `${P.ctx} Use $${P.eq}$. If ${P.xw} ($${P.x}$) ${KW[k]} and everything else stays the same, how does ${P.yw} change?`,
        parts: [{ ...choice(`${P.yw[0].toUpperCase() + P.yw.slice(1)}`, ["Increases", "Decreases", "Stays the same"], dir), why: [0, 1, 2].map(() => P.p === 0 ? `$${P.x}$ isn't in $${P.eq}$, so ${P.yw} stays the same.` : `In $${P.eq}$, $${P.x}$ is ${POW(P.p)}. ${P.p > 0 ? "They change the same way" : "They change opposite ways"}, so ${P.yw} ${dir === 0 ? "increases" : "decreases"}.`) },
          num(`${P.yw[0].toUpperCase() + P.yw.slice(1)} is multiplied by`, "\\text{factor}", "", f, { tol: 0.01 })],
        steps: [`<b>Identify the power.</b> In $${P.eq}$, $${P.x}$ is ${POW(P.p)}.`,
          P.p === 0 ? `<b>${P.yw[0].toUpperCase() + P.yw.slice(1)} does not depend on ${P.xw}</b>, so the factor is 1. ${P.why || ""}` :
            lines([P.p === 0.5 ? `\\text{factor} &= \\sqrt{${FR(k)}} = ${FR(f)}` : P.p === -0.5 ? `\\text{factor} &= \\dfrac{1}{\\sqrt{${FR(k)}}} = ${FR(f)}` : `\\text{factor} &= (${FR(k)})^{${P.p}} = ${FR(f)}`]),
          P.why && P.p !== 0 ? P.why : ""].filter(Boolean),
      };
    };
  }
  const PROP1 = [
    { ctx: "A cart starts from rest with constant acceleration.", eq: "x_f = \\tfrac{1}{2}at^2", x: "t", xw: "the time", yw: "the displacement", p: 2 },
    { ctx: "A car brakes to a stop with the same acceleration.", eq: "x_f = \\dfrac{-v_i^2}{2a}", x: "v_i", xw: "the starting speed", yw: "the stopping distance", p: 2 },
    { ctx: "A runner speeds up from rest.", eq: "v_f = at", x: "t", xw: "the time", yw: "the final speed", p: 1 },
    { ctx: "A rock is dropped from rest.", eq: "t = \\sqrt{\\dfrac{2h}{g}}", x: "h", xw: "the drop height", yw: "the fall time", p: 0.5 },
    { ctx: "A car brakes to a stop from the same speed.", eq: "x_f = \\dfrac{-v_i^2}{2a}", x: "a", xw: "the size of the braking acceleration", yw: "the stopping distance", p: -1 },
    { ctx: "Mrs. Gordon runs a fixed distance.", eq: "v_{\\text{avg}} = \\dfrac{\\Delta x}{t}", x: "t", xw: "her time", yw: "her average speed", p: -1 },
    { ctx: "A ball is thrown straight up.", eq: "h_{\\max} = \\dfrac{v_i^2}{2g}", x: "v_i", xw: "the launch speed", yw: "the maximum height", p: 2 },
  ];
  const PROP2 = [
    { ctx: "A ball rolls off a table.", eq: "x_f = v_{ix}\\sqrt{\\dfrac{2h}{g}}", x: "v_{ix}", xw: "the launch speed", yw: "the landing distance", p: 1 },
    { ctx: "A ball rolls off a table.", eq: "x_f = v_{ix}\\sqrt{\\dfrac{2h}{g}}", x: "h", xw: "the table height", yw: "the landing distance", p: 0.5 },
    { ctx: "A ball rolls off a table.", eq: "t = \\sqrt{\\dfrac{2h}{g}}", x: "v_{ix}", xw: "the launch speed", yw: "the time in the air", p: 0, why: "The vertical motion does not care how fast it moves sideways." },
    { ctx: "A ball is launched at the same angle on level ground.", eq: "R = \\dfrac{v^2\\sin 2\\theta}{g}", x: "v", xw: "the launch speed", yw: "the range", p: 2 },
    { ctx: "A ball is launched at the same angle on level ground.", eq: "t = \\dfrac{2v\\sin\\theta}{g}", x: "v", xw: "the launch speed", yw: "the time in the air", p: 1 },
    { ctx: "A boat aims straight across a river.", eq: "t = \\dfrac{w}{v_b}", x: "v_b", xw: "the boat's speed", yw: "the crossing time", p: -1 },
    { ctx: "A boat aims straight across a river at the same speed.", eq: "t = \\dfrac{w}{v_b}", x: "v_r", xw: "the current's speed", yw: "the crossing time", p: 0, why: "The current only pushes the boat downstream; it does not help it across." },
  ];
  const PROP3 = [
    { ctx: "The same net force acts on a cart.", eq: "a = \\dfrac{F_{\\text{net}}}{m}", x: "m", xw: "the mass", yw: "the acceleration", p: -1 },
    { ctx: "A sled slides on the same snow.", eq: "F_{kf} = \\mu_k mg", x: "m", xw: "the mass", yw: "the friction force", p: 1 },
    { ctx: "A box slides down a frictionless ramp.", eq: "a = g\\sin\\theta", x: "m", xw: "the mass", yw: "the acceleration", p: 0, why: "Mass cancels: a heavier box has more gravity pulling it but is also harder to speed up." },
    { ctx: "A box is pulled from rest for a fixed time.", eq: "v_f = \\dfrac{F_{\\text{net}}}{m}t", x: "F_{\\text{net}}", xw: "the net force", yw: "the final speed", p: 1 },
    { ctx: "A crate rests on a level floor.", eq: "F_{sf,\\max} = \\mu_s mg", x: "m", xw: "the mass", yw: "the push needed to start it moving", p: 1 },
    { ctx: "A sled slides to a stop on level snow.", eq: "x_f = \\dfrac{v_i^2}{2\\mu_k g}", x: "m", xw: "the mass", yw: "the stopping distance", p: 0, why: "Friction and inertia both grow with mass, so mass cancels." },
    { ctx: "A sled slides to a stop on level snow.", eq: "x_f = \\dfrac{v_i^2}{2\\mu_k g}", x: "v_i", xw: "the starting speed", yw: "the stopping distance", p: 2 },
  ];

  Object.assign(window.PRACTICE, {
    meetCars: { name: "Motion: Two Cars Meet", gen: meetCars },
    reactionDistance: { name: "Motion: Reaction Distance", gen: reactionDistance },
    rockCliff: { name: "Free Fall: Rock off a Cliff", gen: rockCliff },
    propU1: { name: "Proportional Reasoning: Motion", gen: propGen(PROP1) },
    nameDirection: { name: "Vectors: Name the Direction", gen: nameDirection },
    graphicalAdd: { name: "Vectors: Graphical Addition", gen: graphicalAdd },
    crossTime: { name: "Relative Velocity: Time to Cross", gen: crossTime },
    hitTarget: { name: "Horizontal Launch: Hit the Target", gen: hitTarget },
    clearWall: { name: "Angled Launch: Clear the Wall", gen: clearWall },
    propU2: { name: "Proportional Reasoning: Launches and Rivers", gen: propGen(PROP2) },
    staticKinetic: { name: "Friction: Static or Kinetic", gen: staticKinetic },
    speedAfterPush: { name: "Second Law: Speed After a Push", gen: speedAfterPush },
    rampPushConst: { name: "Ramps: Push Up at Constant Speed", gen: rampPushConst },
    twoBlocks: { name: "Connected Objects: Two Blocks Pushed Together", gen: twoBlocks },
    propU3: { name: "Proportional Reasoning: Forces", gen: propGen(PROP3) },
  });
})();
