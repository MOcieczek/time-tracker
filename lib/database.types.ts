export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      clients: {
        Row: {
          address_line1: string | null
          billing_model: Database["public"]["Enums"]["client_billing_model"]
          city: string | null
          contact_email: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          currency: Database["public"]["Enums"]["currency_code"]
          customer_number: number | null
          hourly_rate_minor: number | null
          id: string
          included_hours: number | null
          is_active: boolean
          legal_name: string | null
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
          billing_model: Database["public"]["Enums"]["client_billing_model"]
          city?: string | null
          contact_email?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number?: number | null
          hourly_rate_minor?: number | null
          id?: string
          included_hours?: number | null
          is_active?: boolean
          legal_name?: string | null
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
          billing_model?: Database["public"]["Enums"]["client_billing_model"]
          city?: string | null
          contact_email?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          currency?: Database["public"]["Enums"]["currency_code"]
          customer_number?: number | null
          hourly_rate_minor?: number | null
          id?: string
          included_hours?: number | null
          is_active?: boolean
          legal_name?: string | null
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
      next_time_tracker_invoice_number: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
    }
    Enums: {
      client_billing_model: "hourly" | "retainer" | "retainer_plus_hours"
      currency_code: "SEK" | "EUR" | "USD"
      vat_treatment: "se_25" | "eu_reverse" | "export"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database["public"]

export type Tables<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Row"]

export type TablesInsert<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Insert"]

export type TablesUpdate<
  TableName extends keyof DefaultSchema["Tables"],
> = DefaultSchema["Tables"][TableName]["Update"]

export type Enums<
  EnumName extends keyof DefaultSchema["Enums"],
> = DefaultSchema["Enums"][EnumName]

export const Constants = {
  public: {
    Enums: {
      client_billing_model: ["hourly", "retainer", "retainer_plus_hours"],
      currency_code: ["SEK", "EUR", "USD"],
      vat_treatment: ["se_25", "eu_reverse", "export"],
    },
  },
} as const
