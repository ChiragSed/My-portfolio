"use client";

import { Eye } from "lucide-react";
import type { Profile } from "@/types/database";

interface TopUtilityBarProps {
  profile: Profile;
  onOpenResume: () => void;
}

export function TopUtilityBar({ profile, onOpenResume }: TopUtilityBarProps) {
  const statusLabel = profile.availability_status
    ? (profile.availability_text || "AVAILABLE FOR FREELANCE").toUpperCase()
    : "FOCUSED ON ACTIVE BUILDS";

  return (
    <header className="w-full border-b border-[#3A2420] bg-[#0D0D0D]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 h-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <a
            href="#top"
            className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#EDE7DD] font-medium"
          >
            CREATIVE PORTFOLIO
          </a>

          <nav className="hidden md:flex items-center gap-4 border-l border-[#3A2420] pl-5">
            <a
              href="#what-i-do"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9590] hover:text-[#EDE7DD] transition-colors"
            >
              Services
            </a>
            <a
              href="#work"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9590] hover:text-[#EDE7DD] transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9590] hover:text-[#EDE7DD] transition-colors"
            >
              About
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C3B2B] hover:text-[#EDE7DD] transition-colors"
            >
              <Eye className="w-3 h-3" />
              Resume
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenResume}
            className="md:hidden inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C3B2B] hover:text-[#EDE7DD]"
          >
            <Eye className="w-3 h-3" />
            Resume
          </button>

          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              {profile.availability_status && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8C3B2B] opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  profile.availability_status
                    ? "bg-[#C2543E] shadow-[0_0_10px_#8C3B2B]"
                    : "bg-[#9A9590]"
                }`}
              />
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#EDE7DD]">
              {statusLabel}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
