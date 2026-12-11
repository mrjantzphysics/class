// Anonymous usage counts (Riley 12-08: "how many kids are using the practice ... I won't know who").
// GoatCounter: no cookies, no names, no tracking across sites. Turn it on by putting the GoatCounter
// site code in SITE_CONFIG.goatcounter (js/config.js). Empty = nothing loads.
// Counts: every page (hash route) a student opens, plus one "Checked" event per online practice
// problem the first time a student presses Check on it. Reports: https://<code>.goatcounter.com
(function () {
  const code = (window.SITE_CONFIG || {}).goatcounter;
  window.countUse = () => {};
  if (!code) return;
  window.goatcounter = { no_onload: true };   // the site routes by #hash, so count each route ourselves
  const path = () => "/" + (location.hash.replace(/^#/, "") || "home");
  const send = (o) => window.goatcounter && window.goatcounter.count && window.goatcounter.count(o);
  const page = () => send({ path: path(), title: document.title });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  s.onload = page;
  document.head.appendChild(s);
  window.addEventListener("hashchange", page);
  window.countUse = what => send({ path: `${what}: ${path().slice(1)}`, title: what, event: true });
})();
