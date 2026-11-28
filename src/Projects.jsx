import React from "react";
import Starfield from "./Starfield";

function Projects() {
  const getAssetPath = (filename) => {
    const basePath = import.meta.env.DEV ? '/' : '/Shreya-s-portfolio-website/';
    return `${basePath}${filename}`;
  };

  return (
    <div className="relative min-h-screen w-full">
      {/* Starfield Background */}
      <Starfield />
      
      {/* SVG Background */}
      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{ zIndex: 1, opacity: 0.5 }}
      >
        <object
          type="image/svg+xml"
          data={getAssetPath("bg_project-v1.svg")}
          className="w-full h-full"
          style={{ pointerEvents: 'none' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 md:py-14 lg:py-16">
        <div className="mb-8 text-center">
          <h1 className="font-lora text-4xl font-bold text-white md:text-5xl lg:text-6xl">Projects</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">
          </p>
        </div>
      </div>

      <div
        className="container mx-auto grid grid-cols-3 grid-rows-11 gap-y-3 gap-x-4 px-4 pb-4 pt-1 relative"
        style={{ gridTemplateColumns: "1fr 1fr 1fr", zIndex: 10 }}
      >
        {/* Section 1 */}
        <div
          className="
            col-span-3 
            row-start-3 
            rounded-xl 
            p-4 
            flex 
            flex-row 
            items-center 
            justify-start 
             text-white 
            overflow-hidden
            shadow-lg 
            mx-8
            font-quantico
            glass-morphism
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* SVG Section */}
          <div className="relative">
              <object
              type="image/svg+xml"
              data={getAssetPath("chatbot.svg")}
              className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
              style={{
                filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              Your browser does not support SVG.
            </object>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/AI-CLUB-CHATBOT-Generator"
              target="_blank"
              rel="noopener noreferrer"
              className="
                absolute 
                bottom-4 
                right-4 
                bg-gray-700 
                hover:bg-gray-600 
                text-white 
                font-semibold 
                px-4 
                py-2 
                rounded-lg 
                flex 
                items-center
                text-sm
              "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Chatbot Generation Guide</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              A modular AI chatbot built using AIML and Java to enhance student
              learning in artificial intelligence. The project emphasizes
              hands-on experiences, open-source collaboration, and
              accessibility.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Interactive AI-driven chatbot for learning enhancement.</li>
              <li>Modular design with customizability and scalability.</li>
              <li>Comprehensive setup guide for easy integration and use.</li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="chatbot_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "13rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>
          </div>
        </div>

        {/* Section 2 */}
        <div
          className="
    col-span-3 
    row-start-4 
    rounded-xl 
    p-4 
    flex 
    flex-row 
    items-center
     text-white  
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
    glass-morphism
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("pantry_sidekick.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Pantry-Sidekick_GIT-Hackathon-2024"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center
        text-sm
      "

            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Pantry Sidekick</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              A ML-powered food management app to streamline pantry inventory
              tracking and reduce food waste, created in over 40 hours for the
              Girls in Tech Hackathon 2024.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>
                Real-time pantry item recognition using YOLOv8 with CUDA and a
                custom Roboflow-trained dataset.
              </li>
              <li>
                Flask-based backend with REST API and responsive HTML/CSS for
                seamless inventory management.
              </li>
              <li>
                ML-powered spoilage prediction and recipe suggestions to
                minimize food waste.
              </li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="pantry_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "18rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>
          </div>
        </div>

        {/* Section 3 */}
        <div
          className="
    col-span-3 
    row-start-5 
    rounded-xl 
    p-4 
    flex 
    flex-row 
     text-white 
    items-center 
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 5px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("aid_finder.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/AID-FINDER"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center
        text-sm
      "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Aid-Finder</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              AidFinder is an Android application designed to assist homeless individuals and those facing food insecurity in locating nearby shelters and food banks, featuring map navigation and a review system for real-time, user-friendly support.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Real-time geolocation with GPS APIs.</li>
              <li>Map frameworks for dynamic routing to shelters/food banks.</li>
              <li>
                Google Cloud Services(Firebase) for secure storage.
              </li>

            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="aid_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "13rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>

          </div>
        </div>


        <div
          className="
    col-span-3 
    row-start-6 
    rounded-xl 
    p-4 
    flex 
    flex-row 
    items-center
     text-white  
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("gandhian.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://xd.adobe.com/view/5d2d754b-6f35-47aa-6c67-0677db5b3444-2b1c/"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">run</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">The Gandhian Code</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              Created for the Adobe Creative Challenge, celebrating 150 years of Gandhian virtues with a focus on non-violence and its relevance in modern society.
            </p>
            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>
                Built with Adobe XD featuring scroll-based interactions, smooth
                transitions, and navigable panels.
              </li>
              <li>
                Detailed illustrations and optimized visuals using Adobe Photoshop and
                Adobe Stock.
              </li>
              <li>
                Modular layout showcasing Gandhian movements, ideologies, and policies
                for easy navigation and engagement.
              </li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="gandhi_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "15rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>
          </div>
        </div>


        <div
          className="
    col-span-3 
    row-start-7 
    rounded-xl 
    p-4 
    flex 
    flex-row 
    items-center 
     text-white 
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("aircraft.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Century-of-Skies-Analyzing-100-Years-of-Aircraft-Incident-Data-"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Aircraft Analysis</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              A comprehensive data analysis project analyzing 100 years of aircraft incidents [1920-2020] using Python libraries uncovering trends in aviation safety, fatalities, and factors through interactive visualizations.
            </p>
            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Extracted incident data using BeautifulSoup for web scraping.</li>
              <li>Analyzed trends with pandas and numpy, visualized using matplotlib, seaborn, and plotly.</li>
              <li>
                Interactive plots to explore relationships between aircraft types,
                timing, and operator locations.
              </li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="aircraft_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "11rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>

          </div>
        </div>


        <div
          className="
    col-span-3 
    row-start-8 
    rounded-xl 
    p-4 
    flex 
    flex-row 
    items-center 
     text-white 
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("carbon.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Carbon-Emission-Calculator"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Carbon Emission Calculator</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              A Carbon Emission Calculator website to assess the carbon footprint of laptops by automating battery report data collection, processing CO2 emissions, and providing user-friendly insights.
            </p>
            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Backend in Django with APIs to calculate CO2 emissions from battery report data.</li>
              <li>Automated battery report data collection and processing, storing results in a Postgres database.</li>
              <li>Web interface with Bootstrap for viewing power consumption and tracking emissions.</li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="carbon_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "11rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>

          </div>
        </div>


        <div
          id="wildfire-research"
          className="
    col-span-3 
    row-start-9 
    rounded-xl 
    p-4 
    flex 
    flex-row 
    items-center 
     text-white 
    justify-start 
    overflow-hidden
    shadow-lg 
    mx-8
  "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <object
                type="image/svg+xml"
                data={getAssetPath("wildfire.svg")}
                className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
                style={{
                  filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
                }}
              >
                Your browser does not support SVG.
              </object>
            </a>

            {/* Code Button */}
            <a
              href="https://app.powerbi.com/view?r=eyJrIjoiMDdjMjY4YTQtMjI1ZC00OGFhLTk1MGItNTMwNGY5YjRmYzQzIiwidCI6IjJiODMyY2E0LWM0ODQtNDE2Yi04NjE0LTVkNWQ3M2IwYjk0MSJ9"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">run</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">AI-Driven Wildfire Research</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              An AI-driven wildfire risk prediction model on Microsoft Azure, utilizing IoT and satellite data for real-time analytics, paired with a user-friendly web interface for live risk data visualization.
            </p>
            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>
                IoT and satellite remote sensing data utilised via Microsoft Azure for
                real-time wildfire risk prediction.
              </li>
              <li>
                Backend system with optimized data processing and DBMS for seamless
                integration with AI models.
              </li>
              <li>
                Web interface for live risk visualization and predictive analytics to
                support wildfire management.
              </li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="wildfire_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "11rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>

          </div>
        </div>
        {/* Section 8 */}
        <div
          className="
            col-span-3 
            row-start-10 
            rounded-xl 
            p-4 
            flex 
            flex-row 
            items-center 
            justify-start 
             text-white 
            overflow-hidden
            shadow-lg 
            mx-8
            font-quantico
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* SVG Section */}
          <div className="relative">
            <object
              type="image/svg+xml"
              data={getAssetPath("website.svg")}
              className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
              style={{
                filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              Your browser does not support SVG.
            </object>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Shreya-s-portfolio-website"
              target="_blank"
              rel="noopener noreferrer"
              className="
                absolute 
                bottom-4 
                right-4 
                bg-gray-700 
                hover:bg-gray-600 
                text-white 
                font-semibold 
                px-4 
                py-2 
                rounded-lg 
                flex 
                items-center
                text-sm
              "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Personal portfolio website</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
            A visually engaging and highly responsive personal portfolio website built to effectively highlight my skills, projects, and accomplishments 
            while maintaining a clean and modern aesthetic.  
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
            <li>Designed using the Bento Box method for a clean and modular layout.</li>
  <li>Built with custom-built SVG graphics for a unique and engaging design.</li>
  <li>Hosted with GitHub Actions for CI/CD, following an iterative development process.</li>

            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="website_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "18rem", // Match the size in the first example
                  height: "3rem", // Match the size in the first example
                  marginLeft: "0.25rem", // Spacing from the text
                }}
              />
            </h3>
          </div>
        </div>

        {/* Section 9 - Metis */}
        <div
          className="
            col-span-3
            row-start-1
            rounded-xl
            p-4
            flex
            flex-row
            items-center
            justify-start
             text-white
            overflow-hidden
            shadow-lg
            mx-8
            font-quantico
            glass-morphism
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <object
              type="image/svg+xml"
              data={getAssetPath("metis.svg")}
              className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
              style={{
                filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              Your browser does not support SVG.
            </object>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Metis"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h2 className="font-lora text-xl font-bold text-teal-200 md:text-2xl">Metis</h2>
              <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200">
                🏆 1st place — HackNation (MIT &amp; Stanford)
              </span>
            </div>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              An AI-powered browser automation assistant for Firefox that runs as a
              sidebar extension, letting you drive and automate the pages you are
              already on through natural language.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Sidebar assistant built on the Manifest V3 extension APIs.</li>
              <li>Background and content scripts that act on the active tab.</li>
              <li>Published to Mozilla Add-ons with a companion landing site.</li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="metis_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "15rem",
                  height: "3rem",
                  marginLeft: "0.25rem",
                }}
              />
            </h3>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              <a
                href="https://metistech.lovable.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 underline transition-colors hover:text-teal-200"
              >
                Website
              </a>
              <a
                href="https://addons.mozilla.org/en-GB/firefox/addon/metis/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 underline transition-colors hover:text-teal-200"
              >
                Get the Firefox add-on
              </a>
            </div>
          </div>
        </div>

        {/* Section 10 - Ember */}
        <div
          className="
            col-span-3
            row-start-2
            rounded-xl
            p-4
            flex
            flex-row
            items-center
            justify-start
             text-white
            overflow-hidden
            shadow-lg
            mx-8
            font-quantico
            glass-morphism
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <object
              type="image/svg+xml"
              data={getAssetPath("ember.svg")}
              className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
              style={{
                filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              Your browser does not support SVG.
            </object>

            {/* Code Button */}
            <a
              href="https://6s-1.github.io/modis-viirs-fire-harmonisation/"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">run</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h2 className="font-lora text-xl font-bold text-teal-200 md:text-2xl">Ember</h2>
              <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200">
                🏆 2nd runner-up, Local Impact — NASA Space Apps Toronto 2026
              </span>
            </div>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              Ember joins 26 years of NASA MODIS and VIIRS fire detections into one
              comparable record for Canada, so any season can be read against the 25
              before it. VIIRS finds 4.31x as many fire cell-days as MODIS, leaving a
              seam in 2012; Ember converts the whole record to VIIRS-equivalent fire
              cell-days so the years sit on one scale.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Burning activity calendar for any area of Canada, Nov 2000 to today.</li>
              <li>Cuts yearly error from 8.3% to 5.7% Canada-wide against held-out VIIRS years.</li>
              <li>Validated against NBAC burned area, showing no step at the 2012 sensor change.</li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="ember_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "13rem",
                  height: "3rem",
                  marginLeft: "0.25rem",
                }}
              />
            </h3>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              <a
                href="https://github.com/6s-1/modis-viirs-fire-harmonisation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 underline transition-colors hover:text-teal-200"
              >
                View the code
              </a>
            </div>
          </div>
        </div>

        {/* Section 11 - Big Picture */}
        <div
          className="
            col-span-3
            row-start-11
            rounded-xl
            p-4
            flex
            flex-row
            items-center
            justify-start
             text-white
            overflow-hidden
            shadow-lg
            mx-8
            font-quantico
            glass-morphism
          "
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
          }}
        >
          {/* Container for SVG and Code Button */}
          <div className="relative">
            <object
              type="image/svg+xml"
              data={getAssetPath("bigpicture.svg")}
              className="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 object-cover rounded-lg"
              style={{
                filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))",
              }}
            >
              Your browser does not support SVG.
            </object>

            {/* Code Button */}
            <a
              href="https://github.com/6s-1/Big-Picture"
              target="_blank"
              rel="noopener noreferrer"
              className="
        absolute 
        bottom-4 
        right-4 
        bg-gray-700 
        hover:bg-gray-600 
        text-white 
        font-semibold 
        px-4 
        py-2 
        rounded-lg 
        flex 
        items-center 
        text-sm
      "
            >
              <span className="material-icons mr-2">code</span>
            </a>
          </div>

          {/* Text and Details Section */}
          <div className="ml-4 flex-grow">
            <h2 className="mb-2 font-lora text-xl font-bold text-teal-200 md:text-2xl">Big Picture</h2>
            <p className="text-xs md:text-sm lg:text-base mb-2">
              A capstone desktop application that pulls a person&apos;s projects and
              experience into one place and turns them into tailored job
              application materials.
            </p>

            <h3 className="mb-1 font-lora text-base font-semibold">Key Features:</h3>
            <ul className="list-disc list-inside text-xs md:text-sm lg:text-base">
              <li>Resume and cover letter generation with LaTeX PDF export.</li>
              <li>ATS job match scoring and learning recommendations.</li>
              <li>Project scanning with similarity detection and exclusions.</li>
            </ul>
            <h3 className="mb-1 flex items-center font-lora text-base font-semibold">
              Tech Stack:&nbsp;
              <img
                src="bigpicture_stack.svg"
                alt="Tech Stack Icon"
                style={{
                  filter: "drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.2))",
                  width: "16rem",
                  height: "3rem",
                  marginLeft: "0.25rem",
                }}
              />
            </h3>
          </div>
        </div>



        {/* Floating Menu Bar
<div
  className="fixed bottom-0 left-1/2 transform -translate-x-1/2 text-white flex justify-around items-center p-4 shadow-md z-50 rounded-lg"
  style={{
    backgroundColor: "rgb(173, 216, 230)", // Solid light blue background
  }}
>
  <button
    className="flex flex-col items-center text-sm text-white rounded-lg px-4 py-2 transition-all hover:opacity-90 focus:outline-none"
    onClick={() => window.scrollTo(0, 0)}
  >
    <span className="material-icons">home</span>
    Home
  </button>
</div> */}
      </div>

    </div>

  );
}

export default Projects;