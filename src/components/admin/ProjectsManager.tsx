"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  ImagePlus,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { uploadPortfolioAsset } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import type { Project } from "@/types/database";

interface ProjectsManagerProps {
  projects: Project[];
  onChange: (items: Project[]) => void;
}

const EMPTY_PROJECT = {
  id: "",
  title: "",
  slug: "",
  short_description: "",
  full_details: "## Overview\n\nDescribe the architecture, challenges, and results.",
  thumbnail_url: "",
  live_url: "",
  github_url: "",
  category: "Full-Stack",
  tech_stack: [] as string[],
  featured: false,
};

export function ProjectsManager({ projects, onChange }: ProjectsManagerProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(EMPTY_PROJECT);
  const [techInput, setTechInput] = useState("");
  const [markdownTab, setMarkdownTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const openNew = () => {
    setDraft(EMPTY_PROJECT);
    setTechInput("");
    setMarkdownTab("write");
    setEditing(true);
  };

  const openEdit = (p: Project) => {
    setDraft({
      id: p.id,
      title: p.title,
      slug: p.slug,
      short_description: p.short_description,
      full_details: p.full_details,
      thumbnail_url: p.thumbnail_url ?? "",
      live_url: p.live_url ?? "",
      github_url: p.github_url ?? "",
      category: p.category,
      tech_stack: p.tech_stack ?? [],
      featured: p.featured,
    });
    setTechInput("");
    setMarkdownTab("write");
    setEditing(true);
  };

  const addTech = () => {
    const cleaned = techInput.trim();
    if (!cleaned || draft.tech_stack.includes(cleaned)) return;
    setDraft({ ...draft, tech_stack: [...draft.tech_stack, cleaned] });
    setTechInput("");
  };

  const uploadThumbnailFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, WebP).");
      return;
    }

    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setUploadingThumb(true);
    try {
      const { publicUrl, error } = await uploadPortfolioAsset(
        supabase,
        file,
        "thumbnails"
      );
      if (error || !publicUrl) {
        toast.error(error || "Thumbnail upload failed.");
        return;
      }
      setDraft((prev) => ({ ...prev, thumbnail_url: publicUrl }));
      toast.success("Thumbnail uploaded to Supabase Storage!");
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setSaving(true);
    try {
      const finalSlug = draft.slug.trim() || slugify(draft.title);
      const payload = {
        title: draft.title.trim(),
        slug: finalSlug,
        short_description: draft.short_description.trim(),
        full_details: draft.full_details,
        thumbnail_url: draft.thumbnail_url.trim() || null,
        live_url: draft.live_url.trim() || null,
        github_url: draft.github_url.trim() || null,
        category: draft.category.trim() || "Full-Stack",
        tech_stack: draft.tech_stack,
        featured: draft.featured,
      };

      if (draft.id) {
        const { data, error } = await supabase
          .from("projects")
          .update(payload)
          .eq("id", draft.id)
          .select()
          .single();

        if (error) return toast.error(error.message);

        onChange(
          projects.map((p) => (p.id === draft.id ? (data as Project) : p))
        );
        toast.success("Project updated.");
      } else {
        const maxOrder = projects.reduce(
          (max, p) => Math.max(max, p.display_order),
          0
        );
        const { data, error } = await supabase
          .from("projects")
          .insert({ ...payload, display_order: maxOrder + 1 })
          .select()
          .single();

        if (error) return toast.error(error.message);

        onChange([...projects, data as Project]);
        toast.success("Project created.");
      }

      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: Project) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", project.id);

    if (error) return toast.error(error.message);

    onChange(projects.filter((p) => p.id !== project.id));
    toast.success(`Deleted "${project.title}".`);
  };

  const moveOrder = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const next = [...projects];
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
          .from("projects")
          .update({ display_order: item.display_order })
          .eq("id", item.id)
      )
    );
    const failed = results.find((r) => r.error);
    if (failed?.error) toast.error(failed.error.message);
    else toast.success("Project order updated.");
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Projects Manager
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Full CRUD with thumbnail upload to Supabase Storage and Markdown case studies.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="bento-card rounded-2xl p-6 space-y-5 border-indigo-500/40"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {draft.id ? "Edit Project" : "Create Project"}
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
                Project Title
              </label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setDraft((prev) => ({
                    ...prev,
                    title,
                    slug: prev.id ? prev.slug : slugify(title),
                  }));
                }}
                placeholder="Himalayan Guide AI"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Slug
              </label>
              <input
                type="text"
                required
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: slugify(e.target.value) })}
                placeholder="himalayan-guide-ai"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-mono text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Category
              </label>
              <input
                list="project-categories"
                required
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
              <datalist id="project-categories">
                <option value="Full-Stack" />
                <option value="Frontend" />
                <option value="AI/ML" />
                <option value="Software" />
              </datalist>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) =>
                    setDraft({ ...draft, featured: e.target.checked })
                  }
                  className="h-4 w-4 accent-indigo-500"
                />
                Mark as Featured Project
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                GitHub URL
              </label>
              <input
                type="url"
                value={draft.github_url}
                onChange={(e) => setDraft({ ...draft, github_url: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-xs text-[var(--text-muted)]">
                Live Demo URL
              </label>
              <input
                type="url"
                value={draft.live_url}
                onChange={(e) => setDraft({ ...draft, live_url: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Short Description
            </label>
            <textarea
              rows={2}
              required
              value={draft.short_description}
              onChange={(e) =>
                setDraft({ ...draft, short_description: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>

          {/* Drag & Drop Thumbnail Upload */}
          <div className="space-y-2">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Project Thumbnail (Drag &amp; Drop or Select Image)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files?.[0];
                if (file) uploadThumbnailFile(file);
              }}
              className={`rounded-2xl border-2 border-dashed p-4 transition-colors flex flex-col sm:flex-row items-center justify-between gap-4 ${
                dragOver
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {draft.thumbnail_url ? (
                  <img
                    src={draft.thumbnail_url}
                    alt="Thumbnail preview"
                    className="h-14 w-24 rounded-xl object-cover border border-[var(--border-subtle)]"
                  />
                ) : (
                  <div className="h-14 w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)]">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    {uploadingThumb
                      ? "Uploading thumbnail..."
                      : "Drop screenshot here or browse"}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] truncate max-w-xs">
                    {draft.thumbnail_url || "PNG, JPG, WebP up to 5MB"}
                  </p>
                </div>
              </div>

              <label className="rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-300 cursor-pointer hover:bg-indigo-500/20 shrink-0">
                Browse Image
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingThumb}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) uploadThumbnailFile(file);
                    e.target.value = "";
                  }}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Tech Stack Input */}
          <div className="space-y-2">
            <label className="block font-mono text-xs text-[var(--text-muted)]">
              Tech Stack
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTech();
                  }
                }}
                placeholder="Add technology & press Enter"
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={addTech}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Add
              </button>
            </div>
            {draft.tech_stack.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {draft.tech_stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-300"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          tech_stack: draft.tech_stack.filter((t) => t !== tech),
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

          {/* Markdown Editor for full_details */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-mono text-xs text-[var(--text-muted)]">
                Case Study Details (Markdown)
              </label>
              <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMarkdownTab("write")}
                  className={`px-3 py-1 rounded-md font-medium ${
                    markdownTab === "write"
                      ? "bg-indigo-500 text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setMarkdownTab("preview")}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-md font-medium ${
                    markdownTab === "preview"
                      ? "bg-indigo-500 text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Preview
                </button>
              </div>
            </div>

            {markdownTab === "write" ? (
              <textarea
                rows={8}
                value={draft.full_details}
                onChange={(e) =>
                  setDraft({ ...draft, full_details: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-3 text-sm font-mono text-[var(--text-primary)]"
              />
            ) : (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 min-h-[180px] markdown-prose">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {draft.full_details || "*Nothing to preview*"}
                </ReactMarkdown>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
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
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-3">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="bento-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              {project.thumbnail_url ? (
                <img
                  src={project.thumbnail_url}
                  alt={project.title}
                  className="h-12 w-16 rounded-xl object-cover border border-[var(--border-subtle)] shrink-0"
                />
              ) : (
                <div className="h-12 w-16 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center font-mono text-xs text-[var(--text-muted)] shrink-0">
                  #{idx + 1}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                    {project.title}
                  </h3>
                  <span className="rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 font-mono text-[11px] text-indigo-400">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                  {project.short_description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveOrder(idx, -1)}
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === projects.length - 1}
                onClick={() => moveOrder(idx, 1)}
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openEdit(project)}
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-indigo-400 hover:bg-indigo-500/10"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project)}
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
