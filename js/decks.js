// Slide decks: id -> PDF under files/ (Riley 12-07: students get the PDF link, no built-in viewer).
// Add a deck: copy its PDF into files/<class>/unitN/ and add a line here, then set deck: "<id>" on the section.
window.DECKS = {
 "h01": {
  "pdf": "honors/unit2/01_Section_2.1_Launch_Dropped_vs_Launched.pdf"
 },
 "h02": {
  "pdf": "honors/unit2/02_Section_2.2_Drawing_and_Adding_Vectors.pdf"
 },
 "h03": {
  "pdf": "honors/unit2/03_Section_2.3_Resolving_Vectors_into_Components.pdf"
 },
 "h04": {
  "pdf": "honors/unit2/04_Section_2.4_Adding_Vectors_with_Components.pdf"
 },
 "h05": {
  "pdf": "honors/unit2/05_Section_2.5_Relative_Velocity_Boats_and_Rivers.pdf"
 },
 "h06": {
  "pdf": "honors/unit2/06_Section_2.6_Relative_Velocity_with_Angles.pdf"
 },
 "h10": {
  "pdf": "honors/unit2/10_Section_2.10-2.12_Angled_Launches_DRAFT.pdf"
 },
 "h13": {
  "pdf": "honors/unit2/13_Review_and_Reassessment_Workshop.pdf"
 },
 "h14": {
  "pdf": "honors/unit2/14_Projectile_Launch_Project_Kickoff.pdf"
 },
 "g01": {
  "pdf": "general/unit2/01_Section_2.1_Launch_Dropped_vs_Launched.pdf"
 },
 "g02": {
  "pdf": "general/unit2/02_Section_2.2_Drawing_and_Adding_Vectors.pdf"
 },
 "g03": {
  "pdf": "general/unit2/03_Section_2.3_Resolving_Vectors_into_Components.pdf"
 },
 "g04": {
  "pdf": "general/unit2/04_Section_2.4_Resultants_from_Components.pdf"
 },
 "g05": {
  "pdf": "general/unit2/05_Section_2.5_Relative_Velocity_Boats_and_Rivers.pdf"
 },
 "g06": {
  "pdf": "general/unit2/06_Section_2.6_Horizontal_Launches_x_and_y_Columns.pdf"
 },
 "g07": {
  "pdf": "general/unit2/07_Section_2.7_Horizontal_Launch_Practice.pdf"
 },
 "g08": {
  "pdf": "general/unit2/08_Section_2.8_Velocity_During_Flight.pdf"
 },
 "g09": {
  "pdf": "general/unit2/09_Section_2.9_Marble_off_the_Table_Lab.pdf"
 },
 "g10": {
  "pdf": "general/unit2/10_Section_2.10_Angled_Launches_Split_and_Symmetry.pdf"
 },
 "g11": {
  "pdf": "general/unit2/11_Section_2.11_Level_Ground_Launches_with_Desmos.pdf"
 },
 "g12": {
  "pdf": "general/unit2/12_Unit_2_Review.pdf"
 },
 "g13": {
  "pdf": "general/unit2/13_Projectile_Launch_Project_Kickoff.pdf"
 },
 "h79": {
  "pdf": "honors/2.7-2.9_Horizontal_Launches_Slides.pdf"
 },
 "h31": {
  "pdf": "honors/unit3/3.1_Slides.pdf"
 },
 "g31": {
  "pdf": "general/unit3/3.1_Slides.pdf"
 },
 "h32": {
  "pdf": "honors/unit3/3.2_Slides.pdf"
 },
 "g32": {
  "pdf": "general/unit3/3.2_Slides.pdf"
 },
 "h33": {
  "pdf": "honors/unit3/3.3_Slides.pdf"
 },
 "h34": {
  "pdf": "honors/unit3/3.4_Slides.pdf"
 },
 "g33": {
  "pdf": "general/unit3/3.3_Slides.pdf"
 },
 "g34": {
  "pdf": "general/unit3/3.4_Slides.pdf"
 },
 "hb1": {
  "pdf": "honors/unit3/3.1-3.2_Board_Examples.pdf"
 }
};
window.deckHref = id => DECKS[id] ? "files/" + DECKS[id].pdf : null;
