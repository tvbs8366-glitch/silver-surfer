# Silver Surfer — Tasks

- [x] 1. Project scaffold
  - Create `index.html`, `styles.css`, `app.js`, `data/headlines.json`
    (sample), `scripts/fetch-news.mjs`, GitHub Action workflow, README,
    MIT LICENSE.
  - _Requirements: 1, 2, 3, 4, 5, 6, 7, 8, 9_
- [x] 2. Clock, settings, language
  - Live clock/date, A+/A- font sizes, light/dark/high-contrast themes,
    EN/中文 toggle, all persisted in localStorage.
  - _Requirements: 1, 2, 3, 8_
- [x] 3. Weather card (Open-Meteo, no key)
  - City picker, current temp + condition + high/low, graceful failure.
  - _Requirements: 4_
- [x] 4. Headlines + daily refresh job
  - Render `data/headlines.json`; Node script fetches BBC/AP/Guardian RSS;
    GitHub Action runs it daily and commits the JSON.
  - _Requirements: 5_
- [x] 5. Read aloud + quick links
  - Web Speech API read/stop; big quick-link buttons.
  - _Requirements: 6, 7_
- [ ] 6. Verify with Kiro CLI (requires login)
  - Run a Kiro spec review of this spec against the built code; let Kiro
    fix gaps; record the session in this spec folder.
  - _Requirements: all_
- [ ] 7. Deploy to GitHub Pages and test the live page
  - Push to the public repo, enable Pages, verify the live URL on a
    phone-sized screen.
  - _Requirements: 1–9_
- [ ] 8. Demo video (silent screen recording + subtitles, under 3 min)
  - Record the live page in use; add English subtitles; upload to
    YouTube (public).
  - _Requirements: 1, 2, 4, 5, 6_
- [ ] 9. Devpost submission
  - Join the hackathon, fill the form (Resurrection category), link the
    GitHub repo + live app + video, write the Kiro usage write-up.
  - Deadline: December 4, 2026, 2:00 PM Pacific Time.
