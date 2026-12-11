# WeDine — website

React site for **WeDine**: a product overview of the current beta app, plus privacy, support, and user agreement pages. Styling matches the mobile app (Sulu green `#9FE870`, Deep fir `#163300`, cream canvas `#FAF7F0`, Spline Sans). Premium features behind the paywall are listed as coming soon and are not available to testers yet.

## Pages

| Path | Page |
|------|------|
| `/` | Home (available beta features + coming soon) |
| `/shared-meal/:shareId` | Opens the native app for a shared meal (custom scheme / Android intent), with website fallback |
| `/privacy` | Privacy Policy |
| `/support` | Support |
| `/user-agreement` | User Agreement |
| `/terms` | Redirects to `/user-agreement` |

## App link association

Static files under `public/.well-known/`:

- `assetlinks.json` — Android App Links for `com.caspervandamme.planmymeal` (debug keystore fingerprint today; add Play App Signing / release SHA-256 when publishing)
- `apple-app-site-association` — iOS Universal Links paths for `/shared-meal/*` (replace `TEAMID` with your Apple Team ID before relying on Universal Links)

Until those verify, `/shared-meal/:id` still tries `planmymeal://…` so an installed app can open from the browser.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Static output is in `dist/`. `vercel.json` and `public/_redirects` keep client-side routes working on Vercel and Netlify.
