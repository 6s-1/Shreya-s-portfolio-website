/**
 * Short summary copy for the mobile landing cards.
 *
 * Only the teaser text lives here. The full detail for each section stays in
 * its own component (Experience.jsx, Education.jsx, ...), which remains the
 * source of truth and is what the full-screen sheet renders.
 *
 * `key` matches the overlay page names used in App.jsx.
 */
export const mobileSections = [
  {
    key: "experience",
    label: "Experience",
    teaser: "AI Engineer at Lawdroid, with past roles at Amazon, Ericsson and UBC.",
  },
  {
    key: "education",
    label: "Education",
    teaser: "Computer Science at the University of British Columbia, Dean's Honour List.",
  },
  {
    key: "projects",
    label: "Projects",
    teaser: "Eleven builds spanning AI tooling, climate data and satellite imagery.",
  },
  {
    key: "research",
    label: "Research",
    teaser: "Satellite land cover segmentation, scheduling frameworks and wildfire prediction.",
  },
  {
    key: "featured",
    label: "Awards & Features",
    teaser: "Recognition, articles, interviews and public highlights.",
  },
  {
    key: "contact",
    label: "Contact",
    teaser: "Send a message, or reach me on GitHub, email and LinkedIn.",
  },
];

/** Nav entries for the mobile drawer: home plus every section. */
export const mobileNavItems = [
  { key: "home", label: "Home" },
  ...mobileSections.map(({ key, label }) => ({ key, label })),
];
