"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LOGO_VIEWBOX, LOGO_PATHS } from "@/lib/invoices/logo";

export function LoginForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    searchParams.get("error") ? "error" : "idle",
  );
  const [message, setMessage] = useState(
    searchParams.get("error")
      ? "Sign-in link expired or invalid. Try again."
      : "",
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createClient();
    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        shouldCreateUser: false,
      },
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }
    setStatus("sent");
    setMessage("Check your email for a sign-in link.");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <div className="mb-10 flex items-center justify-center">
        <svg viewBox={LOGO_VIEWBOX} className="h-8 w-auto" aria-label="Skeptic">
          {LOGO_PATHS.map((p, i) => (
            <path key={i} d={p.d} fill={p.fill} />
          ))}
        </svg>
      </div>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm text-muted">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="h-11 rounded-xl border border-line bg-surface px-4 text-sm outline-none focus:border-accent"
          />
        </label>
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-11 rounded-full bg-accent text-sm font-medium text-accent-ink disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Email me a link"}
        </button>
        {message ? (
          <p
            className={`text-sm ${status === "error" ? "text-danger" : "text-muted"}`}
          >
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
