# PingFederate Academy — Rex PWA

An installable, offline-ready version of the current PingFederate-only learning application.

## GitHub Pages

This repository publishes from `main` → `/ (root)` at `https://alemorales9011.github.io/pingfederate-academy/`. Deploy `index.html`, `manifest.webmanifest`, `service-worker.js`, and the **icons/** folder together at the repository root. Relative URLs in the manifest and the service worker support GitHub Pages project subpaths.

## Install on Android

1. Open the deployed URL in **Chrome** (normal browser window, not private browsing).
2. Chrome three-dot menu → **Install app**, if available; otherwise **Add to Home screen**.
3. Tap **Rex Academy** from the home screen.
4. Open once while connected so the service worker can cache the learning app. Test offline by turning on airplane mode and reopening.

## Contents

- `index.html`: Existing PingFederate course and UI with PWA manifest link and safe worker registration.
- `manifest.webmanifest`: App name, project-relative start URL and icons.
- `service-worker.js`: Same-origin/offline static cache. Navigation is network-first, cache fallback. Version bump CACHE on changes to static icons.
- `icons/rex-192.png`, `icons/rex-512.png`: PNG icons using the existing Rex artwork.
- `icons/rex-maskable-512.png`: Mask-safe icon for Android launchers.
- `icons/*.svg` and `rex-660.webp`: Source assets for future customization.
- Reference JSON snapshots: present for auditing only; runtime content is embedded inside `index.html`.

## Study data and updates

The existing app's browser-local storage keys and export/import controls are unchanged. On the same website origin, progress should remain intact after this update. The service worker caches only app files, not learning data. Clearing browser/site data **can** erase progress. Export a JSON backup regularly. Progress does not sync between devices. On each online visit the HTML is refreshed from the network; offline visits use the latest cached copy.

## Scope

This release does **not** implement push notifications, scheduled reminders, cloud sync, or Android native widgets. GitHub Pages is static hosting.
