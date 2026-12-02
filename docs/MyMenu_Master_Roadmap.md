# MyMenu — master project checklist

Prepared November 9, 2026. Updated December 1, 2026. This is our working checklist and compact project reference. Check a task only after its result has been verified. Update this same document as work progresses.

## Project reference

MyMenu helps students who already cook save familiar dishes and manually plan their meals. A dish requires only a name. The collection grows gradually, and a preview shows the next planned meal.

Authoritative sources reviewed in full

- CourseProject2026.pdf — course requirements, assessment, and submission rules. Library ID `libfile_ebcb881c1fd08191ae18d9add6bba1e3`.
- MyMenu Project Final Proposal.pdf — product scope, chosen stack, behavior, and internal milestones. Library ID `libfile_06600fe71f5481919c1e76e804779648`.
- MyMenu_Pitch_Deck_Complete_Final.pdf — product positioning and intended online deployment. Library ID `libfile_9a7ba56163ac8191b2af181adbfec39c`.

Course requirements govern compliance. Product decisions follow the proposal and pitch. If a new instruction conflicts with either, record the decision and resolve it before implementing the affected feature. New official Moodle instructions may update the supplied schedule.

### Fixed baseline

| Area | Agreed baseline from the documents |
| --- | --- |
| Front end | Semantic HTML5, responsive CSS, browser JavaScript and DOM |
| Back end | Node.js with Express |
| Storage | Files and JSON, with photos outside the public web folder |
| Accounts | Registration, login, password hashing, sessions, protected routes |
| Ownership | Each user manages their own dishes and plans, with private image access |
| Menu | Create, view, edit, delete, search, and preparation-time filtering |
| Dish fields | Required name. Optional description, photo, total preparation time, ingredients, cooking instructions |
| Planner | Assign a saved dish to a date and meal slot, with optional eating time. Edit and remove assignments |
| Time behavior | Local meal dates/times. Suggested start time only when preparation duration and eating time exist |
| Missing information | Clearly show missing time estimates and allow viewing those dishes separately |
| Dish deletion | Warn about affected plans and consistently remove dependent references |
| Public experience | Landing page and sample menu available without an account |
| Hosting intention | Render is proposed. Confirm its current deployment and persistent-storage setup before choosing a plan |
| Future scope | External calendars, automatic/AI meal plans, billing, subscriptions, nutrition analysis, and translated interfaces |

The document spelling is MyMenu. Confirm branding before finalizing the interface and repository name.

### Dates and priority

| Date | Target | Source |
| --- | --- | --- |
| September 22–24 | Team/topic registration and proposal stage. Confirm completed status and original-topic approval | Course |
| November 12 | Working front end, authentication skeleton, short progress demo | Graded course milestone |
| November 26 | Complete integration, security checks, uploads, and pilot fixes | Proposal's internal target |
| December 1–3 | Live demo, 2–3 slides, individual oral defense, about 8–10 minutes overall | Course |
| December 3 | Final GitHub tag named `final` and PDF report | Course |

Philippe confirmed on December 1 that submission remains December 3 and his assigned demo is December 8. The November 12 checkpoint and November 26 internal target are historical dates; their earlier completion/submission is not asserted. Online deployment is a product commitment in the pitch. The course separately requires clear local setup/run instructions.

## Working approach

The AI implements and fixes the app, verifies behaviour against the assignment, maintains documentation and Git, and prepares deliverables. Philippe reviews the interface, provides feedback and Moodle details, confirms account access, and completes the academic submission and presentation. He will handle code study separately with his private tutor. The active shared roadmap has no code-study checkpoint.

## 1. Establish the starting point

- [x] Read all three supplied documents and extract the requirements.
- [ ] Confirm the topic registration, proposal submission, and instructor approval status. The course requires approval for an original idea before building it.
- [ ] Check Moodle for updated deadlines, milestone instructions, submission locations, and the assigned demo slot.
- [x] Inspect any existing code, repository, mockups, accounts, or setup before deciding what needs creating.
- [ ] Confirm MyMenu/MyMenue branding and the interface language.
- [ ] Convert the product scope into user workflows and acceptance checks.
- [ ] Agree on unresolved small product rules, including meal-slot labels, multiple dishes per slot, duplicate names, filter boundaries, and missing-time behavior.


## 2. Set up the development workflow

- [ ] Verify Node.js/npm, Git, editor, terminal, and browser developer tools on the development computer.
- [x] Create or reuse the local project folder and Git repository.
- [ ] Create or connect the GitHub repository and confirm that commits are attributed correctly.
- [x] Set up a small readable folder structure for public assets, server code, private data, private uploads, and documentation.
- [x] Initialize dependencies and reproducible installation using a lockfile.
- [x] Add a sensible `.gitignore` covering dependencies, secrets, runtime data, private uploads, and generated output as applicable.
- [x] Add a README with the initial setup/run commands and a secret-free environment example.
- [x] Start the smallest working Express app locally, load it in the browser, and make the initial commit.
- [x] Start a short decision log, issue list, and AI collaboration log within the repository documentation.


## 3. Design the screens and data flow

- [ ] Sketch the public page/sample menu, registration, login, private menu, dish form/detail, and weekly planner.
- [ ] Decide the phone navigation, empty states, loading states, errors, and success feedback.
- [ ] Choose a restrained visual style, readable typography, spacing, and dish-photo fallback.
- [x] Define the account, dish, planned-meal, photo, and session data structures.
- [x] Define stable IDs, ownership fields, optional values, validation limits, and reference relationships.
- [x] Map each user action to a page, server request, authorization rule, data change, and visible response.
- [x] Decide how a save operation and dish deletion keep JSON records and image files consistent.
- [x] Define local date/time handling, next-meal selection, and start-time calculations, including previous-day results.


## 4. Build the November 12 milestone

- [x] Build responsive page structures and navigation using semantic HTML and CSS.
- [x] Implement the public landing page and sample menu.
- [x] Build the private menu layout with photo and text-only dish cards.
- [x] Build accessible registration/login forms and the dish form, with labels connected to inputs.
- [x] Build the weekly planner interface and next-meal preview.
- [x] Add live menu search and preparation-time filtering using JavaScript and the DOM.
- [x] Implement registration, password hashing, login, logout, and a protected dashboard as the authentication skeleton.
- [x] Connect milestone screens to the functioning server as far as practical, and identify any temporary sample data accurately.
- [x] Check phone-width usability, navigation, form feedback, and normal account flow.
- [ ] Prepare and rehearse the short progress demo, explaining what works and what is still in progress.
- [ ] Follow the milestone submission instructions, record any required evidence, and commit the demonstrated state.

Milestone acceptance follows the course's working-front-end plus authentication-skeleton requirement. The proposal also targets progressive meal-entry, menu, and planner interactions. Verify their actual state before presenting them.


## 5. Complete reliable storage and account behavior

- [x] Complete server validation for account input and duplicate registration handling.
- [x] Configure session creation, logout, expiry, and production session storage/settings.
- [x] Ensure protected requests derive identity from the authenticated session.
- [x] Implement JSON initialization, loading, validation, and controlled error handling.
- [x] Make writes safe against partial saves and overlapping requests within the chosen single-instance file-storage design.
- [x] Define predictable behavior for missing or unreadable data, with useful server diagnostics.
- [x] Confirm saved data remains available after an application restart.
- [x] Verify unauthenticated requests cannot access the dashboard or private endpoints.


## 6. Complete personal dish management

- [x] Connect dish creation to the server and JSON storage.
- [x] Allow saving a name-only dish and all documented optional fields.
- [x] Implement each user's dish list and dish-detail view.
- [x] Implement editing, preserving optional values correctly.
- [x] Implement deletion with a clear warning and consistent cleanup of planned-meal references.
- [x] Connect search and time filters to real saved dishes, including the missing-estimate view.
- [x] Handle empty collections, no search results, invalid values, unavailable records, and failed saves.
- [x] Verify ownership on every dish read and mutation, including direct requests with modified IDs.


## 7. Complete the weekly planner

- [x] Load a selected week's planned meals and support moving between weeks.
- [x] Assign a user's saved dish to a valid date and meal slot, with an optional eating time.
- [x] Edit, reschedule, and remove planned meals.
- [x] Apply the agreed rule for multiple assignments in the same slot.
- [x] Show the next planned meal and a useful prompt when nothing is planned.
- [x] Display a suggested preparation start time only when both required values exist.
- [x] Handle unknown eating times, past meals, midnight crossings, week/month/year boundaries, and local date display.
- [x] Ensure planner views reflect dish edits and deletion consistently.
- [x] Reject references to missing dishes and dishes belonging to another user.
- [x] Verify planner changes survive refreshes and server restarts.


## 8. Complete private photo handling

- [x] Add optional photo upload, replacement, removal, and display.
- [x] Validate accepted image formats, content, and file size on the server.
- [x] Store photos outside public assets with server-controlled filenames and paths.
- [x] Serve each private photo through an authenticated ownership check.
- [x] Clean up replaced/deleted files and failed uploads without losing the existing valid dish state.
- [x] Verify upload failures produce useful feedback and text-only dishes remain usable.
- [x] Test direct image requests from another account and attempts to access unexpected paths/files.


## 9. Review security and test the integrated app

- [x] Review every form and mutation endpoint for server-side validation, including requests that bypass browser checks.
- [x] Render user content safely and test a harmless XSS payload in dish fields.
- [x] Review session/cookie settings, request protections for session-authenticated changes, and repeated login attempts.
- [x] Test isolation using two accounts across dishes, plans, and photos, including altered URLs and request bodies.
- [x] Confirm secrets stay outside code and Git history, production debug mode is off, and error responses avoid sensitive details.
- [x] Test malformed/missing inputs, failed uploads, unavailable records, repeated actions, and overlapping saves.
- [ ] Check keyboard use, form labels, focus feedback, phone layouts, and core workflows in the chosen browsers.
- [x] Run the complete journey from registration through dishes, photos, planning, logout, and login again.
- [x] Preserve concise test results and reproduce/fix any discovered bugs.
- [ ] Reach the proposal's November 26 integration target or record remaining work explicitly.


## 10. Deploy and run a small pilot

- [ ] Verify current Render documentation, costs, Node support, persistent storage, session behavior, and deployment constraints.
- [ ] Select a hosting configuration that preserves JSON, photos, and required sessions across deployments/restarts.
- [ ] Confirm storage paths and the single-instance assumption match the chosen plan. Resolve hosting constraints before deployment.
- [ ] Configure the repository connection, install/start commands, environment variables, HTTPS behavior, and production settings.
- [ ] Deploy an early usable version, inspect build/runtime logs, and fix deployment failures.
- [ ] Test the deployed URL on a phone and a second browser, including accounts, private photos, saves, and logout.
- [ ] Verify persistence after a restart/redeployment and document a simple backup/restore procedure.
- [ ] Practice deploying a small fix and returning to a known working version.
- [ ] Prepare a brief pilot task and feedback questions, then recruit approximately ten volunteer students as proposed.
- [ ] Ask testers to add three dishes and plan meals. Observe confusion, failures, usefulness, and return use where time permits.
- [ ] Record actual pilot participation and feedback. Fix the highest-priority issues and retest them.


## 11. Complete the report and submission package

- [x] Update the README with project name, solo author, stack, feature list, prerequisites, installation, environment setup, and run instructions.
- [x] Verify the application runs from a fresh clone using those instructions.
- [x] Produce a five-page PDF report draft covering the required sections; Philippe must review it before final submission.
- [x] Include product overview, intended users, and implemented features.
- [x] Include the final architecture diagram and actual JSON/file data model.
- [x] Include a security self-review covering untrusted input, validation, XSS, and per-user authorization, with one demonstrated defended attack.
- [x] Select 3–5 authentic AI collaboration examples with the prompt, generated result, and changes made with reasons. Capture real mistakes or incomplete/insecure output and their actual fixes.
- [x] Include limitations, future work, and application run instructions. The contribution statement applies only if this becomes a pair project.
- [ ] Check the report against the functioning app and inspect the exported PDF.
- [ ] Make the repository available to the instructor and TA through collaborators or public access, as required.
- [ ] Submit the repository URL and required report through Moodle according to the current instructions.


## 12. Rehearse, freeze, and finish

- [ ] Prepare 2–3 presentation slides covering the product, architecture, and hardest problem solved.
- [ ] Prepare a short reliable demo with the main workflow, one gracefully handled edge case, and one working security measure.
- [ ] Rehearse within the course's approximately 8–10 minute demo/presentation/defense format.
- [ ] Prepare local demo data and a working local run for the presentation.
- [ ] Run the final acceptance checklist below and fix remaining required defects.
- [ ] Create and push the GitHub tag or release named `final` at the December 3 code freeze, pointing to the verified commit.
- [ ] Confirm the tag, submitted URL, report, and grader access identify the intended final version.
- [ ] Complete the assigned demo and defense on the scheduled December 1–3 date.
- [ ] Record known limitations and preserve the final deliverables.


## Final course acceptance checklist

| Requirement | Evidence needed before checking complete |
| --- | --- |
| Public page | Visitor can use the landing/sample menu without logging in |
| Accounts | Registration/login/logout work and stored passwords are hashed |
| Private CRUD dashboard | A signed-in user creates, reads, updates, and deletes their records |
| Per-user isolation | Two-account tests reject cross-user dish, plan, and photo access |
| Dynamic JavaScript/DOM | Live search and time filtering work against real dish data |
| Server validation | Invalid direct submissions are rejected across all forms and mutations |
| Files/JSON persistence | Records survive restarts and remain consistent under tested writes |
| Approved stack | Node.js/Express, semantic HTML5, responsive CSS, browser JavaScript |
| Accessibility | Form labels connect to inputs and core interaction works by keyboard |
| Resilience/configuration | Invalid input is handled, secrets are external, production debug is off |
| Readable code | Organized files and important logic Philippe can explain and modify |
| GitHub process | Meaningful small commits, README, .gitignore, grader access, submitted URL |
| Final release | Pushed tag/release named `final` points to the graded code |
| Report | Approximately 4–6 page PDF with every required section and 3–5 AI examples |
| Oral assessment | Main flow, edge case, security measure, 2–3 slides, explanation/live change |

## Current next action

Follow docs/DEMO.md for the ordered remaining steps, owners, completion checks, and exact final upload list. The December 2 Moodle screenshot confirms December 3 at 11:55 PM; Philippe chose ZIP packaging with repository links in the PDF/README; proceed without another upload-format checkpoint. Philippe has arranged code study with a private tutor; the shared workflow proceeds through app review and delivery. It covers the December 3 submission first and December 8 defense preparation afterwards.

December 1: the local app features are implemented with 13 passing automated tests and real-browser workflow checks. Philippe confirmed submission December 3 and his demo December 8. Review the app and five-page report draft, complete second-browser/real-phone checks, arrange authorized persistent hosting and the pilot, and finish slides, grader access, final Git tag, and Moodle submission. See CURRENT_STATUS.md, ACCEPTANCE.md, DEPLOYMENT.md, and DEMO.md for evidence and remaining limits. Philippe handles his personal defense preparation with his tutor.

December 2 independent review: fixed stale planner hints, a stale first-dish message, and long-name phone overflow. The expanded suite passes 15 tests; Chrome core checks and multiple viewport widths passed. See REVIEW_2026-12-02.md. Wait for Philippe's own testing before moving to the report or submission.

December 2 second pass: Philippe confirmed his own tests passed. The requested additional AI review fixed partial-first-week navigation at January 1-2, 2000, rechecked prior fixes, and passed the expanded 18-test suite. App review is complete; report review is the next checkpoint. See REVIEW_2026-12-02.md.

December 2 report checkpoint: app review is confirmed complete by Philippe. Refreshed the five-page draft for factual review with 18-test/browser evidence, a clickable repository link, four recorded AI corrections, explicit AI assistance, and accurate pending hosting/pilot limits. Render/text/link verification passed. Await factual feedback before final export and release preparation.

December 2 approval and delivery: Philippe approved the five-page report. Final PDF is exported/visually checked, public GitHub access is verified anonymously, and a fresh ZIP candidate passed npm ci, syntax checks, all 18 tests, startup, route protection, and demo seed/login. The active handoff is the final tag and exact-source ZIP, then Philippe's Moodle upload confirmation. See SUBMISSION.md and docs/SUBMISSION_CHECKS.md. The course presentation remains after code/report submission; hosting remains deferred.

December 2 Moodle receipt: Philippe's screenshot confirms Submitted for grading for the correct ZIP, last modified 6:06 PM. Code/report delivery is complete. Four course steps remain: three-slide presentation, demo accounts/data/sequence, timed rehearsal, and December 8 live demo/individual defense. Personal study stays with his tutor; hosting and pilot stay deferred. Preserve the final tag and submitted archive.

December 2 timing correction: Philippe confirmed FIVE minutes total for his presentation/demo. Replace the older 8-10-minute preparation target with a 4:40 planned talk and 0:20 buffer. Prepare three minimal slides and a short app-focused click/speaking script; no prepared code walkthrough. Philippe reviews the result and rehearses once. Tutor study stays separate and the final tag/submitted ZIP remain unchanged.
