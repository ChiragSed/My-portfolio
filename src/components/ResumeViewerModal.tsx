"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ExternalLink, FileText, Mail, X } from "lucide-react";

interface ResumeViewerModalProps {
  open: boolean;
  onClose: () => void;
  resumeUrl: string | null;
  fullName: string;
  email: string;
}

export function ResumeViewerModal({
  open,
  onClose,
  resumeUrl,
  fullName,
  email,
}: ResumeViewerModalProps) {
  const [localCheck, setLocalCheck] = useState<"idle" | "ok" | "missing">("idle");

  const resolvedUrl = useMemo(() => {
    if (!resumeUrl || !resumeUrl.trim()) return null;
    const trimmed = resumeUrl.trim();
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return trimmed;
    }
    return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  }, [resumeUrl]);

  const fileName = useMemo(() => {
    const fallback = `${fullName.replace(/\s+/g, "_")}_Resume.pdf`;
    if (!resolvedUrl) return fallback;
    try {
      const clean = resolvedUrl.split("?")[0];
      const last = clean.split("/").pop();
      if (!last) return fallback;
      return last.replace(/^\d{10,}-/, "") || fallback;
    } catch {
      return fallback;
    }
  }, [resolvedUrl, fullName]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    if (resolvedUrl && resolvedUrl.startsWith("/")) {
      setLocalCheck("idle");
      fetch(resolvedUrl, { method: "HEAD" })
        .then((res) => setLocalCheck(res.ok ? "ok" : "missing"))
        .catch(() => setLocalCheck("missing"));
    } else {
      setLocalCheck(resolvedUrl ? "ok" : "missing");
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, resolvedUrl, onClose]);

  const canRenderEmbed = Boolean(resolvedUrl) && localCheck !== "missing";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] flex flex-col border border-[#3A2420] bg-[#161212] rounded-[2px] shadow-2xl overflow-hidden"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#3A2420] bg-[#161212] shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#8C3B2B] shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="resume-modal-title"
                    className="text-sm sm:text-base font-bold text-[#EDE7DD] truncate font-mono"
                  >
                    {fileName}
                  </h2>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#9A9590]">
                    Interactive Resume Viewer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {canRenderEmbed && resolvedUrl && (
                  <>
                    <a
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#3A2420] bg-[#0D0D0D] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#EDE7DD] hover:border-[#8C3B2B] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#8C3B2B]" />
                      <span className="hidden sm:inline">Open in New Tab</span>
                    </a>

                    <a
                      href={resolvedUrl}
                      download={fileName}
                      title="Save PDF"
                      aria-label="Save PDF"
                      className="flex h-9 w-9 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#9A9590] hover:text-[#EDE7DD] hover:border-[#8C3B2B] transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#9A9590] hover:text-[#EDE7DD] hover:border-[#8C3B2B] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Body */}
            <div className="flex-1 bg-[#0D0D0D] relative overflow-hidden">
              {canRenderEmbed && resolvedUrl ? (
                <object
                  data={`${resolvedUrl}#view=FitH`}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <iframe
                    src={`${resolvedUrl}#view=FitH`}
                    title={`${fullName} Resume`}
                    className="w-full h-full border-0"
                  />
                </object>
              ) : (
                <div className="h-full w-full flex items-center justify-center p-6">
                  <div className="max-w-md w-full border border-[#3A2420] bg-[#161212] p-7 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#3A2420] bg-[#0D0D0D] text-[#8C3B2B]">
                      <FileText className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl uppercase tracking-wide text-[#EDE7DD]">
                      RESUME PDF PENDING UPLOAD
                    </h3>
                    <p className="text-sm text-[#9A9590] leading-relaxed">
                      The PDF document hasn&apos;t been attached yet. You can reach out directly via email for the latest copy.
                    </p>
                    <div className="pt-2 flex items-center justify-center">
                      <a
                        href={`mailto:${email}?subject=Resume%20Request`}
                        className="inline-flex items-center gap-2 border border-[#8C3B2B] bg-[#8C3B2B] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#EDE7DD] hover:bg-[#a14634]"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Request Resume via Email
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
