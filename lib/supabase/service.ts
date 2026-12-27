import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

/**
 * Service-role client for unattended server-side work (cron, pre-invoice sync)
 * that has no logged-in session/cookies to authenticate with. Bypasses RLS —
 * never import this into client components or expose its key to the browser.
 */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }
  return createSupabaseClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/** Resolves the single app user (there's only ever one). */
export async function getSingleUser(
  supabase: ReturnType<typeof createServiceClient>,
): Promise<{ id: string; email: string }> {
  const allowedEmail = process.env.ALLOWED_EMAIL;
  if (!allowedEmail) throw new Error("ALLOWED_EMAIL is not set");

  const { data, error } = await supabase.auth.admin.listUsers();
  if (error) throw error;
  const user = data.users.find(
    (u) => u.email?.toLowerCase() === allowedEmail.toLowerCase(),
  );
  if (!user) throw new Error(`No auth user found for ${allowedEmail}`);
  return { id: user.id, email: user.email ?? allowedEmail };
}
