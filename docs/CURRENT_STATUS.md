# Verified status - November 9, 2026

This is the current handoff record. The root `PROJECT_STATUS.md` is preserved unchanged as a historical partial recovery note.

## Recovery facts

- Working directory: `/Users/macbookairdephilippe/Desktop/CODING/SOEN287/MyMenu`. The user's lowercase `soen287/MyMenu` path identifies the same directory (`os.path.samefile` verified). Exclusive temporary-file creation and removal succeeded there.
- Read all pages of the three PDFs and the external master roadmap. The supplied course schedule says November 12 requires a working front end plus authentication skeleton. This first step alone does not complete that milestone.
- Philippe confirmed in this chat: instructor approval obtained; no known Moodle changes. Moodle itself and the assigned demo slot were not checked.
- The source setup at `/Users/macbookairdephilippe/Documents/Codex/2026-11-09/new-chat/mymenu` exists. It had `server.js`, `package.json`, `.gitignore`, `.env.example`, empty `public`/`docs` directories, and an initialized Git repository with no commits. Express was not declared or installed, and the referenced public files were absent.
- Copied those four setup files into this folder without replacing any pre-existing project files; retained exact original copies under `docs/recovery/initial-server`. Copied the existing empty Git metadata. Only the new working copies were then changed. Existing PDFs and the root status note are unchanged. The source setup remains untouched.
- Inspected all three earlier prototype files at `/Users/macbookairdephilippe/Desktop/CODING/soen287/mymenu_prototype`. Its browser localStorage code provides dish CRUD, photos, filtering, weekly planning, and next-meal calculations. It has no server authentication. It was inspected as source, not run as an integrated application in this chat.
- Reused its warm palette, card treatment, and five sample dish ideas. Replaced the overnight-oats example with a 90-minute baked-potato example to demonstrate the over-60 filter and avoid presenting overnight chilling as 10 minutes total. Reimplemented only public search/filtering. Original prototype files and browser data remain untouched.
- Copied the external roadmap to `docs/MyMenu_Master_Roadmap.md`; the local copy is now the working checklist. The external original remains unchanged.

## What now works

- Node.js v24.16.0, npm 11.13.0, and Git 2.50.1 are available.
- Express 5.3.0 installed successfully with a lockfile. npm reported zero vulnerabilities at installation time. The project has one direct dependency, Express.
- `npm start` starts the local server on `http://127.0.0.1:3000`.
- Responsive public HTML sample, CSS, name search, five time-filter choices, result count, empty state, and friendly 404 response.
- HTML cards stay readable without JavaScript; filter controls are revealed only when the script initializes. This fallback was checked by source/response inspection, not a separate disabled-JavaScript browser run.
- All files created for this recovery, including npm cache, documentation, and previews, are inside the project. The original files outside it were not modified.

## Verification performed

- `npm run check` passed; `npm ls --depth=0` reports Express.
- Started through `npm start`, then loaded the real HTTP URL in the in-app browser. Sandbox networking required the permitted escalation mechanism for npm installation, binding the server port, and local HTTP checks. The folder write test itself succeeded normally.
- Browser: all six dishes initially visible; `  PASTA  ` returns one; adding unknown-time filter gives zero and a helpful message; clearing search gives Veggie quesadillas. Under-30 gives two, 30-60 gives two, over-60 gives one, All restores six.
- Browser: keyboard Tab moves from search to its time filter; connected labels and a keyboard focus style are present. Full accessibility audit is not claimed.
- Responsive DOM checks: actual 375px viewport uses one column with document width 375px (no horizontal overflow); actual 1028px viewport uses three columns with document width 1028px. Also checked a narrower 268px viewport. Temporary viewport overrides were reset.
- Browser: unknown URL displays the 404 page; returning home restores the full menu. No captured browser warnings/errors.
- HTTP checks: `/`, CSS, and JavaScript return 200 and correct content types. Unknown paths return 404. Requests for `/server.js`, `/.env.example`, `/PROJECT_STATUS.md`, and recovery documentation also return 404. Unexpected POST returns 404 and the server continues responding.
- Invalid `PORT=invalid` fails startup with an explicit configuration error. Starting a second server on port 3000 reports EADDRINUSE, exits with code 1, and does not print a success URL. Restarted the final version through `npm start`.
- Preview images in `docs/checks` are local review aids; the in-app screenshot exporter clipped their right edge despite the successful DOM width checks. They are not evidence of a full visual audit and are excluded from Git.

## Review boundary and next action

Leave the server available for the user's review. Read `docs/FIRST_STEP.md` and inspect the four main code files together. Understanding is not yet confirmed. No new feature should be implemented until Philippe reviews this first step.

Not implemented: registration/login/logout, protected dashboard, private CRUD, server-submitted form validation, JSON persistence, planner, private uploads, or hosting. The November 12 milestone remains incomplete. English and MyMenu spelling are retained provisionally. GitHub connection and demo-slot confirmation remain open.
