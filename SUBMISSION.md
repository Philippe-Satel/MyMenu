# MyMenu - SOEN 287 final submission

Author: Philippe Satel. Individual project, Fall 2026.

- **Final report:** [output/pdf/MyMenu_Project_Report.pdf](output/pdf/MyMenu_Project_Report.pdf).
- **GitHub repository and history:** https://github.com/Philippe-Satel/MyMenu
- **Graded release:** https://github.com/Philippe-Satel/MyMenu/tree/final
- **Release identifier:** the Git tag named `final`.

The repository was confirmed public through an unauthenticated GitHub API request on December 2, 2026. The package's `SUBMISSION_VERSION.json` records its exact source commit and the SHA-256 hash of every packaged file.

## Run the application

Open a terminal in this folder, where `package.json` is located:

```sh
npm ci --cache .npm-cache
npm run check
npm test
npm start
```

Open http://127.0.0.1:3000 and register an account. For optional synthetic dishes, stop the server, run `npm run seed:demo`, then restart. Local demo credentials are `demo@mymenu.test` / `Demo-menu-2026!`. These are sample data; no real accounts or sessions are included.

Requires Node.js 22.9+ and npm; verified with Node 24.16.0. Dependencies are installed from the npm registry. For a different port, see README.md. Use one server per data folder.

## Contents and verification

Included: approved report, runnable server/browser source, locked dependency list, configuration example, tests, setup instructions, AI collaboration log, test/review evidence, and project reference documents. All 18 automated tests passed from a freshly extracted candidate ZIP; the normal start command and demo setup also passed. See `docs/SUBMISSION_CHECKS.md`. Browser checks and their limits are documented in `docs/REVIEW_2026-12-02.md`.

Excluded: installed dependencies, `.git`, caches, `.env`, private accounts/photos/sessions, temporary files, recovery snapshots, obsolete status notes, and report drafts. The archive is generated from committed Git files, not from local runtime folders.

Hosting and the student pilot remain deferred. No hosted URL or pilot result is claimed. This archive is for the December 3 code/report submission; presentation slides are prepared separately for the assigned December 8 demo. Moodle submission is complete only when Moodle shows confirmation.
