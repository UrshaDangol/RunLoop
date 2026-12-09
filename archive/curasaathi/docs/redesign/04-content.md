# 04 · Content: strings, pill descriptions, caregiver tone

Owner: content design (Nepali/English). Source of truth for copy in the reminder redesign.
Reads with: `docs/DESIGN.md` §4, §5.4, §5.8 · `prototype/index.html` (`I18N`, `PDF`, `descOf()`, `class CareApp`).

## How this was checked

Screenshots and measurements came from scratch copies of the prototype (the prototype itself was not edited). Scenario files and PNGs are in `/private/tmp/claude-502/s/351905446941/scratchpad/content/`.

- Before: `rem_ne.png`, `rem_en.png`, `missed_ne.png`, `consent_ne.png`, `ring_ne.png`
- After (proposed strings applied at runtime): `new_ne.png`, `new_en.png`, `new_missed.png`

**Measured on Hari's phone (Simple mode):**

| Element | Box width | Text size | Room for text |
|---|---|---|---|
| Reminder buttons (`.btn-big`) | 320 px, 20 px padding each side | 22 px Mukta | about 238 px with an icon, about 280 px without |
| Pill description (`.rm-pill .bodylg`, two pills on screen) | 224 px | 24 px | 224 px |
| Ring chip (`.ring`) | grows with the text | 18 px | keep it under 230 px |
| Missed-card helper (`.cap`) | about 280 px | **18 px** (below the 22 px Simple-mode minimum) | n/a |

The brief gives about 300 px for a button. At 300 px a button with an icon has about 218 px for its text, so every button below is checked against **218 px**. "Fits" means one line at 300 px.

---

## 1. String table

Only strings that should change, plus new ones. Widths are measured at 22 px (buttons) or 24 px (body text) in Mukta.

### 1a. Reminder screen (Hari's phone)

| Key | Current EN | Current NE | Proposed EN | Proposed NE | Reason |
|---|---|---|---|---|---|
| `iTookAll` → split into **`iTookBoth`** (n = 2) | I took all 2 | मैले सबै २ वटा खाएँ | **I took both** (105 px) | **मैले दुवै खाएँ** (96 px) | No one says "all 2". Two items are "both" / "दुवै". Fits. |
| `iTookAll` (n ≥ 3) | I took all {n} | मैले सबै {n} वटा खाएँ | **I took all {n}** (98 px) | **मैले {nw}वटै खाएँ**, e.g. तीनवटै, चारवटै, पाँचवटै (126 px). For 6 or more: **मैले सबै खाएँ** | "-वटै" (all three of them) is how people say it. `{nw}` is a number word (तीन, चार, पाँच) from a small lookup, not a digit. Fits. |
| `remind10` | Remind me in 10 minutes | १० मिनेटपछि सम्झाउनुहोस् | **Remind me in 10 min** (199 px) | **१० मिनेटपछि सम्झाउनुहोस्** (205 px, no change) | The EN label **wraps to two lines today** (238 px, see `rem_en.png`). "min" is understood in Nepal. NE fits, but only just at 300 px (205 of 218). Use `remindLater` below if the button gets narrower. |
| `skipNow` | Not taking it now | अहिले खान्नँ | **Skip this time** (131 px) | **यो पटक छोड्छु** (116 px) | "खान्नँ" reads as refusing ("I won't eat it") and is a non-standard spelling. "यो पटक छोड्छु" (I'll skip it this time) is calm and says it's only this dose, and it's his choice. The EN matches. |
| `rungBy` | {name} asked to remind you | {name}ले सम्झाउन भन्नुभयो | **Reminder from {name}** (222 px at 18 px) | **{name}ले सम्झाउनुभयो** (192 px) | The NE reads as "Sarita told [someone] to remind": who is reminding whom isn't clear. "सरिताले सम्झाउनुभयो" (Sarita is reminding you) is direct and warm. The EN is shorter (264 → 222 px) and puts the name last, where the eye lands. |
| `repeat` | Say it again | फेरि सुनाउनुहोस् | (keep) | (keep) | Fine. 125 px. |
| `dueNow` | Time for your medicine | औषधि खाने बेला भयो | (keep) | (keep) | Fine. |
| `voiceLine` | {name}, it is time for your medicine. {list}. | {name}, औषधि खाने बेला भयो। {list}। | **{name}, it is time for your medicine. {list}. When you have taken it, press the green button.** | **{name}, औषधि खाने बेला भयो। {list}। खाएपछि हरियो बटन थिच्नुहोस्।** | Adds the one action he needs to take. `{list}` changes too, see §2.4: no "—" (TTS reads it as a pause or the word "dash") and no digits. |

**New strings for the redesigned reminder**

| Key | EN | NE | Width (EN / NE) | Notes |
|---|---|---|---|---|
| `remindLater` (short secondary label) | **Later** | **पछि खान्छु** | 49 / 82 px | First person, "I'll take it later". Use it with `remindLaterSub` when the snooze becomes a smaller or side-by-side button. |
| `remindLaterSub` | Rings again in 10 minutes | १० मिनेटपछि फेरि बज्छ | caption | Goes under or beside `remindLater`, so the 10 minutes is still said. |
| `hearIt` | **Hear it** | **सुनाउनुहोस्** | 64 / 88 px | For a speaker button before anything has been spoken. After the first play, use `repeat` (Say it again / फेरि सुनाउनुहोस्). |
| `skipQ` (dialog title) | **Skip this medicine for now?** | **यो पटकको औषधि नखाने हो?** | title, 2 lines OK | A question, with no warning tone. |
| `skipBody` | It will show as skipped. You can still take it later if your doctor says so. | यो "छोडेको" भनेर देखिन्छ। डाक्टरले भने पछि खान सक्नुहुन्छ। | body | Keep to two sentences. Don't mention family here unless he is linked (see `skipBodyFam`). |
| `skipBodyFam` (only when linked) | {name} will not get a message about this. | यसबारे {name}लाई खबर जाँदैन। | body | Spec §5.8: skipping is his decision, so it never sends an alert. Saying so here protects his autonomy. |
| `skipYes` | **Yes, skip it** | **हो, छोड्छु** | 99 / 75 px | First person, short. |
| `skipNo` | **No, I will take it** | **होइन, खान्छु** | 146 / 94 px | A positive way back, better than "Cancel". Make this the primary (filled) button. |
| `takenNowOrThen` (late check, spec §5.4) | Did you take it at {t} or just now? | {t}मा खानुभयो कि भर्खरै? | title | "भर्खरै" is the everyday word for "just now". |
| `atTime` / `justNow` | **At {t}** / **Just now** | **{t}मा** / **भर्खरै** | under 120 px | The two big buttons for that check. |

### 1b. Missed card on Home (Hari's phone)

| Key | Current EN | Current NE | Proposed EN | Proposed NE | Reason |
|---|---|---|---|---|---|
| `missedQ` | Did you take your {t} medicine? | {t}को औषधि खानुभयो? | (keep) | (keep) | The tone is right. NE fits on one line; **EN wraps to 2 lines** at 24 px. That's acceptable for a card heading, but don't add words to it. |
| `missedSub` | If you took it, tap the button. If not, take it only if your doctor said that is OK. | खानुभएको भए बटन थिच्नुहोस्। नखानुभएको भए डाक्टरले भनेअनुसार मात्र खानुहोस्। | **If you took it, tap the button below.** (1 line) | **खानुभएको भए तलको बटन थिच्नुहोस्।** (1 line) | The current text is 3 lines EN and 2 lines NE, at 18 px, and it gives medical advice he can't act on at that moment. Move the "if not" guidance behind `missedNo`. |
| `iTookAll` on this card | I took all 2 | मैले सबै २ वटा खाएँ | use `iTookBoth` / `iTookAll` | same | Same fix as the reminder. |
| **new** `missedNo` | — | — | **I didn't take it** (131 px) | **मैले खाइनँ** (79 px) | Lets him give an honest answer with no blame. Tapping it can record "skipped" and show `missedNoBody`. |
| **new** `missedNoBody` | — | — | That's OK. Don't take two at once. If you are not sure, ask your doctor. | ठीक छ। दुई खुराक एकैपटक नखानुहोस्। थाहा नभए डाक्टरलाई सोध्नुहोस्। | The safety message people actually need (no double dose), shown only when it's relevant. Starts with reassurance. |

Raise `.missedcard .cap` to at least 20 px in Simple mode. 18 px is below the spec.

### 1c. Family and consent (Hari's phone)

| Key | Current EN | Current NE | Proposed EN | Proposed NE | Reason |
|---|---|---|---|---|---|
| `consentBody` | {name} will see whether you took each medicine, get a message if you miss one, and can change your medicine times. You can stop this any time in My family. | {name}ले हरेक औषधि खानुभयो कि भनेर हेर्नुहुनेछ, छुटेमा खबर पाउनुहुनेछ, र औषधिको समय बदल्न सक्नुहुनेछ। मेरो परिवारमा गएर जुनसुकै बेला बन्द गर्न सक्नुहुन्छ। | **{name} will see if you took each medicine, get a message if you miss one, and can change your medicine times.** | **{name}ले तपाईंले औषधि खानुभयो कि भनेर देख्नुहुनेछ। छुट्यो भने उहाँलाई खबर जान्छ। उहाँले औषधिको समय पनि बदल्न सक्नुहुन्छ।** | The NE has a real meaning problem: "{name}ले … खानुभयो कि" makes Sarita the one who "took" the medicine. "तपाईंले" fixes the subject. Three short sentences, 4 lines (was 5). |
| **new** `consentStop` (its own line, under the body) | — | — | **You can stop this any time in My family.** | **मेरो परिवारमा गएर जुनसुकै बेला बन्द गर्न सक्नुहुन्छ।** | Splitting "how to stop" onto its own line makes it easy to find. It's still one short paragraph plus one line. |
| `famShared` | {name} can see whether you took your medicines, and gets a message if you miss one. | {name}ले तपाईंले औषधि खानुभयो कि भनेर हेर्न सक्नुहुन्छ। औषधि छुटेमा उहाँलाई खबर जान्छ। | (keep) | **{name}ले तपाईंले औषधि खानुभयो कि भनेर देख्न सक्नुहुन्छ। छुट्यो भने उहाँलाई खबर जान्छ।** | "छुटेमा" is formal. "छुट्यो भने" is how people say it. Matches `consentBody`. |
| `codeWait` | Waiting for {name}… | {name}को प्रतीक्षा गर्दै… | (keep) | **{name}लाई कुर्दै…** | "प्रतीक्षा" is Sanskritised. "कुर्नु" is the everyday word. |

### 1d. Status words used by the skip change (both modes)

| Key | Current EN | Current NE | Proposed EN | Proposed NE | Reason |
|---|---|---|---|---|---|
| `st_skipped` | Skipped | नखाने भनिएको | (keep) | **छोडेको** | Matches "यो पटक छोड्छु". The current NE is clumsy and passive. |
| `toastSkipped` | Marked as skipped | नखाने भनी राखियो | **Skipped this time** | **यो पटक छोडियो** | Same verb throughout. |
| `markSkipped` | Mark as skipped | नखाने भनी राख्नुहोस् | (keep) | **छोडेको भनी राख्नुहोस्** | Same verb throughout. |
| `s_standard` | Standard | साधारण | (keep) | **विस्तृत** | "साधारण" also means "simple", so next to "सजिलो" the two options look the same. "विस्तृत" (detailed) is common, for example in news headlines. |

### 1e. PDF (one change)

| Key | Current EN | Current NE | Proposed EN | Proposed NE | Reason |
|---|---|---|---|---|---|
| `PDF.markedBy` | marked by {name} | {name}ले राखेको | (keep) | **{name}ले जनाएको** | "राखेको" can mean "kept" or "placed". "जनाएको" means "recorded/reported", which is what a doctor needs to know. |

### Strings over one line (flags)

| String | Where | Lines now | Proposed lines |
|---|---|---|---|
| Remind me in 10 minutes | reminder button | **2** | 1 |
| क्रिम रङको लाम्चो चक्की — १ वटा | reminder and missed card | **2, with "— १ वटा" orphaned** | 1 + count line (see §2) |
| Missed-card helper EN / NE | Home | **3 / 2** at 18 px | 1 / 1 |
| consentBody NE | dialog | **5** | 4 + 1 |
| Did you take your 8:00 AM medicine? | missed card heading | 2 | 2 (acceptable for a heading; don't lengthen) |
| 2 spoons of yellow syrup | reminder | **2** | 1 + count line |
| १० मिनेटपछि सम्झाउनुहोस् | reminder button | 1 (205 of 218 px) | **At risk** if the button is narrower than 300 px. Fall back to `remindLater` + `remindLaterSub`. |

---

## 2. Pill description format (`descOf`)

### 2.1 What's wrong now
- NE: `सेतो गोलो चक्की — १ वटा`. The count comes last, after a dash. When the text wraps (cream oval, two-colour capsule), "— १ वटा" lands alone on line 2. The most important fact, *how many*, becomes the least visible.
- EN: `1 white round tablet` reads well, but `2 spoons of yellow syrup` wraps at 224 px.
- The food timing sits on a separate caption line at 18 px, mixed in with the brand name, though it's part of the instruction.
- TTS reads "—" and digits awkwardly. A Hindi voice reads "१" as "ek" in Hindi.

### 2.2 Proposal: split *what it looks like* from *what to do*

Two functions instead of one:

| Function | Purpose | NE | EN |
|---|---|---|---|
| `lookOf(lang, m)` | Line 1, body-lg 24 px: what to look for | **सेतो गोलो चक्की** · **क्रिम रङको लाम्चो चक्की** · **खैरो क्याप्सुल** · **पहेँलो झोल औषधि** · **थोपा औषधि** | **White round tablet** · **Cream long tablet** · **Brown capsule** · **Yellow syrup** · **Drops** |
| `countOf(lang, m)` | Line 2, bold 20 px, with the food timing | **१ वटा** · **२ वटा** · **आधा वटा** · **डेढ वटा** · **अढाई वटा** · **२ चम्चा** · **३ थोपा** | **1 tablet** · **2 tablets** · **½ tablet** · **1½ tablets** · **2 spoons** · **3 drops** |

Rendered card (multi-dose reminder, measured):

```
[pill]  क्रिम रङको लाम्चो चक्की        ← 24 px, 1 line (was 2)
        १ वटा · खानासँगै               ← 20 px bold
        Metformin                     ← caption: brand name only
```
```
[pill]  Cream long tablet
        1 tablet · With food
        Metformin
```

Rules:
1. **Number and unit never split.** Join them with a non-breaking space (`१ वटा`, `1 tablet`). Wrap `countOf` and the food timing each in `white-space:nowrap`, so line 2 can only break at the "·".
2. **Every colour + shape fits on one line at 224 px / 24 px**, including the longest (क्रिम रङको लाम्चो चक्की, दुई रङको क्याप्सुल, Two-colour capsule).
3. **Fractions in words in Nepali:** आधा (½), डेढ (1½), अढाई (2½). "½ वटा" is not how anyone says it. Keep ½ and 1½ in EN.
4. **Sentence case in EN for `lookOf`** ("White round tablet"). It's a label, not part of a sentence.
5. **Food timing moves out of the caption**, which then shows only the brand name. In `new_ne.png` the caption still repeats the food timing, because only the strings were patched. The implementer should drop it there.

### 2.3 Single-line form (dialogs, history rows, caregiver phone, PDF)

Where there's room for only one string, put the count **first**, as people say it:

| | NE | EN |
|---|---|---|
| Format | `{count} {look}` | `{count} {look in lower case}` |
| Example | **१ वटा सेतो गोलो चक्की** | **1 white round tablet** |
| Liquid | **२ चम्चा पहेँलो झोल औषधि** | **2 spoons of yellow syrup** |

If it wraps, the break falls inside the description, never between the number and वटा (thanks to the NBSP). A count at the start is also the easiest part to scan.

### 2.4 Voice form (`speakList`)

Name first, then colour and shape, then food timing last (as the role brief asks). Numbers are said as words, there are no dashes, and there's one short sentence per pill:

- NE: **हरि बा, औषधि खाने बेला भयो। दुईवटा औषधि छन्। एउटा सेतो गोलो चक्की, खाना पछि। एउटा क्रिम रङको लाम्चो चक्की, खानासँगै। खाएपछि हरियो बटन थिच्नुहोस्।**
- EN: **Hari Ba, it is time for your medicine. There are two. One white round tablet, after food. One cream long tablet, with food. When you have taken them, press the green button.**

Count words: NE एउटा, दुईवटा, तीनवटा, आधा, डेढवटा, दुई चम्चा. EN one, two, half a, one and a half. Food timing is lower case in EN voice lines.
New keys: `voiceCount` (EN "There are {nw}." / NE "{nw}वटा औषधि छन्।", only when there are 2 or more) and `voiceEnd` (EN "When you have taken {it|them}, press the green button." / NE "खाएपछि हरियो बटन थिच्नुहोस्।").

---

## 3. Caregiver copy (Sarita's phone, English)

### Tone note
Sarita is anxious and far away. Every line should tell her **what we know, what we don't, and what she can do**, in that order. The app only knows whether a dose was *marked*, not whether it was *taken*, so alerts should say "hasn't marked" rather than "hasn't taken". That's both more honest (spec §5.8, "Being honest about what we don't know") and less alarming. Avoid words that frame Hari Ba as failing ("misses", "Not taken" in red with an error icon). Keep the red error icon for real failures (such as a sync problem). A dose that's late but still open should use the amber "attention" style. Keep it plain international English: no "heads up", no "on top of it".

All of this copy is hard-coded in `class CareApp`. Move it into a `CARE` string table, and take "Hari Ba", "Sarita" and "Your father" from the link data, not literals.

### Rewrites

| Where | Current | Proposed | Why |
|---|---|---|---|
| Missed alert title (push + Recent alerts) | Hari Ba hasn't taken his 8:00 AM medicine | **Hari Ba hasn't marked his 8:00 AM medicine yet** | We only know it isn't marked. "Yet" leaves room for a good outcome. |
| Missed alert body | Amlodipine, Metformin. His phone rang and reminded him 3 times. | **Amlodipine, Metformin. His phone reminded him 3 times.** | Shorter. "rang and reminded" says the same thing twice. |
| Follow-up body | He tapped “I took it” at 8:50. | **He marked it as taken at 8:50.** | Plainer. Doesn't depend on the button label, which changes with language. |
| Status line on the Family card | Not taken: 8:00 AM · Amlodipine, Metformin (red, error icon) | **Not marked yet: 8:00 AM · Amlodipine, Metformin** (amber, clock icon) | Calm and factual. Red is for things that went wrong, not for "not yet". |
| Empty Recent alerts | Nothing yet. You'll hear from us if a dose still isn't taken 40 minutes after it was due, after his phone has reminded him 3 times. | **No alerts. We will tell you if a dose is still not marked 40 minutes after it is due.** | Half the length. The "3 times" detail is already in the alert itself. |
| Ring toast when nothing is open | Already taken. Nothing to ring for. | **He has already taken it. No need to ring.** | Less curt. Credits him. |
| Settings heading | When Hari Ba misses a dose | **When a dose is not marked** | No blame, and accurate. |
| Option subtitle | A notification for each missed dose | **One message for each dose not marked** | Same reason. |
| Night-time checkbox | Hold alerts from 10 PM to 6 AM until morning | **Hold alerts from 10 PM to 6 AM** | "until morning" repeats "6 AM". |
| Mark-taken sheet body | Only mark it if he told you he took it. It will show as “marked by Sarita” in his history and report. | **Mark it only after he tells you he took it. It will show as “marked by Sarita” in his history and report.** | Gives the same rule as a positive step instead of a restriction. |
| Mark-taken buttons | Yes, at 8:00 AM / Yes, just now (8:50 AM) | (keep) | Clear. |
| Stop sheet body | You'll stop getting alerts. His phone will show that you stopped. | **You will stop getting alerts. His phone will tell him you stopped.** | "show that you stopped" is vague. Avoid contractions for non-native readers. |
| Waiting screen | We've asked him on his phone. He needs to tap “हो, दिनुहोस्” (Yes, allow). | **A question is now on his phone. He needs to tap “हो, दिनुहोस्” (Yes, allow).** | Says what he will actually see. |
| Declined banner | Hari Ba chose not to share right now. You can ask him again later. | (keep) | Already neutral, as the spec asks. |
| Stopped banner | Hari Ba stopped sharing his medicines with you. You can still call him. | (keep) | Factual, and offers a next step. |
| Offline state (spec §5.8, not built yet) | — | **No update since 8:05. His phone may be offline.** | Never show this as Missed. |
| "Stop following Hari Ba" | Stop following Hari Ba | (keep for now) | "Following" sounds a little like social media or being watched. Consider **Stop seeing Hari Ba's medicines** in a later round. |

**Patient-side line:** the toast `Sarita stopped following your medicines` / `सरिताले अब तपाईंको औषधि हेर्नुहुन्न` is hard-coded in `CareApp`. Move it into `I18N` as `stoppedBy`. Proposed NE: **सरिताले अब तपाईंको औषधि हेर्नुहुने छैन** (future, so it reads as a change, not a refusal).

---

## 4. Implementation notes for whoever edits `index.html`

1. Choose the label by count: `n === 2 ? 'iTookBoth' : n > 2 ? 'iTookAll' : 'iTookIt'`. Add a small `NUM_WORD_NE = {3:'तीन',4:'चार',5:'पाँच'}`, and for 6 or more use the "मैले सबै खाएँ" form.
2. Replace `descOf` with `lookOf` + `countOf` on the reminder, the missed card and the change notice. Keep a `descLine()` that returns the count-first single-line form (§2.3) for dialogs, history, the caregiver phone and the PDF. Add a `speakList()` that returns the word form (§2.4).
3. Add NBSP between number and unit, and `nowrap` spans on line 2.
4. Remove the food timing from the `.cap` line under each pill (it's now on line 2).
5. Raise `.missedcard .cap` to 20 px or more in Simple mode.
