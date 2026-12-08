// Unit 1 Measurement online practice (engine: js/ps-practice.js). Pictures of tools are drawn here as SVG.
(function () {
  const { esc, pick, shuffle, sample, rint } = window.PSP;
  const L1 = [["Volume", "The amount of space an object takes up"], ["Mass", "The amount of matter in an object"],
    ["Length", "The distance from one point to another"], ["Time", "How long an event lasts"], ["Temperature", "How hot or cold something is"],
    ["Balance", "A tool used to measure mass"], ["Graduated Cylinder", "A tool used to measure the volume of a liquid"],
    ["Meter Stick", "A tool used to measure length"], ["Thermometer", "A tool used to measure temperature"],
    ["Metric System", "A system of measurement based on powers of 10"], ["SI Units", "The standard units scientists around the world use, like the meter, kilogram, and second"]];
  const L2V = [["Accuracy", "How close a measurement is to the true or accepted value"], ["Precision", "How close repeated measurements are to each other"],
    ["Qualitative", "Data that describes qualities with words, like color or smell"], ["Quantitative", "Data that uses numbers and units"]];
  const match = (list, n) => { const rows = sample(list, n); return { target: "Recognize or recall terms", how: "Match the terms provided below to their definitions.", kind: "match",
    bank: list.map(x => x[0]), rows: rows.map(([a, q]) => ({ q, a })) }; };

  // ---------- pictures ----------
  function target(kind) {
    // kind: Both (tight, centered), Precision (tight, off center), Accuracy (spread, centered), Neither (spread, off center)
    const tight = kind === "Both" || kind === "Precision", center = kind === "Both" || kind === "Accuracy";
    const ang = Math.random() * 6.28, cx = center ? 60 : 60 + 30 * Math.cos(ang), cy = center ? 60 : 60 + 30 * Math.sin(ang);
    let s = `<svg class="fig" viewBox="0 0 120 120" width="110" height="110" aria-label="dart board">`;
    [54, 40, 26, 12].forEach(r => s += `<circle cx="60" cy="60" r="${r}" fill="none" stroke="#000"/>`);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.256 + Math.random() * 0.5, d = tight ? 3 + Math.random() * 4 : 18 + Math.random() * 20;
      let x = (center && !tight ? 60 : cx) + d * Math.cos(a), y = (center && !tight ? 60 : cy) + d * Math.sin(a);
      const r = Math.hypot(x - 60, y - 60); if (r > 50) { x = 60 + (x - 60) * 50 / r; y = 60 + (y - 60) * 50 / r; } // stay on the board
      s += `<text x="${x}" y="${y + 4}" font-size="13" font-weight="bold" text-anchor="middle">×</text>`;
    }
    return s + `</svg>`;
  }
  // ruler: object ends at L cm (two decimals); a window from a to a + 4 cm, 1 mm = 10 px
  function ruler(L) {
    const a = Math.max(0, Math.floor(L) - 2), px = c => 20 + (c - a) * 100;
    let s = `<svg class="fig" viewBox="0 0 440 120" width="440" height="120" aria-label="ruler">`;
    s += `<rect x="${a ? 10 : px(0)}" y="22" width="${px(L) - (a ? 10 : px(0))}" height="26" fill="#fff" stroke="#000" stroke-width="2"/><text x="${px(a) + 4}" y="40" font-size="13">object</text>`;
    s += `<rect x="10" y="52" width="420" height="56" fill="#fff" stroke="#000"/>`;
    for (let mm = 0; mm <= 40; mm++) { const x = px(a) + mm * 10, h = mm % 10 === 0 ? 22 : mm % 5 === 0 ? 15 : 9;
      s += `<line x1="${x}" y1="52" x2="${x}" y2="${52 + h}" stroke="#000"/>`; if (mm % 10 === 0) s += `<text x="${x}" y="96" font-size="14" text-anchor="middle">${a + mm / 10}</text>`; }
    s += `<text x="425" y="104" font-size="12" text-anchor="end">cm</text></svg>`;
    return s;
  }
  // graduated cylinder window: 1 mL marks, meniscus bottom at V (one decimal), 1 mL = 14 px
  function cylinder(V) {
    const lo = Math.floor(V / 5) * 5 - 5, y = v => 230 - (v - lo) * 14;
    let s = `<svg class="fig" viewBox="0 0 160 250" width="140" height="220" aria-label="graduated cylinder">`;
    s += `<rect x="40" y="10" width="80" height="230" fill="#fff" stroke="#000" stroke-width="2"/>`;
    s += `<path d="M41 ${y(V) - 7} Q80 ${y(V) + 7} 119 ${y(V) - 7} L119 240 L41 240 Z" fill="#ddd" stroke="none"/><path d="M41 ${y(V) - 7} Q80 ${y(V) + 7} 119 ${y(V) - 7}" fill="none" stroke="#000" stroke-width="1.5"/>`;
    for (let v = lo; v <= lo + 15; v++) { const yy = y(v); if (yy < 12) continue;
      s += `<line x1="40" y1="${yy}" x2="${v % 5 === 0 ? 72 : 58}" y2="${yy}" stroke="#000"/>`; if (v % 5 === 0) s += `<text x="76" y="${yy + 5}" font-size="14">${v}</text>`; }
    return s + `<text x="125" y="30" font-size="12">mL</text></svg>`;
  }
  // thermometer window: 1 °C marks, column top at T (one decimal), 1 °C = 14 px
  function thermo(T) {
    const lo = Math.floor(T / 5) * 5 - 5, y = t => 230 - (t - lo) * 14;
    let s = `<svg class="fig" viewBox="0 0 160 250" width="140" height="220" aria-label="thermometer">`;
    s += `<rect x="60" y="10" width="26" height="230" rx="13" fill="#fff" stroke="#000" stroke-width="2"/><rect x="69" y="${y(T)}" width="8" height="${240 - y(T)}" fill="#000"/>`;
    for (let t = lo; t <= lo + 15; t++) { const yy = y(t); if (yy < 14) continue;
      s += `<line x1="86" y1="${yy}" x2="${t % 5 === 0 ? 104 : 95}" y2="${yy}" stroke="#000"/>`; if (t % 5 === 0) s += `<text x="108" y="${yy + 5}" font-size="14">${t}</text>`; }
    return s + `<text x="120" y="30" font-size="12">°C</text></svg>`;
  }
  const TOOLS = ["Ruler", "Graduated cylinder", "Thermometer", "Triple-beam balance", "Stopwatch"];
  const UNITS = ["cm", "mL", "°C", "g", "s"];
  // a reading: L3 = estimate one digit past the smallest mark; L2 = within one mark
  function reading(kind, strict) {
    if (kind === "ruler") { const L = rint(120, 385) / 100; return { pic: ruler(L), v: L, unit: "cm", tool: "Ruler", dp: 2, abs: strict ? 0.021 : 0.1 }; }
    if (kind === "cyl") { const V = rint(120, 880) / 10; return { pic: cylinder(V), v: V, unit: "mL", tool: "Graduated cylinder", dp: 1, abs: strict ? 0.21 : 1 }; }
    const T = rint(120, 880) / 10; return { pic: thermo(T), v: T, unit: "°C", tool: "Thermometer", dp: 1, abs: strict ? 0.21 : 1 };
  }
  const readSection = (strict) => {
    const rs = shuffle(["ruler", "cyl", "thermo"]).slice(0, strict ? 3 : 2).map(k => reading(k, strict));
    return { target: strict ? "Correctly read a measuring tool to the correct number of decimal places" : "Correctly read a measuring tool to the correct number of decimal places, within one decimal place",
      how: strict ? "Read each measurement. Estimate one digit past the smallest marks." : "Read each measurement, then name the tool and the unit.",
      kind: "table", head: ["Tool", "Measurement", "Unit", ...(strict ? [] : ["Measuring tool"])],
      rows: rs.map(r => ({ qh: r.pic, cells: [{ num: r.v, abs: r.abs, dp: strict ? r.dp : undefined, show: r.v.toFixed(r.dp) }, { opts: UNITS, a: r.unit }, ...(strict ? [] : [{ opts: TOOLS, a: r.tool }])] })),
      tip: strict ? "The last digit you write is your best guess between the smallest marks: a ruler with mm marks reads to 0.01 cm; 1 mL and 1 °C marks read to 0.1." : "Read the bottom of the curve (the meniscus) on a graduated cylinder." };
  };
  const QUAL = ["The solution turned bright blue", "The gas smelled like rotten eggs", "The metal felt smooth", "The plant's leaves were wilted", "The liquid was cloudy", "The flame was orange"];
  const QUANT = ["The plant grew 4.5 cm", "The water was 23 °C", "The rock's mass was 12.6 g", "The reaction took 45 seconds", "The beaker held 250 mL", "The car traveled 30 meters"];
  const QTY = ["Length", "Temperature", "Volume", "Time", "Mass"], UNIT_WORDS = ["Gram", "Seconds", "Liters", "Meter", "Kilogram", "Degrees Celsius", "Milliliter"];
  const QROW = [["Mass", "Triple-beam balance", "grams (g)"], ["Length", "Meter stick", "meters (m)"], ["Volume", "Graduated cylinder", "milliliters (mL)"],
    ["Temperature", "Thermometer", "degrees Celsius (°C)"], ["Time", "Stopwatch", "seconds (s)"]];
  const PRE = { k: 3, h: 2, da: 1, "": 0, d: -1, c: -2, m: -3 }, BASE = { m: "meters", g: "grams", L: "liters" };
  function metric() {
    const b = pick(["m", "g", "L"]), ps = Object.keys(PRE), p1 = pick(ps), p2 = pick(ps.filter(x => x !== p1 && Math.abs(PRE[x] - PRE[p1]) <= 3));
    const v = pick([rint(11, 999) / 100, rint(101, 9999) / 10, rint(2, 950)]), ans = v * Math.pow(10, PRE[p1] - PRE[p2]);
    return { q: `${v} ${p1}${b} = ___ ${p2}${b}`, cells: [{ num: Number(ans.toPrecision(10)), tol: 1e-6, unit: `${p2}${b}`, show: String(Number(ans.toPrecision(10))) }] };
  }
  const SITU = [["Measure exactly 7.5 mL of water as precisely as possible", "10-mL graduated cylinder"], ["Measure 5 mL of water as precisely as possible", "10-mL graduated cylinder"],
    ["Measure 20 mL of water as precisely as possible", "25-mL graduated cylinder"], ["Measure 85 mL of water as precisely as possible", "100-mL graduated cylinder"],
    ["Hold about 500 mL of water (no exact measurement needed)", "600-mL beaker"], ["Measure the mass of a pencil", "Triple-beam balance"],
    ["Measure the mass of a person", "Bathroom scale"], ["Measure the length of a hallway", "Tape measure"], ["Measure the temperature of a cup of water", "Thermometer"]];
  const STOOLS = ["10-mL graduated cylinder", "25-mL graduated cylinder", "100-mL graduated cylinder", "600-mL beaker", "Triple-beam balance", "Bathroom scale", "Tape measure", "Thermometer"];
  // significant figures: count with the class rules (trailing zeros without a decimal point don't count)
  function sigs(s) { const t = s.replace(/^0+\.?0*/, ""), dot = s.includes("."); if (!dot) return t.replace(/0+$/, "").length || 1; return t.replace(".", "").length; }
  function sigNum() {
    const k = rint(0, 5), d = () => rint(1, 9);
    const s = [() => `${d()}${d()}${d()}`, () => `${d()}0${d()}`, () => `0.00${d()}${d()}`, () => `${d()}${d()}.${rint(0, 9)}0`, () => `${d()}${d()}00`, () => `${d()}0.0`][k]();
    return s;
  }
  const FACT = "1 L = 1000 mL · 1 m = 100 cm · 1 yard = 3 ft · 1 kg = 2.2 lbs · 1 km = 1000 m · 1 ft = 12 inches · 1 kg = 1000 g · 1 inch = 2.54 cm · 1 mile = 5280 ft · 1 g = 1000 mg · 1 cm = 10 mm · 1 day = 24 hours · 1 hour = 60 minutes · 1 minute = 60 seconds";
  const CONV = [() => { const v = rint(105, 395) / 100; return [`${v} miles`, "m", v * 5280 * 12 * 2.54 / 100]; },
    () => { const v = rint(1500, 9000); return [`${v} minutes`, "days", v / 60 / 24]; },
    () => { const v = rint(150, 950) / 10000; return [`${v} km`, "feet", v * 1000 * 100 / 2.54 / 12]; },
    () => { const v = rint(120, 990); return [`${v} lbs`, "kg", v / 2.2]; },
    () => { const v = rint(300, 990) / 10; return [`${v} kg`, "lbs", v * 2.2]; },
    () => { const v = rint(2000, 9000); return [`${v} seconds`, "hours", v / 3600]; },
    () => { const v = rint(60, 240); return [`${v} inches`, "m", v * 2.54 / 100]; },
    () => { const v = rint(105, 950) / 10; return [`${v} days`, "hours", v * 24]; },
    () => { const v = rint(150, 990); return [`${v} m`, "mm", v * 1000]; }];

  window.PSP.add(1, {
    1: () => [match(L1, 6)],
    2: () => {
      const tk = shuffle(["Accuracy", "Precision", "Both", "Neither"]);
      return [
        { target: "Recognize or recall terms: accuracy and precision", how: "Label each target with whether the darts show accuracy, precision, both, or neither.",
          kind: "pick", cols: 4, options: ["Accuracy", "Precision", "Both", "Neither"], items: tk.map(a => ({ qh: target(a), a })),
          tip: "Accurate = close to the center (the true value). Precise = close to each other." },
        { target: "Recognize or recall terms: qualitative and quantitative", how: "Is each observation qualitative or quantitative data?", kind: "pick", cols: 3, options: ["Qualitative", "Quantitative"],
          items: shuffle([...sample(QUAL, 3), ...sample(QUANT, 3)]).map(q => ({ q, a: QUAL.includes(q) ? "Qualitative" : "Quantitative" })) },
        readSection(false),
        { target: "Determine the difference between a measurable quantity and a unit", how: "Sort each term: is it a measurable quantity or a unit?", kind: "pick", cols: 4, options: ["Quantity", "Unit"],
          items: shuffle([...sample(QTY, 4), ...sample(UNIT_WORDS, 4)]).map(q => ({ q, a: QTY.includes(q) ? "Quantity" : "Unit" })) },
        { target: "Identify the correct device to take a measurement, and the correct unit for it", how: "Pick the tool and a unit for each quantity.",
          kind: "table", head: ["Quantity", "Measuring tool", "Unit"], rows: shuffle(QROW).map(([q, t, u]) => ({ q, cells: [{ opts: QROW.map(r => r[1]), a: t }, { opts: QROW.map(r => r[2]), a: u }] })) },
        { target: "Convert between metric units by moving the decimal point in the correct direction", how: "Convert each measurement.", ref: [["k", "kilo"], ["h", "hecto"], ["da", "deka"], ["(base)", "m, g, L"], ["d", "deci"], ["c", "centi"], ["m", "milli"]], refTitle: "Metric prefixes, largest to smallest",
          kind: "table", head: ["Convert", "Answer"], rows: Array.from({ length: 4 }, metric) },
      ];
    },
    3: () => [
      readSection(true),
      { target: "Determine the correct precision of measuring tool to use", how: "Pick the best tool for each job.",
        kind: "table", head: ["Situation", "Best tool"], rows: sample(SITU, 4).map(([q, a]) => ({ q, cells: [{ opts: STOOLS, a }] })),
        tip: "Pick the smallest tool that can hold the whole amount: its marks are closest together, so it is the most precise." },
    ],
    4: () => {
      const nums = []; while (nums.length < 8) { const s = sigNum(); if (!nums.includes(s)) nums.push(s); }
      return [
        { target: "Identify the number of significant digits in a measurement", how: "Write the number of significant digits in each measurement.",
          kind: "table", head: ["Measurement", "Significant digits"], rows: nums.map(s => ({ q: `${s} ${pick(["m", "g", "km", "s", "cm", "mL"])}`, cells: [{ num: sigs(s), abs: 0 }] })),
          tip: "Nonzero digits count. Zeros between them count. Leading zeros never count. Trailing zeros count only when there is a decimal point." },
        { target: "Unit conversions using conversion factors", how: "Convert each quantity using the conversion factors. Round your answer to the same number of significant figures as the starting measurement.",
          intro: `<p class="small"><b>Conversions:</b> ${esc(FACT)}</p>`, kind: "table", head: ["Convert", "Answer"],
          rows: sample(CONV, 4).map(f => { const [from, to, v] = f(), n = sigs(from.split(" ")[0]), r = v.toPrecision(n), ans = Number(r);
            const show = r.includes("e") ? String(ans) : r, step = Math.pow(10, Math.floor(Math.log10(Math.abs(ans))) - n + 1);
            return { q: `${from} = ___ ${to}`, cells: [{ num: ans, abs: step * 0.01, dp: (show.split(".")[1] || "").length, unit: to, show }] }; }),
          tip: "Count the significant figures in the starting measurement, then round your answer to that many." },
      ];
    },
  });
})();
