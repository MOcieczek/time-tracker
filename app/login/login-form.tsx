"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  Button,
  Canvas,
  Heading,
  Notice,
  Separator,
  Stack,
  Text,
  TextField,
  Thumbnail,
  TopBar,
} from "@skeptic-ds/ui";
import { createClient } from "@/lib/supabase/client";
import { GoogleLogo } from "@/app/login/google-logo";
import styles from "@/app/login/login-form.module.css";

type Problem = { title: string; advice: string };

/** Why the person was sent back here, by the `error` in the address. */
const PROBLEMS: Record<string, Problem> = {
  auth: {
    title: "That link no longer works",
    advice:
      "Links work once, for a short time, and in the browser you asked from. Ask for a new one.",
  },
  oauth: {
    title: "Google didn’t log you in",
    advice: "Try again, or use your email instead.",
  },
  unauthorized: {
    title: "That account can’t log in here",
    advice: "Use the account this time tracker was set up for.",
  },
};

const UNREACHABLE: Problem = {
  title: "Couldn’t log you in",
  advice: "Check your connection and try again.",
};

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";
  const [problem, setProblem] = useState<Problem | null>(
    PROBLEMS[searchParams.get("error") ?? ""] ?? null,
  );
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isResent, setIsResent] = useState(false);
  const [busyWith, setBusyWith] = useState<"email" | "google" | null>(null);

  const callbackUrl = () =>
    `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function sendLink() {
    setProblem(null);
    setIsResent(false);
    setBusyWith("email");
    const { error } = await createClient().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: callbackUrl(), shouldCreateUser: false },
    });
    setBusyWith(null);
    if (error?.code === "over_email_send_rate_limit") {
      setProblem({
        title: "That’s a lot of links",
        advice: "Wait a minute before you ask for another one.",
      });
      return;
    }
    // "otp_disabled" means there's no such account. The next screen doesn't say
    // so either way, or anyone could find out which address this app belongs to.
    if (error && error.code !== "otp_disabled") {
      setProblem(UNREACHABLE);
      return;
    }
    setIsResent(isSent);
    setIsSent(true);
  }

  async function continueWithGoogle() {
    setProblem(null);
    setBusyWith("google");
    const { data, error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callbackUrl() },
    });
    if (error || !data.url) {
      setBusyWith(null);
      setProblem(PROBLEMS.oauth);
      return;
    }
    window.location.assign(data.url);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendLink();
  }

  const notice = problem ? (
    <Notice variant="danger" title={problem.title} role="alert">
      {problem.advice}
    </Notice>
  ) : null;

  return (
    <div className={styles.page}>
      <TopBar.Root>
        <TopBar.Leading>
          <Thumbnail.Root aria-label="Skeptic" />
        </TopBar.Leading>
      </TopBar.Root>

      <Canvas render={<main />}>
        <div className={styles.column}>
          <Heading level={1} className={styles.title}>
            <span className={styles.app}>Time tracker</span>{" "}
            <span>{isSent ? "Check your email" : "Log in"}</span>
          </Heading>

          {isSent ? (
            <Stack gap="8">
              {notice}
              <Text size="lg" variant="muted" role="status" className={styles.sent}>
                {isResent ? "We sent it again. " : ""}
                If {email} can log in here, a link is on its way. Open it in this browser and you’re
                in. It can take a minute to arrive.
              </Text>
              <Stack direction="row" gap="3" wrap>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIsSent(false);
                    setProblem(null);
                  }}
                >
                  Use another email
                </Button>
                <Button variant="ghost" disabled={busyWith !== null} onClick={() => void sendLink()}>
                  {busyWith === "email" ? "Sending…" : "Send it again"}
                </Button>
              </Stack>
            </Stack>
          ) : (
            <Stack gap="8">
              {notice}
              <Button disabled={busyWith !== null} onClick={() => void continueWithGoogle()}>
                <GoogleLogo />
                {busyWith === "google" ? "Opening Google…" : "Continue with Google"}
              </Button>

              <Stack direction="row" align="center" gap="5">
                <Separator orientation="horizontal" className={styles.line} />
                <Text variant="muted">or</Text>
                <Separator orientation="horizontal" className={styles.line} />
              </Stack>

              <form onSubmit={handleSubmit}>
                <Stack gap="5">
                  <TextField
                    label="Email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                  <Button type="submit" variant="outline" disabled={busyWith !== null}>
                    {busyWith === "email" ? "Sending…" : "Email me a link"}
                  </Button>
                </Stack>
              </form>
            </Stack>
          )}
        </div>
      </Canvas>
    </div>
  );
}
