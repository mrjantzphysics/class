// Mistake-specific hints (Riley 12-09 picked this upgrade): when an answer is wrong, name the likely mistake
// instead of just "Not quite". Loaded after expr.js; used by check() in app.js.
//   Numbers: a part may list traps: [[wrongValue, "message"], ...] (the value a common mistake gives).
//   Then general patterns: missing or extra g, a power of ten (unit conversion), a factor of 2.
//   Expressions: a part may list traps: [[f(vals), "message"], ...]. Then: sin and cos swapped, an extra or missing
//   factor of one symbol, a factor of 2.
(function () {
  function num(pt, x, tol) {
    // a trap may carry its own tolerance (third entry), for mistakes that land close to the right answer (one trial vs. the average)
    for (const [v, msg, tt] of pt.traps || []) if (isFinite(v) && Math.abs(x - v) <= (tt != null ? tt : Math.max(tol, Math.abs(v) * 0.02))) return msg;
    const v = pt.value;
    if (!v || !x || pt.noPatterns) return "";   // noPatterns: steps like averaging trials, where "off by g / 2 / root 2" would mislead
    const r = x / v, is = k => Math.abs(r / k - 1) <= 0.025;
    if (is(9.8) || is(1 / 9.8)) return `Off by a factor of 9.8 (g). Check where $g$ belongs in your equation${r > 1 ? " (is it in there twice?)" : " (did it get left out?)"}.`;
    for (const k of [10, 100, 1000]) if (is(k) || is(1 / k)) return "The digits look right, but the size is off by a power of ten. Check your unit conversions (cm, g, km).";
    if (is(Math.SQRT2) || is(Math.SQRT1_2)) return "Off by a factor of about 1.4 ($\\sqrt{2}$). Check for a 2 inside a square root, like $t = \\sqrt{\\dfrac{2h}{g}}$.";
    if (is(2) || is(0.5)) return "Off by a factor of 2. Check for a $\\tfrac{1}{2}$ or a 2 in your equation (like $\\tfrac{1}{2}at^2$ or $2ax_f$).";
    if (is(-2) || is(-0.5)) return "Off by a factor of 2, and the sign is flipped too. Check your + direction and any $\\tfrac{1}{2}$ or 2 in your equation.";
    return "";
  }

  // ---- expressions ----
  function sample(pt, n = 8) {
    const out = [];
    for (let k = 0; k < 40 && out.length < n; k++) {
      const vals = {};
      pt.vars.forEach(v => { vals[v.n] = v.lo + Math.random() * (v.hi - v.lo); });
      const w = pt.f(vals);
      if (isFinite(w) && Math.abs(w) > 1e-9) out.push([vals, w]);
    }
    return out;
  }
  const swapTrig = n => !n || typeof n !== "object" ? n : Object.fromEntries(Object.entries(n).map(([k, v]) =>
    [k, k === "fn" ? ({ sin: "cos", cos: "sin" }[v] || v) : swapTrig(v)]));
  const hasTrig = n => !!n && typeof n === "object" && (n.fn === "sin" || n.fn === "cos" || Object.values(n).some(hasTrig));
  function expr(ast, pt) {
    const pts = sample(pt);
    if (!pts.length) return "";
    const W = pts.map(p => p[1]);
    const evAll = a => pts.map(([vals]) => window.EXPR.ev(a, vals));
    const match = (arr, want) => arr.every((x, i) => isFinite(x) && Math.abs(x - want[i]) <= 1e-6 * Math.abs(want[i]));
    const g = evAll(ast);
    for (const [f, msg] of pt.traps || []) if (match(g, pts.map(([vals]) => f(vals)))) return msg;
    if (hasTrig(ast) && match(evAll(swapTrig(ast)), W))
      return "Your sin and cos look swapped. The component across from the angle uses $\\sin\\theta$; the one next to it uses $\\cos\\theta$. {{split}}";
    const r = g.map((x, i) => x / W[i]);
    if (!r.every(isFinite)) return "";
    const tex = v => v.tex || v.n;
    for (const v of pt.vars) {
      if (v.lo === v.hi && v.n !== "g") continue;
      const xs = pts.map(([vals]) => vals[v.n]);
      if (r.every((y, i) => Math.abs(y / xs[i] - 1) < 1e-6)) return `You have an extra factor of $${tex(v)}$. Check the step where you solved for $${pt.sym}$.`;
      if (r.every((y, i) => Math.abs(y * xs[i] - 1) < 1e-6)) return `You're missing a factor of $${tex(v)}$. Check the step where you solved for $${pt.sym}$.`;
    }
    if (r.every(y => Math.abs(y - 2) < 1e-6) || r.every(y => Math.abs(y - 0.5) < 1e-6)) return "Off by a factor of 2. Check for a $\\tfrac{1}{2}$ or a 2 in your equation.";
    return "";
  }
  // ---- automatic traps (Riley 12-10: hints for Units 1 and 2 too) ----
  // Run the generator again with the same random numbers but a common trig mistake built in (sin and cos swapped,
  // calculator in radians, tan ratio flipped, whole vector used instead of a component). Any answer that changes
  // becomes a trap with that mistake's message. A run that takes a different path (other numbers) is ignored.
  const M = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan };
  const R2D = 180 / Math.PI;
  const AUTO = [
    [{ sin: M.cos, cos: M.sin }, "Your sin and cos look swapped. The component across from the angle uses $\\sin\\theta$; the one next to it uses $\\cos\\theta$. {{split}}"],
    [{ sin: x => M.sin(x * R2D), cos: x => M.cos(x * R2D), tan: x => M.tan(x * R2D), asin: x => M.asin(x) / R2D, acos: x => M.acos(x) / R2D, atan: x => M.atan(x) / R2D }, "Is your calculator in radian mode? Switch it to degrees."],
    [{ atan: x => M.atan(1 / x) }, "Your angle looks like it came from the flipped ratio. $\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$: check which side is across from the angle."],
    [{ sin: () => 1, cos: () => 1 }, "It looks like you used the whole vector instead of its component. Split it first: $\\cos\\theta$ for the side next to the angle, $\\sin\\theta$ for the side across from it. {{split}}"],
  ];
  function rng(s) { return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function auto(gen) {
    const R = Math.random, seed = (R() * 4294967296) >>> 0;
    const run = patch => {
      const r = rng(seed); let calls = 0;
      Math.random = () => { if (++calls > 5000) throw new Error("stuck"); return r(); };
      Object.assign(Math, patch || {});
      try { return gen(); } catch (e) { if (!patch) throw e; return null; } finally { Object.assign(Math, M); Math.random = R; }
    };
    const p = run();
    if (!p || !p.parts || p.lab) return p;   // lab practice uses sin/cos only to make its data; its traps are written by hand
    for (const [patch, msg] of AUTO) {
      const q = run(patch);
      if (!q || q.intro !== p.intro || !q.parts || q.parts.length !== p.parts.length) continue;
      p.parts.forEach((pt, j) => {
        const v = q.parts[j].value;
        if (pt.type !== "num" || q.parts[j].type !== "num" || !isFinite(v) || Math.abs(v - pt.value) <= 0.03 * Math.abs(pt.value) + 1e-9) return;
        (pt.traps = pt.traps || []).push([v, msg]);
      });
    }
    return p;
  }
  window.HINTS = { num, expr, auto };
})();
