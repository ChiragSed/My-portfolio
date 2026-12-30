"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { AVAILABLE_ICON_NAMES, SkillIcon } from "@/components/SkillIcon";
import type { Skill } from "@/types/database";

interface SkillsManagerProps {
  skills: Skill[];
  onChange: (items: Skill[]) => void;
}

const DEFAULT_CATEGORIES = [
  "Languages",
  "Frontend",
  "Backend",
  "Database & Cloud",
  "AI / ML & NLP",
  "DevOps & Tools",
];

export function SkillsManager({ skills, onChange }: SkillsManagerProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Frontend");
  const [iconName, setIconName] = useState("Code2");
  const [isFeatured, setIsFeatured] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    setAdding(true);
    try {
      const maxOrder = skills.reduce(
        (max, s) => Math.max(max, s.display_order),
        0
      );
      const { data, error } = await supabase
        .from("skills")
        .insert({
          name: name.trim(),
          category: category.trim(),
          icon_name: iconName,
          is_featured: isFeatured,
          display_order: maxOrder + 1,
        })
        .select()
        .single();

      if (error) return toast.error(error.message);

      onChange([...skills, data as Skill]);
      setName("");
      setIsFeatured(false);
      toast.success(`Added skill "${(data as Skill).name}".`);
    } finally {
      setAdding(false);
    }
  };

  const toggleFeatured = async (skill: Skill) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const nextFeatured = !skill.is_featured;
    const { error } = await supabase
      .from("skills")
      .update({ is_featured: nextFeatured })
      .eq("id", skill.id);

    if (error) return toast.error(error.message);

    onChange(
      skills.map((s) =>
        s.id === skill.id ? { ...s, is_featured: nextFeatured } : s
      )
    );
    toast.success(
      `${skill.name} ${nextFeatured ? "featured in Hero marquee" : "unfeatured"}.`
    );
  };

  const handleDelete = async (skill: Skill) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const { error } = await supabase.from("skills").delete().eq("id", skill.id);
    if (error) return toast.error(error.message);

    onChange(skills.filter((s) => s.id !== skill.id));
    toast.success(`Deleted "${skill.name}".`);
  };

  const moveOrder = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= skills.length) return;

    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const next = [...skills];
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
          .from("skills")
          .update({ display_order: item.display_order })
          .eq("id", item.id)
      )
    );
    const failed = results.find((r) => r.error);
    if (failed?.error) toast.error(failed.error.message);
    else toast.success("Skills order updated.");
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Skills Manager
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Quickly add skills, assign categories, feature in the hero marquee, or reorder.
        </p>
      </div>

      {/* Fast Inline Add Form */}
      <form
        onSubmit={handleAdd}
        className="bento-card rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-4 space-y-1">
          <label className="block font-mono text-[11px] text-[var(--text-muted)]">
            Skill Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. TypeScript, Docker, PyTorch"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="block font-mono text-[11px] text-[var(--text-muted)]">
            Category
          </label>
          <input
            list="skill-categories"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
          />
          <datalist id="skill-categories">
            {DEFAULT_CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="block font-mono text-[11px] text-[var(--text-muted)]">
            Icon
          </label>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-indigo-400 shrink-0">
              <SkillIcon name={iconName} className="w-4 h-4" />
            </div>
            <select
              value={iconName}
              onChange={(e) => setIconName(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-sm text-[var(--text-primary)]"
            >
              {AVAILABLE_ICON_NAMES.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
          <label
            title="Feature in Hero Marquee"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] cursor-pointer"
          >
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="accent-indigo-500"
            />
            Star
          </label>

          <button
            type="submit"
            disabled={adding}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20"
          >
            <Plus className="w-3.5 h-3.5" />
            {adding ? "Adding..." : "Add"}
          </button>
        </div>
      </form>

      {/* Skills Table / Grid */}
      <div className="bento-card rounded-2xl overflow-hidden divide-y divide-[var(--border-subtle)]">
        {skills.map((skill, idx) => (
          <div
            key={skill.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-[var(--text-muted)] w-6">
                {idx + 1}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-indigo-400">
                <SkillIcon name={skill.icon_name} className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {skill.name}
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {skill.category}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleFeatured(skill)}
                title={
                  skill.is_featured
                    ? "Featured in Hero Marquee"
                    : "Mark as featured"
                }
                className={`p-2 rounded-lg border transition-colors ${
                  skill.is_featured
                    ? "border-amber-500/40 bg-amber-500/15 text-amber-400"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-amber-400"
                }`}
              >
                <Star
                  className="w-3.5 h-3.5"
                  fill={skill.is_featured ? "currentColor" : "none"}
                />
              </button>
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
                disabled={idx === skills.length - 1}
                onClick={() => moveOrder(idx, 1)}
                className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill)}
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
