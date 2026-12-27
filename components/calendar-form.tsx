"use client";

import { useState, type ReactNode } from "react";
import { CheckCircle, InfoCircle, OpenNewWindow, Trash } from "iconoir-react";
import {
  Badge,
  Button,
  Heading,
  Icon,
  LinkButton,
  Notice,
  Popover,
  Stack,
  Text,
  TextField,
} from "@skeptic-ds/ui";
import { saveCalendar, type CalendarStatus } from "@/app/actions";
import { isSecretGoogleLink } from "@/lib/calendar-sync/link";
import { formatDayMonth, formatWhen, localDateIso, todayIso } from "@/lib/dates";
import { PanelSection, SidePanel } from "@/components/side-panel";
import styles from "@/components/calendar-form.module.css";

const GOOGLE_SETTINGS_URL = "https://calendar.google.com/calendar/r/settings";
const LINK_INFO =
  "Your calendar’s secret address. Anyone who has it can read your calendar, so it isn’t shown again after you save.";
const EMAIL_INFO =
  "The address you log in with. On an invite, this guest is you: it’s never counted as a client, and calls you declined are left out.";

/** The day calls were last added, or the day it was connected if they never were. */
export function lastGoodDay(status: CalendarStatus): string {
  return formatDayMonth(localDateIso(new Date(status.lastSyncedAt ?? status.connectedAt)), todayIso());
}

/** Connects the Google Calendar that calls are read from, or removes it. */
export function CalendarForm({
  status,
  email,
  onClose,
  onSaved,
}: {
  status: CalendarStatus | null;
  email: string;
  onClose: () => void;
  onSaved: (status: CalendarStatus | null) => void;
}) {
  const [link, setLink] = useState("");
  const [isRemoved, setIsRemoved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const isSaved = status !== null && !isRemoved;
  const isPasted = isSecretGoogleLink(link);
  const isWrong = link.trim() !== "" && !isPasted;

  /** The bin: the saved link goes on Save, a pasted one straight away. */
  function removeLink() {
    setError(null);
    if (isPasted) setLink("");
    else setIsRemoved(true);
  }

  async function handleSave() {
    setError(null);
    if (isWrong) return;
    if (!isSaved && !isPasted && status === null) {
      setError("Paste your secret address first.");
      return;
    }
    setIsSaving(true);
    const result = await saveCalendar({ link: isPasted ? link : "", remove: isRemoved }).catch(
      () => null,
    );
    setIsSaving(false);
    if (!result?.ok) {
      setError(result?.error ?? "Couldn't save the calendar. Try again.");
      return;
    }
    onSaved(result.data);
  }

  return (
    <SidePanel
      title="Calendar"
      error={error}
      isSaving={isSaving}
      saveLabel={status === null ? "Connect" : "Save"}
      savingLabel={status === null || isPasted ? "Connecting…" : "Saving…"}
      onClose={onClose}
      onSave={handleSave}
    >
      {isSaved ? (
        status.failing ? (
          <Notice variant="danger" title={`Not updated since ${lastGoodDay(status)}`}>
            Google no longer accepts this link. Remove it below, then paste your secret address
            again.
          </Notice>
        ) : (
          <Stack direction="row" gap="4" align="center">
            <Icon size="md">
              <CheckCircle />
            </Icon>
            <Stack gap="0">
              <Text weight="medium">Connected</Text>
              <Text variant="muted">
                {status.lastSyncedAt
                  ? `Last updated ${formatWhen(new Date(status.lastSyncedAt))}`
                  : "Not updated yet"}
              </Text>
            </Stack>
          </Stack>
        )
      ) : (
        <Stack gap="2">
          <Heading level={3} size={5}>
            Connect your calendar
          </Heading>
          <Text variant="muted">
            By connecting your calendar, hours on calls with clients will be automatically
            counted.
            {isPasted
              ? null
              : " In Google Calendar settings, find and copy your “Secret address in iCal format”, then paste it below."}
          </Text>
          {isPasted ? null : (
            <div className={styles.link}>
              <LinkButton
                variant="ghost"
                href={GOOGLE_SETTINGS_URL}
                target="_blank"
                rel="noreferrer"
              >
                Open Google Calendar settings
                <Icon size="sm">
                  <OpenNewWindow />
                </Icon>
              </LinkButton>
            </div>
          )}
        </Stack>
      )}

      <PanelSection>
        {isSaved || isPasted ? (
          <ShownValue label="Calendar link" info={LINK_INFO}>
            <Stack direction="row" gap="2" align="center">
              <Badge variant="code" className={styles.locked} aria-label="Hidden">
                ******
              </Badge>
              <Button icon label="Remove calendar link" variant="ghost" onClick={removeLink}>
                <Trash />
              </Button>
            </Stack>
          </ShownValue>
        ) : (
          <TextField
            label="Calendar link"
            infoText={LINK_INFO}
            placeholder="https://calendar.google.com/…/basic.ics"
            autoComplete="off"
            spellCheck={false}
            value={link}
            onChange={(event) => {
              setError(null);
              setLink(event.target.value);
            }}
            error={isWrong}
            errorMessage="This isn’t the secret address. It ends in “basic.ics”."
          />
        )}
        <ShownValue label="Your email" info={EMAIL_INFO}>
          <div>
            <Badge variant="code" className={styles.locked}>
              {email}
            </Badge>
          </div>
        </ShownValue>
      </PanelSection>
    </SidePanel>
  );
}

/** A value that's shown, not edited, with a label like a field's. */
function ShownValue({
  label,
  info,
  children,
}: {
  label: string;
  info: string;
  children: ReactNode;
}) {
  return (
    <Stack gap="2">
      <span className={styles.label}>
        <Text variant="muted">{label}</Text>
        <Popover.Root>
          <Popover.Trigger openOnHover className={styles.info} aria-label="More info">
            <Icon size="sm">
              <InfoCircle />
            </Icon>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner sideOffset={4}>
              <Popover.Popup aria-label="More info" className={styles.infoText}>
                {info}
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </span>
      {children}
    </Stack>
  );
}
