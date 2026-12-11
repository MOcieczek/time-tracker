"use client";

import { useState } from "react";
import { TextField } from "@skeptic-ds/ui";
import type { Tables } from "@/lib/database.types";
import { saveCompany, type CompanyFormInput } from "@/app/actions";
import { FieldRow, PanelSection, SidePanel } from "@/components/side-panel";

type Company = Tables<"company_details">;

/** The user's own company, as printed on their invoices. */
export function CompanyForm({
  company,
  onClose,
  onSaved,
}: {
  company: Company | null;
  onClose: () => void;
  onSaved: (company: Company) => void;
}) {
  const [input, setInput] = useState<CompanyFormInput>({
    legalName: company?.legal_name ?? "",
    addressLine1: company?.address_line1 ?? "",
    postalCode: company?.postal_code ?? "",
    city: company?.city ?? "",
    country: company?.country ?? "",
    orgNumber: company?.org_number ?? "",
    vatNumber: company?.vat_number ?? "",
    email: company?.email ?? "",
    phone: company?.phone ?? "",
    iban: company?.iban ?? "",
    bic: company?.bic ?? "",
    bankgiro: company?.bankgiro ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const bind = (key: keyof CompanyFormInput) => ({
    value: input[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setInput((current) => ({ ...current, [key]: value }));
    },
  });

  async function handleSave() {
    setError(null);
    setIsSaving(true);
    const result = await saveCompany(input).catch(() => null);
    setIsSaving(false);
    if (!result?.ok) {
      setError(result?.error ?? "Couldn't save your company details. Try again.");
      return;
    }
    onSaved(result.data);
  }

  return (
    <SidePanel
      title="Company"
      error={error}
      isSaving={isSaving}
      onClose={onClose}
      onSave={handleSave}
    >
      <PanelSection>
        <TextField
          label="Company name"
          required
          infoText="These details are on the invoices you create from now on."
          {...bind("legalName")}
        />
        <TextField label="Address" required {...bind("addressLine1")} />
        <FieldRow columns="postal">
          <TextField label="Postal code" required {...bind("postalCode")} />
          <TextField label="City" required {...bind("city")} />
        </FieldRow>
        <TextField label="Country" required {...bind("country")} />
        <FieldRow>
          <TextField label="Org. number" required {...bind("orgNumber")} />
          <TextField label="VAT number" required {...bind("vatNumber")} />
        </FieldRow>
        <TextField label="Email" type="email" {...bind("email")} />
        <TextField label="Phone" type="tel" {...bind("phone")} />
      </PanelSection>

      <PanelSection title="Payment details">
        <TextField label="IBAN" {...bind("iban")} />
        <FieldRow>
          <TextField label="BIC" {...bind("bic")} />
          <TextField label="Bankgiro" {...bind("bankgiro")} />
        </FieldRow>
      </PanelSection>
    </SidePanel>
  );
}
