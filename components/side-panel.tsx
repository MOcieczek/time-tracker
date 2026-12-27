"use client";

import { useId, type FormEvent, type ReactNode } from "react";
import { Xmark } from "iconoir-react";
import { Button, Drawer, Separator, Stack, Text } from "@skeptic-ds/ui";
import styles from "@/components/side-panel.module.css";

/** A floating panel with a form: a title, its fields, and Cancel and Save. */
export function SidePanel({
  title,
  error,
  isSaving,
  saveLabel = "Save",
  savingLabel = "Saving…",
  onClose,
  onSave,
  children,
}: {
  title: string;
  error: string | null;
  isSaving: boolean;
  /** What the main button says. @default "Save" */
  saveLabel?: string;
  /** What it says while saving. @default "Saving…" */
  savingLabel?: string;
  onClose: () => void;
  onSave: () => void;
  children: ReactNode;
}) {
  const id = useId();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSave();
  }

  return (
    <Drawer.Root
      open
      modal={false}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Drawer.Portal>
        <Drawer.Popup aria-labelledby={`${id}-title`} variant="floating">
          <Stack direction="row" justify="between" align="center" className={styles.header}>
            <Drawer.Title id={`${id}-title`} style={{ padding: 0 }}>
              {title}
            </Drawer.Title>
            <Drawer.Close
              render={
                <Button icon label="Close" variant="ghost" size="sm">
                  <Xmark />
                </Button>
              }
            />
          </Stack>

          <form id={`${id}-form`} onSubmit={handleSubmit} className={styles.body}>
            {children}
            {error ? (
              <Text variant="danger" size="sm" role="alert">
                {error}
              </Text>
            ) : null}
          </form>

          <Stack direction="row" justify="end" gap="2" className={styles.footer}>
            <Drawer.Close render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit" form={`${id}-form`} disabled={isSaving}>
              {isSaving ? savingLabel : saveLabel}
            </Button>
          </Stack>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/** Fields that belong together, with a heading unless they're the panel's main ones. */
export function PanelSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Stack gap="6">
      {title ? (
        <Stack gap="3">
          <Text weight="medium">{title}</Text>
          <Separator orientation="horizontal" />
        </Stack>
      ) : null}
      {children}
    </Stack>
  );
}

/** Two fields side by side. */
export function FieldRow({
  columns = "equal",
  children,
}: {
  /** `postal`: a short field, then a longer one. */
  columns?: "equal" | "postal";
  children: ReactNode;
}) {
  return (
    <div className={styles.row} data-columns={columns}>
      {children}
    </div>
  );
}
