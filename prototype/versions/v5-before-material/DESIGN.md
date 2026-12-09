# Runloop — Design Spec

A mobile app that helps runners find people to run with nearby and discover running events, from community 5Ks to marathons and trail races. It launches in Kathmandu, and nothing in the design is tied to one city. Version 0.1, December 2026.

This document is the source of truth for how Runloop looks and behaves. When code and this file disagree, either fix the code or update this file on purpose.

- **Prototype:** [`prototype/`](../prototype/) (served on :4323), one clickable phone starting at onboarding.
- **Visual doc with screenshots:** [`docs/index.html`](index.html) and [`docs/screens/`](screens/) (served on :4324).
- **Case study:** a separate page, [`docs/case-study.html`](case-study.html): problem statement, goals and non-goals, users, assumptions to validate, information architecture (sitemap, navigation model, key flows), key decisions, how the design evolved, success metrics and next steps.
- **Format:** mobile, 390 × 844, light and dark. 10 screens (102 states) plus dark variants.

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
2. **One hand, mid-run.** Every target is at least 44 px. Main actions are 52–60 px tall and sit in the lower half of the screen. Chat quick replies mean no typing while running.
3. **Private by default.** The map shows neighbourhoods, never exact spots. Location sharing has three plain choices. Safety features are on the profile screen, not hidden in a submenu.
4. **Local content, portable layout.** Kathmandu appears only in the content: place names, rupees and events. Layouts, units and components work in any city.
5. **Minimal and classy.** Borderless white cards, grouped lists divided by hairlines, pill-shaped buttons and chips, and quiet navigation. No colour bands, coloured tags or decoration. Lime is kept for the one main action.

---

## 3. Visual system

### 3.1 Colour

Colours are assigned **by importance**: the more a piece of the screen matters, the higher its contrast. There is one black (`#1D1D1D`) and one accent (lime). **Lime is only ever a fill with black text on it, never text or a thin line.**

**Actions**

| Level | Token | Light | Dark | Use | Contrast |
|---|---|---|---|---|---|
| 1 · Primary | `--acc` + `--on` | `#C6F21C` fill, `#1D1D1D` text | same | One main action per area: Invite to run, Register, Post run. Also selected chips and the active state | 12.9:1 |
| 2 · Secondary | `--ink` outline | `#1D1D1D` | `#F2F2F2` | The alternative action: Say hi, Join, Can't make it | ≥ 13:1 |
| 3 · Tertiary | text link | text colour, no box | same | Change, See all, I already have an account | ≥ 13:1 |

**Text**

| Level | Token | Light | Dark | Use | Contrast |
|---|---|---|---|---|---|
| 1 · Primary | `--ink` | `#1D1D1D` | `#F2F2F2` | Headings, names, numbers, button labels | 13.9–16.9:1 |
| 2 · Secondary | `--mute` | `#4A4A4A` | `#C4C4C4` | Supporting lines: place, distance, descriptions | 7.2–9.7:1 |
| 3 · Tertiary | `--ink3` | `#666666` | `#A0A0A0` | 12 px captions, stat labels, map labels, sample-data notes. Never on lime | 4.7–6.4:1 |

**Surfaces (back to front)**

| Level | Token | Light | Dark | Use |
|---|---|---|---|---|
| 0 · Page | `--bg` | `#F3F4EF` | `#1D1D1D` | Screen background |
| 1 · Card | `--sf` | `#FFFFFF` | `#282828` | Cards, sheets, the tab bar |
| 2 · Inset | `--sf2` | `#E8EAE3` | `#333333` | Stat tiles, tags, date blocks inside cards |
| Edge | `--line` | `#D2D2CC` | `#444444` | Outlines on buttons, chips and inputs |
| Hairline | `--hair` | `#E4E4DE` | `#333333` | Dividers inside grouped lists, the tab bar edge. Cards themselves have no border |

**Information (not actions)**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--blue` | `#1F4FE0` | `#86A6FF` | Routes and "you are here". Never used for buttons |
| `--map` | `#E3E7DA` | `#252525` | Map land |
| `--park` | `#C9E0AC` | `#1D3323` | Parks |
| `--water` | `#AFCDEE` | `#1A3452` | Water |
| `--road` | `#FFFFFF` | `#3A3A3A` | Roads |

Contrast figures are WCAG ratios measured against every surface the colour sits on. All text passes AA (4.5:1) at its size.

**Higher contrast (still open):** a "Higher contrast" button in the prototype previews a white background with darker secondary text (`#3D3D3D`) and borders, for very bright sun. The off-white background and lime haven't changed.

### 3.2 Typography

- **Barlow Semi Condensed 700** for headings, stats and dates.
- **Barlow 500** for body text and labels; UI text is semibold (600). Bold is kept for the display face.
- Use only these sizes:

| Size (px) | Use | Sample |
|---|---|---|
| 44 | Onboarding headline | Find your people. |
| 34 | Screen titles (profile, event) | Kathmandu Valley Marathon |
| 28 | Screen titles, big stats and dates | 5:40 /km |
| 22 | Section headings, card stats | Runs near you today |
| 18 | Emphasised body text, list titles | Ratna Park easy loop |
| 16 | Body text, buttons | Meet at the Bhrikuti Mandap gate |
| 14 | Secondary text, chips, tab labels | 1.2 km away · 14 going |
| 12 | Captions and small print only (the minimum) | Sample data |

### 3.3 Spacing, shape and touch

- **Side margin:** 24 px. Sections are 28–32 px apart. Spacing steps: 4 / 8 / 12 / 16 / 24 / 32.
- **Corner radius:** 16 px on cards and grouped lists. Every button and chip is a full pill.
- **Borders:** 1 px everywhere. Cards are separated by colour, not outlines.
- **Touch:** minimum tap target 44 px; main buttons are 52–60 px.

### 3.4 Icons

22 px line icons with a 1.6–1.9 px stroke, always next to a text label in navigation.

### 3.5 Dark mode

The same layout and the same lime. Surfaces step up in brightness from the background (`#1D1D1D` → `#282828` → `#333333`), and routes switch to a lighter blue (`#86A6FF`) so they show up on the dark map.

---

## 4. Components

| Component | Rules |
|---|---|
| **Main button** | Lime fill, ink label, 52–60 px tall. At most one per screen area ("Invite to run", "Register", "Post run"). |
| **Secondary button** | 1 px grey outline pill, no fill ("Say hi", "Join", "Invite"). Fills with ink once done ("Going"). |
| **Filter chip** | 40 px pill. Off: no fill, grey outline, grey text. On: white fill, 1 px ink outline, ink text. On the Events screen, tapping a chip steps through its options. |
| **Segmented toggle** | Map/List and Join/Create. The selected side is a white pill with a soft shadow on a grey track. |
| **Tab bar** | 5 labelled tabs: Home, Runners, Events, Chats, Profile. The active tab is ink with a short bar above it; the others are tertiary grey. No fill. |
| **Grouped list** | One white card with 16 px corners holding rows divided by hairlines: runs, events, routes, runners, settings. Replaces separate bordered cards. Dates and times sit in a fixed 44 px column as plain text, not in a box. |
| **Runner pin** | 48 px initials circle with a white ring. The selected pin is 60 px with a lime ring and opens a preview card. |
| **Date block** | Month abbreviation above a large day number. Used for events and run times in every list. |
| **Invite card** | An item in the chat: route preview, time, meeting point, pace, and "I'm in" / "Can't make it". After answering it shows the choice and a "Change" link. |
| **Toggle (settings)** | Shows On/Off as text, not just colour. |
| **Avatars** | Initials on muted tones until real photos replace them (§10). |

---

## 5. Screens

Navigation is the 5-tab bar (§4). Onboarding comes first; everything else is reachable from the tabs.

### 5.1 Onboarding

Four short steps: **running level**, **usual pace**, **preferred distances** (you can pick several) and **neighbourhood**. Then a summary and "Show runs near me".

- One question per screen, answered with big option cards. No typing until the location step.
- Continue stays disabled until you choose, and you can always go back.
- The location step says up front that others only see your area.

### 5.1a Log in

"I already have an account" on the welcome screen opens **Log in**: phone number or email plus password, or a 6-digit one-time code by text. "Forgot password?" sends a reset link. Success goes straight to Home.

- Visible labels, correct autofill types and a Show button on the password.
- Errors sit under the field; a wrong password shows tries left, and too many wrong tries pause password login for 15 minutes (one-time code still works).
- No account found → offers "Create an account". The reset screen never reveals whether an account exists and masks where it sent the link.
- Prototype states: empty, filled, show password, missing details, logging in, code, wrong code, forgot, reset sent, wrong password, not found, locked, offline. The prototype panel's "Start as" chips jump to New user (onboarding) or Returning user (Log in).

### 5.2 Home

Answers **"who can I run with today?"** In order: weather and air quality, a lime "Find a running partner" card, today's runs nearby, upcoming events, and a link to start a group run.

- Air quality is shown up front. It matters in Kathmandu and changes whether people run.
- Join works from the run card itself, with no detail screen in between.
- Only one lime card per screen, so the main action is obvious.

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

### 5.5 Chat and invites

A one-to-one chat with a run invite you can answer inside the chat. Quick replies for the run itself: "Running late, 5 min", "I'm at the start", "Share my live run".

- An invite is a structured card, not just text, so time, place and pace can't be misread.
- "Invite" stays in the chat header, so a conversation can become a plan in one tap.

### 5.6 Events

Search; filters for distance, date, city and difficulty; and a List/Map toggle. Each card shows the date, place, distances, difficulty, how many from the community are going, and the fee.

- Difficulty is written as a word, not shown by colour alone.
- "31 from Runloop going" gives social proof without listing names.
- If no events match, the screen offers a one-tap "Clear filters".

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
- **Targets:** at least 44 px; main actions 52–60 px, in the lower half of the screen.
- **Not colour alone:** difficulty is written as a word, toggles show On/Off text, selected chips change outline and text as well as fill, and the active tab has a bar as well as a colour change.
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
