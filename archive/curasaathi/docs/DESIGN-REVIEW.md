# UX review: Figma mockups v1 (Home, Schedule, History, Profile)

Reviewed 7 December 2026 against [DESIGN.md](DESIGN.md). This review focuses on **usability for Hari Ba**: an elderly user, not tech-savvy, who reads Nepali first. It looks at visual polish only where polish affects usability.

![Mockups v1](assets/mockups-v1.png)

---

## Summary

The look is calm and well organised. The parts most likely to fail an elderly user are the **actions** and the **wording**, not the colours:

1. The most important action, "I took my medicine", is a pair of small, unlabelled ✕ / ✓ circles, repeated for every pill.
2. The design never answers the question "**What do I take right now?**" The Next dose card shows a time but no medicine, and the list below it is mixed up.
3. The sample data contradicts itself in several places, which would confuse testers and break trust.
4. There is no Nepali and no Nepali calendar date, and most text is 11–14 px, below DESIGN.md's 18 sp minimum for Simple mode.
5. The two screens that matter most are missing: the **full-screen reminder** and **adding a medicine**.

**What to keep:** pill photos, labelled bottom tabs, the **Call daughter / Call clinic** contacts, refill countdowns ("4 Days Left"), course progress ("Day 6 of 10 · Ends July 2"), the "Read reminders aloud" setting and the History filters. These are good UX decisions.

---

## Problems ranked by severity

### Critical: would cause missed or wrong doses

| # | Where | Problem | Why it hurts Hari Ba | Fix |
|---|---|---|---|---|
| C1 | Home, each pill row | ✕ and ✓ are icon-only circles about 36 px wide, about 10 px apart. | He can't tell what ✕ means: missed, skip, delete? The buttons are too small and close together for unsteady hands, so mis-taps are likely, and nothing confirms what happened. | Replace them with **one full-width labelled button**, "✓ I took it" (72 dp). Move Skip into a less prominent text link or a menu. After a tap, show the row as **Taken 8:05** and an **Undo** bar. |
| C2 | Home, "Next dose" card | It shows "Morning \| 7:00 AM" with an arrow, but **not which pills**, and there is no action. | The most important card answers only half the question, and the arrow leads to an unknown place. | Make this card the dose itself: time, pill photos, "1 tablet, after food", and the **I took it** button. If several pills are due together, add a single "I took all 3" button. |
| C3 | Home, Today's schedule | Pills marked "After Lunch" and "After Dinner" are listed under **Morning \| 7:00 AM**. | He may take lunch and dinner pills in the morning. | Group pills by the time they're actually taken: Morning / Afternoon / Evening / Night. Each group shows only its own pills. |
| C4 | Missing screens | There is no full-screen reminder or Add medicine flow. | Reminders and adding medicines are the two jobs the app exists for. | Design the reminder (DESIGN.md §5.4) and the 6-step wizard (§5.3) next. The prototype already has both working. |
| C5 | History | You can't correct a "Missed" dose. | If he took it but forgot to tap, the record (and the doctor's PDF) is wrong for good. | Tap a row and choose "I did take it" plus a time. |

### High: confusing, likely to need help from family

| # | Where | Problem | Fix |
|---|---|---|---|
| H1 | Header on all tabs | The 🔔 and 📞 icons have no labels. The bell could mean notifications or reminder settings, and the phone duplicates the Profile contacts. | Remove the bell. Turn 📞 into a labelled **"Call Sarita"** button. If Hari Ba has a caregiver it's his lifeline, so put it on Home, one tap away. |
| H2 | Home | The "+" button has no label. | Use a labelled button: **"+ Add medicine"**. In Simple mode it lives in a menu, so it can't be tapped by accident. |
| H3 | Home | The accordion (˅) hides doses. | Hidden content is invisible to new users. Show all of today's groups expanded and let the list scroll. |
| H4 | Text size | Body text is about 16 px and secondary text about 11–13 px ("After Breakfast \| 1 Tablet", "Primary caregiver", "Chime \| Snooze 10 min"). | In Simple mode the minimum is 18 sp, body text is 22 sp and dose details are 24 sp (DESIGN.md §3.2). Design Simple mode at real size, because these mockups are Standard-size even with "Simple Mode" switched on. |
| H5 | Language | The app is English only, the language row reads "English \| **Nepal**" (a country, not a language), and dates are AD only. | Nepali should be the default, with the row reading **नेपाली / English**. Show Nepali (BS) dates, e.g. *सोमबार, २२ मंसिर*. Mock up the Nepali version too, since Nepali text runs 20–40% longer. |
| H6 | Schedule tab | The reports (Download buttons) sit under *Schedule*, and the week strip doesn't change anything on the screen. | Move reports to History, or to their own Report screen for Sita. Either remove the week strip or make tapping a day show that day's doses. |
| H7 | Report | It only offers fixed "This week" and "Monthly" downloads, with no preview and no sharing. | Sita needs a date range, a medicine picker, the report language, a **preview**, and **Share** (WhatsApp, Gmail) alongside Save. See §5.6 of DESIGN.md. |
| H8 | Profile → Simple Mode | The mode is a small toggle with a 🔍 icon (which means search), buried in Profile. | Ask which mode during first-time setup ("I need it simple" / "I'm comfortable with apps"). In settings, show two labelled choices, not a toggle. |
| H9 | Toggles | The switches are small and their state is shown by colour only. | Add **On / Off** text next to each switch, and make the whole row tappable. |

### Medium: polish that affects comprehension

| # | Where | Problem | Fix |
|---|---|---|---|
| M1 | Colour | Terracotta `#C36F57` is used for the Next dose card, the week strip, adherence, refill warnings and "Missed". White text on it is **3.66:1**, which fails WCAG AA for small text ("NEXT DOSE", "6 day streak · 3 missed doses"). Using one colour for "next", "summary" **and** "problem" teaches users nothing. | Reserve warm colours for "due now" and warnings only. Use teal `#456973` (white text 5.96:1, passes) or the DESIGN.md palette for neutral summary cards. |
| M2 | Pill images | The images are **stock packaging photos** (e.g. a blister of mixed-colour pills for Vitamin D). | Show the **user's own pill**, photographed during setup, or a shape + colour icon. Packaging doesn't help him recognise the pill in his hand. |
| M3 | Separators | Lines like "After Breakfast \| 1 Tablet" use a pipe. | Screen readers announce "vertical bar". Put the dose amount and food timing on separate lines, or use a middle dot " · ". |
| M4 | Section labels | Labels like "CONTACTS", "ACCESSIBILITY" are small, letter-spaced capitals. | Use sentence case at caption size. Capitals are harder to read, and Devanagari has no case. |
| M5 | History | Times mix two meanings: "8:12 AM" (time taken) and "3:30 PM" (time scheduled, for missed doses). | Show both clearly: "Due 8:00 · Taken 8:12". |
| M6 | History | "6 day streak" | Streaks can make older users feel guilty when they break one. Use a neutral line: "Taken 29 of 30 this month". |
| M7 | Profile tab name | The tab is called "Profile" but holds settings, contacts and help, with no profile info. | Rename it **Settings & help**, or **More** in Simple mode. |

### Content and data errors (fix before user testing)

- The header says **Fri, June 27**, but the week strip highlights **F 28**. (27 June 2026 is actually a Saturday.)
- History shows **"Today, July 15"** above **"Yesterday, July 16"**: wrong order, and a different month from the header.
- "Antoprazole" should be **Pantoprazole**. "Equate" is a store brand, not a medicine name.
- Amoxicillin "3x Daily" appears once on Home, labelled "After Lunch".
- The Morning header uses a ☀️ emoji, which renders differently on each Android version. Use an icon from the same icon set.

---

## Proposed Home (Simple mode), same visual style, UX-first

```
┌───────────────────────────────┐
│ सोमबार, २२ मंसिर                  │  caption 18
│ नमस्ते, भक्त जी                    │  title 28
│ [ 📞 छोरी सरितालाई फोन गर्नुहोस् ]   │  labelled, 56 dp (if caregiver set)
├───────────────────────────────┤
│ ▌अहिले खाने औषधि · बिहान ७:००       │  due-now card (warm tint)
│  [photo] Vitamin D               │
│          १ चक्की · खाना पछि         │  24 sp
│  [photo] Ramipril                │
│          १ चक्की · खाना पछि         │
│ ┌───────────────────────────┐ │
│ │ ✓  मैले दुवै खाएँ               │ │  72 dp, full width
│ └───────────────────────────┘ │
│    १० मिनेटपछि सम्झाउनुहोस्         │  secondary
├───────────────────────────────┤
│ आज: ५ मध्ये २ खाइसक्नुभयो            │  words, not only a ring
│ दिउँसो १:००  Amoxicillin, Equate  ›  │  later groups, collapsed
│ राति ९:००   Ramipril             ›  │  to one line each
└───────────────────────────────┘
   [ आज ]  [ औषधि ]  [ इतिहास ]  [ थप ]   labelled tabs (Standard only)
```

What changes:
- **One clear thing to do.** "What do I take now?" is answered at the top, with one big button.
- **The rest of the day is visible but quiet.** Each later dose time takes a single line.
- **Help is one tap away.** The caregiver call button has a label.

---

## Where your design and DESIGN.md differ

| Topic | Mockup | DESIGN.md | Recommendation |
|---|---|---|---|
| Caregiver contacts | Profile has Call buttons | Now in the spec as §5.8 *Family and caregivers* | **Adopted.** v1 ships the labelled Call button. v1.1 adds linking with the patient's consent, missed-dose alerts, and Ring again / Mark taken. |
| Bottom tabs in Simple mode | Present | No tab bar in Simple | Four labelled tabs are acceptable. Keep them, but make Home do all of the daily work so the other tabs are optional. |
| Colours | Teal `#456973` + terracotta `#C36F57` | Teal `#0B5E57` + warm neutrals | Either teal works. Keep terracotta for "due now" and warnings only (M1). |
| Course length ("Day 6 of 10") | Present | Only in the Standard-mode form | **Adopt it.** It's great for antibiotics. Add it to the Simple wizard as an optional "For how many days?" step. |

---

## Next steps

1. Fix C1–C3 on Home, and design the reminder (C4) in the same visual style.
2. Make a Nepali, Simple-mode version of Home at real text sizes (H4, H5).
3. Correct the sample data, then test with 3–5 people aged 65+ on a budget Android phone. Ask them to do three tasks: "Take your morning medicine", "You forgot to tap yesterday, fix it", and "Call your daughter".
