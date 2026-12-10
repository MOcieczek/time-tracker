"use client";

import { useState } from "react";
import { Building, Check, NavArrowDown, Xmark } from "iconoir-react";
import {
  Button,
  Drawer,
  Icon,
  Select,
  Separator,
  Stack,
  Text,
  TextField,
  Thumbnail,
} from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import { createClientRecord, fetchSiteIcon, updateClientRecord } from "@/app/actions";
import { todayIso } from "@/lib/dates";
import styles from "@/components/client-form.module.css";

type Client = Tables<"clients">;
type BillingModel = Client["billing_model"];
type VatTreatment = Client["vat_treatment"];

function minorToInput(minor: number | null): string {
  if (minor == null) return "";
  return (minor / 100).toFixed(2).replace(/\.00$/, "");
}

const BILLING_MODELS: { label: string; value: BillingModel }[] = [
  { label: "Hourly", value: "hourly" },
  { label: "Retainer", value: "retainer" },
  { label: "Retainer + hours", value: "retainer_plus_hours" },
];

const CURRENCIES: { label: string; value: Client["currency"] }[] = [
  { label: "SEK", value: "SEK" },
  { label: "EUR", value: "EUR" },
  { label: "USD", value: "USD" },
];

const VAT_TREATMENTS: { label: string; value: VatTreatment }[] = [
  { label: "Swedish, 25% VAT", value: "se_25" },
  { label: "EU reverse charge, no VAT", value: "eu_reverse" },
  { label: "Export outside EU, no VAT", value: "export" },
];

function LabeledSelect<T extends string>({
  label,
  value,
  items,
  onValueChange,
}: {
  label: string;
  value: T;
  items: { label: string; value: T }[];
  onValueChange: (value: T) => void;
}) {
  return (
    <div className={styles.field}>
      <Text className={styles.fieldLabel}>{label}</Text>
      <Select.Root
        items={items}
        value={value}
        onValueChange={(v) => onValueChange(v as T)}
      >
        <Select.Trigger className={styles.selectTrigger}>
          <Select.Value />
          <Select.Icon>
            <Icon size="sm">
              <NavArrowDown />
            </Icon>
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4}>
            <Select.Popup>
              <Select.List>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Icon size="sm">
                        <Check />
                      </Icon>
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

export function ClientForm({
  client,
  onClose,
  onSaved,
}: {
  client: Client | null;
  onClose: () => void;
  onSaved: (client: Client) => void;
}) {
  const [name, setName] = useState(client?.name ?? "");
  const [startDateInput, setStartDateInput] = useState(
    client?.start_date && client.start_date !== "2000-01-01"
      ? client.start_date
      : todayIso(),
  );
  const [endDateInput, setEndDateInput] = useState(client?.end_date ?? "");
  const [billingModel, setBillingModel] = useState<BillingModel>(
    client?.billing_model ?? "hourly",
  );
  const [currency, setCurrency] = useState<Client["currency"]>(
    client?.currency ?? "SEK",
  );
  const [hourlyRateInput, setHourlyRateInput] = useState(
    minorToInput(client?.hourly_rate_minor ?? null),
  );
  const [monthlyRetainerInput, setMonthlyRetainerInput] = useState(
    minorToInput(client?.monthly_retainer_minor ?? null),
  );
  const [includedHoursInput, setIncludedHoursInput] = useState(
    client?.included_hours != null ? String(client.included_hours) : "",
  );
  const [isActive] = useState(client?.is_active ?? true);

  const [contactPerson, setContactPerson] = useState(
    client?.contact_person ?? "",
  );
  const [contactEmail, setContactEmail] = useState(
    client?.contact_email ?? "",
  );
  const [legalName, setLegalName] = useState(client?.legal_name ?? "");
  const [orgNumber, setOrgNumber] = useState(client?.org_number ?? "");
  const [vatNumber, setVatNumber] = useState(client?.vat_number ?? "");
  const [addressLine1, setAddressLine1] = useState(
    client?.address_line1 ?? "",
  );
  const [postalCode, setPostalCode] = useState(client?.postal_code ?? "");
  const [city, setCity] = useState(client?.city ?? "");
  const [country, setCountry] = useState(client?.country ?? "");
  const [vatTreatment, setVatTreatment] = useState<VatTreatment>(
    client?.vat_treatment ?? "se_25",
  );
  const [paymentTermsDaysInput, setPaymentTermsDaysInput] = useState(
    String(client?.payment_terms_days ?? 30),
  );
  const [emailsInput, setEmailsInput] = useState(
    (client?.emails ?? []).join(", "),
  );
  const [aliasesInput, setAliasesInput] = useState(
    (client?.aliases ?? []).join(", "),
  );
  const [logoUrl, setLogoUrl] = useState<string | null>(client?.logo_url ?? null);
  const [websiteInput, setWebsiteInput] = useState("");
  const [isFetchingLogo, setIsFetchingLogo] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const showHourly = billingModel === "hourly" || billingModel === "retainer_plus_hours";
  const showRetainer = billingModel === "retainer" || billingModel === "retainer_plus_hours";
  const showIncludedHours = billingModel === "retainer_plus_hours";

  async function handleFetchLogo() {
    const value = websiteInput.trim();
    if (!value) return;
    setLogoError(null);
    setIsFetchingLogo(true);
    const result = await fetchSiteIcon(value);
    setIsFetchingLogo(false);
    if (!result.ok) {
      setLogoError(result.error);
      return;
    }
    setLogoUrl(result.data.url);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSaving(true);
    const input = {
      id: client?.id,
      name,
      startDateInput,
      endDateInput,
      billingModel,
      currency,
      hourlyRateInput,
      monthlyRetainerInput,
      includedHoursInput,
      isActive,
      contactPerson,
      contactEmail,
      legalName,
      orgNumber,
      vatNumber,
      addressLine1,
      postalCode,
      city,
      country,
      vatTreatment,
      paymentTermsDaysInput,
      emailsInput,
      aliasesInput,
      logoUrl,
    };
    const result = client
      ? await updateClientRecord(input)
      : await createClientRecord(input);
    setIsSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onSaved(result.data);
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
        <Drawer.Popup aria-labelledby="client-form-title" variant="floating">
          <Stack
            direction="row"
            justify="between"
            align="center"
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1,
              padding: "var(--sk-space-6) var(--sk-space-8)",
              background: "var(--sk-color-surface)",
              borderBottom: "1px solid var(--sk-color-border-subtle)",
            }}
          >
            <Stack direction="row" align="center" gap="3">
              <Drawer.Title id="client-form-title" style={{ padding: 0 }}>
                {client ? "Edit client" : "Add client"}
              </Drawer.Title>
              {client?.customer_number != null ? (
                <Text variant="muted" size="sm">
                  Customer #{String(client.customer_number).padStart(3, "0")}
                </Text>
              ) : null}
            </Stack>
            <Drawer.Close
              render={
                <Button icon label="Close" variant="ghost" size="sm">
                  <Xmark />
                </Button>
              }
            />
          </Stack>

          <form id="client-form" onSubmit={onSubmit} className={styles.body}>
            <Stack direction="column" gap="8" style={{ gap: "var(--sk-space-9)" }}>
              <Stack direction="column" gap="6">
                <Stack direction="column" gap="2">
                  <Stack direction="row" align="center" gap="4">
                    <Thumbnail.Root size="lg" shape="square" aria-label={name || "Client logo"}>
                      {logoUrl ? <Thumbnail.Image src={logoUrl} alt="" /> : null}
                      <Thumbnail.Fallback>
                        <Building />
                      </Thumbnail.Fallback>
                    </Thumbnail.Root>
                    <Stack direction="row" align="end" gap="2" style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <TextField
                          label="Company website"
                          value={websiteInput}
                          onChange={(e) => setWebsiteInput(e.target.value)}
                          placeholder="https://acme.com"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleFetchLogo}
                        disabled={isFetchingLogo || !websiteInput.trim()}
                      >
                        {isFetchingLogo ? "Fetching…" : "Fetch logo"}
                      </Button>
                    </Stack>
                  </Stack>
                  {logoError ? (
                    <Text variant="danger" size="xs">
                      {logoError}
                    </Text>
                  ) : null}
                  {logoUrl ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setLogoUrl(null)}
                      style={{ alignSelf: "flex-start" }}
                    >
                      Remove logo
                    </Button>
                  ) : null}
                </Stack>

                <TextField
                  label="Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <TextField
                  label="Start date"
                  type="date"
                  required
                  value={startDateInput}
                  onChange={(e) => setStartDateInput(e.target.value)}
                  helperText="A month this client starts mid-way through bills half the retainer if it falls after the 15th, full otherwise. No earlier months are billed."
                />

                <TextField
                  label="End date"
                  type="date"
                  optional
                  min={startDateInput || undefined}
                  value={endDateInput}
                  onChange={(e) => setEndDateInput(e.target.value)}
                  onClear={endDateInput ? () => setEndDateInput("") : undefined}
                  helperText="The last day you work for this client. That month bills half the retainer if it falls on or before the 15th, full otherwise. No later months are billed."
                />

                <LabeledSelect
                  label="Billing model"
                  value={billingModel}
                  items={BILLING_MODELS}
                  onValueChange={setBillingModel}
                />

                <LabeledSelect
                  label="Currency"
                  value={currency}
                  items={CURRENCIES}
                  onValueChange={setCurrency}
                />

                {showHourly ? (
                  <TextField
                    label={`Hourly rate (${currency})`}
                    inputMode="decimal"
                    value={hourlyRateInput}
                    onChange={(e) => setHourlyRateInput(e.target.value)}
                    placeholder="0.00"
                  />
                ) : null}

                {showRetainer ? (
                  <TextField
                    label={`Monthly retainer (${currency})`}
                    inputMode="decimal"
                    value={monthlyRetainerInput}
                    onChange={(e) => setMonthlyRetainerInput(e.target.value)}
                    placeholder="0.00"
                  />
                ) : null}

                {showIncludedHours ? (
                  <TextField
                    label="Hours included in retainer"
                    inputMode="decimal"
                    value={includedHoursInput}
                    onChange={(e) => setIncludedHoursInput(e.target.value)}
                    placeholder="0"
                    helperText="Hours beyond this are billed at the hourly rate."
                  />
                ) : null}
              </Stack>

              <Stack direction="column" gap="6">
                <div>
                  <Text
                    size="md"
                    weight="medium"
                    className={styles.sectionLabel}
                  >
                    Calendar matching
                  </Text>
                  <Separator orientation="horizontal" />
                </div>
                <TextField
                  label="Emails / domains"
                  value={emailsInput}
                  onChange={(e) => setEmailsInput(e.target.value)}
                  placeholder="anna@legora.com, legora.com"
                  helperText="Comma-separated. Meetings with these attendees count as this client's hours."
                />
                <TextField
                  label="Title aliases"
                  value={aliasesInput}
                  onChange={(e) => setAliasesInput(e.target.value)}
                  placeholder="Project Falcon"
                  helperText="Other names for this client to match in event titles."
                />
              </Stack>

              <Stack direction="column" gap="6">
                <div>
                  <Text
                    size="md"
                    weight="medium"
                    className={styles.sectionLabel}
                  >
                    Invoice details
                  </Text>
                  <Separator orientation="horizontal" />
                </div>

                <div className={styles.row2}>
                  <TextField
                    label="Contact person"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                  />
                  <TextField
                    label="Contact email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>

                <TextField
                  label="Legal / company name"
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  placeholder={name || "As printed on the invoice"}
                />

                <TextField
                  label="Address"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                />

                <div className={styles.rowPostal}>
                  <TextField
                    label="Postal code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                  />
                  <TextField
                    label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <TextField
                  label="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />

                <div className={styles.row2}>
                  <TextField
                    label="Org. number"
                    value={orgNumber}
                    onChange={(e) => setOrgNumber(e.target.value)}
                  />
                  <TextField
                    label="VAT number"
                    value={vatNumber}
                    onChange={(e) => setVatNumber(e.target.value)}
                  />
                </div>

                <LabeledSelect
                  label="VAT treatment"
                  value={vatTreatment}
                  items={VAT_TREATMENTS}
                  onValueChange={setVatTreatment}
                />

                <TextField
                  label="Payment terms (days)"
                  inputMode="numeric"
                  value={paymentTermsDaysInput}
                  onChange={(e) => setPaymentTermsDaysInput(e.target.value)}
                  placeholder="30"
                />
              </Stack>

              {error ? (
                <Text variant="danger" size="xs">
                  {error}
                </Text>
              ) : null}
            </Stack>
          </form>

          <Stack
            direction="row"
            justify="end"
            gap="2"
            style={{
              position: "sticky",
              bottom: 0,
              zIndex: 1,
              padding: "var(--sk-space-6) var(--sk-space-8)",
              background: "var(--sk-color-surface)",
              borderTop: "1px solid var(--sk-color-border-subtle)",
            }}
          >
            <Drawer.Close render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit" form="client-form" disabled={isSaving}>
              {isSaving ? "Saving…" : "Save"}
            </Button>
          </Stack>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
