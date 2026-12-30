"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Briefcase, ChevronDown, Filter, MapPin, Sparkles, X } from "lucide-react";
import type { Experience } from "@/types/database";

interface ExperienceTimelineProps {
  experiences: Experience[];
  activeSkillFilter: string | null;
  onToggleSkillFilter: (skill: string | null) => void;
}

function matchesSkill(tags: string[], filter: string | null): boolean {
  if (!filter) return false;
  const f = filter.toLowerCase();
  return tags.some(
    (t) => t.toLowerCase().includes(f) || f.includes(t.toLowerCase())
  );
}

export function ExperienceTimeline({
  experiences,
  activeSkillFilter,
  onToggleSkillFilter,
}: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });
  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (experiences[0]) initial[experiences[0].id] = true;
    return initial;
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl relative">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400 mb-2">
              01 / Journey &amp; Foundation
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Experience &amp; Education<span className="gradient-text">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeSkillFilter && (
              <button
                type="button"
                onClick={() => onToggleSkillFilter(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-400 hover:bg-cyan-500/20 transition-colors"
              >
                <Filter className="w-3 h-3" />
                Highlighting: {activeSkillFilter}
                <X className="w-3 h-3 ml-0.5" />
              </button>
            )}
            <p className="text-sm text-[var(--text-secondary)] max-w-md">
              Click any skill badge to highlight matching roles &amp; projects across the portfolio.
            </p>
          </div>
        </div>

        <div ref={containerRef} className="relative pl-7 sm:pl-11 space-y-6">
          {/* Base static rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-[2px] rounded-full bg-[var(--border-subtle)]"
          />

          {/* Scroll-linked glowing progress beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: beamScaleY, originY: 0 }}
            className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-cyan-400 to-emerald-400 shadow-[0_0_14px_rgba(6,182,212,0.65)]"
          />

          {experiences.map((exp, index) => {
            const isExpanded = !!expandedIds[exp.id];
            const hasMoreBullets = exp.description.length > 2;
            const visibleBullets = isExpanded
              ? exp.description
              : exp.description.slice(0, 2);
            const isHighlighted = matchesSkill(exp.tech_tags, activeSkillFilter);

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: index * 0.06 }}
                className={`relative bento-card rounded-3xl p-6 sm:p-8 transition-all ${
                  isHighlighted
                    ? "border-cyan-400/70 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400/30"
                    : activeSkillFilter
                      ? "opacity-65"
                      : ""
                }`}
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[34px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-primary)] border-2 transition-colors ${
                    isHighlighted
                      ? "border-cyan-400 shadow-[0_0_16px_rgba(6,182,212,0.85)]"
                      : "border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.65)]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                </span>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {exp.company_logo_url ? (
                      <img
                        src={exp.company_logo_url}
                        alt={exp.company}
                        className="h-12 w-12 rounded-2xl object-cover border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 text-indigo-400 shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-400">
                          {exp.employment_type}
                        </span>
                        {isHighlighted && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 border border-cyan-500/35 px-2.5 py-0.5 font-mono text-[11px] text-cyan-400">
                            <Sparkles className="w-3 h-3" />
                            Match
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                        {exp.company}
                        {exp.location && (
                          <span className="inline-flex items-center gap-1 ml-2 text-xs text-[var(--text-muted)]">
                            · <MapPin className="w-3 h-3" /> {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start shrink-0">
                    <span className="font-mono text-xs px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                      {exp.start_date} —{" "}
                      <span className={!exp.end_date ? "text-cyan-400 font-semibold" : ""}>
                        {exp.end_date || "Present"}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                      {exp.description.length} impact{exp.description.length === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>

                {/* Expandable Achievement Bullets */}
                {exp.description.length > 0 && (
                  <div className="mt-5">
                    <AnimatePresence initial={false}>
                      <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                        {visibleBullets.map((bullet, i) => (
                          <motion.li
                            key={`${exp.id}-bullet-${i}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </AnimatePresence>

                    {hasMoreBullets && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-indigo-400 hover:text-cyan-400 transition-colors"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                        {isExpanded
                          ? "Collapse highlights"
                          : `Expand ${exp.description.length - 2} more highlight${
                              exp.description.length - 2 > 1 ? "s" : ""
                            }`}
                      </button>
                    )}
                  </div>
                )}

                {/* Interactive Clickable Skill Badges */}
                {exp.tech_tags.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                    {exp.tech_tags.map((tag) => {
                      const active =
                        activeSkillFilter?.toLowerCase() === tag.toLowerCase();
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() =>
                            onToggleSkillFilter(active ? null : tag)
                          }
                          className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all ${
                            active
                              ? "border-cyan-400 bg-cyan-500/15 text-cyan-300 shadow-sm"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/45"
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
