// Load-on-demand script bundles (Riley 12-30: faster pages). Every page used to load all ~80 script files (2.8 MB).
// Now index.html loads only the core, and route() in app.js calls LAZY.ready(hash) first, which loads the bundles
// that page needs (in this order, once each). A new practice file goes in the bundle for its class, not in index.html.
(function () {
  const B = {
    hg: ["practice-forces", "practice-34", "practice-1d", "practice-0", "practice-more", "practice-derive", "labsim", "practice-lab", "practice-unitsets", "split"],
    hgcon: ["concept-bank", "asn-expl", "card-expl", "concepts"],
    hgmc: ["mc-chains", "hg-midterm-mc"],
    ps: ["ps-help", "ps-practice", "ps-practice-u1", "ps-practice-u2", "ps-practice-u3", "ps-practice-u4", "ps-practice-u5", "ps-practice-u6", "ps-midterm-mc", "ps-results"],
    apc1: ["practice-apc1", "practice-apc1b", "practice-apc1c", "practice-apc1d", "practice-apc1-bank"],
    apc2: ["practice-apc2-fig", "practice-apc2", "practice-apc2b", "practice-apc2c", "practice-apc2d", "practice-apc2-bank"],
    apc3: ["practice-apc3", "practice-apc3b", "practice-apc3c", "practice-apc3d", "practice-apc3-bank"],
    apc4: ["practice-apc4", "practice-apc4b", "practice-apc4c", "practice-apc4d", "practice-apc4-bank"],
  };
  // Which bundles a page needs, from its hash (#honors-3-2, #apc-unit-4-online, #search?q=..&c=ps, ...).
  function need(raw) {
    let h = raw.replace(/^#/, "");
    const s = h.match(/^search\?.*?\bc=([a-z]+)/); if (s) h = s[1];
    const out = [], m = h.match(/^([a-z]+)(?:-|$)/), cls = m ? m[1] : "";
    if (cls === "honors" || cls === "general") {
      out.push("hg");
      if (/-midterm-(ideas|misconceptions|asn)/.test(h)) out.push("hgcon");
      if (/-midterm-test/.test(h)) out.push("hgmc");
    }
    if (cls === "ps") out.push("ps");
    // AP banks: only the Online Practice tab and practice pages. Units 1-3 reuse helpers from the later banks.
    const a = h.match(/^apc-(?:unit-(\d+)-online|u(\d+)-)/), n = a && +(a[1] || a[2]);
    if (n && B["apc" + n]) out.push(...[4, 3, 2, 1].filter(k => k === n || (k > n && k >= 3)).map(k => "apc" + k));
    return out;
  }
  const done = {}, busy = {};
  function file(f) {
    if (done[f]) return Promise.resolve();
    return busy[f] || (busy[f] = new Promise(res => {
      const el = document.createElement("script");
      el.src = `js/${f}.js`; el.async = false;   // async=false keeps the bundle's run order
      el.onload = () => { done[f] = 1; res(); };
      el.onerror = () => { console.error("Could not load js/" + f + ".js"); done[f] = 1; res(); };
      document.body.appendChild(el);
    }));
  }
  window.LAZY = {
    bundles: B, need, apcBanks: [1, 2, 3, 4],   // units with an AP online practice bank (their Online Practice tab shows before the bank loads)
    has: hash => need(hash).every(b => B[b].every(f => done[f])),
    ready: hash => Promise.all(need(hash).flatMap(b => B[b].map(file))),
  };
})();
