"use client";

import { Card, Separator, Skeleton, Stack, Text } from "@skeptic-ds/ui";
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
  loading,
  onHoursChange,
}: {
  summary: ClientMonth;
  year: number;
  month: number;
  date: string;
  today: string;
  dayWorkHours: number;
  dayCallHours: number;
  /** The month's hours aren't here yet. */
  loading: boolean;
  onHoursChange: (hours: number) => void;
}) {
  const { client, workHours, callHours, amountMinor } = summary;
  const dayName =
    date === today
      ? "today"
      : date === addDaysIso(today, -1)
        ? "yesterday"
        : null;
  // Nothing new after the end date, but hours that are already there can be changed.
  const hasEnded = hasEndedBy(client, date) && dayWorkHours === 0;

  return (
    <Card.Root render={<article aria-label={client.name} />}>
      <Stack direction="row" gap="5" align="center">
        <ClientThumbnail id={client.id} name={client.name} logoUrl={client.logo_url} />
        <Stack gap="0" className={styles.name}>
          <Card.Title>{client.name}</Card.Title>
          {loading && client.billing_model === "retainer_plus_hours" ? (
            <LoadingText width={150} />
          ) : (
            <Text variant="muted">{describeBilling(summary, year, month)}</Text>
          )}
        </Stack>
      </Stack>

      {loading ? (
        <LoadingMonth />
      ) : (
        <Stack gap="1">
          <Stack direction="row" justify="between" align="baseline" gap="4" wrap>
            <Text className={styles.hours}>{formatHours(workHours + callHours)} h</Text>
            <Text className={styles.amount}>{formatMoneyShort(amountMinor, client.currency)}</Text>
          </Stack>
          <Text variant="muted" className={styles.numbers}>
            {formatSplit(workHours, callHours)}
          </Text>
        </Stack>
      )}

      <Separator orientation="horizontal" />

      {loading ? (
        <LoadingDay />
      ) : (
        <Stack direction="row" justify="between" align="center" gap="4">
          <Stack gap="0">
            <Text weight="medium">
              Work{" "}
              {dayName ?? (
                <>
                  <span className={styles.fullDay}>on {formatDayMonth(date, today)}</span>
                  <span className={styles.shortDay}>on {formatDayMonth(date, today, "short")}</span>
                </>
              )}
            </Text>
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
              onChange={onHoursChange}
            />
          )}
        </Stack>
      )}
    </Card.Root>
  );
}

function LoadingText({ width }: { width: number }) {
  return (
    <Text className={styles.loadingText}>
      <Skeleton style={{ width }} />
    </Text>
  );
}

function LoadingMonth() {
  return (
    <Stack gap="1">
      <Stack direction="row" justify="between" align="baseline" gap="4">
        <Text className={`${styles.hours} ${styles.loadingText}`}>
          <Skeleton style={{ width: 88 }} />
        </Text>
        <Text className={`${styles.amount} ${styles.loadingText}`}>
          <Skeleton style={{ width: 104 }} />
        </Text>
      </Stack>
      <LoadingText width={132} />
    </Stack>
  );
}

function LoadingDay() {
  return (
    <Stack direction="row" justify="between" align="center" gap="4">
      <Stack gap="0">
        <LoadingText width={96} />
        <LoadingText width={64} />
      </Stack>
      <Skeleton shape="box" className={styles.loadingInput} />
    </Stack>
  );
}

/** A card in the shape of a client's, while it isn't known which clients there are. */
export function LoadingCard() {
  return (
    <Card.Root>
      <Stack direction="row" gap="5" align="center">
        <Skeleton shape="box" className={styles.loadingThumbnail} />
        <Stack gap="0">
          <Card.Title render={<span className={styles.loadingText} />}>
            <Skeleton style={{ width: 120 }} />
          </Card.Title>
          <LoadingText width={150} />
        </Stack>
      </Stack>
      <LoadingMonth />
      <Separator orientation="horizontal" />
      <LoadingDay />
    </Card.Root>
  );
}
