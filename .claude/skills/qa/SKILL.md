---
name: qa
description: Test the live Runloop prototype in a real browser. Use when the user says "/qa", "test the app", "QA this", "check if anything broke", or after changing prototype/ screens. With no argument, it runs the automated sweep and summarises it. "/qa deep" hands off to the runloop-qa agent for journey testing too. "/qa watch" opens a visible browser so the user can watch it test. "/qa Home,Chat" limits the run to those screens.
---

# /qa: live test of the Runloop prototype

1. **Make sure the app is up.** `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:4323/`. If it isn't 200, start `python3 -m http.server 4323` in `/Users/anisha/RunLoop/prototype` as a background command.

2. **Pick the mode from the argument:**
   - none: `cd /Users/anisha/RunLoop/qa && node sweep.mjs` (all screens and taps, ~6 min; run it in the background and wait for the notification).
   - screen names (for example `Home,Chat`): `node sweep.mjs --only=Home,Chat`.
   - `quick`: `node sweep.mjs --no-taps --no-dark`.
   - `watch`: `node sweep.mjs --headed --slow` (opens Chrome so the user can watch it tap through).
   - `deep`: launch the **runloop-qa** agent. It runs the sweep itself, then walks the user journeys and checks DESIGN.md. Relay its verdict and failures.

3. **Report.** Read `qa/runs/latest/report.md`. Before you call a failure real, open its screenshot under `qa/runs/latest/shots/`. Give the user:
   - the verdict and counts,
   - the real failures grouped by cause (one row per cause, not per state), with screen, what's wrong and where to fix it,
   - one line on the warnings (what kinds, and whether any matter),
   - the report path.

Don't fix anything unless the user asks. If they do, fix it, then re-run `/qa <those screens>` to prove it, and follow the docs-sync rule (update docs/index.html, docs/DESIGN.md and the screenshots in the same turn).
