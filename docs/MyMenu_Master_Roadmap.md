# MyMenu — master project checklist

Prepared November 9, 2026. This is our working checklist and compact project reference. Check a task only after its result has been verified. Update this same document as work progresses.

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

Today is November 9. Prioritize the November 12 milestone, then complete the remaining scope. Confirm the assigned demo slot because it may occur before the final submission date. Online deployment is a product commitment in the pitch. The course separately requires clear local setup/run instructions.

## How we will work and learn

For each feature, follow the course loop

1. Describe the user action and observable success conditions.
2. Explain the workflow, tools, data movement, and relevant design choice.
3. Implement a small version.
4. Read and judge the generated code together.
5. Run it through its normal entry point, then try invalid input and misuse.
6. Debug, strengthen, and integrate it.
7. Make a meaningful Git commit and update this checklist.
8. Record an authentic AI collaboration example when a meaningful correction occurs.

Learning will emphasize the development process, terminal, Git/GitHub, browser debugging, HTTP requests, persistence, hosting, deployment, and troubleshooting. Explain unfamiliar code and algorithms when introduced. Use Java comparisons when helpful. At each phase, Philippe should be able to explain the workflow and perform one related task himself.

Completion means the behavior works, relevant failures are handled, course requirements are satisfied, and Philippe can explain the important implementation choices. Understanding and remaining gaps should be recorded honestly.

## 1. Establish the starting point

- [x] Read all three supplied documents and extract the requirements.
- [ ] Confirm the topic registration, proposal submission, and instructor approval status. The course requires approval for an original idea before building it.
- [ ] Check Moodle for updated deadlines, milestone instructions, submission locations, and the assigned demo slot.
- [x] Inspect any existing code, repository, mockups, accounts, or setup before deciding what needs creating.
- [ ] Confirm MyMenu/MyMenue branding and the interface language.
- [ ] Convert the product scope into user workflows and acceptance checks.
- [ ] Agree on unresolved small product rules, including meal-slot labels, multiple dishes per slot, duplicate names, filter boundaries, and missing-time behavior.

Learn how to read a specification, distinguish course obligations from product decisions, and control the scope of an MVP.

## 2. Set up the development workflow

- [ ] Verify Node.js/npm, Git, editor, terminal, and browser developer tools on the development computer.
- [x] Create or reuse the local project folder and Git repository.
- [ ] Create or connect the GitHub repository and confirm that commits are attributed correctly.
- [ ] Set up a small readable folder structure for public assets, server code, private data, private uploads, and documentation.
- [x] Initialize dependencies and reproducible installation using a lockfile.
- [x] Add a sensible `.gitignore` covering dependencies, secrets, runtime data, private uploads, and generated output as applicable.
- [x] Add a README with the initial setup/run commands and a secret-free environment example.
- [x] Start the smallest working Express app locally, load it in the browser, and make the initial commit.
- [x] Start a short decision log, issue list, and AI collaboration log within the repository documentation.

Learn local versus remote repositories, commits, pushes, dependency installation, environment variables, and starting/stopping a local server. Use a simple Git workflow appropriate to a solo project.

## 3. Design the screens and data flow

- [ ] Sketch the public page/sample menu, registration, login, private menu, dish form/detail, and weekly planner.
- [ ] Decide the phone navigation, empty states, loading states, errors, and success feedback.
- [ ] Choose a restrained visual style, readable typography, spacing, and dish-photo fallback.
- [ ] Define the account, dish, planned-meal, photo, and session data structures.
- [ ] Define stable IDs, ownership fields, optional values, validation limits, and reference relationships.
- [ ] Map each user action to a page, server request, authorization rule, data change, and visible response.
- [ ] Decide how a save operation and dish deletion keep JSON records and image files consistent.
- [ ] Define local date/time handling, next-meal selection, and start-time calculations, including previous-day results.

Learn how wireframes become screens and how a browser action travels through the server to stored data. Keep a simple architecture diagram for the report.

## 4. Build the November 12 milestone

- [ ] Build responsive page structures and navigation using semantic HTML and CSS.
- [x] Implement the public landing page and sample menu.
- [ ] Build the private menu layout with photo and text-only dish cards.
- [ ] Build accessible registration/login forms and the dish form, with labels connected to inputs.
- [ ] Build the weekly planner interface and next-meal preview.
- [ ] Add live menu search and preparation-time filtering using JavaScript and the DOM.
- [ ] Implement registration, password hashing, login, logout, and a protected dashboard as the authentication skeleton.
- [ ] Connect milestone screens to the functioning server as far as practical, and identify any temporary sample data accurately.
- [ ] Check phone-width usability, navigation, form feedback, and normal account flow.
- [ ] Prepare and rehearse the short progress demo, explaining what works and what is still in progress.
- [ ] Follow the milestone submission instructions, record any required evidence, and commit the demonstrated state.

Milestone acceptance follows the course's working-front-end plus authentication-skeleton requirement. The proposal also targets progressive meal-entry, menu, and planner interactions. Verify their actual state before presenting them.

Learn browser inspection, CSS debugging, DOM events, HTTP requests, and demonstrating an unfinished product accurately.

## 5. Complete reliable storage and account behavior

- [ ] Complete server validation for account input and duplicate registration handling.
- [ ] Configure session creation, logout, expiry, and production session storage/settings.
- [ ] Ensure protected requests derive identity from the authenticated session.
- [ ] Implement JSON initialization, loading, validation, and controlled error handling.
- [ ] Make writes safe against partial saves and overlapping requests within the chosen single-instance file-storage design.
- [ ] Define predictable behavior for missing or unreadable data, with useful server diagnostics.
- [ ] Confirm saved data remains available after an application restart.
- [ ] Verify unauthenticated requests cannot access the dashboard or private endpoints.

Learn password hashing, sessions/cookies, authentication versus authorization, file persistence, and why simultaneous writes need coordination.

## 6. Complete personal dish management

- [ ] Connect dish creation to the server and JSON storage.
- [ ] Allow saving a name-only dish and all documented optional fields.
- [ ] Implement each user's dish list and dish-detail view.
- [ ] Implement editing, preserving optional values correctly.
- [ ] Implement deletion with a clear warning and consistent cleanup of planned-meal references.
- [ ] Connect search and time filters to real saved dishes, including the missing-estimate view.
- [ ] Handle empty collections, no search results, invalid values, unavailable records, and failed saves.
- [ ] Verify ownership on every dish read and mutation, including direct requests with modified IDs.

Learn CRUD, request methods, validation, and keeping the displayed interface consistent with the server's saved state.

## 7. Complete the weekly planner

- [ ] Load a selected week's planned meals and support moving between weeks.
- [ ] Assign a user's saved dish to a valid date and meal slot, with an optional eating time.
- [ ] Edit, reschedule, and remove planned meals.
- [ ] Apply the agreed rule for multiple assignments in the same slot.
- [ ] Show the next planned meal and a useful prompt when nothing is planned.
- [ ] Display a suggested preparation start time only when both required values exist.
- [ ] Handle unknown eating times, past meals, midnight crossings, week/month/year boundaries, and local date display.
- [ ] Ensure planner views reflect dish edits and deletion consistently.
- [ ] Reject references to missing dishes and dishes belonging to another user.
- [ ] Verify planner changes survive refreshes and server restarts.

Learn relationships between records, dates versus durations, and how to translate ambiguous product behavior into explicit rules.

## 8. Complete private photo handling

- [ ] Add optional photo upload, replacement, removal, and display.
- [ ] Validate accepted image formats, content, and file size on the server.
- [ ] Store photos outside public assets with server-controlled filenames and paths.
- [ ] Serve each private photo through an authenticated ownership check.
- [ ] Clean up replaced/deleted files and failed uploads without losing the existing valid dish state.
- [ ] Verify upload failures produce useful feedback and text-only dishes remain usable.
- [ ] Test direct image requests from another account and attempts to access unexpected paths/files.

Learn multipart uploads, file paths, private asset delivery, and the difference between a browser URL and a server storage path.

## 9. Review security and test the integrated app

- [ ] Review every form and mutation endpoint for server-side validation, including requests that bypass browser checks.
- [ ] Render user content safely and test a harmless XSS payload in dish fields.
- [ ] Review session/cookie settings, request protections for session-authenticated changes, and repeated login attempts.
- [ ] Test isolation using two accounts across dishes, plans, and photos, including altered URLs and request bodies.
- [ ] Confirm secrets stay outside code and Git history, production debug mode is off, and error responses avoid sensitive details.
- [ ] Test malformed/missing inputs, failed uploads, unavailable records, repeated actions, and overlapping saves.
- [ ] Check keyboard use, form labels, focus feedback, phone layouts, and core workflows in the chosen browsers.
- [ ] Run the complete journey from registration through dishes, photos, planning, logout, and login again.
- [ ] Preserve concise test results and reproduce/fix any discovered bugs.
- [ ] Reach the proposal's November 26 integration target or record remaining work explicitly.

Learn a repeatable test procedure, the Network panel, reproducible bug reports, and security review grounded in actual requests. Use focused automated checks where they catch important regressions.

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

Learn hosting, deployment versus running locally, configuration, persistent disks, logs, backups, and rollback. Explain service costs before choosing any paid plan. Pilot findings and commercial assumptions must reflect what was actually measured.

## 11. Complete the report and submission package

- [ ] Update the README with project name, solo author, stack, feature list, prerequisites, installation, environment setup, and run instructions.
- [ ] Verify the application runs from a fresh clone using those instructions.
- [ ] Write the final PDF report at approximately 4–6 pages.
- [ ] Include product overview, intended users, and implemented features.
- [ ] Include the final architecture diagram and actual JSON/file data model.
- [ ] Include a security self-review covering untrusted input, validation, XSS, and per-user authorization, with one demonstrated defended attack.
- [ ] Select 3–5 authentic AI collaboration examples with the prompt, generated result, and changes made with reasons. Capture real mistakes or incomplete/insecure output and their actual fixes.
- [ ] Include limitations, future work, and application run instructions. The contribution statement applies only if this becomes a pair project.
- [ ] Check the report against the functioning app and inspect the exported PDF.
- [ ] Make the repository available to the instructor and TA through collaborators or public access, as required.
- [ ] Submit the repository URL and required report through Moodle according to the current instructions.

Learn reproducibility, technical documentation, evidence selection, and the difference between implemented behavior and future plans.

## 12. Rehearse, freeze, and finish

- [ ] Prepare 2–3 presentation slides covering the product, architecture, and hardest problem solved.
- [ ] Prepare a short reliable demo with the main workflow, one gracefully handled edge case, and one working security measure.
- [ ] Rehearse within the course's approximately 8–10 minute demo/presentation/defense format.
- [ ] Walk through every project file and explain its purpose and important code.
- [ ] Practice explaining ownership checks, sessions, JSON writes, DOM updates, and the planner's time logic.
- [ ] Practice making a small live change and verifying it.
- [ ] Prepare local demo data and a working local run for the presentation.
- [ ] Run the final acceptance checklist below and fix remaining required defects.
- [ ] Create and push the GitHub tag or release named `final` at the December 3 code freeze, pointing to the verified commit.
- [ ] Confirm the tag, submitted URL, report, and grader access identify the intended final version.
- [ ] Complete the assigned demo and defense on the scheduled December 1–3 date.
- [ ] Record known limitations and preserve the final deliverables.

Learn releases and tags, presenting a product, diagnosing live problems, and taking responsibility for the delivered version.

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

Local recovery on November 9: the Express server and public sample menu are implemented and verified. Instructor approval is confirmed by Philippe; topic-registration/submission evidence and Moodle itself have not been checked. Review this first runnable step with Philippe using docs/FIRST_STEP.md before adding another feature. The November 12 milestone still needs the remaining front end and authentication skeleton. See docs/CURRENT_STATUS.md for checks and limitations. The external original roadmap is unchanged.
