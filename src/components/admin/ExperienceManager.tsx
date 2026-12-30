"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { uploadPortfolioAsset } from "@/lib/storage";
import type { Experience } from "@/types/database";

interface ExperienceManagerProps {
  experiences: Experience[];
  onChange: (items: Experience[]) => void;
}

const EMPTY_DRAFT = {
  id: "",
  role: "",
  company: "",
  company_logo_url: "",
  location: "",
  employment_type: "Full-time",
  start_date: "",
  end_date: "",
  is_present: true,
  description: [""],
  tech_tags: [] as string[],
};

export function ExperienceManager({
  experiences,
  onChange,
}: ExperienceManagerProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const openNew = () => {
    setDraft(EMPTY_DRAFT);
    setTagInput("");
    setEditing(true);
  };

  const openEdit = (exp: Experience) => {
    setDraft({
      id: exp.id,
      role: exp.role,
      company: exp.company,
      company_logo_url: exp.company_logo_url ?? "",
      location: exp.location ?? "",
      employment_type: exp.employment_type,
      start_date: exp.start_date,
      end_date: exp.end_date ?? "",
      is_present: !exp.end_date,
      description: exp.description.length > 0 ? exp.description : [""],
      tech_tags: exp.tech_tags ?? [],
    });
    setTagInput("");
    setEditing(true);
  };

  const addTag = () => {
    const cleaned = tagInput.trim();
    if (!cleaned || draft.tech_tags.includes(cleaned)) return;
    setDraft({ ...draft, tech_tags: [...draft.tech_tags, cleaned] });
    setTagInput("");
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setUploadingLogo(true);
    try {
      const { publicUrl, error } = await uploadPortfolioAsset(
        supabase,
        file,
        "logos"
      );
      if (error || !publicUrl) {
        toast.error(error || "Logo upload failed.");
        return;
      }
      setDraft({ ...draft, company_logo_url: publicUrl });
      toast.success("Company logo uploaded!");
    } finally {
      setUploadingLogo(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setSaving(true);
    try {
      const cleanedBullets = draft.description
        .map((b) => b.trim())
        .filter(Boolean);

      const payload = {
        role: draft.role.trim(),
        company: draft.company.trim(),
        company_logo_url: draft.company_logo_url.trim() || null,
        location: draft.location.trim() || null,
        employment_type: draft.employment_type.trim() || "Full-time",
        start_date: draft.start_date.trim(),
        end_date: draft.is_present ? null : draft.end_date.trim() || null,
        description: cleanedBullets,
        tech_tags: draft.tech_tags,
      };

      if (draft.id) {
        const { data, error } = await supabase
          .from("experiences")
          .update(payload)
          .eq("id", draft.id)
          .select()
          .single();
        if (error) return toast.error(error.message);

        const updated = experiences.map((item) =>
          item.id === draft.id ? (data as Experience) : item
        );
        onChange(updated);
        toast.success("Experience entry updated.");
      } else {
        const maxOrder = experiences.reduce(
          (max, item) => Math.max(max, item.display_order),
          0
        );
        const { data, error } = await supabase
          .from("experiences")
          .insert({ ...payload, display_order: maxOrder + 1 })
          .select()
          .single();
        if (error) return toast.error(error.message);

        onChange([...experiences, data as Experience]);
        toast.success("Experience entry added.");
      }

      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) return toast.error(error.message);

    onChange(experiences.filter((item) => item.id !== id));
    toast.success("Experience entry deleted.");
  };

  const moveOrder = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= experiences.length) return;

    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const next = [...experiences];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);

    const reindexed = next.map((item, idx) => ({
      ...item,
      display_order: idx + 1,
    }));
    onChange(reindexed);

    const results = await Promise.all(
      reindexed.map((item) =>
        supabase
          .from("experiences")
          .update({ display_order: item.display_order })
          .eq("id", item.id)
      )
    );

    const failed = results.find((r) => r.error);
    if (failed?.error) {
      toast.error(failed.error.message);
    } else {
      toast.success("Display order updated.");
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Experience Manager
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Add, edit, reorder, and delete roles or academic milestones.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {/* Form Modal / Panel */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="bento-card rounded-2xl p-6 space-y-5 border-indigo-500/40"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {draft.id ? "Edit Experience" : "New Experience"}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Role / Title
              </label>
              <input
                type="text"
                required
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                placeholder="Software Engineering Intern"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Company / Institution
              </label>
              <input
                type="text"
                required
                value={draft.company}
                onChange={(e) => setDraft({ ...draft, company: e.target.value })}
                placeholder="Acme Labs"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Employment Type
              </label>
              <select
                value={draft.employment_type}
                onChange={(e) =>
                  setDraft({ ...draft, employment_type: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Part-time">Part-time</option>
                <option value="Freelance">Freelance</option>
                <option value="Project Engineering">Project Engineering</option>
                <option value="Education · Undergraduate">
                  Education · Undergraduate
                </option>
                <option value="Education">Education</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Location
              </label>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                placeholder="Kathmandu, Nepal / Remote"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Start Date
              </label>
              <input
                type="text"
                required
                value={draft.start_date}
                onChange={(e) =>
                  setDraft({ ...draft, start_date: e.target.value })
                }
                placeholder="Jan 2025 or 2023"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-mono text-xs text-[var(--text-muted)]">
                  End Date
                </label>
                <label className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.is_present}
                    onChange={(e) =>
                      setDraft({ ...draft, is_present: e.target.checked })
                    }
                    className="accent-indigo-500"
                  />
                  Present
                </label>
              </div>
              <input
                type="text"
                disabled={draft.is_present}
                value={draft.is_present ? "Present" : draft.end_date}
                onChange={(e) => setDraft({ ...draft, end_date: e.target.value })}
                placeholder="Dec 2025"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] disabled:opacity-50"
              />
            </div>
          </div>

          {/* Logo Upload */}
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={draft.company_logo_url}
              onChange={(e) =>
                setDraft({ ...draft, company_logo_url: e.target.value })
              }
              placeholder="Company logo URL (optional)"
              className="flex-1 min-w-[220px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-mono text-[var(--text-primary)]"
            />
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] cursor-pointer hover:border-indigo-500/40">
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              {uploadingLogo ? "Uploading..." : "Upload Logo"}
              <input
                type="file"
                accept="image/*"
                disabled={uploadingLogo}
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Dynamic Bullet Points */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-mono text-xs text-[var(--text-muted)]">
                Achievement Bullet Points
              </label>
              <button
                type="button"
                onClick={() =>
                  setDraft({ ...draft, description: [...draft.description, ""] })
                }
                className="text-xs font-medium text-indigo-400 hover:text-cyan-400"
              >
                + Add Bullet
              </button>
            </div>
            <div className="space-y-2">
              {draft.description.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={bullet}
                    onChange={(e) => {
                      const next = [...draft.description];
                      next[idx] = e.target.value;
                      setDraft({ ...draft, description: next });
                    }}
                    placeholder={`Achievement #${idx + 1}`}
                    className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
                  />
                  {draft.description.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          description: draft.description.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-[var(--text-muted)] hover:text-rose-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Tech Tags */}
          <div className="space-y-2">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Tech Tags
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Type tag & press Enter (e.g. TypeScript)"
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={addTag}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Add
              </button>
            </div>
            {draft.tech_tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {draft.tech_tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-300"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          tech_tags: draft.tech_tags.filter((t) => t !== tag),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? "Saving..." : "Save Entry"}
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-3">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="bento-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  #{exp.display_order}
                </span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <span className="rounded-full bg-indigo-500/10 border border-indigo-500/25 px-2 py-0.5 font-mono text-[11px] text-indigo-400">
                  {exp.employment_type}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {exp.company} · {exp.start_date} — {exp.end_date || "Present"}
              </p>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveOrder(idx, -1)}
                title="Move up"
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === experiences.length - 1}
                onClick={() => moveOrder(idx, 1)}
                title="Move down"
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openEdit(exp)}
                title="Edit"
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-indigo-400 hover:bg-indigo-500/10"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(exp.id)}
                title="Delete"
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-rose-400 hover:bg-rose-500/10"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
