// Midterm Review pages (#honors-midterm, #general-midterm). Units 1-3.
// Riley 12-07: post the midterm review guide, Midterm Practice and both keys. The lab practical stays off the site.
// Online practice on this page opens at #<class>-midterm-practice.<type>.
(function () {
  const F = (title, path, note) => ({ title, url: "files/" + path, note });
  const deckLinks = (cls, n) => (window.unit ? unit(cls, n).items || [] : [])
    .filter(it => it.kind === "section" && it.deck && deckHref(it.deck))
    .filter((it, i, a) => a.findIndex(x => x.deck === it.deck) === i)
    .map(it => ({ title: it.sec, url: deckHref(it.deck) }));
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
          review: [], practice: common.u1 },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          review: [F("Review Workshop Packet", "honors/Unit2_Review_Workshop.pdf")],
          practice: ["components", "fromComponents", "addComponents", "relVelPerp", "horizLaunch", "velFlight", "angledLevel", "cliffAngled"] },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "honors/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "honors/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["normalForce", "thirdLaw", "levelPull", "angledPull", "elevator", "rampFrictionless", "rampFriction", "cartHanger"] },
      ],
    },
    general: {
      ...common,
      files: [F("Midterm Review Guide", "general/midterm/Midterm_Review_Guide.pdf", "One page: what to know for each unit"),
        F("Midterm Practice", "general/midterm/Midterm_Practice.pdf", "Warm-up by unit, then mixed practice. Answers are on the last two pages.")],
      keys: [F("Answers", "general/midterm/Midterm_Practice_Answers.pdf"), F("Full Solutions", "general/midterm/Midterm_Practice_Key.pdf")],
      units: [
        { n: 1, title: "1D Kinematics", topics: "Distance and displacement, speed and velocity, acceleration, the kinematic equations, motion graphs, free fall",
          review: [], practice: common.u1 },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          review: [F("Unit 2 Catch-Up Guide", "general/General_Unit2_Catch-Up_Guide_Sections_2.1-2.5.pdf")],
          practice: ["components", "fromComponents", "multiLeg", "relVelPerp", "horizLaunch", "velFlightGeneral", "angledSplit", "angledLevel"] },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "general/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "general/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["normalForce", "thirdLaw", "levelPull", "elevator", "rampFrictionless", "cartHanger"] },
      ],
    },
  };
  window.midtermDecks = deckLinks;
  // one-line descriptions for the problem-type menu on each unit's practice page
  window.PRACTICE_BLURB = {
    outBack: "Go out and come back: calculate distance, displacement, average speed and average velocity.",
    speedUp: "A car speeds up or brakes to a stop. Fill the variable table, pick the equation, and solve.",
    vtGraph: "Read a velocity-time graph: slope gives acceleration, area gives displacement.",
    dropped: "Something is dropped from a height. Calculate the time to fall and the speed when it lands.",
    tossUp: "A ball is thrown straight up. Calculate the time to the top, the maximum height, and the total time.",
    components: "Split one vector into its x and y parts with sine and cosine.",
    fromComponents: "Put x and y parts back together: calculate the size and direction of the vector.",
    addComponents: "Add two vectors at angles by adding their components.",
    multiLeg: "A trip with several legs. Add the moves to find where you end up.",
    relVelPerp: "A boat crosses a river, or a plane flies in a crosswind. Velocities at right angles.",
    horizLaunch: "Launched sideways off a ledge: time in the air and how far it lands.",
    velFlight: "Launched sideways: speed and direction just before it hits the ground.",
    velFlightGeneral: "Launched sideways: speed and direction just before it hits the ground.",
    angledSplit: "Split an angled launch and use symmetry: time to the top and total time.",
    angledLevel: "Launched at an angle on level ground: time in the air, range and maximum height.",
    cliffAngled: "Launched at an angle from a height: when and where it lands.",
    normalForce: "Something sits on a table while a hand pushes or pulls on it. Calculate the normal force.",
    thirdLaw: "Match each force with its third-law partner.",
    levelPull: "Pull a box across a floor with friction. Calculate the friction force and the acceleration.",
    angledPull: "Pull at an angle above the floor. Calculate the normal force and the acceleration.",
    elevator: "Stand on a scale in a moving elevator. Calculate what the scale reads.",
    rampFrictionless: "A box slides on a ramp with no friction. Calculate its acceleration and speed.",
    rampFriction: "A box on a ramp with friction. Calculate the normal force, friction and acceleration.",
    cartHanger: "A cart on a track pulled by a hanging mass. Calculate the acceleration and the tension.",
  };
})();
