// AP Physics C: Mechanics, Unit 2. By topic only for now (no dated schedule): each section's
// More Practice set (approved 12-07; problems with the worked key at the end). Add notes, problem sets
// and answers to each row as they are approved. Same link rules as apc-unit3.js.
(function () {
const U = unit("apc", 2);
const SL = (t, id) => ({ title: `${t} Slides`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.noMore = true;   // Riley 12-08: Skill Checks go in the Practice column, no More practice column
const MP = (n, id) => ({ title: `Skill Check ${n}`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
const D = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
// Problem Sets 2.1-2.9 (split from the Unit 2 workbook, approved 12-08): [set PDF, Answers PDF, Full Solutions PDF] in Unit 2 > Practice & Homework > Problem Sets 2.1–2.9
const PS2 = {
  "2.1": ["1h_6gddzF9vfSxqqOlX8igVGEvTtfcJcG", "14uxsgEvRAdsxTeRbvlm2Pq1oiJLv2JS2", "1U6MIBnmTxdHzXHbIXSd_ZR0Or2wXqhXe"],
  "2.2": ["1TBskXVpsuAhYOY4vwMkOFjgAaANQ9SVL", "1_09nhdU8A1VtEt1vlHanDaMLU1BSTyse", "1VOSbBPJA-sQRZ2CvHYqUakK-yySa7ITG"],
  "2.3": ["1CpOdPrmBuhi7vbLlVHW73vnZgCTjkfLh", "1toJXS4iisOGmUQMuzzLhD5GZgsJZtejJ", "1NmW6SJgjqo5kVHjpTRUMFmPYNBrNYnMA"],
  "2.4": ["11W1MHh3OT2oFPECBRcEC_JQZnei1-Vgo", "1xx7NWJyNKHCeXuViWlpl7rxez9AwbdWu", "1XtASRgWAfiD_ZCj3DlAyLgXfrNWmbZHe"],
  "2.5": ["1iGdJ2VnEwaJtxqN6B_Sr1lzJCWzR8eV9", "1khOjvPYNRlePENr_SI5JkOf-2sP12IXK", "1_p_Put0bbh0d5ltrU79n7cEid7xftJDq"],
  "2.6": ["1_-K4ahz-z3sJcDGYCpYa_-Do_lABeQnf", "1YnPMrgnhxT_mfaniGd4Qq7V3Xe3hZh94", "1pAAd34T2v8xeTC77ZWFOOQ25N6zv4xF3"],
  "2.7": ["1aw3CRsmn8ogmEFeN6qZoom6NQWUcCZfD", "1jy2bpSXJZ-H5z9mFUfZPHBd0lNDK6sLg", "14UP6qcCrHIRl8nhURmfQDNLUUIHxUazU"],
  "2.8": ["1LjGYsxG-nItfKssJcBA3r228nXexIiDq", "1sPom8GzTMMN5TKdQhlfWgFKgEZBPt3wE", "14BpuXjhmhZH7RWFNy0DA2FIlDV9vRQMi"],
  "2.9": ["1aKtq7sGXz_hem2fPzI6ZEtPyEPRyLpv9", "1gNxq2BYXLWAWLfg1xnCVSO6J0ZJYdH_n", "1nUzxB021-StU6XmtXMnEkT0mX-A3NChY"],
};
const PS = n => ({ title: `Problem Set ${n}`, url: D(PS2[n][0]) });
const PK = n => [{ title: "Answers", url: D(PS2[n][1]) }, { title: "Full Solutions", url: D(PS2[n][2]) }];
U.items = [];
U.topicIntro = "Review slides for each section, with worked More examples at the end of each deck. Each section has a Problem Set with Answers and Full Solutions, then a Skill Check with its answers at the end. The Unit 2 Problem Set (AP practice) is in the Review row.";
U.topics = [
  { secs: [["2.1", "Systems and Center of Mass"]], notes: [SL("2.1", "13AgWPrEkB8poz-j41hbRzjslg-tRXRbY")], practice: [PS("2.1"), MP("2.1", "12xg0TDWdGdmRNqBJ4_2Lqklr8QJFhn3Y")], keys: PK("2.1"), more: [] },
  { secs: [["2.2", "Forces and Free-Body Diagrams"]], notes: [SL("2.2", "1ShH72GV5UYOHgn-5U4CVKWWRClI_HIra")], practice: [PS("2.2"), MP("2.2", "19L1r0lEemW2xZbM47zOjgYG_qWtXSXhJ")], keys: PK("2.2"), more: [] },
  { secs: [["2.3", "Newton's Third Law"]], notes: [SL("2.3", "19brwXLVSRhjORJlkrl12izc4Sf6_3P9o")], practice: [PS("2.3"), MP("2.3", "1x5FStIEnCa0Qa9HZTbLP4asw6gibfEek")], keys: PK("2.3"), more: [] },
  { secs: [["2.4", "Newton's First Law"]], notes: [SL("2.4–2.5", "1vPpazgEuUAr-a2IhFJDTEnrfMApdSyHM")], practice: [PS("2.4"), MP("2.4", "18i-mH3HBFBNu2EceFttDqb-3GUExUFuV")], keys: PK("2.4"), more: [] },
  { secs: [["2.5", "Newton's Second Law"]], notes: [SL("2.4–2.5", "1vPpazgEuUAr-a2IhFJDTEnrfMApdSyHM")], practice: [PS("2.5"), MP("2.5", "15feQtYhugEC5nKRsS8m2al2Y1Dw3SDQm")], keys: PK("2.5"), more: [] },
  { secs: [["2.6", "Gravitational Force"]], notes: [SL("2.6", "1G_WNi4XgJ-q8Ef7rP-5zZqRFctWGXJQU")], practice: [PS("2.6"), MP("2.6", "14n4PBBn2F5Xpch366khyEIBs4CtObmUg")], keys: PK("2.6"), more: [] },
  { secs: [["2.7", "Kinetic and Static Friction"]], notes: [SL("2.7", "1p13WDblYCyMCXr0JU-4T5b8mUX8t5T3e")], practice: [PS("2.7"), MP("2.7", "1tRzZDmkfldMWIR0Sev_oJvq871E6HmI0")], keys: PK("2.7"), more: [] },
  { secs: [["2.8", "Spring Forces"]], notes: [SL("2.8–2.9", "1375UIcK2G0WE13z0PEVGklgP1psVsCpD")], practice: [PS("2.8"), MP("2.8", "1TPZqG4icyuI1JVqTYi3eQ7Fh4pBYcaGt")], keys: PK("2.8"), more: [] },
  { secs: [["2.9", "Resistive Forces"]], notes: [SL("2.8–2.9", "1375UIcK2G0WE13z0PEVGklgP1psVsCpD")], practice: [PS("2.9"), MP("2.9", "1b30xMGq5ASa8a8NS7nVWra2CTAJIaQlA")], keys: PK("2.9"), more: [] },
  { label: "Review", title: "Unit 2 review", notes: [], practice: [{ title: "Unit 2 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f6jHbByRCyaqEet2nFpq8SnmYjNbGgqn/view?usp=sharing" }], keys: [{ title: "Answers", url: "https://drive.google.com/file/d/1_bbxCwPUyzzObpYVpdsReyZ1GBsDalPp/view?usp=sharing" }, { title: "Full Solutions", url: "https://drive.google.com/file/d/1ccPEJiLyMCCjDDLHW3wEhsF9eoPGjEyM/view?usp=sharing" }], more: [] },
];
})();
