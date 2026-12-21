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

Static output is in `dist/`. `public/.htaccess` keeps client-side routes working on Easyhost (Apache). `public/_redirects` does the same if you deploy to Netlify.

## Deploy to Easyhost

A push to `main` runs [`.github/workflows/deploy-easyhost.yml`](.github/workflows/deploy-easyhost.yml): it builds the site and uploads `dist/` over FTP. Easyhost does not pull the Git repository itself.

1. In the Easyhost control panel, create an FTP user with read and write access. Set its home directory to **site root `/`**, so it can reach the subsite. The workflow uploads into `/subsites/wedine.wemakeapps.be/`, the document root of `wedine.wemakeapps.be`.
2. On the WeDine subsite, keep **both** `wedine.wemakeapps.be` and `www.wedine.wemakeapps.be` **Actief**. The site’s `.htaccess` 301-redirects the apex host to `https://www.wedine.wemakeapps.be/…` so analytics sees one hostname.
3. On GitHub, open **Settings → Secrets and variables → Actions** and add these repository secrets:

| Secret | Value |
|---|---|
| `EASYHOST_FTP_SERVER` | FTP hostname from the control panel, without `ftp://` |
| `EASYHOST_FTP_USERNAME` | FTP username |
| `EASYHOST_FTP_PASSWORD` | FTP password |

The upload uses FTP on port 21, which is what an extra Easyhost FTP account accepts. Use **Actions → Deploy to Easyhost → Run workflow** to upload again without a new commit.
