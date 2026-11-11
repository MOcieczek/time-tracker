"use client";

import { useEffect, useRef, useState } from "react";
import type { Tables } from "@/lib/database.types";
import { createClientRecord, updateClientRecord } from "@/app/actions";
import { todayIso } from "@/lib/dates";

type Client = Tables<"clients">;
type BillingModel = Client["billing_model"];
type VatTreatment = Client["vat_treatment"];

function minorToInput(minor: number | null): string {
  if (minor == null) return "";
  return (minor / 100).toFixed(2).replace(/\.00$/, "");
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(client?.name ?? "");
  const [startDateInput, setStartDateInput] = useState(
    client?.start_date && client.start_date !== "2000-01-01"
      ? client.start_date
      : todayIso(),
  );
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
  const [isActive, setIsActive] = useState(client?.is_active ?? true);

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
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const showHourly = billingModel === "hourly" || billingModel === "retainer_plus_hours";
  const showRetainer = billingModel === "retainer" || billingModel === "retainer_plus_hours";
  const showIncludedHours = billingModel === "retainer_plus_hours";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSaving(true);
    const input = {
      id: client?.id,
      name,
      startDateInput,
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

  const inputClass =
    "h-10 rounded-xl border border-line bg-bg px-3 text-sm outline-none focus:border-accent";
  const labelClass = "flex flex-col gap-1.5";
  const captionClass = "text-xs text-muted";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={onClose}
      className="m-auto max-h-[85vh] w-[min(480px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-line bg-surface p-5 backdrop:bg-black/30"
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
        <h3 className="text-sm font-medium">
          {client ? "Edit client" : "Add client"}
          {client?.customer_number != null ? (
            <span className="ml-2 font-normal text-muted">
              Customer #{String(client.customer_number).padStart(3, "0")}
            </span>
          ) : null}
        </h3>

        <label className={labelClass}>
          <span className={captionClass}>Name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          <span className={captionClass}>Start date</span>
          <input
            type="date"
            required
            value={startDateInput}
            onChange={(e) => setStartDateInput(e.target.value)}
            className={inputClass}
          />
          <span className={captionClass}>
            A month this client starts mid-way through bills half the
            retainer if it falls after the 15th, full otherwise. No earlier
            months are billed.
          </span>
        </label>

        <label className={labelClass}>
          <span className={captionClass}>Billing model</span>
          <select
            value={billingModel}
            onChange={(e) => setBillingModel(e.target.value as BillingModel)}
            className={inputClass}
          >
            <option value="hourly">Hourly</option>
            <option value="retainer">Retainer</option>
            <option value="retainer_plus_hours">Retainer + hours</option>
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className={labelClass}>
            <span className={captionClass}>Currency</span>
            <select
              value={currency}
              onChange={(e) =>
                setCurrency(e.target.value as Client["currency"])
              }
              className={inputClass}
            >
              <option value="SEK">SEK</option>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </label>

          <label className="flex items-center gap-2 pt-6">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-line accent-[var(--accent)]"
            />
            <span className="text-sm">Active</span>
          </label>
        </div>

        {showHourly ? (
          <label className={labelClass}>
            <span className={captionClass}>Hourly rate ({currency})</span>
            <input
              inputMode="decimal"
              value={hourlyRateInput}
              onChange={(e) => setHourlyRateInput(e.target.value)}
              placeholder="0.00"
              className={inputClass}
            />
          </label>
        ) : null}

        {showRetainer ? (
          <label className={labelClass}>
            <span className={captionClass}>Monthly retainer ({currency})</span>
            <input
              inputMode="decimal"
              value={monthlyRetainerInput}
              onChange={(e) => setMonthlyRetainerInput(e.target.value)}
              placeholder="0.00"
              className={inputClass}
            />
          </label>
        ) : null}

        {showIncludedHours ? (
          <label className={labelClass}>
            <span className={captionClass}>Hours included in retainer</span>
            <input
              inputMode="decimal"
              value={includedHoursInput}
              onChange={(e) => setIncludedHoursInput(e.target.value)}
              placeholder="0"
              className={inputClass}
            />
            <span className={captionClass}>
              Hours beyond this are billed at the hourly rate.
            </span>
          </label>
        ) : null}

        <div className="mt-1 border-t border-line pt-3.5">
          <h4 className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">
            Calendar matching
          </h4>
          <div className="flex flex-col gap-3.5">
            <label className={labelClass}>
              <span className={captionClass}>Emails / domains</span>
              <input
                value={emailsInput}
                onChange={(e) => setEmailsInput(e.target.value)}
                placeholder="anna@legora.com, legora.com"
                className={inputClass}
              />
              <span className={captionClass}>
                Comma-separated. Meetings with these attendees count as this
                client&apos;s hours.
              </span>
            </label>
            <label className={labelClass}>
              <span className={captionClass}>Title aliases</span>
              <input
                value={aliasesInput}
                onChange={(e) => setAliasesInput(e.target.value)}
                placeholder="Project Falcon"
                className={inputClass}
              />
              <span className={captionClass}>
                Other names for this client to match in event titles.
              </span>
            </label>
          </div>
        </div>

        <div className="mt-1 border-t border-line pt-3.5">
          <h4 className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">
            Invoice details
          </h4>

          <div className="flex flex-col gap-3.5">
            <div className="grid grid-cols-2 gap-3">
              <label className={labelClass}>
                <span className={captionClass}>Contact person</span>
                <input
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                <span className={captionClass}>Contact email</span>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className={labelClass}>
              <span className={captionClass}>Legal / company name</span>
              <input
                value={legalName}
                onChange={(e) => setLegalName(e.target.value)}
                placeholder={name || "As printed on the invoice"}
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              <span className={captionClass}>Address</span>
              <input
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="grid grid-cols-[1fr_2fr] gap-3">
              <label className={labelClass}>
                <span className={captionClass}>Postal code</span>
                <input
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                <span className={captionClass}>City</span>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className={labelClass}>
              <span className={captionClass}>Country</span>
              <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className={labelClass}>
                <span className={captionClass}>Org. number</span>
                <input
                  value={orgNumber}
                  onChange={(e) => setOrgNumber(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                <span className={captionClass}>VAT number</span>
                <input
                  value={vatNumber}
                  onChange={(e) => setVatNumber(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <label className={labelClass}>
              <span className={captionClass}>VAT treatment</span>
              <select
                value={vatTreatment}
                onChange={(e) =>
                  setVatTreatment(e.target.value as VatTreatment)
                }
                className={inputClass}
              >
                <option value="se_25">Swedish, 25% VAT</option>
                <option value="eu_reverse">EU reverse charge, no VAT</option>
                <option value="export">Export outside EU, no VAT</option>
              </select>
            </label>

            <label className={labelClass}>
              <span className={captionClass}>Payment terms (days)</span>
              <input
                inputMode="numeric"
                value={paymentTermsDaysInput}
                onChange={(e) => setPaymentTermsDaysInput(e.target.value)}
                placeholder="30"
                className={inputClass}
              />
            </label>
          </div>
        </div>

        {error ? <p className="text-xs text-danger">{error}</p> : null}

        <div className="mt-1 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="h-10 rounded-full px-4 text-sm text-muted hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="h-10 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink disabled:opacity-50"
          >
            {isSaving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
