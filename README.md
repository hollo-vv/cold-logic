# COLD LOGIC

A personal daily planner that runs in the browser and installs like an app (PWA). Dark glass design, one self-contained `index.html`, no build step, no tracking.

**Open it:** https://hollo-vv.github.io/cold-logic/
On a phone, open the link in Chrome and choose *Add to Home screen*.

## What's inside

- **Day** – timeline of your day (web, dossier, link-chart and thread layouts), routine, waypoints and habits
- **Pomodoro / Focus Lock** – timer with ambient sounds (rain, forest, cafe, noise), clock ticks and full-screen focus scenes
- **Academics** – subjects, timetable, attendance with a minimum-% target, exams
- **Work-out, Fuel, Money, Diary** – training plans, food goals, budget, and a passcode-protected diary with a timeline view
- **Sync** – optional Google sign-in with cloud backup; everything also works offline, and you can export/import a backup file
- **Looks** – visualizers, ring styles and layouts are chosen per device in Settings → Look

A fresh install starts empty: you add your own courses, routine and habits.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole app (HTML, CSS, JavaScript) |
| `sw.js` | Service worker for offline use and updates |
| `manifest.json`, `icons/` | Install-as-app details |
| `sounds/` | Ambient sound loops (`rain`, `forest`, `cafe`) and `sounds.json` |
| `app-config.js`, `firebase-config.js` | Public sign-in settings (safe to be public) |
| `version.json` | Current version, checked by the in-app updater |

## Android app

The same files are wrapped into an Android APK in the companion repo
[`hollo-vv/cold-logic-app`](https://github.com/hollo-vv/cold-logic-app), built automatically by GitHub Actions and delivered through the in-app updater.

## Privacy

Your data stays on your device unless you turn on sync. No ads, no analytics, no third-party trackers.

## Updating

Pushing to `main` publishes the site through GitHub Pages. Each release bumps `version.json` and the service-worker cache name so installed copies pick up the change.
