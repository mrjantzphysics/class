// Aug-Oct days for Honors and General, from Riley's "2026-2027 Calendar" Docs in Drive (Riley 12-08:
// "I did update calendars for each course for awhile, so you could use those for some of the earlier parts of the year").
// Rows: [date, in class, HW, item id, bold, materials links, HW links]  (same as unit3.js schedule.days)
// Oct 16 - Nov 13 is estimated (Riley 12-09); see U2late.
(function () {
const D = (title, id) => ({ title, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
const Doc = (title, id) => ({ title, url: `https://docs.google.com/document/d/${id}/edit?usp=sharing` });
const Pres = (title, id) => ({ title, url: `https://docs.google.com/presentation/d/${id}/edit?usp=sharing` });
const F = (title, path) => ({ title, url: "files/" + path });

const packet = D("Physics Skills Packet", "19btUk6eTAlot7TDRkW_BtG6C6AIAZm3a");
const packetKey = D("Full Solutions: Packet", "1jcPuV9Q05tPs_wa1W9wr-MMtFglOFqL1");
const notes1 = Pres("Notes", "1Vg_yOVmOQih6vfwLS1PxeLUkxX36lscB");
const pg58 = D("Practice", "1A46BI279NZMj70up_f9TVoDEr4yorfp1");
const rev = cls => [F("Review Guide", `${cls}/unit1/Unit1_Review_Guide.pdf`), F("Full Solutions", `${cls}/unit1/Unit1_Review_Guide_Key.pdf`)];

const U0 = {
  honors: [
    ["2026-08-19", "Intro · Get to know you", ""],
    ["2026-08-20", "Inquiry Cubes · Game of Science", ""],
    ["2026-08-21", "FCI", "Thoughts About Science · Physics Skills Packet", "", false, [], [packet]],
    ["2026-08-24", "Discuss Thoughts About Science", ""],
    ["2026-08-25", "Right Triangle Trig Notes · Trig Practice", "", "", false, [packet]],
    ["2026-08-26", "Solving Literal Equations Notes · Continue to work on practice", ""],
    ["2026-08-27", "Graphing Skills Notes", "", "", false, [packetKey]],
    ["2026-08-28", "Physics Skills Assessment", "", "", true],
  ],
  general: [
    ["2026-08-19", "Intro · Get to know you", ""],
    ["2026-08-20", "Inquiry Cubes · Game of Science", ""],
    ["2026-08-21", "FCI", "Physics Skills Packet · Thoughts About Science", "", false, [], [packet]],
    ["2026-08-24", "Discuss Thoughts About Science · Work on Physics Skills Packet", ""],
    ["2026-08-25", "Right Triangle Trig Notes · Trig Practice", "", "", false, [packet]],
    ["2026-08-26", "Solving Literal Equations Notes · Continue to work on practice", ""],
    ["2026-08-27", "Practice and Review for Quiz", "", "", false, [packetKey]],
    ["2026-08-28", "Physics Skills Assessment: Right Triangle Trig, Literal Equations", "", "", true],
  ],
};
const U1 = {
  honors: [
    ["2026-08-31", "Lab: Equation of Constant Velocity", ""],
    ["2026-09-01", "Notes: Vocabulary, Displacement, Velocity, Position vs. Time", "", "", false, [notes1]],
    ["2026-09-02", "Notes: Velocity vs. Time Graphs · Practice: Pg. 58: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 18", "", "", false, [pg58]],
    ["2026-09-03", "Pass Back Tests · Book Problem Practice", ""],
    ["2026-09-04", "Practice: Pg. 58: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 18 (for quiz on Wednesday)", "Read and Notes", "", false,
      [pg58, Doc("Full Solutions", "1mQS3hJECXh76_QW-NPSPKnZGwtRkMJZ5nVjoLEgKiFo")], [D("Read and Notes", "1I7OVp5EEcsJnGO2uK4wA0Nfr_b9xFjXj")]],
    ["2026-09-08", "Acceleration", ""],
    ["2026-09-09", "Quiz: Representing Motion, Constant Velocity", "", "", true],
    ["2026-09-10", "Kinematic Equations · Acceleration Lab", "", "", false, [Doc("Acceleration Lab", "1kr3YJ-Tj5BTQAM1LtD74TS_lozmykfp4kfRSPGg6HUg")]],
    ["2026-09-11", "Free Fall Lab", "", "", false, [Doc("Free Fall Lab", "1RUk0txInDIkoRaaMo8OR9EuOb8uO_ww5OEKLcbX-tuQ")]],
    ["2026-09-14", "Discuss Lab · Kinematics Notes", "", "", false, [D("Book Pages", "1QebKunnUiiZHgom8qsy1qcX2JAU-eWDK"), D("Notes PDF", "1nHba_aQqsWjjeugYDdo3ypyx29joUN2j")]],
    ["2026-09-15", "Kinematics Practice: Pg. 59-60: 20, 23, 25, 28, 29, 31, 32, 34, 35, 38, 41", "", "", false, [pg58]],
    ["2026-09-17", "Kinematics Practice", ""],
    ["2026-09-18", "Quiz: Kinematic Equations, Motion Graphs", "", "", true],
    ["2026-09-21", "Review Quiz · Practice", ""],
    ["2026-09-23", "Quiz: Kinematics", "", "", true],
    ["2026-09-28", "Free Fall Notes · Free Fall Lab", ""],
    ["2026-09-29", "Review", "", "", false, rev("honors")],
    ["2026-09-30", "Review", "", "", false, rev("honors")],
    ["2026-10-01", "Test Day #1", "", "", true],
    ["2026-10-02", "Test Day #2", "", "", true],
  ],
  general: [
    ["2026-08-31", "Equation of Constant Velocity Lab", ""],
    ["2026-09-01", "Notes: Distance, Displacement, Vectors, Scalars", "", "", false, [notes1]],
    ["2026-09-02", "Practice", "", "", false, [Doc("Practice", "1hWLMNgbxNIf6F73HZ5A4U9i0Iy9RmO3R")]],
    ["2026-09-03", "Notes: Position vs. Time Graphs · Graphing Practice", "", "", false, [notes1, D("Graphing Practice", "1EO9HskX7zQkBlPwfTN9cRkVhXZr88atM")]],
    ["2026-09-04", "Complete the speed and velocity practice and the graphing practice today!", "", "", false, [D("Full Solutions: Graphing and Speed/Velocity Practice", "1N2Sv1mREZE4-r_Zou8nw9kZKASiIAcmd")]],
    ["2026-09-08", "Practice and Intro to Lab Equipment", ""],
    ["2026-09-09", "Quiz: Distance, Displacement, Speed, Velocity, Graphs", "", "", true],
    ["2026-09-10", "Acceleration Notes", ""],
    ["2026-09-11", "Kinematics Lab", "", "", false, [Doc("Kinematics Lab", "1oU04DZ67p9PSHvz64cI4pmh2vlRWoCExlLj5Sf8aamE")]],
    ["2026-09-14", "Kinematics Lab Part 2 · Kinematics Notes", "", "", false, [Doc("Kinematics Lab Part 2", "1RUk0txInDIkoRaaMo8OR9EuOb8uO_ww5OEKLcbX-tuQ")]],
    ["2026-09-15", "Kinematics Practice", ""],
    ["2026-09-29", "Review Lab", "", "", false, [rev("general")[0]]],
    ["2026-09-30", "Review Lab", "", "", false, rev("general")],
    ["2026-10-01", "Review", "", "", false, rev("general")],
    ["2026-10-02", "Test", "", "", true],
  ],
};
const U2days = [
  ["2026-10-05", "Horizontal Projectiles Lab", ""],
  ["2026-10-06", "Horizontal Projectiles Lab · Mythbusters", ""],
  ["2026-10-07", "Mythbusters", ""],
  ["2026-10-08", "Scalars vs. Vectors", ""],
  ["2026-10-09", "Drawing & Adding Vectors", ""],
  ["2026-10-12", "Vector Components · Adding Vectors with Components", ""],
  ["2026-10-13", "Practice", ""],
  ["2026-10-14", "Quiz #1: Vectors and Scalars", "", "", true],
  ["2026-10-15", "Relative Velocity", ""],
];
// Riley 12-09: "retroactively fill in the calendar ... based on your estimations of what i did". Oct 16 - Nov 13 is an
// ESTIMATE from our Unit 2 build dates (bridge lab 10/22, 2.7-2.8 deck 10/26-29, Quiz 2.4-2.6 10/28, angled deck 10/30,
// launch project started Thu 11/5, one-day Unit 2 test Fri 11/13). Fix any day here if Riley corrects it.
const hs = n => F(`${n} slides`, `honors/unit2/${{ "2.5–2.6": "Sections_2.5-2.6_Relative_Velocity_Honors", "2.7–2.9": "Sections_2.7-2.9_Horizontal_Launches_Honors", "2.10–2.12": "Sections_2.10-2.12_Angled_Launches_Honors" }[n]}.pdf`);
const gs = n => F(`${n} slides`, `general/unit2/${{ "2.5": "Section_2.5_Relative_Velocity_General", "2.6–2.8": "Sections_2.6-2.8_Horizontal_Launches_General", "2.10–2.11": "Sections_2.10-2.11_Angled_Launches_General" }[n]}.pdf`);
const proj = cls => [F("Launch Project slides", `${cls}/unit2/${cls === "honors" ? "14" : "13"}_Projectile_Launch_Project_Kickoff.pdf`)];
const guide = cls => [F("Review Guide", `${cls}/unit2/Unit2_Review_Guide.pdf`), F("Answers", `${cls}/unit2/Unit2_Review_Guide_Answers.pdf`), F("Full Solutions", `${cls}/unit2/Unit2_Review_Guide_Full_Solutions.pdf`)];
const U2late = {
  honors: [
    ["2026-10-16", "2.6 Relative Velocity with Angles", "", "", false, [hs("2.5–2.6")]],
    ["2026-10-20", "Relative Velocity Investigation", "", "", false, [F("Relative Velocity Investigation", "honors/Relative_Velocity_Investigation.pdf")]],
    ["2026-10-21", "Practice 2.4–2.6", ""],
    ["2026-10-22", "Practice 2.4–2.6 · Quiz review", ""],
    ["2026-10-23", "Horizontal Projectiles Bridge Lab", "", "", false, [F("Bridge Lab", "honors/Horizontal_Projectiles_Bridge_Lab.pdf")]],
    ["2026-10-26", "Finish Bridge Lab", ""],
    ["2026-10-27", "2.7 Horizontal Launches", "", "", false, [hs("2.7–2.9")]],
    ["2026-10-28", "2.8 Horizontal Launches (continued)", "", "", false, [hs("2.7–2.9")]],
    ["2026-10-29", "Quiz #2: Adding Vectors and Relative Velocity", "", "", true],
    ["2026-10-30", "2.9 Marble off the Table Lab · Practice: Horizontal Launches", "", "", false, [F("Practice: Horizontal Launches", "honors/Practice_Horizontal_Launches.pdf")]],
    ["2026-11-02", "2.10 Angled Launches", "", "", false, [hs("2.10–2.12")]],
    ["2026-11-03", "2.11 Angled Launches from a Height", "", "", false, [hs("2.10–2.12")]],
    ["2026-11-04", "2.12 Angled Launches · Practice: Aiming at a Target", "", "", false, [hs("2.10–2.12")]],
    ["2026-11-05", "Projectile Launch Project: Part 1", "", "", false, proj("honors")],
    ["2026-11-06", "Projectile Launch Project: Part 2", ""],
    ["2026-11-09", "Projectile Launch Project: Part 3", ""],
    ["2026-11-10", "Projectile Launch Project: Part 4 · Start the Unit 2 Test Review Guide", "", "", false, guide("honors").slice(0, 1)],
    ["2026-11-11", "Unit 2 Review", "", "", false, guide("honors")],
    ["2026-11-12", "Unit 2 Review", "", "", false, guide("honors")],
    ["2026-11-13", "Unit 2 Test", "", "", true],
  ],
  general: [
    ["2026-10-16", "Relative Velocity Practice", "", "", false, [gs("2.5")]],
    ["2026-10-20", "Practice 2.4–2.5", ""],
    ["2026-10-21", "Practice 2.4–2.5", ""],
    ["2026-10-22", "Practice 2.4–2.5 · Quiz review", ""],
    ["2026-10-23", "Horizontal Projectiles Bridge Lab", "", "", false, [F("Bridge Lab", "general/General_Horizontal_Projectiles_Bridge_Lab.pdf")]],
    ["2026-10-26", "Finish Bridge Lab", ""],
    ["2026-10-27", "2.6 Horizontal Launches", "", "", false, [gs("2.6–2.8")]],
    ["2026-10-28", "2.7 Horizontal Launches (continued)", "", "", false, [gs("2.6–2.8")]],
    ["2026-10-29", "Quiz #2: Resultants and Relative Velocity", "", "", true],
    ["2026-10-30", "2.8 Launch Speed or Height · 2.9 Marble off the Table Lab", "", "", false, [gs("2.6–2.8"), F("Marble off the Table Lab", "general/unit2/09_Section_2.9_Marble_off_the_Table_Lab.pdf")]],
    ["2026-11-02", "2.10 Angled Launches", "", "", false, [gs("2.10–2.11")]],
    ["2026-11-03", "2.11 Angled Launches (continued)", "", "", false, [gs("2.10–2.11")]],
    ["2026-11-04", "Practice: Aiming at a Target", ""],
    ["2026-11-05", "Projectile Launch Project: Part 1", "", "", false, proj("general")],
    ["2026-11-06", "Projectile Launch Project: Part 2", ""],
    ["2026-11-09", "Projectile Launch Project: Part 3", ""],
    ["2026-11-10", "Projectile Launch Project: Part 4 · Start the Unit 2 Test Review Guide", "", "", false, guide("general").slice(0, 1)],
    ["2026-11-11", "Unit 2 Review", "", "", false, guide("general")],
    ["2026-11-12", "Unit 2 Review", "", "", false, guide("general")],
    ["2026-11-13", "Unit 2 Test", "", "", true],
  ],
};
const assessOf = days => days.filter(r => r[4]).map(r => [r[0], r[1], "", "", true]);
const fill = (U, days) => { if (!U || U.schedule) return; U.schedule = { days: days.map(r => [r[0], r[1], r[2] || "", r[3] || "", !!r[4], r[5] || [], r[6] || []]), assess: assessOf(days), note: "" }; };
["honors", "general"].forEach(cls => {
  fill(unit(cls, 0), U0[cls]);
  fill(unit(cls, 1), U1[cls]);
  fill(unit(cls, 2), U2days.concat(U2late[cls]));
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
