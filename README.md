# MyMenu

A personal menu and manual weekly meal planner for SOEN 287, by Philippe Satel.

## Course submission

- Repository: https://github.com/Philippe-Satel/MyMenu
- Graded version: https://github.com/Philippe-Satel/MyMenu/tree/final (tag `final`).
- Approved report: `output/pdf/MyMenu_Project_Report.pdf`.
- `SUBMISSION.md` describes the package and verification. The GitHub repository retains the commit history; the ZIP contains the runnable source and submission documents.

## Implemented features

- Responsive public landing page and sample menu with live search and preparation-time filters.
- Registration, password hashing, login/logout, persistent sessions, and a protected dashboard.
- Private dish creation, reading, editing, and deletion. Only a name is required. Description, preparation time, ingredients, cooking instructions, and a photo are optional.
- Search and combined time filters on saved dishes, including a clear missing-estimate view.
- Private JPEG/PNG/WebP uploads with size/content validation, image conversion, replacement, and removal.
- Manual weekly planning with breakfast/lunch/dinner, optional eating times, week navigation, moving/removing assignments, and confirmed replacement of occupied slots.
- Next-meal preview and suggested preparation start, including previous-day results when appropriate.
- JSON persistence, coordinated saves, server validation, per-user ownership checks, CSRF protection, bounded login attempts, safe DOM rendering, and production security settings.

## Run locally

Requires Node.js 22.9 or newer and npm. Tested with Node.js 24.16.0. Use one app process per data directory.

Extract the ZIP, then open a terminal in its `MyMenu` folder, where `package.json` is located. For a GitHub clone, open the cloned project folder instead. Install dependencies and start the server:

```sh
npm ci --cache .npm-cache
npm start
```

Open http://127.0.0.1:3000. The first installation needs access to the npm package registry. Keep the terminal open and use Control+C to stop it. If port 3000 is occupied, set `PORT=3001` in the optional `.env` file, or on macOS/Linux run `PORT=3001 npm start`, then open http://127.0.0.1:3001.

`npm run dev` restarts Node after server changes. Refresh the browser after changing browser files. `npm run check` checks all JavaScript syntax. `npm test` runs isolated API, persistence, security, and date/filter regressions. Tests briefly start localhost servers.

For synthetic local demo data, stop the server, run `npm run seed:demo`, then restart it. Log in with demo@mymenu.test / Demo-menu-2026!. Existing demo/account data is preserved. Register your own account for normal use. No real account credentials are committed.

## Configuration

Optionally copy `.env.example` to `.env`. npm start/dev load it using Node's built-in environment-file support. Environment values supplied by the host take precedence.

| Variable | Default / purpose |
| --- | --- |
| PORT | 3000 |
| HOST | 127.0.0.1 in development; 0.0.0.0 in production |
| NODE_ENV | Set production on the hosted service |
| DATA_DIR | Project's data directory; keep outside public, on a persistent disk when hosted |
| SESSION_SECRET | Required in production, at least 32 random characters. Local development generates an ignored secret in DATA_DIR. |

Never commit `.env`, real private data, session files, photos, or private backups. The server reads one database snapshot into memory, so stop it before using CLI data scripts. Single-process file storage is an intentional course-project limit.

## Product rules

- Duplicate dish names are allowed; records have unique IDs.
- Preparation estimates are whole minutes, 1-1440. Blank means unknown. Time filters are under 30, inclusive 30-60, over 60, and unknown.
- One dish per local calendar date and meal slot. Saving into an occupied slot asks for confirmation. Editing the date or slot moves the existing assignment.
- Weeks begin Monday. Supported dates are 2000-2100. Eating times use the browser user's local calendar and clock.
- Untimed meals remain upcoming throughout their date. Breakfast/lunch/dinner ordering defaults are used only for sorting, never displayed as invented eating times. Past timed meals are excluded from the preview.
- A cooking start is shown only when both preparation duration and eating time exist. It is a suggestion; the user checks ingredients and readiness.
- Uploaded images are limited to 5 MB, 25 megapixels, and non-animated JPEG/PNG/WebP. The server decodes them, strips metadata, resizes to at most 1600 x 1600, and saves WebP.
- Deleting a dish also removes its planned-meal references. Photo removal follows successful record updates.

## Files and architecture

```text
Browser HTML/CSS/JS -> HTTP requests -> Express routes
                                       -> session + CSRF + ownership checks
                                       -> validated changes -> one JSON store
                                       -> authenticated private photo delivery
```

| Location | Purpose |
| --- | --- |
| server.js | Configuration, sessions, routes, static files, protected dashboard, errors |
| routes/auth.js, dishes.js, plans.js | Account and private-data request handlers |
| lib/store.js | Validated JSON loading, sequential updates, temporary-file rename |
| lib/validation.js, security.js, photos.js | Input checks, session/CSRF helpers, image handling |
| public/ | Public pages, styles, and browser scripts |
| views/app.html | Dashboard HTML served only through a session check |
| data/database.json | Private users, dishes, and plans in one consistent snapshot |
| data/photos/, data/sessions/ | Private generated images and file-backed sessions |
| tests/, scripts/ | Regression checks, syntax checks, optional local demo seed |

Only public is exposed through static URLs. Personal records and images require authenticated routes. Browser state is loaded from the server; no personal data is saved in localStorage.

## Documentation and deployment

- `docs/ACCEPTANCE.md` records checks and the final manual verification journey.
- `docs/DEPLOYMENT.md` explains the included Render configuration, persistent storage, and backup/restore. Applying render.yaml requires reviewing a paid service and disk in your account. Public deployment is pending.
- `docs/DEMO.md` covers demo data, the December 3 submission, and December 8 defense.
- `docs/DECISIONS.md`, `docs/CURRENT_STATUS.md`, and `docs/MyMenu_Master_Roadmap.md` track current decisions and progress.
- `docs/AI_COLLABORATION_LOG.md` records authentic generated-code corrections for report review.
- The original PDFs and historical recovery snapshots are retained in GitHub. Recovery snapshots, outdated status notes, and report drafts are omitted from the submission ZIP.

The approved final PDF is included. All 18 automated tests passed, and the repository's public access was checked without authentication. Public deployment and the pilot remain deferred. Slides for December 8 and actual Moodle submission remain separate delivery steps.

The app and tests require only Node/npm. `scripts/build_report.py` is an optional document-generation tool that additionally needs Python 3 and ReportLab; regenerating the included PDF is not required to run the app. `scripts/build_submission.py` uses Python's standard library plus Git to package a committed release; an extracted ZIP already contains that release.
