## Auth

Single-user app, locked to one account via `ALLOWED_EMAIL` (set in `.env.local` / Vercel project env vars).

Two sign-in methods on `/login`, both landing on the shared `/auth/callback` route which calls `exchangeCodeForSession`:

- **Email magic link** — `supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } })`. `shouldCreateUser: false` means only the one pre-existing `auth.users` row can request a link.
- **Google OAuth (PKCE)** — `supabase.auth.signInWithOAuth({ provider: "google" })`. OAuth always provisions a new Supabase user on first login for *any* Google account, so this path is not restricted by `shouldCreateUser`.

Because of that, `ALLOWED_EMAIL` is enforced centrally in `lib/supabase/proxy.ts` (runs on every request): if a session's `user.email` doesn't match `ALLOWED_EMAIL`, the middleware signs them out and redirects to `/login?error=unauthorized`. This covers both sign-in methods uniformly.

`app/auth/callback/route.ts` also redirects to `/login?error=oauth` if Google's OAuth flow fails or is cancelled (Supabase appends `error`/`error_description` to the callback URL in that case). An old or used email link comes back the same way with an `error_code` starting with `otp_`; that one goes to `/login?error=auth`.

The login form never says whether an address has an account: after asking for a link it always shows "Check your email". Email links only work in the browser they were asked from, because of PKCE.

### Provider setup required (one-time, in each dashboard)

- **Supabase** → Authentication → Providers → enable Google, with the Client ID/Secret from Google Cloud.
- **Supabase** → Authentication → URL Configuration → Redirect URLs: add
  - `http://localhost:3000/auth/callback`
  - `https://<production-domain>/auth/callback`
- **Google Cloud Console** → APIs & Services → Credentials → OAuth 2.0 Client → Authorized redirect URIs: add only Supabase's own callback (Google never redirects to our app directly):
  - `https://<project-ref>.supabase.co/auth/v1/callback`

## Main page

Everything is on one page, `components/dashboard.tsx`: the month's totals, then a card per client with hours for the chosen day. One date button at the top picks the day, and the month's totals follow it.

- **Hours save by themselves** (`components/use-autosave.ts`): shortly after they stop changing, each client and day on its own. A failed save goes back to the last saved hours and says so.
- **Invoices** are created from a dialog that shows the amounts first, because creating one assigns its invoice number for good. `generateMonthInvoices` only touches the clients it's given.
- **Clients**, past ones included, are in the Clients menu at the top right. The avatar next to it opens Company and Log out.
- **Company details** (`company_details`, one row per user) are printed on the invoices. Without a row, creating invoices stops with a message. The logo on the PDF and "Skeptic" in its file name are fixed in the code.
- **Wording**: always "client" in what people read, never "customer". The database column is still `customer_number`.
- **Panels** (`components/side-panel.tsx`) are shared by the client and company forms. Help for a field goes in its `infoText` (an info icon), not under the field.
- **Loading** uses skeletons in the shape of the page: `app/(main)/loading.tsx` when opening the app, and the same pieces in the cards when the month changes. The `(main)` folder keeps that loading page away from `/login`.
- **Skeptic DS** is copied into `vendor/skeptic-ds` (built `dist`, styles and tokens), so Vercel can build without the design system's repo. To update it, copy those folders again, but keep the `package.json` files here: the originals use `workspace:` links that npm can't install.

## Calendar sync

Meeting hours from the user's Google Calendar count toward client hours automatically, without touching manual time entry.

- **Source**: Google Calendar's private ICS feed URL (the "secret address" under calendar settings), not OAuth. Fetched server-side only, via `GOOGLE_CALENDAR_ICS_URL` (never exposed to the client or logged). `MY_EMAILS` lists the user's own addresses, excluded from attendee matching. `SUPABASE_SERVICE_ROLE_KEY` lets sync run with no logged-in session (cron, pre-invoice); the single user's id is resolved via `ALLOWED_EMAIL`. `CRON_SECRET` authorizes Vercel's own scheduled requests to the sync route.
- **Matching order**, tried per occurrence:
  1. **Email** — an attendee or organizer address exactly matches a client's `emails` entry, or its domain matches a bare-domain entry (generic providers like gmail.com/outlook.com are skipped for domain matching; exact emails still count).
  2. **Title** — the client's name or an `aliases` entry appears as a whole-word match in the event title.
  3. More than one client matches either way → left unassigned ("ambiguous"), never guessed. The app doesn't show these, and they don't count.
  - A client whose `end_date` is before the meeting's day is left out of matching.
- **Skipped entirely** (not stored): all-day events, cancelled events, events the user declined, and events matching no client.
- **Manual overrides stick across resync**: sync never overwrites the client of an event with `matched_by = 'manual'` or the hours of one with `hours_edited = true`. `excluded = true` leaves an event out of the hours and protects it from being re-matched or deleted on resync. The app has no screen for setting these any more; older ones still apply.
- **Scheduling**: a daily Vercel Cron job (`vercel.ts`, Hobby plan caps cron at once/day) plus an automatic resync at the start of every `generateMonthInvoices` call — there's no manual "Sync" button, so invoices always reflect the latest calendar hours regardless of when the cron last ran.
- **Calendar hours never enter `time_entries`.** They're stored separately in `calendar_events` and added to manual hours only at read/billing time (`sumCalendarHours` in `lib/billing.ts`), with overlapping occurrences for the same client merged to clock time once.
