// Unit 0: Math Skills (honors) / Physics Skills (general). Restyled decks (Riley approved 12-08).
// One deck per topic; the deck ids are in js/decks.js. No dated schedule yet.
(function () {
const H = unit("honors", 0), Gn = unit("general", 0);
H.title = "Math Skills";
Gn.title = "Physics Skills";

H.items = [
  { kind: "section", sec: "0.1", title: "Solving Equations", deck: "h0eq", practice: ["solveFor", "solveSystem"] },
  { kind: "section", sec: "0.2", title: "Right-Triangle Trig", deck: "h0trig", practice: ["trigSides", "trigAngle"] },
  { kind: "section", sec: "0.3", title: "Graphs and Desmos", deck: "h0graph", practice: ["graphFit", "propReason"] },
];
Gn.items = [
  { kind: "section", sec: "0.1", title: "Units, Scientific Notation, and Sig Figs", deck: "g0units", practice: ["metricConvert", "sciNotation", "sigFigs"] },
  { kind: "section", sec: "0.2", title: "Solving Equations", deck: "g0eq", practice: ["solveFor"] },
  { kind: "section", sec: "0.3", title: "Right-Triangle Trig", deck: "g0trig", practice: ["trigSides", "trigAngle"] },
  { kind: "section", sec: "0.4", title: "Graphs and Desmos", deck: "g0graph", practice: ["graphFit"] },
];
H.printables = []; Gn.printables = [];
H.everyday = []; Gn.everyday = [];

function topics(U, cls) {
  U.topics = U.items.map(it => ({ deck: it.deck, secs: [[it.sec, it.title, `#${cls}-${it.sec.replace(/\./g, "-")}`]],
    notes: deckHref(it.deck) ? [{ title: `${it.sec} Slides`, url: deckHref(it.deck) }] : [],
    practice: [], keys: [], more: [practiceLinks(cls, it.sec.replace(/\./g, "-"), it.practice)] }));
}
topics(H, "honors");
H.topicIntro = Gn.topicIntro = " ";   // no intro text (Riley: nothing on student pages she did not write)
topics(Gn, "general");
})();
