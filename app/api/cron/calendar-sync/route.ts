import { NextResponse } from "next/server";
import { runCalendarSync } from "@/lib/calendar-sync/run-sync";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const summary = await runCalendarSync();
  return NextResponse.json(summary ?? { skipped: "No calendar is connected." });
}
