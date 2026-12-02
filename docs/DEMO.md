# MyMenu final steps and submission checklist

Updated December 2, 2026. Follow these steps in order. Submission is December 3, and Philippe's assigned demo is December 8. Check the exact Moodle cutoff time and any additional course instructions. The app is implemented and pushed. The final report and release tag are still pending review.

## 1. Check the final Moodle submission page

Philippe opens the final assignment submission page and reads the cutoff time, URL field, file-upload field, and any extra instructions. Send the AI any requirement that differs from CourseProject2026.pdf. The confirmed dates remain December 3 for submission and December 8 for the demo.

Finished when the submission location, exact cutoff, and required upload fields are known.

## 2. Review the complete app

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

The AI reproduces each reported issue, implements the fix, checks the affected workflow, runs relevant automated checks, and pushes the fixes. Philippe retries the reported actions. Existing verification includes 13 passing automated tests and a successful fresh-clone install/test/start on December 2.

Finished when the reported issues are resolved or any unavoidable limitation is recorded accurately in the final report.

## 4. Review and finalize the PDF report

Philippe reads output/pdf/MyMenu_Project_Report_Draft.pdf. It currently has five pages. Review the author/product details, feature claims, limitations, security demonstration, and four AI collaboration examples. Check that the explanation matches what you can demonstrate and the actual record of AI help. Ask about any unclear or inaccurate claim.

The AI revises the report from that feedback and exports the reviewed final file as output/pdf/MyMenu_Project_Report.pdf. That final filename is planned and does not exist yet. Keep the draft separate.

The final report must include the product and intended users, implemented features, architecture diagram, actual JSON/file model, security self-review, one defended attack, three to five AI examples with prompts/generated output/corrections and reasons, limitations/future work, and run instructions. The pair contribution statement is unnecessary for this solo project.

Hosting and pilot results must reflect their actual state. Do not present planned deployment or uncollected feedback as completed work. Any voluntary tester feedback available before finalization can be recorded honestly, including the actual number of participants.

Finished when the reviewed PDF is 4-6 pages, opens correctly, and accurately describes the submitted app.

## 5. Confirm the graders can access GitHub

Philippe checks https://github.com/Philippe-Satel/MyMenu. Make the repository public or add the instructor and TA as collaborators, according to the course instructions. For a public repository, test the link in a signed-out/private window. For a private repository, confirm the intended grader accounts and their access.

Finished when graders can access the repository and its files. A successful push from Philippe's laptop alone does not verify grader access.

## 6. Verify and identify the final submission version

After review fixes and report changes, the AI runs the relevant checks and verifies the README's setup/run instructions, committed files, and ignored private data. The AI commits and pushes the reviewed final state, then creates and pushes the required tag or release named final pointing to that state. Philippe verifies the tag is visible on GitHub.

The graded code is the version identified by final. Preserve that submitted reference when preparing for the later demo. Practice changes can use a separate practice copy or branch in this project.

Finished when the reviewed code/report are pushed, final points to that commit, and there are no uncommitted submission changes.

## 7. Submit in Moodle by December 3

Philippe pastes the repository URL into the requested field and uploads the reviewed final report PDF. Follow any additional Moodle-specific instructions. Complete the actual submission action if Moodle has a separate submit/confirm step.

Reopen the submission afterwards. Check that the repository link is correct and the uploaded PDF is the reviewed final file. Save the submission confirmation for your records.

Finished when Moodle shows a completed submission before its exact cutoff time.

## 8. Prepare the presentation slides for December 8

The AI prepares a concise 2-3-slide presentation. Philippe reviews and practises explaining it. The slides cover the product/main workflow, architecture/data storage, and hardest implementation problem with the relevant security evidence.

Keep a local presentation copy for the demo. The supplied handout requires the presentation but does not explicitly name a separate Moodle slide upload. Upload it only if the current course submission instructions request it.

Finished when the slides match the submitted app and Philippe can explain each slide without reading a script.

## 9. Study the final implementation and practise a change

The AI guides Philippe through the completed version, following browser actions into routes, validation, session/ownership checks, JSON changes, and the visible response. Cover accounts, dish CRUD, safe DOM rendering, private photos, planner references, and local time calculations.

Philippe practises explaining selected functions and making a small live change in a practice copy/branch. Run the changed behaviour and explain the result. The course explicitly requires an individual code explanation and live modification.

Finished when Philippe can explain the important code and make a small related change himself.

## 10. Rehearse the full demo

Prepare representative local dishes with and without photos, known and unknown preparation estimates, and planned meals. Keep two accounts available for the isolation demonstration. Before each rehearsal, schedule a meal later that day or on a future date so the next-meal preview is meaningful. The initial demo seed does not automatically renew an existing account's old plans.

Rehearse within the course's approximately 8-10 minutes. Show the main workflow, a gracefully handled edge case, and one working security measure, along with the slides and explanation. Suggested examples are a name-only dish/missing estimate and rejected cross-account record access.

Finished when the entire sequence works reliably and fits the allotted time.

## 11. Complete the December 8 demo and defense

Philippe brings the laptop, charger, working project, local test data, and slides. Start one server and confirm the app loads before presenting. Demonstrate the workflow, edge case, and security measure, then answer questions and perform the requested code change.

Finished when the assigned demo and individual defense are complete.

## Later product commitments

Philippe explicitly deferred online hosting until a later session together. Deployment configuration and backup instructions are in DEPLOYMENT.md. The proposed student pilot also remains to be carried out, with actual participation and feedback recorded. The supplied course handout does not explicitly require a public hosting URL or a ten-person pilot as final upload items. Follow later official course instructions if they add such requirements.

These activities can continue after the course submission. Preserve the graded final reference, and update future product/report claims only when the work is actually verified.

## Exact final upload and submission checklist

By December 3, the supplied handout requires:

| Destination | Exact item | Required final state |
| --- | --- | --- |
| Moodle repository URL field | https://github.com/Philippe-Satel/MyMenu | Grader-accessible repository with source, README, .gitignore, meaningful commits, and a pushed tag/release named final identifying the submitted version. |
| Moodle report upload field | output/pdf/MyMenu_Project_Report.pdf | Planned reviewed final report filename, 4-6 pages. It must be created from the current draft after review. |

For December 8, bring the prepared 2-3-slide presentation and the working local app for the live demo and oral defense. A slide upload is conditional on the actual Moodle instructions.

The current draft is output/pdf/MyMenu_Project_Report_Draft.pdf. Upload the reviewed final version after Step 4. Submit code through the GitHub URL. The supplied handout does not request individual JavaScript/CSS/HTML uploads, node_modules, private data, a ZIP, screenshots, or the original proposal/pitch again at this final checkpoint.

Source: CourseProject2026.pdf, sections 6.1-6.3, plus Philippe's confirmed December 3 submission and December 8 demo dates. Additional Moodle fields/cutoff instructions have to be checked in Step 1.
