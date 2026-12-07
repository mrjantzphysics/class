// Midterm Review pages (#honors-midterm, #general-midterm). Units 1-3.
// Riley 12-07: post the midterm review guide, Midterm Practice and both keys. The lab practical stays off the site.
// Online practice on this page opens at #<class>-midterm-practice.<type>.
(function () {
  const F = (title, path, note) => ({ title, url: "files/" + path, note });
  const deckLinks = (cls, n) => (window.unit ? unit(cls, n).items || [] : [])
    .filter(it => it.kind === "section" && it.deck && deckHref(it.deck))
    .filter((it, i, a) => a.findIndex(x => x.deck === it.deck) === i)
    .map(it => ({ title: it.sec, url: deckHref(it.deck) }));
  // "I can" skills, in the review guide's words. [text, practice type or null]
  const U1S = [["Tell distance from displacement, and speed from velocity", "outBack"], ["Use three knowns and the kinematic equations", "speedUp"],
    ["Read slope and area on x-t and v-t graphs", "vtGraph"], ["Solve free-fall problems (a = −9.8 m/s², even at the top)", "dropped"]];
  const U2S = [["Split a vector into components and add vectors", "components"], ["Solve relative velocity at right angles", "relVelPerp"],
    ["Fill the x/y table and find the world with three knowns", "horizLaunch"], ["Solve horizontal and angled launches", "angledLevel"]];
  const U3S = [["Draw free-body diagrams and name who exerts each force", "normalForce"], ["Use Newton's three laws; spot third-law pairs", "thirdLaw"],
    ["Solve force problems in 4 steps (friction, angles, elevators)", "levelPull"], ["Solve ramp problems (F_gx = mg sin θ)", "rampFrictionless"]];
  const common = {
    about: [
      "Covers Units 1 to 3: motion in one dimension, vectors and projectiles, and forces.",
      "About 1.5 hours, in two parts. Everyone does Part 1 first, then rotates through the lab stations in small groups.",
      "<b>Part 1: Multiple choice.</b> Concepts, graphs, diagrams, and one- and two-step calculations.",
      "<b>Part 2: Lab practical.</b> At each station, derive an expression in symbols, measure what you need, solve, make a prediction, then check it with a measurement.",
      "Bring your equation sheet and a calculator.",
    ],
    u1: ["outBack", "speedUp", "vtGraph", "dropped", "tossUp"],
  };
  window.MIDTERM = {
    honors: {
      ...common,
      files: [F("Midterm Review Guide", "honors/midterm/Midterm_Review_Guide.pdf", "One page: what to know for each unit"),
        F("Midterm Practice", "honors/midterm/Midterm_Practice.pdf", "Warm-up by unit, then mixed practice. Answers are on the last two pages.")],
      keys: [F("Answers", "honors/midterm/Midterm_Practice_Answers.pdf"), F("Full Solutions", "honors/midterm/Midterm_Practice_Key.pdf")],
      units: [
        { n: 1, title: "1D Kinematics", topics: "Distance and displacement, speed and velocity, acceleration, the kinematic equations, motion graphs, free fall",
          review: [], practice: common.u1, skills: U1S },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          review: [F("Review Workshop Packet", "honors/Unit2_Review_Workshop.pdf")],
          practice: ["components", "fromComponents", "addComponents", "relVelPerp", "horizLaunch", "velFlight", "angledLevel", "cliffAngled"], skills: U2S },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "honors/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "honors/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["normalForce", "thirdLaw", "levelPull", "angledPull", "elevator", "rampFrictionless", "rampFriction", "cartHanger"], skills: U3S },
      ],
    },
    general: {
      ...common,
      files: [F("Midterm Review Guide", "general/midterm/Midterm_Review_Guide.pdf", "One page: what to know for each unit"),
        F("Midterm Practice", "general/midterm/Midterm_Practice.pdf", "Warm-up by unit, then mixed practice. Answers are on the last two pages.")],
      keys: [F("Answers", "general/midterm/Midterm_Practice_Answers.pdf"), F("Full Solutions", "general/midterm/Midterm_Practice_Key.pdf")],
      units: [
        { n: 1, title: "1D Kinematics", topics: "Distance and displacement, speed and velocity, acceleration, the kinematic equations, motion graphs, free fall",
          review: [], practice: common.u1, skills: U1S },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          review: [F("Unit 2 Catch-Up Guide", "general/General_Unit2_Catch-Up_Guide_Sections_2.1-2.5.pdf")],
          practice: ["components", "fromComponents", "multiLeg", "relVelPerp", "horizLaunch", "velFlightGeneral", "angledSplit", "angledLevel"], skills: U2S },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "general/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "general/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["normalForce", "thirdLaw", "levelPull", "elevator", "rampFrictionless", "cartHanger"], skills: U3S },
      ],
    },
  };
  window.midtermDecks = deckLinks;
})();
