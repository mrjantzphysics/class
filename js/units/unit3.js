// Unit 3: Forces and Newton's Laws (honors + general).
// Student-facing files only. Practice and review-guide keys are posted (Riley, 12-07);
// quizzes, tests, their keys, and lab keys stay off the site.
(function () {
const H = unit("honors", 3), Gn = unit("general", 3);


SIM.fbd = { file: "sims/fbd-lab.html", title: "Free-Body Diagram Lab", blurb: "Explore the forces, then build free-body diagrams and check them." };

const V = {
  pairs: { id: "6KBSCNeMUrk", title: "Can he push himself forward? (mop bucket, umbrella and leaf blower)", by: "YouTube" },
};

// Printables. `file` is relative to files/. `key` adds an "answer key" link next to it.
const h = "honors/unit3/", g = "general/unit3/";
const P = {
  hPreview: { file: h + "3.1_Preview.pdf", title: "3.1 Preview", key: h + "3.1_Preview_Answers.pdf" },
  hPucks: { file: h + "Hover_Pucks.pdf", title: "Hover Pucks: Balanced vs. Unbalanced Forces" },
  hP31: { file: h + "3.1_Practice.pdf", title: "3.1 Practice", key: h + "3.1_Practice_Key.pdf" },
  hP32: { file: h + "3.2_Practice.pdf", title: "3.2 Practice", key: h + "3.2_Practice_Key.pdf" },
  hGroup: { file: h + "3.1-3.2_Group_Practice.pdf", title: "3.1–3.2 Group Practice", note: "In-class partner sheet" },
  hP313: { file: h + "3.1-3.3_Practice.pdf", title: "3.1–3.3 Practice", key: h + "3.1-3.3_Practice_Key.pdf" },
  hP34: { file: h + "3.4_Practice.pdf", title: "3.4 Practice: Interacting Objects", key: h + "3.4_Practice_Key.pdf" },
  hLab: { file: h + "3.4_Connected_Carts_Lab.pdf", title: "3.4 Connected Carts Lab" },
  hReview: { file: h + "Unit3_Review_Guide.pdf", title: "Unit 3 Review Guide", key: h + "Unit3_Review_Guide_Key.pdf", note: "Answers at the end; worked key linked" },
  gPreview: { file: g + "3.1_Preview.pdf", title: "3.1 Preview", key: g + "3.1_Preview_Answers.pdf" },
  gPucks: { file: g + "Hover_Pucks.pdf", title: "Hover Pucks: Balanced vs. Unbalanced Forces" },
  gP31: { file: g + "3.1_Practice.pdf", title: "3.1 Practice", key: g + "3.1_Practice_Key.pdf" },
  gP32: { file: g + "3.2_Practice.pdf", title: "3.2 Practice", key: g + "3.2_Practice_Key.pdf" },
  gGroup: { file: g + "3.1-3.2_Group_Practice.pdf", title: "3.1–3.2 Group Practice", note: "In-class partner sheet" },
  gP313: { file: g + "3.1-3.3_Practice.pdf", title: "3.1–3.3 Practice", key: g + "3.1-3.3_Practice_Key.pdf" },
  gP34: { file: g + "3.4_Practice.pdf", title: "3.4 Practice: Interacting Objects", key: g + "3.4_Practice_Key.pdf" },
  gLab: { file: g + "3.4_Connected_Carts_Lab.pdf", title: "3.4 Connected Carts Lab" },
  gReview: { file: g + "Unit3_Review_Guide.pdf", title: "Unit 3 Review Guide", key: g + "Unit3_Review_Guide_Key.pdf", note: "Answers at the end; worked key linked" },
};

// Riley 12-08: "make links for these problem types that then take them worked examples and online practice"
// Each test problem type gets its own page (#<cls>-unit3-test-tN): worked examples, review-guide problems, online practice.
// ex = [deck, slide page, name]; practice = [section id, generator key]; guide = review guide problem numbers.
const H_TYPES = [
  { name: "Pulling or pushing on a level floor", guide: "1–4",
    ex: [["h32", 8, "Pulling a sled from rest"], ["h32", 15, "Pulling a box at an angle"], ["h32", 22, "Pushing a box from rest"], ["h31", 31, "Pushing down on a handle"]],
    board: true, practice: [["3-2", "angledPull"], ["3-2", "levelPull"], ["3-2", "derivePull"]] },
  { name: "Moving straight up or down, with kinematics", guide: "5–8",
    ex: [["h32", 7, "A crate on a crane"], ["h32", 25, "A scale in an elevator"], ["h32", 26, "An elevator from a v–t graph"]],
    board: true, practice: [["3-2", "elevator"], ["3-2", "deriveLift"]] },
  { name: "A ramp with friction", guide: "9–12",
    ex: [["h33", 7, "Shoving a box up a rough ramp"], ["h33", 10, "Sliding down any ramp"]],
    practice: [["3-3", "rampFriction"], ["3-3", "deriveRamp"], ["3-3", "rampPushConst"]] },
  { name: "A cart on a track pulled by a hanging mass", guide: "13–16",
    ex: [["h34", 13, "A cart pulled by a hanging mass"], ["h34", 30, "A pulley on a rough table"]],
    practice: [["3-4", "cartHanger"], ["3-4", "deriveCart"]] },
];
const G_TYPES = [   // same order as the general test (Riley 12-08: review guide = 4 problems of each type)
  { name: "Moving straight up or down", guide: "1–4",
    ex: [["g32", 7, "A crate on a crane"], ["g32", 25, "A scale in an elevator"]],
    practice: [["3-2", "elevator"]] },
  { name: "Pulling or pushing on a level floor", guide: "5–8",
    ex: [["g32", 8, "Pulling a sled from rest"], ["g32", 20, "Pushing a box from rest"], ["g32", 23, "Dragging a bag at a steady speed"]],
    practice: [["3-2", "levelPull"], ["3-2", "speedAfterPush"]] },
  { name: "A ramp", guide: "9–12",
    ex: [["g33", 4, "A wagon rolls down a ramp"], ["g33", 7, "Ranking ramps"]],
    practice: [["3-3", "rampFrictionless"], ["3-3", "rampPushConst"]] },
];
const typeList = (cls, T) => "<ul>" + T.map((t, i) => `<li><a href="#${cls}-unit3-test-t${i + 1}">${t.name} ›</a></li>`).join("") + "</ul>";

// Riley 12-08: one box, test format with the matching practice and links under each part.
const FL = (cls) => { const f = cls + "/unit3/", x = (h, t) => `<a href="files/${h}" target="_blank" rel="noopener">${t}</a>`;
  return { rg: `${x(f + "Unit3_Review_Guide.pdf", "Unit 3 Review Guide")} (${x(f + "Unit3_Review_Guide_Key.pdf", "Full Solutions")})`,
    eq: x("Physics_Equation_Sheet.pdf", "equation sheet"), mc: `<a href="#${cls}-midterm-test-u3">Unit 3 Multiple Choice Practice</a>`,
    er: `<a href="#${cls}-prep">Unit 3 Extended Response</a> (two of each problem type)`,   // Riley 12-10
    desmos: `<a href="https://www.desmos.com/calculator" target="_blank" rel="noopener">Desmos</a>` }; };
const sub = xs => `<ul>${xs.map(x => `<li>${x}</li>`).join("")}</ul>`;
const typeLinks = (cls, T) => T.map((t, i) => `<a href="#${cls}-unit3-test-t${i + 1}">${t.name} ›</a>`);

H.items = [
  { kind: "section", sec: "3.1", title: "Forces and Free-Body Diagrams", deck: "h31", sims: [SIM.fbd],
    printables: [P.hP31, P.hPucks], practice: ["drawFBD", "normalForce"],
    summary: "Name every force and who exerts it, draw free-body diagrams, and decide when forces are balanced." },
  { kind: "event", id: "quiz-1", title: "Quiz 1: Section 3.1", printables: [P.hP31], practice: ["normalForce"],
    summary: "Full-period quiz on forces and free-body diagrams." },
  { kind: "section", sec: "3.2", title: "Newton's Second Law", deck: "h32", sims: [SIM.fbd],
    printables: [P.hP32, P.hGroup], practice: ["levelPull", "angledPull", "elevator", "speedAfterPush", "derivePull", "deriveLift", "propU3"],
    summary: "Write the net force equation for each axis in symbols, derive, then solve. Angled pulls and elevators." },
  { kind: "event", id: "board-examples", title: "3.1–3.2 Board Examples", deck: "hb1",
    printables: [{ file: h + "3.1-3.2_Board_Examples_Solutions.pdf", title: "Board Examples Full Solutions" }], practice: ["levelPull", "angledPull", "elevator"],
    summary: "The example problems we worked at the board. Every one starts with a derivation." },
  { kind: "section", sec: "3.3", title: "Ramps and Friction", deck: "h33", sims: [SIM.fbd],
    printables: [P.hP313], practice: ["rampFrictionless", "rampFriction", "staticKinetic", "rampPushConst", "deriveRamp"],
    summary: "Tilt the axes on a ramp." },
  { kind: "section", sec: "3.4", title: "Interacting Objects", deck: "h34", videos: [V.pairs], sims: [SIM.fbd],
    printables: [P.hP34], practice: ["thirdLaw", "cartHanger", "twoBlocks", "deriveCart", "roughTable", "tableTrain", "rampHanger", "sledsRamp", "stackedBlocks"],
    summary: "Third-law pairs. For connected objects, use the system for acceleration and one object for the internal forces." },
  { kind: "event", id: "quiz-2", title: "Quiz 2: Sections 3.2–3.3", printables: [P.hP313], practice: ["levelPull", "angledPull", "rampFriction", "thirdLaw"],
    summary: "Full-period quiz on the second law, ramps and third-law concepts." },
  { kind: "event", id: "unit3-review", title: "Unit 3 Review", printables: [P.hReview],
    summary: "Four problem types like the test, plus quick Newton's-law multiple choice." },
  { kind: "event", id: "unit3-test", title: "Unit 3 Test", printables: [P.hReview],
    summary: "Bring your equation sheet. Study with the Unit 3 Review Guide.",
    format: [
      "~" + `${FL("honors").eq[0].toUpperCase() === "<" ? FL("honors").eq.replace(">equation sheet<", ">Equation sheet<") : FL("honors").eq}`,
      `~Calculator or ${FL("honors").desmos}`,
      "<b>Part 1:</b> 10 multiple choice on Newton's laws" + sub([FL("honors").mc]),
      "<b>Part 2:</b> 4 problems: (a) derive, then solve; (b) use your expression to decide how a quantity changes" +
        sub([FL("honors").er + sub(typeLinks("honors", H_TYPES))]),
    ], review: [FL("honors").rg], types: H_TYPES,
    online: [{ title: "Unit 3 Multiple Choice Practice (online)", url: "#honors-midterm-test-u3" }, { title: "Unit 3 Extended Response (online)", url: "#honors-prep" }] },
];
H.printables = [P.hP31, P.hP32, P.hP313, P.hReview];

Gn.items = [
  { kind: "section", sec: "3.1", title: "Forces and Free-Body Diagrams", deck: "g31", sims: [SIM.fbd],
    printables: [P.gP31, P.gPucks], practice: ["drawFBD", "normalForce"],
    summary: "Name every force and who exerts it, draw free-body diagrams, and decide when forces are balanced." },
  { kind: "event", id: "quiz-1", title: "Quiz 1: Section 3.1", printables: [P.gP31], practice: ["normalForce"],
    summary: "Full-period quiz on forces and free-body diagrams." },
  { kind: "section", sec: "3.2", title: "Newton's Second Law", deck: "g32", sims: [SIM.fbd],
    printables: [P.gP32, P.gGroup], practice: ["levelPull", "elevator", "speedAfterPush", "propU3"],
    summary: "Write the net force equation, then solve for the acceleration or a force." },
  { kind: "section", sec: "3.3", title: "Ramps", deck: "g33", sims: [SIM.fbd],
    printables: [P.gP313], practice: ["rampFrictionless", "staticKinetic", "rampPushConst"],
    summary: "Split gravity on a ramp into parts." },
  { kind: "section", sec: "3.4", title: "Interacting Objects", deck: "g34", videos: [V.pairs], sims: [SIM.fbd],
    printables: [P.gP34], practice: ["thirdLaw", "cartHanger", "twoBlocks"],
    summary: "Third-law pairs, and objects that move together." },
  { kind: "event", id: "quiz-2", title: "Quiz 2: Sections 3.2–3.3", printables: [P.gP313], practice: ["levelPull", "elevator", "rampFrictionless", "thirdLaw"],
    summary: "Full-period quiz on the second law, ramps and third-law concepts." },
  { kind: "event", id: "unit3-review", title: "Unit 3 Review", printables: [P.gReview],
    summary: "Practice problems and multiple choice for the unit test." },
  { kind: "event", id: "unit3-test", title: "Unit 3 Test", printables: [P.gReview],
    summary: "Bring your equation sheet. Study with the Unit 3 Review Guide.",
    format: [
      "~" + `${FL("general").eq[0].toUpperCase() === "<" ? FL("general").eq.replace(">equation sheet<", ">Equation sheet<") : FL("general").eq}`,
      `~Calculator or ${FL("general").desmos}`,
      "<b>Part 1:</b> 8 multiple choice on Newton's laws (one on connected objects)" + sub([FL("general").mc]),
      "<b>Part 2:</b> 3 problems: (a) draw the free-body diagram; (b) calculate; (c) a follow-up question" +
        sub([FL("general").er + sub(typeLinks("general", G_TYPES))]),
    ], review: [FL("general").rg], types: G_TYPES,
    online: [{ title: "Unit 3 Multiple Choice Practice (online)", url: "#general-midterm-test-u3" }, { title: "Unit 3 Extended Response (online)", url: "#general-prep" }] },
];
Gn.printables = [P.gP31, P.gP32, P.gP313, P.gReview];

H.everyday = Gn.everyday = [];

// Riley 12-08: "make some recommendations ... of where they can go to study and prep" (Unit 3 Test page)
window.STUDY = (cls) => {
  const f = cls + "/unit3/", a = (h, t) => `<a href="${h}">${t}</a>`, x = (h, t) => `<a href="files/${h}" target="_blank" rel="noopener">${t}</a>`;
  const hon = cls === "honors";
  return [
    `${x(f + "Unit3_Review_Guide.pdf", "Unit 3 Review Guide")} (${x(f + "Unit3_Review_Guide_Key.pdf", "Full Solutions")})`,
    `${a(`#${cls}-midterm-test-u3`, "Unit 3 Multiple Choice Practice")}`,
    `${a(`#${cls}-prep`, "Unit 3 Extended Response")}`,
    `${x("Physics_Equation_Sheet.pdf", "Equation Sheet")}`,
  ];
};

// Riley 12-08: the test format, short, on By Day and By Topic
const H_FMT = ["40 minutes, one class period", "10 multiple choice on Newton's laws", "4 problems, two parts each: (a) derive an expression, then solve; (b) use your expression to decide how a quantity changes"];
const G_FMT = ["40 minutes, one class period", "8 multiple choice on Newton's laws", "3 problems, three parts each: (a) draw the free-body diagram; (b) calculate; (c) a follow-up question"];

// Schedule. days: [date, in class, HW, link to item id (optional), bold?]. A row ["break", text] spans the table.
// assess: [date, item, information, content]. Today's row is highlighted on the site.
const NOTE = "Homework is checked daily for progress. It is not graded. Only the items in this table are collected and graded.";
H.schedule = {
  note: NOTE,
  assess: [
    ["2026-11-24", "Quiz 1", "Full period", "3.1"],
    ["2026-12-04", "Quiz 2", "Full period", "3.2–3.3, third law concepts"],
    ["2026-12-11", "Unit 3 test", "", "Unit 3", true],
    ["2026-12-11", "Test review guide", "Due at the test", "3.1–3.4"],
  ],
  days: [
    ["2026-11-16", "Unit 2 Test: Second Attempt (full period)", ""],
    ["2026-11-17", "3.1 Forces and free-body diagrams", "3.1 Practice", "3-1"],
    ["2026-11-18", "Finish 3.1 · Hover Pucks: balanced vs. unbalanced forces", "Finish 3.1 Practice", "3-1"],
    ["2026-11-19", "3.2 Newton's second law", "3.2 Practice, sheet 1", "3-2"],
    ["2026-11-20", "Work day: Elevator activity, then 3.2 Practice", "3.2 Practice, sheet 2", "3-2"],
    ["2026-11-23", "Work day: Quiz 1 practice (3.1)", "Study for Quiz 1", "quiz-1"],
    ["2026-11-24", "Quiz 1 (3.1)", "", "quiz-1", true],
    ["break", "Wed 11/25 – Fri 11/27 · No school (Thanksgiving)"],
    ["2026-11-30", "3.2 example problems at the board", "Finish 3.2 Practice", "board-examples"],
    ["2026-12-01", "3.3 Friction and inclines · Newton's third law concepts", "3.1–3.3 Practice", "3-3"],
    ["2026-12-02", "Work day: 3.1–3.3 Practice", "Finish 3.1–3.3 Practice · Study for Quiz 2", "3-3"],
    ["2026-12-03", "Work day: 3.1–3.3 Practice", "Study for Quiz 2", "3-3"],
    ["2026-12-04", "Quiz 2 (3.2–3.3, third law concepts)", "", "quiz-2", true],
    ["2026-12-07", "3.4 Interacting objects · Modified Atwood example at the board", "", "3-4"],
    ["2026-12-08", "Begin reviewing: Unit 3 Review Guide", "Unit 3 Review Guide", "unit3-review"],
    ["2026-12-09", "3.4 More examples at the board · Newton's third law concepts · Review: Unit 3 Review Guide", "Study for the unit test", "unit3-review"],
    ["2026-12-10", "Review: Unit 3 Review Guide", "Finish the review guide · Study for the unit test", "unit3-review"],
    ["2026-12-11", ["Unit 3 test", ...H_FMT].join(" · "), "", "unit3-test", true],
  ],
};
Gn.schedule = {
  note: NOTE,
  assess: [
    ["2026-11-24", "Quiz 1", "Full period", "3.1"],
    ["2026-12-04", "Quiz 2", "Full period", "3.2–3.3, third law concepts"],
    ["2026-12-11", "Unit 3 test", "Full period", "Unit 3", true],
    ["2026-12-11", "Test review guide", "Due at the test", "3.1–3.4"],
  ],
  days: [
    ["2026-11-16", "Unit 2 Test: Second Attempt (full period)", ""],
    ["2026-11-17", "3.1 Forces and free-body diagrams", "3.1 Practice", "3-1"],
    ["2026-11-18", "Finish 3.1 · Hover Pucks: balanced vs. unbalanced forces", "Finish 3.1 Practice", "3-1"],
    ["2026-11-19", "3.2 Newton's second law", "3.2 Practice, sheet 1", "3-2"],
    ["2026-11-20", "Work day: Elevator activity, then 3.2 Practice", "3.2 Practice, sheet 2", "3-2"],
    ["2026-11-23", "Work day: Quiz 1 practice · CER: Does a moving object need a force to keep moving?", "Finish the CER · Study for Quiz 1", "quiz-1"],
    ["2026-11-24", "Quiz 1 (3.1)", "", "quiz-1", true],
    ["break", "Wed 11/25 – Fri 11/27 · No school (Thanksgiving)"],
    ["2026-11-30", "3.2 example problems at the board", "Finish 3.2 Practice", "board-examples"],
    ["2026-12-01", "3.3 Frictionless inclines · Newton's third law concepts", "3.1–3.3 Practice", "3-3"],
    ["2026-12-02", "Work day: 3.1–3.3 Practice", "Finish 3.1–3.3 Practice · Study for Quiz 2", "3-3"],
    ["2026-12-03", "Work day: 3.1–3.3 Practice", "Study for Quiz 2", "3-3"],
    ["2026-12-04", "Quiz 2 (3.2–3.3, third law concepts)", "", "quiz-2", true],
    ["2026-12-07", "3.4 Interacting objects · Modified Atwood example at the board", "", "3-4"],
    ["2026-12-08", "Begin reviewing: Unit 3 Review Guide", "Unit 3 Review Guide", "unit3-review"],
    ["2026-12-09", "Review: Unit 3 Review Guide", "Study for the unit test", "unit3-review"],
    ["2026-12-10", "Review: Unit 3 Review Guide", "Finish the review guide · Study for the unit test", "unit3-review"],
    ["2026-12-11", ["Unit 3 test", ...G_FMT].join(" · "), "", "unit3-test", true],
  ],
};

// ---------- By topic / By day (modeled on the AP Physics C pages, Riley 12-07) ----------
const F = (title, path) => ({ title, url: "files/" + path });
function build(U, cls, P, d, hasBoard, has34) {
  const sid = it => it.kind === "section" ? it.sec.replace(/[.–]/g, "-").replace(/-+/g, "-") : it.id;
  const S = id => { const it = U.items.find(x => sid(x) === id); return { title: `${it.sec} Slides`, url: deckHref(it.deck) }; };
  const MP = id => { const it = U.items.find(x => sid(x) === id); return practiceLinks(cls, id, it && it.practice); };
  const key = (x, t) => ({ title: t, url: "files/" + x.key });
  U.topics = [
    { secs: [["3.1", "Forces and free-body diagrams", `#${cls}-3-1`]],
      notes: [S("3-1")],
      practice: [F("3.1 Practice", P.P31.file)], extra: [F("Hover Pucks", P.Pucks.file), { title: "FBD Lab sim", url: "sims/fbd-lab.html" }],
      keys: [key(P.P31, "3.1 Answers")], more: [MP("3-1")] },
    { secs: [["3.2", "Newton's second law", `#${cls}-3-2`]],
      notes: [S("3-2"), { ...F("Board examples", hasBoard ? "honors/unit3/3.1-3.2_Board_Examples.pdf" : d + "3.1-3.2_Board_Examples_Solutions.pdf"),
        sub: hasBoard ? [F("Full Solutions", d + "3.1-3.2_Board_Examples_Solutions.pdf")] : [] }],   // Riley 12-08: indented under Board examples in Notes
      practice: [F("3.2 Practice", P.P32.file)], extra: [F("3.1–3.2 Group Practice", P.Group.file)],
      keys: [F("3.2 Answers", d + "3.2_Practice_Answers.pdf"), key(P.P32, "3.2 Full Solutions")], more: [MP("3-2")] },
    { secs: [["3.3", "Ramps and friction", `#${cls}-3-3`]],
      notes: [S("3-3"), { ...F("Ramp worked examples", d + "Ramp_Worked_Examples.pdf"),
        sub: [F("Full Solutions", d + "Ramp_Worked_Examples_Key.pdf")] }],   // Riley 12-09: more ramp worked examples, handout + red key
      practice: [F("3.1–3.3 Practice", P.P313.file)],
      keys: [key(P.P313, "3.1–3.3 Full Solutions")],
      more: [MP("3-3")] },
    { secs: [["3.4", "Interacting objects", `#${cls}-3-4`]],
      notes: hasBoard ? [S("3-4"), { ...F("More board examples", "honors/unit3/3.4_Board_Examples.pdf"),
        sub: [F("Full Solutions", "honors/unit3/3.4_Board_Examples_Key.pdf")] }] : [S("3-4")],   // Riley 12-09: board examples as a handout + red key
      practice: has34 ? [F("3.4 Practice", P.P34.file)] : [],   // Riley 12-08: lab cancelled (not done this year)
      keys: has34 ? [key(P.P34, "3.4 Full Solutions")] : [],
      more: [MP("3-4")] },
    { label: "Review", title: "Unit 3 review", href: `#${cls}-unit3-review`, notes: [], practice: [F("Unit 3 Review Guide", P.Review.file)],
      keys: [key(P.Review, "Full Solutions")], more: [] },
    { label: "Test", title: "Unit 3 test", href: `#${cls}-unit3-test`, info: cls === "honors" ? H_FMT : G_FMT },
  ];
  U.topicIntro = "Everything for each section in one place. Study from the slides, work the practice set, then check it with the answers. Online practice gives you new numbers every time, with worked solutions.";
  U.intro = "Each class day links to its slides and homework. Answers for every practice set are on the By Topic tab.";
  // By day: materials come from the day's section, homework links from the HW text.
  const MAT = { "3-1": [S("3-1")], "3-2": [S("3-2")], "board-examples": [F("Board examples", hasBoard ? "honors/unit3/3.1-3.2_Board_Examples.pdf" : d + "3.1-3.2_Board_Examples_Solutions.pdf"), F("Full Solutions", d + "3.1-3.2_Board_Examples_Solutions.pdf")],
    "3-3": [S("3-3")], "3-4": [S("3-4")], "carts-lab": [F("Lab handout", P.Lab.file)], "unit3-review": [F("Review guide", P.Review.file), { title: "Unit 3 Test page", url: `#${cls}-unit3-test` }],
    "unit3-test": [{ title: "Unit 3 Test page", url: `#${cls}-unit3-test` }] };   // Riley 12-08: link the test page from By Day
  const HW = [[/3\.1–3\.3 Practice/, F("3.1–3.3 Practice", P.P313.file)], [/3\.4 Practice/, has34 ? F("3.4 Practice", P.P34.file) : null],
    [/3\.2 Practice/, F("3.2 Practice", P.P32.file)], [/3\.1 Practice/, F("3.1 Practice", P.P31.file)], [/[Rr]eview [Gg]uide/, F("Review guide", P.Review.file)]];
  U.schedule.days.forEach(r => {
    if (r[0] === "break") return;
    // Riley 12-08: In class is plain text; activity handouts and sims go in Materials.
    r[5] = [...(MAT[r[3]] || []), ...((r[3] === "3-3" || r[3] === "unit3-review") && /third law/i.test(r[1]) ? MAT["3-4"] : []), ...(r[3] !== "carts-lab" && /Connected Carts Lab/.test(r[1]) ? MAT["carts-lab"] : []), ...(hasBoard && /3\.4 More examples/.test(r[1]) ? [F("3.4 Board examples", "honors/unit3/3.4_Board_Examples.pdf"), F("Full Solutions", "honors/unit3/3.4_Board_Examples_Key.pdf")] : []), ...(/Hover Pucks/i.test(r[1]) ? [F("Hover Pucks handout", P.Pucks.file)] : []), ...(/FBD Lab|free-body diagram lab/i.test(r[1]) ? [{ title: "FBD Lab sim", url: "sims/fbd-lab.html" }] : [])];
    // Riley 12-10: the ramp worked examples stay on the 3.3 section page, not on the 12/10 day
    // Riley 12-10: review days also link the review guide's Full Solutions; the day before the test links Test Prep
    if (r[3] === "unit3-review") r[5].splice(1, 0, F("Full Solutions", P.Review.key));
    if (r[0] === "2026-12-10") r[5].push({ title: "Unit 3 Extended Response (online)", url: `#${cls}-prep` }, { title: "Unit 3 Multiple Choice Practice (online)", url: `#${cls}-midterm-test-u3` });
    r[6] = HW.filter(([re, l]) => l && re.test(r[2] || "")).map(([, l]) => l).filter((l, i, a) => a.findIndex(x => x.url === l.url) === i);
  });
}
const pick = (pre) => Object.fromEntries(Object.entries(P).filter(([k]) => k[0] === pre).map(([k, v]) => [k.slice(1), v]));
build(H, "honors", pick("h"), h, true, true);   // Riley 12-08 (later): 3.4 Practice back on the site, both classes
build(Gn, "general", pick("g"), g, false, true);
})();
