// Concepts and Misconceptions for the honors + general Midterm Review (Riley 12-14).
// Three pages, each with Unit 1/2/3 buttons:
//   #<cls>-midterm-ideas[-uN]           Big Ideas Sheet (idea + equations + diagram + red "Misconception:" line; prints all units)
//   #<cls>-midterm-misconceptions[-uN]  Misconception Check (True/False on a statement, some true and some common mistakes -> train of logic -> the test question; Riley 12-15)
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
    /* free-body diagrams for the scenario steps (Riley 12-18): a dot, forces drawn from it, labels beside the arrows */
    fbdG: `<circle cx="90" cy="46" r="3.5" fill="currentColor"/>` + arrow(90, 46, 90, 108) + T(97, 100, "F_g") + T(90, 18, "only gravity acts", undefined, 11, "middle"),
    fbdTop: `<circle cx="90" cy="46" r="3.5" fill="currentColor"/>` + arrow(90, 46, 90, 108) + T(97, 100, "F_g") + T(100, 42, "v = 0", B, 11) + T(90, 18, "at the top: only gravity", undefined, 11, "middle"),
    fbdProj: `<circle cx="90" cy="50" r="3.5" fill="currentColor"/>` + arrow(90, 50, 90, 110) + T(97, 102, "F_g") + arrow(118, 40, 160, 26, B) + T(150, 46, "v", B) + T(90, 16, "in the air: only gravity", undefined, 11, "middle"),
    fbdSledPush: `<circle cx="90" cy="66" r="3.5" fill="currentColor"/>` + arrow(90, 66, 90, 28) + T(96, 36, "F_N") + arrow(90, 66, 90, 104) + T(96, 102, "F_g") + arrow(90, 66, 150, 66) + T(118, 82, "F_P = 50 N", undefined, 10) + arrow(90, 66, 54, 66) + T(14, 82, "F_kf = 30 N", undefined, 10) + arrow(130, 16, 170, 16, B) + T(118, 20, "v", B) + T(8, 16, "while pushing", undefined, 11),
    fbdSledGo: `<circle cx="90" cy="66" r="3.5" fill="currentColor"/>` + arrow(90, 66, 90, 28) + T(96, 36, "F_N") + arrow(90, 66, 90, 104) + T(96, 102, "F_g") + arrow(90, 66, 54, 66) + T(14, 82, "F_kf = 30 N", undefined, 10) + arrow(130, 16, 170, 16, B) + T(118, 20, "v", B) + T(8, 16, "after letting go", undefined, 11),
    fbdFric: `<circle cx="90" cy="66" r="3.5" fill="currentColor"/>` + arrow(90, 66, 90, 28) + T(96, 36, "F_N") + arrow(90, 66, 90, 104) + T(96, 102, "F_g") + arrow(90, 66, 50, 66) + T(40, 82, "F_kf") + arrow(130, 16, 170, 16, B) + T(118, 20, "v", B) + T(8, 16, "sliding right", undefined, 11),
    fbdPush: `<circle cx="90" cy="66" r="3.5" fill="currentColor"/>` + arrow(90, 66, 90, 28) + T(96, 36, "F_N") + arrow(90, 66, 90, 104) + T(96, 102, "F_g") + arrow(90, 66, 146, 66) + T(122, 82, "F_P") + arrow(130, 16, 170, 16, B) + T(118, 20, "v", B),
    fbdRun: `<circle cx="90" cy="66" r="3.5" fill="currentColor"/>` + arrow(90, 66, 90, 28) + T(96, 36, "F_N") + arrow(90, 66, 90, 104) + T(96, 102, "F_g") + arrow(90, 66, 140, 66) + T(116, 82, "F_sf") + T(8, 16, "starting to run", undefined, 11),
    // v–t line below the axis, sloping down: moving farther from the axis = speeding up (Riley 12-15)
    vtDownNeg: `<line x1="20" y1="10" x2="20" y2="118" stroke="currentColor"/><line x1="20" y1="34" x2="170" y2="34" stroke="currentColor"/>` + T(4, 18, "v") + T(162, 28, "t") + `<line x1="20" y1="44" x2="160" y2="104" stroke="${B}" stroke-width="2.5"/>` + T(26, 100, "away from the axis:", undefined, 11) + T(26, 114, "speeding up", undefined, 11),
    // the same motion as xtCurve, drawn along a 1D track (Riley 12-15)
    track1D: `<line x1="12" y1="66" x2="174" y2="66" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="58" x2="20" y2="74" stroke="currentColor" stroke-width="2"/>` + [0, 1, 2, 3, 4].map(k => `<circle cx="${20 + 9 * k * k}" cy="66" r="4.5" fill="${B}"/>`).join("") + T(12, 90, "x = 0: the reference point", undefined, 11) + T(96, 40, "equal time steps: gaps grow", undefined, 11, "middle") + T(96, 122, "a straight line, away from x = 0", undefined, 11, "middle"),
    // v–t graph for the two straight x–t lines in xtSteep (Riley 12-15)
    vtSteep: axes("v") + `<line x1="20" y1="35" x2="165" y2="35" stroke="${B}" stroke-width="2.5"/><line x1="20" y1="80" x2="165" y2="80" stroke="${R}" stroke-width="2.5"/>` + T(100, 28, "faster", B, 11) + T(100, 73, "slower", R, 11) + T(40, 58, "flat: a = 0 for both", undefined, 11),
    // v–t graph that matches xtFlat (Riley 12-15)
    vtFlat: axes("v") + `<polyline points="20,45 60,45" fill="none" stroke="${B}" stroke-width="2.5"/><polyline points="60,105 130,105" fill="none" stroke="${B}" stroke-width="4"/><polyline points="130,54 165,54" fill="none" stroke="${B}" stroke-width="2.5"/><line x1="60" y1="45" x2="60" y2="105" stroke="${B}" stroke-dasharray="2 3"/><line x1="130" y1="54" x2="130" y2="105" stroke="${B}" stroke-dasharray="2 3"/>` + T(66, 96, "v = 0 while flat", undefined, 11),
    // x–t graph for the same two cars as vtCross (Riley 12-15)
    xtApart: axes("x") + `<polyline points="20.0,105.0 27.0,103.4 34.0,101.7 41.0,99.8 48.0,97.8 55.0,95.6 62.0,93.3 69.0,90.8 76.0,88.2 83.0,85.4 90.0,82.5 97.0,79.4 104.0,76.2 111.0,72.8 118.0,69.3 125.0,65.6 132.0,61.8 139.0,57.8 146.0,53.7 153.0,49.4 160.0,45.0" fill="none" stroke="${B}" stroke-width="2.5"/><polyline points="20.0,81.0 27.0,77.3 34.0,73.6 41.0,70.1 48.0,66.6 55.0,63.2 62.0,59.8 69.0,56.6 76.0,53.4 83.0,50.3 90.0,47.3 97.0,44.3 104.0,41.4 111.0,38.6 118.0,35.9 125.0,33.2 132.0,30.6 139.0,28.1 146.0,25.7 153.0,23.3 160.0,21.0" fill="none" stroke="${R}" stroke-width="2.5"/><line x1="90" y1="105" x2="90" y2="14" stroke="${L}" stroke-dasharray="3 3"/><circle cx="90" cy="82.5" r="4" fill="currentColor"/><circle cx="90" cy="47.3" r="4" fill="currentColor"/>` + T(162, 50, "A", B) + T(162, 26, "B", R) + T(28, 20, "same moment:", undefined, 11) + T(28, 34, "different x", undefined, 11),
    // tossed ball graphs (Riley 12-15: show position and velocity graphs with the toss card)
    tossXt: axes("y") + `<path d="M20 105 Q95 -55 170 105" fill="none" stroke="${B}" stroke-width="2.5"/><line x1="75" y1="25" x2="115" y2="25" stroke="${R}" stroke-dasharray="3 3"/><circle cx="95" cy="25" r="4" fill="currentColor"/>` + T(95, 68, "top: flat,", undefined, 11, "middle") + T(95, 82, "so v = 0", undefined, 11, "middle"),
    tossVt: `<line x1="20" y1="10" x2="20" y2="112" stroke="currentColor"/><line x1="20" y1="60" x2="170" y2="60" stroke="currentColor"/>` + T(4, 18, "v") + T(164, 74, "t") + `<line x1="20" y1="22" x2="170" y2="98" stroke="${B}" stroke-width="2.5"/><circle cx="95" cy="60" r="4" fill="currentColor"/>` + T(102, 52, "v = 0 here", undefined, 11) + T(28, 124, "slope = a = −g the whole time", R, 11),
    toss: path("M20 120 Q90 -45 160 120") + ball(90, 36) + arrow(90, 46, 90, 90, R) + T(96, 80, "a = g", R) + T(68, 20, "v = 0"),
    tossF: path("M20 120 Q90 -45 160 120") + ball(90, 36) + arrow(90, 46, 90, 92, R) + T(96, 82, "F_g", R) + T(68, 20, "v = 0") + T(48, 124, "only force: gravity", undefined, 11),
    book: GROUND() + `<rect x="40" y="62" width="100" height="6" fill="currentColor"/>` + BOX(72, 40, 36, 22) + T(56, 24, "v = 0 and a = 0"),
    signsSlow: GROUND() + BOX(70, 66, 40, 26) + arrow(115, 46, 165, 46, B) + T(132, 40, "v (+)", B) + arrow(65, 46, 15, 46, R) + T(22, 40, "a (−)", R) + T(30, 120, "opposite directions: slows down", undefined, 11),
    signsFast: GROUND() + BOX(70, 66, 40, 26) + arrow(65, 46, 15, 46, B) + T(22, 40, "v (−)", B) + arrow(65, 24, 25, 24, R) + T(30, 18, "a (−)", R) + T(30, 120, "same direction: speeds up", undefined, 11),
    // equal time steps, gaps grow (y = 6 + 6.4 n^2) so the balls visibly speed up (Riley 12-14)
    drop: GROUND(122) + [1, 2, 3, 4].map(n => 18 + 5.6 * n * n).map(y => ball(60, y, 4) + `<circle cx="120" cy="${y}" r="7" fill="currentColor"/><line x1="40" y1="${y}" x2="140" y2="${y}" stroke="${L}" stroke-dasharray="2 3"/>`).join("") + T(60, 12, "light", undefined, 11, "middle") + T(120, 12, "heavy", undefined, 11, "middle"),
    disp: GROUND(80) + arrow(20, 40, 160, 40, B) + arrow(160, 62, 104, 62, B) + T(80, 32, "5 m") + T(118, 76, "2 m") + T(10, 104, "distance 7 m, displacement 3 m", undefined, 11),
    straight: GROUND(80) + arrow(20, 56, 160, 56, B) + T(80, 48, "5 m") + T(10, 104, "distance 5 m, displacement 5 m", undefined, 11),
    lap: `<ellipse cx="90" cy="60" rx="70" ry="36" fill="none" stroke="currentColor" stroke-width="2"/>` + `<circle cx="90" cy="96" r="5" fill="${R}"/>` + T(90, 118, "start = finish", R, 11, "middle") + arrow(126, 28, 146, 36),
    vtArea: axes("v") + `<polygon points="20,105 140,105 140,40 20,80" fill="var(--ctint)"/><line x1="20" y1="80" x2="140" y2="40" stroke="${B}" stroke-width="2.5"/>` + T(50, 98, "area = Δx", undefined, 11) + T(64, 50, "slope = a", B, 11),
    vtCross: axes("v") + `<line x1="20" y1="90" x2="160" y2="30" stroke="${B}" stroke-width="2.5"/><line x1="20" y1="45" x2="160" y2="75" stroke="${R}" stroke-width="2.5"/><circle cx="90" cy="60" r="4" fill="currentColor"/>` + T(70, 86, "same v here", undefined, 11) + `<line x1="88" y1="64" x2="84" y2="76" stroke="currentColor"/>` + T(150, 26, "A", B) + T(150, 90, "B", R),
    xtFlat: axes("x") + `<polyline points="20,95 60,55 130,55 165,25" fill="none" stroke="${B}" stroke-width="2.5"/>` + T(64, 48, "flat: at rest", undefined, 11),
    xtSlope: axes("x") + `<line x1="20" y1="95" x2="160" y2="30" stroke="${B}" stroke-width="2.5"/>` + T(70, 52, "slope = v", B, 11),
    vtLine: axes("v") + `<line x1="20" y1="90" x2="160" y2="25" stroke="${B}" stroke-width="2.5"/><line x1="60" y1="71.4" x2="120" y2="71.4" stroke="${R}" stroke-dasharray="3 3"/><line x1="120" y1="71.4" x2="120" y2="43.6" stroke="${R}" stroke-dasharray="3 3"/>` + T(76, 86, "run", R, 11) + T(126, 62, "rise", R, 11) + T(30, 30, "slope = a", B, 11),
    constV: GROUND() + BOX(60, 62, 46, 30) + arrow(112, 50, 165, 50, B) + T(130, 44, "v", B) + T(10, 20, "same v every second: a = 0", undefined, 11),
    speedNum: `<line x1="10" y1="70" x2="170" y2="70" stroke="currentColor"/>` + [-3, -2, -1, 0, 1, 2, 3].map((n, i) => `<line x1="${30 + i * 20}" y1="65" x2="${30 + i * 20}" y2="75" stroke="currentColor"/>` + T(26 + i * 20, 90, String(n).replace("-", "−"), undefined, 10)).join("") + arrow(90, 50, 40, 50, B) + T(30, 40, "v = −3 m/s", B, 11) + T(100, 40, "speed = 3 m/s", G, 11),
    marb: `<rect x="5" y="40" width="45" height="80" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 40 Q80 42 95 120" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M50 40 Q120 42 165 120" fill="none" stroke="${R}" stroke-dasharray="4 3"/><circle cx="50" cy="34" r="5" fill="currentColor"/>` + T(64, 24, "same fall, same time", undefined, 11),
    rollDrop: `<rect x="5" y="40" width="45" height="80" fill="none" stroke="currentColor" stroke-width="2"/>` + [0, 1, 2, 3].map(i => { const t = i / 3, y = 42 + 76 * t * t; return `<circle cx="56" cy="${y}" r="4" fill="${B}"/><circle cx="${56 + 100 * t}" cy="${y}" r="4" fill="${R}"/><line x1="52" y1="${y}" x2="170" y2="${y}" stroke="${L}" stroke-dasharray="2 3"/>`; }).join("") + T(56, 20, "same height each moment", undefined, 11),
    top: path("M15 120 Q90 -30 165 120") + ball(90, 45) + arrow(98, 45, 140, 45, B) + T(108, 38, "v_x", B) + T(62, 74, "v_y = 0"),
    straightUp: GROUND(116) + ball(90, 26) + `<line x1="90" y1="36" x2="90" y2="112" stroke="currentColor" stroke-dasharray="3 4"/>` + T(100, 30, "v = 0 at the top") + arrow(60, 100, 60, 50, B) + T(30, 80, "v_i", B),
    vx: path("M10 100 Q90 -30 170 100") + [[28, 66], [90, 35], [146, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>` + arrow(x, y, x + 26, y, B)).join("") + T(70, 22, "v_x", B) + T(90, 118, "a_x = 0: same arrow all flight", undefined, 11, "middle"),
    accDown: path("M10 110 Q90 -30 170 110") + [[30, 72], [90, 40], [148, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>` + arrow(x, y + 4, x, y + 30, R)).join("") + T(98, 66, "a = g", R) + T(10, 122, "down, the whole flight", undefined, 11),
    speedTop: path("M10 100 Q90 -30 170 100") + arrow(34, 67, 60, 37, B) + arrow(77, 35, 103, 35, B) + arrow(146, 67, 172, 97, B) + T(90, 22, "shortest arrow", B, 11, "middle") + T(90, 118, "only v_x is left at the top", undefined, 11, "middle"),
    yw: `<line x1="20" y1="115" x2="160" y2="115" stroke="currentColor"/>` + ball(90, 30) + `<line x1="90" y1="40" x2="90" y2="112" stroke="currentColor" stroke-dasharray="3 4"/>` + arrow(110, 30, 110, 75, R) + T(116, 62, "a_y = −g", R) + arrow(60, 70, 60, 30, B) + T(24, 56, "v_iy", B),
    comp: `<line x1="20" y1="100" x2="125" y2="100" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/><line x1="125" y1="100" x2="125" y2="32" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/>` + arrow(20, 100, 125, 32) + T(58, 58, "v_i") + T(46, 118, "v_i cos θ", B) + T(129, 70, "v_i sin θ", B, 11) + `<path d="M50 100 A30 30 0 0 0 46 84" fill="none" stroke="currentColor"/>` + T(54, 94, "θ", undefined, 11),
    compVert: `<line x1="70" y1="110" x2="70" y2="26" stroke="${L}" stroke-dasharray="3 3"/>` + arrow(70, 110, 120, 30) + `<path d="M70 80 A30 30 0 0 1 86 84" fill="none" stroke="currentColor"/>` + T(74, 72, "θ", undefined, 11) + T(10, 16, "θ from the vertical:", undefined, 11) + T(96, 104, "v_iy = v_i cos θ", R, 12),
    known: `<rect x="10" y="10" width="75" height="100" fill="none" stroke="currentColor"/><rect x="95" y="10" width="75" height="100" fill="none" stroke="currentColor"/>` + T(22, 26, "x-world") + T(107, 26, "y-world") + T(20, 52, "v_x ?") + T(20, 74, "Δx ?") + T(20, 96, "t ?") + T(105, 52, "v_iy ✓", G) + T(105, 74, "a_y ✓", G) + T(105, 96, "Δy ✓", G),
    vec: arrow(20, 50, 150, 50, B) + T(40, 40, "20 m/s north", B) + T(30, 96, "20 m/s  (no direction)") + T(10, 24, "vector", undefined, 11) + T(10, 80, "scalar", undefined, 11),
    tri345: arrow(40, 100, 100, 100, B) + arrow(100, 100, 100, 20, B) + arrow(40, 100, 98, 22, R) + T(44, 116, "3 m east", B, 11) + T(104, 64, "4 m north", B, 11) + T(46, 56, "5 m", R),
    addSame: arrow(20, 40, 80, 40, B) + arrow(80, 40, 160, 40, B) + T(40, 32, "3 m", B) + T(110, 32, "4 m", B) + arrow(20, 64, 160, 64, R) + T(70, 84, "7 m (same direction)", R, 11),
    addOpp: arrow(20, 40, 150, 40, B) + arrow(150, 56, 60, 56, B) + T(70, 32, "4 m", B) + T(100, 74, "3 m back", B, 11) + arrow(20, 92, 60, 92, R) + T(66, 96, "1 m", R),
    river: `<rect x="10" y="20" width="160" height="80" fill="var(--ctint)" stroke="none"/><line x1="10" y1="20" x2="170" y2="20" stroke="currentColor" stroke-width="2"/><line x1="10" y1="100" x2="170" y2="100" stroke="currentColor" stroke-width="2"/>` + arrow(40, 96, 40, 30, B) + T(44, 60, "aims", B, 11) + arrow(100, 60, 150, 60, R) + T(108, 54, "current", R, 11) + `<line x1="40" y1="96" x2="104" y2="24" stroke="currentColor" stroke-dasharray="4 3"/>` + T(100, 16, "lands here", undefined, 11),
    plane: `<g transform="matrix(-1 0 0 1 100 0)"><path d="M20 30 h40 l8 -6 h6 l-4 6 h10 v6 h-60 z" fill="currentColor"/></g>` + `<g transform="matrix(-1 0 0 1 294 0)"><path d="M120 30 h40 l8 -6 h6 l-4 6 h10 v6 h-60 z" fill="currentColor" opacity=".35"/></g>` + `<path d="M60 40 Q110 40 150 112" fill="none" stroke="${R}" stroke-dasharray="4 3"/>` + `<rect x="144" y="104" width="10" height="8" fill="${R}"/>` + `<line x1="150" y1="40" x2="150" y2="104" stroke="${L}" stroke-dasharray="2 3"/>` + T(10, 122, "the package stays under the plane", undefined, 11),
    timeVx: `<rect x="5" y="40" width="40" height="80" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45 40 Q70 42 82 120" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M45 40 Q120 42 170 120" fill="none" stroke="${R}" stroke-dasharray="4 3"/>` + T(56, 24, "slow or fast: same time", undefined, 11),
    rest: GROUND() + BOX(72, 62, 36, 34) + `<circle cx="90" cy="79" r="3" fill="currentColor"/>` + arrow(90, 79, 90, 42) + arrow(90, 79, 90, 116) + T(96, 50, "F_N") + T(96, 114, "F_g") + T(10, 20, "v = 0"),
    slide: GROUND() + BOX(60, 62, 36, 34) + `<circle cx="78" cy="79" r="3" fill="currentColor"/>` + arrow(78, 79, 78, 42) + arrow(78, 79, 78, 116) + T(84, 50, "F_N") + T(84, 114, "F_g") + arrow(110, 50, 165, 50, B) + T(130, 44, "v", B) + T(10, 20, "balanced, but moving", undefined, 11),
    puck: GROUND(96) + T(10, 114, "ice (no friction)", undefined, 11) + `<ellipse cx="85" cy="90" rx="20" ry="6" fill="currentColor"/>` + `<circle cx="85" cy="90" r="3" fill="var(--cbg)"/>` + arrow(85, 90, 85, 56) + T(91, 62, "F_N") + arrow(85, 90, 85, 124) + T(92, 120, "F_g") + arrow(115, 66, 155, 66, B) + T(128, 60, "v", B),
    level: GROUND() + BOX(72, 62, 36, 34) + `<circle cx="90" cy="79" r="3" fill="currentColor"/>` + arrow(90, 79, 90, 42) + arrow(90, 79, 90, 116) + T(96, 50, "F_N") + T(96, 114, "F_g") + T(10, 16, "F_N = F_g"),
    ramp: RAMP + rampBox(90, 57) + `<circle cx="90" cy="57" r="3" fill="currentColor"/>` + arrow(90, 57, 76, 29) + arrow(90, 57, 90, 99) + T(62, 34, "F_N") + T(95, 98, "F_g") + T(10, 14, "F_N = mg cos θ < F_g"),
    rampSf: RAMP + rampBox(90, 57) + `<circle cx="90" cy="57" r="3" fill="currentColor"/>` + arrow(90, 57, 73, 23) + arrow(90, 57, 90, 99) + arrow(90, 57, 107, 49, G) + T(56, 22, "F_N") + T(95, 98, "F_g") + T(110, 44, "F_sf", G) + T(10, 122, "static friction holds it", undefined, 11),
    ramp2: RAMP + rampBox(60, 82, 24, 18) + rampBox(132, 47, 36, 28) + T(8, 18, "a = g sin θ for both"),
    elevUp: `<rect x="50" y="6" width="90" height="96" fill="none" stroke="currentColor" stroke-width="2"/>` + BOX(80, 72, 30, 30) + `<circle cx="95" cy="87" r="3" fill="currentColor"/>` + arrow(95, 87, 95, 37) + arrow(95, 87, 95, 117) + T(101, 44, "F_N") + T(101, 118, "F_g", undefined, 11) + arrow(160, 80, 160, 40, B) + T(156, 34, "v", B) + arrow(22, 70, 22, 30, R) + T(18, 24, "a", R) + T(4, 120, "F_N > F_g", undefined, 11),
    speedUp: GROUND() + BOX(60, 64, 44, 28) + arrow(110, 46, 165, 46, B) + T(128, 40, "v", B) + arrow(110, 70, 150, 70, R) + T(122, 86, "F_net", R) + T(10, 20, "F_net points along v", undefined, 11),
    pair: GROUND() + BOX(36, 58, 40, 38, "A") + BOX(80, 58, 40, 38, "B") + arrow(80, 48, 120, 48, R) + arrow(76, 30, 36, 30, R) + T(84, 42, "on B", R, 11) + T(40, 24, "on A", R, 11) + T(10, 116, "one force on each object", undefined, 11),
    crash: GROUND(90) + BOX(12, 40, 70, 50, "truck") + BOX(84, 62, 46, 28, "car") + arrow(84, 50, 128, 50, R) + arrow(80, 28, 36, 28, R) + T(106, 44, "on car", R, 11, "middle") + T(58, 22, "on truck", R, 11, "middle") + T(90, 114, "same size, opposite directions", undefined, 11, "middle"),
    carts: GROUND() + BOX(12, 66, 34, 24, "10 kg") + arrow(48, 78, 78, 78, R) + T(56, 70, "F", R) + BOX(92, 58, 50, 32, "20 kg") + arrow(142, 74, 172, 74, R) + T(150, 66, "F", R) + T(10, 118, "same F, twice the m: half the a", undefined, 11),
    fric: GROUND() + BOX(72, 62, 40, 34) + `<circle cx="92" cy="79" r="3" fill="currentColor"/>` + arrow(92, 79, 40, 79, R) + T(42, 70, "F_kf", R) + arrow(118, 44, 168, 44, B) + T(136, 38, "v", B),
    thrown: path("M15 100 Q90 0 170 100") + ball(60, 58) + arrow(60, 68, 60, 106, R) + T(66, 100, "F_g", R) + `<g opacity=".5">${arrow(68, 52, 108, 34)}</g><line x1="78" y1="32" x2="98" y2="54" stroke="${R}" stroke-width="2.5"/>` + T(110, 34, "throw?", undefined, 11) + T(10, 122, "only gravity", undefined, 11),
    cruise: GROUND() + BOX(67, 62, 46, 34) + `<circle cx="90" cy="79" r="3" fill="currentColor"/>` + arrow(90, 79, 30, 79, R) + arrow(90, 79, 150, 79, R) + T(30, 70, "F_kf", R, 11) + T(140, 70, "F_P", R, 11) + arrow(70, 44, 130, 44, B) + T(136, 48, "v", B) + T(90, 120, "balanced: constant v", undefined, 11, "middle"),
    // ---- added 12-14 (more problems) ----
    xtSteep: axes("x") + `<line x1="20" y1="100" x2="105" y2="18" stroke="${B}" stroke-width="2.5"/><line x1="20" y1="100" x2="165" y2="68" stroke="${R}" stroke-width="2.5"/>` + T(110, 24, "steeper: faster", B, 11) + T(128, 62, "slower", R, 11) + T(40, 122, "straight: no curve", undefined, 11),
    xtCurve: axes("x") + `<path d="M20 100 Q110 100 165 18" fill="none" stroke="${B}" stroke-width="2.5"/>` + T(30, 30, "slope keeps growing:", undefined, 11) + T(30, 44, "speeding up", undefined, 11),
    vtDown: axes("v") + `<line x1="20" y1="28" x2="160" y2="82" stroke="${B}" stroke-width="2.5"/>` + T(78, 22, "toward the axis:", undefined, 11) + T(78, 36, "slowing down", undefined, 11),
    dropDist: `<line x1="40" y1="124" x2="140" y2="124" stroke="currentColor" stroke-width="1.5"/>` + [[8, "0 s"], [20, "1 s"], [56, "2 s"], [116, "3 s"]].map(([y, l]) => ball(60, y, 4) + `<line x1="68" y1="${y}" x2="100" y2="${y}" stroke="${L}" stroke-dasharray="2 3"/>` + T(104, y + 4, l, undefined, 11)).join("") + T(124, 76, "gaps", R, 11) + T(124, 88, "grow", R, 11),
    vtRect: axes("v") + `<rect x="20" y="60" width="120" height="45" fill="var(--ctint)"/><line x1="20" y1="60" x2="140" y2="60" stroke="${B}" stroke-width="2.5"/>` + T(40, 88, "area = vt = Δx", undefined, 11) + T(40, 52, "slope = 0: a = 0", B, 11),
    signsUp: GROUND() + BOX(70, 66, 40, 26) + arrow(115, 46, 165, 46, B) + T(132, 40, "v (+)", B) + arrow(115, 24, 155, 24, R) + T(122, 18, "a (+)", R) + T(30, 120, "same direction: speeds up", undefined, 11),
    sameVPos: `<line x1="5" y1="50" x2="175" y2="50" stroke="${L}"/><line x1="5" y1="100" x2="175" y2="100" stroke="${L}"/>` + BOX(60, 26, 34, 22, "A") + arrow(98, 37, 138, 37, B) + BOX(60, 76, 34, 22, "B") + arrow(98, 87, 138, 87, B) + T(10, 122, "same v, side by side", undefined, 11),
    sameVApart: `<line x1="5" y1="50" x2="175" y2="50" stroke="${L}"/><line x1="5" y1="100" x2="175" y2="100" stroke="${L}"/>` + BOX(14, 26, 34, 22, "A") + arrow(52, 37, 92, 37, B) + BOX(100, 76, 34, 22, "B") + arrow(138, 87, 176, 87, B) + T(10, 122, "same v, different places", undefined, 11),
    tossBack: GROUND(116) + `<line x1="90" y1="18" x2="90" y2="110" stroke="${L}" stroke-dasharray="3 4"/>` + ball(60, 104) + arrow(60, 94, 60, 44, B) + T(30, 40, "v_i up", B, 11) + ball(120, 104) + arrow(120, 44, 120, 94, B) + T(126, 40, "same speed", B, 11) + T(128, 52, "down", B, 11),
    addOrder: arrow(20, 110, 20, 60, B) + arrow(20, 60, 140, 60, B) + arrow(20, 110, 140, 110, G) + arrow(140, 110, 140, 60, G) + arrow(20, 110, 138, 61, R) + T(24, 52, "5 m N, then 12 m E", B, 11) + T(30, 124, "12 m E, then 5 m N", G, 11) + T(146, 66, "13 m", R, 11),
    compSides: `<line x1="20" y1="104" x2="150" y2="104" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/><line x1="150" y1="104" x2="150" y2="30" stroke="${B}" stroke-width="2" stroke-dasharray="5 3"/>` + arrow(20, 104, 150, 30) + T(66, 60, "v") + T(80, 120, "v_x", B, 11) + T(156, 72, "v_y", B, 11) + T(10, 16, "each part is shorter than v", undefined, 11),
    landV: `<rect x="5" y="40" width="40" height="80" fill="none" stroke="currentColor" stroke-width="2"/>` + `<path d="M45 40 Q100 42 118 120" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>` + `<circle cx="98" cy="70" r="4" fill="currentColor"/>` + arrow(98, 70, 130, 70, B) + arrow(130, 70, 130, 116, B) + arrow(98, 70, 130, 116) + T(106, 62, "v_x", B, 11) + T(136, 96, "v_y", B, 11) + T(118, 88, "v", undefined, 12) + T(56, 18, "lands at an angle", undefined, 11),
    heights: `<rect x="8" y="84" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2"/><rect x="96" y="30" width="36" height="90" fill="none" stroke="currentColor" stroke-width="2"/>` + `<path d="M44 84 Q64 86 74 120" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M132 30 Q160 32 172 120" fill="none" stroke="${R}" stroke-dasharray="4 3"/>` + T(8, 20, "higher: longer fall,", undefined, 11) + T(8, 34, "more time", undefined, 11),
    boatDown: `<rect x="5" y="18" width="170" height="92" fill="var(--ctint)"/>` + arrow(20, 40, 100, 40, B) + T(60, 34, "kayak 4 m/s", B, 11, "middle") + arrow(100, 40, 160, 40, G) + T(130, 56, "river 3 m/s", G, 11, "middle") + arrow(20, 84, 160, 84, R) + T(90, 102, "7 m/s past the shore", R, 11, "middle"),
    boatUp: `<rect x="5" y="18" width="170" height="92" fill="var(--ctint)"/>` + arrow(20, 40, 100, 40, B) + T(60, 34, "kayak 4 m/s", B, 11, "middle") + arrow(100, 58, 40, 58, G) + T(140, 62, "river 3 m/s", G, 11, "middle") + arrow(20, 86, 40, 86, R) + T(46, 90, "1 m/s past the shore", R, 11),
    symVt: `<line x1="30" y1="16" x2="30" y2="112" stroke="#e6e6e6"/><line x1="50" y1="16" x2="50" y2="112" stroke="#e6e6e6"/><line x1="70" y1="16" x2="70" y2="112" stroke="#e6e6e6"/><line x1="90" y1="16" x2="90" y2="112" stroke="#e6e6e6"/><line x1="110" y1="16" x2="110" y2="112" stroke="#e6e6e6"/><line x1="130" y1="16" x2="130" y2="112" stroke="#e6e6e6"/><line x1="150" y1="16" x2="150" y2="112" stroke="#e6e6e6"/><line x1="170" y1="16" x2="170" y2="112" stroke="#e6e6e6"/><line x1="30" y1="112" x2="170" y2="112" stroke="#e6e6e6"/><line x1="30" y1="96" x2="170" y2="96" stroke="#e6e6e6"/><line x1="30" y1="80" x2="170" y2="80" stroke="#e6e6e6"/><line x1="30" y1="64" x2="170" y2="64" stroke="#e6e6e6"/><line x1="30" y1="48" x2="170" y2="48" stroke="#e6e6e6"/><line x1="30" y1="32" x2="170" y2="32" stroke="#e6e6e6"/><line x1="30" y1="16" x2="170" y2="16" stroke="#e6e6e6"/><line x1="30" y1="64" x2="170" y2="64" stroke="currentColor"/><line x1="30" y1="16" x2="30" y2="112" stroke="currentColor"/><line x1="30" y1="16.96" x2="150" y2="111.04" stroke="#c74440" stroke-width="2.5"/><circle cx="30" cy="16.96" r="3.5" fill="#c74440"/><circle cx="90" cy="64" r="3.5" fill="#c74440"/><circle cx="150" cy="111.04" r="3.5" fill="#c74440"/>` + T(16, 16, "v") + T(156, 60, "t (s)", undefined, 10) + T(70, 75, "1", L, 9, "middle") + T(110, 75, "2", L, 9, "middle") + T(150, 75, "3", L, 9, "middle") + T(27, 35, "10", L, 9, "end") + T(27, 99, "−10", L, 9, "end") + T(38, 15.96, "(0, 14.7)", "#c74440", 10) + T(94, 58, "(1.5, 0)", "#c74440", 10) + T(142, 122.04, "(3.0, −14.7)", "#c74440", 10, "end"),
    symXt: `<line x1="30" y1="18" x2="30" y2="108" stroke="#e6e6e6"/><line x1="50" y1="18" x2="50" y2="108" stroke="#e6e6e6"/><line x1="70" y1="18" x2="70" y2="108" stroke="#e6e6e6"/><line x1="90" y1="18" x2="90" y2="108" stroke="#e6e6e6"/><line x1="110" y1="18" x2="110" y2="108" stroke="#e6e6e6"/><line x1="130" y1="18" x2="130" y2="108" stroke="#e6e6e6"/><line x1="150" y1="18" x2="150" y2="108" stroke="#e6e6e6"/><line x1="170" y1="18" x2="170" y2="108" stroke="#e6e6e6"/><line x1="30" y1="108" x2="170" y2="108" stroke="#e6e6e6"/><line x1="30" y1="93" x2="170" y2="93" stroke="#e6e6e6"/><line x1="30" y1="78" x2="170" y2="78" stroke="#e6e6e6"/><line x1="30" y1="63" x2="170" y2="63" stroke="#e6e6e6"/><line x1="30" y1="48" x2="170" y2="48" stroke="#e6e6e6"/><line x1="30" y1="33" x2="170" y2="33" stroke="#e6e6e6"/><line x1="30" y1="18" x2="170" y2="18" stroke="#e6e6e6"/><line x1="30" y1="108" x2="170" y2="108" stroke="currentColor"/><line x1="30" y1="18" x2="30" y2="108" stroke="currentColor"/><polyline points="30.0,108.0 34.0,97.3 38.0,87.4 42.0,78.2 46.0,69.8 50.0,62.1 54.0,55.1 58.0,48.8 62.0,43.3 66.0,38.5 70.0,34.5 74.0,31.2 78.0,28.6 82.0,26.8 86.0,25.7 90.0,25.3 94.0,25.7 98.0,26.8 102.0,28.6 106.0,31.2 110.0,34.5 114.0,38.5 118.0,43.3 122.0,48.8 126.0,55.1 130.0,62.1 134.0,69.8 138.0,78.2 142.0,87.4 146.0,97.3 150.0,108.0" fill="none" stroke="#2d70b3" stroke-width="2.5"/><circle cx="30" cy="108" r="3.5" fill="#2d70b3"/><circle cx="90" cy="25.3125" r="3.5" fill="#2d70b3"/><circle cx="150" cy="108" r="3.5" fill="#2d70b3"/>` + T(16, 22, "y") + T(156, 104, "t (s)", undefined, 10) + T(70, 119, "1", L, 9, "middle") + T(110, 119, "2", L, 9, "middle") + T(150, 119, "3", L, 9, "middle") + T(27, 36, "10", L, 9, "end") + T(90, 18.3125, "(1.5, 11.0)", "#2d70b3", 10, "middle") + T(144, 103, "(3.0, 0)", "#2d70b3", 10, "end"),
    sym: GROUND(110) + path("M15 110 Q90 -20 165 110") + `<line x1="90" y1="45" x2="90" y2="110" stroke="${L}" stroke-dasharray="3 4"/>` + ball(90, 45) + T(48, 100, "up: 1.5 s", B, 11, "middle") + T(124, 96, "down: 1.5 s", B, 11, "middle") + T(90, 124, "same height: same time", undefined, 11, "middle"),
    marb2: `<rect x="5" y="40" width="40" height="80" fill="none" stroke="currentColor" stroke-width="2"/>` + `<path d="M45 40 Q75 42 85 112" fill="none" stroke="${B}" stroke-dasharray="4 3"/><path d="M45 40 Q120 42 132 112" fill="none" stroke="${R}" stroke-dasharray="4 3"/><line x1="45" y1="120" x2="175" y2="120" stroke="currentColor" stroke-width="1.5"/>` + `<line x1="85" y1="113" x2="85" y2="120" stroke="${B}" stroke-width="2"/><line x1="132" y1="113" x2="132" y2="120" stroke="${R}" stroke-width="2"/>` + T(62, 100, "0.8 m", B, 10, "middle") + T(150, 100, "1.6 m", R, 10, "middle") + T(52, 18, "2× the speed: 2× as far", undefined, 11),
    fgTwo: ball(50, 36, 6) + arrow(50, 44, 50, 68, R) + T(56, 62, "F_g", R, 11) + ball(125, 36, 14) + arrow(125, 52, 125, 104, R) + T(131, 96, "F_g", R, 11) + T(90, 118, "bigger F_g, same a = g", undefined, 11, "middle"),
    moon: T(45, 16, "Earth", undefined, 11, "middle") + T(135, 16, "Moon", undefined, 11, "middle") + `<line x1="5" y1="60" x2="85" y2="60" stroke="currentColor" stroke-width="1.5"/><line x1="95" y1="60" x2="175" y2="60" stroke="currentColor" stroke-width="1.5"/>` + BOX(28, 30, 34, 30, "6 kg") + BOX(118, 30, 34, 30, "6 kg") + arrow(45, 64, 45, 120, R) + T(51, 104, "F_g", R, 11) + arrow(135, 64, 135, 74, R) + T(141, 76, "F_g", R, 11) + T(135, 104, "same mass,", undefined, 10, "middle") + T(135, 117, "less F_g", undefined, 10, "middle") + `<line x1="90" y1="6" x2="90" y2="124" stroke="${L}"/>`,
    pairBook: GROUND(110) + `<rect x="30" y="70" width="120" height="6" fill="currentColor"/><line x1="40" y1="76" x2="40" y2="110" stroke="currentColor" stroke-width="3"/><line x1="140" y1="76" x2="140" y2="110" stroke="currentColor" stroke-width="3"/>` + BOX(72, 48, 36, 22) + `<circle cx="90" cy="59" r="3" fill="currentColor"/>` + arrow(90, 59, 90, 22) + T(96, 30, "F_N", undefined, 11) + arrow(90, 59, 90, 96) + T(96, 96, "F_g", undefined, 11) + T(10, 12, "both act on the book", undefined, 11),
    shoe: GROUND(90) + `<path d="M50 90 V62 h22 v16 h40 q10 0 10 12 z" fill="var(--cbg)" stroke="currentColor" stroke-width="2"/>` + arrow(70, 98, 125, 98, G) + T(78, 114, "F_sf on the shoe", G, 11) + T(10, 20, "shoe pushes the ground back,", undefined, 11) + T(10, 34, "ground pushes the shoe forward", undefined, 11),
    elevConst: `<rect x="50" y="6" width="90" height="96" fill="none" stroke="currentColor" stroke-width="2"/>` + BOX(80, 72, 30, 30) + `<circle cx="95" cy="87" r="3" fill="currentColor"/>` + arrow(95, 87, 95, 51) + arrow(95, 87, 95, 123) + T(101, 58, "F_N") + T(101, 118, "F_g", undefined, 11) + arrow(160, 40, 160, 80, B) + T(156, 94, "v", B) + T(6, 50, "a = 0", R, 11) + T(4, 120, "F_N = F_g", undefined, 11),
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
      ["<b>Third law pair:</b> equal and opposite, on different objects, so they never cancel.", "The bigger object pushes harder.", "pair"],
      ["<b>Normal force:</b> not always $mg$. Check the y-direction on ramps, in elevators, and with angled pushes or pulls.", "The normal force always equals the weight.", "ramp"],
      ["<b>Mass:</b> more mass with the same net force means less acceleration. On a frictionless ramp or in free fall, mass cancels.", "Mass always changes the acceleration.", "ramp2"],
      ["<b>Friction:</b> along the surface, against sliding.", "Friction points the way the object moves.", "fric"]],
  };

  /* ---------- Misconception Check cards ---------- */
  // { claim, chain, q, ch, a, miss: [per choice: null | [misconception, line]], fig }
  const CARDS = {
    1: [
      { fig: "toss", figs: ["toss", "tossXt", "tossVt"], claim: "If an object's velocity is zero, its acceleration is zero.",
        chain: ["Acceleration means the velocity is changing: speeding up, slowing down, or changing direction.", "Example: a ball tossed straight up stops for an instant at the top ($v = 0$).", "It is changing direction there: going up a moment ago, coming down a moment later.", "So $a = g = 9.8\\ \\text{m/s}^2$ down, even at the top."],
        q: "Mrs. Luksic tosses a softball straight up. At its highest point, the ball's acceleration is",
        ch: ["zero", "9.8 m/s² down", "9.8 m/s² up", "it depends on how hard she tossed it"], a: 1,
        miss: [["Zero velocity means zero acceleration.", "The velocity is still changing: up a moment ago, down a moment later."], null, ["Gravity flips at the top.", "Gravity pulls down the whole flight, so $a$ never points up."], ["A harder toss means a bigger acceleration.", "A harder toss changes $v_i$, not $a$. Only gravity acts, so $a = g$."]] },
      { fig: "signsFast", claim: "Negative acceleration means slowing down.",
        chain: ["The minus sign only tells you the direction.", "Acceleration in the same direction as the velocity adds to it: speeding up.", "Acceleration in the opposite direction takes away from it: slowing down.", "Example: $v = -8$ m/s and $a = -2$ m/s² both point backward, so the cart speeds up."],
        q: "Mr. Graham's golf cart has a velocity of −8 m/s and an acceleration of −2 m/s². The cart is",
        ch: ["slowing down", "speeding up", "moving at constant speed", "moving in the + direction"], a: 1,
        miss: [["Negative acceleration means slowing down.", "$v$ and $a$ have the same sign, so it speeds up."], null, ["Negative acceleration means no change.", "Any $a$ that isn't zero changes the velocity."], ["The sign of $a$ tells the direction of motion.", "The sign of $v$ tells the direction of motion, and $v$ is negative."]] },
      { fig: "drop", claim: "A heavier object falls faster than a lighter one.",
        chain: ["Ignore air resistance. Only gravity acts on each ball.", "Light ball ($m_1$). Newton's second law:", "$\\Sigma F = m_1 a$", "Only gravity acts, so $\\Sigma F = m_1 g$:", "$m_1 g = m_1 a$", "Divide both sides by $m_1$. The mass cancels:", "$\\cancel{m_1}g = \\cancel{m_1}a$", "$a = g$", "Heavy ball ($m_2$), same steps:", "$\\cancel{m_2}g = \\cancel{m_2}a$", "$a = g$", "Same start, same acceleration: they land at the same time."],
        q: "Mrs. Kraus drops a 5 kg ball and a 1 kg ball from the same height at the same time. Ignore air resistance. Which lands first?",
        ch: ["the 5 kg ball", "the 1 kg ball", "they land at the same time", "you need the height to tell"], a: 2,
        miss: [["Heavier objects fall faster.", "Without air resistance, both fall with $a = g$."], ["Lighter objects fall faster.", "Mass doesn't change the fall. Both have $a = g$."], null, ["You need more numbers.", "Whatever the height, both fall it with the same $a$, so they land together."]] },
      { fig: "tossBack", pool: "tossBack", t: true, claim: "A ball tossed straight up comes back to your hand at the same speed it left with.", chain: ["Ignore air resistance. Start from:", "$v_f^2 = v_i^2 + 2a(y_f - y_i)$", "It comes back to the same height, so $y_f - y_i = 0$:", "$v_f^2 = v_i^2 + 2a(0)$", "$v_f^2 = v_i^2$", "Take the square root. It's moving down now, so take the negative root:", "$v_f = -v_i$", "The same speed, now pointing down."] },
      { fig: "vtCross", figs: ["vtCross", "xtApart"], claim: "Where two lines cross on a velocity–time graph, the objects are at the same place.",
        chain: ["On a v–t graph, the y-values are velocities, not positions.", "Where the lines cross, both have the same y-value, so $v_A = v_B$ at that moment.", "To compare positions, look at an x–t graph of the same two cars (second picture).", "At that same moment their x-values are different: same velocity, different places."],
        q: "On a velocity–time graph, the lines for car A and car B cross at t = 4 s. At t = 4 s, the cars have the same",
        ch: ["position", "velocity", "acceleration", "distance traveled"], a: 1,
        miss: [["Reading a v–t graph like an x–t graph.", "Crossing lines mean the same velocity, not the same place."], null, ["Crossing means the slopes match.", "The slopes are different, so the accelerations are different."], ["Crossing means they've gone the same distance.", "Distance is the area under each line. Crossing lines don't mean the areas match."]] },
      { fig: "xtFlat", figs: ["xtFlat", "vtFlat"], claim: "A flat line on a position–time graph means the object is moving at constant speed.",
        chain: ["On an x–t graph, the slope is the velocity.", "A flat line has a slope of 0.", "So $v = 0$ there: the object is at rest.", "The v–t graph (second picture) shows it: $v = 0$ during the flat part."],
        q: "Phoebe's position–time graph is a flat, horizontal line from 2 s to 5 s. During that time, Phoebe is",
        ch: ["at rest", "moving at constant speed", "speeding up", "slowing down"], a: 0,
        miss: [null, ["Reading an x–t graph like a v–t graph.", "Flat on a v–t graph means constant speed. Flat on an x–t graph means not moving."], ["A line on a graph means motion.", "The position stays the same, so she isn't moving at all."], ["Flat means she's stopping.", "Her position doesn't change at all, so her velocity is zero the whole time."]] },
      { fig: "lap", claim: "If you run one lap around a track, your displacement is the length of the track.",
        chain: ["Displacement is the straight-line change from start to finish.", "One lap ends where it started.", "So the displacement is 0 m.", "The distance is the length of the track (400 m on a standard track)."],
        q: "Mrs. Gordon runs one full lap around a 400 m track and stops where she started. Her displacement is",
        ch: ["400 m", "200 m", "0 m", "−400 m"], a: 2,
        miss: [["Distance and displacement are the same thing.", "400 m is the distance. Displacement only cares about start and finish."], ["Displacement is half the lap.", "She ends where she started, so start to finish is zero."], null, ["Coming back makes it negative.", "She comes back exactly to the start, so the displacement is zero."]] },
      { fig: "xtSteep", figs: ["xtSteep", "vtSteep"], claim: "On a position–time graph, a steeper straight line means a bigger acceleration.",
        chain: ["On an x–t graph, the slope is the velocity.", "Ivy's steeper line means a bigger velocity.", "Each line is straight, so its slope never changes: constant velocity.", "On the v–t graph (second picture), constant velocity is a flat line, so $a = 0$ for both.", "Acceleration shows up as a curve (concavity) on an x–t graph. Straight lines don't curve, so $a = 0$."],
        q: "On a position–time graph, Mr. Peck's line and Ivy's line are both straight, and Ivy's is steeper. Which is true?",
        ch: ["Ivy has the bigger acceleration", "Ivy is moving faster", "they have the same velocity", "Mr. Peck is moving faster"], a: 1,
        miss: [["A steeper x–t line means more acceleration.", "Slope on an x–t graph is velocity. Straight lines mean $a = 0$ for both."], null, ["Straight lines mean the same velocity.", "Different slopes mean different velocities."], ["The less steep line is faster.", "A steeper x–t line covers more distance each second, so Ivy is faster."]] },
      { fig: "vtLine", pool: "vtSlope", t: true, claim: "The slope of a velocity–time graph is the acceleration.", chain: ["The slope of any line:", "$\\text{slope} = \\dfrac{\\text{rise}}{\\text{run}}$", "On a v–t graph, the rise is the change in velocity and the run is the time:", "$\\text{slope} = \\dfrac{v_f - v_i}{t}$", "Now solve $v_f = at + v_i$ for $a$. Subtract $v_i$ from both sides:", "$v_f - v_i = at$", "Divide both sides by $t$:", "$a = \\dfrac{v_f - v_i}{t}$", "Same expression, so the slope of a v–t graph is the acceleration."] },
      { fig: "constV", claim: "An object moving fast must have a big acceleration.",
        chain: ["Acceleration means the velocity is changing: speeding up, slowing down, or changing direction.", "Example: a train cruising at a steady 30 m/s in a straight line.", "It isn't speeding up, slowing down, or turning, so $a = 0$, no matter how fast it goes.", "Newton's second law:", "$a = \\dfrac{F_{net}}{m}$", "With $a = 0$:", "$F_{net} = 0$", "The forces on the train are balanced, even at 30 m/s."],
        q: "Mr. Madigan's train moves along a straight track at a constant 30 m/s. Its acceleration is",
        ch: ["30 m/s²", "0 m/s²", "9.8 m/s²", "it depends on how long it travels"], a: 1,
        miss: [["Fast means a big acceleration.", "Speed and acceleration are different. The velocity doesn't change, so $a = 0$."], null, ["Every moving object has $a = g$.", "$g$ is for free fall. The train isn't falling."], ["Acceleration builds up over time.", "The velocity stays 30 m/s the whole time, so $a = 0$ the whole time."]] },
      { fig: "xtCurve", figs: ["xtCurve", "track1D"], claim: "A curved line on a position–time graph means the object moves along a curved path.",
        chain: ["An x–t graph shows motion in one dimension, along a straight line.", "Its y-value is the position: how far the object is from a reference point ($x = 0$). It is not a picture of the path.", "The slope is the velocity. A curve that keeps getting steeper means the velocity keeps growing.", "So the dog moves away from the reference point faster and faster, in a straight line (second picture)."],
        q: "Mrs. Codding's position–time graph for her dog is a curve that gets steeper and steeper. The dog is",
        ch: ["running in a curve", "speeding up", "slowing down", "moving at constant speed"], a: 1,
        miss: [["The graph is a picture of the path.", "An x–t graph shows position against time. The dog can run in a straight line."], null, ["A curve means slowing down.", "Steeper means a bigger slope, so a bigger velocity."], ["A smooth line means constant speed.", "Only a straight x–t line means constant speed. This slope keeps growing."]] },
      { fig: "speedNum", pool: "speed", t: true, claim: "Speed is never negative, even when the velocity is negative.", chain: ["Velocity has a direction, so it can be negative.", "Speed is just how fast, with no direction.", "Example: $v = -3$ m/s means 3 m/s backward.", "Its speed is 3 m/s."] },
      { fig: "dropDist", claim: "If a dropped object falls for twice as long, it falls twice as far.",
        chain: ["Start from the position equation:", "$y_f = \\dfrac{1}{2}a_y t^2 + v_{iy} t + y_i$", "Dropped from rest: $v_{iy} = 0$. Measure from the release point: $y_i = 0$. Falling: $a_y = -g$. Substitute:", "$y_f = \\dfrac{1}{2}(-g)t^2 + (0)t + 0$", "$y_f = -\\dfrac{1}{2}gt^2$", "So the distance fallen is $\\dfrac{1}{2}gt^2$. It depends on $t^2$, not $t$.", "Twice the time:", "$\\dfrac{1}{2}g(2t)^2 = 4\\left(\\dfrac{1}{2}gt^2\\right)$", "Four times the distance. It keeps speeding up, so each second covers more ground."],
        q: "Ivy's ball is dropped from rest and falls 4.9 m in the first 1.0 s. How far has it fallen after 2.0 s?",
        ch: ["9.8 m", "19.6 m", "14.7 m", "2.5 m"], a: 1,
        miss: [["Twice the time means twice the distance.", "Distance depends on $t^2$: $\\dfrac{1}{2}(9.8)(2.0)^2 = 19.6$ m."], null, ["It falls 14.7 m in 2.0 s.", "14.7 m is how far it falls from 1.0 s to 2.0 s. Add the first 4.9 m: 19.6 m."], ["It covers less distance as it falls.", "It speeds up, so it covers more distance each second, not less."]] },
      { fig: "vtRect", claim: "The area under a velocity–time graph gives the acceleration.",
        chain: ["On a v–t graph, the slope is the acceleration.", "The area under the line is velocity × time.", "Velocity × time is displacement.", "So the area gives the displacement, not the acceleration."],
        q: "Mr. White's velocity–time graph is a flat line at 4 m/s from 0 s to 5 s. The area under the line tells you",
        ch: ["his acceleration: 20 m/s²", "his displacement: 20 m", "his velocity: 20 m/s", "his acceleration: 0.8 m/s²"], a: 1,
        miss: [["Area gives acceleration.", "Slope gives acceleration, and the slope here is zero. Area $= (4)(5) = 20$ m."], null, ["Area gives velocity.", "Velocity is the y-value of the line, 4 m/s. Area = velocity × time = displacement."], ["Divide $v$ by $t$ to get the acceleration.", "That needs a change in velocity. Here $v$ doesn't change, so $a = 0$."]] },
    ],
    2: [
      { fig: "marb", claim: "A ball launched horizontally stays in the air longer than one dropped from the same height.",
        chain: ["The time in the air comes from the y-world. Start from the position equation:", "$y_f = \\dfrac{1}{2}a_y t^2 + v_{iy} t + y_i$", "Both balls: $v_{iy} = 0$ and $a_y = -g$. Measure from the release point, so $y_i = 0$ and the floor is at $y_f = -h$. Substitute:", "$-h = \\dfrac{1}{2}(-g)t^2 + (0)t + 0$", "$-h = -\\dfrac{1}{2}gt^2$", "Multiply both sides by $-2$, then divide both sides by $g$:", "$t^2 = \\dfrac{2h}{g}$", "Take the square root:", "$t = \\sqrt{\\dfrac{2h}{g}}$", "There is no $v_x$ in that equation. Same table, same time.", "The launched ball's $v_x$ only changes how far it goes:", "$x_f = v_x t$"],
        q: "Mrs. Kraus rolls two marbles off the same table at 1 m/s and 3 m/s. Which lands first?",
        ch: ["the 1 m/s marble", "the 3 m/s marble", "they land at the same time", "you need the height of the table"], a: 2,
        miss: [["The slower marble falls more directly, so it lands first.", "Horizontal speed has nothing to do with the y-world."], ["The faster marble lands first.", "Horizontal speed doesn't speed up the fall."], null, ["You need the height to compare times.", "Both fall the same height, whatever it is, so the times match."]] },
      { fig: "top", claim: "A ball launched at an angle has zero velocity at the top of its path.",
        chain: ["In the x-world, $a_x = 0$, so $v_x$ stays the same the whole flight:", "$v_x = v_i\\cos\\theta$", "In the y-world, $v_y$ shrinks to zero at the top.", "At the top, only $v_y$ is zero. The ball is still moving sideways, so its velocity is $v_x$, not zero."],
        q: "Mr. Vincenzo shoots a basketball at 10 m/s at 60° above the horizontal. What is the ball's speed at the top of its path?",
        ch: ["0 m/s", "5.0 m/s", "8.7 m/s", "10 m/s"], a: 1,
        miss: [["The velocity is zero at the top.", "Only $v_y$ is zero. $v_x = (10)\\cos 60° = 5.0$ m/s keeps going."], null, ["The y-component is the one that remains.", "At the top $v_y = 0$. You used $\\sin 60°$, which is the y-world."], ["Speed stays the same the whole flight.", "Gravity slows $v_y$ on the way up, so the speed drops."]] },
      { fig: "plane", claim: "A package dropped from a plane flying level at a constant speed falls straight down and gets left behind.",
        chain: ["The package starts with the plane's $v_x$.", "In the x-world, $a_x = 0$, so the package keeps that $v_x$.", "Package: $x_f = v_x t$", "Plane: $x_f = v_x t$", "Same $v_x$ and same $t$, so the same $x_f$.", "So the package stays right under the plane as it falls."],
        q: "Mr. Lehman drops a package from a plane flying level at a constant velocity. Ignoring air resistance, where is the package when it hits the ground?",
        ch: ["behind the plane", "directly below the plane", "ahead of the plane", "it depends on the package's mass"], a: 1,
        miss: [["A dropped object gets left behind.", "It keeps the plane's $v_x$, so it keeps up with the plane."], null, ["The package speeds up sideways.", "$a_x = 0$, so its $v_x$ never grows."], ["Heavier objects fall differently.", "Mass changes nothing here: $a_x = 0$ and $a_y = -g$ for any package."]] },
      { fig: "accDown", pool: "accDown", t: true, claim: "A projectile's acceleration is $g$ downward the whole flight, even at the top.", chain: ["Once it's launched, only gravity acts on it. Newton's second law:", "$\\Sigma F = ma$", "Only gravity acts, so $\\Sigma F = mg$:", "$mg = ma$", "Divide both sides by $m$. The mass cancels:", "$\\cancel{m}g = \\cancel{m}a$", "$a = g$", "That's $g$ pointing down at every point. At the top $v_y = 0$, but $v_y$ is still changing, so $a$ is still $g$ down."] },
      { fig: "comp", claim: "When θ is measured from the horizontal, the vertical part of the launch velocity is $v_i\\cos\\theta$.",
        chain: ["Draw the velocity triangle with θ measured from the horizontal.", "The side next to θ is horizontal:", "$\\cos\\theta = \\dfrac{v_{ix}}{v_i}$", "Multiply both sides by $v_i$:", "$v_{ix} = v_i\\cos\\theta$", "The side across from θ is vertical:", "$\\sin\\theta = \\dfrac{v_{iy}}{v_i}$", "Multiply both sides by $v_i$:", "$v_{iy} = v_i\\sin\\theta$", "So the vertical part is $v_i\\sin\\theta$, not $v_i\\cos\\theta$."],
        q: "Mr. White kicks a ball at 12 m/s at 40° above the horizontal. The vertical part of its launch velocity ($v_{iy}$) is",
        ch: ["$(12)\\cos 40°$", "$(12)\\sin 40°$", "$12$ m/s", "$(12)\\tan 40°$"], a: 1,
        miss: [["The vertical part always uses cosine.", "With θ from the horizontal, $v_{iy}$ is across from θ, so it uses sine."], null, ["The whole launch speed goes in the y-world.", "Only part of $v_i$ points up. Split it first."], ["Tangent splits a vector.", "Tangent gives an angle from two sides. Use sine for the side across from θ."]] },
      { fig: "tri345", claim: "Walking 3 m east and then 4 m north gives a 7 m displacement.",
        chain: ["Displacements are vectors, so direction matters. East and north are at right angles.", "Added tip to tail, they make a right triangle. The displacement is the hypotenuse. Pythagorean theorem:", "$R = \\sqrt{3^2 + 4^2}$", "$R = \\sqrt{25}$", "$R = 5\\text{ m}$", "5 m, not 7 m."],
        q: "Ivy walks 3 m east and then 4 m north. How big is her displacement?",
        ch: ["7 m", "5 m", "1 m", "12 m"], a: 1,
        miss: [["Vectors add like regular numbers.", "That only works when they point the same way. These are at right angles."], null, ["Subtract the smaller one.", "That only works when they point opposite ways."], ["Multiply the two moves.", "Add vectors tip to tail. The Pythagorean theorem gives 5 m."]] },
      { fig: "river", claim: "A boat aimed straight across a river lands directly across.",
        chain: ["The boat's velocity points straight across.", "At the same time, the current carries it downstream.", "Add the two velocities tip to tail.", "So the boat drifts and lands downstream."],
        q: "Mr. Madigan aims his boat straight across a river that flows to the east. Where does he land on the other side?",
        ch: ["directly across", "downstream (east)", "upstream (west)", "he can't cross"], a: 1,
        miss: [["Where you aim is where you go.", "The current carries the boat east the whole time it crosses."], null, ["The boat fights the current and goes upstream.", "He aims straight across, so nothing pushes him west."], ["A current stops a boat from crossing.", "The current is sideways, so it doesn't change how fast he crosses."]] },
      { fig: "addOrder", claim: "The order you add vectors changes the resultant.",
        chain: ["Add vectors tip to tail.", "North then east, or east then north: both routes end at the same point.", "So the resultant is the same either way.", "Here it is $\\sqrt{5^2 + 12^2} = 13$ m."],
        q: "Mr. Peck runs 5 m north and then 12 m east. Mrs. Gordon starts at the same spot and runs 12 m east and then 5 m north. Compared with Mr. Peck's displacement, Mrs. Gordon's is",
        ch: ["bigger", "smaller", "the same", "in the opposite direction"], a: 2,
        miss: [["The last move counts more.", "Order doesn't matter when you add vectors. Both end 13 m away at the same spot."], ["The first move counts more.", "Order doesn't matter when you add vectors. Both end 13 m away at the same spot."], null, ["Switching the order flips the direction.", "Both end at the same point, so the displacements point the same way."]] },
      { fig: "addOpp", pool: "addOpp", t: true, claim: "Walking 4 m forward and then 3 m back gives a displacement of only 1 m.", chain: ["Displacements are vectors, so direction matters.", "Opposite directions subtract.", "$4 - 3 = 1$ m.", "So a resultant can be smaller than either vector."] },
      { fig: "compSides", claim: "A component of a vector can be bigger than the vector itself.",
        chain: ["A vector and its components make a right triangle.", "The vector is the hypotenuse. The components are the two legs.", "$v_x = v\\cos\\theta$ and $v_y = v\\sin\\theta$.", "$\\cos\\theta$ and $\\sin\\theta$ are never more than 1.", "So a component is never bigger than the vector."],
        q: "Mr. Graham hits a golf ball at 20 m/s at an angle above the horizontal. Which could NOT be its horizontal velocity ($v_{ix}$)?",
        ch: ["8 m/s", "15 m/s", "19 m/s", "25 m/s"], a: 3,
        miss: [["A component can't be that small.", "$v_{ix} = (20)\\cos\\theta$. A steep launch gives a small $v_{ix}$, like 8 m/s."], ["A component has to be much smaller than the vector.", "Any value under 20 m/s works for some angle."], ["A component has to be much smaller than the vector.", "A low, flat launch gives a $v_{ix}$ just under 20 m/s."], null] },
      { fig: "landV", claim: "Just before a horizontally launched object lands, its velocity points straight down.",
        chain: ["In the x-world, $a_x = 0$, so $v_x$ never changes.", "In the y-world:", "$v_{fy} = a_y t + v_{iy}$", "Substitute $v_{iy} = 0$ and $a_y = -g$:", "$v_{fy} = -gt$", "So $v_y$ grows on the way down. Just before landing, it has both $v_x$ and $v_y$.", "So the velocity points down and forward, at an angle."],
        q: "Mr. Lehman rides his bike off the flat end of a dock into a lake. Just before he hits the water, his velocity points",
        ch: ["straight down", "straight forward", "down and forward, at an angle", "down and backward, at an angle"], a: 2,
        miss: [["Falling objects end up moving straight down.", "His $v_x$ never goes away, because $a_x = 0$."], ["Only the launch velocity matters.", "Gravity adds to $v_y$ the whole way down."], null, ["Something pushes him back as he falls.", "Nothing acts sideways, so $v_x$ still points forward."]] },
      { fig: "boatDown", claim: "A kayak paddling downstream on a flowing river moves at the same speed relative to the shore as relative to the water.",
        chain: ["The kayak moves at 4 m/s relative to the water.", "The water itself moves at 3 m/s relative to the shore.", "Going downstream, the two point the same way, so they add.", "So the speed relative to the shore is $4 + 3 = 7$ m/s."],
        q: "Mrs. Codding paddles her kayak downstream at 4 m/s relative to the water. The river flows at 3 m/s. Her speed relative to the shore is",
        ch: ["1 m/s", "4 m/s", "5 m/s", "7 m/s"], a: 3,
        miss: [["Always subtract the current.", "She goes with the current, so the velocities add."], ["The current doesn't count.", "The water carries her too, so add its 3 m/s."], ["Always use the Pythagorean theorem.", "That's for velocities at right angles. These point the same way, so add them."], null] },
      { fig: "heights", pool: "heights", t: true, claim: "A ball launched horizontally from a higher table stays in the air longer.", chain: ["The time in the air comes from the y-world. Both balls start with $v_{iy} = 0$ and fall with $a_y = -g$.", "Solving $y_f = \\dfrac{1}{2}a_y t^2 + v_{iy} t + y_i$ for a fall of $h$ gives:", "$t = \\sqrt{\\dfrac{2h}{g}}$", "A bigger $h$ gives a bigger $t$, so the ball from the higher table takes longer to land."] },
      { fig: "sym", figs: ["sym", "symXt", "symVt"], claim: "On level ground, a kicked ball takes longer to come down than to go up.",
        chain: ["Example: Mr. White kicks a ball up with $v_{iy} = 14.7$ m/s. Graph it like you would in Desmos.", "<b><u>Position graph</u></b>. Start from the position equation:", "$y_f = \\dfrac{1}{2}a_y t^2 + v_{iy} t + y_i$", "Substitute $a_y = -9.8$ m/s², $v_{iy} = 14.7$ m/s, and $y_i = 0$:", "$y = \\dfrac{1}{2}(-9.8)t^2 + 14.7t + 0$", "$y = -4.9t^2 + 14.7t$", "It's a parabola: highest point at $t = 1.5$ s, back to $y = 0$ at $t = 3.0$ s. The two halves are mirror images.", "<b><u>Velocity graph</u></b>. Start from the velocity equation:", "$v_{fy} = a_y t + v_{iy}$", "Substitute the same values:", "$v_y = -9.8t + 14.7$", "At the top, $v_y = 0$ at $t = 1.5$ s. It lands with $v_y = -14.7$ m/s at $t = 3.0$ s.", "The slope stays $-9.8$ the whole time, so it's 1.5 s up and 1.5 s down."],
        q: "Mr. White kicks a ball on level ground. It takes 1.5 s to reach its highest point. How long is it in the air in total?",
        ch: ["1.5 s", "3.0 s", "more than 3.0 s", "less than 3.0 s"], a: 1,
        miss: [["The top is the end of the flight.", "It still has to fall back down, which takes another 1.5 s."], null, ["Falling takes longer than rising.", "Gravity changes $v_y$ at the same rate both ways."], ["Falling is faster than rising.", "It falls the same height with the same $g$, so it takes the same 1.5 s."]] },
      { fig: "marb2", claim: "Rolling a marble off a table twice as fast makes it land four times as far away.",
        chain: ["The time in the air comes from the y-world. Same table, same time:", "$t = \\sqrt{\\dfrac{2h}{g}}$", "In the x-world:", "$x_f = v_x t$", "Twice the speed, same time:", "$x_f = (2v_x)t = 2(v_x t)$", "Twice as far, not four times."],
        q: "A marble rolls off a table at 2.0 m/s and lands 0.80 m from the table. If it rolls off the same table at 4.0 m/s, it lands",
        ch: ["0.80 m away", "1.6 m away", "3.2 m away", "0.40 m away"], a: 1,
        miss: [["Only the table's height sets where it lands.", "The height sets the time. Then $v_x$ sets how far: $x_f = v_x t$."], null, ["Doubling the speed makes it go four times as far.", "$x_f = v_x t$ has no square. The time stays the same, so the distance doubles."], ["A faster marble spends less time in the air.", "The time comes from the y-world, which doesn't change."]] },
    ],
    3: [
      { fig: "puck", claim: "A moving object needs a force in the direction it moves.",
        chain: ["Example: a puck sliding on frictionless ice. Once it leaves the stick, nothing pushes it forward.", "Only two forces act: gravity ($F_g$) down and the ice ($F_N$) up. They balance, so $F_{net} = 0$.", "Newton's second law:", "$a = \\dfrac{F_{net}}{m}$", "$a = \\dfrac{0}{m} = 0$", "With $a = 0$, it isn't speeding up, slowing down, or turning: it keeps sliding."],
        q: "Mr. Peck slides a hockey puck to the right across frictionless ice. After it leaves his stick, which forces act on the puck?",
        ch: ["gravity, normal force, and a force to the right", "gravity and normal force only", "gravity only", "a force to the right only"], a: 1,
        miss: [["A force stays with an object after contact ends.", "The stick stopped touching it. Nothing pushes it forward, and it keeps moving anyway."], null, ["Ice doesn't push on things.", "The ice holds the puck up, so there is a normal force."], ["Moving takes a force.", "With balanced forces, a moving object keeps moving. Gravity and the normal force still act."]] },
      { fig: "crash", claim: "In a crash, the truck pushes harder on the car than the car pushes on the truck.",
        chain: ["The truck and the car push on each other. Those two pushes are a third law pair.", "A third law pair is always equal in size and opposite in direction.", "Newton's second law:", "$a = \\dfrac{F}{m}$", "Same $F$, but the car's $m$ is smaller, so the car gets the bigger acceleration, even though the forces are equal."],
        q: "Mr. Lehman's truck hits a small parked car. During the crash, the force of the truck on the car is",
        ch: ["greater than the force of the car on the truck", "less than the force of the car on the truck", "equal to the force of the car on the truck", "zero, because the car isn't moving"], a: 2,
        miss: [["The bigger or faster object pushes harder.", "They push on each other, so the forces are a third law pair and equal."], ["The car takes more damage, so it pushes harder.", "Damage comes from the car's larger acceleration, not a larger force."], null, ["A parked object can't push back.", "Anything that gets pushed pushes back with an equal force."]] },
      { fig: "elevUp", claim: "The normal force on an object always equals its weight.",
        chain: ["Not always. Example: an elevator speeding up on the way up, so $a$ points up.", "Net force equation:", "$\\Sigma F_y = F_N - F_g = ma$", "Substitute $F_g = mg$:", "$F_N - mg = ma$", "Add $mg$ to both sides:", "$F_N = mg + ma$", "So $F_N$ is bigger than $F_g$ by $ma$."],
        q: "Mr. Jantz stands on a scale in an elevator that is moving up and speeding up. Compared with his weight ($F_g$), the scale reading ($F_N$) is",
        ch: ["greater", "less", "equal", "zero"], a: 0,
        miss: [null, ["The scale reads less when moving up.", "Speeding up going up means the net force is up, so $F_N$ wins."], ["The normal force always equals the weight.", "That's only true when the forces balance. Here he accelerates up."], ["Moving makes you weightless.", "Zero only happens in free fall. The scale still pushes on him."]] },
      { fig: "speedUp", pool: "netDir", t: true, claim: "The net force on an object points the same way as its acceleration.", chain: ["Newton's second law: $a = \\dfrac{F_{net}}{m}$.", "Mass can't be negative, so dividing by it never flips the direction.", "So $F_{net}$ and $a$ point the same way.", "Example: a cart speeding up to the right has $a$ to the right, so the net force points right."] },
      { fig: "carts", claim: "If the same net force pushes a light cart and a heavy cart, they get the same acceleration.",
        chain: ["Newton's second law:", "$a = \\dfrac{F_{net}}{m}$", "The net force is the same for both. Example: a 10 kg cart and a 20 kg cart.", "10 kg cart:", "$a = \\dfrac{F_{net}}{10}$", "20 kg cart:", "$a = \\dfrac{F_{net}}{20}$", "Twice the mass gives half the acceleration."],
        q: "Dr. Shafer pushes a 10 kg cart and a 20 kg cart with the same net force. Compared with the 10 kg cart, the 20 kg cart's acceleration is",
        ch: ["twice as big", "half as big", "the same", "four times as big"], a: 1,
        miss: [["Heavier objects accelerate more.", "More mass resists the change in velocity, so it accelerates less."], null, ["Same force means same acceleration.", "The same net force on more mass gives less acceleration."], ["The change gets squared.", "$a = \\dfrac{F_{net}}{m}$: doubling $m$ halves $a$. Nothing is squared."]] },
      { fig: "rampSf", claim: "A box sitting still on a ramp has no friction on it, because it isn't sliding.",
        chain: ["Gravity has a part that pulls down the ramp: $F_{gx} = mg\\sin\\theta$.", "Net force equation along the ramp:", "$\\Sigma F_x = F_{sf} - mg\\sin\\theta = ma$", "The box stays still, so $a = 0$:", "$F_{sf} - mg\\sin\\theta = 0$", "Add $mg\\sin\\theta$ to both sides:", "$F_{sf} = mg\\sin\\theta$", "So static friction pushes up the ramp, even with no sliding."],
        q: "A box sits at rest on a rough ramp. Which forces act on it?",
        ch: ["gravity and the normal force only", "gravity, the normal force, and static friction up the ramp", "gravity, the normal force, and static friction down the ramp", "gravity only"], a: 1,
        miss: [["Nothing pushes on a box at rest.", "Then $F_{gx}$ would be unbalanced and the box would slide."], null, ["Friction points down the ramp.", "It would slide down, so friction points up, against that."], ["The ramp doesn't push on the box.", "The ramp touches it, so there's a normal force and friction."]] },
      { fig: "tossF", claim: "When a tossed ball stops for an instant at the top, the forces on it are balanced.",
        chain: ["At the top, nothing is touching the ball. Only gravity acts, and nothing balances it.", "Newton's second law:", "$\\Sigma F = ma$", "Only gravity, so $\\Sigma F = mg$:", "$mg = ma$", "$a = g$", "So $a$ points down. $v = 0$ for an instant, but $v$ is still changing: it's turning around.", "So the forces are not balanced, even at the top."],
        q: "At the top of its path, the net force on Mrs. Luksic's tossed softball is",
        ch: ["zero", "its weight, pointing down", "upward", "equal to the force of her throw"], a: 1,
        miss: [["At rest for an instant means balanced forces.", "Only gravity acts, so nothing balances it."], null, ["The throw still pushes it up.", "The throw ended when the ball left her hand."], ["A force stays with an object after contact ends.", "Once the ball leaves her hand, only gravity acts."]] },
      { fig: "fgTwo", claim: "A heavier object falls faster because gravity pulls harder on it.",
        chain: ["Gravity does pull harder on the heavier ball:", "$F_g = mg$", "Bowling ball ($m_1$). Newton's second law with only gravity:", "$m_1 g = m_1 a$", "Divide both sides by $m_1$:", "$\\cancel{m_1}g = \\cancel{m_1}a$", "$a = g$", "Soccer ball ($m_2$), same steps:", "$\\cancel{m_2}g = \\cancel{m_2}a$", "$a = g$", "Bigger force, but more mass to move: both fall with $a = g$."],
        q: "Dr. Shafer drops a 7 kg bowling ball and a 0.5 kg soccer ball. Ignore air resistance. Compared with the soccer ball, the bowling ball has",
        ch: ["a bigger force of gravity and a bigger acceleration", "a bigger force of gravity and the same acceleration", "the same force of gravity and the same acceleration", "the same force of gravity and a bigger acceleration"], a: 1,
        miss: [["A bigger force always means a bigger acceleration.", "The bigger force acts on a bigger mass. $a = \\dfrac{mg}{m} = g$ for both."], null, ["Gravity pulls equally on everything.", "$F_g = mg$, so more mass means more force."], ["Gravity pulls equally, but heavy things fall faster.", "$F_g = mg$ is bigger for the bowling ball, and both fall with $a = g$."]] },
      { fig: "ramp2", pool: "rampA", t: true, claim: "On the same frictionless ramp, a heavy box and a light box speed up at the same rate.", chain: ["No friction, so the net force down the ramp is the part of gravity along it. Net force equation:", "$\\Sigma F_x = mg\\sin\\theta = ma$", "Heavy box ($m_1$):", "$m_1 g\\sin\\theta = m_1 a$", "Divide both sides by $m_1$:", "$\\cancel{m_1}g\\sin\\theta = \\cancel{m_1}a$", "$a = g\\sin\\theta$", "Light box ($m_2$), same steps:", "$\\cancel{m_2}g\\sin\\theta = \\cancel{m_2}a$", "$a = g\\sin\\theta$", "The mass cancels for each, so both have the same acceleration."] },
      { fig: "cruise", claim: "To push a box horizontally across a level floor at constant speed, your push has to be bigger than friction.",
        chain: ["Net force equation:", "$\\Sigma F_x = F_P - F_{kf} = ma$", "Constant speed in a straight line, so $a = 0$:", "$F_P - F_{kf} = 0$", "Add $F_{kf}$ to both sides:", "$F_P = F_{kf}$", "So the push equals friction. A bigger push would make the box speed up."],
        q: "Mr. Jantz pushes horizontally on a box across a rough floor at a constant speed. Compared with the kinetic friction on the box, his push ($F_P$) is",
        ch: ["greater", "equal", "less", "zero"], a: 1,
        miss: [["Moving takes an unbalanced force.", "Constant speed means $a = 0$, so the forces are balanced."], null, ["Friction wins once it's moving.", "Then the box would slow down."], ["Once it's moving, no push is needed.", "Friction would slow it down. He keeps pushing to balance the friction."]] },
      { fig: "moon", claim: "An object's mass is smaller on the Moon.",
        chain: ["Mass is how much stuff an object has, in kg.", "Going to the Moon doesn't remove any stuff.", "Weight is $F_g = mg$, and the Moon's $g$ is smaller.", "So only the weight drops. The mass stays the same."],
        q: "Margot's backpack has a mass of 6 kg on Earth. On the Moon, its mass is",
        ch: ["6 kg", "about 1 kg", "0 kg", "more than 6 kg"], a: 0,
        miss: [null, ["Mass and weight are the same thing.", "Its weight is about one-sixth as big. Its mass stays 6 kg."], ["There's no gravity on the Moon.", "The Moon has gravity, just weaker. Mass doesn't depend on gravity anyway."], ["Less gravity makes things bigger.", "Mass doesn't depend on where the object is."]] },
      { fig: "pairBook", claim: "The normal force and gravity on a book resting on a table are a third law pair.",
        chain: ["A third law pair is A pushing on B and B pushing back on A.", "$F_N$ and $F_g$ both act on the book.", "So they can't be a pair.", "The real pair: Earth pulls down on the book, and the book pulls up on Earth."],
        q: "Earth pulls down on a book resting on a table. The third law partner of that force is",
        ch: ["the table pushing up on the book", "the book pulling up on Earth", "the book pushing down on the table", "nothing, because the book is at rest"], a: 1,
        miss: [["Equal and opposite forces on one object are a pair.", "Both act on the book. A pair acts on two different objects."], null, ["Any force from the book is the partner.", "That's the partner of the table pushing up on the book. Gravity's partner involves Earth."], ["Objects at rest have no third law pairs.", "Every force has a partner, moving or not."]] },
      { fig: "elevConst", claim: "When an elevator moves down at a constant speed, the scale reads less than your weight.",
        chain: ["Net force equation:", "$\\Sigma F_y = F_N - F_g = ma$", "Constant velocity, so $a = 0$:", "$F_N - F_g = 0$", "Add $F_g$ to both sides:", "$F_N = F_g$", "The scale reads your normal weight, whether it moves up, down, or not at all."],
        q: "Mrs. McCarthy stands on a scale in an elevator moving down at a constant speed. Compared with her weight ($F_g$), the scale reading ($F_N$) is",
        ch: ["greater", "less", "equal", "zero"], a: 2,
        miss: [["Moving down pushes you into the floor.", "Constant speed means $a = 0$, so the forces are balanced."], ["Moving down makes you lighter.", "The reading drops only when the acceleration points down. Here $a = 0$."], null, ["Moving down means falling.", "The elevator isn't in free fall. The scale still holds her up."]] },
      { fig: "fric", pool: "fric", t: true, claim: "Kinetic friction points opposite the way an object slides.", chain: ["Kinetic friction acts while two surfaces slide past each other.", "It always pushes against the sliding.", "A box sliding to the left feels friction to the right.", "So kinetic friction points opposite the sliding."] },
      { fig: "shoe", h: true, claim: "Friction always points opposite the way an object moves.",
        chain: ["When she starts running, her shoe pushes back on the ground.", "The ground pushes forward on her shoe. That's static friction.", "That forward push is what speeds her up.", "So friction can point the way she moves."],
        q: "Mrs. Gordon starts running forward from rest. The friction force from the ground on her shoes points",
        ch: ["backward", "forward", "up", "nowhere: her shoes don't slide, so there's no friction"], a: 1,
        miss: [["Friction always points against the motion.", "Static friction keeps her shoe from slipping back, so it points forward."], null, ["Friction pushes up.", "Friction runs along the surface. The ground's upward push is the normal force."], ["No sliding means no friction.", "Static friction acts without sliding. It's what lets her push off."]] },
    ],
  };

  /* ---------- Always, Sometimes, Never: [statement, A|S|N, explanation, figs, honors-only] ---------- */
  const ASN = {
    1: [["An object with zero velocity has zero acceleration.", "S", "True for a book at rest on a table. False for a ball at the top of a toss: $a = g$ there.", [["True: book on a table", "book", 1], ["False: top of a toss", "toss", 0]]],
      ["Negative acceleration means the object is slowing down.", "S", "Only when $v$ is positive. Acceleration in the same direction as the velocity adds to it, and in the opposite direction it takes away. With a negative $v$, a negative $a$ points the same way, so it speeds up.", [["True: $v$ +, $a$ −", "signsSlow", 1], ["False: $v$ −, $a$ −", "signsFast", 0]]],
      ["Two objects dropped from the same height at the same time hit the ground together.", "A", "Without air resistance, only gravity acts: $\\Sigma F = mg = ma$. The mass cancels, so $a = g$ for both.", [["Always: land together", "drop", 1]]],
      ["The size of an object's displacement equals the distance it travels.", "S", "Only if it moves in one direction without turning around.", [["True: one direction", "straight", 1], ["False: turns around", "disp", 0]]],
      ["A flat, horizontal line on a position–time graph means the object is at rest.", "A", "Flat means the position isn't changing. The slope is the velocity, so $v = 0$.", [["Always: flat x–t means $v = 0$", "xtFlat", 1]]],
      ["An object's speed is a negative number.", "N", "Speed is how fast, with no direction, so it's never negative. Velocity can be negative.", [["Never: speed has no sign", "speedNum", 0]]],
      ["An object moving at a constant velocity has zero acceleration.", "A", "Acceleration means speeding up, slowing down, or changing direction. Constant velocity means none of those, so $a = 0$.", [["Always: same $v$, $a = 0$", "constV", 1]]],
      ["The slope of a velocity–time graph gives the acceleration.", "A", "The slope is the change in velocity over time, which is the acceleration.", [["Always: slope = $a$", "vtArea", 1]], true],
      ["An object that is speeding up has a positive acceleration.", "S", "Only when it moves in the + direction. Speeding up means $a$ points the same way as $v$ and adds to it, so moving in the − direction, $a$ is negative.", [["True: $v$ +, $a$ +", "signsUp", 1], ["False: $v$ −, $a$ −", "signsFast", 0]]],
      ["The area under a velocity–time graph gives the displacement.", "A", "The area is velocity × time, which is displacement.", [["Always: area = Δx", "vtRect", 1]]],
      ["The distance an object travels is less than the size of its displacement.", "N", "Distance is never less. It's the same when the object moves one way, and longer when it turns around.", [["Never: 7 m distance, 3 m displacement", "disp", 0]]],
      ["An object with a curved position–time graph is accelerating.", "A", "Curved means the slope changes. Slope is velocity, so the velocity changes.", [["Always: the slope changes", "xtCurve", 1]]],
      ["Two objects with the same velocity are at the same position.", "S", "Only if they happen to be side by side. Velocity tells how fast the position changes, not where the object is.", [["True: side by side", "sameVPos", 1], ["False: same $v$, far apart", "sameVApart", 0]]],
      ["A ball tossed straight up comes back to the height it left from at the same speed it left with.", "A", "Use $v_f^2 = v_i^2 + 2a(y_f - y_i)$. Back at the same height, $y_f - y_i = 0$, so $v_f^2 = v_i^2$: the same speed, pointing down.", [["Always: same speed back", "tossBack", 1]]],
      ["An object's velocity and acceleration point in the same direction.", "S", "True when it's speeding up: acceleration in the same direction adds to the velocity. False when it's slowing down: acceleration in the opposite direction takes away.", [["True: speeding up", "signsUp", 1], ["False: slowing down", "signsSlow", 0]]],
      ["An object dropped from rest falls the same distance each second.", "N", "It speeds up, so each second it covers more distance than the second before.", [["Never: the gaps grow", "dropDist", 0]], true],
      ["A velocity–time line that slopes down means the object is slowing down.", "S", "Look at whether the line moves toward the time axis or away from it. Above the axis, sloping down brings $v$ closer to 0: slowing down. Below the axis, sloping down moves $v$ farther from 0: speeding up in the − direction.", [["True: above the axis, moving toward it", "vtDown", 1], ["False: below the axis, moving away", "vtDownNeg", 0]]]],
    2: [["A projectile's horizontal velocity changes during its flight.", "N", "No force acts sideways, so $a_x = 0$ and $v_x$ stays the same the whole flight.", [["Never: same arrow all flight", "vx", 0]]],
      ["A ball rolled off a table and a ball dropped from the table at the same moment hit the floor together.", "A", "Both start with $v_{iy} = 0$ from the same height and fall with $a_y = -g$, so they take the same time.", [["Always: same heights at each moment", "rollDrop", 1]]],
      ["At the highest point, a projectile's velocity is zero.", "S", "True for a ball tossed straight up. False for an angled launch: $v_x$ keeps going.", [["True: straight up", "straightUp", 1], ["False: angled launch", "top", 0]]],
      ["A projectile's acceleration points straight down.", "A", "Only gravity acts, so $a = g$ downward the whole flight, even at the top.", [["Always: $a$ points down", "accDown", 1]]],
      ["The time a projectile spends in the air depends on its horizontal speed.", "N", "The time in the air comes from the y-world: $t = \\sqrt{\\dfrac{2h}{g}}$ has no $v_x$ in it. $v_x$ only changes how far it goes.", [["Never: same fall, same time", "timeVx", 0]]],
      ["Adding two vectors gives a resultant bigger than either one.", "S", "True when they point the same way. False when they point opposite ways: 4 m forward and 3 m back is only 1 m.", [["True: same direction", "addSame", 1], ["False: opposite directions", "addOpp", 0]]],
      ["The vertical part of a launch velocity is $v_{iy} = v_i\\sin\\theta$.", "S", "True when θ is measured from the horizontal. If θ is measured from the vertical, $v_{iy} = v_i\\cos\\theta$. Check where the angle is.", [["True: θ from horizontal", "comp", 1], ["False: θ from vertical", "compVert", 0]], true],
      ["A projectile's speed is smallest at the top of its path.", "A", "On the way up $v_y$ shrinks to zero, and on the way down it grows. At the top only $v_x$ is left.", [["Always: smallest at the top", "speedTop", 1]], true],
      ["A component of a vector is bigger than the vector itself.", "N", "The vector is the hypotenuse, and the components are the legs. A leg is never longer than the hypotenuse.", [["Never: the legs are shorter", "compSides", 0]]],
      ["Changing the order you add two vectors changes the resultant.", "N", "Added tip to tail in either order, the vectors end at the same point.", [["Never: same end point", "addOrder", 0]]],
      ["A projectile launched upward has zero vertical velocity at its highest point.", "A", "$v_y$ switches from up to down, so it is zero for an instant at the top.", [["Always: $v_y = 0$ at the top", "top", 1]]],
      ["A projectile's velocity points straight down just before it lands.", "S", "True for a ball tossed straight up or dropped. Anything launched with a $v_x$ keeps it, so it lands at an angle.", [["True: tossed straight up", "straightUp", 1], ["False: launched sideways", "landV", 0]]],
      ["A ball launched horizontally from a greater height spends more time in the air.", "A", "Time comes from the y-world: $t = \\sqrt{\\dfrac{2h}{g}}$. A bigger $h$ means a bigger $t$.", [["Always: higher, longer", "heights", 1]]],
      ["A kayak's speed relative to the shore is bigger than its speed relative to the water.", "S", "True going downstream, where the current adds. False going upstream, where the current subtracts.", [["True: downstream", "boatDown", 1], ["False: upstream", "boatUp", 0]]],
      ["For a projectile that lands at the height it was launched from, the time going up equals the time coming down.", "A", "Example with $v_{fy} = a_y t + v_{iy}$: kicked up at 14.7 m/s, it takes 1.5 s to slow to 0 at the top, and 1.5 s to speed back up to 14.7 m/s on the way down.", [["Always: time up = time down", "sym", 1]], true],
      ["Adding two vectors at right angles gives a resultant equal to the sum of their sizes.", "N", "Use the Pythagorean theorem. 3 m and 4 m at right angles give 5 m, not 7 m.", [["Never: 5 m, not 7 m", "tri345", 0]], true]],
    3: [["If the net force on an object is zero, the object is at rest.", "S", "It could also be moving at constant velocity. Misconception: zero net force means at rest.", [["True: at rest", "rest", 1], ["False: sliding at constant $v$", "slide", 0]]],
      ["The normal force on an object equals its weight.", "S", "True on a level floor with no other vertical forces: $F_N - F_g = 0$. False on a ramp, where $F_N = mg\\cos\\theta$, in an accelerating elevator, or with an angled push or pull.", [["True: level floor", "level", 1], ["False: on a ramp", "ramp", 0]]],
      ["An object speeding up in a straight line has a net force in the direction of its velocity.", "A", "Speeding up means $a$ points along $v$, and the net force points along $a$.", [["Always: $F_{net}$ along $v$", "speedUp", 1]]],
      ["The two forces in a third law pair cancel each other.", "N", "They act on different objects, so they never cancel. Misconception: equal and opposite means they cancel.", [["Never: one force on each object", "pair", 0]]],
      ["On the same frictionless ramp, a heavier box has a larger acceleration.", "N", "$a = g\\sin\\theta$. The mass cancels.", [["Never: same ramp, same $a$", "ramp2", 0]]],
      ["Kinetic friction points opposite the direction an object slides along the surface.", "A", "Kinetic friction always opposes sliding.", [["Always: against sliding", "fric", 1]]],
      ["A force from a throw keeps acting on a ball after it leaves the hand.", "N", "Once contact ends, so does the force. Only gravity acts. Misconception: a force stays with an object after contact ends.", [["Never: only gravity after release", "thrown", 0]]],
      ["A box at rest on a rough ramp, with nothing else touching it, has a friction force on it.", "A", "Gravity pulls it down the ramp with $mg\\sin\\theta$. The box stays still, so $F_{sf} = mg\\sin\\theta$, or the box would slide.", [["Always: static friction holds it", "rampSf", 1]], true],
      ["In the same place, an object with more mass has a larger force of gravity on it.", "A", "$F_g = mg$, so more mass means a larger force of gravity. It still falls with the same $a = g$.", [["Always: bigger $m$, bigger $F_g$", "fgTwo", 1]]],
      ["An object with balanced forces is slowing down.", "N", "Balanced forces mean $a = 0$: it's at rest or moving at constant velocity. Misconception: an object slows down unless something keeps pushing it.", [["Never: balanced means constant $v$", "cruise", 0]]],
      ["An object's mass changes when it goes to the Moon.", "N", "Mass is how much stuff it has. Only its weight, $F_g = mg$, changes.", [["Never: same mass, less weight", "moon", 0]]],
      ["Friction points opposite the direction an object moves.", "S", "True for a box sliding across the floor. False when you start running: static friction on your shoe points forward.", [["True: sliding box", "fric", 1], ["False: running start", "shoe", 0]], true],
      ["The scale reading in an elevator equals your weight.", "S", "From $F_N - F_g = ma$: true at rest or at constant velocity ($a = 0$). False while the elevator speeds up or slows down ($a \\neq 0$).", [["True: constant velocity", "elevConst", 1], ["False: speeding up going up", "elevUp", 0]]],
      ["An object with a net force on it is accelerating.", "A", "$a = \\dfrac{F_{net}}{m}$, so any net force gives an acceleration.", [["Always: net force, acceleration", "speedUp", 1]]],
      ["The normal force and gravity on a book resting on a table are a third law pair.", "N", "Both act on the book. A third law pair acts on two different objects.", [["Never: both on the book", "pairBook", 0]]],
      ["If the net force on a moving object becomes zero, the object stops.", "N", "With zero net force, $a = 0$, so it keeps moving at the same velocity.", [["Never: it keeps sliding", "puck", 0]]]],
  };

  /* practice-question pool for each Always, Sometimes, Never statement (same order as ASN[u]) */
  const ASNP = {
    1: ["toss", "signsFast", "drop", "lap", "xtFlat", "speed", "constV", "vtSlope", "signsFast", "vtRect", "lap", "xtCurve", "vtCross", "tossBack", "signsFast", "dropDist", "vtDown"],
    2: ["plane", "marb", "top", "accDown", "marb", "addOpp", "comp", "top", "compSides", "addOrder", "top", "landV", "heights", "boatDown", "sym", "tri345"],
    3: ["cruise", "normal", "netDir", "pairBook", "rampA", "fric", "tossF", "rampSf", "fgTwo", "cruise", "moon", "shoe", "elevConst", "netDir", "pairBook", "puck"],
  };
  // online practice type for each misconception pool (Riley 12-14: link to the notes + more practice);
  // the first type the class has wins, and the notes are that section's slides
  const PRAC = {
    toss: ["tossUp"], signsFast: ["speedUp"], drop: ["dropped"], vtCross: ["vtGraph"], xtFlat: ["xtGraph"], lap: ["outBack"], xtSteep: ["xtGraph"],
    constV: ["speedUp"], xtCurve: ["matchGraphs"], vtDown: ["vtGraph"], dropDist: ["propU1", "dropped"], vtRect: ["vtGraph"], speed: ["outBack"], vtSlope: ["vtGraph"], tossBack: ["tossUp"],
    marb: ["horizLaunch"], top: ["angledLevel"], plane: ["horizLaunch"], comp: ["components"], tri345: ["perpWalk"], river: ["relVelPerp"], addOrder: ["graphicalAdd"],
    compSides: ["components"], landV: ["velFlight", "velFlightGeneral"], boatDown: ["relVelPerp"], sym: ["angledLevel"], marb2: ["propU2"], accDown: ["angledLevel"],
    addOpp: ["graphicalAdd"], heights: ["horizBackward"],
    puck: ["drawFBD"], crash: ["thirdLaw"], elevUp: ["elevator"], carts: ["propU3"], rampSf: ["staticKinetic"], tossF: ["drawFBD"], fgTwo: ["propU3"],
    cruise: ["levelPull"], moon: ["propU3"], pairBook: ["thirdLaw"], elevConst: ["elevator"], shoe: ["staticKinetic"], normal: ["normalForce"],
    netDir: ["levelPull"], rampA: ["rampFrictionless"], fric: ["staticKinetic"],
  };
  const helpLinks = (c, key) => {
    const P = window.PRACTICE || {}, slug = t => t.replace(/[.–]/g, "-").replace(/-+/g, "-");
    for (const k of PRAC[key] || []) for (const un of c.units || []) for (const it of un.items || []) {
      if (it.kind !== "section" || !(it.practice || []).includes(k) || !P[k]) continue;
      const pdf = window.deckHref && it.deck ? window.deckHref(it.deck) : null;
      return `<p class="chelp">${pdf ? `Notes: <a href="${pdf}" target="_blank" rel="noopener">${it.sec} ${it.title}</a> · ` : ""}More practice: <a href="#${c.id}-${slug(it.sec)}-practice.${k}">${P[k].name}</a></p>`;
    }
    return "";
  };
  // all the test-style questions for one misconception: the card's own question first, then the bank
  const pool = (u, key) => {
    const card = CARDS[u].find(x => (x.pool || x.fig) === key && x.q);
    return (card ? [{ q: card.q, ch: card.ch, a: card.a, miss: card.miss }] : []).concat((window.CONCEPT_BANK || {})[key] || []);
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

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
  // equation-only lines are centered display math; "Label: $eq$" splits into a note + a centered equation
  const chainLine = t => {
    let m = t.match(/^\$([^$]+)\$\.?$/);
    if (m) return `<div class="ceq">$\\displaystyle ${m[1]}$</div>`;
    m = t.match(/^([^$]*:)\s*\$([^$]+)\$\.?$/);
    if (m) return `<p class="cnote">${m[1]}</p><div class="ceq">$\\displaystyle ${m[2]}$</div>`;
    return `<p class="cnote">${t}</p>`;
  };
  /* Always, Sometimes, Never: scenario first, then labeled steps with the work; the step where the
     misconception breaks is a red callout; wrap-up line + red Misconception box (Riley 12-18; data in asn-expl.js) */
  const scenLine = (t, k) => {
    if (t[0] === ">") return `<p class="cxstep"><b>Step ${k}:</b> ${t.slice(1)}</p>`;
    if (t[0] === "#") return `<div class="cxfbd">${sv(t.slice(1))}</div>`;
    if (t[0] === "!") return `<div class="cxbrk"><b>This is where the misconception breaks.</b> ${t.slice(1)}</div>`;
    const m = t.match(/^\$([^$]+)\$( \(.*\))?$/);
    if (m) return `<div class="ceq">$\\displaystyle ${m[1]}$${m[2] || ""}</div>`;
    return `<p class="cxp">${t}</p>`;
  };
  const scenHtml = (ex, ok, pick, ans) => {
    const n = ex.s.length, why = n > 1 ? "Walk through the two scenarios to see why." : "Walk through this scenario to see why.";
    return `<div class="cxres ${ok ? "ok" : "bad"}">${ok ? `<span class="cok">✓ ${ans}.</span>` : `<span class="cbad">✗ Your answer: ${pick}.</span> The answer is <b>${ans}</b>.`} ${why}</div>` + scenBody(ex);
  };
  // the scenarios + wrap-up + Misconception box (shared by Always, Sometimes, Never and the Misconception Check cards)
  const scenBody = ex => {
    const n = ex.s.length;
    return ex.s.map(([sit, fig, lines, verdict, t], i) => {
        let k = 0;
        return `<div class="cxsc"><div class="cxpic">${[].concat(fig).map(sv).join("")}</div><div class="cxbody">
          <p class="cxh">${n > 1 ? `Scenario ${i + 1}` : "Scenario"}</p><p class="cxsit">${sit}</p>
          ${lines.map(x => scenLine(x, x[0] === ">" ? ++k : k)).join("")}
          <p class="cxv ${t ? "t" : "f"}">${t ? "✓" : "✗"} ${verdict}</p></div></div>`;
      }).join("")
      + `<p class="cxso">${ex.so}</p>`
      + `<div class="cxmis"><p class="cxmh">Misconception: “${ex.mis[0]}”</p><p>${ex.mis[1]}</p></div>`;
  };
  const chainHtml = ch => `<div class="cchain">${ch.map(chainLine).join("")}</div>`;
  const TITLES = { ideas: "Big Ideas Sheet", misconceptions: "Misconception Check", asn: "Always, Sometimes, Never" };
  const UNITS = { 1: "Unit 1: 1D Kinematics", 2: "Unit 2: Vectors and Projectile Motion", 3: "Unit 3: Forces and Newton's Laws" };
  const INTRO = {
    ideas: "The ideas the midterm tests most, with the wrong version people pick. Read one unit at a time. Printing it gives you all three units.",
    misconceptions: "Each card is a statement about physics. Some are true, and some are mistakes a lot of students make. Pick True or False, read why, then try the test question. Ignore air resistance.",
    asn: "Is each statement always true, sometimes true, or never true? Ignore air resistance.",
  };
  const keep = (cls, it) => cls === "honors" || !(Array.isArray(it) ? it[4] : it.h);

  // Misconception Check shows one card at a time with Back/Next + progress dots (Riley 12-15)
  const ONE = true;
  window.CONCEPT_VIEW = function (app, c, kind, un) {
    const cls = c.id, u = [1, 2, 3].includes(un) ? un : 1;
    document.title = `${TITLES[kind]} · ${c.name}`;
    const href = (k, n) => `#${cls}-midterm-${k}-u${n}`;
    const others = Object.keys(TITLES).filter(k => k !== kind).map(k => `<a href="${href(k, u)}">${TITLES[k]}</a>`).join(" · ");
    let body = "";
    if (kind === "ideas") {
      body = [1, 2, 3].map(n => `<div class="cunit${n === u ? "" : " coff"}"><h2>${UNITS[n]}</h2><div class="clist">${IDEAS[n].map(r => `<div class="crow">${sv(r[2])}<div class="ctx"><p>${r[0]}</p><div class="cmis"><b>Misconception:</b> ${r[1]}</div></div></div>`).join("")}</div></div>`).join("");
    } else if (kind === "misconceptions") {
      const cards = CARDS[u].filter(x => keep(cls, x));
      body = `<h2>${UNITS[u]}</h2>` + (ONE ? `<div class="cnav"><button class="cb cprev" aria-label="Previous card">‹ Back</button><span class="cpos"></span><button class="cb cfwd">Next ›</button></div>` : "")
        + cards.map((x, i) => `
        <div class="cmcard" data-i="${i}">
          <p class="cnum">Card ${i + 1} of ${cards.length}</p>
          <p class="cclaim">“${x.claim}”</p>
          <div class="cbtns"><button class="cb" data-ag="1">True</button><button class="cb" data-ag="0">False</button></div>
          <div class="chide crev">
            <p class="cagr"></p>
            ${(window.CARD_EXPL || {})[u] && window.CARD_EXPL[u][CARDS[u].indexOf(x)] ? `<div class="cxwrap">${scenBody(window.CARD_EXPL[u][CARDS[u].indexOf(x)])}</div>`
              : `<div class="cphys"><div class="cpic">${(x.figs || [x.fig]).map(sv).join("")}</div><div><b>Explanation</b>${chainHtml(x.chain)}</div></div>`}
            <div class="ctest" data-pool="${x.pool || x.fig}" data-first="1"></div>
            ${ONE && i < cards.length - 1 ? `<p class="cnextcard"><button class="cb cfwd2">Next card ›</button></p>` : ""}
          </div>
        </div>`).join("");
    } else {
      const list = ASN[u].filter(x => keep(cls, x));
      body = `<h2>${UNITS[u]}</h2><p class="cscore" id="cscore">0 of ${list.length} answered</p><div class="casn">${list.map((q, i) => `<div class="cq" data-i="${i}"><p class="cnum">${i + 1} of ${list.length}</p><p class="cstmt">${q[0]}</p>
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

    /* test-style question with "Practice another one" (Riley 12-14) */
    const showQ = el => {
      const x = el._qs[el._i % el._qs.length], order = shuffle([0, 1, 2, 3]);
      el._x = x; el._order = order;
      el.innerHTML = `<b>How it shows up on the test:</b> ${x.q}
        <div class="cchoices">${order.map((k, j) => `<button class="cb" data-k="${k}">(${LTR[j]}) ${x.ch[k]}</button>`).join("")}</div>
        <div class="cfb"></div>
        <div class="cnextrow" hidden><button class="cb cnext">Practice another one ›</button>${helpLinks(c, el.dataset.pool)}</div>`;
      tex(el);
    };
    const initQ = el => {
      const qs = pool(u, el.dataset.pool);
      el._qs = el.dataset.first ? [qs[0]].concat(shuffle(qs.slice(1))) : shuffle(qs);
      el._i = 0; showQ(el);
    };
    root.querySelectorAll(".ctest[data-pool]").forEach(initQ);
    root.addEventListener("click", e => {
      const b = e.target.closest(".ctest button"); if (!b) return;
      const el = b.closest(".ctest");
      if (b.classList.contains("cnext")) { el._i++; showQ(el); el.querySelector(".cchoices .cb").focus(); return; }
      const x = el._x, k = +b.dataset.k, L = j => LTR[el._order.indexOf(j)], fb = el.querySelector(".cfb");
      b.parentNode.querySelectorAll("button").forEach(y => { y.disabled = true; if (+y.dataset.k === x.a) y.classList.add("cright"); });
      if (k === x.a) fb.innerHTML = `<p class="cok">✓ Your answer: ${L(k)}. Correct.</p>`;
      else {
        b.classList.add("cwrong");
        fb.innerHTML = `<p><span class="cbad">✗ Your answer: ${L(k)}.</span> The answer is ${L(x.a)}.</p><p class="cmis"><b>Misconception:</b> ${x.miss[k][0]}</p><p>${x.miss[k][1]}</p>`;
      }
      tex(fb);
      el.querySelector(".cnextrow").hidden = false;
    });

    if (kind === "misconceptions") {
      const cards = CARDS[u].filter(x => keep(cls, x));
      root.addEventListener("click", e => {
        const b = e.target.closest("button[data-ag]"); if (!b) return;
        const card = b.closest(".cmcard");
        if (b.dataset.ag !== undefined) {
          b.parentNode.querySelectorAll("button").forEach(y => y.disabled = true);
          const x = cards[+card.dataset.i], ok = (b.dataset.ag === "1") === !!x.t;
          b.classList.add(ok ? "cyes" : "cno");
          card.querySelector(".cagr").innerHTML = x.t
            ? (ok ? `<span class="cok">✓ Right. This one is true.</span>` : `<span class="cbad">✗ This one is actually true.</span>`)
            : (ok ? `<span class="cok">✓ Right. This one is false.</span>` : `<span class="cbad">✗ This one is false.</span> It sounds right, but it's a common misconception.`);
          card.querySelector(".crev").classList.remove("chide"); card.classList.add("cdone");
          return;
        }
      });
      if (ONE) {
        const all = [...root.querySelectorAll(".cmcard")], pos = root.querySelector(".cpos");
        let at = 0;
        const go = n => { at = Math.max(0, Math.min(all.length - 1, n)); all.forEach((el, j) => el.hidden = j !== at);
          pos.innerHTML = all.map((el, j) => `<i class="cdot${j === at ? " on" : ""}${el.classList.contains("cdone") ? " done" : ""}"></i>`).join("");
          root.querySelector(".cprev").disabled = at === 0; root.querySelector(".cfwd").disabled = at === all.length - 1; };
        root.addEventListener("click", e => { if (e.target.closest(".cprev")) go(at - 1); else if (e.target.closest(".cfwd, .cfwd2")) { go(at + 1); if (e.target.closest(".cfwd2")) root.scrollIntoView({ block: "start" }); } else if (e.target.closest("button[data-ag]")) go(at); });
        go(0);
      }
    }
    if (kind === "asn") {
      const list = ASN[u].filter(x => keep(cls, x));
      let got = 0, done = 0;
      root.addEventListener("click", e => {
        const b = e.target.closest(".cq .cbtns button"); if (!b) return;
        const qd = b.closest(".cq"), q = list[+qd.dataset.i], ok = b.dataset.x === q[1];
        b.parentNode.querySelectorAll("button").forEach(y => { y.disabled = true; if (y.dataset.x === q[1]) y.classList.add("cyes"); });
        if (!ok) b.classList.add("cno");
        done++; if (ok) got++;
        const fb = qd.querySelector(".cfb");
        const ex = (window.ASN_EXPL || {})[u] && window.ASN_EXPL[u][ASN[u].indexOf(q)];
        fb.innerHTML = (ex ? scenHtml(ex, ok, NAME[b.dataset.x], NAME[q[1]])
          : (ok ? `<span class="cok">✓ ${NAME[q[1]]}.</span> ` : `<span class="cbad">✗ Your answer: ${NAME[b.dataset.x]}.</span> The answer is ${NAME[q[1]]}. `) + misLine(q[2])
          + `<div class="cfigs">${q[3].map(([cap, k, t]) => `<div class="cfig"><b class="${t ? "cok" : "cbad"}">${cap}</b>${sv(k)}</div>`).join("")}</div>`)
          + `<div class="ctest" data-pool="${ASNP[u][ASN[u].indexOf(q)]}"></div>`;
        tex(fb);
        initQ(fb.querySelector(".ctest"));
        app.querySelector("#cscore").textContent = done < list.length ? `${done} of ${list.length} answered · ${got} right` : `Done: ${got} of ${list.length} right`;
      });
    }
  };
  window.CONCEPTS = { IDEAS, CARDS, ASN, ASNP, TITLES, fig: sv };
})();
