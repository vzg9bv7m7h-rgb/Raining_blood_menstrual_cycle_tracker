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

## Privacy 🖤
Data never leaves the phone, by construction:

- The file makes **zero network requests** — no servers, no analytics, no fonts,
  no images fetched from anywhere. All styling and fonts come from the file and
  the phone's own system fonts.
- A strict **Content-Security-Policy** (`default-src 'none'; connect-src 'none'`)
  is baked into the page, so the browser itself forbids the app from contacting
  anything on the internet, even if modified code tried to.
- All entries live in the browser's **localStorage** on that device only.
  There is no account, no sync, no backup, no telemetry.
- The app works fully offline (airplane mode included).
