"use client";

import { Card, Separator, Stack, Text } from "@skeptic-ds/ui";
import { formatHours, formatMoneyShort, hasEndedBy } from "@/lib/billing";
import { addDaysIso, formatDayMonth } from "@/lib/dates";
import { describeBilling, formatSplit, type ClientMonth } from "@/lib/month-summary";
import { ClientThumbnail } from "@/components/client-thumbnail";
import { HoursStepper } from "@/components/hours-stepper";
import styles from "@/components/client-card.module.css";

/** One client's month, and the hours of work for the chosen day. */
export function ClientCard({
  summary,
  year,
  month,
  date,
  today,
  dayWorkHours,
  dayCallHours,
  disabled,
  onHoursChange,
}: {
  summary: ClientMonth;
  year: number;
  month: number;
  date: string;
  today: string;
  dayWorkHours: number;
  dayCallHours: number;
  disabled: boolean;
  onHoursChange: (hours: number) => void;
}) {
  const { client, workHours, callHours, amountMinor } = summary;
  const dayName =
    date === today
      ? "today"
      : date === addDaysIso(today, -1)
        ? "yesterday"
        : `on ${formatDayMonth(date, today)}`;
  // Nothing new after the end date, but hours that are already there can be changed.
  const hasEnded = hasEndedBy(client, date) && dayWorkHours === 0;

  return (
    <Card.Root render={<article aria-label={client.name} />}>
      <Stack direction="row" gap="5" align="center">
        <ClientThumbnail id={client.id} name={client.name} logoUrl={client.logo_url} />
        <Stack gap="0" className={styles.name}>
          <Card.Title>{client.name}</Card.Title>
          <Text variant="muted">{describeBilling(summary, year, month)}</Text>
        </Stack>
      </Stack>

      <Stack gap="1">
        <Stack direction="row" justify="between" align="baseline" gap="4" wrap>
          <Text className={styles.hours}>{formatHours(workHours + callHours)} h</Text>
          <Text className={styles.amount}>{formatMoneyShort(amountMinor, client.currency)}</Text>
        </Stack>
        <Text variant="muted" className={styles.numbers}>
          {formatSplit(workHours, callHours)}
        </Text>
      </Stack>

      <Separator orientation="horizontal" />

      <Stack direction="row" justify="between" align="center" gap="4">
        <Stack gap="0">
          <Text weight="medium">Work {dayName}</Text>
          <Text variant="muted" className={styles.numbers}>
            {dayCallHours > 0 ? `+ ${formatHours(dayCallHours)} h calls` : "No calls"}
          </Text>
        </Stack>
        {hasEnded ? (
          <Text variant="muted">Ended {formatDayMonth(client.end_date!, today)}</Text>
        ) : (
          <HoursStepper
            key={date}
            name={client.name}
            hours={dayWorkHours}
            disabled={disabled}
            onChange={onHoursChange}
          />
        )}
      </Stack>
    </Card.Root>
  );
}
