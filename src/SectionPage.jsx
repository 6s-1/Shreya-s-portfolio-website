import { ArrowRight } from "lucide-react";
import Starfield from "./Starfield";

function SectionPage({ eyebrow, title, subtitle, items, groups }) {
  // Normalize to a list of sections. A flat `items` array becomes a single
  // untitled section, so existing callers (Research, Projects) are unchanged.
  const sections =
    groups && groups.length > 0
      ? groups
      : [{ heading: null, items: items || [] }];

  const getAssetPath = (filename) => {
    const basePath = import.meta.env.DEV ? "/" : "/Shreya-s-portfolio-website/";
    return `${basePath}${filename}`;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Starfield />

      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{ zIndex: 1, opacity: 0.5 }}
      >
        <object
          type="image/svg+xml"
          data={getAssetPath("bg_project-v1.svg")}
          className="w-full h-full"
          style={{ pointerEvents: "none" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 md:py-14 lg:py-16">
        <div className="mb-8 text-center">
          <h1 className="font-lora text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {sections.map((section, sectionIndex) => (
          <div
            key={section.heading || `section-${sectionIndex}`}
            className={sectionIndex > 0 ? "mt-12" : ""}
          >
            {section.heading && (
              <div className="mb-6 flex items-center gap-4">
                <h2 className="font-lora text-2xl font-bold text-white md:text-3xl">
                  {section.heading}
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-teal-300/40 to-transparent" />
              </div>
            )}

            {section.blurb && (
              <p className="mb-6 max-w-3xl text-sm leading-relaxed text-white/60">
                {section.blurb}
              </p>
            )}

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
          {section.items.map((item, index) => (
            <article
              key={`${item.meta}-${index}`}
              className={`glass-morphism relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-left text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_8px_32px_0_rgba(16,185,129,0.2)] ${item.fullWidth ? "md:col-span-2 xl:col-span-2" : ""}`}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                boxShadow:
                  "0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 1px 2px 0 rgba(255, 255, 255, 0.1)",
              }}
            >
              <div className="mb-4 flex flex-col items-center gap-3 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
                <p className="text-xs uppercase tracking-[0.35em] text-teal-300/80">
                  {item.meta}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                  >
                    {item.linkLabel || "Open"}
                    <ArrowRight size={14} />
                  </a>
                )}
              </div>

              {item.title && (
                <h2 className="mb-3 font-lora text-2xl font-bold text-teal-200 md:text-3xl">
                  {item.title}
                </h2>
              )}

              {item.description && (
                <p className="text-sm leading-relaxed text-white/75 md:text-base">
                  {item.description}
                </p>
              )}

              {item.points && item.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/75 md:text-base">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              {item.note && (
                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-white/45">
                  {item.note}
                </p>
              )}
            </article>
          ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SectionPage;