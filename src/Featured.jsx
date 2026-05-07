import SectionPage from "./SectionPage";

const featuredItems = [
  {
    meta: "UBC News",
    title: "How AI Innovation Connects to Wildfire Research",
    description:
      "Featured for connecting AI innovation in her co-op project to real-world wildfire research challenges.",
    link: "https://news.ok.ubc.ca/2025/04/28/how-one-student-connects-ai-innovation-to-wildfire-research/",
    note: "Co-op research highlight",
  },
  {
    meta: "Innovating Canada",
    title: "Why Internships & Co-op Experiences Matter More Than Ever",
    description:
      "Featured on the importance of co-op experiences in shaping professional growth and technical expertise.",
    link: "https://www.innovatingcanada.ca/technology/canadian-innovation-2025/cultivating-tomorrows-talent-why-internships-matter-more-than-ever/",
    note: "Career development feature",
  },
  {
    meta: "UBC News",
    title: "Wildfire Research: Bringing Students into the Field",
    description:
      "Featured alongside wildfire researchers showcasing her co-op project contributions to environmental AI.",
    link: "https://news.ok.ubc.ca/",
    note: "Research collaboration",
  },
  {
    meta: "International Fire and Safety Journal",
    title: "AI Contributions to Fire and Safety",
    description:
      "Featured for co-op project contributions to fire and safety research using artificial intelligence.",
    link: "https://www.ijfs.org/",
    note: "Academic publication",
  },
  {
    meta: "Phoenix News",
    title: "Navigating AI at UBC Okanagan: Creating New Opportunities",
    description:
      "Featured story on leveraging AI to create new learning opportunities for students at UBCO.",
    link: "https://www.thephoenixnews.com/posts/navigating-ai-ubcos-artificial-intelligence-club",
    note: "Campus feature",
  },
  {
    meta: "AI Club",
    title: "From UBCO to Kenya: The International AI Club Experience",
    description:
      "Featured on attending an international conference in Kenya as part of the UBCO AI Club leadership.",
    link: "https://www.ubco.ca/",
    note: "Club highlight",
  },
  {
    meta: "CO-OP UBC",
    title: "2025 Co-op Student of the Year",
    description:
      "Selected as UBC Okanagan's 2025 Co-op Student of the Year for exceptional contributions and impact.",
    link: "https://coop.ok.ubc.ca/2026/04/06/shreya-saxena-ubc-okanagans-2025-co-op-student-of-the-year/",
    note: "Student recognition",
  },
];

function Featured() {
  return (
    <SectionPage
      eyebrow="Featured"
      title="Featured"
      subtitle="A curated view of articles, interviews, and public highlights that follow the work shown on the homepage, showcasing articles that feature me and my impact."
      items={featuredItems}
    />
  );
}

export default Featured;