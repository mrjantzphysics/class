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
    // Riley 12-14 (from the board): the exam's two parts, shown under the exam date on #<class>-midterm.
    // quick: measurements students could be asked to make; a type id links its online worked example, a number is a page of the printed practice.
    exam: {
      mc: "25 questions in 40–45 minutes",
      lab: "3 stations, 10–15 minutes each",
      points: { mc: 50, lab: 50 },   // Riley 12-14: out of 100 in the gradebook like any other test
      quick: [["the speed of a buggy", "QBuggy"], ["your reaction time", "QRuler"], ["a spring constant", "QSpring"],
        ["a coefficient of friction", "QFric"], ["the acceleration due to gravity from a dropped ball", "QDrop"], ["the displacement of a walk", "QWalk"]],
    },
    u1: ["outBack", "speedUp", "readGraph", "matchGraphs", "predictGraphs", "xtGraph", "vtGraph", "atGraph", "dropped", "tossUp"],
  };
  window.MIDTERM = {
    honors: {
      ...common,
      files: [F("Midterm Review Guide", "honors/midterm/Midterm_Review_Guide.pdf", "One page: what to know for each unit"),
        F("Midterm Practice", "honors/midterm/Midterm_Practice.pdf", "Warm-up by unit, then mixed practice. Answers are on the last two pages.")],
      keys: [F("Answers", "honors/midterm/Midterm_Practice_Answers.pdf"), F("Full Solutions", "honors/midterm/Midterm_Practice_Key.pdf")],
      ideasPdf: "files/honors/midterm/Big_Ideas_Sheet.pdf",   // Riley 12-14
      exam: { ...common.exam, steps: ["Make quick measurements", "Derive, then solve", "Verify with an experimental test"] },
      lab: [F("Lab Practical Practice", "honors/midterm/Lab_Practical_Practice.pdf"), F("Answer Key", "honors/midterm/Lab_Practical_Practice_Key.pdf")],   // Riley 12-14: printed practice approved
      units: [
        { n: 1, title: "1D Kinematics", topics: "Distance and displacement, speed and velocity, acceleration, the kinematic equations, motion graphs, free fall",
          review: [F("Unit 1 Review Guide", "honors/unit1/Unit1_Review_Guide.pdf"), F("Full Solutions", "honors/unit1/Unit1_Review_Guide_Key.pdf")], practice: common.u1 },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          extra: [F("Derive, Then Solve", "honors/unit2/Unit2_Derive_Then_Solve_Honors.pdf", "Worked examples")],
          review: [F("Unit 2 Review Guide", "honors/unit2/Unit2_Review_Guide.pdf"), F("Answers", "honors/unit2/Unit2_Review_Guide_Answers.pdf"), F("Full Solutions", "honors/unit2/Unit2_Review_Guide_Full_Solutions.pdf")],
          practice: ["components", "fromComponents", "addComponents", "relVelPerp", "horizLaunch", "velFlight", "angledLevel", "cliffAngled"] },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "honors/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "honors/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["drawFBD", "normalForce", "thirdLaw", "levelPull", "angledPull", "elevator", "rampFrictionless", "rampFriction", "cartHanger"] },
      ],
    },
    general: {
      ...common,
      files: [F("Midterm Review Guide", "general/midterm/Midterm_Review_Guide.pdf", "One page: what to know for each unit"),
        F("Midterm Practice", "general/midterm/Midterm_Practice.pdf", "Warm-up by unit, then mixed practice. Answers are on the last two pages.")],
      keys: [F("Answers", "general/midterm/Midterm_Practice_Answers.pdf"), F("Full Solutions", "general/midterm/Midterm_Practice_Key.pdf")],
      ideasPdf: "files/general/midterm/Big_Ideas_Sheet.pdf",   // Riley 12-14
      exam: { ...common.exam, steps: ["Make quick measurements", "Calculate from your measurements", "Verify with an experimental test"] },   // general calculates, honors derives
      lab: [F("Lab Practical Practice", "general/midterm/Lab_Practical_Practice.pdf"), F("Answer Key", "general/midterm/Lab_Practical_Practice_Key.pdf")],   // Riley 12-14: printed practice approved
      units: [
        { n: 1, title: "1D Kinematics", topics: "Distance and displacement, speed and velocity, acceleration, the kinematic equations, motion graphs, free fall",
          review: [F("Unit 1 Review Guide", "general/unit1/Unit1_Review_Guide.pdf"), F("Full Solutions", "general/unit1/Unit1_Review_Guide_Key.pdf")], practice: common.u1 },
        { n: 2, title: "Vectors and Projectile Motion", topics: "Vectors and components, relative velocity, horizontal and angled launches",
          extra: [F("Derive, Then Solve", "general/unit2/Unit2_Derive_Then_Solve_General.pdf", "Worked examples")],
          review: [F("Unit 2 Review Guide", "general/unit2/Unit2_Review_Guide.pdf"), F("Answers", "general/unit2/Unit2_Review_Guide_Answers.pdf"), F("Full Solutions", "general/unit2/Unit2_Review_Guide_Full_Solutions.pdf")],
          practice: ["components", "fromComponents", "multiLeg", "relVelPerp", "horizLaunch", "velFlightGeneral", "angledSplit", "angledLevel"] },
        { n: 3, title: "Forces and Newton's Laws", topics: "Free-body diagrams, Newton's three laws, friction, ramps, connected objects",
          review: [F("Unit 3 Review Guide", "general/unit3/Unit3_Review_Guide.pdf"), F("Full Solutions", "general/unit3/Unit3_Review_Guide_Key.pdf")],
          practice: ["drawFBD", "normalForce", "thirdLaw", "levelPull", "elevator", "rampFrictionless", "cartHanger"] },
      ],
    },
  };
  window.midtermDecks = deckLinks;
  // one-line descriptions for the problem-type menu on each unit's practice page
  window.PRACTICE_BLURB = {
    rankU1: "Put four motion situations in order: speeds, stopping distances, fall times.",
    rankU2: "Put four launches, boats or vectors in order.",
    rankU3: "Put four force situations in order: accelerations, friction, scale readings.",
    conceptU1: "Quick questions about velocity, acceleration, graphs and free fall.",
    conceptU2: "Quick questions about vectors, relative velocity and projectiles.",
    conceptU3: "Quick questions about Newton's laws, friction, ramps and connected objects.",
    splitComp: "Split a pull, a push, a launch velocity, gravity on a ramp, or a rope measured from the vertical.",
    derivePull: "A rope pulls at an angle on a rough floor: type the expression for the acceleration.",
    deriveLift: "A cable lifts a load from rest a height in a time: type the expression for the tension.",
    deriveRamp: "A box is shoved up a rough ramp: type the expression for how far it slides.",
    deriveCart: "A cart on a track pulled by a hanging mass: type the expression for the acceleration or tension.",
    deriveHoriz: "Something leaves a table horizontally: type the expression for how far it lands.",
    deriveAngled: "A launch on level ground: type the expression for the range or time in the air.",
    meetCars: "Two cars head toward each other, or a police car chases a speeder: when and where do they meet?",
    reactionDistance: "A driver reacts, then brakes: reaction distance plus braking distance.",
    rockCliff: "A rock thrown up off a cliff: highest point, speed at the bottom, and time in the air.",
    propU1: "If the time, speed or height changes, how does the motion change?",
    nameDirection: "Read a compass sketch and name the direction, then name it from the other axis.",
    graphicalAdd: "Two moves drawn tip to tail on a grid: read the resultant.",
    crossTime: "A boat aims straight across a river: crossing time and how far downstream it lands.",
    hitTarget: "Roll a marble off a table into a cup on the floor: where should the cup go?",
    clearWall: "A kicked or hit ball: is it high enough when it reaches the wall?",
    propU2: "If the launch speed, height or boat speed changes, how does the result change?",
    staticKinetic: "Push a crate harder and harder: static friction, then kinetic friction once it slides.",
    speedAfterPush: "Net force gives the acceleration, then kinematics gives the speed and distance.",
    rampPushConst: "Push a box up a ramp at constant speed: balanced forces on tilted axes.",
    rampHanger: "A block on a ramp tied over a pulley to a hanging mass: decide which way it moves, then the acceleration and tension.",
    roughTable: "Static friction holds a block until the hanging mass gets big enough, then kinetic friction while it slides.",
    tableTrain: "Two blocks in a line pulled by a hanging mass: one acceleration, two different tensions.",
    stackedBlocks: "One block on top of another: static friction sets the largest pull before they slip.",
    sledsRamp: "Two sleds tied together and pulled up a hill: the system gives the acceleration, the back sled gives the tension.",
    twoBlocks: "One block pushes another: the system gives the acceleration, one block gives the contact force.",
    propU3: "If the mass or force changes, how do the acceleration and friction change?",
    scalarVector: "Sort quantities into scalars and vectors.",
    perpWalk: "Two moves at right angles: calculate the size and direction of the resultant.",
    relVelAngle: "Aim a boat or plane into the current or wind so it goes straight across.",
    horizBackward: "Launched sideways: work backward from where it lands to the launch speed or height.",
    marbleTable: "Time the marble rolling across the table, then predict where it lands on the floor.",
    workBackward: "Angled launch: start from what you know about the landing and work back to the launch.",
    solveFor: "Pick the equation solved for the goal, then substitute and calculate.",
    solveSystem: "Two or three connected equations: solve one, then use it in the next.",
    trigSides: "Use sine, cosine or tangent to calculate a missing side of a right triangle.",
    trigAngle: "Use inverse trig to calculate an angle, and the Pythagorean theorem for a side.",
    graphFit: "Fit a line in Desmos, then explain the slope and intercept, their units, and make a prediction.",
    propReason: "Something doubles or triples: how does the other quantity change?",
    metricConvert: "Convert metric prefixes, times and speeds with a conversion factor.",
    sciNotation: "Write numbers in scientific notation and multiply or divide them.",
    outBack: "Go out and come back (sometimes past the start): calculate distance, displacement, average speed and average velocity.",
    speedUp: "A car speeds up, brakes, leaves skid marks, or drives in the negative direction. Fill the variable table, pick the equation, and solve.",
    readGraph: "Look at a position-time or velocity-time graph and pick what the object is doing in each piece.",
    matchGraphs: "Given one motion graph, pick the matching position, velocity or acceleration graph.",
    predictGraphs: "Watch a cart move, then draw the velocity-time and acceleration-time graphs.",
    xtGraph: "Read a position-time graph: slope gives velocity; calculate displacement, distance and average velocity.",
    atGraph: "Read an acceleration-time graph: area gives the change in velocity.",
    vtGraph: "Read a velocity-time graph (some turn around): slope gives acceleration, area gives displacement vs. distance.",
    dropped: "Something is dropped or thrown down from a height. Calculate the speed when it lands and the time to fall.",
    tossUp: "A ball is thrown straight up, sometimes from a cliff. Calculate the maximum height, landing speed, and time.",
    components: "Split one vector into its x and y parts with sine and cosine, including compass angles and signs.",
    fromComponents: "Put x and y parts back together: calculate the size and direction of the vector.",
    addComponents: "Add two vectors at angles by adding their components.",
    multiLeg: "A trip with several legs. Add the moves to find where you end up.",
    relVelPerp: "A boat crosses a river, or a plane flies in a crosswind. Velocities at right angles, sometimes worked backward to calculate the current.",
    horizLaunch: "Launched sideways off a ledge: time in the air and how far it lands.",
    velFlight: "Launched sideways: speed and direction just before it hits the ground.",
    velFlightGeneral: "Launched sideways: speed and direction just before it hits the ground.",
    angledSplit: "Split an angled launch and use symmetry: time to the top and total time.",
    angledLevel: "Launched at an angle on level ground: time in the air, range and maximum height.",
    cliffAngled: "Launched at an angle (above or below the horizontal) from a height: when and where it lands.",
    drawFBD: "Pick the forces acting on an object and the direction of each, then decide the net force.",
    normalForce: "Something at rest on a table, scale, floor or wall. Calculate the normal force.",
    thirdLaw: "Match each force with its third-law partner.",
    levelPull: "Pull a box across a floor with friction, speeding up or at constant speed. Calculate the friction force and the acceleration or pull.",
    angledPull: "Pull or push at an angle above or below the horizontal. Calculate the normal force and the acceleration.",
    elevator: "Stand on a scale in a moving elevator. Calculate what the scale reads.",
    rampFrictionless: "A box slides on a ramp with no friction, from rest or already moving. Calculate its acceleration and speed.",
    rampFriction: "A box slides down a rough ramp, or is shoved up it until it stops. Calculate the normal force, friction, acceleration and distance.",
    cartHanger: "A cart on a track pulled by a hanging mass. Calculate the acceleration and the tension.",
  };
})();
