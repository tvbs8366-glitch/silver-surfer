# 🌅 Silver Surfer — The web, readable again

**Kiroween 2026 hackathon — Resurrection category**

A big-text, high-contrast personal start page for elderly and low-vision
users. It resurrects two dead Google products — **iGoogle** (personal start
page, shut down 2013) and **Google Reader** (RSS reader, shut down 2013) —
as one calm, readable page: today's date and time, weather, news headlines,
and a few big buttons to the sites you actually open.

No ads. No clutter. No small print. No sign-in. No cost.

## Why this exists

The modern web is unreadable for millions of older adults: tiny text,
pop-ups, cookie banners, autoplay videos, endless feeds. The people who
need the internet most — for news, weather, family — are the ones it
pushes away. Silver Surfer brings back the simple start page, rebuilt
for tired eyes.

## Features

- 🕐 **Huge clock and date** — always visible at a glance
- 🔠 **A+ / A− text size** — three sizes, remembered
- ◐ **High-contrast and dark modes** — readable in any light
- 🌤 **Weather** — free Open-Meteo API, no key, city picker
- 📰 **Today's headlines** — big text, refreshed daily by a GitHub Action
  that fetches public RSS feeds (BBC, AP, The Guardian)
- 🔊 **Read aloud** — browser built-in speech reads the headlines, no service
- 🔗 **Big quick-link buttons** — YouTube, Gmail, Google, Wikipedia
- 🌐 **English / 中文 toggle** — remembered

## How it works

Pure static site: `index.html` + `styles.css` + `app.js`. No backend, no
database, no API keys, no tracking. Hosted free on GitHub Pages.

```text
index.html / styles.css / app.js   — the page
data/headlines.json                — headlines, rewritten daily
scripts/fetch-news.mjs             — RSS -> JSON (Node, no dependencies)
.github/workflows/fetch-news.yml   — daily refresh job
.kiro/                             — Kiro specs, steering, hooks
```

## How Kiro was used

Built with **Kiro CLI** using spec-driven development:

- **Specs** (`.kiro/specs/silver-surfer/`): requirements, design, and
  tasks were written first; the code implements them.
- **Steering** (`.kiro/steering/`): product, structure, and tech rules
  that keep every change big-text-first, static, and free.
- **Hooks** (`.kiro/hooks/`): after the headlines file changes, a hook
  validates it is real JSON with at least one item.
- **Kiro CLI** ran the spec review and fixed gaps in the implementation.

## Run it locally

```bash
# just open index.html in a browser, or:
npx serve .
# refresh headlines:
node scripts/fetch-news.mjs
```

## License

MIT — see [LICENSE](LICENSE).
