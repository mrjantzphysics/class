// Labs page (#<class>-labs, Riley 12-12): each class's labs for the year, by unit.
// SITE.labs[classId] = { intro, units: [{ num, labs: [{ title, id?, days: [iso...], note? }] }] }.
// A lab with a Drive id links its handout PDF; one without shows "Coming soon". Never link teacher guides.
// Load this before a class's plan file, so the plan can link the same handouts (SITE.labLink).
SITE.labs = SITE.labs || {};
SITE.labLink = (cls, title) => {
  for (const u of ((SITE.labs[cls] || {}).units || [])) for (const l of u.labs)
    if (l.title === title && l.id) return { title: l.title, url: `https://drive.google.com/file/d/${l.id}/view?usp=sharing` };
  return null;
};
SITE.labs.apc = {
  intro: "The AP Physics C course asks for at least 25% of class time to be hands-on lab work. These are our labs for the year, by unit. Later units show their planned dates; the handouts go up when we get there.",
  units: [
    { num: 1, labs: [
      { title: "Verify g Lab", id: "1CAf5iTgJ0keZovTk_VtNHOh6m2u_FHuY", days: ["2026-08-19", "2026-08-20"] },
      { title: "Drop Zone Lab", id: "1H8vWNryYTh5M-zEIWmseSDjcPZVSrJ5A", days: ["2026-09-09", "2026-09-10"] },
      { title: "Projectile Challenge Lab", id: "1ovcilhHMMV8n4-5Wun-K0w8iXTyAy7CN", days: ["2026-09-21", "2026-09-22", "2026-09-23"] },
    ] },
    { num: 2, labs: [
      { title: "Drag Lab", id: "1HjXeqphQWxyD5GQCkMVh2NY5SnM1E5ul", days: ["2026-10-22", "2026-10-23"] },
    ] },
    { num: 4, labs: [
      { title: "Mini-lab: Impulse", days: ["2027-01-05"] },
      { title: "Mini-lab: Explosions", days: ["2027-01-07"] },
      { title: "Smart Cart Collisions", days: ["2027-01-12"] },
      { title: "Car Crash Challenge", days: ["2027-01-13"] },
    ] },
    { num: 5, labs: [{ title: "Rotational Inertia", days: ["2027-02-11"] }] },
    { num: 6, labs: [{ title: "Rolling Race", days: ["2027-03-09"] }] },
    { num: 7, labs: [{ title: "Mass on a Spring", days: ["2027-03-24"] }] },
  ],
};
