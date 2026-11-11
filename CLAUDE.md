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
