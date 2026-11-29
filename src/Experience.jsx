import SectionPage from "./SectionPage";

const current = [
  {
    meta: "Lawdroid",
    title: "AI Engineer",
    note: "Mar 2026 – Present",
  },
  {
    meta: "UBC Vancouver, with Federal University of Technology - Parana",
    title: "Research Assistant",
    note: "Feb 2026 – Present",
  },
  {
    meta: "Artificial Intelligence Club UBCO",
    title: "President and Founder",
    note: "Sep 2023 – Present",
  },
];

const engineering = [
  {
    meta: "Nyxion, Global Impact Assessment",
    title: "Founding Engineer",
    note: "Sep 2025 – Jan 2026",
  },
  {
    meta: "UBCO",
    title: "Undergraduate Research Assistant",
    note: "Sep 2025 – Apr 2026",
  },
  {
    meta: "Amazon",
    title: "Software Engineering Intern",
    note: "Apr 2025 – Aug 2025",
  },
  {
    meta: "Ericsson",
    title: "Software Engineering Intern",
    note: "Sep 2024 – Apr 2025",
  },
  {
    meta: "Rogers Communications, UBC",
    title: "Undergraduate Research Assistant",
    note: "May 2024 – Aug 2024",
  },
  {
    meta: "Xebia",
    title: "Technical Intern",
    note: "Jun 2022 – Aug 2022",
  },
];

const leadership = [
  {
    meta: "UNESCO World Engineering Day",
    title: "Software Engineering Team Lead",
    note: "Jan 2022 – Feb 2022",
  },
  {
    meta: "Young Leaders for Active Citizenship (YLAC)",
    title: "Fellow",
    note: "Oct 2021 – Dec 2021",
  },
  {
    meta: "Project Able",
    title: "Web Development Intern",
    note: "Aug 2021 – Sep 2021",
  },
  {
    meta: "The Global Times",
    title: "Sub-Editor",
    note: "Mar 2020 – Mar 2021",
  },
  {
    meta: "Technovation - Tarang",
    title: "Team Lead",
    note: "Sep 2019 – May 2020",
  },
];

function Experience() {
  return (
    <SectionPage
      eyebrow="Experience"
      title="Experience"
      subtitle="Fourteen roles across research, engineering and leadership, from 2019 to today."
      groups={[
        { heading: "Current", items: current },
        { heading: "Engineering & Research", items: engineering },
        { heading: "Leadership & Earlier", items: leadership },
      ]}
    />
  );
}

export default Experience;
