# Silver Surfer — Design

## Overview
A single static web page (`index.html` + `styles.css` + `app.js`), hosted
for free on GitHub Pages. Headlines are refreshed by a scheduled GitHub
Action that fetches public RSS feeds and commits `data/headlines.json`.
No backend, no database, no API keys, no accounts, no tracking.

## Architecture

```
index.html            — page structure, loads styles.css and app.js
styles.css            — all styling; font size driven by a CSS variable
app.js                — clock, settings, weather, headlines, read-aloud, i18n
data/headlines.json   — headlines, rewritten daily by the GitHub Action
scripts/fetch-news.mjs — Node script (no dependencies) that fetches RSS feeds
.github/workflows/fetch-news.yml — daily job: run the script, commit changes
```

## Components

### Clock & date
- `setInterval` updates every second. Date formatted with
  `toLocaleDateString` in the active language.

### Settings (font size, palette, language)
- Stored in `localStorage` under key `silver-surfer-settings`.
- Font size: CSS variable `--base-size` on `:root` (20px / 24px / 30px).
- Palettes: `body[data-theme="light|dark|contrast"]` switches variables.
- Language: a small `STRINGS` dictionary in `app.js` (`en` / `zh`);
  `applyLanguage()` rewrites all `[data-i18n]` elements.

### Weather
- Open-Meteo `https://api.open-meteo.com/v1/forecast` (free, no key).
- City picker: a few preset cities with lat/lon. On failure, show a
  short "weather unavailable" line; the rest of the page keeps working.
- Weather codes mapped to plain words (clear, cloudy, rain, snow...).

### News
- `app.js` fetches `data/headlines.json` (same origin, no CORS issue).
- Each item: title (link), source, published time. Rendered as large
  cards.
- `scripts/fetch-news.mjs` fetches RSS from BBC News, AP News and The Guardian,
  parses `<item>` blocks with plain regex (no dependencies), keeps the
  newest 12 items, writes `data/headlines.json`.

### Read aloud
- `window.speechSynthesis`. Builds one utterance from the headline
  titles in the active language (`en-US` / `zh-CN`). Stop button calls
  `speechSynthesis.cancel()`.

### Quick links
- Fixed list in `app.js`: YouTube, Gmail, Google Search, Wikipedia,
  Weather. Big buttons, `target="_blank"`.

## Correctness / testing
- Open `index.html` in a browser (or any static server) and check:
  clock ticks, A+/A- changes size, contrast/dark switch, language
  switches, weather loads, headlines render, read-aloud speaks, settings
  survive reload.
- Run `node scripts/fetch-news.mjs` and confirm `data/headlines.json`
  is rewritten with fresh items.

## Accessibility
- Minimum touch target 72px. Minimum body text 20px. No text smaller
  than 16px anywhere. Buttons are real `<button>` elements. All
  interactive elements have visible focus styles.
