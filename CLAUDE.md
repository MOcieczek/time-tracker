## Auth

Single-user app, locked to one account via `ALLOWED_EMAIL` (set in `.env.local` / Vercel project env vars).

Two sign-in methods on `/login`, both landing on the shared `/auth/callback` route which calls `exchangeCodeForSession`:

- **Email magic link** — `supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } })`. `shouldCreateUser: false` means only the one pre-existing `auth.users` row can request a link.
- **Google OAuth (PKCE)** — `supabase.auth.signInWithOAuth({ provider: "google" })`. OAuth always provisions a new Supabase user on first login for *any* Google account, so this path is not restricted by `shouldCreateUser`.

Because of that, `ALLOWED_EMAIL` is enforced centrally in `lib/supabase/proxy.ts` (runs on every request): if a session's `user.email` doesn't match `ALLOWED_EMAIL`, the middleware signs them out and redirects to `/login?error=unauthorized`. This covers both sign-in methods uniformly.

`app/auth/callback/route.ts` also redirects to `/login?error=oauth` if Google's OAuth flow fails or is cancelled (Supabase appends `error`/`error_description` to the callback URL in that case).

### Provider setup required (one-time, in each dashboard)

- **Supabase** → Authentication → Providers → enable Google, with the Client ID/Secret from Google Cloud.
- **Supabase** → Authentication → URL Configuration → Redirect URLs: add
  - `http://localhost:3000/auth/callback`
  - `https://<production-domain>/auth/callback`
- **Google Cloud Console** → APIs & Services → Credentials → OAuth 2.0 Client → Authorized redirect URIs: add only Supabase's own callback (Google never redirects to our app directly):
  - `https://<project-ref>.supabase.co/auth/v1/callback`

## Calendar sync

Meeting hours from the user's Google Calendar count toward client hours automatically, without touching manual time entry.

- **Source**: Google Calendar's private ICS feed URL (the "secret address" under calendar settings), not OAuth. Fetched server-side only, via `GOOGLE_CALENDAR_ICS_URL` (never exposed to the client or logged). `MY_EMAILS` lists the user's own addresses, excluded from attendee matching. `SUPABASE_SERVICE_ROLE_KEY` lets sync run with no logged-in session (cron, pre-invoice); the single user's id is resolved via `ALLOWED_EMAIL`. `CRON_SECRET` authorizes Vercel's own scheduled requests to the sync route.
- **Matching order**, tried per occurrence:
  1. **Email** — an attendee or organizer address exactly matches a client's `emails` entry, or its domain matches a bare-domain entry (generic providers like gmail.com/outlook.com are skipped for domain matching; exact emails still count).
  2. **Title** — the client's name or an `aliases` entry appears as a whole-word match in the event title.
  3. More than one client matches either way → left unassigned ("ambiguous") for manual picking, never guessed.
  - A client whose `end_date` is before the meeting's day is left out of matching.
- **Skipped entirely** (not stored): all-day events, cancelled events, events the user declined, and events matching no client.
- **Manual overrides stick across resync**: once a user assigns a client to an event (`matched_by = 'manual'`) or edits its hours (`hours_edited = true`), sync never overwrites that field again. `excluded = true` ("not this client") hides an event from the UI and protects it from being re-matched or deleted on resync.
- **Scheduling**: a daily Vercel Cron job (`vercel.ts`, Hobby plan caps cron at once/day) plus an automatic resync at the start of every `generateMonthInvoices` call — there's no manual "Sync" button, so invoices always reflect the latest calendar hours regardless of when the cron last ran.
- **Calendar hours never enter `time_entries`.** They're stored separately in `calendar_events` and added to manual hours only at read/billing time (`sumCalendarHours` in `lib/billing.ts`), with overlapping occurrences for the same client merged to clock time once.
