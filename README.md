# CoA Pre-Licensing Workflow Automation

Playwright-based browser automation for the **Certificate of Authority (CoA) pre-licensing workflow** on the Kora ERP licensing platform (`licensing-staff.dev.kora-erp.ai` and its client/admin portal equivalents).

This is an internal ops/QA tool, not application code. It drives real staging environments end-to-end through every actor in the approval chain:

```
Company Admin → Division Manager → Action Officer → Supervisor → Deputy Commissioner → IC Commissioner
```

Scripts use raw `playwright` (not `@playwright/test`) and launch a real, visible Microsoft Edge browser — they are not headless/CI-ready as-is.

## Getting it running on your machine

1. **Install Node.js** (LTS) if you don't have it — [nodejs.org](https://nodejs.org).
2. **Install a browser Playwright can drive** — the scripts currently launch Microsoft Edge via `channel: 'msedge'`, so Edge needs to be installed by default. If you'd rather use a different browser, edit the `playwright.chromium.launch({ channel: 'msedge', ... })` call in `action.js`/`navigations/*.js`: drop `channel: 'msedge'` entirely to use Playwright's bundled Chromium, set `channel: 'chrome'` for Google Chrome, or swap `chromium` for `firefox`/`webkit` for those browsers (run `npx playwright install` first if you switch to a browser Playwright manages itself, i.e. anything other than Edge/Chrome).
3. **Clone/pull this repo** and open a terminal in the project root.
4. **Install dependencies:**
   ```bash
   npm install
   ```
5. **Get the staging credentials and portal URLs** for each actor (company admin, division manager, action officer, supervisor, deputy commissioner, IC commissioner) from whoever owns the Kora ERP staging environment on your team — these are not stored in the repo.
6. **Create a `.env` file** in the project root (see [Setup](#setup) below for the full list of variables) and fill in the values from step 5.
7. **Make sure you're on a machine with a display** — `headless: false` means it needs an actual desktop session (local machine or a VM with a graphical session/RDP), not a headless CI runner or plain SSH shell.
8. **Run the full workflow:**
   ```bash
   node navigations/automated-certificate-of-authority-prelicensing-workflow.js
   ```
   Edge will open visibly and drive itself through the workflow. When it hits a `page.pause()` (payment/scheduling or final commissioner approval), the Playwright inspector will open — complete that step manually in the browser, then click "Resume" in the inspector to let the script continue.

If login fails for a specific actor, double check you used that actor's credentials against *their* portal (`STAFF_ENDPOINT` vs `CLIENT_ENDPOINT`) — credentials are not interchangeable across portals.

## Requirements

- Node.js
- A browser Playwright can drive — Microsoft Edge by default (scripts launch `channel: 'msedge'`), or another browser of your choice if you adjust the launch call (see [Getting it running on your machine](#getting-it-running-on-your-machine))
- A graphical session (`headless: false`) — cannot run on a headless server as-is

## Setup

```bash
npm install
```

Create a `.env` file in the project root with:

```
STAFF_ENDPOINT=
CLIENT_ENDPOINT=
ADMIN_ENDPOINT=

ACC_COMPANY_ADMIN_EMAIL=
COMPANY_ADMIN_PASSWORD=

ACC_DIVISION_MANAGER_EMAIL=
ACC_ACTION_OFFICER_EMAIL=
ACC_SUPERVISOR_EMAIL=
ACC_DEPUTY_COMMISSIONER_EMAIL=
ACC_COMMISSIONER_EMAIL=
PASSWORD=

COMPANY_NAME=
```

- `STAFF_ENDPOINT` / `CLIENT_ENDPOINT` / `ADMIN_ENDPOINT` are base portal URLs — scripts append `/login`.
- Staff-side actors (division manager, action officer, supervisor, deputy commissioner, commissioner) share the single `PASSWORD` value.
- `COMPANY_NAME` is used to locate the application row in staff-side tables.
- Each actor's credentials only work against their own portal — mixing them up will fail login.

## Running

```bash
node navigations/automated-certificate-of-authority-prelicensing-workflow.js   # full end-to-end CoA workflow, all actors
node navigate.js                                                                # standalone one-off AO review script
```

There are no npm scripts defined — run the files directly with `node`.

> **Note:** `@playwright/test`, `playwright.config.ts`, and `tests/` exist from `npm init playwright` scaffolding but are unused. `tests/example.spec.ts` is the default template, not real coverage. Don't run `npx playwright test` expecting it to exercise this project.

## Project structure

```
action.js            Shared library — one exported function per actor/stage step, plus login()/logout()
navigate.js           Standalone, hardcoded one-off script (AO review flow) — not meant to be imported/generalized
navigations/          Orchestration scripts that chain action.js steps across actors/portals
samples/              Fixed PDF fixtures (01_–10_ + sample.pdf) uploaded during the application flow
```

- **`action.js`** — literal, hardcoded Playwright locator chains from codegen/recording (e.g. `getByRole('button', { name: 'Approve and Continue' })`). Expect brittle, UI-text-dependent selectors, not abstracted page objects.
- **`navigations/automated-certificate-of-authority-prelicensing-workflow.js`** — runs the entire pipeline in one process with a single shared `page`/`browser`. The generated application reference number (e.g. `LIC-2026-0364`) is captured via regex after submission and threaded as a plain argument into every subsequent actor call — there is no database/file-based state.
- **`samples/`** — numbered PDFs matching required upload slots, plus `sample.pdf` as generic filler for less important slots. `company_admin_apply_for_certificate_of_authority` in `action.js` iterates this directory (sorted, excluding `sample.pdf`) to fill upload slots by position.

## Things to know before editing

- **Upload-slot indexing is positional, not count-based.** `company_admin_apply_for_certificate_of_authority` snapshots `totalDocs` once, then indexes by `nth(buttonPointer)` even after sub-flows (ITR, NBI, CV, etc.) reveal more same-labeled `Upload` buttons — because buttons persist and don't relabel after a successful upload. Don't simplify this to count-based looping without re-verifying against the live UI.
- **Two upload mechanisms coexist intentionally**: a page-level `filechooser` listener auto-fills native file dialogs with a generic PDF, alongside explicit `setInputFiles()` calls for slots needing a specific document.
- **Wait strategy varies by function's age**, not by preference: later actor functions (supervisor/division-manager/commissioner) use hardcoded `waitForTimeout` calls because those pages are slow/animated; earlier ones use `waitFor({ state: 'visible' })`. Match whichever pattern the function you're editing already uses.
- **`page.pause()` calls are intentional manual checkpoints**, not debugging leftovers — e.g. in `company_admin_pay_and_select_date` and `approve_the_pre_licensing`, for steps (payment/scheduling UI, final commissioner approval) not yet fully automated. Don't remove them without confirming that step is scripted through to completion.
- If the live UI's upload-step layout changes, the loop bounds/index checks in `company_admin_apply_for_certificate_of_authority` **and** the `samples/` fixture set need to be revisited together.

See `CLAUDE.md` for the full internal reference used by Claude Code when working in this repo.
