// Unit 2: Vectors and Projectile Motion (honors + general).
(function () {
const H = unit("honors", 2), Gn = unit("general", 2);

const V = {
  bullet: { id: "tF_zv3TCT1U", title: "Bullet Fired vs. Bullet Dropped", by: "MythBusters" },
  orienteering: { id: "H3TLmTNOb5E", title: "Running Wild: Orienteering", by: "YouTube" },
  drone: { id: "BnI8x9Eum7U", title: "The Drone That Delivers to Your Backyard in Minutes", by: "YouTube" },
  truck: { id: "ZH7GpYJoptU", title: "Vector Vengeance: a ball fired backward off a moving truck", by: "MythBusters" },
  crosswind: { id: "xqKlXYsPfbE", title: "Plane Lands Sideways in Extreme Crosswind", by: "YouTube" },
  cart: { id: "MJ65_E6RqqA", title: "Where does a ball shot from a moving cart land?", by: "YouTube" },
  cliff: { id: "WDilzmazkEE", title: "Slow Motion Cliff Diving, Inis Mór", by: "Red Bull Cliff Diving" },
  longjump: { id: "T0WfsAwvTSU", title: "Mike Powell, World Long Jump Record 1991", by: "YouTube" },
  monkey: { id: "JkI1DnYGWuI", title: "The Hunter and the Monkey", by: "UMD Physics" },
  trebuchet: { id: "euIeHj2-D18", title: "Delaware trebuchet team shoots for a world record", by: "Delaware Online" },
};

const SIM = window.SIM;

// Printables: `file` is relative to files/.
const P = {
  hWorkbook: { file: "honors/Unit2_Student_Workbook.pdf", title: "Unit 2 Student Workbook", note: "Every section's practice problems" },
  hReview23: { file: "honors/Quiz_Review_Sections_2.1-2.3.pdf", title: "Quiz Review: Sections 2.1–2.3" },
  hHoriz: { file: "honors/Practice_Horizontal_Launches.pdf", title: "Horizontal Launch Practice", note: "Blank x and y tables" },
  hBridge: { file: "honors/Horizontal_Projectiles_Bridge_Lab.pdf", title: "Horizontal Projectiles Bridge Lab" },
  hRelVel: { file: "honors/Relative_Velocity_Investigation.pdf", title: "Relative Velocity Investigation", note: "Use with the Relative Velocity Lab" },
  hReviewG: { file: "honors/unit2/Unit2_Review_Guide.pdf", title: "Unit 2 Review Guide", answers: "honors/unit2/Unit2_Review_Guide_Answers.pdf", key: "honors/unit2/Unit2_Review_Guide_Full_Solutions.pdf" },
  hProject: { file: "honors/Projectile_Motion_Project_Honors.pdf", title: "Projectile Launch Project" },
  hPlanning: { file: "honors/Unit2_Project_Planning.pdf", title: "Project Planning Pages" },
  gWorkbook: { file: "general/General_Unit2_Student_Workbook.pdf", title: "Unit 2 Student Workbook", note: "Every section's practice problems" },
  gEqSheet: { file: "general/General_Unit2_Equation_Sheet.pdf", title: "Unit 2 Equation Sheet" },
  gReview23: { file: "general/General_Quiz_Review_Sections_2.1-2.3.pdf", title: "Quiz Review: Sections 2.1–2.3" },
  gHoriz: { file: "general/General_Practice_Horizontal_Launches.pdf", title: "Horizontal Launch Practice", note: "Blank x and y tables" },
  gBridge: { file: "general/General_Horizontal_Projectiles_Bridge_Lab.pdf", title: "Horizontal Projectiles Bridge Lab" },
  gCatchUp: { file: "general/General_Unit2_Catch-Up_Guide_Sections_2.1-2.5.pdf", title: "Catch-Up Guide: Sections 2.1–2.5", note: "Missed class? Start here" },
  gReviewG: { file: "general/unit2/Unit2_Review_Guide.pdf", title: "Unit 2 Review Guide", answers: "general/unit2/Unit2_Review_Guide_Answers.pdf", key: "general/unit2/Unit2_Review_Guide_Full_Solutions.pdf" },
  gExtension: { file: "general/General_Unit2_Honors_Extension_Packet.pdf", title: "Challenge Packet", note: "Extra problems that go further" },
};

// Workbook split by section (Riley 12-08): one PDF per section, answers at the end.
const WB = (cls, secs) => secs.map(n => ({ file: `${cls}/unit2/workbook/${cls === "honors" ? "Honors" : "General"}_${n}_Workbook.pdf`, title: `${n} Workbook`, note: "Problems, then answers at the end",
  full: `${cls}/unit2/workbook/${cls === "honors" ? "Honors" : "General"}_${n}_Full_Solutions.pdf`, fullTitle: `${n} Workbook Full Solutions` }));
H.items = [
  { kind: "section", sec: "2.1", title: "Scalars and Vectors", deck: "h2vec", videos: [V.bullet],
    sims: [SIM.vector], printables: WB("honors", ["2.1"]), practice: ["scalarVector"],
    summary: "A scalar has only a size. A vector has a size and a direction. Why a dropped ball and a launched ball land together." },
  { kind: "section", sec: "2.2", title: "Drawing and Adding Vectors", deck: "h2vec", videos: [V.orienteering],
    sims: [SIM.vector], printables: WB("honors", ["2.2"]), practice: ["perpWalk", "graphicalAdd"],
    summary: "Draw vectors to scale, add them tip-to-tail, and find the resultant of two perpendicular vectors." },
  { kind: "section", sec: "2.3", title: "Resolving Vectors into Components", deck: "h2vec",
    sims: [SIM.vector], printables: WB("honors", ["2.3"]), practice: ["components", "fromComponents", "nameDirection"],
    summary: "Use SOH-CAH-TOA to split a vector into x and y parts, and put parts back together." },
  { kind: "event", id: "quiz-2-1", title: "Quiz: Sections 2.1–2.3", printables: [P.hReview23],
    practice: ["scalarVector", "perpWalk", "components", "fromComponents"],
    summary: "Full-period quiz on scalars and vectors, adding vectors and components." },
  { kind: "section", sec: "2.4", title: "Adding Vectors with Components", deck: "h2vec", videos: [V.drone],
    sims: [SIM.vector], printables: WB("honors", ["2.4"]), practice: ["addComponents"],
    summary: "Add vectors that aren't perpendicular by adding their x and y components." },
  { kind: "section", sec: "2.5", title: "Relative Velocity: Boats and Rivers", deck: "h2rel", videos: [V.truck],
    sims: [SIM.relvel], printables: [...WB("honors", ["2.5"]), P.hRelVel], practice: ["relVelPerp", "crossTime"],
    summary: "Velocity depends on who's watching. Add a boat's velocity and a river's velocity." },
  { kind: "section", sec: "2.6", title: "Relative Velocity with Angles", deck: "h2rel", videos: [V.crosswind],
    sims: [SIM.relvel], printables: [...WB("honors", ["2.6"]), P.hRelVel], practice: ["relVelAngle"],
    summary: "Aim upstream to land directly across. Fly a heading that cancels a crosswind." },
  { kind: "event", id: "quiz-2-4", title: "Quiz: Sections 2.4–2.6",
    practice: ["addComponents", "relVelPerp", "relVelAngle"],
    summary: "Full-period quiz on adding vectors with components and relative velocity." },
  { kind: "event", id: "bridge-lab", title: "Horizontal Projectiles Bridge Lab", printables: [P.hBridge],
    sims: [SIM.projectile],
    summary: "Ping-pong balls off the bridge: does horizontal speed change the fall time?" },
  { kind: "section", sec: "2.7–2.8", title: "Horizontal Launches", deck: "h79", videos: [V.cart],
    sims: [SIM.projectile], printables: [...WB("honors", ["2.7", "2.8"]), P.hHoriz], practice: ["horizLaunch", "horizBackward", "hitTarget", "deriveHoriz", "propU2"],
    summary: "Split a launch into an x-world and a y-world, then solve with the four-step routine: set up, map the route, follow it, check." },
  { kind: "section", sec: "2.9", title: "Velocity During Flight", deck: "h79", videos: [V.cliff],
    sims: [SIM.projectile], printables: WB("honors", ["2.9"]), practice: ["velFlight"],
    summary: "Find the velocity components, speed and direction at any moment, including at impact." },
  { kind: "section", sec: "2.10–2.12", title: "Angled Launches", deck: "h10", videos: [V.longjump, V.monkey],
    sims: [SIM.projectile], printables: WB("honors", ["2.10", "2.11", "2.12"]), practice: ["angledLevel", "cliffAngled", "workBackward", "clearWall", "deriveAngled", "propU2"],
    summary: "Launches at an angle on level ground and from a height. Find t with the quadratic formula or with Desmos, and work backward to a launch speed." },
  { kind: "event", id: "review", title: "Unit 2 Review", deck: "h13", printables: [P.hReviewG],
    summary: "Targeted practice before the unit test." },
  { kind: "event", id: "test", title: "Unit Test",
    summary: "The Unit 2 test." },
  { kind: "event", id: "project", title: "Projectile Launch Project", deck: "h14", videos: [V.trebuchet],
    sims: [SIM.projectile], printables: [P.hProject, P.hPlanning], practice: ["workBackward", "cliffAngled"],
    summary: "Find your launcher's speed with only a meter stick, then hit a target from the balcony." },
];
H.printables = [];

Gn.items = [
  { kind: "section", sec: "2.1", title: "Scalars and Vectors", deck: "g2vec", videos: [V.bullet],
    sims: [SIM.vector], printables: [...WB("general", ["2.1"]), P.gCatchUp], practice: ["scalarVector"],
    summary: "A scalar has only a size. A vector has a size and a direction." },
  { kind: "section", sec: "2.2", title: "Drawing and Adding Vectors", deck: "g2vec", videos: [V.orienteering],
    sims: [SIM.vector], printables: [...WB("general", ["2.2"]), P.gCatchUp], practice: ["perpWalk", "graphicalAdd"],
    summary: "Draw vectors to scale, add them tip-to-tail, and find the resultant of two perpendicular vectors." },
  { kind: "section", sec: "2.3", title: "Resolving Vectors into Components", deck: "g2vec",
    sims: [SIM.vector], printables: [...WB("general", ["2.3"]), P.gCatchUp], practice: ["components", "nameDirection"],
    summary: "Use SOH-CAH-TOA to split a vector into x and y parts." },
  { kind: "event", id: "quiz-2-1", title: "Quiz: Sections 2.1–2.3", printables: [P.gReview23],
    practice: ["scalarVector", "perpWalk", "components"],
    summary: "Full-period quiz on scalars and vectors, adding vectors and components." },
  { kind: "section", sec: "2.4", title: "Resultants from Components", deck: "g2vec", videos: [V.drone],
    sims: [SIM.vector], printables: [...WB("general", ["2.4"]), P.gCatchUp], practice: ["multiLeg", "fromComponents"],
    summary: "Add up the east-west and north-south parts, then find the resultant's size and direction." },
  { kind: "section", sec: "2.5", title: "Relative Velocity: Boats and Rivers", deck: "g2rel", videos: [V.truck],
    sims: [SIM.relvel], printables: [...WB("general", ["2.5"]), P.gCatchUp], practice: ["relVelPerp", "crossTime"],
    summary: "Velocity depends on who's watching. Add a boat's velocity and a river's velocity." },
  { kind: "event", id: "quiz-2-4", title: "Quiz: Sections 2.4–2.5",
    practice: ["multiLeg", "fromComponents", "relVelPerp"],
    summary: "Full-period quiz on resultants from components and relative velocity." },
  { kind: "event", id: "bridge-lab", title: "Horizontal Projectiles Bridge Lab", printables: [P.gBridge],
    sims: [SIM.projectile],
    summary: "Ping-pong balls off the bridge: does horizontal speed change the fall time?" },
  { kind: "section", sec: "2.6", title: "Horizontal Launches: x and y Columns", deck: "g2hor", videos: [V.cart],
    sims: [SIM.projectile], printables: WB("general", ["2.6"]), practice: ["horizLaunch"],
    summary: "Split the motion into an x column and a y column linked by time." },
  { kind: "section", sec: "2.7", title: "Horizontal Launch Practice", deck: "g2hor",
    sims: [SIM.projectile], printables: [...WB("general", ["2.7"]), P.gHoriz], practice: ["horizBackward", "hitTarget", "propU2"],
    summary: "More horizontal launches, including working from where it lands." },
  { kind: "section", sec: "2.8", title: "Velocity During Flight", deck: "g2hor", videos: [V.cliff],
    sims: [SIM.projectile], printables: WB("general", ["2.8"]), practice: ["velFlightGeneral"],
    summary: "The horizontal velocity stays the same. The vertical velocity changes by 9.8 m/s every second." },
  { kind: "section", sec: "2.9", title: "Marble off the Table Lab", deck: "g09",
    sims: [SIM.projectile], printables: WB("general", ["2.9"]), practice: ["marbleTable"],
    summary: "Predict where a marble will land, then test it." },
  { kind: "section", sec: "2.10", title: "Angled Launches: Split and Symmetry", deck: "g2ang",
    sims: [SIM.projectile], printables: WB("general", ["2.10"]), practice: ["angledSplit"],
    summary: "Split the launch velocity into parts. The way up mirrors the way down." },
  { kind: "section", sec: "2.11", title: "Level Ground Launches with Desmos", deck: "g2ang", videos: [V.longjump],
    sims: [SIM.projectile], printables: WB("general", ["2.11"]), practice: ["angledLevel", "clearWall", "propU2"],
    summary: "Time of flight, maximum height and range, with Desmos to check." },
  { kind: "event", id: "review", title: "Unit 2 Review", deck: "g12", printables: [P.gReviewG, P.gExtension],
    summary: "Practice everything before the unit test." },
  { kind: "event", id: "test", title: "Unit Test",
    summary: "The Unit 2 test." },
  { kind: "event", id: "project", title: "Projectile Launch Project", deck: "g13", videos: [V.trebuchet],
    sims: [SIM.projectile], practice: ["horizBackward", "angledLevel"],
    summary: "Measure your launcher's speed, then predict and hit a target." },
];
Gn.printables = [P.gEqSheet, P.gCatchUp, P.gExtension];

// Riley 12-14: four sections per class, one per slide deck, keeping the original numbers as ranges
// ("2.1–2.4 Vectors"). The old sections' files, practice and links merge into one page; old page links redirect.
SITE.idAlias = SITE.idAlias || {};
function mergeSections(U, cls, groups) {
  const out = [], made = {}, Cap = cls === "honors" ? "Honors" : "General";
  U.items.forEach(it => {
    if (it.kind !== "section") { out.push(it); return; }
    const gi = groups.findIndex(g => g.decks.includes(it.deck)), g = groups[gi];
    let m = made[gi];
    if (!m) { m = made[gi] = { kind: "section", sec: "", title: g.title, deck: g.decks[0], videos: [], sims: [], printables: [], practice: [], olds: [], summary: g.summary }; out.push(m); }
    m.olds.push(it.sec);
    ["videos", "sims", "practice"].forEach(k => (it[k] || []).forEach(v => m[k].includes(v) || m[k].push(v)));
    (it.printables || []).forEach(f => { if (!f.full && !m.printables.some(x => x.file === f.file)) m.printables.push(f); });
  });
  out.filter(x => x.olds).forEach(m => {
    const first = m.olds[0].split("–")[0], last = m.olds[m.olds.length - 1].split("–").pop(), rng = first === last ? first : `${first}–${last}`, fn = rng.replace("–", "-");
    m.sec = rng;
    // one workbook per section: the old sections' workbook PDFs joined in order (tools/join_unit2_workbooks.py)
    m.printables.unshift({ file: `${cls}/unit2/workbook/${Cap}_${fn}_Workbook.pdf`, title: `${rng} Workbook`, note: "Problems, then answers at the end",
      full: `${cls}/unit2/workbook/${Cap}_${fn}_Full_Solutions.pdf`, fullTitle: `${rng} Workbook Full Solutions` });
    const id = rng.replace(/[.–]/g, "-");
    m.olds.forEach(o => { const oid = o.replace(/[.–]/g, "-"); if (oid !== id) (SITE.idAlias[cls] = SITE.idAlias[cls] || {})[oid] = id; });
  });
  U.items = out;
}
mergeSections(H, "honors", [
  { decks: ["h2vec"], title: "Vectors", summary: "Scalars and vectors, adding vectors, and splitting vectors into components." },
  { decks: ["h2rel"], title: "Relative Velocity", summary: "Boats and rivers, and relative velocity with angles." },
  { decks: ["h79"], title: "Horizontal Launches", summary: "Horizontal launches and velocity during flight." },
  { decks: ["h10"], title: "Angled Launches", summary: "Angled launches on level ground and from a height." }]);
mergeSections(Gn, "general", [
  { decks: ["g2vec"], title: "Vectors", summary: "Scalars and vectors, adding vectors, and components." },
  { decks: ["g2rel"], title: "Relative Velocity", summary: "Boats and rivers." },
  { decks: ["g2hor", "g09"], title: "Horizontal Launches", summary: "Horizontal launches, velocity during flight, and the Marble off the Table Lab." },
  { decks: ["g2ang"], title: "Angled Launches", summary: "Split and symmetry, and level ground launches with Desmos." }]);

// Workbook problems by section, from the workbook's problem marks:
// C = ● Core, P = ○ More practice, X = ★ Challenge.
// Workbook problems by section, from the workbook's problem marks:
// C = ● Core, P = ○ More practice, X = ★ Challenge.
SITE.workbook = SITE.workbook || {};
Object.assign(SITE.workbook, {
  honors: {"2.1": {"C": [1, 2, 3, 5], "P": [4], "X": []}, "2.2": {"C": [1, 2, 4, 9], "P": [3, 5, 6, 7], "X": [8]}, "2.3": {"C": [1, 2, 4, 9, 10, 11], "P": [3, 5, 6, 7], "X": [8]}, "2.4": {"C": [1, 2, 8, 9, 10], "P": [3, 4, 5, 6], "X": [7]}, "2.5": {"C": [1, 2, 6, 7, 8], "P": [3, 4, 5], "X": []}, "2.6": {"C": [1, 2, 3, 5, 7, 9], "P": [4, 6, 8], "X": []}, "2.7": {"C": [1, 2, 3, 4, 7, 12], "P": [5, 8, 9, 10, 11], "X": [6]}, "2.8": {"C": [1, 2, 4, 8, 9, 10], "P": [3, 5, 6, 7, 11, 12, 13], "X": [14, 15]}, "2.9": {"C": [1, 3, 7, 12, 13, 14], "P": [2, 4, 5, 6, 8, 9, 10, 11], "X": []}, "2.10": {"C": [1, 2, 5, 7, 8, 9], "P": [3, 4, 6], "X": []}, "2.11": {"C": [1, 2, 4, 5, 7], "P": [3, 8, 9], "X": [6]}, "2.12": {"C": [1, 2, 3, 7, 8, 9], "P": [4, 5], "X": [6]}},
  general: {"2.1": {"C": [1, 2, 3, 5, 9, 12], "P": [4, 6, 7, 8, 10], "X": [11]}, "2.2": {"C": [1, 2, 3, 4, 9], "P": [5, 6, 7], "X": [8]}, "2.3": {"C": [1, 2, 3, 5, 7, 12], "P": [4, 6, 8, 9, 10], "X": [11]}, "2.4": {"C": [1, 2, 4, 8, 10], "P": [3, 5, 6, 7], "X": [9]}, "2.5": {"C": [1, 2, 3, 4, 5, 10], "P": [6, 7, 8], "X": [9]}, "2.6": {"C": [1, 2, 5, 6, 7, 11], "P": [3, 4, 8, 9], "X": [10]}, "2.7": {"C": [1, 2, 3, 4, 5, 11], "P": [6, 7, 8, 9], "X": [10]}, "2.8": {"C": [1, 2, 4, 6, 7, 9], "P": [3, 5], "X": [8]}, "2.9": {"C": [1, 2, 3, 4, 5, 8], "P": [6], "X": [7]}, "2.10": {"C": [1, 2, 3, 5, 7, 8, 11], "P": [4, 6, 9], "X": [10]}, "2.11": {"C": [1, 2, 4, 5, 6, 8], "P": [3], "X": [7]}},
});

// Unit 2 side-column links (the workbook, plus the general Unit 2 equation sheet).
H.everyday = [];
Gn.everyday = [P.gEqSheet];

// ---------- By topic (modeled on the AP Physics C pages, Riley 12-07). Unit 2 has no dated schedule. ----------
// One row group per slide deck; sections that share a deck are grouped. Deck PDFs are listed in js/decks.js.
function topics(U, cls, wb) {
  const out = [], pendingLab = [];
  U.items.forEach(it => {
    const id = it.kind === "section" ? it.sec.replace(/[.–]/g, "-").replace(/-+/g, "-") : it.id;
    const href = `#${cls}-${id}`;
    const gens = practiceLinks(cls, id, it.practice);
    const practice = (it.printables || []).map(f => ({ title: f.title, url: "files/" + f.file }));
    // Riley 12-08: worked "Full Solutions" for each workbook section, indented under that workbook.
    const full = (it.printables || []).filter(f => f.full).map(f => ({ title: f.fullTitle, url: "files/" + f.full }));
    if (it.kind === "section") {
      practice.push(...pendingLab.splice(0));
      const last = out[out.length - 1];
      if (last && last.deck && last.deck === it.deck) {   // same deck: add the section to that group
        last.secs.push([it.sec, it.title, href]); last.more.push(gens);
        last.notes.forEach(n => { n.title = `${last.secs[0][0].split("–")[0]}–${it.sec.split("–").pop()} Slides`; });
        // Riley 12-08: the slides span the group, but Practice and Answers stay in their own section's row.
        last.psec.push(practice.filter(x => !last.psec.flat().some(y => y.url === x.url))); last.ksec.push(full);   // a shared handout is listed once, in its first section
        return;
      }
      out.push({ deck: it.deck, secs: [[it.sec, it.title, href]],
        notes: it.deck && deckHref(it.deck) ? [{ title: `${it.sec} Slides`, url: deckHref(it.deck) }] : [],
        practice, keys: full, psec: [practice.slice()], ksec: [full], more: [gens] });
    } else if (it.id.startsWith("quiz")) {
      // Riley 12-08: no quiz rows in By Topic; a quiz review handout goes with the last section it covers.
      const last = out[out.length - 1];
      if (last && last.psec) practice.forEach(x => { const ps = last.psec[last.psec.length - 1]; if (!ps.some(y => y.url === x.url)) ps.push(x); if (!last.practice.some(y => y.url === x.url)) last.practice.push(x); });
      return;
    } else if (!/^(test|review|project)$/.test(it.id)) {
      pendingLab.push(...practice);   // Riley 12-08: labs/investigations are not separate rows; the handout goes with the next section
      return;
    } else {
      out.push({ label: it.id.startsWith("quiz") ? "Quiz" : it.id === "test" ? "Test" : it.id === "review" ? "Review" : it.id === "project" ? "Project" : "Lab",
        title: it.title, href, notes: it.deck && deckHref(it.deck) ? [{ title: `${it.id === "review" ? "Review" : it.id === "project" ? "Project" : it.title} Slides`, url: deckHref(it.deck) }] : [], practice,
        keys: (it.printables || []).flatMap(f => [f.answers && { title: "Answers", url: "files/" + f.answers }, f.key && { title: "Full Solutions", url: "files/" + f.key }]).filter(Boolean), more: gens });
    }
  });
  U.topics = out;
  U.topicIntro = "Everything for each section in one place. Study from the slides, then work that section's workbook problems (listed on each section page). Online practice gives you new numbers every time, with worked solutions.";
}
topics(H, "honors", { title: "Workbook", url: "files/" + P.hWorkbook.file });
topics(Gn, "general", { title: "Workbook", url: "files/" + P.gWorkbook.file });
})();
