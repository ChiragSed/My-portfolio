"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ExternalLink, Lock, LogIn } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

interface PortalCmsLoginProps {
  configured: boolean;
}

export function PortalCmsLogin({ configured }: PortalCmsLoginProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();

    if (!supabase) {
      toast.error("Supabase environment variables are not configured yet.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Authenticated. Loading Portal CMS...");
      router.refresh();
      window.location.href = "/portal-cms";
    } catch {
      toast.error("Unexpected error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-grid-pattern">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[380px] w-[600px] rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-500/10 to-transparent blur-3xl"
      />

      <div className="w-full max-w-md relative space-y-4">
        <div className="bento-card rounded-3xl p-7 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">
                  Portal CMS
                </h1>
                <p className="text-xs text-[var(--text-muted)] font-mono">
                  Standalone Admin Authentication
                </p>
              </div>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Site
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {!configured && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-300 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Supabase Connection Required
              </div>
              <p className="leading-relaxed opacity-90">
                Copy <code className="font-mono">.env.example</code> to{" "}
                <code className="font-mono">.env.local</code>, add your Supabase URL and Anon Key, and create an admin user in Supabase Authentication.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="portal-email"
                className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
              >
                Admin Email
              </label>
              <input
                id="portal-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@yourdomain.com"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="portal-password"
                className="block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
              >
                Password
              </label>
              <input
                id="portal-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !configured}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:opacity-95 disabled:opacity-50 transition-opacity"
            >
              <LogIn className="w-4 h-4" />
              {loading ? "Signing in..." : "Sign In to Portal CMS"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
