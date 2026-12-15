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
  const D = window.DIAG, sb = D.sub, S = window.SOL;
  const fig = (...figs) => `<div class="sfig">${figs.map(([svg, cap]) => `<figure>${svg}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`).join("")}</div>`;
  const deg = r => r * 180 / Math.PI;
  // ---------- step-by-step mode (Riley 12-09): FBD -> net force equations -> derived expression -> number ----------
  // A generator may return stepwise: [parts], shown one at a time; each step unlocks once the one before it is right.
  const NU = [1, 1, -2];
  const SV = {
    m: { n: "m", tex: "m", u: [1, 0, 0], lo: 2, hi: 40 }, g: { n: "g", tex: "g", u: [0, 1, -2], lo: 9.8, hi: 9.8 },
    th: { n: "θ", tex: "\\theta", u: [0, 0, 0], al: ["theta"], lo: 0.2, hi: 0.9 }, mu: { n: "μ_k", tex: "\\mu_k", u: [0, 0, 0], al: ["mu_k", "muk", "mu", "μk"], lo: 0.1, hi: 0.5 },
    FT: { n: "F_T", tex: "F_T", u: NU, al: ["FT", "T"], lo: 50, hi: 300 }, FP: { n: "F_P", tex: "F_P", u: NU, al: ["FP"], lo: 50, hi: 300 },
    FN: { n: "F_N", tex: "F_N", u: NU, al: ["FN", "N"], lo: 50, hi: 300 }, Fg: { n: "F_g", tex: "F_g", u: NU, al: ["Fg", "W"], lo: 50, hi: 300 },
    Fkf: { n: "F_kf", tex: "F_{kf}", u: NU, al: ["Fkf", "F_k", "Fk", "f_k", "fk"], lo: 10, hi: 100 },
  };
  const sx = (ask, sym, tex, vars, f, u, traps = []) => ({ type: "expr", ask, sym, tex, vars, f, u, traps, hint: "Not quite. Check your free-body diagram and your signs." });
  const stepFbd = (obj, forces) => ({ type: "fbd", step: "Free-body diagram", ask: `Draw the free-body diagram for ${obj}`, forces, palette: Object.keys(FLBL), labels: FLBL });
  // Mistake-specific hints (js/hints.js): [the value a common mistake gives, what to check]
  const T = {
    rad: "Is your calculator in radian mode? Switch it to degrees.",
    swap: "Your sin and cos look swapped. The component across from the angle uses $\\sin\\theta$; the one next to it uses $\\cos\\theta$. {{split}}",
    fricMg: "It looks like you used $\\mu_k mg$ for friction. Friction is $\\mu_k F_N$, and here $F_N$ is not $mg$.",
    noFric: "It looks like friction is missing from your x equation.",
    noSplit: "It looks like you used the whole force in the x direction. Only its horizontal component ($F\\cos\\theta$) speeds it up.",
  };

  // ---------- 3.1 balanced forces: normal force (Riley 12-08: more variety) ----------
  const PUSH = [
    { who: "Mr. Jantz", obj: "a box of lab supplies", dir: "down", verb: "pushes down on" },
    { who: "Mrs. Codding", obj: "a crate of chemistry glassware", dir: "down", verb: "presses down on" },
    { who: "Mr. Graham", obj: "a bag of footballs", dir: "up", verb: "pulls up on" },
    { who: "Mrs. McCarthy", obj: "a model bridge", dir: "up", verb: "lifts up on" },
    { who: "Mr. Madigan", obj: "a stack of math books", dir: "down", verb: "leans on" },
    { who: "Mr. Peck", obj: "a bag of dog food", dir: "up", verb: "tugs up on" },
  ];
  const fbdNote = "Free-body diagram (up is +)";
  // Variant 1: hand pushes straight down or pulls straight up.
  function nfHand() {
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
        S.setup([
          ["Set up", fig([D.fbd([[90, c.dir === "down" ? 80 : 45, sb("F", "N"), false, -7], [270, 60, sb("F", "g"), false, -7], c.dir === "down" ? [270, 40, sb("F", "hand"), false, 7] : [90, 40, sb("F", "hand"), false, 7]], { note: fbdNote })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_y &= F_N - F_g ${c.dir === "down" ? "-" : "+"} F_{\\text{hand}} = 0 ${S.bal("at rest")}`])],
          ["Plan", `$F_g$ is the object's weight, from its mass. Then the y equation gives $F_N$.`],
        ]),
        S.part(0, "Weight"),
        S.lines([`F_g &= mg`, `F_g &= (${m})(9.8) = ${q(mg, U.N)}`]),
        S.part(1, "Normal force"),
        S.say("Start from the y equation. Solve for $F_N$:"),
        S.lines([`F_N - F_g ${c.dir === "down" ? "-" : "+"} F_{\\text{hand}} &= 0`, `F_N &= mg ${sign} F_{\\text{hand}}`, `F_N &= ${sf(mg)} ${sign} ${F} = ${q(FN, U.N)}`]),
        S.say(`Check: pushing ${c.dir} makes the table push ${c.dir === "down" ? "harder" : "less"}, so $F_N$ is ${c.dir === "down" ? "more" : "less"} than $mg$.`),
      ],
    };
  }
  // Variant 2: work backward from the scale reading to the hand force.
  function nfScale() {
    const c = pick(PUSH), m = rnd(3, 15), mg = m * G;
    const F = c.dir === "down" ? rnd(10, 60) : rnd(5, Math.floor(mg * 0.7));
    const FN = c.dir === "down" ? mg + F : mg - F, FNr = +sf(FN);
    const Fh = c.dir === "down" ? FNr - mg : mg - FNr;
    return {
      title: "Balanced forces: what is the hand doing?",
      intro: `${c.obj[0].toUpperCase() + c.obj.slice(1)} (mass $m = ${m}\\text{ kg}$) sits at rest on a bathroom scale. ${c.who} ${c.verb} it, and the scale reads $F_N = ${FNr}\\text{ N}$. ${DERIVE}`,
      parts: [choice("Direction of the hand's force", ["up", "down"], c.dir === "up" ? 0 : 1), num("Size of the hand's force", "F_{\\text{hand}}", U.N, Fh)],
      diagram: D.normal({ m, scale: true }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[90, c.dir === "down" ? 80 : 45, sb("F", "N"), false, -7], [270, 60, sb("F", "g"), false, -7], c.dir === "down" ? [270, 40, sb("F", "hand"), false, 7] : [90, 40, sb("F", "hand"), false, 7]], { note: fbdNote })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_y &= F_N - F_g ${c.dir === "down" ? "-" : "+"} F_{\\text{hand}} = 0 ${S.bal("at rest")}`])],
          ["Plan", `Compare the scale reading ($F_N$) with the weight to get the direction, then solve the y equation for $F_{\\text{hand}}$.`],
        ]),
        S.part(0, "Direction of the hand's force"),
        S.lines([`F_g &= mg = (${m})(9.8) = ${q(mg, U.N)}`]),
        S.say(`The scale reads ${c.dir === "down" ? "more" : "less"} than the weight, so the hand pushes <b>${c.dir}</b>.`),
        S.part(1, "Size of the hand's force"),
        S.say("Start from the y equation. Solve for $F_{\\text{hand}}$:"),
        S.lines([`F_N - F_g ${c.dir === "down" ? "-" : "+"} F_{\\text{hand}} &= 0`, `F_{\\text{hand}} &= ${c.dir === "down" ? "F_N - mg" : "mg - F_N"}`, `F_{\\text{hand}} &= ${c.dir === "down" ? `${FNr} - ${sf(mg)}` : `${sf(mg)} - ${FNr}`} = ${q(Fh, U.N)}`]),
      ],
    };
  }
  // Variant 3: one object stacked on another.
  const STACK = [
    ["Mr. Madigan's baseball glove", "a box of baseballs"], ["Mrs. Codding's knitting bag", "a storage bin"],
    ["Mrs. McCarthy's sketchbook", "a crate of art supplies"], ["a bag of Phoebe's treats", "a box of dog toys"],
  ];
  function nfStack() {
    const [top, bot] = pick(STACK), m1 = rnd(1, 4, 1), m2 = rnd(5, 20), g1 = m1 * G, g2 = m2 * G;
    return {
      title: "Balanced forces: a stack",
      intro: `${top[0].toUpperCase() + top.slice(1)} (mass $m_1 = ${m1}\\text{ kg}$) sits on top of ${bot} (mass $m_2 = ${m2}\\text{ kg}$), and both sit at rest on the floor. ${DERIVE}`,
      parts: [num("Normal force from the box on the top object", "F_{N1}", U.N, g1), num("Normal force from the floor on the bottom box", "F_{N2}", U.N, g1 + g2)],
      diagram: D.normal({ m: m2, m2: m1 }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[90, 50, sb("F", "N1")], [270, 50, sb("F", "g1")]], { note: "Top object (up is +)" }), D.fbd([[90, 80, sb("F", "N2")], [270, 50, sb("F", "g2"), false, -7], [270, 30, sb("F", "N1") + " (top pushes down)", false, 7]], { note: "Bottom box" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\text{Top: } \\Sigma F_y &= F_{N1} - m_1 g = 0 ${S.bal("at rest")}`, `\\text{Bottom: } \\Sigma F_y &= F_{N2} - m_2 g - F_{N1} = 0 ${S.bal("at rest")}`])],
          ["Plan", `Top object first: it gives $F_{N1}$. The top object pushes down on the box with that same force (third law), so then the bottom equation gives $F_{N2}$.`],
        ]),
        S.part(0, "Normal force on the top object"),
        S.say("Start from the top object's y equation:"),
        S.lines([`F_{N1} - m_1 g &= 0`, `F_{N1} &= m_1 g`, `F_{N1} &= (${m1})(9.8) = ${q(g1, U.N)}`]),
        S.part(1, "Normal force from the floor"),
        S.say("Start from the bottom box's y equation. Substitute $F_{N1} = m_1 g$:"),
        S.lines([`F_{N2} - m_2 g - F_{N1} &= 0`, `F_{N2} &= m_2 g + m_1 g`, `F_{N2} &= (${m2} + ${m1})(9.8) = ${q(g1 + g2, U.N)}`]),
        S.say("Check: the floor holds up everything above it, so $F_{N2}$ equals the weight of both."),
      ],
    };
  }
  // Variant 4: push down at an angle or pull up at an angle, at rest.
  const NANG = [
    { who: "Mr. Jantz", obj: "a cart of lab equipment", push: true }, { who: "Mrs. Gordon", obj: "a heavy gym bag", push: false },
    { who: "Mr. White", obj: "a tackling sled", push: true }, { who: "Mrs. Codding", obj: "a crate of dog food", push: false },
  ];
  function nfAngle() {
    const c = pick(NANG), m = rnd(10, 40), mg = m * G, th = pick([20, 25, 30, 35, 40, 45]);
    const F = rnd(30, Math.min(150, Math.floor(c.push ? 150 : mg * 0.8 / Math.sin(th * D2R))));
    const Fy = F * Math.sin(th * D2R), FN = c.push ? mg + Fy : mg - Fy, sign = c.push ? "+" : "-";
    const Fs = c.push ? "F_P" : "F_T";
    return {
      title: "Balanced forces: an angled force",
      intro: `${c.who} ${c.push ? "pushes" : "pulls"} on ${c.obj} (mass $m = ${m}\\text{ kg}$) with a force $${Fs} = ${F}\\text{ N}$ at $${th}^\\circ$ ${c.push ? "below" : "above"} the horizontal. Static friction keeps it at rest on the level floor. ${DERIVE}`,
      parts: [num(`Vertical component of ${c.push ? "the push" : "the pull"}`, `${Fs}\\sin\\theta`, U.N, Fy), num("Normal force from the floor", "F_N", U.N, FN)],
      diagram: D.pull({ m, F, th, mu: "?", push: c.push }).replace(/<text[^>]*><tspan font-style="italic">μ<\/tspan>.*?<\/text>/, ""),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[c.push ? -th : th, 80, c.push ? sb("F", "P") : sb("F", "T")], [c.push ? 270 : 90, 80 * Math.sin(th * D2R), `${c.push ? sb("F", "P") : sb("F", "T")} sin θ`, true, 7], [180, 50, sb("F", "sf")], [90, c.push ? 80 : 45, sb("F", "N"), false, -7], [270, 60, sb("F", "g"), false, -7]], { note: "Dashed: the vertical component (up is +)" })])],
          ["Split", `$${Fs}$ is angled. $${Fs.slice(0, 2)}{${Fs.slice(2)}y}$ is across from the ${th}° angle, so $${Fs.slice(0, 2)}{${Fs.slice(2)}y} = ${Fs}\\sin\\theta$ (${c.push ? "down" : "up"}). $${Fs.slice(0, 2)}{${Fs.slice(2)}x} = ${Fs}\\cos\\theta$ is next to it.`],
          ["Net force equations", S.lines([`\\Sigma F_y &= F_N - mg ${c.push ? "-" : "+"} ${Fs}\\sin\\theta = 0 ${S.bal("at rest")}`, `\\Sigma F_x &= ${Fs}\\cos\\theta - F_{sf} = 0 ${S.bal("at rest")}`])],
          ["Plan", `The component comes from the split. Then the y equation gives $F_N$.`],
        ]),
        S.part(0, "Vertical component"),
        S.lines([`${Fs}\\sin\\theta &= (${F})\\sin ${th}^\\circ = ${q(Fy, U.N)}`]),
        S.part(1, "Normal force"),
        S.say("Start from the y equation. Solve for $F_N$:"),
        S.lines([`F_N - mg ${c.push ? "-" : "+"} ${Fs}\\sin\\theta &= 0`, `F_N &= mg ${sign} ${Fs}\\sin\\theta`, `F_N &= (${m})(9.8) ${sign} ${sf(Fy)} = ${q(FN, U.N)}`]),
        S.say(`Check: ${c.push ? "pushing down at an angle presses it into the floor, so $F_N > mg$." : "pulling up at an angle lifts some of the weight, so $F_N < mg$."}`),
      ],
    };
  }
  // Variant 5: a book pressed against a wall.
  function nfWall() {
    const who = pick(["Mr. Jantz", "Mrs. Kraus", "Mr. Vincenzo", "Mrs. Luksic"]), m = rnd(0.5, 2.5, 1), F = rnd(15, 60), mg = m * G;
    return {
      title: "Balanced forces: pressed against a wall",
      intro: `${who} presses a book (mass $m = ${m}\\text{ kg}$) against a wall with a horizontal push $F_P = ${F}\\text{ N}$. The book does not slide. ${DERIVE}`,
      parts: [num("Normal force from the wall on the book", "F_N", U.N, F), num("Static friction force from the wall on the book", "F_{sf}", U.N, mg)],
      diagram: D.normal({ m, F, wall: true }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[0, 60, sb("F", "P")], [180, 60, sb("F", "N")], [90, 50, sb("F", "sf")], [270, 50, sb("F", "g")]], { note: "+x toward the wall, up is +" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_P - F_N = 0 ${S.bal("at rest")}`, `\\Sigma F_y &= F_{sf} - mg = 0 ${S.bal("at rest")}`])],
          ["Plan", `The x equation gives $F_N$. The y equation gives $F_{sf}$: static friction is what keeps the book from sliding down.`],
        ]),
        S.part(0, "Normal force from the wall"),
        S.say("Start from the x equation:"),
        S.lines([`F_P - F_N &= 0`, `F_N &= F_P = ${q(F, U.N)}`]),
        S.part(1, "Static friction"),
        S.say("Start from the y equation:"),
        S.lines([`F_{sf} - mg &= 0`, `F_{sf} &= mg`, `F_{sf} &= (${m})(9.8) = ${q(mg, U.N)}`]),
        S.say("Check: the normal force is horizontal here. It is perpendicular to the surface, not always up."),
      ],
    };
  }
  const normalForce = () => pick([nfHand, nfHand, nfScale, nfStack, nfAngle, nfWall])();

  // ---------- 3.1 draw the free-body diagram (interactive; Riley 12-08) ----------
  // Directions in degrees: 0 right, 90 up, 180 left, 270 down, 45 up-right, ...
  const FBDS = [
    ["A book sits at rest on a table.", "the book", { Fg: 270, FN: 90 }, "zero"],
    ["Mr. Jantz pushes a box to the right across a rough floor at a constant speed. His push is horizontal.", "the box", { FP: 0, Fkf: 180, FN: 90, Fg: 270 }, "zero"],
    ["A lamp hangs at rest from a cord.", "the lamp", { FT: 90, Fg: 270 }, "zero"],
    ["Mrs. Codding pulls a wagon to the right with a rope angled up and to the right. The wagon moves at a constant speed on a rough sidewalk.", "the wagon", { FT: 45, Fkf: 180, FN: 90, Fg: 270 }, "zero"],
    ["Mr. Vincenzo's basketball is in the air, still moving up after his shot. Ignore air resistance.", "the basketball", { Fg: 270 }, "down"],
    ["Ivy slides to the right across the kitchen floor, slowing down. Nothing is pushing her.", "Ivy", { Fkf: 180, FN: 90, Fg: 270 }, "left"],
    ["Mrs. Kraus stands still in an elevator that moves up at a constant speed.", "Mrs. Kraus", { FN: 90, Fg: 270 }, "zero"],
    ["A skydiver falls straight down at a constant speed.", "the skydiver", { Fair: 90, Fg: 270 }, "zero"],
    ["Mr. Graham pushes to the right on a heavy crate, but it does not move. His push is horizontal.", "the crate", { FP: 0, Fsf: 180, FN: 90, Fg: 270 }, "zero"],
    ["A string pulls a lab cart to the right along a level, frictionless track. The cart speeds up.", "the cart", { FT: 0, FN: 90, Fg: 270 }, "right"],
    ["A hockey puck slides to the right across frictionless ice.", "the puck", { FN: 90, Fg: 270 }, "zero"],
    ["Mr. White pushes down and to the right on a tackling sled's handle. The sled slides to the right at a constant speed on rough turf.", "the sled", { FP: -45, Fkf: 180, FN: 90, Fg: 270 }, "zero"],
    ["Mrs. Luksic's softball is falling straight down. Air resistance is not small.", "the softball", { Fair: 90, Fg: 270 }, "down"],
    ["Phoebe pulls on her leash, to the left. Mr. Jantz holds the other end, and Phoebe stays in place on the grass.", "Phoebe", { FT: 0, Fsf: 180, FN: 90, Fg: 270 }, "zero"],
  ];
  const FWHO = { Fg: "Earth pulls down (gravity)", FN: "the surface pushes, perpendicular to it", FT: "the rope, string or cord pulls", FP: "a hand pushes", Fkf: "kinetic friction from the surface, opposite the sliding", Fsf: "static friction from the surface, opposite the way it would slide", Fair: "air resistance, opposite the motion" };
  const FLBL = { Fg: ["F", "g"], FN: ["F", "N"], FT: ["F", "T"], FP: ["F", "P"], Fkf: ["F", "kf"], Fsf: ["F", "sf"], Fair: ["F", "air"] };
  const dirWord = a => ({ 0: "right", 45: "up and to the right", 90: "up", 135: "up and to the left", 180: "left", 225: "down and to the left", 270: "down", 315: "down and to the right" })[(a + 360) % 360];
  function drawFBD() {
    const [text, obj, forces, net] = pick(FBDS);
    const nets = ["zero (balanced forces)", "up", "down", "left", "right"];
    const ans = Object.fromEntries(Object.entries(forces).map(([k, a]) => [k, (a + 360) % 360]));
    return {
      title: "Draw the free-body diagram",
      intro: `${text} Draw the free-body diagram for ${obj}: pick a force, then click the direction it points.`,
      parts: [
        { type: "fbd", ask: `Free-body diagram for ${obj}`, forces: ans, palette: Object.keys(FLBL), labels: FLBL },
        choice(`Net force on ${obj}`, nets, net === "zero" ? 0 : nets.indexOf(net)),
      ],
      steps: [
        fig([D.fbd(Object.entries(ans).map(([k, a]) => [a, k === "FT" && a === 45 ? 70 : 60, sb(...FLBL[k])]), { note: `Free-body diagram: ${obj}` })]),
        `<b>Forces on ${obj}:</b>`,
        `<ul>${Object.entries(ans).map(([k, a]) => `<li>$${FLBL[k][0]}_{${FLBL[k][1]}}$, ${dirWord(a)}: ${FWHO[k]}.</li>`).join("")}</ul>`,
        `<b>Only real pushes and pulls.</b> Each force needs something exerting it. There is no "force of motion": an object can keep moving with no forward force (first law).`,
        net === "zero" ? `<b>Net force.</b> ${/constant speed|at rest|still|not move|stays/.test(text) ? "It is at rest or moving at a constant speed" : "Its velocity is not changing"}, so the forces are balanced: net force is zero.`
          : `<b>Net force.</b> ${obj[0].toUpperCase() + obj.slice(1)} ${net === "down" ? "speeds up going down" : net === "right" ? "speeds up to the right" : "slows down while moving right"}, so the net force points <b>${net}</b>.`,
      ],
    };
  }

  // ---------- 3.1 third-law pairs (concept) ----------
  // [force, its pair, choices, why each choice is right or wrong (Riley 12-09: concept questions explain every choice)]
  const SAME = obj => `That force also acts on ${obj}. A third-law pair acts on two different objects.`;
  const PAIRS = [
    ["Earth pulls down on Phoebe", "Phoebe pulls up on Earth", ["The floor pushes up on Phoebe", "Phoebe pulls up on Earth", "Phoebe pushes down on the floor", "Ivy pulls up on Phoebe"],
      [SAME("Phoebe") + " It balances her weight, but it is not its pair.", "Swap the objects: Earth on Phoebe becomes Phoebe on Earth, same type (gravity), opposite direction.", "That is a contact force between Phoebe and the floor. The pair of a gravity force is also gravity.", SAME("Phoebe") + " Ivy isn't part of this interaction."]],
    ["Mrs. Luksic's bat pushes forward on the softball", "The softball pushes backward on the bat", ["The softball pushes backward on the bat", "Earth pulls down on the softball", "The bat pushes forward on Mrs. Luksic", "Air pushes backward on the softball"],
      ["Swap the objects: bat on ball becomes ball on bat, same size, opposite direction.", SAME("the softball") + " Gravity is a different type of force.", "The objects aren't just swapped: Mrs. Luksic was not one of the two objects (bat and ball).", SAME("the softball") + " Air resistance is a different interaction."]],
    ["The floor pushes up on Mrs. Kraus", "Mrs. Kraus pushes down on the floor", ["Earth pulls down on Mrs. Kraus", "Mrs. Kraus pulls up on Earth", "Mrs. Kraus pushes down on the floor", "The floor pushes up on Earth"],
      [SAME("Mrs. Kraus") + " It balances the normal force when she stands still, but it is not its pair.", "That is the pair of her weight (gravity), not of the floor's push.", "Swap the objects: floor on Mrs. Kraus becomes Mrs. Kraus on floor, same type (contact push), opposite direction.", "Mrs. Kraus has to be one of the two objects. This force doesn't involve her."]],
    ["The rope pulls forward on Ivy's sled", "The sled pulls backward on the rope", ["Friction pushes backward on the sled", "The sled pulls backward on the rope", "Earth pulls down on the sled", "The snow pushes up on the sled"],
      [SAME("the sled") + " It points the opposite way, but forces on the same object are never a pair.", "Swap the objects: rope on sled becomes sled on rope, same size, opposite direction.", SAME("the sled") + " Gravity is a different interaction.", SAME("the sled") + " That is the normal force from the snow."]],
    ["Mr. White's hand pushes on the wall", "The wall pushes back on Mr. White's hand", ["Friction pushes on Mr. White's shoes", "The wall pushes back on Mr. White's hand", "Earth pulls down on the wall", "The floor pushes up on Mr. White"],
      ["The floor and his shoes are a different interaction. The pair has to be between the hand and the wall.", "Swap the objects: hand on wall becomes wall on hand, same type (contact push), opposite direction.", SAME("the wall") + " Gravity is a different interaction.", "That interaction is between the floor and Mr. White, not the hand and the wall."]],
  ];
  function thirdLaw() {
    const items = [...PAIRS].sort(() => Math.random() - 0.5).slice(0, 3);
    return {
      title: "Newton's third law pairs",
      intro: "For each force, pick its third-law pair. Swap the objects: “A on B” becomes “B on A.”",
      parts: items.map(([f, p, opts, why]) => ({ ...choice(f, opts, opts.indexOf(p)), why })),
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
        S.setup([
          ["Set up", fig([D.fbd([[0, 50, sb("F", "T")], [180, 50, sb("F", "kf")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "+x = direction of the pull, up is +" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_T - F_{kf} = 0 ${S.bal("constant speed")}`, `\\Sigma F_y &= F_N - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", `Friction depends on $F_N$, so calculate $F_N$ first (y equation). Then $F_{kf} = \\mu_k F_N$. Then the x equation gives $F_T$.`],
        ]),
        S.part(0, "Normal force"),
        S.say("Start from the y equation:"),
        S.lines([`F_N - mg &= 0`, `F_N &= mg`, `F_N &= (${m})(9.8) = ${q(m * G, U.N)}`]),
        S.part(1, "Kinetic friction"),
        S.say("Substitute $F_N = mg$:"),
        S.lines([`F_{kf} &= \\mu_k F_N`, `F_{kf} &= \\mu_k mg`, `F_{kf} &= (${mu})(${sf(m * G)}) = ${q(fk, U.N)}`]),
        S.part(2, "Pulling force"),
        S.say("Start from the x equation. Substitute $F_{kf} = \\mu_k mg$:"),
        S.lines([`F_T - F_{kf} &= 0`, `F_T &= \\mu_k mg`, `F_T &= ${q(fk, U.N)}`]),
        S.say("Check: constant speed does not mean no force. You still have to pull as hard as friction pushes back."),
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
      parts: [num("Normal force on the object", "F_N", U.N, m * G), num("Kinetic friction force", "F_{kf}", U.N, fk, { traps: [[mu * m, "Friction is $\\mu_k F_N$, and $F_N$ is in newtons: use $mg$, not $m$."]] }),
        num("Acceleration", "a", U.ms2, a, { traps: [[F / m, T.noFric], [(F - mu * m) / m, "Friction is $\\mu_k mg$ (newtons), not $\\mu_k m$."], [F - fk, "Divide the net force by the mass: $a = \\dfrac{F_{net}}{m}$."]] })],
      diagram: D.pull({ m, F, mu }),
      stepwise: [
        stepFbd("the object", { FT: 0, Fkf: 180, FN: 90, Fg: 270 }),
        { ...sx("Net force equation in the x direction (+x = direction of the pull)", "\\Sigma F_x", "F_T - F_{kf}", [SV.FT, SV.Fkf], x => x.F_T - x.F_kf, NU, [[x => x.F_T, T.noFric], [x => x.F_T + x.F_kf, "Friction points opposite the motion, so it subtracts."]]), step: "Net force equations" },
        sx("Net force equation in the y direction (up is +)", "\\Sigma F_y", "F_N - F_g", [SV.FN, SV.Fg], x => x.F_N - x.F_g, NU),
        { ...sx("Derive an expression for the acceleration in terms of $F_T$, $\\mu_k$, $m$, and $g$", "a", "\\dfrac{F_T - \\mu_k mg}{m}", [SV.FT, SV.mu, SV.m, SV.g], x => (x.F_T - x["μ_k"] * x.m * x.g) / x.m, [0, 1, -2],
          [[x => (x.F_T - x["μ_k"] * x.m) / x.m, "Friction is $\\mu_k F_N$, and $F_N = mg$ here (newtons, not kilograms)."], [x => x.F_T / x.m, T.noFric]]), step: "Derive" },
        { ...num("Solve for the acceleration", "a", U.ms2, a, { traps: [[F / m, T.noFric], [F - fk, "Divide the net force by the mass."]] }), step: "Solve" },
      ],
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[0, 75, sb("F", "T")], [180, 45, sb("F", "kf")], [90, 60, sb("F", "N")], [270, 60, sb("F", "g")]], { note: "+x = direction of the pull, up is +" })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_T - F_{kf} = ma`, `\\Sigma F_y &= F_N - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", `Friction depends on $F_N$, so calculate $F_N$ first (y equation). Then $F_{kf} = \\mu_k F_N$. Then the x equation gives $a$.`],
        ]),
        S.part(0, "Normal force"),
        S.say("Start from the y equation:"),
        S.lines([`F_N - mg &= 0`, `F_N &= mg`, `F_N &= (${m})(9.8) = ${q(m * G, U.N)}`]),
        S.part(1, "Kinetic friction"),
        S.say("Substitute $F_N = mg$:"),
        S.lines([`F_{kf} &= \\mu_k F_N`, `F_{kf} &= \\mu_k mg`, `F_{kf} &= (${mu})(${sf(m * G)}) = ${q(fk, U.N)}`]),
        S.part(2, "Acceleration"),
        S.say("Start from the x equation. Substitute $F_{kf} = \\mu_k mg$:"),
        S.lines([`F_T - \\mu_k mg &= ma`, `a &= \\dfrac{F_T - \\mu_k mg}{m}`, `a &= \\dfrac{${F} - ${sf(fk)}}{${m}} = ${q(a, U.ms2)}`]),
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
    do { F = rnd(80, 300); FN = m * G + sg * F * sn; a = (F * c - mu * FN) / m; n++; } while ((FN <= 0.25 * m * G || a <= 0.2 || a > 6) && n < 500);
    const Fsub = `F<tspan baseline-shift="sub" font-size="9">${push ? "P" : "T"}</tspan>`;
    const Fs = push ? "F_P" : "F_T";
    return {
      title: push ? "Second law: pushing at an angle" : "Second law: pulling at an angle",
      intro: push
        ? `${s} (mass $m = ${m}\\text{ kg}$) across a level floor. The push is $F_P = ${F}\\text{ N}$, directed $\\theta = ${th}^\\circ$ below the horizontal, and $\\mu_k = ${mu}$. ${DERIVE}`
        : `${s} (mass $m = ${m}\\text{ kg}$) across a level floor with a rope at $\\theta = ${th}^\\circ$ above the horizontal. The tension in the rope is $F_T = ${F}\\text{ N}$ and $\\mu_k = ${mu}$. ${DERIVE}`,
      parts: [num("Normal force on the object", "F_N", U.N, FN, { traps: [[m * G, `Your $F_N$ equals $mg$. The ${push ? "push" : "rope"} has a vertical component that changes $F_N$.`],
          [m * G - sg * F * sn, push ? "Check the direction: pushing below the horizontal presses the object into the floor, so $F_N$ goes up." : "Check the direction: pulling above the horizontal lifts some of the weight, so $F_N$ goes down."],
          [m * G + sg * F * c, T.swap], [m * G + sg * F * Math.sin(th), T.rad]] }),
        num("Acceleration", "a", U.ms2, a, { traps: [[(F * c - mu * m * G) / m, T.fricMg], [F * c / m, T.noFric], [(F - mu * FN) / m, T.noSplit],
          [(F * sn - mu * (m * G + sg * F * c)) / m, T.swap], [(F * Math.cos(th) - mu * (m * G + sg * F * Math.sin(th))) / m, T.rad]] })],
      diagram: D.pull({ m, F, th, mu, push }),
      stepwise: (() => { const FV = push ? SV.FP : SV.FT, fs = FV.n, sgn = push ? "-" : "+";
        return [
        stepFbd("the object", push ? { FP: 315, Fkf: 180, FN: 90, Fg: 270 } : { FT: 45, Fkf: 180, FN: 90, Fg: 270 }),
        { ...sx("Net force equation in the x direction (+x = forward)", "\\Sigma F_x", `${FV.tex}\\cos\\theta - F_{kf}`, [FV, SV.th, SV.Fkf], x => x[fs] * Math.cos(x["θ"]) - x.F_kf, NU,
            [[x => x[fs] - x.F_kf, T.noSplit], [x => x[fs] * Math.cos(x["θ"]), T.noFric]]), step: "Net force equations" },
        sx("Net force equation in the y direction (up is +)", "\\Sigma F_y", `F_N ${sgn} ${FV.tex}\\sin\\theta - F_g`, [SV.FN, FV, SV.th, SV.Fg], x => x.F_N + (push ? -1 : 1) * x[fs] * Math.sin(x["θ"]) - x.F_g, NU,
          [[x => x.F_N - x.F_g, `The ${push ? "push" : "rope"} has a vertical component, $${FV.tex}\\sin\\theta$. It belongs in the y equation.`], [x => x.F_N - (push ? -1 : 1) * x[fs] * Math.sin(x["θ"]) - x.F_g, push ? "The push points below the horizontal, so its vertical part points down (negative)." : "The rope pulls above the horizontal, so its vertical part points up (positive)."]]),
        { ...sx("Derive an expression for the normal force in terms of $" + FV.tex + "$, $\\theta$, $m$, and $g$", "F_N", `mg ${push ? "+" : "-"} ${FV.tex}\\sin\\theta`, [FV, SV.th, SV.m, SV.g], x => x.m * x.g + (push ? 1 : -1) * x[fs] * Math.sin(x["θ"]), NU,
            [[x => x.m * x.g, `$F_N$ is not $mg$ here: the ${push ? "push presses it into" : "rope lifts it off"} the floor.`]]), step: "Derive" },
        sx("Derive an expression for the acceleration in terms of $" + FV.tex + "$, $\\theta$, $\\mu_k$, $m$, and $g$", "a", `\\dfrac{${FV.tex}\\cos\\theta - \\mu_k(mg ${push ? "+" : "-"} ${FV.tex}\\sin\\theta)}{m}`, [FV, SV.th, SV.mu, SV.m, SV.g],
          x => (x[fs] * Math.cos(x["θ"]) - x["μ_k"] * (x.m * x.g + (push ? 1 : -1) * x[fs] * Math.sin(x["θ"]))) / x.m, [0, 1, -2],
          [[x => (x[fs] * Math.cos(x["θ"]) - x["μ_k"] * x.m * x.g) / x.m, T.fricMg]]),
        { ...num("Solve for the acceleration", "a", U.ms2, a, { traps: [[(F * c - mu * m * G) / m, T.fricMg], [F * c / m, T.noFric], [(F - mu * FN) / m, T.noSplit], [(F * Math.cos(th) - mu * (m * G + sg * F * Math.sin(th))) / m, T.rad]] }), step: "Solve" },
      ]; })(),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[push ? -th : th, 80, Fsub], [0, 80 * c, `${Fsub} cos θ`, true], [push ? 270 : 90, 80 * sn, `${Fsub} sin θ`, true, 7], [180, 40, sb("F", "kf")], [90, push ? 75 : 45, sb("F", "N"), false, -7], [270, 65, sb("F", "g"), false, push ? -7 : 0]], { note: `+x forward, up is +. Dashed: the components of ${Fsub}` })])],
          ["Split", `$${Fs.slice(0, 2)}{${Fs.slice(2)}x}$ is next to the ${th}° angle: $${Fs.slice(0, 2)}{${Fs.slice(2)}x} = ${Fs}\\cos\\theta$ (forward).<br>$${Fs.slice(0, 2)}{${Fs.slice(2)}y}$ is across from the ${th}° angle: $${Fs.slice(0, 2)}{${Fs.slice(2)}y} = ${Fs}\\sin\\theta$ (${push ? "down, into the floor" : "up"}).`],
          ["Net force equations", S.lines([`\\Sigma F_x &= ${Fs.slice(0, 2)}{${Fs.slice(2)}x} - F_{kf} = ma`, `\\Sigma F_y &= F_N ${push ? "-" : "+"} ${Fs.slice(0, 2)}{${Fs.slice(2)}y} - mg = 0 ${S.bal("no vertical acceleration")}`])],
          ["Plan", `Friction depends on $F_N$, so calculate $F_N$ first (y equation). Then substitute $F_{kf} = \\mu_k F_N$ into the x equation for $a$.`],
        ]),
        S.part(0, "Normal force"),
        S.say(`Start from the y equation. Substitute $${Fs.slice(0, 2)}{${Fs.slice(2)}y} = ${Fs}\\sin\\theta$:`),
        S.lines(push
          ? [`F_N - F_P\\sin\\theta - mg &= 0`, `F_N &= mg + F_P\\sin\\theta`, `F_N &= (${m})(9.8) + (${F})\\sin ${th}^\\circ = ${q(FN, U.N)}`]
          : [`F_N + F_T\\sin\\theta - mg &= 0`, `F_N &= mg - F_T\\sin\\theta`, `F_N &= (${m})(9.8) - (${F})\\sin ${th}^\\circ = ${q(FN, U.N)}`]),
        S.say(push ? "Check: pushing down at an angle presses it into the floor, so $F_N$ is more than $mg$." : "Check: pulling up at an angle lifts some weight off the floor, so $F_N$ is less than $mg$."),
        S.part(1, "Acceleration"),
        S.say(`Start from the x equation. Substitute $${Fs.slice(0, 2)}{${Fs.slice(2)}x} = ${Fs}\\cos\\theta$ and $F_{kf} = \\mu_k F_N$:`),
        S.lines([`${Fs}\\cos\\theta - \\mu_k F_N &= ma`, `a &= \\dfrac{${Fs}\\cos\\theta - \\mu_k F_N}{m}`, `a &= \\dfrac{(${F})\\cos ${th}^\\circ - (${mu})(${sf(FN)})}{${m}} = ${q(a, U.ms2)}`]),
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
        S.setup([
          ["Set up", fig([D.fbd([[90, a > 0 ? 80 : 45, sb("F", "N")], [270, 60, sb("F", "g")]], { note: `Up is +. a points ${a > 0 ? "up" : "down"}, so F_N is ${a > 0 ? "longer" : "shorter"} than F_g` })])],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_y &= F_N - mg = ma`])],
          ["Plan", `Decide which way $a$ points (that gives its sign). Then the y equation gives $F_N$, which is what the scale reads.`],
        ]),
        S.part(0, "Direction of the acceleration"),
        S.say("Speeding up: $a$ points the way it moves. Slowing down: $a$ points opposite."),
        S.say(`It is ${mode[0]}, so $a$ points <b>${mode[1] > 0 ? "up" : "down"}</b>: $a = ${mode[1] > 0 ? "+" : "-"}${A}${U.ms2}$.`),
        S.part(1, "Scale reading"),
        S.say("Start from the y equation. Solve for $F_N$:"),
        S.lines([`F_N - mg &= ma`, `F_N &= m(g + a)`, `F_N &= (${m})(9.8 + (${sf(a)})) = ${q(FN, U.N)}`]),
        S.say(`Check: acceleration ${mode[1] > 0 ? "up makes the scale read more" : "down makes the scale read less"} than $mg = ${q(m * G, U.N)}$.`),
      ],
    };
  }

  // ---------- 3.3 ramp ----------
  const RAMP = [["Margot's sled", "a snowy hill"], ["Mrs. Kraus's gym bag", "a ramp"], ["A box of Mr. Madigan's baseballs", "a loading ramp"], ["Ivy's toy cart", "a tilted board"]];
  // Riley 12-07: sometimes from rest, sometimes already moving down the slope
  const rampVi = () => Math.random() < 0.5 ? 0 : rnd(1.0, 5.0, 1);
  const rampIntro = (s, m, th, vi) => `${s[0]} (mass $m = ${m}\\text{ kg}$) ${vi ? `is moving down ${s[1]} at $v_i = ${vi}\\text{ m/s}$. The slope is` : `starts from rest and slides down ${s[1]}`} tilted at $\\theta = ${th}^\\circ$`;
  const rampKin = (a, d, vi) => [
    S.say(`Now $a$ is known. We know $v_i = ${vi}\\text{ m/s}$${vi ? "" : " (from rest)"}, $a$ and the distance, with no time given. Use the $v^2$ equation:`),
    S.lines([`v_f^2 &= v_i^2 + 2ax_f`, `v_f &= \\sqrt{v_i^2 + 2ax_f}`, `v_f &= \\sqrt{(${vi})^2 + 2(${sf(a)})(${d})} = ${q(Math.sqrt(vi * vi + 2 * a * d), U.ms)}`])];
  function rampFrictionless() {
    const s = pick(RAMP), th = rnd(10, 40), d = rnd(2, 12, 1), m = rnd(2, 30), vi = rampVi();
    const a = G * Math.sin(th * D2R), v = Math.sqrt(vi * vi + 2 * a * d);
    return {
      title: "Ramps: sliding down with no friction",
      intro: `${rampIntro(s, m, th, vi)}. Ignore friction. It travels ${d} m along the ramp. ${DERIVE}`,
      parts: [num("Normal force", "F_N", U.N, m * G * Math.cos(th * D2R), { traps: [[m * G * Math.sin(th * D2R), T.swap], [m * G, "On a ramp, $F_N$ only balances the part of gravity into the ramp, $mg\\cos\\theta$."], [m * G * Math.cos(th), T.rad]] }),
        num("Acceleration down the ramp", "a", U.ms2, a, { traps: [[G * Math.cos(th * D2R), T.swap], [G, "Only the part of gravity along the ramp, $mg\\sin\\theta$, speeds it up."], [G * Math.sin(th), T.rad]] }),
        num("Speed after it travels the distance", "v_f", U.ms, v)],
      diagram: D.ramp({ m, th, d, vi }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[90 + th, 70 * Math.cos(th * D2R), sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true]], { tilt: 180 + th, note: "Tilted axes: +x points down the slope" })])],
          ["Split", `Rotate the axes along the ramp. $F_{gx}$ is across from the ${th}° angle: $F_{gx} = mg\\sin\\theta$ (down the slope).<br>$F_{gy}$ is next to it: $F_{gy} = mg\\cos\\theta$ (into the ramp).`],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_{gx} = ma`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["Plan", `The y equation gives $F_N$. The x equation gives $a$. Then use kinematics for the speed.`],
        ]),
        S.part(0, "Normal force"),
        S.say("Start from the y equation. Substitute $F_{gy} = mg\\cos\\theta$:"),
        S.lines([`F_N - mg\\cos\\theta &= 0`, `F_N &= mg\\cos\\theta`, `F_N &= (${m})(9.8)\\cos ${th}^\\circ = ${q(m * G * Math.cos(th * D2R), U.N)}`]),
        S.part(1, "Acceleration"),
        S.say("Start from the x equation. Substitute $F_{gx} = mg\\sin\\theta$:"),
        S.lines([`mg\\sin\\theta &= ma`, `a &= g\\sin\\theta`, `a &= (9.8)\\sin ${th}^\\circ = ${q(a, U.ms2)}`]),
        S.say("Check: the mass cancels, so $a$ does not depend on $m$, and it is less than $g$."),
        S.part(2, "Speed"),
        ...rampKin(a, d, vi),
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
      parts: [num("Acceleration (up the ramp is +)", "a", U.ms2, a, { traps: [[-G * (Math.sin(th * D2R) - mu * Math.cos(th * D2R)), "Going up, friction points down the slope, the same way as $mg\\sin\\theta$. Both slow it down."],
          [-G * (Math.cos(th * D2R) + mu * Math.sin(th * D2R)), T.swap], [-G * Math.sin(th * D2R), T.noFric]] }),
        num("Distance it slides up the ramp", "x_f", U.m, d)],
      diagram: D.ramp({ m, th, d: "d = ?", mu, vi, up: true }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[90 + th, 70 * Math.cos(th * D2R), sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true, -9], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true], [180 + th, 45, sb("F", "kf"), false, 9]], { tilt: th, flipY: true, note: "Tilted axes: +x points up the slope, the way it moves" })])],
          ["Split", `Rotate the axes along the ramp. $F_{gx} = mg\\sin\\theta$ is across from the ${th}° angle (down the slope). $F_{gy} = mg\\cos\\theta$ is next to it (into the ramp). It slides up, so $F_{kf}$ points down the slope too.`],
          ["Net force equations", S.lines([`\\Sigma F_x &= -F_{gx} - F_{kf} = ma`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["Plan", `We want $a$, so start from the x equation. It has friction, which depends on $F_N$, so find $F_N$ from the y equation and substitute it back. Then use kinematics for the distance.`],
        ]),
        S.part(0, "Acceleration"),
        // Riley 12-13: follow the question. a is in the x equation, so start there; F_N turns up unknown, so detour to the y equation, then substitute back
        S.col("x"),
        S.say("We want $a$, so start from the x equation. Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k F_N$:"),
        S.lines([`-mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.col("y"),
        S.say("$F_N$ is still unknown, so find it from the y equation. Substitute $F_{gy} = mg\\cos\\theta$:"),
        S.lines([`F_N - mg\\cos\\theta &= 0`, `F_N &= mg\\cos\\theta`]),
        S.col("end"),
        S.say("Back to the x equation:"),
        S.lines([`-mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.say("Substitute $F_N = mg\\cos\\theta$:"),
        S.lines([`-mg\\sin\\theta - \\mu_k mg\\cos\\theta &= ma`, `a &= -g(\\sin\\theta + \\mu_k\\cos\\theta)`, `a &= -(9.8)(\\sin ${th}^\\circ + (${mu})\\cos ${th}^\\circ) = ${q(a, U.ms2)}`]),
        S.say("Negative: it slows down while moving up the slope."),
        S.part(1, "Distance"),
        S.say("Now $a$ is known. It stops, so $v_f = 0$, and no time is given. Use the $v^2$ equation:"),
        S.lines([`v_f^2 &= v_i^2 + 2ax_f`, `0 &= v_i^2 + 2ax_f`, `x_f &= \\dfrac{-v_i^2}{2a}`, `x_f &= \\dfrac{-(${vi})^2}{2(${sf(a)})} = ${q(d, U.m)}`]),
        S.say("Check: the mass cancels. Going up, friction and gravity both slow it down."),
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
      parts: [num("Acceleration down the ramp", "a", U.ms2, a, { traps: [[G * (Math.cos(th * D2R) - mu * Math.sin(th * D2R)), T.swap], [G * (Math.sin(th * D2R) - mu), "Friction is $\\mu_k F_N$ with $F_N = mg\\cos\\theta$ on a ramp, not $mg$."],
          [G * Math.sin(th * D2R), T.noFric], [G * (Math.sin(th * D2R) + mu * Math.cos(th * D2R)), "Sliding down, friction points up the slope, so it subtracts."], [G * (Math.sin(th) - mu * Math.cos(th)), T.rad]] }),
        num("Speed after it travels the distance", "v_f", U.ms, v)],
      diagram: D.ramp({ m, th, d, mu, vi }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[90 + th, 70 * Math.cos(th * D2R), sb("F", "N")], [270, 70, sb("F", "g")], [180 + th, 70 * Math.sin(th * D2R), sb("F", "gx"), true], [270 + th, 70 * Math.cos(th * D2R), sb("F", "gy"), true], [th, 35, sb('F', 'kf')]], { tilt: 180 + th, note: "Tilted axes: +x points down the slope" })])],
          ["Split", `Rotate the axes along the ramp. $F_{gx} = mg\\sin\\theta$ is across from the ${th}° angle (down the slope). $F_{gy} = mg\\cos\\theta$ is next to it (into the ramp). $F_{kf}$ points up the slope.`],
          ["Net force equations", S.lines([`\\Sigma F_x &= F_{gx} - F_{kf} = ma`, `\\Sigma F_y &= F_N - F_{gy} = 0 ${S.bal("no acceleration off the ramp")}`])],
          ["Plan", `We want $a$, so start from the x equation. It has friction, which depends on $F_N$, so find $F_N$ from the y equation and substitute it back. Then use kinematics for the speed.`],
        ]),
        S.part(0, "Acceleration"),
        S.col("x"),
        S.say("We want $a$, so start from the x equation. Substitute $F_{gx} = mg\\sin\\theta$ and $F_{kf} = \\mu_k F_N$:"),
        S.lines([`mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.col("y"),
        S.say("$F_N$ is still unknown, so find it from the y equation. Substitute $F_{gy} = mg\\cos\\theta$:"),
        S.lines([`F_N - mg\\cos\\theta &= 0`, `F_N &= mg\\cos\\theta`]),
        S.col("end"),
        S.say("Back to the x equation:"),
        S.lines([`mg\\sin\\theta - \\mu_k F_N &= ma`]),
        S.say("Substitute $F_N = mg\\cos\\theta$:"),
        S.lines([`mg\\sin\\theta - \\mu_k mg\\cos\\theta &= ma`, `a &= g(\\sin\\theta - \\mu_k\\cos\\theta)`, `a &= (9.8)(\\sin ${th}^\\circ - (${mu})\\cos ${th}^\\circ) = ${q(a, U.ms2)}`]),
        S.say(`Check: the mass cancels. Friction makes $a$ smaller than $g\\sin\\theta = ${q(G * Math.sin(th * D2R), U.ms2)}$.`),
        S.part(1, "Speed"),
        ...rampKin(a, d, vi),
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
      parts: [num("Acceleration of the system", "a", U.ms2, a, { traps: [[m2 * G / m1, "The whole system accelerates, so divide by the system's mass, $m_1 + m_2$."], [G, "Only $m_2 g$ pulls the system, and it has to speed up both masses."]] }),
        num("Tension in the string", "F_T", U.N, FT, { traps: [[m2 * G, "$F_T = m_2 g$ only if nothing accelerates. The hanging mass speeds up, so $F_T$ is less than its weight."]] }), num(`Speed after the cart moves ${d} m`, "v_f", U.ms, v)],
      diagram: D.cartHanger({ m1, m2 }),
      steps: [
        S.setup([
          ["Set up", fig([D.fbd([[0, 60, sb("F", "T")], [90, 50, sb("F", "N")], [270, 50, sb("m", "1") + "g"]], { note: "Cart (+ toward the pulley)" }), ""],
            [D.fbd([[90, 45, sb("F", "T")], [270, 70, sb("m", "2") + "g"]], { note: "Hanging mass (+ down)" }), ""]) + `<p class="small">Positive turns around the pulley: toward the pulley for the cart, down for the hanging mass.</p>`],
          ["Split", S.noSplit],
          ["Net force equations", S.lines([`\\Sigma F_{\\text{sys}} &= m_2 g + \\cancel{F_T} - \\cancel{F_T} = (m_1 + m_2)a`, `\\text{Cart: } \\Sigma F_x &= F_T = m_1 a`, `\\text{Hanging: } \\Sigma F_y &= m_2 g - F_T = m_2 a`])],
          ["Plan", `Acceleration: use the system (the tension pair is internal and cancels). Tension: use one object, then check with the other. Speed: kinematics last.`],
        ]),
        S.part(0, "Acceleration"),
        S.say("Start from the system equation. $F_T$ is internal, so it cancels. Solve for $a$:"),
        S.lines([`m_2 g &= (m_1 + m_2)a`, `a &= \\dfrac{m_2 g}{m_1 + m_2}`, `a &= \\dfrac{(${m2})(9.8)}{${m1} + ${m2}} = ${q(a, U.ms2)}`]),
        S.part(1, "Tension"),
        S.say("Use one object. Start from the cart's equation:"),
        S.lines([`F_T &= m_1 a`, `F_T &= (${m1})(${sf(a)}) = ${q(FT, U.N)}`]),
        S.say("Check with the hanging mass:"),
        S.lines([`m_2 g - F_T &= m_2 a`, `F_T &= m_2(g - a) = (${m2})(9.8 - ${sf(a)}) = ${q(m2 * (G - a), U.N)}`]),
        S.say("Same answer, and $F_T$ is less than $m_2 g$: the hanging mass speeds up going down."),
        S.part(2, "Speed"),
        S.say("Now $a$ is known. We know $v_i = 0$, $a$ and the distance, with no time given. Use the $v^2$ equation:"),
        S.lines([`v_f^2 &= v_i^2 + 2ax_f`, `v_f &= \\sqrt{2ax_f}`, `v_f &= \\sqrt{2(${sf(a)})(${d})} = ${q(v, U.ms)}`]),
      ],
    };
  }

  Object.assign(window.PRACTICE, {
    normalForce: { name: "Forces: Normal Force", gen: normalForce },
    drawFBD: { name: "Forces: Draw the Free-Body Diagram", gen: drawFBD },
    thirdLaw: { name: "Forces: Third-Law Pairs", gen: thirdLaw },
    levelPull: { name: "Second Law: Level Floor with Friction", gen: levelPull },
    angledPull: { name: "Second Law: Pull or Push at an Angle", gen: angledPull },
    elevator: { name: "Second Law: Elevator Scale", gen: elevator },
    rampFrictionless: { name: "Ramps: No Friction", gen: rampFrictionless },
    rampFriction: { name: "Ramps: With Friction", gen: rampFriction },
    cartHanger: { name: "Connected Objects: Cart and Hanging Mass", gen: cartHanger },
  });
})();
