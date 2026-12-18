// AP Physics C Unit 3 online practice bank: registers the generators in js/practice-apc3*.js as PRACTICE types (keys ap3_<gen>)
// and groups them by section for the Unit 3 page (#apc-unit-3-online) and the practice pages (#apc-u3-<sec or topic>-practice).
// Same rules as Unit 4 (Riley 12-18): book refs public, book text private; a few broad topic links per section, each a mix;
// plus variations of the printed practice (problem sets and Skill Checks). Sections follow the Unit 3 By topic rows.
(function () {
  const G3 = window.APC_PRACTICE3;
  if (!G3 || !window.PRACTICE) return;
  const NAMES = {};   // generator -> menu name (its title, without random parts)
  const SECS = [
    { sid: "s31", sec: "3.1–3.2", title: "Kinetic Energy and Work", groups: [
      ["a", "Kinetic Energy", ["keRatios", "keCompare", "psKfromX", "psFrames", "psVtK", "sc31"]],
      ["b", "Work by Constant Forces", ["workRope", "workSigns", "dotWork", "multiForceWork", "angledPush", "psSuitcase", "sc32"]],
      ["c", "The Work–Energy Theorem", ["liftWork", "keGraph", "pileDriver", "psSkid"]],
      ["d", "AP-Style Multiple Choice", ["mc31"]],
    ] },
    { sid: "s33", sec: "3.3–3.4", title: "Variable Forces, Springs, and Friction", groups: [
      ["a", "Variable Forces and Force Graphs", ["fxGraph", "calcWork", "psDrag", "sc33"]],
      ["b", "Springs", ["hooke", "springWork", "psLauncher"]],
      ["c", "Friction and Conservative Forces", ["thermal", "inclinePull", "pathWork", "psJump", "psRampTrip", "psVarMu", "psFrictionPath", "sc34"]],
      ["d", "AP-Style Multiple Choice", ["mc33"]],
    ] },
    { sid: "s35", sec: "3.5, 3.6, 3.8", title: "Potential Energy and Conservation of Energy", groups: [
      ["a", "Potential Energy and Force", ["ugNearEarth", "springEnergy", "twoSprings", "forceFromU", "uFromFgraph", "psBow", "sc35"]],
      ["b", "Gravitational Potential Energy in Space", ["psOrbitLift", "psLaunch", "psSpheres", "sc36"]],
      ["c", "Conservation With Gravity and Springs", ["frictionless", "projectileEnergy", "verticalCircle", "springCatch", "coasterSpring", "tableHanging", "psMagnets", "springLab", "sc38"]],
      ["d", "Energy With Friction and Outside Forces", ["springSlope", "energyFriction", "barCharts", "psThermal", "psSpringFriction"]],
      ["e", "AP-Style Multiple Choice", ["mc35"]],
    ] },
    { sid: "s37", sec: "3.7, 3.9", title: "Energy Graphs and Power", groups: [
      ["a", "Energy Graphs and Equilibrium", ["uGraphMotion", "equilibria", "psCubicU", "psHangSpring", "sc37"]],
      ["b", "Power", ["powerAvg", "powerFv", "hydro", "psPowerCalc", "psSteadyPower", "psCarPower", "sc39"]],
      ["c", "AP-Style Multiple Choice", ["mc37"]],
    ] },
  ];
  const key = g => "ap3_" + g;
  SECS.forEach(s => {
    s.groups = s.groups.map(([g, title, gens]) => {
      gens.forEach(gn => { if (!G3[gn]) console.warn("APC_BANK 3: missing generator", gn); else PRACTICE[key(gn)] = { name: NAMES[gn] || G3[gn]().title, gen: G3[gn] }; });
      return { gid: s.sid + g, title, keys: gens.map(key) };
    });
    s.keys = s.groups.flatMap(g => g.keys);
  });
  window.APC_BANK = window.APC_BANK || {};
  window.APC_BANK[3] = {
    secs: SECS,
    credit: "Many of these problems are based on the end-of-chapter questions in Knight, <i>Physics for Scientists and Engineers</i>, Chapters 9 and 10. The rest are variations of our Unit 3 problem sets and Skill Checks. Each problem lists what it is based on. Use g = 10 m/s².",
    notOnline: "",
  };
})();
