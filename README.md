# GAME HUB

A browser-based game platform. The initial hub shell is being built before the four game modules.

## Current status
- [x] Responsive hub landing page
- [x] Four game category cards
- [x] Local nickname preference (browser only)
- [ ] Supabase-backed player identity and leaderboards
- [ ] Shooting module
- [ ] Puzzle module
- [ ] Simulation module
- [ ] Rhythm module

## Run locally
Open `index.html` in a modern browser, or serve this folder with a local static web server.

## Deployment
GitHub Pages can publish the repository from the `main` branch and `/ (root)` once the files are committed.

## Security
Never commit Supabase service-role keys, passwords, or other secrets. Browser code must use only a publishable/anon key with appropriate Row Level Security policies.


## Supabase setup
1. Open `assets/js/config.js`.
2. Replace `PASTE_PROJECT_URL_HERE` with the Supabase Data API URL.
3. Replace `PASTE_PUBLISHABLE_KEY_HERE` with the `sb_publishable_...` key.
4. Commit and push the files to GitHub Pages.

The browser uses Supabase anonymous sign-in. The database must have Anonymous Sign-Ins enabled, and the `players` table must have the RLS policies and auth trigger created by the initial SQL setup.

Do not place a Supabase Secret key or `service_role` key in browser code.
