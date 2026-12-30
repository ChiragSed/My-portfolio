"use client";

import { useState } from "react";
import { CheckCheck, Inbox, Mail, MailOpen, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import type { ContactMessage } from "@/types/database";

interface InboxManagerProps {
  messages: ContactMessage[];
  onChange: (items: ContactMessage[]) => void;
}

export function InboxManager({ messages, onChange }: InboxManagerProps) {
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visible =
    filter === "unread" ? messages.filter((m) => !m.is_read) : messages;

  const toggleRead = async (msg: ContactMessage) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const nextRead = !msg.is_read;
    const { error } = await supabase
      .from("messages")
      .update({ is_read: nextRead })
      .eq("id", msg.id);

    if (error) return toast.error(error.message);

    onChange(
      messages.map((m) => (m.id === msg.id ? { ...m, is_read: nextRead } : m))
    );
    toast.success(nextRead ? "Marked as read." : "Marked as unread.");
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return toast.error("Supabase is not configured.");

    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) return toast.error(error.message);

    onChange(messages.filter((m) => m.id !== id));
    toast.success("Message deleted.");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Inbox
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Messages submitted from your portfolio contact form.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 text-xs">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg font-medium ${
              filter === "all"
                ? "bg-indigo-500 text-white"
                : "text-[var(--text-secondary)]"
            }`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("unread")}
            className={`px-3 py-1.5 rounded-lg font-medium ${
              filter === "unread"
                ? "bg-indigo-500 text-white"
                : "text-[var(--text-secondary)]"
            }`}
          >
            Unread ({messages.filter((m) => !m.is_read).length})
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bento-card rounded-2xl p-12 text-center space-y-2">
          <Inbox className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No {filter === "unread" ? "unread " : ""}messages yet
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Submissions from your contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((msg) => (
            <div
              key={msg.id}
              className={`bento-card rounded-2xl p-5 space-y-3 ${
                !msg.is_read ? "border-indigo-500/40" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!msg.is_read && (
                      <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    )}
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {msg.subject}
                    </h3>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    From{" "}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {msg.sender_name}
                    </span>{" "}
                    (
                    <a
                      href={`mailto:${msg.sender_email}`}
                      className="text-indigo-400 hover:underline font-mono"
                    >
                      {msg.sender_email}
                    </a>
                    ) ·{" "}
                    <span className="font-mono text-[var(--text-muted)]">
                      {new Date(msg.created_at).toLocaleString()}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    title={msg.is_read ? "Mark as unread" : "Mark as read"}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {msg.is_read ? (
                      <>
                        <Mail className="w-3.5 h-3.5" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="w-3.5 h-3.5 text-emerald-400" />
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-400 hidden sm:inline" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    title="Delete message"
                    className="p-2 rounded-lg border border-[var(--border-subtle)] text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)] whitespace-pre-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
