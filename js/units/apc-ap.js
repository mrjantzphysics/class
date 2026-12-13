// AP Physics C: Mechanics exam prep page (#apc-ap), linked in the AP C top bar as "AP Exam".
// Exam facts are from the 2026 CED (pp. 164–169; the timing is the May 2027 update) and AP Central.
// Practice links are built from each live unit's Review row in app.js (apPrepView), so a new unit appears on its own.
// Never link quizzes, tests, keys for them, teacher material or secure AP practice exams here.
window.APC_AP = {
  date: "2027-05-03",
  when: "Monday, May 3, 2027 at 8:00 AM",
  session: "Saturday, May 1, 9–11 AM at school: AP review session",
  format: [
    ["Section I: Multiple choice", "42 questions", "85 minutes", "50%"],
    ["Section II: Free response", "4 questions", "95 minutes", "50%"],
  ],
  formatNotes: [
    "The exam is about 3 hours. You answer the multiple-choice questions in the Bluebook app and write your free-response answers by hand in a paper booklet.",
    "A calculator is allowed on both sections, and you get the AP equation sheet for the whole exam.",
  ],
  frq: [
    ["1", "Mathematical Routines (MR)", "10", "20–25 min", "Derive expressions and calculate values, often with a free-body diagram or a sketched graph along the way."],
    ["2", "Translation Between Representations (TBR)", "12", "25–30 min", "Draw a diagram, derive an equation and sketch a graph for one situation, then show whether they agree or use them to predict."],
    ["3", "Experimental Design and Analysis (LAB)", "10", "25–30 min", "Design a procedure you could do in our lab, then plot given data and use the slope or intercept to answer a question."],
    ["4", "Qualitative/Quantitative Translation (QQT)", "8", "15–20 min", "Make and justify a claim in words, derive an equation, then show the two agree or make a prediction."],
  ],
  weights: [
    ["1", "Kinematics", "10–15%"], ["2", "Force and Translational Dynamics", "20–25%"], ["3", "Work, Energy, and Power", "15–25%"],
    ["4", "Linear Momentum", "10–20%"], ["5", "Torque and Rotational Dynamics", "10–15%"],
    ["6", "Energy and Momentum of Rotating Systems", "10–15%"], ["7", "Oscillations", "10–15%"],
  ],
  verbs: [
    ["Calculate", "Show the math to a final answer, with numbers substituted and units."],
    ["Derive", "Start from a basic law or definition and show the steps to the expression."],
    ["Determine", "Reach an answer by reasoning or by calculating."],
    ["Justify", "Explain in words why your claim is true, using physics principles, not only math."],
    ["Compare", "Say how two quantities or situations are alike or different."],
    ["Describe", "Give the important features."],
    ["Estimate", "Roughly calculate or judge a value or sign. Steps are not required."],
    ["Indicate", "Give the answer only, no explanation."],
    ["Rank", "Put quantities in order, usually by size."],
    ["Draw / Sketch", "Make a diagram or graph that shows the relationships. Shape and key features matter."],
    ["Plot / Label", "Put data points on a graph with a scale and units; label axes, units or parts."],
    ["Verify", "Show the conditions for a law or test are met, or confirm a result with data."],
  ],
  review: "We spend the last two weeks of April reviewing in class: a diagnostic to find what to focus on, a review of every unit, then multiple-choice and free-response practice by question type. The Calendar has the day-by-day plan.",
  steps: [
    "Start now: when you finish each unit's Problem Set, check it with the Answers, then fix what you missed with the Full Solutions.",
    "Use the AP equation sheet on all your practice, so you know where everything is on exam day.",
    "Do past AP free-response questions under time. Aim for the suggested times above.",
    "In April, use the diagnostic to pick the units to review first, and redo those units' problem sets.",
    "Practice every question type, especially the LAB question (designing a procedure and linearizing data).",
  ],
  links: [
    { url: "https://apstudents.collegeboard.org/courses/ap-physics-c-mechanics", title: "AP Physics C: Mechanics for students (College Board)" },
    { url: "https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics/exam/past-exam-questions", title: "Past exam questions and scoring guidelines (College Board)" },
  ],
};
