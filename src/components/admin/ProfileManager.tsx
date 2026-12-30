"use client";

import { useState } from "react";
import { FileText, Save, Upload } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { uploadPortfolioAsset } from "@/lib/storage";
import type { Profile } from "@/types/database";

interface ProfileManagerProps {
  profile: Profile;
  onUpdate: (profile: Profile) => void;
}

export function ProfileManager({ profile, onUpdate }: ProfileManagerProps) {
  const [form, setForm] = useState<Profile>(profile);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      toast.error("Supabase is not configured.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        headline: form.headline.trim(),
        subheadline: form.subheadline?.trim() || null,
        bio: form.bio.trim(),
        availability_status: form.availability_status,
        availability_text: form.availability_text.trim() || "Available for opportunities",
        location: form.location.trim(),
        resume_url: form.resume_url?.trim() || null,
        github_url: form.github_url?.trim() || null,
        linkedin_url: form.linkedin_url?.trim() || null,
        twitter_url: form.twitter_url?.trim() || null,
        email: form.email.trim(),
      };

      const { data, error } = await supabase
        .from("profile")
        .upsert({ id: form.id, ...payload })
        .select()
        .single();

      if (error) {
        toast.error(error.message);
        return;
      }

      const updated = data as Profile;
      setForm(updated);
      onUpdate(updated);
      toast.success("Profile settings saved.");
    } catch {
      toast.error("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      toast.error("Supabase is not configured.");
      return;
    }

    setUploadingResume(true);
    try {
      const { publicUrl, error } = await uploadPortfolioAsset(
        supabase,
        file,
        "resumes"
      );

      if (error || !publicUrl) {
        toast.error(error || "Resume upload failed.");
        return;
      }

      const { data, error: dbError } = await supabase
        .from("profile")
        .update({ resume_url: publicUrl })
        .eq("id", form.id)
        .select()
        .single();

      if (dbError) {
        toast.error(dbError.message);
        return;
      }

      const updated = data as Profile;
      setForm(updated);
      onUpdate(updated);
      toast.success("Resume PDF uploaded and linked!");
    } catch {
      toast.error("Unexpected error uploading resume.");
    } finally {
      setUploadingResume(false);
      e.target.value = "";
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Profile &amp; Resume
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Update your hero identity, bio, availability badge, social URLs, and resume PDF.
        </p>
      </div>

      {/* Resume Upload Card */}
      <div className="bento-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Resume PDF (Supabase Storage)
            </h3>
            <p className="text-xs text-[var(--text-muted)] truncate mt-0.5 font-mono">
              {form.resume_url || "No resume uploaded yet"}
            </p>
            {form.resume_url && form.resume_url.startsWith("http") && (
              <a
                href={form.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-1 text-xs text-cyan-400 hover:underline"
              >
                Preview current PDF ↗
              </a>
            )}
          </div>
        </div>

        <label className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/20 cursor-pointer shrink-0 transition-colors">
          <Upload className="w-4 h-4" />
          {uploadingResume ? "Uploading..." : "Upload New PDF"}
          <input
            type="file"
            accept="application/pdf"
            disabled={uploadingResume}
            onChange={handleResumeUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Identity & Bio Fields */}
      <div className="bento-card rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Full Name
            </label>
            <input
              type="text"
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Location
            </label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Headline
            </label>
            <input
              type="text"
              required
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Subheadline
            </label>
            <input
              type="text"
              value={form.subheadline ?? ""}
              onChange={(e) => setForm({ ...form, subheadline: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block font-mono text-xs text-[var(--text-muted)]">
            Bio
          </label>
          <textarea
            rows={4}
            required
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2 border-t border-[var(--border-subtle)]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.availability_status}
              onChange={(e) =>
                setForm({ ...form, availability_status: e.target.checked })
              }
              className="h-4 w-4 rounded accent-indigo-500"
            />
            <span className="text-sm font-medium text-[var(--text-primary)]">
              Show pulsing &quot;Available&quot; badge in Hero
            </span>
          </label>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Availability Badge Text
            </label>
            <input
              type="text"
              value={form.availability_text}
              onChange={(e) =>
                setForm({ ...form, availability_text: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Links & Contact */}
      <div className="bento-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
          Contact &amp; Social Links
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              GitHub URL
            </label>
            <input
              type="url"
              value={form.github_url ?? ""}
              onChange={(e) => setForm({ ...form, github_url: e.target.value })}
              placeholder="https://github.com/..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={form.linkedin_url ?? ""}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              placeholder="https://linkedin.com/in/..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Twitter / X URL
            </label>
            <input
              type="url"
              value={form.twitter_url ?? ""}
              onChange={(e) => setForm({ ...form, twitter_url: e.target.value })}
              placeholder="https://x.com/..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block font-mono text-xs text-[var(--text-muted)]">
            Resume URL (auto-updated on upload, or paste external link)
          </label>
          <input
            type="text"
            value={form.resume_url ?? ""}
            onChange={(e) => setForm({ ...form, resume_url: e.target.value })}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-mono text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:opacity-95 disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </form>
  );
}
