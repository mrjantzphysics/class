// Practice progress (Riley 12-30), saved in this browser only (localStorage "phys:progress"); nothing is sent anywhere.
// Online practice (Honors, General, AP C): PROG.add(type, ok) for every part checked; a type counts as done once a part is right.
// Physical Science sets: PROG.set("ps:<unit>-L<level>", right, total) once per set, keeping the best score.
(function () {
  const KEY = "phys:progress";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { } };
  const P = window.PROG = {
    get: k => load()[k] || null,
    add(k, ok) { const a = load(), r = a[k] || { t: 0, r: 0 }; r.t++; if (ok) r.r++; r.at = Date.now(); a[k] = r; save(a); },
    set(k, right, total) { const a = load(), r = a[k] || { sets: 0, best: 0, of: total };
      r.sets++; if (right / (total || 1) >= r.best / (r.of || 1)) { r.best = right; r.of = total; } r.at = Date.now(); a[k] = r; save(a); },
    done: k => { const r = load()[k]; return !!(r && (r.r > 0 || r.sets > 0)); },
    clear(keys) { const a = load(); keys.forEach(k => delete a[k]); save(a); },
    // one type: "✓ 3 right"; several (a topic mix): "✓ 2 of 5 types"
    badge(keys) {
      const a = load(); keys = [].concat(keys);
      if (keys.length === 1) { const r = a[keys[0]]; return r && r.r ? `<span class="prog" title="Correct answers on this computer: ${r.r} of ${r.t} tried">✓ ${r.r} right</span>` : ""; }
      const n = keys.filter(k => a[k] && a[k].r).length;
      return n ? `<span class="prog${n === keys.length ? " all" : ""}" title="Problem types with a correct answer on this computer">✓ ${n} of ${keys.length} types</span>` : "";
    },
    psBadge(k) { const r = load()[k]; return r && r.sets ? `<span class="prog" title="Best score on this computer (${r.sets} set${r.sets > 1 ? "s" : ""} checked)">best ${r.best} of ${r.of}</span>` : ""; },
    // the line above a practice list: how much of it is done, and a way to start over
    summary(keys, what) {
      const n = keys.filter(P.done).length; if (!n) return `<p class="progsum small">Your progress saves on this computer as you practice.</p>`;
      return `<p class="progsum small"><b>Your progress:</b> ${n} of ${keys.length} ${what} practiced on this computer. <a href="#" data-progclear="${keys.join(",")}">Start over</a></p>`;
    },
  };
  // "Start over" links (any page)
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("[data-progclear]"); if (!a) return;
    e.preventDefault(); if (!confirm("Clear your saved progress for this list?")) return;
    P.clear(a.dataset.progclear.split(",")); window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
})();
