# Tadiavo — downloads and website

Tadiavo: tell us what you are looking for in Antananarivo; a Chasseur finds it, offers a firm price, buys it and delivers it with the shop's invoice.

- **Website:** https://ckandrinirina.github.io/tadiavo-releases/
- **Android app:** [download the latest `tadiavo.apk`](https://github.com/ckandrinirina/tadiavo-releases/releases/latest/download/tadiavo.apk)
- **Web app (iPhone: add to home screen):** https://tadiavo.tadiavo.workers.dev

## What this repo does

- `.github/workflows/release.yml` builds the signed Android APK of one tag of the private source repo and publishes it as the release of the same tag here. Started by hand: _Actions_ › _release_ › _Run workflow_, with the tag `vX.Y.Z`.
- `.github/workflows/pages.yml` publishes `site/` on GitHub Pages on every push to `main`.

Secrets (`SOURCE_REPO_TOKEN`, `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`, `GOOGLE_SERVICES_JSON_BASE64`) and variables (`VITE_API_URL`, `VITE_FIREBASE_CONFIG`, `VITE_FIREBASE_VAPID_KEY`) are described in the source repo's README, section 6.
