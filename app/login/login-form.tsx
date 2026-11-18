"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Field, Separator, Stack, Text } from "@skeptic-ds/ui";
import { createClient } from "@/lib/supabase/client";
import { LOGO_VIEWBOX, LOGO_PATHS } from "@/lib/invoices/logo";

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSending(true);
    const supabase = createClient();
    const origin = window.location.origin;
    await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
        shouldCreateUser: false,
      },
    });
    setIsSending(false);
  }

  async function onGoogleSignIn() {
    setIsGoogleLoading(true);
    setGoogleError(null);
    const supabase = createClient();
    const origin = window.location.origin;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      console.error("Google sign-in failed:", error);
      setGoogleError(error.message);
      setIsGoogleLoading(false);
      return;
    }
    if (data?.url) {
      window.location.assign(data.url);
    }
  }

  return (
    <Stack
      direction="column"
      justify="center"
      gap="8"
      style={{ minHeight: "100vh", maxWidth: "24rem", margin: "0 auto", padding: "0 1.5rem" }}
    >
      <Stack direction="row" justify="center">
        <svg
          viewBox={LOGO_VIEWBOX}
          className="brand-logo"
          style={{ height: "2rem", width: "auto" }}
          aria-label="Skeptic"
        >
          {LOGO_PATHS.map((p, i) => (
            <path key={i} d={p.d} fill={p.fill} />
          ))}
        </svg>
      </Stack>

      <form onSubmit={onSubmit}>
        <Stack direction="column" gap="4">
          <Field.Root>
            <Field.Label>Email</Field.Label>
            <Field.Control
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </Field.Root>
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending…" : "Email me a link"}
          </Button>
        </Stack>
      </form>

      <Stack direction="row" align="center" gap="3">
        <Separator orientation="horizontal" style={{ flex: 1 }} />
        <Text variant="muted" size="xs">
          or
        </Text>
        <Separator orientation="horizontal" style={{ flex: 1 }} />
      </Stack>

      <Stack direction="column" gap="2">
        <Button
          type="button"
          variant="outline"
          onClick={onGoogleSignIn}
          disabled={isGoogleLoading}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
            />
            <path
              fill="#34A853"
              d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.98v2.33A9 9 0 0 0 9 18z"
            />
            <path
              fill="#FBBC05"
              d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.98A9 9 0 0 0 0 9c0 1.45.35 2.83.98 4.05l2.99-2.33z"
            />
            <path
              fill="#EA4335"
              d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .98 4.95l2.99 2.33C4.68 5.16 6.66 3.58 9 3.58z"
            />
          </svg>
          {isGoogleLoading ? "Redirecting…" : "Continue with Google"}
        </Button>
        {googleError ? (
          <Text variant="danger" size="sm" style={{ textAlign: "center" }}>
            {googleError}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}
