import SectionPage from "./SectionPage";

const featuredItems = [
  {
    meta: "UBC News",
    title: "AI Innovation Meets Wildfire Research",
    description:
      "A UBC News feature on connecting AI innovation to real-world wildfire research challenges.",
    link: "https://news.ok.ubc.ca/2025/04/28/how-one-student-connects-ai-innovation-to-wildfire-research/",
    note: "Co-op research highlight",
  },
  {
    meta: "UBC Okanagan",
    title: "2025 Co-op Student of the Year",
    description:
      "UBC Okanagan recognizes the work and impact behind the 2025 Co-op Student of the Year award.",
    link: "https://coop.ok.ubc.ca/2026/04/06/shreya-saxena-ubc-okanagans-2025-co-op-student-of-the-year/",
    note: "Student recognition",
  },
  {
    meta: "UBC Students",
    title: "International Community Achievement Award",
    description:
      "A profile celebrating leadership, service, and community impact at UBC Okanagan.",
    link: "https://students.ok.ubc.ca/international/international-community-achievement-award/#:~:text=mental%20health%20support.-,Shreya%20Saxena,-Shreya%20Saxena%20is",
    note: "Community recognition",
  },
  {
    meta: "UBC Magazine",
    title: "Using Technology to Get Ahead of Wildfires",
    description:
      "UBC Magazine highlights technology-driven wildfire research and student contributions.",
    link: "https://magazine.alumni.ubc.ca/2025/environment-science-technology/using-technology-get-ahead-wildfires#:~:text=STUDENTS%20OF%20WILDFIRE",
    note: "Feature story",
  },
  {
    meta: "International Fire and Safety Journal",
    title: "Year-Round Wildfire Risk Research in British Columbia",
    description:
      "A feature on wildfire risk tracking and fieldwork research at UBC Okanagan.",
    link: "https://internationalfireandsafetyjournal.com/ubc-okanagan-research-tracks-year-round-wildfire-risk-in-british-columbia/#:~:text=Students%20gain%20experience%20through%20fieldwork%20and%20development",
    note: "Research feature",
  },
  {
    meta: "Phoenix News",
    title: "Navigating AI at UBCO",
    description:
      "A campus story on UBCO's AI community and the opportunities it creates for students.",
    link: "https://www.thephoenixnews.ca/posts/navigating-ai-ubcos-artificial-intelligence-club",
    note: "Campus feature",
  },
  {
    meta: "Instagram",
    title: "ABSA Inspire Me",
    description:
      "An Instagram feature highlighting the ABSA Inspire Me moment and related community presence.",
    link: "https://www.instagram.com/p/C8qM4DHPWwF/?img_index=1",
    note: "Social feature",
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