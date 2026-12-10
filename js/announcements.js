// Announcements shown at the top of each class page. Newest first.
// { date: "2026-12-07", text: "..." }. Entries older than 14 days hide themselves.
// The NEW tag shows for 3 days after the date. until: "YYYY-MM-DD" hides it after that day; items: [..] = bullet list.
// Links: [label](#hash) or [label](files/...).
SITE.announcements = {
  honors: [
    { date: "2026-12-10", until: "2026-12-11", text: "Unit 3 test tomorrow (Friday 12/11). To study tonight:", items: [
      "[Unit 3 Test Prep](#honors-prep): extended response problems like the ones on the test.",
      "[Unit 3 Multiple Choice Practice](#honors-midterm-test-u3): multiple choice questions like the ones on the test.",
      "Full Solutions: [Unit 3 Review Guide](files/honors/unit3/Unit3_Review_Guide_Key.pdf) · [Ramp worked examples](files/honors/unit3/Ramp_Worked_Examples_Key.pdf)",
    ] },
  ],
  general: [
    { date: "2026-12-10", until: "2026-12-11", text: "Unit 3 test tomorrow (Friday 12/11). To study tonight:", items: [
      "[Unit 3 Test Prep](#general-prep): extended response problems like the ones on the test.",
      "[Unit 3 Multiple Choice Practice](#general-midterm-test-u3): multiple choice questions like the ones on the test.",
      "Full Solutions: [Unit 3 Review Guide](files/general/unit3/Unit3_Review_Guide_Key.pdf) · [Ramp worked examples](files/general/unit3/Ramp_Worked_Examples_Key.pdf)",
    ] },
  ],
  apc: [],
  // links: [[text, href]] shown after the text (Riley 12-10).
  ps: [
    { date: "2026-12-10", text: "Today (Thursday 12/10) is midterm review day 1. 1) Take the Midterm Review Quiz and answer every question, then press Submit. 2) Copy your results onto your Midterm Review Results and Study Plan sheet. 3) Spend the rest of class on your weakest units in the study guide. Your results list the pages to use. The midterm is Thursday 12/17.",
      links: [["Midterm Review Quiz", "#ps-midterm-quiz"], ["Results and Study Plan sheet (PDF)", "https://drive.google.com/file/d/1GrP_1dlWIK6F-KY3JHAOoHuwKIp8jAXO/view?usp=sharing"], ["Midterm Study Guide (PDF)", "https://drive.google.com/file/d/1N3tm2_gb_GsWhFw0xiFjKBKvqeJ7KLRF/view?usp=sharing"]] },
  ],
};
