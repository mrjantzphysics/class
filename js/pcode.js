// Completion codes (Riley 12-09 "teacher view", no logins). A student finishes practice, types a name, and gets a
// readable code: "H 12/10 · Unit 3 Test Prep · 14/18 · 23 min · K7Q2". The last 4 characters are a check value made
// from the name and the rest of the code, so a changed score or a code copied from a friend shows as "doesn't match".
// Mr. Jantz pastes the turned-in names + codes into #teacher to see them in a table. Nothing is sent anywhere.
(function () {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const CLS = { honors: "H", general: "G" }, BACK = { H: "Honors", G: "General" };
  const normName = s => String(s).toLowerCase().replace(/[^a-z]/g, "");
  function chk(name, body) {
    let h = 2166136261;
    const s = normName(name) + "|" + body.replace(/\s+/g, " ").trim() + "|phys";
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    let out = "";
    for (let k = 0; k < 4; k++) { out += A[h % 32]; h = Math.floor(h / 32); }
    return out;
  }
  function make(o, name) {
    const d = new Date(), body = `${CLS[o.cls] || "X"} ${d.getMonth() + 1}/${d.getDate()} · ${o.what} · ${o.right}/${o.tot} · ${o.min} min`;
    return `${body} · ${chk(name, body)}`;
  }
  // one pasted line: name, then the code (tab, comma or 2+ spaces between, as copied from a Google Sheet or typed)
  function read(line) {
    const m = String(line).trim().match(/^(.*?)[\t,]+\s*(.*·.*)$/) || String(line).trim().match(/^(.*?)\s{2,}(.*·.*)$/);
    if (!m) return null;
    const name = m[1].trim(), code = m[2].trim(), parts = code.split("·").map(x => x.trim());
    if (parts.length < 5) return { name, code, ok: false };
    const body = parts.slice(0, -1).join(" · "), [cd, what, score, time] = parts;
    const [cl, date] = cd.split(/\s+/), [r, t] = score.split("/").map(Number);
    return { name, code, cls: BACK[cl] || cl, date, what, right: r, tot: t, pct: t ? Math.round(100 * r / t) : 0, time, ok: chk(name, body) === parts[parts.length - 1].toUpperCase() };
  }
  window.PCODE = { make, read };
})();
