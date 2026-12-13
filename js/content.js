// Site-wide content. Each unit's sections, printables and schedule live in js/units/unitN.js
// (one file per unit, both classes). Announcements are in js/announcements.js.
// See README.md "Adding material" for the steps.

window.SITE = {
  title: "Mr. Jantz's Physics",
  tagline: "Notes, practice, schedules and simulations for Honors, General and AP Physics C, and Physical Science",
};

// The year's units, from the year plan. A unit goes live when its unit file adds `items`.
const YEAR = [
  { num: 0, title: "Course Launch", sub: "Measurement, graphing, significant figures" },
  { num: 1, title: "1D Kinematics" },
  { num: 2, title: "Vectors and Projectile Motion" },
  { num: 3, title: "Forces and Newton's Laws" },
  { num: 4, title: "Circular Motion, Orbits, and Gravity" },
  { num: 5, title: "Torque and Rotational Dynamics" },
  { num: 6, title: "Momentum" },
  { num: 7, title: "Energy and Work" },
  { num: 8, title: "Electric Fields and Forces" },
  { num: 9, title: "Electric Circuits" },
];

// Simulations shared across units (unit files can add more).
window.SIM = {
  vector: { file: "sims/vector-lab.html", title: "Vector Lab", blurb: "Draw, add and resolve vectors. Tip-to-tail, components and resultants." },
  relvel: { file: "sims/relative-velocity-lab.html", title: "Relative Velocity Lab", blurb: "Steer a boat across a river and fly a plane in a crosswind." },
  projectile: { file: "sims/projectile-lab.html", title: "Projectile Lab", blurb: "Launch at any speed, angle and height, then take on the target challenges." },
};

// kind: "section" (a lesson), or "event" (quiz, lab, review, test, project).
// practice: list of generator ids from practice.js.
window.CLASSES = [
  {
    id: "honors",
    name: "Honors Physics",
    blurb: "AP Physics 1 style: derivations, conceptual reasoning and lab design.",
    units: YEAR.map(u => ({ ...u })),
  },
  {
    id: "general",
    name: "General Physics",
    blurb: "Core physics with Desmos as a tool for solving.",
    units: YEAR.map(u => ({ ...u })),
  },
  {
    id: "ps",
    name: "Physical Science",
    blurb: "Scales, notes and practice for every level of each unit.",
    ps: true,   // unit pages come from PS_UNITS in ps.js
    units: [],
  },
];

// AP Physics C: Mechanics. Units follow the College Board CED; each live unit is in js/units/apc-unitN.js.
CLASSES.push({
  id: "apc",
  name: "AP Physics C: Mechanics",
  blurb: "Calculus-based mechanics. Slides, problem sets and answers for each unit.",
  noInfo: true,   // the Course Info text is written for Honors/General
  units: [
    { num: 1, title: "Kinematics" },
    { num: 2, title: "Force and Translational Dynamics" },
    { num: 3, title: "Work, Energy, and Power", dated: true },
    { num: 4, title: "Linear Momentum", dated: true },
    { num: 5, title: "Torque and Rotational Dynamics" },
    { num: 6, title: "Energy and Momentum of Rotating Systems" },
    { num: 7, title: "Oscillations" },
  ],
});
// Riley 12-08: class order everywhere (menu tabs and home page): AP, Honors, General, Physical Science.
CLASSES.sort((a, b) => ["apc", "honors", "general", "ps"].indexOf(a.id) - ["apc", "honors", "general", "ps"].indexOf(b.id));
// Riley 12-08: this year's syllabus for each course (PDF copies of the 26-27 Drive files), linked from the home page.
// Riley 12-08: Mr. Jantz's daily schedule on the home page. [period, what, class id to link or ""]
SITE.periods = [["1st", "AP Physics C", "apc"], ["2nd", "Physical Science", "ps"], ["3rd", "Dean Prep", ""], ["4th", "Honors Physics", "honors"],
  ["5th", "Lunch", ""], ["6th", "General Physics", "general"], ["7th", "Prep", ""], ["8th", "Honors Physics", "honors"], ["9th", "Fairview House", ""]];
SITE.syllabus = { apc: "syllabus/AP_Physics_C_Syllabus_26-27.pdf", honors: "syllabus/Honors_Physics_Syllabus_26-27.pdf",
  general: "syllabus/Physics_Syllabus_26-27.pdf", ps: "syllabus/Physical_Science_Syllabus_26-27.pdf" };
// Riley 12-09: quiz corrections + test retake policy (one shared PDF), linked under the syllabus.
SITE.retakes = { honors: "syllabus/Quiz_Corrections_and_Test_Retakes.pdf", general: "syllabus/Quiz_Corrections_and_Test_Retakes.pdf", apc: "syllabus/AP_Quiz_Corrections.pdf" };
// Riley 12-10: AP gets the quiz corrections PDF only (no test retakes, no Retake Email). Link label per class:
SITE.retakeLabel = { apc: "Quiz corrections" };
SITE.retakeEmailClasses = ["honors", "general"];
// Riley 12-09: "Retake Request" page (#<cls>-retake) under the retake policy link: Open in Gmail button + copy-and-paste template.
SITE.retakeRequest = { to: "jantzri@delawarecityschools.net", subject: "Retake request",
  body: "Name:\nClass: {class}\nPeriod:\nQuiz or Test I'm Retaking:\nDate I got it back:\nTest retakes only, sections I am retaking (multiple choice, extended response, or whole test):\nDay and class period I can retake:" };

// Look up a class's unit: unit("honors", 3)
window.unit = (classId, num) => CLASSES.find(c => c.id === classId).units.find(u => u.num === num);

// Links in the "Tools" side box and on the Course Info page.
SITE.everyday = {
  honors: [{ file: "Physics_Equation_Sheet.pdf", title: "Equation Sheet" }, { url: "https://www.desmos.com/calculator", title: "Desmos calculator" }],
  general: [{ file: "Physics_Equation_Sheet.pdf", title: "Equation Sheet" }, { url: "https://www.desmos.com/calculator", title: "Desmos calculator" }],
  apc: [{ file: "AP_Physics_C_Mechanics_Equation_Sheet.pdf", title: "AP Equation Sheet" }, { url: "https://www.desmos.com/calculator", title: "Desmos calculator" }],
};
// Extra links shown only on a class's landing page (#apc).
SITE.landingLinks = {
  apc: [{ url: "https://myap.collegeboard.org/", title: "AP Classroom" },
    { url: "https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics", title: "AP Course and Exam Description (CED)" }],
};

// Course Info page (#honors-info, #general-info). Each entry is a heading and paragraphs (plain text).
SITE.info = [
  { h: "Homework", p: ["Homework is the practice set for that day's section, about 25 minutes. It is checked daily for progress, not graded. Only the items in each unit's assessments table are collected and graded.",
    "Answer keys for practice sets and review guides are posted next to each set. Try every problem first, then check your work with the key."] },
  { h: "Missed class?", p: ["Open the unit page, find the day on the schedule, and go through that section's notes slides and practice. Ask Mr. Jantz for anything handed out on paper."] },
  { h: "Equation sheet", p: ["The same one-page equation sheet is used all year, on quizzes and tests."] },
  { h: "Calculators", p: ["Bring a scientific calculator. Desmos is linked in the side column of every class page."] },
];

// Links to a section's built-in practice problems, one per problem type (for the By topic "More practice" column).
window.practiceLinks = (cls, id, types) => (types || []).filter(k => window.PRACTICE ? PRACTICE[k] : true)
  .map(k => ({ title: (window.PRACTICE && PRACTICE[k] ? PRACTICE[k].name : k), url: `#${cls}-${id}-practice.${k}` }));
