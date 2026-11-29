import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Projects from "./Projects";
import Featured from "./Featured";
import Research from "./Research";
import Experience from "./Experience";
import Education from "./Education";
import Starfield from "./Starfield";
import EyeTracker from "./EyeTracker";
import OverlayPanel from './OverlayPanel';
import BottomNav from './BottomNav';
import Contact from './Contact';
import { useState } from 'react';


//import './Tile.css';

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
                  className="col-start-7 col-end-12 row-start-1 row-end-8 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer overflow-hidden glass-morphism relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => {
                    const grid = document.getElementById('home-grid');
                    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                    setOverlay({ page: 'experience', rect });
                  }}
                >
                  <h2 className="text-center font-lora text-2xl font-semibold text-white">Experience &amp; Internships</h2>
                  <div className="absolute bottom-1 left-4 right-4">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">Fourteen roles in research, engineering and leadership</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">→</span>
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
                  className="col-start-4 col-end-7 row-start-6 row-end-9 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer overflow-hidden glass-morphism relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => {
                    const grid = document.getElementById('home-grid');
                    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                    setOverlay({ page: 'education', rect });
                  }}
                >
                  <h2 className="text-center font-lora text-2xl font-semibold text-white">Education</h2>
                  <div className="absolute bottom-1 left-4 right-4">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">UBC Computer Science, 2021 – 2026</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">→</span>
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
                  onClick={() => {
                    const grid = document.getElementById('home-grid');
                    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                    setOverlay({ page: 'research', rect });
                  }}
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
                  className="group/tile col-start-1 col-end-4 row-start-1 row-end-8 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer overflow-hidden glass-morphism relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => {
                    const grid = document.getElementById('home-grid');
                    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                    setOverlay({ page: 'projects', rect });
                  }}
                >
                  <object
                    type="image/svg+xml"
                    data={getAssetPath("project_button.svg")}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
                    style={{ pointerEvents: "none" }}
                  >
                    Your browser does not support SVG.
                  </object>

                  <h2 className="relative text-center font-lora text-2xl font-semibold text-white transition-opacity duration-500 group-hover/tile:opacity-0">Projects</h2>
                  <div className="absolute bottom-1 left-4 right-4 transition-opacity duration-500 group-hover/tile:opacity-0">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">Eleven things I have designed and built</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">→</span>
                      </div>
                  </div>
                </div>


                {/* Featured Section */}
                <div className="col-start-9 col-end-12 row-start-8 row-end-11 rounded-xl p-4 bounce-on-load transform transition-all duration-300 text-white cursor-pointer overflow-hidden glass-morphism relative" style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}
                onClick={() => {
                  const grid = document.getElementById('home-grid');
                  const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                  setOverlay({ page: 'featured', rect });
                }}
                >
                  <h2 className="text-center font-lora text-2xl font-semibold text-white">Awards &amp; Features</h2>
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
                  className="group/tile col-start-1 col-end-4 row-start-8 row-end-11 rounded-xl p-4 text-white bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer overflow-hidden relative glass-morphism"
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
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
                    style={{ pointerEvents: "none" }}
                  >
                    Your browser does not support SVG.
                  </object>

                  <h2 className="relative text-center font-lora text-2xl font-semibold text-white transition-opacity duration-500 group-hover/tile:opacity-0">Resume</h2>
                  <div className="absolute bottom-1 left-4 right-4 transition-opacity duration-500 group-hover/tile:opacity-0">
                      <p className="text-left text-sm leading-relaxed text-teal-300/85">Download PDF</p>
                      <div className="mt-1 flex justify-end">
                        <span className="text-sm text-teal-300">↓</span>
                      </div>
                  </div>
                </button>

                {/* Contact Buttons */}
                <div
                  className="col-start-7 col-end-9 row-start-8 row-end-11 rounded-xl p-4 text-white bounce-on-load flex flex-col justify-between glass-morphism cursor-pointer relative"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => {
                    const grid = document.getElementById('home-grid');
                    const rect = grid ? grid.getBoundingClientRect() : document.body.getBoundingClientRect();
                    setOverlay({ page: 'contact', rect });
                  }}
                >
                  <div className="flex h-full flex-col justify-between">
                    <h2 className="text-center font-lora text-2xl font-semibold text-white">Contact Me</h2>
                  </div>
                  <div className="absolute bottom-1 right-4 flex justify-end">
                    <span className="text-sm text-teal-300">→</span>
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
          }
        />

        {/* Project Page (kept for direct routes) */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/research" element={<Research />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/education" element={<Education />} />
      </Routes>

      {/* Overlay panel rendered on top of homepage when a card is clicked */}
      <OverlayPanel open={!!overlay} rect={overlay?.rect} onClose={() => setOverlay(null)}>
        {overlay?.page === 'research' && <Research />}
        {overlay?.page === 'experience' && <Experience />}
        {overlay?.page === 'education' && <Education />}
        {overlay?.page === 'featured' && <Featured />}
        {overlay?.page === 'projects' && <Projects />}
        {overlay?.page === 'contact' && <Contact /> }
      </OverlayPanel>

      {/* Bottom navigation shown while overlays are active */}
      {overlay && <BottomNav onSelect={(page) => {
        if (page === 'home') return setOverlay(null);
        if (page === 'contact') return setOverlay({ page: 'contact', rect: overlay.rect });
        // open same-sized panel anchored near center if rect not available
        setOverlay({ page, rect: overlay.rect || { top: window.innerHeight*0.15, left: window.innerWidth*0.1, width: window.innerWidth*0.8, height: window.innerHeight*0.6 } });
      }} activePage={overlay?.page} />}



    </>
  );
}

export default App;