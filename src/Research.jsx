import SectionPage from "./SectionPage";

const researchItems = [
  {
    meta: "The University of British Columbia / Federal University of Technology - Parana",
    title: "Undergraduate Researcher",
    fullWidth: true,
    points: [
      "Developing semi-supervised deep learning techniques for satellite land cover segmentation using sparse point annotations instead of dense pixel masks, implementing class-aware partial cross-entropy loss on LandCoverAI dataset to enable training with significantly reduced labeling requirements.",
    ],
    note: "Feb 2026 - Present",
  },
  {
    meta: "The University of British Columbia",
    title: "Undergraduate Honours Researcher",
    fullWidth: true,
    points: [
      "Designed and implemented a dynamic scheduling framework comparing four algorithms (Priority-based Greedy, MILP, Deep Q-Network, Genetic Algorithm) for satellite-ground station communication scheduling using real orbital data (TLE files, SatNOGS), evaluated across five performance metrics under varying resource contention levels.",
      "Developed a complete experimental pipeline including synthetic dataset generation from real orbital mechanics (Celestrak TLE data, SatNOGS ground stations), implemented Deep Q-Network with PyTorch and MILP optimizer with PuLP, and conducted systematic performance analysis across multiple contention scenarios.",
    ],
    note: "Sep 2025 - Apr 2026",
  },
  {
    meta: "Rogers Communications / UBC",
    title: "Undergraduate Software Development Research Assistant",
    fullWidth: true,
    points: [
      "Collaborated in a team of 10+ to develop an AI-driven wildfire risk prediction model on Microsoft Azure, leveraging IoT and satellite remote sensing data and enhancing capabilities for real-time analytics focused on environmental variables critical for wildfire risk management.",
      "Engineered three user-friendly web interfaces to display live wildfire risk data and predictive analytics, and worked on backend development (DBMS), optimizing data integration for enhanced AI model performance.",
    ],
    note: "May 2024 - Aug 2024",

  },
];

function Research() {
  return (
    <SectionPage
      eyebrow="Research"
      title="Research"
      items={researchItems}
    />
  );
}

export default Research;