"use client";

import { useState } from "react";
import { Minus, Plus } from "iconoir-react";
import { Button, Icon, Input, Stack } from "@skeptic-ds/ui";
import { formatHours, parseHoursInput } from "@/lib/billing";
import styles from "@/components/hours-stepper.module.css";

const STEP = 0.5;
const MAX = 24;

/** Hours to type, or to change by half an hour at a time. */
export function HoursStepper({
  name,
  hours,
  disabled,
  onChange,
}: {
  /** Whose hours, for screen readers. */
  name: string;
  hours: number;
  disabled?: boolean;
  onChange: (hours: number) => void;
}) {
  // What's being typed, which isn't always a number yet ("1,"). Null when not typing.
  const [draft, setDraft] = useState<string | null>(null);

  function step(by: number) {
    setDraft(null);
    onChange(Math.min(MAX, Math.max(0, hours + by)));
  }

  function type(text: string) {
    setDraft(text);
    const next = text.trim() === "" ? 0 : parseHoursInput(text);
    if (next !== null && next <= MAX && next !== hours) onChange(next);
  }

  return (
    <Stack direction="row" gap="1" align="center" className={styles.stepper}>
      <Button
        icon
        label={`Less time for ${name}`}
        variant="ghost"
        disabled={disabled || hours <= 0}
        onClick={() => step(-STEP)}
      >
        <Icon size="sm">
          <Minus />
        </Icon>
      </Button>
      <Input
        className={styles.input}
        aria-label={`Hours of work for ${name}`}
        inputMode="decimal"
        autoComplete="off"
        placeholder="0"
        disabled={disabled}
        value={draft ?? (hours > 0 ? formatHours(hours) : "")}
        onChange={(event) => type(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={() => setDraft(null)}
      />
      <Button
        icon
        label={`More time for ${name}`}
        variant="ghost"
        disabled={disabled || hours >= MAX}
        onClick={() => step(STEP)}
      >
        <Icon size="sm">
          <Plus />
        </Icon>
      </Button>
    </Stack>
  );
}
