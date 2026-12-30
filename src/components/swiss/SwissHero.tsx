"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Eye, Layers } from "lucide-react";
import type { Profile } from "@/types/database";

interface SwissHeroProps {
  profile: Profile;
  projectCount: number;
  skillCount: number;
  onOpenResume: () => void;
}

export function SwissHero({
  profile,
  projectCount,
  skillCount,
  onOpenResume,
}: SwissHeroProps) {
  const nameParts = profile.full_name.trim().split(/\s+/);
  const firstName = nameParts[0] || "CHIRAG";
  const lastName = nameParts.slice(1).join(" ") || "SEDHAI";

  return (
    <section
      id="top"
      className="relative border-b border-[#3A2420] bg-[#0D0D0D] overflow-hidden"
    >
      {/* Subtle warm dark-brown radial glow behind hero portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-[540px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(140,59,43,0.28)_0%,rgba(58,36,32,0.16)_42%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-14 relative">
        {/* Massive Edge-to-Edge Uppercase PORTFOLIO Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 w-full overflow-hidden"
        >
          <h1
            className="font-display uppercase text-[#EDE7DD] text-center leading-[0.83] tracking-[0.02em] select-none w-full"
            style={{ fontSize: "clamp(4.4rem, 19.2vw, 16.4rem)" }}
          >
            PORTFOLIO
          </h1>
        </motion.div>

        {/* 3-Column Swiss Editorial Grid below/overlapping PORTFOLIO */}
        <div className="relative z-20 -mt-6 sm:-mt-16 lg:-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Center Focal Point Portrait (shown first on mobile, center on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 lg:order-2 flex justify-center relative"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[370px] aspect-[4/5] flex items-end justify-center">
              {/* Warm studio glow right behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-8 bottom-12 rounded-full bg-[radial-gradient(circle,rgba(140,59,43,0.34)_0%,rgba(58,36,32,0.18)_52%,transparent_75%)] blur-xl"
              />

              <img
                src="/images/avatar.svg"
                alt={`${profile.full_name} portrait`}
                className="relative z-10 w-full h-full object-contain object-bottom select-none"
              />

              {/* Bottom smooth blend into #0D0D0D */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent"
              />

              {/* Circular rotating curved text badge stamp near right shoulder */}
              <div
                aria-hidden="true"
                className="absolute right-2 sm:right-0 bottom-28 sm:bottom-36 z-30 h-24 w-24 sm:h-28 sm:w-28"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full animate-spin-slow"
                >
                  <defs>
                    <path
                      id="shoulder-stamp-path"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r="28"
                    fill="#161212"
                    stroke="#8C3B2B"
                    strokeWidth="1"
                  />
                  <text
                    fill="#EDE7DD"
                    fontSize="8.2"
                    fontFamily="monospace"
                    letterSpacing="2.3"
                  >
                    <textPath href="#shoulder-stamp-path" startOffset="0%">
                      {`${firstName.toUpperCase()} ${lastName.toUpperCase()} • SOFTWARE & AI • `}
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold tracking-widest text-[#8C3B2B]">
                  CS
                </span>
              </div>
            </div>
          </motion.div>

          {/* Left Column: Stacked Discipline Title + Quote + Handwritten Signature */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-4 lg:order-1 space-y-6 pb-2"
          >
            <div className="space-y-3">
              <div className="font-display text-4xl sm:text-5xl uppercase leading-[0.94] tracking-wide text-[#EDE7DD]">
                <div>CODE /</div>
                <div>WEB /</div>
                <div>APPLIED AI</div>
              </div>

              <div className="space-y-1 pt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A9590]">
                <p>FULL-STACK ENGINEERING</p>
                <p>MACHINE LEARNING &amp; NLP</p>
                <p>DATABASE ARCHITECTURE</p>
              </div>
            </div>

            <div className="w-12 h-[2px] bg-[#8C3B2B]" />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-6xl leading-[0.72] text-[#8C3B2B] select-none pt-1"
                >
                  &ldquo;
                </span>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-wide leading-tight text-[#EDE7DD]">
                  {(
                    profile.subheadline ||
                    "Turning curiosity into working software, one build at a time."
                  ).toUpperCase()}
                </p>
              </div>

              <div className="pl-9">
                <p className="font-script text-3xl sm:text-4xl text-[#EDE7DD] leading-none">
                  {profile.full_name}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Two-Line Name + Bio + 3-Column Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="lg:col-span-4 lg:order-3 space-y-5 pb-2"
          >
            <div className="space-y-2">
              <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.88] tracking-wide text-[#EDE7DD]">
                <span className="block">{firstName}</span>
                <span className="block">{lastName}</span>
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8C3B2B] font-semibold">
                {profile.headline.toUpperCase()}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#9A9590] line-clamp-4">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-[#8C3B2B] bg-[#8C3B2B] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDE7DD] hover:bg-[#a14634] transition-colors rounded-[2px]"
              >
                Featured Work
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 border border-[#3A2420] bg-[#161212] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDE7DD] hover:border-[#8C3B2B] transition-colors rounded-[2px]"
              >
                <Eye className="w-3.5 h-3.5 text-[#8C3B2B]" />
                View Resume
              </button>
            </div>

            {/* 3-Column Metrics Row */}
            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#3A2420]">
              <div className="space-y-1.5">
                <Briefcase
                  className="w-4 h-4 text-[#8C3B2B]"
                  strokeWidth={1.5}
                />
                <p className="font-display text-2xl sm:text-3xl text-[#EDE7DD] leading-none">
                  3+
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9590] leading-tight">
                  Years Building
                </p>
              </div>

              <div className="space-y-1.5">
                <Layers className="w-4 h-4 text-[#8C3B2B]" strokeWidth={1.5} />
                <p className="font-display text-2xl sm:text-3xl text-[#EDE7DD] leading-none">
                  {projectCount}+
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9590] leading-tight">
                  Projects Shipped
                </p>
              </div>

              <div className="space-y-1.5">
                <Code2 className="w-4 h-4 text-[#8C3B2B]" strokeWidth={1.5} />
                <p className="font-display text-2xl sm:text-3xl text-[#EDE7DD] leading-none">
                  {skillCount}+
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9590] leading-tight">
                  Core Technologies
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
