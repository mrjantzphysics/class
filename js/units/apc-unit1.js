// AP Physics C: Mechanics, Unit 1. By topic only for now (no dated schedule): each section's
// More Practice set (approved 12-07; problems with the worked key at the end). Add notes, problem sets
// and answers to each row as they are approved. Same link rules as apc-unit3.js.
(function () {
const U = unit("apc", 1);
const SL = (t, id) => ({ title: `${t} Slides`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.noMore = true;   // Riley 12-08: Skill Checks go in the Practice column, no More practice column
const MP = (n, id) => ({ title: `Skill Check ${n}`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.items = [];
U.topicIntro = "Review slides for each section, with worked More examples at the end of each deck. Each Skill Check has its answers at the end. The Unit 1 Problem Set (AP-style multiple choice and free response) and the Unit 1 FRQ Practice are in the Review row.";
U.topics = [
  { secs: [["1.1", "Scalars and Vectors"]], notes: [SL("Vectors", "1G1vvSg1VlTsDl_VTESGLBxGgbOwNmfsi")], practice: [MP("1.1", "1WVPVlEv1QEYJK-MjXTIVAun6-d7PLMe_")], keys: [], more: [] },
  { secs: [["1.2", "Displacement, Velocity, and Acceleration"]], notes: [SL("Derivatives and Motion", "1Jkxb4PFmILzauEyaF1t8ZQwYwUfobEFP"), SL("Integrals and Motion Graphs", "19hV3Nb6wC1KhK9he4eQ_1u4xXHOliypd")], practice: [MP("1.2", "1q1Je21Az8UR81gkq8n-0gHLi9dJmyLJn")], keys: [], more: [] },
  { secs: [["1.3", "Representing Motion"]], notes: [SL("Integrals and Motion Graphs", "19hV3Nb6wC1KhK9he4eQ_1u4xXHOliypd"), SL("Linearizing Data", "1HSFFtRvlHT5xNc4T_9-odnQG4qXobhIL")], practice: [MP("1.3", "1VZ1XOoMp4kFGSO2qlCR7cjbDx_QjDG6C")], keys: [], more: [] },
  { secs: [["1.4", "Reference Frames and Relative Motion"]], notes: [SL("Relative Motion", "1gyywKwxD9gc2VBqw5kLCMwgLPFEvnytl")], practice: [MP("1.4", "1kqkkVGDHzgBAamTtZI7VF8u-5-Vhk3v9")], keys: [], more: [] },
  { secs: [["1.5", "Motion in Two or Three Dimensions"]], notes: [SL("Motion in Two Dimensions", "1nPygmr4aZIGKgrBpZFgrQ2ijs3SzEYpI"), SL("Projectile Motion", "1Gl9HvexsZccSse71yE4zptxlwyZTmA8N")], practice: [MP("1.5", "1XBrO7VINUy1uqHOhUwfx30O0MgfJYfqQ")], keys: [], more: [] },
  // Riley 12-08: AP Classroom Unit 1 Progress Check FRQs (24-25 copy in Drive); no key posted yet.
  { label: "Review", title: "Unit 1 review", notes: [], practice: [{ title: "Unit 1 Problem Set - AP Practice", url: "https://drive.google.com/file/d/1f9bJmOIAD8IAa3ruACsGJjhuR521XrtI/view?usp=sharing" }, { title: "Unit 1 FRQ Practice", url: "https://drive.google.com/file/d/1fRSu6fN4Gzc1k5CKnRi_rjHaGoMEdlZ-/view?usp=sharing" }, { title: "Full Solutions", url: "https://drive.google.com/file/d/1xJZM5UHw_OSsUupzllYPPlm_lnrVannc/view?usp=sharing" }], keys: [{ title: "Answers", url: "https://drive.google.com/file/d/1aaQhOXJKjjISbx5zifzSdkxWKnaIsEjT/view?usp=sharing" }, { title: "Full Solutions", url: "https://drive.google.com/file/d/177r6rIlkY7Z7IZHRyqC7c7v_yEr8VdSc/view?usp=sharing" }], more: [] },
];
})();
