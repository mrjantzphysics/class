# Class website (Mr. Jantz's Physics)

Plain static site: no build step, works on GitHub Pages (upload this folder as the repo root) or any web host.
Live site: https://mrjantzphysics.com/ (GitHub Pages, deploys from main; custom domain set by the CNAME file, DNS at Cloudflare; the old https://mrjantzphysics.github.io/class/ address redirects here). Keep all links relative so the site works at the domain root. Claude preview copy: https://claude.ai/artifact/JHRdoA2TqVtgDZUFZGx6hg

- index.html + js/app.js: plain class-page look (Riley picked mockups E1 + S3, 2026-11-01). Hash router: #honors (current unit table + side column), #honors-unit-2, #honors-2-7-2-8 (section page with folder tabs); add -practice, -videos, -sims or -printables for a tab.
- js/content.js: site-wide content (year of units, classes, shared sims, Every day links, Course Info text).
- js/units/unitN.js: ONE FILE PER UNIT, both classes: decks, printables (with answer keys), sections/events, schedule. Wrapped in an IIFE so names don't collide.
- js/announcements.js: announcements per class, newest first, with a date (hide after 14 days, NEW for 3 days).
- js/practice-forces.js: Unit 3 practice generators (added to window.PRACTICE).
- js/ps.js: Physical Science unit pages (#ps, #ps-unit-N) in Riley's board format: Scale, Notes (levels in parentheses), Practice Level 1-4 + Mixed Review. Links open Google Drive files; edit PS_UNITS to add a unit or file. An item with x: 1 is an unapproved draft: it shows gray "(coming soon)" and isn't linked. When Riley approves it, change its id to the approved Drive file in the PS.# folder and drop the 1.
- js/practice.js: 16 random-number problem generators with checked answers (2% tolerance, sign hint) and worked solutions in course notation (x/y-world tables, Riley's equation forms, y_i = h, y_f = 0).
- js/decks.js: deck id -> slide PDF under files/ (no slide images; Riley 12-07).
- js/config.js: embedVideos/thumbnails true for the real site. The artifact preview sets them false and slideBundles true
  (slides packed one JS file per deck as data URIs, because an artifact upload is capped at 256 files).
- files/: student PDFs. files/<class>/unitN/ for each unit; files/Physics_Equation_Sheet.pdf is the year-long sheet.
  PUBLIC SITE RULE (Riley 12-07): practice-set keys and review-guide keys ARE posted (as `key:` on the printable).
  Quizzes, tests, their keys, lab keys and teacher schedules are NEVER posted.
- AP Physics C (class id apc): js/units/apc-unitN.js. Units marked `dated: true` show two tabs: By topic (`topics`: Notes | Practice | Answers | More practice)
  and By day (`items` of kind "day"/"off"), plus a `due` side box. Every link goes straight to Google Drive (D.pdf(title, id); D.soon(title) for
  unapproved items). Labels: slide PDFs only, "Answers" (key), "Full Solutions" (worked key). An in-place Drive update keeps the id, so no site change.
- AP online practice bank (Riley 12-18), Unit 4: generators in js/practice-apc4.js (4.1–4.2), practice-apc4b.js (4.3, 4.4), practice-apc4c.js
  (variations of our Problem Sets 4.1–4.2 and 4.3); js/practice-apc4-bank.js registers them as PRACTICE types (`ap4_<name>`) and lists them by
  section and topic group in window.APC_BANK[4]. Shown on the unit's Online Practice tab (#apc-unit-4-online); practice pages are #apc-u4-<s41|s43|s44|all or a topic group like s41a>-practice[.<type>] (each a mix).
  COPYRIGHT RULE (Riley 12-18, "Book refs public, text private"): the book-based types are our own versions credited to Knight, Ch. 11 by question
  number only. Never put the textbook's own wording, figures or answers on the site.
- tools/test_gen.js: `node tools/test_gen.js` checks that every generator gives finite answers and valid KaTeX.

## Speed, progress and the site check (Riley 12-30)

- **Script bundles:** index.html loads only the core scripts. Practice banks load on the pages that use them, from the bundle
  lists in `js/loader.js` (Honors/General practice, their midterm concept pages and MC bank, Physical Science practice, and one
  bundle per AP unit bank). A NEW practice or bank file goes in its bundle in `js/loader.js`, not in index.html. A new AP unit
  bank: add `apcN` there and N to `apcBanks`.
- **Practice progress:** `js/progress.js` (window.PROG) saves progress in the browser only (localStorage `phys:progress`).
  Practice lists show "✓ 3 right" per problem type and "✓ 2 of 5 types" per AP topic mix; unit lists start with a
  "Your progress" line with Start over; Physical Science levels show the best first-check score.
- **Site check:** `.github/workflows/site-check.yml` runs `tools/test_gen.js` and `tools/site_check.js` (opens every page,
  fails on script errors, missing files or blank pages) on every pull request and every push to main. The publish workflow
  runs it first and only merges when it passes. If a `publish` PR doesn't merge, open its Checks tab, fix what it lists, push again.

## Adding material (any Claude thread, after Riley approves it)

The site is the class hub (it replaced Canvas, 12-07). When Riley approves a student-facing file, add it here too, like Drive.

1. Branch from main: `git checkout -B claude/<topic> origin/main`.
2. PDFs: copy to `files/honors/unitN/` or `files/general/unitN/` with a short name (`3.2_Practice.pdf`, `3.2_Practice_Key.pdf`).
   Add it to `P` in `js/units/unitN.js`: `{ file: "honors/unit3/3.2_Practice.pdf", title: "3.2 Practice", key: "honors/unit3/3.2_Practice_Key.pdf" }`
   and list it in the section's `printables` (and the unit's `printables` for the side box). Replacing a file: overwrite it, same name.
3. Slide decks (Riley 12-07: PDF link only, no built-in viewer): copy the PDF to files/<class>/unitN/, add `h34: { pdf: "honors/unit3/...pdf" }`
   to js/decks.js, and set `deck: "h34"` on the section. The Notes column and By day Materials link to it.
4. Sims: copy the HTML to `sims/`, add `SIM.name = { file, title, blurb }` in the unit file, list it in `sims`.
5. Unit pages look like the AP pages (Riley 12-07): By topic (`U.topics`: Section | Topic | Notes | Practice | Answers | More practice) and By day
   (`U.schedule.days`, materials and HW links filled in by `build()` in unit3.js). Unit 2 builds its topics from `items` (topics() in unit2.js);
   a restyled deck replaces the old one by pointing its decks.js entry at the new PDF. Unit 2 (Riley 12-14) = four sections 2.1–2.4, one per deck:
   mergeSections() in unit2.js folds the old sections (it.olds) together and redirects old page links (SITE.idAlias); joined workbook PDFs come from tools/join_unit2_workbooks.py. Keys are labeled "Answers" (short key) or "Full Solutions" (worked key).
   Schedule: edit `X.schedule` in the unit file (ISO dates). Announcements: add a line to `js/announcements.js`.
6. Event ids must be unique across a class's units (use "unit4-test", not "test"). A new unit: copy `js/units/unit3.js` to `unitN.js`, change the unit number, add a `<script>` line in index.html.
7. Check: `node tools/site_check.js` (every page) and `node tools/test_gen.js` (if practice changed) and open index.html through `python3 -m http.server` (add `?today=YYYY-MM-DD` to test the schedule).
8. Commit, push the branch, open a PR, then add the `publish` label:
   `gh api repos/mrjantzphysics/class/issues/<PR>/labels -f "labels[]=publish"`.
   The "Publish approved material" workflow merges it into main and rebuilds the site. Check `gh api repos/mrjantzphysics/class/pulls/<PR> --jq .merged`
   after a minute; if it is false (usually a merge conflict), merge origin/main into the branch and push again.
   Leave the label off for changes Riley hasn't approved; those wait for Riley to merge.

Worked examples (Riley 12-10: they live in the decks): every online practice type needs at least one example slide in its deck.
`js/examples.js` is GENERATED. To link an example, add `[deck id, label, text from the example's first slide]` under the problem title
(or generator key) in `tools/examples_src.json`, then run `python3 tools/build_examples.py` (finds the page in the PDF, so moved slides
never break a link). Rerun it whenever a deck PDF changes. `node tools/audit_examples.js` lists practice types with no example.

Practice diagrams: js/diagrams.js (window.DIAG) draws labeled SVGs. A generator sets `diagram:` (shown right of the statement) and can put a figure in `steps` (free-body diagrams in solutions).
