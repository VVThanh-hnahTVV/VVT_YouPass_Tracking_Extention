<p align="center">
  <img src="docs/screenshots/logo.png" alt="YouPass Practice Tracker logo" width="150">
</p>

<h1 align="center">YouPass Practice Tracker</h1>

<p align="center">
  <b>One click per exercise. Daily goals, streaks and a full statistics dashboard for youpass.vn.</b>
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-D7263D?style=flat-square">
  <img alt="Chrome" src="https://img.shields.io/badge/Chrome-extension-F2B84B?style=flat-square">
  <img alt="Local first" src="https://img.shields.io/badge/Data-100%25_local-8E1B2C?style=flat-square">
  <img alt="No tracking" src="https://img.shields.io/badge/Analytics-none-201316?style=flat-square">
</p>

<p align="center">
  <a href="#features">Features</a> &nbsp;|&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;|&nbsp;
  <a href="#installation">Installation</a> &nbsp;|&nbsp;
  <a href="#usage">Usage</a> &nbsp;|&nbsp;
  <a href="#data-and-privacy">Privacy</a>
</p>

<p align="center">
  <img src="docs/screenshots/statistics.png" alt="Statistics dashboard" width="860">
</p>

<p align="center"><sub>Sample data shown. Your own numbers appear as you log exercises.</sub></p>

---

A Google Chrome extension that tracks how many practice exercises you complete on youpass.vn, per day and per week. Log each finished exercise with a single click on a floating icon, set a daily goal, and watch a character react to your progress, from half asleep at zero exercises to celebrating when you pass your target.

<p align="center">
  <img src="docs/screenshots/character-levels.png" alt="The six character levels" width="860">
</p>

## Purpose

youpass.vn does not provide a per-day exercise counter or a streak of consecutive practice days. This extension adds that in the lightest way possible: one small icon, one click per exercise, and a feedback loop designed to help you build a consistent study habit.

## Features

**Floating icon on the page**
- Show or hide it with a keyboard shortcut (default: Alt+Shift+Y).
- Click once to add 1 exercise. Right-click, or use the minus button, to undo an accidental click.
- Drag it to reposition. The position is remembered between visits.
- The label below the icon shows today's count against the goal. Click the label to change the goal.
- The minus and statistics buttons appear only when you hover over the icon.
- The character image changes across six progress levels: nothing done, under 25% of the goal, 25% to under 50%, 50% to under 100%, goal reached, goal exceeded.

**Feedback when you finish an exercise**
- Every exercise: a bounce animation, a floating "+1", a small confetti burst and an encouraging message.
- 25%, 50% and 75% of the goal: a banner in the middle of the screen for each milestone.
- 100% of the goal: a large banner, full-screen fireworks and a sound effect.
- Beyond the goal: a bonus banner.
- Streaks of 3, 7, 14 and 30 consecutive days at goal: a dedicated banner.
- Each milestone is celebrated only once per day, so it does not distract you while studying.
- Three effect modes: full, lite and off. Full mode falls back to lite when the operating system has reduced motion enabled.

**Statistics page**
- Today at a glance: count, circular progress, current streak, exercises this week and the all-time total.
- A seven-day strip for the current week, which starts on Monday.
- A bar chart of the last 7 or 30 days with a goal line and a table view.
- A heatmap covering the last 12 months.
- Weekly totals for the last 8 weeks.
- Nine achievement badges, derived from your existing data.
- Settings for the goal, effects and sound, plus JSON export and import for backups.

## Screenshots

The daily goal banner, shown with the floating icon in the corner. The full-screen fireworks are not captured in this still image.

![Goal reached banner](docs/screenshots/goal-reached.png)

## Installation

The extension is not published on the Chrome Web Store. Install it in developer mode:

1. Open `chrome://extensions`.
2. Turn on **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the `youpass-tracker` folder.
4. Open or reload any youpass.vn tabs.

After editing the source code or images, click the reload button on the extension card in `chrome://extensions`, then reload the youpass.vn page.

## Usage

1. Go to youpass.vn and press Alt+Shift+Y to show the icon.
2. Finish an exercise, then click the icon to log it.
3. Click the label under the icon to set your daily goal.
4. Open the statistics page with the button that appears when you hover over the icon, or with the extension's button on the Chrome toolbar.

To change the shortcut, go to `chrome://extensions/shortcuts` and edit the command "Hiện/ẩn icon đếm bài" (show or hide the counter icon). If the default combination conflicts with another application on your system, assign a different one.

## Data and privacy

- All data is stored locally with `chrome.storage.local` in your browser. The extension sends nothing anywhere, uses no server and has no analytics.
- The extension does not read the content, account or results of your exercises on youpass.vn. The count is entirely what you log yourself.
- Permissions: `storage`, and access to `https://youpass.vn/*` to display the icon.
- Data schema:

| Key | Meaning |
|---|---|
| `goal` | Daily exercise goal |
| `days` | Object mapping a date (`YYYY-MM-DD`, local time) to a count |
| `widget` | Icon visibility and position |
| `sound` | Sound on or off |
| `fx` | Effects mode: `full`, `lite` or `off` |
| `celebrated` | Milestones already celebrated today |

Data lives only in the current Chrome profile. Export JSON from the statistics page regularly, especially before uninstalling the extension or switching computers, because uninstalling deletes the data.

## Project structure

```
youpass-tracker/
  manifest.json      Extension manifest (Manifest V3)
  background.js      Service worker: keyboard shortcut, opens the statistics page
  lib.js             Shared logic: dates, weeks, progress levels, streaks, badges
  content.js         Floating icon and celebration effects on youpass.vn
  stats.html         Statistics page
  stats.css
  stats.js
  fonts.css          Bundled font declarations
  assets/
    icons/           Character images (lv0 to lv5) and logo (16, 48, 128 px)
    fonts/           Baloo 2 and Be Vietnam Pro (woff2)
    originals/       High-resolution source images
  docs/
    screenshots/     Images used in this README
```

## Customization

- **Character images:** replace `lv0.png` to `lv5.png` in `assets/icons/`. Use square PNGs with a transparent background, ideally 256x256. Level order: nothing done, under 25%, 25% or more, 50% or more, goal reached, goal exceeded.
- **Extension logo:** replace `logo-16.png`, `logo-48.png` and `logo-128.png`.
- **Encouragement messages and banner text:** edit the `QUOTES`, `GOAL_QUOTES` and `OVER_QUOTES` arrays at the top of `content.js`.
- **Streak milestones that trigger a banner:** edit `STREAK_MARKS` in `content.js`.
- **Statistics page colors:** edit the CSS variables at the top of `stats.css`.

## Calculation rules

- Dates follow your computer's time zone. A new day starts at local midnight.
- Weeks run from Monday to Sunday.
- A day counts as meeting the goal when its count is greater than or equal to the current goal. When you change the goal, streaks and badges are recomputed for your entire history using the new goal.
- The current streak is preserved if you have not yet reached the goal today but did yesterday.

## Troubleshooting

| Symptom | Fix |
|---|---|
| The shortcut does nothing | Reload the youpass.vn tab. Check `chrome://extensions/shortcuts` to confirm the command has a key assigned. |
| The icon shows a placeholder instead of the character image | Check that `lv0.png` to `lv5.png` exist in `assets/icons/`. |
| Banner text uses the wrong font | Reload the extension and the youpass.vn tab, and make sure `fonts.css` and `assets/fonts/` are intact. |
| Data disappeared after uninstalling | The data is stored inside the extension and is deleted on uninstall. Restore it from an exported JSON file with Import JSON. |
| An error when loading the extension | Open `chrome://extensions`, choose Errors on the extension card and read the message. |

## Current limitations

- Works only in Google Chrome and Chromium-based browsers that support Manifest V3, and only on youpass.vn.
- The count is self-reported and is not synchronized with your youpass.vn account.
- Data does not sync automatically between devices. Use JSON export and import to move it.

## Font licenses

Baloo 2 and Be Vietnam Pro are distributed under the SIL Open Font License 1.1. The character artwork is owned by the project author.
