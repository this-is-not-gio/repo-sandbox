# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Playwright-based browser automation for the Certificate of Authority (CoA) pre-licensing workflow on the Kora ERP licensing platform (`licensing-staff.dev.kora-erp.ai` and equivalent client/admin portals). It drives real staging environments end-to-end through every actor in the approval chain — company admin, division manager, action officer, supervisor, deputy commissioner, IC commissioner — using raw Playwright scripts, not `@playwright/test`. This is not application code; it's an internal ops/QA tool for exercising a specific licensing workflow.

## Commands

There are no npm scripts defined (`package.json` has `"scripts": {}`). Run scripts directly with Node:

```bash
node navigations/automated-certificate-of-authority-prelicensing-workflow.js   # full end-to-end CoA workflow, all actors
node navigate.js                                                                # standalone one-off script (AO review flow)
```

Both launch a real, visible Microsoft Edge browser (`channel: 'msedge', headless: false`) via `playwright` (not `@playwright/test`), so they require Edge installed and a graphical session — they will not run headless/CI as-is.

`@playwright/test` and `playwright.config.ts`/`tests/` exist in the repo (scaffolding from `npm init playwright`) but are unused boilerplate — `tests/example.spec.ts` is the default template, not real coverage. There is currently no real Playwright-test suite; don't assume `npx playwright test` exercises this project's actual behavior.

## Environment configuration

Secrets and endpoints load from `.env` via `dotenv` (loaded explicitly with `require('dotenv').config()` at the top of navigation scripts — note `playwright.config.ts` has its own dotenv loading commented out, since config isn't used by these scripts anyway). Required variables:

- `STAFF_ENDPOINT`, `CLIENT_ENDPOINT`, `ADMIN_ENDPOINT` — base URLs per portal; scripts append `/login`
- `ACC_COMPANY_ADMIN_EMAIL` / `COMPANY_ADMIN_PASSWORD` — client portal actor
- `ACC_DIVISION_MANAGER_EMAIL`, `ACC_ACTION_OFFICER_EMAIL`, `ACC_SUPERVISOR_EMAIL`, `ACC_DEPUTY_COMMISSIONER_EMAIL`, `ACC_COMMISSIONER_EMAIL` — staff portal actors, all sharing `PASSWORD`
- `COMPANY_NAME` — used to locate the application row in staff-side tables

Each actor's credentials only work against their respective portal (`CLIENT_ENDPOINT` vs `STAFF_ENDPOINT`) — navigation scripts `page.goto()` to the right portal's `/login` before each actor's step.

## Architecture

**`action.js`** is the shared library: reusable, parameterized Playwright step functions, one per actor/stage in the CoA approval chain, plus generic `login(page, email, password)` / `logout(page)` helpers. All functions take an already-created `page` and are exported via `module.exports` at the bottom of the file. Functions are written as literal, hardcoded Playwright locator chains (from codegen/recording), not abstracted page objects — expect brittle, UI-text-dependent selectors (`getByRole('button', { name: 'Approve and Continue' })`, raw Tailwind class-string locators, etc.).

**`navigations/`** holds orchestration scripts that import from `action.js` and chain the actor functions in sequence, `goto`-ing to the correct portal endpoint between steps. `automated-certificate-of-authority-prelicensing-workflow.js` runs the entire pipeline in one process using a single shared `page`/`browser` — because it's one long chain, an early actor's function returns state (e.g. the generated application reference number, e.g. `LIC-2026-0364`) that gets threaded as an argument into every subsequent actor call.

**`navigate.js`** is a standalone, unparameterized script (hardcoded credentials, hardcoded application name) — a one-off recording, not something to import from or generalize.

**`samples/`** contains the fixed set of PDF fixtures uploaded during the application flow (numbered `01_`–`10_` matching required document slots, plus a generic `sample.pdf` used as filler/fallback for less important upload slots). `company_admin_apply_for_certificate_of_authority` in `action.js` iterates this directory (sorted, excluding `sample.pdf`) to fill upload slots by position — the upload button count and ordering in the file must stay in sync with what the live UI actually renders, so if the UI's upload-step layout changes, both the loop bounds/index checks in that function and the `samples/` fixture set need to be revisited together.

## Key workflow characteristics to preserve when editing

- **State threading, not persistence**: the application reference number is captured via regex (`/LIC-\d{4}-\d+/`) from the page after submission and passed as a plain function argument through the rest of the chain — there's no database/file-based state.
- **Upload-slot indexing is positional, not count-based**: `company_admin_apply_for_certificate_of_authority` snapshots `totalDocs` once before special sub-flows (ITR, NBI, CV, etc.) reveal additional same-labeled `Upload` buttons, then indexes by `nth(buttonPointer)` rather than re-querying a shrinking button count — because upload buttons persist and don't relabel after a successful upload. Don't "simplify" this to count-based looping without re-verifying against the live UI.
- **File-chooser auto-handling**: a page-level `filechooser` event listener is registered to auto-fill any native file dialog with a generic PDF — this exists alongside explicit `setInputFiles()` calls used for slots that need a *specific* document; both mechanisms are intentional and cover different upload UI patterns on the same page.
- **Waits are mostly hardcoded `waitForTimeout` calls**, not resilient `waitFor` assertions, in the later actor functions (supervisor/division-manager/commissioner steps) — the pages these hit are known to be slow/animated. Later scripts favor timeouts, earlier ones favor `waitFor({ state: 'visible' })`; match whichever pattern the function you're editing already uses rather than mixing both within one function.
- Several `page.pause()` calls are left in mid-flow (e.g. `company_admin_pay_and_select_date`, `approve_the_pre_licensing`) — these are intentional manual checkpoints for steps not yet fully automated (payment/scheduling UI, final commissioner approval), not leftover debugging cruft. Don't remove them without confirming that step is actually scripted through to completion.
