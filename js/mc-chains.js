// Concept-question explanations as a "train of logic" (Riley 12-10), used by js/hg-midterm-mc.js.
// After Submit a student sees: the arrow chain (what touches it → FBD → do the forces balance → net force → velocity),
// then, if they picked a wrong choice, "Misconception:" (named in plain student words) and one line on why that pick is wrong.
// Riley: the net force decides what happens to the velocity (force first, velocity after). Rules are never numbered.
// Entry: id -> { chain: [steps] | q => [steps], miss: [by ORIGINAL choice index: null | [misconception, line]] | (oi, text, q) => [..] | null }
// Original index = position in the template's ch (correct first unless fixed).
(function () {
  const MOVES = "the way it moves";
  const sq = ["The change gets squared.", "$a = \\dfrac{\\Sigma F}{m}$ has no squares in it."];
  const C = {};

  // ---------- forces and FBDs ----------
  C["u3-fbd-flight"] = {
    chain: q => ["Nothing touches the ball", "FBD is only gravity", "net force down", /upward/.test(q.q) ? "velocity changes downward (slows on the way up)" : "velocity changes downward (speeds up on the way down)"],
    miss: [null, ["A force stays with an object after contact ends.", "The throw stopped acting when the ball left the hand."],
      ["A moving object has no forces on it.", "Gravity pulls on the ball the whole time."],
      ["Every object has a normal force.", "A normal force needs a surface touching the ball. Nothing touches it in the air."]] };
  C["u3-fbd-count"] = {
    chain: q => /book/.test(q.q) ? ["The table touches it", "plus gravity", "gravity and the normal force"]
      : /lamp/.test(q.q) ? ["The cord touches it", "plus gravity", "gravity and tension"]
      : ["The hand and the floor touch it", "plus gravity", "push, normal force, kinetic friction, and gravity"],
    miss: (oi, t) => /^Gravity only/.test(t) ? ["Only gravity acts on things at rest.", "Anything touching it pushes or pulls on it too."]
      : ["A force can act without something exerting it.", "List only what touches it, plus gravity. Each force needs something exerting it."] };
  C["u3-friction-dir"] = {
    chain: ["It slides to the right", "kinetic friction opposes the sliding, so it points left", "net force left", "it slows down"],
    miss: [null, ["Friction points " + MOVES + ".", "Friction always opposes the sliding."],
      ["Friction points up or down.", "Friction acts along the surface the box slides on."], ["Friction points up or down.", "Friction acts along the surface the box slides on."]] };
  C["u3-mass-friction"] = {
    chain: ["Heavier crate", "bigger normal force", "$F_{kf} = \\mu_k F_N$ is bigger"],
    miss: [null, ["Heavier objects have a bigger coefficient of friction.", "$\\mu_k$ depends only on the two surfaces, and they are the same."],
      ["More gravity means less friction.", "More gravity means a bigger normal force, so more friction."],
      ["Friction does not depend on weight.", "$F_{kf} = \\mu_k F_N$, and the normal force is bigger."]] };
  C["q-static-kinetic"] = {
    chain: ["Starting it takes a bigger push", "the most static friction can be is bigger", "$\\mu_s > \\mu_k$"],
    miss: [null, ["Moving things have more friction.", "Keeping it moving takes less push, so kinetic friction is smaller."],
      ["Friction stops once it moves.", "It still takes a push to keep it sliding at a constant speed, so friction still acts."],
      ["Moving changes the mass.", "The mass stays the same. The friction is what changes."]] };
  C["q-mass-weight-units"] = {
    chain: ["Mass is the amount of matter", "kilograms", "weight is a force, $F_g = mg$", "newtons"],
    miss: [null, ["Mass and weight are swapped.", "Mass is in kg. Weight is a force, so it is in N."],
      ["Mass and weight are the same thing.", "Weight is a force, so it is in newtons."], ["Mass and weight are the same thing.", "Mass is not a force, so it is in kilograms."]] };
  C["u3-weight-moon"] = {
    chain: ["Mass is the amount of matter", "it stays the same everywhere", "weight is $F_g = mg$", "smaller $g$ on the Moon, so less weight"],
    miss: [null, ["Mass and weight are the same thing.", "Weight depends on $g$. Mass does not."],
      ["Mass changes from place to place.", "Mass is the amount of matter. Only weight changes."], ["Mass changes from place to place.", "Mass is the amount of matter, so it stays the same."]] };

  // ---------- first law: balanced forces ----------
  C["u3-no-force"] = {
    chain: ["FBD is gravity down and the normal force up", "forces balance", "net force is zero", "velocity stays the same"],
    miss: [null, ["Moving takes a force.", "With balanced forces, a moving object keeps moving. Nothing has to push it."],
      ["Moving takes a growing force.", "A net force would change its velocity, not keep it the same."],
      ["You have to push as hard as it weighs.", "Its weight is already balanced by the normal force. Nothing more is needed."]] };
  C["u3-net-zero-moving"] = {
    chain: ["Net force is zero", "no acceleration", "velocity stays the same", "it keeps moving at a constant speed in a straight line"],
    miss: [null, ["Without a force, things slow down.", "Slowing down takes a net force opposite the motion."],
      ["Moving takes a force.", "Speeding up takes a net force with the motion."],
      ["Zero net force means it must be at rest.", "Zero net force means the velocity stays the same, and it was already moving."]] };
  C["q-net-const"] = {
    chain: ["Constant velocity", "no acceleration", "forces balance", "net force is zero"],
    miss: [null, ["Moving takes a force.", "Moving at a constant velocity needs no net force."],
      ["Balanced means the net force equals its weight.", "Gravity is balanced by the other forces, so the net force is zero."],
      ["The force fades as it moves.", "A changing net force would change its velocity."]] };
  C["u3-const-speed"] = {
    chain: ["FBD has the pull forward and friction backward", "constant speed, so no acceleration", "forces balance", "friction = the pull"],
    miss: [null, ["To keep moving, the pull has to beat friction.", "If the pull were bigger, the net force would point forward and the sled would speed up."],
      ["Friction has to be bigger.", "If friction were bigger, the net force would point backward and the sled would slow down."],
      ["You need the mass.", "Balanced forces give the answer without the mass."]] };
  C["q-terminal"] = {
    chain: ["Constant speed, so no acceleration", "forces balance", "air resistance up = gravity down"],
    miss: [null, ["Falling means gravity is winning.", "If gravity were bigger, the net force would be down and it would keep speeding up."],
      ["Air resistance has to be bigger to hold it up.", "If air resistance were bigger, the net force would be up and it would slow down."],
      ["There is no air resistance at a constant speed.", "Something must balance gravity, and only the air touches it."]] };
  C["u3-balanced"] = {
    chain: q => /NOT/.test(q.q) ? ["Unbalanced forces", "net force", "velocity changes", "look for speeding up, slowing down, or only gravity acting"]
      : ["Balanced forces", "net force is zero", "velocity stays the same", "look for at rest or a constant velocity"],
    miss: (oi, t, q) => /NOT/.test(q.q) ? ["Moving takes an unbalanced force.", "It is at rest or at a constant velocity, so its forces are balanced."]
      : /top of its path/.test(t) ? ["At rest for an instant means balanced forces.", "Only gravity acts on it at the top, so nothing balances gravity."]
      : /falling|balloon/.test(t) ? ["A falling object has balanced forces.", "Gravity is the main force on it, so its velocity keeps changing."]
      : ["Balanced forces just means it is moving.", "Its velocity is changing, so there is a net force."] };
  C["u3-inertia"] = {
    chain: ["Inertia depends only on mass", "more mass", "harder to change its velocity"],
    miss: (oi, t) => /Velocity|faster|speeds/.test(t) ? ["Faster objects have more inertia.", "Speed does not matter. Inertia depends only on mass."]
      : /^Acceleration/.test(t) ? ["Inertia is how fast something speeds up.", "Inertia is how hard it is to change the velocity, and that depends on mass."]
      : /Weight on the Moon/.test(t) ? ["Inertia is weight.", "Weight changes from place to place. Mass, and inertia, do not."]
      : /same inertia/.test(t) ? ["Everything has the same inertia.", "Inertia depends on mass, and these masses are different."]
      : ["Inertia depends on how it is moving.", "Speed does not matter. Inertia depends only on mass, so the bigger mass has more."] };
  C["u3-first-law"] = {
    chain: ["No net force on the object", "its velocity stays the same", "it keeps doing what it was doing while things around it change"],
    miss: [null, ["A big force made it happen.", "Nothing pushes the object. It keeps its velocity while things around it change."],
      ["A reaction force pushes it.", "No force pushes the object here. It just keeps its velocity."],
      ["Newton's laws don't cover this.", "The first law does: an object keeps its velocity unless a net force acts."]] };
  C["q-rolling-slows"] = {
    chain: ["The floor's friction acts opposite the motion", "net force against the motion", "it slows down and stops"],
    miss: [null, ["A force stays with an object after contact ends.", "The nudge stopped acting when contact ended."],
      ["Objects naturally come to rest.", "Without friction it would keep rolling forever."],
      ["Gravity pulls it backward.", "Gravity pulls down, not backward."]] };

  // ---------- second law: net force sets what the velocity does ----------
  const top = (q) => ["Nothing touches the ball", "FBD is only gravity, even at the top", "forces don't balance, net force down", "velocity keeps changing"];
  C["u3-top-ball"] = { chain: top,
    miss: [null, ["At rest for an instant means balanced forces.", "Only gravity acts, so nothing balances it, even when the ball stops for an instant."],
      ["Gravity turns off at the top.", "Gravity pulls on the ball the whole time."],
      ["A force stays with an object after contact ends.", "The throw stopped acting when the ball left the hand."]] };
  C["q-top-net"] = { chain: top,
    miss: [null, ["At rest for an instant means balanced forces.", "Only gravity acts, so nothing balances it, even when the ball stops for an instant."],
      ["Something holds it up at the top.", "Nothing touches the ball, so nothing pushes up."],
      ["The throw or the air still pushes up.", "The throw ended at release and air resistance is ignored, so gravity is the whole net force."]] };
  C["q-net-dir"] = {
    chain: q => { const slow = /slows/.test(q.q), d = q.ch[q.ans]; return [slow ? "It slows down" : "It speeds up", slow ? "only a net force against the motion does that" : "only a net force with the motion does that", `net force points ${d.toLowerCase()}`]; },
    miss: (oi, t, q) => {
      if (/no net force/.test(t)) return ["A moving object has no net force.", "Only a net force can change its velocity, and its velocity is changing."];
      const m = (q.q.match(/moving (\w+)/) || [])[1] || "", opp = { east: "west", west: "east", up: "down", down: "up" }[m];
      if (t.toLowerCase() === m) return ["The net force points " + MOVES + ".", "A net force " + MOVES + " would speed it up."];
      if (t.toLowerCase() === opp) return ["The net force points against the motion.", "A net force against the motion would slow it down."];
      return ["The net force can point any way.", "To speed up or slow down, the net force must point along the motion: with it or against it."]; } };
  // direction of the bigger force in "a N to the right and b N to the left" (either order)
  const bigWay = q => { const f = [...q.q.matchAll(/(\d+) N to the (left|right)/g)].map(m => [+m[1], m[2]]); return f[0][0] > f[1][0] ? f[0][1] : f[1][1]; };
  C["u3-net-dir"] = {
    chain: q => { const d = bigWay(q); return [`The ${d} force is bigger than the ${d === "right" ? "left" : "right"} force`, "net force = the difference", `it points ${d}`]; },
    miss: (oi, text, q) => [null, ["Opposite forces add up.", "Opposite forces subtract: the bigger one wins by the difference."],
      ["The net force points the way of the smaller force.", `The bigger force wins, so the net force points ${bigWay(q)}.`],
      ["Opposite forces combine like a right triangle.", "These forces are along the same line, so they just subtract."]][oi] };
  C["u3-double-force"] = {
    chain: q => /doubled while its mass/.test(q.q) ? ["Double the net force, same mass", "$a = \\dfrac{\\Sigma F}{m}$", "double the acceleration"] : ["Same net force, double the mass", "$a = \\dfrac{\\Sigma F}{m}$", "half the acceleration"],
    miss: (oi, t, q) => /Unchanged/.test(t) ? (/doubled while/.test(q.q) ? ["Same mass means same acceleration.", "More net force on the same mass gives more acceleration."] : ["Same force means same acceleration.", "The same net force on more mass gives less acceleration."])
      : /Four|fourth/.test(t) ? sq
      : /doubled while/.test(q.q) ? ["More force means less acceleration.", "The net force is on top in $a = \\dfrac{\\Sigma F}{m}$, so more force gives more acceleration."]
      : ["Heavier objects accelerate more.", "More mass resists the change in velocity, so it accelerates less."] };
  C["q-mass-ratio"] = {
    chain: ["Same net force", "more mass", "$a = \\dfrac{\\Sigma F}{m}$", "less acceleration"],
    miss: [null, ["Heavier objects accelerate more.", "More mass resists the change in velocity, so it accelerates less."],
      ["Same force means same acceleration.", "The same net force on more mass gives less acceleration."], sq] };
  C["q-same-fall"] = {
    chain: ["10 times the force of gravity", "but also 10 times the mass", "$a = \\dfrac{mg}{m} = g$ for both", "they land together"],
    miss: [null, ["Heavier objects fall faster.", "Its bigger pull of gravity is matched by its bigger mass."],
      ["Lighter objects fall faster.", "Without air resistance, both fall with $a = g$."],
      ["You need more information.", "Without air resistance, every object falls with $a = g$."]] };
  C["u3-ramp-mass"] = {
    chain: ["Twice the mass", "twice the pull down the ramp ($mg\\sin\\theta$)", "but twice the mass to move", "same $a = g\\sin\\theta$"],
    miss: [null, ["Heavier objects accelerate more.", "Twice the force on twice the mass gives the same acceleration."],
      ["Heavier objects are slower.", "The heavier cart also has twice the force pulling it down the ramp."],
      ["You need the masses.", "The mass cancels: $a = g\\sin\\theta$ for both."]] };
  C["u3-elevator"] = {
    chain: q => { const s = q.q; if (/constant speed/.test(s)) return ["Constant speed, so no acceleration", "forces balance", "$F_N = F_g$", "the scale reads your weight"];
      const up = /starts moving upward|moves downward and slows/.test(s);
      return [up ? "Acceleration up" : "Acceleration down", up ? "net force up" : "net force down", up ? "$F_N > F_g$" : "$F_N < F_g$", up ? "the scale reads more" : "the scale reads less"]; },
    miss: (oi, t, q) => /Zero/.test(t) ? ["A moving elevator makes you weightless.", "You still press on the floor. Only free fall would read zero."]
      : /constant speed/.test(q.q) ? ["Moving takes an unbalanced force.", "Constant speed means balanced forces, so the scale reads your weight."]
      : /same/.test(t) ? ["The scale always reads your weight.", "The scale reads the normal force, and it changes when you accelerate."]
      : ["The scale follows the way you move.", "It follows the acceleration. Slowing down means the acceleration points opposite the motion."] };
  C["u3-elevator-force"] = {
    chain: ["Your FBD is the normal force up and gravity down", "normal force is bigger than gravity", "net force up", "you speed up upward"],
    miss: [null, ["Gravity can push you up.", "Gravity always pulls down."],
      ["Any force on the elevator acts on you.", "The cable pulls on the elevator, not on you. Only the floor touches you."],
      ["Nothing pushes you up; the elevator just carries you.", "The elevator carries you by pushing up on your feet. That push is the normal force."]] };
  C["q-normal-rest"] = {
    chain: q => /ramp/.test(q.q) ? ["On a ramp, only part of gravity pushes into the ramp", "the normal force balances only that part", "$F_N = mg\\cos\\theta$, less than the weight"]
      : ["At rest", "forces balance", "the table pushes up as hard as gravity pulls down"],
    miss: (oi, t, q) => /ramp/.test(q.q) ? (oi === 1 ? ["The normal force always equals the weight.", "On a ramp, the normal force balances only the part of gravity into the ramp."]
        : oi === 2 ? ["A ramp pushes harder than a table.", "Only part of gravity pushes into the ramp, so the ramp pushes back less."] : ["Nothing pushes on a box at rest.", "The ramp touches the box, so it pushes on it."])
      : (oi === 1 ? ["The normal force points down.", "The table pushes up on the box."] : oi === 2 ? ["Nothing pushes on a box at rest.", "Something must balance gravity: the table pushes up."]
        : ["The table pushes harder than gravity.", "At rest means balanced forces, so they are equal."]) };
  C["u3-fn-angle"] = {
    chain: q => /pushes/.test(q.q) ? ["The push has a downward part", "the floor pushes up against gravity and that part", "$F_N = mg + F_A\\sin\\theta$, more than $mg$"]
      : ["The rope has an upward part", "it holds up some of the box", "$F_N = mg - F_A\\sin\\theta$, less than $mg$"],
    miss: (oi, t, q) => oi === 1 ? ["An angled force works the other way.", /pushes/.test(q.q) ? "A push angled down presses the box into the floor." : "A rope angled up lifts part of the box's weight."]
      : oi === 2 ? ["The normal force always equals $mg$.", "The angled force has a vertical part that changes the normal force."]
      : ["The box is lifted off the floor.", "The box stays on the floor, so the floor still pushes on it."] };
  C["u3-ramp-fn"] = {
    chain: q => /less steep/.test(q.q) ? ["Less steep ramp", "more of gravity pushes into the ramp", "the normal force balances that part ($F_N = mg\\cos\\theta$)", "it increases"]
      : ["Steeper ramp", "less of gravity pushes into the ramp", "the normal force balances that part ($F_N = mg\\cos\\theta$)", "it decreases"],
    miss: (oi, t, q) => oi === 1 ? ["Steeper ramps push harder.", "On a steeper ramp, less of gravity pushes into the ramp, so the ramp pushes back less."]
      : oi === 2 ? ["The normal force always equals the weight.", "The normal force balances only the part of gravity into the ramp, and that part changes with the angle."]
      : ["A tilted ramp stops pushing.", "The box still sits on the ramp, so the ramp still pushes on it."] };
  C["u3-spring-scale"] = {
    chain: ["Each hanging weight is at rest", "forces balance", "$F_T = F_g$", "the scale reads that tension"],
    miss: [null, ["Two equal pulls cancel, so the scale reads zero.", "The pulls on the scale balance, but the scale reads the tension in one string."],
      ["The scale adds up both pulls.", "The other end just holds the scale in place, like a wall would."],
      ["The weight splits between two strings.", "Each string holds up its own weight, so the tension is the full weight."]] };

  // ---------- third law: third law pairs ----------
  C["u3-third-law"] = {
    chain: ["The two objects push on each other", "third law pair", "equal size, opposite direction"],
    miss: (oi, t) => /depends/.test(t) ? ["The pair is only equal when nothing moves.", "A third law pair is equal in size every time, moving or not."]
      : ["One object in the pair pushes harder.", "Mass and speed change the accelerations, not the forces in the pair."] };
  C["u3-mosquito"] = {
    chain: q => /Which experiences/.test(q.q) ? ["The car and mosquito push on each other", "third law pair", "equal size"]
      : ["The car and mosquito push on each other", "third law pair, equal size", "same force, tiny mass", "huge acceleration for the mosquito ($a = \\dfrac{\\Sigma F}{m}$)"],
    miss: (oi, t) => /^The mosquito$|bigger force because|force on it is bigger/.test(t) ? ["The smaller object feels the bigger force.", "The forces in a third law pair are always equal. Mass changes the acceleration, not the force."]
      : /^The car$/.test(t) ? ["The bigger object feels the bigger force.", "The forces in a third law pair are always equal."]
      : /because it is moving/.test(t) ? ["A moving object feels less force.", "Motion does not change a third law pair: equal size every time."]
      : ["You need the masses to compare the forces.", "The forces in a third law pair are always equal, whatever the masses."] };
  C["q-earth-pair"] = {
    chain: ["Earth and the object pull on each other", "third law pair", "equal size, opposite direction", "it pulls Earth up with the same force"],
    miss: [null, ["The two forces in a pair point the same way.", "Earth pulls it down, so it pulls Earth up."],
      ["Small objects can't pull on big ones.", "Every pull comes in a pair. Earth barely moves because its mass is huge."],
      ["The smaller object exerts the smaller force.", "The forces are equal. Earth's huge mass is why Earth barely moves."]] };
  C["u3-runner"] = {
    chain: ["It pushes backward on the ground", "the ground pushes forward on it (third law pair)", "static friction forward on its FBD", "net force forward", "it speeds up"],
    miss: [null, ["The force I exert is a force on me.", "That force acts on the ground. Only forces exerted on the runner (or car) go on its FBD."],
      ["The normal force pushes things forward.", "The normal force from the ground points up, not forward."],
      ["Any friction while moving is kinetic.", "The foot (or tire) does not slip on the ground, so the friction is static."]] };
  C["q-propel"] = {
    chain: ["It pushes backward (or down) on something else", "that thing pushes forward (or up) on it (third law pair)", "only that push goes on its FBD", "net force forward (or up)"],
    miss: [null, ["The force I exert is a force on me.", "That push acts on the other object. Only forces exerted on the swimmer, rocket, jumper, or boat go on its FBD."],
      ["Weight can push things forward or up.", "Gravity always pulls down."],
      ["Things can start moving without a force.", "To start moving, something has to push on it."]] };
  C["u3-internal"] = {
    chain: ["The string pulls block 1 forward and block 2 backward", "equal size (a pair inside the system)", "they cancel in the system equation"],
    miss: [null, ["Tension is zero between blocks.", "The string is tight, so it pulls on both blocks."],
      ["Tension is balanced by friction.", "The tension cancels because it pulls both blocks equally in opposite directions."],
      ["Only a hanging block has tension.", "A tight string pulls on both things it is tied to."]] };


  // ===================== UNITS 1-2 (Riley 12-10 "publish") =====================
  const xw = "Horizontal speed is in the x-world. It does not change the y-world.";
  C["u1-signs"] = {
    chain: q => { const v = /velocity is (\w+)/.exec(q.q)[1], a = /acceleration is (\w+)/.exec(q.q)[1], same = v === a;
      return [`Velocity ${v}`, `moving in the ${v} direction`, same ? "acceleration has the same sign" : "acceleration has the opposite sign", same ? "speeds up" : "slows down"]; },
    miss: (oi, t, q) => /constant speed/.test(t) ? ["An acceleration can leave the speed the same.", "Any acceleration along the motion changes the speed."]
      : (/Speeds up/.test(t) ? /acceleration is positive/.test(q.q) : /acceleration is negative/.test(q.q)) && !/Moves/.test(t)
        ? [/acceleration is positive/.test(q.q) ? "Positive acceleration always means speeding up." : "Negative acceleration always means slowing down.", "Speeding up or slowing down depends on whether velocity and acceleration have the same sign, not on the sign of the acceleration alone."]
      : /Speeds up|Slows down/.test(t) && /(positive|negative) direction/.exec(t)[1] !== /velocity is (\w+)/.exec(q.q)[1] ? ["The acceleration shows the direction of motion.", "The sign of the velocity gives the direction of motion."]
      : ["Speeding up and slowing down are switched.", "Same sign speeds up. Opposite signs slow down."] };
  C["u1-top"] = {
    chain: q => /velocity\?/.test(q.q) ? ["Going up, the ball slows down", "at the top it stops for an instant", "$v$ = 0 m/s"]
      : ["Gravity pulls the whole time", "$a$ = 9.8 m/s² down", "even at the top, where $v$ = 0 for an instant"],
    miss: (oi, t, q) => /velocity\?/.test(q.q) ? (/9\.8/.test(t) ? ["Velocity and acceleration are the same thing.", "9.8 is the acceleration. At the top the velocity is zero for an instant."]
        : ["The ball keeps its launch speed.", "Gravity slows the ball the whole way up until it stops."])
      : /^0/.test(t) ? ["Zero velocity means zero acceleration.", "The velocity is zero for only an instant and is still changing, so the acceleration is not zero."]
      : /upward/.test(t) ? ["The acceleration points the way it was thrown.", "Gravity always pulls down."]
      : ["The acceleration flips at the top.", "Gravity pulls down the whole flight, so the acceleration never changes."] };
  C["u1-freefall-def"] = {
    chain: ["Free fall", "only gravity acts", "$a$ = 9.8 m/s² down", "it can be moving up, down, or sideways"],
    miss: [null, ["Free fall has to start from rest.", "A thrown ball is in free fall as soon as it leaves the hand."],
      ["Free fall means falling down.", "A ball tossed upward is in free fall on the way up too."],
      ["Air resistance is part of free fall.", "Free fall means gravity is the only force, so no air resistance."]] };
  C["u1-disp-vs-dist"] = {
    chain: ["Distance counts the whole path", "400 m", "displacement compares start and end", "same spot, so 0 m"],
    miss: [null, ["Distance and displacement are switched.", "Distance is the whole path. Displacement only compares start and end."],
      ["Displacement is how far you traveled.", "Displacement only compares where you started and where you ended."],
      ["Ending where you started means you didn't go anywhere.", "Distance still counts every meter of the lap."]] };
  C["u1-acc-meaning"] = {
    chain: ["m/s² means (m/s) per second", "the velocity changes by that much every second"],
    miss: [null, ["Acceleration is how far it goes each second.", "How far it goes each second is velocity (m/s). Acceleration is how much the velocity changes each second."],
      ["Acceleration is the velocity.", "The velocity keeps changing. The acceleration is how fast it changes."],
      ["Acceleration is about distance.", "Acceleration is about velocity: (m/s) per second."]] };
  C["u1-vector"] = {
    chain: q => /vector\?/.test(q.q) ? ["A vector has a size and a direction", "find the one with a direction"] : ["A scalar has a size only", "find the one with no direction"],
    miss: (oi, t, q) => /vector\?/.test(q.q) ? ["Any measurement with units is a vector.", "This one has a size but no direction, so it is a scalar."]
      : ["Directions don't count.", "This one has a direction, so it is a vector."] };
  C["u1-slope-area"] = {
    chain: q => { const s = q.q; return /slope of a position/.test(s) ? ["Slope = rise over run", "change in position over change in time", "velocity"]
      : /slope of a velocity/.test(s) ? ["Slope = rise over run", "change in velocity over change in time", "acceleration"]
      : /under a velocity/.test(s) ? ["Area = height × width", "velocity × time", "displacement"] : ["Area = height × width", "acceleration × time", "change in velocity"]; },
    miss: (oi, t, q) => /slope/.test(q.q) ? ["Slope and area tell you the same thing.", "Slope is rise over run: divide the vertical axis by time."]
      : ["Slope and area tell you the same thing.", "Area is height × width: multiply the vertical axis by time."] };
  C["u1-rest-on-graph"] = {
    chain: q => /position vs/.test(q.q) ? ["On a position vs. time graph, velocity is the slope", "at rest means $v$ = 0", "look for a slope of zero (flat)"]
      : ["On a velocity vs. time graph, read velocity off the vertical axis", "at rest means $v$ = 0", "look for where it touches the time axis"],
    miss: (oi, t, q) => /position vs/.test(q.q) ? (/time axis/.test(t) ? ["Every graph shows rest on the time axis.", "On a position graph, the time axis only means x = 0. The velocity is the slope."]
        : ["The value on the graph is the velocity.", "On a position graph, the velocity is the slope, not the value."])
      : /slope of zero/.test(t) ? ["Every graph shows rest where it is flat.", "On a velocity graph, flat means constant velocity (zero acceleration), not at rest."]
      : ["The value on the graph is not the velocity.", "On a velocity graph, you read the velocity right off the vertical axis."] };
  C["u1-two-cars-vt"] = {
    chain: q => /reverses/.test(q.q) ? ["Reversing means the velocity changes sign", "look for the line that crosses the time axis"]
      : ["On a velocity vs. time graph, the lines show velocity", "where they cross, the velocities are equal"],
    miss: (oi, t, q) => /reverses/.test(q.q) ? ["Slowing down means reversing.", "A car reverses only when its velocity changes sign (crosses the time axis)."]
      : /position/.test(t) ? ["Every graph shows position.", "This is a velocity graph, so crossing lines mean the same velocity, not the same place."]
      : /acceleration/.test(t) ? ["Crossing lines have the same slope.", "The lines have different slopes, so different accelerations."]
      : ["Crossing lines means stopped.", "Stopped means $v$ = 0, on the time axis. These lines cross above it."] };
  C["u1-vt-turn"] = {
    chain: q => /change direction/.test(q.q) ? ["Changing direction means the velocity changes sign", "find where the line crosses the time axis"]
      : /slowing down/.test(q.ch[q.ans]) ? ["Above the time axis", "moving in the positive direction", "getting closer to zero", "slowing down"]
      : ["Below the time axis", "moving in the negative direction", "getting farther from zero", "speeding up"],
    miss: (oi, t, q) => /change direction/.test(q.q) ? ["It can change direction anywhere on the line.", "It changes direction only where the velocity changes sign, at the time axis."]
      : /At rest/.test(t) ? ["Moving toward the axis means at rest.", "At rest is only where the line touches the time axis."]
      : oi === 1 ? (/speeding up/.test(t) ? ["Positive velocity means speeding up.", "Getting closer to zero means slowing down."] : ["A line sloping down always means slowing down.", "Getting farther from zero, even below the axis, means speeding up."])
      : ["The direction comes from the slope.", "The direction comes from the sign of the velocity: above or below the time axis."] };
  C["u1-two-lines-xt"] = {
    chain: ["On a position vs. time graph, speed is the steepness of the slope", "ignore where it starts", "the steeper line is faster"],
    miss: (oi, t) => /same speed/.test(t) ? ["Lines that cross move at the same speed.", "Compare the steepness of the slopes, not where the lines are."]
      : /Unable/.test(t) ? ["You need more information.", "The slopes on the graph give each speed."]
      : ["Higher on the graph means faster.", "Starting higher only means a different position. Speed is the steepness."] };
  C["u1-a-graph"] = {
    chain: ["Acceleration is the slope of a velocity vs. time graph", "read the slope's sign"],
    miss: (oi, t, q) => /Zero/.test(t) ? ["A positive velocity means zero acceleration.", "Look at the slope, not the value. A sloped line has an acceleration."]
      : /changes sign/.test(t) ? ["A curve flips the acceleration.", "The slope keeps the same sign here."]
      : ["The sign of the velocity is the sign of the acceleration.", "Use the slope: speeding up while positive is positive, slowing down while positive is negative."] };
  C["u1-double-speed"] = {
    chain: q => /stopping distance/.test(q.q) ? ["Derive it: $x_f = \\dfrac{-v_i^2}{2a}$", "distance depends on $v_i^2$", "double $v_i$, 4 times the distance"]
      : ["Derive it: $t = \\sqrt{\\dfrac{2h}{g}}$", "time depends on $\\sqrt{h}$", "4 times the height, 2 times the time"],
    miss: (oi, t, q) => /stopping distance/.test(q.q) ? (oi === 1 ? ["Double the speed, double the distance.", "Distance depends on $v_i^2$, so it goes up by $2^2 = 4$."] : ["Speed doesn't change the stopping distance.", "Distance depends on $v_i^2$."])
      : oi === 1 ? ["Time goes up as much as the height.", "Time depends on $\\sqrt{h}$, so 4 times the height gives $\\sqrt{4} = 2$ times the time."]
      : ["The change gets squared.", "Time depends on $\\sqrt{h}$, not $h^2$."] };
  C["u2-1d-add"] = {
    chain: ["The two walks point in opposite directions along one line", "subtract", "the bigger one sets the direction"],
    miss: [null, ["Distances always add.", "Opposite directions cancel part of each other, so subtract."],
      ["The last direction walked is the direction.", "The bigger walk wins, so the displacement points that way."],
      ["Every two vectors make a right triangle.", "These are along one line, so they just subtract."]] };
  C["u2-signs"] = {
    chain: q => { const d = /points (\w+)/.exec(q.q)[1]; return ["East/west is x, north/south is y", `${d}: ${q.ch[q.ans]}`]; },
    miss: () => ["The signs are mixed up.", "East/west goes with x, and north/south goes with y. East and north are positive."] };
  C["u2-same-height"] = {
    chain: q => /hits the floor first/.test(q.q) ? ["Fall time comes from the y-world", "both have $v_{iy}$ = 0, the same height, and the same $a_y$", "same time in the air"]
      : ["Same time in the air", "$x_f = v_{ix}t$", "more $v_{ix}$, farther"],
    miss: (oi, t, q) => /hits the floor first/.test(q.q) ? (/Unable/.test(t) ? ["You need the speeds.", xw] : ["Moving faster sideways changes how fast it falls.", xw + " Both fall the same height from $v_{iy}$ = 0."])
      : /same distance/.test(t) ? ["Same time means same distance.", "Distance also depends on $v_{ix}$: $x_f = v_{ix}t$."]
      : /Unable/.test(t) ? ["You need the time.", "Both are in the air for the same time, so compare $v_{ix}$."]
      : ["The slower ball goes farther.", "$x_f = v_{ix}t$, so the faster ball goes farther."] };
  C["u2-plane-drop"] = {
    chain: q => /When should/.test(q.q) ? ["The box keeps the plane's $v_x$", "$a_x$ = 0", "it moves forward while it falls", "release it before the island"]
      : ["The package keeps the plane's $v_x$", "$a_x$ = 0", "it stays directly below the plane"],
    miss: (oi, t, q) => /mass/.test(t) ? ["Heavier things fall differently.", "Without air resistance, mass does not change the fall."]
      : /When should/.test(q.q) ? (oi === 1 ? ["A dropped object falls straight down.", "The box keeps moving forward at the plane's speed while it falls."] : ["A dropped object gets left behind.", "The box keeps moving forward, so it lands ahead of where it was released."])
      : /depends/.test(t) ? ["A faster plane leaves the package behind.", "The package always has the plane's $v_x$, at any speed."]
      : oi === 1 ? ["A dropped object gets left behind.", "Without air resistance, nothing slows the package's horizontal velocity."]
      : ["The package speeds up forward.", "$a_x$ = 0, so its horizontal velocity stays the plane's."] };
  C["u2-top-of-flight"] = {
    chain: q => /stays the same/.test(q.q) ? ["In the x-world, $a_x$ = 0", "$v_x$ never changes", "in the y-world, $v_y$ changes by 9.8 m/s every second"]
      : /velocity\?/.test(q.q) ? ["At the top, $v_y$ = 0", "$v_x$ never changes ($a_x$ = 0)", "the velocity is horizontal only"]
      : ["Gravity acts the whole flight", "$a$ = 9.8 m/s² down", "even at the top"],
    miss: (oi, t, q) => /stays the same/.test(q.q) ? (/speed/.test(t) ? ["The speed stays the same.", "The speed changes because $v_y$ changes."] : ["The vertical motion stays the same.", "Gravity changes $v_y$ and the height the whole flight."])
      : /velocity\?/.test(q.q) ? (/^Zero/.test(t) ? ["At the top, the ball stops.", "Only the vertical velocity is zero. The ball is still moving sideways at $v_x$."]
        : /Vertical only/.test(t) ? ["At the top, only vertical motion is left.", "$v_x$ never changes, and $v_y$ is the part that is zero."] : ["The ball keeps its launch velocity.", "$v_y$ changes the whole flight; only $v_x$ stays the same."])
      : /^Zero/.test(t) ? ["Zero velocity means zero acceleration.", "Gravity is still pulling, so $a$ = 9.8 m/s² down."]
      : /upward/.test(t) ? ["The acceleration points the way it moves.", "Gravity always pulls down."] : ["The acceleration points the way it moves.", "Gravity pulls down the whole flight."] };
  C["u2-three-knowns"] = {
    chain: ["The x-world has only $v_{ix}$ and $a_x$ = 0", "the y-world has $y_i$, $y_f$ = 0, $v_{iy}$ = 0 (and $a_y$)", "solve for $t$ in the y-world"],
    miss: [null, ["The speed you're given is enough to find the time.", "In the x-world, $x_f$ and $t$ are both missing."],
      ["Both worlds always have three knowns.", "The x-world is missing $x_f$ and $t$."], ["You can't solve this without more numbers.", "The y-world has three knowns: $y_i$, $y_f$, and $v_{iy}$."]] };
  C["u2-current-faster"] = {
    chain: ["The current points downstream", "it is perpendicular to the boat's across velocity", "the across velocity does not change", "same crossing time"],
    miss: [null, ["A faster current slows the crossing.", "The current only carries the boat downstream. It lands farther down the river, not later."],
      ["A faster current speeds up the crossing.", "The current is perpendicular to the across velocity, so it doesn't help it."],
      ["You need the speeds.", "The across velocity alone sets the time, and it doesn't change."]] };
  C["u2-range-angle"] = {
    chain: q => /same distance/.test(q.q) ? ["Angles that add to 90° split the velocity the same two ways (switched)", "same range on level ground"]
      : ["45° splits the velocity evenly between the x-world and y-world", "longest range on level ground"],
    miss: (oi, t, q) => /same distance/.test(q.q) ? (/45/.test(t) ? ["45° always matches.", "45° is the longest range. Angles that add to 90° match each other."] : ["Doubling or changing the angle keeps the range.", "Only the angle that adds to 90° with this one gives the same range."])
      : /90/.test(t) ? ["Straight up goes farthest.", "Straight up has $v_x$ = 0, so it lands where it started."] : ["A lower (or higher) angle goes farthest.", "Too low: short time in the air. Too high: little $v_x$. 45° balances them."] };
  C["u2-land-speed"] = {
    chain: ["$v_x$ never changes", "$v_y$ comes back down to the same size, pointing down", "same speed"],
    miss: [null, ["Falling makes it faster than it started.", "It falls only as far as it rose, so $v_y$ is back to its starting size."],
      ["Gravity slows it overall.", "Gravity takes away $v_y$ going up and gives the same amount back coming down."],
      ["You need the angle.", "On level ground, it lands at the same speed for any angle."]] };
  C["u2-vertical-shot"] = {
    chain: ["The ball keeps the cart's $v_x$", "$a_x$ = 0", "it moves forward with the cart", "it lands back in the cart"],
    miss: [null, ["A ball shot straight up gets left behind.", "It keeps the cart's horizontal velocity the whole time it is in the air."],
      ["The ball moves ahead of the cart.", "It has the same $v_x$ as the cart, no more."],
      ["A faster cart leaves the ball behind.", "The ball always has the cart's $v_x$, at any speed."]] };
  C["u2-double-launch"] = {
    chain: q => /time in the air/.test(q.q) ? ["Time in the air comes from the y-world", "same height, $v_{iy}$ = 0", "same time"]
      : ["Same time in the air", "$x_f = v_{ix}t$", "twice $v_{ix}$, twice the distance"],
    miss: (oi, t, q) => /time in the air/.test(q.q) ? (/Halved/.test(t) ? ["Faster means it lands sooner.", xw] : ["Faster means longer in the air.", xw])
      : /same/.test(t) ? ["Speed doesn't change the landing spot.", "Same time, but more $v_{ix}$, so it goes farther."]
      : /Four/.test(t) ? ["The change gets squared.", "$x_f = v_{ix}t$ has no squares, so twice the speed gives twice the distance."]
      : ["Faster means less time, so less distance.", "The time stays the same. " + xw] };
  C["u2-shared-t"] = {
    chain: ["The x-motion and y-motion happen at the same time", "$t$ is shared", "solve for $t$ in one world and use it in the other"],
    miss: [null, ["The velocity is the same in both directions.", "$v_x$ stays constant while $v_y$ changes, so they are different."],
      ["Both worlds have the same acceleration.", "$a_x$ = 0, but $a_y$ = 9.8 m/s² down."], ["Both worlds have the same displacement.", "How far it goes sideways and how far it falls are usually different."]] };

  // ---------- Riley 12-11: gap-filling questions from the Unit 3 test map ----------
  C["q-drag-trip"] = {
    chain: q => /rises, how does the net/.test(q.q) ? ["Rising: gravity down", "air resistance opposes the motion, so it points down too", "they add", "net force down, bigger than $F_g$"]
      : /rises, how does the size/.test(q.q) ? ["Rising: gravity down + air resistance down", "net force bigger than $mg$", "$a = \\dfrac{\\Sigma F}{m}$ is bigger than $g$"]
      : /falls back down/.test(q.q) ? ["Falling: gravity down", "air resistance opposes the motion, so it points up", "net force smaller than $mg$", "$a$ is less than $g$"]
      : ["Up: air resistance adds to gravity, bigger acceleration", "down: air resistance subtracts, smaller acceleration", "same height, smaller acceleration", "falling takes longer"],
    miss: (oi, t, q) => /rises, how does the net/.test(q.q) ? [null, ["Air resistance doesn't count unless it is falling.", "Air resistance acts whenever it moves through air, and it opposes the motion."],
        ["Air resistance always points up.", "Air resistance opposes the motion. On the way up, that is down."], ["A rising object has an upward net force.", "The throw ended at release. Nothing pushes it up, so it slows down."]][oi]
      : /size of its acceleration compare/.test(q.q) && /rises/.test(q.q) ? [null, ["Every thrown object has $a = g$.", "That is only true with no air resistance."],
        ["Air resistance always points up.", "On the way up, air resistance points down, with gravity."], ["Slowing down means no acceleration.", "It is slowing down, so its velocity is changing: it accelerates."]][oi]
      : /falls back down/.test(q.q) ? [null, ["Every falling object has $a = g$.", "That is only true with no air resistance."],
        ["Air resistance always points down.", "On the way down, air resistance opposes the motion, so it points up."], ["It falls at a constant speed.", "It has not reached a constant speed yet, so the forces don't balance."]][oi]
      : [null, ["It slows down faster than it speeds up, so rising takes longer.", "It slows quickly on the way up, so rising is the short trip."],
        ["Up and down always take the same time.", "That is only true with no air resistance."], ["Heavier objects fall faster.", "The question is about one ball. Compare its acceleration up and down."]][oi] };
  C["q-push-apart"] = {
    chain: q => /acceleration compare/.test(q.q) ? ["They push on each other", "third law pair, equal size", "same force, less mass", "bigger acceleration ($a = \\dfrac{F}{m}$)"]
      : ["They push on each other", "third law pair, equal size", "same force, less mass", "bigger acceleration for the lighter one"],
    miss: (oi, t, q) => /acceleration compare/.test(q.q) ? [null, ["Equal forces mean equal accelerations.", "Equal forces on different masses give different accelerations."],
        ["The bigger object has the bigger acceleration.", "Less mass is easier to speed up, so the lighter one accelerates more."], ["The change gets squared.", "$a = \\dfrac{F}{m}$ has no squares in it."]][oi]
      : [null, ["Equal forces mean equal accelerations.", "Equal forces on different masses give different accelerations."],
        ["The bigger object pushes harder.", "The two pushes are a third law pair, so they are equal."], ["The smaller object pushes harder.", "The two pushes are a third law pair, so they are equal."]][oi] };
  C["q-rough-ramp-mass"] = {
    chain: ["More mass", "more gravity along the ramp AND more friction AND more inertia", "the mass cancels", "$a$ has no $m$ in it, so nothing changes"],
    miss: (oi, t, q) => /distance/.test(q.q) ? [null, ["Heavier objects are harder to stop.", "More mass also means more gravity and more friction slowing it, so the mass cancels."],
        ["More friction means it stops sooner.", "Friction grows with mass, but so does the inertia, so the mass cancels."],
        ["More mass means it is harder to speed up.", "More mass also means more gravity along the ramp, so the mass cancels."]][oi]
      : [null, ["Heavier objects slide faster.", "More weight also means more friction and more inertia, so the mass cancels."],
        ["More friction means it slows down more.", "Friction grows with mass, but so does everything else, so the mass cancels."],
        ["More mass means it is harder to speed up.", "More mass also means more gravity along the ramp, so the mass cancels."]][oi] };
  C["q-flight-row"] = {
    chain: ["Nothing touches the ball", "FBD is only gravity, the whole flight", "net force $mg$ down: rising, at the top, and falling"],
    miss: [null, ["At the top, the forces balance.", "Only gravity acts at the top too, so nothing balances it."],
      ["A force keeps it moving forward.", "Moving forward needs no force. The throw ended when it left the hand."],
      ["The net force points " + MOVES + ".", "The net force decides how the velocity changes, not which way it moves. Gravity is the only force, and it points down."]] };
  C["q-riding-friction"] = {
    chain: q => { const slow = /slow/.test(q.q); return ["Only the surface under it touches it", "the sideways force from a surface is friction", "it does not slide, so static friction", `it ${slow ? "slows down" : "speeds up"}, so the net force points ${slow ? "backward" : "forward"}`]; },
    miss: (oi, t, q) => [null, /slow/.test(q.q) ? ["Friction points the way it moves.", "It slows down, so the net force on it points backward."] : ["Friction always points against the motion.", "Static friction points whichever way keeps it from sliding. Here that is the way it accelerates."],
      ["Inertia is a force.", "Inertia is why it needs a force to change speed. Something must push it, and only friction can."],
      ["Anything moving has kinetic friction.", "It does not slide on the surface under it, so the friction is static."]][oi] };
  C["q-tension-compare"] = {
    chain: q => /three sleds/.test(q.q) ? ["Use one object at a time", "A–B rope speeds up B and C", "B–C rope speeds up only C", "more mass needs more force"]
      : /block 1 pushes/.test(q.q) ? ["System: $a = \\dfrac{F}{m_1 + m_2}$", "one object: only block 1 pushes block 2", "$F_{12} = m_2 a$", "only block 2's share, so less than $F$"]
      : ["One object: the hanging mass", "it speeds up downward", "net force down", "gravity is bigger than the tension"],
    miss: (oi, t, q) => /three sleds/.test(q.q) ? [null, ["Every rope in a chain pulls the same.", "Each rope only speeds up the sleds behind it."], ["The back rope pulls harder.", "The back rope only speeds up sled C, the least mass."], ["The whole pull passes through every rope.", "$F$ speeds up all three sleds, so each rope only needs part of it."]][oi]
      : /block 1 pushes/.test(q.q) ? [null, ["The whole push passes through to block 2.", "Part of $F$ is used to speed up block 1."], ["Block 1 adds its own force.", "Block 1 only passes on part of the push."], ["Only the front block needs a force.", "Block 2 speeds up, so something must push it: block 1."]][oi]
      : [null, ["The string tension equals the hanging weight.", "That is only true when nothing accelerates."], ["The string pulls harder than gravity.", "Then the hanging mass would accelerate up."], ["A falling object has no tension on it.", "The string is tight, so it still pulls up on the hanging mass."]][oi] };
  C["q-const-v-hang"] = {
    chain: ["Constant velocity, so no acceleration", "forces balance", "the upward force equals $F_g$, moving up or down"],
    miss: [null, ["The forces point " + MOVES + ".", "Moving down (or up) at a constant speed needs no net force."],
      ["The forces point against the motion.", "Constant speed means the forces balance exactly."], ["Moving objects don't need a supporting force.", "Something must balance gravity, or it would speed up."]] };

  // ---------- honors-only Target questions (Riley 12-14) ----------
  C["u1-up-down"] = {
    chain: q => /speeds/.test(q.q) ? ["Ball A rises, stops, and falls back", "it passes the cliff top moving down at $v$", "from there it moves just like ball B", "same landing speed"]
      : ["Ball A goes up and comes back to the cliff top first", "then it moves just like ball B", "ball A takes longer"],
    miss: (oi, t, q) => /speeds/.test(q.q) ? [null, ["Throwing it up gives it more speed.", "Ball A comes back past the cliff top at speed $v$, the same as ball B."],
        ["Throwing it down makes it land faster.", "Ball A is moving down at $v$ when it passes the cliff top too."], ["You need the cliff height.", "Both balls fall the same way from the cliff top, whatever the height."]][oi]
      : [null, ["Throwing it down is slower to start.", "Ball B heads straight for the water, while A first goes up and comes back."], ["Same speed means same time.", "They land at the same speed, but A spends extra time going up and down."], ["You need the numbers.", "A always has the extra trip up and back."]][oi] };
  C["u1-drop-gap"] = {
    chain: q => /distance/.test(q.q) ? ["Ball 1 has been falling longer", "it is always moving faster", "it keeps pulling ahead", "the gap grows"]
      : ["Both gain 9.8 m/s every second", "ball 1 started 1 s earlier", "it is always 9.8 m/s faster", "the difference stays the same"],
    miss: (oi, t, q) => /distance/.test(q.q) ? [null, ["The second ball catches up.", "Ball 2 is always the slower one, so it never gains."], ["Same acceleration means the same gap.", "Same acceleration keeps the SPEED difference the same, but ball 1 is faster, so the distance grows."], ["The gap stops growing.", "Ball 1 stays faster the whole time, so the gap keeps growing."]][oi]
      : [null, ["The faster ball gains speed faster.", "Both gain speed at the same rate, 9.8 m/s every second."], ["The slower ball catches up in speed.", "Both gain speed at the same rate, so ball 2 never catches up."], ["Falling objects have the same speed.", "Ball 1 has been falling 1 s longer, so it is 9.8 m/s faster."]][oi] };
  C["u2-monkey"] = {
    chain: ["With no gravity, the dart flies straight at the monkey", "gravity pulls both down the same $\\tfrac{1}{2}gt^2$ in the same time", "the dart hits the monkey"],
    miss: [null, ["Gravity doesn't act on the dart right away.", "The dart falls from the instant it leaves the gun, just like the monkey."],
      ["The dart falls faster than the monkey.", "Both have the same acceleration, $g$, so they fall the same distance in the same time."],
      ["A fast dart flies straight.", "Any dart falls the same $\\tfrac{1}{2}gt^2$ as the monkey, so as long as it gets there, it hits."]] };
  C["u2-aim-upstream"] = {
    chain: q => /point\?/.test(q.q) ? ["The current pushes the boat downstream", "the boat needs a velocity part against the current", "point angled upstream"]
      : /long/.test(q.q) ? ["Some of $v_b$ now goes upstream", "only $v_b\\cos\\theta$ goes across", "less speed across", "longer crossing"] : null,
    miss: (oi, t, q) => /point\?/.test(q.q) ? [null, ["Pointing straight across goes straight across.", "The current carries the boat downstream while it crosses."], ["Go with the current.", "That adds to the downstream drift instead of canceling it."], ["The current always wins.", "Since $v_b$ is bigger than $v_c$, angling upstream can cancel the current."]][oi]
      : /long/.test(q.q) ? [null, ["Fighting the current makes it faster.", "Only the across part of $v_b$ moves the boat across, and it is smaller now."], ["The time is set by the boat's speed.", "The time is set by the across part of the speed, $v_b\\cos\\theta$."], ["You need the numbers.", "$v_b\\cos\\theta$ is always less than $v_b$, so it always takes longer."]][oi] : null };
  C["u3-ramp-up-down"] = {
    chain: q => /point\?/.test(q.q) ? ["Kinetic friction opposes the sliding", "the box slides up", "friction points down the ramp"]
      : ["Going up: $F_{gx}$ and friction both point down the ramp", "coming down: friction points up, against $F_{gx}$", "more net force going up", "bigger acceleration going up"],
    miss: (oi, t, q) => /point\?/.test(q.q) ? [null, ["Friction points the way it moves.", "Friction always opposes the sliding."], ["Friction pushes into the surface.", "Friction is along the surface; the normal force is the one perpendicular to it."], ["Friction only acts when it slides down.", "It is sliding, so kinetic friction acts both ways."]][oi]
      : [null, ["Gravity helps it going down.", "Going down, friction fights $F_{gx}$; going up, they add together."], ["Friction is the same, so the acceleration is the same.", "Friction is the same size but flips direction, so the net force changes."], ["You need the numbers.", "Going up both forces add; going down they subtract, for any ramp."]][oi] };
  // Riley 12-15: questions moved to Advanced (hs- ids) keep their explanations
  ["u1-drop-gap", "u2-monkey", "u2-aim-upstream", "u3-ramp-up-down", "u1-double-speed", "u1-up-down", "u2-land-speed", "u2-vertical-shot", "u3-ramp-mass", "q-drag-trip", "q-rough-ramp-mass", "q-tension-compare"].forEach(k => { C["hs-" + k] = C[k]; });
  C["u3-stacked"] = {
    chain: q => /speed up/.test(q.q) ? ["The rope pulls only the box", "the only horizontal force on the book is friction from the box", "the book speeds up to the right", "static friction points right"]
      : ["Third-law pair: same type of force, same two objects, opposite directions", "box's friction on the book (right)", "book's friction on the box (left)"],
    miss: (oi, t, q) => /speed up/.test(q.q) ? [null, ["Friction always points backward.", "Friction opposes sliding between the surfaces; here it drags the book along to the right."], ["The rope pulls everything it's attached to.", "The rope touches only the box."], ["Inertia keeps it moving.", "Inertia keeps the book from speeding up on its own; a force has to do it."]][oi]
      : [null, ["Gravity balances friction.", "Gravity is a different type of force between the book and Earth."], ["The normal force is the partner.", "The normal force is a different type of force (perpendicular to the surface)."], ["The rope pulls back on the book.", "The rope doesn't touch the book."]][oi] };

  window.MC_CHAINS = C;
})();
