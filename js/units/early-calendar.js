// Aug-Oct days for Honors and General, from Riley's "2026-2027 Calendar" Docs in Drive (Riley 12-08:
// "I did update calendars for each course for awhile, so you could use those for some of the earlier parts of the year").
// Rows: [date, in class, HW, item id, bold, materials links, HW links]  (same as unit3.js schedule.days)
// Oct 16 - Nov 13 is estimated (Riley 12-09); see ROWS.
(function () {
const D = (title, id) => ({ title, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
const Doc = (title, id) => ({ title, url: `https://docs.google.com/document/d/${id}/edit?usp=sharing` });
const Pres = (title, id) => ({ title, url: `https://docs.google.com/presentation/d/${id}/edit?usp=sharing` });
const F = (title, path) => ({ title, url: "files/" + path });

const packet = D("Physics Skills Packet", "19btUk6eTAlot7TDRkW_BtG6C6AIAZm3a");
const packetKey = D("Full Solutions: Physics Skills Packet", "1jcPuV9Q05tPs_wa1W9wr-MMtFglOFqL1");
const pg58 = D("Book practice (pg. 58–60)", "1A46BI279NZMj70up_f9TVoDEr4yorfp1");
// Riley 12-09: same format as Unit 3. Rows: [date, in class, HW, item id, bold, materials, HW links].
// Materials come from the row's section (its slides) or event; HW links come from the HW text (see link() below).
const ROWS = {
  honors: {
    0: [
      ["2026-08-19", "First day: introductions", ""],
      ["2026-08-20", "Inquiry cubes · Game of Science", ""],
      ["2026-08-21", "Force Concept Inventory (pretest)", "Thoughts About Science · Physics Skills Packet"],
      ["2026-08-24", "Discuss Thoughts About Science", "Physics Skills Packet"],
      ["2026-08-25", "0.2 Right-triangle trig · Trig practice", "Physics Skills Packet", "0-2"],
      ["2026-08-26", "0.1 Solving equations · Continue the practice", "Physics Skills Packet", "0-1"],
      ["2026-08-27", "0.3 Graphs and Desmos", "Study for the skills assessment", "0-3"],
      ["2026-08-28", "Physics Skills Assessment", "", "", true],
    ],
    1: [
      ["2026-08-31", "Constant velocity lab", ""],
      ["2026-09-01", "1.1 Describing motion: displacement, velocity, position vs. time", "", "1-1"],
      ["2026-09-02", "1.3 Velocity vs. time graphs · Book practice", "Book practice: pg. 58 #1–11, 13, 18", "1-3"],
      ["2026-09-03", "Skills assessments returned · Book practice", "Book practice: pg. 58", "1-3"],
      ["2026-09-04", "Work day: book practice (quiz Wednesday)", "Read and Notes", "1-3"],
      ["2026-09-08", "1.2 Acceleration", "Study for Quiz 1", "1-2"],
      ["2026-09-09", "Quiz 1 (1.1, 1.3: representing motion, constant velocity)", "", "", true],
      ["2026-09-10", "1.2 Kinematic equations · Acceleration lab", "", "1-2"],
      ["2026-09-11", "Free fall lab", "", "1-4"],
      ["2026-09-14", "Discuss the lab · 1.2 Kinematic equations notes", "", "1-2"],
      ["2026-09-15", "Work day: kinematics book practice", "Book practice: pg. 59–60 #20, 23, 25, 28, 29, 31, 32, 34, 35, 38, 41", "1-2"],
      ["2026-09-17", "Work day: kinematics practice", "Study for Quiz 2", "1-2"],
      ["2026-09-18", "Quiz 2 (1.2–1.3: kinematic equations, motion graphs)", "", "", true],
      ["2026-09-21", "Go over Quiz 2 · Practice", "Study for Quiz 3", "1-2"],
      ["2026-09-23", "Quiz 3 (kinematics)", "", "", true],
      ["2026-09-28", "1.4 Free fall · Free fall lab", "", "1-4"],
      ["2026-09-29", "Review: Unit 1 Review Guide", "Unit 1 Review Guide", "review1"],
      ["2026-09-30", "Review: Unit 1 Review Guide", "Finish the review guide · Study for the unit test", "review1"],
      ["2026-10-01", "Unit 1 test, day 1", "", "", true],
      ["2026-10-02", "Unit 1 test, day 2", "", "", true],
    ],
    2: [
      ["2026-10-05", "Horizontal projectiles lab", ""],
      ["2026-10-06", "Horizontal projectiles lab · MythBusters: bullet fired vs. dropped", ""],
      ["2026-10-07", "MythBusters", ""],
      ["2026-10-08", "2.1 Scalars and vectors", "2.1 Workbook", "2-1"],
      ["2026-10-09", "2.2 Drawing and adding vectors", "2.2 Workbook", "2-2"],
      ["2026-10-12", "2.3 Resolving vectors into components · 2.4 Adding vectors with components", "2.3 Workbook · 2.4 Workbook", "2-3"],
      ["2026-10-13", "Work day: 2.1–2.4 Workbook · Quiz review", "Quiz Review: Sections 2.1–2.3", "quiz-2-1"],
      ["2026-10-14", "Quiz 1 (2.1–2.3)", "", "quiz-2-1", true],
      ["2026-10-15", "2.5 Relative velocity: boats and rivers", "2.5 Workbook", "2-5"],
      // Oct 16 - Nov 13: ESTIMATED by Claude (Riley 12-09) from our Unit 2 build dates. Fix any day Riley corrects.
      ["2026-10-16", "2.6 Relative velocity with angles", "2.6 Workbook", "2-6"],
      ["2026-10-20", "Relative velocity investigation", "", "2-6", false, "relvel"],
      ["2026-10-21", "Work day: 2.4–2.6 Workbook", "2.4 Workbook · 2.5 Workbook · 2.6 Workbook", "2-6"],
      ["2026-10-22", "Work day: 2.4–2.6 Workbook · Quiz review", "Study for Quiz 2", "2-6"],
      ["2026-10-23", "Horizontal projectiles bridge lab", "", "bridge-lab"],
      ["2026-10-26", "Finish the bridge lab", "", "bridge-lab"],
      ["2026-10-27", "2.7 Horizontal launches", "2.7 Workbook", "2-7-2-8"],
      ["2026-10-28", "2.8 Horizontal launches (continued)", "2.8 Workbook", "2-7-2-8"],
      ["2026-10-29", "Quiz 2 (2.4–2.6)", "", "quiz-2-4", true],
      ["2026-10-30", "2.9 Velocity during flight · Horizontal launch practice", "2.9 Workbook", "2-9", false, "horiz"],
      ["2026-11-02", "2.10 Angled launches", "2.10 Workbook", "2-10-2-12"],
      ["2026-11-03", "2.11 Angled launches from a height", "2.11 Workbook", "2-10-2-12"],
      ["2026-11-04", "2.12 Angled launches: aiming at a target", "2.12 Workbook", "2-10-2-12"],
      ["2026-11-05", "Projectile launch project, part 1", "", "project"],
      ["2026-11-06", "Projectile launch project, part 2", "", "project"],
      ["2026-11-09", "Projectile launch project, part 3", "", "project"],
      ["2026-11-10", "Projectile launch project, part 4 · Start the Unit 2 Review Guide", "Unit 2 Review Guide", "project", false, "review"],
      ["2026-11-11", "Review: Unit 2 Review Guide", "Unit 2 Review Guide", "review"],
      ["2026-11-12", "Review: Unit 2 Review Guide", "Finish the review guide · Study for the unit test", "review"],
      ["2026-11-13", "Unit 2 test", "", "test", true],
    ],
  },
  general: {
    0: [
      ["2026-08-19", "First day: introductions", ""],
      ["2026-08-20", "Inquiry cubes · Game of Science", ""],
      ["2026-08-21", "Force Concept Inventory (pretest)", "Physics Skills Packet · Thoughts About Science"],
      ["2026-08-24", "Discuss Thoughts About Science · Work on the Physics Skills Packet", "Physics Skills Packet"],
      ["2026-08-25", "0.3 Right-triangle trig · Trig practice", "Physics Skills Packet", "0-3"],
      ["2026-08-26", "0.2 Solving equations · Continue the practice", "Physics Skills Packet", "0-2"],
      ["2026-08-27", "Work day: practice and review for the skills assessment", "Study for the skills assessment", "0-2"],
      ["2026-08-28", "Physics Skills Assessment (right-triangle trig, solving equations)", "", "", true],
    ],
    1: [
      ["2026-08-31", "Constant velocity lab", ""],
      ["2026-09-01", "1.1 Describing motion: distance, displacement, vectors, scalars", "", "1-1"],
      ["2026-09-02", "Work day: 1.1 practice", "", "1-1", false, "g11"],
      ["2026-09-03", "1.3 Position vs. time graphs · Graphing practice", "Graphing practice", "1-3"],
      ["2026-09-04", "Work day: speed and velocity practice, graphing practice", "", "1-3", false, "g13key"],
      ["2026-09-08", "Practice · Intro to the lab equipment", "Study for Quiz 1", "1-3"],
      ["2026-09-09", "Quiz 1 (1.1, 1.3: distance, displacement, speed, velocity, graphs)", "", "", true],
      ["2026-09-10", "1.2 Acceleration", "", "1-2"],
      ["2026-09-11", "Kinematics lab", "", "1-2", false, "glab1"],
      ["2026-09-14", "Kinematics lab, part 2 · 1.2 Kinematic equations notes", "", "1-2", false, "glab2"],
      ["2026-09-15", "Work day: kinematics practice", "", "1-2"],
      ["2026-09-29", "Review lab · Unit 1 Review Guide", "Unit 1 Review Guide", "review1"],
      ["2026-09-30", "Review lab · Unit 1 Review Guide", "Unit 1 Review Guide", "review1"],
      ["2026-10-01", "Review: Unit 1 Review Guide", "Finish the review guide · Study for the unit test", "review1"],
      ["2026-10-02", "Unit 1 test", "", "", true],
    ],
    2: [
      ["2026-10-05", "Horizontal projectiles lab", ""],
      ["2026-10-06", "Horizontal projectiles lab · MythBusters: bullet fired vs. dropped", ""],
      ["2026-10-07", "MythBusters", ""],
      ["2026-10-08", "2.1 Scalars and vectors", "2.1 Workbook", "2-1"],
      ["2026-10-09", "2.2 Drawing and adding vectors", "2.2 Workbook", "2-2"],
      ["2026-10-12", "2.3 Resolving vectors into components · 2.4 Resultants from components", "2.3 Workbook · 2.4 Workbook", "2-3"],
      ["2026-10-13", "Work day: 2.1–2.4 Workbook · Quiz review", "Quiz Review: Sections 2.1–2.3", "quiz-2-1"],
      ["2026-10-14", "Quiz 1 (2.1–2.3)", "", "quiz-2-1", true],
      ["2026-10-15", "2.5 Relative velocity: boats and rivers", "2.5 Workbook", "2-5"],
      // Oct 16 - Nov 13: ESTIMATED by Claude (Riley 12-09). Fix any day Riley corrects.
      ["2026-10-16", "Work day: 2.5 relative velocity practice", "2.5 Workbook", "2-5"],
      ["2026-10-20", "Work day: 2.4–2.5 Workbook", "2.4 Workbook · 2.5 Workbook", "2-5"],
      ["2026-10-21", "Work day: 2.4–2.5 Workbook", "2.4 Workbook · 2.5 Workbook", "2-5"],
      ["2026-10-22", "Work day: 2.4–2.5 Workbook · Quiz review", "Study for Quiz 2", "2-5"],
      ["2026-10-23", "Horizontal projectiles bridge lab", "", "bridge-lab"],
      ["2026-10-26", "Finish the bridge lab", "", "bridge-lab"],
      ["2026-10-27", "2.6 Horizontal launches: x and y columns", "2.6 Workbook", "2-6"],
      ["2026-10-28", "2.7 Horizontal launch practice", "2.7 Workbook", "2-7", false, "horiz"],
      ["2026-10-29", "Quiz 2 (2.4–2.5)", "", "quiz-2-4", true],
      ["2026-10-30", "2.8 Velocity during flight · 2.9 Marble off the table lab", "2.8 Workbook · 2.9 Workbook", "2-8", false, "2-9"],
      ["2026-11-02", "2.10 Angled launches: split and symmetry", "2.10 Workbook", "2-10"],
      ["2026-11-03", "2.11 Level ground launches with Desmos", "2.11 Workbook", "2-11"],
      ["2026-11-04", "Work day: 2.10–2.11 Workbook", "2.10 Workbook · 2.11 Workbook", "2-11"],
      ["2026-11-05", "Projectile launch project, part 1", "", "project"],
      ["2026-11-06", "Projectile launch project, part 2", "", "project"],
      ["2026-11-09", "Projectile launch project, part 3", "", "project"],
      ["2026-11-10", "Projectile launch project, part 4 · Start the Unit 2 Review Guide", "Unit 2 Review Guide", "project", false, "review"],
      ["2026-11-11", "Review: Unit 2 Review Guide", "Unit 2 Review Guide", "review"],
      ["2026-11-12", "Review: Unit 2 Review Guide", "Finish the review guide · Study for the unit test", "review"],
      ["2026-11-13", "Unit 2 test", "", "test", true],
    ],
  },
};
// Extra materials by key (Riley's own Drive handouts, and our printables).
const EXTRA = (cls, k) => ({
  relvel: [F("Relative Velocity Investigation", "honors/Relative_Velocity_Investigation.pdf")],
  horiz: [F("Horizontal Launch Practice", `${cls}/${cls === "honors" ? "" : "General_"}Practice_Horizontal_Launches.pdf`)],
  review: [F("Review guide", `${cls}/unit2/Unit2_Review_Guide.pdf`)],
  g11: [Doc("1.1 Practice", "1hWLMNgbxNIf6F73HZ5A4U9i0Iy9RmO3R")],
  g13key: [D("Full Solutions: graphing, speed and velocity practice", "1N2Sv1mREZE4-r_Zou8nw9kZKASiIAcmd")],
  glab1: [Doc("Kinematics Lab", "1oU04DZ67p9PSHvz64cI4pmh2vlRWoCExlLj5Sf8aamE")],
  glab2: [Doc("Kinematics Lab, part 2", "1RUk0txInDIkoRaaMo8OR9EuOb8uO_ww5OEKLcbX-tuQ")],
}[k] || []);
// Riley's lab handouts and book pages on specific days (honors Unit 1).
const DAYMAT = {
  "honors|2026-09-04": [Doc("Full Solutions: book practice", "1mQS3hJECXh76_QW-NPSPKnZGwtRkMJZ5nVjoLEgKiFo")],
  "honors|2026-09-10": [Doc("Acceleration Lab", "1kr3YJ-Tj5BTQAM1LtD74TS_lozmykfp4kfRSPGg6HUg")],
  "honors|2026-09-11": [Doc("Free Fall Lab", "1RUk0txInDIkoRaaMo8OR9EuOb8uO_ww5OEKLcbX-tuQ")],
  "honors|2026-09-14": [D("Book pages", "1QebKunnUiiZHgom8qsy1qcX2JAU-eWDK")],
  "honors|2026-08-27": [packetKey], "general|2026-08-27": [packetKey],
};
const slug = s => s.replace(/[.–]/g, "-").replace(/-+/g, "-");
function rows(cls, n) {
  const U = unit(cls, n), its = (U && U.items) || [];
  const item = id => its.find(it => (it.kind === "section" ? slug(it.sec) : it.id) === id);
  const slides = id => { const it = item(id); const h = it && it.deck && window.deckHref && deckHref(it.deck); return h ? [{ title: `${it.sec || it.title} Slides`, url: h }] : []; };
  const hand = id => { const it = item(id); return ((it && it.printables) || []).filter(p => !/Workbook/.test(p.title)).map(p => F(p.title, p.file)); };
  const MAT = id => /^\d/.test(id) ? slides(id)
    : id === "review1" ? [F("Review guide", `${cls}/unit1/Unit1_Review_Guide.pdf`), F("Full Solutions", `${cls}/unit1/Unit1_Review_Guide_Key.pdf`)]
    : id === "review" ? [F("Review guide", `${cls}/unit2/Unit2_Review_Guide.pdf`), F("Answers", `${cls}/unit2/Unit2_Review_Guide_Answers.pdf`), F("Full Solutions", `${cls}/unit2/Unit2_Review_Guide_Full_Solutions.pdf`)]
    : id === "project" ? [...slides("project").map(l => ({ ...l, title: "Project slides" })), ...hand("project")]
    : id === "bridge-lab" ? hand("bridge-lab").map(l => ({ ...l, title: "Lab handout" }))
    : [];
  const wb = s => F(`${s} Workbook`, `${cls}/unit2/workbook/${cls === "honors" ? "Honors" : "General"}_${s}_Workbook.pdf`);
  const hwLinks = hw => [
    ...[...String(hw).matchAll(/(2\.\d+) Workbook/g)].map(m => wb(m[1])),
    ...(/Physics Skills Packet/.test(hw) ? [packet] : []),
    ...(/Book practice/.test(hw) ? [{ ...pg58, title: "Book practice" }] : []),
    ...(/Read and Notes/.test(hw) ? [D("Read and Notes", "1I7OVp5EEcsJnGO2uK4wA0Nfr_b9xFjXj")] : []),
    ...(/Graphing practice/.test(hw) ? [D("Graphing practice", "1EO9HskX7zQkBlPwfTN9cRkVhXZr88atM")] : []),
    ...(/Unit 1 Review Guide|review guide/.test(hw) && n === 1 ? [F("Review guide", `${cls}/unit1/Unit1_Review_Guide.pdf`)] : []),
    ...(/Unit 2 Review Guide|review guide/.test(hw) && n === 2 ? [F("Review guide", `${cls}/unit2/Unit2_Review_Guide.pdf`)] : []),
    ...(/Quiz Review: Sections 2\.1–2\.3/.test(hw) ? hand("quiz-2-1") : []),
  ];
  return ROWS[cls][n].map(([iso, t, hw, id = "", bold = false, extra = ""]) => {
    const mats = [...(id ? MAT(id) : []), ...(/^\d/.test(extra) ? MAT(extra) : EXTRA(cls, extra)), ...(DAYMAT[`${cls}|${iso}`] || []), ...(/^1\.3 .*Book practice/.test(t) ? [pg58] : [])];
    const uniq = a => a.filter((l, i) => a.findIndex(x => x.url === l.url) === i);
    return [iso, t, hw, item(id) ? id : "", bold, uniq(mats), uniq(hwLinks(hw || ""))];
  });
}
const assessOf = days => days.filter(r => r[4]).map(r => [r[0], r[1], "", "", true]);
const fill = (U, days) => { if (!U || U.schedule) return; U.schedule = { days: days.map(r => [r[0], r[1], r[2] || "", (U.idMap || {})[r[3]] || r[3] || "", !!r[4], r[5] || [], r[6] || []]), assess: assessOf(days), note: "" }; };
["honors", "general"].forEach(cls => {
  [0, 1, 2].forEach(n => fill(unit(cls, n), rows(cls, n)));
});

// No-school days and exams (both classes), shown on the Calendar tab.
const NS = [["2026-09-07", "No school"], ["2026-09-24", "No school"], ["2026-09-25", "No school: teacher inservice"], ["2026-10-19", "Teacher work day"],
  ["2026-11-25", "No school"], ["2026-11-26", "No school"], ["2026-11-27", "No school"],
  ["2026-12-16", "Exams"], ["2026-12-17", "Exams"], ["2026-12-18", "Exams"],
  ["2026-12-21", "No school: teacher inservice"], ["2026-12-22", "No school"], ["2026-12-23", "No school"], ["2026-12-24", "No school"], ["2026-12-25", "No school"],
  ["2026-12-28", "No school"], ["2026-12-29", "No school"], ["2026-12-30", "No school"], ["2026-12-31", "No school"], ["2027-01-01", "No school"],
  ["2027-01-18", "No school"], ["2027-01-19", "No school: teacher inservice"], ["2027-02-15", "No school"], ["2027-03-12", "No school: teacher work day"],
  ["2027-03-29", "No school"], ["2027-03-30", "No school"], ["2027-03-31", "No school"], ["2027-04-01", "No school"], ["2027-04-02", "No school"],
  ["2027-05-28", "No school: teacher work day"]];   // Riley 12-09: final exams are 5/25-5/27 (SITE.examDays); 5/27 is the last day of school
SITE.noSchool = { honors: NS, general: NS };
// Riley 12-08: semester exam schedule (90-minute blocks). Every period shows on each exam day; the class's own periods are bold.
// Periods: 1 AP, 2 Physical Science, 4 + 8 Honors, 6 General.
SITE.examDays = {
  "2026-12-16": [[1, "7:25–8:55 AM"], [4, "9:00–10:30 AM"]],
  "2026-12-17": [[2, "7:25–8:55 AM"], [5, "9:00–10:30 AM"], [7, "10:35 AM–12:05 PM"]],
  "2026-12-18": [[3, "7:25–8:55 AM"], [6, "9:00–10:30 AM"], [8, "10:35 AM–12:05 PM"]],
  // Riley 12-09: final exams follow the midterm schedule, ending on the last day of school (Thu 5/27).
  "2027-05-25": [[1, "7:25–8:55 AM"], [4, "9:00–10:30 AM"]],
  "2027-05-26": [[2, "7:25–8:55 AM"], [5, "9:00–10:30 AM"], [7, "10:35 AM–12:05 PM"]],
  "2027-05-27": [[3, "7:25–8:55 AM"], [6, "9:00–10:30 AM"], [8, "10:35 AM–12:05 PM"]],
};
SITE.lastDay = "2027-05-27";
// Riley 12-09: state-testing delay days and school-wide events, shown first on every class's Calendar.
SITE.delayDays = [["2027-04-06", "2.5-hour delay"], ["2027-04-08", "2.5-hour delay"], ["2027-04-13", "3-hour delay"],
  ["2027-04-15", "3-hour delay"], ["2027-04-20", "2.5-hour delay"], ["2027-04-22", "2.5-hour delay"],
  // Riley 12-09: school-wide days, same style.
  ["2027-05-19", "House Games Day (no regular class)"], ["2027-05-21", "Graduation (evening)"]];
SITE.examPeriods = { apc: [1], ps: [2], honors: [4, 8], general: [6] };
const ORD = n => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
// Each class's own exam slots (used for the "Exam:" line on midterm pages).
SITE.exams = {};
Object.keys(SITE.examPeriods).forEach(cls => { SITE.exams[cls] = [];
  Object.entries(SITE.examDays).filter(([iso]) => iso < "2027-01-01").forEach(([iso, ps]) => ps.forEach(([n, t]) => { if (SITE.examPeriods[cls].includes(n)) SITE.exams[cls].push([iso, `Semester exam · ${ORD(n)}: ${t}`]); })); });
SITE.examDays.ord = ORD;
const RD = [["2026-12-14", "Midterm review"], ["2026-12-15", "Midterm review"]];
SITE.reviewDays = { honors: RD, general: RD };
})();
