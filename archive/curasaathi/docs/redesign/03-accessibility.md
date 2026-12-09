# 03 · Accessibility audit (measured)

Audited: `prototype/index.html`, rendered in headless Chrome (1400×1300 window, 360×760 phone screens, 1 CSS px = 1 dp/sp). Date: 2026-12-07. Auditor brief: `.claude/agents/accessibility-auditor.md`. Thresholds: DESIGN.md §3.2, §3.3 and §7.

**How it was measured.** For each state, a script (`measure.js`, in the scratch folder) ran in the page after fonts loaded. For every `button`, `input`, `[role=button]` and `[data-a]` that is not covered by an overlay, it recorded the `getBoundingClientRect` size, the Euclidean distance to the nearest other target, the smallest font size of the visible text inside it, and the text contrast. Contrast used the `getComputedStyle` colour against the effective background, which was composited up the ancestor chain, alpha and opacity included. It also recorded the accessible name as a screen reader would build it: `aria-label` first, otherwise the text content including un-hidden icon ligatures. A second pass checked every text node on the screen against the minimum size and the 7:1 target. Focus behaviour was checked with a separate probe (`document.activeElement`, `aria-modal`, and tabbable elements left outside the overlay). The 200% test doubled every `--fs-*` token on `#phone-hari .screen`: display 96, title 56, body-lg 48, body and label 44, caption 36. Screenshots of the worst offenders are in `docs/redesign/a11y-shots/`.

**Severity.** **Blocker** means a primary task can't be completed, or a WCAG AA failure on the reminder path. **Major** means a WCAG AA failure, or a breach of a project threshold (§3.3 sizes and gaps, the §3.2 Simple-mode text minimum) on a key screen. **Minor** means a miss against the project's 7:1 target or a polish item.

**What's already good.** All text contrast on every Hari screen is at or above 6.5:1, and the main buttons are 7.2 to 7.6:1. Every primary and secondary button in Simple mode is 72 dp tall, and every Simple-mode Home button is at least 12 dp from its neighbours. Status chips pair a colour with an icon **and** a word. The calendar cells pair a colour with an icon (✓ / – / ✕), and their `aria-label` names the status ("1 Dec: All taken"). The toast uses `role=status`, the heads-up uses `role=alert`, and `prefers-reduced-motion` turns off all animation. Pill SVGs are `aria-hidden`. Icon-only buttons (Settings, Back, Call, Dose options, month arrows, Dismiss) have `aria-label`s. No Devanagari matra clipping was visible at 1× or at 2× (zoomed crops checked), even at line-height 1.3.

## 1. Summary per screen

"Targets OK" counts the targets that pass size, gap, text size and contrast. It ignores the icon-name leak, which affects almost every target, and it ignores below-the-fold position.

| Screen | Targets OK | Verdict | Main problems |
|---|---|---|---|
| Hari reminder, Nepali (2 pills) | 0 / 4 | **Fails** | "Say it again" is 136×**44** (threshold 56). "I took all 2" and "Remind me" are only **10 dp** apart (12). "Not taking it now" is **10 dp** from snooze. Every name starts with a ligature ("check …", "snooze …"). No focus moves into the alert dialog, and nothing has `aria-modal`. |
| Hari reminder, English (2 pills) | 0 / 4 | **Fails** | Same as Nepali. Snooze wraps to **2 lines** (320×73.2): the alarm icon sits alone at the far left, away from the text. The bottom row "Say it again" ↔ "Not taking it now" gap is **13.6 dp** (passes 12 by 1.6). "Say it again" is **123.6×44** and its text is 18 px against 22 px on its neighbour. |
| Hari Home (default) | 4 / 4 | Pass, with notes | All targets 72 dp tall with gaps ≥ 12. "Call Sarita" sits below the fold (content 875 px in a 730 px viewport). Icon ligatures leak into names. |
| Hari Home, missed card | 4 / 4 | Pass, with notes | Same as Home. The missed card's "I took both" is a secondary (outline) button with 7.63:1 text. |
| Hari More menu | 1 / 8 | **Fails gap** | The 7 menu rows are 320×72 but only **10 dp** apart (12). Row border is `--divider` at **1.3:1**. Names read "add_circle … chevron_right". |
| Hari wizard step 1 (look) | 3 / 15 | **Fails gap** | Shape and colour tiles 101×94 and 101×80, **8 dp** apart (12). Unselected tile border **1.3:1**. The "Next" name reads "अगाडिarrow_forward" (no space). |
| Hari wizard step 4 (times) | 2 / 10 | **Fails** | The "Change" (बदल्ने) button text is **14 px** (Simple minimum 18). Time tile ↔ Change gap is **8 dp**. Each tile's name repeats the period ("बिहान बिहान ८:००"). |
| Hari wizard step 5 (food) | 6 / 6 | Pass, with notes | 320×72, 16 dp gaps. Unselected border 1.3:1. Icon names leak. |
| Hari My family | 3 / 3 | Pass, with notes | "Let Sarita see my medicines" wraps to 2 lines (286×73.2), which is fine. |
| Hari consent dialog | 2 / 2 | Targets pass. **Focus fails** | Yes/No are 280×72, 12 dp apart, 7.63:1. Focus stays on `<body>`, there is no `aria-modal`, and the 3 page buttons behind the scrim are still tabbable. |
| Sarita heads-up alert | 2 / 7 | **Fails** | "Ring his phone" 111×**44**, "Call" **42×44**, "Mark taken" 90×**44**, only **2 dp** apart. Dismiss ✕ is **40×40** and overlaps the "open" target (0 dp gap). Source line "CuraSaathi · now" is **12 px**. No focus moves to the alert. |
| Sarita person view | 2 / 9 | **Fails** | "Ring again" / "Mark taken" are 147×**44**, 8 dp apart. Today/Medicines/Report tabs are 106×**42**, 2 dp apart. |
| Sita Today | 1 / 13 | **Major** | The dose row (tap = **mark taken**) and its ⋮ menu are flush (**0 dp**). "Taken" chip text **5.68:1**, below the 7:1 target. Nav labels **13 px** (Standard minimum 14). The FAB covers the last row's text. Appbar title clipped (35 px inside a 33 px box). |
| Sita dose-menu sheet | 4 / 4 | Targets pass. **Focus fails** | 328×48 items with 10 dp gaps. Focus stays on `<body>` and 14 tabbable elements remain behind the sheet. |
| Sita History calendar | 3 / 10 | **Fails** | Day cells **39.7×46** (48), **4 dp** apart. The 24 future-day cells are focusable buttons with **2.2:1** text (#B4AEA5). Weekday letters 12 px. Legend 13 px. |
| Hari Home at 200% | n/a | **Degrades** | Nothing clips, but the content grows to 1966 px (2.7 screens) and "I took both" falls below the fold. Every 2-line button stays readable. |
| Hari reminder at 200% | 0 / 4 | **Blocker** | The pill list collapses to **8 px** tall, so the medicine names disappear. Snooze, "Say it again" and "Not taking it now" are pushed off the bottom of a non-scrolling overlay and can't be reached. English snooze is 3 lines (187.6 px tall). |

## 2. Failures, sorted by severity

| # | Sev | Screen · element | Measured | Threshold | Fix |
|---|---|---|---|---|---|
| 1 | **Blocker** | Hari reminder at 200% · `.rm-pills` (which medicines) | Height **8 px** (content 339 px, Nepali / 307 px, English). The pill names and food instructions can't be seen | Reflow at 200% with no clipping (§3.2, §7) | Make the whole `.reminder` the scroll container: `.reminder{overflow-y:auto}` `.rm-pills{flex:none;overflow:visible}`. Give the pills `min-height:min-content` so they can't shrink below their content. |
| 2 | **Blocker** | Hari reminder at 200% · `[data-a=rSnooze]`, `rSpeak`, `rSkip` | Snooze clipped by `.screen`. Speak and Skip off-screen below y = 760 and can't be reached (the overlay doesn't scroll). English snooze is **3 lines, 187.6 px** | Every action reachable at 200% | As in #1. Also make the action block sticky at the bottom (`.rm-actions{position:sticky;bottom:0;background:var(--bg);padding-top:8px}`) so "I took it" is always visible and the rest scroll. At ≥1.6× drop the snooze icon onto its own line, or shorten the label to "10 min later" / "१० मिनेटपछि". |
| 3 | **Blocker** | Reminder, consent dialog, Sita sheet, Sarita heads-up · focus | `document.activeElement` = `<body>` in all 4. No `aria-modal`. Tabbable elements left behind the overlay: 4 / 3 / 14 / 3 | Dialogs and sheets move focus in, trap it, and return it (WCAG 2.4.3; TalkBack needs focus to land on the alert) | On open: `aria-modal="true"` on `.reminder` / `.dialog` / `.sheet`. Set `inert` on the `.content`, `.topbar`, `.nav` and `.appbar` behind. Focus the alert's heading (`tabindex="-1"`) or its first button. On close, restore focus to the trigger. Native: `AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED` + `importantForAccessibility="noHideDescendants"` on the background. |
| 4 | **Major** | Hari reminder · `button.rm-speak` "Say it again" / "फेरि सुनाउनुहोस्" | **123.6×44** (English) and **135.9×44** (Nepali). Text 18 px | 56×56 dp (Simple) | `.rm-speak{min-height:var(--tap);font-size:var(--fs-label);padding:0 12px}`. Better: give the row equal halves (`flex:1`) so each target is about 154×56. |
| 5 | **Major** | Hari reminder · "I took all 2" ↔ "Remind me in 10 minutes", and snooze ↔ bottom row | **10 dp** vertical gap (both languages) | ≥ 12 dp (§3.3) | `.rm-actions{gap:12px}`. The 2 dp costs nothing, and the reminder has room at 1×. |
| 6 | **Major** | Hari reminder (English) · bottom row "Say it again" ↔ "Not taking it now" | Horizontal gap **13.6 dp**. Passes by 1.6, but Speak is 44 tall and Skip is 56, so the hit areas don't line up. In Nepali the gap is 77 dp | ≥ 12 dp, both ≥ 56 | Put the two buttons in a 2-column grid: `display:grid;grid-template-columns:1fr 1fr;gap:12px`, both `min-height:56px`. Keep "Not taking it now" visually quiet, but give it the same target height. |
| 7 | **Major** | Hari reminder (English) · snooze label wraps | 2 lines at 1× (320×73.2). The icon is left isolated at x = 32 while the text is centred | Label on one line at 1×, and no orphaned icon | Shorten to "Remind me in 10 min" (fits at 22 px), or put the icon above the text when it wraps (`flex-wrap:wrap` + `row-gap:2px`). |
| 8 | **Major** | Sarita heads-up · `.heads .acts button` (Ring his phone / Call / Mark taken) | **110.8×44, 42.3×44, 89.5×44**, gaps **2 dp**. Text 14 px | 48×48, with a gap | `.heads .acts{gap:8px;margin:8px 0 0}` `.heads .acts button{min-height:48px;min-width:64px;padding:0 14px;font-size:15px}`. Or show them as outline buttons in a 3-column grid. |
| 9 | **Major** | Sarita heads-up · Dismiss `.heads .x` | **40×40**, overlapping the "open" button rect (0 dp) | 48×48, with no overlap | `.heads .x{width:48px;height:48px;top:0;right:0}`. Give `.heads .open` `padding-right:52px` so the rects don't overlap. |
| 10 | **Major** | Sarita person view · "Ring again" / "Mark taken" (`.actrow .btn`) | **147×44**, gap 8 dp | 48 dp | `.actrow .btn{min-height:48px}` |
| 11 | **Major** | Sarita person view · Today / Medicines / Report segmented tabs (`.seg2 button`) | **106×42**, gap 2 dp | 48 dp | `.seg2 button{min-height:48px}` (the track becomes 54 px). These are tabs, so add `role="tablist"` / `role="tab"` / `aria-selected`. |
| 12 | **Major** | Sita History · calendar day cells `.cal-d` | **39.7×46**, gap **4 dp** | 48×48 | `.cal{gap:2px}` `.cal-d{height:48px}`. Width is limited by 7 columns in 328 dp. Either let cells reach 46.8 wide with `gap:0` and a 1 px inner border, or use 360-wide content with padding 8. On Android, extend the touch area with `TouchDelegate` to 48×48 even if the visual stays 44. |
| 13 | **Major** | Sita History · future-day cells `.cal-d.nodata` (24 cells) | Text **2.2:1** (#B4AEA5 on #FFF). Focusable `<button>`s that aren't disabled | 4.5:1, or exempt only if truly inactive | Make them inactive: `disabled` + `aria-disabled="true"`, removed from tab order (then the contrast exemption applies). If they stay interactive, use `color:#757069` (**4.91:1**). |
| 14 | **Major** | Sita Today · dose row `.drow-main` (tap = **take**) ↔ ⋮ `doseMenu` | **0 dp** gap. A slip on ⋮ marks the dose taken | ≥ 12 dp (§3.3 applies to both modes) | Put an 8 dp gutter with a 1 px divider between them (`.drow .icon-btn{margin:0 6px 0 2px}`), and make the take action undoable (it already shows an Undo toast, so keep it). Better: a tap on the row opens details, and "Take" is a separate button. |
| 15 | **Major** | Hari More menu · `.menu-item` rows ×7 | Gap **10 dp** | ≥ 12 dp | `.menu{gap:12px}` |
| 16 | **Major** | Hari wizard step 1 · shape and colour tiles `.opt` (×13) | Gap **8 dp** | ≥ 12 dp | `.simple .opts{gap:12px}`. Tiles stay at about 97 dp wide. |
| 17 | **Major** | Hari wizard step 4 · `.whenrow .edit` "बदल्ने" | Text **14 px**. Gap to its time tile **8 dp** | 18 px min (Simple). Gap 12 | `.whenrow .edit{font-size:var(--fs-cap)}` `.whenrow{gap:12px}`. Change the label to "समय बदल्ने" with `aria-label="{period} को समय बदल्ने"`. |
| 18 | **Major** | All screens · icon ligatures in accessible names | **80 of 151** measured target instances (all 20 states) have names like "check मैले खाएँ", "snooze …", "add_circle … chevron_right", "अगाडिarrow_forward". Only 5 `aria-hidden` attributes in the file, none on a `.ms` | Names must be the visible label only (§7, both languages) | Add `aria-hidden="true"` to every `<span class="ms">` (one change in the template helper). Native: icon `contentDescription=null`. |
| 19 | **Major** | Simple mode · unselected `.opt`, `.menu-item`, `.whenrow .edit` borders | `--divider` #E2DBD0 on white = **1.3:1** | 3:1 for boundaries that identify a control (WCAG 1.4.11). §3.1 says the `border` token is for "dividers that matter" | In Simple mode use `border-color:var(--border)` (#8C877F, **3.57:1** on white) for tappable tiles and rows. Keep `--divider` for decoration only. |
| 20 | **Minor** | Sita Today / History · Taken and Taken-late chips, `.cal-d.full` | **5.68:1** (#1E6B34 on #E6F2E8) | Passes AA. Project target 7:1 | Darken `--taken` text on the tint to **#17562A** (7.59:1). Keep #1E6B34 for fills under white text. |
| 21 | **Minor** | Sarita person view · Missed chip | **6.28:1** (#A3261C on #FBE9E7) | 7:1 target | Use **#8A1F17** for text on `missed-tint` (7.82:1) |
| 22 | **Minor** | Hari wizard, selected tiles · primary on primary-tint | **6.53:1** | 7:1 target | Use `--primary-press` #084A45 for the text of selected tiles (8.65:1) |
| 23 | **Minor** | Sita nav labels `.nav button` | **13 px** | 14 sp (Standard) | `.nav button{font-size:14px}` |
| 24 | **Minor** | Sarita heads-up source line `.heads .src`, calendar weekdays `.cal .wd`, legend `.legend` | **12 px**, **12 px**, **13 px** | 14 sp | Set all three to 14 px. Weekdays may abbreviate to 1 letter ("S M T…") with `abbr` titles. |
| 25 | **Minor** | Sita and Sarita appbar `h1` | Content **35 px** clipped to 33 px (`overflow:hidden`) | No clipped glyphs | `.appbar h1{line-height:1.5;padding-block:2px}` |
| 26 | **Minor** | Sita Today · FAB "Add medicine" | Covers the last row's text ("After fo…") at rest | Content must not be obscured (WCAG 2.4.11 for focus) | Already has 96 px bottom padding; also add `scroll-padding-bottom:96px` so focused rows scroll clear of the FAB. |
| 27 | **Minor** | Hari wizard step 4 · `.whenrow .opt` names | "बिहान बिहान ८:००" (the period is said twice) | Clear and unique names | Render the second line as the time only ("८:००"), or set `aria-label="बिहान, ८:००"` |
| 28 | **Minor** | Devanagari line height on `.btn`, `.title`, `.topbar h1`, `.opt` | **1.25 to 1.35** | Spec says "never below 1.5 for Nepali" (§3.2). Note that the spec's own `label` token is 1.3 | No clipping observed with Mukta, even on 2-line buttons at 2×. Resolve the spec conflict: either allow 1.3 for single-line labels, or add `.screen:lang(ne) .btn,.screen:lang(ne) .title{line-height:1.5}`. |
| 29 | **Minor** | Hari Home at 200% | "I took both" is below the fold. Content 1966 px / 730 px | Primary action visible without scrolling, if possible | At ≥ 1.5× font scale, put the due card's take button first, before the time and pill list, or make it sticky. |
| 30 | **Minor** | Hari Home (default, Nepali) · "Call Sarita" | Below the fold at 1× (875 / 730 px) | n/a (reachable by scrolling) | Acceptable. Consider moving "Call Sarita" above "More". |

**Not counted:** the status bar time (14 px) is mock Android system UI and is `aria-hidden`. Bottom-nav tabs that touch each other (0 dp) are 90×65 each and follow the standard Material pattern. The sheet scrim (`[data-a=closeSheet]`) is a click-outside area, not a target.

## 3. 200% text scale: what breaks

Method: `#phone-hari .screen{--fs-display:96px;--fs-title:56px;--fs-bodylg:48px;--fs-body:44px;--fs-label:44px;--fs-cap:36px}`. Icons, the status bar and fixed-px sizes did not scale.

- **Reminder (blocker).** The overlay is `display:flex; column` with `overflow` hidden by `.screen`. Time (2 lines), title (2 lines) and buttons take all the space, so `.rm-pills` (`flex:1`) shrinks to **8 px**. The medicine descriptions vanish (Nepali content 339 px, English 307 px). Snooze is cut at the screen edge, and "Say it again" and "Not taking it now" sit beyond y = 760 with no way to scroll to them. In English, "I took all 2" is 1 line, snooze 3 lines (188 px), Speak 3 lines (162 px) and Skip 3 lines (176 px). See `a11y-shots/h200_rem_ne.png` and `h200_rem_en.png`.
- **Home.** Nothing is clipped, and the `.content` scroller works (1966 px of content). But the due card's take button is off the first screen, and so is the missed card's button in the missed state (2612 px of content).
- **Hard-coded px that would not follow Android font scale** (so the prototype under-reports): `.stat b` 26px, `.cal-d` 15px, `.cal .wd` 12px, `.legend` 13px, `.nav button` 13px, `.heads` 12/14/16px, `.seg2` 15px, `.actrow .btn` 15px, `.whenrow .edit` 14px, `.lang-btn` 30px, `.bigcode` 56px, `.codein` 32px. On Android these must be `sp`.
- 2-line Nepali buttons at 44 px with line-height 1.3 showed **no matra collisions** (zoomed crop checked).

## 4. Other checks

| Check | Result |
|---|---|
| Colour-only meaning | Pass: chips, calendar cells and alert lines all pair a colour with an icon and a word (calendar: icon + `aria-label`) |
| Live regions | Pass: toast `role=status`, heads-up `role=alert`, reminder `role=alertdialog` with a label |
| Reduced motion | Pass: `@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}` |
| Focus ring | Pass: 3 px `--primary` outline with 2 px offset on `:focus-visible` (7.2:1 on `bg`) |
| Focus management in overlays | **Fail**: see failure #3 |
| `[data-a]` on non-buttons | Only `.scrim` (a click-outside area). All other actions are real `<button>`s |
| Decorative SVGs | Pass: pill SVGs `aria-hidden`. QR has `role=img` + label |


## Appendix A. Raw measurements

Columns: size from `getBoundingClientRect`; gap = Euclidean distance to the nearest other visible target (0 = touching or overlapping); text px = smallest visible text in the target; contrast = worst text run, fg/bg composited; border ratio = border vs the background behind the element. "Accessible name (as read)" includes un-hidden icon ligatures, because that is what a screen reader announces. Flags use Simple ≥56 / gap 12 / text 18, and Standard ≥48 / gap 8 / text 14.

### A.1 Hari reminder, 2 pills, Nepali (`h_rem_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=rTaken]` | check मैले सबै २ वटा खाएँ | 320×72 | 10 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | gap<12, icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=rSnooze]` | snooze १० मिनेटपछि सम्झाउनुहोस् | 320×72 | 10 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | gap<12, icon ligature in name |
| 3 | `button.rm-speak[data-a=rSpeak]` | volume_up फेरि सुनाउनुहोस् | 135.9×44 | 16 | 18 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | <56, icon ligature in name |
| 4 | `button.btn.btn-text[data-a=rSkip]` | अहिले खान्नँ | 107×56 | 10 | 22 | 1 | 8.84 (#4A4640/#FBF8F3) | — | gap<12 |

### A.2 Hari reminder, 2 pills, English (`h_rem_en`, simple, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=rTaken]` | check I took all 2 | 320×72 | 10 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | gap<12, icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=rSnooze]` | snooze Remind me in 10 minutes | 320×73.2 | 10 | 22 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | gap<12, icon ligature in name, wraps 2 lines |
| 3 | `button.rm-speak[data-a=rSpeak]` | volume_up Say it again | 123.6×44 | 13.6 | 18 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | <56, icon ligature in name |
| 4 | `button.btn.btn-text[data-a=rSkip]` | Not taking it now | 182.8×56 | 10 | 22 | 1 | 8.84 (#4A4640/#FBF8F3) | — | gap<12 |

### A.3 Hari Home (default), Nepali (`h_home_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=takeGroup]` | check मैले सबै २ वटा खाएँ | 286×72 | 103 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=go]` | format_list_bulleted आजका सबै औषधि | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name |
| 3 | `button.btn.btn-secondary[data-a=go]` | apps थप | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |
| 4 | `button.btn.btn-secondary[data-a=call]` | call सरितालाई फोन गर्नुहोस् | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

Scroll containers: div.content scrolls 875/730

### A.4 Hari Home (default), English (`h_home_en`, simple, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=takeGroup]` | check I took all 2 | 286×72 | 103 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=go]` | format_list_bulleted All of today's medicines | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name |
| 3 | `button.btn.btn-secondary[data-a=go]` | apps More | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name |
| 4 | `button.btn.btn-secondary[data-a=call]` | call Call Sarita | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "8:05": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

Scroll containers: div.content scrolls 820/730

### A.5 Hari Home after advance(45), missed card (`h_missed_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-secondary[data-a=takeMissed]` | check मैले सबै २ वटा खाएँ | 286×72 | 364.6 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=go]` | format_list_bulleted आजका सबै औषधि | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |
| 3 | `button.btn.btn-secondary[data-a=go]` | apps थप | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |
| 4 | `button.btn.btn-secondary[data-a=call]` | call सरितालाई फोन गर्नुहोस् | 320×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:५०": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

Scroll containers: div.content scrolls 1065/730

### A.6 Hari More menu (`h_more_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.back[data-a=back]` | arrow_back पछाडि | 97.5×56 | 57.4 | 22 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | icon ligature in name |
| 2 | `button.menu-item[data-a=newMed]` | add_circle औषधि थप्नुहोस् chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 3 | `button.menu-item[data-a=go]` | medication मेरा औषधि chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 4 | `button.menu-item[data-a=go]` | family_restroom मेरो परिवार chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 5 | `button.menu-item[data-a=go]` | history इतिहास chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 6 | `button.menu-item[data-a=go]` | picture_as_pdf रिपोर्ट (PDF) chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 7 | `button.menu-item[data-a=go]` | settings सेटिङ chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 8 | `button.menu-item[data-a=help]` | help सहायता chevron_right | 320×72 | 10 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

### A.7 Hari wizard step 1 (look) (`h_wiz1_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.back[data-a=wBack]` | arrow_back पछाडि | 97.5×56 | 100.4 | 22 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=wPhoto]` | photo_camera चक्कीको फोटो खिच्नुहोस् | 320×72 | 59 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name |
| 3 | `button.opt[data-a=wShape]` | गोलो चक्की | 101.3×94.5 | 8 | 18 | 1 | 6.53 (#0B5E57/#E3F0EE) | 7.2 | gap<12, <7:1 target |
| 4 | `button.opt[data-a=wShape]` | लाम्चो चक्की | 101.3×94.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 5 | `button.opt[data-a=wShape]` | क्याप्सुल | 101.3×94.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 6 | `button.opt[data-a=wShape]` | झोल औषधि | 101.3×94.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 7 | `button.opt[data-a=wShape]` | थोपा | 101.3×94.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 8 | `button.opt[data-a=wColor]` | सेतो | 101.3×80.5 | 8 | 18 | 1 | 6.53 (#0B5E57/#E3F0EE) | 7.2 | gap<12, <7:1 target |
| 9 | `button.opt[data-a=wColor]` | क्रिम रङको | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 10 | `button.opt[data-a=wColor]` | पहेँलो | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12 |
| 11 | `button.opt[data-a=wColor]` | निलो | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, below fold/off-screen |
| 12 | `button.opt[data-a=wColor]` | हरियो | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, below fold/off-screen |
| 13 | `button.opt[data-a=wColor]` | खैरो | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, below fold/off-screen |
| 14 | `button.opt[data-a=wColor]` | दुई रङको | 101.3×80.5 | 8 | 18 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, below fold/off-screen |
| 15 | `button.btn.btn-primary[data-a=wNext]` | अगाडिarrow_forward | 320×72 | 12.1 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)
- `button.opt[data-a=wShape] in div.opts.c3` "गोलो चक्की": 18 px, 6.53:1 (#0B5E57 on #E3F0EE)
- `button.opt[data-a=wColor] in div.opts.c3` "सेतो": 18 px, 6.53:1 (#0B5E57 on #E3F0EE)

Scroll containers: div.content scrolls 765/475

### A.8 Hari wizard step 4 (times) (`h_wiz4_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.back[data-a=wBack]` | arrow_back पछाडि | 97.5×56 | 143.4 | 22 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | icon ligature in name |
| 2 | `button.opt[data-a=wTime]` | wb_twilight बिहान बिहान ८:०० | 240×75 | 8 | 22 | 1 | 6.53 (#0B5E57/#E3F0EE) | 7.2 | gap<12, <7:1 target, icon ligature in name |
| 3 | `button.edit[data-a=wEditTime]` | edit बदल्ने | 72×75 | 8 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | 1.3 | gap<12, text<18, icon ligature in name |
| 4 | `button.opt[data-a=wTime]` | light_mode दिउँसो दिउँसो १:०० | 240×75 | 8 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 5 | `button.edit[data-a=wEditTime]` | edit बदल्ने | 72×75 | 8 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | 1.3 | gap<12, text<18, icon ligature in name |
| 6 | `button.opt[data-a=wTime]` | wb_sunny साँझ साँझ ६:०० | 240×75 | 8 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 7 | `button.edit[data-a=wEditTime]` | edit बदल्ने | 72×75 | 8 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | 1.3 | gap<12, text<18, icon ligature in name |
| 8 | `button.opt[data-a=wTime]` | dark_mode राति राति ९:०० | 240×75 | 8 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | gap<12, icon ligature in name |
| 9 | `button.edit[data-a=wEditTime]` | edit बदल्ने | 72×75 | 8 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | 1.3 | gap<12, text<18, icon ligature in name |
| 10 | `button.btn.btn-primary[data-a=wNext]` | अगाडिarrow_forward | 320×72 | 88.6 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)
- `b in span` "बिहान": 22 px, 6.53:1 (#0B5E57 on #E3F0EE)
- `span in button.opt[data-a=wTime]` "बिहान ८:००": 22 px, 6.53:1 (#0B5E57 on #E3F0EE)
- `button.edit[data-a=wEditTime] in div.whenrow` "बदल्ने": 14 px, 7.63:1 (#0B5E57 on #FFFFFF)

### A.9 Hari wizard step 5 (food) (`h_wiz5_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.back[data-a=wBack]` | arrow_back पछाडि | 97.5×56 | 100.4 | 22 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | icon ligature in name |
| 2 | `button.opt.wide[data-a=wFood]` | hourglass_top खाना अघि | 320×72 | 16 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | icon ligature in name |
| 3 | `button.opt.wide[data-a=wFood]` | restaurant खाना पछि | 320×72 | 16 | 22 | 1 | 6.53 (#0B5E57/#E3F0EE) | 7.2 | <7:1 target, icon ligature in name |
| 4 | `button.opt.wide[data-a=wFood]` | dinner_dining खानासँगै | 320×72 | 16 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | icon ligature in name |
| 5 | `button.opt.wide[data-a=wFood]` | no_meals खाली पेटमा | 320×72 | 16 | 22 | 1 | 17.2 (#1C1B1A/#FFFFFF) | 1.3 | icon ligature in name |
| 6 | `button.btn.btn-primary[data-a=wNext]` | अगाडिarrow_forward | 320×72 | 143.6 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)
- `button.opt.wide[data-a=wFood] in div.content` "खाना पछि": 22 px, 6.53:1 (#0B5E57 on #E3F0EE)

### A.10 Hari My family (`h_family_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.back[data-a=back]` | arrow_back पछाडि | 97.5×56 | 228.6 | 22 | 1 | 7.2 (#0B5E57/#FBF8F3) | — | icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=call]` | call सरितालाई फोन गर्नुहोस् | 286×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | icon ligature in name |
| 3 | `button.btn.btn-primary[data-a=famLink]` | link सरितालाई मेरो औषधि हेर्न दिनुहोस् | 286×73.2 | 12 | 22 | 2 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name, wraps 2 lines |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

### A.11 Hari consent dialog (`h_consent_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=dYes]` | हो, दिनुहोस् | 280×72 | 12 | 22 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | ok |
| 2 | `button.btn.btn-secondary[data-a=dNo]` | होइन | 280×72 | 12 | 22 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | ok |

### A.12 Sarita heads-up alert (`c_heads`, standard, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-secondary[data-a=call]` | call Call | 142×48 | 10 | 17 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | icon ligature in name |
| 2 | `button.btn.btn-primary[data-a=open]` | See today | 142×48 | 10 | 17 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | ok |
| 3 | `button.icon-btn.x[data-a=hx]` | Dismiss | 40×40 | 0 | — | 0 | — (icon only) | — | <48, gap<8 |
| 4 | `button.open[data-a=hopen]` | Hari Ba hasn't taken his 8:00 AM medicine Amlodi | 310×89.2 | 0 | 14 | 2 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, wraps 2 lines |
| 5 | `button[data-a=ring]` | Ring his phone | 110.8×44 | 2 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | — | <48, gap<8 |
| 6 | `button[data-a=call]` | Call | 42.3×44 | 2 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | — | <48, gap<8 |
| 7 | `button[data-a=markAsk]` | Mark taken | 89.5×44 | 2 | 14 | 1 | 7.63 (#0B5E57/#FFFFFF) | — | <48, gap<8 |

Non-target text below threshold (min size or < 7:1):

- `p.src in div.heads.bad` "CuraSaathi · now": 12 px, 9.37:1 (#4A4640 on #FFFFFF)

### A.13 Sarita person view (Today tab) (`c_person`, standard, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.icon-btn[data-a=go]` | Back | 48×48 | 15.5 | — | 0 | — (icon only) | — | ok |
| 2 | `button.icon-btn[data-a=call]` | Call Hari Ba | 48×48 | 15.5 | — | 0 | — (icon only) | — | ok |
| 3 | `button[data-a=tab]` | Today | 106×42 | 2 | 15 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | <48, gap<8 |
| 4 | `button[data-a=tab]` | Medicines | 106×42 | 2 | 15 | 1 | 7.82 (#4A4640/#EFEAE2) | — | <48, gap<8 |
| 5 | `button[data-a=tab]` | Report | 106×42 | 2 | 15 | 1 | 7.82 (#4A4640/#EFEAE2) | — | <48, gap<8 |
| 6 | `button.btn.btn-secondary[data-a=ring]` | ring_volume Ring again | 147×44 | 8 | 15 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | <48, icon ligature in name |
| 7 | `button.btn.btn-secondary[data-a=markAsk]` | check Mark taken | 147×44 | 8 | 15 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | <48, icon ligature in name |
| 8 | `button.btn.btn-secondary[data-a=ring]` | ring_volume Ring again | 147×44 | 8 | 15 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | <48, icon ligature in name |
| 9 | `button.btn.btn-secondary[data-a=markAsk]` | check Mark taken | 147×44 | 8 | 15 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | <48, icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span.chip.st-missed in span.meta` "Missed": 14 px, 6.28:1 (#A3261C on #FBE9E7)

Overflow: h1 content clipped vertically (35>33)

Scroll containers: div.content scrolls 712/674

### A.14 Sita Today (`s_today`, standard, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.icon-btn[data-a=go]` | Settings | 48×48 | 137.5 | — | 0 | — (icon only) | — | ok |
| 2 | `button.drow-main[data-a=tapDose]` | Thyroxine 6:30 AM, Taken | 278×90 | 0 | 14 | 1 | 5.68 (#1E6B34/#E6F2E8) | — | gap<8, <7:1 target |
| 3 | `button.icon-btn[data-a=doseMenu]` | Dose options | 48×48 | 0 | — | 0 | — (icon only) | — | gap<8 |
| 4 | `button.drow-main[data-a=tapDose]` | Vitamin B12 8:30 AM, Taken late | 278×90 | 0 | 14 | 1 | 5.68 (#1E6B34/#E6F2E8) | — | gap<8, <7:1 target |
| 5 | `button.icon-btn[data-a=doseMenu]` | Dose options | 48×48 | 0 | — | 0 | — (icon only) | — | gap<8 |
| 6 | `button.drow-main[data-a=tapDose]` | Vitamin D3 1:00 PM, Due now | 278×90 | 0 | 14 | 1 | 7.59 (#6B4500/#FFF1D6) | — | gap<8 |
| 7 | `button.icon-btn[data-a=doseMenu]` | Dose options | 48×48 | 0 | — | 0 | — (icon only) | — | gap<8 |
| 8 | `button.drow-main[data-a=tapDose]` | Ferrous sulfate 8:00 PM, Upcoming | 278×112.1 | 0 | 14 | 2 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, wraps 2 lines |
| 9 | `button.fab[data-a=newMed]` | add Add medicine | 168.3×56 | 0 | 17 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | gap<8, icon ligature in name |
| 10 | `button[data-a=tab]` | today Today | 90×65 | 0 | 13 | 1 | 7.63 (#0B5E57/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 11 | `button[data-a=tab]` | medication Medicines | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 12 | `button[data-a=tab]` | calendar_month History | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 13 | `button[data-a=tab]` | picture_as_pdf Report | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |

Non-target text below threshold (min size or < 7:1):

- `span.chip.st-taken in span.meta` "Taken": 14 px, 5.68:1 (#1E6B34 on #E6F2E8)
- `span.chip.st-late in span.meta` "Taken late": 14 px, 5.68:1 (#1E6B34 on #E6F2E8)
- `button[data-a=tab] in nav.nav` "Today": 13 px, 7.63:1 (#0B5E57 on #FFFFFF)
- `button[data-a=tab] in nav.nav` "Medicines": 13 px, 9.37:1 (#4A4640 on #FFFFFF)

Overflow: h1 content clipped vertically (35>33)

Scroll containers: div.content.with-fab scrolls 706/602

### A.15 Sita dose-menu sheet (`s_sheet`, standard, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `div.scrim[data-a=closeSheet]` | Dose options | 360×760 | — | 17 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | scrim (click-outside), not a target, icon ligature in name |
| 2 | `button.sheet-item[data-a=sTake]` | check_circle Mark as taken | 328×48 | 10 | 17 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | icon ligature in name |
| 3 | `button.sheet-item[data-a=sSkip]` | remove_circle Mark as skipped | 328×48 | 10 | 17 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | icon ligature in name |
| 4 | `button.sheet-item[data-a=sReset]` | restart_alt Clear status | 328×48 | 10 | 17 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | icon ligature in name |
| 5 | `button.sheet-item[data-a=editMed]` | edit Edit medicine | 328×48 | 10 | 17 | 1 | 17.2 (#1C1B1A/#FFFFFF) | — | icon ligature in name |

### A.16 Sita History calendar (`s_history`, standard, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.icon-btn[data-a=go]` | Settings | 48×48 | 25.5 | — | 0 | — (icon only) | — | ok |
| 2 | `button.icon-btn[data-a=calPrev]` | Previous month | 48×48 | 45.1 | — | 0 | — (icon only) | — | ok |
| 3 | `button.icon-btn[data-a=calNext]` | Next month | 48×48 | 22 | — | 0 | — (icon only) | — | ok |
| 4 | `button[data-a=tab]` | today Today | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 5 | `button[data-a=tab]` | medication Medicines | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 6 | `button[data-a=tab]` | calendar_month History | 90×65 | 0 | 13 | 1 | 7.63 (#0B5E57/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 7 | `button[data-a=tab]` | picture_as_pdf Report | 90×65 | 0 | 13 | 1 | 9.37 (#4A4640/#FFFFFF) | — | gap<8, text<14, icon ligature in name |
| 8 | `button.cal-d.full[data-a=calDay]` | 4 cells, e.g. '1 Dec: All taken' | 39.7×46 | 4 | 15 | 1 | 5.68 (#1E6B34/#E6F2E8) | — | <48, gap<8, <7:1 target |
| 9 | `button.cal-d.part[data-a=calDay]` | 3 cells, e.g. '2 Dec: Some missed' | 39.7×46 | 4 | 15 | 1 | 7.59 (#6B4500/#FFF1D6) | — | <48, gap<8 |
| 10 | `button.cal-d.nodata[data-a=calDay]` | 24 cells, e.g. '8 Dec: No doses recorded' | 39.7×46 | 4 | 15 | 1 | 2.2 (#B4AEA5/#FFFFFF) | — | <48, gap<8, contrast FAIL AA |

Non-target text below threshold (min size or < 7:1):

- `span.wd in div.cal` "Su": 12 px, 9.37:1 (#4A4640 on #FFFFFF)
- `button.cal-d.full[data-a=calDay] in div.cal` "1": 15 px, 5.68:1 (#1E6B34 on #E6F2E8)
- `button.cal-d.nodata[data-a=calDay] in div.cal` "8": 15 px, 2.2:1 (#B4AEA5 on #FFFFFF)
- `span in div.legend` "All taken": 13 px, 9.37:1 (#4A4640 on #FFFFFF)
- `span.chip.st-taken in span.right` "Taken": 14 px, 5.68:1 (#1E6B34 on #E6F2E8)
- `span.chip.st-late in span.right` "Taken late": 14 px, 5.68:1 (#1E6B34 on #E6F2E8)
- `button[data-a=tab] in nav.nav` "Today": 13 px, 9.37:1 (#4A4640 on #FFFFFF)
- `button[data-a=tab] in nav.nav` "History": 13 px, 7.63:1 (#0B5E57 on #FFFFFF)

Overflow: h1 content clipped vertically (35>33)

Scroll containers: div.content scrolls 828/602

### A.17 Hari Home at 200% text, Nepali (`h200_home_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=takeGroup]` | check मैले सबै २ वटा खाएँ | 286×130.4 | 211 | 44 | 2 | 7.63 (#FFFFFF/#0B5E57) | — | icon ligature in name, below fold/off-screen, wraps 2 lines |
| 2 | `button.btn.btn-secondary[data-a=go]` | format_list_bulleted आजका सबै औषधि | 320×130.4 | 12 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen, wraps 2 lines |
| 3 | `button.btn.btn-secondary[data-a=go]` | apps थप | 320×73.2 | 12 | 44 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |
| 4 | `button.btn.btn-secondary[data-a=call]` | call सरितालाई फोन गर्नुहोस् | 320×130.4 | 12 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen, wraps 2 lines |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:०५": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

Scroll containers: div.content scrolls 1966/730

### A.18 Hari Home (missed) at 200% text (`h200_missed_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-secondary[data-a=takeMissed]` | check मैले सबै २ वटा खाएँ | 286×130.4 | 991.8 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.63 | icon ligature in name, below fold/off-screen, wraps 2 lines |
| 2 | `button.btn.btn-secondary[data-a=go]` | format_list_bulleted आजका सबै औषधि | 320×130.4 | 12 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen, wraps 2 lines |
| 3 | `button.btn.btn-secondary[data-a=go]` | apps थप | 320×73.2 | 12 | 44 | 1 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen |
| 4 | `button.btn.btn-secondary[data-a=call]` | call सरितालाई फोन गर्नुहोस् | 320×130.4 | 12 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | icon ligature in name, below fold/off-screen, wraps 2 lines |

Non-target text below threshold (min size or < 7:1):

- `span in div.sbar` "८:५०": 14 px, 16.23:1 (#1C1B1A on #FBF8F3)

Scroll containers: div.content scrolls 2612/730

### A.19 Hari reminder at 200% text, Nepali (`h200_rem_ne`, simple, lang=ne)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=rTaken]` | check मैले सबै २ वटा खाएँ | 320×130.4 | 10 | 44 | 2 | 7.63 (#FFFFFF/#0B5E57) | — | gap<12, icon ligature in name, wraps 2 lines |
| 2 | `button.btn.btn-secondary[data-a=rSnooze]` | snooze १० मिनेटपछि सम्झाउनुहोस् | 320×130.4 | 10 | 44 | 2 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | gap<12, icon ligature in name, clipped by div.screen.simple, wraps 2 lines |
| 3 | `button.rm-speak[data-a=rSpeak]` | volume_up फेरि सुनाउनुहोस् | 177.2×108 | 0 | 36 | 2 | 7.2 (#0B5E57/#FBF8F3) | — | gap<12, icon ligature in name, clipped by div.screen.simple, below fold/off-screen, wraps 2 lines |
| 4 | `button.btn.btn-text[data-a=rSkip]` | अहिले खान्नँ | 142.8×118.4 | 0 | 44 | 2 | 8.84 (#4A4640/#FBF8F3) | — | gap<12, clipped by div.screen.simple, below fold/off-screen, wraps 2 lines |

Scroll containers: div.rm-pills.multi scrolls 339/8

### A.20 Hari reminder at 200% text, English (`h200_rem_en`, simple, lang=en)

| # | Element | Accessible name (as read) | W×H | Gap → nearest | Text px | Lines | Text contrast (fg/bg) | Border ratio | Flags |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `button.btn.btn-primary[data-a=rTaken]` | check I took all 2 | 320×73.2 | 10 | 44 | 1 | 7.63 (#FFFFFF/#0B5E57) | — | gap<12, icon ligature in name |
| 2 | `button.btn.btn-secondary[data-a=rSnooze]` | snooze Remind me in 10 minutes | 320×187.6 | 10 | 44 | 3 | 7.63 (#0B5E57/#FFFFFF) | 7.2 | gap<12, icon ligature in name, clipped by div.screen.simple, below fold/off-screen, wraps 3 lines |
| 3 | `button.rm-speak[data-a=rSpeak]` | volume_up Say it again | 119.1×162 | 0 | 36 | 3 | 7.2 (#0B5E57/#FBF8F3) | — | gap<12, icon ligature in name, clipped by div.screen.simple, below fold/off-screen, wraps 3 lines |
| 4 | `button.btn.btn-text[data-a=rSkip]` | Not taking it now | 200.9×175.6 | 0 | 44 | 3 | 8.84 (#4A4640/#FBF8F3) | — | gap<12, clipped by div.screen.simple, below fold/off-screen, wraps 3 lines |

Scroll containers: div.rm-pills.multi scrolls 307/8

## Appendix B. Focus probe

| State | Overlay | role | aria-modal | activeElement after open | Tabbable outside overlay |
|---|---|---|---|---|---|
| reminder | .reminder | alertdialog | none | BODY. | 4 |
| consent | .scrim.center | alertdialog | none | BODY. | 3 |
| sita_sheet | .scrim | dialog | none | BODY. | 14 |
| care_heads | .heads.bad | alert | none | BODY. | 3 |

Scripts and raw JSON: `/private/tmp/claude-502/s/351905446941/scratchpad/a11y/` (`measure.js`, `run.py`, `results.json`, `focus.json`).
