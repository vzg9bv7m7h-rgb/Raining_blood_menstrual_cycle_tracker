# 🩸 Raining Blood — Menstrual Cycle Tracker ⚡

A soft-meets-metal cycle tracker ("Metal Barbie" prototype) built for someone
tougher than her symptoms. Pink chrome on black, two buttons, zero fuss.

## Run it
Open `index.html` in any browser (works great on a phone, added to the home
screen). All data stays on the device via localStorage — nothing is uploaded.

## Features
- One-button logging: **Period Started** ⇄ **Period Ended**
- Phase-colored calendar (period / follicular / fertile / ovulation / luteal)
- Tap any day to add or correct entries
- Predicts the next 2 period starts with 95% confidence intervals
- **Import from screenshot** 📥 — pick a screenshot of dates from another app
  (or a chat message); the dates are read on-device and shown for confirmation
  before anything is added. Understands month names in English and Dutch
  ("25 september", "September 25") and numeric formats (25/09, 25-09-2026).
  During a period the home screen shows **☔ Raining Blood ☔** with a random
  metal lyric about bleeding.

## Privacy 🖤
Data never leaves the phone, by construction:

- The tracking features make **zero network requests** — no servers, no
  analytics, no fonts, no images fetched from anywhere. All styling and fonts
  come from the file and the phone's own system fonts.
- A strict **Content-Security-Policy** is baked into the page. Everything the
  app does by itself runs with `default-src 'none'` — the browser forbids it
  from contacting anything on the internet.
- The one exception, clearly opt-in: **Import from screenshot** loads a public
  OCR engine from a CDN the first time she uses it (so OCR can work fully
  on-device). The screenshot itself is processed in the phone's browser and is
  **never uploaded anywhere** — only the public OCR library is downloaded, and
  only that one time (cached afterwards).
- All entries live in the browser's **localStorage** on that device only.
  There is no account, no sync, no backup, no telemetry.
- The app works fully offline (airplane mode included).
