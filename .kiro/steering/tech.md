# Tech steering

- Plain HTML, CSS, JavaScript. No framework, no build step, no npm
  dependencies in the app itself.
- Weather: Open-Meteo API (`api.open-meteo.com`), free, no key.
- News: public RSS feeds (BBC, AP, The Guardian), fetched by a Node script
  using built-in `fetch`; parsed with plain regex (no XML library).
- Speech: browser Web Speech API (`speechSynthesis`), no service.
- Settings: `localStorage` only. No cookies, no analytics.
- Hosting: GitHub Pages (static).
- Node version for scripts: 20+.
- Language: interface strings in English and Chinese; code comments
  and docs in English.
