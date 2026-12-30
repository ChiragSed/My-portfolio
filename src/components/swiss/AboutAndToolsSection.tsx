"use client";

import { useState } from "react";
import { SkillIcon } from "@/components/SkillIcon";
import type { Experience, Profile, Skill } from "@/types/database";

interface AboutAndToolsSectionProps {
  profile: Profile;
  experiences: Experience[];
  skills: Skill[];
}

export function AboutAndToolsSection({
  profile,
  experiences,
  skills,
}: AboutAndToolsSectionProps) {
  const [showAllTools, setShowAllTools] = useState(false);

  const featuredSkills = skills.filter((s) => s.is_featured);
  const topFiveTools = (featuredSkills.length >= 5 ? featuredSkills : skills).slice(
    0,
    5
  );
  const displayedTools = showAllTools ? skills : topFiveTools;

  const bulletFacts = [
    experiences[1]
      ? `${experiences[1].role} — ${experiences[1].company} (${experiences[1].start_date}–${experiences[1].end_date || "2027"})`
      : "Bachelor in Information Technology (BIT), Kathmandu",
    experiences[0]
      ? `${experiences[0].role} — ${experiences[0].company}`
      : "8+ Open-Source Full-Stack, AI/ML & Java Systems",
    "Seeking Software Engineering & Python/ML Internships",
    `Based in ${profile.location} · Building for real-world impact`,
  ];

  return (
    <section id="about" className="border-b border-[#3A2420] bg-[#0D0D0D]">
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (50%): ABOUT ME */}
        <div className="lg:col-span-6 px-4 sm:px-8 py-14 sm:py-16 border-b lg:border-b-0 lg:border-r border-[#3A2420]">
          <div className="mb-8">
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#EDE7DD]">
              ABOUT ME
            </h2>
            <div className="mt-2 w-14 h-[2px] bg-[#8C3B2B]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            {/* Vertical Portrait Card */}
            <div className="sm:col-span-5 swiss-card overflow-hidden bg-[#161212] p-2">
              <div className="relative aspect-[3/4] w-full bg-[#0D0D0D] border border-[#3A2420] overflow-hidden">
                <img
                  src="/images/avatar.svg"
                  alt={`${profile.full_name} studio portrait`}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D0D0D] to-transparent"
                />
              </div>
            </div>

            {/* Two Bio Paragraphs + 4-Item Terracotta Bullet List */}
            <div className="sm:col-span-7 space-y-4">
              <p className="text-sm leading-relaxed text-[#9A9590]">
                I&apos;m Chirag Sedhai, a Bachelor of Information Technology (BIT) student at Himalayan WhiteHouse International College in Kathmandu, Nepal, learning by building practical software from the ground up.
              </p>
              <p className="text-sm leading-relaxed text-[#9A9590]">
                Across full-stack web applications, Java/JDBC database tools, and Python machine learning &amp; Nepali NLP models, I focus on turning curiosity into clean, dependable engineering.
              </p>

              <ul className="pt-2 space-y-2.5 border-t border-[#3A2420]">
                {bulletFacts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#EDE7DD]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#8C3B2B] shrink-0"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column (50%): TOOLS I USE + Bordered Testimonial/Quote Card */}
        <div className="lg:col-span-6 px-4 sm:px-8 py-14 sm:py-16 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#EDE7DD]">
                  TOOLS I USE
                </h2>
                <div className="mt-2 w-14 h-[2px] bg-[#8C3B2B]" />
              </div>

              {skills.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllTools((prev) => !prev)}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C3B2B] hover:text-[#EDE7DD] transition-colors"
                >
                  {showAllTools ? "Top 5 Stack" : `All ${skills.length} Tools →`}
                </button>
              )}
            </div>

            {/* 5-Column Row of Dark Square Icon Badges */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {displayedTools.map((skill) => (
                <div
                  key={skill.id}
                  className="swiss-card aspect-square p-3 flex flex-col items-center justify-center text-center gap-2.5"
                >
                  <SkillIcon
                    name={skill.icon_name}
                    className="w-6 h-6 text-[#8C3B2B]"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#EDE7DD] leading-tight line-clamp-2">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Full-Width Bordered Testimonial / Philosophy Card */}
          <div className="swiss-card p-6 sm:p-7 space-y-4">
            <span
              aria-hidden="true"
              className="block font-display text-5xl leading-[0.65] text-[#8C3B2B] select-none"
            >
              &ldquo;
            </span>
            <p className="text-sm sm:text-base leading-relaxed text-[#EDE7DD]">
              Every project is an opportunity to bridge foundational computer science with practical problem-solving—building systems that are fast, structured, and purposeful.
            </p>
            <p className="text-right font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9590]">
              — {profile.full_name.toUpperCase()} · BIT ENGINEER, {profile.location.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
