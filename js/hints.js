// Mistake-specific hints (Riley 12-09 picked this upgrade): when an answer is wrong, name the likely mistake
// instead of just "Not quite". Loaded after expr.js; used by check() in app.js.
//   Numbers: a part may list traps: [[wrongValue, "message"], ...] (the value a common mistake gives).
//   Then general patterns: missing or extra g, a power of ten (unit conversion), a factor of 2.
//   Expressions: a part may list traps: [[f(vals), "message"], ...]. Then: sin and cos swapped, an extra or missing
//   factor of one symbol, a factor of 2.
(function () {
  function num(pt, x, tol) {
    for (const [v, msg] of pt.traps || []) if (isFinite(v) && Math.abs(x - v) <= Math.max(tol, Math.abs(v) * 0.02)) return msg;
    const v = pt.value;
    if (!v || !x) return "";
    const r = x / v, is = k => Math.abs(r / k - 1) <= 0.025;
    if (is(9.8) || is(1 / 9.8)) return r > 1 ? "This looks like it has an extra factor of g (9.8). Check where you used weight ($mg$) and where you used mass."
      : "This looks like it is missing a factor of g (9.8). Weight is $mg$, not $m$.";
    for (const k of [10, 100, 1000]) if (is(k) || is(1 / k)) return "The digits look right, but the size is off by a power of ten. Check your unit conversions (cm, g, km).";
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
      return "Your sin and cos look swapped. The component across from the angle uses $\\sin\\theta$; the one next to it uses $\\cos\\theta$.";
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
  window.HINTS = { num, expr };
})();
