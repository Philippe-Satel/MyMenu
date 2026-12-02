# MyMenu final steps and submission checklist

Updated December 2, 2026. Follow these steps in order. Submission is December 3 at 11:55 PM as shown in Moodle, and Philippe's assigned demo is December 8. The December 2 screenshot confirms the deadline and asks for the final report. Philippe chose a ZIP containing the source, reviewed PDF, setup instructions, and repository links; adjust only if Moodle rejects that format. The app is implemented and pushed. The report, release, and ZIP are verified and Moodle submission is confirmed. Presentation preparation for December 8 is the active step. Philippe will handle code study with his private tutor. Our shared checkpoints focus on app review, fixes, the report, and submission.

## 1. Use the agreed submission package

Deadline confirmed from Philippe's screenshot: Thursday, December 3, 2026, 11:55 PM. Assignment URL: https://moodle.concordia.ca/moodle/mod/assign/view.php?id=4721275. The visible description asks for the final project report and points to the attached course PDF. The supplied PDF requires a PDF report, a GitHub repository URL, and the final tag/release.

Philippe chose one clean ZIP with the source, reviewed PDF, README, and GitHub/final-tag links inside the report and README. Proceed with that packaging; another Moodle screenshot is not a prerequisite. Exclude dependencies, .git, local secrets, real accounts/photos/sessions, caches, and temporary files. Moodle limits were not independently inspected; adjust only if its actual upload form rejects the archive.

Finished for planning purposes. The archive is prepared after app/report review and final-version verification.

## 2. Review the complete app

App review complete: Philippe reported that all his refreshed-app checks passed. His requested second AI pass found and corrected a partial-first-week navigation bug, rechecked the earlier three fixes, and passed all 18 tests. See REVIEW_2026-12-02.md for evidence and limits. The list below records the review scope, not another required full retest. Refresh the app for the latest calendar fix. Report review has since been approved; prepare the release and Moodle upload.

Philippe opens http://127.0.0.1:3000. For examples, use demo@mymenu.test with password Demo-menu-2026!. Create separate test accounts to check registration and an initially empty personal menu.

Work through these checks:

- [ ] Open the sample menu while logged out and use search/time filters.
- [ ] Register and log in with your own test account.
- [ ] Add a dish with only a name, then edit it to include description, preparation time, ingredients, and instructions.
- [ ] Upload a photo, replace it, and remove it. Check a dish without a photo too.
- [ ] Combine name search and each time filter, including missing estimates and no matching dishes.
- [ ] Plan a saved dish, enter an optional eating time, and check the next-meal preview and cooking-start suggestion.
- [ ] Move a plan to another date/slot, replace an occupied slot after confirmation, and remove an assignment.
- [ ] Delete a dish used in plans and check the warning and cleanup.
- [ ] Refresh, log out, and log back in. Confirm your saved records remain.
- [ ] Sign in with a second account and confirm the first account's collection is unavailable.
- [ ] Repeat core interactions in another browser and at phone width. A physical phone cannot reach the laptop's 127.0.0.1 address; ask the AI to arrange a suitable local-network test when available. Responsive desktop sizing is already checked.

Send one list of problems with the action, expected result, actual result, and screenshot if helpful. Include confusing wording or layout issues as well as errors.

Finished when Philippe has completed the review and sent either a bug list or confirmation that the core flows behave as expected.

## 3. Fix review findings

The AI reproduces each reported issue, implements the fix, checks the affected workflow, runs relevant automated checks, and pushes the fixes. Philippe retries the reported actions. Current verification includes 18 passing automated tests and browser rechecks. The earlier December 2 fresh-clone install/test/start passed the then-current 13-test suite.

Finished when the reported issues are resolved or any unavoidable limitation is recorded accurately in the final report.

## 4. Review and finalize the PDF report

The draft was refreshed December 2 after both AI review passes and Philippe's repeated passing tests. It now records all 18 tests, current Chrome checks and their limits, four documented AI corrections, and a clickable repository link. All five pages and PDF link/text checks passed. Philippe reads output/pdf/MyMenu_Project_Report_Draft.pdf. It currently has five pages. Review the author/product details, feature claims, limitations, security demonstration, and four AI collaboration examples. Check that the explanation matches what you can demonstrate and the actual record of AI help. Ask about any unclear or inaccurate claim.

Philippe approved the five pages. The AI exported output/pdf/MyMenu_Project_Report.pdf and checked all five pages, the author, preserved approved content, and both GitHub links. This final file exists; the draft stays separate.

The final report must include the product and intended users, implemented features, architecture diagram, actual JSON/file model, security self-review, one defended attack, three to five AI examples with prompts/generated output/corrections and reasons, limitations/future work, and run instructions. The pair contribution statement is unnecessary for this solo project.

Hosting and pilot results must reflect their actual state. Do not present planned deployment or uncollected feedback as completed work. Any voluntary tester feedback available before finalization can be recorded honestly, including the actual number of participants.

Completed December 2: approved final report is five pages and passed the recorded content/layout/link checks.

## 5. Confirm the graders can access GitHub

Completed December 2: an unauthenticated GitHub API request returned HTTP 200 and private=false for https://github.com/Philippe-Satel/MyMenu. No collaborator invitation is needed for this public repository.

Finished when graders can access the repository and its files. A successful push from Philippe's laptop alone does not verify grader access.

## 6. Verify and identify the final submission version

After review fixes and report changes, the AI runs the relevant checks and verifies the README's setup/run instructions, committed files, and ignored private data. The AI commits and pushes the reviewed final state, then creates and pushes the required tag or release named final pointing to that state. Philippe verifies the tag is visible on GitHub.

The graded code is the version identified by final. Preserve that submitted reference when preparing for the later demo. Practice changes can use a separate practice copy or branch in this project.

Finished when the reviewed code/report are pushed, final points to that commit, and there are no uncommitted submission changes.

## 7. Submit in Moodle by December 3

Philippe provides the repository URL and reviewed final report PDF through the available submission fields. Use the agreed ZIP package from Step 1, adapting only if Moodle rejects the archive; the PDF must remain clearly identifiable as the required report. Follow any additional Moodle-specific instructions. Complete the actual submission action if Moodle has a separate submit/confirm step.

Reopen the submission afterwards. Check that the repository link is correct and the uploaded PDF is the reviewed final file. Save the submission confirmation for your records.

Finished when Moodle shows a completed submission before its exact cutoff time.

## 8. Prepare the presentation slides for December 8

The AI prepares a concise 2-3-slide presentation. Philippe reviews and practises explaining it. The slides cover the product/main workflow, architecture/data storage, and hardest implementation problem with the relevant security evidence.

Keep a local presentation copy for the demo. The supplied handout requires the presentation but does not explicitly name a separate Moodle slide upload. Upload it only if the current course submission instructions request it.

Finished when the slides match the submitted app and are ready for the December 8 presentation. Philippe handles his personal preparation with his tutor.

## 9. Rehearse the full demo

Prepare representative local dishes with and without photos, known and unknown preparation estimates, and planned meals. Keep two accounts available for the isolation demonstration. Before each rehearsal, schedule a meal later that day or on a future date so the next-meal preview is meaningful. The initial demo seed does not automatically renew an existing account's old plans.

Philippe confirmed a five-minute presentation/demo slot. Rehearse a brief product introduction, the main app workflow, one brief edge/security example, and a very short architecture/problem summary. Keep prepared code walkthroughs out of the talk; his tutor preparation remains separate. Aim to finish within 4 minutes 40 seconds to retain 20 seconds for transitions. Suggested compact examples are a name-only dish/missing estimate and a quick account-isolation demonstration.

Finished when the entire sequence works reliably and fits the allotted time.

## 10. Complete the December 8 demo and defense

Philippe brings the laptop, charger, working project, local test data, and slides. Start one server and confirm the app loads before presenting. Demonstrate the workflow, edge case, and security measure, then answer questions and perform the requested code change.

Finished when the assigned demo and individual defense are complete.

## Later product commitments

Philippe explicitly deferred online hosting until a later session together. Deployment configuration and backup instructions are in DEPLOYMENT.md. The proposed student pilot also remains to be carried out, with actual participation and feedback recorded. The supplied course handout does not explicitly require a public hosting URL or a ten-person pilot as final upload items. Follow later official course instructions if they add such requirements.

These activities can continue after the course submission. Preserve the graded final reference, and update future product/report claims only when the work is actually verified.

## Exact final upload and submission checklist

By December 3 at 11:55 PM, provide these required items in the agreed ZIP package, adapting if the Moodle form requires it:

| Destination | Exact item | Required final state |
| --- | --- | --- |
| Moodle link/text field, or repository information file in an accepted archive | https://github.com/Philippe-Satel/MyMenu | Grader-accessible repository with source, README, .gitignore, meaningful commits, and a pushed tag/release named final identifying the submitted version. |
| Moodle upload, with the PDF plainly identifiable if an archive is accepted | output/pdf/MyMenu_Project_Report.pdf | Approved final report, five pages, exported and checked on December 2. |

For December 8, bring the prepared 2-3-slide presentation and the working local app for the live demo and oral defense. A slide upload is conditional on the actual Moodle instructions.

The approved final report is output/pdf/MyMenu_Project_Report.pdf. The draft is retained only for history and is excluded from the ZIP. Submit code through the GitHub URL. Philippe has requested ZIP packaging, subject to the actual Moodle accepted formats. The archive must exclude node_modules, .git, private data, secrets, and temporary files. The screenshot confirms the report deadline. Proceed with the agreed ZIP plan without another screenshot checkpoint.

Source: docs/references/CourseProject2026_Moodle_2026-12-02.pdf, sections 6.1-6.3 and 7, plus Philippe's Moodle screenshot and confirmed December 8 demo date. Follow any additional instructions actually shown during upload.

## Active upload handoff

Use output/submission/MyMenu_SOEN287_Philippe_Satel_Final.zip, built from the final tag after release verification. It contains one MyMenu folder with the final report at output/pdf/MyMenu_Project_Report.pdf, runnable source, README/SUBMISSION instructions, reference documents, and verification records. Repository and final-tag links are inside the README, submission note, and PDF. Upload this ZIP through Add submission, complete Moodle's save/submit confirmations, and return a screenshot of the resulting completed-submission status. The ZIP is the intended upload; use the standalone final PDF only if Moodle explicitly requires it separately. The exact archive is checked against its source tag before delivery.

## Release verification complete - December 2

Approved final PDF, anonymous public GitHub access, published final tag, fresh-package checks, and archive identity verification are complete. The tag points to `eca9f3d8230f3d4dd6139caa220c440973d0452c`. The ready archive is output/submission/MyMenu_SOEN287_Philippe_Satel_Final.zip; output/submission/VERIFICATION.json records byte size, file count, checksums, and remote checks. Steps 1-6 are complete for the code/report handoff. Step 7 has since been confirmed complete by Philippe's Moodle screenshot. Presentation steps remain afterwards; deferred hosting/pilot work is unchanged.

## Submission confirmed; remaining course roadmap

December 2 screenshot confirms Submitted for grading, with MyMenu_SOEN287_Philippe_Satel_Final.zip, last modified at 6:06 PM. Steps 1-7 are complete. Preserve the submitted ZIP and final tag. Submission proof is local in ignored output/submission/; do not publish the Moodle screenshot to GitHub.

1. AI prepares three slides; Philippe reviews them. Topics: product/users/main workflow, browser-Express-private-file architecture, and the hardest implementation problem with an actual correction/security measure.
2. AI prepares the demo sequence and sample-data checklist; Philippe confirms it runs on the laptop. Show the main workflow, one graceful edge case, and one security measure using separate demo accounts. Schedule a future meal before the demo so the preview is meaningful.
3. Rehearse the slides and live workflow within five minutes total, aiming for 4:40 plus a 20-second transition buffer. Check local startup, sample photos/data, and offline copies of the slides. Tutor-led personal preparation remains separate.
4. December 8: present the slides, run the demo, answer any questions the instructor actually asks. The prepared five-minute talk focuses on the application. Use a practice copy/branch for rehearsal changes and preserve the graded final tag.

The course roadmap ends after that demo/defense. Online hosting and the proposed volunteer pilot remain later product work, as already deferred. No more code/report upload is planned unless Moodle/instructor instructions require a correction.

## Confirmed five-minute presentation constraint

Philippe explicitly confirmed that he will speak for FIVE minutes only. This supersedes the generic 8-10-minute timing in the handout and older roadmap notes for our prepared presentation. He expects an application presentation; do not promise that the instructor will or will not ask code questions. Do not add a code walkthrough or study checkpoint to the prepared talk.

Prepare three very light slides: product, simple architecture, and one implementation challenge. Show the app for most of the slot. Budget: 0:00-0:20 product introduction; 0:20-3:50 app demo; 3:50-4:40 short architecture/challenge/closing; 4:40-5:00 transition buffer. This is the entire presentation/demo, not five minutes of slides followed by a separate demo. Preload demo data and avoid slow setup actions. Next: prepare the concise slide deck and short click-by-click speaking script, then Philippe reviews it and runs one timed rehearsal. The submitted ZIP and final tag stay unchanged.
