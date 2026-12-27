"use client";

import { useState } from "react";
import { Download, Xmark } from "iconoir-react";
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Icon,
  Modal,
  Notice,
  Separator,
  Stack,
  Text,
} from "@skeptic-ds/ui";
import { generateMonthInvoices } from "@/app/actions";
import { formatMoneyShort } from "@/lib/billing";
import { monthBounds } from "@/lib/dates";
import { formatAmounts, formatSplit, type ClientMonth } from "@/lib/month-summary";
import { ClientThumbnail } from "@/components/client-thumbnail";
import styles from "@/components/invoice-dialog.module.css";

function downloadBase64Pdf(fileName: string, base64: string) {
  const link = document.createElement("a");
  link.href = `data:application/pdf;base64,${base64}`;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * A last look before creating invoices, since that assigns invoice numbers for
 * good. Mount it to open it.
 */
export function InvoiceDialog({
  rows,
  year,
  month,
  monthName,
  today,
  saveHours,
  onClose,
  onCreated,
}: {
  /** The clients with something to invoice. */
  rows: ClientMonth[];
  year: number;
  month: number;
  monthName: string;
  today: string;
  /** Saves hours that are still waiting. Resolves to whether that worked. */
  saveHours: () => Promise<boolean>;
  onClose: () => void;
  onCreated: (count: number) => void;
}) {
  const [chosen, setChosen] = useState(() => rows.map(({ client }) => client.id));
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chosenRows = rows.filter(({ client }) => chosen.includes(client.id));
  const isMonthOver = monthBounds(year, month).end < today;

  async function handleCreate() {
    setIsCreating(true);
    setError(null);
    try {
      if (!(await saveHours())) {
        setError("Some hours couldn't be saved, so no invoices were created. Check them and try again.");
        return;
      }
      const result = await generateMonthInvoices(year, month, chosen);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      for (const invoice of result.data) {
        downloadBase64Pdf(invoice.fileName, invoice.base64);
      }
      onCreated(result.data.length);
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <Modal.Root
      open
      onOpenChange={(open) => {
        if (!open && !isCreating) onClose();
      }}
    >
      <Modal.Portal>
        <Modal.Backdrop />
        <Modal.Popup>
          <Stack direction="row" justify="between" align="center" gap="4">
            <Modal.Title>Create {monthName} invoices</Modal.Title>
            <Modal.Close
              disabled={isCreating}
              render={
                <Button icon label="Close" variant="ghost" size="sm">
                  <Icon size="sm">
                    <Xmark />
                  </Icon>
                </Button>
              }
            />
          </Stack>
          <Modal.Description>
            New calls in your calendar are added first, so the amounts can still change.
          </Modal.Description>

          {isMonthOver ? null : (
            <Notice variant="info" title={`${monthName} isn’t over yet`}>
              If you log more time, create the invoices again. They keep their numbers and get that day’s date.
            </Notice>
          )}

          <CheckboxGroup
            aria-label="Clients to invoice"
            value={chosen}
            onValueChange={setChosen}
            disabled={isCreating}
          >
            {rows.map(({ client, workHours, callHours, amountMinor }) => (
              <label key={client.id} className={styles.row}>
                <Checkbox name="clients" value={client.id} aria-label={client.name} />
                <ClientThumbnail id={client.id} name={client.name} logoUrl={client.logo_url} />
                <span className={styles.name}>
                  <Text size="lg" weight="medium">
                    {client.name}
                  </Text>
                  <Text variant="muted">{formatSplit(workHours, callHours)}</Text>
                </span>
                <Text weight="medium" className={styles.amount}>
                  {formatMoneyShort(amountMinor, client.currency)}
                </Text>
              </label>
            ))}
          </CheckboxGroup>

          <Separator orientation="horizontal" />

          <Stack direction="row" justify="between" gap="4" wrap>
            <Text weight="medium">Total before VAT</Text>
            <Text weight="medium">
              {chosenRows.length > 0 ? formatAmounts(chosenRows).join(" + ") : "–"}
            </Text>
          </Stack>

          {error ? <Notice variant="danger">{error}</Notice> : null}

          <Stack direction="row" justify="end" gap="3" wrap>
            <Modal.Close
              disabled={isCreating}
              render={<Button variant="secondary">Cancel</Button>}
            />
            <Button onClick={handleCreate} disabled={isCreating || chosen.length === 0}>
              <Icon size="sm">
                <Download />
              </Icon>
              {isCreating ? "Creating…" : "Create and download"}
            </Button>
          </Stack>
        </Modal.Popup>
      </Modal.Portal>
    </Modal.Root>
  );
}
