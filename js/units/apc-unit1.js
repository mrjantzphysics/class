// AP Physics C: Mechanics, Unit 1. By topic only for now (no dated schedule): each section's
// More Practice set (approved 12-07; problems with the worked key at the end). Add notes, problem sets
// and answers to each row as they are approved. Same link rules as apc-unit3.js.
(function () {
const U = unit("apc", 1);
const SL = (t, id) => ({ title: `${t} Slides`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
const MP = (n, id) => ({ title: `More Practice ${n}`, url: `https://drive.google.com/file/d/${id}/view?usp=sharing` });
U.items = [];
U.topicIntro = "Review slides for each section, with worked More examples at the end of each deck. More Practice has the worked key at the end of each set.";
U.topics = [
  { secs: [["1.1", "Scalars and Vectors"]], notes: [SL("Vectors and 2D Motion", "1_bbqtJvrZy0F6EopWwn2_ubm23COc43E")], practice: [], keys: [], more: [MP("1.1", "1WVPVlEv1QEYJK-MjXTIVAun6-d7PLMe_")] },
  { secs: [["1.2", "Displacement, Velocity, and Acceleration"]], notes: [SL("Derivatives and Motion", "1wmwsxXVWQNPErEUAqCKKGBbkejhO5pET"), SL("Integrals and Motion Graphs", "1xZdXV2pFPTYB0Eiv6Ax_d8yN2DSVDHKS")], practice: [], keys: [], more: [MP("1.2", "1q1Je21Az8UR81gkq8n-0gHLi9dJmyLJn")] },
  { secs: [["1.3", "Representing Motion"]], notes: [SL("Integrals and Motion Graphs", "1xZdXV2pFPTYB0Eiv6Ax_d8yN2DSVDHKS"), SL("Linearizing Data", "1n_14ZvhyPV2beXBQ6fvLfSBuNRTo9EW_")], practice: [], keys: [], more: [MP("1.3", "1VZ1XOoMp4kFGSO2qlCR7cjbDx_QjDG6C")] },
  { secs: [["1.4", "Reference Frames and Relative Motion"]], notes: [SL("Relative Motion", "1SSduurfgMMdSzRxyqnqsZJgUXdAJZWK3")], practice: [], keys: [], more: [MP("1.4", "1kqkkVGDHzgBAamTtZI7VF8u-5-Vhk3v9")] },
  { secs: [["1.5", "Motion in Two or Three Dimensions"]], notes: [SL("Vectors and 2D Motion", "1_bbqtJvrZy0F6EopWwn2_ubm23COc43E"), SL("Projectile Motion", "1KYJMvNFritllK_0Po67UGxcvK0yrDIUN")], practice: [], keys: [], more: [MP("1.5", "1XBrO7VINUy1uqHOhUwfx30O0MgfJYfqQ")] },
];
})();
