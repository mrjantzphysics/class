// AP Physics C: Mechanics, Unit 2. By topic only for now (no dated schedule): each section's
// More Practice set (approved 12-07; problems with the worked key at the end). Add notes, problem sets
// and answers to each row as they are approved. Same link rules as apc-unit3.js.
(function () {
const U = unit("apc", 2);
const SL = (t, id) => ({ title: `${t} Slides`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.noMore = true;   // Riley 12-08: Skill Checks go in the Practice column, no More practice column
const MP = (n, id) => ({ title: `Skill Check ${n}`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.items = [];
U.topicIntro = "Review slides for each section, with worked More examples at the end of each deck. Each Skill Check has its answers at the end. The Unit 2 Problem Set (AP practice) is in the Review row.";
U.topics = [
  { secs: [["2.1", "Systems and Center of Mass"]], notes: [SL("2.1", "13AgWPrEkB8poz-j41hbRzjslg-tRXRbY")], practice: [MP("2.1", "12xg0TDWdGdmRNqBJ4_2Lqklr8QJFhn3Y")], keys: [], more: [] },
  { secs: [["2.2", "Forces and Free-Body Diagrams"]], notes: [SL("2.2", "1ShH72GV5UYOHgn-5U4CVKWWRClI_HIra")], practice: [MP("2.2", "19L1r0lEemW2xZbM47zOjgYG_qWtXSXhJ")], keys: [], more: [] },
  { secs: [["2.3", "Newton's Third Law"]], notes: [SL("2.3", "19brwXLVSRhjORJlkrl12izc4Sf6_3P9o")], practice: [MP("2.3", "1x5FStIEnCa0Qa9HZTbLP4asw6gibfEek")], keys: [], more: [] },
  { secs: [["2.4", "Newton's First Law"]], notes: [SL("2.4–2.5", "1vPpazgEuUAr-a2IhFJDTEnrfMApdSyHM")], practice: [MP("2.4", "18i-mH3HBFBNu2EceFttDqb-3GUExUFuV")], keys: [], more: [] },
  { secs: [["2.5", "Newton's Second Law"]], notes: [SL("2.4–2.5", "1vPpazgEuUAr-a2IhFJDTEnrfMApdSyHM")], practice: [MP("2.5", "15feQtYhugEC5nKRsS8m2al2Y1Dw3SDQm")], keys: [], more: [] },
  { secs: [["2.6", "Gravitational Force"]], notes: [SL("2.6", "1G_WNi4XgJ-q8Ef7rP-5zZqRFctWGXJQU")], practice: [MP("2.6", "14n4PBBn2F5Xpch366khyEIBs4CtObmUg")], keys: [], more: [] },
  { secs: [["2.7", "Kinetic and Static Friction"]], notes: [SL("2.7", "1p13WDblYCyMCXr0JU-4T5b8mUX8t5T3e")], practice: [MP("2.7", "1tRzZDmkfldMWIR0Sev_oJvq871E6HmI0")], keys: [], more: [] },
  { secs: [["2.8", "Spring Forces"]], notes: [SL("2.8–2.9", "1375UIcK2G0WE13z0PEVGklgP1psVsCpD")], practice: [MP("2.8", "1TPZqG4icyuI1JVqTYi3eQ7Fh4pBYcaGt")], keys: [], more: [] },
  { secs: [["2.9", "Resistive Forces"]], notes: [SL("2.8–2.9", "1375UIcK2G0WE13z0PEVGklgP1psVsCpD")], practice: [MP("2.9", "1b30xMGq5ASa8a8NS7nVWra2CTAJIaQlA")], keys: [], more: [] },
  { label: "Review", title: "Unit 2 review", notes: [], practice: [{ title: "Unit 2 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f6jHbByRCyaqEet2nFpq8SnmYjNbGgqn/view?usp=sharing" }], keys: [{ title: "Full Solutions", url: "https://drive.google.com/file/d/1-zDAVM-fhq1rBDGDzm0XwtMaaxsrLvuX/view?usp=sharing" }], more: [] },
];
})();
