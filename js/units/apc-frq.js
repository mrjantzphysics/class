// Past AP FRQ index (#apc-frq). Riley 12-13: "convert the FRQs I uploaded into an index on the website with access to each of them."
// Rows from Riley's "work energy power old ap questions" packet (1973-2011): one question PDF + one Full Solutions PDF each,
// in Drive Unit 3 2026 > Practice & Homework > "Past AP FRQs (Work and Energy, 1973-2011)" (1qznzqDcGVqwPeqn1KpjSuW_UWL4fAKxQ, domain-shared).
// Recent College Board rows link the public exam PDF; their scoring guidelines are on the College Board past-exam page.
// Fields: year, q (question number), set (2023/2024 only), about, topics (filter tags), needs (content we haven't covered yet), url, key, type, parts.
(function () {
const D = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
const P = (year, q, about, topics, needs, qid, kid) => ({ year, q, about, topics, needs, url: D(qid), key: D(kid) });
const CBP = "https://apcentral.collegeboard.org/media/pdf/";
const C = (year, set, q, type, file, about, topics, needs, parts) => ({ year, set, q, type, about, topics, needs, parts, url: (/^https/.test(file) ? "" : CBP) + file, cb: true });
window.APC_FRQ.index = [
  C(2026, 0, 3, "LAB", "ap26-frq-physics-c-mech.pdf", "Spring-launched block: find μk, then k from a graph of h vs. s²", ["Lab and data", "Variable forces and springs", "Friction", "Conservation of energy"], [], ""),
  C(2025, 0, 3, "LAB", "ap25-frq-physics-c-mech.pdf", "Block launched from a pendulum box: find g, then μk from a linearized graph", ["Lab and data", "Conservation of energy", "Friction"], [], ""),
  C(2025, 0, 2, "MR", "ap25-frq-physics-c-mech.pdf", "Block between two springs: energy bar chart, speed at a later position", ["Variable forces and springs", "Conservation of energy"], ["Oscillations (Unit 7)"], "parts A–B"),
  C(2024, 1, 1, "MR", "ap24-frq-physics-c-mech-set-1.pdf", "Spring launches a block across a rough region into a hanging block", ["Variable forces and springs", "Friction", "Work–energy theorem"], ["Momentum (Unit 4)", "Oscillations (Unit 7)"], "parts (a)(i) and (b)"),
  C(2024, 2, 1, "MR", "ap24-frq-physics-c-mech-set-2.pdf", "Block slides down a rough ramp, sticks to a second block, compresses a spring", ["Friction", "Conservation of energy"], ["Momentum (Unit 4)", "Oscillations (Unit 7)"], "part (a)(i)"),
  C(2023, 1, 1, "MR", "ap23-frq-physics-c-mechanics-set-1.pdf", "Linear vs. nonlinear spring (F = C√x) launching a block up a ramp", ["Variable forces and springs", "Work", "Conservation of energy", "Forces (Unit 2)"], ["Momentum (Unit 4)"], "parts (a), (b) and (d)"),
  C(2017, 0, 2, "", "https://secure-media.collegeboard.org/ap/pdf/ap-physics-c-mech-frq-2017.pdf", "Block slides down an incline onto a spring; then a drag force bv²", ["Conservation of energy", "Variable forces and springs", "Drag forces (Unit 2)"], ["Oscillations (Unit 7)"], "parts (a)–(b) and (d)–(e)"),
  P(1973, 1, "Small block pulled across a larger block; energy lost to friction", ["Friction", "Forces (Unit 2)"], [], "13DkMaUGUfYAibj0wsUAhIxOZ4Fjgci3s", "16ITcjixN7-198chILltUnfPAXTCfh4If"),
  P(1973, 2, "Bullet stopping in a wall: constant vs. increasing force", ["Work–energy theorem", "Kinematics (Unit 1)"], [], "1ttKYpwOqwvHUuR7LnvbAvybrm11CsLie", "1C71uUROWAJ2CGzqRwtzvnF07QFnkXv10"),
  P(1975, 3, "Lifting a hanging chain: ΔU, F(y), work by integration", ["Variable forces and springs", "Potential energy"], [], "1uDw0Q2U1dATCd-eulDYB4MBIyAG2Ha0X", "1yfLBiMWuIIqFpVDwP0d3Cu66uIP690Vh"),
  P(1981, 2, "Child jumps off a moving swing", ["Conservation of energy"], ["Momentum (Unit 4)"], "1VFR0ElVQIwmqvDAJAT6-TzJdsaVK1s84", "1hp3gowjaZQorTcYKGfSqlo9tFv9NGBMi"),
  P(1982, 1, "Block slides down a 30° incline into a spring", ["Variable forces and springs", "Conservation of energy"], [], "1_fvkWAnjiGL-ytpRSr-uhvfN1rphpU4b", "1jb1ZYRYdtRhwWofGLBff0yrMYeDJ-sI2"),
  P(1982, 2, "Braking car with v(t) given: rate of change of kinetic energy", ["Power", "Kinematics (Unit 1)"], [], "1CoK2ZZzlGpn4F2cngvByfU6e4-Vw84ge", "1HKEFCX6d-irkEFvlCMJ26o0-Bq6jka7z"),
  P(1983, 3, "Particle slides off the top of a frictionless sphere", ["Conservation of energy"], ["Circular motion"], "1rPHGV2xHgr3Ota7C_7tPEVAy0JOdof6w", "1i8gV7wwPVZohC6vYyM3k-N85WyuF782j"),
  P(1985, 2, "Tilting box: μs, mechanical energy lost, μk with a spring", ["Friction", "Variable forces and springs", "Conservation of energy"], [], "1W9ArUlgk0WymTW5LqtzwHHFKZep9dwNl", "1Xabn8I44P9iKw9-kdOcDyADWTCe0AnwQ"),
  P(1986, 1, "Person on a platform pulls themselves up with a rope; power", ["Forces (Unit 2)", "Power"], [], "1u-OjwqRH72QgKrfA5gxxW76bNBCog75c", "1zuqX4IdGfWBBR2Blz4Hf1LNa1aUuh4gj"),
  P(1986, 3, "Spring with F = −kx³: potential energy, maximum speed", ["Variable forces and springs", "Potential energy", "Conservation of energy"], [], "12IjGGxPMAZcKGl_rv9UEge9SeI2dD-4Z", "1VGot7ZYy9ubSvijqiSKTHbdws6-uqq4H"),
  P(1987, 1, "Adult holds a swing at an angle, then releases it", ["Forces (Unit 2)", "Conservation of energy"], ["Circular motion"], "1_xkr46aNNKXqG2u-6OWH3u7yJYrpHuCt", "1p5mPqog3VN7w2qrhLh35i4oqcfvmQh5Q"),
  P(1987, 2, "U(x) graph: equilibrium points, kinetic energy, turning points, sketch F(x)", ["Energy graphs"], [], "16QkHbtjJN-2eOVvb9eLEgfIU-tu7IdgS", "1RmBkj0aVKQ6UlueuTk_7-29XGuNkqmeb"),
  P(1988, 2, "Object stopped by two nested springs; F vs. x graph", ["Variable forces and springs", "Work–energy theorem"], [], "1R3WMwbGa9RGsKyxcSm_RpWa-tEHqoi2A", "1jkH9uVUJ4FesGb6oxWQRmuU0VfOq5XGv"),
  P(1989, 1, "Block on a loop-the-loop track; work done by friction", ["Conservation of energy", "Friction", "Forces (Unit 2)"], ["Circular motion"], "1E4RTsQWNZ0BZzgRLRq2w7uqKdHBnlJj0", "1Q1KiFPyftBw5qq531yqCl8af98HV05PW"),
  P(1995, 2, "U(r) = a(r/b + b/r): minimum, force, turning points", ["Energy graphs", "Potential energy"], [], "1bDM_gkw_Ssbww0UMgV9stISi0jGmpmhG", "1FHyV02o5p07JMG_pmsltPZ6YYoYeWLDE"),
  P(1997, 1, "Nonlinear spring F = A√x: graphs, work integral, launch off a counter", ["Variable forces and springs", "Lab and data", "Kinematics (Unit 1)"], [], "1h09GFIuQtQQ73GICBrLoA--9UJcSt3At", "12KVudPR87pxNUecbN2-t5MZVmAjhOsXW"),
  P(2000, 2, "Ball falling with drag; energy dissipated", ["Drag forces (Unit 2)", "Conservation of energy"], [], "1rS4HOE7r62tgy7GhrjltNA78Z9ayExZF", "1lpdeq_eQyJByvwEi1S9mi5BAIDAtq8aK"),
  P(2002, 3, "U(x) = 4/(2 + x): sketch, force, speed; design an air-track test", ["Energy graphs", "Lab and data"], [], "1rGqmKrVBE78nPZyC8SpScjzeknIynN5J", "1j_VwaEnQGSqQR6QKPcGigI9gid5Ajlsj"),
  P(2003, 1, "Box with x(t) given: K(t), F(t), P(t), net work", ["Power", "Work–energy theorem", "Kinematics (Unit 1)"], [], "1JUXGqtup87iyuPdKOlpAGRomDk1Ajb8P", "1nZn9aWkmvw4CZ1o6iiyCbo5tj06IWAk1"),
  P(2006, 2, "Nonlinear spring F = Ax²: linearize data, work, cart speed", ["Variable forces and springs", "Lab and data"], [], "1cLZcK6vumYaosP6y372Hc4WDlKeQgMpO", "17Obr7-zAr6RvAQI5hg6E4SxzxF_fR0qr"),
  P(2007, 3, "Spring and glider on an air track: v² vs. x²; tilted track", ["Conservation of energy", "Variable forces and springs", "Lab and data"], [], "1E7y8OY2PIZfFPtK851iKipSn-MkdoHML", "1v_S3PTwR0N7Q-Y8H2xxpBL3cIa8FXCCe"),
  P(2008, 3, "Elastic cord: k from a graph; dropped object, maximum speed", ["Variable forces and springs", "Conservation of energy", "Lab and data"], [], "1SDWOsVMDWIZ2CxhurM4VF0jg-BWB58A2", "1FqgorrSDlpl-7X_XAWVCOY4UVPYNjU9E"),
  P(2009, 3, "Block pulled by a hanging block vs. a rope sliding off a table", ["Work", "Variable forces and springs", "Forces (Unit 2)"], [], "1yB2VrHcnJ94a4KnbNzltrHt3Gd_hoPXY", "1M_IVbKLxNV0qkqy-7rFFszWLTO4ZBy87"),
  P(2010, 1, "Coffee-filter terminal speed; energy dissipated", ["Drag forces (Unit 2)", "Lab and data"], [], "1ZCRZ8joSNQvVH3eY51tUu5GliQJqfVqr", "1WArc4VImXzRxnBKR3u4K3UlRnk3nRHQO"),
  P(2010, 3, "Skier pulled up a hill with a(t) given: v(t), work, rope force", ["Work–energy theorem", "Kinematics (Unit 1)", "Forces (Unit 2)"], [], "1Bcu_KPpq7wJuKavdbCnm1rccAFW10c7f", "1rOz22dyEEVUFmG6Gy8LuK240ZCEU9Yi7"),
  P(2011, 2, "Amusement park ride: free fall, circular arc, friction stop, magnetic brake", ["Conservation of energy", "Friction", "Drag forces (Unit 2)"], ["Circular motion"], "1kTsVGPyo01T_XQi6L_HDUDiwhaXvRLAN", "1Q5NNYiu1FY9z5fP81wULnQCbN5Fd-TIN"),];
// AP Classroom practice that is not a past exam question (listed above the index).
window.APC_FRQ.extra = window.APC_FRQ[1] || [];
})();
