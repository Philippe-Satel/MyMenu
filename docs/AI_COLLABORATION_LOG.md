# AI collaboration log

## December 2, 2026 - independent feature review

User request: "i want you personally to do a full review of every feature of the application" and wait for his own passing tests before advancing.

Reviewed source and assignment coverage, expanded regression tests, and exercised synthetic workflows in an isolated local server with the in-app browser and Chrome. Found three defects in the generated implementation: the planner form kept an old cooking suggestion after an estimate edit; its empty-state message could outlive the first dish; and an 80-character unbroken dish name stretched a phone layout. Corrected the shared render refresh/message and CSS wrapping/shrink behavior, then reproduced the affected paths to verify the fixes. These were observable defects, not speculative improvements.

The expanded suite passes 15 tests. Chrome checks include 320/375/768/1280-pixel widths, planning, session expiry, and keyboard dialog dismissal. Uploads passed in the in-app browser and server tests; Chrome automation lacked file-URL permission and no settings were changed. A stopped-server save retained input and succeeded on retry after restart. Detailed evidence and limits are in REVIEW_2026-12-02.md. The next step remains blocked on Philippe's review by his explicit instruction, not on a code-understanding checkpoint.

## December 1, 2026 - complete website implementation

User request: "i want you to finish the website with every feature that is intented to be in it" and "i want you to try to be as autonnamous as possible." The user retained the basic-course complexity constraint and deferred detailed study until after implementation.

Generated work: session accounts, one private JSON snapshot, dish CRUD, real-data search, content-validated private images, manual weekly planning, next-meal/start-time logic, browser screens, deployment configuration, and regression checks.

Observed correction 1: a later `.checkbox-row { display: flex !important; }` rule overrode the equally specific `[hidden]` declaration. Browser inspection showed the remove-photo checkbox on a dish without a photo. Moved the hidden rule after display rules in app.css and verified the control is absent after reload. This is a CSS cascade correction grounded in an actual visible defect.

Observed correction 2: private photo retrieval failed with 404 after a valid test upload. The original absolute sendFile path passed through a hidden temporary-test directory. Changed delivery to the validated filename with an explicit private root, retaining the ownership check. Verified valid delivery, foreign/anonymous denial, replacement, removal, and rejected edits preserving the old image.

Observed correction 3: a cross-account plan edit was rejected based on the foreign dish first, producing 400. Moved the targeted plan's ownership check ahead of its dish relationship check, yielding unavailable-record 404 for an inaccessible plan. Verified cross-account edit/deletion and moving into an occupied slot without duplicate assignments.

Observed correction 4: image layout inspection showed a photo extending beyond its intended art region. Gave the art container explicit clipping/positioning and positioned the image within it. A refreshed browser check confirmed the image rectangle stays within the art region and the text body starts below it.

The XSS browser check entered `<img src=x onerror=alert(1)>` as a dish name, observed literal text with zero generated dish-image elements, and renamed the test dish afterwards. Automated checks additionally verify stored hashes, invalid/forged requests, two-account isolation, concurrency, restart persistence, production cookie settings, and date/filter boundaries. Student understanding is still to be reviewed before the December 8 defense. The PDF report includes four authentic collaboration examples for Philippe's review.

## November 9, 2026 - judging the recovered starting point

User request: recover the project, verify historical claims, preserve originals, and complete only the smallest runnable Express/public-menu step with explanations.

Observed incomplete earlier output: the setup's start/check commands referred to Express and public files, but package.json did not declare Express and the public folder was empty. The historical status note also described the server setup as not found and the preferred folder as inaccessible. Inspection and an actual create/remove test disproved those location/access claims for this session.

Correction: copied the existing setup without replacing original project files, retained an exact snapshot, installed Express with a lockfile, created the referenced HTML/CSS/browser script/404 page, and verified the actual start command, browser filters, phone layout, and HTTP responses. Bound the development server to the local loopback address. Documented current facts separately from the historical note.

Judgment: the larger prototype's localStorage workflows do not establish private accounts or server ownership checks. Reused only the public design and small sample/filter ideas. Changed the overnight-oats sample because a ten-minute total omitted overnight chilling; a baked-potato sample also exercises the over-60 filter.

Another observed correction: the recovered Express listen callback printed a success URL even when the sandbox rejected the socket. Changed the success message to Node's `listening` event so it only appears when the server actually starts.

Verification limits: Philippe's review and understanding are pending. This is an authentic recorded correction, not yet a student-selected final-report example. Screenshot exports were clipped; successful DOM width checks are recorded separately rather than claiming full visual proof.


## December 2, 2026 - second review after Philippe's passing tests

User request: "i refreshed and re tested everything and all passed on my end ... go on and test again in this updated version."

Rechecked the updated version with isolated data and expanded the automated suite from 15 to 18 tests for additional image formats/limits, transaction rollback/concurrent slot saves, supported dates, and Unicode passwords. All passed. Browser testing found an off-by-one-week boundary: the previous Monday was outside the supported range even though the last two days of that week were valid. Changed the navigation bound to use the previous week's last day and clamped the selected date to January 1, 2000. Reproduced the exact browser sequence to verify the correction, rechecked the earlier fixes and responsive widths, and recorded the evidence in REVIEW_2026-12-02.md. No features were added or private data altered. App review is now complete; the report remains a later checkpoint.


## December 2, 2026 - report review preparation

After Philippe confirmed his latest app tests passed and asked what comes next, the AI refreshed the report draft against the current code and assignment. Replaced stale 13-test/second-browser statements with 18-test and Chrome evidence, added the GitHub link, disclosed AI assistance for code/tests/report drafting, selected four authentic corrections, and retained the actual hosting/pilot/phone limits. A first render spilled one reference onto a sixth page; shortened delivery prose to keep five complete pages. Rendered and inspected all five pages, checked extracted sections and the PDF link, and preserved the December 1 draft. Factual review by Philippe remains pending before final export/tagging/submission.


## December 2, 2026 - independent report recheck

Philippe asked the AI to recheck the report while he reviews it independently and said he will announce approval. Crosschecked the five-page draft with the assignment, approved proposal/pitch, actual source/data model, and recorded 18-test/browser evidence. Re-rendered all five pages and verified section coverage, author, clickable repository URL, glyph extraction, and word bounds using existing PDF tools. No corrections or PDF changes were needed. Await explicit report approval before final export, final tag, or packaging.


## December 2, 2026 - approved report and release packaging

Philippe approved the report: "oh ok, the 5 pages are good." Exported the final PDF with the approved content preserved; only review/final labels and the release link changed. Inspected all five final pages and checked author, page count, text equivalence, and both GitHub links. Verified the repository is public with an anonymous GitHub API request. Replaced laptop-specific README setup with portable extracted-folder instructions. Added a small standard-library packaging script that reads allowlisted committed files, records hashes, and excludes runtime/private/draft/recovery content. A freshly extracted candidate passed npm ci, syntax checks, all 18 tests, normal startup, route protection, and demo seed/login. Final delivery uses the final tag and validates the resulting archive against that source. No Moodle submission or hosted/pilot result is claimed.
