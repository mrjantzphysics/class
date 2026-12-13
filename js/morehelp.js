// "More Help" card on each section page (Riley 12-13): links to outside sites only, no text of our own.
// To add a unit: put each new page in L as key: [site, page title, url], then list the keys under the
// class and section number in SITE.moreHelp (section number exactly as in the unit file, e.g. "2.7–2.8").
// Check that every link loads and matches the section before publishing.
(function () {
const PC = "https://www.physicsclassroom.com/class/";
const OS = "https://openstax.org/books/college-physics-2e/pages/";
const AT = "https://openstax.org/books/algebra-and-trigonometry-2e/pages/";
const PH = "https://phet.colorado.edu/en/simulations/";
const pc = (t, p) => ["The Physics Classroom", t, PC + p];
const os = (t, p) => ["OpenStax College Physics", t, OS + p];
const at = (t, p) => ["OpenStax Algebra and Trigonometry", t, AT + p];
const ph = (t, p) => ["PhET Simulation", t, PH + p];

const L = {
  // Unit 0: math and physics skills
  osUnits:    os("Physical Quantities and Units", "1-2-physical-quantities-and-units"),
  osSigFigs:  os("Accuracy, Precision, and Significant Figures", "1-3-accuracy-precision-and-significant-figures"),
  atSciNot:   at("Exponents and Scientific Notation", "1-2-exponents-and-scientific-notation"),
  atLinear:   at("Linear Equations in One Variable", "2-2-linear-equations-in-one-variable"),
  atSystems:  at("Systems of Linear Equations: Two Variables", "11-1-systems-of-linear-equations-two-variables"),
  atRightTri: at("Right Triangle Trigonometry", "7-2-right-triangle-trigonometry"),
  atInvTrig:  at("Inverse Trigonometric Functions", "8-3-inverse-trigonometric-functions"),
  atLines:    at("Linear Functions", "4-1-linear-functions"),
  atFitLine:  at("Fitting Linear Models to Data", "4-3-fitting-linear-models-to-data"),
  osApxMath:  os("Appendix A: Useful Information", "a-atomic-masses"),
  // Unit 1: 1D kinematics
  pcWords:    pc("Describing Motion with Words", "1DKin/u1l1a"),
  pcSpeed:    pc("Speed and Velocity", "1DKin/u1l1d"),
  pcAccel:    pc("Acceleration", "1DKin/u1l1e"),
  osDisp:     os("Displacement", "2-1-displacement"),
  osVel:      os("Time, Velocity, and Speed", "2-3-time-velocity-and-speed"),
  osAccel:    os("Acceleration", "2-4-acceleration"),
  pcKinEq:    pc("Kinematic Equations", "1DKin/u1l6a"),
  pcKinEx:    pc("Sample Problems and Solutions", "1DKin/Lesson-6/Sample-Problems-and-Solutions"),
  osKinEq:    os("Motion Equations for Constant Acceleration", "2-5-motion-equations-for-constant-acceleration-in-one-dimension"),
  osKinSolve: os("Problem-Solving Basics for One-Dimensional Kinematics", "2-6-problem-solving-basics-for-one-dimensional-kinematics"),
  pcPT:       pc("Position-Time Graphs", "1DKin/u1l3a"),
  pcPTSlope:  pc("The Meaning of Slope for a Position-Time Graph", "1DKin/u1l3b"),
  pcVT:       pc("Velocity-Time Graphs", "1DKin/u1l4a"),
  pcVTArea:   pc("Area Under a Velocity-Time Graph", "1DKin/u1l4e"),
  osGraphs:   os("Graphical Analysis of One-Dimensional Motion", "2-8-graphical-analysis-of-one-dimensional-motion"),
  pcFall:     pc("Free Fall and the Acceleration of Gravity", "1DKin/u1l5a"),
  pcFallEq:   pc("Kinematic Equations and Free Fall", "1DKin/u1l6c"),
  osFall:     os("Falling Objects", "2-7-falling-objects"),
  // Unit 2: vectors and projectiles
  pcVecDir:   pc("Vectors and Direction", "vectors/u3l1a"),
  pcVecAdd:   pc("Vector Addition", "vectors/u3l1b"),
  pcResult:   pc("Resultants", "vectors/u3l1c"),
  pcVecComp:  pc("Vector Components", "vectors/u3l1d"),
  pcVecRes:   pc("Vector Resolution", "vectors/u3l1e"),
  pcRiver:    pc("Relative Velocity and Riverboat Problems", "vectors/u3l1f"),
  osVecGraph: os("Vector Addition and Subtraction: Graphical Methods", "3-2-vector-addition-and-subtraction-graphical-methods"),
  osVecAnal:  os("Vector Addition and Subtraction: Analytical Methods", "3-3-vector-addition-and-subtraction-analytical-methods"),
  osRelVel:   os("Addition of Velocities", "3-5-addition-of-velocities"),
  phVecAdd:   ph("Vector Addition", "vector-addition"),
  pcProj:     pc("What Is a Projectile?", "vectors/u3l2a"),
  pcHorizVel: pc("Horizontal and Vertical Components of Velocity", "vectors/u3l2c"),
  pcHoriz:    pc("Horizontally Launched Projectile Problems", "vectors/Lesson-2/Horizontally-Launched-Projectiles-Problem-Solving"),
  pcAngled:   pc("Non-Horizontally Launched Projectile Problems", "vectors/u3l2f"),
  pcTraj:     pc("Characteristics of a Projectile's Trajectory", "vectors/u3l2b"),
  osProj:     os("Projectile Motion", "3-4-projectile-motion"),
  phProj:     ph("Projectile Motion", "projectile-motion"),
  // Unit 3: forces
  pcForces:   pc("Types of Forces", "newtlaws/u2l2b"),
  pcFBD:      pc("Drawing Free-Body Diagrams", "newtlaws/u2l2c"),
  pcNet:      pc("Determining the Net Force", "newtlaws/u2l2d"),
  osNormal:   os("Normal, Tension, and Other Examples of Forces", "4-5-normal-tension-and-other-examples-of-forces"),
  phForces:   ph("Forces and Motion: Basics", "forces-and-motion-basics"),
  pc2nd:      pc("Newton's Second Law", "newtlaws/u2l3a"),
  pcFindA:    pc("Finding Acceleration", "newtlaws/u2l3c"),
  pcFindF:    pc("Finding Individual Forces", "newtlaws/Lesson-3/Finding-Individual-Forces"),
  os2nd:      os("Newton's Second Law of Motion: Concept of a System", "4-3-newtons-second-law-of-motion-concept-of-a-system"),
  osStrategy: os("Problem-Solving Strategies", "4-6-problem-solving-strategies"),
  pcIncline:  pc("Inclined Planes", "vectors/u3l3e"),
  pcAngleF:   pc("Net Force Problems Revisited", "vectors/u3l3d"),
  osFriction: os("Friction", "5-1-friction"),
  osApply:    os("Further Applications of Newton's Laws of Motion", "4-7-further-applications-of-newtons-laws-of-motion"),
  pc3rd:      pc("Newton's Third Law", "newtlaws/u2l4a"),
  pcPairs:    pc("Identifying Action and Reaction Force Pairs", "newtlaws/u2l4b"),
  os3rd:      os("Newton's Third Law of Motion: Symmetry in Forces", "4-4-newtons-third-law-of-motion-symmetry-in-forces"),
};

const keys = {
  // shared by both classes, by topic
  eq: ["atLinear"], trig: ["atRightTri", "atInvTrig"], graph: ["atLines", "atFitLine"],
  "1.1": ["pcWords", "pcSpeed", "pcAccel", "osVel", "osAccel"],
  "1.2": ["pcKinEq", "pcKinEx", "osKinEq", "osKinSolve"],
  "1.3": ["pcPT", "pcPTSlope", "pcVT", "pcVTArea", "osGraphs"],
  "1.4": ["pcFall", "pcFallEq", "osFall"],
  scal: ["pcVecDir", "osVecGraph"],
  draw: ["pcVecAdd", "pcResult", "osVecGraph", "phVecAdd"],
  comp: ["pcVecComp", "pcVecRes", "osVecAnal", "phVecAdd"],
  addc: ["pcVecRes", "osVecAnal", "phVecAdd"],
  river: ["pcRiver", "osRelVel"],
  relang: ["pcRiver", "osRelVel", "osVecAnal"],
  horiz: ["pcProj", "pcHoriz", "osProj", "phProj"],
  vflight: ["pcHorizVel", "pcTraj", "osProj", "phProj"],
  angled: ["pcAngled", "pcTraj", "osProj", "phProj"],
  "3.1": ["pcForces", "pcFBD", "osNormal", "phForces"],
  "3.2": ["pc2nd", "pcFindA", "pcFindF", "os2nd", "osStrategy", "phForces"],
  "3.3": ["pcIncline", "pcAngleF", "osFriction", "osApply"],
  "3.4": ["pc3rd", "pcPairs", "os3rd", "osApply"],
};
const map = {
  honors: {
    "0.1": [...keys.eq, "atSystems"], "0.2": keys.trig, "0.3": keys.graph,
    "1.1": keys["1.1"], "1.2": keys["1.2"], "1.3": keys["1.3"], "1.4": keys["1.4"],
    "2.1": keys.scal, "2.2": keys.draw, "2.3": keys.comp, "2.4": keys.addc, "2.5": keys.river, "2.6": keys.relang,
    "2.7–2.8": keys.horiz, "2.9": keys.vflight, "2.10–2.12": keys.angled,
    "3.1": keys["3.1"], "3.2": keys["3.2"], "3.3": keys["3.3"], "3.4": keys["3.4"],
  },
  general: {
    "0.1": ["osUnits", "atSciNot", "osSigFigs"], "0.2": keys.eq, "0.3": keys.trig, "0.4": keys.graph,
    "1.1": keys["1.1"], "1.2": keys["1.2"], "1.3": keys["1.3"], "1.4": keys["1.4"],
    "2.1": keys.scal, "2.2": keys.draw, "2.3": keys.comp, "2.4": keys.addc, "2.5": keys.river,
    "2.6": keys.horiz, "2.7": keys.horiz, "2.8": keys.vflight, "2.9": keys.horiz, "2.10": keys.angled, "2.11": keys.angled,
    "3.1": keys["3.1"], "3.2": keys["3.2"], "3.3": ["pcIncline", "osFriction", "osApply"], "3.4": keys["3.4"],
  },
};
window.MORE_HELP_LINKS = L;
SITE.moreHelp = {};
for (const cls in map) {
  SITE.moreHelp[cls] = {};
  for (const sec in map[cls]) SITE.moreHelp[cls][sec] = map[cls][sec].map(k => {
    if (!L[k]) throw new Error("morehelp.js: no link " + k);
    const [site, title, url] = L[k]; return { site, title, url };
  });
}
})();
