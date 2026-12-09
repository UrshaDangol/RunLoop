# Redesign brief v2: decisions from the four specialist reviews

Sources:
- [01 Elder UX research](01-elder-ux-research.md)
- [02 Interaction design](02-interaction-design.md)
- [03 Accessibility](03-accessibility.md)
- [04 Content](04-content.md)

Where the reviews disagree, **this brief decides**. Follow the reports for detail: exact strings, measurements and wireframes.

**North star:** the owner asked for *UX-friendly over pretty*. Every change below either removes a way to make a mistake, or makes the next safe action more obvious. Keep the current visual system (DESIGN.md §3).

---

## P0: safety and blockers (must ship)

### 1. Full-screen reminder (Hari, §5.4)

**Layout, top to bottom:**
1. Time, as the large `display` text.
2. Heading: "औषधि खाने बेला भयो".
3. If the reminder came from Sarita, a chip reading **"सरिताले सम्झाउनुभयो / Reminder from Sarita"**. Otherwise there is no "Reminder" chip.
4. If family changed one of these medicines, a one-line **change strip** on that pill (from 02 §3).
5. The pill list. It **scrolls**. Each pill shows the 2-line description from 04 (a look line, then a bold count · food line). Pill pictures are at least 72 dp even when there are several pills. White pills get a visible border.
6. A **"सुनाउनुहोस् / Hear it"** outlined button, 56 dp tall, under the pills, left-aligned. It is information, not an answer, so it doesn't sit with the action buttons.

**Pinned action area** (sticky at the bottom, never scrolls away):
- **Primary:** "मैले खाएँ / I took it", "मैले दुवै खाएँ / I took both" for 2, "मैले तीनवटै खाएँ / I took all 3" for 3–5, and "सबै" for 6 or more (from 04). 72 dp.
- **Secondary:** **"पछि खान्छु / Later"**, with a second line **"८:१० मा फेरि बज्छ / Rings again at 8:10"** (the real time). 80 dp, one label line, icon aligned with the label.
- **24 dp gap**, then **"यो पटक छोड्छु / Skip this time"**: a centred text button, at least 200×56 dp, 20 sp, `text2` colour, no underline.

**Skip confirmation, Simple mode only:**
- Title: "बिहान ८:००को औषधि छोड्ने?" (Skip your 8:00 medicine?)
- Body: one line saying there will be no more reminders for this dose.
- **"होइन, खान्छु / No, I will take it"** is filled and on top, because it's the safe choice. **"हो, छोड्छु / Yes, skip it"** is outlined, below it.
- In Standard mode, skip immediately with Undo.

**Behaviour:**
- Taps in the first 600 ms after the reminder appears are ignored (protects against pocket taps).
- When the reminder opens, focus moves to the heading. The reminder is `role="alertdialog"` with `aria-modal="true"`, and the background is `inert`.
- At 200% text everything stays reachable: `.reminder` is the scroll container and the actions stay sticky (from 03 blocker #1).

### 2. Skipped and missed doses can always be corrected
- Every row on Hari's **Today** list opens a **dose sheet**, whatever its state: taken, late, skipped or missed. Actions: "मैले खाएँ" (I took it) with "at the scheduled time" or "just now", "मैले खाइनँ" (I didn't take it), and "Undo / स्थिति हटाउनुहोस्" (clear status). Use 56 dp rows.
- **Missed card** on Home: **"मैले खाएँ / I took it"** (secondary, 72 dp) and **"मैले खाइनँ / I didn't take it"** (text button). "I didn't take it" closes the card and shows a calm one-liner: "ठीक छ। दुई पटकको औषधि एकैचोटि नखानुहोस्। अर्को: दिउँसो १:००" (That's OK. Don't take two doses at once. Next: 1:00 PM). The helper text is one line, at 22 sp. Hide the card once the same medicine's next dose is due.

### 3. Focus and modals everywhere (03 blocker #2)
- The reminder, dialogs, sheets, Sarita's heads-up and the call overlay all get `aria-modal`. Background content gets `inert`, and focus moves into the overlay on open and returns to the trigger on close.
- Every `.ms` icon span gets `aria-hidden="true"` (80 of 151 accessible names currently include icon words).

### 4. Sita's Today: tapping a row no longer marks the dose taken (02 #10)
- Tapping a row opens the dose sheet. Due and missed rows get an explicit **Take** button (48 dp) inside the row.
- Leave 8 dp between the row and the ⋮ button (currently 0 dp).
- Make room at the bottom of the list so the floating Add button never covers the last row.

---

## P1: Home and navigation (Hari)

### 5. Home has one "Now" slot (02 §2)
- Priority: **due now › missed › family change notice › next dose**. Only the winner shows in the Now slot, and it holds the **only filled button** on the screen.
- If the change notice is about the medicine already shown in the Now slot, merge it into that card as a strip.
- Below the slot, show at most one compact card for the runner-up, as a single line that opens on tap.
- Then, in this order, all **above the fold** on a 360×760 screen when only the Now slot is showing:
  - A **Today row**: "आज: ५ मध्ये २ खाइसक्नुभयो ›" (Today: 2 of 5 taken), which opens the Today list. It replaces both the progress bar and the "All of today's medicines" button.
  - **"सरितालाई फोन गर्नुहोस्" (Call Sarita)**: secondary, 72 dp, with the phone icon.
  - **थप (More)**: tertiary, 56 dp.

### 6. More: 7 items → 5 (02 #6)
- The five items: **मेरा औषधि (My medicines**, with Add medicine inside), **मेरो परिवार (My family)**, **इतिहास (History**, with the PDF report at the bottom), **सेटिङ (Settings)**, **सहायता (Help)**.
- 72 dp rows with 12 dp gaps and 3:1 borders (`#8C877F`).

### 7. Add-medicine wizard: one decision per screen, nothing pre-selected
- **This deviates from 02's proposed 5 steps** because 01 showed that combining shape and colour on one screen with defaults pre-selected saves wrong pills. The steps are:
  1. Photo **or** shape (nothing pre-selected).
  2. Colour (nothing pre-selected, and all colours visible without scrolling).
  3. How many.
  4. When (nothing pre-selected).
  5. Food: before, after, with, empty stomach, **plus a new "जुनसुकै बेला / Any time"** (nothing pre-selected).
  6. Check and save, with the **name as an optional row** on this screen (02).
- **Next** is disabled until the step has an answer, with the reason shown in text.
- Tiles have 12 dp gaps. The "Change" (बदल्ने) time button text is 18 sp or larger.

### 8. My family, linking and consent
- Fix the Nepali consent wording: it must read "**तपाईंले** … खानुभयो कि" (whether **you** took it). As written now, it reads as if Sarita took the medicine.
- The consent dialog and the My family card show the **same 3 permissions as a list**: sees whether you took each medicine · gets a message if you miss one · can change times and dose. "How to stop" goes on its own line. Dialog rule: **Yes on top, No below, the fill goes on the safer choice** (for consent, Yes is the filled button).
- The code screen gets a **"सरितालाई फोन गर्नुहोस्" (Call Sarita)** button, so he can tell her the number even when she isn't in the room.
- **My family is always shown in More.** When no family member is added, it shows an empty state.

---

## P1: Caregiver (Sarita)

### 9. Copy and tone (04 §3, 02 #9)
- Use **"hasn't marked … yet"**, never "hasn't taken". The red "Not taken" line becomes an amber **"Not marked yet"**.
- Shorten the empty-alerts text.

### 10. Actions act on a time group, not a row
- In the person view, show **Ring again** and **He told me he took it** **once per missed time group**, in a group header ("8:00 AM · 2 medicines"). Don't show them on doses that are ringing right now.
- "Mark taken" becomes **"He told me he took it"**. On the heads-up it is **removed**: only **Ring his phone** and **Call** remain.
- Heads-up targets are at least 48 dp with 8 dp gaps. Dismiss is 48×48 and doesn't overlap the open target.
- Person-view tabs and actions are at least 48 dp.
- **Home's main button depends on the situation:** "Ring his phone" when a dose is missed, "Call" for the 10 minutes after she rings, and no main button when he's on track.

### 11. Change sheet
- Add a **preview of what Hari will see** (the pill plus Now / Before) and an Undo toast.
- The "Seen by Hari Ba" receipt is out of scope for the prototype; note it in the spec.

---

## P2: Content and accessibility polish
- Apply the string table in **04-content.md** in full:
  - The two-line descOf format, with the number and वटा always kept together.
  - Nepali fractions as words: आधा (½), डेढ (1½).
  - छोडेको for skipped, विस्तृत for Standard mode, कुर्दै for "waiting".
  - The new voice line.
- Move the caregiver strings into an `I18N`-style table (English only for now), with names taken from the link data.
- Use `#17562A` for Taken text (7.59:1).
- Sita's calendar: future days are plain text, not buttons. Cells are at least 44×44 with 6 dp gaps.
- Nav labels and captions are at least 14 px in Standard mode.
- Simple-mode minimum is 18 sp everywhere.

## Out of scope for this round
- Answering pills one by one inside a multi-pill reminder (01 #4). This is handled **after** the reminder through the Today dose sheet. Log it as an open question for testing.
- The "Seen by" receipt, and real offline sync states.

## Spec updates
Update DESIGN.md §5.2, §5.3, §5.4, §5.8, §6 and §10 to match this brief, including the two testing questions from 02 (whether the "Sarita is told at 8:40" line feels like being watched, and whether "Later" with a clock time works better than "in 10 minutes").
