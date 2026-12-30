import { PortfolioShell } from "@/components/PortfolioShell";
import { getPortfolioData } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, experiences, skills, projects } = await getPortfolioData();

  return (
    <PortfolioShell
      profile={profile}
      experiences={experiences}
      skills={skills}
      projects={projects}
    />
  );
}
