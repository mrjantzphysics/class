// AP Physics C Unit 4 online practice bank: registers the generators in js/practice-apc4*.js as PRACTICE types
// and lists them by section for the Unit 4 page (#apc-unit-4-online) and the practice pages (#apc-u4-<sec>-practice[.<type>]).
// Riley 12-18: "Book refs public, text private": the site credits Knight by problem number and shows only our own versions;
// the book's own wording stays in the teacher-only bank. Also variations of our Problem Sets 4.1–4.2 and 4.3.
(function () {
  const G4 = window.APC_PRACTICE4;
  if (!G4 || !window.PRACTICE) return;
  // [generator, name, credit shown on the menu]
  const SECS = [
    { sid: "s41", sec: "4.1–4.2", title: "Momentum and Impulse", ps: "Problem Set 4.1–4.2",
      book: [
        ["sameMomentum", "Momentum: Equal Momenta", "Ex. 1, 2"],
        ["rankMomenta", "Momentum: Rank the Momenta", "CQ 1"],
        ["impulseConst", "Impulse: Constant Force", "Ex. 8, 9 · CQ 2, 3 · P. 42"],
        ["ftArea", "Impulse: Area Under a Force–Time Graph", "Ex. 3, 4, 11"],
        ["ftPeak", "Impulse: Peak Force of a Bounce", "Ex. 5 · P. 39"],
        ["avgForce", "Impulse: Average Force", "Ex. 6, 7, 13"],
        ["contactTime", "Impulse: How Long Is the Contact?", "Ex. 12"],
        ["frictionTime", "Impulse: Time to Slow Down", "Ex. 10"],
        ["dropBounce", "Impulse: Ball Bouncing on the Floor", "P. 41"],
        ["rampBounce", "Impulse: Cart Bounces Back Up a Ramp", "P. 40"],
        ["racket", "Impulse: Racket Hits a Ball", "P. 38"],
        ["calcImpulse", "Impulse: Calculus With Force and Momentum", "P. 43, 60, 61"],
        ["rainCar", "Changing Mass: Rain in an Open Rail Car", "Ex. 14"],
        ["impulseIdeas", "Impulse: Concept Check", "CQ 4, 5, 7, 8, 10"],
      ],
      set: [
        ["psMomentumBasics", "Momentum: Basics and Kinetic Energy", 1],
        ["psBallClay", "Impulse: Bounce or Stick?", 2],
        ["psCalc", "Impulse: Calculus Skills", 3],
        ["psPtGraph", "Impulse: Momentum–Time Graph", 4],
        ["psBasketball", "Impulse: Bouncing Basketball", 5],
        ["psSensor", "Impulse: Smart Cart and Force Sensor", 6],
        ["psFtVelocity", "Impulse: Net Force Graph to Velocity", 7],
        ["psAirbag", "Impulse: Airbags", 8],
        ["psCoal", "Changing Mass: Loading Coal", 9],
        ["psPuck", "Impulse: Hockey Puck in 2-D", 10],
      ] },
    { sid: "s43", sec: "4.3", title: "Conservation of Linear Momentum", ps: "Problem Set 4.3",
      book: [
        ["coupling", "Conservation: Objects Couple Together", "Ex. 15, 17, 19, 20"],
        ["dropOut", "Conservation: Something Lets Go", "Ex. 16"],
        ["recoil", "Explosions: Recoil", "Ex. 26, 30 · P. 62, 68"],
        ["throwMoving", "Conservation: Throw or Jump While Moving", "Ex. 27, 28 · P. 46"],
        ["pushOff", "Explosions: Push Off and Slide", "Ex. 29 · P. 51 · CQ 12"],
        ["relativeSplit", "Explosions: Speed Relative to the Other Piece", "CP 79, 82"],
        ["cannonSpring", "Explosions: Spring Stops a Cannon's Recoil", "P. 66"],
        ["threePieces1D", "Explosions: Moving Object Breaks Into Three", "CP 80"],
        ["rocketSplit", "Explosions: Rocket Breaks Apart", "P. 52"],
        ["xtGliders", "Explosions: Velocities From x–t Graphs", "P. 44"],
        ["bulletThrough", "Conservation: Bullet Through a Block", "P. 53, 54"],
        ["runOnCart", "Conservation: Run Along a Cart", "P. 59"],
        ["missing", "Conservation: Find a Missing Mass or Velocity", "P. 67, 69"],
        ["vectorGrid", "Momentum in 2-D: Vector Grid", "Ex. 31, 32"],
        ["stick2D", "Momentum in 2-D: Objects Stick Together", "Ex. 33, 34 · P. 58, 70"],
        ["threeVehicles", "Momentum in 2-D: Three-Vehicle Pileup", "P. 72"],
        ["threePiece", "Momentum in 2-D: Three Pieces", "P. 47, 71"],
        ["glancing", "Momentum in 2-D: Glancing Collision", "P. 48"],
        ["systemIdeas", "Systems: Concept Check", "CQ 6, 9, 11"],
      ],
      set: [
        ["psVcm", "Systems: Total Momentum and v_cm", 1],
        ["psSkaters", "Conservation: Skaters Push Off", 2],
        ["psSystemIdeas", "Systems: Is Momentum Constant?", 3],
        ["psCollisionPt", "Conservation: Momentum Graph of a Collision", 4],
        ["psSandbag", "Conservation: Sandbag Into a Cart", 5],
        ["psAstronaut", "Conservation: Stranded Astronaut", 6],
        ["psFirework", "Conservation: Firework Splits", 7],
        ["psIntersection", "Conservation: Collision at an Intersection", 8],
        ["psBallCart", "Conservation: Ball Bounces Off a Cart", 9],
        ["psCanoe", "Systems: Walking in a Canoe", 10],
      ] },
    { sid: "s44", sec: "4.4", title: "Elastic and Inelastic Collisions", ps: "",
      book: [
        ["inelasticKE", "Inelastic Collisions: How Much KE Is Lost?", "Ex. 18, 24"],
        ["tackleSlide", "Inelastic Collisions: Tackle, Then Slide", "Ex. 21"],
        ["bulletBlock", "Inelastic Collisions: Bullet Into a Block", "P. 49, 56"],
        ["pendulum", "Collisions: Pendulums", "CQ 13 · P. 63 · CP 81"],
        ["asteroid", "Inelastic Collisions: Asteroid Hits Earth", "P. 45"],
        ["elastic1D", "Elastic Collisions: Head-On", "Ex. 22, 23 · P. 64, 65"],
        ["chute", "Collisions: Slide Down, Then Collide", "Ex. 25 · P. 55"],
        ["loopCollision", "Collisions: Make It Around the Loop", "P. 57"],
        ["rescue", "Collisions: Get the Package Across", "P. 50"],
        ["springCarts", "Explosions: Spring Pushes Moving Carts Apart", "CP 83"],
        ["classify", "Collisions: Elastic or Inelastic?", "CQ 13 + CED 4.4"],
      ],
      set: [] },
  ];
  const key = g => "ap4_" + g;
  SECS.forEach(s => {
    s.book.forEach(([g, name]) => { PRACTICE[key(g)] = { name, gen: G4[g] }; });
    s.set.forEach(([g, name]) => { PRACTICE[key(g)] = { name, gen: G4[g] }; });
    s.keys = [...s.book, ...s.set].map(([g]) => key(g));
    // Riley 12-18: AP-style multiple choice for each section (js/practice-apc4d.js)
    const mcg = "mc" + s.sid.slice(1);
    if (G4[mcg]) { PRACTICE[key(mcg)] = { name: "AP-Style Multiple Choice", gen: G4[mcg] }; s.keys.push(key(mcg)); }
    s.rows = [
      ...(s.book.length ? [{ head: "Based on the textbook (Knight, Ch. 11)" }] : []),
      ...s.book.map(([g, name, ref]) => ({ k: key(g), name, note: `Knight ${ref}` })),
      ...(s.set.length ? [{ head: `Based on ${s.ps}` }] : []),
      ...s.set.map(([g, name, n]) => ({ k: key(g), name, note: `${s.ps}, #${n}` })),
    ];
  });
  // Riley 12-18: "too many links ... larger topic ranges that group those problem types together".
  // Each section shows a few topic links; each topic is a mix of its problem types.
  const GROUPS = {
    s41: [
      ["a", "Momentum and Impulse Basics", ["sameMomentum", "rankMomenta", "psMomentumBasics", "psBallClay", "impulseConst", "impulseIdeas"]],
      ["b", "Average Force and Contact Time", ["avgForce", "contactTime", "frictionTime", "dropBounce", "rampBounce", "racket", "psBasketball", "psAirbag", "psPuck"]],
      ["c", "Force–Time and Momentum–Time Graphs", ["ftArea", "ftPeak", "psSensor", "psFtVelocity", "psPtGraph"]],
      ["d", "Calculus and Changing Mass", ["calcImpulse", "psCalc", "rainCar", "psCoal"]],
      ["e", "AP-Style Multiple Choice", ["mc41"]],
    ],
    s43: [
      ["a", "Systems and Center of Mass", ["systemIdeas", "psSystemIdeas", "psVcm", "psCanoe", "runOnCart", "psCollisionPt"]],
      ["b", "Objects That Collide or Couple", ["coupling", "dropOut", "throwMoving", "bulletThrough", "missing", "psSandbag", "psBallCart"]],
      ["c", "Explosions and Push-Offs", ["recoil", "pushOff", "relativeSplit", "cannonSpring", "threePieces1D", "rocketSplit", "xtGliders", "psSkaters", "psAstronaut", "psFirework"]],
      ["d", "Momentum in Two Dimensions", ["vectorGrid", "stick2D", "threeVehicles", "threePiece", "glancing", "psIntersection"]],
      ["e", "AP-Style Multiple Choice", ["mc43"]],
    ],
    s44: [
      ["a", "Kinetic Energy in Collisions", ["inelasticKE", "tackleSlide", "asteroid", "elastic1D", "classify"]],
      ["b", "Collisions Plus Energy: Pendulums, Ramps and Springs", ["pendulum", "bulletBlock", "chute", "loopCollision", "rescue", "springCarts"]],
      ["c", "AP-Style Multiple Choice", ["mc44"]],
    ],
  };
  SECS.forEach(s => {
    s.groups = GROUPS[s.sid].map(([g, title, gens]) => ({ gid: s.sid + g, title, keys: gens.map(key) }));
    const inG = s.groups.flatMap(g => g.keys);
    if (inG.length !== s.keys.length || s.keys.some(k => !inG.includes(k))) console.warn("APC_BANK: group list does not match", s.sid);
  });
  window.APC_BANK = window.APC_BANK || {};
  window.APC_BANK[4] = {
    secs: SECS,
    credit: "Many of these problems are based on the end-of-chapter questions in Knight, <i>Physics for Scientists and Engineers</i>, Chapter 11. Each problem lists the question it is based on. Use g = 10 m/s².",
    notOnline: "",
  };
})();
