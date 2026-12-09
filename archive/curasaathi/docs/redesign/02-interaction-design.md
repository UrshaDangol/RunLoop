# 02 · Interaction design: jobs, hierarchy, states

Senior interaction design pass, 7 Dec 2026. Inputs: [DESIGN.md](../DESIGN.md), [DESIGN-REVIEW.md](../DESIGN-REVIEW.md), the prototype (screens captured with HOW-TO-VIEW). Base device is 360 × 640 dp (720 × 1280). Simple padding is 20 dp, so content is 320 dp wide.

**Rules used on every screen below**
- **R1:** one filled (primary) button on screen at a time. Everything else is outlined, text-only or a row.
- **R2:** answers (took / later / not taking) are buttons. Aids (hear it, pill details) sit with the information they explain, never inside the answer group.
- **R3:** if the user does nothing, the outcome is safe: we ring again, keep the data and share nothing new.
- **R4 (Simple dialogs):** the question is the title. **"Yes, <verb>" is always on top and "No, <verb>" is always below**, so the order never changes. Fill goes on the *safer* button. For a risky yes (skip, stop sharing, remove), "No" is filled. For a yes the user started themselves (allow sharing), "Yes" is filled.
- **R5 (honest status):** we only know whether a dose was *marked*, not whether it was *taken*. Alerts say "hasn't marked", never "hasn't taken".

---

## 1. Hari: full-screen reminder (§5.4)

**Job:** "Tell me which pill to take now, and let me answer in one tap."

**Problems found**
- Four actions compete. "Say it again" (an aid) sits on the same line as "Not taking it now" (an answer). Skip, the riskiest answer, is a 1-tap underlined link with no confirmation, and it is in the easiest spot to reach.
- Skip is riskier than it looks. It stops the re-alerts **and** means family is never told (§5.8). One accidental tap turns off the whole safety net.
- "Remind me in 10 minutes" wraps to 2 lines in English at 22 sp, and the Nepali label is longer still. A length of time is also harder to picture than a clock time.
- The "Reminder" chip, the time and the title "Time for your medicine" say the same thing three ways and use about 44 dp.
- On the last re-alert (30 min), "Remind me in 10 minutes" is false: no more reminders will come, and at 40 min the dose is Missed and Sarita gets a message.
- When Sarita changes a medicine, the change notice appears only on Home. Hari often meets the app *only* through this screen, so he could take the old dose.
- Nothing guards against a stray tap. The screen appears while he may be reaching to unlock the phone, so his first touch can land on "I took it".

**Pressure test of the lead's proposal**

| Proposal | Verdict |
|---|---|
| Two big answers: I took it / Later (10 min) | **Agree.** Label "Later" plus the clock time it will ring, as a 2-line button (see wireframe). The time is concrete and one word fits in Nepali. |
| "Hear it" moved up next to the time | **Agree it's information; disagree on where.** "बिहान ८:००" in 48 sp is about 230 dp wide, so a labelled chip won't fit beside it. Put it directly under the pill description it reads aloud, as a 56 dp labelled chip. Speech also starts by itself in Simple mode, so the label is "Hear it again". |
| Skip quiet, full width, spaced away | **Quiet and spaced away: yes. Full width: no.** A full-width hit area at the bottom (the easiest place for the thumb) catches stray taps. Make it a centred text button, as wide as its label (at least 200 dp) and 56 dp tall, with a 24 dp gap above it. |
| Confirm Skip in Simple | **Agree, and say what it costs.** "Your phone won't remind you again for this one" (and, if linked, "Sarita won't be told"). Use R4: "No, go back" is filled. |
| "I took both" for 2 pills | **Agree, and extend it.** 1 pill: "I took it". 2 pills: "I took both" (मैले दुवै खाएँ). 3 or more: "I took all 3". The number lets him check against the pills in his hand. |

**Further decisions**
- **Remove the chip.** The title carries the context: "Time for your medicine", or "Sarita asked to remind you" when she rang.
- **The answer block is pinned to the bottom. The information block scrolls.** At 1.3× and 2× font scale, or with 3+ pills, the answers never scroll away. When the pill list overflows, the title gives the count ("3 medicines at 8:00") and a fade plus "Scroll to see all 3" sits above the answers.
- **Touching the screen silences the chime but doesn't answer.** The first touch (or a volume or power key) stops the sound and speaks the reminder. The re-alert schedule keeps running, so silence is never an answer (R3).
- **Tap guard:** ignore taps for 600 ms after the screen appears.
- **A change by family shows on the reminder.** If a medicine on this reminder was changed since the last dose, its row gets a line: "**Now 2 tablets** · Sarita changed this (before: 1)". Seeing it here counts as seeing the change notice.
- **Partial doses** ("took one, not the other") aren't handled here; that would add a second decision. They are done per pill in the Today list (§3). Skip in a group asks about the whole group.
- **Last re-alert:** the caption under Later changes to "No more reminders after this" and, if linked, "Sarita gets a message at 8:40 if it isn't marked." This keeps the promise made in the consent dialog. Test the wording (see Open questions in §8).

**Wireframe: single pill (dp, top to bottom)**
```
┌ 360 ─────────────────────────────┐
│ status bar                    24 │
│ ── scrolls ───────────────────── │ pad 16
│        बिहान ८:००             58 │ display 48sp
│   औषधि खाने बेला भयो          40 │ title 28sp
│        [ pill 80–96 ]            │ gap 12
│   सेतो सानो चक्की — १ वटा     36 │ body-lg 24sp
│   खाना पछि · Amlodipine       27 │ caption 18sp
│   [ 🔊 फेरि सुन्नुहोस् ]       56 │ chip, content width, outlined
│ ── pinned ────────────────────── │ ≥16 flex
│ ┌ ✓ मैले खाएँ ───────────────┐ 72 │ PRIMARY filled
│ └──────────────────────────────┘ │ 12
│ ┌ ⏰ पछि                      ┐ 80 │ secondary outlined, 2 lines:
│ │    ८:१० मा फेरि बज्छ        │    │ 22sp label + 18sp caption
│ └──────────────────────────────┘ │ 24
│        अहिले खान्नँ           56 │ tertiary text, ≥200 wide, centred
└──────────────────────────────────┘ pad 12  → total ≈ 637 at 1.0×
```
**Multi-pill:** each pill row is 72 dp (56 dp icon, body-lg plus caption), with 8 dp between rows. Title: "२ वटा औषधि खाने बेला" / "Time for 2 medicines". Primary: "मैले दुवै खाएँ / I took both".

**Skip confirmation (Simple; in Standard, an Undo snackbar instead)**
```
  Not taking your 8:00 medicine?           title 28
  Your phone won't remind you again        body 22
  for this one. Sarita won't be told.      (only if linked)
  [ Yes, I won't take it now ]   72  outlined
  [■ No, go back ■]              72  filled (R4)
```

**States**
| State | Behaviour |
|---|---|
| Ringing (0 min) | Chime ramps up, vibrates, speaks after 0.7 s (Simple) |
| Touched, unanswered | Sound stops. Screen stays. Re-alert at +10 continues |
| Rung by Sarita | Title "Sarita asked to remind you". Answers are the same |
| Re-alert 2 and 3 | Same screen. Caption under the time: "2nd reminder" |
| Last re-alert | Later caption: "No more reminders…" plus the family line if linked |
| Taken | Full-screen check for 1.5 s ("Done · taken 8:05"), then Home with snackbar "Undo" (56 dp) for 10 s. If Sarita rang, the done screen adds a quiet "Call Sarita" |
| Later | Closes. Toast "I'll ring again at 8:10" |
| Skip confirmed | Closes. Snackbar "Marked as not taken now · Undo" |
| Already answered elsewhere | If Sarita marked it, or it was taken from Home, close the screen with "Already marked by Sarita" |
| Offline | No change. The reminder is fully local |

---

## 2. Hari: Home (§5.2)

**Job:** "What do I take now, and have I taken it?"

**Problems found (stacked state, captured):** the change notice comes first and its filled "OK, I understand" is the loudest button on the screen. Below it, the missed card has a second "I took it". The **due-now dose is pushed below the fold**. That makes 3 full-width cards and 5 big buttons before "All of today's medicines". The missed card asks "Did you take it?" but offers only a Yes, so it nags all day. The progress line and the "All of today's medicines" button describe the same list twice.

**Decision: one "Now" slot, then a short queue.**
Priority when several compete. The highest becomes the **Now card**, the only filled button on screen (R1):
1. **Due now** (ringing or snoozed).
2. **Missed, unanswered:** the most recent group.
3. **Change notice** from family.
4. **Next upcoming** (no button: "I'll remind you at 1:00"), or **All done**.

Everything else below the Now card becomes a **compact card** (max 2, one outlined 56 dp button each). With 3 or more, show "2 more things to check ›", which opens the Today list.
- **Merge rule:** if a change notice is about a medicine in the Now card, it becomes one line inside that card ("Now 8:30 · Sarita changed this") and not a separate card.
- **Missed card:** two answers. "Yes, I took it" (asks "at 8:00 or just now?" if more than 60 min late) and "No" (a text button that records Missed and shows "OK. Your next medicine is at 1:00"). Keep the safety line "If not, take it only if your doctor said that is OK". **Expiry:** the card disappears once the same medicine's next dose is due, so it can't lead to a double dose. The record can still be corrected in History.
- **Bottom of Home:** merge the progress line and the "All of today's medicines" button into one tappable **Today row** ("Today: 2 of 5 taken · next 1:00 ›"). **Call Sarita** stays a 72 dp outlined button because it is his lifeline. **More** becomes a quieter 56 dp row. That is 3 calm controls instead of 3 identical big buttons.

**Wireframe (due now + missed + change notice)**
```
┌ 360 ───────────────────────────────┐
│ नमस्ते, हरि बा                40 │ title
│ सोमबार, २२ मंसिर              27 │ caption        gap 16
│ ┌ NOW (due-tint, 2dp due border) ┐ │
│ │ 🔔 अहिले खाने · बिहान ८:००     │ │ eyebrow 22 + time 40sp
│ │ [pill 64] सेतो सानो चक्की — १ │ │ 72/row
│ │ ✎ अब ८:३० · सरिताले बदल्नुभयो │ │ merged change line 18sp
│ │ ┌■ ✓ मैले खाएँ ■──────────┐ 72 │ │ ONLY filled button
│ └────────────────────────────────┘ │ gap 16
│ ┌ waiting (white, 1dp border) ───┐ │
│ │ ७:००को औषधि खानुभयो?           │ │ body-lg
│ │ [pill 40] क्रिम रङको लाम्चो…  │ │
│ │ [ हो, खाएँ ] 56 outlined   होइन │ │ No = text button, 12 gap
│ └────────────────────────────────┘ │ gap 24
│ ┌ आज: ५ मध्ये २ खाइसक्नुभयो  ›  ┐ 72 │ Today row (list icon)
│ ┌ 📞 सरितालाई फोन गर्नुहोस्       ┐ 72 │ outlined
│   ⋯ थप (More)                 › 56 │ text row
└────────────────────────────────────┘
```

**States:** first run with no medicines ("Add your first medicine": the Now card becomes a filled button that opens the wizard) · next upcoming · due · missed · all done ("All done for today", Today row still visible) · just taken (Now card shows "✓ Taken 8:05" for 5 s next to the Undo snackbar, then moves to the next dose) · no contact (Call hidden; More → My family → Add) · not synced (Hari's phone shows nothing; sync is invisible to him).

---

## 3. Hari: Today list and More menu

**Today, job:** "See my whole day; fix one pill."
Problems: rows that are already taken or skipped can't be corrected, so there's no undo once the snackbar is gone. Missed rows offer "Mark as taken" without the doctor safety line. The list doesn't open at the current time.
Decision:
- Group header shows status: "8:00 · 1 of 2 taken". The list opens scrolled to the current group.
- Only **due** rows get a filled "I took it". **Missed** rows get an outlined "I took it" plus the safety line, once per group.
- Every row is tappable and opens a **dose sheet** (big buttons): "I took it" / "I didn't take it" / "Close". On a taken row it reads "Taken 8:05 — that's wrong, undo". This is also where **partial groups** are fixed.
- Rows: 64 dp minimum, 52 dp pill icon, status as word + icon + colour.

**More, job:** "Find the rare things."
Problems: 7 items. "Add medicine" duplicates the button in My medicines. Report (PDF) is very rare for Hari. My family only appears when a contact exists, so there's no way to add one.
Decision: **5 items, ordered by how often he'll use them:** My medicines (holds Add medicine as its filled button) · History (holds "Make a PDF for the doctor" at the top) · My family (always shown, with an empty state) · Settings · Help. Rows are 72 dp, with icon 28 + label 22 sp + chevron.

---

## 4. Hari: add-medicine wizard (§5.3)

**Job:** "Set up this pill correctly, with it in my hand."

**Problems:** the "When" step pre-selects Morning, and food pre-selects "After food". Tapping Next without reading saves the wrong schedule, a hidden default on a safety-critical field. There is no "doesn't matter" food option, so for many medicines the honest answer is missing and "After food" gets stored. Hari mostly skips the Name step, but a helper wants it. Back on step 1 drops what he entered without asking. There is no course length (DESIGN-REVIEW asked for it).

**Decision: 6 → 5 steps.** Cut a step, not a safety check.
| # | Step | Change |
|---|---|---|
| 1 | What does it look like? | Keep. Photo is the filled button. Shape grid, then colour swatches appear on the same screen after a shape is picked |
| 2 | How many each time? | Keep (dose is safety-critical, so no passive default). The stepper starts at 1 but shows "Is this right?" until touched or Next is tapped |
| 3 | When? | **No pre-selection.** Next is disabled with the reason "Choose at least one time" |
| 4 | Before or after food? | **No pre-selection. Add a 5th option, "Any time / जुनसुकै बेला".** |
| 5 | Check and save | The summary sentence, plus Hear-it. Each line has "Change" (56 dp). **Optional rows:** "Name: Add (or say it)" and "How long: every day, no end · Change". Save is filled. |

Name moves into step 5 as an optional row. It is no longer a forced stop, and the helper still finds it.
Layout per step: top bar Back (56) · "Step 2 of 5" · question title 28 sp · progress segments 6 dp. Answers scroll. **Next is pinned at the bottom (72 dp, filled).**
**States:** unanswered (Next disabled + reason) · photo taken (shape/colour hidden behind "Use shape instead") · camera denied (fall back to shape, with a plain sentence) · leaving mid-way ("Stop adding this medicine?", R4, "No, keep going" filled) · saving · saved (toast "Saved. I'll remind you at 8:00", back to Home) · duplicate (same shape+colour+time already exists: "You already have a white round tablet at 8:00. Add another?").

---

## 5. Hari: My family, consent, change notice (§5.8)

**My family, job:** "See who can see my medicines, and call or stop them."
Problems: the card says Sarita "can see… and gets a message" but leaves out "can change your medicine times", which the consent promised. Hidden when there's no contact. Single person only.
Decision: one card per person (up to 3). Each card has:
- name + relation
- **what they can do, as 3 icon lines:** sees taken/missed · gets a message if missed · can change times and dose
- state ("Sharing since 7 Dec")
- **Call** (72 dp outlined)
- **Stop sharing** (text button, R4 confirm with "No, keep sharing" filled)

Not linked yet: "Let Sarita see my medicines" is filled. Empty: "Add someone to call" (filled).

**Consent dialog, job:** a real yes or no.
Problems: one long paragraph. He has to parse three different permissions in one sentence.
Decision: title "Let Sarita see your medicines?", then the **same 3 icon lines as the My family card** (so what he agreed to matches what he can check later), then "You can stop this any time in My family." Buttons: [■ Yes, allow ■] 72 / [No, not now] 72 outlined. The yes is filled because he started this himself (R4).
**States:** waiting for Sarita (code screen, expires 10 min → "This number has expired. Get a new one" filled) · a reminder fires during consent (the reminder wins; consent shows again afterwards) · ignored (no answer means **nothing is shared**, R3) · said no (toast "Not shared. You can still call Sarita") · said yes (toast + My family).

**Change notice, job:** "Know what changed so I take the right thing."
Decision:
- Follows the Home priority and merge rules (§2) and **also appears on the next reminder for that medicine** (§1).
- Multiple changes are combined into one card (max 3 rows, then "and 1 more").
- Each row: pill 56 · **Now: 8:30** (bold, body-lg) · *Before: 8:00* (caption) · Sarita's optional note ("Doctor's advice").
- Buttons: [■ OK, I understand ■] 72 (filled only when it's the Now card, otherwise outlined) and **"Call Sarita"** as a text button for when he is unsure.
- Seen on the reminder = acknowledged. Sarita sees "Seen by Hari Ba 8:31" (closes her loop).

---

## 6. Sarita: caregiver (Standard mode, 48 dp targets, 16 dp padding)

**Family home, job:** "Is he OK? If not, what do I do now?"
Problems: "See today" is the only filled button in every state, even when something is wrong. "Not taken" claims something we can't know (R5).
Decision: the person card's filled action **depends on the state**:
| State | Status line | Filled | Outlined / text |
|---|---|---|---|
| On track | ✓ "On track · 2 of 5 marked · next 1:00 PM" | none | See today ›, Call |
| Ringing now | 🔔 "His 1:00 PM reminder is ringing" | none | See today ›, Call |
| Missed | ⚠ "8:00 AM not marked yet · Amlodipine, Metformin" | **Ring his phone** | Call · text: "He told me he took it" |
| Rang (cooldown) | "You rang at 8:52 · ring again from 9:02" | **Call** | See today › |
| No sync | ⓘ "No update since 8:05 · his phone may be offline" | none | Call |

The ring cooldown is 10 min, which stops her ringing repeatedly (and him feeling nagged). Recent alerts below: newest first. Resolved ones are greyed with "Sorted 8:55".

**Alert notification, job:** decide in one glance.
Decision: title "Hari Ba hasn't marked his 8:00 AM medicine" (R5). Body: names + "His phone reminded him 3 times." **Actions: Ring his phone · Call** only. **Remove "Mark taken" from the notification**: one tap from the notification shade, with no context, is how false records get made, and it is the 3rd button where a "dismiss" thumb lands. Marking happens in the app with a confirm sheet. Follow-up "took it at 8:50" goes on a quiet channel and auto-resolves the first alert.

**Person → Today, job:** act on the one open dose.
Problems (captured): "Ring again / Mark taken" are repeated on **every** open row, including a dose that is *ringing right now*. The actions apply to the whole time group but are drawn per pill.
Decision:
- Group rows by time.
- A **Missed** group gets one action strip at the group header: [Ring his phone] [Call] + text "He told me he took it".
- A **Due** group shows only "Ringing on his phone now", with no actions.
- Taken rows show "by you" / "by Hari Ba".

The "He told me" sheet: title "Did Hari Ba take his 8:00 AM medicine?", choices **"Yes, at 8:00"** / **"Yes, just now (8:52)"** (48 dp each), Cancel as text. Undo snackbar after.

**Change sheet, job:** change safely, from far away.
Problems: native time inputs only. You can't add or remove a time, or pause. No preview of what he will see. Saves instantly with no undo. Unclear when it starts (today's 8:00 already taken?).
Decision: sheet with
- Times as rows: time · Change · ✕, plus "+ Add a time".
- Dose stepper.
- "Pause this medicine" switch with an On/Off word.
- Optional note chip: "Doctor's advice".
- **Preview box:** "His phone will show: Now 8:30 · Before 8:00."
- "Starts: today's 8:30 dose" (or "tomorrow", if today's dose is already marked).
- [Save change] filled. Cancel as text.

After saving: snackbar "Changed · Undo" (10 s), then the line "Waiting for Hari Ba to see it", which becomes "Seen 8:31".
Offline: "Saved. It will reach his phone when it's online." Never shown as applied until it syncs.

---

## 7. Sita: Standard Today (major issue only)

- **Tapping a row marks it taken, including upcoming doses** (a tap on the 9 PM row at 1 PM marks it taken). Scrolling and reading taps turn into false records. **Decision:** a row tap opens the dose sheet. Due and missed rows get a 48 dp **✓ Take** button on the right instead of ⋮. A period header with 2 or more due doses gets "Take all 2". Keep ⋮ for skip / reset / edit.
- The FAB covers the last row (seen in the screenshot). Add 88 dp of bottom padding to the list.

---

## 8. Spec changes (DESIGN.md)

| § | Change |
|---|---|
| §1 table, Add medicine | "5-step wizard" → **5 steps: look · how many · when · food · check (with optional name, how long)** (the current text says 5 but lists 6) |
| §1 table, Confirmations | Add R4: Yes on top / No below everywhere; fill on the safer button |
| §2 | Add principle 9: **one filled button per screen** (R1) and principle 10: **we report "marked", not "taken"** (R5) |
| §5.2 Simple Home | Replace the wireframe with §2 above. Add the Now-slot priority (due > missed > change > next), the merge rule, max 2 compact cards, a two-answer missed card with expiry, and the **Today row** replacing progress + "All of today's medicines" |
| §5.2 More | 5 items: My medicines · History (holds the PDF) · My family (always) · Settings · Help |
| §5.2 grouped doses | Group labels "I took it / I took both / I took all N". Per-pill ticks move to the Today list dose sheet |
| §5.2 Standard | A row tap opens the sheet, never marks taken. Explicit ✓ Take on due/missed rows. "Take all N" per period. 88 dp list bottom padding |
| §5.3 | Steps as in §4. **No pre-selected time or food.** Add the food option **"Any time"**. Add an exit confirm and a duplicate check |
| §5.4 wireframe | Replace with §1: no chip; information scrolls, answers pinned; "Hear it again" chip under the description; Later = 2-line "Later / rings again at 8:10" (80 dp); Skip a centred text button (≥200 × 56 dp), 24 dp above it, **confirmed in Simple** |
| §5.4 behaviour | Add: touch silences without answering; 600 ms tap guard; family change line on the reminder; last-alert caption; done screen 1.5 s + Undo 10 s; "already marked" close |
| §5.8 escalation table | Notification copy "hasn't **marked**". Actions **Ring his phone · Call** (remove Mark taken from the notification) |
| §5.8 Ring his phone | 10-min cooldown with a visible reason |
| §5.8 Changes made by family | Combined notice; shown on the next reminder; "Seen" receipt to Sarita; optional "Doctor's advice" note; preview + start time + undo in the change sheet; add/remove time and pause |
| §5.8 Caregiver screens | The filled action follows state (table in §6). Person Today: actions once per missed time group, none on ringing doses. Rename "Mark taken" → **"He told me he took it"** |
| §5.8 Linking | Consent and My family share the same 3 icon lines; My family lists "can change times and dose"; no answer = nothing shared |
| §6 | Add "Undo" to the state table as a required state for take / skip / change |
| §10 Open questions | Add: test the last-reminder "Sarita gets a message at 8:40" line (honest nudge, or does it feel like being watched?); test whether "Later" + clock time beats "in 10 minutes" |
