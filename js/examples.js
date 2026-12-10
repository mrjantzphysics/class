// Worked examples in the slides that match each online practice problem (Riley 12-08:
// "telling them which examples in the notes help with that specific one").
// SITE.examples[class][problem title] = [[deck id, slide number, name], ...]. Slide = PDF page.
// The "Need help?" row on a practice page links each one to that page of the deck PDF.
window.SITE = window.SITE || {};
(function () {
  // Units 1-2: restyled decks (12-08). Each example's setup page is linked; the worked solution is the next page.
  const E = (d, p, n) => [d, p, n];
  const U12 = (k) => {
    const v = k + "2vec", r = k + "2rel", m = k + "1motion", q = k + "1eqs", g = k + "1graphs", f = k + "1ff";
    return {
      "Distance and displacement": [E(m, 7, "Concept check"), E(m, 19, "Example 1"), E(m, 35, "Example 6")],
      "Kinematic equations: speeding up": [E(q, 15, "Example 1"), E(q, 29, "Example 4"), E(q, 31, "Example 5")],
      "Kinematic equations: braking to a stop": [E(q, 19, "Example 2"), E(q, 23, "Example 3")],
      "Kinematic equations: working back from a skid": [E(q, 19, "Example 2"), E(q, 17, "Ranking task")],
      "Kinematic equations: moving in the negative direction": [E(m, 16, "Concept check"), E(m, 33, "Example 5")],
      "Motion graphs: position vs. time": [E(g, 14, "Example 1"), E(g, 37, "Example 4"), E(g, 41, "Example 6")],
      "Motion graphs: velocity vs. time": [E(g, 26, "Example 2"), E(g, 31, "Example 3"), E(g, 39, "Example 5")],
      "Motion graphs: already moving": [E(g, 31, "Example 3"), E(g, 39, "Example 5")],
      "Motion graphs: turning around": [E(g, 26, "Example 2"), E(g, 24, "Concept check")],
      "Motion graphs: acceleration vs. time": [E(g, 39, "Example 5")],
      "Reading a position-time graph": [E(g, 14, "Example 1"), E(g, 11, "Concept check"), E(g, 37, "Example 4")],
      "Reading a velocity-time graph": [E(g, 26, "Example 2"), E(g, 17, "Ranking task")],
      "Matching motion graphs": [E(g, 41, "Example 6"), E(g, 39, "Example 5")],
      "Predict the motion graphs": [E(g, 41, "Example 6"), E(g, 39, "Example 5"), E(g, 26, "Example 2")],
      "Free fall: dropped from rest": [E(f, 10, "Example 1"), E(f, 27, "Example 4")],
      "Free fall: thrown straight down": [E(f, 10, "Example 1"), E(f, 29, "Example 5")],
      "Free fall: thrown straight up": [E(f, 15, "Example 2"), E(f, 19, "Concept check")],
      "Free fall: thrown up, lands below": [E(f, 21, "Example 3"), E(f, 31, "Example 6")],
      "Scalar or vector?": [E(v, 7, "Concept check")],
      "Two perpendicular moves": [E(v, 22, "Example 1"), E(v, 30, "Example 4")],
      "Resolve a velocity": [E(v, 36, "Example 5")],
      "Resolve a displacement": [E(v, 24, "Example 2")],
      "Resolve a velocity aimed below the horizontal": [E(v, 40, "Example 7"), E(v, 36, "Example 5")],
      "Put the parts back together": [E(v, 30, "Example 4"), E(v, k === "h" ? 42 : 40, k === "h" ? "Example 8" : "Example 7")],
      "Crossing a river": [E(r, 13, "Example 1"), E(r, k === "h" ? 34 : 25, k === "h" ? "Example 6" : "Example 4")],
      "Plane in a crosswind": [E(r, 17, "Example 2")],
      "How fast is the current": [E(r, 13, "Example 1"), E(r, k === "h" ? 34 : 25, k === "h" ? "Example 6" : "Example 4")],
    };
  };
  const H = Object.assign(U12("h"), {
    "Resolve a velocity aimed below the horizontal": [["h2vec", 42, "Example 8"], ["h2vec", 36, "Example 5"]],
    "Add two vectors with components": [["h2vec", 28, "Example 3"], ["h2vec", 40, "Example 7"], ["h2vec", 44, "Example 9"]],
    "Kinematic equations: speeding up": [["h1eqs", 15, "Example 1"], ["h1eqs", 29, "Example 4"], ["h1eqs", 33, "Example 6"]],
    "Land directly across": [["h2rel", 22, "Example 3"], ["h2rel", 38, "Example 8"], ["h2rel", 40, "Example 9"]],
    "Fly due north in a crosswind": [["h2rel", 26, "Example 4"]],
    "Horizontal launch: time and distance": [["h79", 14, "Example 1"], ["h79", 34, "Example 5"], ["h79", 38, "Example 7"]],
    "Horizontal launch: calculate the launch speed": [["h79", 20, "Example 3"], ["h79", 36, "Example 6"]],
    "Horizontal launch: how high was it?": [["h79", 40, "Example 8"]],
    "Velocity at impact": [["h79", 25, "Example 4"], ["h79", 42, "Example 9"]],
    "Angled launch on level ground": [["h10", 15, "Example 1"], ["h10", 19, "Example 2"], ["h10", 42, "Example 6"]],
    "Angled launch from a height": [["h10", 28, "Example 3"], ["h10", 48, "Example 9"], ["h10", 50, "Example 10"]],
    "Work backward: launch speed for a target": [["h10", 52, "Example 11"], ["h10", 34, "Example 5"]],
    "Work backward from the top": [["h10", 46, "Example 8"]],
    "Balanced forces: the normal force": [["h31", 19, "A plant on a shelf"], ["h31", 31, "Pushing down on a handle"], ["h31", 33, "A book pressed against a wall"]],
    "Newton's third law pairs": [["h34", 5, "Finding force pairs"], ["h34", 21, "What, if anything, is wrong?"]],
    "Balanced forces: pulling at constant speed": [["h31", 20, "A sled pulled at an angle"], ["h32", 23, "Dragging a bag at a steady speed"]],
    "Second law: pulling across a level floor": [["h32", 8, "Pulling a sled from rest"], ["h32", 22, "Pushing a box from rest"]],
    "Second law: pulling at an angle": [["h32", 8, "Pulling a sled from rest"], ["h32", 15, "Pulling a box at an angle"]],
    "Second law: pushing at an angle": [["h31", 31, "Pushing down on a handle"], ["h32", 15, "Pulling a box at an angle"]],
    "Second law: the elevator scale": [["h32", 7, "A crate on a crane"], ["h32", 25, "A scale in an elevator"], ["h32", 26, "An elevator from a v–t graph"]],
    "Ramps: sliding down with no friction": [["h33", 4, "Sledding down a hill"], ["h33", 10, "Sliding down any ramp"]],
    "Ramps: sliding down with friction": [["h33", 4, "Sledding down a hill"], ["h33", 10, "Sliding down any ramp"]],
    "Ramps: sliding up to a stop": [["h33", 7, "Shoving a box up a rough ramp"]],
    "Connected objects: cart and hanging mass": [["h34", 13, "A cart pulled by a hanging mass"], ["h34", 30, "A pulley on a rough table"]],
    "Connected objects: ramp and hanging mass": [["h34", 16, "A block pulled up a ramp"]],
    "Connected objects: rough table, static then kinetic": [["h34", 30, "A pulley on a rough table"]],
    "Connected objects: two blocks and a hanging mass": [["h34", 24, "Pulling two crates"], ["h34", 30, "A pulley on a rough table"]],
    "Connected objects: stacked blocks": [["h34", 9, "Pushing two boxes"]],
    "Connected objects: two sleds pulled up a hill": [["h34", 24, "Pulling two crates"], ["h34", 33, "Pushing two boxes up a ramp"]],
  });
  const G = Object.assign(U12("g"), {
    "Adding several displacements": [["g2vec", 28, "Example 3"], ["g2vec", 22, "Example 1"]],
    "Horizontal launch: time and distance": [["g2hor", 10, "Example 1"], ["g2hor", 28, "Example 4"], ["g2hor", 32, "Example 6"]],
    "Marble off the table: predict the landing spot": [["g2hor", 10, "Example 1"], ["g2hor", 28, "Example 4"]],
    "Horizontal launch: calculate the launch speed": [["g2hor", 30, "Example 5"]],
    "Horizontal launch: how high was it?": [["g2hor", 34, "Example 7"]],
    "Velocity at impact": [["g2hor", 19, "Example 3"], ["g2hor", 36, "Example 8"]],
    "Split and symmetry": [["g2ang", 33, "Example 4"], ["g2ang", 20, "Concept check"]],
    "Angled launch on level ground": [["g2ang", 11, "Example 1"], ["g2ang", 15, "Example 2"], ["g2ang", 37, "Example 6"]],
    "Balanced forces: the normal force": [["g31", 19, "A plant on a shelf"], ["g31", 29, "Pushing down on a handle"]],
    "Newton's third law pairs": [["g34", 5, "Finding force pairs"], ["g34", 11, "What, if anything, is wrong?"]],
    "Balanced forces: pulling at constant speed": [["g31", 20, "A sled pulled at an angle"], ["g32", 23, "Dragging a bag at a steady speed"]],
    "Second law: pulling across a level floor": [["g32", 8, "Pulling a sled from rest"], ["g32", 20, "Pushing a box from rest"]],
    "Second law: the elevator scale": [["g32", 7, "A crate on a crane"], ["g32", 25, "A scale in an elevator"]],
    "Ramps: sliding down with no friction": [["g33", 4, "A wagon rolls down a ramp"], ["g33", 7, "Ranking ramps"]],
  });
  // Section labels for each deck, for the chip text ("3.1 slide 19").
  SITE.examples = { honors: H, general: G };
})();
