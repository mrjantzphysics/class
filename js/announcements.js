// Announcements shown at the top of each class page. Newest first.
// { date: "2026-12-07", text: "..." }. Entries older than 14 days hide themselves.
// The NEW tag shows for 3 days after the date. until: "YYYY-MM-DD" hides it after that day; items: [..] = bullet list.
// Links: [label](#hash) or [label](files/...).
SITE.announcements = {
  honors: [
  ],
  general: [
    { date: "2026-12-10", until: "2026-12-11", text: "Unit 3 test tomorrow (Friday 12/11). To study tonight:", items: [
      "[Unit 3 Extended Response](#general-prep): two of each extended response problem type on the test.",
      "[Unit 3 Multiple Choice Practice](#general-midterm-test-u3): multiple choice questions like the ones on the test.",
      "[Unit 3 Review Guide Full Solutions](files/general/unit3/Unit3_Review_Guide_Key.pdf)",
    ] },
  ],
  apc: [],
  // links: [[text, href]] shown after the text (Riley 12-10).
  ps: [
    { date: "2026-12-14", text: "Today (Monday 12/14) is midterm review day 3: take the Practice Midterm (100 questions, like the real midterm). Use your periodic table and flag anything you want to come back to. Your answers save on your Chromebook as you go, so if you don't finish, open the Practice Midterm again on the same Chromebook and pick up where you left off. Press Submit when you're done to see your score for each unit. Tomorrow (Tuesday 12/15): unit stations. The midterm is Thursday 12/17.",
      links: [["Practice Midterm (100 questions)", "#ps-midterm-test"], ["Midterm Study Guide (PDF)", "https://drive.google.com/file/d/1N3tm2_gb_GsWhFw0xiFjKBKvqeJ7KLRF/view?usp=sharing"]] },
    { date: "2026-12-11", until: "2026-12-11", text: "Today (Friday 12/11) is midterm review day 2: Midterm Showdown. Teams answer questions from all six units on whiteboards. Keep your study guide out to check anything you miss. The midterm is Thursday 12/17. To keep studying at home, try the Practice Midterm.",
      links: [["Practice Midterm (100 questions)", "#ps-midterm-test"], ["Midterm Study Guide (PDF)", "https://drive.google.com/file/d/1N3tm2_gb_GsWhFw0xiFjKBKvqeJ7KLRF/view?usp=sharing"]] },
    { date: "2026-12-10", until: "2026-12-10", text: "Today (Thursday 12/10) is midterm review day 1. 1) Take the Midterm Review Quiz and answer every question, then press Submit. 2) Copy your results onto your Midterm Review Results and Study Plan sheet. 3) Spend the rest of class on your weakest units in the study guide. Your results list the pages to use. The midterm is Thursday 12/17.",
      links: [["Midterm Review Quiz", "#ps-midterm-quiz"], ["Results and Study Plan sheet (PDF)", "https://drive.google.com/file/d/1GrP_1dlWIK6F-KY3JHAOoHuwKIp8jAXO/view?usp=sharing"], ["Midterm Study Guide (PDF)", "https://drive.google.com/file/d/1N3tm2_gb_GsWhFw0xiFjKBKvqeJ7KLRF/view?usp=sharing"]] },
  ],
};
