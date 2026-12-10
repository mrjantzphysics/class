// Math box for "derive an expression" answers (Riley 12-09 picked "types like Desmos").
// The box shows stacked fractions, powers, subscripts and roots as the student types:
// "/" starts a fraction (taking the term before it as the top), "^" a power, "_" a subscript,
// "(" a pair of parentheses, "sqrt" a root, "theta"/"mu" Greek letters. Arrows/Tab move between boxes.
// MATHBOX.create(host, { prefix, label, onEnter }) -> { text(), empty(), hasHole(), insert(key), focus() }.
// text() is plain text for EXPR.parse, e.g. "m(g+((2h)/(t^(2))))".
(function () {
  const GREEK = { theta: "\\theta", mu: "\\mu", Delta: "\\Delta" };
  const WORDS = ["theta", "Delta", "sqrt", "sin", "cos", "tan", "mu"];
  const KIDS = { frac: 2, sup: 1, sub: 1, sqrt: 1, par: 1 };
  const node = k => ({ k, r: Array.from({ length: KIDS[k] }, () => []) });

  function create(host, opts = {}) {
    const root = [];
    let cur = { row: root, i: 0 }, focused = false, map = [];
    host.classList.add("mbox");
    host.innerHTML = `<div class="mbx-math"></div><textarea class="mbx-in" rows="1" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="${(opts.label || "Answer").replace(/"/g, "&quot;")}"></textarea>`;
    const out = host.querySelector(".mbx-math"), ta = host.querySelector(".mbx-in");

    // ----- tree helpers -----
    function parentOf(row, within = root) {
      for (let i = 0; i < within.length; i++) {
        const n = within[i];
        if (!n.r) continue;
        for (let j = 0; j < n.r.length; j++) {
          if (n.r[j] === row) return { n, j, prow: within, pi: i };
          const f = parentOf(row, n.r[j]);
          if (f) return f;
        }
      }
      return null;
    }
    const isEmpty = n => n.r && n.r.every(r => !r.length);
    const after = p => { cur = { row: p.prow, i: p.pi + 1 }; };

    // ----- editing -----
    function put(n) { cur.row.splice(cur.i, 0, n); cur.i++; }
    function enter(n, j = 0, end = false) { cur = { row: n.r[j], i: end ? n.r[j].length : 0 }; }
    function key(c) {
      const row = cur.row, p = parentOf(row);
      if (c === "(") { const n = node("par"); put(n); enter(n); return; }
      if (c === ")") {   // step out of the nearest parentheses
        for (let q = p; q; q = parentOf(q.prow)) if (q.n.k === "par") { after(q); return; }
        return;
      }
      if (c === "/") {   // the term before the cursor becomes the top of the fraction
        let j = cur.i;
        while (j > 0 && !(row[j - 1].k === "ch" && "+-=".includes(row[j - 1].v))) j--;
        const n = node("frac");
        n.r[0] = row.splice(j, cur.i - j);
        row.splice(j, 0, n);
        enter(n, n.r[0].length ? 1 : 0);
        return;
      }
      if (c === "^" || c === "_") { const n = node(c === "^" ? "sup" : "sub"); put(n); enter(n); return; }
      if (/\s/.test(c)) return;
      if (!/[A-Za-z0-9.+\-*=]/.test(c)) {
        const m = { "÷": "/", "×": "*", "·": "*", "−": "-", "–": "-", "θ": "theta", "μ": "mu", "Δ": "Delta", "√": "sqrt", "²": "^2" }[c];
        if (m) [...m].forEach(key);
        return;
      }
      put({ k: "ch", v: c });
      if (/[A-Za-z]/.test(c)) {   // typed words become symbols
        let w = "", j = cur.i;
        while (j > 0 && row[j - 1].k === "ch" && /[A-Za-z]/.test(row[j - 1].v)) w = row[--j].v + w;
        const hit = WORDS.find(x => w.endsWith(x));
        if (hit) {
          const at = cur.i - hit.length;
          row.splice(at, hit.length);
          cur.i = at;
          if (hit === "sqrt") { const n = node("sqrt"); put(n); enter(n); return; }
          put(GREEK[hit] ? { k: "gr", v: hit } : { k: "fn", v: hit });
        }
      }
      // one-character subscripts (F_T, v_i, m_1) and one-digit powers (t^2) step back out on their own
      if (p && row.length === 1 && (p.n.k === "sub" || (p.n.k === "sup" && /[0-9]/.test(c)))) after(p);
    }
    function backspace() {
      const row = cur.row;
      if (cur.i > 0) {
        const n = row[cur.i - 1];
        if (n.r && !isEmpty(n)) { enter(n, n.r.length - 1, true); return; }
        row.splice(--cur.i, 1);
        return;
      }
      const p = parentOf(row);
      if (!p) return;
      const lead = p.n.r.slice(0, p.j).reduce((s, r) => s + r.length, 0);
      p.prow.splice(p.pi, 1, ...[].concat(...p.n.r));   // remove the box, keep what was inside
      cur = { row: p.prow, i: p.pi + lead };
    }
    function move(dir) {
      const row = cur.row, p = parentOf(row);
      if (dir > 0) {
        if (cur.i < row.length) { const n = row[cur.i]; if (n.r) enter(n); else cur.i++; return; }
        if (!p) return;
        if (p.j < p.n.r.length - 1) enter(p.n, p.j + 1); else after(p);
      } else {
        if (cur.i > 0) { const n = row[cur.i - 1]; if (n.r) enter(n, n.r.length - 1, true); else cur.i--; return; }
        if (!p) return;
        if (p.j > 0) enter(p.n, p.j - 1, true); else cur = { row: p.prow, i: p.pi };
      }
    }
    function vert(dir) {   // up/down between the top and bottom of a fraction
      for (let p = parentOf(cur.row); p; p = parentOf(p.prow))
        if (p.n.k === "frac" && p.j === (dir < 0 ? 1 : 0)) { const r = p.n.r[dir < 0 ? 0 : 1]; cur = { row: r, i: Math.min(cur.i, r.length) }; return; }
    }
    function tab() {   // step out of the box the cursor is in
      const p = parentOf(cur.row);
      if (!p) return false;
      after(p);
      return true;
    }

    // ----- plain text for the checker -----
    function text(row = root) {
      return row.map(n => {
        switch (n.k) {
          case "ch": return n.v;
          case "gr": case "fn": return n.v;
          case "frac": return `((${text(n.r[0])})/(${text(n.r[1])}))`;
          case "sup": return `^(${text(n.r[0])})`;
          case "sub": return "_" + text(n.r[0]);
          case "sqrt": return `sqrt(${text(n.r[0])})`;
          case "par": return `(${text(n.r[0])})`;
        }
      }).join("");
    }
    const hasHole = (row = root, top = true) => (!top && !row.length) || row.some(n => n.r && n.r.some(r => hasHole(r, false)));

    // ----- typeset view -----
    const CARET = "\\htmlClass{mbx-caret}{\\vphantom{X}}";
    function tex(row) {
      let s = "", prevScript = "", caretJust = false;
      const atom = (i, body) => { map.push({ row, i }); return `\\htmlData{a=${map.length - 1}}{${body}}`; };
      if (!row.length && row !== root) {
        map.push({ row, i: 0 });
        return `\\htmlData{r=${map.length - 1}}{${focused && cur.row === row ? CARET : ""}\\htmlClass{mbx-slot}{\\phantom{0}}}`;
      }
      row.forEach((n, i) => {
        if (focused && cur.row === row && cur.i === i) { s += CARET; caretJust = true; } else caretJust = false;
        switch (n.k) {
          case "ch":
            s += n.v === "*" ? `\\mathbin{${atom(i, "\\cdot")}}` : "+-".includes(n.v) ? `\\mathbin{${atom(i, n.v)}}` : n.v === "=" ? `\\mathrel{${atom(i, "=")}}` : atom(i, n.v);
            break;
          case "gr": s += atom(i, GREEK[n.v]); break;
          case "fn": s += atom(i, `\\${n.v}`); break;
          case "frac": s += atom(i, `\\dfrac{${tex(n.r[0])}}{${tex(n.r[1])}}`); break;
          case "sqrt": s += atom(i, `\\sqrt{${tex(n.r[0])}}`); break;
          case "par": s += atom(i, `\\left(${tex(n.r[0])}\\right)`); break;
          case "sup": case "sub": {
            const base = !i || caretJust || prevScript === n.k ? "{}" : "";
            s += `${base}${n.k === "sup" ? "^" : "_"}{${atom(i, tex(n.r[0]))}}`;
            break;
          }
        }
        prevScript = n.k === "sup" || n.k === "sub" ? n.k : "";
      });
      if (focused && cur.row === row && cur.i === row.length) s += CARET;
      return s;
    }
    function render() {
      map = [];
      const body = tex(root);
      out.innerHTML = katex.renderToString(`${opts.prefix ? opts.prefix + " = " : ""}${body}${root.length || focused ? "" : "\\htmlClass{mbx-ph}{\\phantom{0}}"}`,
        { displayMode: true, throwOnError: false, strict: false, trust: c => c.command === "\\htmlData" || c.command === "\\htmlClass" });
      host.classList.toggle("focus", focused);
      if (opts.onChange) opts.onChange();
    }

    // ----- events -----
    let skipBack = false;
    ta.addEventListener("keydown", e => {
      const k = e.key;
      if (k === "ArrowLeft") move(-1); else if (k === "ArrowRight") move(1);
      else if (k === "ArrowUp") vert(-1); else if (k === "ArrowDown") vert(1);
      else if (k === "Backspace") { backspace(); skipBack = true; requestAnimationFrame(() => { skipBack = false; }); }
      else if (k === "Home") cur = { row: root, i: 0 }; else if (k === "End") cur = { row: root, i: root.length };
      else if (k === "Enter") { e.preventDefault(); if (opts.onEnter) opts.onEnter(); return; }
      else if (k === "Tab") { if (e.shiftKey || !tab()) return; }
      else return;
      e.preventDefault();
      render();
    });
    ta.addEventListener("beforeinput", e => {   // phones that skip keydown for backspace
      if (e.inputType === "deleteContentBackward") { e.preventDefault(); if (!skipBack) { backspace(); render(); } }
    });
    ta.addEventListener("input", () => { const v = ta.value; ta.value = ""; [...v].forEach(key); render(); });
    ta.addEventListener("focus", () => { focused = true; render(); });
    ta.addEventListener("blur", () => { focused = false; render(); });
    host.addEventListener("mousedown", e => {
      e.preventDefault();
      const el = e.target.closest("[data-a],[data-r]");
      if (el && host.contains(el)) {
        if (el.dataset.r != null) cur = { row: map[+el.dataset.r].row, i: 0 };
        else { const m = map[+el.dataset.a], b = el.getBoundingClientRect(); cur = { row: m.row, i: m.i + (e.clientX > b.left + b.width / 2 ? 1 : 0) }; }
      } else cur = { row: root, i: root.length };
      ta.focus(); render();
    });
    host.addEventListener("touchend", e => { if (!focused) { ta.focus(); } }, { passive: true });

    // a button press: a word ("sqrt", "frac", "sq", "( )") or text typed key by key
    function insert(what) {
      if (what === "frac") { const n = node("frac"); put(n); enter(n); }
      else if (what === "sqrt") { const n = node("sqrt"); put(n); enter(n); }
      else if (what === "sq") { const n = node("sup"); put(n); n.r[0].push({ k: "ch", v: "2" }); }
      else if (what === "sin" || what === "cos") put({ k: "fn", v: what });
      else [...what].forEach(key);
      ta.focus(); render();
    }
    render();
    return { text: () => text(), empty: () => !root.length, hasHole: () => hasHole(), insert, focus: () => ta.focus() };
  }
  window.MATHBOX = { create };
})();
