export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      calendar_events: {
        Row: {
          client_id: string | null
          created_at: string
          event_uid: string
          excluded: boolean
          hours: number
          hours_edited: boolean
          id: string
          matched_by: string | null
          occurrence_end: string
          occurrence_start: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id?: string | null
          created_at?: string
          event_uid: string
          excluded?: boolean
          hours: number
          hours_edited?: boolean
          id?: string
          matched_by?: string | null
          occurrence_end: string
          occurrence_start: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          event_uid?: string
          excluded?: boolean
          hours?: number
          hours_edited?: boolean
          id?: string
          matched_by?: string | null
          occurrence_end?: string
          occurrence_start?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_settings: {
        Row: {
          created_at: string
          ics_url: string
          last_error: string | null
          last_error_at: string | null
          last_synced_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          ics_url: string
          last_error?: string | null
          last_error_at?: string | null
          last_synced_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          ics_url?: string
          last_error?: string | null
          last_error_at?: string | null
          last_synced_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      clients: {
        Row: {
          address_line1: string | null
          aliases: string[]
          billing_model: Database["public"]["Enums"]["client_billing_model"]
          city: string | null
          contact_email: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          customer_number: number | null
          end_date: string | null
          emails: string[]
          hourly_rate_minor: number | null
          id: string
          included_hours: number | null
          is_active: boolean
          legal_name: string | null
          logo_url: string | null
          monthly_retainer_minor: number | null
          name: string
          org_number: string | null
          payment_terms_days: number
          postal_code: string | null
          start_date: string
          updated_at: string
          user_id: string
          vat_number: string | null
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Insert: {
          address_line1?: string | null
          aliases?: string[]
          billing_model: Database["public"]["Enums"]["client_billing_model"]
          city?: string | null
          contact_email?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number?: number | null
          end_date?: string | null
          emails?: string[]
          hourly_rate_minor?: number | null
          id?: string
          included_hours?: number | null
          is_active?: boolean
          legal_name?: string | null
          logo_url?: string | null
          monthly_retainer_minor?: number | null
          name: string
          org_number?: string | null
          payment_terms_days?: number
          postal_code?: string | null
          start_date?: string
          updated_at?: string
          user_id?: string
          vat_number?: string | null
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Update: {
          address_line1?: string | null
          aliases?: string[]
          billing_model?: Database["public"]["Enums"]["client_billing_model"]
          city?: string | null
          contact_email?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number?: number | null
          end_date?: string | null
          emails?: string[]
          hourly_rate_minor?: number | null
          id?: string
          included_hours?: number | null
          is_active?: boolean
          legal_name?: string | null
          logo_url?: string | null
          monthly_retainer_minor?: number | null
          name?: string
          org_number?: string | null
          payment_terms_days?: number
          postal_code?: string | null
          start_date?: string
          updated_at?: string
          user_id?: string
          vat_number?: string | null
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Relationships: []
      }
      company_details: {
        Row: {
          address_line1: string
          bankgiro: string | null
          bic: string | null
          city: string
          country: string
          created_at: string
          email: string | null
          iban: string | null
          legal_name: string
          org_number: string
          phone: string | null
          postal_code: string
          updated_at: string
          user_id: string
          vat_number: string
        }
        Insert: {
          address_line1: string
          bankgiro?: string | null
          bic?: string | null
          city: string
          country: string
          created_at?: string
          email?: string | null
          iban?: string | null
          legal_name: string
          org_number: string
          phone?: string | null
          postal_code: string
          updated_at?: string
          user_id?: string
          vat_number: string
        }
        Update: {
          address_line1?: string
          bankgiro?: string | null
          bic?: string | null
          city?: string
          country?: string
          created_at?: string
          email?: string | null
          iban?: string | null
          legal_name?: string
          org_number?: string
          phone?: string | null
          postal_code?: string
          updated_at?: string
          user_id?: string
          vat_number?: string
        }
        Relationships: []
      }
      invoices: {
        Row: {
          buyer: Json
          client_id: string
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          due_date: string
          id: string
          invoice_number: number
          issue_date: string
          lines: Json
          payment_terms_days: number
          period_month: number
          period_year: number
          subtotal_minor: number
          total_minor: number
          user_id: string
          vat_minor: number
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Insert: {
          buyer: Json
          client_id: string
          created_at?: string
          currency: Database["public"]["Enums"]["currency_code"]
          due_date: string
          id?: string
          invoice_number: number
          issue_date: string
          lines: Json
          payment_terms_days: number
          period_month: number
          period_year: number
          subtotal_minor: number
          total_minor: number
          user_id?: string
          vat_minor: number
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Update: {
          buyer?: Json
          client_id?: string
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          due_date?: string
          id?: string
          invoice_number?: number
          issue_date?: string
          lines?: Json
          payment_terms_days?: number
          period_month?: number
          period_year?: number
          subtotal_minor?: number
          total_minor?: number
          user_id?: string
          vat_minor?: number
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_fkey1"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_clients: {
        Row: {
          address_line1: string | null
          archived_at: string | null
          billing_emails: string[]
          billing_model: Database["public"]["Enums"]["billing_model"]
          city: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          customer_number: number
          hourly_rate_minor: number | null
          id: string
          included_minutes: number | null
          is_active: boolean
          legal_name: string
          name: string
          org_number: string | null
          payment_terms_days: number
          postal_code: string | null
          retainer_fee_minor: number | null
          updated_at: string
          user_id: string
          vat_number: string | null
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Insert: {
          address_line1?: string | null
          archived_at?: string | null
          billing_emails: string[]
          billing_model: Database["public"]["Enums"]["billing_model"]
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number: number
          hourly_rate_minor?: number | null
          id?: string
          included_minutes?: number | null
          is_active?: boolean
          legal_name: string
          name: string
          org_number?: string | null
          payment_terms_days?: number
          postal_code?: string | null
          retainer_fee_minor?: number | null
          updated_at?: string
          user_id: string
          vat_number?: string | null
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Update: {
          address_line1?: string | null
          archived_at?: string | null
          billing_emails?: string[]
          billing_model?: Database["public"]["Enums"]["billing_model"]
          city?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number?: number
          hourly_rate_minor?: number | null
          id?: string
          included_minutes?: number | null
          is_active?: boolean
          legal_name?: string
          name?: string
          org_number?: string | null
          payment_terms_days?: number
          postal_code?: string | null
          retainer_fee_minor?: number | null
          updated_at?: string
          user_id?: string
          vat_number?: string | null
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Relationships: []
      }
      legacy_company_settings: {
        Row: {
          address_line1: string
          bankgiro: string
          bic: string
          city: string
          country: string
          created_at: string
          customer_number_next: number
          default_payment_terms_days: number
          display_name: string
          email: string
          from_email: string | null
          godkand_for_fskatt: boolean
          iban: string
          id: string
          invoice_number_next: number
          legal_name: string
          logo_path: string | null
          org_number: string
          phone: string
          postal_code: string
          timezone: string
          updated_at: string
          user_id: string
          vat_number: string
        }
        Insert: {
          address_line1?: string
          bankgiro?: string
          bic?: string
          city?: string
          country?: string
          created_at?: string
          customer_number_next?: number
          default_payment_terms_days?: number
          display_name?: string
          email?: string
          from_email?: string | null
          godkand_for_fskatt?: boolean
          iban?: string
          id?: string
          invoice_number_next?: number
          legal_name?: string
          logo_path?: string | null
          org_number?: string
          phone?: string
          postal_code?: string
          timezone?: string
          updated_at?: string
          user_id: string
          vat_number?: string
        }
        Update: {
          address_line1?: string
          bankgiro?: string
          bic?: string
          city?: string
          country?: string
          created_at?: string
          customer_number_next?: number
          default_payment_terms_days?: number
          display_name?: string
          email?: string
          from_email?: string | null
          godkand_for_fskatt?: boolean
          iban?: string
          id?: string
          invoice_number_next?: number
          legal_name?: string
          logo_path?: string | null
          org_number?: string
          phone?: string
          postal_code?: string
          timezone?: string
          updated_at?: string
          user_id?: string
          vat_number?: string
        }
        Relationships: []
      }
      legacy_invoice_line_items: {
        Row: {
          amount_minor: number
          created_at: string
          description: string
          entry_date: string | null
          id: string
          invoice_id: string
          kind: Database["public"]["Enums"]["line_item_kind"]
          quantity_minutes: number | null
          sort_order: number
          time_entry_id: string | null
          unit_rate_minor: number | null
        }
        Insert: {
          amount_minor: number
          created_at?: string
          description: string
          entry_date?: string | null
          id?: string
          invoice_id: string
          kind: Database["public"]["Enums"]["line_item_kind"]
          quantity_minutes?: number | null
          sort_order?: number
          time_entry_id?: string | null
          unit_rate_minor?: number | null
        }
        Update: {
          amount_minor?: number
          created_at?: string
          description?: string
          entry_date?: string | null
          id?: string
          invoice_id?: string
          kind?: Database["public"]["Enums"]["line_item_kind"]
          quantity_minutes?: number | null
          sort_order?: number
          time_entry_id?: string | null
          unit_rate_minor?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_line_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "legacy_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_line_items_time_entry_id_fkey"
            columns: ["time_entry_id"]
            isOneToOne: false
            referencedRelation: "legacy_time_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_invoice_sends: {
        Row: {
          body: string
          created_at: string
          error: string | null
          id: string
          invoice_id: string
          pdf_path: string | null
          resend_message_id: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["send_status"]
          subject: string
          to_emails: string[]
        }
        Insert: {
          body: string
          created_at?: string
          error?: string | null
          id?: string
          invoice_id: string
          pdf_path?: string | null
          resend_message_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["send_status"]
          subject: string
          to_emails: string[]
        }
        Update: {
          body?: string
          created_at?: string
          error?: string | null
          id?: string
          invoice_id?: string
          pdf_path?: string | null
          resend_message_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["send_status"]
          subject?: string
          to_emails?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "invoice_sends_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "legacy_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_invoices: {
        Row: {
          approved_at: string | null
          buyer: Json
          client_id: string
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          due_date: string | null
          id: string
          invoice_number: number | null
          issue_date: string | null
          notes: string | null
          paid_at: string | null
          period_month: number
          period_year: number
          seller: Json
          sent_at: string | null
          service_period_end: string
          service_period_start: string
          status: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor: number
          total_minor: number
          updated_at: string
          user_id: string
          vat_bps: number
          vat_minor: number
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Insert: {
          approved_at?: string | null
          buyer?: Json
          client_id: string
          created_at?: string
          currency: Database["public"]["Enums"]["currency_code"]
          due_date?: string | null
          id?: string
          invoice_number?: number | null
          issue_date?: string | null
          notes?: string | null
          paid_at?: string | null
          period_month: number
          period_year: number
          seller?: Json
          sent_at?: string | null
          service_period_end: string
          service_period_start: string
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor?: number
          total_minor?: number
          updated_at?: string
          user_id: string
          vat_bps: number
          vat_minor?: number
          vat_treatment: Database["public"]["Enums"]["vat_treatment"]
        }
        Update: {
          approved_at?: string | null
          buyer?: Json
          client_id?: string
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          due_date?: string | null
          id?: string
          invoice_number?: number | null
          issue_date?: string | null
          notes?: string | null
          paid_at?: string | null
          period_month?: number
          period_year?: number
          seller?: Json
          sent_at?: string | null
          service_period_end?: string
          service_period_start?: string
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor?: number
          total_minor?: number
          updated_at?: string
          user_id?: string
          vat_bps?: number
          vat_minor?: number
          vat_treatment?: Database["public"]["Enums"]["vat_treatment"]
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "legacy_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_time_entries: {
        Row: {
          client_id: string
          created_at: string
          description: string
          entry_date: string
          id: string
          invoice_id: string | null
          minutes: number
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id: string
          created_at?: string
          description: string
          entry_date: string
          id?: string
          invoice_id?: string | null
          minutes: number
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          description?: string
          entry_date?: string
          id?: string
          invoice_id?: string | null
          minutes?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "legacy_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "legacy_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          client_id: string
          created_at: string
          entry_date: string
          hours: number
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          client_id: string
          created_at?: string
          entry_date: string
          hours: number
          id?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          entry_date?: string
          hours?: number
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_client_id_fkey1"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      next_customer_number: { Args: never; Returns: number }
      next_invoice_number: { Args: never; Returns: number }
      next_time_tracker_invoice_number: { Args: never; Returns: number }
    }
    Enums: {
      billing_model: "hourly" | "retainer" | "retainer_hours"
      client_billing_model: "hourly" | "retainer" | "retainer_plus_hours"
      currency_code: "SEK" | "EUR" | "USD" | "GBP"
      invoice_status: "draft" | "approved" | "sent" | "paid"
      line_item_kind: "retainer" | "hours" | "custom"
      send_status: "queued" | "sent" | "failed"
      vat_treatment: "se_25" | "eu_reverse" | "export"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      billing_model: ["hourly", "retainer", "retainer_hours"],
      client_billing_model: ["hourly", "retainer", "retainer_plus_hours"],
      currency_code: ["SEK", "EUR", "USD", "GBP"],
      invoice_status: ["draft", "approved", "sent", "paid"],
      line_item_kind: ["retainer", "hours", "custom"],
      send_status: ["queued", "sent", "failed"],
      vat_treatment: ["se_25", "eu_reverse", "export"],
    },
  },
} as const
