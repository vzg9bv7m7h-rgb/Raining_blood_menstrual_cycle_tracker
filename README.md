# 🩸 Raining Blood — Menstrual Cycle Tracker ⚡

A soft-meets-metal cycle tracker ("Metal Barbie" prototype) built for someone
tougher than her symptoms. Pink chrome on black, two buttons, zero fuss.

## Run it
Open `index.html` in any browser (works great on a phone, added to the home
screen). All data stays on the device via localStorage — nothing is uploaded.

## Features
- One-button logging: **Period Started** ⇄ **Period Ended**, with undo
- Phase-colored calendar (estimates, **not for contraception or family planning**)
- Predicts the next 2 period starts with a likely range
- Backup, restore and delete all
- **Import from screenshot** 📥 with a confirmation step (English and Dutch)

## Privacy 🖤
- Cycle data stays in the browser's `localStorage` on the device. It is not uploaded.
  It is not encrypted, and there is no app lock. Backup files are plain text.
- No account, server or analytics.
- Import from screenshot downloads a text reader (Tesseract.js) from jsDelivr, which
  therefore sees the device's IP address. The screenshot is processed on the device.
  The Content-Security-Policy limits scripts to the Tesseract packages.
- `sw.js` caches the app for offline use when served over HTTPS.
