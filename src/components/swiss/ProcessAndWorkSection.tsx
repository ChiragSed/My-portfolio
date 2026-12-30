"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowRight,
  Code2,
  Compass,
  ExternalLink,
  FileCode2,
  Github,
  PenTool,
  Rocket,
  Search,
  X,
} from "lucide-react";
import type { Project } from "@/types/database";

interface ProcessAndWorkSectionProps {
  projects: Project[];
}

const PROCESS_STEPS = [
  {
    number: "01",
    icon: Search,
    title: "DISCOVER",
    description:
      "Research user workflows, domain constraints, and dataset structure before writing a single line.",
  },
  {
    number: "02",
    icon: Compass,
    title: "DEFINE",
    description:
      "Map clear system requirements, relational schemas, and API contracts with measurable goals.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "DESIGN",
    description:
      "Prototype sharp interfaces and modular component hierarchies tailored for clarity and speed.",
  },
  {
    number: "04",
    icon: Code2,
    title: "DEVELOP",
    description:
      "Implement full-stack features, ML pipelines, and database queries with clean, maintainable code.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "DELIVER",
    description:
      "Benchmark accuracy, verify edge cases, and deploy reliable builds ready for real-world use.",
  },
];

export function ProcessAndWorkSection({
  projects,
}: ProcessAndWorkSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="work" className="border-b border-[#3A2420] bg-[#0D0D0D]">
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (35% -> 4/12 cols): MY PROCESS */}
        <div className="lg:col-span-4 px-4 sm:px-8 py-14 sm:py-16 border-b lg:border-b-0 lg:border-r border-[#3A2420]">
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#EDE7DD]">
              MY PROCESS
            </h2>
            <div className="mt-2 w-14 h-[2px] bg-[#8C3B2B]" />
          </div>

          <div className="relative space-y-7">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === PROCESS_STEPS.length - 1;
              return (
                <div key={step.number} className="relative flex gap-5">
                  {/* Vertical connecting line */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute left-[19px] top-11 -bottom-5 w-[1px] bg-[#3A2420]"
                    />
                  )}

                  <div className="shrink-0 w-10 text-center">
                    <span className="font-display text-4xl leading-none text-[#8C3B2B]">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-0.5">
                    <div className="flex items-center gap-2">
                      <Icon
                        className="w-4 h-4 text-[#8C3B2B]"
                        strokeWidth={1.5}
                      />
                      <h3 className="font-display text-lg uppercase tracking-wider text-[#EDE7DD]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#9A9590]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (65% -> 8/12 cols): FEATURED WORK */}
        <div className="lg:col-span-8 px-4 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#EDE7DD]">
                FEATURED WORK
              </h2>
              <div className="mt-2 w-14 h-[2px] bg-[#8C3B2B]" />
            </div>

            {projects.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#8C3B2B] hover:text-[#EDE7DD] transition-colors"
              >
                {showAll
                  ? "Show top 4 projects"
                  : `View more projects (${projects.length})`}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group swiss-card cursor-pointer overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Dark-framed preview thumbnail */}
                  <div className="relative h-52 sm:h-56 w-full bg-[#0D0D0D] border-b border-[#3A2420] overflow-hidden p-3">
                    <div className="relative h-full w-full border border-[#3A2420] bg-[#161212] overflow-hidden">
                      {project.thumbnail_url ? (
                        <img
                          src={project.thumbnail_url}
                          alt={project.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="h-full w-full relative flex flex-col justify-between p-5 bg-[radial-gradient(circle_at_80%_20%,rgba(140,59,43,0.22),transparent_60%)]">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9590]">
                              PRJ // {String(idx + 1).padStart(2, "0")}
                            </span>
                            <FileCode2
                              className="w-4 h-4 text-[#8C3B2B]"
                              strokeWidth={1.5}
                            />
                          </div>

                          <div className="space-y-2">
                            <div className="font-display text-2xl uppercase tracking-wide text-[#EDE7DD]/90 leading-none group-hover:text-[#EDE7DD]">
                              {project.title}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {project.tech_stack.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-[#3A2420] bg-[#0D0D0D] px-2 py-0.5 font-mono text-[10px] uppercase text-[#9A9590]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-5 flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-xl uppercase tracking-wide text-[#EDE7DD] group-hover:text-[#C2543E] transition-colors truncate">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9590] truncate">
                        {project.category} · {project.tech_stack.slice(0, 2).join(" / ")}
                      </p>
                    </div>

                    <ArrowRight className="w-4 h-4 text-[#8C3B2B] shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Swiss Editorial Case Study Modal */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="swiss-case-study-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#161212] border border-[#3A2420] rounded-[2px] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#3A2420] bg-[#161212]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="border border-[#8C3B2B] bg-[#8C3B2B]/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#EDE7DD] shrink-0">
                  {activeProject.category}
                </span>
                <h3
                  id="swiss-case-study-title"
                  className="font-display text-2xl uppercase tracking-wide text-[#EDE7DD] truncate"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="flex h-8 w-8 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#9A9590] hover:text-[#EDE7DD] hover:border-[#8C3B2B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {activeProject.thumbnail_url && (
                <div className="border border-[#3A2420] overflow-hidden max-h-72">
                  <img
                    src={activeProject.thumbnail_url}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-sm sm:text-base text-[#EDE7DD] leading-relaxed">
                {activeProject.short_description}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeProject.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#3A2420] bg-[#0D0D0D] px-2.5 py-1 font-mono text-[11px] uppercase text-[#9A9590]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="border-t border-[#3A2420] pt-5 markdown-prose">
                {activeProject.full_details ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {activeProject.full_details}
                  </ReactMarkdown>
                ) : (
                  <p>No additional case study details added yet.</p>
                )}
              </div>

              <div className="pt-4 border-t border-[#3A2420] flex flex-wrap items-center gap-3">
                {activeProject.github_url && (
                  <a
                    href={activeProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#8C3B2B] bg-[#8C3B2B] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#EDE7DD] hover:bg-[#a14634]"
                  >
                    <Github className="w-4 h-4" />
                    GitHub Repository
                  </a>
                )}
                {activeProject.live_url && (
                  <a
                    href={activeProject.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#3A2420] bg-[#0D0D0D] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#EDE7DD] hover:border-[#8C3B2B]"
                  >
                    <ExternalLink className="w-4 h-4 text-[#8C3B2B]" />
                    Live Preview
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
