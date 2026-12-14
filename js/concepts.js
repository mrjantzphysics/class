// Concepts and Misconceptions for the honors + general Midterm Review (Riley 12-14).
// Three pages, each with Unit 1/2/3 buttons:
//   #<cls>-midterm-ideas[-uN]           Big Ideas Sheet (idea + equations + diagram + red "Misconception:" line; prints all units)
//   #<cls>-midterm-misconceptions[-uN]  Misconception Check (agree/disagree a wrong idea -> train of logic -> the test question)
//   #<cls>-midterm-asn[-uN]             Always, Sometimes, Never (instant feedback, a diagram in every explanation)
// Riley's rules: label is "Misconception:" (red); every explanation gets a diagram; keep pages calm (one column, one unit at a time).
// Items tagged h: true are honors only.
(function () {
  /* ---------- drawing helpers (SVG, viewBox 180 x 126) ---------- */
  const arrow = (x1, y1, x2, y2, c = "currentColor") => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5"/><polygon points="${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}" fill="${c}"/>`;
  };
  const SUB = t => t.replace(/([A-Za-zΔ])_([A-Za-z]+)/g, '$1<tspan baseline-shift="sub" font-size="75%">$2</tspan>');
  const T = (x, y, t, c = "currentColor", sz = 12, anchor) => `<text x="${x}" y="${y}" font-size="${sz}" fill="${c}"${anchor ? ` text-anchor="${anchor}"` : ""} font-family="Cambria,Caladea,serif">${SUB(t)}</text>`;
  const BOX = (x, y, w = 34, h = 24, lab = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--cbg)" stroke="currentColor" stroke-width="2"/>${lab ? T(x + w / 2, y + h / 2 + 4, lab, undefined, 11, "middle") : ""}`;
  const GROUND = (y = 96) => `<line x1="5" y1="${y}" x2="175" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;
  const RAMP = `<polygon points="10,110 170,110 170,30" fill="none" stroke="currentColor" stroke-width="2"/>`;
  const B = "var(--cblue)", R = "var(--cred)", G = "var(--cgrn)", L = "var(--cline)";
  const ball = (x, y, r = 7, fill = "var(--cbg)") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="currentColor" stroke-width="2"/>`;
  const path = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>`;
  const axes = (yl, xl = "t") => `<line x1="20" y1="105" x2="170" y2="105" stroke="currentColor"/><line x1="20" y1="105" x2="20" y2="10" stroke="currentColor"/>` + T(160, 120, xl) + T(4, 18, yl);
  const rampBox = (cx, cy, w = 34, h = 24) => `<g transform="rotate(-26.6 ${cx} ${cy})">${BOX(cx - w / 2, cy - h / 2, w, h)}</g>`;

  const F = {
    toss: path("M20 120 Q90 -45 160 120") + ball(90, 36) + arrow(90, 46, 90, 90, R) + T(96, 80, "a = g", R) + T(68, 20, "v = 0"),
    tossF: path("M20 120 Q90 -45 160 120") + ball(90, 36) + arrow(90, 46, 90, 92, R) + T(96, 82, "F_g", R) + T(68, 20, "v = 0") + T(48, 124, "only force: gravity", undefined, 11),
    book: GROUND() + `<rect x="40" y="62" width="100" height="6" fill="currentColor"/>` + BOX(72, 40, 36, 22) + T(56, 24, "v = 0 and a = 0"),
    signsSlow: GROUND() + BOX(70, 66, 40, 26) + arrow(115, 46, 165, 46, B) + T(132, 40, "v (+)", B) + arrow(65, 46, 15, 46, R) + T(22, 40, "a (−)", R) + T(30, 120, "opposite signs: slowing", undefined, 11),
    signsFast: GROUND() + BOX(70, 66, 40, 26) + arrow(65, 46, 15, 46, B) + T(22, 40, "v (−)", B) + arrow(65, 24, 25, 24, R) + T(30, 18, "a (−)", R) + T(30, 120, "same signs: speeding up", undefined, 11),
    drop: GROUND(114) + [20, 46, 72, 98].map(y => ball(60, y, 4) + `<circle cx="120" cy="${y}" r="7" fill="currentColor"/><line x1="40" y1="${y}" x2="140" y2="${y}" stroke="${L}" stroke-dasharray="2 3"/>`).join("") + T(44, 10, "light", undefined, 11) + T(110, 10, "heavy", undefined, 11),
    disp: GROUND(80) + arrow(20, 40, 160, 40, B) + arrow(160, 62, 104, 62, B) + T(80, 32, "5 m") + T(118, 76, "2 m") + T(10, 104, "distance 7 m, displacement 3 m", undefined, 11),
    straight: GROUND(80) + arrow(20, 56, 160, 56, B) + T(80, 48, "5 m") + T(10, 104, "distance 5 m, displacement 5 m", undefined, 11),
    lap: `<ellipse cx="90" cy="60" rx="70" ry="36" fill="none" stroke="currentColor" stroke-width="2"/>` + `<circle cx="90" cy="96" r="5" fill="${R}"/>` + T(70, 118, "start = finish", R, 11) + arrow(130, 30, 150, 44),
    vtArea: axes("v") + `<polygon points="20,105 140,105 140,40 20,80" fill="var(--ctint)"/><line x1="20" y1="80" x2="140" y2="40" stroke="${B}" stroke-width="2.5"/>` + T(50, 98, "area = Δx", undefined, 11) + T(64, 50, "slope = a", B, 11),
    vtCross: axes("v") + `<line x1="20" y1="90" x2="160" y2="30" stroke="${B}" stroke-width="2.5"/><line x1="20" y1="45" x2="160" y2="75" stroke="${R}" stroke-width="2.5"/><circle cx="90" cy="60" r="4" fill="currentColor"/>` + T(94, 54, "same v here", undefined, 11) + T(150, 26, "A", B) + T(150, 90, "B", R),
    xtFlat: axes("x") + `<polyline points="20,95 60,55 130,55 165,25" fill="none" stroke="${B}" stroke-width="2.5"/>` + T(64, 48, "flat: at rest", undefined, 11),
    xtSlope: axes("x") + `<line x1="20" y1="95" x2="160" y2="30" stroke="${B}" stroke-width="2.5"/>` + T(70, 52, "slope = v", B, 11),
    vtLine: axes("v") + `<line x1="20" y1="90" x2="160" y2="25" stroke="${B}" stroke-width="2.5"/>` + T(40, 40, "straight v–t line:", undefined, 11) + T(40, 54, "constant a", undefined, 11),
    constV: GROUND() + BOX(60, 62, 46, 30) + arrow(112, 50, 165, 50, B) + T(130, 44, "v", B) + T(10, 20, "same v every second: a = 0", undefined, 11),
    speedNum: `<line x1="10" y1="70" x2="170" y2="70" stroke="currentColor"/>` + [-3, -2, -1, 0, 1, 2, 3].map((n, i) => `<line x1="${30 + i * 20}" y1="65" x2="${30 + i * 20}" y2="75" stroke="currentColor"/>` + T(26 + i * 20, 90, String(n).replace("-", "−"), undefined, 10)).join("") + arrow(90, 50, 40, 50, B) + T(30, 40, "v = −3 m/s", B, 11) + T(100, 40, "speed = 3 m/s", G, 11),
    marb: `<rect x="5" y="40" width="45" height="80" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 40 Q80 42 95 120" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M50 40 Q120 42 165 120" fill="none" stroke="${R}" stroke-dasharray="4 3"/><circle cx="50" cy="34" r="5" fill="currentColor"/>` + T(64, 24, "same fall, same time", undefined, 11),
    rollDrop: `<rect x="5" y="40" width="45" height="80" fill="none" stroke="currentColor" stroke-width="2"/>` + [0, 1, 2, 3].map(i => { const t = i / 3, y = 42 + 76 * t * t; return `<circle cx="56" cy="${y}" r="4" fill="${B}"/><circle cx="${56 + 100 * t}" cy="${y}" r="4" fill="${R}"/><line x1="52" y1="${y}" x2="170" y2="${y}" stroke="${L}" stroke-dasharray="2 3"/>`; }).join("") + T(56, 20, "same height each moment", undefined, 11),
    top: path("M15 120 Q90 -30 165 120") + ball(90, 45) + arrow(98, 45, 140, 45, B) + T(108, 38, "v_x", B) + T(62, 74, "v_y = 0"),
    straightUp: GROUND(116) + ball(90, 26) + `<line x1="90" y1="36" x2="90" y2="112" stroke="currentColor" stroke-dasharray="3 4"/>` + T(100, 30, "v = 0 at the top") + arrow(60, 100, 60, 50, B) + T(30, 80, "v_i", B),
    vx: path("M10 110 Q90 -30 170 110") + [[30, 72], [90, 40], [148, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>` + arrow(x, y, x + 26, y, B)).join("") + T(70, 24, "v_x", B) + T(10, 122, "a_x = 0: same arrow all flight", undefined, 11),
    accDown: path("M10 110 Q90 -30 170 110") + [[30, 72], [90, 40], [148, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>` + arrow(x, y + 4, x, y + 30, R)).join("") + T(98, 66, "a = g", R) + T(10, 122, "down, the whole flight", undefined, 11),
    speedTop: path("M10 110 Q90 -30 170 110") + arrow(30, 72, 52, 38, B) + arrow(90, 40, 116, 40, B) + arrow(148, 72, 166, 104, B) + T(64, 30, "shortest arrow", B, 11) + T(10, 122, "only v_x is left at the top", undefined, 11),
    yw: `<line x1="20" y1="115" x2="160" y2="115" stroke="currentColor"/>` + ball(90, 30) + `<line x1="90" y1="40" x2="90" y2="112" stroke="currentColor" stroke-dasharray="3 4"/>` + arrow(110, 30, 110, 75, R) + T(116, 62, "a_y = −g", R) + arrow(60, 70, 60, 30, B) + T(24, 56, "v_iy", B),
    comp: `<line x1="20" y1="100" x2="125" y2="100" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/><line x1="125" y1="100" x2="125" y2="32" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/>` + arrow(20, 100, 125, 32) + T(58, 58, "v_i") + T(46, 118, "v_i cos θ", B) + T(129, 70, "v_i sin θ", B, 11) + `<path d="M50 100 A30 30 0 0 0 46 84" fill="none" stroke="currentColor"/>` + T(54, 94, "θ", undefined, 11),
    compVert: `<line x1="70" y1="110" x2="70" y2="20" stroke="${L}" stroke-dasharray="3 3"/>` + arrow(70, 110, 120, 30) + `<path d="M70 80 A30 30 0 0 0 86 84" fill="none" stroke="currentColor"/>` + T(76, 74, "θ", undefined, 11) + T(10, 16, "θ from the vertical:", undefined, 11) + T(10, 116, "v_iy = v_i cos θ", R, 12),
    known: `<rect x="10" y="10" width="75" height="100" fill="none" stroke="currentColor"/><rect x="95" y="10" width="75" height="100" fill="none" stroke="currentColor"/>` + T(22, 26, "x-world") + T(107, 26, "y-world") + T(20, 52, "v_x ?") + T(20, 74, "Δx ?") + T(20, 96, "t ?") + T(105, 52, "v_iy ✓", G) + T(105, 74, "a_y ✓", G) + T(105, 96, "Δy ✓", G),
    vec: arrow(20, 50, 150, 50, B) + T(40, 40, "20 m/s north", B) + T(30, 96, "20 m/s  (no direction)") + T(10, 24, "vector", undefined, 11) + T(10, 80, "scalar", undefined, 11),
    tri345: arrow(40, 100, 100, 100, B) + arrow(100, 100, 100, 20, B) + arrow(40, 100, 98, 22, R) + T(44, 116, "3 m east", B, 11) + T(104, 64, "4 m north", B, 11) + T(46, 56, "5 m", R),
    addSame: arrow(20, 40, 80, 40, B) + arrow(80, 40, 160, 40, B) + T(40, 32, "3 m", B) + T(110, 32, "4 m", B) + arrow(20, 64, 160, 64, R) + T(70, 84, "7 m (same direction)", R, 11),
    addOpp: arrow(20, 40, 150, 40, B) + arrow(150, 56, 60, 56, B) + T(70, 32, "4 m", B) + T(100, 74, "3 m back", B, 11) + arrow(20, 92, 60, 92, R) + T(66, 96, "1 m", R),
    river: `<rect x="10" y="20" width="160" height="80" fill="var(--ctint)" stroke="none"/><line x1="10" y1="20" x2="170" y2="20" stroke="currentColor" stroke-width="2"/><line x1="10" y1="100" x2="170" y2="100" stroke="currentColor" stroke-width="2"/>` + arrow(40, 96, 40, 30, B) + T(44, 60, "aims", B, 11) + arrow(100, 60, 150, 60, R) + T(108, 54, "current", R, 11) + `<line x1="40" y1="96" x2="104" y2="24" stroke="currentColor" stroke-dasharray="4 3"/>` + T(100, 16, "lands here", undefined, 11),
    plane: `<g transform="matrix(-1 0 0 1 100 0)"><path d="M20 30 h40 l8 -6 h6 l-4 6 h10 v6 h-60 z" fill="currentColor"/></g>` + `<g transform="matrix(-1 0 0 1 300 0)"><path d="M120 30 h40 l8 -6 h6 l-4 6 h10 v6 h-60 z" fill="currentColor" opacity=".35"/></g>` + `<path d="M60 40 Q110 40 150 112" fill="none" stroke="${R}" stroke-dasharray="4 3"/>` + `<rect x="144" y="104" width="10" height="8" fill="${R}"/>` + `<line x1="150" y1="40" x2="150" y2="104" stroke="${L}" stroke-dasharray="2 3"/>` + T(10, 122, "the package stays under the plane", undefined, 11),
    timeVx: `<rect x="5" y="40" width="40" height="80" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45 40 Q70 42 82 120" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M45 40 Q120 42 170 120" fill="none" stroke="${R}" stroke-dasharray="4 3"/>` + T(56, 24, "slow or fast: same time", undefined, 11),
    rest: GROUND() + BOX(72, 62, 36, 34) + arrow(90, 79, 90, 42) + arrow(90, 79, 90, 116) + T(96, 50, "F_N") + T(96, 114, "F_g") + T(10, 20, "v = 0"),
    slide: GROUND() + BOX(60, 62, 36, 34) + arrow(78, 79, 78, 42) + arrow(78, 79, 78, 116) + T(84, 50, "F_N") + T(84, 114, "F_g") + arrow(110, 50, 165, 50, B) + T(130, 44, "v", B) + T(10, 20, "balanced, but moving", undefined, 11),
    puck: GROUND(95) + T(10, 112, "ice (no friction)", undefined, 11) + `<ellipse cx="85" cy="88" rx="20" ry="6" fill="currentColor"/>` + arrow(85, 88, 85, 52) + T(91, 60, "F_N") + arrow(85, 88, 85, 124) + T(92, 116, "F_g") + arrow(115, 70, 155, 70, B) + T(128, 64, "v", B),
    level: GROUND() + BOX(72, 62, 36, 34) + arrow(90, 79, 90, 42) + arrow(90, 79, 90, 116) + T(96, 50, "F_N") + T(96, 114, "F_g") + T(10, 16, "F_N = F_g"),
    ramp: RAMP + rampBox(90, 57) + arrow(90, 57, 76, 29) + arrow(90, 57, 90, 99) + T(60, 30, "F_N") + T(95, 92, "F_g") + T(10, 16, "F_N = mg cos θ < F_g"),
    rampSf: RAMP + rampBox(90, 57) + arrow(90, 57, 76, 29) + arrow(90, 57, 90, 99) + arrow(76, 50, 120, 28, G) + T(60, 30, "F_N") + T(95, 92, "F_g") + T(118, 22, "F_sf", G) + T(10, 122, "static friction holds it", undefined, 11),
    ramp2: RAMP + rampBox(60, 82, 24, 18) + rampBox(132, 47, 36, 28) + T(8, 18, "a = g sin θ for both"),
    elevUp: `<rect x="45" y="10" width="110" height="110" fill="none" stroke="currentColor" stroke-width="2"/>` + BOX(80, 80, 40, 40) + arrow(100, 100, 100, 40) + arrow(100, 100, 100, 126) + T(106, 52, "F_N") + T(104, 127, "F_g", undefined, 10) + arrow(170, 90, 170, 40, B) + T(160, 34, "v", B) + arrow(18, 90, 18, 50, R) + T(8, 104, "a", R),
    speedUp: GROUND() + BOX(60, 64, 44, 28) + arrow(110, 46, 165, 46, B) + T(128, 40, "v", B) + arrow(110, 70, 150, 70, R) + T(122, 86, "F_net", R) + T(10, 20, "F_net points along v", undefined, 11),
    pair: GROUND() + BOX(36, 58, 40, 38, "A") + BOX(80, 58, 40, 38, "B") + arrow(80, 48, 120, 48, R) + arrow(76, 30, 36, 30, R) + T(84, 42, "on B", R, 11) + T(40, 24, "on A", R, 11) + T(10, 116, "one force on each object", undefined, 11),
    crash: GROUND(90) + BOX(10, 40, 70, 42, "truck") + BOX(84, 58, 44, 24, "car") + arrow(84, 50, 124, 50, R) + arrow(82, 30, 42, 30, R) + T(98, 44, "F", R, 11) + T(52, 24, "F", R, 11) + T(10, 112, "equal forces", undefined, 11),
    carts: GROUND() + BOX(20, 66, 34, 24, "10 kg") + arrow(56, 78, 86, 78, R) + T(62, 70, "F", R) + BOX(100, 58, 50, 32, "20 kg") + arrow(152, 74, 176, 74, R) + T(156, 66, "F", R) + T(10, 118, "same F, twice the m: half the a", undefined, 11),
    fric: GROUND() + BOX(72, 62, 40, 34) + arrow(118, 52, 168, 52, B) + T(136, 46, "v", B) + arrow(70, 90, 28, 90, R) + T(40, 84, "F_kf", R),
    thrown: path("M15 100 Q90 0 170 100") + ball(60, 58) + arrow(60, 68, 60, 106, R) + T(66, 100, "F_g", R) + `<g opacity=".5">${arrow(68, 52, 108, 34)}</g><line x1="78" y1="32" x2="98" y2="54" stroke="${R}" stroke-width="2.5"/>` + T(110, 34, "throw?", undefined, 11) + T(10, 122, "only gravity", undefined, 11),
    cruise: GROUND() + BOX(60, 62, 46, 34) + arrow(58, 80, 22, 80, R) + arrow(108, 80, 144, 80, R) + T(18, 72, "F_kf", undefined, 11) + T(124, 72, "F_P", undefined, 11) + arrow(70, 44, 130, 44, B) + T(140, 48, "v", B) + T(30, 120, "balanced: constant v", undefined, 11),
  };
  const sv = k => `<svg viewBox="0 0 180 128" role="img" aria-label="diagram">${F[k] || ""}</svg>`;

  /* ---------- Big ideas: [idea html, misconception, fig] ---------- */
  const IDEAS = {
    1: [["<b>x–t graph:</b> slope = velocity.<br><b>v–t graph:</b> slope = acceleration, area = displacement.", "Reading a v–t graph like an x–t graph.", "vtArea"],
      ["<b>Speeding up:</b> $v$ and $a$ have the same sign.<br><b>Slowing down:</b> opposite signs.", "Negative acceleration means slowing down.", "signsSlow"],
      ["<b>Constant acceleration:</b> use the kinematics equations.<div class=\"ceqs\">$x_f = \\dfrac{1}{2}at^2 + v_i t + x_i$<br>$v_f = at + v_i$<br>$v_f^2 = v_i^2 + 2a(x_f - x_i)$</div>", "Using these equations when the acceleration changes.", "vtLine"],
      ["<b>Free fall:</b> $a = g$ downward the whole time, even at the top.", "Zero velocity means zero acceleration.", "toss"],
      ["<b>No air resistance:</b> heavy and light objects fall together.", "Heavier objects fall faster.", "drop"],
      ["<b>Displacement:</b> start to finish, with direction.<br><b>Distance:</b> the whole path.", "Distance and displacement are the same thing.", "disp"]],
    2: [["<b>Two worlds:</b> x and y are separate. Time is the only thing they share.", "Horizontal speed changes how fast it falls.", "marb"],
      ["<b>x-world:</b> $a_x = 0$, so $v_x$ never changes.<div class=\"ceqs\">$x_f = v_x t + x_i$</div>", "Something slows the projectile sideways.", "vx"],
      ["<b>y-world:</b> $a_y = -g$. Same equations as Unit 1, in the y-world.<div class=\"ceqs\">$y_f = \\dfrac{1}{2}a_y t^2 + v_{iy} t + y_i$<br>$v_{fy} = a_y t + v_{iy}$<br>$v_{fy}^2 = v_{iy}^2 + 2a_y(y_f - y_i)$</div>", "Putting $v_i$ in the y-world instead of $v_{iy}$.", "yw"],
      ["<b>Components:</b> split the launch velocity before you start.<div class=\"ceqs\">$v_{ix} = v_i\\cos\\theta$<br>$v_{iy} = v_i\\sin\\theta$</div><span class=\"cnote\">θ measured from the horizontal</span>", "Using the whole $v_i$ in one world, or swapping sin and cos.", "comp"],
      ["<b>At the top:</b> $v_y = 0$, but $v_x$ keeps going.", "The velocity is zero at the top.", "top"],
      ["<b>Where to start:</b> the world with three knowns.", "Always starting with the x-world.", "known"],
      ["<b>Vector:</b> size and direction.<br><b>Scalar:</b> size only.", "Speed and velocity are the same thing.", "vec"]],
    3: [["<b>Net force changes velocity.</b><br><b>Balanced forces:</b> velocity stays the same (at rest or constant velocity).", "Moving takes a force. Zero net force means at rest.", "cruise"],
      ["<b>Where forces come from:</b> anything touching it, plus gravity. When contact ends, the force ends.", "A force stays with an object after it leaves your hand.", "thrown"],
      ["<b>Interaction pair:</b> equal and opposite, on different objects, so they never cancel.", "The bigger object pushes harder.", "pair"],
      ["<b>Normal force:</b> not always $mg$. Check the y-direction on ramps, in elevators, and with angled pushes or pulls.", "The normal force always equals the weight.", "ramp"],
      ["<b>Mass:</b> more mass with the same net force means less acceleration. On a frictionless ramp or in free fall, mass cancels.", "Mass always changes the acceleration.", "ramp2"],
      ["<b>Friction:</b> along the surface, against sliding.", "Friction points the way the object moves.", "fric"]],
  };

  /* ---------- Misconception Check cards ---------- */
  // { claim, chain, q, ch, a, miss: [per choice: null | [misconception, line]], fig }
  const CARDS = {
    1: [
      { fig: "toss", claim: "If an object's velocity is zero, its acceleration is zero.",
        chain: ["Ball tossed straight up", "At the top, $v = 0$ for an instant", "Gravity is still pulling on it", "So $a = g = 9.8\\ \\text{m/s}^2$ down, even at the top"],
        q: "Mrs. Luksic tosses a softball straight up. At its highest point, the ball's acceleration is",
        ch: ["zero", "9.8 m/s² down", "9.8 m/s² up", "it depends on how hard she tossed it"], a: 1,
        miss: [["Zero velocity means zero acceleration.", "The velocity is still changing: up a moment ago, down a moment later."], null, ["Gravity flips at the top.", "Gravity pulls down the whole flight, so $a$ never points up."], ["A harder toss means a bigger acceleration.", "A harder toss changes $v_i$, not $a$. Only gravity acts, so $a = g$."]] },
      { fig: "signsFast", claim: "Negative acceleration means slowing down.",
        chain: ["Look at the signs of $v$ and $a$", "Same sign: speeding up", "Opposite signs: slowing down", "A negative $a$ with a negative $v$ is speeding up"],
        q: "Mr. Graham's golf cart has a velocity of −8 m/s and an acceleration of −2 m/s². The cart is",
        ch: ["slowing down", "speeding up", "moving at constant speed", "moving in the + direction"], a: 1,
        miss: [["Negative acceleration means slowing down.", "$v$ and $a$ have the same sign, so it speeds up."], null, ["Negative acceleration means no change.", "Any $a$ that isn't zero changes the velocity."], ["The sign of $a$ tells the direction of motion.", "The sign of $v$ tells the direction of motion, and $v$ is negative."]] },
      { fig: "drop", claim: "A heavier object falls faster than a lighter one.",
        chain: ["No air resistance", "Only gravity acts on each one", "Every object in free fall has $a = g$", "Same start, same $a$: they land together"],
        q: "Mrs. Kraus drops a 5 kg ball and a 1 kg ball from the same height at the same time. Ignore air resistance. Which lands first?",
        ch: ["the 5 kg ball", "the 1 kg ball", "they land at the same time", "you need the height to tell"], a: 2,
        miss: [["Heavier objects fall faster.", "Without air resistance, both fall with $a = g$."], ["Lighter objects fall faster.", "Mass doesn't change the fall. Both have $a = g$."], null, ["You need more numbers.", "Whatever the height, both fall it with the same $a$, so they land together."]] },
      { fig: "vtCross", claim: "Where two lines cross on a velocity–time graph, the objects are at the same place.",
        chain: ["It's a v–t graph", "The height of a line is velocity", "Where lines cross, the heights match", "So the velocities are the same, not the positions"],
        q: "On a velocity–time graph, the lines for car A and car B cross at t = 4 s. At t = 4 s, the cars have the same",
        ch: ["position", "velocity", "acceleration", "distance traveled"], a: 1,
        miss: [["Reading a v–t graph like an x–t graph.", "Crossing lines mean the same velocity, not the same place."], null, ["Crossing means the slopes match.", "The slopes are different, so the accelerations are different."], ["Crossing means they've gone the same distance.", "Distance is the area under each line. Crossing lines don't mean the areas match."]] },
      { fig: "xtFlat", claim: "A flat line on a position–time graph means the object is moving at constant speed.",
        chain: ["It's an x–t graph", "Flat line: position isn't changing", "Slope = velocity = 0", "So the object is at rest"],
        q: "Phoebe's position–time graph is a flat, horizontal line from 2 s to 5 s. During that time, Phoebe is",
        ch: ["at rest", "moving at constant speed", "speeding up", "slowing down"], a: 0,
        miss: [null, ["Reading an x–t graph like a v–t graph.", "Flat on a v–t graph means constant speed. Flat on an x–t graph means not moving."], ["A line on a graph means motion.", "The position stays the same, so she isn't moving at all."], ["Flat means she's stopping.", "Her position doesn't change at all, so her velocity is zero the whole time."]] },
      { fig: "lap", claim: "If you run one lap around a track, your displacement is the length of the track.",
        chain: ["Displacement: start to finish, with direction", "One lap ends where it started", "Start to finish is zero", "So the displacement is 0 m (the distance is 400 m)"],
        q: "Mrs. Gordon runs one full lap around a 400 m track and stops where she started. Her displacement is",
        ch: ["400 m", "200 m", "0 m", "−400 m"], a: 2,
        miss: [["Distance and displacement are the same thing.", "400 m is the distance. Displacement only cares about start and finish."], ["Displacement is half the lap.", "She ends where she started, so start to finish is zero."], null, ["Coming back makes it negative.", "She comes back exactly to the start, so the displacement is zero."]] },
    ],
    2: [
      { fig: "marb", claim: "A ball launched horizontally stays in the air longer than one dropped from the same height.",
        chain: ["Time in the air comes from the y-world", "Both have $v_{iy} = 0$, the same height, and $a_y = -g$", "Same y-world, so same time", "$v_x$ only changes how far it goes"],
        q: "Mrs. Kraus rolls two marbles off the same table at 1 m/s and 3 m/s. Which lands first?",
        ch: ["the 1 m/s marble", "the 3 m/s marble", "they land at the same time", "you need the height of the table"], a: 2,
        miss: [["The slower marble falls more directly, so it lands first.", "Horizontal speed has nothing to do with the y-world."], ["The faster marble lands first.", "Horizontal speed doesn't speed up the fall."], null, ["You need the height to compare times.", "Both fall the same height, whatever it is, so the times match."]] },
      { fig: "top", claim: "At the top of its path, a projectile's velocity is zero.",
        chain: ["x-world: $a_x = 0$", "$v_x$ stays the same the whole flight", "At the top only $v_y = 0$", "So the speed at the top is $v_x$"],
        q: "Mr. Vincenzo shoots a basketball at 10 m/s at 60° above the horizontal. What is the ball's speed at the top of its path?",
        ch: ["0 m/s", "5.0 m/s", "8.7 m/s", "10 m/s"], a: 1,
        miss: [["The velocity is zero at the top.", "Only $v_y$ is zero. $v_x = (10)\\cos 60° = 5.0$ m/s keeps going."], null, ["The y-component is the one that remains.", "At the top $v_y = 0$. You used $\\sin 60°$, which is the y-world."], ["Speed stays the same the whole flight.", "Gravity slows $v_y$ on the way up, so the speed drops."]] },
      { fig: "plane", claim: "A package dropped from a moving plane falls straight down and gets left behind.",
        chain: ["The package starts with the plane's $v_x$", "x-world: $a_x = 0$, so it keeps that $v_x$", "The plane keeps the same $v_x$ too", "So the package stays right under the plane"],
        q: "Mr. Lehman drops a package from a plane flying level at a constant velocity. Ignoring air resistance, where is the package when it hits the ground?",
        ch: ["behind the plane", "directly below the plane", "ahead of the plane", "it depends on the package's mass"], a: 1,
        miss: [["A dropped object gets left behind.", "It keeps the plane's $v_x$, so it keeps up with the plane."], null, ["The package speeds up sideways.", "$a_x = 0$, so its $v_x$ never grows."], ["Heavier objects fall differently.", "Mass changes nothing here: $a_x = 0$ and $a_y = -g$ for any package."]] },
      { fig: "comp", claim: "The vertical part of a launch velocity always uses cosine.",
        chain: ["Draw the velocity triangle", "θ is measured from the horizontal", "The side next to θ is $v_{ix}$: cosine", "The side across from θ is $v_{iy}$: sine"],
        q: "Mr. White kicks a ball at 12 m/s at 40° above the horizontal. The vertical part of its launch velocity ($v_{iy}$) is",
        ch: ["$(12)\\cos 40°$", "$(12)\\sin 40°$", "$12$ m/s", "$(12)\\tan 40°$"], a: 1,
        miss: [["The vertical part always uses cosine.", "With θ from the horizontal, $v_{iy}$ is across from θ, so it uses sine."], null, ["The whole launch speed goes in the y-world.", "Only part of $v_i$ points up. Split it first."], ["Tangent splits a vector.", "Tangent gives an angle from two sides. Use sine for the side across from θ."]] },
      { fig: "tri345", claim: "Walking 3 m and then 4 m always gives a 7 m displacement.",
        chain: ["Displacements are vectors", "3 m east and 4 m north are at right angles", "Add them tip to tail", "Resultant: $\\sqrt{3^2 + 4^2} = 5$ m"],
        q: "Ivy walks 3 m east and then 4 m north. How big is her displacement?",
        ch: ["7 m", "5 m", "1 m", "12 m"], a: 1,
        miss: [["Vectors add like regular numbers.", "That only works when they point the same way. These are at right angles."], null, ["Subtract the smaller one.", "That only works when they point opposite ways."], ["Multiply the two moves.", "Add vectors tip to tail. The Pythagorean theorem gives 5 m."]] },
      { fig: "river", claim: "A boat aimed straight across a river lands directly across.",
        chain: ["The boat's velocity points across", "The current adds a velocity downstream", "Add the two velocities", "The boat drifts and lands downstream"],
        q: "Mr. Madigan aims his boat straight across a river that flows to the east. Where does he land on the other side?",
        ch: ["directly across", "downstream (east)", "upstream (west)", "he can't cross"], a: 1,
        miss: [["Where you aim is where you go.", "The current carries the boat east the whole time it crosses."], null, ["The boat fights the current and goes upstream.", "He aims straight across, so nothing pushes him west."], ["A current stops a boat from crossing.", "The current is sideways, so it doesn't change how fast he crosses."]] },
    ],
    3: [
      { fig: "puck", claim: "A moving object needs a force in the direction it moves.",
        chain: ["What touches it? Only the ice ($F_N$ up)", "Plus gravity ($F_g$ down)", "Forces balance, so net force is zero", "Velocity stays the same: it keeps sliding"],
        q: "Mr. Peck slides a hockey puck to the right across frictionless ice. After it leaves his stick, which forces act on the puck?",
        ch: ["gravity, normal force, and a force to the right", "gravity and normal force only", "gravity only", "a force to the right only"], a: 1,
        miss: [["A force stays with an object after contact ends.", "The stick stopped touching it. Nothing pushes it forward, and it keeps moving anyway."], null, ["Ice doesn't push on things.", "The ice holds the puck up, so there is a normal force."], ["Moving takes a force.", "With balanced forces, a moving object keeps moving. Gravity and the normal force still act."]] },
      { fig: "crash", claim: "In a crash, the truck pushes harder on the car than the car pushes on the truck.",
        chain: ["They push on each other", "That's an interaction pair", "Equal size, opposite directions", "The car accelerates more because it has less mass"],
        q: "Mr. Lehman's truck hits a small parked car. During the crash, the force of the truck on the car is",
        ch: ["greater than the force of the car on the truck", "less than the force of the car on the truck", "equal to the force of the car on the truck", "zero, because the car isn't moving"], a: 2,
        miss: [["The bigger or faster object pushes harder.", "They push on each other, so the forces are an interaction pair and equal."], ["The car takes more damage, so it pushes harder.", "Damage comes from the car's larger acceleration, not a larger force."], null, ["A parked object can't push back.", "Anything that gets pushed pushes back with an equal force."]] },
      { fig: "elevUp", claim: "The normal force on an object always equals its weight.",
        chain: ["The elevator speeds up going up", "So $a$ points up", "Net force points up", "$F_N$ must be bigger than $F_g$"],
        q: "Mr. Jantz stands on a scale in an elevator that is moving up and speeding up. Compared with his weight ($F_g$), the scale reading ($F_N$) is",
        ch: ["greater", "less", "equal", "zero"], a: 0,
        miss: [null, ["The scale reads less when moving up.", "Speeding up going up means the net force is up, so $F_N$ wins."], ["The normal force always equals the weight.", "That's only true when the forces balance. Here he accelerates up."], ["Moving makes you weightless.", "Zero only happens in free fall. The scale still pushes on him."]] },
      { fig: "carts", claim: "If the same net force pushes two carts, they get the same acceleration.",
        chain: ["Newton's second law: $a = \\dfrac{F_{net}}{m}$", "Same net force", "Twice the mass", "Half the acceleration"],
        q: "Dr. Shafer pushes a 10 kg cart and a 20 kg cart with the same net force. Compared with the 10 kg cart, the 20 kg cart's acceleration is",
        ch: ["twice as big", "half as big", "the same", "four times as big"], a: 1,
        miss: [["Heavier objects accelerate more.", "More mass resists the change in velocity, so it accelerates less."], null, ["Same force means same acceleration.", "The same net force on more mass gives less acceleration."], ["The change gets squared.", "$a = \\dfrac{F_{net}}{m}$: doubling $m$ halves $a$. Nothing is squared."]] },
      { fig: "rampSf", claim: "A box sitting still on a ramp has no friction on it, because it isn't sliding.",
        chain: ["Gravity has a part down the ramp ($F_{gx}$)", "The box doesn't move, so forces balance", "Something must point up the ramp", "Static friction holds it: $F_{sf} = F_{gx}$"],
        q: "A box sits at rest on a rough ramp. Which forces act on it?",
        ch: ["gravity and the normal force only", "gravity, the normal force, and static friction up the ramp", "gravity, the normal force, and static friction down the ramp", "gravity only"], a: 1,
        miss: [["Nothing pushes on a box at rest.", "Then $F_{gx}$ would be unbalanced and the box would slide."], null, ["Friction points down the ramp.", "It would slide down, so friction points up, against that."], ["The ramp doesn't push on the box.", "The ramp touches it, so there's a normal force and friction."]] },
      { fig: "tossF", claim: "When a tossed ball stops for an instant at the top, the forces on it are balanced.",
        chain: ["What touches it? Nothing", "Only gravity acts", "Nothing balances gravity", "Net force = $F_g$, down, even at the top"],
        q: "At the top of its path, the net force on Mrs. Luksic's tossed softball is",
        ch: ["zero", "its weight, pointing down", "upward", "equal to the force of her throw"], a: 1,
        miss: [["At rest for an instant means balanced forces.", "Only gravity acts, so nothing balances it."], null, ["The throw still pushes it up.", "The throw ended when the ball left her hand."], ["A force stays with an object after contact ends.", "Once the ball leaves her hand, only gravity acts."]] },
    ],
  };

  /* ---------- Always, Sometimes, Never: [statement, A|S|N, explanation, figs, honors-only] ---------- */
  const ASN = {
    1: [["An object with zero velocity has zero acceleration.", "S", "True for a book at rest on a table. False for a ball at the top of a toss: $a = g$ there.", [["True: book on a table", "book", 1], ["False: top of a toss", "toss", 0]]],
      ["Negative acceleration means the object is slowing down.", "S", "Only when $v$ is positive. With negative $v$, negative $a$ means speeding up.", [["True: $v$ +, $a$ −", "signsSlow", 1], ["False: $v$ −, $a$ −", "signsFast", 0]]],
      ["Two objects dropped from the same height at the same time hit the ground together.", "A", "Without air resistance, both fall with $a = g$, whatever their mass.", [["Always: land together", "drop", 1]]],
      ["The size of an object's displacement equals the distance it travels.", "S", "Only if it moves in one direction without turning around.", [["True: one direction", "straight", 1], ["False: turns around", "disp", 0]]],
      ["A flat, horizontal line on a position–time graph means the object is at rest.", "A", "Flat means the position isn't changing. Slope = velocity = 0.", [["Always: flat x–t means $v = 0$", "xtFlat", 1]]],
      ["An object's speed is negative.", "N", "Speed is the size of the velocity, so it's never negative. Velocity can be negative.", [["Never: speed has no sign", "speedNum", 0]]],
      ["An object moving at a constant velocity has zero acceleration.", "A", "Acceleration is how fast velocity changes. Constant velocity: no change.", [["Always: same $v$, $a = 0$", "constV", 1]]],
      ["The slope of a velocity–time graph gives the acceleration.", "A", "Slope = change in velocity over time = acceleration.", [["Always: slope = $a$", "vtArea", 1]], true]],
    2: [["A projectile's horizontal velocity changes during its flight.", "N", "$a_x = 0$, so $v_x$ stays the same the whole flight.", [["Never: same arrow all flight", "vx", 0]]],
      ["A ball rolled off a table and a ball dropped from the table at the same moment hit the floor together.", "A", "Both have $v_{iy} = 0$, the same height, and $a_y = -g$. Same y-world, same time.", [["Always: same heights at each moment", "rollDrop", 1]]],
      ["At the highest point, a projectile's velocity is zero.", "S", "True for a ball tossed straight up. False for an angled launch: $v_x$ keeps going.", [["True: straight up", "straightUp", 1], ["False: angled launch", "top", 0]]],
      ["A projectile's acceleration points straight down.", "A", "Only gravity acts, so $a = g$ downward the whole flight, even at the top.", [["Always: $a$ points down", "accDown", 1]]],
      ["The time a projectile spends in the air depends on its horizontal speed.", "N", "Time comes from the y-world. $v_x$ only changes how far it goes.", [["Never: same fall, same time", "timeVx", 0]]],
      ["Adding two vectors gives a resultant bigger than either one.", "S", "True when they point the same way. False when they point opposite ways: 4 m forward and 3 m back is only 1 m.", [["True: same direction", "addSame", 1], ["False: opposite directions", "addOpp", 0]]],
      ["$v_{iy} = v_i\\sin\\theta$", "S", "True when θ is measured from the horizontal. If θ is measured from the vertical, $v_{iy} = v_i\\cos\\theta$. Check where the angle is.", [["True: θ from horizontal", "comp", 1], ["False: θ from vertical", "compVert", 0]], true],
      ["A projectile's speed is smallest at the top of its path.", "A", "On the way up $v_y$ shrinks to zero, and on the way down it grows. At the top only $v_x$ is left.", [["Always: smallest at the top", "speedTop", 1]], true]],
    3: [["If the net force on an object is zero, the object is at rest.", "S", "It could also be moving at constant velocity. Misconception: zero net force means at rest.", [["True: at rest", "rest", 1], ["False: sliding at constant $v$", "slide", 0]]],
      ["The normal force on an object equals its weight.", "S", "True on a level floor with no other vertical forces. False on a ramp, in an accelerating elevator, or with an angled push or pull.", [["True: level floor", "level", 1], ["False: on a ramp", "ramp", 0]]],
      ["An object speeding up in a straight line has a net force in the direction of its velocity.", "A", "Speeding up means $a$ points along $v$, and the net force points along $a$.", [["Always: $F_{net}$ along $v$", "speedUp", 1]]],
      ["The two forces in an interaction pair cancel each other.", "N", "They act on different objects, so they never cancel. Misconception: equal and opposite means they cancel.", [["Never: one force on each object", "pair", 0]]],
      ["On the same frictionless ramp, a heavier box has a larger acceleration.", "N", "$a = g\\sin\\theta$. The mass cancels.", [["Never: same ramp, same $a$", "ramp2", 0]]],
      ["Kinetic friction points opposite the direction an object slides along the surface.", "A", "Kinetic friction always opposes sliding.", [["Always: against sliding", "fric", 1]]],
      ["A force from a throw keeps acting on a ball after it leaves the hand.", "N", "Once contact ends, so does the force. Only gravity acts. Misconception: a force stays with an object after contact ends.", [["Never: only gravity after release", "thrown", 0]]],
      ["A box at rest on a rough ramp, with nothing else touching it, has a friction force on it.", "A", "Gravity pulls it down the ramp. Static friction balances that, or the box would slide.", [["Always: static friction holds it", "rampSf", 1]], true]],
  };

  /* ---------- rendering ---------- */
  const NAME = { A: "Always", S: "Sometimes", N: "Never" };
  const LTR = "ABCD";
  const tex = el => {
    if (!window.katex || !el) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.includes("$")) list.push(w.currentNode);
    list.forEach(n => {
      const parts = n.nodeValue.split("$"); if (parts.length < 3) return;
      const f = document.createDocumentFragment();
      parts.forEach((t, i) => {
        if (i % 2) { const sp = document.createElement("span"); try { katex.render(t, sp, { throwOnError: false }); } catch (e) { sp.textContent = t; } f.appendChild(sp); }
        else if (t) f.appendChild(document.createTextNode(t));
      });
      n.replaceWith(f);
    });
  };
  const misLine = s => s.replace(/Misconception:\s*([^.]*\.)/, '<span class="cmis"><b>Misconception:</b> $1</span>');
  const chainHtml = ch => `<ul class="cchain">${ch.map(s => `<li>${s}</li>`).join("")}</ul>`;
  const TITLES = { ideas: "Big Ideas Sheet", misconceptions: "Misconception Check", asn: "Always, Sometimes, Never" };
  const UNITS = { 1: "Unit 1: 1D Kinematics", 2: "Unit 2: Vectors and Projectile Motion", 3: "Unit 3: Forces and Newton's Laws" };
  const INTRO = {
    ideas: "The ideas the midterm tests most, with the wrong version people pick. Read one unit at a time. Printing it gives you all three units.",
    misconceptions: "Each card states an idea a lot of students believe. Decide if you agree or disagree, then answer the test question under it.",
    asn: "Is each statement always true, sometimes true, or never true? Ignore air resistance. For a \"sometimes,\" name one case where it's true and one where it's false.",
  };
  const keep = (cls, it) => cls === "honors" || !(Array.isArray(it) ? it[4] : it.h);

  window.CONCEPT_VIEW = function (app, c, kind, un) {
    const cls = c.id, u = [1, 2, 3].includes(un) ? un : 1;
    document.title = `${TITLES[kind]} · ${c.name}`;
    const href = (k, n) => `#${cls}-midterm-${k}-u${n}`;
    const others = Object.keys(TITLES).filter(k => k !== kind).map(k => `<a href="${href(k, u)}">${TITLES[k]}</a>`).join(" · ");
    let body = "";
    if (kind === "ideas") {
      body = [1, 2, 3].map(n => `<div class="cunit${n === u ? "" : " coff"}"><h2>${UNITS[n]}</h2><div class="clist">${IDEAS[n].map(r => `<div class="crow">${sv(r[2])}<div class="ctx"><p>${r[0]}</p><div class="cmis"><b>Misconception:</b> ${r[1]}</div></div></div>`).join("")}</div></div>`).join("");
    } else if (kind === "misconceptions") {
      body = `<h2>${UNITS[u]}</h2>` + CARDS[u].filter(x => keep(cls, x)).map((x, i) => `
        <div class="cmcard" data-i="${i}"><div class="cmain">
          <p class="cclaim">“${x.claim}”</p>
          <div class="cbtns"><button class="cb" data-ag="1">Agree</button><button class="cb" data-ag="0">Disagree</button></div>
          <div class="chide crev">
            <p class="cagr"></p>
            <b>The physics:</b>${chainHtml(x.chain)}
            <div class="ctest"><b>How it shows up on the test:</b> ${x.q}
              <div class="cchoices">${x.ch.map((t, k) => `<button class="cb" data-k="${k}">(${LTR[k]}) ${t}</button>`).join("")}</div>
              <div class="cfb"></div>
            </div>
          </div>
        </div><div class="cpic">${sv(x.fig)}</div></div>`).join("");
    } else {
      const list = ASN[u].filter(x => keep(cls, x));
      body = `<h2>${UNITS[u]}</h2><p class="cscore" id="cscore">0 of ${list.length} answered</p><div class="casn">${list.map((q, i) => `<div class="cq" data-i="${i}"><p><b>${i + 1}.</b> ${q[0]}</p>
        <div class="cbtns">${["A", "S", "N"].map(x => `<button class="cb" data-x="${x}">${NAME[x]}</button>`).join("")}</div><div class="cfb"></div></div>`).join("")}</div>`;
    }
    app.innerHTML = `<div class="con con-${kind}">
      <p class="crumb"><a href="#${cls}">${c.name}</a> › <a href="#${cls}-midterm">Midterm Review</a> › ${TITLES[kind]}</p>
      <h1>${TITLES[kind]}</h1>
      <p class="sub">${INTRO[kind]}</p>
      <div class="cupick">${[1, 2, 3].map(n => `<a class="cb${n === u ? " on" : ""}" href="${href(kind, n)}">Unit ${n}</a>`).join("")}</div>
      <div id="cbody">${body}</div>
      <p class="cmore">Also: ${others}</p>
      <p><a href="#${cls}-midterm">‹ Back to Midterm Review</a></p>
    </div>`;
    tex(app);
    const root = app.querySelector("#cbody");

    if (kind === "misconceptions") {
      const cards = CARDS[u].filter(x => keep(cls, x));
      root.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        const card = b.closest(".cmcard"), x = cards[+card.dataset.i];
        if (b.dataset.ag !== undefined) {
          b.parentNode.querySelectorAll("button").forEach(y => y.disabled = true);
          b.classList.add(b.dataset.ag === "0" ? "cyes" : "cno");
          card.querySelector(".cagr").innerHTML = b.dataset.ag === "0"
            ? `<span class="cok">✓ Right to disagree.</span> This is a common misconception.`
            : `<span class="cbad">✗ It sounds right, but it's a common misconception.</span>`;
          card.querySelector(".crev").classList.remove("chide");
          return;
        }
        if (b.dataset.k !== undefined) {
          const k = +b.dataset.k, box = b.parentNode, fb = card.querySelector(".cfb");
          box.querySelectorAll("button").forEach(y => y.disabled = true);
          box.children[x.a].classList.add("cright");
          if (k === x.a) fb.innerHTML = `<p class="cok">✓ Your answer: ${LTR[k]}. Correct.</p>`;
          else {
            b.classList.add("cwrong");
            const m = x.miss[k];
            fb.innerHTML = `<p><span class="cbad">✗ Your answer: ${LTR[k]}.</span> The answer is ${LTR[x.a]}.</p><p class="cmis"><b>Misconception:</b> ${m[0]}</p><p>${m[1]}</p>`;
          }
          tex(fb);
        }
      });
    }
    if (kind === "asn") {
      const list = ASN[u].filter(x => keep(cls, x));
      let got = 0, done = 0;
      root.addEventListener("click", e => {
        const b = e.target.closest(".cq button"); if (!b) return;
        const qd = b.closest(".cq"), q = list[+qd.dataset.i], ok = b.dataset.x === q[1];
        b.parentNode.querySelectorAll("button").forEach(y => { y.disabled = true; if (y.dataset.x === q[1]) y.classList.add("cyes"); });
        if (!ok) b.classList.add("cno");
        done++; if (ok) got++;
        const fb = qd.querySelector(".cfb");
        fb.innerHTML = (ok ? `<span class="cok">✓ ${NAME[q[1]]}.</span> ` : `<span class="cbad">✗ Your answer: ${NAME[b.dataset.x]}.</span> The answer is ${NAME[q[1]]}. `) + misLine(q[2])
          + `<div class="cfigs">${q[3].map(([cap, k, t]) => `<div class="cfig"><b class="${t ? "cok" : "cbad"}">${cap}</b>${sv(k)}</div>`).join("")}</div>`;
        tex(fb);
        app.querySelector("#cscore").textContent = done < list.length ? `${done} of ${list.length} answered · ${got} right` : `Done: ${got} of ${list.length} right`;
      });
    }
  };
  window.CONCEPTS = { IDEAS, CARDS, ASN, TITLES };
})();
