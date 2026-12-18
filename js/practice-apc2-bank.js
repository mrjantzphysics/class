// AP Physics C Unit 2 online practice bank: registers the generators in js/practice-apc2*.js as PRACTICE types (keys ap2_<gen>)
// and groups them by section for the Unit 2 page (#apc-unit-2-online) and the practice pages (#apc-u2-<sec or topic>-practice).
// Same rules as Units 3 and 4 (Riley 12-18): book refs public, book text private; a few broad topic links per section, each a mix;
// variations of the printed practice (problem sets and Skill Checks); one AP-style multiple-choice link per section.
(function () {
  const G2 = window.APC_PRACTICE2;
  if (!G2 || !window.PRACTICE) return;
  const SECS = [
    { sid: "s21", sec: "2.1–2.3", title: "Systems, Forces, and Newton's Third Law", groups: [
      ["a", "Systems and Center of Mass", ["psCmPoints", "psCmRod", "psBoatWalk", "sc21"]],
      ["b", "Forces and Free-Body Diagrams", ["forceIdeas", "psNetForce", "psFbdIdeas", "sc22"]],
      ["c", "Third Law and Interacting Objects", ["blocksInRow", "carPushesTruck", "astronautPush", "sledTrain", "cableMass", "sprinter", "psContactBlocks", "psHeavyRope", "sc23"]],
      ["d", "AP-Style Multiple Choice", ["mc21"]],
    ] },
    { sid: "s24", sec: "2.4–2.5", title: "Newton's First and Second Laws", groups: [
      ["a", "Balanced Forces", ["ringRopes", "speakerCables", "psTwoCables", "psPullConstV", "psInclineHoriz", "sc24"]],
      ["b", "Net Force, Acceleration, and Force Graphs", ["scaleAccel", "aFGraph", "labSlope", "componentAccel", "vtToForce", "ftToVelocity", "ropeTension", "elevatorGraph", "rocketThrust", "stoppingForce", "forceFromX", "forceDecays", "psElevator", "psForceTime", "sc25"]],
      ["c", "Connected Objects", ["liftedRopes", "pulleyFromMotion", "rampHanging", "wedgePush", "psAtwood", "psTableHanging", "psStringPull"]],
      ["d", "AP-Style Multiple Choice", ["mc24"]],
    ] },
    { sid: "s26", sec: "2.6", title: "Gravitational Force", groups: [
      ["a", "Newton's Law of Gravitation", ["gravPair", "zeroForcePoint", "netGrav2D", "psNeutral", "sc26"]],
      ["b", "Surface Gravity and Weight", ["planetG", "gFraction", "planetFromDrop", "psGravSurface", "psGHeight", "psApparentWeight", "psTunnel"]],
      ["c", "AP-Style Multiple Choice", ["mc26"]],
    ] },
    { sid: "s27", sec: "2.7", title: "Kinetic and Static Friction", groups: [
      ["a", "Static and Kinetic Friction", ["frictionCheck", "skidSpeed", "sledAngle", "wallHold", "psStaticKinetic", "psSledRope", "sc27"]],
      ["b", "Ramps, Stacked Objects, and Changing Friction", ["roofSlide", "rampUpBack", "cargoSlide", "stackedPull", "frictionVsX", "psRoughIncline", "psStacked", "psInclinePulley"]],
      ["c", "AP-Style Multiple Choice", ["mc27"]],
    ] },
    { sid: "s28", sec: "2.8–2.9", title: "Spring Forces and Resistive Forces", groups: [
      ["a", "Spring Forces", ["springBarrel", "psSpringCombo", "psSpringSeries", "psSpringElev", "sc28"]],
      ["b", "Resistive Forces", ["terminalSpeed", "linearDragCoast", "linearDragFall", "dragUpDown", "psTerminal", "psCoast", "psDragMass", "psDragIdeas", "sc29"]],
      ["c", "AP-Style Multiple Choice", ["mc28"]],
    ] },
  ];
  const key = g => "ap2_" + g;
  SECS.forEach(s => {
    s.groups = s.groups.map(([g, title, gens]) => {
      gens.forEach(gn => { if (!G2[gn]) console.warn("APC_BANK 2: missing generator", gn); else PRACTICE[key(gn)] = { name: gn.startsWith("mc") ? "AP-Style Multiple Choice" : G2[gn]().title, gen: G2[gn] }; });
      return { gid: s.sid + g, title, keys: gens.filter(gn => G2[gn]).map(key) };
    });
    s.keys = s.groups.flatMap(g => g.keys);
  });
  window.APC_BANK = window.APC_BANK || {};
  window.APC_BANK[2] = {
    secs: SECS,
    credit: "Many of these problems are based on the end-of-chapter questions in Knight, <i>Physics for Scientists and Engineers</i>, Chapters 5, 6, 7 and 13. The rest are variations of our Unit 2 problem sets and Skill Checks, plus AP-style multiple choice. Each problem lists what it is based on. Use g = 10 m/s².",
    notOnline: "",
  };
})();
