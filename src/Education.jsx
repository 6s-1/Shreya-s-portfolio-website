import SectionPage from "./SectionPage";

const educationItems = [
  {
    meta: "Kelowna, British Columbia",
    title: "University of British Columbia",
    fullWidth: true,
    points: [
      "Bachelor's degree, Computer Science with Honours.",
      "Dean's Honour List.",
      "President and Founder of the Artificial Intelligence Club.",
      "UBCO Stratoneers Competition Team and Marine Design Competition Team.",
      "Managing Director of the Piano Club.",
    ],
    note: "2021 – 2026",
  },
  {
    meta: "Noida, India",
    title: "Amity International School",
    fullWidth: true,
    points: [
      "Grade 12, graduated 2021.",
      "Co-Founder of Tarang.",
      "Senior Editorial Board of The Global Times, and member of International Press AISN.",
      "Member of Technovation 2020.",
      "School Basketball and Badminton teams.",
    ],
    note: "2019 – 2021",
  },
];

function Education() {
  return (
    <SectionPage
      eyebrow="Education"
      title="Education"
      subtitle="Where I studied, and what I built alongside it."
      items={educationItems}
    />
  );
}

export default Education;
