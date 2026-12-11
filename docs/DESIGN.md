# Runloop — Design Spec

A mobile app that helps runners find people to run with nearby and discover running events, from community 5Ks to marathons and trail races. It launches in Kathmandu, and nothing in the design is tied to one city. Version 0.1, December 2026.

This document is the source of truth for how Runloop looks and behaves. When code and this file disagree, either fix the code or update this file on purpose.

- **Prototype:** [`prototype/`](../prototype/) (served on :4323), one clickable phone starting at onboarding.
- **Visual doc with screenshots:** [`docs/index.html`](index.html) and [`docs/screens/`](screens/) (served on :4324).
- **Case study:** a separate page, [`docs/case-study.html`](case-study.html): problem statement, goals and non-goals, users, assumptions to validate, information architecture (sitemap, navigation model, key flows), key decisions, how the design evolved, success metrics and next steps.
- **Format:** mobile, 390 × 844, light and dark. 12 screens (118 states) plus dark variants.

> This file replaces the earlier CuraSaathi (medicine reminder) spec. All CuraSaathi work (spec review, research, briefs, prototype) is kept in [`archive/curasaathi/`](../archive/curasaathi/) and doesn't apply to Runloop.

---

## 1. Who we are designing for

### Runners looking for company

- Aged 18–45, from beginners on their first 5K to people who run every week.
- They want a partner at their pace, a group run nearby, or simply company on the Ring Road at 6 AM.
- Many have run alone for months because they don't know anyone at their level. Beginners worry about being the slowest or being left behind.

**What they need:** to see who runs near them at their pace, and to turn "want to run together?" into a fixed time and place in a couple of taps.

### Racers planning their season

- They want to know what races are coming up, with the distance, climb and cost, and who else is going, without searching through Facebook pages.
- They often want a group to train with for a particular race.

**What they need:** one list of events they can filter, with the details that decide whether to enter, and a way to find training partners for that race.

### Example user in the prototype

The signed-in runner is **Ursha Dangol**. Every screen is shown from her point of view; all other runners are sample data (§9).

### The context that drives the design

Both groups often use the app **one-handed, outdoors, in bright sun, sometimes mid-run**. That shapes most of the decisions below: high contrast, large targets, main actions in the lower half of the screen, and no typing while running.

---

## 2. Design principles

1. **Readable in sunlight.** Near-black ink on off-white, with one accent colour. Numbers use heavy, condensed type. Colour never carries meaning on its own.
2. **One hand, mid-run.** Every target is at least 48 px (the Material minimum). Main actions are 56 px Material buttons in the lower half of the screen. Chat quick replies mean no typing while running.
3. **Private by default.** The map shows neighbourhoods, never exact spots. Location sharing has three plain choices. Safety features are on the profile screen, not hidden in a submenu.
4. **Local content, portable layout.** Kathmandu appears only in the content: place names, rupees and events. Layouts, units and components work in any city.
5. **Material 3, in Runloop's colours.** Every control is a Material Design 3 component with its standard anatomy, states and sizes (§4). The brand (lime, near-black ink, Barlow) is mapped onto Material's colour roles and type scale. No colour bands, coloured tags or decoration; lime is kept for the one main action.

---

## 3. Visual system

Since 9 December 2026 Runloop follows **Material Design 3**. The whole Material layer (colour roles, state layers and every component) lives in [`prototype/support.js`](../prototype/support.js), which every screen loads, so there is one source for all of it. A backup of the pre-Material build is in `prototype/versions/v5-before-material/`.

### 3.1 Colour: Material roles built from the Runloop palette

**Lime is the Material primary colour and is only ever a fill** with ink on it (filled buttons, FAB, switch track). Lime fails 3:1 as a line or text on light surfaces, so wherever Material would draw primary as text, an icon, a focus ring or a progress line, Runloop uses **on-surface** ink instead. Selection (navigation indicator, selected chips and segments, tonal buttons) uses a quiet green-grey **secondary container**, which keeps lime for the main action.

| Role | Token | Light | Dark | Use |
|---|---|---|---|---|
| Primary / on primary | `--md-primary`, `--md-on-primary` | `#C6F21C` / `#1D1D1D` | same | Filled button, FAB, switch track. One main action per area (12.9:1) |
| Primary container | `--md-primary-container` | `#E6F7A6` | `#3D4A10` | Autofilled text fields |
| Secondary container | `--md-secondary-container` | `#E2E6D6` | `#3A3F2E` | Navigation indicator, selected chips/segments, tonal buttons, toggled icon buttons |
| Surface | `--md-surface` | `#F3F4EF` | `#1D1D1D` | Screen background |
| Card | `--md-card` | `#FFFFFF` | `#282828` | Elevated cards and lists |
| Surface container low → highest | `--md-surface-low`, `-container`, `-high`, `-highest` | `#EEF0E9` `#E8EAE3` `#E2E4DC` `#DCDED6` | `#232323` `#282828` `#333333` `#3D3D3D` | Sheets; navigation bar and chat header; search bar and dialogs; filled cards |
| On surface | `--md-on-surface` | `#1D1D1D` | `#F2F2F2` | Text, icons, focus ring, outlined/text button labels, active tab (13.9–16.9:1) |
| On surface variant | `--md-on-surface-variant` | `#4A4A4A` | `#C4C4C4` | Supporting text, inactive navigation and tabs (7.2–9.7:1) |
| Outline | `--md-outline` | `#75786E` | `#8E9186` | Outlined buttons, text fields, segmented buttons (≥ 3:1) |
| Outline variant | `--md-outline-variant` | `#D2D2CC` | `#444444` | Chips, dividers in lists |
| Inverse surface / inverse primary | `--md-inverse-surface`, `--md-inverse-primary` | `#2F312B` / `#C6F21C` | `#E6E7E0` / `#4C6700` | Snackbars and their action |
| Error / error container | `--md-error`, `--md-error-container` | `#B3261E` / `#F9DEDC` | `#FFB4AB` / `#93000A` | Field errors, failed messages, Block, cancelled events |
| Route | `--blue` | `#1F4FE0` | `#86A6FF` | Routes and "you are here" on maps; never buttons |
| Warning (Runloop addition) | `.bn.warn` | `#FFE2B8` | `#4A3B1C` | Offline, unhealthy air, missing safety contact. Material has no warning role |

Map colours (`--map`, `--park`, `--water`, `--road`) are unchanged. All text passes WCAG AA (4.5:1) at its size.

**Higher contrast (still open):** a "Higher contrast" button in the prototype previews a white background with darker secondary text (`#3D3D3D`) and borders, for very bright sun.

### 3.2 Typography: the Material type scale in Barlow

Barlow Semi Condensed 700 for display, headline and title roles; Barlow 500 for body; Barlow 600 for labels.

| Size (px) | M3 role | Use |
|---|---|---|
| 44 | Display medium | Onboarding headline |
| 34 | Display small | Screen titles (profile, event, log in) |
| 28 | Headline medium | Big stats and dates |
| 24 | Headline small | Dialog titles |
| 22 | Title large | Section headings, top app bar titles |
| 16 | Title medium / body large | List headlines (600), body text, text fields |
| 14–15 | Label large / body medium | Buttons, chips, tabs, supporting text |
| 12 | Label medium / body small | Navigation labels, field labels, captions (the minimum) |

### 3.3 Shape, elevation, states and touch

- **Corners (Material scale):** text fields 4 px, chips 8 px, cards and lists 12 px, FAB 16 px, bottom sheets and dialogs 28 px. Buttons, icon buttons and the search bar are fully round.
- **Elevation:** cards and lists level 1; FAB, dialogs and snackbars level 3; filled cards and sheets flat.
- **State layers:** 8% overlay on hover, 10% when pressed; a 3 px ink focus ring on every control.
- **Touch:** 48 px minimum target. Buttons are 48 px, main actions 56 px, chips 40 px.
- **Spacing:** 24 px side margin; steps 4 / 8 / 12 / 16 / 24 / 32.

### 3.4 Icons

24 px line icons with a 1.9–2 px stroke, matching Material Symbols Outlined. Navigation icons always have a text label.

### 3.5 Dark mode

The same layout and the same lime. Surfaces use the dark Material roles (`#1D1D1D` surface, `#282828` cards, `#333333`–`#3D3D3D` containers), and routes switch to a lighter blue (`#86A6FF`) so they show up on the dark map.

### 3.6 Logo

Since 11 December 2026 the logo is **Pace Match** (chosen "for now"): two runners' paths, coming from opposite sides, curve into one shared loop around a meeting point. It sits next to the word "Runloop" set in Barlow Semi Condensed Bold and converted to outlines, so it looks the same without the font installed.

- **In the app** the logo is drawn in on-surface ink (`currentColor`), never lime, so it follows light and dark mode and keeps lime for the main action. It appears on the welcome screen (on the lime panel, ink), above the Log in title, and at the left of the Home top bar. Other screens have a title or a back button instead.
- **App icon:** lime square with an ink mark; dark-mode icon is an off-white mark on `#1D1D1D` with a lime centre. Also used as the browser tab icon for the prototype and this doc.
- **Files:** `prototype/brand/` and `docs/brand/` (`runloop-icon.svg`, `runloop-icon-dark.svg`, `runloop-lockup.svg`). All 21 explored concepts, and the script that builds the wordmark and lockups, are in `brand/` at the repo root (`brand/index.html` compares them).
- **Still open:** at small sizes the centre dot inside the loop can read as an eye. A refinement round should move the dot or open the loop.

---

## 4. Components (Material 3)

Class names are from `support.js`.

| Component | Class | Where | Rules |
|---|---|---|---|
| **Filled button** | `.md-btn.filled` (`.lg` = 56 px) | Get started, Log in, Invite to run, Register, Post run, Join this run | Lime fill, ink label. 56 px for the main action at the bottom of a screen, 48 px inside cards. One per area. |
| **Outlined button** | `.md-btn.outlined` | Say hi, I already have an account, one-time code, Edit profile | 1 px outline, ink label. The alternative to a filled button. |
| **Tonal button** | `.md-btn.tonal` | Use my current location, Going / You're going, List ↔ Map | Secondary-container fill. Also the "done" state after joining: full-contrast ink with a check, never faded. Leaving is a separate text button that confirms with a snackbar and Undo. |
| **Text button** | `.md-btn.text` | See all, Forgot password?, Create an account, Change, Clear | No container; underlined ink label so it reads as a link outdoors. 48 px tall (`.sm` 40 px). |
| **Icon button** | `.md-icon-btn` (`.tonal`, `.surface`, `.outlined`, `.filled`) | Back, search, notifications, settings, share, save, close, send | 48 px with an accessible name. Tonal in top bars, surface over maps, standard in app bars. Toggles (save, follow) turn secondary-container when on. |
| **FAB** | `.md-fab.surface.sm` | Show my location | 48 px, 16 px corners, level 3 shadow. |
| **Badge** | `.md-badge.lg` | Notifications | Large badge with the count, error colour. |
| **Filter chip** | `.md-chip` + `aria-pressed` | Map filters, Events filters, run time, who can join | 8 px corners, 40 px. Selected: secondary-container with a leading check. Over maps: `.elevated`. Events chips step through options with a dropdown arrow. |
| **Assist / suggestion chip** | `.md-chip.assist`, `.md-chip` | "Did you mean" areas, chat quick replies | One tap does the thing; no check. |
| **Segmented button** | `.md-seg` (`.nocheck`) | List / Calendar / Map on Events | 48 px, outlined; the selected segment gets secondary-container (and a check, except on Events where three labels must fit). |
| **Calendar** | `.cal`, `.cal-day` (Events) | Events | Month grid in an elevated card, like the Material date picker: title with previous/next icon buttons, weekday initials, 48 px day cells with 40 px circles. Dot = event or run; lime fill = you're going; 1 px ring = today; 2 px ink ring = selected. Legend underneath. |
| **"You're going" tag** | `.going-tag` (Events) | Event cards, calendar day list | 24 px lime label with a check and what you entered. |
| **Primary tabs** | `.md-tabs` | Runner profile, your profile, group runs | 48 px, equal widths, 3 px rounded indicator; sticky while scrolling. |
| **Navigation bar** | `.md-nav` | Home, Runners, Events, Chats, Profile | Surface-container bar; the active destination has a 64×32 pill indicator in secondary-container behind its icon and a bold label. |
| **Top app bar** | `.md-top` | Log in, onboarding steps, chat | 64 px, leading back-arrow icon button, title-large title. |
| **Search bar** | — | Events, runners map | 56 px, fully round, surface-container-high, clear icon button. |
| **Outlined text field** | `.md-field` (`.err`) | Log in, onboarding area, guardian details | 56 px, 4 px corners, label in the outline. Focus: 2 px ink. Error: 2 px error outline, red label, message below. |
| **Cards** | `.md-card` (`.outlined`, `.filled`, `.primary`) | Runs, events, run invite, find-a-partner | 12 px corners. Elevated by default; outlined for the chat invite; filled for insets; "Find a running partner" is the one primary (lime) card. |
| **List** | `.md-list`, `.md-list-item` | Runs, events, routes, settings, onboarding options | Rows ≥ 56 px (72 px with two lines) in one elevated card, split by outline-variant dividers. Dates and times sit in a fixed 44 px leading column. |
| **Radio / checkbox** | `.md-radio` | Map visibility, race distance, onboarding choices | Radio for one choice, checkbox (4 px corners) for several. The whole row is the target; selected rows also get a 2 px ink outline and secondary-container fill. |
| **Switch** | `.md-switch` | Live run sharing, automatic sharing | 52×32; on = lime track with an ink handle, plus "On" written beside it. |
| **Linear progress** | `.md-progress` | Onboarding steps | 4 px, secondary-container track, ink indicator. |
| **Snackbar** | `.md-snackbar` / `.toast` | Undo leave, saved event, link copied, failed join | Inverse surface, 4 px corners, above the navigation bar, one lime text action. |
| **Bottom sheet** | `.sheet` | Runner preview, cluster list, more options | 28 px top corners, 32×4 drag handle, over a scrim. |
| **Dialog** | `.dlg` | Block a runner | 28 px corners, headline-small title, actions right-aligned: text "Cancel", red filled "Block". |
| **Banner** (Runloop addition) | `.bn` | Offline, air quality, errors | Material 3 has no banner: a 12 px-corner card with icon and bold lead-in; neutral, warning or error. |
| **Skeleton, empty state** | `.sk`, `.empty` | Loading, nothing here | Shimmering surface-container blocks (still under reduced motion); empty states have an icon, title, one sentence and one button. |
| **Runloop-only** | — | Maps, pins, date block, stat grid, invite card content, elevation chart | Not Material components; they use Material colour roles and shapes. |

---

## 5. Screens

Navigation is the Material navigation bar with 5 destinations (§4). Onboarding comes first; everything else is reachable from the tabs.

### 5.1 Onboarding

The welcome screen shows the Runloop logo at the top of the lime panel. Then four short steps: **running level**, **usual pace**, **preferred distances** (you can pick several) and **neighbourhood**. Then a summary and "Show runs near me".

- One question per screen, answered with big option cards. No typing until the location step.
- Continue stays disabled until you choose, and you can always go back.
- The location step says up front that others only see your area.

### 5.1a Log in

"I already have an account" on the welcome screen opens **Log in**, with the Runloop logo above the title: phone number or email plus password, or a 6-digit one-time code by text. "Forgot password?" sends a reset link. Success goes straight to Home.

- Material outlined text fields with the label in the outline, correct autofill types, and an eye icon button to show the password.
- **Tap to autofill:** tapping either empty field fills in the saved phone number and password (sample: 9841234567). Both fields turn primary-container and a line under the first says "Filled in from your saved password" with **Clear**. After Clear, tapping doesn't fill again.
- Errors sit under the field; a wrong password shows tries left, and too many wrong tries pause password login for 15 minutes (one-time code still works).
- No account found → offers "Create an account". The reset screen never reveals whether an account exists and masks where it sent the link.
- Prototype states: empty, filled, filled in automatically, show password, missing details, logging in, code, wrong code, forgot, reset sent, wrong password, not found, locked, offline. The prototype panel's "Start as" chips jump to New user (onboarding) or Returning user (Log in).

### 5.2 Home

Answers **"who can I run with today?"** A top bar has the Runloop logo on the left, then start a group run, search, and the notifications bell (opens §5.2a). In order below it: weather and air quality, a lime "Find a running partner" card, today's runs nearby, upcoming events, and a link to start a group run.

- Air quality is shown up front. It matters in Kathmandu and changes whether people run.
- Join works from the run card itself, with no detail screen in between.
- Only one lime card per screen, so the main action is obvious.

### 5.2a Notifications

Opened from the bell on Home (its badge shows the unread count). Top app bar with back, **Mark all read** and a settings icon; filter chips **All · Unread · Invites · Runs · Events**; notifications grouped into **Today**, **This week** and **Earlier**. Each row has an avatar or icon, a bold subject and what happened, a line of detail and the time, and opens the right screen (chat, group run, event, runner, safety settings).

- Run invites are answered in place ("I'm in" / "Can't make it"); the row confirms and a snackbar offers Undo. "Wants to run with you" has a "Say hi" button.
- Unread rows have a dot, a tinted background and a bold time; screen readers hear "Unread" first.
- Only running-related notifications: invites, group-run changes, air quality before a morning run, event deadlines, safety-contact updates, weekly progress. No likes or marketing.
- "Mark all read" can be undone. The Unread chip shows the count.
- Prototype states: default, unread only, invite accepted, all read, empty, loading, offline.

### 5.3 Nearby runners (Runners tab)

A map of runners by area, with filters for pace, distance, time of day and group size, and a Map/List toggle. Tapping a pin opens a preview card with pace, usual distance, usual time, "Say hi" and "Invite to run".

- Pins are placed by neighbourhood, not exact location, and the screen says so.
- Busy areas collapse into a "+4" cluster instead of overlapping pins.
- The List view gives the same results for people who find maps hard to use.

### 5.4 Runner profile

Photo, name, area, three stats (easy pace, usual run, runs per week), usual routes, badges and events joined.

- The actions sit above the stats: you came here to decide whether to run together.
- Routes show general areas and distance, never a start point.
- Badges reward consistency (group runs, early mornings), not only speed, so beginners can earn them too.

### 5.5 Chats list

What the Chats tab opens: a search bar, filter chips (All · Unread · Run invites · Groups) and one list of one-to-one and group-run chats, newest first. Each row shows avatar, name, last message, time and an unread count; a lime **RUN INVITE** label flags an invite still waiting for an answer. Tapping a row opens the chat; the chat's back arrow returns here. A **New chat** extended FAB opens the runners map.

- The list comes first so people see everything waiting for them before picking one.
- Group chats have rounded-square avatars, one-to-one chats round ones.
- Unread rows use bold text and a count, not colour alone; each row's accessible name reads out sender, invite, last message, time and unread count.
- "Say hi" on a runner's profile still opens that conversation directly.
- Prototype states: all, unread only, searching, no chats yet, loading, offline. Every row opens the sample chat with Aasha.

### 5.5a Chat and invites

A one-to-one chat with a run invite you can answer inside the chat. Quick replies for the run itself: "Running late, 5 min", "I'm at the start", "Share my live run".

- An invite is a structured card, not just text, so time, place and pace can't be misread.
- "Invite" stays in the chat header, so a conversation can become a plan in one tap.
- The back arrow goes up to the Chats list.

### 5.6 Events

Search; filters for distance, date, city and difficulty; and a **List / Calendar / Map** segmented button. Each list card shows the date, place, distances, difficulty, how many from the community are going, the fee, and a lime **"You're going"** tag (with the distance) on events you've entered.

**Calendar view:** a month grid (December 2026 to March 2027 in the prototype, with previous/next). Dates with a race or group run get a dot; days you're going to are filled lime; today has a ring; the selected day has an ink ring. Tapping a day lists what's on underneath (time, place, "You're going" tag), and each item opens the event or the group run. An empty day says so and offers "Go to" your next one. It includes the group runs you've joined as well as races, and follows the same filters as the list.

- Difficulty is written as a word, not shown by colour alone.
- "31 from Runloop going" gives social proof without listing names.
- If no events match, the screen offers a one-tap "Clear filters".
- Going days are marked by fill and by the day's accessible name ("Sunday 20 December, 1 event, you're going"); a legend explains each mark.
- Sample data: Ursha is going to the Ratna Park Winter 5K (20 Dec), the Kathmandu Valley Marathon half (21 Feb), and group runs on 10 Dec and 3 Jan.

### 5.7 Event detail

Route map, date and start time, start location, distance options with their fees, an elevation profile for the selected distance, how many from the community are going, and Register.

- Choosing a distance updates the elevation chart and the fee in the fixed bottom bar.
- Register opens the organiser's site (marked with the external-link icon). Runloop doesn't take payments.
- "Find a training group for this race" links events to group runs.

### 5.8 Group runs

Two tabs:

- **Create:** day, time, meeting point, distance stepper, pace band and who can join.
- **Join:** open runs nearby showing spots left, pace and host.

Decisions:

- Meeting points are public places, not home addresses.
- A "Mixed / no one left behind" pace option makes groups welcoming for beginners.
- "Who can join" includes Women only.

### 5.9 Profile and privacy (Settings)

Location visibility (Everyone / Only connections / Off), live-run sharing with a trusted contact, and the usual settings.

- Each privacy choice explains in plain words who will see what.
- Toggles show On/Off as text, not just colour.

### 5.10 Dark variants

Home, Nearby and Event detail have dark versions in the prototype (§3.5).

---

## 6. Privacy and safety

- **Area, not location.** Other runners see a neighbourhood and an approximate distance ("Lazimpat · 0.8 km"), never a dot on your street.
- **Three visibility levels:** Everyone, Only connections (the default) or Off. Turning it off hides you from the map, but you can still join runs.
- **Live run sharing:** a trusted contact gets an SMS link to your live route and an alert if you stop moving for 10 minutes. It can switch on automatically for runs before 6 AM or after 7 PM.
- **Group runs:** public meeting points only, and a Women only option.
- **Blocking:** blocked runners can be managed from the profile screen.

---

## 7. Accessibility

Target: WCAG 2.2 AA.

- **Contrast:** all text passes 4.5:1 at its size against every surface it sits on (§3.1). Tertiary grey is never placed on lime.
- **Targets:** at least 48 px (Material); main actions 56 px, in the lower half of the screen. Chips are 40 px.
- **Not colour alone:** difficulty is written as a word, switches show On/Off text, selected chips and segments add a check mark, selected rows add a 2 px outline, and the active navigation destination has a pill indicator and a bold label.
- **Maps:** every map has a List view with the same results (Nearby, Events).
- **Text size:** never below 12 px, and 12 px only for captions. Layouts should reflow when the system font size is increased; this still needs testing on a device.
- **Outdoors:** "Higher contrast" is being evaluated for very bright sun (§3.1).

---

## 8. Content and tone

- Plain, friendly and short. Buttons say what happens: "Invite to run", "I'm in", "Can't make it", "Show runs near me".
- Social proof uses counts, not names ("31 from Runloop going").
- Units: km and min/km; prices in rupees. Times in 12-hour format with AM/PM.
- Place names are Kathmandu ones (Ring Road, Ratna Park, Tundikhel, Phulchoki, Shivapuri, Lazimpat, Maharajgunj, Chabahil) but they appear only in content, never in layout or component names.

---

## 9. Sample data

Every runner (apart from the signed-in user, Ursha Dangol), run, event name, date, fee, route, count and statistic in the prototype is **invented sample content**. Replace all of it before testing with real users or showing it publicly. The maps are drawn as simple shapes; the real product would use a map service.

---

## 10. Open questions

1. **Contrast:** keep the off-white background or switch to the "Higher contrast" option? (Compare them with the button in the prototype.)
2. **Map provider**, and how runners' areas are approximated on the server so that exact locations never reach the app.
3. **Event data source:** organisers listing events themselves, curated listings, or partnerships?
4. **Nepali language:** event names and places are Nepali, but the interface is English. Should there be a Nepali version? If so, Barlow has no Devanagari, so it needs a paired Devanagari face at matching weights (for example Mukta), with taller line heights.
5. **Photos:** real photos for profiles and events to replace the initials and colour placeholders.
