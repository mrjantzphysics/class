// Practice problem generators. Each generator returns a fresh problem with
// computed answers and a worked solution in the course notation:
//   x_f = ½a_x t² + v_ix t + x_i,  v_f = a t + v_i,  v_f² = v_i² + 2a(x_f − x_i)
// Up is positive, a_y = −9.8 m/s², a_x = 0, launch height y_i = h, ground y_f = 0.

(function () {
  const G = 9.8;
  const S = window.SOL;
  const AY = -9.8;
  const D2R = Math.PI / 180;

  // ---------- helpers ----------
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const chance = p => Math.random() < p;
  // random value in [lo, hi] rounded to `dp` decimals
  const rnd = (lo, hi, dp = 0) => {
    const k = Math.pow(10, dp);
    return Math.round((lo + Math.random() * (hi - lo)) * k) / k;
  };
  // n significant figures, no exponent
  function sf(x, n = 3) {
    if (!isFinite(x)) return "?";
    if (Math.abs(x) < 1e-12) return "0";
    const s = x.toPrecision(n);
    return s.includes("e") ? String(Number(s)) : s;
  }
  // fixed decimals, for givens
  const fx = (x, dp) => x.toFixed(dp);
  const neg = s => s.replace(/^-/, "-");
  // a given to 3 significant figures, keeping trailing zeros (3.50, 12.0)
  const g3 = x => x.toPrecision(3);
  // TeX quantity
  const U = {
    m: "\\text{ m}", km: "\\text{ km}", s: "\\text{ s}", h: "\\text{ h}",
    ms: "\\text{ m/s}", kmh: "\\text{ km/h}", ms2: "\\text{ m/s}^2", deg: "^\\circ",
  };
  const q = (v, u, n = 3) => `${neg(sf(v, n))}${u}`;
  const pm = v => (v < 0 ? `- ${sf(-v)}` : `+ ${sf(v)}`);
  const qg = (s, u) => `${s}${u}`; // a given, already formatted

  // x/y table. rows: [symbolTeX, valueTeX, kind] kind: "a" always true, "q" from the question, "g" goal, "" unknown
  // Riley 12-14: "showing all the variables even if they're not used. It helps for them to see the variables we care about and
  // don't care about." Every kinematics table lists the full set in the class order; a variable the problem doesn't need stays blank.
  const FULL = { x: ["x_i", "x_f", "v_{ix}", "v_{fx}", "a_x"], y: ["y_i", "y_f", "v_{iy}", "v_{fy}", "a_y"],
    x1: ["x_i", "x_f", "v_i", "v_f", "a", "t"], y1: ["y_i", "y_f", "v_i", "v_f", "a", "t"] };
  const fullRows = (rows, order) => [...order.map(s => rows.find(r => r && r[0] === s) || [s, "", ""]), ...rows.filter(r => r && !order.includes(r[0]))];
  const XY_KEY = `<div class="xy-key"><span class="k a"></span>always true <span class="k q"></span>from the question <span class="k g"></span>goal</div>`;
  const xyCell = r => {
    if (!r) return "<td></td><td></td>";
    const [s, v, k] = r;
    return `<td class="sym">$${s}$</td><td class="val ${k || ""}">${v ? "$" + v + "$" : ""}</td>`;
  };
  function xyTable(xRows, yRows, tRow, opt = {}) {
    const X = fullRows(xRows, FULL.x), Y = fullRows(yRows, FULL.y), T = tRow || ["", ""];
    const n = Math.max(X.length, Y.length);
    let rows = "";
    for (let i = 0; i < n; i++) rows += `<tr>${xyCell(X[i])}${xyCell(Y[i])}</tr>`;
    const t = `<tr class="trow"><td class="sym">$t$</td><td class="val ${T[1] || ""}" colspan="3">${T[0] ? "$" + T[0] + "$" : ""}</td></tr>`;
    return `<table class="xy"><thead><tr><th colspan="2">x-world</th><th colspan="2">y-world</th></tr></thead><tbody>${rows}${t}</tbody></table>
      ${opt.key === false ? "" : XY_KEY}`;
  }
  // one motion along a line (x, or y when the rows use y_i): x_i, x_f, v_i, v_f, a, t
  const varTable = (title, rows) => `<table class="xy"><thead><tr><th colspan="2">${title}</th></tr></thead><tbody>${
    fullRows(rows, rows.some(r => r && r[0] === "y_i") ? FULL.y1 : FULL.x1).map(r => `<tr>${xyCell(r)}</tr>`).join("")}</tbody></table>${XY_KEY}`;
  // two objects (or two parts of one trip) side by side, each with the full set of variables
  function pairTable(aTitle, aRows, bTitle, bRows) {
    const y = [...aRows, ...bRows].some(r => r && r[0] === "y_i"), A = fullRows(aRows, y ? FULL.y1 : FULL.x1), B = fullRows(bRows, y ? FULL.y1 : FULL.x1);
    return `<table class="xy"><thead><tr><th colspan="2">${aTitle}</th><th colspan="2">${bTitle}</th></tr></thead><tbody>${
      A.map((r, i) => `<tr>${xyCell(r)}${xyCell(B[i])}</tr>`).join("")}</tbody></table>${XY_KEY}`;
  }

  const num = (ask, sym, unit, value, extra = {}) => ({ type: "num", ask, sym, unit, value, ...extra });
  const choice = (ask, options, answer) => ({ type: "choice", ask, options, answer });
  // Step-by-step mode (Riley 12-10, Units 1 and 2): stepwise parts follow the deck routine (table, three knowns, equation, number).
  const KV = {
    yi: { n: "y_i", tex: "y_i", u: [0, 1, 0], al: ["yi", "h"], lo: 0.5, hi: 30 },
    ay: { n: "a_y", tex: "a_y", u: [0, 1, -2], al: ["ay", "a"], lo: -9.8, hi: -9.8 },
    vix: { n: "v_ix", tex: "v_{ix}", u: [0, 1, -1], al: ["vix", "v_x", "vx"], lo: 1, hi: 25 },
    viy: { n: "v_iy", tex: "v_{iy}", u: [0, 1, -1], al: ["viy", "v_y", "vy"], lo: 1, hi: 25 },
    t: { n: "t", tex: "t", u: [0, 0, 1], lo: 0.3, hi: 5 },
  };
  const kx = (ask, sym, tex, vars, f, u, hint, traps = []) => ({ type: "expr", ask, sym, tex, vars, f, u, traps, hint: hint || "Not quite. Check your kinematic equation and your algebra." });
  const SIGN = "Check your signs: $a_y = -9.8\\text{ m/s}^2$ is negative, so the top needs a minus sign too.";
  const worldStep = (why) => ({ ...choice("Which world has three knowns?", ["The x-world", "The y-world"], 1), step: "Plan",
    why: [`The x-world only has $x_i$, $v_{ix}$ and $a_x = 0$ known: $x_f$ and $t$ are both missing. ${why}`, why] });

  // ---------- 2.1 scalars and vectors ----------
  const QUANTITIES = [
    ["A speed of 25 m/s", false, "Speed has a size but no direction."],
    ["A velocity of 25 m/s north", true, "Velocity includes a direction (north)."],
    ["A distance of 3.2 km", false, "Distance is the total path length, with no direction."],
    ["A displacement of 3.2 km west", true, "Displacement has a direction (west)."],
    ["A time of 4.0 s", false, "Time has no direction."],
    ["A mass of 60 kg", false, "Mass has no direction."],
    ["An acceleration of 9.8 m/s² downward", true, "Acceleration includes a direction (down)."],
    ["A temperature of 21 °C", false, "Temperature has no direction."],
    ["A plane flying 250 m/s at 30° north of east", true, "It names a direction (30° north of east)."],
    ["The 55 mph reading on a car's speedometer", false, "A speedometer shows speed only."],
    ["A ball's position 4.0 m to the left of the origin", true, "Position from an origin has a direction (left)."],
    ["The 8 hours you slept last night", false, "Time has no direction."],
    ["A river current flowing 1.5 m/s south", true, "The current has a direction (south)."],
    ["A drop of 12 m straight down from a cliff", true, "It has a direction (down), so it is a displacement."],
    ["The 400 m once around a track", false, "Distance around the track has no direction."],
  ];
  function scalarVector() {
    const items = [...QUANTITIES].sort(() => Math.random() - 0.5).slice(0, 4);
    return {
      title: "Scalar or vector?",
      intro: "Decide whether each quantity is a <b>scalar</b> (size only) or a <b>vector</b> (size and direction).",
      parts: items.map(([t, v, why]) => ({ ...choice(t, ["Scalar", "Vector"], v ? 1 : 0), why: v ? [`Does it tell you which way? ${why}`, why] : [why, `Does it tell you which way? ${why}`] })),
      steps: [
        "Ask one question: <i>does it tell you which way?</i> If yes, it's a vector.",
        "<ul>" + items.map(([t, v, why]) => `<li><b>${t}:</b> ${v ? "vector" : "scalar"}. ${why}</li>`).join("") + "</ul>",
      ],
    };
  }

  // ---------- 2.2 perpendicular vectors ----------
  function perpWalk() {
    const ctx = pick([
      { who: "Mr. Peck", verb: "jogs", u: "m", lo: 150, hi: 900, dp: 0 },
      { who: "A delivery drone", verb: "flies", u: "m", lo: 200, hi: 1500, dp: 0 },
      { who: "Ivy", verb: "runs", u: "m", lo: 10, hi: 60, dp: 0 },
      { who: "A hiker", verb: "walks", u: "km", lo: 1.0, hi: 6.0, dp: 1 },
      { who: "An orienteering runner", verb: "runs", u: "m", lo: 100, hi: 800, dp: 0 },
    ]);
    const d1 = pick(["east", "west"]), d2 = pick(["north", "south"]);
    let A = rnd(ctx.lo, ctx.hi, ctx.dp), B = rnd(ctx.lo, ctx.hi, ctx.dp);
    const As = fx(A, ctx.dp), Bs = fx(B, ctx.dp), u = U[ctx.u];
    const R = Math.hypot(A, B), th = Math.atan(B / A) / D2R;
    const D1 = d1[0].toUpperCase(), D2 = d2[0].toUpperCase();
    return {
      title: "Two perpendicular moves",
      diagram: DIAG.tipTail({ aLabel: `${As} ${ctx.u} ${d1}`, bLabel: `${Bs} ${ctx.u} ${d2}`, aDir: D1, bDir: D2 }),
      intro: `${ctx.who} ${ctx.verb} ${As} ${ctx.u} ${d1}, then ${Bs} ${ctx.u} ${d2}.`,
      parts: [
        num("Total distance traveled", "d", u, A + B, { traps: [[R, "That's the size of the displacement. Distance adds both moves."]] }),
        num("Size of the displacement", "R", u, R, { traps: [[A + B, "Perpendicular vectors don't add like plain numbers. Use the Pythagorean theorem: $R = \\sqrt{A^2 + B^2}$."]] }),
        num(`Direction: angle measured from ${d1} toward ${d2}`, "\\theta", U.deg, th, { abs: 0.6 }),
      ],
      steps: [
        S.part(0, "Distance"),
        S.say("Distance is a scalar, so add the path lengths:"),
        S.lines([`d &= ${As} + ${Bs} = ${q(A + B, u)}`]),
        S.part(1, "Size of the displacement"),
        S.say("Displacement is a vector. Draw the moves tip-to-tail. They make a right triangle, and the resultant $R$ is the hypotenuse:"),
        S.lines([`R &= \\sqrt{A^2 + B^2}`, `R &= \\sqrt{(${As})^2 + (${Bs})^2} = ${q(R, u)}`]),
        S.part(2, "Direction"),
        S.say(`The angle at the start sits between the ${d1} leg (adjacent) and the resultant. The ${d2} leg is opposite:`),
        S.lines([`\\theta &= \\tan^{-1}\\left(\\dfrac{\\text{opp}}{\\text{adj}}\\right)`, `\\theta &= \\tan^{-1}\\left(\\dfrac{${Bs}}{${As}}\\right) = ${q(th, U.deg)}`]),
        S.say(`The displacement is $${q(R, u)}$ at $${q(th, U.deg)}$ ${D2} of ${D1}.`),
      ],
    };
  }

  // ---------- 2.3 components ----------
  function components() {
    const c = pick(["kick", "hike", "plane", "kick"]);
    const th = rnd(15, 75, 0);
    if (c === "hike" && chance(0.6)) return compassComponents(th);
    if (c === "hike") {
      const d = rnd(1.0, 8.0, 2), ds = fx(d, 2);
      const x = d * Math.cos(th * D2R), y = d * Math.sin(th * D2R);
      return {
        title: "Resolve a displacement",
        diagram: DIAG.vector({ th, label: `${ds} km` }),
        intro: `A hiker's displacement is ${ds} km at ${th}° north of east. Calculate how far east and how far north the hiker ended up.`,
        parts: [num("East part", "d_x", U.km, x), num("North part", "d_y", U.km, y)],
        steps: [
          S.say(`Sketch it: the displacement is the hypotenuse. The angle is measured from east, so the east part is next to the angle (cos) and the north part is across from it (sin).`),
          S.part(0, "East part"),
          S.lines([`d_x &= d\\cos\\theta`, `d_x &= (${ds})\\cos ${th}^\\circ`, `d_x &= ${q(x, U.km)}`]),
          S.part(1, "North part"),
          S.lines([`d_y &= d\\sin\\theta`, `d_y &= (${ds})\\sin ${th}^\\circ`, `d_y &= ${q(y, U.km)}`]),
          S.say(`Check: both parts are shorter than ${ds} km, and the bigger part is ${th > 45 ? "north" : "east"} because the angle is ${th > 45 ? "more" : "less"} than 45°.`),
        ],
      };
    }
    const who = c === "kick"
      ? pick(["Mr. White kicks a football", "A soccer ball is kicked", "Mrs. Luksic hits a softball", "A soccer ball is kicked"])
      : "An airliner climbs after takeoff";
    const v = c === "kick" ? rnd(10, 30, 1) : rnd(70, 95, 0);
    const vs = c === "kick" ? fx(v, 1) : String(v);
    const thp = c === "plane" ? rnd(8, 20, 0) : th;
    if (c === "kick" && chance(0.4)) return belowComponents();
    const x = v * Math.cos(thp * D2R), y = v * Math.sin(thp * D2R);
    return {
      title: "Resolve a velocity",
      diagram: DIAG.vector({ th: thp, label: `${vs} m/s` }),
      intro: `${who} at ${vs} m/s, ${thp}° above the horizontal. Calculate the horizontal and vertical parts of the velocity.`,
      parts: [num("Horizontal part", "v_{ix}", U.ms, x), num("Vertical part", "v_{iy}", U.ms, y)],
      steps: [
        S.say(`Sketch the velocity as the hypotenuse of a right triangle. The angle is measured from the horizontal, so the horizontal part is next to the angle (cos) and the vertical part is across from it (sin).`),
        S.part(0, "Horizontal part"),
        S.lines([`v_{ix} &= v_i\\cos\\theta`, `v_{ix} &= (${vs})\\cos ${thp}^\\circ`, `v_{ix} &= ${q(x, U.ms)}`]),
        S.part(1, "Vertical part"),
        S.lines([`v_{iy} &= v_i\\sin\\theta`, `v_{iy} &= (${vs})\\sin ${thp}^\\circ`, `v_{iy} &= ${q(y, U.ms)}`]),
        S.say(`Check with the Pythagorean theorem: $\\sqrt{(${sf(x)})^2 + (${sf(y)})^2} \\approx ${vs}\\text{ m/s}$.`),
      ],
    };
  }

  // Riley 12-07 (variety): angles measured from different compass directions, so signs matter
  const CDIR = { E: [1, 0, "east"], N: [0, 1, "north"], W: [-1, 0, "west"], S: [0, -1, "south"] };
  function compassComponents(th) {
    const ref = pick(["E", "N", "W", "S"]), tow = pick(ADJ[ref]);
    const d = rnd(1.0, 8.0, 2), ds = fx(d, 2);
    const [rx, ry] = CDIR[ref], [tx, ty] = CDIR[tow];
    const x = d * (Math.cos(th * D2R) * rx + Math.sin(th * D2R) * tx), y = d * (Math.cos(th * D2R) * ry + Math.sin(th * D2R) * ty);
    const along = rx ? "east" : "north", adjIsX = !!rx;
    const std = (Math.atan2(y, x) / D2R + 360) % 360;
    return {
      title: "Resolve a displacement",
      diagram: DIAG.compass({ std, ref, label: `${ds} km`, th }),
      intro: `A hiker's displacement is ${ds} km at ${th}° ${CDIR[tow][2]} of ${CDIR[ref][2]}. Call east and north positive. Calculate the east and north parts, with signs.`,
      parts: [num("East part (east is +)", "d_x", U.km, x), num("North part (north is +)", "d_y", U.km, y)],
      steps: [
        S.say(`Read the angle: "${th}° ${CDIR[tow][2]} of ${CDIR[ref][2]}" means start pointing ${CDIR[ref][2]}, then turn ${th}° toward ${CDIR[tow][2]}. The angle is measured from the ${CDIR[ref][2]} line, so the ${adjIsX ? "east-west" : "north-south"} part is next to the angle (cos) and the ${adjIsX ? "north-south" : "east-west"} part is across from it (sin).`),
        S.say(`Sketch it: it points ${x < 0 ? "west" : "east"} and ${y < 0 ? "south" : "north"}, so $d_x$ is ${x < 0 ? "negative" : "positive"} and $d_y$ is ${y < 0 ? "negative" : "positive"}.`),
        S.part(0, "East part"),
        S.lines([`d_x &= ${x < 0 ? "-" : ""}d${adjIsX ? "\\cos" : "\\sin"}\\theta`, `d_x &= ${x < 0 ? "-" : ""}(${ds})${adjIsX ? "\\cos" : "\\sin"} ${th}^\\circ`, `d_x &= ${q(x, U.km)}`]),
        S.part(1, "North part"),
        S.lines([`d_y &= ${y < 0 ? "-" : ""}d${adjIsX ? "\\sin" : "\\cos"}\\theta`, `d_y &= ${y < 0 ? "-" : ""}(${ds})${adjIsX ? "\\sin" : "\\cos"} ${th}^\\circ`, `d_y &= ${q(y, U.km)}`]),
      ],
    };
  }
  // Riley 12-07 (variety): a velocity aimed below the horizontal
  function belowComponents() {
    const who = pick(["Mr. Lehman throws a ball off a bridge", "Mrs. Luksic throws a softball down from the bleachers", "A drone dives"]);
    const v = rnd(8, 25, 1), vs = fx(v, 1), th = rnd(15, 60, 0);
    const x = v * Math.cos(th * D2R), y = -v * Math.sin(th * D2R);
    return {
      title: "Resolve a velocity aimed below the horizontal",
      diagram: DIAG.vector({ th: -th, label: `${vs} m/s` }),
      intro: `${who} at ${vs} m/s, ${th}° below the horizontal. Call up positive. Calculate the horizontal and vertical parts of the velocity.`,
      parts: [num("Horizontal part", "v_{ix}", U.ms, x), num("Vertical part (up is +)", "v_{iy}", U.ms, y)],
      steps: [
        S.say(`The angle is measured from the horizontal, so the horizontal part is next to the angle (cos) and the vertical part is across from it (sin). It points down, so $v_{iy}$ is negative.`),
        S.part(0, "Horizontal part"),
        S.lines([`v_{ix} &= v_i\\cos\\theta`, `v_{ix} &= (${vs})\\cos ${th}^\\circ`, `v_{ix} &= ${q(x, U.ms)}`]),
        S.part(1, "Vertical part"),
        S.lines([`v_{iy} &= -v_i\\sin\\theta`, `v_{iy} &= -(${vs})\\sin ${th}^\\circ`, `v_{iy} &= ${q(y, U.ms)}`]),
      ],
    };
  }

  function fromComponents() {
    if (chance(0.5)) {
      const x = rnd(4, 20, 1), y = rnd(3, 15, 1);
      const v = Math.hypot(x, y), th = Math.atan(y / x) / D2R;
      return {
        title: "Put the parts back together",
        diagram: DIAG.tipTail({ aLabel: `${g3(x)} m/s`, bLabel: `${g3(y)} m/s`, aDir: "E", bDir: "N" }),
        intro: `A ball leaves the ground with $v_{ix} = ${g3(x)}${U.ms}$ and $v_{iy} = ${g3(y)}${U.ms}$. Calculate its launch speed and launch angle above the horizontal.`,
        parts: [num("Launch speed", "v_i", U.ms, v), num("Launch angle above horizontal", "\\theta", U.deg, th, { abs: 0.6 })],
        steps: [
          S.say("The parts are the legs of a right triangle and the velocity is the hypotenuse."),
          S.part(0, "Launch speed"),
          S.lines([`v_i &= \\sqrt{v_{ix}^2 + v_{iy}^2}`, `v_i &= \\sqrt{(${g3(x)})^2 + (${g3(y)})^2} = ${q(v, U.ms)}`]),
          S.part(1, "Launch angle"),
          S.say("$v_{iy}$ is across from the angle and $v_{ix}$ is next to it:"),
          S.lines([`\\theta &= \\tan^{-1}\\left(\\dfrac{v_{iy}}{v_{ix}}\\right)`, `\\theta &= \\tan^{-1}\\left(\\dfrac{${g3(y)}}{${g3(x)}}\\right) = ${q(th, U.deg)}`]),
        ],
      };
    }
    const dx = pick(["east", "west"]), dy = pick(["north", "south"]);
    const x = rnd(100, 900, 0), y = rnd(100, 900, 0);
    const R = Math.hypot(x, y), th = Math.atan(y / x) / D2R;
    return {
      title: "Put the parts back together",
      diagram: DIAG.tipTail({ aLabel: `${x} m ${dx}`, bLabel: `${y} m ${dy}`, aDir: dx[0].toUpperCase(), bDir: dy[0].toUpperCase() }),
      intro: `A drone ends up ${x} m ${dx} and ${y} m ${dy} of where it took off. Calculate the size of its displacement and the angle measured from ${dx} toward ${dy}.`,
      parts: [num("Size of the displacement", "R", U.m, R), num(`Angle from ${dx} toward ${dy}`, "\\theta", U.deg, th, { abs: 0.6 })],
      steps: [
        S.part(0, "Size of the displacement"),
        S.say("The two parts are the legs of a right triangle and the displacement is the hypotenuse:"),
        S.lines([`R &= \\sqrt{d_x^2 + d_y^2}`, `R &= \\sqrt{(${x})^2 + (${y})^2} = ${q(R, U.m)}`]),
        S.part(1, "Angle"),
        S.say(`The angle is measured from ${dx}, so the ${dx} part is next to it and the ${dy} part is across from it:`),
        S.lines([`\\theta &= \\tan^{-1}\\left(\\dfrac{\\text{opp}}{\\text{adj}}\\right)`, `\\theta &= \\tan^{-1}\\left(\\dfrac{${y}}{${x}}\\right) = ${q(th, U.deg)}`]),
        S.say(`The displacement is $${q(R, U.m)}$ at $${q(th, U.deg)}$ ${dy[0].toUpperCase()} of ${dx[0].toUpperCase()}.`),
      ],
    };
  }

  // ---------- 2.4 adding vectors with components ----------
  const AX = { E: 0, N: 90, W: 180, S: 270 };
  const ADJ = { E: ["N", "S"], W: ["N", "S"], N: ["E", "W"], S: ["E", "W"] };
  const SGN = { E: [1, 0], W: [-1, 0], N: [0, 1], S: [0, -1] };
  function compassVector(mag) {
    const base = pick(["E", "N", "W", "S"]);
    const tow = pick(ADJ[base]);
    const th = rnd(15, 75, 0);
    // components from the sketch
    const along = mag * Math.cos(th * D2R), across = mag * Math.sin(th * D2R);
    const x = SGN[base][0] * along + SGN[tow][0] * across;
    const y = SGN[base][1] * along + SGN[tow][1] * across;
    const ew = base === "E" || base === "W";
    return { mag, base, tow, th, x, y, label: `${th}° ${tow} of ${base}`, ew };
  }
  function compStep(name, v, u) {
    const xf = v.ew ? "\\cos" : "\\sin", yf = v.ew ? "\\sin" : "\\cos";
    const xs = v.x < 0 ? "-" : "", ys = v.y < 0 ? "-" : "";
    return [S.say(`$\\vec ${name}$: ${v.mag} ${u} at ${v.label}. Sketch it: it points ${v.x < 0 ? "west" : "east"} and ${v.y < 0 ? "south" : "north"}, so $${name}_x$ is ${v.x < 0 ? "negative" : "positive"} and $${name}_y$ is ${v.y < 0 ? "negative" : "positive"}. The angle is measured from ${({ E: "east", W: "west", N: "north", S: "south" })[v.base]}, so ${v.ew ? "x" : "y"} uses cos.`),
      S.lines([`${name}_x &= ${xs}(${v.mag})${xf} ${v.th}^\\circ = ${q(v.x, "")}\\text{ ${u}}`, `${name}_y &= ${ys}(${v.mag})${yf} ${v.th}^\\circ = ${q(v.y, "")}\\text{ ${u}}`])];
  }
  function quadrant(x, y) {
    return (y >= 0 ? "N" : "S") + " of " + (x >= 0 ? "E" : "W");
  }
  const QUADS = ["N of E", "N of W", "S of W", "S of E"];
  function resultantParts(Rx, Ry, u) {
    const R = Math.hypot(Rx, Ry), th = Math.atan(Math.abs(Ry) / Math.abs(Rx)) / D2R;
    return {
      R, th,
      parts: [
        num("x part of the resultant (east is +)", "R_x", u, Rx),
        num("y part of the resultant (north is +)", "R_y", u, Ry),
        num("Size of the resultant", "R", u, R),
        num("Angle measured from the east-west line", "\\theta", U.deg, th, { abs: 0.6 }),
        { ...choice("Direction", QUADS, QUADS.indexOf(quadrant(Rx, Ry))), why: QUADS.map(() => `Use the signs of the parts: $R_x$ is ${Rx >= 0 ? "positive (east)" : "negative (west)"} and $R_y$ is ${Ry >= 0 ? "positive (north)" : "negative (south)"}, so it points ${Ry >= 0 ? "north" : "south"} of ${Rx >= 0 ? "east" : "west"}.`) },
      ],
      tail: [
        S.part(2, "Size of the resultant"),
        S.lines([`R &= \\sqrt{R_x^2 + R_y^2}`, `R &= \\sqrt{(${sf(Rx)})^2 + (${sf(Ry)})^2} = ${q(R, U[u === U.km ? "km" : "m"])}`]),
        S.part(3, "Angle"),
        S.say("Use the sizes of the parts for the angle from the east-west line (the x-axis):"),
        S.lines([`\\theta &= \\tan^{-1}\\left(\\dfrac{|R_y|}{|R_x|}\\right)`, `\\theta &= \\tan^{-1}\\left(\\dfrac{${sf(Math.abs(Ry))}}{${sf(Math.abs(Rx))}}\\right) = ${q(th, U.deg)}`]),
        S.part(4, "Direction"),
        S.say(`Read the direction from the signs. $R_x$ is ${Rx < 0 ? "negative (west)" : "positive (east)"} and $R_y$ is ${Ry < 0 ? "negative (south)" : "positive (north)"}, so the resultant points $${q(th, U.deg)}$ <b>${quadrant(Rx, Ry)}</b>.`),
      ],
    };
  }
  function addComponents() {
    let A, B, Rx, Ry;
    do {
      A = compassVector(rnd(20, 90, 0));
      B = compassVector(rnd(20, 90, 0));
      Rx = A.x + B.x; Ry = A.y + B.y;
    } while (Math.abs(Rx) < 8 || Math.abs(Ry) < 8);
    const ctx = pick([
      ["Mrs. Gordon's cross-country runner", "runs"], ["A sailboat", "sails"], ["A robot vacuum", "rolls"], ["A drone", "flies"],
    ]);
    const r = resultantParts(Rx, Ry, U.m);
    return {
      title: "Add two vectors with components",
      intro: `${ctx[0]} ${ctx[1]} ${A.mag} m at ${A.label}, then ${B.mag} m at ${B.label}. Calculate the resultant displacement.`,
      parts: r.parts,
      steps: [
        S.say("Split each vector into x (east +) and y (north +) parts. Sine or cosine depends on which line the angle is measured from."),
        ...compStep("A", A, "m"),
        ...compStep("B", B, "m"),
        S.part(0, "x part of the resultant"),
        S.lines([`R_x &= A_x + B_x`, `R_x &= (${sf(A.x)}) + (${sf(B.x)}) = ${q(Rx, U.m)}`]),
        S.part(1, "y part of the resultant"),
        S.lines([`R_y &= A_y + B_y`, `R_y &= (${sf(A.y)}) + (${sf(B.y)}) = ${q(Ry, U.m)}`]),
        ...r.tail,
      ],
    };
  }
  function multiLeg() {
    let legs, Rx, Ry;
    do {
      legs = [];
      const dirs = [pick(["E", "W"]), pick(["N", "S"]), pick(["E", "W", "N", "S"])].sort(() => Math.random() - 0.5);
      for (const d of dirs) legs.push([d, rnd(10, 90, 0) * 10]);
      Rx = legs.reduce((s, [d, m]) => s + SGN[d][0] * m, 0);
      Ry = legs.reduce((s, [d, m]) => s + SGN[d][1] * m, 0);
    } while (Math.abs(Rx) < 80 || Math.abs(Ry) < 80);
    const name = { E: "east", W: "west", N: "north", S: "south" };
    const who = pick(["Mr. Peck walks his route", "A delivery robot drives", "Mrs. Gordon's runner jogs", "Ivy wanders"]);
    const r = resultantParts(Rx, Ry, U.m);
    const xs = legs.filter(([d]) => d === "E" || d === "W").map(([d, m]) => (d === "W" ? "-" : "+") + m).join(" ").replace(/^\+/, "");
    const ys = legs.filter(([d]) => d === "N" || d === "S").map(([d, m]) => (d === "S" ? "-" : "+") + m).join(" ").replace(/^\+/, "");
    return {
      title: "Adding several displacements",
      intro: `${who}: ${legs.map(([d, m]) => `${m} m ${name[d]}`).join(", then ")}. Calculate the resultant displacement.`,
      parts: r.parts,
      steps: [
        S.say("East and north are positive, west and south are negative."),
        S.part(0, "x part of the resultant"),
        S.lines([/[+-]/.test(xs.replace(/^-/, "")) ? `R_x &= ${xs} = ${q(Rx, U.m)}` : `R_x &= ${q(Rx, U.m)}`]),
        S.part(1, "y part of the resultant"),
        S.lines([/[+-]/.test(ys.replace(/^-/, "")) ? `R_y &= ${ys} = ${q(Ry, U.m)}` : `R_y &= ${q(Ry, U.m)}`]),
        ...r.tail,
      ],
    };
  }

  // ---------- 2.5 / 2.6 relative velocity ----------
  function relVelPerp() {
    if (chance(0.3)) return riverBackward();
    if (chance(0.6)) {
      const vb = rnd(2.0, 6.0, 1), vc = rnd(0.8, 4.0, 1), d = rnd(40, 200, 0);
      const who = pick(["Mr. White rows a boat", "A kayaker paddles", "A small ferry heads", "Mr. Jantz swims"]);
      const v = Math.hypot(vb, vc), th = Math.atan(vc / vb) / D2R, t = d / vb, x = vc * t;
      return {
        title: "Crossing a river",
        diagram: DIAG.river({ vb: g3(vb), vr: g3(vc), w: d }),
        intro: `${who} straight across a ${d} m wide river at ${g3(vb)} m/s relative to the water. The current flows downstream at ${g3(vc)} m/s. Derive an expression for each quantity first, then solve.`,
        parts: [
          num("Speed relative to the shore", "v", U.ms, v, { traps: [[vb + vc, "The current is perpendicular to the boat's velocity, so add them with the Pythagorean theorem, not as plain numbers."]] }),
          num("Angle downstream from straight across", "\\theta", U.deg, th, { abs: 0.6 }),
          num("Time to cross", "t", U.s, t, { traps: [[d / v, "Only the boat's own speed carries it across. The current pushes it downstream, not across, so $t = \\dfrac{w}{v_b}$."]] }),
          num("How far downstream it lands", "x_f", U.m, x),
        ],
        steps: [
          S.say(`The two velocities are perpendicular: ${g3(vb)} m/s across and ${g3(vc)} m/s downstream. Add them tip-to-tail.`),
          S.part(0, "Speed relative to the shore"),
          S.lines([`v = \\sqrt{v_{\\text{boat}}^2 + v_{\\text{current}}^2}`, `v = \\sqrt{(${g3(vb)})^2 + (${g3(vc)})^2}`, `v = ${q(v, U.ms)}`]),
          S.part(1, "Angle downstream"),
          S.lines([`\\theta = \\tan^{-1}\\left(\\dfrac{v_{\\text{current}}}{v_{\\text{boat}}}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${g3(vc)}}{${g3(vb)}}\\right)`, `\\theta = ${q(th, U.deg)}`]),
          S.part(2, "Time to cross"),
          S.say("Crossing only depends on the across part. The current can't help or hurt it."),
          S.lines([`t = \\dfrac{\\text{width}}{v_{\\text{boat}}}`, `t = \\dfrac{${d}}{${g3(vb)}}`, `t = ${q(t, U.s)}`]),
          S.part(3, "How far downstream"),
          S.say("During that same time the current carries it downstream."),
          S.lines([`x_f = v_{\\text{current}}\\,t`, `x_f = (${g3(vc)})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
        ],
      };
    }
    const vp = rnd(20, 60, 0) * 10, vw = rnd(3, 12, 0) * 10, T = rnd(1.0, 3.0, 1);
    const v = Math.hypot(vp, vw), th = Math.atan(vw / vp) / D2R, x = vw * T;
    return {
      title: "Plane in a crosswind",
      diagram: DIAG.tipTail({ aLabel: `wind ${vw} km/h`, bLabel: `plane ${vp} km/h`, aDir: "E", bDir: "N" }),
      intro: `A plane points due north with an airspeed of ${vp} km/h. A wind blows toward the east at ${vw} km/h. Derive an expression for each quantity first, then solve.`,
      parts: [
        num("Speed relative to the ground", "v", U.kmh, v),
        num("Angle east of north", "\\theta", U.deg, th, { abs: 0.6 }),
        num(`How far east the wind pushes it in ${fx(T, 1)} h`, "x_f", U.km, x),
      ],
      steps: [
        S.say("North (the plane) and east (the wind) are perpendicular. Add them tip-to-tail."),
        S.part(0, "Speed relative to the ground"),
        S.lines([`v = \\sqrt{v_{\\text{plane}}^2 + v_{\\text{wind}}^2}`, `v = \\sqrt{(${vp})^2 + (${vw})^2}`, `v = ${q(v, U.kmh)}`]),
        S.part(1, "Angle east of north"),
        S.lines([`\\theta = \\tan^{-1}\\left(\\dfrac{v_{\\text{wind}}}{v_{\\text{plane}}}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${vw}}{${vp}}\\right)`, `\\theta = ${q(th, U.deg)}`]),
        S.part(2, "East drift"),
        S.say("Only the wind moves the plane east."),
        S.lines([`x_f = v_{\\text{wind}}\\,t`, `x_f = (${vw})(${fx(T, 1)})`, `x_f = ${q(x, U.km)}`]),
      ],
    };
  }

  // Riley 12-07 (variety): the unknown is the current, from where the boat lands
  function riverBackward() {
    const vb = rnd(2.0, 6.0, 1), vc = rnd(0.8, 4.0, 1), d = rnd(40, 200, 0), t = d / vb, x = vc * t, xs = g3(x);
    const who = pick(["Mr. White rows a boat", "A kayaker paddles", "Mrs. Gordon swims"]);
    return {
      title: "How fast is the current",
      diagram: DIAG.river({ vb: g3(vb), vr: "?", w: d }),
      intro: `${who} straight across a ${d} m wide river at ${g3(vb)} m/s relative to the water and lands ${xs} m downstream. Derive an expression for each quantity first, then solve.`,
      parts: [num("Time to cross", "t", U.s, t), num("Speed of the current", "v_c", U.ms, Number(xs) / t)],
      steps: [
        S.say("The across motion and the downstream motion are separate. The current does not change the crossing time."),
        S.part(0, "Time to cross"),
        S.lines([`t = \\dfrac{\\text{width}}{v_{\\text{boat}}}`, `t = \\dfrac{${d}}{${g3(vb)}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Speed of the current"),
        S.say(`In that same time the current carries it ${xs} m downstream.`),
        S.lines([`v_c = \\dfrac{x_f}{t}`, `v_c = \\dfrac{${xs}}{${sf(t)}}`, `v_c = ${q(Number(xs) / t, U.ms)}`]),
      ],
    };
  }

  function relVelAngle() {
    if (chance(0.6)) {
      const vb = rnd(3.0, 6.0, 1), vc = rnd(0.8, 0.8 * vb, 1), d = rnd(40, 200, 0);
      const th = Math.asin(vc / vb) / D2R, v = Math.sqrt(vb * vb - vc * vc), t = d / v;
      return {
        title: "Land directly across",
        intro: `Mr. White can row at ${g3(vb)} m/s relative to the water. The river is ${d} m wide and flows at ${g3(vc)} m/s. He wants to land directly across from where he starts.`,
        diagram: window.DIAG ? DIAG.aim({ v: g3(vb), vc: g3(vc), w: d }) : "",
        parts: [
          num("Angle to aim upstream (from straight across)", "\\theta", U.deg, th, { abs: 0.6 }),
          num("Speed across the river (relative to shore)", "v", U.ms, v),
          num("Time to cross", "t", U.s, t),
        ],
        steps: [
          S.say(`To land straight across, the boat's upstream part must cancel the current. The boat's ${g3(vb)} m/s is the <b>hypotenuse</b>, the current is the side opposite $\\theta$, and the resultant points straight across.`),
          S.part(0, "Angle to aim upstream"),
          S.lines([`\\sin\\theta = \\dfrac{\\text{opp}}{\\text{hyp}} = \\dfrac{v_{\\text{current}}}{v_{\\text{boat}}}`, `\\theta = \\sin^{-1}\\left(\\dfrac{${g3(vc)}}{${g3(vb)}}\\right)`, `\\theta = ${q(th, U.deg)}`]),
          S.part(1, "Speed across"),
          S.say("The leftover leg of the triangle is the speed across."),
          S.lines([`v = \\sqrt{v_{\\text{boat}}^2 - v_{\\text{current}}^2}`, `v = \\sqrt{(${g3(vb)})^2 - (${g3(vc)})^2}`, `v = ${q(v, U.ms)}`]),
          S.part(2, "Time to cross"),
          S.lines([`t = \\dfrac{\\text{width}}{v}`, `t = \\dfrac{${d}}{${sf(v)}}`, `t = ${q(t, U.s)}`]),
          S.say("Aiming upstream always takes longer than pointing straight across."),
        ],
      };
    }
    const vp = rnd(20, 50, 0) * 10, vw = rnd(4, 12, 0) * 10, D = rnd(30, 120, 0) * 10;
    const th = Math.asin(vw / vp) / D2R, v = Math.sqrt(vp * vp - vw * vw), t = D / v;
    return {
      title: "Fly due north in a crosswind",
      intro: `A pilot flies at ${vp} km/h relative to the air. The wind blows toward the east at ${vw} km/h. The airport is ${D} km due north.`,
      diagram: window.DIAG ? DIAG.aim({ plane: true, v: vp, vc: vw, w: D }) : "",
      parts: [
        num("Heading angle west of north", "\\theta", U.deg, th, { abs: 0.6 }),
        num("Speed relative to the ground", "v", U.kmh, v),
        num("Time to reach the airport", "t", U.h, t),
      ],
      steps: [
        S.say(`The plane must point partly west so its west part cancels the wind. The plane's ${vp} km/h is the hypotenuse, and the wind is the side opposite $\\theta$.`),
        S.part(0, "Heading angle"),
        S.lines([`\\theta = \\sin^{-1}\\left(\\dfrac{v_{\\text{wind}}}{v_{\\text{plane}}}\\right)`, `\\theta = \\sin^{-1}\\left(\\dfrac{${vw}}{${vp}}\\right)`, `\\theta = ${q(th, U.deg)} \\text{ west of north}`]),
        S.part(1, "Speed relative to the ground"),
        S.lines([`v = \\sqrt{v_{\\text{plane}}^2 - v_{\\text{wind}}^2}`, `v = \\sqrt{(${vp})^2 - (${vw})^2}`, `v = ${q(v, U.kmh)}`]),
        S.part(2, "Time to reach the airport"),
        S.lines([`t = \\dfrac{d}{v}`, `t = \\dfrac{${D}}{${sf(v)}}`, `t = ${q(t, U.h)}`]),
      ],
    };
  }

  // ---------- horizontal launches ----------
  const HCTX = [
    { s: "A marble rolls off a lab table", h: [0.75, 1.10, 2], v: [0.80, 2.50, 2], end: "the floor" },
    { s: "Mrs. Luksic throws a softball horizontally from the top of the dugout roof", h: [2.0, 4.0, 2], v: [4.0, 9.0, 2], end: "the ground" },
    { s: "Mr. Lehman drives his motorcycle horizontally off a ramp", h: [5.0, 20.0, 1], v: [15.0, 30.0, 1], end: "the landing area" },
    { s: "Ivy leaps horizontally off a dock", h: [0.50, 1.50, 2], v: [3.0, 7.0, 1], end: "the water" },
    { s: "A cliff diver runs horizontally off a cliff", h: [12.0, 28.0, 1], v: [2.0, 5.0, 1], end: "the water" },
    { s: "A package slides horizontally off the back of a delivery truck bed", h: [0.90, 1.40, 2], v: [1.0, 4.0, 1], end: "the road" },
  ];
  function hGiven(c) {
    const h = rnd(c.h[0], c.h[1], c.h[2]), v = rnd(c.v[0], c.v[1], c.v[2]);
    return { h, v, hs: g3(h), vs: g3(v) };
  }
  // the four kinematic equations, x-world and y-world (deck "Kinematic equations" step)
  const KIN = () => S.lines([
    "\\text{x-world: } x_f = v_{ix}t + x_i",
    "\\text{y-world: } y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i",
    "v_{fy} = a_y t + v_{iy}",
    "v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)",
  ]);
  const hSetup = end => `Origin on ${end} below the edge, up is +. It leaves horizontally, so $v_{iy} = 0$.`;
  const hSplit = "It leaves horizontally, so there is nothing to split. Fill the table.";
  function horizLaunch() {
    const c = pick(HCTX), { h, v, hs, vs } = hGiven(c);
    const t = Math.sqrt(2 * h / G), x = v * t;
    return {
      title: "Horizontal launch: time and distance",
      diagram: DIAG.launch({ h, hl: hs, v: vs }),
      intro: `${c.s} at ${vs} m/s. The launch point is ${hs} m above ${c.end}. Derive an expression for each quantity first, then solve.`,
      parts: [num("Time in the air", "t", U.s, t), num("Horizontal distance from the edge to where it lands", "x_f", U.m, x)],
      stepwise: [
        worldStep("The y-world has $y_i$, $y_f = 0$ and $v_{iy} = 0$ (it leaves horizontally), so it gives $t$."),
        { ...kx("Derive an expression for the time in the air in terms of $y_i$ and $a_y$", "t", "\\sqrt{\\dfrac{-2y_i}{a_y}}", [KV.yi, KV.ay], x => Math.sqrt(-2 * x.y_i / x.a_y), [0, 0, 1], SIGN), step: "Time in the air" },
        num("Solve for the time in the air", "t", U.s, t),
        { ...kx("Derive an expression for the horizontal distance in terms of $v_{ix}$ and $t$", "x_f", "v_{ix}t", [KV.vix, KV.t], x => x.v_ix * x.t, [0, 1, 0]), step: "Horizontal distance" },
        num("Solve for the horizontal distance", "x_f", U.m, x),
      ],
      steps: [
        S.setup([
          ["Set up", hSetup(c.end)],
          ["Split, then fill the table", S.say(hSplit) + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", qg(vs, U.ms), "q"], ["a_x", "0", "a"]],
            [["y_i", qg(hs, U.m), "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", "g"])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The goal $x_f$ needs that $t$."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(0, "Time in the air"),
        S.say("Start from the y-world position equation. $v_{iy} = 0$ and $y_f = 0$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + y_i`, `t = \\sqrt{\\dfrac{-2y_i}{a_y}}`, `t = \\sqrt{\\dfrac{-2(${hs})}{-9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(1, "Horizontal distance"),
        S.say("Now $t$ is known. Use the x-world equation:"),
        S.lines([`x_f = v_{ix}t`, `x_f = v_{ix}t`, `x_f = (${vs})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
      ],
    };
  }

  // Marble off the Table Lab (general 2.9): time the roll on the table, measure the height, predict the landing spot
  function marbleTable() {
    const d = rnd(0.40, 1.00, 2), troll = rnd(0.35, 1.20, 2), h = rnd(0.75, 1.10, 2);
    const ds = d.toFixed(2), ts = troll.toFixed(2), hs = h.toFixed(2);
    const v = d / troll, t = Math.sqrt(2 * h / G), x = v * t;
    return {
      title: "Marble off the table: predict the landing spot",
      diagram: DIAG.launch({ h, hl: hs, vLabel: "v = ?", x: "x = ?" }),
      intro: `In the lab, a marble rolls ${ds} m across the table at a steady speed in ${ts} s, then rolls off the edge. The table is ${hs} m tall. Predict where to put the target. Derive an expression for each quantity first, then solve.`,
      parts: [num("Speed of the marble on the table", "v_{ix}", U.ms, v), num("Time in the air", "t", U.s, t), num("Horizontal distance from the edge to where it lands", "x_f", U.m, x)],
      steps: [
        S.part(0, "Speed on the table"),
        S.say("It rolls at a steady speed, so speed = distance ÷ time. That speed is $v_{ix}$ when it leaves the edge."),
        S.lines([`v_{ix} = \\dfrac{d}{t_{\\text{roll}}}`, `v_{ix} = \\dfrac{${ds}}{${ts}}`, `v_{ix} = ${q(v, U.ms)}`]),
        S.setup([
          ["Set up", hSetup("the floor")],
          ["Split, then fill the table", S.say(hSplit) + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", qg(sf(v), U.ms), "q"], ["a_x", "0", "a"]],
            [["y_i", qg(hs, U.m), "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", "g"])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. Then the x-world gives $x_f$."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(1, "Time in the air"),
        S.say("Start from the y-world position equation. $v_{iy} = 0$ and $y_f = 0$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + y_i`, `t = \\sqrt{\\dfrac{-2y_i}{a_y}}`, `t = \\sqrt{\\dfrac{-2(${hs})}{-9.8}}`, `t = ${q(t, U.s)}`]),
        S.part(2, "Horizontal distance"),
        S.lines([`x_f = v_{ix}t`, `x_f = (${sf(v)})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
        S.say(`Put the target ${sf(x)} m from the edge of the table, measured along the floor.`),
      ],
    };
  }

  function horizBackward() {
    const c = pick(HCTX), { h, v, hs, vs } = hGiven(c);
    const t = Math.sqrt(2 * h / G), x = v * t;
    if (chance(0.5)) {
      const xs = sf(x);
      const xv = Number(xs), tt = Math.sqrt(2 * h / G), vv = xv / tt;
      return {
        title: "Horizontal launch: calculate the launch speed",
        diagram: DIAG.launch({ h, hl: hs, vLabel: "v = ?", x: `${xs} m` }),
        intro: `${c.s}. The launch point is ${hs} m above ${c.end}, and it lands ${xs} m from the edge. Calculate how fast it was moving when it left. Derive an expression for each quantity first, then solve.`,
        parts: [num("Time in the air", "t", U.s, tt), num("Launch speed", "v_{ix}", U.ms, vv)],
        steps: [
          S.setup([
            ["Set up", hSetup(c.end)],
            ["Split, then fill the table", S.say(hSplit) + xyTable(
              [["x_i", "0", "q"], ["x_f", qg(xs, U.m), "q"], ["v_{ix}", "?", "g"], ["a_x", "0", "a"]],
              [["y_i", qg(hs, U.m), "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-9.8" + U.ms2, "a"]],
              ["?", "g"])],
            ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The x-world only has $x_i$ and $x_f$, so it needs that $t$ to give $v_{ix}$."],
            ["Kinematic equations", KIN()],
          ]),
          S.part(0, "Time in the air"),
          S.say("Start from the y-world position equation. $v_{iy} = 0$ and $y_f = 0$:"),
          S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + y_i`, `t = \\sqrt{\\dfrac{-2y_i}{a_y}}`, `t = \\sqrt{\\dfrac{-2(${hs})}{-9.8}}`, `t = ${q(tt, U.s)}`]),
          S.part(1, "Launch speed"),
          S.say("Now $t$ is known. Use the x-world equation:"),
          S.lines([`x_f = v_{ix}t`, `v_{ix} = \\dfrac{x_f}{t}`, `v_{ix} = \\dfrac{${xs}}{${sf(tt)}}`, `v_{ix} = ${q(vv, U.ms)}`]),
        ],
      };
    }
    const xs = sf(x), xv = Number(xs), tt = xv / v, hh = -0.5 * AY * tt * tt;
    return {
      title: "Horizontal launch: how high was it?",
      diagram: DIAG.launch({ h: 25, hl: "?", v: vs, x: `${xs} m` }),
      intro: `${c.s} at ${vs} m/s and lands ${xs} m from the edge. Calculate how high above ${c.end} it started. Derive an expression for each quantity first, then solve.`,
      parts: [num("Time in the air", "t", U.s, tt), num("Launch height", "y_i", U.m, hh)],
      steps: [
        S.setup([
          ["Set up", hSetup(c.end)],
          ["Split, then fill the table", S.say(hSplit) + xyTable(
            [["x_i", "0", "q"], ["x_f", qg(xs, U.m), "q"], ["v_{ix}", qg(vs, U.ms), "q"], ["a_x", "0", "a"]],
            [["y_i", "?", "g"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", "g"])],
          ["Plan", "Which world has three knowns? This time the x-world ($x_i$, $x_f$, $v_{ix}$), so it gives $t$. Then the y-world gives $y_i$."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(0, "Time in the air"),
        S.say("Start from the x-world equation:"),
        S.lines([`x_f = v_{ix}t`, `t = \\dfrac{x_f}{v_{ix}}`, `t = \\dfrac{${xs}}{${vs}}`, `t = ${q(tt, U.s)}`]),
        S.part(1, "Launch height"),
        S.say("Now $t$ is known. Use the y-world position equation with $v_{iy} = 0$ and $y_f = 0$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + y_i`, `y_i = -\\tfrac{1}{2}a_y t^2`, `y_i = -\\tfrac{1}{2}(-9.8)(${sf(tt)})^2`, `y_i = ${q(hh, U.m)}`]),
      ],
    };
  }

  function velFlightCore(general) {
    const c = pick(HCTX.slice(1)), { h, v, hs, vs } = hGiven(c);
    const vfy = -Math.sqrt(2 * G * h), t = Math.sqrt(2 * h / G);
    const sp = Math.hypot(v, vfy), ang = Math.atan(-vfy / v) / D2R;
    const table = xyTable(
      [["x_i", "0", "q"], ["v_{ix}", qg(vs, U.ms), "q"], ["v_{fx}", "?", "g"], ["a_x", "0", "a"]],
      [["y_i", qg(hs, U.m), "q"], ["y_f", "0", "q"], ["v_{iy}", "0", "q"], ["v_{fy}", "?", "g"], ["a_y", "-9.8" + U.ms2, "a"]],
      general ? ["?", "g"] : ["", ""]);
    const setup = plan => S.setup([
      ["Set up", hSetup(c.end)],
      ["Split, then fill the table", S.say(hSplit) + table],
      ["Plan", plan],
      ["Kinematic equations", KIN()],
    ]);
    if (general) {
      return {
        title: "Velocity at impact",
        diagram: DIAG.launch({ h, hl: hs, v: vs }),
        intro: `${c.s} at ${vs} m/s. The launch point is ${hs} m above ${c.end}. Calculate the time in the air and the velocity parts just before it lands. Derive an expression for each quantity first, then solve.`,
        parts: [num("Time in the air", "t", U.s, t), num("Horizontal velocity at impact", "v_{fx}", U.ms, v), num("Vertical velocity at impact (down is −)", "v_{fy}", U.ms, vfy)],
        steps: [
          setup("Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$ and then $v_{fy}$. In the x-world $a_x = 0$, so $v_{fx}$ never changes."),
          S.part(0, "Time in the air"),
          S.say("Start from the y-world position equation. $v_{iy} = 0$ and $y_f = 0$:"),
          S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + y_i`, `t = \\sqrt{\\dfrac{-2y_i}{a_y}}`, `t = \\sqrt{\\dfrac{-2(${hs})}{-9.8}}`, `t = ${q(t, U.s)}`]),
          S.part(1, "Horizontal velocity at impact"),
          S.say("$a_x = 0$, so the horizontal velocity never changes."),
          S.lines([`v_{fx} = v_{ix}`, `v_{fx} = ${qg(vs, U.ms)}`]),
          S.part(2, "Vertical velocity at impact"),
          S.say("Now $t$ is known. Use the y-world velocity equation:"),
          S.lines([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (-9.8)(${sf(t)}) + 0`, `v_{fy} = ${q(vfy, U.ms)}`]),
          S.say("Negative, because it's moving down."),
        ],
      };
    }
    return {
      title: "Velocity at impact",
      diagram: DIAG.launch({ h, hl: hs, v: vs }),
      intro: `${c.s} at ${vs} m/s. The launch point is ${hs} m above ${c.end}. Calculate its velocity just before it lands. Derive an expression for each quantity first, then solve.`,
      parts: [
        num("Horizontal velocity at impact", "v_{fx}", U.ms, v),
        num("Vertical velocity at impact (down is −)", "v_{fy}", U.ms, vfy),
        num("Speed at impact", "v_f", U.ms, sp),
        num("Angle below the horizontal", "\\theta", U.deg, ang, { abs: 0.6 }),
      ],
      steps: [
        setup("Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so the v² equation gives $v_{fy}$ without needing $t$. In the x-world $a_x = 0$, so $v_{fx}$ never changes."),
        S.part(0, "Horizontal velocity at impact"),
        S.say("$a_x = 0$, so the horizontal velocity never changes."),
        S.lines([`v_{fx} = v_{ix}`, `v_{fx} = ${qg(vs, U.ms)}`]),
        S.part(1, "Vertical velocity at impact"),
        S.say("Use the y-world v² equation. The time isn't needed:"),
        S.lines([`v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)`, `v_{fy}^2 = 0 + 2(-9.8)(0 - ${hs})`, `v_{fy} = -\\sqrt{${sf(2 * G * h, 4)}}`, `v_{fy} = ${q(vfy, U.ms)}`]),
        S.say("Take the negative root: it's moving down."),
        S.part(2, "Speed at impact"),
        S.say("Put the parts together with the Pythagorean theorem:"),
        S.lines([`v_f = \\sqrt{v_{fx}^2 + v_{fy}^2}`, `v_f = \\sqrt{(${vs})^2 + (${sf(vfy)})^2}`, `v_f = ${q(sp, U.ms)}`]),
        S.part(3, "Angle below the horizontal"),
        S.lines([`\\theta = \\tan^{-1}\\left(\\dfrac{|v_{fy}|}{v_{fx}}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(-vfy)}}{${vs}}\\right)`, `\\theta = ${q(ang, U.deg)} \\text{ below horizontal}`]),
      ],
    };
  }
  const velFlight = () => velFlightCore(false);
  const velFlightGeneral = () => velFlightCore(true);

  // ---------- angled launches ----------
  const ACTX = [
    { s: "Mr. White punts a football", v: [16, 26, 1], th: [40, 65] },
    { s: "Mr. Jantz kicks a kickball", v: [12, 20, 1], th: [35, 60] },
    { s: "A golfer chips a ball", v: [10, 18, 1], th: [25, 50] },
    { s: "Mrs. Kraus's long jumper leaves the board", v: [8.0, 10.0, 1], th: [18, 25] },
    { s: "A soccer ball is kicked", v: [12, 25, 1], th: [20, 55] },
  ];
  function aGiven() {
    const c = pick(ACTX), v = rnd(c.v[0], c.v[1], c.v[2]), th = rnd(c.th[0], c.th[1], 0);
    return { c, v, th, vs: g3(v), vix: v * Math.cos(th * D2R), viy: v * Math.sin(th * D2R) };
  }
  // split lines, one equation per line (below = aimed below the horizontal)
  function splitLines(vs, th, vix, viy, below) {
    return S.lines([
      `v_{ix} = v_i\\cos\\theta`, `v_{ix} = (${vs})\\cos ${th}^\\circ`, `v_{ix} = ${q(vix, U.ms)}`,
      below ? `v_{iy} = -v_i\\sin\\theta` : `v_{iy} = v_i\\sin\\theta`, `v_{iy} = ${below ? "-" : ""}(${vs})\\sin ${th}^\\circ`, `v_{iy} = ${q(viy, U.ms)}`,
    ]);
  }
  const vecFig = (th, vs, below) => `<div class="sfig"><figure>${DIAG.vector({ th, label: `${vs} m/s` })}</figure></div>`;
  function angledLevel() {
    const { c, v, th, vs, vix, viy } = aGiven();
    const t = -2 * viy / AY, ymax = -viy * viy / (2 * AY), x = vix * t;
    return {
      title: "Angled launch on level ground",
      diagram: DIAG.launch({ v: vs, th }),
      intro: `${c.s} at ${vs} m/s, ${th}° above the horizontal. It lands at the same height it started. Derive an expression for each quantity first, then solve.`,
      parts: [
        num("Horizontal part of the launch velocity", "v_{ix}", U.ms, vix),
        num("Vertical part of the launch velocity", "v_{iy}", U.ms, viy),
        num("Time in the air", "t", U.s, t),
        num("Maximum height", "y_{max}", U.m, ymax),
        num("Range (horizontal distance)", "x_f", U.m, x),
      ],
      stepwise: [
        { ...num("Horizontal part of the launch velocity", "v_{ix}", U.ms, vix), step: "Split" },
        num("Vertical part of the launch velocity", "v_{iy}", U.ms, viy),
        worldStep("The y-world has $y_i = 0$, $y_f = 0$ and $v_{iy}$, so it gives $t$."),
        { ...kx("Derive an expression for the time in the air in terms of $v_{iy}$ and $a_y$", "t", "\\dfrac{-2v_{iy}}{a_y}", [KV.viy, KV.ay], x => -2 * x.v_iy / x.a_y, [0, 0, 1], SIGN,
            [[x => -x.v_iy / x.a_y, "That's the time to the top. It lands when $y_f = 0$ again, which takes twice as long."]]), step: "Time in the air" },
        num("Solve for the time in the air", "t", U.s, t),
        { ...kx("Derive an expression for the maximum height in terms of $v_{iy}$ and $a_y$", "y_{max}", "\\dfrac{-v_{iy}^2}{2a_y}", [KV.viy, KV.ay], x => -x.v_iy * x.v_iy / (2 * x.a_y), [0, 1, 0], SIGN), step: "Maximum height" },
        num("Solve for the maximum height", "y_{max}", U.m, ymax),
        { ...kx("Derive an expression for the range in terms of $v_{ix}$ and $t$", "x_f", "v_{ix}t", [KV.vix, KV.t], x => x.v_ix * x.t, [0, 1, 0]), step: "Range" },
        num("Solve for the range", "x_f", U.m, x),
      ],
      steps: [
        S.setup([
          ["Set up", "Origin at the launch point, up and forward are +. It lands at the same height, so $y_i = y_f = 0$."],
          ["Split, then fill the table", vecFig(th, vs) + splitLines(vs, th, vix, viy) + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", q(vix, U.ms), "q"], ["a_x", "0", "a"]],
            [["y_i", "0", "q"], ["y_f", "0", "q"], ["v_{iy}", q(viy, U.ms), "q"], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", "g"])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. The top is where $v_{fy} = 0$, which gives $y_{max}$. The x-world needs $t$ for the range."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(0, "Horizontal part"),
        S.lines([`v_{ix} = v_i\\cos\\theta`, `v_{ix} = ${q(vix, U.ms)}`]),
        S.part(1, "Vertical part"),
        S.lines([`v_{iy} = v_i\\sin\\theta`, `v_{iy} = ${q(viy, U.ms)}`]),
        S.part(2, "Time in the air"),
        S.say("Start from the y-world position equation. $y_i = y_f = 0$, so factor out $t$:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = t\\left(\\tfrac{1}{2}a_y t + v_{iy}\\right)`, `t = \\dfrac{-2v_{iy}}{a_y}`, `t = \\dfrac{-2(${sf(viy)})}{-9.8}`, `t = ${q(t, U.s)}`]),
        S.say("The other root, $t = 0$, is the launch."),
        S.part(3, "Maximum height"),
        S.say("At the top $v_{fy} = 0$. Use the y-world v² equation, so the time isn't needed:"),
        S.lines([`v_{fy}^2 = v_{iy}^2 + 2a_y(y_{max} - y_i)`, `0 = v_{iy}^2 + 2a_y y_{max}`, `y_{max} = \\dfrac{-v_{iy}^2}{2a_y}`, `y_{max} = \\dfrac{-(${sf(viy)})^2}{2(-9.8)}`, `y_{max} = ${q(ymax, U.m)}`]),
        S.part(4, "Range"),
        S.say("Now $t$ is known. Use the x-world equation:"),
        S.lines([`x_f = v_{ix}t`, `x_f = (${sf(vix)})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
        S.say(`<b>Desmos check:</b> graph $y = -4.9x^2 + ${sf(viy)}x$ (x stands for time). It crosses zero at $x \\approx ${sf(t)}$ and peaks at $y \\approx ${sf(ymax)}$.`),
      ],
    };
  }
  function angledSplit() {
    const { c, th, vs, vix, viy } = aGiven();
    const tup = -viy / AY, t = 2 * tup;
    return {
      title: "Split and symmetry",
      diagram: DIAG.launch({ v: vs, th }),
      intro: `${c.s} at ${vs} m/s, ${th}° above the horizontal, and it lands at the same height it started. Derive an expression for each quantity first, then solve.`,
      parts: [
        num("Horizontal part of the launch velocity", "v_{ix}", U.ms, vix),
        num("Vertical part of the launch velocity", "v_{iy}", U.ms, viy),
        num("Time to reach the top", "t_{\\text{top}}", U.s, tup),
        num("Total time in the air", "t", U.s, t),
      ],
      steps: [
        vecFig(th, vs),
        S.part(0, "Horizontal part"),
        S.lines([`v_{ix} = v_i\\cos\\theta`, `v_{ix} = (${vs})\\cos ${th}^\\circ`, `v_{ix} = ${q(vix, U.ms)}`]),
        S.part(1, "Vertical part"),
        S.lines([`v_{iy} = v_i\\sin\\theta`, `v_{iy} = (${vs})\\sin ${th}^\\circ`, `v_{iy} = ${q(viy, U.ms)}`]),
        S.part(2, "Time to the top"),
        S.say("At the top the vertical velocity is zero, $v_{fy} = 0$. Use the y-world velocity equation:"),
        S.lines([`v_{fy} = a_y t + v_{iy}`, `0 = (-9.8)t_{\\text{top}} + ${sf(viy)}`, `t_{\\text{top}} = \\dfrac{${sf(viy)}}{9.8}`, `t_{\\text{top}} = ${q(tup, U.s)}`]),
        S.part(3, "Total time"),
        S.say("On level ground the way down takes as long as the way up."),
        S.lines([`t = 2t_{\\text{top}}`, `t = 2(${sf(tup)})`, `t = ${q(t, U.s)}`]),
      ],
    };
  }
  function cliffAngled() {
    const c = pick([
      { s: "Mr. Lehman's launcher fires a ball from the edge of a cliff", v: [12, 25, 1], th: [20, 45], h: [10, 40, 1], end: "the beach below" },
      { s: "Mr. Jantz throws a water balloon from a balcony", v: [8, 14, 1], th: [20, 45], h: [6, 12, 1], end: "the ground" },
      { s: "Mr. Vincenzo throws a ball from the top of the bleachers", v: [10, 18, 1], th: [25, 50], h: [5, 12, 1], end: "the floor" },
    ]);
    // Riley 12-07 (variety): sometimes aimed below the horizontal
    const below = chance(0.4);
    const v = rnd(c.v[0], c.v[1], c.v[2]), th = below ? rnd(10, 35, 0) : rnd(c.th[0], c.th[1], 0), h = rnd(c.h[0], c.h[1], c.h[2]);
    const vs = g3(v), hs = g3(h), sth = below ? -th : th;
    const vix = v * Math.cos(th * D2R), viy = v * Math.sin(sth * D2R);
    const A = 0.5 * AY, B = viy, C = h; // 0 = A t² + B t + C
    const disc = B * B - 4 * A * C;
    const r1 = (-B + Math.sqrt(disc)) / (2 * A), r2 = (-B - Math.sqrt(disc)) / (2 * A);
    const t = Math.max(r1, r2), tneg = Math.min(r1, r2);
    const x = vix * t, vfy = AY * t + viy, sp = Math.hypot(vix, vfy), ang = Math.atan(-vfy / vix) / D2R;
    return {
      title: "Angled launch from a height",
      diagram: DIAG.launch({ h, hl: hs, v: vs, th: sth }),
      intro: `${c.s} at ${vs} m/s, ${th}° ${below ? "below" : "above"} the horizontal. The launch point is ${hs} m above ${c.end}. Derive an expression for each quantity first, then solve.`,
      parts: [
        num("Time in the air", "t", U.s, t),
        num("Horizontal distance to where it lands", "x_f", U.m, x),
        num("Speed just before it lands", "v_f", U.ms, sp),
        num("Angle below the horizontal at impact", "\\theta", U.deg, ang, { abs: 0.6 }),
      ],
      steps: [
        S.setup([
          ["Set up", `Origin on ${c.end.replace(/ below$/, "")} below the launch point, up and forward are +.${below ? " Aimed below the horizontal, so $v_{iy}$ is negative." : ""}`],
          ["Split, then fill the table", vecFig(sth, vs) + splitLines(vs, th, vix, viy, below) + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", q(vix, U.ms), "q"], ["v_{fx}", q(vix, U.ms), "a"], ["a_x", "0", "a"]],
            [["y_i", qg(hs, U.m), "q"], ["y_f", "0", "q"], ["v_{iy}", q(viy, U.ms), "q"], ["v_{fy}", "?", ""], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", "g"])],
          ["Plan", "Which world has three knowns? The y-world ($y_i$, $y_f$, $v_{iy}$), so it gives $t$. Then the x-world gives $x_f$, and the y-world velocity equation gives $v_{fy}$."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(0, "Time in the air"),
        S.say("Start from the y-world position equation. $v_{iy} \\neq 0$ and $y_f \\neq y_i$, so this is a quadratic:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = -4.9t^2 ${pm(viy)}t + ${hs}`]),
        S.say(`Quadratic formula with $a = -4.9$, $b = ${sf(viy)}$, $c = ${hs}$:`),
        S.lines([`t = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}`, `t = \\dfrac{-(${sf(viy)}) \\pm \\sqrt{(${sf(viy)})^2 - 4(-4.9)(${hs})}}{2(-4.9)}`, `t = ${q(t, U.s)}`]),
        S.say(`The other root, $t = ${sf(tneg)}$ s, is before the launch, so throw it out.`),
        S.say(`<b>Or use Desmos:</b> graph $y = -4.9x^2 ${pm(viy)}x + ${hs}$ and click where it crosses $y = 0$ on the right: $x \\approx ${sf(t)}$. On a quiz, write the equation you typed, the point you clicked and what it means.`),
        S.part(1, "Horizontal distance"),
        S.say("Now $t$ is known. Use the x-world equation:"),
        S.lines([`x_f = v_{ix}t`, `x_f = (${sf(vix)})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
        S.part(2, "Speed just before it lands"),
        S.say("Use the y-world velocity equation, then put the parts together:"),
        S.lines([`v_{fy} = a_y t + v_{iy}`, `v_{fy} = (-9.8)(${sf(t)}) ${pm(viy)}`, `v_{fy} = ${q(vfy, U.ms)}`, `v_f = \\sqrt{v_{fx}^2 + v_{fy}^2}`, `v_f = \\sqrt{(${sf(vix)})^2 + (${sf(vfy)})^2}`, `v_f = ${q(sp, U.ms)}`]),
        S.part(3, "Angle at impact"),
        S.lines([`\\theta = \\tan^{-1}\\left(\\dfrac{|v_{fy}|}{v_{fx}}\\right)`, `\\theta = \\tan^{-1}\\left(\\dfrac{${sf(-vfy)}}{${sf(vix)}}\\right)`, `\\theta = ${q(ang, U.deg)}`]),
      ],
    };
  }
  function workBackward() {
    if (chance(0.5)) {
      const th = rnd(25, 60, 0), R = rnd(15, 60, 1), Rs = fx(R, 1);
      const s2 = 2 * Math.sin(th * D2R) * Math.cos(th * D2R);
      const v = Math.sqrt(G * R / s2), t = 2 * v * Math.sin(th * D2R) / G;
      const who = pick(["Mr. White wants to punt a football", "Mrs. Luksic wants to throw a softball", "A launcher in the Projectile Launch Project needs to send a ball"]);
      return {
        title: "Work backward: launch speed for a target",
        diagram: DIAG.launch({ th, vLabel: "v = ?", x: `${Rs} m` }),
        intro: `${who} ${Rs} m across level ground, launching at ${th}° above the horizontal. Calculate the launch speed needed. Derive an expression for each quantity first, then solve.`,
        parts: [num("Launch speed", "v_i", U.ms, v), num("Time in the air", "t", U.s, t)],
        steps: [
          S.setup([
            ["Set up", "Origin at the launch point, up and forward are +. Level ground, so $y_i = y_f = 0$."],
            ["Split, then fill the table", S.say("The launch speed is unknown, so split it in symbols:") + S.lines([`v_{ix} = v_i\\cos\\theta`, `v_{iy} = v_i\\sin\\theta`]) + xyTable(
              [["x_i", "0", "q"], ["x_f", qg(Rs, U.m), "q"], ["v_{ix}", "v_i\\cos\\theta", ""], ["a_x", "0", "a"]],
              [["y_i", "0", "q"], ["y_f", "0", "q"], ["v_{iy}", "v_i\\sin\\theta", ""], ["a_y", "-9.8" + U.ms2, "a"]],
              ["?", "g"])],
            ["Plan", "No world has three numbers. Both worlds share $t$ and $v_i$: get $t$ in terms of $v_i$ from the y-world, then put it into the x-world."],
            ["Kinematic equations", KIN()],
          ]),
          S.part(0, "Launch speed"),
          S.say("Start from the y-world position equation with $y_i = y_f = 0$:"),
          S.lines([`0 = \\tfrac{1}{2}a_y t^2 + v_{iy}t`, `t = \\dfrac{-2v_{iy}}{a_y}`, `t = \\dfrac{2v_i\\sin\\theta}{9.8}`]),
          S.say("Substitute that $t$ into the x-world equation:"),
          S.lines([`x_f = v_{ix}t`, `x_f = (v_i\\cos\\theta)\\left(\\dfrac{2v_i\\sin\\theta}{9.8}\\right)`, `x_f = \\dfrac{2v_i^2\\sin\\theta\\cos\\theta}{9.8}`, `v_i = \\sqrt{\\dfrac{9.8\\,x_f}{2\\sin\\theta\\cos\\theta}}`, `v_i = \\sqrt{\\dfrac{9.8(${Rs})}{2\\sin ${th}^\\circ\\cos ${th}^\\circ}}`, `v_i = ${q(v, U.ms)}`]),
          S.part(1, "Time in the air"),
          S.lines([`t = \\dfrac{2v_i\\sin\\theta}{9.8}`, `t = \\dfrac{2(${sf(v)})\\sin ${th}^\\circ}{9.8}`, `t = ${q(t, U.s)}`]),
          S.say("<b>Check:</b> doubling the distance needs $\\sqrt{2}$ times the speed, not twice."),
        ],
      };
    }
    const th = rnd(30, 70, 0), H = rnd(0.30, 1.20, 2), Hs = fx(H, 2);
    const viy = Math.sqrt(-2 * AY * H), v = viy / Math.sin(th * D2R), vix = v * Math.cos(th * D2R);
    const t = -2 * viy / AY, x = vix * t;
    return {
      title: "Work backward from the top",
      diagram: DIAG.launch({ th, vLabel: "v = ?" }),
      intro: `Phoebe leaps at ${th}° above the horizontal and reaches a maximum height of ${Hs} m above the ground. She lands at the height she started. Derive an expression for each quantity first, then solve.`,
      parts: [num("Vertical launch velocity", "v_{iy}", U.ms, viy), num("Launch speed", "v_i", U.ms, v), num("How far she travels horizontally", "x_f", U.m, x)],
      steps: [
        S.setup([
          ["Set up", "Origin at the take-off point, up and forward are +. Two tables: the trip up (take-off to the top), then the whole trip (take-off to landing)."],
          ["Split, then fill the tables", S.say("The launch speed is unknown, so the split waits until $v_{iy}$ is known. <b>Trip up</b> (take-off to the top):") + xyTable(
            [["x_i", "0", "q"], ["a_x", "0", "a"]],
            [["y_i", "0", "q"], ["y_f", qg(Hs, U.m) + "\\text{ (top)}", "q"], ["v_{iy}", "?", "g"], ["v_{fy}", "0 \\text{ (top)}", "a"], ["a_y", "-9.8" + U.ms2, "a"]],
            ["", ""], { key: false }) + S.say("<b>Whole trip</b> (take-off to landing). She lands at the height she started, so $y_f = 0$:") + xyTable(
            [["x_i", "0", "q"], ["x_f", "?", "g"], ["v_{ix}", "v_i\\cos\\theta", ""], ["a_x", "0", "a"]],
            [["y_i", "0", "q"], ["y_f", "0", "q"], ["v_{iy}", "\\text{from (a)}", ""], ["a_y", "-9.8" + U.ms2, "a"]],
            ["?", ""])],
          ["Plan", "Trip up: the y-world has three knowns ($y_i$, $y_f$, $v_{fy} = 0$ at the top), so the v² equation gives $v_{iy}$. The launch triangle gives $v_i$ and $v_{ix}$. Whole trip: the y-world gives $t$, then the x-world gives $x_f$."],
          ["Kinematic equations", KIN()],
        ]),
        S.part(0, "Vertical launch velocity"),
        S.say("Use the y-world v² equation for the trip up. At the top $v_{fy} = 0$:"),
        S.lines([`v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)`, `0 = v_{iy}^2 + 2a_y y_{max}`, `v_{iy} = \\sqrt{-2a_y y_{max}}`, `v_{iy} = \\sqrt{-2(-9.8)(${Hs})}`, `v_{iy} = ${q(viy, U.ms)}`]),
        S.part(1, "Launch speed"),
        S.say("$v_{iy}$ is the side opposite $\\theta$ in the launch triangle:"),
        S.lines([`v_{iy} = v_i\\sin\\theta`, `v_i = \\dfrac{v_{iy}}{\\sin\\theta}`, `v_i = \\dfrac{${sf(viy)}}{\\sin ${th}^\\circ}`, `v_i = ${q(v, U.ms)}`]),
        S.part(2, "Horizontal distance"),
        S.say("Split for $v_{ix}$:"),
        S.lines([`v_{ix} = v_i\\cos\\theta`, `v_{ix} = (${sf(v)})\\cos ${th}^\\circ = ${q(vix, U.ms)}`]),
        S.say("Use the whole-trip table. In the y-world $y_i = y_f = 0$, so the position equation gives the time in the air:"),
        S.lines([`y_f = \\tfrac{1}{2}a_y t^2 + v_{iy}t + y_i`, `0 = \\tfrac{1}{2}a_y t^2 + v_{iy}t`, `t = \\dfrac{-2v_{iy}}{a_y}`, `t = \\dfrac{-2(${sf(viy)})}{-9.8} = ${q(t, U.s)}`]),
        S.say("Now $t$ is known. Use the x-world equation:"),
        S.lines([`x_f = v_{ix}t`, `x_f = (${sf(vix)})(${sf(t)})`, `x_f = ${q(x, U.m)}`]),
      ],
    };
  }

  window.PRACTICE = {
    scalarVector: { name: "Vectors: Scalar or Vector", gen: scalarVector },
    perpWalk: { name: "Vectors: Add Perpendicular Vectors", gen: perpWalk },
    components: { name: "Vectors: Split into Components", gen: components },
    fromComponents: { name: "Vectors: Resultant from Components", gen: fromComponents },
    addComponents: { name: "Vectors: Add Two Vectors", gen: addComponents },
    multiLeg: { name: "Vectors: Add Several Displacements", gen: multiLeg },
    relVelPerp: { name: "Relative Velocity: River or Crosswind", gen: relVelPerp },
    relVelAngle: { name: "Relative Velocity: Aim Upstream", gen: relVelAngle },
    horizLaunch: { name: "Horizontal Launch: Time and Distance", gen: horizLaunch },
    horizBackward: { name: "Horizontal Launch: Launch Speed or Height", gen: horizBackward },
    marbleTable: { name: "Horizontal Launch: Marble off the Table", gen: marbleTable },
    velFlight: { name: "Horizontal Launch: Velocity at Impact", gen: velFlight },
    velFlightGeneral: { name: "Horizontal Launch: Velocity at Impact", gen: velFlightGeneral },
    angledSplit: { name: "Angled Launch: Split the Launch Velocity", gen: angledSplit },
    angledLevel: { name: "Angled Launch: Level Ground", gen: angledLevel },
    cliffAngled: { name: "Angled Launch: From a Height", gen: cliffAngled },
    workBackward: { name: "Angled Launch: Work Backward", gen: workBackward },
  };
  window.PRACTICE_UTIL = { sf, xyTable, varTable, pairTable, fullRows };
})();
