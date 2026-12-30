"use client";

import { ArrowRight, Github, Globe, Mail, MapPin } from "lucide-react";
import { QrCodeCard } from "@/components/swiss/QrCodeCard";
import type { Profile } from "@/types/database";

interface SwissFooterProps {
  profile: Profile;
  onOpenContact: () => void;
}

export function SwissFooter({ profile, onOpenContact }: SwissFooterProps) {
  const githubUrl = profile.github_url || "https://github.com/ChiragSed";
  const linkedinUrl =
    profile.linkedin_url || "https://www.linkedin.com/in/chirag-sedhai/";

  return (
    <footer className="bg-[#0D0D0D] border-t border-[#3A2420]">
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12">
        {/* Left: LET'S COLLABORATE */}
        <div className="lg:col-span-4 px-4 sm:px-8 py-12 sm:py-14 border-b lg:border-b-0 lg:border-r border-[#3A2420] space-y-6">
          <div>
            <h2 className="font-display text-3xl uppercase tracking-wide text-[#EDE7DD]">
              LET&apos;S COLLABORATE
            </h2>
            <div className="mt-2 w-12 h-[2px] bg-[#8C3B2B]" />
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[#9A9590]">
            Open to software development internships, applied AI/ML collaborations, and full-stack engineering opportunities.
          </p>

          <ul className="space-y-3 text-xs sm:text-[13px] text-[#EDE7DD]">
            <li className="flex items-center gap-3">
              <Mail
                className="w-4 h-4 text-[#8C3B2B] shrink-0"
                strokeWidth={1.5}
              />
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-[#C2543E] transition-colors break-all"
              >
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Github
                className="w-4 h-4 text-[#8C3B2B] shrink-0"
                strokeWidth={1.5}
              />
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C2543E] transition-colors"
              >
                {githubUrl.replace(/^https?:\/\//, "")}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin
                className="w-4 h-4 text-[#8C3B2B] shrink-0"
                strokeWidth={1.5}
              />
              <span>{profile.location}</span>
            </li>
            <li className="flex items-center gap-3">
              <Globe
                className="w-4 h-4 text-[#8C3B2B] shrink-0"
                strokeWidth={1.5}
              />
              <span>chiragsedhai.vercel.app</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#8C3B2B] hover:text-[#EDE7DD] transition-colors pt-1"
          >
            Send a direct message
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center: SCAN TO CONNECT */}
        <div className="lg:col-span-4 px-4 sm:px-8 py-12 sm:py-14 border-b lg:border-b-0 lg:border-r border-[#3A2420] flex flex-col justify-between items-start lg:items-center gap-6">
          <div className="lg:text-center">
            <h2 className="font-display text-3xl uppercase tracking-wide text-[#EDE7DD]">
              SCAN TO CONNECT
            </h2>
            <div className="mt-2 w-12 h-[2px] bg-[#8C3B2B] lg:mx-auto" />
          </div>

          <div className="flex items-center gap-5 sm:gap-7">
            <QrCodeCard url={linkedinUrl} label="LINKEDIN" />
            <QrCodeCard url={githubUrl} label="GITHUB" />
          </div>
        </div>

        {/* Right: Stacked Closing Tagline + Handwritten Signature */}
        <div className="lg:col-span-4 px-4 sm:px-8 py-12 sm:py-14 flex flex-col justify-between gap-8">
          <div className="font-display text-3xl sm:text-4xl uppercase leading-[0.95] tracking-wide text-[#EDE7DD]">
            <div>DESIGNING EXPERIENCES.</div>
            <div className="text-[#8C3B2B]">BUILDING CONNECTIONS.</div>
          </div>

          <div className="space-y-2">
            <p className="font-script text-4xl sm:text-5xl text-[#EDE7DD] leading-none">
              {profile.full_name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9A9590]">
              © {new Date().getFullYear()} {profile.full_name.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
