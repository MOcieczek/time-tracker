import type { VercelConfig } from "@vercel/config/v1";

export const config: VercelConfig = {
  crons: [{ path: "/api/cron/calendar-sync", schedule: "0 5 * * *" }],
};
