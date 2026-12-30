"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  Star,
  Terminal,
} from "lucide-react";
import { SkillIcon } from "@/components/SkillIcon";
import type { Skill } from "@/types/database";

const SkillSphere = dynamic(
  () => import("@/components/3d/SkillSphere").then((mod) => mod.SkillSphere),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[340px] sm:h-[420px] rounded-3xl bento-card flex items-center justify-center">
        <div className="h-24 w-24 rounded-full border border-indigo-500/30 bg-indigo-500/10 animate-pulse" />
      </div>
    ),
  }
);

interface SkillsGridProps {
  skills: Skill[];
  activeSkillFilter: string | null;
  onToggleSkillFilter: (skill: string | null) => void;
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes("front")) return Layers;
  if (lower.includes("back")) return Terminal;
  if (lower.includes("data") || lower.includes("cloud")) return Database;
  if (lower.includes("ai") || lower.includes("ml") || lower.includes("nlp"))
    return Sparkles;
  if (lower.includes("devops") || lower.includes("tool")) return Cpu;
  return Code2;
}

export function SkillsGrid({
  skills,
  activeSkillFilter,
  onToggleSkillFilter,
}: SkillsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category))).filter(Boolean);
    return ["All", ...unique];
  }, [skills]);

  const grouped = useMemo(() => {
    const map = new Map<string, Skill[]>();
    skills.forEach((skill) => {
      const cat = skill.category || "Other";
      if (selectedCategory !== "All" && cat !== selectedCategory) return;
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat)!.push(skill);
    });
    return Array.from(map.entries());
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/3 h-72 w-[560px] rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400 mb-2">
              03 / Spatial Orbit &amp; Matrix
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Skills &amp; 3D Constellation<span className="gradient-text">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  onMouseEnter={() => setHoveredCategory(cat === "All" ? null : cat)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-category-tab"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Orbit Sphere + Categorized Glass Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SkillSphere
              skills={skills}
              hoveredCategory={hoveredCategory}
              selectedCategory={selectedCategory}
              activeSkillFilter={activeSkillFilter}
              onToggleSkillFilter={(name) =>
                onToggleSkillFilter(
                  activeSkillFilter?.toLowerCase() === name.toLowerCase()
                    ? null
                    : name
                )
              }
            />
          </div>

          <motion.div
            layout
            className={`lg:col-span-7 grid grid-cols-1 gap-5 ${
              grouped.length === 1 ? "sm:grid-cols-1" : "sm:grid-cols-2"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {grouped.map(([category, items], groupIndex) => {
                const CategoryIcon = getCategoryIcon(category);

                return (
                  <motion.div
                    key={category}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: groupIndex * 0.04 }}
                    onMouseEnter={() => setHoveredCategory(category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    className="group bento-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br from-indigo-500/15 to-cyan-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-500/25 text-indigo-400">
                            <CategoryIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-[var(--text-primary)]">
                              {category}
                            </h3>
                            <p className="font-mono text-[11px] text-[var(--text-muted)]">
                              {items.length} technologies
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => {
                          const isSelected =
                            activeSkillFilter?.toLowerCase() ===
                            skill.name.toLowerCase();

                          return (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() =>
                                onToggleSkillFilter(isSelected ? null : skill.name)
                              }
                              title="Click to highlight matching experience & projects"
                              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                                isSelected
                                  ? "border-cyan-400 bg-cyan-500/15 text-cyan-300 shadow-md shadow-cyan-500/15"
                                  : skill.is_featured
                                    ? "border-indigo-500/35 bg-indigo-500/10 text-[var(--text-primary)] hover:border-cyan-400/50"
                                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/40"
                              }`}
                            >
                              <SkillIcon
                                name={skill.icon_name}
                                className={`w-3.5 h-3.5 ${
                                  isSelected || skill.is_featured
                                    ? "text-cyan-400"
                                    : "text-indigo-400"
                                }`}
                              />
                              <span>{skill.name}</span>
                              {skill.is_featured && (
                                <Star
                                  className="w-2.5 h-2.5 text-amber-400"
                                  fill="currentColor"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
