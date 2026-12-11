"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DELAY_MS = 600;

type PendingSave<T> = {
  value: T;
  /** What the server has, to go back to if saving fails. */
  savedValue: T;
  save: (value: T) => Promise<string | null>;
  onFail: (savedValue: T, error: string) => void;
  timer: number;
  /** Set once it's on its way: whether it worked. */
  sending?: Promise<boolean>;
};

/**
 * Saves values shortly after they stop changing. Each `key` is saved on its
 * own, so moving on to another client or day doesn't lose anything.
 */
export function useAutosave<T>() {
  const pending = useRef(new Map<string, PendingSave<T>>());
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  const send = useCallback(async (key: string, current: PendingSave<T>) => {
    const error = await current
      .save(current.value)
      .catch(() => "Couldn't reach the server.");

    const latest = pending.current.get(key);
    if (latest === current) {
      pending.current.delete(key);
      if (error) current.onFail(current.savedValue, error);
    } else if (latest && !error) {
      // Changed again while saving: that change has its own save coming.
      latest.savedValue = current.value;
    }
    if (pending.current.size === 0) setStatus(error ? "idle" : "saved");
    return !error;
  }, []);

  const commit = useCallback(
    (key: string): Promise<boolean> => {
      const current = pending.current.get(key);
      if (!current) return Promise.resolve(true);
      window.clearTimeout(current.timer);
      current.sending ??= send(key, current);
      return current.sending;
    },
    [send],
  );

  /** `save` resolves to an error message, or null when it worked. */
  const schedule = useCallback(
    (key: string, change: Omit<PendingSave<T>, "timer">) => {
      const previous = pending.current.get(key);
      if (previous) window.clearTimeout(previous.timer);
      pending.current.set(key, {
        ...change,
        savedValue: previous ? previous.savedValue : change.savedValue,
        timer: window.setTimeout(() => commit(key), DELAY_MS),
      });
      setStatus("saving");
    },
    [commit],
  );

  /** Saves everything that's waiting, now. Resolves to whether all of it worked. */
  const flush = useCallback(async () => {
    const results = await Promise.all([...pending.current.keys()].map(commit));
    return results.every(Boolean);
  }, [commit]);

  useEffect(() => {
    function handleHide() {
      if (document.visibilityState === "hidden") void flush();
    }
    function handleLeave(event: BeforeUnloadEvent) {
      if (pending.current.size > 0) event.preventDefault();
    }
    document.addEventListener("visibilitychange", handleHide);
    window.addEventListener("beforeunload", handleLeave);
    return () => {
      document.removeEventListener("visibilitychange", handleHide);
      window.removeEventListener("beforeunload", handleLeave);
    };
  }, [flush]);

  return { schedule, flush, status };
}
