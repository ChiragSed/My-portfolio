import { createClient } from "@/lib/supabase/server";
import { FALLBACK_PORTFOLIO_DATA } from "@/lib/fallback-data";
import type { Experience, PortfolioData, Profile, Project, Skill } from "@/types/database";

export async function getPortfolioData(): Promise<PortfolioData> {
  const supabase = await createClient();

  if (!supabase) {
    return FALLBACK_PORTFOLIO_DATA;
  }

  try {
    const [profileRes, expRes, skillsRes, projectsRes] = await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase.from("experiences").select("*").order("display_order", { ascending: true }),
      supabase.from("skills").select("*").order("display_order", { ascending: true }),
      supabase.from("projects").select("*").order("display_order", { ascending: true }),
    ]);

    const hasAnyError =
      profileRes.error || expRes.error || skillsRes.error || projectsRes.error;

    if (hasAnyError) {
      console.warn(
        "[portfolio-data] Falling back for unavailable Supabase tables:",
        profileRes.error?.message ||
          expRes.error?.message ||
          skillsRes.error?.message ||
          projectsRes.error?.message
      );
    }

    const profile = (profileRes.data as Profile | null) ?? FALLBACK_PORTFOLIO_DATA.profile;
    const experiences =
      expRes.data && expRes.data.length > 0
        ? (expRes.data as Experience[])
        : expRes.error
          ? FALLBACK_PORTFOLIO_DATA.experiences
          : (expRes.data as Experience[]) ?? FALLBACK_PORTFOLIO_DATA.experiences;
    const skills =
      skillsRes.data && skillsRes.data.length > 0
        ? (skillsRes.data as Skill[])
        : skillsRes.error
          ? FALLBACK_PORTFOLIO_DATA.skills
          : (skillsRes.data as Skill[]) ?? FALLBACK_PORTFOLIO_DATA.skills;
    const projects =
      projectsRes.data && projectsRes.data.length > 0
        ? (projectsRes.data as Project[])
        : projectsRes.error
          ? FALLBACK_PORTFOLIO_DATA.projects
          : (projectsRes.data as Project[]) ?? FALLBACK_PORTFOLIO_DATA.projects;

    return {
      profile,
      experiences,
      skills,
      projects,
      isFallback: Boolean(hasAnyError || !profileRes.data),
    };
  } catch (err) {
    console.warn("[portfolio-data] Unexpected error, using fallback data:", err);
    return FALLBACK_PORTFOLIO_DATA;
  }
}
