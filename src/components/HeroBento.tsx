"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Eye,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Twitter,
} from "lucide-react";
import { SkillIcon } from "@/components/SkillIcon";
import { MagneticWrapper } from "@/components/MagneticWrapper";
import type { Profile, Skill } from "@/types/database";

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[340px] sm:min-h-[420px] flex items-center justify-center">
        <div className="h-28 w-28 rounded-full border border-indigo-500/30 bg-indigo-500/10 animate-pulse" />
      </div>
    ),
  }
);

interface HeroBentoProps {
  profile: Profile;
  featuredSkills: Skill[];
  projectCount: number;
  experienceCount: number;
  onOpenResume: () => void;
}

export function HeroBento({
  profile,
  featuredSkills,
  projectCount,
  experienceCount,
  onOpenResume,
}: HeroBentoProps) {
  const marqueeSkills =
    featuredSkills.length > 0 ? [...featuredSkills, ...featuredSkills] : [];

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Ambient Mesh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/3 -translate-x-1/2 h-[460px] w-[720px] rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-500/12 to-emerald-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl space-y-5 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Editorial Kinetic Typography Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bento-card rounded-3xl p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-40"
            />

            <div className="space-y-6 relative">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium border backdrop-blur ${
                    profile.availability_status
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-zinc-500/10 text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    {profile.availability_status && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        profile.availability_status ? "bg-emerald-400" : "bg-zinc-500"
                      }`}
                    />
                  </span>
                  {profile.availability_status
                    ? profile.availability_text || "Available for opportunities"
                    : "Focused on active builds"}
                </span>

                {profile.subheadline && (
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    // {profile.subheadline}
                  </span>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="space-y-3"
              >
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02] text-[var(--text-primary)]">
                  {profile.full_name}
                  <span className="gradient-text">.</span>
                </h1>
                <p className="text-xl sm:text-3xl font-bold tracking-tight gradient-text">
                  {profile.headline}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl"
              >
                {profile.bio}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-9 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 relative"
            >
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
                  >
                    <Layers className="w-4 h-4" />
                    Explore Work
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-indigo-500/20 hover:border-indigo-400/60 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-cyan-400" />
                    View Resume
                  </button>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-indigo-500/40 transition-colors"
                  >
                    Get in Touch
                    <ArrowUpRight className="w-4 h-4 text-cyan-400" />
                  </a>
                </MagneticWrapper>
              </div>

              <div className="flex items-center gap-2">
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/45 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/45 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {profile.twitter_url && (
                  <a
                    href={profile.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/45 transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-indigo-500/45 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive 3D Developer Core Canvas + Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="bento-card rounded-3xl flex-1 relative overflow-hidden bg-grid-pattern flex flex-col justify-between min-h-[360px] sm:min-h-[420px]">
              <div className="pointer-events-none absolute top-4 left-5 right-5 z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 backdrop-blur px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  3D Developer Core
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <MapPin className="w-3 h-3 text-indigo-400" />
                  {profile.location}
                </span>
              </div>

              <div className="flex-1 w-full">
                <HeroScene featuredSkills={featuredSkills} />
              </div>

              <div className="pointer-events-none px-5 pb-4 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>Move cursor to orbit</span>
                <span className="text-indigo-400">WebGL · 60fps</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bento-card rounded-3xl p-5 flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Shipped Builds
                </span>
                <div className="mt-2">
                  <p className="text-3xl font-extrabold font-mono text-[var(--text-primary)]">
                    {projectCount}
                    <span className="gradient-text">+</span>
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Full-Stack &amp; AI/ML
                  </p>
                </div>
              </div>

              <div className="bento-card rounded-3xl p-5 flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Milestones
                </span>
                <div className="mt-2">
                  <p className="text-3xl font-extrabold font-mono text-[var(--text-primary)]">
                    {experienceCount}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Roles &amp; Academic Tracks
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Tech Stack Marquee */}
        {marqueeSkills.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="bento-card rounded-2xl px-4 py-3.5 overflow-hidden relative"
          >
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0 pr-3 border-r border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                FEATURED STACK
              </div>

              <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
                  {marqueeSkills.map((skill, idx) => (
                    <div
                      key={`${skill.id}-${idx}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap hover:border-indigo-500/50 transition-colors"
                    >
                      <SkillIcon
                        name={skill.icon_name}
                        className="w-3.5 h-3.5 text-indigo-400"
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
