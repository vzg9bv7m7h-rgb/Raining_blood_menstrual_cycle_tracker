# 🩸 Raining Blood — Menstrual Cycle Tracker ⚡

A soft-meets-metal cycle tracker ("Metal Barbie" prototype) built for someone
tougher than her symptoms. Pink chrome on black, two buttons, zero fuss.

## Run it
Open `index.html` in any browser (works great on a phone, added to the home
screen). All data stays on the device via localStorage — nothing is uploaded.

## Features
- One-button logging: **Period Started** ⇄ **Period Ended**, with undo
  (open periods older than 45 days are treated as forgotten, with a hint to
  fix the end date in the calendar)
- Phase-colored calendar (estimates, **not for contraception or family planning**)
- Predicts the next 2 period starts with a likely range
- **Daily check-in** 🖤 — one-tap chips for pain, flow, mood, symptoms and
  meds & care; every tap saves, tap again to clear (‹ › steps between days
  so a whole period can be noted down)
- **Overview table** 📋 — one row per cycle with period start and end
  (full dates including the year); scrollable, tap a date to edit it, 📝 adds
  check-in notes for that period, ➕ adds a cycle by hand (with « / − / + / »
  steppers that also jump a whole month, and undo)
- **Flare window** 🔥 — shows her own harder days before the predicted start,
  once enough check-ins back the pattern
- **Doctor report** 🩺 — plain-text, copyable summary of *all* logged data,
  however far back it goes (periods, cycle lengths, pain and symptom tallies)
- **Import from screenshot** 📥 with a confirmation step (English and Dutch);
  the same « » month-step buttons make it easy to correct older entries
- Backup, restore and delete all — covering periods *and* check-ins

## Privacy 🖤
- Cycle data and check-ins stay in the browser's `localStorage` on the device.
  They are not uploaded. They are not encrypted, and there is no app lock.
  Backup files are plain text.
- No account, server or analytics.
- Import from screenshot downloads a text reader (Tesseract.js) from jsDelivr, which
  therefore sees the device's IP address. The screenshot is processed on the device.
  The Content-Security-Policy limits scripts to the Tesseract packages.
- `sw.js` caches the app for offline use when served over HTTPS.
