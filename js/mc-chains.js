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
    miss: (oi, t) => /Velocity|faster/.test(t) ? ["Faster objects have more inertia.", "Speed does not matter. Inertia depends only on mass."]
      : /^Acceleration/.test(t) ? ["Inertia is how fast something speeds up.", "Inertia is how hard it is to change the velocity, and that depends on mass."]
      : /Weight on the Moon/.test(t) ? ["Inertia is weight.", "Weight changes from place to place. Mass, and inertia, do not."]
      : ["Inertia depends on speed.", "Inertia depends only on mass. Pick the bigger mass."] };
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
  C["u3-net-dir"] = {
    chain: ["The right force is bigger than the left force", "net force = the difference", "it points right"],
    miss: [null, ["Opposite forces add up.", "Opposite forces subtract: the bigger one wins by the difference."],
      ["The net force points the way of the smaller force.", "The bigger force wins, so the net force points right."],
      ["Opposite forces combine like a right triangle.", "These forces are along the same line, so they just subtract."]] };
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

  // ---------- third law: interaction pairs ----------
  C["u3-third-law"] = {
    chain: ["The two objects push on each other", "interaction pair", "equal size, opposite direction"],
    miss: (oi, t) => /depends/.test(t) ? ["The pair is only equal when nothing moves.", "An interaction pair is equal in size every time, moving or not."]
      : ["One object in the pair pushes harder.", "Mass and speed change the accelerations, not the forces in the pair."] };
  C["u3-mosquito"] = {
    chain: q => /Which experiences/.test(q.q) ? ["The car and mosquito push on each other", "interaction pair", "equal size"]
      : ["The car and mosquito push on each other", "interaction pair, equal size", "same force, tiny mass", "huge acceleration for the mosquito ($a = \\dfrac{\\Sigma F}{m}$)"],
    miss: (oi, t) => /^The mosquito$|bigger force because|force on it is bigger/.test(t) ? ["The smaller object feels the bigger force.", "The forces in an interaction pair are always equal. Mass changes the acceleration, not the force."]
      : /^The car$/.test(t) ? ["The bigger object feels the bigger force.", "The forces in an interaction pair are always equal."]
      : /because it is moving/.test(t) ? ["A moving object feels less force.", "Motion does not change an interaction pair: equal size every time."]
      : ["You need the masses to compare the forces.", "The forces in an interaction pair are always equal, whatever the masses."] };
  C["q-earth-pair"] = {
    chain: ["Earth and the object pull on each other", "interaction pair", "equal size, opposite direction", "it pulls Earth up with the same force"],
    miss: [null, ["The two forces in a pair point the same way.", "Earth pulls it down, so it pulls Earth up."],
      ["Small objects can't pull on big ones.", "Every pull comes in a pair. Earth barely moves because its mass is huge."],
      ["The smaller object exerts the smaller force.", "The forces are equal. Earth's huge mass is why Earth barely moves."]] };
  C["u3-runner"] = {
    chain: ["It pushes backward on the ground", "the ground pushes forward on it (interaction pair)", "static friction forward on its FBD", "net force forward", "it speeds up"],
    miss: [null, ["The force I exert is a force on me.", "That force acts on the ground. Only forces exerted on the runner (or car) go on its FBD."],
      ["The normal force pushes things forward.", "The normal force from the ground points up, not forward."],
      ["Any friction while moving is kinetic.", "The foot (or tire) does not slip on the ground, so the friction is static."]] };
  C["q-propel"] = {
    chain: ["It pushes backward (or down) on something else", "that thing pushes forward (or up) on it (interaction pair)", "only that push goes on its FBD", "net force forward (or up)"],
    miss: [null, ["The force I exert is a force on me.", "That push acts on the other object. Only forces exerted on the swimmer, rocket, jumper, or boat go on its FBD."],
      ["Weight can push things forward or up.", "Gravity always pulls down."],
      ["Things can start moving without a force.", "To start moving, something has to push on it."]] };
  C["u3-internal"] = {
    chain: ["The string pulls block 1 forward and block 2 backward", "equal size (a pair inside the system)", "they cancel in the system equation"],
    miss: [null, ["Tension is zero between blocks.", "The string is tight, so it pulls on both blocks."],
      ["Tension is balanced by friction.", "The tension cancels because it pulls both blocks equally in opposite directions."],
      ["Only a hanging block has tension.", "A tight string pulls on both things it is tied to."]] };

  window.MC_CHAINS = C;
})();
