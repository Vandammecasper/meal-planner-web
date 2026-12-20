# WeDine — website

React site for **WeDine**: a product overview of the current beta app, plus privacy, support, and user agreement pages. Styling matches the mobile app (Sulu green `#9FE870`, Deep fir `#163300`, cream canvas `#FAF7F0`, Spline Sans).

## Pages

| Path | Page |
|------|------|
| `/` | Home (product overview and available features) |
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

Static output is in `dist/`. `vercel.json` and `public/_redirects` keep client-side routes working on Vercel and Netlify. `public/.htaccess` does the same on Easyhost (Apache).

## Deploy to Easyhost

A push to `main` runs [`.github/workflows/deploy-easyhost.yml`](.github/workflows/deploy-easyhost.yml): it builds the site and uploads `dist/` over FTP. Easyhost does not pull the Git repository itself.

1. In the Easyhost control panel, create an FTP user whose directory is only this site’s document root (`www` or `public_html`). `/.well-known/` has to live on the domain root for App Links, so that folder must be the web root of the domain.
2. On GitHub, open **Settings → Secrets and variables → Actions** and add these repository secrets:

| Secret | Value |
|---|---|
| `EASYHOST_FTP_SERVER` | FTP hostname from the control panel, without `ftp://` |
| `EASYHOST_FTP_USERNAME` | FTP username |
| `EASYHOST_FTP_PASSWORD` | FTP password |

If that account opens in the home directory instead of the web root, also add the secret `EASYHOST_SERVER_DIR` as `www/` or `public_html/` (trailing slash required). The default is `./`.

The workflow uses FTP on port 21, which is what an extra Easyhost FTP account accepts. To try explicit TLS, add the repository variable `EASYHOST_FTP_PROTOCOL` with value `ftps`. Use **Actions → Deploy to Easyhost → Run workflow** to upload again without a new commit.
