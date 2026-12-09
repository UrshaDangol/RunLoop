# 01 · Elder UX research: CuraSaathi prototype

Researcher pass, 7 Dec 2026. I walked each flow the way Hari Ba (72, Simple mode, Nepali first), Sarita (caregiver) and Sita (Standard) would, using headless-Chrome screenshots of `prototype/index.html` at the real phone size (360 × 760) and DOM measurements. I did not edit the prototype. Screenshots and scenario files are in `/private/tmp/claude-502/s/351905446941/scratchpad/research/` (`c_*.png`).

**Confidence key:** **O** = observed in a screenshot or measured · **E** = strong evidence (code behaviour plus a known behaviour pattern) · **H** = hypothesis to test.

---

## 1. Verdict on the reminder screen (the owner's question)

**Four actions is not too many. The problem is that one of them is dangerous and the screen makes it easy to hit.**

What I tested against the lead designer's view:

| Designer's claim | Result | Evidence |
|---|---|---|
| The count is acceptable | **Agree, with one change.** There are 3 real answers (took / later / not now) and 1 utility (say it again). Three answers is within working memory, provided they are stacked by importance. Don't cut "Not taking it now": it's the only way Hari can say "not today" without Sarita getting a false alarm. Without it he would snooze until the dose turns Missed. | E |
| "Not taking it now" is louder than it should be | **Agree, measured.** It's 22 px, underlined and 56 px tall. "Say it again" is 18 px and 44 px tall. In English the skip link (183 px wide) is wider than "Say it again" (124 px). | O |
| It sits next to "Say it again", so mis-taps are likely | **Partly.** The horizontal gap is 13 px. The **bigger risk is vertical**: the skip link starts **10 px below the snooze button** (the spec says 12 dp minimum), in the bottom-right corner where a right thumb rests. A tremor that lands 5–10 mm low on "Remind me later" hits "Not taking it now". | O |
| "Say it again" is information, not an answer | **Agree.** It belongs next to the pills, not in the row of answers. It's also below the 56 dp minimum (44 px). | O |
| The snooze label wraps | **Agree in English only** ("Remind me in 10 / minutes"). The Nepali "१० मिनेटपछि सम्झाउनुहोस्" fits on one line. | O |
| "I took all 2" is awkward | **Agree.** Use "I took both" for 2 and "I took all 3" for 3 or more. In Nepali, "मैले दुवै खाएँ" for 2. | O |

**What the designer missed: the cost of a mis-tap, not just how likely it is.** One tap on "Not taking it now" does all of this (verified in code, then observed):
1. It skips **every** pill in the group, with no confirmation. DESIGN.md says Simple mode always confirms.
2. It stops the re-alerts and, by design, **never alerts Sarita**. A slip silently switches off the family safety net.
3. The only way back is a 6-second Undo toast. Once Hari is back on Home, the dose has gone from the card.
4. In "All of today's medicines" a skipped dose has **no button** to change it (`c_skip2.png`). Only due and missed doses do. This breaks principle 5: "A missed dose can still be marked as taken later."

So I rate this a **blocker**, and the fix is behavioural, not only visual.

**Recommended reminder (smallest change):**
```
[ Sarita asked to remind you ]        ← only when she rang; as the title, not a chip
बिहान ८:००  ·  औषधि खाने बेला भयो
[pill 80dp] सेतो गोलो चक्की — १ वटा
            खाना पछि                   ← food timing at body-lg, not a grey caption
[pill 80dp] ...
[ 🔊 फेरि सुनाउनुहोस् ]                  ← info zone, 56dp, under the pills
──────────────── 24dp
[ ✓ मैले दुवै खाएँ ]                     primary 72dp
[ ⏰ १० मिनेटपछि ]  / "Remind me later"   secondary 72dp, one line
──────────────── 24dp+
        अहिले खान्नँ                     text button, centred, 56dp, 18–20sp
   → confirm: "बिहानको औषधि अहिले नखाने?" [हो, अहिले होइन] [फर्कनुहोस्]
```
Also make skipped doses reversible from the Today list ("I did take it").

---

## 2. Findings, ranked by severity

| # | Screen | What the user does or thinks | Why (principle) | Sev | Conf | Smallest fix |
|---|---|---|---|---|---|---|
| B1 | Reminder: "Not taking it now" | A slip off snooze lands on skip. Both pills are marked skipped, re-alerts stop, Sarita is never told, and after 6 s it can't be undone in Simple mode. | Motor (5–10 mm off-target); targets closer than 12 dp; no confirm; principle 5 broken | **Blocker** | O + E | Centre it, put 24 dp+ above it, confirm in Simple mode, and add "I did take it" to skipped rows in Today |
| M1 | Reminder: grouped pills | 2 pills with **different food timing** (after food / with food) share one "I took all 2". He takes one after breakfast and has no way to record just that one, so he either lies or snoozes. | Habit: doses follow meals; all-or-nothing forces a wrong answer | Major | O | When a group's food timing differs, add a small "Only some" link to per-pill checkboxes (the spec already allows 56 dp checkboxes) |
| M2 | Reminder: pill pictures | With 2+ pills the icons shrink from 112 to **56 px**, and the white pill sits on a white card. The space above the pills stays empty. | Show the pill, not the name; low contrast disappears | Major | O | Use 80 dp pills for multi-dose and a tinted card behind white pills |
| M3 | Reminder: hierarchy | "Say it again" (info) is in the answer row. Skip is the loudest secondary element. The English snooze label wraps. | Every extra decision raises abandonment; read-the-big-text | Major | O | See §1 layout. Label: "Remind me later" + "10 min" |
| M4 | Home: Call Sarita | At 360 × 760, **"Call Sarita" is below the fold** in every state with a dose card. In the missed state, "More" is too. | Hidden state doesn't exist to a novice; his lifeline is out of sight | Major | O | Put a compact labelled "Call Sarita" (56 dp) under the greeting, as DESIGN-REVIEW proposed |
| M5 | Home: missed-dose card | "Did you take your 8:00 medicine?" has only a **Yes** button. If he didn't take it, there's nothing to tap and the card stays all day above the next dose. The help line "take it only if your doctor said that is OK" leaves him unsure: he can't ask a doctor right now. | One decision, two possible answers; fear and anxiety | Major | O + E | Add "No, I didn't take it" (marks Missed, card closes). Replace the help line with clinician-approved, plain advice ("Don't take two at once. Not sure? Call Sarita") |
| M6 | Home: change notice | When a dose is due, the screen shows **two teal primary buttons**: "ठीक छ, बुझेँ" on top, then "मैले खाएँ". He taps the first big button, thinking he has confirmed the medicine. | One screen, one job; recognition by position | Major | H | When a dose is due, put the due card first and give the notice a secondary button. Or show the notice once the dose is answered |
| M7 | Wizard step 1 | Shape **and** colour on one screen. The colour grid is mostly below the fold, and **round + white are preselected**, so "Next" works without choosing. Every pill risks becoming "white round". | Two decisions per screen; defaults get accepted without thought | Major | O | Split into "Shape" and "Colour" steps, or preselect nothing and disable Next with the reason shown |
| M8 | My family: invite code | "Tell this number to Sarita" has no **Call Sarita** button. If he calls her, the phone is at his ear and he can't read the number. | Family usually does this by phone; WhatsApp is the one app he's fluent in | Major | E | Add "Call Sarita (speaker)" and "Send on WhatsApp" on this screen. Show the expiry in words ("works for 10 minutes") |
| M9 | Consent dialog | One dense 5-line paragraph. The most important permission, "can change your medicine times", comes last, and he will skim past it. | Working memory 2–3 items; users read the large text | Major | E (spec Q5) | Show 3 short lines with icons: sees whether you took it · gets a message if you miss · can change times. Then "You can stop any time". Show Sarita's name and photo at the top |
| M10 | Caregiver Today: Ring again / Mark taken | The buttons are **per row**, but they act on the **whole 8:00 group**. Marking Amlodipine also marks Metformin as "taken, marked by Sarita". | Mapping: a control on one row should affect only that row; it also corrupts the doctor's PDF | Major | E (code) | Either one action pair per time group ("8:00 AM · 2 medicines") or make each row act on one dose only |
| m1 | Today list | The button says "खाएँ भनी राख्नुहोस्" ("record that I ate"). Home says "मैले खाएँ". In English: "Mark as taken" vs "I took it". | Recognise, don't recall: same action, same words | Minor | O | Use "मैले खाएँ / I took it" everywhere |
| m2 | Wizard step 4 | The "बदल्ने" (Change) label is **14 px**, below the 18 sp floor. Each chip also repeats itself: "बिहान / बिहान ८:००". | Vision; redundant reading load | Minor | O | 18 px label. Show the chip as "बिहान · ८:००" |
| m3 | Wizard step 6 | To fix one item on the review screen he must step Back several times. | Fear of breaking things | Minor | E | Make each summary line tappable to go to its step |
| m4 | Setup step 3 | "Next" is greyed out with no reason and there's no Skip. The spec says all setup steps can be skipped and disabled buttons show a reason. | A disabled control with no reason reads as "broken" | Minor | O | Add the reason text and "Do it later" |
| m5 | Setup step 2 | The Simple option uses an "elderly person with a cane" icon. | Older adults reject "old person" labels and choose the option that doesn't name them | Minor | H | Use a large "Aa" or big-text icon. Keep the words "Big text, few buttons" |
| m6 | Setup | No "Follow a family member" option and no "Add first medicine" step, both in spec §5.1. Hari lands on an empty Home. | Spec gap | Minor | O | Add both |
| m7 | More menu | 7 items. "Report (PDF)" is jargon and rarely used by Hari. "Help" only shows a toast. | Choice overload; dead ends erode trust | Minor | O | Order by how often Hari uses them: My medicines, My family, History, Add medicine, Settings, Help, Report. Help should open "Call Sarita" plus a short guide |
| m8 | Ring again on Hari's phone | "सरिताले सम्झाउन भन्नुभयो" appears in an 18 px chip. The familiar name is the attention hook but it's the smallest text. | A familiar name gets more attention than the app | Minor | O | Make it the title line, with her photo if available |
| m9 | Caregiver: Change sheet | No "time in Nepal" label (spec §5.8) and no line saying Hari will see this change. | Time-zone confusion abroad | Minor | O | Add "Nepal time" next to the field and "Hari Ba will see: Now 8:30, Before 8:00" |
| m10 | Sita (Standard) | No major issues. The same reminder hierarchy (B1, M3) applies, but she copes with it. The FAB covers the last row's text until she scrolls. | — | Minor | O | Inherits the reminder fix |

---

## 3. Short notes by flow

**Reminder (Hari).** He hears the chime, sees a big time and two pictures, and taps the big green button. That part works. The trouble starts when he wants anything other than "took them all": food timings differ, the pills are small, and the two lower choices are close together. "Say it again" is valuable for low literacy, so keep it, but move it to the information part of the screen. The speech should also repeat on its own while the alarm rings.

**Home.** The due card mirrors the reminder, which is good for recognition. At real height, though, the screen spends its space on three stacked outline buttons, and his most important one (Call Sarita) is last and below the fold. In the missed state, the card asks a yes/no question but offers only "yes".

**Today list.** It's clear and grouped by time, with chips in words + icon + colour. But skipped doses are a dead end, and the wording changes from Home.

**More.** It's readable and labelled, with chevrons. It's long for a 72-year-old, but it's recognisable, not hidden. Low priority.

**Add-medicine wizard.** It's one question per screen, except step 1. The step count and progress bar help. The defaults on step 1 are the real risk: the app would rather have a wrong pill picture than an empty one, and that's backwards for a "show the pill" product.

**My family.** The words are respectful ("cannot see your medicines yet. You can still call"), and the patient decides on his own phone. The flow assumes Sarita is sitting beside him. Design for "she's on the phone from Doha".

**Caregiver (Sarita).** The alert copy is excellent: honest ("His phone rang and reminded him 3 times"), with the right actions. "Mark taken" asks "at 8:00 or just now" and labels the record "marked by Sarita". The flaw is per-row buttons that act on the whole group (M10).

**Sita.** It's fit for purpose. Only the shared reminder issues apply.

---

## 4. What already works: keep it

- **One big labelled primary action per card**, at 72 px and full width. Tap targets elsewhere mostly meet 56 dp.
- **The pill is described by colour and shape first** ("सेतो गोलो चक्की — १ वटा"), and the drug name comes second.
- **Devanagari digits and BS dates** in Nepali. English digits are shown under the link code.
- **Status in words + icon + colour** (बाँकी / अहिले खाने / नखाने भनिएको).
- **Non-blaming copy**: "बिहान ८:००को औषधि खानुभयो?" rather than "Missed!". No streaks.
- **The labelled Call Sarita button** (on Home and in My family).
- **Consent on the patient's own phone**, with big हो / होइन buttons and a neutral message if he says no.
- **The caregiver alert content**, the honest "updated just now", "Only mark it if he told you", and the "marked by Sarita" label.
- **The change notice with Now (bold) / Before (small)** and the pill picture. Changes are never silent.
- **A labelled Back ("पछाडि") with a word**, the wizard step counter and progress bar, and the bilingual language picker.

---

## 5. Three usability-test tasks (5+ people aged 65+, budget Android, system font large)

1. **"The alarm rings while you're watching TV. You'll take these after your tea."** (2 pills, different food timings.) Measure how many choose snooze and how many accidentally tap skip, before and after the B1/M3 fix. Then: "Actually you took the white one. Show the phone that." This tests B1, M1 and M3.
2. **"It's 9 o'clock. You didn't take your morning pills. What do you do on this screen?"** (Missed state.) Watch whether they find an answer, what they think the help line means, and whether they look for Call Sarita (scroll or not). This tests M4 and M5.
3. **"Sarita is calling from Doha. Let her see your medicines."** Hari is on a real phone call and must pass on the code and approve. Afterwards ask: "What can Sarita do now?" Success means he names "change my medicine times" unprompted. This tests M8 and M9.

Untested: 1.3× and 2.0× Android font scale (the prototype uses fixed px), and real TTS quality. Both need a device.
