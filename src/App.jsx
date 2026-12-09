import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Projects from "./Projects";
import Featured from "./Featured";
import Research from "./Research";
import Starfield from "./Starfield";
import EyeTracker from "./EyeTracker";
import OverlayPanel from './OverlayPanel';
import BottomNav from './BottomNav';
import Contact from './Contact';
import Experience from './Experience';
import Education from './Education';
import { useCallback, useState } from 'react';
import { useIsMobile } from './hooks/useMediaQuery';
import MobileHome from './mobile/MobileHome';
import MobileNav from './mobile/MobileNav';
import MobileSheet from './mobile/MobileSheet';
import 'simplebar/dist/simplebar.min.css';
import './timeline_dots.css';
import './timeline_icons.css';


//import './Tile.css';




const SECTION_TITLES = {
  research: 'Research',
  featured: 'Awards & Features',
  projects: 'Projects',
  contact: 'Contact',
  experience: 'Experience & Internships',
  education: 'Education',
};

function renderSection(page) {
  switch (page) {
    case 'research': return <Research />;
    case 'featured': return <Featured />;
    case 'projects': return <Projects />;
    case 'contact': return <Contact />;
    case 'experience': return <Experience />;
    case 'education': return <Education />;
    default: return null;
  }
}

function App() {
  // Helper function to get correct asset path
  const getAssetPath = (filename) => {
    const basePath = import.meta.env.DEV ? '/' : '/Shreya-s-portfolio-website/';
    return `${basePath}${filename}`;
  };

  useEffect(() => {
    // Select all elements with the "bounce-on-load" class
    const components = document.querySelectorAll(".bounce-on-load");

    // Loop through each element and add the animation class
    components.forEach((component) => {
      component.classList.add("animate-scale-bounce");

      // Optional: Remove the class after the animation finishes
      component.addEventListener("animationend", () => {
        component.classList.remove("animate-scale-bounce");
      });
    });


  }, []);

  const [overlay, setOverlay] = useState(null); // { page, rect }
  const isMobile = useIsMobile();

  // Every desktop tile opens its panel anchored to the homepage grid, so the
  // rect lookup is shared rather than repeated per tile.
  const openOverlay = (page) => {
    const grid = document.getElementById('home-grid');
    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
    setOverlay({ page, rect });
  };

  // Stable identity: the mobile sheet keys its history effect on this.
  const closeOverlay = useCallback(() => setOverlay(null), []);

  // const handleTileHover = (e) => {
  //   const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`; // Random hex color
  //   e.target.style.backgroundColor = randomColor; // Change tile color
  //   setTimeout(() => {
  //     e.target.style.backgroundColor = "grey"; // Reset to grey after 300ms
  //   }, 300);
  // };


  return (
    <>
      {/* Starfield Background */}
      <Starfield />
      {/* Define Routes */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            isMobile ? (
              <MobileHome onOpen={(page) => setOverlay({ page })} />
            ) : (
            <div id="home-root" className="h-screen w-full flex items-center justify-center relative overflow-hidden">
              {/* SVG Background Layer */}
              <div className="fixed top-0 left-0 w-full h-full" style={{ zIndex: 2, pointerEvents: 'none', opacity: 0.5 }}>
                <object
                  type="image/svg+xml"
                  data={getAssetPath("bg_main-v1.svg")}
                  className="w-full h-full"
                  style={{ pointerEvents: 'none' }}
                />
              </div>
              {/* Content Layer */}
              <div id="home-grid" className="grid h-full w-full grid-cols-[repeat(10,_1fr)] grid-rows-[repeat(15,_minmax(50px,_auto))] gap-y-5 gap-x-5 p-4 pr-2 pt-14 xl:m-32 lg:m-16 m:m-4 relative" style={{ zIndex: 10 }}>
                {/* Work Experience Section */}
                <div
                  className="col-start-7 col-end-12 row-start-1 row-end-8 rounded-xl  p-6 overflow-y-scroll  bounce-on-load transform transition-all duration-300 hover:brightness-110 active:brightness-90 cursor-pointer  text-white glass-morphism"
                  onClick={() => openOverlay('experience')}
                  style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}
                >
                  <h2 className="text-3xl font-bold font-lora mb-10 text-center text-white">Experience &amp; Internships</h2>

                  {/* Timeline Container */}
                  <div className="relative ml-0 pl-0 pt-8" data-simplebar>

                    {/* AI Engineer - Lawdroid */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">AI Engineer</h3>
                      <p className="text-base text-white/90 mb-2">Lawdroid</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Mar 2026 – Present</p>
                    </div>

                    {/* Research Assistant - UBC Vancouver and Federal University of Technology - Parana */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Research Assistant</h3>
                      <p className="text-base text-white/90 mb-2">UBC Vancouver (UBCV) in collaboration with Federal University of Technology - Parana</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Feb 2026 – Present</p>
                    </div>

                    {/* Founding Engineer - Nyxion, Global Impact Assessment */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Founding Engineer</h3>
                      <p className="text-base text-white/90 mb-2">Nyxion, Global Impact Assessment</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2025 – Jan 2026</p>
                    </div>

                    {/* Software Engineering Intern - Amazon */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Software Engineering Intern</h3>
                      <p className="text-base text-white/90 mb-2">Amazon</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Apr 2025 – Aug 2025</p>
                    </div>

                    {/* Software Engineering Intern - Ericsson */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Software Engineering Intern</h3>
                      <p className="text-base text-white/90 mb-2">Ericsson</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2024 – Apr 2025</p>
                    </div>

                    {/* Undergraduate Research Assistant - Rogers Communications */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Undergraduate Research Assistant</h3>
                      <p className="text-base text-white/90 mb-2">Rogers Communications, UBC</p>
                      <p className="text-sm text-teal-400/80 font-semibold">May 2024 – Aug 2024</p>
                    </div>

                    {/* President - Artificial Intelligence Club UBC */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">President and Founder</h3>
                      <p className="text-base text-white/90 mb-2">Artificial Intelligence Club UBCO</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2023 – Present</p>
                    </div>

                    {/* Technical Intern - Xebia */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Technical Intern</h3>
                      <p className="text-base text-white/90 mb-2">Xebia</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Jun 2022 – Aug 2022</p>
                    </div>

                    {/* Software Engineering Team Lead - UNESCO */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Software Engineering Team Lead</h3>
                      <p className="text-base text-white/90 mb-2">UNESCO World Engineering Day</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Jan 2022 – Feb 2022</p>
                    </div>

                    {/* Fellow - YLAC */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Fellow</h3>
                      <p className="text-base text-white/90 mb-2">Young Leaders for Active Citizenship (YLAC)</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Oct 2021 – Dec 2021</p>
                    </div>

                    {/* Web Development Intern - Project Able */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Web Development Intern</h3>
                      <p className="text-base text-white/90 mb-2">Project Able</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Aug 2021 – Sep 2021</p>
                    </div>

                    {/* Sub-Editor - The Global Times */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Sub-Editor</h3>
                      <p className="text-base text-white/90 mb-2">The Global Times</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Mar 2020 – Mar 2021</p>
                    </div>

                    {/* Team Lead - Technovation */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-lora text-teal-300 mb-1">Team Lead</h3>
                      <p className="text-base text-white/90 mb-2">Technovation - Tarang</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2019 – May 2020</p>
                    </div>
                  </div>
                </div>

                
                {/* Personal Name Section */}
                <div
                  className="flex items-center justify-center col-start-4 col-end-7 row-start-1 row-end-2 rounded-xl text-white bounce-on-load glass-morphism hover:brightness-110 transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                    height: "100%", // Ensure the div has height
                  }}
                >
                  <h2 className="text-center font-lora text-2xl font-semibold text-white">SHREYA SAXENA</h2>
                </div>


                {/* Personal Face Section */}
                <div
                  className="flex items-center justify-center col-start-4 col-end-7 row-start-2 row-end-6 rounded-xl text-white bounce-on-load glass-morphism hover:brightness-110 transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                    height: "100%", // Ensures the container has a height to center the content
                  }}
                >
                  <EyeTracker svgPath={getAssetPath("shreya_face_shadow.svg")} />
                </div>
                {/* Education Section */}
                <div
                  className="col-start-4 col-end-7 row-start-6 row-end-9 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 hover:brightness-110 active:brightness-90 cursor-pointer overflow-y-auto custom-scrollbar glass-morphism"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",

                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => openOverlay('education')}
                >
                  <h2 className="mb-8 text-center font-lora text-2xl font-bold text-white">Education</h2>

                  <div className="space-y-3 pt-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-xl transition-all duration-300 hover:bg-white/10 hover:shadow-2xl hover:shadow-teal-500/20">
                      <h3 className="mb-1 font-lora text-lg font-bold text-teal-300">University of British Columbia</h3>
                      <p className="mb-2 text-sm text-white/85">Bachelor&apos;s degree, Computer Science (2021 &ndash; 2026)</p>
                      <p className="text-[11px] leading-relaxed text-white/70">
                        Dean&rsquo;s Honour List | Activities: Artificial Intelligence Club (President &amp; Founder), UBCO Stratoneers Competition Team, Marine Design Competition Team, Piano Club (Managing Director).
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-xl transition-all duration-300 hover:bg-white/10 hover:shadow-2xl hover:shadow-teal-500/20">
                      <h3 className="mb-1 font-lora text-lg font-bold text-teal-300">Amity International School</h3>
                      <p className="mb-2 text-sm text-white/85">Grade 12 (2019 &ndash; 2021)</p>
                      <p className="text-[11px] leading-relaxed text-white/70">
                        Co&#8209;Founder of Tarang | Senior Editorial Board, The Global Times | Member of Technovation 2020 and International Press AISN | School Basketball &amp; Badminton teams.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Research Section */}
                <div
                  className="col-start-4 col-end-7 row-start-9 row-end-11 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer overflow-hidden glass-morphism relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => openOverlay('research')}
                >
                  <h2 className="text-center font-lora text-2xl font-semibold text-white">Research</h2>
                  <div className="absolute bottom-1 left-4 right-4">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">Applied research and collaborations</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">→</span>
                      </div>
                  </div>
                </div>


                {/* Project Section */}
                <div
                  className="col-start-1 col-end-4 row-start-1 row-end-8 rounded-xl flex items-center justify-center bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer relative glass-morphism"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => openOverlay('projects')}
                >
                  <object
                    type="image/svg+xml"
                    data={getAssetPath("project_button.svg")}
                    className="w-full h-full object-cover"
                    style={{ pointerEvents: "none" }}
                  >
                    Your browser does not support SVG.
                  </object>
                </div>


                {/* Featured Section */}
                <div className="col-start-7 col-end-9 row-start-8 row-end-11 rounded-xl p-4 bounce-on-load transform transition-all duration-300 text-white cursor-pointer overflow-hidden glass-morphism relative" style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}
                onClick={() => openOverlay('featured')}
                >
                  <h2 className="whitespace-nowrap text-center font-lora text-2xl font-semibold text-white">Awards</h2>
                  <div className="absolute bottom-1 left-4 right-4">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">Recognition, articles, and public highlights</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">→</span>
                      </div>
                  </div>
                </div>




                {/* Resume Section with SVG Button */}
                <button
                  type="button"
                  className="col-start-1 col-end-4 row-start-8 row-end-11 rounded-xl flex items-center justify-center bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer relative glass-morphism"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  aria-label="Download Shreya Saxena resume"
                  onClick={async () => {
                    try {
                      const response = await fetch(getAssetPath("resume.pdf"));
                      if (!response.ok) {
                        throw new Error(`Failed to fetch resume: ${response.status}`);
                      }

                      const resumeBlob = await response.blob();
                      const resumeUrl = URL.createObjectURL(resumeBlob);
                      const anchor = document.createElement("a");
                      anchor.href = resumeUrl;
                      anchor.download = "Shreya Saxena Resume.pdf";
                      document.body.appendChild(anchor);
                      anchor.click();
                      document.body.removeChild(anchor);
                    } catch (error) {
                      console.error("Resume download failed", error);
                      const fallbackAnchor = document.createElement("a");
                      fallbackAnchor.href = getAssetPath("resume.pdf");
                      fallbackAnchor.download = "Shreya Saxena Resume.pdf";
                      document.body.appendChild(fallbackAnchor);
                      fallbackAnchor.click();
                      document.body.removeChild(fallbackAnchor);
                    }
                  }}
                >
                  <object
                    type="image/svg+xml"
                    data={getAssetPath("resume_button-3.svg")}
                    className="w-full h-full object-cover"
                    style={{ pointerEvents: "none" }}
                  >
                    Your browser does not support SVG.
                  </object>
                  {/* Download Bar */}
                  <div
                    id="download-bar"
                    className="absolute bottom-0 left-0 w-full text-center bg-green-500 text-white py-2 rounded-b-xl"
                    style={{ display: "none" }}
                  >
                    Downloading Shreya Saxena's Resume...
                  </div>
                </button>
                {/* Contact Buttons */}
                <div
                  className="col-start-9 col-end-12 row-start-8 row-end-11 rounded-xl p-4 text-white bounce-on-load flex flex-col justify-between glass-morphism cursor-pointer relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => openOverlay('contact')}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div className="relative flex items-start justify-center">
                      <h2 className="text-center font-lora text-2xl font-semibold text-white">Contact Me</h2>
                      <span className="absolute right-0 top-0 text-sm text-teal-300">→</span>
                    </div>
                  </div>


                  {/* Contact Buttons */}
                  <div className="flex justify-around items-center gap-4 mt-auto">
                    {/* GitHub Button */}
                    <div
                      className="w-12 h-12 cursor-pointer relative transform transition-all duration-300 hover:brightness-125"
                        onClick={(e) => {
                          e.stopPropagation();
                            window.open("https://github.com/6s-1", "_blank", "noopener noreferrer");
                          }}
                    >
                      <object
                        type="image/svg+xml"
                        data={getAssetPath("GitHub_button.svg")}
                        className="w-full h-full object-cover"
                        style={{ pointerEvents: "none" }}
                      >
                        Your browser does not support SVG.
                      </object>
                    </div>
                    {/* Gmail Button */}
                    <div
                      className="w-12 h-12 cursor-pointer relative transform transition-all duration-300 hover:brightness-125"
                      onClick={async (e) => {
                        e.stopPropagation();
                        const emailAddress = "shreya.saxena@gmail.com";

                        try {
                          await navigator.clipboard.writeText(emailAddress);
                        } catch {
                          // Ignore clipboard failures and continue to Gmail compose.
                        }

                        window.open(
                          "https://mail.google.com/mail/?view=cm&fs=1&to=shreya.saxena@gmail.com&su=Hello&body=I%20wanted%20to%20get%20in%20touch!",
                          "_blank"
                        );
                      }}
                    >
                      <object
                        type="image/svg+xml"
                        data="Gmail_button.svg"
                        className="w-full h-full object-cover"
                        style={{ pointerEvents: "none" }}
                      >
                        Your browser does not support SVG.
                      </object>
                    </div>



                    {/* LinkedIn Button */}
                    <div
                      className="w-12 h-12 cursor-pointer relative transform transition-all duration-300 hover:brightness-125"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(
                          "https://www.linkedin.com/in/shreya--saxena/",
                          "_blank",
                          "noopener noreferrer"
                        );
                      }}
                    >
                      <object
                        type="image/svg+xml"
                        data="linkedIn_button.svg"
                        className="w-full h-full object-cover"
                        style={{ pointerEvents: "none" }}
                      >
                        Your browser does not support SVG. {/*message to display on browsers where SVGs dont work*/}
                      </object>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )
          }
        />

        {/* Project Page (kept for direct routes) */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/research" element={<Research />} />
      </Routes>
      {/* Section content: a full-screen sheet on mobile, the grid-anchored
          panel on desktop. Only one of the two ever mounts. */}
      {isMobile ? (
        <MobileSheet
          open={!!overlay}
          title={SECTION_TITLES[overlay?.page] || ''}
          onClose={closeOverlay}
        >
          {renderSection(overlay?.page)}
        </MobileSheet>
      ) : (
        <OverlayPanel open={!!overlay} rect={overlay?.rect} onClose={closeOverlay}>
          {renderSection(overlay?.page)}
        </OverlayPanel>
      )}

      {/* Mobile navigation is always available; the desktop pill stays tied to
          an open overlay, as before. */}
      {isMobile ? (
        <MobileNav
          onSelect={(page) => (page === 'home' ? closeOverlay() : setOverlay({ page }))}
          activePage={overlay?.page}
          hideTrigger={!!overlay}
        />
      ) : (
        overlay && <BottomNav onSelect={(page) => {
          if (page === 'home') return setOverlay(null);
          if (page === 'contact') return setOverlay({ page: 'contact', rect: overlay.rect });
          // open same-sized panel anchored near center if rect not available
          setOverlay({ page, rect: overlay.rect || { top: window.innerHeight*0.15, left: window.innerWidth*0.1, width: window.innerWidth*0.8, height: window.innerHeight*0.6 } });
        }} activePage={overlay?.page} />
      )}



    </>
  );
}

export default App;