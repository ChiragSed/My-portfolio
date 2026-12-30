"use client";

import { useEffect, useState } from "react";
import { Send, X } from "lucide-react";
import { toast } from "sonner";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  email: string;
}

export function ContactModal({ open, onClose, email }: ContactModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    sender_name: "",
    sender_email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await res.json();
      if (!res.ok) {
        toast.error(payload.error || "Could not send message.");
        return;
      }
      toast.success("Message sent! Thanks for reaching out.");
      setForm({ sender_name: "", sender_email: "", subject: "", message: "" });
      onClose();
    } catch {
      toast.error(`Network error. Please email ${email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="swiss-contact-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#161212] border border-[#3A2420] rounded-[2px] shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#3A2420]">
          <div>
            <h3
              id="swiss-contact-title"
              className="font-display text-2xl uppercase tracking-wide text-[#EDE7DD]"
            >
              SEND A MESSAGE
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A9590]">
              Direct to {email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="flex h-8 w-8 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#9A9590] hover:text-[#EDE7DD] hover:border-[#8C3B2B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="swiss_sender_name"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9590]"
              >
                Name
              </label>
              <input
                id="swiss_sender_name"
                type="text"
                required
                value={form.sender_name}
                onChange={(e) =>
                  setForm({ ...form, sender_name: e.target.value })
                }
                placeholder="Your Name"
                className="w-full border border-[#3A2420] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EDE7DD] placeholder:text-[#78726D] focus:outline-none focus:border-[#8C3B2B]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="swiss_sender_email"
                className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9590]"
              >
                Email
              </label>
              <input
                id="swiss_sender_email"
                type="email"
                required
                value={form.sender_email}
                onChange={(e) =>
                  setForm({ ...form, sender_email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full border border-[#3A2420] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EDE7DD] placeholder:text-[#78726D] focus:outline-none focus:border-[#8C3B2B]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="swiss_subject"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9590]"
            >
              Subject
            </label>
            <input
              id="swiss_subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Internship / Project Collaboration"
              className="w-full border border-[#3A2420] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EDE7DD] placeholder:text-[#78726D] focus:outline-none focus:border-[#8C3B2B]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="swiss_message"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#9A9590]"
            >
              Message
            </label>
            <textarea
              id="swiss_message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share details about your opportunity or project..."
              className="w-full border border-[#3A2420] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EDE7DD] placeholder:text-[#78726D] focus:outline-none focus:border-[#8C3B2B]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 border border-[#8C3B2B] bg-[#8C3B2B] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#EDE7DD] hover:bg-[#a14634] disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
