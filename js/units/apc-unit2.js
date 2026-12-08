// AP Physics C: Mechanics, Unit 2. By topic only for now (no dated schedule): each section's
// More Practice set (approved 12-07; problems with the worked key at the end). Add notes, problem sets
// and answers to each row as they are approved. Same link rules as apc-unit3.js.
(function () {
const U = unit("apc", 2);
const SL = (t, id) => ({ title: `${t} Slides`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
const MP = (n, id) => ({ title: `More Practice ${n}`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.items = [];
U.topicIntro = "Review slides for each section, with worked More examples at the end of each deck. More Practice has the worked key at the end of each set. The Unit 2 Problem Set (AP practice) is in the Review row.";
U.topics = [
  { secs: [["2.1", "Systems and Center of Mass"]], notes: [SL("2.1", "17NnSAXh7gqVTZCboUs_Y9gqUk6rhn5N2")], practice: [], keys: [], more: [MP("2.1", "12xg0TDWdGdmRNqBJ4_2Lqklr8QJFhn3Y")] },
  { secs: [["2.2", "Forces and Free-Body Diagrams"]], notes: [SL("2.2", "1goWZLAFGqiNifgUTSgwIYjFL0FVaEQcI")], practice: [], keys: [], more: [MP("2.2", "19L1r0lEemW2xZbM47zOjgYG_qWtXSXhJ")] },
  { secs: [["2.3", "Newton's Third Law"]], notes: [SL("2.3", "1561Fg-OOZRPsTZzMSlwN41EgIakVSGZ_")], practice: [], keys: [], more: [MP("2.3", "1x5FStIEnCa0Qa9HZTbLP4asw6gibfEek")] },
  { secs: [["2.4", "Newton's First Law"]], notes: [SL("2.4–2.5", "1RTqdCiREfvtuMtk0qUFR0Q9Cx4A6nuMY")], practice: [], keys: [], more: [MP("2.4", "18i-mH3HBFBNu2EceFttDqb-3GUExUFuV")] },
  { secs: [["2.5", "Newton's Second Law"]], notes: [SL("2.4–2.5", "1RTqdCiREfvtuMtk0qUFR0Q9Cx4A6nuMY")], practice: [], keys: [], more: [MP("2.5", "15feQtYhugEC5nKRsS8m2al2Y1Dw3SDQm")] },
  { secs: [["2.6", "Gravitational Force"]], notes: [SL("2.6", "1IR1BUMTw4p7tg2Jo1SybFiKi5-3s9Vjv")], practice: [], keys: [], more: [MP("2.6", "14n4PBBn2F5Xpch366khyEIBs4CtObmUg")] },
  { secs: [["2.7", "Kinetic and Static Friction"]], notes: [SL("2.7", "1pQnb5EVgQWdsK5T6K1-kdsS1MBwHxQuH")], practice: [], keys: [], more: [MP("2.7", "1tRzZDmkfldMWIR0Sev_oJvq871E6HmI0")] },
  { secs: [["2.8", "Spring Forces"]], notes: [SL("2.8–2.9", "1ksrR-SFeUG5FEAEBKN1zicDfwtS2WAf2")], practice: [], keys: [], more: [MP("2.8", "1TPZqG4icyuI1JVqTYi3eQ7Fh4pBYcaGt")] },
  { secs: [["2.9", "Resistive Forces"]], notes: [SL("2.8–2.9", "1ksrR-SFeUG5FEAEBKN1zicDfwtS2WAf2")], practice: [], keys: [], more: [MP("2.9", "1b30xMGq5ASa8a8NS7nVWra2CTAJIaQlA")] },
  { label: "Review", title: "Unit 2 review", notes: [], practice: [{ title: "Unit 2 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f6jHbByRCyaqEet2nFpq8SnmYjNbGgqn/view?usp=sharing" }], keys: [{ title: "Full Solutions", url: "https://drive.google.com/file/d/1-zDAVM-fhq1rBDGDzm0XwtMaaxsrLvuX/view?usp=sharing" }], more: [] },
];
})();
