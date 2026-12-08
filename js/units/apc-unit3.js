// AP Physics C: Mechanics, Unit 3: Work, Energy, and Power.
// AP units are "dated": a By Topic table and a By day schedule whose links go straight to Google Drive
// (no slide images or practice generators). Labels (Riley 12-07): slide PDFs only, "Answers" (key),
// "Full Solutions" (worked key). Quizzes, tests, their keys and teacher guides never go here.
// Unapproved items use D.soon(...). An in-place Drive update keeps its id, so it needs no change here.
(function () {
const U = unit("apc", 3);
const DRIVE = {
  pdf: (title, id) => ({ title, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` }),
  soon: title => ({ title, soon: true }),   // not approved or not in Drive yet: shown gray, no link
};
const D = DRIVE;
// "Answers" = final answers only (the last page of each set, saved as its own PDF, 12-07).
// "Full Solutions" = a worked key.
const AP3 = {
  sched: D.pdf("Unit 3 Schedule", "1_K2BdcvZAWEnZ29JC4oThF-GFEP6bd8K"),
  sl12: [D.pdf("3.1–3.2 Slides", "1OU_D8EjgprBR2ZHcvfaw32ntaIZ-Ysd_")],
  sl34: [D.pdf("3.3–3.4 Slides", "1hxVAhq9_NQxenxm6dFeMwweTgwuLaRcr")],
  sl58: [D.pdf("3.5–3.8 Slides", "1b-8g_685m4-BhCFPq9JmLJ8CiWuttrF9")],
  sl79: [D.pdf("3.7 and 3.9 Slides", "1HCaLGW7JbHapwgZQuG_xJbgDoZWbpgUH")],
  ps12: [D.pdf("Problem Set 3.1–3.2", "1wUCZ5Mn01Tuv_6fqwvEL2vjnOZ4lzkUp"), D.pdf("Answers", "1xphLAt4p8u7Qy4BlhpafbR4pPJBlkoIG"), D.pdf("Full Solutions", "1k1TWO1RJfItZlG-rYPVkPxRzgpnEUe7f")],
  ps34: [D.pdf("Problem Set 3.3–3.4", "1ax7_QKZiMLNHm4iVtvNocOGALMyc34wC"), D.pdf("Answers", "170bJytqIx4OBmtRj5o6eMrHbNHYTXBk9"), D.pdf("Full Solutions", "13sFCoY3Vu_LeejmmotJxkQ6s-wQ4OCJO")],
  ps58: [D.pdf("Problem Set 3.5–3.8", "19PP4y-O193JPkdUOpfJPOuNuGdpHY6i9"), D.pdf("Answers", "1rtR3hQ7SeQSuVzSgO-hCZgX_IJL3exyU"), D.pdf("Full Solutions", "1i4iFr_qGOZ1y39et8XnqGnPLVzeYPspq")],
  ps79: [D.pdf("Problem Set 3.7, 3.9", "1ZZ3AB5IS_81lYbNInhNki-BUnHvAN0if"), D.pdf("Answers", "1anjDz9mJ047h_kUbE-xm9K_o7lhfPUxP"), D.pdf("Full Solutions", "1X3DaoSJZEZba8wLfBfRL57YS6mjolQDm")],
  // Full Solutions are held until the set is due (Fri 12/11). Add then: D.pdf("Full Solutions", "16madkKSnpB0WqcbGByLOfF0KPRxmHKyp")
  mt: [D.pdf("Midterm Review Guide, Units 1–3", "1kvj9Eij-wzLu1579QxFaVxexuUuw2qSZ"), D.pdf("Answers", "1zSVwve4CdHwe3tXOlByjbLdFdAWETSgt"), D.pdf("Full Solutions", "1b-4mm_rAzO0o0hdwhAiUC39blQWWdY7m")],
  u3ps: [D.pdf("Unit 3 Problem Set", "1Al9EWQbgjwVn0un5tlh6KTzP2-20T6Pb"), D.pdf("Answers", "1ZHQZR-xuyyEP1cCmIL6XOv6USjRi-xKD"), D.soon("Full Solutions after it's due 12/11")],
};


// kind "day": date, title, links (materials), hw (text) and hwLinks. kind "off": a no-school row.
U.items = [
  { kind: "day", date: "Thu 11/12", title: "3.1–3.2 Kinetic energy and work", links: AP3.sl12, hwLinks: AP3.ps12 },
  { kind: "day", date: "Fri 11/13", title: "Work day: 3.1–3.2", hw: "Finish Problem Set 3.1–3.2" },
  { kind: "day", date: "Mon 11/16", title: "3.3–3.4 Variable forces and springs · Friction and conservative forces", links: AP3.sl34, hwLinks: AP3.ps34 },
  { kind: "day", date: "Tue 11/17", title: "Test review" },
  { kind: "day", date: "Wed 11/18", title: "Work day: 3.3–3.4", hw: "Finish Problem Set 3.3–3.4" },
  { kind: "day", date: "Thu 11/19", title: "Spring lab" },
  { kind: "day", date: "Fri 11/20", title: "3.5 and 3.8 Potential energy · Conservation of energy", links: AP3.sl58, hwLinks: AP3.ps58 },
  { kind: "day", date: "Mon 11/23", title: "3.6 Gravitational PE in space", links: AP3.sl58, hw: "Problem Set 3.5–3.8 · Study for Quiz 1 (Problem Sets 3.1–3.4)" },
  { kind: "day", date: "Tue 11/24", title: "Quiz 1 (3.1–3.4) · Work day: 3.5, 3.6, 3.8", test: true },
  { kind: "off", title: "Wed 11/25 – Fri 11/27 · No school (Thanksgiving)" },
  { kind: "day", date: "Mon 11/30", title: "3.7 and 3.9 Energy graphs · Power", links: AP3.sl79, hwLinks: AP3.ps79 },
  { kind: "day", date: "Tue 12/1", title: "Work day: 3.5–3.9", hw: "Problem Set 3.7, 3.9" },
  { kind: "day", date: "Wed 12/2", title: "Work day: 3.5–3.9", hw: "Study for Quiz 2" },
  { kind: "day", date: "Thu 12/3", title: "Work day: 3.5–3.9", hw: "Study for Quiz 2" },
  { kind: "day", date: "Fri 12/4", title: "Quiz 2 (3.5–3.9) · Then start the Unit 3 Problem Set", test: true, hwLinks: AP3.u3ps },
  { kind: "day", date: "Mon 12/7", title: "Review: work on the Unit 3 Problem Set", hw: "Unit 3 Problem Set", hwLinks: AP3.u3ps },
  { kind: "day", date: "Tue 12/8", title: "Review: work on the Unit 3 Problem Set. Skill Checks for each section are on the By Topic tab.", hw: "Study for the unit test", hwLinks: AP3.u3ps },
  { kind: "day", date: "Wed 12/9", title: "Review stations", hw: "Study for the unit test", hwLinks: AP3.u3ps },
  { kind: "day", date: "Thu 12/10", title: "Unit test, day 1: multiple choice", test: true, hw: "Finish the Unit 3 Problem Set", hwLinks: AP3.u3ps },
  { kind: "day", date: "Fri 12/11", title: "Unit test, day 2: free response", test: true },
  { kind: "day", date: "Mon 12/14", title: "Midterm review", links: AP3.mt, hw: "Midterm Review Guide" },
  { kind: "day", date: "Tue 12/15", title: "Midterm review", links: AP3.mt, hw: "Finish the Midterm Review Guide" },
];
// By-topic view: one group per slide deck. Each group lists its sections, the deck, the problem set and its keys.
// more: one entry per section, in the same order as secs. More Practice sets (approved 12-07): one PDF each,
// problems on pages 1–2 and the answer key on page 3, so there is no separate Answers link.
const MPID = { "3.1": "1sbmUiAMHvLfsvlxAOAyZ7C1wi4cCLwjF", "3.2": "1YcxkovDVH2Jb1pPPDzoOo2ox9IDfRwIw", "3.3": "1tb8WM6hSUZNyaVYTy305_Uy-pHD98RDE",
  "3.4": "1Li2kektYTq7c8FJhvYR-39mj0WoQT-qg", "3.5": "1Gy3nD1yFbNanf60eY4E9PdhcFzDPzg3y", "3.6": "1LB3kzaGTTwD48c7BBDomXSphMsotq9zs",
  "3.7": "1wcZuZEltkrB1g8NmPoi4Wx5BkNI-M5Mc", "3.8": "1uujc2ioAwR2X4WWRzZRhpJs89rc5zGQ2", "3.9": "1ziRKisnUyamPWDAeeZDAOwzp3IwLV54m" };
U.noMore = true;
U.topicIntro = "Study from the slides, then check your work with the Answers and Full Solutions under each problem set. Each Skill Check has its answers at the end. Sections are grouped the way we covered them in class, so 3.8 comes before 3.7.";
const MP = n => D.pdf(`Skill Check ${n}`, MPID[n]);
U.topics = [
  { secs: [["3.1", "Energy, systems, and kinetic energy"], ["3.2", "Work and the work–energy theorem"]],
    notes: AP3.sl12, practice: [AP3.ps12[0], MP("3.1"), MP("3.2")], keys: AP3.ps12.slice(1), more: [] },
  { secs: [["3.3", "Variable forces and springs"], ["3.4", "Friction and conservative forces"]],
    notes: AP3.sl34, practice: [AP3.ps34[0], MP("3.3"), MP("3.4")], keys: AP3.ps34.slice(1), more: [] },
  { secs: [["3.5", "Potential energy"], ["3.6", "Gravitational potential energy in space"], ["3.8", "Conservation of energy"]],
    notes: AP3.sl58, practice: [AP3.ps58[0], MP("3.5"), MP("3.6"), MP("3.8")], keys: AP3.ps58.slice(1), more: [] },
  { secs: [["3.7", "Energy graphs and equilibrium"], ["3.9", "Power"]],
    notes: AP3.sl79, practice: [AP3.ps79[0], MP("3.7"), MP("3.9")], keys: AP3.ps79.slice(1), more: [] },
  { label: "Review", title: "Unit 3 review", notes: [], practice: [AP3.u3ps[0]], keys: AP3.u3ps.slice(1), more: [] },
];
// Due dates and assessments, shown in the side column.
U.due = [
  ["Tue 11/24", "Quiz 1 (3.1–3.4)"],
  ["Fri 12/4", "Quiz 2 (3.5–3.9)"],
  ["Thu 12/10", "Unit test, day 1 (22 multiple choice)"],
  ["Fri 12/11", "Unit test, day 2 (2 free response)"],
  ["Fri 12/11", "Unit 3 Problem Set, due at the start of class"],
  ["Wed 12/16 – Fri 12/18", "Midterm exam (Units 1–3), check the exam schedule for our day"],
];
U.intro = "Each class day links to its slides. Study from the slides: every deck ends with More examples that match the problem set. Each problem set has answers and solutions so you can check your work.";
U.printables = [AP3.sched];

// Midterm review page (#apc-midterm). Units 1–3. The review guide is a draft until Riley approves it.
// Past AP free-response questions (College Board PDFs, read 2026-10-19; see frq/unit3-ap-frq-catalog.md).
// Only parts that need Units 1–3 are listed. Scoring guidelines are on College Board's past exam questions page.
const CB = "https://apcentral.collegeboard.org/media/pdf/";
const FRQ = (t, f, parts) => ({ title: t, url: CB + f, note: parts });
window.APC_FRQ = {
  page: { title: "All past exams and scoring guidelines (College Board)", url: "https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics/exam/past-exam-questions" },
  1: [{ title: "Unit 1 FRQ Practice", url: "https://drive.google.com/file/d/1fRSu6fN4Gzc1k5CKnRi_rjHaGoMEdlZ-/view?usp=sharing", note: "AP Classroom Progress Check, 3 questions", keys: [{ title: "Full Solutions", url: "https://drive.google.com/file/d/1xJZM5UHw_OSsUupzllYPPlm_lnrVannc/view?usp=sharing" }] }],
  2: [{ title: "2017 Question 2", url: "https://secure-media.collegeboard.org/ap/pdf/ap-physics-c-mech-frq-2017.pdf", note: "parts (d)–(e): drag force bv²" }],
  3: [FRQ("2026 Question 3", "ap26-frq-physics-c-mech.pdf", "all parts"),
      FRQ("2025 Question 3", "ap25-frq-physics-c-mech.pdf", "all parts"),
      FRQ("2025 Question 2", "ap25-frq-physics-c-mech.pdf", "parts A–B"),
      FRQ("2024 Set 1, Question 1", "ap24-frq-physics-c-mech-set-1.pdf", "parts (a)(i) and (b)"),
      FRQ("2024 Set 2, Question 1", "ap24-frq-physics-c-mech-set-2.pdf", "part (a)(i)"),
      FRQ("2023 Set 1, Question 1", "ap23-frq-physics-c-mechanics-set-1.pdf", "parts (a), (b) and (d)"),
      { title: "2017 Question 2", url: "https://secure-media.collegeboard.org/ap/pdf/ap-physics-c-mech-frq-2017.pdf", note: "parts (a)–(b)" }],
};
const U2PS = [{ title: "Unit 2 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f6jHbByRCyaqEet2nFpq8SnmYjNbGgqn/view?usp=sharing" },
  { title: "Answers", url: "https://drive.google.com/file/d/1_bbxCwPUyzzObpYVpdsReyZ1GBsDalPp/view?usp=sharing" },
  { title: "Full Solutions", url: "https://drive.google.com/file/d/1ccPEJiLyMCCjDDLHW3wEhsF9eoPGjEyM/view?usp=sharing" }];
const U1PS = [{ title: "Unit 1 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f9bJmOIAD8IAa3ruACsGJjhuR521XrtI/view?usp=sharing" },
  { title: "Answers", url: "https://drive.google.com/file/d/1aaQhOXJKjjISbx5zifzSdkxWKnaIsEjT/view?usp=sharing" },
  { title: "Full Solutions", url: "https://drive.google.com/file/d/177r6rIlkY7Z7IZHRyqC7c7v_yEr8VdSc/view?usp=sharing" }];
CLASSES.find(c => c.id === "apc").midterm = {
  title: "Midterm Review: Units 1–3",
  intro: "The midterm is during exam week (Wed 12/16 – Fri 12/18; check the exam schedule for our day). It covers Units 1–3 (no circular motion): 22 multiple-choice questions and 2 free-response questions in 90 minutes. We review in class Mon 12/14 and Tue 12/15.",
  steps: [
    "Work the Midterm Review Guide like a test, then check it with the Answers and the Full Solutions.",
    "For each question you missed, find its section in the table below and reread that section's slides, especially the More examples at the end.",
    "Redo the AP practice for that unit (the Unit 1, Unit 2 and Unit 3 Problem Sets). Check with the Answers first, then the Full Solutions.",
    "When one concept is still shaky, do that section's Skill Check.",
    "Finish with a few past AP free-response questions, timed at about 20–25 minutes each.",
  ],
  blocks: [
    { h: "Review guide", links: [{ title: "Midterm Review Guide, Units 1–3", url: "https://drive.google.com/file/d/1kvj9Eij-wzLu1579QxFaVxexuUuw2qSZ/view?usp=sharing" }, { title: "Answers", url: "https://drive.google.com/file/d/1zSVwve4CdHwe3tXOlByjbLdFdAWETSgt/view?usp=sharing" }, { title: "Full Solutions", url: "https://drive.google.com/file/d/1b-4mm_rAzO0o0hdwhAiUC39blQWWdY7m/view?usp=sharing" }] },   // Riley approved 12-08
    { h: "AP practice", links: [...U1PS, ...U2PS, AP3.u3ps[0], AP3.u3ps[1]] },
  ],
};
})();
