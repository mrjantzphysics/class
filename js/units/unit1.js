// Unit 1: 1D Kinematics (honors + general). Restyled review decks (Riley approved 12-08).
// One deck per topic; the deck ids are in js/decks.js. No dated schedule yet.
(function () {
const H = unit("honors", 1), Gn = unit("general", 1);

const items = cls => {
  const d = cls === "honors" ? "h1" : "g1";
  return [
    { kind: "section", sec: "1.1", title: "Describing Motion", deck: d + "motion", practice: ["outBack"] },
    { kind: "section", sec: "1.2", title: "Kinematic Equations", deck: d + "eqs", practice: ["speedUp", "meetCars", "reactionDistance", "propU1"] },
    { kind: "section", sec: "1.3", title: "Motion Graphs", deck: d + "graphs", practice: ["readGraph", "matchGraphs", "predictGraphs", "xtGraph", "vtGraph", "atGraph"] },
    { kind: "section", sec: "1.4", title: "Free Fall", deck: d + "ff", practice: ["dropped", "tossUp", "rockCliff", "propU1"] },
  ];
};
H.items = items("honors");
Gn.items = items("general");
H.printables = []; Gn.printables = [];
H.everyday = []; Gn.everyday = [];

// By topic: one row per section (same layout as Unit 2).
function topics(U, cls) {
  U.topics = U.items.map(it => {
    const id = it.sec.replace(/\./g, "-");
    return { deck: it.deck, secs: [[it.sec, it.title, `#${cls}-${id}`]],
      notes: deckHref(it.deck) ? [{ title: `${it.sec} Slides`, url: deckHref(it.deck) }] : [],
      practice: [], keys: [], more: [practiceLinks(cls, id, it.practice)] };
  });
  // Riley 12-08: this year's Unit 1 review packet (from Drive) with its key.
  U.topics.push({ label: "Review", title: "Unit 1 review", notes: [],
    practice: [{ title: "Unit 1 Review Guide", url: `files/${cls}/unit1/Unit1_Review_Guide.pdf` }],
    keys: [{ title: "Full Solutions", url: `files/${cls}/unit1/Unit1_Review_Guide_Key.pdf` }], more: [] });
}
topics(H, "honors");
H.topicIntro = Gn.topicIntro = " ";   // no intro text (Riley: nothing on student pages she did not write)
topics(Gn, "general");
})();
