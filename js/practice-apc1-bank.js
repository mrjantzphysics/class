// AP Physics C Unit 1 online practice bank: registers the generators in js/practice-apc1*.js as PRACTICE types (keys ap1_<gen>)
// and groups them by section for the Unit 1 page (#apc-unit-1-online) and the practice pages (#apc-u1-<sec or topic>-practice).
// Same rules as Units 2–4 (Riley 12-18): book refs public, book text private; a few broad topic links per section, each a mix;
// variations of the printed practice (problem set and Skill Checks); one AP-style multiple-choice link per section.
(function () {
  const G1 = window.APC_PRACTICE1;
  if (!G1 || !window.PRACTICE) return;
  const SECS = [
    { sid: "s11", sec: "1.1", title: "Scalars and Vectors", groups: [
      ["a", "Vector Components and Magnitudes", ["compFromAngle", "magDir", "compKnownOne", "slopeComps", "vecIdeas", "sc11"]],
      ["b", "Adding and Subtracting Vectors", ["vecCombo", "findMissing", "tripLegs", "disp3D", "psVecDiff"]],
      ["c", "AP-Style Multiple Choice", ["mc11"]],
    ] },
    { sid: "s12", sec: "1.2", title: "Displacement, Velocity, and Acceleration", groups: [
      ["a", "Average Velocity and Acceleration", ["avgSpeedHalves", "catchUp", "pathAvgVel", "circleDisp", "signIdeas", "psAvgVel2D", "psTurnAccel"]],
      ["b", "Calculus: Position, Velocity, and Acceleration", ["cubicX", "polyV", "integrateA", "sineV", "sprinterExp", "v2Linear", "psRestTime", "psIntegrateA", "sc12"]],
      ["c", "AP-Style Multiple Choice", ["mc12"]],
    ] },
    { sid: "s13", sec: "1.3", title: "Representing Motion", groups: [
      ["a", "Constant Acceleration and Free Fall", ["braking", "speedChange", "threePhase", "thrownUp", "meetInAir", "lastSecond", "rocketBurn", "busChase", "psRoofThrow", "sc13"]],
      ["b", "Motion Graphs and Data", ["xtSegments", "vtToX", "atToV", "sameGraph", "graphIdeas", "fallData", "takeoffData", "psVtFarthest", "psGraphShape", "psRampData"]],
      ["c", "AP-Style Multiple Choice", ["mc13"]],
    ] },
    { sid: "s14", sec: "1.4", title: "Reference Frames and Relative Motion", groups: [
      ["a", "Relative Motion Along a Line", ["riverRoundTrip", "walkway", "psTrainWalk", "frameIdeas", "psFrames", "sc14"]],
      ["b", "Relative Motion in Two Dimensions", ["rowerAcross", "headingAcross", "perpendicularCars", "rainAngle", "planeWind", "psRiverTrips"]],
      ["c", "AP-Style Multiple Choice", ["mc14"]],
    ] },
    { sid: "s15", sec: "1.5", title: "Vectors and Motion in Two Dimensions", groups: [
      ["a", "Projectiles", ["horizontalLaunch", "angledLevel", "offHeight", "onRoof", "clearNet", "moonGolf", "projIdeas", "psDropVsThrow", "psToyCar", "psSlopedRoof", "sc15"]],
      ["b", "Vector Kinematics With Calculus", ["rOfT", "constAccel2D", "inkDeflect", "psRVector"]],
      ["c", "AP-Style Multiple Choice", ["mc15"]],
    ] },
  ];
  const key = g => "ap1_" + g;
  SECS.forEach(s => {
    s.groups = s.groups.map(([g, title, gens]) => {
      gens.forEach(gn => { if (!G1[gn]) console.warn("APC_BANK 1: missing generator", gn); else PRACTICE[key(gn)] = { name: gn.startsWith("mc") ? "AP-Style Multiple Choice" : G1[gn]().title, gen: G1[gn] }; });
      return { gid: s.sid + g, title, keys: gens.filter(gn => G1[gn]).map(key) };
    });
    s.keys = s.groups.flatMap(g => g.keys);
  });
  window.APC_BANK = window.APC_BANK || {};
  window.APC_BANK[1] = {
    secs: SECS,
    credit: "Many of these problems are based on the end-of-chapter questions in Knight, <i>Physics for Scientists and Engineers</i>, Chapters 1–4. The rest are variations of our Unit 1 Problem Set and Skill Checks, plus AP-style multiple choice. Each problem lists what it is based on. Use g = 10 m/s².",
    notOnline: "",
  };
})();
