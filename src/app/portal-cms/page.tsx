import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { FALLBACK_PORTFOLIO_DATA } from "@/lib/fallback-data";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { PortalCmsLogin } from "@/components/admin/PortalCmsLogin";
import type {
  ContactMessage,
  Experience,
  Profile,
  Project,
  Skill,
} from "@/types/database";

export const dynamic = "force-dynamic";

export default async function PortalCmsPage() {
  const configured = isSupabaseConfigured();
  const supabase = await createClient();

  if (!configured || !supabase) {
    return <PortalCmsLogin configured={false} />;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <PortalCmsLogin configured={true} />;
  }

  const [profileRes, expRes, skillsRes, projectsRes, messagesRes] =
    await Promise.all([
      supabase.from("profile").select("*").limit(1).maybeSingle(),
      supabase
        .from("experiences")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("skills")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true }),
      supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  const initialProfile =
    (profileRes.data as Profile | null) ?? FALLBACK_PORTFOLIO_DATA.profile;
  const initialExperiences = (expRes.data as Experience[] | null) ?? [];
  const initialSkills = (skillsRes.data as Skill[] | null) ?? [];
  const initialProjects = (projectsRes.data as Project[] | null) ?? [];
  const initialMessages = (messagesRes.data as ContactMessage[] | null) ?? [];

  return (
    <AdminDashboard
      userEmail={user.email ?? "admin"}
      initialProfile={initialProfile}
      initialExperiences={initialExperiences}
      initialSkills={initialSkills}
      initialProjects={initialProjects}
      initialMessages={initialMessages}
    />
  );
}
