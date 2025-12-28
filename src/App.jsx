import { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Projects from "./Projects";
import Starfield from "./Starfield";
import EyeTracker from "./EyeTracker";
import 'simplebar/dist/simplebar.min.css';
import './timeline_dots.css';
import './timeline_icons.css';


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

  const navigate = useNavigate(); // Hook for programmatic navigation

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
            <div className="h-screen w-full flex items-center justify-center relative overflow-hidden">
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
              <div className="grid h-full w-full grid-cols-[repeat(10,_1fr)] grid-rows-[repeat(15,_minmax(50px,_auto))] gap-y-5 gap-x-5 p-4 pr-2 pt-14 xl:m-32 lg:m-16 m:m-4 relative" style={{ zIndex: 10 }}>

                {/* Work Experience Section */}
                <div className="col-start-7 col-end-12 row-start-1 row-end-8 rounded-xl  p-6 overflow-y-scroll  bounce-on-load transform transition-transform duration-200  text-white glass-morphism" style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}
                >
                  <h2 className="text-3xl font-bold font-[Lora] mb-10 text-center text-white">Experience & Internships</h2>

                  {/* Timeline Container */}
                  <div className="relative ml-0 pl-0 pt-8" data-simplebar>

                    {/* Founding Engineer - Nyxion, Global Impact Assessment */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Founding Engineer</h3>
                      <p className="text-base text-white/90 mb-2">Nyxion, Global Impact Assessment</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2025 – Present</p>
                    </div>

                    {/* Software Engineering Intern - Amazon */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Software Engineering Intern</h3>
                      <p className="text-base text-white/90 mb-2">Amazon</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Apr 2025 – Aug 2025</p>
                    </div>

                    {/* Software Engineering Intern - Ericsson */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Software Engineering Intern</h3>
                      <p className="text-base text-white/90 mb-2">Ericsson</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2024 – Apr 2025</p>
                    </div>

                    {/* Undergraduate Research Assistant - Rogers Communications */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Undergraduate Research Assistant</h3>
                      <p className="text-base text-white/90 mb-2">Rogers Communications, UBC</p>
                      <p className="text-sm text-teal-400/80 font-semibold">May 2024 – Aug 2024</p>
                    </div>

                    {/* President - Artificial Intelligence Club UBC */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">President and Founder</h3>
                      <p className="text-base text-white/90 mb-2">Artificial Intelligence Club UBCO</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Sep 2023 – Present</p>
                    </div>

                    {/* Technical Intern - Xebia */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Technical Intern</h3>
                      <p className="text-base text-white/90 mb-2">Xebia</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Jun 2022 – Aug 2022</p>
                    </div>

                    {/* Software Engineering Team Lead - UNESCO */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Software Engineering Team Lead</h3>
                      <p className="text-base text-white/90 mb-2">UNESCO World Engineering Day</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Jan 2022 – Feb 2022</p>
                    </div>

                    {/* Fellow - YLAC */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Fellow</h3>
                      <p className="text-base text-white/90 mb-2">Young Leaders for Active Citizenship (YLAC)</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Oct 2021 – Dec 2021</p>
                    </div>

                    {/* Web Development Intern - Project Able */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Web Development Intern</h3>
                      <p className="text-base text-white/90 mb-2">Project Able</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Aug 2021 – Sep 2021</p>
                    </div>

                    {/* Sub-Editor - The Global Times */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Sub-Editor</h3>
                      <p className="text-base text-white/90 mb-2">The Global Times</p>
                      <p className="text-sm text-teal-400/80 font-semibold">Mar 2020 – Mar 2021</p>
                    </div>

                    {/* Team Lead - Technovation */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Team Lead</h3>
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
                  <h2 className="text-2xl font-bold font-[Lora] text-center">SHREYA SAXENA</h2>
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
                <div className="col-start-4 col-end-7 row-start-6 row-end-11 rounded-xl  p-6 overflow-y-scroll text-white  bounce-on-load transform transition-transform duration-200 custom-scrollbar glass-morphism" style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}>
                  <h2 className="text-3xl font-bold font-[Lora] mb-10 text-center text-white">Education</h2>

                  {/* Timeline Container */}
                  <div className="relative ml-0 pl-0 pt-8">
                    {/* The University of British Columbia */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">The University of British Columbia</h3>
                      <p className="text-sm text-teal-400/80 font-semibold mb-2">Bachelor's degree, Computer Science (2021 – 2026)</p>
                      <p className="text-sm">
                        Dean’s Honour List | Activities: Artificial Intelligence Club (President & Founder), UBCO Stratoneers Competition Team, Marine Design Competition Team, Piano Club (Managing Director).
                      </p>
                    </div>

                    {/* Amity University (Grade 11-12) */}
                    <div className="mb-10 ml-2 bg-white/5 p-5 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <h3 className="text-lg font-bold font-[Lora] text-teal-300 mb-1">Amity International School</h3>
                      <p className="text-sm text-teal-400/80 font-semibold mb-2">Grade 12 (2019 – 2021)</p>
                      <p className="text-sm">
                        Co-Founder of Tarang, Editor of The Global Times (Senior Editorial Board), Member of Technovation 2020 and International Press AISN, School Basketball Team, School Badminton Team.
                      </p>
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
                  onClick={() => navigate("/projects")} // Programmatically navigate to /projects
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
                <div className="col-start-9 col-end-12 row-start-8 row-end-11 rounded-xl p-6 overflow-y-scroll  bounce-on-load transform transition-transform duration-200 text-white glass-morphism" style={{
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                  
                  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                }}>
                  <h2 className="text-2xl font-bold font-[Lora] mb-8 text-center text-white">Featured</h2>

                  {/* Timeline Container */}
                  <div className="relative ml-0 pl-0 pt-8">

                    {/* MediaPlanet Highlights */}
                    <div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <a
                        href="https://www.innovatingcanada.ca/technology/canadian-innovation-2025/cultivating-tomorrows-talent-why-internships-matter-more-than-ever/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:text-teal-200 underline text-base font-bold font-[Lora] block mb-2 transition-colors duration-200"
                      >
                        Shreya Saxena featured on MediaPlanet
                      </a>
                      <p className="text-xs text-purple-400/70 font-semibold mb-2">MediaPlanet News</p>
                      <p className="text-xs text-white/70 leading-relaxed">
                        Featured for insights on the importance of internships in shaping future talent, highlighting contributions to computer science and innovation.
                      </p>
                    </div>

                    {/* UBC Highlights */}
                    <div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <a
                        href="https://news.ok.ubc.ca/2025/04/28/how-one-student-connects-ai-innovation-to-wildfire-research/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:text-teal-200 underline text-base font-bold font-[Lora] block mb-2 transition-colors duration-200"
                      >
                        Shreya Saxena featured on UBC News
                      </a>
                      <p className="text-xs text-teal-400/70 font-semibold mb-2">UBC News</p>
                      <p className="text-xs text-white/70 leading-relaxed">
                        Featured for innovative work in AI and wildfire research, showcasing contributions to artificial intelligence.
                      </p>
                    </div>

                    {/* Navigating AI Article */}
                    <div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <a
                        href="https://www.thephoenixnews.com/posts/navigating-ai-ubcos-artificial-intelligence-club"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:text-teal-200 underline text-base font-bold font-[Lora] block mb-2 transition-colors duration-200"
                      >
                        Shreya Saxena featured in Phoenix News.
                      </a>
                      <p className="text-xs text-purple-400/70 font-semibold mb-2">Phoenix News</p>
                      <p className="text-xs text-white/70 leading-relaxed">
                        Read about Shreya's work with the AI Club at UBCO and how it’s fostering innovation in artificial intelligence.
                      </p>
                    </div>

                    {/* Instagram Highlights */}
                    <div className="mb-8 ml-2 bg-white/5 p-4 rounded-xl shadow-xl relative group hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                      <div className="timeline-simple-dot"></div>
                      <a
                        href="https://www.instagram.com/p/C8qM4DHPWwF/?img_index=1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:text-teal-200 underline text-base font-bold font-[Lora] block mb-2 transition-colors duration-200"
                      >
                        Shreya Saxena featured on Instagram.
                      </a>
                      <p className="text-xs text-purple-400/70 font-semibold mb-2">Instagram</p>
                      <p className="text-xs text-white/70 leading-relaxed">
                        Highlights from Shreya’s journey with the AI Club and her impactful contributions in AI.
                      </p>
                    </div>
                  </div>
                </div>




                {/* Resume Section with SVG Button */}
                <div
                  className="col-start-1 col-end-4 row-start-8 row-end-11 rounded-xl  flex items-center justify-center bounce-on-load transform transition-all duration-300 active:brightness-90 hover:brightness-110 cursor-pointer relative glass-morphism"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                  onClick={() => {
                    console.log("Testing");
                    const resumePath = "Shreya_Saxena_Resume.pdf";
                    const anchor = document.createElement("a");
                    anchor.href = resumePath;
                    anchor.download = "Shreya_Saxena_Resume.pdf";
                    console.log(anchor);
                    document.body.appendChild(anchor);
                    anchor.click();
                    document.body.removeChild(anchor);

                    // Show the download bar
                    const downloadBar = document.getElementById("download-bar");
                    if (downloadBar) {
                      downloadBar.style.display = "block";
                      setTimeout(() => {
                        downloadBar.style.display = "none"; // Hide after 3 seconds
                      }, 3000);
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
                </div>

                {/* Contact Buttons */}
                <div
                  className="col-start-7 col-end-9 row-start-8 row-end-11 rounded-xl p-4 text-white bounce-on-load flex flex-col justify-between glass-morphism"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <h2 className="text-xl font-bold mb-4 text-center">Contact Me</h2>


                  {/* Contact Buttons */}
                  <div className="flex justify-around items-center gap-4 mt-auto">
                    {/* GitHub Button */}
                    <div
                      className="w-12 h-12 cursor-pointer relative transform transition-all duration-300 hover:brightness-125"
                      onClick={() => {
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
                      onClick={() => {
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
                      onClick={() => {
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

        {/* Project Page */}
        <Route path="/projects" element={<Projects />} />
      </Routes>



    </>
  );
}

export default App;