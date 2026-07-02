# Action Board Feed API

Small standalone public Vercel project for the reminder agent.

It is read-only and secured only by `ACTIONS_API_TOKEN`.

## Vercel setup

Create a new Vercel project from this folder/repo.

Important: do **not** enable Deployment Protection on this project.

Add these environment variables in Vercel:

```text
ACTIONS_API_TOKEN=tgr_actions_2026_9Kf7LmP2xQ8vNcR4
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Optional server-side only:

```text
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

## Test URLs

```text
https://YOUR-FEED-PROJECT.vercel.app/api/ping
```

```text
https://YOUR-FEED-PROJECT.vercel.app/api/action-board-feed?debug=true&token=tgr_actions_2026_9Kf7LmP2xQ8vNcR4
```

```text
https://YOUR-FEED-PROJECT.vercel.app/api/action-board-feed?token=tgr_actions_2026_9Kf7LmP2xQ8vNcR4
```
