# Auth, comments and likes

- **Guests** sign in with GitHub or Google (Better Auth). They can like a page, comment, and delete their own comments. Only their name is shown.
- **Owner** is the account whose verified email equals `OWNER_EMAIL`. The owner can delete any comment, and after the first GitHub/Google sign-in can add a passkey on `/login` to sign in with it from then on.
- A **new guest comment** sends a WhatsApp message through Apprise (`APPRISE_URL`). The title is inside the body because the hub drops the title field. A failed notification never fails the comment.
- Limits: 2000 characters per comment, 5 comments per 10 minutes per guest. Comments attach to a site path (`/portfolio`, `/now`, later `/blog/<slug>`).

Code: `src/lib/auth.ts` (config, `isOwner`), `src/app/actions.ts` (server actions), `src/components/discussion.tsx` (UI), `src/lib/comment-rules.ts` (validation, tested in `tests/comment-rules.test.ts`).

## Database

Postgres runs in the same compose stack (`db` service, not exposed). Migrations in `drizzle/` run automatically on server start (`src/instrumentation.ts`).

- `src/db/schema.ts`: Better Auth tables, generated. Regenerate after changing auth plugins: `npx auth@1.7.30 generate --config src/lib/auth.ts --output src/db/schema.ts`
- `src/db/app-schema.ts`: our tables (`comment`, `like`)
- After a schema change: `npx drizzle-kit generate --name <what>` and commit the new file in `drizzle/`.

## OAuth apps (one-time, done by the owner)

**GitHub:** Settings → Developer settings → OAuth Apps → New. Homepage `https://rezhanoe.com`, callback `https://rezhanoe.com/api/auth/callback/github`.

**Google:** Google Cloud Console → APIs & Services → Credentials → OAuth client ID (Web). Authorized origin `https://rezhanoe.com`, redirect `https://rezhanoe.com/api/auth/callback/google`. Consent screen: External, scopes email and profile.

Put the IDs and secrets in `/opt/stacks/rezhanoe-web/.env` on the Docker host (see `.env.example`), then `docker compose up -d`.
