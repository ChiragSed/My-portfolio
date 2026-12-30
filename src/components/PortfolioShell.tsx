"use client";

import { useState } from "react";
import { TopUtilityBar } from "@/components/swiss/TopUtilityBar";
import { SwissHero } from "@/components/swiss/SwissHero";
import { WhatIDoSection } from "@/components/swiss/WhatIDoSection";
import { ProcessAndWorkSection } from "@/components/swiss/ProcessAndWorkSection";
import { AboutAndToolsSection } from "@/components/swiss/AboutAndToolsSection";
import { SwissFooter } from "@/components/swiss/SwissFooter";
import { ContactModal } from "@/components/swiss/ContactModal";
import { ResumeViewerModal } from "@/components/ResumeViewerModal";
import type { Experience, Profile, Project, Skill } from "@/types/database";

interface PortfolioShellProps {
  profile: Profile;
  experiences: Experience[];
  skills: Skill[];
  projects: Project[];
}

export function PortfolioShell({
  profile,
  experiences,
  skills,
  projects,
}: PortfolioShellProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0D0D] text-[#EDE7DD]">
      <TopUtilityBar profile={profile} onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        <SwissHero
          profile={profile}
          projectCount={projects.length}
          skillCount={skills.length}
          onOpenResume={() => setResumeOpen(true)}
        />
        <WhatIDoSection />
        <ProcessAndWorkSection projects={projects} />
        <AboutAndToolsSection
          profile={profile}
          experiences={experiences}
          skills={skills}
        />
      </main>

      <SwissFooter
        profile={profile}
        onOpenContact={() => setContactOpen(true)}
      />

      <ResumeViewerModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeUrl={profile.resume_url}
        fullName={profile.full_name}
        email={profile.email}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        email={profile.email}
      />
    </div>
  );
}
