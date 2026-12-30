"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BookOpen,
  ExternalLink,
  Filter,
  FolderGit2,
  Github,
  Sparkles,
  X,
} from "lucide-react";
import { TiltCard } from "@/components/3d/TiltCard";
import type { Project } from "@/types/database";

interface ProjectShowcaseProps {
  projects: Project[];
  activeSkillFilter: string | null;
  onToggleSkillFilter: (skill: string | null) => void;
}

function matchesProjectSkill(stack: string[], filter: string | null): boolean {
  if (!filter) return false;
  const f = filter.toLowerCase();
  return stack.some(
    (tech) => tech.toLowerCase().includes(f) || f.includes(tech.toLowerCase())
  );
}

export function ProjectShowcase({
  projects,
  activeSkillFilter,
  onToggleSkillFilter,
}: ProjectShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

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
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              02 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Featured Projects<span className="gradient-text">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeSkillFilter && (
              <button
                type="button"
                onClick={() => onToggleSkillFilter(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 font-mono text-xs text-cyan-400"
              >
                <Filter className="w-3 h-3" />
                {activeSkillFilter}
                <X className="w-3 h-3" />
              </button>
            )}

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors border ${
                      isActive
                        ? "text-white border-indigo-500/60"
                        : "text-[var(--text-secondary)] border-[var(--border-subtle)] bg-[var(--bg-card)] hover:text-[var(--text-primary)] hover:border-indigo-500/30"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {category}
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3D Perspective-Tilt Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHighlighted = matchesProjectSkill(
                project.tech_stack,
                activeSkillFilter
              );
              const featuredSpan =
                project.featured && selectedCategory === "All" && idx === 0;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  className={featuredSpan ? "md:col-span-2 lg:col-span-2" : ""}
                >
                  <TiltCard
                    className={`group h-full bento-card rounded-3xl overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 ${
                      isHighlighted
                        ? "border-cyan-400/75 ring-1 ring-cyan-400/35"
                        : activeSkillFilter
                          ? "opacity-60"
                          : ""
                    }`}
                  >
                    <div className="relative z-20 preserve-3d">
                      {/* Thumbnail with Zoom-on-Hover */}
                      <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                        {project.thumbnail_url ? (
                          <img
                            src={project.thumbnail_url}
                            alt={project.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="h-full w-full bg-grid-pattern relative flex items-center justify-center p-6 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-cyan-500/20 group-hover:scale-110 transition-transform duration-700" />
                            <div className="relative flex flex-col items-center text-center gap-2.5 depth-layer-sm">
                              <div className="h-12 w-12 rounded-2xl border border-indigo-500/30 bg-[var(--bg-card)]/90 flex items-center justify-center text-indigo-400 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <FolderGit2 className="w-6 h-6" />
                              </div>
                              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                                {project.slug}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 depth-layer-md">
                          <span className="rounded-lg glass-surface px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow">
                              <Sparkles className="w-3 h-3" />
                              Featured
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-6 preserve-3d">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-indigo-400 transition-colors depth-layer-sm">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                          {project.short_description}
                        </p>

                        {/* Depth-Layered Floating Tech Stack Pills */}
                        <div className="mt-4 flex flex-wrap gap-1.5 depth-layer-md">
                          {project.tech_stack.map((tech) => {
                            const active =
                              activeSkillFilter?.toLowerCase() === tech.toLowerCase();
                            return (
                              <button
                                key={tech}
                                type="button"
                                onClick={() =>
                                  onToggleSkillFilter(active ? null : tech)
                                }
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-all shadow-sm ${
                                  active
                                    ? "border-cyan-400 bg-cyan-500/15 text-cyan-300"
                                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/40"
                                }`}
                              >
                                {tech}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="relative z-20 px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 bg-black/[0.02] dark:bg-white/[0.015] depth-layer-sm">
                      <div className="flex items-center gap-2">
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-indigo-500/45 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            GitHub
                          </a>
                        )}
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400 hover:bg-cyan-500/20 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Case Study
                      </button>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 3D-Elevated Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18, rotateX: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18, rotateX: 4 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl border border-indigo-500/30 bg-[var(--bg-card)] shadow-[0_25px_70px_-15px_rgba(99,102,241,0.35)]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[var(--border-subtle)] glass-surface">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="rounded-lg bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-400 shrink-0">
                    {activeProject.category}
                  </span>
                  <h3
                    id="case-study-title"
                    className="text-base sm:text-lg font-bold text-[var(--text-primary)] truncate"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study modal"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {activeProject.thumbnail_url && (
                  <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] max-h-72">
                    <img
                      src={activeProject.thumbnail_url}
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-medium">
                  {activeProject.short_description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeProject.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-5 markdown-prose">
                  {activeProject.full_details ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {activeProject.full_details}
                    </ReactMarkdown>
                  ) : (
                    <p>No additional case study notes added yet.</p>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  {activeProject.github_url && (
                    <a
                      href={activeProject.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20"
                    >
                      <Github className="w-4 h-4" />
                      View Repository
                    </a>
                  )}
                  {activeProject.live_url && (
                    <a
                      href={activeProject.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <ExternalLink className="w-4 h-4 text-cyan-400" />
                      Open Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
