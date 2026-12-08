// Unit 6 Properties of Matter online practice (engine: js/ps-practice.js).
(function () {
  const { esc, pick, shuffle, sample, rint } = window.PSP;
  const sf3 = x => Number(x.toPrecision(3));
  const L1 = [["Physical Property", "A property that describes the physical characteristics of a substance"],
    ["Chemical Property", "A property that describes the reactivity or lack of reactivity of a substance"],
    ["Chemical Change", "A change that alters the chemical composition of a substance"],
    ["Physical Change", "A change that alters the form of a substance or its state of matter, but not its chemical composition"],
    ["Density", "A measure of how close together the particles of a substance are, typically measured in g/mL"],
    ["Mass", "A measure of the amount of matter in a substance, typically measured in g"],
    ["Volume", "A measure of the amount of space an object takes up, typically measured in L or mL"]];
  const L2 = [["Ductility", "The ability of a material to be pulled into thin wires without breaking"],
    ["Thermal Conductivity", "The ability of a substance to transfer heat"],
    ["Luster", "The state or quality of shining or glowing by reflecting light"],
    ["Malleability", "The property of being able to be hammered without breaking; can be formed into thin sheets"],
    ["Electrical Conductivity", "The degree to which a material transfers electricity"],
    ["Viscosity", "A measure of how resistant a fluid is to flow"],
    ["Flammability", "The ability of a material to be ignited"]];
  const match = (list, n) => ({ target: "Recognize and recall specific terminology", how: "Match the terms provided below to their definitions.", kind: "match",
    bank: list.map(x => x[0]), rows: sample(list, n).map(([a, q]) => ({ q, a })) });
  const CHANGES = { Physical: ["Chopping wood", "Boiling water", "Cutting the grass", "Melting an ice cube", "Crushing a soda can", "Dissolving sugar in water",
    "Tearing paper", "Sharpening a pencil", "Hammering metal into a sheet", "Freezing juice into popsicles", "Separating sand from water", "Breaking a glass"],
    Chemical: ["Baking soda + vinegar", "Hard boiling an egg", "Cooking a steak", "Burning wood", "An iron nail rusting", "Baking a cake",
      "Frying an egg", "Lighting a match", "Milk going sour", "Fireworks exploding", "A silver spoon tarnishing", "Toasting bread"] };
  const PROPS = { Physical: ["Mass", "Color", "Temperature", "Odor", "Length", "Volume", "Malleability", "Ductility", "Density", "Boiling point", "Luster", "Electrical conductivity"],
    Chemical: ["Flammability", "Ability to rust", "Reactivity with acid", "Ability to tarnish", "Reactivity with oxygen", "Reactivity with water"] };
  const pc = (pool, n, short) => shuffle([...sample(pool.Physical, Math.ceil(n / 2)), ...sample(pool.Chemical, Math.floor(n / 2))]
    .map(q => ({ q, a: pool.Physical.includes(q) ? "Physical" : "Chemical" })));
  const EQ = ["D = m / V", "m = D × V", "V = m / D"];
  const UNITS = ["g/mL", "g/cm³", "g", "mL", "cm³"];
  const STUFF = [["mercury", 13.5], ["silver", 10.5], ["aluminum", 2.70], ["olive oil", 0.92], ["copper", 8.96], ["gold", 19.3], ["iron", 7.87],
    ["maple syrup", 1.33], ["ice", 0.92], ["lead", 11.3], ["glass", 2.50], ["rubbing alcohol", 0.79], ["seawater", 1.03], ["silicon", 2.33]];
  // one density problem: solve for D, m, or V
  function dens(goal) {
    const [name, D] = pick(STUFF), solid = !/oil|syrup|alcohol|water|mercury/.test(name), vu = solid ? "cm³" : "mL", du = `g/${vu}`;
    const V = solid ? rint(20, 90) / 10 : rint(15, 250), m = sf3(D * V);
    if (goal === "m") return { q: `${name[0].toUpperCase() + name.slice(1)} has a density of ${D} ${du}. What is the mass of ${V} ${vu} of ${name}?`, eq: EQ[1], ans: sf3(D * V), unit: "g" };
    if (goal === "V") return { q: `A ${m} g ${solid ? "piece" : "sample"} of ${name} has a density of ${D} ${du}. What volume does it take up?`, eq: EQ[2], ans: sf3(m / D), unit: vu };
    return { q: `A sample of ${name} has a mass of ${m} g and a volume of ${V} ${vu}. What is its density?`, eq: EQ[0], ans: sf3(m / V), unit: du };
  }
  const PROCESSES = [
    ["Making scrambled eggs", [["Crack the eggs into a bowl", "Physical"], ["Whisk the eggs with a fork", "Physical"], ["Cook the eggs in a hot pan until they turn solid", "Chemical"], ["Sprinkle grated cheese on top", "Physical"]]],
    ["Roasting a marshmallow", [["Start a fire by burning logs", "Chemical"], ["Push the marshmallow onto a stick", "Physical"], ["Roast the marshmallow until it turns golden brown", "Chemical"]]],
    ["Making toast", [["Slice the bread", "Physical"], ["Toast the bread until it turns brown", "Chemical"], ["Spread soft butter on the toast", "Physical"], ["Cut the toast in half", "Physical"]]],
    ["Baking cookies", [["Mix the flour and sugar in a bowl", "Physical"], ["Stir in the chocolate chips", "Physical"], ["Bake the dough until the cookies rise and brown", "Chemical"], ["Break a cookie in half to check the middle", "Physical"]]],
    ["Making lemonade", [["Squeeze the lemons", "Physical"], ["Stir sugar into the water until it dissolves", "Physical"], ["Add ice cubes, which slowly melt", "Physical"]]],
    ["Cooking pancakes", [["Measure the flour into a bowl", "Physical"], ["Stir the batter", "Physical"], ["Cook the batter on a hot griddle until bubbles form and it browns", "Chemical"]]],
    ["A rusty bike", [["Leave a bike out in the rain until the chain rusts", "Chemical"], ["Scrape the rust off with sandpaper", "Physical"], ["Paint the frame a new color", "Physical"]]],
  ];
  const USES = [["Copper can be pulled into long, thin wires because of its ___.", "Ductility"],
    ["Aluminum can be rolled into thin foil without breaking because of its ___.", "Malleability"],
    ["Metal pots move heat quickly from the stove to the food because of their high ___.", "Thermal Conductivity"],
    ["Copper wires carry electricity to a lamp because of copper's high ___.", "Electrical Conductivity"],
    ["Gold and silver are used in jewelry because they shine. This is ___.", "Luster"],
    ["Honey pours slowly onto pancakes because of its high ___.", "Viscosity"],
    ["Dry wood is used as fuel for a campfire because of its ___.", "Flammability"],
    ["Mechanics pick a motor oil by how easily it flows, which is its ___.", "Viscosity"]];
  const METALS = [["aluminum", 2.72, 0.05], ["steel", 7.85, 0.09], ["brass", 8.52, 0.01], ["copper", 8.94, 0.01], ["silver", 10.5, 0.73],
    ["palladium", 12.0, 41.62], ["gold", 19.3, 61.38], ["platinum", 21.4, 29.28]];

  window.PSP.add(6, {
    1: () => [match(L1, 7)],
    2: () => {
      const ds = shuffle(["D", "m", "V"]).map(dens);
      return [
        match(L2, 7),
        { target: "Identify chemical and physical changes", how: "Identify each change as Physical or Chemical.", kind: "pick", cols: 3, options: ["Physical", "Chemical"], items: pc(CHANGES, 6) },
        { target: "Identify chemical and physical properties", how: "Identify each property as Physical or Chemical. The answers may not be even.", kind: "pick", cols: 3, options: ["Physical", "Chemical"],
          items: shuffle([...sample(PROPS.Physical, rint(3, 4)), ...sample(PROPS.Chemical, 2)]).slice(0, 6).map(q => ({ q, a: PROPS.Physical.includes(q) ? "Physical" : "Chemical" })) },
        { target: "Choose and apply the correct equation to solve for density, mass, or volume", how: "Pick the equation you need, solve, and pick the units. Round to 3 significant figures.",
          kind: "table", head: ["Problem", "Equation used", "Final answer", "Units"], rows: ds.map(d => ({ q: d.q, cells: [{ opts: EQ, a: d.eq }, { num: d.ans }, { opts: UNITS, a: d.unit }] })) },
      ];
    },
    3: () => {
      const [p1, p2] = sample(PROCESSES, 2);
      const solveV = dens("V"), solveM = dens("m");
      return [
        { target: "Compare and contrast physical and chemical changes", how: `Below are the steps of two processes. Identify the type of change in each step.`,
          kind: "table", head: ["Step", "Type of change"], rows: [p1, p2].flatMap(([t, steps]) => steps.map(([q, a], i) => ({ qh: `<i>${esc(t)}</i>, step ${i + 1}: ${esc(q)}`, cells: [{ opts: ["Physical", "Chemical"], a }] }))),
          tip: "A chemical change makes a new substance (new color, smell, gas, or it can't be undone). A physical change only changes the form." },
        { target: "Rearrange the density equation to solve for density, mass, or volume", how: "Start from D = m / V, rearrange it for what you need, then solve. Round to 3 significant figures.",
          kind: "table", head: ["Problem", "Rearranged equation", "Answer", "Units"], rows: [solveV, solveM].map(d => ({ q: d.q, cells: [{ opts: EQ, a: d.eq }, { num: d.ans }, { opts: UNITS, a: d.unit }] })) },
      ];
    },
    4: () => {
      const [name, D, ppg] = pick(METALS);
      const l = rint(80, 160) / 10, w = rint(15, 40) / 10, h = rint(10, 30) / 10, V = l * w * h, m = sf3(D * V);
      const worth = m * ppg, paid = Math.random() < 0.5 ? Math.round(worth * (0.5 + Math.random() * 0.3)) : Math.round(worth * 1.5 + 20);
      return [
        { target: "Identify physical and chemical properties of a substance that make it suitable for its applications", how: "Pick the property that makes each material useful.",
          kind: "table", head: ["Application", "Property"], rows: sample(USES, 5).map(([q, a]) => ({ q, cells: [{ opts: ["Ductility", "Malleability", "Luster", "Thermal Conductivity", "Electrical Conductivity", "Viscosity", "Flammability"], a }] })) },
        { target: "Apply the results of a density calculation to a real-life situation", how: `A friend sells you a block of metal for $${paid}, saying it is very valuable. The block measures ${l} cm × ${w} cm × ${h} cm and has a mass of ${m} g. Use the table to decide.`,
          ref: METALS.map(([n, d, p]) => [`${n}`, `${d} g/cm³, $${p.toFixed(2)}/g`]), refTitle: "Metal, density, and price per gram",
          kind: "table", head: ["Question", "Answer"], rows: [
            { q: "Volume of the block (cm³)", cells: [{ num: sf3(V), show: String(sf3(V)) }] },
            { q: "Density of the block (g/cm³)", cells: [{ num: sf3(m / V), tol: 0.03 }] },
            { q: "Which metal is it?", cells: [{ opts: METALS.map(x => x[0]), a: name }] },
            { q: `What is the block worth (dollars)?`, cells: [{ num: Math.round(worth * 100) / 100, tol: 0.04 }] },
            { q: `Did you pay a fair price ($${paid})?`, cells: [{ opts: ["Yes, it is worth at least what I paid", "No, I paid more than it is worth"], a: worth >= paid ? "Yes, it is worth at least what I paid" : "No, I paid more than it is worth" }] }],
          tip: "Volume = length × width × height. Density = mass ÷ volume. Worth = mass × price per gram." },
      ];
    },
  });
})();
