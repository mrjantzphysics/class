// Site check (Riley 12-30): opens every page of the site in a real browser and fails if any page has a script error,
// a missing file (js, css, image, local PDF), or comes up blank. Runs on every pull request and every change to main
// (.github/workflows/site-check.yml), and before the publish workflow merges anything.
// Local run: npm i --no-save playwright && npx playwright install chromium && node tools/site_check.js [YYYY-MM-DD]
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."), TODAY = process.argv[2] || "", MAX = 4000, TABS = 6;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".pdf": "application/pdf", ".png": "image/png",
  ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".json": "application/json" };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
});
server.listen(0, async () => {
  const base = `http://127.0.0.1:${server.address().port}/index.html${TODAY ? "?today=" + TODAY : ""}`;
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1300, height: 900 } });
  const problems = [], seen = new Set(["home"]), queue = ["home"];
  let n = 0;
  const visit = async (p, h) => {
    p.cur = h;
    await p.goto(`${base}${TODAY ? "&" : "?"}n=${n++}#${h}`);
    await p.waitForFunction(() => { const a = document.querySelector("#app"); return a && a.innerText.trim().length > 20; }, null, { timeout: 10000 })
      .catch(() => problems.push(`#${h}: page is blank`));
    await p.waitForTimeout(150);
    const links = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute("href").slice(1)).filter(Boolean));
    for (const l of links) if (!seen.has(l) && l !== "" && seen.size < MAX) { seen.add(l); queue.push(l); }
  };
  const tabs = [];
  for (let i = 0; i < TABS; i++) {
    const p = await ctx.newPage();
    p.on("pageerror", e => problems.push(`#${p.cur}: script error: ${e.message}`));
    p.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) problems.push(`#${p.cur}: console error: ${m.text()}`); });
    p.on("response", r => { if (r.url().startsWith("http://127.0.0.1") && r.status() >= 400) problems.push(`#${p.cur}: missing file: ${r.url().replace(/^http:\/\/[^/]+\//, "")}`); });
    tabs.push(p);
  }
  while (queue.length) await Promise.all(queue.splice(0, TABS).map((h, i) => visit(tabs[i], h).catch(e => problems.push(`#${h}: ${e.message.split("\n")[0]}`))));
  await b.close(); server.close();
  const uniq = [...new Set(problems)];
  console.log(`Checked ${seen.size} pages${TODAY ? ` as of ${TODAY}` : ""}: ${uniq.length ? uniq.length + " problem(s)" : "no problems"}.`);
  uniq.slice(0, 100).forEach(x => console.log("  " + x));
  process.exit(uniq.length ? 1 : 0);
});
