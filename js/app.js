// Router and page rendering, plain style. Pages are addressed by hash:
//   #honors                 class page (current unit table + side column)
//   #honors-unit-2          a unit's page
//   #honors-2-7-2-8         a section or event page, Notes tab
//   #honors-2-7-2-8-practice  same page, another tab (notes, practice, videos, sims, printables)
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  // Riley 12-10: arrowheads were missing on many diagrams. Every SVG defines its markers with the same ids (ah, ahb, ...),
  // and when the first copy sits in a hidden question (test mode) the browser draws no heads anywhere. Give each SVG's
  // markers their own ids as it is added to the page.
  let MKN = 0;
  const uniqMarkers = node => {
    if (!node || node.nodeType !== 1) return;
    const ms = node.matches("marker[id]") ? [node] : [...node.querySelectorAll("marker[id]")];
    ms.forEach(m => {
      if (m.dataset.u) return;
      const s = m.closest("svg"); if (!s) return;
      const old = m.id, nu = `${old}-u${++MKN}`; m.id = nu; m.dataset.u = "1";
      s.querySelectorAll("[marker-end], [marker-start], [marker-mid]").forEach(e => ["marker-end", "marker-start", "marker-mid"].forEach(at => { if (e.getAttribute(at) === `url(#${old})`) e.setAttribute(at, `url(#${nu})`); }));
    });
    // shapes added later to an SVG whose markers were already renamed (FBD builder redraws)
    const sv = node.closest && node.closest("svg");
    if (sv && !node.matches("marker")) sv.querySelectorAll("marker[data-u]").forEach(m => { const base = m.id.replace(/-u\d+$/, "");
      node.querySelectorAll && [node, ...node.querySelectorAll("*")].forEach(e => ["marker-end", "marker-start", "marker-mid"].forEach(at => { if (e.getAttribute && e.getAttribute(at) === `url(#${base})`) e.setAttribute(at, `url(#${m.id})`); })); });
  };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(uniqMarkers))).observe(document.body, { childList: true, subtree: true });
  const CFG = window.SITE_CONFIG || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- math ----------
  function renderMath(html) {
    if (!window.katex) return html;
    html = html.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => katex.renderToString(t, { displayMode: true, throwOnError: false }));
    return html.replace(/\$([^$]+?)\$/g, (_, t) => katex.renderToString(t, { throwOnError: false }));
  }

  // ---------- storage (optional) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("phys:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("phys:" + k, JSON.stringify(v)); } catch (e) { } },
  };

  // ---------- ids ----------
  const slug = s => s.replace(/[.–]/g, "-").replace(/-+/g, "-");
  const itemId = it => it.kind === "section" ? slug(it.sec) : it.id;
  const itemLabel = it => it.kind === "section" ? `Section ${it.sec}` : "";
  const TABS = [
    ["practice", "Online Practice", it => it.practice && it.practice.length],
  ];
  // A unit is live once it has schedule items or a By topic table.
  const isLive = u => !!((u.items && u.items.length) || (u.topics && u.topics.length));
  const liveUnits = c => c.units.filter(isLive);
  let pendingType = null;
  function find(hash) {
    let tab = null;
    pendingType = null;
    const pm = hash.match(/^(.*-practice)\.(\w+)$/);   // #honors-3-2-practice.levelPull opens that problem type
    if (pm) { hash = pm[1]; pendingType = pm[2]; }
    // Riley 12-08: one Online Practice hub for all units (top bar, next to Midterm review).
    const gcal = CLASSES.find(c => hash === `${c.id}-grades`);
    if (gcal && window.GRADE_VIEW && window.GRADE_CLASSES.includes(gcal.id)) return { view: "grades", c: gcal };   // students' idea (Riley 12-08): grade calculator
    const rtk = CLASSES.find(c => hash === `${c.id}-retake` && (SITE.retakeEmailClasses || []).includes(c.id));
    if (rtk && SITE.retakeRequest) return { view: "retake", c: rtk };   // Riley 12-09: retake request page (Gmail button + copy template)
    const ohub = CLASSES.find(c => !c.ps && c.id !== "apc" && hash === `${c.id}-online`);
    if (ohub) return { view: "onlinehub", c: ohub };
    const spl = window.SPLIT && CLASSES.find(c => !c.ps && c.id !== "apc" && hash.replace(/-practice$/, "") === `${c.id}-split`);
    if (spl) return { view: "split", c: spl };   // Riley 12-10: Splitting into Components help page
    // Riley 12-09 upgrades: Test Prep (a set shaped like the next quiz or test), Spiral Skills (old-unit problems), teacher code page
    const hg = CLASSES.find(c => !c.ps && c.id !== "apc" && (hash === `${c.id}-prep` || hash === `${c.id}-spiral`));
    if (hg && window.PRACTICE) return { view: "pset", c: hg, kind: hash.endsWith("-prep") ? "prep" : "spiral" };
    // Riley 12-10: Spiral Skills became "Warm-Up" = older skills a section uses (#<cls>-<section>-warmup).
    // Riley 12-10: every section also has its own mix (#<cls>-<section>-mix).
    const wm = hash.match(/^(honors|general)-(.+)-(warmup|mix)$/);
    if (wm && window.PRACTICE) { const c = CLASSES.find(x => x.id === wm[1]); for (const u of (c ? liveUnits(c) : [])) { const it = (u.items || []).find(x => x.kind === "section" && itemId(x) === wm[2]); if (it && (wm[3] === "mix" ? secTypes(it).length : warmSeq(c, it).length)) return { view: "pset", c, kind: wm[3], it }; } }
    if (hash === "teacher" && window.PCODE && SHOW_CODES) return { view: "teacher" };
    // Riley 12-18: AP Unit 4 online practice bank (js/practice-apc4-bank.js): #apc-u4-<sec>-practice[.<type>], sec = s41 | s43 | s44 | all
    const apb = hash.match(/^apc-u(\d+)-(all|s\d+[a-z]?)-practice$/);
    const apbc = apb && (window.APC_BANK || {})[apb[1]] && CLASSES.find(x => x.id === "apc");
    if (apbc && (apb[2] === "all" || APC_BANK[apb[1]].secs.some(s => s.sid === apb[2] || (s.groups || []).some(g => g.gid === apb[2])))) return { view: "apbank", c: apbc, un: +apb[1], sid: apb[2] };
    const m = hash.match(/^(.*)-(notes|practice|videos|sims|printables|topics|days|online)$/);
    if (m) { hash = m[1]; tab = m[2]; }
    for (const c of CLASSES) {
      if (c.ps) {
        const us = window.PS_UNITS || [];
        if (hash === c.id) return { view: "landing", c };
        if (hash === `${c.id}-calendar`) return { view: "calendar", c };   // Riley 12-08: exam schedule
        if (hash === `${c.id}-midterm` && window.PS_MIDTERM) return { view: "psmid", c };
        if (hash === `${c.id}-midterm-quiz` && window.PS_QUIZ_SET) return { view: "psquiz", c };
        if (hash === `${c.id}-midterm-test` && window.PS_MC_VIEW) return { view: "psmc", c };
        const pp = hash.match(new RegExp(`^${c.id}-unit-(\\d+)-practice(?:-L(\\d))?$`));
        const ppu = pp && window.PS_PRACTICE && PS_PRACTICE[pp[1]] && us.find(u => u.n === +pp[1]);
        if (ppu) return { view: "psprac", c, u: ppu, lv: +(pp[2] || 0) };
        const pu = us.find(u => hash === `${c.id}-unit-${u.n}`);
        if (pu) return { view: "ps", c, u: pu };
        continue;
      }
      if (hash === `${c.id}-info`) return { view: "landing", c };   // Riley 12-08: Course Info page removed
      if (hash === `${c.id}-midterm` && (window.MIDTERM || {})[c.id]) return { view: "hgmid", c, tab };
      // Riley 12-14: Concepts and Misconceptions (js/concepts.js): #<cls>-midterm-ideas|misconceptions|asn[-uN]
      const con = hash.match(new RegExp(`^${c.id}-midterm-(ideas|misconceptions|asn)(?:-u(\\d))?$`));
      if (con && window.CONCEPT_VIEW && (window.MIDTERM || {})[c.id]) return { view: "hgcon", c, kind: con[1], un: con[2] ? +con[2] : 1 };
      const mct = hash.match(new RegExp(`^${c.id}-midterm-test(?:-u(\\d)|-(core))?$`));
      if (mct && window.HG_MC_VIEW && (window.MIDTERM || {})[c.id]) return { view: "hgmc", c, only: mct[1] ? +mct[1] : 0, core: !!mct[2] };
      // Riley 12-13: lab practical practice by station theme (js/practice-lab.js); #<cls>-midterm-lab-practice.<type> opens one
      if (hash === `${c.id}-midterm-lab` && (window.MIDTERM || {})[c.id] && (window.LAB_PRACTICE || {})[c.id]) return { view: "hgmid", c, tab: tab === "practice" ? "practice" : "lab", lab: true };
      // Riley 12-13: ways to practice: one of each station (-run), a random problem (-random), every problem type of one station (-s<N>)
      const lset = hash.match(new RegExp(`^${c.id}-midterm-lab-(run|random|s(\\d))$`));
      if (lset && (window.MIDTERM || {})[c.id] && (window.LAB_PRACTICE || {})[c.id]) return { view: "hgmid", c, tab: "set", lab: true, mode: lset[1], sn: lset[2] ? +lset[2] : 0 };
      // Riley 12-13: a worked example of each lab problem type (#<cls>-midterm-lab-example.<type>)
      const lex = hash.match(new RegExp(`^${c.id}-midterm-lab-example\\.(\\w+)$`));
      if (lex && (window.MIDTERM || {})[c.id] && (window.LAB_PRACTICE || {})[c.id]) return { view: "hgmid", c, tab: "example", lab: true, ex: lex[1] };
      const mu = hash.match(new RegExp(`^${c.id}-midterm-u(\\d)$`));
      if (mu && (window.MIDTERM || {})[c.id]) return { view: "hgmid", c, tab: tab === "practice" ? "practice" : "menu", un: +mu[1] };
      if (hash === `${c.id}-midterm` && c.midterm) return { view: "midterm", c };
      // Riley 12-08: past AP FRQs are their own page, linked in the top bar next to Midterm review.
      if (hash === `${c.id}-frq` && c.id === "apc" && window.APC_FRQ) return { view: "frqpage", c };
      if (hash === `${c.id}-mc` && c.id === "apc" && window.APC_MC && window.APC_FRQ) return { view: "mcpage", c };   // Riley 12-13: Past AP MC
      if (hash === `${c.id}-labs` && (SITE.labs || {})[c.id]) return { view: "labs", c };   // Riley 12-12: Labs page
      if (hash === `${c.id}-labtools` && (c.id === "honors" || c.id === "general") && window.LAB_TOOLS_VIEW) return { view: "labtools", c };   // Riley 12-18: SparkVue + stopwatch, in the top bar next to Online Practice
      // AP exam prep page (js/units/apc-ap.js), linked in the top bar as "AP Exam".
      if (hash === `${c.id}-ap` && c.id === "apc" && window.APC_AP) return { view: "apprep", c };
      // Riley 12-08: the top tab is a Calendar of every unit (each unit keeps its own By day).
      if ((hash === `${c.id}-calendar` || hash === `${c.id}-schedule`)) return { view: "calendar", c };
      if (hash === c.id) return { view: "landing", c };
      for (const u of c.units) {
        if (hash === `${c.id}-unit-${u.num}`) return { view: "unit", c, u, tab };
        if (hash === `${c.id}-unit-${u.num}-schedule`) return { view: "schedule", c, u };
        const items = u.items || [];
        for (let i = 0; i < items.length; i++)
          if (hash === `${c.id}-${itemId(items[i])}`) return { view: "item", c, u, it: items[i], i, tab };
        for (const it of items) {   // test problem-type pages (Riley 12-08), e.g. #honors-unit3-test-t2
          const tm = it.types && hash.match(new RegExp(`^${c.id}-${itemId(it)}-t(\\d)$`));
          if (tm && it.types[+tm[1] - 1]) return { view: "ttype", c, u, it, n: +tm[1] };
        }
      }
    }
    return { view: "home" };
  }
  const otherClasses = c => CLASSES.filter(x => x.id !== c.id);
  const fileHref = f => f.url || `files/${f.file}`;
  const fileLink = f => `<a href="${fileHref(f)}" target="_blank" rel="noopener">${esc(f.title)}${f.file ? " (PDF)" : ""}</a>` +
    (f.key ? ` · <a href="files/${f.key}" target="_blank" rel="noopener">${keyLabel(f.key).toLowerCase()}</a>` : "");
  // Riley 12-08: "Answers" = short answers only, "Full Solutions" = a full worked key.
  const keyLabel = path => /answers/i.test(path) ? "Answers" : "Full Solutions";

  // ---------- dates ----------
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const pad = n => String(n).padStart(2, "0");
  const todayISO = (() => { const q = new URLSearchParams(location.search).get("today"); if (q) return q; const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; })();
  const longDate = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); };
  const fmtDate = iso => { const [y, m, d] = iso.split("-").map(Number); return `${DAYS[new Date(y, m - 1, d).getDay()]} ${m}/${d}`; };
  const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  // the schedule row for today, or the next class day
  const todayRow = sch => (sch.days || []).filter(r => r[0] !== "break").find(r => r[0] >= todayISO);
  // Riley 12-08: "I don't know if we need the announcements for right now" -> hidden.
  // Riley 12-10: on for PS (today's plan) and honors/general (online practice before the Unit 3 test). AP stays off.
  const SHOW_ANN = { ps: true, honors: true, general: true };
  // Riley 12-10: "wait on the student tracking for now" -> completion codes (js/pcode.js) + #teacher are off. true turns them on.
  const SHOW_CODES = false;
  // [label](#hash or files/...) in announcement text becomes a link; files open in a new tab
  const annText = t => esc(t).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, l, u) => `<a href="${u}"${/^#/.test(u) ? "" : ' target="_blank" rel="noopener"'}>${l}</a>`);
  const annBox = c => {
    if (!SHOW_ANN[c.id]) return "";
    const ann = ((SITE.announcements || {})[c.id] || []).filter(a => (!a.date || daysBetween(a.date, todayISO) <= 14) && (!a.until || todayISO <= a.until));
    return ann.length ? `<div class="ann"><b>Announcements</b>${ann.map(a => `<p>${a.date && daysBetween(a.date, todayISO) <= 3 ? '<span class="new">NEW</span> ' : ""}${a.date ? `<span class="small">${fmtDate(a.date)}:</span> ` : ""}${annText(a.text)}${(a.links || []).map(([t, h]) => ` <a href="${esc(h)}"${h[0] === "#" ? "" : ' target="_blank" rel="noopener"'}>${esc(t)}</a>`).join(" ·")}</p>${a.items ? `<ul>${a.items.map(x => `<li>${annText(x)}</li>`).join("")}</ul>` : ""}`).join("")}</div>` : "";
  };
  // Right-side boxes on practice pages (Riley 12-07): the notes for this problem type, then the equation sheet + Desmos.
  const notesFor = (c, k) => liveUnits(c).flatMap(u => u.items)
    .filter(it => it.kind === "section" && it.deck && window.deckHref && deckHref(it.deck) && (it.practice || []).includes(k))
    .filter((it, i, a) => a.findIndex(x => x.deck === it.deck) === i);
  // Decks that belong to no one section (e.g. Unit 2 Derive, Then Solve, Riley 12-14) carry a name in js/decks.js.
  const deckSec = (c, d) => { const it = liveUnits(c).flatMap(u => u.items).find(x => x.deck === d && x.sec); return it ? it.sec.split("–")[0] : ((window.DECKS || {})[d] || {}).name || ""; };
  // Riley 12-08: "Need help?" is a side table on practice pages: the notes, the matching examples, then the equation sheet and calculator.
  const toolsBox = (c, k, title) => {
    const ns = notesFor(c, k), M = (window.MIDTERM || {})[c.id], every = (SITE.everyday || {})[c.id] || [];
    const ext = h => `href="${h}" target="_blank" rel="noopener"`;
    const exAll = (SITE.examples || {})[c.id] || {}, ex = (exAll[title] || exAll[k] || []).filter(([d]) => window.deckHref && deckHref(d));
    const decks = ns.length ? ns.map(it => [it.deck, `${it.sec} Slides`]) : [];
    ex.forEach(([d]) => { if (!decks.some(x => x[0] === d)) decks.push([d, `${deckSec(c, d)} Slides`]); });
    const notes = decks.length ? decks.map(([d, t]) => `<li><a ${ext(deckHref(d))}>${esc(t)}</a></li>`).join("")
      : M && M.files[0] ? `<li><a ${ext(M.files[0].url)}>Review guide</a></li>` : "";
    const row = (h, body) => body ? `<tr><th>${h}</th></tr><tr><td><ul>${body}</ul></td></tr>` : "";
    // Riley 12-13: each lab practice problem links its worked example
    const labEx = ((window.LAB_PRACTICE || {})[c.id] || []).some(([, ks]) => ks.includes(k)) ? `<li><a ${ext(`#${c.id}-midterm-lab-example.${k}`)}>Worked Example</a></li>` : "";
    return `<table class="helpbox"><caption>Need Help?</caption>
      ${row("Notes", notes)}
      ${row("Examples", labEx + ex.map(([d, pg, name]) => `<li><a ${ext(deckHref(d) + "#page=" + pg)}>${esc(name)}</a> <span class="small">(${deckSec(c, d)} slide ${pg})</span></li>`).join(""))}
      ${row("Tools", every.map(f => `<li><a ${ext(fileHref(f))}>${esc(f.title)}</a></li>`).join(""))}
    </table>`;
  };
  const everyFor = (c, u) => [...((SITE.everyday || {})[c.id] || []), ...(u.everyday || [])];
  const schedLink = (c, u, r) => r[3] && u.items.find(it => itemId(it) === r[3]) ? `<a href="#${c.id}-${r[3]}">${esc(r[1])}</a>` : esc(r[1]);
  function assessTable(u) {
    const s = u.schedule;
    return `<table class="seq sched"><tr><th>Date</th><th>Item</th><th>Information</th><th>Content</th></tr>
      ${s.assess.map(r => `<tr class="${r[4] ? "bold" : ""}"><td class="nowrap">${fmtDate(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</table>`;
  }
  // "Thu 12/10" -> ISO, in the school year that contains today (Aug–Jul)
  const dayISO = d => { const m = String(d || "").match(/(\d+)\/(\d+)/); if (!m) return "";
    const mo = +m[1], ty = +todayISO.slice(0, 4), tm = +todayISO.slice(5, 7);
    const y = mo >= 7 && tm < 7 ? ty - 1 : mo < 7 && tm >= 7 ? ty + 1 : ty;
    return `${y}-${pad(mo)}-${pad(+m[2])}`; };
  // Riley 12-09: the Today box looks like a calendar day: one activity per line, links as bullets
  // (Answers / Full Solutions indented under their set), HW below, quiz days blue and test days gold.
  function todayCard(c, iso, text, test, mats, hw, hwl, href) {
    const ls = String(text || "").split(" · ").map(x => x.trim()).filter(Boolean);
    const shade = test ? (ls.some(t => /quiz/i.test(t)) && !ls.some(t => /test|exam/i.test(t)) ? " quizday" : " testday") : "";
    return `<div class="box today${shade}"><b class="t">${iso === todayISO ? "Today" : "Next class"} · ${fmtDate(iso)}</b>
      ${ls.map((t, i) => `<div class="ct">${test && i === 0 ? `<b>${esc(t)}</b>` : esc(t)}</div>`).join("")}
      ${(mats || []).length ? `<div class="cl">${dayCell("", mats)}</div>` : ""}
      ${hw || (hwl || []).length ? `<div class="ch"><b>HW:</b> ${dayCell(hw, hwl)}</div>` : ""}
      <a class="full" href="${href}">Full schedule</a></div>`;
  }
  function datedTodayBox(c, u) {
    const it = u.items.filter(x => x.kind === "day").find(x => dayISO(x.date) >= todayISO);
    if (!it) return "";
    return todayCard(c, dayISO(it.date), it.title, it.test, it.links, it.hw, it.hwLinks, `#${c.id}-unit-${u.num}-days`);
  }
  function todayBox(c, u) {
    if (u.dated) return datedTodayBox(c, u);
    if (!u.schedule) return "";
    const r = todayRow(u.schedule);
    if (!r) return "";
    return todayCard(c, r[0], r[1], r[4], r[5], r[2], r[6], `#${c.id}-${u.topics ? "unit-" + u.num + "-days" : "unit-" + u.num + "-schedule"}`);
  }


  // ---------- site menu (every page) ----------
  // Row 1: one tab per class (each opens that class's landing page, where students pick a unit).
  // Row 2: a short fixed bar for the current class: All units, the unit you're in, Schedule, Course info.
  const navEl = document.getElementById("sitenav");
  const unitsOf = c => c.ps ? (window.PS_UNITS || []).map(u => ({ num: u.n, title: u.name, live: true, ref: u }))
      .concat((window.PS_SOON || []).map(u => ({ num: u.n, title: u.name, live: false, soon: true })))   // Riley 12-09: later units listed gray, "coming soon"
    : c.units.map(u => ({ num: u.num, title: u.title, eq: u.eq, live: isLive(u), ref: u }));
  function siteNav(f) {
    if (!navEl) return;
    const c = f.c;
    let row2 = "";
    if (c) {
      const ls = [f.view === "landing" ? `<b>All units</b>` : `<a href="#${c.id}">All units</a>`];
      if (f.u && f.view !== "schedule" && f.view !== "calendar" && !f.sched) { const n = c.ps ? f.u.n : f.u.num, t = c.ps ? f.u.name : f.u.title;
        ls.push(f.view === "item" || f.view === "psprac" ? `<a href="#${c.id}-unit-${n}">Unit ${n}: ${esc(t)}</a>` : `<b>Unit ${n}: ${esc(t)}</b>`); }
      if (c.ps && window.PS_MIDTERM) ls.push(f.view === "psmid" ? `<b>Midterm Review</b>` : f.view === "psquiz" ? `<a href="#${c.id}-midterm">Midterm Review</a> › <b>Review Quiz</b>` : f.view === "psmc" ? `<a href="#${c.id}-midterm">Midterm Review</a> › <b>Practice Midterm</b>` : `<a href="#${c.id}-midterm">Midterm Review</a>`);
      if (c.ps || liveUnits(c).some(u => u.schedule || u.dated)) ls.push(f.view === "calendar" ? `<b>Calendar</b>` : `<a href="#${c.id}-calendar">Calendar</a>`);
      if ((window.MIDTERM || {})[c.id]) ls.push(f.view === "hgmid" ? `<b>Midterm review</b>` : f.view === "hgmc" && !f.only ? `<a href="#${c.id}-midterm">Midterm review</a> › <b>Multiple Choice Practice</b>` : `<a href="#${c.id}-midterm">Midterm review</a>`);
      else if (c.midterm) ls.push(f.view === "midterm" ? `<b>Midterm review</b>` : `<a href="#${c.id}-midterm">Midterm review</a>`);
      if (!c.ps && c.id !== "apc" && window.PRACTICE) ls.push(f.view === "onlinehub" ? `<b>Online Practice</b>` : `<a href="#${c.id}-online">Online Practice</a>`);
      if ((c.id === "honors" || c.id === "general") && window.LAB_TOOLS_VIEW) ls.push(f.view === "labtools" ? `<b>Lab Tools</b>` : `<a href="#${c.id}-labtools">Lab Tools</a>`);   // Riley 12-18: next to Online Practice
      if (!c.ps && (SITE.labs || {})[c.id]) ls.push(f.view === "labs" ? `<b>Labs</b>` : `<a href="#${c.id}-labs">Labs</a>`);
      // Riley 12-14: one "AP Exam" item; its page has tabs for exam info, past FRQs and past MC (apTabs).
      if (c.id === "apc" && apTabList(c).length) { const on = apTabList(c).some(t => t[0] === f.view), first = apTabList(c)[0][2];
        ls.push(on ? `<b>AP Exam</b>` : `<a href="${first}">AP Exam</a>`); }
      row2 = `<div class="nav2">${ls.join('<span class="sep">|</span>')}</div>`;
    }
    navEl.innerHTML = `
      <div class="nav1"><a class="brand" href="#home">${esc(SITE.title)}</a>
        ${CLASSES.map(x => x === c ? `<a class="cls on" href="#${x.id}">${esc(x.name)}</a>` : `<a class="cls" href="#${x.id}">${esc(x.name)}</a>`).join("")}
        ${c ? `<form class="srch" role="search"><input type="search" placeholder="Search ${esc(c.id === "apc" ? "AP C" : c.name)}" aria-label="Search ${esc(c.name)} topics" autocomplete="off"></form>` : ""}</div>
      ${row2}`;
    // Topic search: typing anywhere opens the results page for this class; on the results page it updates as you type.
    const inp = navEl.querySelector(".srch input"), cid = c ? c.id : "";
    if (!inp) return;
    if (f.view === "search") { inp.value = f.q; if (f.focus) { inp.focus(); inp.setSelectionRange(f.q.length, f.q.length); } }
    navEl.querySelector(".srch").addEventListener("submit", e => { e.preventDefault(); const a = $("#sresults a.topic"); if (a) location.hash = a.getAttribute("href"); });
    inp.addEventListener("input", () => {
      const q = inp.value;
      if (f.view === "search") { f.q = q; history.replaceState(null, "", searchHash(q, cid)); searchRender(q, cid); }
      else if (q.trim()) { searchFocus = true; location.hash = searchHash(q, cid); }
    });
  }
  let searchFocus = false;

  // ---------- midterm review page (#<class>-midterm) ----------
  // c.midterm = { title, intro, blocks: [{ h, links }] }, then each live unit's Skill Checks from its By topic table.
  // Riley 12-08: the exam day and time, from SITE.exams, on each class's midterm page.
  const examLine = c => { const ex = (SITE.exams || {})[c.id] || []; return ex.length ? `<p class="examwhen"><b>Exam:</b> ${ex.map(([iso, t]) => `${esc(fmtDate(iso))}, ${esc(t.split(" · ")[1] || t)}`).join(" &nbsp;·&nbsp; ")}</p>` : ""; };
  function midtermView({ c }) {
    const m = c.midterm;
    document.title = `${c.name} · ${m.title}`;
    const units = liveUnits(c).filter(u => u.topics);
    app.innerHTML = `
      <h2 class="first">${esc(m.title)}</h2>${examLine(c)}
      ${m.intro ? `<p>${esc(m.intro)}</p>` : ""}
      ${m.steps ? `<h3>How to review</h3><ol class="steps">${m.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}
      ${m.blocks.map(b => `<h3>${esc(b.h)}</h3>${b.links.length > 1 ? dayCell("", b.links) : `<p>${bullets(b.links)}</p>`}`).join("")}
      ${window.APC_FRQ && c.id === "apc" ? `<h3>Past AP free-response questions</h3><p><a href="#${c.id}-frq">Past AP FRQs</a>: every past AP question we have, with solutions, filterable by topic.</p>` : ""}
      <h3>Practice by unit</h3>
      <table class="seq sched">
        <tr><th>Unit</th><th>Notes and problem sets</th><th>Skill Checks</th></tr>
        ${units.map(u => `<tr><td class="nowrap"><a href="#${c.id}-unit-${u.num}${u.dated ? "-topics" : ""}">Unit ${u.num}: ${esc(u.title)}</a></td>
          <td>${u.topics.some(g => (g.notes || []).length || (g.practice || []).length) ? `<a href="#${c.id}-unit-${u.num}">${u.topics.some(g => (g.practice || []).some(l => !/^Skill Check /.test(l.title))) ? "Slides, problem sets and answers" : "Slides"}</a>` : `<span class="gray">Coming soon</span>`}</td>
          <td>${linkList(u.topics.flatMap(g => [...(g.practice || []), ...[].concat(...(g.more || []))]).filter(l => !l.soon && /^(Skill Check|More Practice) /.test(l.title)).map(l => ({ ...l, title: l.title.replace(/^(Skill Check|More Practice) /, "") })))}</td></tr>`).join("")}
      </table>`;
  }

  // AP Exam hub (Riley 12-14): the exam page, Past AP FRQs and Past AP MC share one menu item and a tab strip.
  // Each tab keeps its own address (#apc-ap, #apc-frq, #apc-mc), so old links still work.
  function apTabList(c) {
    const t = [];
    if (window.APC_AP) t.push(["apprep", "The Exam", `#${c.id}-ap`]);
    if (window.APC_FRQ) t.push(["frqpage", "Past AP FRQs", `#${c.id}-frq`]);
    if (window.APC_MC && window.APC_FRQ) t.push(["mcpage", "Past AP MC", `#${c.id}-mc`]);
    return t;
  }
  function apTabs(c, cur) {
    const t = apTabList(c);
    return `<h2 class="first">AP Physics C: Mechanics Exam</h2>
      ${t.length < 2 ? "" : `<div class="tabs" role="tablist">${t.map(([id, label, href]) => id === cur ? `<span class="on">${label}</span>` : `<span><a href="${href}">${label}</a></span>`).join("")}</div>`}`;
  }

  // Past AP FRQs index (Riley 12-13): every Mechanics FRQ we have, one row each, sorted by CED unit and topic.
  // Data: APC_FRQ.index in js/units/apc-frq.js. Each row lists its CED topics (main topic first) and opens the question,
  // its Scoring Guidelines (College Board, public) and, for questions from Riley's work-energy packet, our Full Solutions.
  function frqPageView({ c }) {
    document.title = `${c.name} · Past AP FRQs`;
    const F = window.APC_FRQ || {}, rows = F.index || [], T = F.topicNames || {}, U = F.units || {};
    const key = k => { const [u, t] = k.split(".").map(Number); return u * 100 + t; };   // 2.10 sorts after 2.9
    const unitOf = k => +k.split(".")[0];
    const used = [...new Set(rows.flatMap(r => r.codes))].sort((a, b) => key(a) - key(b));
    const st = { topic: "", sort: "topic", q: "" };
    let pick = { units: [], only: false };
    try { pick = { ...pick, ...JSON.parse(localStorage.getItem("apcFrqPick") || "{}") }; } catch (e) {}
    const name = r => `${r.year}${r.set ? ` Set ${r.set},` : ""} Q${r.q}`;
    const tname = k => `${k} ${T[k] || ""}`;
    const extra = (F.extra || []).map(f => `<li><a href="${f.url}" target="_blank" rel="noopener">${esc(f.title)}</a>${f.note ? ` <span class="small">(${esc(f.note)})</span>` : ""}${(f.keys || []).map(k => ` · ${linkList([k], "")}`).join("")}</li>`).join("");
    const opts = Object.keys(U).filter(u => used.some(k => unitOf(k) === +u)).map(u => `<optgroup label="Unit ${u}: ${esc(U[u])}">
        <option value="u${u}">Unit ${u}: all topics</option>${used.filter(k => unitOf(k) === +u).map(k => `<option value="${k}">${esc(tname(k))}</option>`).join("")}</optgroup>`).join("");
    app.innerHTML = `${apTabs(c, "frqpage")}
      <p>Every past AP Physics C: Mechanics free-response question, sorted by the units and topics of the College Board course description (CED). Each question is listed under its main topic, and the CED topics column lists every topic it uses. Open a question, then check your work with its scoring guidelines. Time yourself: about 20–25 minutes per question.</p>
      <h3>All past FRQs</h3>
      <p class="frqctl">Topic <select id="fTopic"><option value="">All units and topics</option>${opts}<option value="lab">Lab questions (any unit)</option></select>
        Sort <select id="fSort"><option value="topic">By unit and topic</option><option value="new">Newest first</option><option value="old">Oldest first</option></select>
        <input type="search" id="fQ" placeholder="Search, e.g. spring or 2010"></p>
      <details class="box frqpick"><summary><b>Random FRQ</b> <span class="small">pick units, get a random past FRQ</span></summary>
        <p>Pick the units you want to practice, then get a random past FRQ from them.</p>
        <p class="frqunits">${Object.keys(U).filter(u => rows.some(r => unitOf(r.codes[0]) === +u)).map(u => `<label><input type="checkbox" value="${u}"${pick.units.includes(+u) ? " checked" : ""}> Unit ${u}: ${esc(U[u])}</label>`).join("")}</p>
        <p><label><input type="checkbox" id="rOnly"${pick.only ? " checked" : ""}> Skip questions that also use other units</label></p>
        <p><button type="button" id="rGo">Pick a random FRQ</button> <span class="small" id="rCount"></span></p>
        <div id="rOut"></div>
      </details>
      <p class="small" id="fCount"></p>
      <table class="seq frqidx"><thead><tr><th>Question</th><th>What it's about</th><th>CED topics</th><th>Solutions</th></tr></thead><tbody id="fBody"></tbody></table>
      ${extra ? `<h3>More FRQ practice</h3><ul>${extra}</ul>` : ""}`;
    const body = $("#fBody");
    const row = r => `<tr>
        <td class="nowrap">${r.url ? `<a href="${r.url}" target="_blank" rel="noopener"><b>${esc(name(r))}</b></a>` : `<b>${esc(name(r))}</b>`}${r.type ? ` <span class="small">${esc(r.type)}</span>` : ""}</td>
        <td>${esc(r.about)}</td>
        <td class="nowrap">${r.codes.map(esc).join(", ")}</td>
        <td class="nowrap">${bullets([r.key && { title: "Full Solutions", url: r.key }, r.sg && { title: "Scoring Guidelines", url: r.sg }].filter(Boolean))}</td></tr>`;
    const draw = () => {
      const q = st.q.trim().toLowerCase(), t = st.topic;
      const list = rows.filter(r => (!t || (t === "lab" ? /^lab$/i.test(r.type || "") : t[0] === "u" ? r.codes.some(k => unitOf(k) === +t.slice(1)) : r.codes.includes(t)))
        && (!q || `${name(r)} ${r.year} q${r.q} ${r.year}m${r.q} ${r.about} ${r.codes.map(tname).join(" ")} ${r.type || ""}`.toLowerCase().includes(q)));
      const byYear = (a, b) => (b.year - a.year) || ((a.set || 0) - (b.set || 0)) || (a.q - b.q);
      const oldFirst = (a, b) => (a.year - b.year) || ((a.set || 0) - (b.set || 0)) || (a.q - b.q);
      list.sort(st.sort === "topic" ? (a, b) => key(a.codes[0]) - key(b.codes[0]) || byYear(a, b) : st.sort === "old" ? oldFirst : byYear);
      $("#fCount").textContent = list.length === rows.length ? `${rows.length} questions` : `${list.length} of ${rows.length} questions`;
      let html = "", lastU = 0, lastT = "";
      list.forEach(r => {
        if (st.sort === "topic") {
          const m = r.codes[0], u = unitOf(m);
          if (u !== lastU) { html += `<tr class="uhead"><td colspan="4">Unit ${u}: ${esc(U[u] || "")}</td></tr>`; lastU = u; }
          if (m !== lastT) { html += `<tr class="thead"><td colspan="4">${esc(tname(m))}</td></tr>`; lastT = m; }
        }
        html += row(r);
      });
      body.innerHTML = html || `<tr><td colspan="4" class="gray">No questions match.</td></tr>`;
    };
    // Random FRQ (Riley 12-13): students tick units, then one random question from those units appears with its links.
    // A question belongs to the unit of its main CED topic; "Skip questions that also use other units" keeps only
    // questions whose every CED topic is in a picked unit. Picks are remembered in this browser.
    const pool = () => rows.filter(r => pick.units.includes(unitOf(r.codes[0])) && (!pick.only || r.codes.every(k => pick.units.includes(unitOf(k)))));
    const showCount = () => { const n = pool().length; $("#rGo").disabled = !n;
      $("#rCount").textContent = !pick.units.length ? "Pick at least one unit." : n ? `${n} question${n === 1 ? "" : "s"} to choose from` : "No questions match. Pick more units."; };
    const savePick = () => { try { localStorage.setItem("apcFrqPick", JSON.stringify(pick)); } catch (e) {} showCount(); };
    const boxes = [...document.querySelectorAll(".frqunits input")];
    boxes.forEach(b => b.onchange = () => { pick.units = boxes.filter(x => x.checked).map(x => +x.value); savePick(); });
    $("#rOnly").onchange = e => { pick.only = e.target.checked; savePick(); };
    let last = null;
    $("#rGo").onclick = () => {
      const p = pool(); if (!p.length) return;
      let r = p[Math.floor(Math.random() * p.length)];
      if (p.length > 1) while (r === last) r = p[Math.floor(Math.random() * p.length)];   // never the same one twice in a row
      last = r;
      const links = [r.url && { title: r.year < 1999 ? "Question" : `Question booklet (go to Question ${r.q})`, url: r.url }, r.sg && { title: "Scoring Guidelines", url: r.sg }, r.key && { title: "Full Solutions", url: r.key }].filter(Boolean);
      $("#rOut").innerHTML = `<div class="frqcard"><p><b>${esc(name(r))}</b>${r.type ? ` <span class="small">${esc(r.type)}</span>` : ""}</p>
        <p>${esc(r.about)}</p>
        <p class="small">CED topics: ${r.codes.map(k => esc(tname(k))).join("; ")}</p>
        <p>${links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.title)}</a>`).join(" · ")}</p></div>`;
      $("#rGo").textContent = "Pick another";
    };
    showCount();
    $("#fTopic").onchange = e => { st.topic = e.target.value; draw(); };
    $("#fSort").onchange = e => { st.sort = e.target.value; draw(); };
    $("#fQ").oninput = e => { st.q = e.target.value; draw(); };
    draw();
  }

  // Past AP multiple choice (Riley 12-13): the few official AP C Mechanics MC questions College Board posts publicly
  // (1998 released exam, 2012 public practice exam, CED samples), one row each, tagged by 2026 CED topic like the FRQ index.
  // Rows link to College Board's own PDFs (never copies). Data: window.APC_MC in js/units/apc-mc.js; topic names from APC_FRQ.
  function mcPageView({ c }) {
    document.title = `${c.name} · Past AP MC`;
    const M = window.APC_MC, S = M.sources, rows = M.index, T = window.APC_FRQ.topicNames || {}, U = window.APC_FRQ.units || {};
    const key = k => { const [u, t] = k.split(".").map(Number); return u * 100 + t; };
    const unitOf = k => +k.split(".")[0];
    const used = [...new Set(rows.flatMap(r => r.codes))].sort((a, b) => key(a) - key(b));
    const st = { topic: "", src: "", q: "" };
    const tname = k => `${k} ${T[k] || ""}`;
    const name = r => r.src === "CED" ? `CED sample ${r.n}` : `${r.src} Q${r.n}`;
    const order = { CED: 0, "2012": 1, "1998": 2 };
    const opts = Object.keys(U).filter(u => used.some(k => unitOf(k) === +u)).map(u => `<optgroup label="Unit ${u}: ${esc(U[u])}">
        <option value="u${u}">Unit ${u}: all topics</option>${used.filter(k => unitOf(k) === +u).map(k => `<option value="${k}">${esc(tname(k))}</option>`).join("")}</optgroup>`).join("");
    const n = s => rows.filter(r => r.src === s).length;
    app.innerHTML = `${apTabs(c, "mcpage")}
      <div class="box"><b class="t">Why there are so few</b>
        <p>College Board almost never releases AP multiple-choice questions. They reuse them on later exams and in AP Classroom, so they keep them secure. The only official AP Physics C: Mechanics multiple-choice questions that College Board posts publicly are the ones below: one released exam from 1998, one public practice exam from 2012, and the sample questions in the course description. That is ${rows.length} questions in all.</p>
        <p>For more multiple-choice practice, use the Topic Questions and Progress Checks in AP Classroom and the problem sets on each unit page.</p></div>
      <h3>The sources</h3>
      <table class="seq sched"><tr><th>Source</th><th>Questions</th><th>Where to look</th></tr>
        ${["CED", "2012", "1998"].map(s => `<tr><td><a href="${S[s].url}" target="_blank" rel="noopener"><b>${esc(S[s].title)}</b></a></td><td class="nowrap">${n(s)} (${S[s].choices} choices each)</td><td>${esc(S[s].where)}</td></tr>`).join("")}
      </table>
      <p class="small">The 1998 and 2012 questions have five choices (A–E). Today's exam has four.</p>
      <h3>Questions by topic</h3>
      <p class="frqctl">Topic <select id="mTopic"><option value="">All units and topics</option>${opts}</select>
        Source <select id="mSrc"><option value="">All sources</option>${["CED", "2012", "1998"].map(s => `<option value="${s}">${s === "CED" ? "CED samples" : s}</option>`).join("")}</select>
        <input type="search" id="mQ" placeholder="Search, e.g. spring or collision"></p>
      <p class="small" id="mCount"></p>
      <table class="seq frqidx"><thead><tr><th>Question</th><th>What it's about</th><th>CED topics</th></tr></thead><tbody id="mBody"></tbody></table>`;
    const row = r => `<tr>
        <td class="nowrap"><a href="${S[r.src].url}" target="_blank" rel="noopener"><b>${esc(name(r))}</b></a></td>
        <td>${esc(r.about)}${r.note ? ` <span class="small">(${esc(r.note)})</span>` : ""}</td>
        <td class="nowrap">${r.codes.map(esc).join(", ")}</td></tr>`;
    const draw = () => {
      const q = st.q.trim().toLowerCase(), t = st.topic;
      const list = rows.filter(r => (!st.src || r.src === st.src)
        && (!t || (t[0] === "u" ? r.codes.some(k => unitOf(k) === +t.slice(1)) : r.codes.includes(t)))
        && (!q || `${name(r)} ${r.about} ${r.codes.map(tname).join(" ")}`.toLowerCase().includes(q)));
      list.sort((a, b) => key(a.codes[0]) - key(b.codes[0]) || order[a.src] - order[b.src] || a.n - b.n);
      $("#mCount").textContent = list.length === rows.length ? `${rows.length} questions` : `${list.length} of ${rows.length} questions`;
      let html = "", lastU = 0, lastT = "";
      list.forEach(r => {
        const m = r.codes[0], u = unitOf(m);
        if (u !== lastU) { html += `<tr class="uhead"><td colspan="3">Unit ${u}: ${esc(U[u] || "")}</td></tr>`; lastU = u; }
        if (m !== lastT) { html += `<tr class="thead"><td colspan="3">${esc(tname(m))}</td></tr>`; lastT = m; }
        html += row(r);
      });
      $("#mBody").innerHTML = html || `<tr><td colspan="3" class="gray">No questions match.</td></tr>`;
    };
    $("#mTopic").onchange = e => { st.topic = e.target.value; draw(); };
    $("#mSrc").onchange = e => { st.src = e.target.value; draw(); };
    $("#mQ").oninput = e => { st.q = e.target.value; draw(); };
    draw();
  }

  // ---------- AP exam prep page (#apc-ap) ----------
  // Facts and wording in js/units/apc-ap.js. "Practice by unit" comes from each live unit's Review row (its AP problem set
  // and keys), so new units show up without editing this page.
  function apPrepView({ c }) {
    const A = window.APC_AP;
    document.title = `${c.name} · AP Exam`;
    const [y, m, d] = A.date.split("-").map(Number), [ty, tm, td] = todayISO.split("-").map(Number);
    const left = Math.round((new Date(y, m - 1, d) - new Date(ty, tm - 1, td)) / 864e5);
    const units = liveUnits(c).filter(u => u.topics);
    const rev = u => { const g = u.topics.find(g => g.label === "Review"); const pr = g ? g.practice || [] : []; return g ? [...pr.slice(0, 1), ...(g.keys || []), ...pr.slice(1)] : []; };   // keys belong to the first set
    const tbl = (head, rows) => `<table class="seq sched"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
    app.innerHTML = `
      ${apTabs(c, "apprep")}
      <p class="examwhen"><b>Exam:</b> ${esc(A.when)}${left > 0 ? ` <span class="small">(${left} day${left === 1 ? "" : "s"} away)</span>` : ""}<br><b>Review session:</b> ${esc(A.session)}</p>
      <h3>The exam</h3>
      ${tbl(["Section", "Questions", "Time", "Score"], A.format.map(r => r.map(esc)))}
      ${A.formatNotes.map(t => `<p>${esc(t)}</p>`).join("")}
      <h3>The four free-response questions</h3>
      <p>They always come in this order.</p>
      ${tbl(["#", "Type", "Points", "Suggested time", "What it asks"], A.frq.map(([n, t, p, tm, w]) => [n, `<span class="nowrap">${esc(t)}</span>`, p, `<span class="nowrap">${esc(tm)}</span>`, esc(w)]))}
      <h3>Multiple-choice weighting by unit</h3>
      ${tbl(["Unit", "Topic", "Share of the multiple choice"], A.weights.map(r => r.map(esc)))}
      <h3>Free-response task words</h3>
      <p>Each part of a free-response question starts with one of these words. It tells you what earns the points.</p>
      ${tbl(["Word", "What to do"], A.verbs.map(([w, t]) => [`<b>${esc(w)}</b>`, esc(t)]))}
      <h3>Review in April</h3>
      <p>${esc(A.review)} <a href="#${c.id}-calendar">Calendar</a></p>
      <h3>How to prepare</h3>
      <ol class="steps">${A.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol>
      <h3>Practice by unit</h3>
      <p>Each unit's AP-style problem set, with Answers and Full Solutions. Units are added as we finish them.</p>
      <table class="seq sched">
        <tr><th>Unit</th><th>AP practice</th></tr>
        ${units.map(u => `<tr><td class="nowrap"><a href="#${c.id}-unit-${u.num}">Unit ${u.num}: ${esc(u.title)}</a></td><td>${rev(u).length ? dayCell("", rev(u)) : `<a href="#${c.id}-unit-${u.num}">Problem sets on the unit page</a>`}</td></tr>`).join("")}
      </table>
      <h3>More practice</h3>
      <ul class="cell">
        ${c.midterm ? `<li><a href="#${c.id}-midterm">Midterm Review</a> (Units 1–3)</li>` : ""}
        ${[...((SITE.everyday || {})[c.id] || []).filter(f => /equation/i.test(f.title)), ...((SITE.landingLinks || {})[c.id] || []), ...(A.links || [])].map(f => `<li>${fileLink(f)}</li>`).join("")}
      </ul>`;
  }

  // Labs page (#<class>-labs): one table for the year from SITE.labs (js/units/labs.js).
  function labsView({ c }) {
    const L = SITE.labs[c.id];
    document.title = `${c.name} · Labs`;
    const days = l => { const d = l.days || []; return d.length ? esc(fmtDate(d[0]) + (d.length > 1 ? `–${fmtDate(d[d.length - 1]).split(" ")[1]}` : "")) : ""; };
    const rows = L.units.flatMap(lu => { const u = c.units.find(x => x.num === lu.num) || { title: "" };
      return lu.labs.map((l, i) => `<tr>${i ? "" : `<td class="nowrap" rowspan="${lu.labs.length}">Unit ${lu.num}: ${esc(u.title)}</td>`}
        <td${l.id ? "" : ' class="gray"'}>${esc(l.title)}</td>
        <td class="nowrap${l.id ? "" : " gray"}">${days(l)}</td><td>${l.id ? `<a href="https://drive.google.com/file/d/${l.id}/view?usp=sharing" target="_blank" rel="noopener">Handout</a>` : ""}</td></tr>`); });   // Riley 12-13: unreleased = gray, no "coming soon"
    app.innerHTML = `<h2 class="first">Labs</h2>
      ${L.intro ? `<p>${esc(L.intro)}</p>` : ""}
      <table class="seq sched"><tr><th>Unit</th><th>Lab</th><th>Days</th><th>Handout</th></tr>${rows.join("")}</table>
      ${liveUnits(c).some(u => u.schedule || u.dated) ? `<p class="small">Lab days are also on the <a href="#${c.id}-calendar">Calendar</a>.</p>` : ""}`;
  }

  // The current unit: the last live unit, except that a dated unit posted ahead of time (AP C Unit 4 went up
  // 12-12, during the Unit 3 midterm review) only becomes current once the earlier units have no class days left.
  function curUnit(lu) {
    const next = u => (u.items || []).filter(x => x.kind === "day").map(x => dayISO(x.date)).find(d => d >= todayISO);
    const dated = lu.filter(u => u.dated && next(u)).sort((a, b) => next(a) < next(b) ? -1 : 1);
    return dated[0] || lu[lu.length - 1];
  }
  // ---------- class landing page: pick a unit ----------
  function landingView({ c }) {
    document.title = c.name;
    const lu = c.ps ? [] : liveUnits(c), cu = curUnit(lu);
    const us = unitsOf(c), live = us.filter(u => u.live), cur = (cu && live.find(u => u.ref === cu)) || live[live.length - 1];
    const every = cu ? everyFor(c, cu) : ((SITE.everyday || {})[c.id] || []);
    app.innerHTML = `
      <div class="cols">
        <div>
          ${annBox(c)}
          <h2 class="first">${esc(c.name)}: choose a unit</h2>
          <table class="seq units">
            ${us.map(u => u.live
              ? `<tr${u === cur ? ' class="cur"' : ""}><td class="nowrap">Unit ${u.num}</td><td><a href="#${c.id}-unit-${u.num}"><b>${esc(u.title)}</b></a>${u === cur ? ' <span class="small">(current unit)</span>' : ""}${u.eq ? `<br><span class="small">${esc(u.eq)}</span>` : ""}</td></tr>`
              : `<tr class="gray"><td class="nowrap">Unit ${u.num}</td><td>${esc(u.title)} <span class="small">(coming ${u.soon ? "soon" : "later"})</span></td></tr>`).join("")}
          </table>
          ${(window.MIDTERM || {})[c.id] ? `<p class="mlink"><a href="#${c.id}-midterm"><b>Midterm Review</b></a> · Units 1 to 3: review guide, practice with answers, and online practice for every unit</p>` : ""}
          ${c.ps && window.PS_MIDTERM ? `<p class="mlink"><a href="#${c.id}-midterm"><b>Midterm Review</b></a>${window.PS_MIDTERM.date ? ` (midterm ${esc(window.PS_MIDTERM.date)})` : ""} · Units 1 to 6: study guide with answers, a 100-question practice midterm, a review quiz, and practice for every unit</p>` : ""}
        </div>
        <div>
          ${cu ? todayBox(c, cu) : ""}
          ${(SITE.syllabus || {})[c.id] ? `<div class="box"><b class="t">Course Info</b><a href="files/${SITE.syllabus[c.id]}" target="_blank" rel="noopener">Course syllabus</a>${(SITE.retakes || {})[c.id] ? `<br><a href="files/${SITE.retakes[c.id]}" target="_blank" rel="noopener">${(SITE.retakeLabel || {})[c.id] || "Quiz corrections and test retakes"}</a>${SITE.retakeRequest && (SITE.retakeEmailClasses || []).includes(c.id) ? `<br><span style="padding-left:1.5em"><a href="#${c.id}-retake">Retake Email</a></span>` : ""}` : ""}${window.GRADE_VIEW && window.GRADE_CLASSES.includes(c.id) ? `<br><a href="#${c.id}-grades">Grade calculator</a>` : ""}</div>` : ""}
          ${every.length ? `<div class="box"><b class="t">Tools</b>${every.map(fileLink).join("<br>")}</div>` : ""}
          ${((SITE.landingLinks || {})[c.id] || []).length ? `<div class="box"><b class="t">Links</b>${SITE.landingLinks[c.id].map(fileLink).join("<br>")}</div>` : ""}
        </div>
      </div>`;
  }

  // ---------- topic search (#search?q=springs&c=apc) ----------
  // Riley 12-12: students type a topic ("springs", "power") and jump to its notes, practice and answers.
  // The index is built from the same unit data the pages show (u.topics, PS_UNITS), so it never needs its own edits.
  // Link rules apply here too: quizzes, quiz/test keys, teacher guides and Quick KEYs never show; "soon" items stay gray.
  const SYN = [["spring", "hooke", "elastic"], ["ke", "kinetic"], ["pe", "potential"], ["gpe", "gravitational potential"],
    ["fbd", "free-body", "free body"], ["incline", "ramp"], ["speed", "velocity"], ["frq", "free response", "free-response"],
    ["mc", "multiple choice"], ["newton", "force"], ["n2l", "second law"], ["n3l", "third law"], ["work", "joule"],
    ["power", "watt"], ["orbit", "satellite"], ["projectile", "launch"], ["sig fig", "significant figure"], ["vector", "component"],
    ["energy graph", "potential energy graph", "u(x)"], ["equilibrium", "balanced"], ["key", "answers", "solutions"]];
  const sNorm = s => String(s || "").toLowerCase().replace(/[’']/g, "").replace(/[–—]/g, "-").replace(/[^a-z0-9.\-() ]+/g, " ").replace(/\s+/g, " ").trim();
  const sStem = w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // each query word becomes a list of alternatives (the word plus its synonyms); a text matches a word if any alternative starts a word in it
  const sWords = q => sNorm(q).split(" ").filter(Boolean).map(sStem).map(w => [w, ...SYN.filter(g => g.some(x => x === w || sStem(x) === w)).flat()]
    .filter((x, i, a) => a.indexOf(x) === i).map(x => new RegExp(`(^|[^a-z0-9])${reEsc(x)}`)));
  const sHit = (alts, text) => alts.some(re => re.test(text));
  const hidden = t => /teacher|quick key|\bquiz\b.*\b(key|solutions?|answers?)\b|\btest\b.*\b(key|solutions?|answers?)\b|^(unit \d+ )?(quiz|test)( \d+)?$/i.test(t || "");
  let SIDX = null;
  function searchIndex() {
    if (SIDX) return SIDX;
    const out = [];
    const clean = ls => [].concat(ls || []).filter(l => l && l.title && !hidden(l.title));
    for (const c of CLASSES) {
      if (c.ps) {
        const us = window.PS_UNITS || [], toL = x => ({ title: x.t, url: x.x ? null : DRIVE[x.k](x.i), soon: !!x.x });
        us.forEach(u => {
          const keyFor = x => (window.PS_KEYS || {})[x.i] ? [{ title: "Full Solutions", url: DRIVE.f(PS_KEYS[x.i]) }] : [];
          const pr = [1, 2, 3, 4, "m"].flatMap(l => (u.pr[l] || []).map(x => ({ ...toL(x), keys: keyFor(x), lv: l })));
          out.push({ c, title: u.name, crumb: `Unit ${u.n}`, href: `#${c.id}-unit-${u.n}`,
            groups: [["Notes", [{ ...toL({ ...u.pk, t: `Unit ${u.n} Notes Packet` }), keys: u.pkKey ? [{ ...toL(u.pkKey), title: "Full Solutions" }] : [] }, ...u.notes.map(toL)]],
              ["Practice", pr.filter(l => !hidden(l.title))],
              ["Online Practice", window.PS_PRACTICE && PS_PRACTICE[u.n] ? [{ title: "All levels", url: `#ps-unit-${u.n}-practice` }] : []]],
            brief: ["Notes", "Online Practice"] });
        });
        (window.PS_SOON || []).forEach(u => out.push({ c, title: u.name, crumb: `Unit ${u.n}`, soon: true, groups: [] }));
        if (window.PS_MIDTERM) out.push({ c, title: "Midterm review", crumb: PS_MIDTERM.title, href: `#${c.id}-midterm`, words: "midterm review study guide practice", groups: [] });
        continue;
      }
      c.units.forEach(u => {
        if (!isLive(u)) { out.push({ c, title: u.title, crumb: `Unit ${u.num}`, soon: true, groups: [] }); return; }
        const uh = `#${c.id}-unit-${u.num}`;
        out.push({ c, title: u.title, crumb: `Unit ${u.num}`, href: uh, unit: true, groups: [] });
        (u.topics || []).forEach(g => {
          if (g.info) return;   // test rows show only the test format
          const secs = g.secs || [["", g.title, g.href]];
          const split = g.psec && secs.length > 1;
          secs.forEach(([n, t, href], k) => {
            // AP C groups share one problem set; keep only this section's Skill Check
            const own = l => !/^Skill Check /.test(l.title) || l.title === `Skill Check ${n}`;
            const prac = clean(split ? g.psec[k] : [...(g.practice || []), ...(g.extra || [])]).filter(own);
            const { out: pk, left } = withKeys(prac, clean(split ? g.ksec[k] : g.keys));
            // generic "Answers"/"Full Solutions" titles belong to the first practice set
            if (pk[0]) pk[0].keys.push(...left.filter(x => /^(answers|full solutions)$/i.test(x.title)));
            const rest = left.filter(x => !/^(answers|full solutions)$/i.test(x.title));
            const more = clean(g.secs ? [].concat((g.more || [])[k] || []) : g.more);
            const online = c.id !== "apc" && href && more.length;
            out.push({ c, n, title: t, crumb: `Unit ${u.num}: ${u.title}`, href: href || uh,
              groups: [["Notes", clean(g.notes).map(l => ({ ...l, keys: clean(l.sub) }))], ["Practice", [...pk.map(l => ({ ...l, keys: clean(l.keys) })), ...rest]],
                [online ? "Online Practice" : "More Practice", more.map(l => ({ ...l, keys: [] }))]],
              online: online ? `${href}-practice` : "" });
          });
        });
      });
      if ((window.MIDTERM || {})[c.id] || c.midterm) out.push({ c, title: "Midterm review", crumb: c.midterm ? c.midterm.title : "Midterm", href: `#${c.id}-midterm`, words: "midterm review guide practice", groups: [] });
      if (c.id === "apc" && window.APC_FRQ) out.push({ c, title: "Past AP FRQs", crumb: "Free-response questions by unit", href: `#${c.id}-frq`, words: "frq free response past exam ap practice", groups: [] });
      if (c.id === "apc" && window.APC_MC && window.APC_FRQ) out.push({ c, title: "Past AP MC", crumb: "Multiple-choice questions by topic", href: `#${c.id}-mc`, words: "mc mcq multiple choice past exam ap practice", groups: [] });
    }
    out.forEach(e => { e.head = sNorm([e.n, e.title, e.words].join(" ")); e.all = e.head; });
    return (SIDX = out);
  }
  function searchResults(q, cid) {
    const ws = sWords(q);
    if (!ws.length) return [];
    const res = [];
    searchIndex().forEach(e => {
      if (cid && e.c.id !== cid) return;
      const links = e.groups.flatMap(([, ls]) => ls);
      const inHead = ws.filter(w => sHit(w, e.head)).length;
      // every word must match somewhere: the topic's own name, its unit, or one of its files
      if (!ws.every(w => sHit(w, e.all) || links.some(l => sHit(w, sNorm(l.title))))) return;
      const whole = ws.every(w => sHit(w, e.all));
      const score = inHead * 10 + (whole ? 5 : 0) - (e.soon ? 8 : 0) - (e.unit ? 3 : 0);
      res.push({ e, whole, score });
    });
    return res.sort((a, b) => b.score - a.score);
  }
  function searchCard({ e, whole }, ws) {
    const lk2 = l => l.soon || !l.url ? `<span class="gray">${esc(l.title)} (coming soon)</span>` : l.url.startsWith("#") ? `<a href="${l.url}">${esc(l.title)}</a>` : `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.title)}</a>`;
    const one = l => lk2(l) + (l.keys && l.keys.length ? ` <span class="small">(${l.keys.map(lk2).join(" · ")})</span>` : "");
    const hit = l => ws.some(w => sHit(w, sNorm(l.title)));
    const lines = e.groups.map(([h, ls]) => {
      if (!ls.length) return "";
      let show = whole ? ls : ls.filter(hit);
      if (whole && e.brief && !e.brief.includes(h)) show = ls.filter(hit);
      // Honors/General: one Online Practice link, unless the search names a problem type
      if (h === "Online Practice" && e.online) show = ls.filter(hit).length ? ls.filter(hit) : (whole ? [{ title: "All problem types", url: e.online }] : []);
      return show.length ? `<div class="sline"><b>${h}:</b> ${show.map(one).join(" &nbsp;·&nbsp; ")}</div>` : "";
    }).join("");
    const name = `${e.n ? `<span class="sec">${esc(e.n)}</span> ` : ""}${esc(e.title)}`;
    return `<div class="sres${e.soon ? " gray" : ""}">
      <div class="shead">${e.soon ? `${name} <span class="small">(coming later)</span>` : `<a class="topic" href="${e.href}">${name}&nbsp;<span aria-hidden="true">›</span></a>`} <span class="small">${esc(e.crumb)}</span></div>
      ${lines}</div>`;
  }
  const searchHash = (q, cid) => `#search?q=${encodeURIComponent(q)}${cid ? `&c=${cid}` : ""}`;
  function searchView(f) {
    document.title = `Search · ${SITE.title}`;
    app.innerHTML = `<div class="search"><h2 class="first">Search ${esc(f.c.name)}</h2><p class="small">Type a topic, like ${({ apc: ["springs", "power", "projectile"], ps: ["atoms", "density", "bonding"] }[f.c.id] || ["friction", "vectors", "projectile"]).map(w => `<i>${w}</i>`).join(", ").replace(/, ([^,]+)$/, " or $1")}, to find its notes, practice and answers.</p><div id="sresults"></div></div>`;
    searchRender(f.q, f.cid);
  }
  function searchRender(q, cid) {
    const box = $("#sresults"); if (!box) return;
    const ws = sWords(q);
    if (!ws.length) { box.innerHTML = ""; return; }
    const res = searchResults(q, cid), n = res.filter(r => !r.e.soon).length;
    box.innerHTML = res.length ? `<p class="schips">${n} topic${n === 1 ? " matches" : "s match"} <b>${esc(q)}</b></p>${res.slice(0, 30).map(r => searchCard(r, ws)).join("")}`
      : `<p>No ${esc(CLASSES.find(c => c.id === cid).name)} topics match <b>${esc(q)}</b>. Try a shorter word, or check the spelling.</p>`;
  }

  // ---------- home ----------
  // Home (Riley 12-08): one card per class, name only (Riley: no descriptions, no extra links). The whole card opens the class.
  function home() {
    document.title = SITE.title;
    const per = SITE.periods || [];
    app.innerHTML = `<div class="hcards">${CLASSES.map(c => `<a class="hcard" data-c="${c.id}" href="#${c.id}"><b>${esc(c.name)}</b></a>`).join("")}</div>
      ${per.length ? `<h2>Mr. Jantz's schedule</h2><table class="seq periods">${per.map(([p, w, id]) => `<tr${id ? ` data-c="${id}"` : ' class="gray"'}><td class="nowrap">${esc(p)}</td><td>${id ? `<a href="#${id}">${esc(w)}</a>` : esc(w)}</td></tr>`).join("")}</table>` : ""}`;
  }

  // ---------- class / unit page (E1) ----------
  function unitView({ c, u, tab }) {
    // Riley 12-08: "a button in each unit for the kids to practice a mix" -> #<cls>-unit-N-practice = every type in the unit, random order.
    const mixTypes = unitTypes(c, u).map(([k]) => k);
    if (tab === "practice" && mixTypes.length) {
      document.title = `Unit ${u.num} Online Practice · ${c.name}`;
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-unit-${u.num}">Unit ${u.num}</a> › <a href="#${c.id}-online">Online Practice</a> › Unit ${u.num} Mix</p>
        <h1>Unit ${u.num}: ${esc(u.title)} · Practice a Mix</h1>
        <div id="panel"></div>
        <p class="inav"><span></span><a href="#${c.id}-online">Back to Online Practice</a><span></span></p>`;
      // A whole-unit set (Ranking Tasks, Concept Checks) opened by name: one problem type, no test structure.
      if (pendingType && /^(rank|concept)U/.test(pendingType) && mixTypes.includes(pendingType)) {
        app.querySelector("h1").textContent = `Unit ${u.num}: ${u.title} · Online Practice`;
        practicePanel($("#panel"), { kind: "event", id: `unit-${u.num}-sets`, title: `Unit ${u.num}`, practice: mixTypes.filter(k => /^(rank|concept)U/.test(k)) }, c);
        return;
      }
      // Riley 12-10 (later): a mix is practice, not a quiz: Check right away, a new version of the same problem, or the next one in the mix.
      const pool = mixTypes.filter(k => !/^(rank|concept)U/.test(k));
      practicePanel($("#panel"), { kind: "event", id: `unit-${u.num}-mix`, title: `Unit ${u.num}`, practice: pool.length ? pool : mixTypes, mix: true }, c);
      return;
    }
    document.title = `${c.name} · Unit ${u.num}`;
    const sims = [...new Set(u.items.flatMap(it => it.sims || []))];
    const every = everyFor(c, u);
    const mats = it => TABS.filter(([, , ok]) => ok(it))
      .map(([k, t]) => `<a href="#${c.id}-${itemId(it)}${k === "notes" ? "" : "-" + k}">${t.toLowerCase()}</a>`).join(", ");
    app.innerHTML = `
      <div class="cols">
        <div>
          ${annBox(c)}
          <h2 class="first">Unit ${u.num}: ${esc(u.title)}</h2>
          ${u.eq ? `<p class="eq">${esc(u.eq)}</p>` : ""}
${u.dated || u.topics ? unitSwitch(c, u, tab) : `<table class="seq">
            <tr><th>Section</th><th>Topic</th><th>Materials</th></tr>
            ${u.items.map(it => `<tr class="${it.kind}">
              <td>${it.kind === "section" ? esc(it.sec) : ""}</td>
              <td><a class="topic" href="#${c.id}-${itemId(it)}">${it.kind === "section" ? esc(it.title) : `<b>${esc(it.title)}</b>`}</a></td>
              <td>${mats(it)}</td></tr>`).join("")}
          </table>`}
          ${u.schedule && !u.topics ? `<h2>Assignments and assessments</h2><p class="small">${esc(u.schedule.note || "")}</p>${assessTable(u)}
            <p><a href="#${c.id}-unit-${u.num}-schedule">Day-by-day schedule for Unit ${u.num}</a></p>` : ""}
        </div>
        <div>
          ${todayBox(c, u)}
          ${u.due ? `<div class="box"><b class="t">Due dates and assessments</b>${u.due.map(([d, t]) => `<p><b>${esc(d)}</b> ${esc(t)}</p>`).join("")}</div>` : ""}
          ${!u.due && u.topics && u.schedule ? `<div class="box"><b class="t">Due dates and assessments</b>${u.schedule.assess.map(r => `<p><b>${fmtDate(r[0])}</b> ${esc(r[1])}${r[3] ? ` (${esc(r[3])})` : ""}</p>`).join("")}<p class="small">${esc(u.schedule.note || "")}</p></div>` : ""}
          ${every.length ? `<div class="box"><b class="t">Tools</b>${every.map(fileLink).join("<br>")}</div>` : ""}
          ${sims.length ? `<div class="box"><b class="t">Simulations</b>${sims.map(s => `<a href="${s.file}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join("<br>")}</div>` : ""}
        </div>
      </div>`;
  }

  // ---------- Physical Science unit page (board format) ----------
  const DRIVE = { d: i => `https://docs.google.com/document/d/${i}/edit?usp=sharing`, s: i => `https://docs.google.com/presentation/d/${i}/edit?usp=sharing`, f: i => `https://drive.google.com/file/d/${i}/view?usp=sharing` };
  const lvText = a => { if (!a || !a.length) return ""; const run = a.every((v, k) => !k || v === a[k - 1] + 1);
    return a.length === 1 ? `Level ${a[0]}` : run ? `Levels ${a[0]}-${a[a.length - 1]}` : `Levels ${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`; };
  // x: 1 = draft Riley hasn't approved yet: shown gray, not linked (same rule as D.soon)
  const dl = x => x.x ? `<span class="gray">${esc(x.t)} (coming soon)</span>` : `<a href="${DRIVE[x.k](x.i)}" target="_blank" rel="noopener">${esc(x.t)}</a>`;
  const dlist = xs => xs && xs.length ? `<ul>${xs.map(x => `<li>${dl(x)}</li>`).join("")}</ul>` : `<p class="gray"><i>Coming soon</i></p>`;
  const isLP = x => /Levels 1-4/.test(x.t);
  // Online practice for one level (js/ps-practice.js), listed above that level's printed practice
  const onl = (u, l) => window.PS_PRACTICE && (PS_PRACTICE[u.n] || {})[l] ? `<li><a href="#ps-unit-${u.n}-practice-L${l}"><b>Online Practice: Level ${l}</b></a> <span class="small">(questions like the assessment, checked as you go)</span></li>` : "";
  const keyNote = x => !x.x && (window.PS_HAS_KEY || []).includes(x.i) ? ` <span class="small">(answers on the last page)</span>` : "";
  function tpLine(u) {
    const lp = (u.pr.m || []).filter(isLP);
    const tp = !window.PS_TP ? "" : u.tp === 0 ? `<li><span class="gray">Target Practice: Unit ${u.n} (coming soon)</span></li>`
      : `<li><a href="${window.PS_TP}?unit=${u.n}" target="_blank" rel="noopener"><b>Target Practice: Unit ${u.n}</b></a> (online practice for every level, saves your progress)</li>`;
    const op = window.PS_PRACTICE && PS_PRACTICE[u.n] ? `<li><a href="#ps-unit-${u.n}-practice"><b>Online Practice: Unit ${u.n}</b></a> (questions set up like the unit assessment, Levels 1-4)</li>` : "";
    const which = op && tp && u.tp !== 0 ? `<p class="small">Which online practice? <b>Online Practice</b> is set up like the unit assessment and checks your answers right away, with new questions each time. <b>Target Practice</b> goes one target at a time, and saves your progress when you sign in with your school Google account.</p>` : "";
    return `<div class="box"><b class="t">Start here to review</b><ul>${lp.map(x => `<li>${dl(x)} (every level, answers on the last page)</li>`).join("")}${op}${tp}</ul>${which}</div>`;
  }
  function psMidView({ c }) {
    const M = window.PS_MIDTERM, us = window.PS_UNITS;
    document.title = `${c.name} · ${M.title}`;
    const pick = (u, re) => (u.pr.m || []).filter(x => re.test(x.t));
    const cell = xs => xs.length ? xs.map(dl).join("<br>") : "";
    app.innerHTML = `
      <div class="ps">
        <h2 class="first">${esc(M.title)}</h2>${examLine(c)}
        <p>${esc(M.about)}</p>
        ${window.PS_QUIZ_SET ? `<div class="box"><b class="t">Practice online</b>
          ${window.PS_MC_VIEW ? `<a href="#${c.id}-midterm-test"><b>Practice Midterm</b></a> (100 multiple-choice questions like the real midterm, a new test each time)<br>` : ""}
          <a href="#${c.id}-midterm-quiz"><b>Midterm Review Quiz</b></a> (type-in answers, Level 1 and 2 questions from every unit)<br>
          <span class="small">Both show your score for each unit so you know what to study.</span></div>` : ""}
        <h3>How to study</h3>
        <ol><li>Work through the study guide one unit at a time.</li>
          <li>Check your work with the full solutions and circle what you missed.</li>
          <li>Take the Practice Midterm or the Midterm Review Quiz to see which units you still need to work on.</li>
          <li>For each unit you missed things in, do its Levels 1-4 Practice (Level 1 and 2 pages) and check it with the last page.</li>
          <li>Use Target Practice for that unit to keep practicing the targets you missed.</li></ol>
        <h3>Study guide</h3>
        <ul>${M.guide.concat(M.key).map(x => `<li>${dl(x)}</li>`).join("")}</ul>
        <p class="small">The study guide's last two pages have short answers to check your work. The full solutions show every answer in place.</p>
        <h3>Review by unit</h3>
        <p class="small"><b>By level</b> goes through Level 1, then 2, 3 and 4 (start here). <b>Mixed</b> is a shorter check with every level mixed together, like the test, to do after. Both have answers on the last page. <b>Online practice</b> by level checks your answers right away and gives new questions each time. Target Practice saves your progress.</p>
        <table class="seq">
          <tr><th>Unit</th><th>Scale</th><th>Printed practice</th><th>Online practice</th></tr>
          ${us.map(u => `<tr><td><a href="#${c.id}-unit-${u.n}">Unit ${u.n}: ${esc(u.name)}</a></td>
            <td><a href="${DRIVE[u.scale[0]](u.scale[1])}" target="_blank" rel="noopener">Scale</a></td>
            <td>${cell(pick(u, /Levels 1-4/)).replace(/>[^<]*Levels 1-4 Practice[^<]*</,">By level<")} · ${cell(pick(u, /Mixed Review/)).replace(/>[^<]*Mixed Review[^<]*</,">Mixed<")}</td>
            <td><a href="#${c.id}-unit-${u.n}-practice">By level</a>${!window.PS_TP ? "" : u.tp === 0 ? ` · <span class="gray">Target Practice (soon)</span>` : ` · <a href="${window.PS_TP}?unit=${u.n}" target="_blank" rel="noopener">Target Practice</a>`}</td></tr>`).join("")}
        </table>
      </div>`;
  }
  // Riley 12-08 "notes separate, then practice organized by level, in class practice + key, online practice".
  function psView({ c, u }) {
    document.title = `${c.name} · Unit ${u.n}`;
    const lp = (u.pr.m || []).filter(isLP), mixed = (u.pr.m || []).filter(x => !isLP(x));
    const hasKey = x => !x.x && (isLP(x) || (window.PS_HAS_KEY || []).includes(x.i));
    const cls = xs => xs.length ? xs.map(x => `<div class="li">${dl(x)}${hasKey(x) ? ` <span class="small">(key: last page)</span>` : (window.PS_KEYS || {})[x.i] ? ` · <a href="${DRIVE.f(PS_KEYS[x.i])}" target="_blank" rel="noopener">Key</a>` : (window.PS_SLIDE_KEY || []).includes(x.i) ? ` <span class="small">(answers on the slides)</span>` : ""}</div>`).join("") : `<span class="gray">None</span>`;
    const ol = l => window.PS_PRACTICE && (PS_PRACTICE[u.n] || {})[l] ? `<div class="li"><a href="#ps-unit-${u.n}-practice-L${l}">Online Practice: Level ${l}</a>${window.PROG ? " " + PROG.psBadge(`ps:${u.n}-L${l}`) : ""}</div>` : `<span class="gray">None</span>`;
    const allOnl = [window.PS_PRACTICE && PS_PRACTICE[u.n] ? `<div class="li"><a href="#ps-unit-${u.n}-practice">Online Practice: all levels</a></div>` : "",
      !window.PS_TP ? "" : u.tp === 0 ? `<div class="li gray">Target Practice (coming soon)</div>` : `<div class="li"><a href="${window.PS_TP}?unit=${u.n}" target="_blank" rel="noopener">Target Practice</a></div>`].join("");
    app.innerHTML = `
      <div class="cols">
        <div class="ps">
          <h2 class="first">Unit ${u.n}: ${esc(u.name)}</h2>
          <p><a href="${DRIVE[u.scale[0]](u.scale[1])}" target="_blank" rel="noopener">Unit ${u.n} Scale</a></p>
          <h3>Notes</h3>
          <h4>Notes packet</h4>
          <ul><li>${dl({ ...u.pk, t: `Unit ${u.n} Notes Packet` })} (all levels)${u.pkKey ? `<ul><li>${dl({ ...u.pkKey, t: `Unit ${u.n} Notes Packet Key` })}</li></ul>` : ""}</li></ul>
          <h4>Slides</h4>
          <ul>${u.notes.map(x => `<li>${dl(x)} (${lvText(x.lv)})</li>`).join("")}</ul>
          <h3>Practice</h3>
          <table class="seq lvtab">
            <tr><th>Level</th><th>In-class practice</th><th>Online practice</th></tr>
            ${[1, 2, 3, 4].map(l => `<tr><td class="nowrap"><b>Level ${l}</b></td><td>${cls(u.pr[l] || [])}</td><td>${ol(l)}</td></tr>`).join("")}
            <tr><td class="nowrap"><b>All levels</b></td><td>${cls(lp.concat(mixed))}</td><td>${allOnl || `<span class="gray">None</span>`}</td></tr>
          </table>
        </div>
        <div>
          ${annBox(c)}
        </div>
      </div>`;
  }

  // ---------- schedule page ----------
  function scheduleView({ c, u }) {
    if (!u) { app.innerHTML = `<p>No schedule is posted yet.</p>`; return; }
    document.title = `${c.name} · Unit ${u.num} schedule`;
    const s = u.schedule;
    const others = liveUnits(c).filter(x => x.schedule && x !== u);
    app.innerHTML = `
      <h1>Unit ${u.num}: ${esc(u.title)} · Schedule</h1>
      <h2 class="first">Assignments and assessments</h2>
      <p class="small">${esc(s.note || "")}</p>
      ${assessTable(u)}
      <h2>Daily schedule</h2>
      <table class="seq sched">
        <tr><th>Date</th><th>In class</th><th>HW</th></tr>
        ${s.days.map(r => r[0] === "break" ? `<tr><td colspan="3" class="brk">${esc(r[1])}</td></tr>`
          : `<tr class="${[r[4] ? "bold" : "", r[0] === todayISO ? "now" : "", r[0] < todayISO ? "past" : ""].join(" ")}"><td class="nowrap">${fmtDate(r[0])}${r[0] === todayISO ? " <b>(today)</b>" : ""}</td><td>${schedLink(c, u, r)}</td><td>${esc(r[2] || "")}</td></tr>`).join("")}
      </table>
      <p class="small">HW means finishing that day's practice set (about 25 minutes). Practice sets and keys are on each section's Printed Practice tab.</p>
      ${others.length ? `<p>Other units: ${others.map(x => `<a href="#${c.id}-unit-${x.num}-schedule">Unit ${x.num}</a>`).join(", ")}</p>` : ""}`;
  }

  // ---------- calendar (Riley 12-08: "formatted like an actual calendar", all units) ----------
  // Events: Honors/General from schedule.days, AP from dated items ("Thu 11/12"; Aug-Dec = fall year).
  function calEvents(c) {
    const ev = [];
    (SITE.delayDays || []).forEach(([iso, t]) => ev.push({ iso, text: t, delay: true, mats: [], hwl: [] }));   // Riley 12-09
    (c.ps ? [] : liveUnits(c)).forEach(u => {   // Physical Science: exam days only (Riley 12-08)
      ((u.schedule || {}).days || []).forEach(r => { if (r[0] !== "break") ev.push({ iso: r[0], u, text: r[1], bold: r[4], test: r[4], mats: r[5] || [], hw: r[2], hwl: r[6] || [] }); });
      if (u.dated) (u.items || []).forEach(it => {
        const m = String(it.date || "").match(/(\d+)\/(\d+)/); if (!m) return;
        const mo = +m[1], y = mo >= 7 ? 2026 : 2027;
        ev.push({ iso: `${y}-${pad(mo)}-${pad(+m[2])}`, u, text: it.title, bold: it.test || it.kind === "off", test: it.test, off: it.kind === "off", mats: it.links || [], hw: it.hw, hwl: it.hwLinks || [] });
      });
    });
    // Riley 12-09: planned days for units that have no materials yet (plain text, no links; SITE.planDays in apc-plan.js).
    ((SITE.planDays || {})[c.id] || []).forEach(([iso, t, b, mats]) => ev.push({ iso, text: t, bold: b, test: b, mats: mats || [], hwl: [], dl: true }));   // dl: links as bullets, Answers/Full Solutions indented
    // Riley 12-08: exam days list every period and time; this class's periods are bold.
    const XD = SITE.examDays || {}, mine = (SITE.examPeriods || {})[c.id] || [];
    ((SITE.noSchool || {})[c.id] || []).filter(([iso]) => !XD[iso]).forEach(([iso, t]) => ev.push({ iso, text: t, off: true, mats: [], hwl: [] }));
    Object.keys(XD).filter(k => /^\d{4}-/.test(k)).forEach(iso => ev.push({ iso, test: true, mats: [], hwl: [], text: "",
      html: `<div class="ct">${iso > "2027" ? "Final exams" : "Semester exams"}${iso === SITE.lastDay ? " · Last day of school" : ""}</div>${XD[iso].map(([n, tm]) => { const l = `${XD.ord(n)}: ${tm}`; return `<div class="ct">${mine.includes(n) ? `<b>${esc(l)}</b>` : esc(l)}</div>`; }).join("")}` }));
    // Riley 12-09: Physical Science days (SITE.plan in ps-calendar.js): Semester 1 after the fact + Units 7-14 plan, with links.
    ((SITE.plan || {})[c.id] || []).forEach(([iso, t, b, mats, n]) => ev.push({ iso, text: t, plan: true, bold: !!b, test: !!b, mats: mats || [], hwl: [], u: n ? { num: n } : null }));   // Riley 12-09: PS days with Unit N label + links
    // Riley 12-08: midterm review days, with the review links (SITE.reviewDays in early-calendar.js).
    ((SITE.reviewDays || {})[c.id] || []).forEach(([iso, t]) => ev.push({ iso, text: t, mats: [{ title: "Midterm Review page", url: `#${c.id}-midterm` }], hwl: [] }));   // Riley: just the page
    return ev.sort((a, b) => a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : (b.delay ? 1 : 0) - (a.delay ? 1 : 0));   // a delay note goes first in its day
  }
  const PLANB = /^(Unit \d+ (starts|assessment)|Retake 1|Level 1 check)/;
  const keyLink = l => l.key ? ` <span class="small">(<a href="${esc(l.key)}" target="_blank" rel="noopener">Key</a>)</span>` : l.keyNote ? ` <span class="small">(${esc(l.keyNote)})</span>` : "";   // Riley 12-09: PS keys inline
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function calendarView({ c }) {
    document.title = `${c.name} · Calendar`;
    const ev = calEvents(c);
    if (!ev.length) { app.innerHTML = `<h1>${esc(c.name)} · Calendar</h1><p>No calendar is posted yet.</p>`; return; }
    const byDay = {}; ev.forEach(e => (byDay[e.iso] = byDay[e.iso] || []).push(e));
    // Riley 12-09: every month of the school year, Aug-May, with a month bar across the top to jump around.
    const months = [...new Set(["2026-08", "2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", ...ev.map(e => e.iso.slice(0, 7))])].sort();
    let cur = months.includes(todayISO.slice(0, 7)) ? todayISO.slice(0, 7) : months[months.length - 1];
    // Riley 12-08: same format as before, but the activities go on separate lines instead of one " · " block.
    const lines = t => String(t || "").split(" · ").map(x => x.trim()).filter(Boolean);
    const testFmt = e => e.bold && !e.html && /test/i.test(e.text || "") && lines(e.text).length > 1;   // Riley 12-09: test format as small bullets
    const cell = e => `<div class="cev${e.off ? " off" : ""}${e.delay ? " delay" : ""}">${e.u ? (c.ps && !(window.PS_UNITS || []).some(x => x.n === e.u.num) ? `<span class="cu">Unit ${e.u.num}</span>` : `<a class="cu" href="#${c.id}-unit-${e.u.num}">Unit ${e.u.num}</a>`) : ""}
        ${testFmt(e) ? `<div class="ct"><b>${esc(lines(e.text)[0])}</b></div><ul class="cfmt">${lines(e.text).slice(1).map(t => `<li>${esc(t)}</li>`).join("")}</ul>`
          : e.html || lines(e.text).map((t, i) => `<div class="ct">${(e.bold && i === 0) || (e.plan && (t[0] === "*" || PLANB.test(t))) ? `<b>${esc(t.replace(/^\*/, ""))}</b>` : esc(t)}</div>`).join("")}
        ${e.mats.length ? `<div class="cstack">${e.dl ? dayCell("", e.mats) : e.mats.reduce((a, l) => { if (isSub(l) && a.length) a[a.length - 1] += ` · ${linkList([l], "")}`; else a.push(linkList([l], "") + keyLink(l)); return a; }, []).map(h => `<div>${h}</div>`).join("")}</div>` : ""}
        ${e.hw || e.hwl.length ? `<div class="ch"><b>HW:</b> ${dayCell(e.hw, e.hwl)}</div>` : ""}</div>`;
    const render = () => {
      const [y, m] = cur.split("-").map(Number);
      const first = new Date(y, m - 1, 1), last = new Date(y, m, 0).getDate();
      let d = 1 - ((first.getDay() + 6) % 7);   // start on the Monday of the first week
      const weeks = [];
      while (d <= last) {
        const wk = [];
        for (let k = 0; k < 7; k++, d++) {
          if (k > 4) continue;   // school days only
          if (d < 1 || d > last) { wk.push(`<td class="out"></td>`); continue; }
          const iso = `${y}-${pad(m)}-${pad(d)}`, es = byDay[iso] || [];
          const shade = es.length && es.every(e => e.off) ? "offday" : es.some(e => e.test && !/quiz/i.test(e.text || "")) ? "testday" : es.some(e => e.test) ? "quizday" : "";   // Riley 12-09: shade no-school and quiz/test days
          wk.push(`<td data-iso="${iso}" class="${[shade, iso === todayISO ? "now" : "", iso < todayISO ? "past" : ""].join(" ")}"><div class="cd">${d}${iso === todayISO ? " <b>Today</b>" : ""}</div>${es.map(cell).join("")}</td>`);
        }
        weeks.push(`<tr>${wk.join("")}</tr>`);
      }
      const i = months.indexOf(cur);
      app.innerHTML = `
        <h1>${esc(c.name)} · Calendar</h1>
        <div class="calmonths">${months.map(k => k === cur ? `<b>${MONTHS[+k.slice(5) - 1].slice(0, 3)}</b>` : `<button data-m="${k}">${MONTHS[+k.slice(5) - 1].slice(0, 3)}</button>`).join("")}</div>
        <div class="calnav">${i > 0 ? `<button data-m="${months[i - 1]}">‹ ${MONTHS[+months[i - 1].slice(5) - 1]}</button>` : "<span></span>"}
          <h2>${MONTHS[m - 1]} ${y}</h2>
          ${i < months.length - 1 ? `<button data-m="${months[i + 1]}">${MONTHS[+months[i + 1].slice(5) - 1]} ›</button>` : "<span></span>"}</div>
        <table class="cal clickable"><tr><th>Monday</th><th>Tuesday</th><th>Wednesday</th><th>Thursday</th><th>Friday</th></tr>${weeks.join("")}</table><div id="dayp"></div>`;
      // Riley 12-09: click a day to see everything for it below the calendar.
      app.querySelectorAll("td[data-iso]").forEach(td => td.onclick = ev => { if (ev.target.closest("a")) return; const es = byDay[td.dataset.iso] || []; app.querySelectorAll("td.sel").forEach(x => x.classList.remove("sel")); td.classList.add("sel");
        const dt = new Date(td.dataset.iso + "T12:00"); document.getElementById("dayp").innerHTML = `<div class="box daypanel"><b class="t">${dt.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</b>${es.map(e => `${e.html ? e.html : `<p>${lines(e.text).map(t => esc(t.replace(/^\*/, ""))).join("<br>")}</p>`}${e.mats.length ? `<p><b>Materials</b></p>${e.dl ? dayCell("", e.mats) : `<ul>${e.mats.map(l => `<li>${linkList([l], "")}${keyLink(l)}</li>`).join("")}</ul>`}` : ""}${e.hw || e.hwl.length ? `<p><b>HW:</b> ${dayCell(e.hw, e.hwl)}</p>` : ""}`).join("")}</div>`; document.getElementById("dayp").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
      app.querySelectorAll(".calnav button, .calmonths button").forEach(b => b.onclick = () => { cur = b.dataset.m; render(); });
    };
    render();
  }

  // ---------- course info ----------
  // Riley 12-08: links only, no added text: syllabus, equation sheet, Desmos, units.
  function infoView({ c }) {
    document.title = `${c.name} · Course info`;
    const every = (SITE.everyday || {})[c.id] || [], syl = (SITE.syllabus || {})[c.id];
    app.innerHTML = `
      <h1>${esc(c.name)} · Course Info</h1>
      <ul class="big">
        ${syl ? `<li><a href="files/${syl}" target="_blank" rel="noopener">Syllabus (PDF)</a></li>` : ""}
        ${every.map(f => `<li>${fileLink(f)}</li>`).join("")}
      </ul>
      <h2>Units</h2>
      <ul class="big">${c.units.map(u => isLive(u) ? `<li><a href="#${c.id}-unit-${u.num}">Unit ${u.num}: ${esc(u.title)}</a></li>` : `<li class="gray">Unit ${u.num}: ${esc(u.title)}</li>`).join("")}</ul>`;
  }

  // ---------- dated schedule (AP units): every link goes straight to Drive ----------
  const linkList = (ls, sep = " · ") => (ls || []).map(l => l.soon
    ? `<span class="gray">${esc(l.title)}</span>`
    : l.url.startsWith("#") ? `<a href="${l.url}">${esc(l.title)}</a>`
    : `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.title)}</a>`).join(sep);
  // Two or more links in a table cell: a bulleted list, so a busy cell stays readable.
  // l.sub = links indented under that link (Riley 12-08: Board Examples Full Solutions under Board examples in Notes).
  const subList = l => l.sub && l.sub.length ? `<ul class="keys">${l.sub.map(k => `<li>${linkList([k])}</li>`).join("")}</ul>` : "";
  const bullets = ls => (ls || []).length > 1 || (ls || []).some(l => l.sub && l.sub.length) ? `<ul class="cell">${ls.map(l => `<li>${linkList([l])}${subList(l)}</li>`).join("")}</ul>` : linkList(ls);
  // Daily schedule cells (Riley 12-07): one bullet per item, with Answers / Full Solutions / keys
  // indented under the set they belong to. Text items are split on " · ". A single plain item stays unbulleted.
  const isSub = l => /^(answers|full solutions|answer key|key|worked key)\b/i.test(l.title || "");
  // href: link every text item to this page (the In class column). A text item that contains a link's title
  // ("Finish 3.1 Practice" + link "3.1 Practice") gets the link inline instead of a second bullet.
  function dayCell(text, links, bold, href) {
    const parts = String(text || "").split(" · ").map(t => t.trim()).filter(Boolean);
    const groups = [];
    (links || []).forEach(l => { if (isSub(l) && groups.length) groups[groups.length - 1].subs.push(l); else groups.push({ l, subs: [] }); });
    // Riley 12-10: Full Solutions / Answers sit on the same line as their handout ("Review guide · Full Solutions")
    const subList = g => g.subs.map(x => ` · ${linkList([x])}`).join("");
    const items = parts.map((t, i) => {
      let h;
      const g = groups.find(g => !g.used && g.l.title && t.toLowerCase().includes(g.l.title.toLowerCase()));
      if (href) h = `<a href="${href}">${esc(t)}</a>`;
      else if (g) { g.used = true; const k = t.toLowerCase().indexOf(g.l.title.toLowerCase()), n = g.l.title.length;
        h = esc(t.slice(0, k)) + linkList([{ ...g.l, title: t.slice(k, k + n) }]) + esc(t.slice(k + n)) + subList(g); }
      else h = esc(t);
      return bold && i === 0 ? `<b>${h}</b>` : h;   // only the first line is bold (Riley 12-08: test row + its format)
    }).concat(groups.filter(g => !g.used).map(g => linkList([g.l]) + subList(g)));
    if (!items.length) return "";
    if (items.length === 1 && !groups.some(g => g.subs.length)) return items[0];
    return `<ul class="cell">${items.map(x => `<li>${x}</li>`).join("")}</ul>`;
  }
  // "By topic" / "By day" switch for schedule units that also list topics.
  // Riley 12-08: every unit page also has an Online Practice tab: all of the unit's problem types in one list.
  function unitTypes(c, u) {
    if (c.id === "apc" || !window.PRACTICE) return [];
    const seen = new Map();
    (u.items || []).forEach(it => (it.practice || []).forEach(k => { if (PRACTICE[k] && !seen.has(k)) seen.set(k, it); }));
    // Riley 12-08: Ranking Tasks + Concept Checks cover the whole unit (no section); they open on the unit's mix page.
    if (seen.size) ((window.UNIT_SETS || {})[u.num] || []).forEach(k => { if (PRACTICE[k]) seen.set(k, null); });
    return [...seen.entries()];
  }
  // Riley 12-08: arranged by section, a header for each section and its problem types under it.
  function onlineList(c, u, types) {
    const row = (k, it) => `<a class="mrow" href="#${it ? `${c.id}-${itemId(it)}` : `${c.id}-unit-${u.num}`}-practice.${k}"><span>${esc(PRACTICE[k].name)} ${(window.PROG ? PROG.badge(k) : "")}</span><small>${esc((window.PRACTICE_BLURB || {})[k] || "")}</small><b>›</b></a>`;
    const secs = (u.items || []).filter(it => it.kind === "section" && (it.practice || []).some(k => PRACTICE[k]));
    const listed = new Set(secs.flatMap(it => it.practice));
    const whole = types.filter(([, it]) => !it), rest = types.filter(([k, it]) => it && !listed.has(k));
    return `${window.PROG ? PROG.summary(types.map(([k]) => k), "problem types") : ""}<p class="mixbtn"><a class="mbtn" href="#${c.id}-unit-${u.num}-practice">Practice a Mix</a></p>
      <div class="mmenu">${whole.length ? `<div class="mhd">Whole Unit</div>${whole.map(([k]) => row(k, null)).join("")}` : ""}${secs.map(it => `<div class="mhd"><a href="#${c.id}-${itemId(it)}">${esc(it.sec)} ${esc(it.title)}</a></div>${it.practice.filter(k => PRACTICE[k]).map(k => row(k, it)).join("")}`).join("")}
      ${rest.length ? `<div class="mhd">More</div>${rest.map(([k, it]) => row(k, it)).join("")}` : ""}</div>`;
  }
  // Riley 12-18: AP online practice bank, by section: our versions of the textbook's questions (credited by number), then problem-set variations.
  const apHref = (un, sid, k) => `#apc-u${un}-${sid}-practice${k ? "." + k : ""}`;
  function apBankList(c, u, bank) {
    // Riley 12-18: "too many links": a few topic links per section, each a mix of its problem types
    const row = (g) => `<a class="mrow" href="${apHref(u.num, g.gid)}"><span>${esc(g.title)} ${(window.PROG ? PROG.badge(g.keys) : "")}</span><b>›</b></a>`;
    return `${window.PROG ? PROG.summary([...new Set(bank.secs.flatMap(s => s.keys))], "problem types") : ""}<p class="small apcredit">${bank.credit}</p>
      <p class="mixbtn"><a class="mbtn" href="${apHref(u.num, "all")}">Practice a Mix</a></p>
      <div class="mmenu apb">${bank.secs.map(s => `<div class="mhd"><a href="${apHref(u.num, s.sid)}">${esc(s.sec)} ${esc(s.title)}</a> <a class="hmix" href="${apHref(u.num, s.sid)}">Mix ›</a></div>${s.groups.map(row).join("")}`).join("")}</div>`;
  }
  function apBankView({ c, un, sid }) {
    const bank = APC_BANK[un], u = c.units.find(x => x.num === un);
    const s = bank.secs.find(x => x.sid === sid || x.groups.some(g => g.gid === sid)), g = s && s.groups.find(x => x.gid === sid);
    const name = g ? g.title : s ? `${s.sec} ${s.title}` : `Unit ${un} Mix`;
    document.title = `${name} · Online Practice · ${c.name}`;
    app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-unit-${un}">Unit ${un}</a> › <a href="#${c.id}-unit-${un}-online">Online Practice</a> › ${esc(s ? s.sec : "Mix")}</p>
      <h1>${g ? `${esc(s.sec)} ${esc(g.title)}` : esc(name)}</h1>
      <div id="panel"></div>
      <p class="inav"><span></span><a href="#${c.id}-unit-${un}-online">Back to Online Practice</a><span></span></p>`;
    const keys = g ? g.keys : s ? s.keys : bank.secs.flatMap(x => x.keys);
    practicePanel($("#panel"), { kind: "event", id: `u${un}-${sid}`, title: name, practice: keys, mix: true }, c);
    if (u && !g && !s) document.title = `${name} · Unit ${un}: ${u.title}`;
  }
  // Riley 12-08: Online Practice = one hub in the top bar (next to Midterm review) for every unit.
  // Riley 12-09: retake request page. "Open in Gmail" = Gmail compose link (works on Chromebooks, unlike mailto); copy boxes as backup.
  function retakeView({ c }) {
    const r = SITE.retakeRequest, body = r.body.replace("{class}", c.name);
    document.title = `${c.name} · Retake Email`;
    const gm = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(r.to)}&su=${encodeURIComponent(r.subject)}&body=${encodeURIComponent(body)}`;
    const row = (lbl, v, area) => `<tr><th>${lbl}</th><td>${area ? `<textarea readonly rows="${v.split("\n").length + 1}">${esc(v)}</textarea>` : `<input readonly value="${esc(v)}">`}</td><td><button class="rcopy">Copy</button></td></tr>`;
    app.innerHTML = `<h1>Retake Email</h1>
      <p><a class="rgm" href="${gm}" target="_blank" rel="noopener">Open in Gmail</a></p>
      <p>Or copy and paste into a new email:</p>
      <table class="rtk">${row("To", r.to)}${row("Subject", r.subject)}${row("Message", body, true)}</table>
      <p class="small"><a href="files/${SITE.retakes[c.id]}" target="_blank" rel="noopener">Quiz corrections and test retakes</a></p>`;
    app.querySelectorAll(".rcopy").forEach(b => b.onclick = () => {
      const f = b.closest("tr").querySelector("input, textarea"); f.select();
      (navigator.clipboard ? navigator.clipboard.writeText(f.value) : Promise.reject()).catch(() => document.execCommand("copy"));
      b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy", 1500);
    });
  }
  // ---------- Test Prep + Spiral Skills (Riley 12-09) ----------
  const hrefFor = (c, k) => { for (const u of c.units) for (const it of u.items || []) if ((it.practice || []).includes(k)) return `#${c.id}-${itemId(it)}-practice.${k}`; return `#${c.id}-online`; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // the next quiz or test on the schedule (rows flagged true), with its unit
  const prepName = A => A ? (A.it.types ? `${A.it.title.replace(/:.*/, "").replace(/ test$/i, "")} Extended Response` : `${A.it.title.replace(/:.*/, "")} Prep`) : "Test Prep";
  function nextAssess(c) {
    let best = null;
    liveUnits(c).forEach(u => ((u.schedule || {}).days || []).forEach(r => {
      const it = r[4] === true && r[0] >= todayISO && (u.items || []).find(x => x.id === r[3]);
      if (it && (!best || r[0] < best.iso)) best = { iso: r[0], it, u };
    }));
    return best;
  }
  function prepSeq(c, A) {
    const ok = k => PRACTICE[k];
    if (A.it.types) {
      // Riley 12-10: "Unit 3 Extended Response" = 2 versions of each problem type on the test (no concept problems)
      return A.it.types.flatMap(t => { const ks = shuffle(t.practice.map(x => x[1]).filter(ok)); return ks.length ? [ks[0], ks[1] || ks[0]] : []; });
    }
    return shuffle((A.it.practice || []).filter(ok));
  }
  // Spiral Skills: 3 problems from earlier units, the same types for everyone on a given day (new numbers each time)
  function spiralSeq(c) {
    const A = nextAssess(c), now = A ? A.u.num : Math.max(...liveUnits(c).map(u => u.num));
    const pool = [...new Set(liveUnits(c).filter(u => u.num >= 1 && u.num < now).flatMap(u => unitTypes(c, u).map(([k]) => k)))].filter(k => !/^(rank|concept)U/.test(k));
    let h = 0; for (const ch of todayISO + c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const out = [];
    while (out.length < Math.min(3, pool.length)) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const k = pool[(h >>> 8) % pool.length]; if (!out.includes(k)) out.push(k); }
    return out;
  }
  // Older skills each section relies on (Riley picked "Skills this section uses", 12-10). Keys = section numbers.
  const WARM = {
    honors: { "1.1": "solveFor", "1.2": "solveFor solveSystem outBack", "1.3": "graphFit speedUp outBack", "1.4": "speedUp solveFor",
      "2.1": "outBack", "2.2": "trigSides trigAngle scalarVector", "2.3": "trigSides trigAngle perpWalk", "2.4": "components fromComponents nameDirection",
      "2.5": "perpWalk addComponents trigAngle", "2.6": "components relVelPerp addComponents", "2.7–2.8": "dropped speedUp solveFor",
      "2.9": "horizLaunch perpWalk fromComponents", "2.10–2.12": "components horizLaunch tossUp velFlight",
      "3.1": "components scalarVector", "3.2": "speedUp components normalForce drawFBD", "3.3": "components levelPull trigSides speedUp",
      "3.4": "levelPull rampFriction solveSystem speedUp" },
    general: { "1.1": "solveFor", "1.2": "solveFor outBack metricConvert", "1.3": "graphFit speedUp outBack", "1.4": "speedUp solveFor",
      "2.1": "outBack", "2.2": "trigSides trigAngle scalarVector", "2.3": "trigSides trigAngle perpWalk", "2.4": "components nameDirection perpWalk",
      "2.5": "perpWalk trigAngle fromComponents", "2.6": "dropped speedUp solveFor", "2.7": "horizLaunch dropped solveFor",
      "2.8": "horizLaunch perpWalk fromComponents", "2.9": "horizLaunch speedUp", "2.10": "components trigSides", "2.11": "angledSplit tossUp horizLaunch",
      "3.1": "components scalarVector", "3.2": "speedUp normalForce drawFBD", "3.3": "components levelPull speedUp", "3.4": "levelPull speedUp rampFrictionless" }
  };
  const warmTypes = (c, it) => {   // a merged section (it.olds, Unit 2) uses its old sections' skills, minus what it teaches itself
    const w = WARM[c.id] || {}, ks = [...new Set((it.olds || [it.sec]).flatMap(s => (w[s] || "").split(" ")))];
    return ks.filter(k => PRACTICE[k] && !(it.olds && (it.practice || []).includes(k)));
  };
  // three problems, one each from three of the section's older skills (all of them when there are three or fewer)
  const warmSeq = (c, it) => { const ks = shuffle(warmTypes(c, it)); return ks.length >= 3 ? ks.slice(0, 3) : ks.length ? [...ks, ...shuffle(ks)].slice(0, Math.max(2, ks.length)) : []; };
  const warmName = it => `Warm-Up: Skills ${it.sec} Uses`;
  const secTypes = it => [...new Set((it.practice || []).filter(k => PRACTICE[k]))];
  // section mix: 4 to 6 problems, every type in the section at least once when it fits
  const secMixSeq = it => { const ks = secTypes(it), n = Math.min(6, Math.max(4, ks.length)); let out = shuffle(ks); while (out.length < n) out = out.concat(shuffle(ks)); return out.slice(0, n); };
  function psetView({ c, kind, it: W }) {
    const A = nextAssess(c);
    const title = kind === "prep" ? prepName(A) : kind === "warmup" ? warmName(W) : kind === "mix" ? `${W.sec} Practice a Mix` : `Spiral Skills · ${fmtDate(todayISO)}`;
    document.title = `${title} · ${c.name}`;
    const intro = kind === "prep"
      ? (A ? `<p>${A.it.types ? `Two of each extended response problem type on the ${esc(A.it.title.replace(/:.*/, ""))} on ${esc(longDate(A.iso))}.` : `Practice shaped like the ${esc(A.it.title.replace(/:.*/, ""))} on ${esc(longDate(A.iso))}. It has one problem from each section on the quiz.`} Check each problem as you go to see hints and the solution. Move between questions with the numbers or the arrows, then press See results at the end for your score.</p>` : `<p>No quiz or test is on the calendar yet.</p>`)
      : kind === "mix" ? ""
      : kind === "warmup" ? `<p>${esc(W.sec)} ${esc(W.title)} uses these skills from earlier: ${warmTypes(c, W).map(k => esc(PRACTICE[k].name)).join("; ")}. Warm up with a few of them, then press Submit at the end to see your score, hints and solutions.</p>`
      : `<p>Three problems from earlier units, to keep old skills fresh for the midterm and final. Everyone gets the same kinds of problems today, with new numbers. A new set comes out every day. Move between problems with the numbers or the arrows, and press Submit at the end to see your score, hints and solutions.</p>`;
    const back = W ? [`#${c.id}-${itemId(W)}`, `${W.sec} ${W.title}`] : [`#${c.id}-online`, "Online Practice"];
    app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="${back[0]}">${esc(back[1])}</a> › ${esc(title)}</p>
      <h1>${esc(title)}</h1>${intro}<div id="panel"></div>
      <p class="inav"><span></span><a href="${back[0]}">Back to ${esc(back[1])}</a><span></span></p>`;
    const mk = () => kind === "prep" ? (A ? prepSeq(c, A) : []) : kind === "warmup" ? warmSeq(c, W) : kind === "mix" ? secMixSeq(W) : spiralSeq(c);
    if (kind === "mix") { practicePanel($("#panel"), { kind: "event", id: `${itemId(W)}-mix`, title: W.title, practice: secTypes(W), mix: true }, c); return; }
    const sq = mk();
    if (!sq.length) return;
    practicePanel($("#panel"), { kind: "event", id: `${kind}-set`, title, setTitle: title, practice: [...new Set(sq)], seq: sq, reseq: mk, test: true, go: kind === "prep", href: k => hrefFor(c, k) }, c);
  }
  // Teacher view: paste "name, code" lines (e.g. from the Google Form's response sheet) to see who did what.
  function teacherView() {
    document.title = "Completion Codes";
    app.innerHTML = `<h1>Completion Codes</h1>
      <p>Paste names and codes, one student per line (name, then a tab or comma, then the code). Copying two columns from a Google Sheet works.</p>
      <textarea id="tcin" rows="8" style="width:100%;max-width:860px"></textarea>
      <p><button id="tcgo">Show table</button></p><div id="tcout"></div>`;
    $("#tcgo").onclick = () => {
      const rows = $("#tcin").value.split(/\n/).map(PCODE.read).filter(Boolean);
      $("#tcout").innerHTML = rows.length ? `<table class="seq"><tr><th>Name</th><th>Class</th><th>Date</th><th>What</th><th>Score</th><th>Time</th><th>Check</th></tr>${rows.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(r.cls || "")}</td><td>${esc(r.date || "")}</td><td>${esc(r.what || r.code)}</td><td>${r.tot ? `${r.right}/${r.tot} (${r.pct}%)` : ""}</td><td>${esc(r.time || "")}</td><td>${r.ok ? "✓" : `<b class="bad">doesn't match</b>`}</td></tr>`).join("")}</table>` : "<p>No codes found.</p>";
    };
  }
  // Riley 12-10: Online Practice hub = one drop-down per unit (plus Midterm). Each unit holds its own test prep;
  // Splitting into Components lives in Unit 0. No descriptions (Riley: "too busy").
  function onlineHubView({ c }) {
    document.title = `${c.name} · Online Practice`;
    const A = nextAssess(c), mc = (window.HG_MC_VIEW || window.LAZY) && (window.MIDTERM || {})[c.id];
    const li = l => `<li><a href="${l.href}">${esc(l.name)}</a>${l.k && window.PROG ? " " + PROG.badge(l.k) : ""}${l.note ? ` <small>${esc(l.note)}</small>` : ""}</li>`;
    const units = liveUnits(c).map(u => [u, unitTypes(c, u)]).filter(([, t]) => t.length).map(([u, types]) => {
      const secs = (u.items || []).filter(it => it.kind === "section" && (it.practice || []).some(k => PRACTICE[k]));
      const listed = new Set(secs.flatMap(it => it.practice));
      const lk = (k, it) => ({ k, name: PRACTICE[k].name, href: `#${it ? `${c.id}-${itemId(it)}` : `${c.id}-unit-${u.num}`}-practice.${k}` });
      const groups = secs.map(it => ({ title: `${it.sec} ${it.title}`, href: `#${c.id}-${itemId(it)}`, mix: secTypes(it).length > 1 ? `#${c.id}-${itemId(it)}-mix` : "", links: it.practice.filter(k => PRACTICE[k]).map(k => lk(k, it)) }));
      const rest = types.filter(([k, it]) => it && !listed.has(k));
      if (rest.length) groups.push({ title: "More", links: rest.map(([k, it]) => lk(k, it)) });
      if (u.num === 0 && window.SPLIT) groups.push({ title: "Splitting into Components", href: `#${c.id}-split`, links: [{ name: "Splitting: Forces and Velocities", href: `#${c.id}-split` }] });
      const btns = [{ name: "Practice a Mix", href: `#${c.id}-unit-${u.num}-practice`, main: true }];
      const test = [];
      // names drop "Unit N" (the drop-down already says it); the test date goes on the line under it
      if (A && A.u === u) test.push({ name: prepName(A).replace(/^Unit \d+ /, ""), href: `#${c.id}-prep`, note: A.it.types ? `Test ${fmtDate(A.iso)}` : fmtDate(A.iso) });
      if (mc && u.num >= 1 && u.num <= 3) test.push({ name: "Multiple Choice Practice", href: `#${c.id}-midterm-test-u${u.num}` });
      test.push(...types.filter(([, it]) => !it).map(([k]) => ({ ...lk(k, null), name: PRACTICE[k].name.replace(/:.*/, "") })));   // Riley 12-10: Ranking Task + Concept Check in the Review line
      const nd = window.PROG ? types.filter(([k]) => PROG.done(k)).length : 0;
      return { u, n: types.length, nd, groups, btns, test };
    });
    const cur = A ? A.u.num : units.length ? units[units.length - 1].u.num : -1;
    const body = U => `<div class="hwhole">${U.btns.map(l => `<a class="${l.main ? "mbtn" : "hchip"}" href="${l.href}">${esc(l.name)}</a>`).join(" ")}</div>
      ${U.test.length ? `<div class="htest"><h4>Review</h4><div class="hrev">${U.test.map(l => `<a href="${l.href}">${esc(l.name)}${l.note ? `<small>${esc(l.note)}</small>` : ""}</a>`).join("")}</div></div>` : ""}
      <div class="hcols">${U.groups.map(g => `<div class="hcol"><h4>${g.href ? `<a href="${g.href}">${esc(g.title)}</a>` : esc(g.title)}${g.mix ? ` <a class="hmix" href="${g.mix}">Mix ›</a>` : ""}</h4><ul class="hl">${g.links.map(li).join("")}</ul></div>`).join("")}</div>`;
    const dd = (sum, n, inner, open) => `<details class="hdd"${open ? " open" : ""}><summary><span>${sum}</span>${n ? `<small>${n}</small>` : ""}</summary>${inner}</details>`;
    const mid = (window.MIDTERM || {})[c.id] ? dd("Midterm", "", `<div class="hcols hmid"><ul class="hl">${[{ name: "Midterm Review", href: `#${c.id}-midterm` }, ...(mc ? [{ name: "Midterm Multiple Choice Practice Test", href: `#${c.id}-midterm-test`, note: "25 questions, new ones each time" }, { name: "Practice Test: Midterm Level", href: `#${c.id}-midterm-test-core`, note: "no ●●● Advanced questions" }] : [])].map(li).join("")}</ul></div>`) : "";
    app.innerHTML = `<h1>${esc(c.name)} · Online Practice</h1>
      ${units.map(U => dd(`Unit ${U.u.num}: ${esc(U.u.title)}`, `${U.n} problem types${U.nd ? ` · ${U.nd} practiced` : ""}`, body(U), U.u.num === cur)).join("")}${mid}`;
  }
  // Riley 12-10: one page for the step many students find hardest. The rule, a picture to play with, then practice.
  function splitView({ c }) {
    document.title = `Splitting into Components · ${c.name}`;
    app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-online">Online Practice</a> › Splitting into Components</p>
      <h1>Splitting into Components</h1>
      <div class="splitpage">${renderMath(SPLIT.page(c))}</div>
      <h2 class="splitph">Practice</h2>
      <div id="panel"></div>`;
    SPLIT.wire($(".splitpage"), renderMath);
    practicePanel($("#panel"), { kind: "event", id: "split", title: "Splitting", practice: ["splitComp", "components", "angledSplit"] }, c);
  }
  const splitHelp = (c, ks) => window.SPLIT && !c.ps && c.id !== "apc" && ks.some(k => SPLIT.types.includes(k)) && !/-split(-|$|\.)/.test(location.hash);
  function unitSwitch(c, u, tab) {
    const byDay = () => u.dated ? scheduleTable(u) : dayTable(c, u);
    const types = unitTypes(c, u), base = `#${c.id}-unit-${u.num}`;
    const hasTopics = !!u.topics, hasDays = !u.topics || !!(u.dated || u.schedule);
    const tabs = [];
    // Riley 12-08: units open on By topic; By day is #<class>-unit-N-days.
    if (hasDays) tabs.push(["day", "By Day", hasTopics ? `${base}-days` : base]);
    if (hasTopics) tabs.push(["topics", "By Topic", base]);
    // Riley 12-08: with By Topic as topic links, the Online Practice tab is gone (each topic page lists its practice;
    // "Practice a Mix" is the last row of the list). #<cls>-unit-N-online still works for old links.
    const bank = c.id === "apc" && ((window.APC_BANK || {})[u.num] || (((window.LAZY || {}).apcBanks || []).includes(u.num) ? { lazy: 1 } : null));   // 12-30: the bank itself loads only on its Online Practice tab   // Riley 12-18: AP units with an online practice bank
    if ((types.length && (c.id === "apc" || !u.topics)) || bank) tabs.push(["online", "Online Practice", `${base}-online`]);
    const order = ["topics", "day", "online"];   // tab order: By topic, By day, Online Practice
    tabs.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
    const cur = tab === "online" && (types.length || bank) ? "online" : tab === "days" && hasDays ? "day" : hasTopics ? "topics" : "day";
    const body = cur === "online" ? (bank ? apBankList(c, u, bank) : onlineList(c, u, types)) : cur === "topics" ? topicTable(u, c) : byDay();
    // Riley 12-08: AP C unit pages open with what each kind of practice is for (shown on every tab).
    const ov = c.id === "apc" ? `<ul class="overview">
        ${u.topics && u.topics.some(g => (g.practice || []).some(l => !/^(Skill Check |Unit \d+ FRQ)/.test(l.title))) ? `<li><b>Problem Sets</b> are a mix of basic questions and AP-style questions for each section. They are best for quiz and test prep.</li>` : ""}
        <li><b>Skill Checks</b> are basic, one-step questions meant to hone your skills and practice individual concepts.</li></ul>` : "";
    if (tabs.length < 2) return ov + body;
    return `${ov}<div class="tabs" role="tablist">${tabs.map(([id, label, href]) => id === cur ? `<span class="on">${label}</span>` : `<span><a href="${href}">${label}</a></span>`).join("")}</div>
      ${body}`;
  }
  // Riley 12-08: By Topic for Honors/General = one list of topic links; each topic's page has everything.
  function topicList(u, c) {
    const rows = [];
    u.topics.forEach(g => {
      if (g.secs) g.secs.forEach(([n, ti, href]) => rows.push([n, ti, href, false]));
      else rows.push(["", g.title, g.href, true]);
    });
    const tc = s => { const o = String(s).split(" "); return titleCase(s).split(" ").map((w, i) => o[i] && o[i].length === 1 ? o[i] : w).join(" "); };   // keep "x and y"
    // Riley 12-08: a basic table like the other tabs (Section | Topic link).
    const arw = t => { const w = String(t).split(" "), last = w.pop(); return `${esc(w.join(" "))}${w.length ? " " : ""}<span class="nowrap">${esc(last)}&nbsp;<span aria-hidden="true">›</span></span>`; };
    const tr = ([n, ti, href]) => `<tr><td class="nowrap">${esc(n)}</td><td><a class="topic" href="${href}">${arw(tc(ti))}</a></td></tr>`;
    const secs = rows.filter(r => r[2] && !r[3]), other = rows.filter(r => r[2] && r[3]);
    // Riley 12-08: review and test rows go in their own table below the sections.
    return `<table class="seq sched topics tsimple"><tr><th>Section</th><th>Topic</th></tr>${secs.map(tr).join("")}</table>
      ${other.length ? `<table class="seq sched topics tsimple tother"><tr><th>Review and Test</th></tr>${other.map(([, ti, href]) => `<tr><td><a class="topic" href="${href}">${arw(tc(ti))}</a></td></tr>`).join("")}</table>` : ""}`;
  }
  function topicTable(u, c) {
    if (c && c.id !== "apc" && u.topics) return topicList(u, c);
    // Riley 12-08: Honors/General call this column Online practice (built-in problems; Riley: keep sims out of it); AP C keeps More practice (PDF sets).
    const moreH = c && c.id === "apc" ? "More Practice" : "Online Practice";
    // Riley 12-08 ("unit 2 feels busy"): a lone workbook key in its own section row is just "Full Solutions".
    const short = (ks = []) => ks.map(x => ({ ...x, title: ks.length === 1 ? x.title.replace(/^[\d.–]+ Workbook Full Solutions$/, "Full Solutions") : x.title.replace(/ Workbook Full Solutions$/, " Full Solutions") }));
    // Riley 12-08: in-class labs/activities are set apart from the practice sets.
    const IC = /\b(Lab|Investigation|Group Practice|Hover Pucks)\b/i, isIC = l => l.inClass || IC.test(l.title);
    const icMode = c && c.id !== "apc" ? (new URLSearchParams(location.search).get("inclass") || "label") : "";
    const pcell = ls => { ls = ls || []; const a = ls.filter(l => !isIC(l)), b = ls.filter(isIC);
      if (icMode === "col") return [a, b];
      return [icMode === "label" && b.length ? `${bullets(a)}<p class="icl">In class</p>${bullets(b)}` : null, null]; };
    const pc = ls => { const [x] = pcell(ls); return x === null ? bullets(ls) : Array.isArray(x) ? bullets(x) : x; };
    const icc = ls => icMode === "col" ? `<td>${bullets(pcell(ls)[1])}</td>` : "";
    const rows = u.topics.map(g => {
      // Riley 12-08: when sections share a deck (g.psec/g.ksec), only Notes spans the rows; Practice and Answers go section by section.
      const split = g.psec && g.secs && g.secs.length > 1;
      const secCells = k => `<td>${pc(g.psec[k])}</td>${icc(g.psec[k])}<td>${bullets(short(g.ksec[k] || []))}</td>`;
      // Online Practice = one link per section row (its practice page lists every type); other rows (quizzes, review) get none.
      const one = c && c.id !== "apc";
      const onl = (href, k) => one ? (href && [].concat(g.more[k] || []).length ? `<a href="${href}-practice">Online Practice&nbsp;›</a>` : "") : null;
      const cells = split ? `<td rowspan="${g.secs.length}">${bullets(g.notes)}</td>${secCells(0)}` : `<td rowspan="${(g.secs || [0]).length}">${bullets(g.notes)}</td>
        <td rowspan="${(g.secs || [0]).length}">${u.noMore
          // AP C (Riley 12-08): the set's Answers / Full Solutions sit indented under it, then the Skill Checks.
          ? dayCell("", [...(g.practice || []).slice(0, 1), ...(g.keys || []), ...(g.practice || []).slice(1), ...(g.extra || [])])
          : pc([...(g.practice || []), ...(g.extra || [])])}</td>${u.noMore ? "" : icc([...(g.practice || []), ...(g.extra || [])]).replace("<td>", `<td rowspan="${(g.secs || [0]).length}">`)}
        ${u.noMore ? "" : `<td rowspan="${(g.secs || [0]).length}">${bullets(short(g.keys))}</td>`}`;
      // The last word and the › stay together so the arrow never wraps onto its own line.
      const arrowed = t => { const w = String(t).split(" "), last = w.pop(); return `${esc(w.join(" "))}${w.length ? " " : ""}<span class="nowrap">${esc(last)}&nbsp;<span aria-hidden="true">›</span></span>`; };
      // Riley 12-08: Section and Topic are one column, one link ("2.1 Scalars and Vectors ›").
      const name = (href, n, t) => href ? `<a class="topic" href="${href}">${n ? `<span class="sec">${esc(n)}</span> ` : ""}${arrowed(t)}</a>` : `${n ? `<span class="sec">${esc(n)}</span> ` : ""}${esc(t)}`;
      // Riley 12-08: the test row shows only its format, across the other columns.
      if (g.info) return `<tr class="grp"><td>${name(g.href, "", g.title)}</td><td colspan="${u.noMore ? 2 : icMode === "col" ? 5 : 4}"><ul class="cell">${g.info.map(x => `<li>${esc(x)}</li>`).join("")}</ul></td></tr>`;
      if (!g.secs) return `<tr class="grp"><td>${name(g.href, "", g.title)}</td>${cells}${u.noMore ? "" : `<td>${one ? "" : bullets(g.more || [])}</td>`}</tr>`;
      return g.secs.map(([n, t, href], k) => `<tr class="${k === 0 ? "grp" : ""}"><td>${name(href, n, t)}</td>
        ${k === 0 ? cells : split ? secCells(k) : ""}${u.noMore ? "" : one ? `<td class="nowrap">${onl(href, k)}</td>` : `<td${Array.isArray(g.more[k]) ? "" : ' class="nowrap"'}>${bullets([].concat(g.more[k] || []))}</td>`}</tr>`).join("");
    }).join("");
    return `<p>${esc(u.topicIntro || "Everything for each topic in one place. Study from the slides, then work the problem set and check it with the answers. Use More practice for extra problems on one section (answers are on the last page).")}</p>
      <table class="seq sched topics">
        <tr><th>Section</th><th>Notes</th><th>Practice</th>${icMode === "col" ? "<th>In Class</th>" : ""}${u.noMore ? "" : `<th>Answers</th><th>${moreH}</th>`}</tr>
        ${rows}
      </table>`;
  }
  function scheduleTable(u) {
    return `${u.intro ? `<p>${esc(u.intro)}</p>` : ""}
      <table class="seq sched">
        <tr><th>Date</th><th>In class</th><th>Materials</th><th>Homework</th></tr>
        ${u.items.map(it => it.kind === "off"
          ? `<tr class="off"><td colspan="4">${esc(it.title)}</td></tr>`
          : `<tr><td class="nowrap">${esc(it.date)}</td>
              <td>${dayCell(it.title, [], it.test)}</td>
              <td>${dayCell("", it.links)}</td>
              <td>${dayCell(it.hw, it.hwLinks)}</td></tr>`).join("")}
      </table>`;
  }

  // By day for Honors/General: schedule.days rows [date, in class, HW, item id, bold, materials links, HW links]
  function dayTable(c, u) {
    const s = u.schedule;
    return `${u.intro ? `<p>${esc(u.intro)}</p>` : ""}
      <table class="seq sched">
        <tr><th>Date</th><th>In class</th><th>Materials</th><th>Homework</th></tr>
        ${s.days.map(r => r[0] === "break" ? `<tr class="off"><td colspan="4">${esc(r[1])}</td></tr>`
          : `<tr class="${[r[0] === todayISO ? "now" : "", r[0] < todayISO ? "past" : ""].join(" ")}"><td class="nowrap">${fmtDate(r[0])}${r[0] === todayISO ? " <b>(today)</b>" : ""}</td>
              <td>${dayCell(r[1], [], r[4])}</td>
              <td>${dayCell("", r[5])}</td>
              <td>${dayCell(r[2], r[6])}</td></tr>`).join("")}
      </table>`;
  }

  // ---------- section / event page (S3) ----------

  // Riley 12-08: no sidebar on section pages; the handouts sit in one row under the title.
  function ibar(c, it, tab) {
    if (it.kind === "section") return "";   // Riley 12-08: section pages are just the online practice (slides via Need help, files in the unit table)
    const ext = h => `href="${h}" target="_blank" rel="noopener"`;
    const chips = [];
    if (it.deck && window.deckHref && deckHref(it.deck)) chips.push(`<a class="chip main" ${ext(deckHref(it.deck))}>${esc(it.sec ? it.sec + " Slides" : "Slides")} (PDF)</a>`);
    (it.printables || []).forEach(f => chips.push(`<span class="chip"><a ${ext(fileHref(f))}>${esc(f.title)}</a>${f.key ? ` · <a ${ext("files/" + f.key)}>${keyLabel(f.key)}</a>` : ""}</span>`));
    (it.sims || []).forEach(x => chips.push(`<a class="chip" ${ext(x.file)}>${esc(x.title)}</a>`));
    const wb = wbLine(c, it);
    return (chips.length ? `<div class="ibar">${chips.join("")}</div>` : "") + wb;
  }
  function wbLine(c, it) {
    if (it.kind !== "section") return "";
    const wb = ((SITE.workbook || {})[c.id]) || {};
    const secs = [];
    (it.olds || [it.sec]).forEach(sec => { const [a, b] = sec.split("–");
    if (!b) secs.push(a);
    else { const [ua, la] = a.split(".").map(Number), lb = +b.split(".")[1]; for (let k = la; k <= lb; k++) secs.push(`${ua}.${k}`); } });
    const rows = secs.filter(s => wb[s]).map(s => {
      const m = wb[s], part = (name, arr) => arr.length ? `${name}: ${arr.join(", ")}` : "";
      return `${secs.length > 1 ? `<b>${s} Workbook</b> ` : "<b>Workbook</b> "}${[part("● Core", m.C), part("○ More practice", m.P), part("★ Challenge", m.X)].filter(Boolean).join(" &nbsp;·&nbsp; ")}`;
    });
    return rows.length ? `<p class="wb">${rows.join("<br>")}</p>` : "";
  }

  let keyHandler = null;
  // Riley 12-08: each section is its own page listing everything for it (more detail than the By section table),
  // with online practice one click in (#<cls>-<id>-practice) and prev/next to the neighboring sections.
  const ext = h => `href="${h}" target="_blank" rel="noopener"`;
  const lk = l => l.url.startsWith("#") ? `<a href="${l.url}">${esc(l.title)}</a>` : `<a ${ext(l.url)}>${esc(l.title)}</a>`;
  function topicRow(c, u, it) {
    const href = `#${c.id}-${itemId(it)}`;
    return (u.topics || []).find(g => g.href === href || (g.secs || []).some(x => x[2] === href));
  }
  // Riley 12-08: each answer key sits indented under the practice (or notes item) it goes with.
  function withKeys(items, keys) {
    const base = t => t.replace(/\s*(answers|full solutions|solutions|key)$/i, "").replace(/\s*(practice|examples?)$/i, "").trim().toLowerCase();
    const left = [...keys];
    const out = items.map(l => {
      const b = base(l.title), mine = [];
      for (let i = left.length - 1; i >= 0; i--) { const kb = base(left[i].title); if (kb && (b === kb || b.endsWith(kb) || b.startsWith(kb))) mine.unshift(...left.splice(i, 1)); }
      if (l.key) mine.push({ title: keyLabel(l.key), url: "files/" + l.key });
      if (l.sub) mine.push(...l.sub);
      return { ...l, keys: mine };
    });
    return { out, left };
  }
  // Worked examples in the slides, grouped by online practice problem type (titles can vary by variant).
  function examplesByType(c, it) {
    const exm = (SITE.examples || {})[c.id] || {};
    return (it.practice || []).filter(k => PRACTICE[k]).map(k => {
      const titles = new Set();
      for (let n = 0; n < 25; n++) { try { const t = PRACTICE[k].gen().title; if (t) titles.add(t); } catch (e) { break; } }
      const ex = [];
      [...titles, k].forEach(t => (exm[t] || []).forEach(e => { if (window.deckHref && deckHref(e[0]) && !ex.some(x => x[0] === e[0] && x[1] === e[1])) ex.push(e); }));
      return [PRACTICE[k].name, ex.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : 0)];
    }).filter(([, ex]) => ex.length);
  }
  // Outside sites for this section (js/morehelp.js, Riley 12-13): link + site name only.
  function moreHelp(c, it) {
    const mh = (SITE.moreHelp || {})[c.id] || {}, ls = [];
    (it.olds || [it.sec]).forEach(sec => (mh[sec] || []).forEach(l => ls.some(x => x.url === l.url) || ls.push(l)));
    const own = splitHelp(c, it.practice || []) ? [`<li><a href="#${c.id}-split">Splitting into Components</a></li>`] : [];
    const out = ls.map(l => `<li><a ${ext(l.url)}>${esc(l.title)}</a> <span class="small">(${esc(l.site)})</span></li>`);
    return own.length || out.length ? `<ul>${own.join("")}${out.join("")}</ul>` : "";
  }
  // Riley 12-14 section page: three compact cards. Worked Examples = a bullet per problem type with its slide links,
  // comma-separated, on an indented bullet (Riley: no buttons); Derive, Then Solve deck examples read "Derive Ex N".
  function sectionCards({ c, it, notes, prints, exs, sims, days, card }) {
    const types = (it.practice || []).filter(k => PRACTICE[k]);
    const mix = secTypes(it).length > 1 ? `<a href="#${c.id}-${itemId(it)}-mix">${esc(it.sec)} Practice a Mix ›</a>` : "";
    const keysOf = l => (l.keys || []).map(k => lk({ ...k, title: /full solutions/i.test(k.title) ? "Full Solutions" : k.title })).join(" · ");
    // Riley 12-14: one "Class Resources" card with Notes / Practice / Simulations subheadings
    const li = l => `<li>${lk(l)}${keysOf(l) ? ` <span class="small">(${keysOf(l)})</span>` : ""}</li>`;
    const sub = (h, items) => items.length ? `<p class="crsub">${h}</p><ul>${items.join("")}</ul>` : "";
    const fl = sub("Notes", notes.map(li)) + sub("Practice", prints.map(li)) + sub(sims.length > 1 ? "Simulations" : "Simulation", sims.map(x => `<li><a ${ext(x.file)}>${esc(x.title)}</a></li>`));
    // drop a type-name prefix that most of the section's types share ("Vectors: ")
    const cnt = {}; exs.forEach(([n]) => { const m = n.match(/^([^:]+): /); if (m) cnt[m[1]] = (cnt[m[1]] || 0) + 1; });
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0], pre = top && top[1] > 1 ? top[0] + ": " : "";
    const short = n => pre && n.startsWith(pre) ? n.slice(pre.length) : n;
    const isD = d => /dts$/.test(d);
    const ordered = ex => [...ex].sort((a, b) => isD(a[0]) - isD(b[0]) || (a[0] === b[0] ? a[1] - b[1] : 0));
    // Riley 12-14: Worked Examples = one folded row per problem type (with a count); open it for the examples, one per line with the slide.
    const nm2 = ([d, , nm]) => esc((isD(d) && /^Example /.test(nm) ? "Derive, Then Solve " : "") + nm);
    const where = ([d, pg]) => `${esc(isD(d) ? "Derive, Then Solve" : deckSec(c, d))} slide ${pg}`;
    const exHtml = exs.length ? `<div class="wxb">${exs.map(([n, ex]) => `<details><summary>${esc(short(n))} <span class="small">(${ex.length})</span></summary><ul>${ordered(ex).map(e => `<li><a ${ext(deckHref(e[0]) + "#page=" + e[1])}>${nm2(e)}</a> <span class="small">(${where(e)})</span></li>`).join("")}</ul></details>`).join("")}</div>` : "";
    return sectionHtml(exHtml);
    function sectionHtml(exHtml) {
    const mh = moreHelp(c, it), nmh = (mh.match(/<li>/g) || []).length;
    return `<div class="hub sp1">
      ${card("Class Resources", fl)}
      ${card("Online Practice", types.length ? `${mix ? `<p class="crmix">${mix}</p>` : ""}<ul>${types.map(k => `<li><a href="#${c.id}-${itemId(it)}-practice.${k}">${esc(PRACTICE[k].name)}</a> ${(window.PROG ? PROG.badge(k) : "")}</li>`).join("")}</ul>` : "")}
      ${card("Worked Examples", exHtml)}
    </div>${mh ? `<details class="spmore"><summary>More Help (${nmh} outside link${nmh === 1 ? "" : "s"})</summary>${mh}</details>` : ""}${days.length ? `<p class="small spdays"><b>In class:</b> ${days.map(r => `${esc(fmtDate(r[0]))} ${esc(r[1])}`).join("; ")}</p>` : ""}`;
    }
  }
  function hubCards(c, u, it) {
    const g = topicRow(c, u, it) || {};
    const notes0 = (g.notes && g.notes.length ? g.notes : it.deck && deckHref(it.deck) ? [{ title: `${it.sec || ""} Slides`.trim(), url: deckHref(it.deck) }] : [])
      .map(n => ({ ...n, title: /slides/i.test(n.title) ? n.title + " (PDF)" : n.title }));
    const practice = [...(g.practice || []), ...(g.extra || [])].filter(l => !/sim/i.test(l.title) || !/sims\//.test(l.url));
    const prints = practice.length ? practice : (it.printables || []).map(f => ({ title: f.title, url: fileHref(f), key: f.key }));
    const keys = g.keys && g.keys.length ? g.keys : [];
    const P1 = withKeys(prints, keys), N1 = withKeys(notes0, P1.left);
    if (N1.left.length && P1.out.length === 1) P1.out[0].keys.push(...N1.left.splice(0));
    const exs = examplesByType(c, it);
    const online = practiceLinks(c.id, itemId(it), it.practice);
    const sims = it.sims || [];
    const days = ((u.schedule || {}).days || []).filter(r => r[0] !== "break" && r[3] === itemId(it));
    const card = (h, body) => body ? `<div class="hcard2"><h2>${h}</h2>${body}</div>` : "";
    // Riley 12-14: section pages = three compact cards (Class Resources, Online Practice, Worked Examples), More Help folded, In class line.
    if (it.kind === "section") return sectionCards({ c, it, notes: N1.out, prints: [...P1.out, ...N1.left, ...(it.online || [])], exs, sims, days, card });
    const list = ls => ls.length ? `<ul>${ls.map(l => `<li>${lk(l)}${l.keys && l.keys.length ? `<ul class="keys">${l.keys.map(k => `<li>${lk(k)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>` : "";
    return `<div class="hub">
      ${card("Notes", list(N1.out))}
      ${card("Practice", list([...P1.out, ...N1.left, ...(it.online || [])]))}
      ${card("Worked Examples", exs.map(([name, ex]) => `<p class="extype">${esc(name)}</p><ul>${ex.map(([d, pg, nm]) => `<li><a ${ext(deckHref(d) + "#page=" + pg)}>${esc(nm)}</a> <span class="small">(${esc(deckSec(c, d))} slide ${pg})</span></li>`).join("")}</ul>`).join(""))}
      ${card("More Help", moreHelp(c, it))}
      ${card("Online Practice", online.length ? `<ul>${online.map(l => `<li><a href="${l.url}">${esc(l.title)}</a></li>`).join("")}${it.kind === "section" && secTypes(it).length > 1 ? `<li><a href="#${c.id}-${itemId(it)}-mix">${esc(it.sec)} Practice a Mix</a></li>` : ""}</ul>` : "")}
      ${card("Simulation", sims.length ? `<ul>${sims.map(x => `<li><a ${ext(x.file)}>${esc(x.title)}</a></li>`).join("")}</ul>` : "")}
      ${card("In Class", days.length ? `<ul>${days.map(r => `<li><b>${esc(fmtDate(r[0]))}</b> ${esc(r[1])}</li>`).join("")}</ul>` : "")}
    </div>`;
  }
  // One test problem type: worked examples in the slides, the review-guide problems, online practice (Riley 12-08).
  function testTypeView({ c, u, it, n }) {
    const T = it.types[n - 1], base = `${c.id}-${itemId(it)}`;
    document.title = `${T.name} · ${it.title} · ${c.name}`;
    const rg = (it.printables || [])[0];
    const board = T.board ? liveUnits(c).flatMap(x => x.items).find(x => x.id === "board-examples") : null;
    const card = (h, body) => body ? `<div class="hcard2"><h2>${h}</h2>${body}</div>` : "";
    const exs = T.ex.filter(([d]) => deckHref(d)).map(([d, pg, nm]) => `<li><a ${ext(deckHref(d) + "#page=" + pg)}>${esc(nm)}</a> <span class="small">(${esc(deckSec(c, d))} slide ${pg})</span></li>`);
    if (board) exs.push(...(board.printables || []).map(f => `<li><a ${ext(fileHref(f))}>${esc(f.title)}</a> <span class="small">(3.1–3.2 board examples)</span></li>`));
    const prac = T.practice.filter(([, k]) => PRACTICE[k]).map(([sid, k]) => `<li><a href="#${c.id}-${sid}-practice.${k}">${esc(PRACTICE[k].name)}</a></li>`);
    const sibs = it.types;
    app.innerHTML = `
      <p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-unit-${u.num}">Unit ${u.num}</a> › <a href="#${base}">${esc(it.title)}</a> › ${esc(T.name)}</p>
      <h1>${esc(T.name)}</h1>
      <div class="hub">
        ${card("Worked Examples", exs.length ? `<ul>${exs.join("")}</ul>` : "")}
        ${card("Review Guide", rg ? `<ul><li><a ${ext(fileHref(rg))}>${esc(rg.title)}</a>: problems ${esc(T.guide)}<ul class="keys"><li><a ${ext("files/" + rg.key)}>Full Solutions</a></li></ul></li></ul>` : "")}
        ${card("Online Practice", prac.length ? `<ul>${prac.join("")}</ul>` : "")}
      </div>
      <p class="inav">${n > 1 ? `<a href="#${base}-t${n - 1}">‹ ${esc(sibs[n - 2].name)}</a>` : "<span></span>"}<a href="#${base}">Back to ${esc(it.title)}</a>${n < sibs.length ? `<a href="#${base}-t${n + 1}">${esc(sibs[n].name)} ›</a>` : "<span></span>"}</p>`;
  }
  function itemView(f) {
    const { c, u, it, i } = f;
    const base = `${c.id}-${itemId(it)}`;
    const label = itemLabel(it);
    const onPractice = f.tab === "practice" && (it.practice || []).some(k => PRACTICE[k]);
    document.title = `${onPractice ? "Online Practice · " : ""}${label ? label + ": " : ""}${it.title} · ${c.name}`;
    const sibs = u.items.filter(x => x.kind === "section" || x.kind === "event");
    const j = sibs.indexOf(it), prev = sibs[j - 1], next = sibs[j + 1];
    const nm = x => `${x.kind === "section" ? x.sec + " " : ""}${esc(x.title)}`;
    const crumbs = `<a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-unit-${u.num}">Unit ${u.num}</a> › ` +
      (onPractice ? `<a href="#${base}">${esc(label || it.title)}</a> › Online Practice` : esc(label || it.title));
    app.innerHTML = `
      <p class="crumb">${crumbs}</p>
      <h1>${label ? esc(label) + ": " : ""}${esc(it.title)}${onPractice ? " · Online Practice" : ""}</h1>
      ${!onPractice && it.summary ? `<p class="sub">${esc(it.summary)}</p>` : ""}
      ${!onPractice && it.format ? `<div class="box fmt">${it.review ? `<b class="t">Test Review</b><ul>${it.review.map(x => `<li>${x}</li>`).join("")}</ul><b class="t t2">Test Format</b>` : `<b class="t">Test format</b>`}<ul>${it.format.map(x => x[0] === "~" ? `<li class="ind">${x.slice(1)}</li>` : `<li>${x}</li>`).join("")}</ul>${it.study && window.STUDY ? `<p class="fsub"><b>Study</b></p><ul>${STUDY(it.study).map(x => `<li>${x}</li>`).join("")}</ul>` : ""}</div>` : ""}
      ${onPractice ? `<div id="panel"></div>` : hubCards(c, u, it)}
      <p class="inav">${onPractice ? `<span></span><a href="#${base}">Back to ${esc(label || it.title)}</a><span></span>` :
        `${prev ? `<a href="#${c.id}-${itemId(prev)}">‹ ${nm(prev)}</a>` : "<span></span>"}<a href="#${c.id}-unit-${u.num}">Back to Unit ${u.num}</a>${next ? `<a href="#${c.id}-${itemId(next)}">${nm(next)} ›</a>` : "<span></span>"}`}</p>`;
    if (onPractice) practicePanel($("#panel"), it, c);
  }

  // ---------- notes ----------
  function notesPanel(p, it) {
    const d = DECKS[it.deck], key = "slide:" + it.deck;
    const bundle = (window.SLIDEDATA || {})[it.deck];
    if (CFG.slideBundles && !bundle) {
      // preview build: each deck's slides are packed into one script
      p.innerHTML = `<p class="gray">Loading slides…</p>`;
      const sc = document.createElement("script");
      sc.src = `slides/${it.deck}.js`;
      sc.onload = () => notesPanel(p, it);
      document.head.appendChild(sc);
      return;
    }
    const src = k => bundle ? bundle[k - 1] : `slides/${it.deck}/${String(k).padStart(2, "0")}.jpg`;
    let n = Math.min(store.get(key, 1), d.n);
    p.innerHTML = `
      <div class="viewer"><img class="slide" alt="Slide" id="slideImg"></div>
      <p class="vbar"><button data-a="prev">‹ Previous</button> Slide <span id="sn"></span> of ${d.n} <button data-a="next">Next ›</button>
        &nbsp;<a href="#" data-a="full">full screen</a> &nbsp;<a href="#" data-a="grid">all slides</a></p>
      <div class="grid hidden">${Array.from({ length: d.n }, (_, k) => `<a href="#" data-k="${k + 1}"><img loading="lazy" src="${src(k + 1)}" alt="Slide ${k + 1}"><span>${k + 1}</span></a>`).join("")}</div>`;
    const img = $("#slideImg", p), grid = $(".grid", p), viewer = $(".viewer", p);
    const go = k => {
      n = Math.max(1, Math.min(d.n, k)); img.src = src(n); $("#sn", p).textContent = n; store.set(key, n);
      if (n < d.n) { const pre = new Image(); pre.src = src(n + 1); }
    };
    p.querySelectorAll("[data-a]").forEach(b => b.onclick = e => {
      e.preventDefault();
      const a = b.dataset.a;
      if (a === "prev") go(n - 1);
      if (a === "next") go(n + 1);
      if (a === "grid") grid.classList.toggle("hidden");
      if (a === "full") { try { (document.fullscreenElement ? document.exitFullscreen() : viewer.requestFullscreen()).catch(() => { }); } catch (err) { } }
    });
    grid.querySelectorAll("[data-k]").forEach(b => b.onclick = e => { e.preventDefault(); go(+b.dataset.k); grid.classList.add("hidden"); });
    img.onclick = e => go(n + (e.offsetX < img.clientWidth / 3 ? -1 : 1));
    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = e => {
      if (!document.body.contains(img) || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === "ArrowRight") go(n + 1);
      if (e.key === "ArrowLeft") go(n - 1);
    };
    document.addEventListener("keydown", keyHandler);
    go(n);
  }

  // ---------- practice ----------
  // Interactive free-body diagram builder (Riley 12-08): pick a force, then click the direction it points.
  const FBD_DIRS = { 0: "right", 45: "up-right", 90: "up", 135: "up-left", 180: "left", 225: "down-left", 270: "down", 315: "down-right" };
  const fbdLbl = (pt, k) => `F<sub>${esc(pt.labels[k][1])}</sub>`;
  function fbdBuilder(pt) {
    return `<div class="fbdb" data-state="{}">
      <div class="fbdpal" role="group" aria-label="Forces">${pt.palette.map(k => `<button type="button" data-f="${k}">${fbdLbl(pt, k)}</button>`).join("")}</div>
      <div class="fbdrow"><svg viewBox="0 0 260 260" width="260" height="260" class="fbdsvg" role="img" aria-label="Your free-body diagram"></svg>
      <div class="fbdlist"></div></div></div>`;
  }
  function wireFbd(el) {
    const pt = prob_of(el), svg = el.querySelector("svg"), list = el.querySelector(".fbdlist");
    let sel = null;
    const state = () => JSON.parse(el.dataset.state);
    const draw = () => {
      const st = state(), cx = 130, cy = 130, R = 82, byDir = {};
      Object.entries(st).forEach(([k, a]) => (byDir[a] = byDir[a] || []).push(k));
      let body = `<defs><marker id="fah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker><marker id="fat" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>`;
      Object.keys(FBD_DIRS).forEach(a => {
        const r = a * Math.PI / 180, x = cx + 112 * Math.cos(r), y = cy - 112 * Math.sin(r);
        body += `<g class="fbdt${sel ? " on" : ""}" data-a="${a}" tabindex="${sel ? 0 : -1}" role="button" aria-label="Point ${FBD_DIRS[a]}"><circle cx="${x}" cy="${y}" r="15"/><line x1="${x - 8 * Math.cos(r)}" y1="${y + 8 * Math.sin(r)}" x2="${x + 8 * Math.cos(r)}" y2="${y - 8 * Math.sin(r)}" stroke-width="2" marker-end="url(#fat)"/></g>`;
      });
      Object.entries(byDir).forEach(([a, ks]) => ks.forEach((k, i) => {
        const r = a * Math.PI / 180, off = (i - (ks.length - 1) / 2) * 10, nx = -Math.sin(r) * off, ny = -Math.cos(r) * off;
        const x = cx + R * Math.cos(r) + nx, y = cy - R * Math.sin(r) + ny;
        body += `<line x1="${cx + nx}" y1="${cy + ny}" x2="${x}" y2="${y}" stroke="#000" stroke-width="2.2" marker-end="url(#fah)"/>` +
          `<text x="${cx + (R - 30) * Math.cos(r) + nx * 2.4 + (Math.abs(Math.sin(r)) > 0.9 ? 16 : 0)}" y="${cy - (R - 30) * Math.sin(r) + ny * 2.4 + (Math.abs(Math.cos(r)) > 0.9 ? -8 : 4)}" font-size="14" font-style="italic" text-anchor="middle">F<tspan baseline-shift="sub" font-size="10" font-style="normal">${pt.labels[k][1]}</tspan></text>`;
      }));
      body += `<circle cx="${cx}" cy="${cy}" r="6" fill="#000"/>`;
      svg.innerHTML = body;
      svg.querySelectorAll(".fbdt").forEach(g => { const go = () => { if (!sel) return; const s2 = state(); s2[sel] = +g.dataset.a; el.dataset.state = JSON.stringify(s2); sel = null; draw(); el.dispatchEvent(new Event("fbdchange", { bubbles: true })); };
        g.onclick = go; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }; });
      el.querySelectorAll(".fbdpal button").forEach(b => b.classList.toggle("sel", b.dataset.f === sel));
      list.innerHTML = Object.keys(st).length ? `<p class="small">Your forces</p><ul>${Object.entries(st).map(([k, a]) => `<li>${fbdLbl(pt, k)} ${FBD_DIRS[a]} <button type="button" class="x" data-x="${k}">remove</button></li>`).join("")}</ul>`
        : `<p class="small">${sel ? "Now click a direction around the dot." : "Pick a force."}</p>`;
      list.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { const s2 = state(); delete s2[b.dataset.x]; el.dataset.state = JSON.stringify(s2); draw(); el.dispatchEvent(new Event("fbdchange", { bubbles: true })); });
      if (sel && Object.keys(st).length) list.insertAdjacentHTML("afterbegin", `<p class="small">Now click a direction around the dot.</p>`);
    };
    el.querySelectorAll(".fbdpal button").forEach(b => b.onclick = () => { sel = sel === b.dataset.f ? null : b.dataset.f; draw(); });
    draw();
  }
  // Riley 12-08: capitalize practice names and problem titles (display only; examples.js keys stay as written)
  const SMALLW = new Set(["a", "an", "and", "or", "the", "of", "to", "at", "from", "with", "vs.", "into", "on", "for", "in", "by", "off"]);
  const titleCase = t => String(t).split(" ").map((w, i, a) => /^[xva]-t,?$/.test(w) || /^[b-zB-Z][?,.]?$/.test(w) || /[\/=_^]/.test(w) || (i && !a[i - 1].endsWith(":") && SMALLW.has(w.toLowerCase())) ? w
    : w.split("-").map(x => x.charAt(0).toUpperCase() + x.slice(1)).join("-")).join(" ");
  const PTYPE_GROUPS = [
    ["Splitting", ["splitComp"]],
    ["Units", ["metricConvert", "sciNotation"]],
    ["Algebra", ["solveFor", "solveSystem"]],
    ["Trig", ["trigSides", "trigAngle"]],
    ["Graphs", ["graphFit", "propReason"]],
    ["Motion", ["outBack", "speedUp", "meetCars", "reactionDistance"]],
    ["Motion Graphs", ["readGraph", "matchGraphs", "predictGraphs", "xtGraph", "vtGraph", "atGraph"]],
    ["Free Fall", ["dropped", "thrownDown", "tossUp", "tossCliff", "rockCliff"]],
    ["Vectors", ["scalarVector", "perpWalk", "graphicalAdd", "components", "nameDirection", "fromComponents", "addComponents", "multiLeg"]],
    ["Relative Velocity", ["relVelPerp", "crossTime", "relVelAngle"]],
    ["Horizontal Launch", ["horizLaunch", "horizBackward", "hitTarget", "marbleTable", "velFlight", "velFlightGeneral"]],
    ["Angled Launch", ["angledSplit", "angledLevel", "clearWall", "cliffAngled", "workBackward"]],
    ["Forces", ["drawFBD", "normalForce", "thirdLaw"]],
    ["Second Law", ["levelPull", "speedAfterPush", "angledPull", "elevator"]],
    ["Friction", ["staticKinetic"]],
    ["Ramps", ["rampFrictionless", "rampFriction", "rampPushConst"]],
    ["Connected Objects", ["cartHanger", "twoBlocks", "roughTable", "tableTrain", "rampHanger", "sledsRamp", "stackedBlocks"]],
    ["Ranking Task", ["rankU1", "rankU2", "rankU3"]],
    ["Concept Check", ["conceptU1", "conceptU2", "conceptU3"]],
    ["Derive an Expression", ["deriveHoriz", "deriveAngled", "derivePull", "deriveLift", "deriveRamp", "deriveCart"]],
    ["Proportional Reasoning", ["propU1", "propU2", "propU3"]],
  ];
  let prob_of = () => null, RID = 0;
  // Graph sketcher (Riley 12-08: draw predictions): v = points at each boundary time, a = one flat bar per piece.
  const SK = { W: 330, H: 210, ox: 40, top: 14, bot: 186, wpx: 250 };
  function sketchBuilder(pt) {
    const n = pt.kind === "v" ? pt.times.length : pt.times.length - 1;
    return `<span class="fb" aria-live="polite"></span><div class="skb" data-vals="${esc(JSON.stringify(Array(n).fill(0)))}"><svg viewBox="0 0 ${SK.W} ${SK.H}" width="${SK.W}" height="${SK.H}" role="application" aria-label="${esc(pt.ask)}: drag the points"></svg></div>`;
  }
  // Ranking tasks (Riley 12-10, layout B1): a picture card for each case, then a Greatest-to-Least line.
  // Drag a letter tile into a box (or tap a tile, then a box; tapping a tile alone fills the next empty box).
  // Tap "=" between two boxes to make them equal. Tap a filled box to send its letter back.
  function rankBuilder(pt, j) {
    const n = pt.cases.length, L = "ABCDEFGH";
    return `<div class="rkpics">${pt.cases.map((cs, i) => `<div class="rkpic"><span class="ltr2">${L[i]}</span>${pt.pics ? `<div class="rkimg">${pt.pics[i]}</div>` : ""}<div class="rkcap">${renderMath(cs)}</div></div>`).join("")}</div>
      <div class="rkline" data-n="${n}"><b>Greatest</b>${Array.from({ length: n }, (_, k) => `${k ? `<button type="button" class="rkeq" data-e="${k - 1}" aria-pressed="false" title="Tap if the boxes on each side are equal">=</button>` : ""}<span class="rkslot" data-s="${k}" tabindex="0" aria-label="Place ${k + 1}"></span>`).join("")}<b>Least</b></div>
      <p class="small">Drag each letter into a box (or tap a letter, then a box). Tap "=" between two boxes if they are equal.</p>
      <div class="rktiles">${pt.cases.map((_, i) => `<span class="rktile" draggable="true" data-l="${i}" tabindex="0">${L[i]}</span>`).join("")}</div>`;
  }
  function wireRank(el) {
    let held = null;
    const slots = [...el.querySelectorAll(".rkslot")], tiles = [...el.querySelectorAll(".rktile")];
    const changed = () => el.dispatchEvent(new Event("change", { bubbles: true }));
    const sync = () => { const used = new Set(slots.map(s => s.dataset.l).filter(x => x != null && x !== ""));
      tiles.forEach(t => { t.classList.toggle("used", used.has(t.dataset.l)); t.classList.toggle("held", held === t.dataset.l); }); };
    const place = (l, s) => { slots.forEach(x => { if (x.dataset.l === l) { x.dataset.l = ""; x.textContent = ""; x.classList.remove("f"); } });
      s.dataset.l = l; s.textContent = "ABCDEFGH"[+l]; s.classList.add("f"); held = null; sync(); changed(); };
    tiles.forEach(t => {
      t.addEventListener("dragstart", e => { e.dataTransfer.setData("text/plain", t.dataset.l); });
      t.addEventListener("click", () => { if (t.classList.contains("used")) return; if (held === t.dataset.l) { const s = slots.find(x => !x.dataset.l); if (s) place(t.dataset.l, s); return; } held = t.dataset.l; sync(); });
      t.addEventListener("dblclick", () => { const s = slots.find(x => !x.dataset.l); if (s && !t.classList.contains("used")) place(t.dataset.l, s); });
    });
    slots.forEach(s => {
      s.addEventListener("dragover", e => e.preventDefault());
      s.addEventListener("drop", e => { e.preventDefault(); const l = e.dataTransfer.getData("text/plain"); if (l !== "") place(l, s); });
      s.addEventListener("click", () => { if (held != null) return place(held, s); if (s.dataset.l) { s.dataset.l = ""; s.textContent = ""; s.classList.remove("f"); sync(); changed(); } });
    });
    el.querySelectorAll(".rkeq").forEach(b => b.addEventListener("click", () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); b.classList.toggle("on", on); changed(); }));
  }
  // ranks from the line: [rank of A, rank of B, ...] (0 = not placed)
  function rankRead(el) {
    const slots = [...el.querySelectorAll(".rkslot")], eq = [...el.querySelectorAll(".rkeq")].map(b => b.classList.contains("on"));
    const out = Array(slots.length).fill(0); let r = 0;
    slots.forEach((s, k) => { r = k && eq[k - 1] ? r : k + 1; if (s.dataset.l) out[+s.dataset.l] = r; });
    return out;
  }
  // Riley 12-08: derive problems = type the expression. Riley 12-09 picked the math box (js/mathbox.js): it typesets
  // fractions, powers and roots as you type. Buttons = this problem's symbols, then the structures (sin/cos only with an angle).
  function exprBuilder(pt, j) {
    const angle = pt.vars.some(v => v.n === "θ");
    const keys = [...pt.vars.map(v => [v.n, v.tex, ""]), ["frac", "\\tfrac{\\square}{\\square}", "Fraction", "xs"], ["sqrt", "\\sqrt{\\square}", "Square root"], ["sq", "\\square^2", "Squared"], ["(", "(\\enspace)", "Parentheses"],
      ...(angle ? [["sin", "\\sin", "sine", "xs"], ["cos", "\\cos", "cosine"]] : [])];
    return `<div class="xwrap"><div class="xrow"><div class="xbox" id="ans-${j}"></div></div>
      <div class="xbar">${keys.map(([ins, t, lbl, cls]) => `<button type="button" class="xk${cls ? " " + cls : ""}" data-ins="${esc(ins)}"${lbl ? ` aria-label="${lbl}"` : ""}>${renderMath("$" + t + "$")}</button>`).join("")}</div>
      <details class="xhelp"><summary>Type like a calculator: <kbd>/</kbd> makes a fraction, <kbd>^</kbd> a power, <kbd>_</kbd> a subscript. <kbd>→</kbd> or <kbd>Tab</kbd> moves out. <span class="more">More tips</span></summary>
        <ul><li>Type <code>sqrt</code> for a square root${angle ? ", <code>theta</code> for θ, <code>mu</code> for μ, and <code>sin</code> or <code>cos</code> for trig" : ""}.</li><li>Click anywhere in the box to move the cursor. <kbd>↑</kbd> and <kbd>↓</kbd> jump between the top and bottom of a fraction.</li><li>Backspace at the start of a box removes the box and keeps what was inside.</li><li>Any correct algebraic form counts.</li></ul></details></div>`;
  }
  function wireExpr(el, pt, onEnter) {
    const mb = MATHBOX.create(el.querySelector(".xbox"), { prefix: pt.sym, label: pt.ask.replace(/\$/g, ""), onEnter });
    el._mb = mb;
    el.querySelectorAll(".xk").forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => mb.insert(b.dataset.ins); });
  }
  function wireSketch(el) {
    const pt = prob_of(el), svg = el.querySelector("svg"), [lo, hi] = pt.yr, T = pt.times[pt.times.length - 1];
    const X = tt => SK.ox + tt / T * SK.wpx, Y = v => SK.top + (hi - v) / (hi - lo) * (SK.bot - SK.top);
    const vals = () => JSON.parse(el.dataset.vals), hx = i => pt.kind === "v" ? X(pt.times[i]) : (X(pt.times[i]) + X(pt.times[i + 1])) / 2;
    let drag = -1, focus = -1;
    const draw = () => {
      const v = vals(); let b = "";
      for (let y = lo; y <= hi + 1e-9; y += pt.step) if (!pt.shape || Math.abs(y) < 1e-9) b += `<line x1="${SK.ox}" y1="${Y(y)}" x2="${SK.ox + SK.wpx}" y2="${Y(y)}" stroke="${y === 0 ? "#000" : "#e3e3e3"}" stroke-width="${y === 0 ? 1.4 : 1}"/>` + (!pt.shape && Math.abs(y % (pt.step * 2)) < 1e-9 ? `<text x="${SK.ox - 5}" y="${Y(y) + 4}" text-anchor="end" font-size="10">${y}</text>` : "");
      pt.times.forEach(tt => { b += `<line x1="${X(tt)}" y1="${SK.top}" x2="${X(tt)}" y2="${SK.bot}" stroke="#ccc" stroke-dasharray="3 3"/>${pt.shape ? "" : `<text x="${X(tt)}" y="${Y(0) + 13}" text-anchor="middle" font-size="10">${tt}</text>`}`; });
      b += `<line x1="${SK.ox}" y1="${SK.top}" x2="${SK.ox}" y2="${SK.bot}" stroke="#000"/><text x="${SK.ox + 4}" y="${SK.top - 2 + 10}" font-size="10">${esc(pt.ylab)}</text><text x="${SK.ox + SK.wpx + 4}" y="${Y(0) + 4}" text-anchor="start" font-size="10">t (s)</text>`;
      const line = pt.kind === "v" ? pt.times.map((tt, i) => `${X(tt)},${Y(v[i])}`).join(" ") : v.map((a, i) => `${X(pt.times[i])},${Y(a)} ${X(pt.times[i + 1])},${Y(a)}`).join(" ");
      b += `<polyline points="${line}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;
      v.forEach((a, i) => { b += `<circle class="skh${focus === i ? " f" : ""}" data-i="${i}" cx="${hx(i)}" cy="${Y(a)}" r="8" tabindex="0" role="slider" aria-valuenow="${a}" aria-label="${pt.kind === "v" ? `velocity at ${pt.times[i]} s` : `acceleration, piece ${"ABC"[i]}`}"/>`; });
      svg.innerHTML = b;
      svg.querySelectorAll(".skh").forEach(c => c.onkeydown = e => {
        const i = +c.dataset.i, d = e.key === "ArrowUp" ? pt.step : e.key === "ArrowDown" ? -pt.step : 0; if (!d) return; e.preventDefault();
        set(i, vals()[i] + d); focus = i; draw(); svg.querySelector(`.skh[data-i="${i}"]`).focus();
      });
    };
    const set = (i, y) => { const v = vals(); v[i] = Math.max(lo, Math.min(hi, Math.round(y / pt.step) * pt.step)); el.dataset.vals = JSON.stringify(v); el.dataset.touched = "1"; };
    const pos = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * SK.W / r.width, (e.clientY - r.top) * SK.H / r.height]; };
    const yv = py => hi - (py - SK.top) / (SK.bot - SK.top) * (hi - lo);
    svg.addEventListener("pointerdown", e => { const [px, py] = pos(e); const v = vals(); let best = 0; v.forEach((_, i) => { if (Math.abs(hx(i) - px) < Math.abs(hx(best) - px)) best = i; }); drag = best; svg.setPointerCapture(e.pointerId); set(drag, yv(py)); draw(); e.preventDefault(); });
    svg.addEventListener("pointermove", e => { if (drag < 0) return; set(drag, yv(pos(e)[1])); draw(); });
    svg.addEventListener("pointerup", () => { drag = -1; });
    draw();
  }
  // Motion simulation: a cart on a track, with a dot left every half second.
  function animBlock(a) {
    return `<div class="anim"><svg viewBox="0 0 560 92" width="560" height="92" role="img" aria-label="Cart on a track"></svg>
      <p class="btns"><button type="button" data-play>Play</button> <span class="small" data-clock>t = 0.0 s</span></p></div>`;
  }
  function wireAnim(el, a) {
    const svg = el.querySelector("svg"), L = 30, R = 530, X = x => L + (x - a.lo) / (a.hi - a.lo) * (R - L);
    let dots = [], raf = 0;
    const draw = tt => {
      const x = a.xAt(tt); let b = `<line x1="${L - 10}" y1="62" x2="${R + 10}" y2="62" stroke="#555" stroke-width="2"/>`;
      if (!a.noScale) { for (let v = a.lo; v <= a.hi; v += 2) b += `<line x1="${X(v)}" y1="62" x2="${X(v)}" y2="68" stroke="#555"/><text x="${X(v)}" y="82" text-anchor="middle" font-size="11">${v}</text>`;
        b += `<text x="${R + 10}" y="56" text-anchor="end" font-size="11">x (m)</text>`; } else b += `<line x1="${R - 60}" y1="78" x2="${R}" y2="78" stroke="#555" stroke-width="1.5"/><path d="M${R},78 l-7,-4 v8 z" fill="#555"/><text x="${R - 66}" y="82" text-anchor="end" font-size="11">forward (+)</text>`;
      b += dots.map(d => `<circle cx="${X(d)}" cy="52" r="3.2" fill="#a23b16"/>`).join("");
      b += `<g transform="translate(${X(x) - 16},24)"><rect width="32" height="20" rx="3" fill="var(--acc)"/><circle cx="8" cy="22" r="4" fill="#333"/><circle cx="24" cy="22" r="4" fill="#333"/></g>`;
      svg.innerHTML = b; el.querySelector("[data-clock]").textContent = `t = ${tt.toFixed(1)} s`;
    };
    el.querySelector("[data-play]").onclick = () => {
      cancelAnimationFrame(raf); dots = []; const t0 = performance.now(); let next = 0;
      const step = now => { const tt = Math.min((now - t0) / 1000, a.T); while (next <= tt + 1e-9) { dots.push(a.xAt(next)); next += 0.5; } draw(tt); if (tt < a.T && document.body.contains(el)) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    draw(0);
  }
  function practicePanel(p, it, c) {
    const types = it.practice.filter(k => PRACTICE[k]);
    const statsKey = `stats:${c.id}-${itemId(it)}`;
    let type = types.includes(pendingType) ? pendingType : types[0], prob = null;
    let mixing = !!it.mix && !types.includes(pendingType), shown = type;   // shown = the type on screen (differs from type while mixing)
    // Riley 12-09 upgrades: step-by-step mode (prob.stepwise), fixed sets (it.seq: Test Prep, Spiral Skills) with a summary,
    // and a completion code for Mr. Jantz (teacher view). log = this visit's problems, for the summary and the code.
    let stepOn = !!store.get("stepmode", false), si = 0, cur = null;
    const seq = it.seq || null, log = [], t0 = Date.now();
    // Riley 12-10: Test Prep works like a test: move between questions, flag some, Submit at the end.
    const test = it.test && seq ? { qs: [], i: 0, done: false } : null;
    let pbox = null;
    const B = () => pbox || $("#prob", p);
    p.innerHTML = `<div class="pwrap"><div class="pmain"><p class="ptypes"></p><div id="prob"></div></div><aside class="pside"><div class="tsumside"></div><div id="ptools"></div></aside></div>`;
    const header = () => {
      const s = store.get(statsKey, { right: 0, tried: 0 });
      // Riley 12-08: the type list was clunky when long -> grouped buttons, one labeled row per topic.
      const lnk = (k, g) => { const nm = g && PRACTICE[k].name.toLowerCase().startsWith(g.toLowerCase() + ": ") ? PRACTICE[k].name.slice(g.length + 2).replace(/^./, ch => ch.toUpperCase()) : PRACTICE[k].name;
        return k === type && !mixing ? `<li><b aria-current="true">${esc(nm)}</b></li>` : `<li><a href="#" data-k="${k}">${esc(nm)}</a></li>`; };
      const groups = PTYPE_GROUPS.map(([g, ks]) => [g, types.filter(k => ks.includes(k))]).filter(([, ks]) => ks.length);
      const rest = types.filter(k => !PTYPE_GROUPS.some(([, ks]) => ks.includes(k)));
      if (rest.length) groups.push(["More", rest]);
      // Riley 12-08: grouped buttons were too clunky -> plain links sorted into one column per topic.
      // Riley 12-10: no problem-type menu on practice pages ("they aren't likely to click on that"); types are picked on the section page / Online Practice.
      const stepT = prob && prob.stepwise ? `<p class="ptstep"><label><input type="checkbox" id="stepTog"${stepOn ? " checked" : ""}> <b>Step by step</b></label> <span class="small">one step at a time; each step opens once the one before it is right</span></p>` : "";
      if (test) { testHeader(); return; }
      if (seq) {
        $(".ptypes", p).innerHTML = `<p class="ptmix"><b>${esc(it.setTitle)}</b> · Problem ${Math.min(si, seq.length)} of ${seq.length}</p>${stepT}`;
        const pt0 = $("#ptools"); if (pt0) pt0.innerHTML = cur ? toolsBox(c, shown, prob && prob.title) : "";
        wireStep(); return;
      }
      $(".ptypes", p).innerHTML = `${it.mix && !mixing ? `<p class="ptmix"><a href="#" data-k="mix">Back to the mix</a></p>` : ""}
        <span class="small">${s.tried ? `Score so far: ${s.right} of ${s.tried} <a href="#" id="resetStats">reset</a>` : ""}${SHOW_CODES && log.some(x => x.n) ? ` · <a href="#" id="getCode">Done? Get a completion code</a>` : ""}</span>${stepT}`;
      wireStep();
      const gc = $("#getCode", p); if (gc) gc.onclick = e => { e.preventDefault(); codeCard($("#prob", p), it.setTitle || it.title); };
      const pt = $("#ptools"); if (pt) pt.innerHTML = toolsBox(c, shown, prob && prob.title);
      p.querySelectorAll(".ptypes [data-k]").forEach(a => a.onclick = e => { e.preventDefault();
        if (a.dataset.k === "mix") { mixing = true; history.replaceState(null, "", location.hash.replace(/\.[^.]*$/, "")); fresh(); return; }
        mixing = false; type = a.dataset.k; history.replaceState(null, "", location.hash.replace(/\.[^.]*$|$/, "." + type)); fresh(); });
      const r = $("#resetStats", p); if (r) r.onclick = e => { e.preventDefault(); store.set(statsKey, { right: 0, tried: 0 }); header(); };
    };
    function wireStep() {
      const tg = $("#stepTog", p); if (!tg) return;
      tg.onchange = () => { stepOn = tg.checked; store.set("stepmode", stepOn); cur.first = 0; render(); };
    }
    const bump = ok => { if (window.PROG) PROG.add(shown, ok);   // Riley 12-30: progress on the practice lists
      const s = store.get(statsKey, { right: 0, tried: 0 }); s.tried++; if (ok) s.right++; store.set(statsKey, s); header(); };
    function fresh(same) {
      if (test) return startTest();
      if (cur) p.dispatchEvent(new CustomEvent("pleave"));   // the optional timer logs the problem that is ending
      if (seq) { if (si >= seq.length) return summary(); shown = seq[si++]; }
      else if (mixing && same === true) { /* Riley 12-10: a new version of the same kind of problem */ }
      else if (mixing) { const pool = types.length > 1 ? types.filter(k => k !== shown) : types; shown = pool[Math.floor(Math.random() * pool.length)]; } else shown = type;
      prob = HINTS.auto(PRACTICE[shown].gen);
      prob.base = prob.parts;
      cur = { k: shown, first: 0, n: 0 }; log.push(cur);
      render();
      p.dispatchEvent(new CustomEvent("pnew", { detail: { k: shown, i: seq ? si : 0, n: seq ? seq.length : 0 } }));   // the optional timer (js/timer.js) starts a new station
    }
    function render() {
      const rid = ++RID;
      prob.parts = stepOn && prob.stepwise && !test ? prob.stepwise : prob.base;
      cur.n = prob.parts.length;
      const steps = stepOn && prob.stepwise && !test;
      const partChk = !!(prob.lab && !test);   // Riley 12-14: lab practice shows every part at once, each with its own Check
      prob_of = el => prob.parts[+el.closest(".part").dataset.j];
      header();
      const box = B(), lbls = partLbls(prob.parts);
      box.innerHTML = `
        <div class="prob">
          ${prob.diagram ? `<div class="pstem"><p><b>${esc(titleCase(prob.title))}${/[?!]$/.test(prob.title) ? "" : "."}</b> ${renderMath(prob.intro)}</p><div class="pdiag">${prob.diagram}</div></div>` : `<p><b>${esc(titleCase(prob.title))}${/[?!]$/.test(prob.title) ? "" : "."}</b> ${renderMath(prob.intro)}</p>`}
          ${varsTable(prob.vars)}
          ${prob.anim ? animBlock(prob.anim) : ""}
          ${prob.lab && window.LABSIM ? (prob.lab.trials ? LABSIM.html(prob.lab) : LABSIM.demoHtml(prob.lab)) : ""}
          ${prob.parts.map((pt, j) => `${pt.labCheck && window.LABSIM ? LABSIM.checkHtml(prob.lab) : ""}${pt.sec ? `<p class="lsec">${esc(pt.sec)}</p>` : ""}${steps && pt.step ? `<p class="stepl${j ? " locked" : ""}" data-sj="${j}">${esc(pt.step)}</p>` : ""}<div class="part${pt.type === "num" || pt.type === "expr" || pt.type === "rank" ? "" : " mc"}${pt.join ? " pjoin" : ""}${steps && j ? " locked" : ""}" data-j="${j}">${lbls[j]} ${/\$/.test(pt.ask) ? renderMath(esc(pt.ask)) : esc(pt.ask)}${/[?]$/.test(pt.ask) ? "" : ":"}${pt.tip ? `<span class="ptip">${renderMath(esc(pt.tip))}</span>` : ""}
            ${pt.type === "rank" ? `<span class="fb" aria-live="polite"></span>${rankBuilder(pt, j)}` : pt.type === "expr" ? exprBuilder(pt, `${rid}-${j}`) : pt.type === "fbd" ? fbdBuilder(pt) : pt.type === "num"
              ? `<span class="nowrap">${renderMath("$" + pt.sym + " =$")} <input type="text" inputmode="decimal" autocomplete="off" id="ans-${rid}-${j}" aria-label="${esc(pt.ask)}"> ${renderMath(pt.unit ? "$" + pt.unit.replace(/^\\text\{ /, "\\text{") + "$" : "")}${pt.dirs ? ` <select class="pdir" aria-label="Direction"><option value="">pick a direction</option>${pt.dirs.map((d, k) => `<option value="${k}">${esc(d[0])}</option>`).join("")}</select>` : ""}</span>`
              : pt.type === "sketch" ? sketchBuilder(pt)
              : `<span class="fb" aria-live="polite"></span><div class="opts${pt.graphs ? " graphs" : pt.options.every(o => o.length <= 14) ? " row" : pt.options.length >= 5 ? " cols" : ""}">${pt.options.map((o, k) => `<label class="opt"><input type="radio" name="c${rid}-${j}" value="${k}"><span class="ltr">${"ABCDEFGH"[k]}</span><span>${pt.graphs ? o : pt.math ? renderMath(o) : /\$/.test(o) ? renderMath(esc(o)) : esc(o)}</span></label>`).join("")}</div>`}
            ${partChk && (pt.type === "num" || pt.type === "expr") ? `<span class="pbar"><button type="button" class="pb1 pchk" data-pc="${j}">Check</button></span>` : ""}${pt.type !== "choice" && pt.type !== "rank" ? `<span class="fb" aria-live="polite"></span>` : ""}</div>`).join("")}
          ${prob.lab && window.LABSIM && !prob.parts.some(pt => pt.labCheck) ? LABSIM.checkHtml(prob.lab) : ""}
          <p class="btns pbtns">${partChk ? "" : `<button class="pb1" data-a="check">Check</button> <button class="pb2" data-a="sol">Show solution</button>`}<span class="pbgap"></span>${mixing && !seq ? `<button class="pb2" data-a="same">↻ Same type, new scenario</button> ` : ""}<button class="pb3" data-a="new">${seq ? (si >= seq.length ? "Finish" : "Next problem ›") : mixing ? "Next problem ›" : "↻ New problem"}</button></p>
          <div class="sol hidden"></div>
        </div>`;
      const partOf = el => partChk && el.closest(".part") ? +el.closest(".part").dataset.j : undefined;   // lab practice: Enter checks that part
      box.querySelectorAll("input[type=text]:not(.lin):not(.lcell)").forEach(inp => inp.addEventListener("keydown", e => { if (e.key === "Enter") check(partOf(inp)); }));
      // Riley 12-10: ranking tasks wait for Check (ranking + Why? marked together); other choices mark right away
      const waitCheck = prob.parts.some(pt => pt.type === "rank") || !!(test && it.go);   // Riley 12-10: Extended Response marks nothing until Check
      box.querySelectorAll("input[type=radio]").forEach(r => r.addEventListener("change", () => { const pr = r.closest(".part"); if (!waitCheck) return check(+pr.dataset.j); pr.querySelectorAll(".opt").forEach(l => l.classList.remove("right", "wrong")); const fb = pr.querySelector(".fb"); fb.textContent = ""; fb.className = "fb"; }));
      // Riley 12-10: the ranking gets its own ✓/✗ as soon as every box is filled (and again after any change)
      box.querySelectorAll(".part").forEach(el => { if (el.querySelector(".rkline")) { wireRank(el); el.addEventListener("change", e => { if (e.target === el) { const fb = el.querySelector(".fb"); fb.textContent = ""; fb.className = "fb"; el.querySelector(".rkline").classList.remove("right", "wrong"); } }); } });
      box.querySelectorAll(".fbdb").forEach(el => { wireFbd(el); el.addEventListener("fbdchange", () => { if (!(test && it.go)) check(+el.closest(".part").dataset.j, true); }); });
      box.querySelectorAll(".skb").forEach(wireSketch);
      box.querySelectorAll(".xwrap").forEach(el => wireExpr(el, prob.parts[+el.closest(".part").dataset.j], () => check(partOf(el))));
      box.querySelectorAll(".part .xwrap ~ .pbar").forEach(p => p.parentNode.querySelector(".xrow").append(p));   // Riley 12-14: a derive box's Check sits right beside the box
      box.querySelectorAll(".pchk").forEach(b => b.onclick = () => check(+b.dataset.pc));
      if (prob.anim) wireAnim(box.querySelector(".anim"), prob.anim);
      if (prob.lab && window.LABSIM) {   // Riley 12-13: virtual data collection (js/labsim.js), one step at a time
        Object.assign(prob.lab, { demoed: false, got: false, ran: false, onState: () => B().querySelectorAll(".pstepsol:not(.hidden)").forEach(d => d._fill && d._fill()) });
        LABSIM.wire(box.querySelector(".prob"), prob.lab);
      }
      const ckB = box.querySelector('[data-a="check"]'); if (ckB) ckB.onclick = check;
      box.querySelector('[data-a="new"]').onclick = () => fresh();
      const sm = box.querySelector('[data-a="same"]'); if (sm) sm.onclick = () => fresh(true);
      const solB = box.querySelector('[data-a="sol"]'); if (solB) solB.onclick = e => {
        const s = box.querySelector(".prob > .sol");
        const sw = box.querySelector(".lsolw");
        if (prob.lab && prob.lab.ready && !prob.lab.ready() && s.classList.contains("hidden")) {
          const m = prob.lab.warn();
          if (m) { const w = sw || Object.assign(document.createElement("span"), { className: "lwarn lsolw" }); w.textContent = m; if (!sw) e.target.after(w); }
          return;
        }
        // Riley 12-13 (lab practice): the solution shows only the parts the student has checked so far
        const show = solParts();
        if (!show.length && s.classList.contains("hidden")) {
          const w = sw || Object.assign(document.createElement("span"), { className: "lwarn lsolw" }); w.textContent = "Check a part first. The solution shows the parts you have checked."; if (!sw) e.target.after(w);
          return;
        }
        if (sw) sw.remove();
        if (s.classList.toggle("hidden")) { e.target.textContent = "Show solution"; return; }
        e.target.textContent = "Hide solution";
        // Riley 12-18 ("what's the point of this tab?"): a choice/FBD/ranking/direction answer goes in its own part's dropdown;
        // only parts with no dropdown of their own (a problem with no part headings) keep the plain "Answers:" line
        const odd = (pt, j) => show.includes(j) && !((pt.type === "num" && !pt.dirs) || pt.type === "expr");
        const ansOf = (pt, sh) => { const q = (sep = ":") => sh ? "" : `${esc(pt.ask)}${sep} `; return pt.type === "rank" ? `${q()}${pt.order}` : pt.type === "expr" ? renderMath(`$${pt.sym} = ${pt.tex}$`) : pt.type === "num" && pt.dirs ? renderMath(`$${pt.sym} = $`) + " " + pt.dirs.filter(e => e[1] != null).map(e => `${PRACTICE_UTIL.sf(e[1])}° ${esc(e[0])}`).join(" or ") : pt.type === "num" ? renderMath(`$${pt.sym} = ${PRACTICE_UTIL.sf(pt.value)}${pt.unit}$`) : pt.type === "sketch" && pt.shape ? `${q()}see the graphs above` : pt.type === "sketch" ? `${q()}${pt.kind === "v" ? pt.times.map((tt, i) => `${pt.ans[i]} m/s at ${tt} s`).join(", ") : pt.ans.map((a, i) => `${a} m/s² from ${pt.times[i]} to ${pt.times[i + 1]} s`).join(", ")}` : pt.graphs ? `${q("")}${"ABCD"[pt.answer]}` : pt.type === "fbd" ? `${q()}${Object.entries(pt.forces).map(([k, a]) => `${fbdLbl(pt, k)} ${FBD_DIRS[a]}`).join(", ")}` : `${q(/\?$/.test(pt.ask) ? "" : ":")}${renderMath(esc(pt.options[pt.answer]))}`; };
        const covered = new Set();
        const steps = solSteps(show, { ans: j => odd(prob.parts[j], j) ? ansOf(prob.parts[j], true) : "", covered });
        const rest = prob.parts.filter((pt, j) => odd(pt, j) && !covered.has(j));
        s.innerHTML = steps.map(st => `<div class="step">${renderMath(st)}</div>`).join("") +
          (rest.length ? `<p><b>Answers:</b> ${rest.map(pt => ansOf(pt)).join("; ")}</p>` : "");
      };
    }
    // Riley 12-14 (lab practice): every part shows at once with its own Check; its own Show solution appears after two
    // tries, or once it's right. The solution is that part's slice of the worked solution (part (a)'s includes the setup).
    // Riley 12-13: "If you've only submitted through part b, you should only see those solutions."
    function solParts() {
      const js = prob.parts.map((pt, j) => j);
      if (!prob.lab || test) return js;
      return js.filter(j => { const r = B().querySelector(`.part[data-j="${j}"]`); return r && r.dataset.t; });
    }
    function solSteps(show, more = {}) {   // the setup before part (a), then each checked part's slice of the worked solution
      // Riley 12-18 "use that approach everywhere": Setup and each part in their own closed dropdowns
      const all = window.SOL ? window.SOL.layout(prob, { flat: show.length !== prob.parts.length, dd: true, ...more }) : prob.steps;
      if (show.length === prob.parts.length) return all;
      let at = null;
      return all.filter(st => { const js = window.SOL.pj(st); if (js) at = js; return at === null ? show.length > 0 : at.some(j => show.includes(j)); });
    }
    function stepHelp(row, j) {
      if (row.querySelector(".pstepb")) return;
      const b = document.createElement("button"), d = document.createElement("div");
      b.type = "button"; b.className = "pb2 pstepb"; b.textContent = "Show solution"; d.className = "sol pstepsol hidden";   // .sol: the same key layout as the full solution
      d._fill = () => {   // rebuilt each time it opens, and when the student's data changes, since it uses their numbers
        const all = window.SOL ? window.SOL.layout(prob, { flat: true }) : prob.steps, marks = all.map(st => window.SOL.pj(st));
        const k = marks.findIndex(js => js && js.includes(j)), k0 = marks.findIndex(Boolean);
        let e = marks.findIndex((js, i) => i > k && js); if (e < 0) e = all.length;
        // the setup table (Set up, Split, Plan) goes with the first lettered part, not with an average or a stretch before it
        const first = prob.parts.findIndex(pt => !pt.plain), setup = k >= 0 && marks[k].includes(first) ? all.slice(0, k0) : [];
        d.innerHTML = (k < 0 ? [] : [...setup, ...all.slice(k, e)]).map(st => `<div class="step">${renderMath(st)}</div>`).join("");
      };
      b.onclick = () => {
        if (d.classList.toggle("hidden")) { b.textContent = "Show solution"; return; }
        b.textContent = "Hide solution"; d._fill();
      };
      const bar = row.querySelector(".pbar");
      if (bar) bar.append(b); else row.append(b);
      row.append(d);
    }
    function check(only, auto) {   // auto: a free-body diagram just changed; mark it only once it is right (Riley 12-10)
      if (test && !test.done && !it.go) return;   // Test mode: nothing is marked until Submit (Extended Response checks as you go, Riley 12-10)
      const one = typeof only === "number", partMsg = m => { const f = one && B().querySelector(`.part[data-j="${only}"] .fb`); if (f && m) { f.className = "fb no"; f.textContent = m; } };
      if (prob.lab && !test && !prob.lab.demoed && prob.lab.warn) { partMsg(prob.lab.warn(one)); return; }   // lab practice starts with the demo run
      // lab practice: every step uses the student's own data (js/labsim.js), so nothing is checked before the data
      const labWait = !!(prob.lab && prob.lab.ready && !prob.lab.ready());
      if (labWait && !prob.parts.some(pt => pt.preData)) { partMsg(prob.lab.warn(one)); return; }
      const box = B();
      prob.parts.forEach((pt, j) => {
        if (typeof only === "number" && only !== j) return;
        if (labWait && !pt.preData) return;
        const row = box.querySelector(`.part[data-j="${j}"]`), fb = row.querySelector(".fb");
        let ok = null, msg = "", okMsg = "✓ Correct";
        // lab practice: a wrong step gets the likely mistake (traps) or a guiding hint that gets more specific on the next miss
        const labStep = !!(prob.lab && !test);
        const sig = !labStep ? "" : (() => { try { return pt.type === "expr" ? row.querySelector(".xwrap")._mb.text() : pt.type === "num" ? row.querySelector("input").value.trim() + (pt.dirs ? "|" + row.querySelector(".pdir").value : "") : String((row.querySelector("input:checked") || {}).value); } catch (err) { return ""; } })();
        const again = labStep && sig === row.dataset.last, nMiss = +(row.dataset.miss || 0);
        const guide = () => labStep && pt.guide ? pt.guide[Math.min(again ? Math.max(nMiss - 1, 0) : nMiss, pt.guide.length - 1)] : "";
        if (pt.type === "sketch") {
          if (typeof only === "number") return;
          const el = row.querySelector(".skb"), got = JSON.parse(el.dataset.vals);
          if (!el.dataset.touched) { fb.textContent = ""; fb.className = "fb"; return; }
          const sg = v => Math.abs(v) < 1e-9 ? 0 : Math.sign(v), want = pt.ans, n = pt.times.length - 1;
          let bad = -1;
          if (pt.kind === "v") {
            const ty = (a, b) => a === b ? 0 : Math.abs(b) > Math.abs(a) ? 1 : -1;
            for (let k = 0; k < n && bad < 0; k++) if (sg(got[k]) !== sg(want[k]) || sg(got[k + 1]) !== sg(want[k + 1]) || ty(got[k], got[k + 1]) !== ty(want[k], want[k + 1])) bad = k;
          } else for (let k = 0; k < n && bad < 0; k++) if (sg(got[k]) !== sg(want[k])) bad = k;
          const exact = got.every((v, i) => Math.abs(v - want[i]) < 1e-6);
          ok = bad < 0;
          msg = `Piece ${"ABC"[bad]}${pt.shape ? ` (the ${["first", "second", "third"][bad]} part)` : ` (${pt.times[bad]} to ${pt.times[bad + 1]} s)`} isn't right yet. ${pt.kind === "v" ? "Is it moving forward or backward, and is the speed changing?" : "Is the velocity increasing, decreasing or steady?"}`;
          el.classList.toggle("done", ok);
          if (ok) { fb.className = "fb ok"; fb.textContent = pt.shape ? "✓ Correct" : exact ? "✓ Correct, values too" : "✓ Correct shape. Check the values in the solution."; if (row.dataset.done !== "1") { bump(true); row.dataset.done = "1"; } return; }
        } else if (pt.type === "fbd") {
          if (typeof only === "number" && !auto) return;
          const got = JSON.parse(row.querySelector(".fbdb").dataset.state || "{}"), want = pt.forces;
          if (!Object.keys(got).length) { fb.textContent = ""; fb.className = "fb"; return; }
          const extra = Object.keys(got).filter(k => !(k in want)), missing = Object.keys(want).filter(k => !(k in got)), wrong = Object.keys(want).filter(k => k in got && got[k] !== want[k]);
          ok = !extra.length && !missing.length && !wrong.length;
          msg = extra.length ? `${fbdLbl(pt, extra[0])} is not acting here. Every force needs something that exerts it.`
            : missing.length ? `Something is missing. Check gravity and everything touching the object.`
            : wrong.length ? `Check the direction of ${fbdLbl(pt, wrong[0])}.` : "";
          row.querySelector(".fbdb").classList.toggle("done", ok);
          if (auto && !ok) { fb.textContent = ""; fb.className = "fb"; return; }
        } else if (pt.type === "rank") {
          const got = rankRead(row);
          row.querySelector(".rkline").classList.remove("right", "wrong");
          if (got.some(v => !v)) { if (typeof only === "number") { fb.textContent = ""; fb.className = "fb"; return; } ok = false; msg = "Put every letter in a box."; }
          else { ok = got.every((v, i) => v === pt.rank[i]); const tieWrong = got.some((v, i) => got.some((w, k) => k !== i && (w === v) !== (pt.rank[k] === pt.rank[i])));
            msg = tieWrong ? "Not quite. Check which cases are equal." : "Not quite. Check your order.";
            row.querySelector(".rkline").classList.add(ok ? "right" : "wrong"); }
        } else if (pt.type === "expr") {
          const mb = row.querySelector(".xwrap")._mb;
          if (mb.empty()) { fb.textContent = ""; fb.className = "fb"; return; }
          if (mb.hasHole()) { ok = false; msg = "Fill in the empty box first."; }
          else try { const ast = EXPR.parse(mb.text(), pt.vars), r = EXPR.check(ast, pt); ok = r === "ok";
            msg = r === "sign" ? "Close: check your signs." : HINTS.expr(ast, pt) || EXPR.units(ast, pt) || guide() || pt.hint || "Not quite. Check your algebra."; }
          catch (err) { ok = false; msg = err.message; }
          row.querySelector(".mbox").classList.toggle("right", !!ok);
        } else if (pt.type === "num") {
          const raw = row.querySelector("input").value.trim().replace(/[−–]/g, "-").replace(/,/g, "").replace(/\s/g, "");
          if (!raw) { fb.textContent = ""; fb.className = "fb"; return; }
          const x = parseFloat(raw);
          if (isNaN(x)) { ok = false; msg = "Enter a number."; }
          else {
            // Riley 12-08: sig figs never count. Any answer that rounds the right value to the digits typed (2+) is right.
            const dig = Math.max(2, raw.replace(/^[-+]/, "").replace(/e.*$/i, "").replace(".", "").replace(/^0+/, "").length);
            const place = x ? Math.pow(10, Math.floor(Math.log10(Math.abs(x))) - dig + 1) : 0;
            const tol = Math.max(Math.abs(pt.value) * (pt.tol || 0.02), pt.abs || 0.005, 0.51 * place);
            ok = Math.abs(x - pt.value) <= tol;
            // lab practice: a value worked from the student's own accepted answer in an earlier part also counts (physics check 12-14)
            if (!ok && pt.from) {
              const src = box.querySelector(`.part[data-j="${pt.from.j}"]`), inp = src && src.dataset.ok === "1" && src.querySelector("input[type=text]");
              const y = inp ? parseFloat(inp.value.trim().replace(/[−–]/g, "-").replace(/,/g, "")) : NaN, alt = isFinite(y) && y > 0 ? pt.from.f(y) : NaN;
              if (isFinite(alt)) ok = Math.abs(x - alt) <= Math.max(Math.abs(alt) * (pt.tol || 0.02), pt.abs || 0.005, 0.51 * place);
            }
            // a direction picked from a list (Riley 12-14: "north of east" or "east of north"): pt.dirs = [[words, angle for those words, or null = wrong way], ...]
            if (pt.dirs) {
              const dv = row.querySelector(".pdir").value, d = dv === "" ? null : pt.dirs[+dv], good = pt.dirs.filter(e => e[1] != null);
              const fits = v => Math.abs(x - v) <= Math.max(Math.abs(v) * (pt.tol || 0.02), pt.abs || 0.005, 0.51 * place), other = good.find(e => fits(e[1]));
              ok = !!(d && d[1] != null && fits(d[1]));
              if (!ok) msg = !d ? (other ? "Right angle. Now pick the direction it is measured from." : HINTS.num(pt, x, tol) || guide() || "Not quite. Check your setup.")
                : d[1] == null ? pt.dirWrong || "Check the direction: which way did you end up from the start?"
                : other ? `That angle is ${other[0]}. Either pick "${other[0]}", or calculate the angle ${d[0]}.`
                : HINTS.num(pt, x, tol) || guide() || "Not quite. Check your setup.";
            }
            else if (!ok && Math.abs(x + pt.value) <= tol && Math.abs(pt.value) > 1e-9) msg = "Right size, wrong sign.";
            else if (!ok) msg = HINTS.num(pt, x, tol) || guide() || "Not quite. Check your setup.";
          }
        } else {
          const r = row.querySelector("input:checked");
          if (!r) { fb.textContent = ""; fb.className = "fb"; return; }
          ok = +r.value === pt.answer; msg = (pt.why && pt.why[+r.value]) || "Not quite. Try another.";
          if (ok && pt.why && pt.why[pt.answer]) okMsg = "✓ Correct. " + pt.why[pt.answer];
          row.querySelectorAll(".opt").forEach(l => l.classList.remove("right", "wrong"));
          r.closest(".opt").classList.add(ok ? "right" : "wrong");
        }
        if (labStep) {
          if (ok) row.dataset.ok = "1";
          else if (!again) { row.dataset.miss = nMiss + 1; row.dataset.last = sig; }
          if (ok || +row.dataset.miss >= 2) stepHelp(row, j);   // Riley 12-14: a part's Show solution appears after 2 tries, or once it's right
        }
        if (!row.dataset.t) { row.dataset.t = "1"; if (ok) cur.first++; }
        if (row.dataset.done !== "1") { bump(ok); if (ok) row.dataset.done = "1"; }
        if (ok && stepOn && prob.stepwise) box.querySelectorAll(`[data-j="${j + 1}"], [data-sj="${j + 1}"]`).forEach(el => el.classList.remove("locked"));
        fb.className = "fb " + (ok ? "ok" : "no");
        if (test && it.go && !test.done) { const q = test.qs[test.i]; if (q && q.el === box) q.part[j] = !!ok; }
        if (pt.type === "fbd") fb.innerHTML = ok ? okMsg : msg; else fb.innerHTML = ok ? renderMath(esc(okMsg)) : renderMath(esc(msg)).replace(/^Misconception:(.*)$/s, '<b class="misc">Misconception:</b><span class="mtx">$1</span>').replace("{{split}}", (window.SPLIT && splitHelp(c, SPLIT.types)) ? `<a href="#${c.id}-split">Help with splitting ›</a>` : "");
      });
      if (labWait && typeof only !== "number") prob.lab.warn();
      if (prob.lab && !test) {   // an open solution grows as more parts are checked
        const so = B().querySelector(".prob > .sol");
        if (so && !so.classList.contains("hidden")) { so.classList.add("hidden"); B().querySelector('[data-a="sol"]').click(); }
      }
      if (test && it.go && !test.done) testHeader();
    }
    // end of a set (Test Prep, Spiral Skills): score, what to practice again, completion code
    function summary() {
      const done = log.filter(x => x.n), right = done.reduce((a, x) => a + x.first, 0), tot = done.reduce((a, x) => a + x.n, 0);
      const miss = [...new Set(done.filter(x => x.first < x.n).map(x => x.k))];
      $(".ptypes", p).innerHTML = `<p class="ptmix"><b>${esc(it.setTitle)}</b> · Finished</p>`;
      p.dispatchEvent(new CustomEvent("pdone"));
      const pt0 = $("#ptools"); if (pt0) pt0.innerHTML = "";
      const box = $("#prob", p);
      box.innerHTML = `<div class="prob setsum"><h2>Finished</h2>
        <p>Right on the first try: <b>${right} of ${tot}</b> parts · ${mins()} min</p>
        <table class="seq"><tr><th>Problem</th><th>First try</th></tr>${done.map(x => `<tr><td>${esc(PRACTICE[x.k].name)}</td><td>${x.first} of ${x.n}</td></tr>`).join("")}</table>
        ${miss.length && it.href ? `<p><b>Practice these again:</b></p><ul>${miss.map(k => `<li><a href="${it.href(k)}">${esc(PRACTICE[k].name)}</a></li>`).join("")}</ul>` : ""}
        <p class="btns"><button data-a="again">Start a new set</button></p><div class="ccard-slot"></div></div>`;
      box.querySelector('[data-a="again"]').onclick = () => { si = 0; log.length = 0; if (it.reseq) seq.splice(0, seq.length, ...it.reseq()); fresh(); };
      if (SHOW_CODES) codeCard(box.querySelector(".ccard-slot"), it.setTitle);
    }
    // ----- Test Prep (test mode) -----
    function use(i) { const q = test.qs[i]; prob = q.prob; cur = q.cur; shown = q.k; pbox = q.el; prob_of = el => prob.parts[+el.closest(".part").dataset.j]; }
    const answered = el => [...el.querySelectorAll(".part")].some(r => [...r.querySelectorAll("input[type=text]")].some(x => x.value.trim()) || r.querySelector("input:checked")
      || (r.querySelector(".xwrap") && r.querySelector(".xwrap")._mb && !r.querySelector(".xwrap")._mb.empty())
      || (r.querySelector(".fbdb") && r.querySelector(".fbdb").dataset.state !== "{}") || (r.querySelector(".skb") && r.querySelector(".skb").dataset.touched));
    function startTest() {
      log.length = 0; Object.assign(test, { i: 0, done: false, qs: [] });
      const box = $("#prob", p); pbox = null;
      $(".tsumside", p).innerHTML = "";
      box.innerHTML = `<div class="tqs"></div>
        <p class="tbar"><button type="button" data-t="prev">‹ Previous</button> <button type="button" data-t="flag"></button> <button type="button" data-t="next">Next ›</button>
          <span class="tsubw"><button type="button" data-t="submit" class="tsub">${it.go ? "See results" : "Submit"}</button></span></p>`;
      p.classList.add("ptest"); p.classList.remove("tdone"); p.classList.toggle("pgo", !!it.go);
      test.qs = seq.map(k => { const pr = HINTS.auto(PRACTICE[k].gen); pr.base = pr.parts; const cu = { k, first: 0, n: 0 }; log.push(cu);
        const el = document.createElement("div"); el.className = "tq hidden"; box.querySelector(".tqs").append(el); return { k, prob: pr, cur: cu, el, flag: false, part: {} }; });
      test.qs.forEach((q, i) => { use(i); render(); });
      if (!box._tl) { box._tl = 1; box.addEventListener("input", navMarks); box.addEventListener("change", navMarks); box.addEventListener("click", () => setTimeout(navMarks, 0)); box.addEventListener("keyup", navMarks); }
      box.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
        const a = b.dataset.t;
        if (a === "prev") go(test.i - 1); else if (a === "next") go(test.i + 1);
        else if (a === "flag") { test.qs[test.i].flag = !test.qs[test.i].flag; go(test.i); }
        else if (a === "submit" || a === "sure") submitTest(a === "sure");
        else if (a === "back") go(test.i);
      });
      go(0);
    }
    function go(i) {
      i = Math.max(0, Math.min(test.qs.length - 1, i));
      test.i = i; use(i);
      test.qs.forEach((q, k) => q.el.classList.toggle("hidden", k !== i));
      testHeader();
      $(".tsumside", p).querySelectorAll("table.tres tr").forEach((r, k) => r.classList.toggle("cur", k === i));
      const box = $("#prob", p), fl = box.querySelector('[data-t="flag"]');
      box.querySelector('[data-t="prev"]').disabled = i === 0;
      box.querySelector('[data-t="next"]').disabled = i === test.qs.length - 1;
      fl.textContent = test.qs[i].flag ? "⚑ Unflag" : "⚑ Flag for later"; fl.classList.toggle("on", test.qs[i].flag); fl.hidden = test.done || !!it.go;
      const sw = box.querySelector(".tsubw"); if (sw.querySelector("[data-t=sure]")) sw.innerHTML = `<button type="button" data-t="submit" class="tsub">${it.go ? "See results" : "Submit"}</button>`, sw.firstChild.onclick = () => submitTest(false);
      sw.hidden = test.done;
    }
    // Extended Response (check as you go): a number turns green once every part is right, red if a checked part is wrong
    const goMark = q => { const n = q.prob.parts.length, v = Object.values(q.part); return v.length === n && v.every(Boolean) ? "right" : v.some(x => !x) ? "wrong" : ""; };
    function navMarks() { if (!test || !test.qs.length) return; $(".ptypes", p).querySelectorAll("[data-q]").forEach(b => b.classList.toggle("ans", answered(test.qs[+b.dataset.q].el))); }
    function testHeader() {
      const n = test.qs.length, i = test.i;
      $(".ptypes", p).innerHTML = `<p class="ptmix"><b>${esc(it.setTitle)}</b> · ${test.done ? "Submitted" : `Question ${i + 1} of ${n}`}</p>
        <p class="tnav" role="group" aria-label="Questions">${test.qs.map((q, k) => `<button type="button" data-q="${k}" class="${k === i ? "cur " : ""}${answered(q.el) ? "ans " : ""}${q.flag ? "flag " : ""}${test.done ? (q.cur.first >= q.cur.n ? "right" : "wrong") : it.go ? goMark(q) : ""}" aria-label="Question ${k + 1}${q.flag ? ", flagged" : ""}">${k + 1}${q.flag ? "<i>⚑</i>" : ""}</button>`).join("")}</p>`;
      $(".ptypes", p).querySelectorAll("[data-q]").forEach(b => b.onclick = () => go(+b.dataset.q));
      const pt0 = $("#ptools"); if (pt0) pt0.innerHTML = test.qs.length ? toolsBox(c, shown, prob && prob.title) : "";
    }
    function submitTest(sure) {
      const left = test.qs.filter(q => !answered(q.el)).length, fl = test.qs.filter(q => q.flag).length;
      const sw = $("#prob", p).querySelector(".tsubw");
      if (!sure && (left || fl)) {
        sw.innerHTML = `<span class="twarn">${[left ? `${left} unanswered` : "", fl ? `${fl} flagged` : ""].filter(Boolean).join(", ")}.</span> <button type="button" data-t="back">Keep working</button> <button type="button" data-t="sure" class="tsub">Submit anyway</button>`;
        sw.querySelector("[data-t=back]").onclick = () => go(test.i); sw.querySelector("[data-t=sure]").onclick = () => submitTest(true);
        return;
      }
      test.done = true; p.classList.add("tdone");
      test.qs.forEach((q, k) => { use(k); check();
        q.el.querySelectorAll(".part").forEach(r => { const fb = r.querySelector(".fb"); if (fb && !fb.textContent.trim()) { fb.className = "fb no"; fb.textContent = "Not answered."; } }); });
      const right = log.reduce((a, x) => a + x.first, 0), tot = log.reduce((a, x) => a + x.n, 0);
      const miss = [...new Set(log.filter(x => x.first < x.n).map(x => x.k))];
      const sum = $(".tsumside", p);
      // Riley 12-10: results sit in a narrow column on the right (sticky), the questions stay on the left; one row per question with its practice link
      const short = k => esc(/^Derive an Expression:/.test(PRACTICE[k].name) ? PRACTICE[k].name.replace(/^Derive an Expression:\s*/, "Derive: ") : PRACTICE[k].name.replace(/^[^:]+:\s*/, ""));
      sum.innerHTML = `<div class="prob setsum"><h2>Results</h2><p class="tscore"><b>${right} of ${tot}</b> parts right · ${mins()} min</p>
        <table class="tres">${test.qs.map((q, k) => { const ok = q.cur.first >= q.cur.n; return `<tr class="${ok ? "ok" : "no"}"><td><a href="#" data-g="${k}">${k + 1}. ${short(q.k)}</a></td><td class="n">${q.cur.first}/${q.cur.n}</td><td class="pa">${!ok && it.href ? `<a href="${it.href(q.k)}" title="More practice: ${esc(PRACTICE[q.k].name)}">Practice ›</a>` : ""}</td></tr>`; }).join("")}</table>
        <p class="small">Click a question to see what you missed and the solution.</p>
        <p class="btns"><button data-a="again">Start a new set</button></p></div>`;
      sum.querySelectorAll("[data-g]").forEach(a => a.onclick = e => { e.preventDefault(); go(+a.dataset.g); });
      sum.querySelector('[data-a="again"]').onclick = () => { if (it.reseq) seq.splice(0, seq.length, ...it.reseq()); startTest(); };
      go(0);
    }
    const mins = () => Math.max(1, Math.round((Date.now() - t0) / 60000));
    // Teacher view (Riley 12-09, no logins): a readable code with a check value tied to the student's name.
    function codeCard(el, what) {
      const done = log.filter(x => x.n && x.first >= 0), right = done.reduce((a, x) => a + x.first, 0), tot = done.reduce((a, x) => a + x.n, 0);
      el.querySelector && el.querySelector(".ccard") && el.querySelector(".ccard").remove();
      el.insertAdjacentHTML("beforeend", `<div class="ccard"><p><b>Completion code for Mr. Jantz</b></p>
        <p><label>Your name <input type="text" class="ccname" autocomplete="name" value="${esc(store.get("myname", ""))}"></label> <button type="button" class="ccgo">Make my code</button></p>
        <p class="ccout"></p></div>`);
      const card = el.querySelector(".ccard:last-child") || el.lastElementChild;
      card.querySelector(".ccgo").onclick = () => {
        const nm = card.querySelector(".ccname").value.trim(); if (!nm) { card.querySelector(".ccname").focus(); return; }
        store.set("myname", nm);
        const code = PCODE.make({ cls: c.id, what: what || "Practice", right, tot, min: mins(), n: done.length }, nm);
        card.querySelector(".ccout").innerHTML = `<code class="cc">${esc(code)}</code> <button type="button" class="cccopy">Copy</button>${SITE.codeForm ? ` <a class="mbtn" href="${SITE.codeForm}" target="_blank" rel="noopener">Turn it in</a>` : ""}`;
        card.querySelector(".cccopy").onclick = b => { (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).catch(() => {}); b.target.textContent = "Copied"; };
      };
    }
    fresh();
  }

  // ---------- videos ----------
  function videosPanel(p, it) {
    p.innerHTML = it.videos.map(v => `
      <div class="video" data-id="${v.id}">
        <p><b>${esc(v.title)}</b> <span class="small">(${esc(v.by)})</span><br>
        ${CFG.embedVideos ? `<a href="#" data-play>play here</a> &nbsp;|&nbsp; ` : ""}<a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">watch on YouTube</a></p>
      </div>`).join("");
    p.querySelectorAll("[data-play]").forEach(a => a.onclick = e => {
      e.preventDefault();
      const el = a.closest(".video");
      if (el.querySelector("iframe")) return;
      el.insertAdjacentHTML("beforeend", `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video"></iframe></div>`);
    });
  }

  // ---------- sims ----------
  function simsPanel(p, it) {
    let cur = 0;
    const draw = () => {
      const s = it.sims[cur];
      p.innerHTML = `
        ${it.sims.length > 1 ? `<p>${it.sims.map((x, k) => k === cur ? `<b>${esc(x.title)}</b>` : `<a href="#" data-k="${k}">${esc(x.title)}</a>`).join(" | ")}</p>` : ""}
        <p><b>${esc(s.title)}.</b> ${esc(s.blurb)} <a href="${s.file}" target="_blank" rel="noopener">Open in its own tab</a></p>
        <div class="simframe"><iframe src="${s.file}" title="${esc(s.title)}"></iframe></div>`;
      p.querySelectorAll("[data-k]").forEach(a => a.onclick = e => { e.preventDefault(); cur = +a.dataset.k; draw(); });
    };
    draw();
  }

  // ---------- printables ----------
  function printPanel(p, it) {
    p.innerHTML = `<ul>${it.printables.map(f => `<li>${fileLink(f)}${f.note ? ` <span class="small">· ${esc(f.note)}</span>` : ""}</li>`).join("")}</ul>`;
  }


  // part labels (a), (b), ...: a part with join shares the letter above it (lab practice: honors derive, then Solve);
  // a plain part has none (lab practice: the average and the check run, as on the real station sheets, Riley 12-14)
  function partLbls(parts) {
    // a problem whose asks already carry their own "(a) ..." letters (tied to the question text) gets no second label
    if (parts.some(pt => /^\([a-z]\)\s/.test(pt.ask || ""))) return parts.map(() => "");
    let n = 0; return parts.map(pt => pt.join || pt.plain ? "" : `(${String.fromCharCode(97 + n++)})`);
  }
  // Riley 12-13: "much more clearly define what each variable is": [symbol, what it is, value] rows under the setup
  const varsTable = vs => vs && vs.length ? `<table class="lvars"><tr><th>Symbol</th><th>What it is</th><th>Value</th></tr>${vs.map(([sym, what, val]) =>
    `<tr><td class="vsym">${renderMath("$" + sym + "$")}</td><td>${/\$/.test(what) ? renderMath(esc(what)) : esc(what)}</td><td class="vval">${/\$/.test(val) ? renderMath(esc(val)) : `<i>${esc(val)}</i>`}</td></tr>`).join("")}</table>` : "";
  // ---------- lab practical practice: a worked example of one problem type (Riley 12-13) ----------
  // The problem in the practice's order (demo, derive, sample data, solve, check run), each part followed by its worked steps.
  function labExample(box, prob) {
    const lab = prob.lab, LS = window.LABSIM, all = window.SOL ? window.SOL.layout(prob, { flat: true }) : prob.steps;
    const setup = [], sl = prob.parts.map(() => []);
    let at = -1;
    // a derive-then-solve pair shares one worked solution: show it under the derive question (its "Solve:" row then has nothing of its own)
    // Since #199 each part's worked box sits in the same block as its "(a)" heading: keep the box, drop the heading (the question is shown above it)
    all.forEach(st => { const js = window.SOL.pj(st); if (js) { at = js[0]; st = String(st).replace(/^\s*<p class="spart"[^>]*>[\s\S]*?<\/p>/, ""); }
      if (st.trim()) (at < 0 || !sl[at] ? setup : sl[at]).push(st); });
    // Riley 12-18: the setup and each part's worked solution sit in small dropdowns, closed until a student opens them
    const solBox = (sts, lbl = "Worked solution") => sts.length ? `<details class="wdd"><summary>${lbl}</summary><div class="sol wsol">${sts.map(st => `<div class="step">${renderMath(st)}</div>`).join("")}</div></details>` : "";
    const txt = t => /\$/.test(t) ? renderMath(esc(t)) : esc(t);
    const dec = v => { const m = String(v).match(/\.(\d+)$/); return m ? m[1].length : 0; };
    const data = () => {
      if (lab.trials) {
        const one = lab.trials.one, head = one ? `<th>Measurement</th><th>Sample reading</th>` : `<th>Trial</th><th>1</th><th>2</th><th>3</th>`;
        return `<div class="lsim lwdata"><p class="lhead">Sample data</p>${LS && LS.sampleHtml ? LS.sampleHtml(lab) : ""}<table class="ldata${one ? " lone" : ""}"><tr>${head}</tr>${lab.trials.rows.map(r => {
          const dp = r.dp != null ? r.dp : Math.max(2, ...r.vals.map(dec));
          return `<tr><th>${r.label}</th>${(one ? r.vals.slice(0, 1) : r.vals).map(v => `<td>${Number(v).toFixed(dp)}</td>`).join("")}</tr>`; }).join("")}</table></div>`;
      }
      return LS ? LS.html(lab) : "";   // the mystery mass: record the force vs. acceleration graph and use Linear Fit
    };
    const kc = prob.parts.findIndex(pt => pt.labCheck), lbls = partLbls(prob.parts);
    const pred = prob.parts.slice(0, kc < 0 ? prob.parts.length : kc).filter(pt => pt.type === "num").pop();
    const chk = () => LS ? LS.checkHtml(lab) : "";
    box.innerHTML = `<div class="prob wex">
      <p><b>${esc(titleCase(prob.title))}${/[?!]$/.test(prob.title) ? "" : "."}</b> ${renderMath(prob.intro)}</p>
      ${varsTable(prob.vars)}
      ${LS ? LS.demoHtml(lab) : ""}
      ${solBox(setup, "Setup")}
      ${prob.parts.map((pt, j) => `${pt.labData ? data() : ""}${pt.labCheck ? chk() : ""}${pt.sec ? `<p class="lsec">${esc(pt.sec)}</p>` : ""}
        ${pt.join && pt.type !== "choice" && !sl[j].length ? "" : `<div class="wpart${pt.join ? " pjoin" : ""}"><p class="wq">${lbls[j]} ${txt(pt.ask)}${/[?]$/.test(pt.ask) ? "" : ":"}${pt.tip ? `<span class="ptip">${txt(pt.tip)}</span>` : ""}</p>
        ${pt.type === "choice" ? `<ul class="wopts">${pt.options.map(o => `<li>${txt(o)}</li>`).join("")}</ul>
          <details class="wdd"><summary>Answer</summary><div class="sol wsol"><p class="wans">✓ ${txt(pt.options[pt.answer])}</p>${sl[j].map(st => `<div class="step">${renderMath(st)}</div>`).join("")}</div></details>` : solBox(sl[j])}</div>`}`).join("")}
      ${kc < 0 ? chk() : ""}
    </div>`;
    if (!LS) return;
    Object.assign(lab, { demoed: false, got: false, ran: false });
    LS.wire(box.querySelector(".prob"), lab);
    const inp = box.querySelector(".lchk .lin");   // the check run uses the example's own prediction
    if (inp && pred) { inp.value = PRACTICE_UTIL.sf(pred.value); inp.readOnly = true; }
  }
  // ---------- midterm review (honors + general, js/midterm.js) ----------
  // Simple page (Riley 12-07): start-here buttons, then one card per unit with three links.
  // Riley 12-15: optional timer on lab practice, one countdown per problem like the real practical's station rotation
  function labTimer(panel) {
    if (!window.PTIMER) return;
    const T = PTIMER.mount($(".ptimer"), { mode: "station", minutes: [10, 12, 15], def: 12, real: "The real lab practical gives you about 12 minutes at each station.",
      progress: () => { const ps = panel.querySelectorAll("#prob .part"); return ps.length ? [panel.querySelectorAll('#prob .part[data-ok="1"]').length, ps.length] : null; } });
    panel.addEventListener("pnew", e => { const d = e.detail, nm = (PRACTICE[d.k] || {}).name || ""; T.next(d.n ? `Problem ${d.i}: ${nm}` : nm); });
    panel.addEventListener("pleave", () => T.leave());
    panel.addEventListener("pdone", () => T.finish());
  }
  function hgMidView({ c, tab, un, lab, mode, sn, ex }) {
    const M = MIDTERM[c.id];
    if (lab) {
      const groups = LAB_PRACTICE[c.id];
      const crumb = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-midterm">Midterm Review</a> › ${tab === "practice" || tab === "set" || tab === "example" ? `<a href="#${c.id}-midterm-lab">Lab Practical Practice</a>` : "Lab Practical Practice"}</p>`;
      const all = groups.flatMap(([, ks]) => ks), href = k => `#${c.id}-midterm-lab-practice.${k}`;
      if (tab === "example" && all.includes(ex) && PRACTICE[ex]) {
        // Riley 12-13: "let's create specific worked examples of each of these types of problems for the kids"
        const nm = PRACTICE[ex].name;
        document.title = `Worked Example · ${nm} · ${c.name}`;
        app.innerHTML = `${crumb}<h1>Worked Example</h1><p class="sub">${esc(nm)}</p><div id="wex"></div>
          <p class="btns pbtns"><button class="pb2" id="wexNew">↻ Another example</button> <a class="pb1 pblink" href="${href(ex)}">Try one yourself ›</a></p>
          <p><a href="#${c.id}-midterm-lab">‹ Back to Lab Practical Practice</a></p>`;
        const draw = () => labExample($("#wex"), PRACTICE[ex].gen());
        $("#wexNew").onclick = () => { draw(); $("#wex").scrollIntoView({ block: "start" }); };
        draw();
        return;
      }
      if (tab === "set" && (mode !== "s" + sn || groups[sn - 1])) {
        // Riley 12-13: one of each station (in the real practical's order), a random problem each time, or every problem type of one station
        const pick = ks => ks[Math.floor(Math.random() * ks.length)];
        const title = mode === "run" ? "One of Each Station" : mode === "random" ? "Random Problem" : `${groups[sn - 1][2] ? "Extra Practice" : `Station ${sn}`}: ${groups[sn - 1][0]}`;
        document.title = `${title} · Lab Practical Practice · ${c.name}`;
        app.innerHTML = `${crumb}<h1>${esc(title)}</h1><div class="ptimer"></div><div id="panel"></div><p><a href="#${c.id}-midterm-lab">‹ Back to Lab Practical Practice</a></p>`;
        labTimer($("#panel"));
        if (mode === "random") { practicePanel($("#panel"), { kind: "event", id: "midterm-lab-random", title, practice: all, mix: true }, c); return; }
        // Riley 12-14: "One of Each Station" draws from the setups both classes share (core); honors-only types are extras
        const core = ks => ks.filter(k => PRACTICE[k] && PRACTICE[k].core);
        const mk = mode === "run" ? () => groups.filter(g => !g[2]).map(([, ks]) => pick(core(ks).length ? core(ks) : ks)) : () => [...groups[sn - 1][1]];
        const sq = mk();
        practicePanel($("#panel"), { kind: "event", id: `midterm-lab-${mode}`, title, setTitle: title, practice: [...new Set(all)], seq: sq, reseq: mk, href }, c);
        return;
      }
      if (tab === "practice") {
        document.title = `Lab Practical Practice · ${c.name}`;
        app.innerHTML = `${crumb}<h1>Lab Practical Practice</h1><p class="sub">New sample data every time, with worked solutions.</p><div class="ptimer"></div><div id="panel"></div>`;
        labTimer($("#panel"));
        practicePanel($("#panel"), { kind: "event", id: "midterm-lab", title: "Lab Practical Practice", practice: groups.flatMap(([, ks]) => ks) }, c);
        return;
      }
      document.title = `Lab Practical Practice · ${c.name}`;
      app.innerHTML = `${crumb}<h1>Lab Practical Practice</h1>
        <p class="sub">Pick a problem type. Each one gives you new sample data every time, a Check button, and a worked solution. Want to practice under time pressure? Each practice page has an optional ⏱ timer, about 12 minutes a problem like the real stations.</p>
        <div class="mlist lways">
          <a class="mr" href="#${c.id}-midterm-lab-run"><span class="n">1</span><span class="t">One of Each Station</span><span class="d">${groups.filter(g => !g[2]).length} problems in station order, like the real practical</span><span class="go">›</span></a>
          <a class="mr" href="#${c.id}-midterm-lab-random"><span class="n">2</span><span class="t">Random Problem</span><span class="d">A different problem type each time</span><span class="go">›</span></a>
          ${M.lab ? `<a class="mr" href="${M.lab[0].url}" target="_blank" rel="noopener"><span class="n">3</span><span class="t">Printed Practice</span><span class="d">Projectile, ramp, and quick measurement skills on paper</span><span class="go">›</span></a>
          <div class="mk">Check your work: <a href="${M.lab[1].url}" target="_blank" rel="noopener">Answer Key</a></div>` : ""}
        </div>
        <h2 class="mh">By station</h2>
        <div class="mmenu lmenu">${groups.map(([theme, ks, extra], i) => `<div class="mhd lhd"><span>${extra ? "Extra Practice" : `Station ${i + 1}`}: ${esc(theme)}</span>${ks.length > 1 ? `<a class="lall" href="#${c.id}-midterm-lab-s${i + 1}">Do all ${ks.length} ›</a>` : ""}</div>${ks.map(k => `<div class="lrow"><a class="mrow" href="#${c.id}-midterm-lab-practice.${k}"><span>${esc(PRACTICE[k].name.replace(/^[^:]+:\s*/, ""))}</span><small>${esc(PRACTICE[k].blurb || "")}</small><b>›</b></a><a class="lexl" href="#${c.id}-midterm-lab-example.${k}">Worked example</a></div>`).join("")}`).join("")}</div>
        <p><a href="#${c.id}-midterm">‹ Back to Midterm Review</a></p>`;
      return;
    }
    const U = un ? M.units.find(u => u.n === un) : null;
    const types = [...new Set((U ? [U] : M.units).flatMap(u => u.practice))].filter(k => PRACTICE[k]);
    if (tab === "menu" && U) {
      document.title = `Unit ${U.n} Online Practice · ${c.name}`;
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-midterm">Midterm Review</a> › Unit ${U.n} online practice</p>
        <h1>Online practice: Unit ${U.n}, ${esc(U.title)}</h1>
        <p class="sub">Pick a problem type. Each one gives you new numbers every time, a diagram, a Check button, and a worked solution.</p>
        <div class="mmenu">${types.map(k => `<a class="mrow" href="#${c.id}-midterm-u${U.n}-practice.${k}"><span>${esc(PRACTICE[k].name)}</span><small>${esc((window.PRACTICE_BLURB || {})[k] || "")}</small><b>›</b></a>`).join("")}</div>
        <p><a href="#${c.id}-midterm">‹ Back to Midterm Review</a></p>`;
      return;
    }
    if (tab === "practice") {
      const name = U ? `Unit ${U.n}: ${U.title}` : "Units 1 to 3";
      document.title = `Midterm Review: Online Practice · ${c.name}`;
      app.innerHTML = `<p class="crumb"><a href="#${c.id}">${esc(c.name)}</a> › <a href="#${c.id}-midterm">Midterm Review</a> › ${U ? `<a href="#${c.id}-midterm-u${U.n}">Unit ${U.n} Online Practice</a>` : "Online practice"}</p>
        <h1>Online practice: ${esc(name)}</h1>
        <p class="sub">New numbers every time, with worked solutions.</p>
        <div id="panel"></div>`;
      practicePanel($("#panel"), { kind: "event", id: U ? `midterm-u${U.n}` : "midterm", title: "Midterm", practice: types }, c);
      return;
    }
    document.title = `Midterm Review · ${c.name}`;
    const ext = u => /^#/.test(u) ? "" : ' target="_blank" rel="noopener"';
    const row = (label, href, note) => href
      ? `<a class="mrow" href="${href}"${ext(href)}><span>${esc(label)}</span>${note ? `<small>${esc(note)}</small>` : ""}<b>›</b></a>`
      : `<div class="mrow off"><span>${esc(label)}</span><small>${esc(note || "Coming soon")}</small></div>`;
    const unitPage = n => { const u = unit(c.id, n); return u && isLive(u) ? `#${c.id}-unit-${n}${u.topics ? "-topics" : ""}` : null; };
    // Riley 12-14: the exam's two parts from the board, the practice test's difficulty dots, and a worked example for each station
    const X = M.exam, hg = c.id === "honors" ? "H" : "G", wex = k => `#${c.id}-midterm-lab-example.lab${k}${hg}`;
    const dots = n => `<span class="lvl" aria-label="Difficulty ${n} of 3">${"●".repeat(n)}<span class="off">${"●".repeat(3 - n)}</span></span>`;
    const quick = X ? X.quick.map(([t, k], i, a) => `${i === a.length - 1 ? "or " : ""}${typeof k === "number"
      ? `<a href="${M.lab[0].url}#page=${k}" target="_blank" rel="noopener">${esc(t)}</a>` : `<a href="${wex(k)}">${esc(t)}</a>`}`).join(", ") : "";
    // Riley 12-15: two columns kept; each part box = short format + the same three groups (Learn it / Practice online / Practice on paper)
    const quickLi = X ? X.quick.map(([t, k]) => `<li>${typeof k === "number" ? `<a href="${M.lab[0].url}#page=${k}" target="_blank" rel="noopener">${esc(t)}</a>` : `<a href="${wex(k)}">${esc(t)}</a>`}</li>`).join("") : "";
    const xl = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
    const grp = (h, main, sub) => `<div class="mgrp"><h4>${h}</h4><div class="mmain">${main}</div>${sub ? `<div class="mkeys2">${sub}</div>` : ""}</div>`;
    const printedMC = grp("Practice on paper", xl(M.files[1].url, "Multiple Choice Practice"), `${xl(M.keys[0].url, "Answers")} · ${xl(M.keys[1].url, "Full Solutions")}`);
    const printedLab = M.lab ? grp("Practice on paper", xl(M.lab[0].url, "Lab Practical Practice"), xl(M.lab[1].url, "Full Solutions")) : "";
    const learnMC = (window.CONCEPT_VIEW || window.LAZY) ? grp("Learn it", `<div class="mpair"><a href="#${c.id}-midterm-misconceptions">Misconception Check</a><span>True or false? Then see why</span></div><div class="mpair"><a href="#${c.id}-midterm-asn">Always, Sometimes, Never</a><span>Decide when a statement is true</span></div>`, "") : "";
    const parts = X ? `<div class="mparts">
        <div class="mpart"><div class="mph"><span>Part 1 · ${X.points.mc} points</span>Multiple Choice by Yourself</div><div class="mpb">
          <p class="mpw">${esc(X.mc)}</p>
          ${learnMC}
          ${(window.HG_MC_VIEW || window.LAZY) ? grp("Practice online", `<a href="#${c.id}-midterm-test-core">Practice Test</a>`, `<a href="#${c.id}-midterm-test">Harder version</a> (a few questions harder than the midterm, on purpose)`) : ""}
          ${printedMC}
        </div></div>
        <div class="mpart"><div class="mph"><span>Part 2 · ${X.points.lab} points</span>Lab Practical with a Partner</div><div class="mpb">
          <p class="mpw">${esc(X.lab)}: Projectile, Ramp, Quick Measurement</p>
          <p class="mline">At each station: ${X.steps.map(t => esc(t).toLowerCase().replace(/^./, m => m)).join(" → ")}</p>
          ${grp("Learn it", `<a href="${wex("Proj")}">Projectile Worked Example</a> · <a href="${wex("RampF")}">Ramp Worked Example</a>`, `<details class="mquick"><summary>Quick measurements you might do</summary><ul>${quickLi}</ul></details>`)}
          ${(window.LAB_PRACTICE || {})[c.id] ? grp("Practice online", `<a href="#${c.id}-midterm-lab">Lab Practical Practice</a>`, "") : ""}
          ${printedLab}
        </div></div>
      </div>` : "";
    app.innerHTML = `
      <div class="mid">
        <h1>Midterm Review</h1>${examLine(c)}
        <p class="sub">Units 1 to 3 · about 1.5 hours${X ? ` · graded out of ${X.points.mc + X.points.lab} points, like any other test` : ": multiple choice first, then lab practical stations"}. Bring your equation sheet and a calculator.</p>
        <p class="mguide"><a href="${M.files[0].url}" target="_blank" rel="noopener">Review Guide</a></p>
        ${parts ? "" : learnMC + printedMC + printedLab}
        ${parts ? `<h2 class="mh">What's on the midterm</h2>${parts}` : ""}
        <h2 class="mh">Extra help</h2>
        <p class="small">Stuck on a unit? Reread its slides, use its review sheet, or try online practice with new numbers every time.</p>
        <div class="mcards">${M.units.map(u => `<div class="mcard">
          <div class="mhead u${u.n}"><span>Unit ${u.n}</span>${esc(u.title)}</div>
          ${row("Slides", unitPage(u.n) && midtermDecks(c.id, u.n).length ? unitPage(u.n) : null, unitPage(u.n) && midtermDecks(c.id, u.n).length ? "On the unit page" : "Coming soon")}
          ${(u.extra || []).map(x => row(x.title, x.url, x.note || "")).join("")}
          ${u.review.length ? row(u.review[0].title, u.review[0].url, u.review[1] ? null : "") : ""}
          ${u.review[1] ? `<p class="msub">Answers: ${u.review.slice(1).map(k => `<a href="${k.url}" target="_blank" rel="noopener">${esc(k.title)}</a>`).join(" · ")}</p>` : ""}
          ${row("Online Practice", `#${c.id}-midterm-u${u.n}`, `${u.practice.filter(k => PRACTICE[k]).length} problem types`)}
        </div>`).join("")}${(window.CONCEPT_VIEW || window.LAZY) ? `<div class="mcard">
          <div class="mhead ucon"><span>Units 1 to 3</span>Concepts and Misconceptions</div>
          ${/* Riley 12-15: Big Ideas Sheet hidden until finalized */ ""}
          ${row("Misconception Check", `#${c.id}-midterm-misconceptions`, "")}
          ${row("Always, Sometimes, Never", `#${c.id}-midterm-asn`, "")}
        </div>` : ""}</div>
      </div>`;
  }

  // ---------- boot ----------
  // Riley 12-30: pages load only the script bundles they need (js/loader.js). Wait for them, then draw the page.
  let routeN = 0;
  function route() {
    const L = window.LAZY, h = location.hash, n = ++routeN;
    if (!L || L.has(h)) return routeNow();
    L.ready(h).then(() => { if (n === routeN) routeNow(); });
  }
  function routeNow() {
    const raw = location.hash.slice(1);
    if (/^search(\?|$)/.test(raw)) {   // #search?q=...&c=apc (q is URI-encoded, so read it before decoding the hash)
      const p = new URLSearchParams(raw.slice(7)), cid = CLASSES.some(c => c.id === p.get("c")) ? p.get("c") : "";
      if (!cid) { location.replace("#home"); return; }   // Riley 12-12: search within one class, not the whole site
      const f = { view: "search", q: p.get("q") || "", cid, c: CLASSES.find(c => c.id === cid), focus: searchFocus || !p.get("q") };
      searchFocus = false;
      if (keyHandler) { document.removeEventListener("keydown", keyHandler); keyHandler = null; }
      siteNav(f); document.body.dataset.cls = cid; searchView(f); window.scrollTo(0, 0); return;
    }
    const h0 = decodeURIComponent(raw);
    if (/-3-3-3-4/.test(h0)) { location.replace("#" + h0.replace("-3-3-3-4", "-3-3")); return; }   // 3.3 and 3.4 were one page until 12-08
    const al = (SITE.idAlias || {}), m0 = h0.match(/^([a-z]+)-(.*)$/);   // merged sections (Unit 2, 12-14): old page links redirect
    if (m0 && al[m0[1]]) for (const k of Object.keys(al[m0[1]]).sort((x, y) => y.length - x.length)) {
      const rest = m0[2];
      if (rest === k || rest.startsWith(k + "-practice") || rest === k + "-mix" || rest === k + "-warmup") { location.replace(`#${m0[1]}-${al[m0[1]][k]}${rest.slice(k.length)}`); return; }
    }
    const f = find(h0);
    if (keyHandler && f.view !== "item") { document.removeEventListener("keydown", keyHandler); keyHandler = null; }
    siteNav(f);
    document.body.dataset.cls = f.c ? f.c.id : "";
    ({ home, midterm: midtermView, frqpage: frqPageView, mcpage: mcPageView, labs: labsView, labtools: f => window.LAB_TOOLS_VIEW(app, f.c), apprep: apPrepView, landing: landingView, unit: unitView, item: itemView, apbank: apBankView, ttype: testTypeView, schedule: scheduleView, calendar: calendarView, onlinehub: onlineHubView, split: splitView, pset: psetView, teacher: teacherView, retake: retakeView, grades: f => window.GRADE_VIEW(app, f.c), info: infoView, ps: psView, psmid: psMidView, hgmid: hgMidView, psprac: f => window.PS_PRACTICE_VIEW(app, f.c, f.u, f.lv),
      psmc: f => window.PS_MC_VIEW(app, f.c),
      hgmc: f => window.HG_MC_VIEW(app, f.c, f.only, f.core),
      hgcon: f => window.CONCEPT_VIEW(app, f.c, f.kind, f.un),
      psquiz: f => window.PS_PRACTICE_VIEW(app, f.c, null, 0, { title: "Midterm Review Quiz", gen: () => window.PS_QUIZ_SET((window.PS_UNITS || []).map(u => u.n)),
        head: `<p class="crumb"><a href="#${f.c.id}-midterm">Midterm Review</a> › Review quiz</p><h2 class="first">Midterm Review Quiz</h2>
          <p>Level 1 and Level 2 questions from Units 1-6, like the midterm. You can use your periodic table. Flag any question you want to come back to, and press Submit at the end to see your score for each unit. New questions gives you a fresh quiz.</p>` }) })[f.view](f);
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
