import { createClient } from "@/lib/supabase/server";
import {
  getCalendarStatus,
  getClients,
  getCompany,
  getMonthEntries,
  getMonthCalendarEvents,
} from "@/app/actions";
import { currentYearMonth, formatYearMonth } from "@/lib/dates";
import { Dashboard } from "@/components/dashboard";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { year, month } = currentYearMonth();
  const [clients, company, calendarStatus, entries, calendarEvents] = await Promise.all([
    getClients(),
    getCompany(),
    getCalendarStatus(),
    getMonthEntries(year, month),
    getMonthCalendarEvents(year, month),
  ]);

  return (
    <Dashboard
      account={{
        email: user.email ?? "",
        name: user.user_metadata.full_name ?? "",
        imageUrl: user.user_metadata.avatar_url ?? null,
      }}
      initialCompany={company}
      initialCalendarStatus={calendarStatus}
      initialClients={clients}
      initialYear={year}
      initialMonth={month}
      initialEntries={{ [formatYearMonth(year, month)]: entries }}
      initialCalendarEvents={{ [formatYearMonth(year, month)]: calendarEvents }}
    />
  );
}
