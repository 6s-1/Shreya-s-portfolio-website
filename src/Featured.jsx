import SectionPage from "./SectionPage";

const awardItems = [
  {
    meta: "HackNation — MIT & Stanford",
    title: "1st Place",
    description:
      "First place for Metis, an AI-powered browser automation assistant for Firefox, built as a sidebar extension that drives pages through natural language.",
    link: "https://github.com/6s-1/Metis",
    linkLabel: "View the project",
    note: "2026",
  },
  {
    meta: "NASA Space Apps Toronto",
    title: "2nd Runner-up, Local Impact",
    description:
      "Awarded for Ember, which joins 26 years of NASA MODIS and VIIRS fire detections into one comparable record for Canada so any fire season can be read against the 25 before it.",
    link: "https://github.com/6s-1/modis-viirs-fire-harmonisation",
    linkLabel: "View the project",
    note: "2026",
  },
  {
    meta: "UBC Okanagan",
    title: "Co-op Student of the Year",
    description:
      "Awarded for the work and impact across my co-op terms, including the wildfire risk research at UBCO.",
    link: "https://coop.ok.ubc.ca/2026/04/06/shreya-saxena-ubc-okanagans-2025-co-op-student-of-the-year/",
    linkLabel: "Read the story",
    note: "2025",
  },
  {
    meta: "UBC Okanagan",
    title: "International Community Achievement Award",
    description:
      "Recognizing my leadership, service, and community work as an international student at UBC Okanagan.",
    link: "https://students.ok.ubc.ca/international/international-community-achievement-award/#:~:text=mental%20health%20support.-,Shreya%20Saxena,-Shreya%20Saxena%20is",
    linkLabel: "Read the profile",
    note: "2025",
  },
  {
    meta: "UBC Okanagan",
    title: "Henderson Award for International Development",
    description:
      "Awarded for contributions to international development work during my time at UBC.",
    link: "https://www.linkedin.com/posts/shreya--saxena_hendersonawardininternationaldevelopment-ugcPost-7478214869490614273-Rukv/",
    linkLabel: "See the post",
    note: "2025",
  },
  {
    meta: "UBC Okanagan",
    title: "Student Involvement and Leadership Award",
    description:
      "Recognizing sustained leadership across campus organizations, including founding the AI Club.",
    link: "https://www.linkedin.com/posts/shreya--saxena_studentleadership-ubcokanagan-womeninstem-ugcPost-7455092258883887104-vVrW/",
    linkLabel: "See the post",
    note: "2026",
  },
  {
    meta: "UBC Okanagan",
    title: "Dean's Scholar",
    description:
      "Awarded for standing in the top of the Faculty of Computer Science cohort.",
    note: "2026",
  },
  {
    meta: "UBC Okanagan",
    title: "Dean's List",
    description:
      "Named to the Dean's List in recognition of academic standing.",
    note: "2024",
  },
];

const featuredItems = [
  {
    meta: "UBC Okanagan News",
    title: "\"We Picked Mobility Over a Mortgage\"",
    description:
      "A profile ahead of the debate on why my generation's choices are deliberate, not failures. \"We're not naïve about how hard things are. We just refuse to treat the same hard problems as impossible to solve.\"",
    link: "https://news.ok.ubc.ca/2026/09/10/merrifield-saxena-say-their-roots-prove-the-world-is-getting-better/",
    note: "Debate preview",
  },
  {
    meta: "UBC Okanagan News",
    title: "UBC Okanagan Debates: Are We Leaving a Better World for the Next Generation?",
    description:
      "At 22, I was the youngest debater at UBC Debates, arguing the yes side at the Kelowna Community Theatre alongside Troika CEO Renée Merrifield. \"This was never your generation against mine. It is all of us against the problems.\"",
    link: "https://news.ok.ubc.ca/2026/09/23/are-we-leaving-a-better-world-for-the-next-generation-2/",
    note: "Public debate",
  },
  {
    meta: "UBC News",
    title: "AI Innovation Meets Wildfire Research",
    description:
      "I talk about connecting AI innovation to real-world wildfire research challenges and the work I contributed to.",
    link: "https://news.ok.ubc.ca/2025/04/28/how-one-student-connects-ai-innovation-to-wildfire-research/",
    note: "Co-op research highlight",
  },
  {
    meta: "UBC Magazine",
    title: "Using Technology to Get Ahead of Wildfires",
    description:
      "A feature on the technology-driven wildfire research I contributed to and why it matters.",
    link: "https://magazine.alumni.ubc.ca/2025/environment-science-technology/using-technology-get-ahead-wildfires#:~:text=STUDENTS%20OF%20WILDFIRE",
    note: "Feature story",
  },
  {
    meta: "International Fire and Safety Journal",
    title: "Year-Round Wildfire Risk Research in British Columbia",
    description:
      "A feature on the year-round wildfire risk tracking and fieldwork I helped with at UBC Okanagan.",
    link: "https://internationalfireandsafetyjournal.com/ubc-okanagan-research-tracks-year-round-wildfire-risk-in-british-columbia/#:~:text=Students%20gain%20experience%20through%20fieldwork%20and%20development",
    note: "Research feature",
  },
  {
    meta: "Phoenix News",
    title: "Navigating AI at UBCO",
    description:
      "A campus story about UBCO's AI community and my role in building opportunities for students.",
    link: "https://www.thephoenixnews.ca/posts/navigating-ai-ubcos-artificial-intelligence-club",
    note: "Campus feature",
  },
  {
    meta: "AI Club",
    title: "Absa Inspire Me Conference 2024",
    description:
      "Attending the Absa Inspire Me Conference in Nairobi with the Artificial Intelligence Club, where we met Maureen Bandari and heard how she applies AI to skin diagnosis in her business.",
    link: "https://www.instagram.com/p/C8qM4DHPWwF/?img_index=1",
    linkLabel: "See the post",
    note: "Conference highlight",
  },
];

function Featured() {
  return (
    <SectionPage
      eyebrow="Awards & Features"
      title="Awards & Features"
      subtitle="Recognition I've received alongside the articles, interviews, and public highlights that follow the work shown on the homepage."
      groups={[
        { heading: "Awards", items: awardItems },
        { heading: "Features", items: featuredItems },
      ]}
    />
  );
}

export default Featured;
