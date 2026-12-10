// Symbolic answers for "derive an expression" practice (Riley 12-08).
// Students type an expression; it is parsed (no eval), shown as typeset math, and checked by plugging in random values,
// so any correct algebraic form counts. EXPR.parse(text, vars) -> AST or throws Error(message for the student).
(function () {
  const FUNCS = ["sqrt", "sin", "cos", "tan"];
  const GREEK = { theta: "θ", mu: "μ", Delta: "Δ" };
  // normalize what students type
  const norm = s => String(s).replace(/[−–]/g, "-").replace(/[×·∙]/g, "*").replace(/÷/g, "/").replace(/√/g, "sqrt").replace(/²/g, "^2")
    .replace(/θ/g, "theta").replace(/μ/g, "mu").replace(/Δ/g, "Delta");
  // vars: [{ n: "F_T", tex: "F_T", al: ["FT"] }]; names are matched longest first
  function tokenize(src, vars) {
    const s = norm(src).replace(/^.*=/, ""), out = [];
    const names = [];
    vars.forEach(v => [v.n, ...(v.al || [])].forEach(a => names.push([norm(a), v.n])));
    names.sort((a, b) => b[0].length - a[0].length);
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/); out.push({ t: "num", v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if ("+-*/^()".includes(c)) { out.push({ t: c }); i++; continue; }
      if (/[A-Za-z_]/.test(c)) {
        const rest = s.slice(i);
        const f = FUNCS.find(fn => rest.startsWith(fn));
        if (f) { out.push({ t: "fn", v: f }); i += f.length; continue; }
        let hit = names.find(([a]) => rest.startsWith(a));
        if (!hit) hit = names.find(([a]) => a.length > 1 && rest.toLowerCase().startsWith(a.toLowerCase()));
        if (hit) { out.push({ t: "var", v: hit[1] }); i += hit[0].length; continue; }
        const w = rest.match(/^[A-Za-z_]+/)[0];
        throw new Error(`"${w}" isn't one of the symbols in this problem. Use: ${vars.map(v => v.show || v.n).join(", ")}.`);
      }
      throw new Error(`"${c}" can't be used here.`);
    }
    return out;
  }
  function parse(src, vars) {
    const tk = tokenize(src, vars);
    if (!tk.length) throw new Error("Type an expression.");
    let p = 0;
    const peek = () => tk[p], eat = t => { if (!tk[p] || tk[p].t !== t) throw new Error(t === ")" ? "A parenthesis is missing a partner." : "Check the expression."); p++; };
    const startsPrimary = k => k && (k.t === "num" || k.t === "var" || k.t === "fn" || k.t === "(");
    function expr() { let a = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = tk[p++].t; a = { op, a, b: term() }; } return a; }
    function term() {
      let a = unary();
      for (;;) {
        const k = peek();
        if (k && (k.t === "*" || k.t === "/")) { p++; a = { op: k.t, a, b: unary() }; }
        else if (startsPrimary(k)) a = { op: "*", a, b: power(), imp: true };
        else return a;
      }
    }
    function unary() { if (peek() && peek().t === "-") { p++; return { op: "neg", a: unary() }; } if (peek() && peek().t === "+") { p++; return unary(); } return power(); }
    function power() { const a = primary(); if (peek() && peek().t === "^") { p++; return { op: "^", a, b: unary() }; } return a; }
    function primary() {
      const k = tk[p++];
      if (!k) throw new Error("The expression ends too soon.");
      if (k.t === "num") return { num: k.v };
      if (k.t === "var") return { v: k.v };
      if (k.t === "(") { const e = expr(); eat(")"); return { op: "()", a: e }; }
      if (k.t === "fn") { const arg = peek() && peek().t === "(" ? primary() : power(); return { fn: k.v, a: arg }; }
      throw new Error("Check the expression near \"" + (k.t) + "\".");
    }
    const ast = expr();
    if (p < tk.length) throw new Error(tk[p].t === ")" ? "There is an extra )." : "Check the expression.");
    return ast;
  }
  function ev(n, vals) {
    if ("num" in n) return n.num;
    if ("v" in n) return vals[n.v];
    if (n.fn) { const x = ev(n.a, vals); return n.fn === "sqrt" ? Math.sqrt(x) : Math[n.fn](x); }
    const a = ev(n.a, vals);
    switch (n.op) {
      case "()": return a; case "neg": return -a;
      case "+": return a + ev(n.b, vals); case "-": return a - ev(n.b, vals);
      case "*": return a * ev(n.b, vals); case "/": return a / ev(n.b, vals); case "^": return Math.pow(a, ev(n.b, vals));
    }
  }
  // typeset preview: divisions become stacked fractions
  function tex(n, vars) {
    const vt = v => (vars.find(x => x.n === v) || {}).tex || v;
    const strip = m => m.op === "()" ? m.a : m;
    if ("num" in n) return String(n.num);
    if ("v" in n) return vt(n.v);
    if (n.fn) return n.fn === "sqrt" ? `\\sqrt{${tex(strip(n.a), vars)}}` : `\\${n.fn}${"v" in n.a ? " " + tex(n.a, vars) : `\\left(${tex(strip(n.a), vars)}\\right)`}`;
    switch (n.op) {
      case "()": return `\\left(${tex(n.a, vars)}\\right)`;
      case "neg": return `-${tex(n.a, vars)}`;
      case "+": return `${tex(n.a, vars)} + ${tex(n.b, vars)}`;
      case "-": return `${tex(n.a, vars)} - ${tex(n.b, vars)}`;
      case "*": return `${tex(n.a, vars)}${lead(n.b) ? " \\cdot " : " "}${tex(n.b, vars)}`;   // dot only before a number
      case "/": return `\\dfrac{${tex(strip(n.a), vars)}}{${tex(strip(n.b), vars)}}`;
      case "^": return `{${tex(n.a, vars)}}^{${tex(strip(n.b), vars)}}`;
    }
  }
  const lead = n => "num" in n || (n.op && n.op !== "()" && n.op !== "neg" && lead(n.a));
  // Units check (Riley 12-09: more specific hints). Each var may carry u = [kg, m, s] powers; pt.u = the answer's.
  // Returns a message for the student, or "" when the units look right (or can't be judged).
  const UNIT_NAMES = [[[1, 1, -2], "N"], [[0, 1, -2], "m/s²"], [[0, 1, -1], "m/s"], [[0, 1, 0], "m"], [[0, 0, 1], "s"], [[1, 0, 0], "kg"]];
  const same = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
  function unitName(d) {
    const hit = UNIT_NAMES.find(([u]) => same(u, d));
    if (hit) return hit[1];
    if (same(d, [0, 0, 0])) return "no units";
    const sup = x => x === 1 ? "" : x === 2 ? "²" : x === 3 ? "³" : x === 0.5 ? "^½" : "^" + x;
    const part = sgn => ["kg", "m", "s"].map((u, i) => sgn * d[i] > 0 ? u + sup(sgn * d[i]) : "").filter(Boolean).join("·");
    const top = part(1), bot = part(-1);
    return (top || "1") + (bot ? "/" + bot : "");
  }
  function units(ast, pt) {
    if (!pt.u || pt.vars.some(v => !v.u)) return "";
    const strip = m => m.op === "()" ? strip(m.a) : m;
    const T = m => "$" + tex(strip(m), pt.vars) + "$";
    function d(n) {
      if ("num" in n) return [0, 0, 0];
      if ("v" in n) return pt.vars.find(v => v.n === n.v).u;
      if (n.fn) {
        const a = d(n.a);
        if (n.fn === "sqrt") return a.map(x => x / 2);
        if (!same(a, [0, 0, 0])) throw `Check the units: ${n.fn} needs an angle inside, like $\\${n.fn}\\theta$.`;
        return [0, 0, 0];
      }
      switch (n.op) {
        case "()": case "neg": return d(n.a);
        case "+": case "-": { const a = d(n.a), b = d(n.b); if (!same(a, b)) throw `Check the units: ${T(n.a)} and ${T(n.b)} have different units, so they can't be ${n.op === "+" ? "added" : "subtracted"}.`; return a; }
        case "*": { const a = d(n.a), b = d(n.b); return a.map((x, i) => x + b[i]); }
        case "/": { const a = d(n.a), b = d(n.b); return a.map((x, i) => x - b[i]); }
        case "^": { const b = strip(n.b), k = "num" in b ? b.num : b.op === "neg" && "num" in strip(b.a) ? -strip(b.a).num : null; const a = d(n.a); if (k == null) return a; return a.map(x => x * k); }
      }
    }
    try {
      const got = d(ast);
      return same(got, pt.u) ? "" : `Check the units: your expression comes out in ${unitName(got)}, but $${pt.sym}$ should be in ${unitName(pt.u)}.`;
    } catch (msg) { if (typeof msg === "string") return msg; throw msg; }
  }
  // compare with the answer f(vals) at random points inside each variable's range
  function check(ast, pt) {
    let same = 0, neg = 0, tried = 0;
    for (let k = 0; k < 40 && tried < 8; k++) {
      const vals = {};
      pt.vars.forEach(v => { vals[v.n] = v.lo + Math.random() * (v.hi - v.lo); });
      const want = pt.f(vals), got = ev(ast, vals);
      if (!isFinite(want) || Math.abs(want) < 1e-9) continue;
      tried++;
      if (!isFinite(got)) continue;
      if (Math.abs(got - want) <= 1e-6 * Math.abs(want)) same++;
      else if (Math.abs(got + want) <= 1e-6 * Math.abs(want)) neg++;
    }
    return same === tried && tried ? "ok" : neg === tried && tried ? "sign" : "no";
  }
  window.EXPR = { parse, tex, check, norm, units, ev };
})();
