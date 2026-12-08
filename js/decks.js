// Slide decks: id -> PDF under files/ (Riley 12-07: students get the PDF link, no built-in viewer).
// Add a deck: copy its PDF into files/<class>/unitN/ and add a line here, then set deck: "<id>" on the section.
// Old Unit 2 ids (h01-h06, g01-g11 except g09) point at the restyled decks until js/examples.js is re-mapped.
window.DECKS = {
 "h01": {
  "pdf": "honors/unit2/Sections_2.1-2.4_Vectors_and_Components_Honors.pdf"
 },
 "h02": {
  "pdf": "honors/unit2/Sections_2.1-2.4_Vectors_and_Components_Honors.pdf"
 },
 "h03": {
  "pdf": "honors/unit2/Sections_2.1-2.4_Vectors_and_Components_Honors.pdf"
 },
 "h04": {
  "pdf": "honors/unit2/Sections_2.1-2.4_Vectors_and_Components_Honors.pdf"
 },
 "h05": {
  "pdf": "honors/unit2/Sections_2.5-2.6_Relative_Velocity_Honors.pdf"
 },
 "h06": {
  "pdf": "honors/unit2/Sections_2.5-2.6_Relative_Velocity_Honors.pdf"
 },
 "h10": {
  "pdf": "honors/unit2/Sections_2.10-2.12_Angled_Launches_Honors.pdf"
 },
 "h13": {
  "pdf": "honors/unit2/13_Review_and_Reassessment_Workshop.pdf"
 },
 "h14": {
  "pdf": "honors/unit2/14_Projectile_Launch_Project_Kickoff.pdf"
 },
 "g01": {
  "pdf": "general/unit2/Sections_2.1-2.4_Vectors_and_Components_General.pdf"
 },
 "g02": {
  "pdf": "general/unit2/Sections_2.1-2.4_Vectors_and_Components_General.pdf"
 },
 "g03": {
  "pdf": "general/unit2/Sections_2.1-2.4_Vectors_and_Components_General.pdf"
 },
 "g04": {
  "pdf": "general/unit2/Sections_2.1-2.4_Vectors_and_Components_General.pdf"
 },
 "g05": {
  "pdf": "general/unit2/Section_2.5_Relative_Velocity_General.pdf"
 },
 "g06": {
  "pdf": "general/unit2/Sections_2.6-2.8_Horizontal_Launches_General.pdf"
 },
 "g07": {
  "pdf": "general/unit2/Sections_2.6-2.8_Horizontal_Launches_General.pdf"
 },
 "g08": {
  "pdf": "general/unit2/Sections_2.6-2.8_Horizontal_Launches_General.pdf"
 },
 "g09": {
  "pdf": "general/unit2/09_Section_2.9_Marble_off_the_Table_Lab.pdf"
 },
 "g10": {
  "pdf": "general/unit2/Sections_2.10-2.11_Angled_Launches_General.pdf"
 },
 "g11": {
  "pdf": "general/unit2/Sections_2.10-2.11_Angled_Launches_General.pdf"
 },
 "g12": {
  "pdf": "general/unit2/12_Unit_2_Review.pdf"
 },
 "g13": {
  "pdf": "general/unit2/13_Projectile_Launch_Project_Kickoff.pdf"
 },
 "h79": {
  "pdf": "honors/unit2/Sections_2.7-2.9_Horizontal_Launches_Honors.pdf"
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
 },
 "h0eq": {
  "pdf": "honors/unit0/Unit_0_Solving_Equations_Honors.pdf"
 },
 "h0trig": {
  "pdf": "honors/unit0/Unit_0_Right_Triangle_Trig_Honors.pdf"
 },
 "h0graph": {
  "pdf": "honors/unit0/Unit_0_Graphs_and_Desmos_Honors.pdf"
 },
 "g0units": {
  "pdf": "general/unit0/Unit_0_Units_and_Sig_Figs_General.pdf"
 },
 "g0eq": {
  "pdf": "general/unit0/Unit_0_Solving_Equations_General.pdf"
 },
 "g0trig": {
  "pdf": "general/unit0/Unit_0_Right_Triangle_Trig_General.pdf"
 },
 "g0graph": {
  "pdf": "general/unit0/Unit_0_Graphs_and_Desmos_General.pdf"
 },
 "h1motion": {
  "pdf": "honors/unit1/Unit1_Describing_Motion_Honors.pdf"
 },
 "h1eqs": {
  "pdf": "honors/unit1/Unit1_Kinematic_Equations_Honors.pdf"
 },
 "h1graphs": {
  "pdf": "honors/unit1/Unit1_Motion_Graphs_Honors.pdf"
 },
 "h1ff": {
  "pdf": "honors/unit1/Unit1_Free_Fall_Honors.pdf"
 },
 "g1motion": {
  "pdf": "general/unit1/Unit1_Describing_Motion_General.pdf"
 },
 "g1eqs": {
  "pdf": "general/unit1/Unit1_Kinematic_Equations_General.pdf"
 },
 "g1graphs": {
  "pdf": "general/unit1/Unit1_Motion_Graphs_General.pdf"
 },
 "g1ff": {
  "pdf": "general/unit1/Unit1_Free_Fall_General.pdf"
 },
 "h2vec": {
  "pdf": "honors/unit2/Sections_2.1-2.4_Vectors_and_Components_Honors.pdf"
 },
 "h2rel": {
  "pdf": "honors/unit2/Sections_2.5-2.6_Relative_Velocity_Honors.pdf"
 },
 "g2vec": {
  "pdf": "general/unit2/Sections_2.1-2.4_Vectors_and_Components_General.pdf"
 },
 "g2rel": {
  "pdf": "general/unit2/Section_2.5_Relative_Velocity_General.pdf"
 },
 "g2hor": {
  "pdf": "general/unit2/Sections_2.6-2.8_Horizontal_Launches_General.pdf"
 },
 "g2ang": {
  "pdf": "general/unit2/Sections_2.10-2.11_Angled_Launches_General.pdf"
 }
};
window.deckHref = id => DECKS[id] ? "files/" + DECKS[id].pdf : null;
