"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Cpu,
  ExternalLink,
  FolderGit2,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserCircle2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useTheme } from "@/components/ThemeProvider";
import { ProfileManager } from "@/components/admin/ProfileManager";
import { ExperienceManager } from "@/components/admin/ExperienceManager";
import { SkillsManager } from "@/components/admin/SkillsManager";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { InboxManager } from "@/components/admin/InboxManager";
import type {
  ContactMessage,
  Experience,
  Profile,
  Project,
  Skill,
} from "@/types/database";

type AdminTab =
  | "overview"
  | "profile"
  | "experiences"
  | "skills"
  | "projects"
  | "inbox";

interface AdminDashboardProps {
  userEmail: string;
  initialProfile: Profile;
  initialExperiences: Experience[];
  initialSkills: Skill[];
  initialProjects: Project[];
  initialMessages: ContactMessage[];
}

export function AdminDashboard({
  userEmail,
  initialProfile,
  initialExperiences,
  initialSkills,
  initialProjects,
  initialMessages,
}: AdminDashboardProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [experiences, setExperiences] =
    useState<Experience[]>(initialExperiences);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [togglingAvailability, setTogglingAvailability] = useState(false);

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const toggleAvailability = async () => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setTogglingAvailability(true);
    try {
      const nextStatus = !profile.availability_status;
      const { data, error } = await supabase
        .from("profile")
        .update({ availability_status: nextStatus })
        .eq("id", profile.id)
        .select()
        .single();

      if (error) return toast.error(error.message);

      setProfile(data as Profile);
      toast.success(
        nextStatus
          ? "Availability set to Available."
          : "Availability badge paused."
      );
    } finally {
      setTogglingAvailability(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    toast.success("Signed out.");
    router.refresh();
    window.location.href = "/portal-cms";
  };

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile & Resume", icon: UserCircle2 },
    { id: "experiences", label: "Experience Manager", icon: Briefcase },
    { id: "skills", label: "Skills Manager", icon: Cpu },
    { id: "projects", label: "Projects Manager", icon: FolderGit2 },
    { id: "inbox", label: "Inbox", icon: Inbox, badge: unreadCount },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full p-4 justify-between">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-mono text-sm font-bold">
              cs.
            </span>
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Admin CMS
              </p>
              <p className="font-mono text-[10px] text-[var(--text-muted)] truncate max-w-[140px]">
                {userEmail}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-[var(--text-muted)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1" aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/20"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-indigo-500/20 text-indigo-400"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-[var(--border-subtle)]">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
        >
          <ExternalLink className="w-4 h-4 text-cyan-400" />
          Open Public Site ↗
        </a>
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-card)] sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <aside className="relative w-64 max-w-[80vw] bg-[var(--bg-card)] border-r border-[var(--border-subtle)] h-full z-10">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/70 backdrop-blur px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-2 rounded-xl border border-[var(--border-subtle)] text-[var(--text-primary)]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Portfolio CMS / {activeTab}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-500" />
            )}
          </button>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          {activeTab === "overview" && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                  Welcome back, {profile.full_name.split(" ")[0]}
                </h1>
                <p className="text-sm text-[var(--text-secondary)]">
                  Manage your dynamic portfolio content without touching code.
                </p>
              </div>

              {/* Quick Metrics Bento Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bento-card rounded-2xl p-5">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    PROJECTS
                  </p>
                  <p className="text-3xl font-extrabold font-mono text-[var(--text-primary)] mt-2">
                    {projects.length}
                  </p>
                </div>
                <div className="bento-card rounded-2xl p-5">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    SKILLS
                  </p>
                  <p className="text-3xl font-extrabold font-mono text-[var(--text-primary)] mt-2">
                    {skills.length}
                  </p>
                </div>
                <div className="bento-card rounded-2xl p-5">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    TIMELINE ENTRIES
                  </p>
                  <p className="text-3xl font-extrabold font-mono text-[var(--text-primary)] mt-2">
                    {experiences.length}
                  </p>
                </div>
                <div className="bento-card rounded-2xl p-5">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    UNREAD MESSAGES
                  </p>
                  <p className="text-3xl font-extrabold font-mono text-cyan-400 mt-2">
                    {unreadCount}
                  </p>
                </div>
              </div>

              {/* Instant Availability Toggle Card */}
              <div className="bento-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        profile.availability_status
                          ? "bg-emerald-400"
                          : "bg-zinc-500"
                      }`}
                    />
                    <h2 className="text-base font-bold text-[var(--text-primary)]">
                      Availability Status
                    </h2>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Controls the live pulsing badge in your Hero section (
                    <span className="font-mono">
                      {profile.availability_text}
                    </span>
                    ).
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={profile.availability_status}
                  disabled={togglingAvailability}
                  onClick={toggleAvailability}
                  className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors p-0.5 ${
                    profile.availability_status
                      ? "bg-emerald-500 border-emerald-400"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)]"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                      profile.availability_status
                        ? "translate-x-6"
                        : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <ProfileManager profile={profile} onUpdate={setProfile} />
          )}

          {activeTab === "experiences" && (
            <ExperienceManager
              experiences={experiences}
              onChange={setExperiences}
            />
          )}

          {activeTab === "skills" && (
            <SkillsManager skills={skills} onChange={setSkills} />
          )}

          {activeTab === "projects" && (
            <ProjectsManager projects={projects} onChange={setProjects} />
          )}

          {activeTab === "inbox" && (
            <InboxManager messages={messages} onChange={setMessages} />
          )}
        </main>
      </div>
    </div>
  );
}
