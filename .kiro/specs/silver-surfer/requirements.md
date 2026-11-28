# Silver Surfer — Requirements

## Introduction
Silver Surfer is a big-text, high-contrast personal start page for elderly and
low-vision users. It resurrects two dead Google products — iGoogle (personal
start page, shut down 2013) and Google Reader (RSS reader, shut down 2013) —
as one calm, readable page: today's date and time, weather, news headlines,
and a few big buttons to the sites the user actually opens. No ads, no
clutter, no small print.

Audience: older adults and people with poor eyesight who use a tablet.
They tap big buttons; they do not type, scroll through feeds, or read
small text.

## Requirements

### Requirement 1 — Big, readable clock and date
**User Story:** As an elderly user, I want the date and time shown huge on
the page, so I always know what day it is at a glance.

#### Acceptance Criteria
1. WHEN the page loads, THE page SHALL show the current date and time in
   very large text (at least 48px at the default size).
2. WHEN the user changes language, THE date SHALL be shown in that language.

### Requirement 2 — Adjustable text size
**User Story:** As a low-vision user, I want buttons that make all text
bigger or smaller, so I can read comfortably.

#### Acceptance Criteria
1. WHEN the user taps "A+", THE page SHALL increase the base font size one
   step (three sizes: normal, large, huge).
2. WHEN the user taps "A-", THE page SHALL decrease the base font size one step.
3. WHEN the user reloads the page, THE chosen size SHALL be remembered.

### Requirement 3 — High contrast and dark mode
**User Story:** As a low-vision user, I want a high-contrast mode and a dark
mode, so text stays readable in any light.

#### Acceptance Criteria
1. WHEN the user taps the contrast button, THE page SHALL switch to a
   high-contrast palette (black background, yellow/white text).
2. WHEN the user taps the dark-mode button, THE page SHALL switch to a dark
   palette.
3. WHEN the user reloads the page, THE chosen palette SHALL be remembered.

### Requirement 4 — Weather without an account or key
**User Story:** As a user, I want today's weather on the page, so I know
whether to go out.

#### Acceptance Criteria
1. WHEN the page loads, THE page SHALL show current temperature, weather
   condition, and today's high/low for the selected city.
2. WHEN the weather service is unreachable, THE page SHALL show a short
   message instead of breaking.
3. THE page SHALL use a free weather API that needs no API key
   (Open-Meteo) and SHALL NOT require any account.

### Requirement 5 — News headlines, refreshed daily
**User Story:** As a user, I want today's headlines in big text, so I can
catch up without opening a news app.

#### Acceptance Criteria
1. WHEN the page loads, THE page SHALL show at least 5 headlines with
   source and time, in large text.
2. WHEN a headline is tapped, THE browser SHALL open the original article.
3. THE headlines SHALL be refreshed at least once a day by an automated
   job (GitHub Action) that fetches public RSS feeds and writes a JSON
   file; the page itself SHALL NOT need any key or server.

### Requirement 6 — Read aloud
**User Story:** As a user whose eyes get tired, I want the page to read the
news to me, so I can listen instead of reading.

#### Acceptance Criteria
1. WHEN the user taps "Read aloud", THE page SHALL read the headlines out
   loud using the browser's built-in speech (Web Speech API).
2. WHEN the user taps "Stop", THE reading SHALL stop.
3. THE feature SHALL work with no account, key, or download.

### Requirement 7 — Big quick-link buttons
**User Story:** As a user, I want a few huge buttons for the sites I open
every day, so I never have to type an address.

#### Acceptance Criteria
1. WHEN the page loads, THE page SHALL show big buttons (at least 72px
   tall) for a small set of everyday sites.
2. WHEN a button is tapped, THE browser SHALL open that site in a new tab.

### Requirement 8 — Language toggle (English / Chinese)
**User Story:** As a Chinese-speaking user, I want the page in Chinese, and
I want English available for others.

#### Acceptance Criteria
1. WHEN the user taps the language button, THE page SHALL switch all
   interface text between English and Chinese.
2. WHEN the user reloads the page, THE chosen language SHALL be remembered.

### Requirement 9 — No cost, no account, no tracking
**User Story:** As a user with no money to spend, I want the page to be
free forever, with no sign-in and no tracking.

#### Acceptance Criteria
1. THE page SHALL be a static site (HTML/CSS/JS only) with no backend.
2. THE page SHALL NOT require any sign-in, payment, or API key.
3. THE page SHALL NOT load any third-party tracker or ad script.
