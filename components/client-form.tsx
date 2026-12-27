"use client";

import { useState } from "react";
import { Check, NavArrowDown, Trash } from "iconoir-react";
import {
  Button,
  DateField,
  Icon,
  Select,
  Stack,
  Text,
  TextField,
} from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import { createClientRecord, fetchSiteIcon, updateClientRecord } from "@/app/actions";
import { dateToIso, isoToDate, todayIso } from "@/lib/dates";
import { ClientThumbnail } from "@/components/client-thumbnail";
import { FieldRow, PanelSection, SidePanel } from "@/components/side-panel";
import styles from "@/components/client-form.module.css";

type Client = Tables<"clients">;
type BillingModel = Client["billing_model"];
type VatTreatment = Client["vat_treatment"];

function minorToInput(minor: number | null): string {
  if (minor == null) return "";
  return (minor / 100).toFixed(2).replace(/\.00$/, "");
}

function titleFor(client: Client | null): string {
  if (!client) return "Add client";
  if (client.customer_number == null) return "Edit client";
  return `Client #${String(client.customer_number).padStart(3, "0")}`;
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
  { label: "GBP", value: "GBP" },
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
      <Text variant="muted" className={styles.fieldLabel}>{label}</Text>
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

  async function handleSave() {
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
    <SidePanel
      title={titleFor(client)}
      error={error}
      isSaving={isSaving}
      onClose={onClose}
      onSave={handleSave}
    >
      <PanelSection>
        <Stack direction="column" gap="2">
          <Stack direction="row" align="end" gap="2">
            <div className={styles.logo}>
              <ClientThumbnail id={client?.id ?? ""} name={name} logoUrl={logoUrl} />
            </div>
            <div className={styles.website}>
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
              aria-label="Fetch logo"
              onClick={handleFetchLogo}
              disabled={isFetchingLogo || !websiteInput.trim()}
            >
              {isFetchingLogo ? (
                "Fetching…"
              ) : (
                <span>
                  Fetch<span className={styles.wideOnly}> logo</span>
                </span>
              )}
            </Button>
            {logoUrl ? (
              <Button
                icon
                label="Delete logo"
                type="button"
                variant="ghost"
                disabled={isFetchingLogo}
                onClick={() => setLogoUrl(null)}
              >
                <Trash />
              </Button>
            ) : null}
          </Stack>
          {logoError ? (
            <Text variant="danger" size="sm" role="alert">
              {logoError}
            </Text>
          ) : null}
        </Stack>

        <TextField
          label="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <FieldRow>
          <DateField
            label="Start date"
            required
            locale="en-GB"
            weekStartsOn={1}
            value={startDateInput ? isoToDate(startDateInput) : null}
            onValueChange={(date) => setStartDateInput(date ? dateToIso(date) : "")}
            infoText="If they start after the 15th, you bill half the retainer that month."
          />
          <DateField
            label="End date"
            optional
            locale="en-GB"
            weekStartsOn={1}
            min={startDateInput ? isoToDate(startDateInput) : undefined}
            value={endDateInput ? isoToDate(endDateInput) : null}
            onValueChange={(date) => setEndDateInput(date ? dateToIso(date) : "")}
            infoText="The last day you work for them. If it’s the 15th or earlier, you bill half the retainer that month."
          />
        </FieldRow>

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
            infoText="Hours beyond this are billed at the hourly rate."
          />
        ) : null}
      </PanelSection>

      <PanelSection title="Calendar matching">
        <TextField
          label="Emails / domains"
          value={emailsInput}
          onChange={(e) => setEmailsInput(e.target.value)}
          placeholder="anna@legora.com, legora.com"
          infoText="Calls with these people count as hours for this client. Put a comma between them."
        />
        <TextField
          label="Title aliases"
          value={aliasesInput}
          onChange={(e) => setAliasesInput(e.target.value)}
          placeholder="Project Falcon"
          infoText="Other names this client goes by in the titles of your calls."
        />
      </PanelSection>

      <PanelSection title="Invoice details">
        <FieldRow>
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
        </FieldRow>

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

        <FieldRow columns="postal">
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
        </FieldRow>

        <TextField
          label="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <FieldRow>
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
        </FieldRow>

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
      </PanelSection>
    </SidePanel>
  );
}
