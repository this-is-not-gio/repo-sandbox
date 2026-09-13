# CoA Pre-Licensing Workflow Automation

Playwright-based browser automation for the **Certificate of Authority (CoA) pre-licensing workflow** on the Kora ERP licensing platform (`licensing-staff.dev.kora-erp.ai` and its client/admin portal equivalents).

This is an internal ops/QA tool, not application code. It drives real staging environments end-to-end through three chained phases:

```
Pre-Licensing:  Company Admin → Division Manager → Action Officer → Supervisor →
                Company Admin (fee + on-site date) → Supervisor → Division Manager →
                Deputy Commissioner → IC Commissioner
Evaluation:     Action/Evaluation Officer → Supervisor → Division Manager →
                Deputy Commissioner → IC Commissioner
                (either the Approve path or the Disapprove path — same actor order, different outcome)
Processing:     Company Admin (licensing fee) → Evaluation Officer → Supervisor →
                Division Manager → IC Commissioner
```

Scripts use raw `playwright` (not `@playwright/test`) and launch a real, visible Microsoft Edge browser — they are not headless/CI-ready as-is.

## Getting it running on your machine

1. **Install Node.js** (LTS) if you don't have it — [nodejs.org](https://nodejs.org).
2. **Install a browser Playwright can drive** — the scripts currently launch Microsoft Edge via `channel: 'msedge'`, so Edge needs to be installed by default. If you'd rather use a different browser, edit the `chromium.launch({ channel: 'msedge', ... })` call in `navigations/*.js`: drop `channel: 'msedge'` entirely to use Playwright's bundled Chromium, set `channel: 'chrome'` for Google Chrome, or swap `chromium` for `firefox`/`webkit` for those browsers (run `npx playwright install` first if you switch to a browser Playwright manages itself, i.e. anything other than Edge/Chrome).
3. **Clone/pull this repo** and open a terminal in the project root.
4. **Install dependencies:**
   ```bash
   npm install
   ```
5. **Get the staging credentials and portal URLs** for each actor (company admin, division manager, action officer, supervisor, deputy commissioner, IC commissioner) from whoever owns the Kora ERP staging environment on your team — these are not stored in the repo.
6. **Copy `.env.example` to `.env`** (`cp .env.example .env`) and fill in the values from step 5.
7. **Make sure you're on a machine with a display** — `headless: false` means it needs an actual desktop session (local machine or a VM with a graphical session/RDP), not a headless CI runner or plain SSH shell.
8. **Run the full workflow:**
   ```bash
   node navigations/automated-certificate-of-authority-prelicensing-workflow.js
   ```
   Edge will open visibly and drive itself through both phases. When it hits a `page.pause()` (document upload confirmation, fee payment, on-site date selection, or final commissioner approval), the Playwright inspector will open — complete that step manually in the browser, then click "Resume" in the inspector to let the script continue.

If login fails for a specific actor, double check you used that actor's credentials against *their* portal (`STAFF_ENDPOINT` vs `CLIENT_ENDPOINT`) — credentials are not interchangeable across portals.

## Requirements

- Node.js
- A browser Playwright can drive — Microsoft Edge by default (scripts launch `channel: 'msedge'`), or another browser of your choice if you adjust the launch call (see [Getting it running on your machine](#getting-it-running-on-your-machine))
- A graphical session (`headless: false`) — cannot run on a headless server as-is

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and fill in the real values:

```bash
cp .env.example .env
```

- `STAFF_ENDPOINT` / `CLIENT_ENDPOINT` / `ADMIN_ENDPOINT` are base portal URLs — scripts append `/login`.
- Staff-side actors (division manager, action officer, supervisor, deputy commissioner, commissioner) share the single `PASSWORD` value.
- `COMPANY_NAME` is used to locate the application row in staff-side tables.
- `COMPANY_INCORPORATOR` selects an entry from the "List of Incorporators" upload menu during the application step — it must match the option text exactly as rendered in the live UI.
- Each actor's credentials only work against their own portal — mixing them up will fail login.

## Running

```bash
node navigations/automated-certificate-of-authority-prelicensing-workflow.js   # full pre-licensing + evaluation + processing pipeline, all actors
```

There are no npm scripts defined — run the files directly with `node`.

**Which evaluation path runs is picked by which block is commented out in the script, not by a flag.** As of now the Approve-path calls in `navigations/automated-certificate-of-authority-prelicensing-workflow.js` are commented out and the Disapprove-path calls are active, so a default run ends in a rejection letter, not an approval. To run the Approve path instead, comment out the Disapprove-path block and uncomment the Approve-path block above it (both use the same `page`/application state, so don't run both in the same pass — the application can only take one outcome).

> **Note:** `@playwright/test`, `playwright.config.ts`, and `tests/` exist from `npm init playwright` scaffolding but are unused. `tests/example.spec.ts` is the default template, not real coverage. Don't run `npx playwright test` expecting it to exercise this project.

## Project structure

```
action_certificate_of_authority_pre-licensing.js   Pre-licensing phase — company admin apply/pay/schedule,
                                                    division manager, action officer, supervisor, deputy
                                                    commissioner, IC commissioner steps, plus login()/logout()
action_certificate_of_authority_evaluation.js      Evaluation phase — evaluation officer, supervisor, division
                                                    manager, deputy/IC commissioner steps for BOTH the Approve
                                                    and Disapprove evaluation paths, plus login()/logout()
action_certificate_of_authority_processing.js      Processing phase — company admin licensing-fee payment,
                                                    evaluation officer, supervisor, division manager, IC
                                                    commissioner steps, plus login()/logout()
navigations/                                       Orchestration scripts that chain the action modules'
                                                    steps across actors/portals
samples/                                            Fixed PDF fixtures (01_–10_ + sample.pdf) uploaded
                                                    during the application flow
```

- **`action_certificate_of_authority_pre-licensing.js`** / **`action_certificate_of_authority_evaluation.js`** — literal, hardcoded Playwright locator chains from codegen/recording (e.g. `getByRole('button', { name: 'Approve and Continue' })`). Expect brittle, UI-text-dependent selectors, not abstracted page objects. These were previously one combined `action.js`, since split by phase — pre-licensing (application through IC commissioner sign-off) vs. evaluation (the re-approval chain that follows it).
- **Evaluation has two parallel paths, not one.** `action_certificate_of_authority_evaluation.js` exports both an Approve path (`evaluation_officer_approve_the_application` → `supervisor_approve_the_evaluation` → `division_manager_approve_the_evaluation` → `deputy_commissioner_approve_the_evaluation` → `ic_commissioner_approve_the_evaluation`) and a Disapprove path (`evaluation_officer_disapprove_the_application` → `supervisor_approve_the_disapproved_evaluation` → `division_manager_approve_the_disapproved_evaluation` → `deputy_commissioner_approve_the_disapproved_evaluation` → `ic_commissioner_approve_the_disapproved_evaluation`) — same actor order, opposite outcome. `evaluation_officer_disapprove_the_application` additionally fills in a rejection letter (recipient, subject, boilerplate denial body, and today's date) before submitting for review.
- **`action_certificate_of_authority_processing.js`** — the Processing phase that follows an approved evaluation: company admin pays the licensing fee (`company_pay_the_licensing_fee`, client portal), then evaluation officer, supervisor, division manager, and IC commissioner steps carry it through to final approval (`ic_commissioner_approve_the_evaluation_licensing`, which ends in a `page.pause()`). Unlike the pre-licensing/evaluation modules, these functions re-locate the application by `companyName` rather than receiving a reference number, and `login()`/`logout()` are duplicated locally rather than imported.
- **`navigations/automated-certificate-of-authority-prelicensing-workflow.js`** — runs all three phases back-to-back in one process with a single shared `page`/`browser`. The generated application reference number (e.g. `LIC-2026-0434`) is captured via regex after submission and threaded as a plain argument into the pre-licensing calls that need it; the evaluation- and processing-phase calls instead re-locate the application by `COMPANY_NAME` on each staff page.
- **`samples/`** — numbered PDFs matching required upload slots, plus `sample.pdf` as generic filler for less important slots. `company_admin_apply_for_certificate_of_authority` iterates this directory (sorted, excluding `sample.pdf`) to fill upload slots by position.

## Things to know before editing

- **Upload-slot indexing is positional, not count-based.** `company_admin_apply_for_certificate_of_authority` snapshots `totalDocs` once, then indexes by `nth(buttonPointer)` even after sub-flows (ITR, NBI, CV, etc.) reveal more same-labeled `Upload` buttons — because buttons persist and don't relabel after a successful upload. Don't simplify this to count-based looping without re-verifying against the live UI.
- **Two upload mechanisms coexist intentionally**: a page-level `filechooser` listener auto-fills native file dialogs with a generic PDF, alongside explicit `setInputFiles()` calls for slots needing a specific document.
- **Wait strategy varies by function's age**, not by preference: later actor functions (supervisor/division-manager/commissioner) use hardcoded `waitForTimeout` calls because those pages are slow/animated; earlier ones use `waitFor({ state: 'visible' })`. Match whichever pattern the function you're editing already uses.
- **`page.pause()` calls are intentional manual checkpoints**, not debugging leftovers — active ones remain in `company_admin_apply_for_certificate_of_authority`, `company_pay_the_pre_licensing_fee`, `company_admin_select_date_for_on_site_evaluation`, and `approve_the_pre_licensing` (pre-licensing phase), and in `ic_commissioner_approve_the_evaluation` (evaluation Approve path) for steps not yet fully automated. The Disapprove path's `ic_commissioner_approve_the_disapproved_evaluation` has no pause — it runs through to `Approve` unattended. Several other calls are commented out rather than removed — leave them as-is unless you've confirmed that step runs unattended end-to-end. Don't remove an active one without confirming that step is scripted through to completion.
- If the live UI's upload-step layout changes, the loop bounds/index checks in `company_admin_apply_for_certificate_of_authority` **and** the `samples/` fixture set need to be revisited together.
- `COMPANY_INCORPORATOR` is matched against live menu text (`getByRole('menuitem', { name: process.env.COMPANY_INCORPORATOR })`) — if the incorporator dropdown's labels change in the UI, this env var needs to be updated to match.

See `CLAUDE.md` for the full internal reference used by Claude Code when working in this repo.
