/* eslint-disable react/prop-types */
import { ArrowRight, Download, Github, Mail, Linkedin } from "lucide-react";
import { mobileSections } from "../data/sections";

const getAssetPath = (filename) => {
  const basePath = import.meta.env.DEV ? "/" : "/Shreya-s-portfolio-website/";
  return `${basePath}${filename}`;
};

const glass = {
  backgroundColor: "rgba(255, 255, 255, 0.04)",
  backdropFilter: "blur(20px) saturate(180%)",
  WebkitBackdropFilter: "blur(20px) saturate(180%)",
  boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
};

async function downloadResume() {
  const href = getAssetPath("resume.pdf");

  const click = (url) => {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Shreya Saxena Resume.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  try {
    const response = await fetch(href);
    if (!response.ok) throw new Error(`Failed to fetch resume: ${response.status}`);
    const url = URL.createObjectURL(await response.blob());
    click(url);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Resume download failed", error);
    click(href);
  }
}

/**
 * The mobile landing page: a compact hero followed by tappable summary cards.
 *
 * The desktop tiles inline the full experience timeline and education detail,
 * which would make for a very long scroll on a phone before a visitor reached
 * projects or contact. Here each section is a short teaser that opens the full
 * content in a sheet.
 */
export default function MobileHome({ onOpen }) {
  return (
    <div className="safe-top relative min-h-screen w-full px-4 pb-16 pt-6" style={{ zIndex: 10 }}>
      {/* Hero */}
      <header className="mx-auto mb-6 max-w-md pr-14 text-left">
        <h1 className="font-lora text-[2rem] font-bold leading-tight text-white">
          Shreya Saxena
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-teal-300/90">
          AI engineer and computer science graduate, building practical machine learning for
          climate, space and public-interest work.
        </p>
      </header>

      <div
        className="glass-morphism mx-auto mb-6 flex max-w-md items-center justify-center overflow-hidden rounded-2xl p-3"
        style={glass}
      >
        <object
          type="image/svg+xml"
          data={getAssetPath("shreya_face_shadow.svg")}
          className="h-40 w-40"
          style={{ pointerEvents: "none" }}
          aria-label="Illustration of Shreya Saxena"
        >
          Your browser does not support SVG.
        </object>
      </div>

      {/* Section cards */}
      <nav aria-label="Sections" className="mx-auto flex max-w-md flex-col gap-3">
        {mobileSections.map((section) => (
          <button
            key={section.key}
            type="button"
            onClick={() => onOpen(section.key)}
            className="glass-morphism flex min-h-[88px] w-full flex-col items-start justify-center gap-1 rounded-2xl px-5 py-4 text-left text-white transition-all duration-200 active:brightness-125"
            style={glass}
          >
            <span className="flex w-full items-center justify-between gap-3">
              <span className="font-lora text-xl font-semibold">{section.label}</span>
              <ArrowRight size={18} className="shrink-0 text-teal-300" aria-hidden="true" />
            </span>
            <span className="text-sm leading-relaxed text-white/70">{section.teaser}</span>
          </button>
        ))}
      </nav>

      {/* Resume + direct links */}
      <div className="mx-auto mt-4 flex max-w-md flex-col gap-3">
        <button
          type="button"
          onClick={downloadResume}
          className="glass-morphism flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl px-5 font-lora text-lg font-semibold text-white transition-all duration-200 active:brightness-125"
          style={glass}
        >
          <Download size={18} aria-hidden="true" />
          Download resume
        </button>

        <div className="flex items-center justify-center gap-3">
          <a
            href="https://github.com/6s-1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass-morphism flex h-12 w-12 items-center justify-center rounded-full text-white/85 transition-all active:brightness-125"
            style={glass}
          >
            <Github size={20} aria-hidden="true" />
          </a>
          <a
            href="mailto:shreya.saxena@gmail.com"
            aria-label="Send an email"
            className="glass-morphism flex h-12 w-12 items-center justify-center rounded-full text-white/85 transition-all active:brightness-125"
            style={glass}
          >
            <Mail size={20} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/shreya--saxena/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="glass-morphism flex h-12 w-12 items-center justify-center rounded-full text-white/85 transition-all active:brightness-125"
            style={glass}
          >
            <Linkedin size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
