// Worked examples in the slides that match each online practice problem (Riley 12-08:
// "telling them which examples in the notes help with that specific one").
// SITE.examples[class][problem title] = [[deck id, slide number, name], ...]. Slide = PDF page.
// The "Need help?" row on a practice page links each one to that page of the deck PDF.
window.SITE = window.SITE || {};
(function () {
  const U2 = (d1, d3, d4, d5) => ({
    "Scalar or vector?": [[d1, 11, "Vocabulary sort"], [d1, 29, "Model problem"]],
    "Two perpendicular moves": [[d1.replace("01", "02"), 14, "Worked example"], [d1.replace("01", "02"), 24, "Model problem"]],
    "Resolve a velocity": [[d3, 10, "Worked example 1"], [d3, 24, "Model problem"]],
    "Resolve a displacement": [[d3, 12, "Worked example 2"], [d3, 14, "Worked example 3"]],
    "Resolve a velocity aimed below the horizontal": [[d3, 10, "Worked example 1"], [d3, 11, "Signs from the direction"]],
    "Crossing a river": [[d5, 10, "Worked example 1"], [d5, 11, "Worked example 1, part 2"]],
    "Plane in a crosswind": [[d5, 15, "Worked example 2"]],
    "How fast is the current": [[d5, 10, "Worked example 1"], [d5, 11, "Worked example 1, part 2"]],
  });
  const H = Object.assign(U2("h01", "h03", "h04", "h05"), {
    "Put the parts back together": [["h03", 16, "Going backward"], ["h03", 22, "Practice 2 solution"]],
    "Add two vectors with components": [["h04", 11, "Worked example 1"], ["h04", 15, "Worked example 2"], ["h04", 26, "Model problem"]],
    "Land directly across": [["h06", 8, "Worked example 1"], ["h06", 27, "Model problem"]],
    "Fly due north in a crosswind": [["h06", 18, "Worked example 3"]],
    "Horizontal launch": [["h79", 11, "Example 1"], ["h79", 25, "Example 5"], ["h79", 29, "Example 7"]],
    "Horizontal launch: calculate the launch speed": [["h79", 27, "Example 6"], ["h79", 15, "Example 3"]],
    "Horizontal launch: how high was it?": [["h79", 31, "Example 8"], ["h79", 37, "Example 11"]],
    "Velocity at impact": [["h79", 18, "Example 4"], ["h79", 33, "Example 9"]],
    "Angled launch on level ground": [["h10", 11, "Example 1"]],
    "Angled launch from a height": [["h10", 25, "Example 2"], ["h10", 30, "Example 3"], ["h10", 34, "Example 4"]],
    "Work backward: launch speed for a target": [["h10", 44, "Example 5"], ["h10", 48, "Example 7"]],
    "Work backward from the top": [["h10", 46, "Example 6"]],
    "Balanced forces: the normal force": [["h31", 19, "A plant on a shelf"], ["h31", 31, "Pushing down on a handle"], ["h31", 33, "A book pressed against a wall"]],
    "Newton's third law pairs": [["h33", 9, "Finding force pairs"], ["h33", 26, "What, if anything, is wrong?"]],
    "Balanced forces: pulling at constant speed": [["h31", 20, "A sled pulled at an angle"], ["h32", 23, "Dragging a bag at a steady speed"]],
    "Second law: pulling across a level floor": [["h32", 8, "Pulling a sled from rest"], ["h32", 22, "Pushing a box from rest"]],
    "Second law: pulling at an angle": [["h32", 8, "Pulling a sled from rest"], ["h32", 15, "Pulling a box at an angle"]],
    "Second law: pushing at an angle": [["h31", 31, "Pushing down on a handle"], ["h32", 15, "Pulling a box at an angle"]],
    "Second law: the elevator scale": [["h32", 7, "A crate on a crane"], ["h32", 25, "A scale in an elevator"], ["h32", 26, "An elevator from a v–t graph"]],
    "Ramps: sliding down with no friction": [["h33", 4, "Sledding down a hill"], ["h33", 32, "Sliding down any ramp"]],
    "Ramps: sliding down with friction": [["h33", 4, "Sledding down a hill"], ["h33", 32, "Sliding down any ramp"]],
    "Ramps: sliding up to a stop": [["h33", 29, "Shoving a box up a rough ramp"]],
    "Connected objects: cart and hanging mass": [["h33", 17, "A cart pulled by a hanging mass"], ["h33", 40, "A pulley on a rough table"]],
  });
  const G = Object.assign(U2("g01", "g03", "g04", "g05"), {
    "Put the parts back together": [["g04", 11, "Worked example 1"], ["g04", 14, "Worked example 2"]],
    "Resultant of several moves": [["g04", 10, "Worked example 1"], ["g04", 13, "Worked example 2"], ["g04", 23, "Model problem"]],
    "Horizontal launch": [["g06", 10, "Worked example"], ["g06", 21, "Model problem"], ["g09", 18, "Model problem"]],
    "Horizontal launch: calculate the launch speed": [["g07", 7, "Worked example 1"], ["g07", 20, "Model problem"]],
    "Horizontal launch: how high was it?": [["g07", 10, "Worked example 2"]],
    "Velocity at impact": [["g08", 11, "Worked example"], ["g08", 24, "Model problem"]],
    "Split and symmetry": [["g10", 10, "Worked example"], ["g10", 22, "Model problem"]],
    "Angled launch on level ground": [["g11", 15, "Practice 1 solution"], ["g11", 20, "Model problem"]],
    "Balanced forces: the normal force": [["g31", 19, "A plant on a shelf"], ["g31", 29, "Pushing down on a handle"]],
    "Newton's third law pairs": [["g33", 9, "Finding force pairs"], ["g33", 16, "What, if anything, is wrong?"]],
    "Balanced forces: pulling at constant speed": [["g31", 20, "A sled pulled at an angle"], ["g32", 23, "Dragging a bag at a steady speed"]],
    "Second law: pulling across a level floor": [["g32", 8, "Pulling a sled from rest"], ["g32", 20, "Pushing a box from rest"]],
    "Second law: the elevator scale": [["g32", 7, "A crate on a crane"], ["g32", 25, "A scale in an elevator"]],
    "Ramps: sliding down with no friction": [["g33", 4, "A wagon rolls down a ramp"], ["g33", 17, "Ranking ramps"]],
  });
  // Section labels for each deck, for the chip text ("3.1 slide 19").
  SITE.examples = { honors: H, general: G };
})();
