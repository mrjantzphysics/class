// AP Physics C: Mechanics, Unit 4: Linear Momentum (Mon 1/4 – Fri 1/22/2027).
// Same layout and link rules as apc-unit3.js: By topic + By day, links go straight to Drive PDFs,
// "Answers" / "Full Solutions" for keys, never quizzes, tests, their keys or teacher guides.
// Started 12-12 from the calendar Riley approved 12-10 (the days moved here from apc-plan.js).
// Nothing is approved yet, so every link is D.soon(...) (gray, no link). When Riley approves an item,
// swap its D.soon for D.pdf(title, Drive id) in AP4 below; By day and By topic both read from AP4.
(function () {
const U = unit("apc", 4);
const D = {
  pdf: (title, id) => ({ title, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` }),
  soon: title => ({ title, soon: true }),   // shown gray, no link (Riley 12-12: no "coming soon" text)
};
const AP4 = {
  sl12: [D.soon("4.1–4.2 Slides")],
  sl3: [D.soon("4.3 Slides")],
  sl4: [D.soon("4.4 Slides")],
  ps12: [D.soon("Problem Set 4.1–4.2")],
  ps3: [D.soon("Problem Set 4.3")],
  ps4: [D.soon("Problem Set 4.4")],
  u4ps: [D.soon("Unit 4 Problem Set")],
};

// kind "day": date, title, links (materials), hw (text) and hwLinks. kind "off": a no-school row.
U.items = [
  { kind: "day", date: "Mon 1/4", title: "4.1–4.2 Momentum and Impulse", links: AP4.sl12, hwLinks: AP4.ps12 },
  { kind: "day", date: "Tue 1/5", title: "Mini-lab: impulse · Work day: 4.1–4.2", hwLinks: AP4.ps12 },
  { kind: "day", date: "Wed 1/6", title: "4.3 Conservation of Linear Momentum", links: AP4.sl3, hwLinks: AP4.ps3 },
  { kind: "day", date: "Thu 1/7", title: "Mini-lab: explosions · Work day: 4.3", hw: "Study for Quiz 4.1", hwLinks: AP4.ps3 },
  { kind: "day", date: "Fri 1/8", title: "Quiz 4.1 (4.1–4.3)", test: true },
  { kind: "day", date: "Mon 1/11", title: "4.4 Elastic and Inelastic Collisions", links: AP4.sl4, hwLinks: AP4.ps4 },
  { kind: "day", date: "Tue 1/12", title: "Lab: Smart Cart Collisions (day 1)" },
  { kind: "day", date: "Wed 1/13", title: "Lab: Car Crash Challenge (day 2)" },
  { kind: "day", date: "Thu 1/14", title: "Work day: 4.4", hw: "Study for Quiz 4.2", hwLinks: AP4.ps4 },
  { kind: "day", date: "Fri 1/15", title: "Quiz 4.2 (4.3–4.4) · Then start the Unit 4 Problem Set", test: true, hwLinks: AP4.u4ps },
  { kind: "off", title: "Mon 1/18 – Tue 1/19 · No school" },
  { kind: "day", date: "Wed 1/20", title: "Unit 4 review", hw: "Study for the unit test", hwLinks: AP4.u4ps },
  { kind: "day", date: "Thu 1/21", title: "Unit test, day 1: multiple choice", test: true },
  { kind: "day", date: "Fri 1/22", title: "Unit test, day 2: free response", test: true },
];
// By-topic view: one group per slide deck, with its problem set (Answers and Full Solutions go in keys once approved).
U.noMore = true;
U.topicIntro = "Slides, problem sets and answers will be posted here as we reach each section.";
U.topics = [
  { secs: [["4.1", "Linear Momentum"], ["4.2", "Change in Momentum and Impulse"]], notes: AP4.sl12, practice: AP4.ps12, keys: [], more: [] },
  { secs: [["4.3", "Conservation of Linear Momentum"]], notes: AP4.sl3, practice: AP4.ps3, keys: [], more: [] },
  { secs: [["4.4", "Elastic and Inelastic Collisions"]], notes: AP4.sl4, practice: AP4.ps4, keys: [], more: [] },
  { label: "Review", title: "Unit 4 Review", notes: [], practice: AP4.u4ps, keys: [], more: [] },
];
// Due dates and assessments, shown in the side column.
U.due = [
  ["Fri 1/8", "Quiz 4.1 (4.1–4.3)"],
  ["Fri 1/15", "Quiz 4.2 (4.3–4.4)"],
  ["Thu 1/21", "Unit test, day 1 (multiple choice)"],
  ["Fri 1/22", "Unit test, day 2 (free response)"],
];
U.intro = "Each class day links to its slides once they are posted. Study from the slides: every deck ends with More examples that match the problem set.";
})();
