import Starfield from "./Starfield";

const experienceItems = [
  { role: "AI Engineer", org: "Lawdroid", dates: "Mar 2026 – Present" },
  {
    role: "Research Assistant",
    org: "UBC Vancouver, with Federal University of Technology, Parana",
    dates: "Feb 2026 – Present",
  },
  { role: "Founding Engineer", org: "Nyxion, Global Impact Assessment", dates: "Sep 2025 – Jan 2026" },
  { role: "Software Engineering Intern", org: "Amazon", dates: "Apr 2025 – Aug 2025" },
  { role: "Software Engineering Intern", org: "Ericsson", dates: "Sep 2024 – Apr 2025" },
  { role: "President and Founder", org: "Artificial Intelligence Club UBCO", dates: "Sep 2023 – 2025" },
  { role: "Undergraduate Research Assistant", org: "Rogers Communications, UBC", dates: "May 2024 – Aug 2024" },
  { role: "Technical Intern", org: "Xebia", dates: "Jun 2022 – Aug 2022" },
  { role: "Software Engineering Team Lead", org: "UNESCO World Engineering Day", dates: "Jan 2022 – Feb 2022" },
  { role: "Fellow", org: "Young Leaders for Active Citizenship", dates: "Oct 2021 – Dec 2021" },
  { role: "Web Development Intern", org: "Project Able", dates: "Aug 2021 – Sep 2021" },
  { role: "Sub-Editor", org: "The Global Times", dates: "Mar 2020 – Mar 2021" },
  { role: "Team Lead", org: "Technovation, Tarang", dates: "Sep 2019 – May 2020" },
];

function Experience() {
  const getAssetPath = (filename) => {
    const basePath = import.meta.env.DEV ? "/" : "/Shreya-s-portfolio-website/";
    return `${basePath}${filename}`;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Starfield />

      <div className="fixed left-0 top-0 h-full w-full" style={{ zIndex: 1, opacity: 0.5 }}>
        <object
          type="image/svg+xml"
          data={getAssetPath("bg_project-v1.svg")}
          className="h-full w-full"
          style={{ pointerEvents: "none" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-10 md:py-14 lg:py-16">
        <div className="mb-12 text-center">
          <h1 className="font-lora text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Experience &amp; Internships
          </h1>
        </div>

        {/* Timeline */}
        <ol className="relative">
          {/* the spine */}
          <span
            className="pointer-events-none absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-teal-300/60 via-teal-300/25 to-transparent md:left-[calc(14rem+7px)]"
            aria-hidden="true"
          />

          {experienceItems.map((item) => (
            <li key={item.role + item.org} className="group relative pb-9 pl-8 md:pl-0">
              <div className="md:flex md:items-start md:gap-0">
                {/* date rail */}
                <p className="mb-1 whitespace-nowrap font-sans text-xs uppercase tracking-[0.08em] tabular-nums text-teal-300/70 transition-colors duration-300 group-hover:text-teal-200 md:mb-0 md:w-56 md:shrink-0 md:pr-7 md:text-right">
                  {item.dates}
                </p>

                {/* node */}
                <span
                  className="absolute left-0 top-[0.3rem] h-[15px] w-[15px] rounded-full border-2 border-teal-300/50 bg-[#0b1120] transition-all duration-300 group-hover:border-teal-200 group-hover:bg-teal-300 group-hover:shadow-[0_0_14px_3px_rgba(45,212,191,0.5)] md:left-[14rem] md:top-[0.15rem]"
                  aria-hidden="true"
                />

                {/* content */}
                <div className="min-w-0 flex-1 md:pl-7">
                  <h2 className="font-lora text-xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-teal-100 md:text-2xl">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-white/60 md:text-base">
                    {item.org}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Experience;
